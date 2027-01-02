// Builds the site against a made-up API, starts it, and visits it like a browser
// without JavaScript. The live API is never called.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import http from "node:http";
import { spawn, spawnSync } from "node:child_process";
import { ukPostsA } from "../src/data/blogPostsA.js";
import { ukPostsB } from "../src/data/blogPostsB.js";

const API = 4997, WEB = 4998, SITE = `http://127.0.0.1:${WEB}`;
const NEXT = "node_modules/next/dist/bin/next";
const env = { ...process.env, NODE_ENV: "production", NEXT_DIST: ".next-test", NEXT_PUBLIC_API_URL: `http://127.0.0.1:${API}/api`, NEXT_TELEMETRY_DISABLED: "1" };

const story = { slug: "test-story", title: "Test story about rates", category: "rates", date: "2026-12-20", updatedAt: "2026-12-20", excerpt: "A short summary that is long enough to be a search description.", content: "<p>The story text.</p>", words: 4 };
const post = { slug: "test-guide", title: "Test guide to buying", category: "home-buying", date: "2026-12-20", updatedAt: "2026-12-20", excerpt: "A short summary that is long enough to be a search description.", content: "<p>The guide text. <a href=\"https://example.com/\">Outside</a></p>", words: 4, faqs: [] };
// The live guides come from the admin panel; the copies in the code stand in for them.
const guides = [...ukPostsA, ...ukPostsB];
const answers = { "/news": [story], "/news/test-story": story, "/news/never-read": story, "/posts": [post, ...guides], "/posts/home-buying/test-guide": post, ...Object.fromEntries(guides.map((g) => [`/posts/${g.category}/${g.slug}`, g])), "/faqs": [], "/seo-pages": [], "/settings": {} };
let down = false, web;
const api = http.createServer((req, res) => {
  const data = answers[req.url.replace("/api/public/UK", "")];
  res.writeHead(down ? 503 : data ? 200 : 404, { "Content-Type": "application/json" });
  res.end(JSON.stringify(down || !data ? { error: "no" } : { data }));
});
const get = async (path) => { const r = await fetch(SITE + path, { redirect: "manual" }); return { status: r.status, headers: r.headers, html: await r.text() }; };

before(async () => {
  fs.rmSync(".next-test", { recursive: true, force: true }); // no answers kept from the last run
  await new Promise((ok) => api.listen(API, "127.0.0.1", ok));
  await new Promise((ok, no) => {
    let log = "";
    const b = spawn(process.execPath, [NEXT, "build"], { env });
    b.stdout.on("data", (d) => (log += d)); b.stderr.on("data", (d) => (log += d));
    b.on("exit", (code) => (code ? no(new Error(log)) : ok()));
  });
  web = spawn(process.execPath, [NEXT, "start", "-p", String(WEB), "-H", "127.0.0.1"], { env, stdio: "ignore" });
  for (let i = 0; i < 60; i++) { try { await fetch(SITE); return; } catch { await new Promise((r) => setTimeout(r, 500)); } }
  throw new Error("The site did not start.");
}, { timeout: 240_000 });

after(() => {
  if (process.platform === "win32" && web) spawnSync("taskkill", ["/PID", String(web.pid), "/T", "/F"]);
  else web?.kill();
  api.close(); api.closeAllConnections();
});

test("every page in the sitemap opens, with one heading, a title and no broken links", async () => {
  const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)/g)].map((m) => new URL(m[1]).pathname);
  const maps = locs((await get("/sitemap.xml")).html);
  const pages = [...new Set((await Promise.all(maps.map((m) => get(m)))).flatMap((r) => locs(r.html)))];
  assert.ok(pages.length > 35, `only ${pages.length} pages`);
  assert.ok(pages.includes("/news-insights/test-story") && pages.includes("/blog/home-buying/test-guide"));
  const links = new Set(), images = new Set(), bad = [];
  for (let i = 0; i < pages.length; i += 6) await Promise.all(pages.slice(i, i + 6).map(async (p) => {
    const { status, html } = await get(p);
    if (status !== 200) return bad.push(`${p} ${status}`);
    if ((html.match(/<h1[\s>]/g) || []).length !== 1) bad.push(`${p} h1`);
    if (!/<title>[^<]{10,}/.test(html) || !/name="description" content="[^"]{40,}/.test(html) || !/rel="canonical"/.test(html)) bad.push(`${p} title, description or canonical`);
    for (const m of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) links.add(m[1]);
    for (const m of html.matchAll(/<img [^>]*>/g)) for (const f of m[0].matchAll(/\/images\/[\w./-]+\.webp/g)) images.add(f[0]);
  }));
  for (const f of images) if (!fs.existsSync(`public${f}`)) bad.push(`missing ${f}`);
  for (const l of links) if (!pages.includes(l)) { const { status } = await get(l); if (status !== 200) bad.push(`link ${l} ${status}`); }
  assert.deepEqual(bad, []);
});

test("old addresses still redirect, and unknown ones are not found", async () => {
  const r = await get("/properties/some-old-listing");
  assert.equal(r.status, 308);
  assert.equal(r.headers.get("location"), "/top-uk-cities");
  const lost = await get("/no-such-page");
  assert.equal(lost.status, 404);
  assert.match(lost.html, /find that page/);
});

test("security headers", async () => {
  const { headers } = await get("/");
  assert.match(headers.get("content-security-policy"), /object-src 'none'/);
  assert.match(headers.get("strict-transport-security"), /max-age=31536000/);
  assert.equal(headers.get("x-content-type-options"), "nosniff");
  assert.equal(headers.get("x-powered-by"), null);
});

test("linked pages do not make the browser download their photos early", async () => {
  const r = await fetch(`${SITE}/advisor/buying`, { headers: { RSC: "1" } });
  assert.doesNotMatch(await r.text(), /:HL\[[^\]]*"image"/);
});

test("articles carry no links to other websites", async () => {
  const { html } = await get("/blog/home-buying/test-guide");
  assert.match(html, /The guide text/);
  assert.doesNotMatch(html, /href="https:\/\/example\.com/);
});

test("when the API is down, pages stay up and a story is never called missing", async () => {
  assert.equal((await get("/news-insights/test-story")).status, 200);
  assert.equal((await get("/news-insights/not-a-story")).status, 404);
  down = true;
  assert.equal((await get("/news-insights/test-story")).status, 200);
  assert.equal((await get("/news-insights/never-read")).status, 500);
  for (const p of ["/", "/blog", "/news-insights", "/contact-us"]) assert.equal((await get(p)).status, 200, p);
  down = false;
});
