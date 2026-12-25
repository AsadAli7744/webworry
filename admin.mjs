/**
 * The private page at /admin/ that lists quote requests.
 *
 * Sign-in is checked against ADMIN_USERNAME and ADMIN_PASSWORD. Sessions live in
 * memory, so everyone is signed out when the site restarts or is deployed again.
 */
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { deleteQuote, hasDatabase, listQuotes } from "./quotes.mjs";

const perPage = 25;
const timeZone = "Asia/Karachi";
const minPassword = 12;
const sessionMs = 12 * 60 * 60 * 1000;
const maxFailures = 5;
const failureMs = 15 * 60 * 1000;

const sessions = new Map();
const failures = new Map();

const hash = (value) => createHash("sha256").update(value).digest();
const same = (a, b) => timingSafeEqual(hash(a), hash(b));

function dropExpired(map) {
  const now = Date.now();
  for (const [key, value] of map) if (value.until <= now) map.delete(key);
}

const isSetUp = () =>
  Boolean(process.env.ADMIN_USERNAME) &&
  (process.env.ADMIN_PASSWORD ?? "").length >= minPassword;

const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (sign) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        sign
      ],
  );

const style = `
*{box-sizing:border-box}body{margin:0;background:#f3f4f7;color:#171b29;font:16px/1.5 system-ui,sans-serif}
header{background:#101c3f;color:#fff}header>div,main{max-width:960px;margin:auto;padding:16px 20px}
header>div{display:flex;align-items:center;justify-content:space-between}header img{display:block;height:32px;width:auto}
h1{margin:20px 0 4px;font-size:30px}h2{margin:0;font-size:20px;overflow-wrap:anywhere}.mute{margin:0;color:#5a6274}
form{margin:0}button,.b{display:inline-block;padding:9px 16px;border:1px solid #c9cdd7;border-radius:6px;background:#fff;color:#171b29;font:inherit;font-weight:600;text-decoration:none;cursor:pointer}
button.main{width:100%;border-color:#c93a12;background:#c93a12;color:#fff}button.danger{border-color:#b3261e;color:#b3261e}
header button{border-color:#ffffff55;background:none;color:#fff}:focus-visible{outline:3px solid #2f6bff;outline-offset:2px}
.card{margin:18px 0;padding:20px;border:1px solid #e0e3ea;border-radius:10px;background:#fff}.in{max-width:400px;margin:56px auto}
.top{display:flex;flex-wrap:wrap;gap:4px 16px;justify-content:space-between}dl{display:grid;grid-template-columns:110px 1fr;gap:4px 12px;margin:14px 0}
dt{color:#5a6274}dd{margin:0;overflow-wrap:anywhere}.msg{white-space:pre-wrap}.acts{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start}
details{margin-left:auto}summary{padding:9px 4px;color:#5a6274;cursor:pointer}label{display:block;margin:14px 0 4px;font-weight:600}
input{width:100%;padding:10px 12px;border:1px solid #8b92a3;border-radius:6px;font:inherit}.in button{margin-top:20px}
.err{margin:14px 0 0;padding:10px 12px;border-radius:6px;background:#fdecea;color:#8c1d18}nav{display:flex;gap:12px;align-items:center}
@media(max-width:560px){dl{grid-template-columns:1fr}dd{margin-bottom:8px}}`;

function send(response, status, title, content, signedIn) {
  const nonce = randomBytes(16).toString("base64");
  response.writeHead(status, {
    "Content-Type": "text/html; charset=utf-8",
    "Content-Security-Policy": `default-src 'none'; style-src 'nonce-${nonce}'; img-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'`,
  });
  response.end(`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>${title} | WebWorry admin</title><style nonce="${nonce}">${style}</style></head>
<body><header><div><img src="/images/logo-sm.webp" alt="WebWorry" width="420" height="86">${
    signedIn
      ? '<form method="post" action="/admin/logout/"><button>Sign out</button></form>'
      : ""
  }</div></header><main>${content}</main></body></html>`);
}

const signInPage = (
  error = "",
) => `<form class="card in" method="post" action="/admin/login/">
<h1>Admin sign in</h1>
${error && `<p class="err" role="alert">${error}</p>`}
<label for="username">Username</label><input id="username" name="username" autocomplete="username" autocapitalize="none" required>
<label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required>
<button class="main">Sign in</button></form>`;

/** Buttons for answering, made from what the visitor typed. */
function replyLinks({ name, contact }) {
  const email = contact.match(/[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+/)?.[0];
  if (email) {
    return `<a class="b" href="mailto:${escape(encodeURIComponent(email).replace("%40", "@"))}?subject=${encodeURIComponent("Your website quote from WebWorry")}">Reply by email</a>`;
  }
  let digits = contact.replace(/\D/g, "").replace(/^00/, "");
  if (digits.length < 7 || digits.length > 15) return "";
  // A 10-digit number without a country code is taken as a US number.
  if (digits.length === 10 && !contact.includes("+")) digits = `1${digits}`;
  const hello = encodeURIComponent(
    `Hi ${name}, this is WebWorry. Thanks for asking about a website.`,
  );
  return `<a class="b" href="https://wa.me/${digits}?text=${hello}" target="_blank" rel="noopener noreferrer">WhatsApp</a>
<a class="b" href="tel:+${digits}">Call</a>`;
}

const formatTime = (date) =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone,
  }).format(date);

function listPage({ rows, total }, page) {
  const pages = Math.max(1, Math.ceil(total / perPage));
  const cards = rows
    .map(
      (
        row,
      ) => `<article class="card"><div class="top"><h2>${escape(row.name)}</h2>
<p class="mute"><time datetime="${row.created_at.toISOString()}">${formatTime(row.created_at)}</time></p></div>
<dl><dt>Contact</dt><dd>${escape(row.contact)}</dd><dt>Business</dt><dd>${escape(row.business_type)}</dd>
<dt>Package</dt><dd>${escape(row.package || "Not given")}</dd><dt>Message</dt><dd class="msg">${escape(row.message || "No message")}</dd></dl>
<div class="acts">${replyLinks(row)}<details><summary>Delete</summary><form method="post" action="/admin/delete/">
<input type="hidden" name="id" value="${row.id}"><input type="hidden" name="page" value="${page}">
<button class="danger">Delete permanently</button></form></details></div></article>`,
    )
    .join("\n");
  const links = [
    page > 1 && `<a class="b" href="/admin/?page=${page - 1}">Newer</a>`,
    `Page ${page} of ${pages}`,
    page < pages && `<a class="b" href="/admin/?page=${page + 1}">Older</a>`,
  ].filter(Boolean);
  return `<h1>Quote requests</h1><p class="mute">${total} in total, newest first. Times are Pakistan time.</p>
${cards || '<p class="card">No requests yet. They appear here when someone sends the quote form.</p>'}
${pages > 1 ? `<nav aria-label="Pages">${links.join("")}</nav>` : ""}`;
}

async function readForm(request) {
  let size = 0;
  const parts = [];
  for await (const part of request) {
    size += part.length;
    if (size > 5000) throw new Error("Too large");
    parts.push(part);
  }
  return new URLSearchParams(Buffer.concat(parts).toString("utf8"));
}

const cookieName = "ww_admin";
const tokenFrom = (request) =>
  (request.headers.cookie ?? "").match(/(?:^|;\s*)ww_admin=([\w-]+)/)?.[1] ??
  "";
const sessionKey = (token) => hash(token).toString("hex");

function isSignedIn(request) {
  const session = sessions.get(sessionKey(tokenFrom(request)));
  return Boolean(session && session.until > Date.now());
}

function cookie(request, value, seconds) {
  const secure =
    request.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
  return `${cookieName}=${value}; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=${seconds}${secure}`;
}

/** Forms on other websites can't act as a signed-in admin. */
function fromHere(request) {
  try {
    return new URL(request.headers.origin).host === request.headers.host;
  } catch {
    return false;
  }
}

function goBack(response, location = "/admin/") {
  response.writeHead(303, { Location: location });
  response.end();
}

const pageNumber = (value) =>
  /^[1-9]\d{0,5}$/.test(value ?? "") ? Number(value) : 1;

/** Answers every address under /admin/. */
export async function admin(request, response, path, query, visitor) {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("X-Robots-Tag", "noindex, nofollow");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "same-origin");

  if (!isSetUp()) {
    console.error(
      `Admin page is off. Set ADMIN_USERNAME, and ADMIN_PASSWORD with at least ${minPassword} characters.`,
    );
    return send(
      response,
      503,
      "Not set up",
      '<div class="card in"><h1>Not set up yet</h1><p>The admin sign-in details are missing on the server. See “Admin page” in the README.</p></div>',
    );
  }

  const signedIn = isSignedIn(request);

  if (request.method === "GET" || request.method === "HEAD") {
    if (path !== "/admin/") return goBack(response);
    if (!signedIn) return send(response, 200, "Sign in", signInPage());
    if (!hasDatabase()) {
      return send(
        response,
        503,
        "No database",
        '<div class="card"><h1>No database connected</h1><p>Set DATABASE_URL on the website’s service in Railway. New requests are saved from then on.</p></div>',
        true,
      );
    }
    try {
      const page = pageNumber(new URLSearchParams(query).get("page"));
      const result = await listQuotes(page, perPage);
      if (page > 1 && !result.rows.length) return goBack(response);
      return send(
        response,
        200,
        "Quote requests",
        listPage(result, page),
        true,
      );
    } catch (error) {
      console.error("Reading requests failed:", error.message);
      return send(
        response,
        503,
        "Database problem",
        '<div class="card"><h1>The database didn’t answer</h1><p>Reload in a moment. If it keeps happening, check the database in Railway.</p></div>',
        true,
      );
    }
  }

  if (request.method !== "POST") {
    response.writeHead(405, { Allow: "GET, POST" });
    return response.end();
  }
  if (!fromHere(request)) {
    response.writeHead(403);
    return response.end();
  }
  let form;
  try {
    form = await readForm(request);
  } catch {
    response.writeHead(400);
    return response.end();
  }

  if (path === "/admin/login/") {
    dropExpired(failures);
    dropExpired(sessions);
    const entry = failures.get(visitor) ?? {
      count: 0,
      until: Date.now() + failureMs,
    };
    if (entry.count >= maxFailures) {
      return send(
        response,
        429,
        "Sign in",
        signInPage("Too many attempts. Try again in 15 minutes."),
      );
    }
    const name = same(form.get("username") ?? "", process.env.ADMIN_USERNAME);
    const word = same(form.get("password") ?? "", process.env.ADMIN_PASSWORD);
    if (!name || !word) {
      entry.count += 1;
      failures.set(visitor, entry);
      return send(
        response,
        401,
        "Sign in",
        signInPage("That username or password isn’t right."),
      );
    }
    failures.delete(visitor);
    const token = randomBytes(32).toString("base64url");
    sessions.set(sessionKey(token), { until: Date.now() + sessionMs });
    response.setHeader("Set-Cookie", cookie(request, token, sessionMs / 1000));
    return goBack(response);
  }

  if (!signedIn) return goBack(response);

  if (path === "/admin/logout/") {
    sessions.delete(sessionKey(tokenFrom(request)));
    response.setHeader("Set-Cookie", cookie(request, "", 0));
    return goBack(response);
  }
  if (path === "/admin/delete/") {
    const id = form.get("id") ?? "";
    if (/^\d{1,18}$/.test(id)) {
      try {
        await deleteQuote(id);
      } catch (error) {
        console.error("Deleting a request failed:", error.message);
      }
    }
    return goBack(response, `/admin/?page=${pageNumber(form.get("page"))}`);
  }
  return goBack(response);
}
