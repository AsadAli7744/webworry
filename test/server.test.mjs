/** Run with: npm run build && npm test */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { request } from "node:http";
import { after, before, test } from "node:test";
import { redirects } from "../redirects.mjs";
import { closeDatabase } from "../quotes.mjs";
import { server } from "../server.mjs";

// The tests must not touch the real database or send real email.
for (const name of [
  "DATABASE_URL",
  "RESEND_API_KEY",
  "ADMIN_USERNAME",
  "ADMIN_PASSWORD",
])
  delete process.env[name];

let port;
before(
  () =>
    new Promise((done) =>
      server.listen(0, () => {
        port = server.address().port;
        done();
      }),
    ),
);
after(() => server.close());

const get = (path, { headers = {}, method = "GET", body } = {}) =>
  new Promise((resolve, reject) => {
    const call = request({ port, path, method, headers }, (response) => {
      let text = "";
      response.setEncoding("utf8");
      response.on("data", (part) => (text += part));
      response.on("end", () =>
        resolve({
          status: response.statusCode,
          location: response.headers.location,
          headers: response.headers,
          text,
        }),
      );
    });
    call.on("error", reject);
    call.end(body);
  });

test("every page in the sitemap loads and names itself as the main address", async () => {
  const urls = [
    ...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
  ].map((m) => m[1]);
  assert.ok(urls.length >= 20);
  for (const url of urls) {
    assert.ok(url.startsWith("https://www.webworry.com/"), url);
    const page = await get(new URL(url).pathname);
    assert.equal(page.status, 200, url);
    assert.ok(page.text.includes(`<link rel="canonical" href="${url}"`), url);
    assert.equal(page.text.match(/<h1[\s>]/g)?.length, 1, url);
  }
});

test("internal links on every page work without a redirect", async () => {
  const urls = [
    ...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
  ].map((m) => new URL(m[1]).pathname);
  const links = new Set();
  for (const url of urls) {
    for (const [, href] of (await get(url)).text.matchAll(
      /<a [^>]*href="(\/[^"#]*)/g,
    ))
      links.add(href);
  }
  for (const link of links) assert.equal((await get(link)).status, 200, link);
});

test("missing pages return 404, not the home page", async () => {
  for (const path of [
    "/themes/",
    "/does-not-exist",
    "/services/software-development/",
    "/free-website-checker",
    "/%E0%A4%A",
    "/constructor/",
    "/__proto__/",
  ]) {
    const page = await get(path);
    assert.equal(page.status, 404, path);
    assert.match(page.text, /find that page/);
    assert.match(page.text, /noindex/);
  }
});

test("webworry.com goes to the same page on www in one step", async () => {
  const headers = { host: "webworry.com" };
  for (const [from, to] of [
    ["/", "/"],
    ["/pricing/", "/pricing/"],
    ["/pricing", "/pricing/"],
    ["/sitemap.xml", "/sitemap.xml"],
    ["/pricing/?utm=a?b", "/pricing/?utm=a?b"],
    ["/100-dollar-website", "/pricing/"],
    ["//evil.com/", "/evil.com/"],
  ]) {
    const page = await get(from, { headers });
    assert.equal(page.status, 308, from);
    assert.equal(page.location, `https://www.webworry.com${to}`, from);
  }
});

test("http goes to https, and https isn't redirected again", async () => {
  const host = "www.webworry.com";
  assert.equal(
    (await get("/about/", { headers: { host, "x-forwarded-proto": "http" } }))
      .location,
    "https://www.webworry.com/about/",
  );
  assert.equal(
    (await get("/about/", { headers: { host, "x-forwarded-proto": "https" } }))
      .status,
    200,
  );
});

test("old addresses reach a page that exists, in one step", async () => {
  for (const from of Object.keys(redirects)) {
    for (const path of [from, from.slice(0, -1)]) {
      const page = await get(path);
      assert.equal(page.status, 308, path);
      assert.notEqual(page.location, "/", path);
      assert.equal(
        (await get(page.location)).status,
        200,
        `${path} to ${page.location}`,
      );
    }
  }
});

test("no redirect leaves the site, and files outside out/ stay private", async () => {
  assert.equal((await get("//evil.com/%2e%2e")).status, 404);
  for (const path of [
    "/../package.json",
    "/%2e%2e/package.json",
    "/..%2fserver.mjs",
    "/%2e%2e%5cserver.mjs",
  ]) {
    assert.equal((await get(path)).status, 404, path);
  }
  assert.ok(existsSync("package.json"));
});

const answers = {
  name: "Sam",
  reach: "sam@example.com",
  type: "Startup",
  package: "Basic, $100",
  message: "Hello",
};
const send = (body, visitor) =>
  get("/api/quote", {
    method: "POST",
    body: typeof body === "string" ? body : JSON.stringify(body),
    headers: { "x-real-ip": visitor },
  });

test("the quote form emails the answers", async (t) => {
  process.env.RESEND_API_KEY = "test";
  const calls = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    calls.push({ url, body: JSON.parse(options.body) });
    return { ok: true };
  });
  const reply = await send(
    { ...answers, name: "Sam\r\nBcc: x@example.com" },
    "a",
  );
  delete process.env.RESEND_API_KEY;
  assert.equal(reply.status, 200);
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0].body.to, ["hello@webworry.com"]);
  assert.equal(calls[0].body.reply_to, "sam@example.com");
  assert.ok(!/[\r\n]/.test(calls[0].body.subject));
  assert.match(calls[0].body.text, /Hello/);
});

test("the form is told when an email can't be sent", async (t) => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await send(answers, "b")).status, 503);
  process.env.RESEND_API_KEY = "test";
  t.mock.method(globalThis, "fetch", async () => ({ ok: false, status: 500 }));
  t.mock.method(console, "error", () => {});
  assert.equal((await send(answers, "b")).status, 502);
  delete process.env.RESEND_API_KEY;
});

test("bad, oversized and repeated requests are refused", async () => {
  assert.equal((await send("not json", "c")).status, 400);
  assert.equal((await send("null", "c")).status, 400);
  assert.equal((await send({ ...answers, name: "" }, "c")).status, 400);
  assert.equal(
    (await send({ ...answers, message: "x".repeat(20000) }, "c")).status,
    400,
  );
  assert.equal((await get("/api/quote")).status, 405);
  for (let i = 0; i < 5; i += 1)
    assert.equal((await send(answers, "d")).status, 503);
  assert.equal((await send(answers, "d")).status, 429);
});

test("articles link to a service, titles fit in search results, and package names are current", async () => {
  const pages = [
    ...readFileSync("out/sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g),
  ].map((m) => new URL(m[1]).pathname);
  const titles = new Set();
  for (const path of pages) {
    const { text } = await get(path);
    const title = text
      .match(/<title>(.*?)<\/title>/)[1]
      .replaceAll("&amp;", "&");
    assert.ok(title.length <= 60, `${title.length}: ${title}`);
    assert.ok(!titles.has(title), title);
    titles.add(title);
    assert.doesNotMatch(text, /(Starter|Business|Advanced) package/, path);
    if (/^\/blog\/./.test(path)) {
      const article = text.match(/<article[\s\S]*?<aside/)[0];
      assert.match(article, /href="\/(services|pricing)\//, path);
    }
  }
});

test("files for Google, AI assistants and security researchers are served", async () => {
  for (const path of [
    "/google7db4b8047e747705.html",
    "/llms.txt",
    "/llms-full.txt",
    "/robots.txt",
    "/.well-known/security.txt",
  ]) {
    assert.equal((await get(path)).status, 200, path);
  }
  assert.match((await get("/llms.txt")).text, /Standard, \$249/);
});

test("copies of a page don't answer as pages of their own", async () => {
  for (const path of ["/404/", "/404.html", "/_not-found/"])
    assert.equal((await get(path)).status, 404, path);
  for (const [from, to] of [
    ["/index.html", "/"],
    ["/pricing/index.html", "/pricing/"],
    ["/pricing//", "/pricing/"],
    ["/Pricing", "/pricing/"],
    ["/PRICING/?a=B", "/pricing/?a=B"],
  ]) {
    const page = await get(from);
    assert.equal(page.status, 308, from);
    assert.equal(page.location, to, from);
  }
  const missing = await get("/nope/");
  assert.doesNotMatch(missing.text, /content="index/);
  assert.equal(
    (await get("/pricing/index.txt")).headers["x-robots-tag"],
    "noindex",
  );
  assert.equal((await get("/llms.txt")).headers["x-robots-tag"], undefined);
});

test("unchanged pages aren't downloaded again", async () => {
  const first = await get("/pricing/");
  const again = await get("/pricing/", {
    headers: { "if-none-match": first.headers.etag },
  });
  assert.equal(again.status, 304);
  assert.equal(again.text, "");
});

test("every page has a share picture that exists", async () => {
  for (const [, url] of readFileSync("out/sitemap.xml", "utf8").matchAll(
    /<loc>(.*?)<\/loc>/g,
  )) {
    const { text } = await get(new URL(url).pathname);
    const image = text.match(/property="og:image" content="([^"]+)"/)[1];
    assert.equal((await get(new URL(image).pathname)).status, 200, url);
  }
});

const user = "irfan";
const password = "correct horse <battery>";
const adminForm = (path, fields, { cookie = "", origin, visitor = "x" } = {}) =>
  get(path, {
    method: "POST",
    body: new URLSearchParams(fields).toString(),
    headers: {
      cookie,
      origin: origin ?? `http://localhost:${port}`,
      host: `localhost:${port}`,
      "x-real-ip": visitor,
    },
  });

test("the admin page stays shut until it is set up", async (t) => {
  t.mock.method(console, "error", () => {});
  assert.equal((await get("/admin/")).status, 503);
  process.env.ADMIN_USERNAME = user;
  process.env.ADMIN_PASSWORD = "short";
  assert.equal((await get("/admin/")).status, 503);
  process.env.ADMIN_PASSWORD = password;
  const page = await get("/admin/");
  assert.equal(page.status, 200);
  assert.match(page.text, /Admin sign in/);
  assert.match(page.headers["x-robots-tag"], /noindex/);
  assert.equal(page.headers["cache-control"], "no-store");
  assert.equal((await get("/admin")).location, "/admin/");
});

test("only the right details sign in, and guessing is stopped", async () => {
  const good = { username: user, password };
  assert.equal(
    (await adminForm("/admin/login/", { ...good, password: "no" })).status,
    401,
  );
  assert.equal(
    (await adminForm("/admin/login/", { ...good, username: "no" })).status,
    401,
  );
  assert.equal(
    (await adminForm("/admin/login/", good, { origin: "https://evil.com" }))
      .status,
    403,
  );
  for (let i = 0; i < 5; i += 1)
    await adminForm("/admin/login/", { password: "no" }, { visitor: "y" });
  assert.equal(
    (await adminForm("/admin/login/", good, { visitor: "y" })).status,
    429,
  );
  assert.match(
    (await get("/admin/", { headers: { cookie: "ww_admin=made-up" } })).text,
    /Admin sign in/,
  );
});

const database = process.env.TEST_DATABASE_URL;
test(
  "requests are saved, listed safely and deleted only by the admin",
  { skip: !database && "Set TEST_DATABASE_URL to run this" },
  async () => {
    process.env.DATABASE_URL = database;
    try {
      const name = `<script>alert(1)</script> ${Date.now()}`;
      const sent = await send(
        { ...answers, name, message: "Line 1\n'); DROP TABLE x;--\0" },
        "db",
      );
      assert.equal(sent.status, 200);
      assert.doesNotMatch((await get("/admin/")).text, /DROP TABLE/);

      const login = await adminForm(
        "/admin/login/",
        { username: user, password },
        { visitor: "z" },
      );
      assert.equal(login.status, 303);
      const [set] = login.headers["set-cookie"];
      assert.match(set, /HttpOnly; SameSite=Strict/);
      const cookie = set.split(";")[0];
      const list = async () =>
        (await get("/admin/", { headers: { cookie } })).text;

      let text = await list();
      assert.ok(!text.includes("<script>"));
      assert.match(text, /&lt;script&gt;/);
      assert.match(text, /DROP TABLE/);
      const id = text.match(/name="id" value="(\d+)"/)[1];

      await adminForm("/admin/delete/", { id });
      assert.match(await list(), new RegExp(`value="${id}"`));
      await adminForm(
        "/admin/delete/",
        { id },
        { cookie, origin: "https://evil.com" },
      );
      assert.match(await list(), new RegExp(`value="${id}"`));
      await adminForm("/admin/delete/", { id }, { cookie });
      assert.doesNotMatch(await list(), new RegExp(`value="${id}"`));

      await adminForm("/admin/logout/", {}, { cookie });
      assert.match(await list(), /Admin sign in/);
    } finally {
      await closeDatabase();
      delete process.env.DATABASE_URL;
    }
  },
);

test("a broken database falls back to email, then to WhatsApp", async (t) => {
  t.mock.method(console, "error", () => {});
  process.env.DATABASE_URL = "postgres://a:b@127.0.0.1:1/none";
  try {
    assert.equal((await send(answers, "e")).status, 502);
    process.env.RESEND_API_KEY = "test";
    t.mock.method(globalThis, "fetch", async () => ({ ok: true }));
    assert.equal((await send(answers, "e")).status, 200);
  } finally {
    await closeDatabase();
    delete process.env.DATABASE_URL;
    delete process.env.RESEND_API_KEY;
  }
});
