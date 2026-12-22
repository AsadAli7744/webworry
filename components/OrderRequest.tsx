"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { whatsappLink } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

/** "Place your order" button + pop-up form. Posts to /api/requests, which stores every request. */
export default function OrderRequest({ label = "Place your order" }: { label?: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [msg, setMsg] = useState("");
  const openedAt = useRef(0);
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    openedAt.current = Date.now();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const t = setTimeout(() => firstField.current?.focus(), 60);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      clearTimeout(t);
    };
  }, [open]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data: Record<string, string> = { ...(Object.fromEntries(new FormData(form).entries()) as Record<string, string>), elapsed: String(Date.now() - openedAt.current), source: "home-hero" };
    setStatus("sending");
    setMsg("");
    try {
      const res = await fetch("/api/requests", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; fallback?: boolean; error?: string };
      if (res.ok && json.ok) {
        setStatus("success");
        form.reset();
        return;
      }
      if (json.fallback) {
        const text = `Hi WebWorry! I'm ${data.name}${data.business ? ` from ${data.business}` : ""}. Package: ${data.plan}.\n${data.message}\nLinks: ${data.links || "-"}\nMy email: ${data.email}`;
        window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
        setStatus("success");
        setMsg("Opening WhatsApp so you can send your request instantly.");
        return;
      }
      setStatus("error");
      setMsg(json.error ?? "Something went wrong. Please try again or message us on WhatsApp.");
    } catch {
      setStatus("error");
      setMsg("Network error. Please try again or message us on WhatsApp.");
    }
  }

  const close = () => {
    setOpen(false);
    if (status === "success") setStatus("idle");
  };

  return (
    <>
      <button type="button" className="order-button" onClick={() => setOpen(true)}>
        {label}
      </button>
      {mounted &&
        open &&
        createPortal(
          <div className="oq" role="dialog" aria-modal="true" aria-labelledby="oq-title" onMouseDown={(e) => e.target === e.currentTarget && close()}>
            <div className="oq-card">
              <button type="button" className="oq-x" onClick={close} aria-label="Close">
                ×
              </button>
              {status === "success" ? (
                <div className="oq-done" role="status">
                  <span className="oq-tick">✓</span>
                  <h3 id="oq-title">Thanks, we&apos;ve got your request!</h3>
                  <p>{msg || "We'll review it and reply with a clear next step and a fixed quote, usually within 24 hours."}</p>
                  <button type="button" className="order-button" onClick={close}>
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="oq-form">
                  <h3 id="oq-title">Tell us about your website</h3>
                  <p className="oq-sub">Fixed price. No obligation. We reply within 24 hours.</p>

                  <div className="oq-row">
                    <label>
                      Your name
                      <input ref={firstField} name="name" required maxLength={80} autoComplete="name" placeholder="Alex Morgan" />
                    </label>
                    <label>
                      Email
                      <input name="email" type="email" required maxLength={120} autoComplete="email" placeholder="you@business.com" />
                    </label>
                  </div>

                  <div className="oq-row">
                    <label>
                      WhatsApp / phone <small>(optional)</small>
                      <input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="+1 555 123 4567" />
                    </label>
                    <label>
                      Business name <small>(optional)</small>
                      <input name="business" maxLength={100} autoComplete="organization" placeholder="Your business" />
                    </label>
                  </div>

                  <div className="oq-row">
                    <label>
                      Type of website
                      <select name="industry" defaultValue="">
                        <option value="">Choose one</option>
                        <option>Restaurant / café</option>
                        <option>Salon / barber / spa</option>
                        <option>Home services / contractor</option>
                        <option>Clinic / dental / health</option>
                        <option>Real estate</option>
                        <option>Online store</option>
                        <option>Photography / portfolio</option>
                        <option>Gym / fitness</option>
                        <option>Startup / SaaS</option>
                        <option>Other</option>
                      </select>
                    </label>
                    <label>
                      Package
                      <select name="plan" defaultValue="starter">
                        <option value="starter">Starter, from $100</option>
                        <option value="business">Business, from $199</option>
                        <option value="growth">Growth, from $349</option>
                        <option value="custom">Custom project, fixed quote</option>
                        <option value="not-sure">Not sure yet</option>
                      </select>
                    </label>
                  </div>

                  <label>
                    What do you need?
                    <textarea name="message" required rows={3} maxLength={2000} placeholder="Tell us about your business, the pages you want and what the site should do." />
                  </label>

                  <label>
                    Reference links <small>(optional)</small>
                    <textarea name="links" rows={2} maxLength={1500} placeholder="Websites you like, a Pinterest board, your current site... one link per line" />
                  </label>

                  <div className="hp" aria-hidden="true">
                    <label>
                      Company
                      <input name="company" tabIndex={-1} autoComplete="off" />
                    </label>
                  </div>

                  {status === "error" && (
                    <p className="oq-err" role="alert">
                      {msg}
                    </p>
                  )}
                  <button type="submit" className="order-button oq-submit" disabled={status === "sending"}>
                    {status === "sending" ? "Sending..." : "Send my request"}
                  </button>
                </form>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
