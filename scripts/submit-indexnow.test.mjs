import test from "node:test";
import assert from "node:assert/strict";
import { parseArgs, loadKey, run } from "./submit-indexnow.mjs";

const origin = "https://truefoxaiinc.com";
const url = origin + "/ai-smart-security";
const key = "0123456789abcdef0123456789abcdef";
const keyLoader = async () => key;
const log = () => {};

test("canonical input and default dry-run", () => {
  assert.deepEqual(parseArgs([url]), { mode: "dry-run", urls: [url] });
  assert.equal(parseArgs(["--submit", origin + "/"]).mode, "submit");
  assert.deepEqual(parseArgs([origin]), { mode: "dry-run", urls: [origin + "/"] });
});
test("rejects unsafe, noncanonical, duplicate and ambiguous input", () => {
  for (const args of [
    [], [url, url], [origin, origin + "/"], ["--submit", "--dry-run", url], ["--unknown", url],
    ["http://truefoxaiinc.com/"], ["https://www.truefoxaiinc.com/"],
    ["https://truefoxaiinc.com.evil.example/"], ["https://user@truefoxaiinc.com/"],
    [origin + "/admin/login"], [origin + "/api"], [origin + "/blog/a/"],
    [url + "?a=1"], [url + "#fragment"], [origin + "/a/../blog"], [origin + "/%61"],
    Array.from({ length: 101 }, (_, i) => origin + "/page-" + i)
  ]) assert.throws(() => parseArgs(args));
});
test("repository key matches filename and protocol format", async () => {
  assert.match(await loadKey(), /^[a-f0-9]{32}$/);
});
test("dry-run does not call fetch", async () => {
  await run([url], { keyLoader, log, fetchImpl: async () => assert.fail("network called") });
});
function mockFetch({ status = 200, validKey = true, published = true } = {}) {
  const calls = [];
  const fetchImpl = async (target, options) => {
    calls.push({ target, options });
    if (target === origin + "/" + key + ".txt") {
      return new Response(validKey ? key : "wrong", { headers: { "content-type": "text/plain" } });
    }
    if (target === origin + "/sitemap.xml") {
      return new Response("<urlset><url><loc>" + (published ? url : origin + "/other") + "</loc></url></urlset>");
    }
    assert.equal(target, "https://api.indexnow.org/indexnow");
    assert.equal(options.method, "POST");
    assert.deepEqual(JSON.parse(options.body), { host: "truefoxaiinc.com", key, keyLocation: origin + "/" + key + ".txt", urlList: [url] });
    return new Response("", { status, headers: { "retry-after": "60" } });
  };
  return { calls, fetchImpl };
}
test("live verification does only GET requests", async () => {
  const { calls, fetchImpl } = mockFetch();
  await run(["--verify-live", url], { keyLoader, log, fetchImpl });
  assert.equal(calls.length, 2);
  assert.ok(calls.every(call => !call.options.method));
});
test("homepage sitemap entry without trailing slash is accepted", async () => {
  const fetchImpl = async target => target.endsWith(".txt")
    ? new Response(key, { headers: { "content-type": "text/plain" } })
    : new Response("<urlset><url><loc>" + origin + "</loc></url></urlset>");
  await run(["--verify-live", origin], { keyLoader, log, fetchImpl });
});
test("submission refuses wrong key or unpublished URLs", async () => {
  for (const settings of [{ validKey: false }, { published: false }]) {
    const { calls, fetchImpl } = mockFetch(settings);
    await assert.rejects(run(["--submit", url], { keyLoader, log, fetchImpl }));
    assert.ok(calls.every(call => !call.options.method));
  }
});
test("mock submissions accept 200/202 and never retry failures", async () => {
  for (const status of [200, 202, 400, 403, 422, 429, 500]) {
    const { calls, fetchImpl } = mockFetch({ status });
    const result = run(["--submit", url], { keyLoader, log, fetchImpl });
    if ([200, 202].includes(status)) await result; else await assert.rejects(result);
    assert.equal(calls.filter(call => call.options.method === "POST").length, 1);
  }
});
