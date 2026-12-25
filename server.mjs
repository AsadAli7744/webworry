/**
 * Serves the finished website in out/.
 *
 * - webworry.com and http:// addresses go to https://www.webworry.com
 * - addresses from the old website go to their closest new page
 * - anything else that doesn't exist gets 404.html with a 404 status
 * - POST /api/quote saves and emails the quote form (see README, "How the quote form works")
 * - /admin/ lists the saved requests (see admin.mjs)
 */
import { createReadStream, realpathSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { constants, createBrotliCompress, createGzip } from "node:zlib";
import { admin } from "./admin.mjs";
import { hasDatabase, saveQuote } from "./quotes.mjs";
import { redirects } from "./redirects.mjs";

const root = fileURLToPath(new URL("./out", import.meta.url));
const port = Number(process.env.PORT) || 3100;
const mainHost = "www.webworry.com";
const otherHosts = new Set(["webworry.com"]);

const types = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};
const compressed = new Set([
  ".css",
  ".html",
  ".js",
  ".json",
  ".svg",
  ".txt",
  ".xml",
]);

const isFile = (path) => statSync(path, { throwIfNoEntry: false })?.isFile();

/** The file for a decoded path, or undefined. Never leaves out/. */
function findFile(path) {
  if (path.includes("\0") || /(^|[/\\])\.\.([/\\]|$)/.test(path))
    return undefined;
  const full = join(root, path);
  if (full !== root && !full.startsWith(root + sep)) return undefined;
  return path.endsWith("/")
    ? [join(full, "index.html")].find(isFile)
    : [full].find(isFile);
}

const withSlash = (path) => (path.endsWith("/") ? path : `${path}/`);

/** Copies of the page-not-found page. They must never answer as normal pages. */
const isNotFoundCopy = (path) =>
  /^\/(404(\.html|\/.*)?|_not-found\/.*)$/.test(path);

/** The one address a page should have: single slashes, no index.html, lower case. */
function tidy(path) {
  const single = path.replace(/\/{2,}/g, "/").replace(/\/index\.html$/, "/");
  if (single !== path && findFile(single)) return single;
  const lower = withSlash(single.toLowerCase());
  return lower !== withSlash(path) && findFile(lower) ? lower : undefined;
}

function redirectFor(path) {
  const targets = Object.hasOwn(redirects, withSlash(path))
    ? redirects[withSlash(path)]
    : undefined;
  return targets?.find(findFile);
}

function cacheFor(path) {
  if (path.startsWith("/_next/static/")) {
    return "public, max-age=31536000, immutable";
  }
  if (/\.(webp|jpg|png|ico)$/.test(path)) return "public, max-age=604800";
  return "no-cache";
}

const safety = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

function goTo(response, location) {
  response.writeHead(308, {
    ...safety,
    Location: location,
    "Cache-Control": "public, max-age=3600",
  });
  response.end();
}

function sendFile(request, response, file, status, cache) {
  const type = extname(file);
  const canZip = compressed.has(type);
  const accepts = canZip ? (request.headers["accept-encoding"] ?? "") : "";
  const zip = /\bbr\b/.test(accepts)
    ? "br"
    : /\bgzip\b/.test(accepts)
      ? "gzip"
      : undefined;
  const { size, mtimeMs } = statSync(file);
  const etag = `W/"${size.toString(36)}-${Math.trunc(mtimeMs).toString(36)}"`;
  const headers = {
    ...safety,
    "Cache-Control": cache,
    ETag: etag,
    ...(canZip && { Vary: "Accept-Encoding" }),
    ...(request.headers["x-forwarded-proto"] === "https" && {
      "Strict-Transport-Security": "max-age=15552000",
    }),
    // Next.js keeps a data copy of every page. Search engines don't need them.
    ...(type === ".txt" &&
      /(^|[/\\])(index|__next[^/\\]*)\.txt$/.test(file) && {
        "X-Robots-Tag": "noindex",
      }),
  };
  if (status === 200 && request.headers["if-none-match"] === etag) {
    response.writeHead(304, headers);
    return response.end();
  }
  response.writeHead(status, {
    ...headers,
    "Content-Type": types[type] ?? "application/octet-stream",
    ...(zip ? { "Content-Encoding": zip } : { "Content-Length": size }),
  });
  if (request.method === "HEAD") return response.end();
  const body = createReadStream(file);
  body.on("error", () => response.destroy());
  if (zip === "br") {
    const params = { [constants.BROTLI_PARAM_QUALITY]: 5 };
    body.pipe(createBrotliCompress({ params })).pipe(response);
  } else if (zip) body.pipe(createGzip()).pipe(response);
  else body.pipe(response);
}

// ---------------------------------------------------------------- quote form

const maxBody = 10_000;
const perVisitor = 5;
const windowMs = 10 * 60 * 1000;
const visits = new Map();

function tooMany(visitor) {
  const now = Date.now();
  if (visits.size > 5000) {
    for (const [key, value] of visits)
      if (value.until <= now) visits.delete(key);
  }
  const entry = visits.get(visitor);
  if (!entry || entry.until <= now) {
    visits.set(visitor, { count: 1, until: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > perVisitor;
}

async function readJson(request) {
  let size = 0;
  const parts = [];
  for await (const part of request) {
    size += part.length;
    if (size > maxBody) throw new Error("Too large");
    parts.push(part);
  }
  return JSON.parse(Buffer.concat(parts).toString("utf8"));
}

const clean = (value, max) =>
  typeof value === "string"
    ? value.replaceAll("\0", "").trim().slice(0, max)
    : "";
const oneLine = (value) => value.replace(/\s+/g, " ");

function json(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(body));
}

const visitorOf = (request) =>
  clean(request.headers["x-real-ip"], 60) || request.socket.remoteAddress;

async function emailQuote({ name, reach, type, plan, message }) {
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(10_000),
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        process.env.CONTACT_FROM_EMAIL ??
        "WebWorry website <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL ?? "hello@webworry.com"],
      ...(/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(reach) && {
        reply_to: reach,
      }),
      subject: `Website quote: ${name}, ${type}`,
      text: [
        `Name: ${name}`,
        `Reach them at: ${reach}`,
        `Business: ${type}`,
        `Package: ${plan || "Not given"}`,
        "",
        message || "No message.",
      ].join("\n"),
    }),
  });
  if (!sent.ok) throw new Error(`Resend answered ${sent.status}`);
}

/**
 * Saves the request, emails it, or both. One of the two is enough.
 * Any answer other than { ok: true } makes the form offer WhatsApp or email.
 */
async function quote(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return json(response, 405, { ok: false });
  }
  let body;
  try {
    body = await readJson(request);
    if (!body || typeof body !== "object") throw new Error("Not an object");
  } catch {
    return json(response, 400, { ok: false });
  }
  // A field people can't see. Only bots fill it in.
  if (clean(body.website, 100)) return json(response, 200, { ok: true });

  const name = oneLine(clean(body.name, 80));
  const reach = oneLine(clean(body.reach, 120));
  const type = oneLine(clean(body.type, 80));
  const plan = oneLine(clean(body.package, 60));
  const message = clean(body.message, 3000);
  if (!name || !reach || !type) return json(response, 400, { ok: false });

  if (tooMany(visitorOf(request))) return json(response, 429, { ok: false });

  const answers = { name, reach, type, plan, message };
  const canEmail = Boolean(process.env.RESEND_API_KEY);
  if (!hasDatabase() && !canEmail) return json(response, 503, { ok: false });

  let saved = false;
  if (hasDatabase()) {
    try {
      await saveQuote(answers);
      saved = true;
    } catch (error) {
      console.error("Saving a quote failed:", error.message);
    }
  }
  const email = canEmail
    ? emailQuote(answers).then(
        () => true,
        (error) => {
          console.error("Quote email failed:", error.message);
          return false;
        },
      )
    : false;
  // Once it's saved, the visitor doesn't have to wait for the email.
  const ok = saved || (await email);
  return json(response, ok ? 200 : 502, { ok });
}

// -------------------------------------------------------------------- server

export const server = createServer((request, response) => {
  // Kept as text, because new URL() would read "//name" as a host.
  const [rawPath, ...rest] = (request.url ?? "/").split("?");
  const query = rest.length ? `?${rest.join("?")}` : "";
  const cleanPath = rawPath.replace(/^[/\\]+/, "/");
  let path;
  try {
    path = decodeURIComponent(cleanPath);
  } catch {
    return sendFile(request, response, join(root, "404.html"), 404, "no-cache");
  }

  const host = (request.headers.host ?? "").toLowerCase().replace(/:\d+$/, "");
  const plainHttp =
    host === mainHost && request.headers["x-forwarded-proto"] === "http";
  if (otherHosts.has(host) || plainHttp) {
    // Straight to the final address, so there is one redirect and not a chain.
    const next =
      redirectFor(path) ??
      (findFile(path) || !findFile(withSlash(path))
        ? cleanPath
        : withSlash(cleanPath));
    return goTo(response, `https://${mainHost}${next}${query}`);
  }

  if (path === "/api/quote") return void quote(request, response);

  if (path === "/admin") return goTo(response, `/admin/${query}`);
  if (path.startsWith("/admin/")) {
    return void admin(
      request,
      response,
      withSlash(path),
      query,
      visitorOf(request),
    ).catch((error) => {
      console.error("Admin page failed:", error.message);
      response.destroy();
    });
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    return response.end();
  }

  // Redirects win over files, so a retired page can't linger in the build.
  const moved = redirectFor(path);
  if (moved) return goTo(response, `${moved}${query}`);

  if (isNotFoundCopy(path)) {
    return sendFile(request, response, join(root, "404.html"), 404, "no-cache");
  }
  const better = tidy(path);
  if (better) return goTo(response, `${encodeURI(better)}${query}`);

  const file = findFile(path);
  if (file) return sendFile(request, response, file, 200, cacheFor(path));
  if (findFile(withSlash(path))) {
    return goTo(response, `${withSlash(cleanPath)}${query}`);
  }
  return sendFile(request, response, join(root, "404.html"), 404, "no-cache");
});

const startedDirectly =
  process.argv[1] &&
  realpathSync(process.argv[1]) === fileURLToPath(import.meta.url);

if (startedDirectly) {
  // Lets you keep the variables in a .env file on your own computer.
  const env = fileURLToPath(new URL("./.env", import.meta.url));
  if (isFile(env)) process.loadEnvFile?.(env);

  if (!isFile(join(root, "index.html"))) {
    console.error("Run npm run build first. It creates the out folder.");
    process.exit(1);
  }
  server.on("error", (error) => {
    console.error(
      error.code === "EADDRINUSE"
        ? `Port ${port} is already in use. The website may already be running at http://localhost:${port}`
        : error.message,
    );
    process.exit(1);
  });
  server.listen(port, () => {
    console.log(`WebWorry is running at http://localhost:${port}`);
  });
}
