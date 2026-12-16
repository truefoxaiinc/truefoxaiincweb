// GET-only rendered audit. Run on a built local candidate before deployment.
// Preview mode tests noindex independently from the normal production-mode build.
import { readFileSync } from "node:fs";
const base = new URL(process.argv[2] || "http://localhost:3000");
const preview = process.argv.includes("--preview");
const canonical = "https://truefoxaiinc.com";
if (!["http:", "https:"].includes(base.protocol) || base.username || base.password || base.pathname !== "/" || base.search || base.hash) throw new Error("Use a bare HTTP(S) origin.");
const source = readFileSync(new URL("../data/site.ts", import.meta.url), "utf8");
const registry = source.slice(source.indexOf("export const pages:"));
const marketing = ["/", ...[...registry.matchAll(/^[ \t]+slug:\s*"([a-z0-9-]+)",/gm)].map(match => "/" + match[1])];
if (marketing.length < 2) throw new Error("Marketing registry extraction failed.");
const sample = ["/", "/services", "/ai-smart-security", "/kochi", "/kitchener", "/blog/ai-cctv-security", "/contact"];
let failures = 0;
function report(name, pass, details = {}) {
  console.log(JSON.stringify({ name, ...details, result: pass ? "PASS" : "FAIL" }));
  if (!pass) failures++;
}
async function request(path) {
  const url = new URL(path, base);
  if (!path.startsWith("/") || path.startsWith("//") || url.origin !== base.origin) throw new Error("Refusing non-local audit request.");
  const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20_000) });
  return { res, body: await res.text() };
}
function decode(value = "") {
  return value.replace(/&#x([0-9a-f]+);|&#(\d+);|&(amp|quot|apos|lt|gt|nbsp);/gi, (all, hex, decimal, name) => {
    if (hex || decimal) {
      const code = parseInt(hex || decimal, hex ? 16 : 10);
      return code <= 0x10ffff ? String.fromCodePoint(code) : all;
    }
    return { amp: "&", quot: '"', apos: "'", lt: "<", gt: ">", nbsp: " " }[name.toLowerCase()] || all;
  });
}
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/(?:\s)([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m => [m[1].toLowerCase(), decode(m[2] ?? m[3] ?? m[4])]));
}
function tags(html, name) {
  return [...html.matchAll(new RegExp("<" + name + "\\b[^>]*>", "gi"))].map(m => attributes(m[0]));
}
function plain(html) { return decode(html.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim(); }
function metaNoindex(meta) {
  return meta.some(m => ["robots", "googlebot", "bingbot"].includes(m.name?.toLowerCase()) && /\bnoindex\b/i.test(m.content || ""));
}
function headerNoindex(res) { return /\bnoindex\b/i.test(res.headers.get("x-robots-tag") || ""); }
function noindex(res, meta) { return headerNoindex(res) || metaNoindex(meta); }
function canonicalPath(url) {
  if (url === canonical || url === canonical + "/") return "/";
  if (!url.startsWith(canonical + "/")) return null;
  const path = url.slice(canonical.length);
  return /^\/[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/.test(path) ? path : null;
}
const expected = path => canonical + (path === "/" ? "" : path);
const normalize = value => value === canonical + "/" ? canonical : value;
const titleOwners = new Map(), descriptionOwners = new Map(), internalLinks = new Set();
const audited = new Set();
function unique(owners, value, path) {
  if (!value) return false;
  const key = value.trim().replace(/\s+/g, " ").toLowerCase();
  const previous = owners.get(key);
  owners.set(key, path);
  return !previous || previous === path;
}
async function auditPage(path) {
  const { res, body } = await request(path);
  audited.add(path);
  const markup = body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "").replace(/<!--[\s\S]*?-->/g, "");
  const meta = tags(markup, "meta");
  const titles = [...markup.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map(m => plain(m[1]));
  const descriptions = meta.filter(m => m.name?.toLowerCase() === "description").map(m => m.content || "");
  const canonicals = tags(markup, "link").filter(m => m.rel?.toLowerCase() === "canonical").map(m => normalize(m.href));
  const h1 = [...markup.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map(m => plain(m[1]));
  const missingAlt = tags(markup, "img").filter(m => !Object.hasOwn(m, "alt")).length;
  let invalidJson = 0, blocks = 0;
  const nodes = [];
  for (const match of body.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (attributes(" " + match[1]).type !== "application/ld+json") continue;
    blocks++;
    try {
      const parsed = JSON.parse(match[2]);
      const entries = Array.isArray(parsed) ? parsed : parsed?.["@graph"] || [parsed];
      if (!Array.isArray(entries) || !entries.length || entries.some(n => !n || typeof n !== "object" || !n["@type"])) throw new Error("Invalid node");
      nodes.push(...entries);
    } catch { invalidJson++; }
  }
  const schemaTypes = nodes.flatMap(n => n["@type"]);
  const articleSchema = !path.startsWith("/blog/") || ["BlogPosting", "WebPage", "BreadcrumbList"].every(type => schemaTypes.includes(type));
  const titleUnique = titles.length === 1 && unique(titleOwners, titles[0], path);
  const descriptionUnique = descriptions.length === 1 && unique(descriptionOwners, descriptions[0], path);
  const social = ["og:title", "og:description", "og:image", "og:url"].every(property => meta.some(m => m.property === property && m.content)) &&
    meta.some(m => m.name === "twitter:card" && m.content) &&
    meta.some(m => m.property === "og:url" && normalize(m.content) === expected(path));
  const canonicalOK = canonicals.length === 1 && canonicals[0] === expected(path);
  const indexOK = preview ? metaNoindex(meta) && headerNoindex(res) : !noindex(res, meta);
  report("page " + path, res.status === 200 && titleUnique && descriptionUnique && canonicalOK && h1.length === 1 && Boolean(h1[0]) &&
    missingAlt === 0 && blocks > 0 && invalidJson === 0 && articleSchema && social && indexOK,
    { status: res.status, titleUnique, descriptionUnique, canonicalOK, h1Count: h1.length, missingAlt, blocks, invalidJson, articleSchema, schemaTypes, social, indexOK });
  for (const { href } of tags(markup, "a")) {
    if (!href || href.startsWith("#")) continue;
    try {
      const link = new URL(href, new URL(path, base));
      if (![base.origin, canonical].includes(link.origin) || !["https:", "http:"].includes(link.protocol)) continue;
      // HTML navigation only; do not fetch APIs, private sections or large asset downloads.
      if (/^\/(?:api|admin|_next)(?:\/|$)/.test(link.pathname) || /\.[a-z0-9]+$/i.test(link.pathname)) continue;
      internalLinks.add(link.pathname);
    } catch { report("malformed internal href on " + path, false); }
  }
}
try {
  const robots = await request("/robots.txt");
  const sitemap = await request("/sitemap.xml");
  const text = await request("/sitemap.txt");
  const xmlUrls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => decode(m[1]));
  const textUrls = text.body.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  const xmlPaths = xmlUrls.map(canonicalPath);
  const xmlUnique = new Set(xmlUrls.map(normalize)).size === xmlUrls.length;
  const same = JSON.stringify([...xmlUrls.map(normalize)].sort()) === JSON.stringify([...textUrls.map(normalize)].sort());
  const required = [...new Set([...marketing, ...sample])];
  const missing = preview ? [] : required.filter(path => !xmlPaths.includes(path));
  // Next.js emits "User-Agent"; robots directive names are case-insensitive.
  const userAgents = [...robots.body.matchAll(/^User-agent:[ \t]*([^\r\n#]+)[ \t]*$/gim)].map(match => match[1].trim().toLowerCase());
  const missingAgents = ["*", "Googlebot", "Bingbot", "OAI-SearchBot", "GPTBot", "ClaudeBot", "PerplexityBot"].filter(bot => !userAgents.includes(bot.toLowerCase()));
  const robotsPublic = !/^Disallow:\s*\/\s*$/im.test(robots.body) && /^Disallow:\s*\/api\/\s*$/im.test(robots.body) && missingAgents.length === 0;
  const sitemapDirectives = [...robots.body.matchAll(/^Sitemap:[ \t]*([^\r\n]+)$/gim)].map(match => match[1].trim());
  const sitemapOK = preview ? sitemapDirectives.length === 0 : sitemapDirectives.includes(canonical + "/sitemap.xml");
  report("robots", robots.res.status === 200 && robotsPublic && sitemapOK,
    { status: robots.res.status, missingAgents, robotsPublic, sitemapOK });
  report("sitemap parity and membership", sitemap.res.status === 200 && text.res.status === 200 && /<urlset\b/.test(sitemap.body) &&
    xmlUnique && same && !missing.length && xmlPaths.every(path => path && !/^\/admin(?:\/|$)/.test(path)) && (preview ? xmlUrls.length === 0 : xmlUrls.length > 0),
    { entries: xmlUrls.length, textEntries: textUrls.length, missing, same, xmlUnique });
  for (const path of preview ? required : [...new Set(xmlPaths.filter(Boolean))]) await auditPage(path);
  for (const path of [...internalLinks].filter(path => !audited.has(path))) {
    const { res } = await request(path);
    report("internal link " + path, res.status === 200, { status: res.status });
  }
  for (const path of ["/admin", "/admin/login"]) {
    const { res, body } = await request(path);
    report("private " + path, [200, 301, 302, 307, 308, 401, 403].includes(res.status) &&
      ([401, 403].includes(res.status) || (headerNoindex(res) && (res.status !== 200 || metaNoindex(tags(body, "meta"))))),
      { status: res.status, noindex: noindex(res, tags(body, "meta")), headerNoindex: headerNoindex(res), metaNoindex: metaNoindex(tags(body, "meta")) });
  }
  for (const path of ["/truefox-seo-audit-missing-route", "/blog/truefox-seo-audit-missing-article"]) {
    const { res, body } = await request(path);
    report("not found " + path, res.status === 404 && noindex(res, tags(body, "meta")), { status: res.status });
  }
  const llms = await request("/llms.txt");
  const lines = llms.body.split(/\r?\n/).filter(line => line.startsWith("- "));
  const links = lines.map(line => line.match(/^- \[[^\]]+\]\((https:\/\/truefoxaiinc\.com\/[^)]*)\)(?:: .+)?$/)?.[1]);
  report("llms link format", llms.res.status === 200 && /^# Truefox AI Inc\./.test(llms.body) && lines.length > 0 &&
    links.every(link => link && (link.endsWith("/llms-full.txt") || (preview ? canonicalPath(link) !== null : xmlPaths.includes(canonicalPath(link))))),
    { links: lines.length });
} catch (error) {
  report("audit execution", false, { error: error instanceof Error ? error.message : String(error) });
}
console.log(JSON.stringify({ mode: preview ? "preview" : "indexable", auditedPages: audited.size, failures }));
if (failures) process.exitCode = 1;
