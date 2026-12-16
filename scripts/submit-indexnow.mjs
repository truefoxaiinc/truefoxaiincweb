import { readFile, readdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const origin = "https://truefoxaiinc.com";
const host = new URL(origin).hostname;
const endpoint = "https://api.indexnow.org/indexnow";
const publicDir = new URL("../public/", import.meta.url);
const keyPattern = /^[a-f0-9]{32}$/;
const maxUrls = 100;
const usage = "Usage: npm run indexnow -- [--dry-run | --verify-live | --submit] https://truefoxaiinc.com/changed-page [...]";

export function parseArgs(args) {
  if (args.length === 1 && args[0] === "--help") return { mode: "help", urls: [] };
  const modes = args.filter(arg => arg.startsWith("--"));
  if (modes.length > 1 || modes.some(arg => !["--dry-run", "--verify-live", "--submit"].includes(arg))) {
    throw new Error("Choose at most one supported mode. " + usage);
  }
  const mode = modes[0]?.slice(2) || "dry-run";
  const urls = args.filter(arg => !arg.startsWith("--")).map(value => value === origin ? origin + "/" : value);
  if (!urls.length || urls.length > maxUrls) throw new Error("Provide 1 to " + maxUrls + " explicitly changed URLs.");
  const seen = new Set();
  for (const value of urls) {
    let url;
    try { url = new URL(value); } catch { throw new Error("Use absolute canonical HTTPS URLs."); }
    const validPath = /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(url.pathname);
    const blocked = /^\/(?:admin|api|_next|preview|draft)(?:\/|$)/i.test(url.pathname);
    if (url.origin !== origin || url.username || url.password || url.search || url.hash ||
        value !== origin + url.pathname || !validPath || blocked) {
      throw new Error("Only canonical public HTTPS page URLs on " + origin + " are allowed.");
    }
    if (seen.has(value)) throw new Error("Duplicate URLs are not allowed.");
    seen.add(value);
  }
  return { mode, urls };
}

export async function loadKey(dir = publicDir) {
  const names = (await readdir(dir, { withFileTypes: true }))
    .filter(entry => entry.isFile() && /^[a-f0-9]{32}\.txt$/.test(entry.name))
    .map(entry => entry.name);
  if (names.length !== 1) throw new Error("Expected exactly one dedicated 32-character IndexNow key file in public/.");
  const key = names[0].slice(0, -4);
  const contents = await readFile(new URL(names[0], dir), "utf8");
  if (contents.trim() !== key) throw new Error("IndexNow key file contents do not match its filename.");
  return key;
}

export async function run(args, { fetchImpl = globalThis.fetch, keyLoader = loadKey, log = console.log } = {}) {
  const { mode, urls } = parseArgs(args);
  if (mode === "help") { log(usage); return; }
  const key = await keyLoader();
  if (!keyPattern.test(key)) throw new Error("Invalid dedicated IndexNow key format.");
  const keyLocation = origin + "/" + key + ".txt";
  log(JSON.stringify({ mode, host, urlCount: urls.length, urls }));
  if (mode === "dry-run") {
    log("Dry-run passed: local key and URL syntax validated. No network requests made; production sitemap membership not yet verified.");
    return;
  }

  const get = async url => fetchImpl(url, { redirect: "error", signal: AbortSignal.timeout(20_000) });
  const keyResponse = await get(keyLocation);
  if (keyResponse.status !== 200 ||
      !/^text\/plain(?:;|$)/i.test(keyResponse.headers.get("content-type") || "") ||
      (await keyResponse.text()).trim() !== key) {
    throw new Error("Production key is not available as matching plain text. Do not submit until deployment is verified.");
  }
  const sitemap = await get(origin + "/sitemap.xml");
  if (sitemap.status !== 200) throw new Error("Production sitemap unavailable.");
  const xml = await sitemap.text();
  const published = new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1].trim()).map(value => value === origin ? origin + "/" : value));
  if (!published.size || urls.some(url => !published.has(url))) {
    throw new Error("All submitted URLs must exist in the current production sitemap.");
  }
  log("Production key and sitemap membership verified.");
  if (mode === "verify-live") {
    log("Verification only: no IndexNow submission made.");
    return;
  }

  const response = await fetchImpl(endpoint, {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(20_000),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList: urls })
  });
  const messages = {
    200: "Accepted by IndexNow; indexing is not guaranteed.",
    202: "Received; key validation pending. Check Bing Webmaster Tools before resubmitting.",
    400: "Invalid request. Review URL and request format.",
    403: "Key verification failed. Review deployed key file.",
    422: "Host, URL or key mismatch. Review configuration.",
    429: "Rate limited. Stop and review Retry-After before a later manual attempt."
  };
  log(JSON.stringify({ status: response.status, message: messages[response.status] || "Unexpected response; investigate before retrying.", ...(response.status === 429 ? { retryAfter: response.headers.get("retry-after") } : {}) }));
  if (![200, 202].includes(response.status)) throw new Error("IndexNow submission was not accepted. No automatic retry.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run(process.argv.slice(2)).catch(error => {
    // Do not print raw request errors, which may contain the key URL.
    console.error(error instanceof TypeError ? "Network or request error. Inspect connectivity and deployment before retrying." : error.message);
    process.exitCode = 1;
  });
}
