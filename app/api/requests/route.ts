import { NextResponse } from "next/server";
import { randomUUID, timingSafeEqual } from "crypto";
import { site } from "@/lib/site";
import { saveRequest, listRequests, type OrderRequest } from "@/lib/requests-store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST  /api/requests   public: saves a website order request (and emails it if Resend is configured).
 * GET   /api/requests   private: lists saved requests. Needs the header  Authorization: Bearer <ADMIN_TOKEN>
 *                       (set ADMIN_TOKEN in your environment; without it this endpoint is switched off).
 *                       Add ?format=csv to download a spreadsheet.
 */

const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ");

const plans: Record<string, string> = {
  starter: "Starter ($100)",
  business: "Business ($199)",
  growth: "Growth ($349)",
  custom: "Custom project (quote)",
  "not-sure": "Not sure yet",
};

function parseLinks(raw: string): string[] {
  const out: string[] = [];
  for (const part of raw.split(/[\s,]+/)) {
    if (!part) continue;
    const candidate = /^https?:\/\//i.test(part) ? part : `https://${part}`;
    try {
      const u = new URL(candidate);
      if ((u.protocol === "http:" || u.protocol === "https:") && u.hostname.includes(".")) out.push(u.toString().slice(0, 300));
    } catch {
      /* ignore anything that is not a link */
    }
    if (out.length >= 6) break;
  }
  return [...new Set(out)];
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bot checks (pretend success so bots move on).
  if (clean(body.company, 100)) return NextResponse.json({ ok: true });
  const elapsed = Number(clean(body.elapsed, 12));
  if (Number.isFinite(elapsed) && elapsed > 0 && elapsed < 3000) return NextResponse.json({ ok: true });

  const name = clean(body.name, 80);
  const email = clean(body.email, 120);
  const phone = clean(body.phone, 40);
  const business = clean(body.business, 100);
  const industry = clean(body.industry, 60);
  const plan = plans[clean(body.plan, 20)] ?? "Not specified";
  const message = clean(body.message, 2000);
  const links = parseLinks(clean(body.links, 1500));

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please add your name, a valid email and what you need." }, { status: 400 });
  }
  if ((message.match(/https?:\/\/|www\./gi) ?? []).length > 3) {
    return NextResponse.json({ ok: false, error: "Please put website links in the links box, not the description." }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k);
  const entry = hits.get(ip);
  if (entry && entry.reset > now) {
    if (entry.count >= MAX_PER_WINDOW) return NextResponse.json({ ok: false, error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
    entry.count += 1;
  } else {
    hits.set(ip, { count: 1, reset: now + WINDOW_MS });
  }

  const record: OrderRequest = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name,
    email,
    phone,
    business,
    industry,
    plan,
    message,
    links,
    source: clean(body.source, 60) || "home-hero",
  };

  try {
    await saveRequest(record);
  } catch (err) {
    console.error("Saving request failed:", err);
    return NextResponse.json({ ok: false, fallback: true, error: "We couldn't save your request. Please message us on WhatsApp." }, { status: 500 });
  }

  // Optional email alert (the request is already saved, so a failure here never loses it).
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "WebWorry Website <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL || site.email],
          reply_to: email,
          subject: oneLine(`New order request: ${business || name} (${plan})`),
          text: `Name: ${name}\nEmail: ${email}\nPhone/WhatsApp: ${phone || "-"}\nBusiness: ${business || "-"}\nType: ${industry || "-"}\nPackage: ${plan}\n\nWhat they need:\n${message}\n\nReference links:\n${links.join("\n") || "-"}\n\nRequest id: ${record.id}`,
        }),
      });
    } catch (err) {
      console.error("Order email failed:", err);
    }
  }

  return NextResponse.json({ ok: true });
}

export async function GET(req: Request) {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return NextResponse.json({ ok: false, error: "Not found." }, { status: 404 });
  const given = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
  const a = Buffer.from(given);
  const b = Buffer.from(token);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ ok: false, error: "Unauthorized." }, { status: 401 });

  const rows = await listRequests();
  if (new URL(req.url).searchParams.get("format") === "csv") {
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const head = ["id", "createdAt", "name", "email", "phone", "business", "industry", "plan", "message", "links"];
    const csv = [head.join(","), ...rows.map((r) => [r.id, r.createdAt, r.name, r.email, r.phone, r.business, r.industry, r.plan, r.message, r.links.join(" ")].map(esc).join(","))].join("\n");
    return new NextResponse(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": 'attachment; filename="requests.csv"' } });
  }
  return NextResponse.json({ ok: true, count: rows.length, requests: rows }, { headers: { "Cache-Control": "no-store" } });
}
