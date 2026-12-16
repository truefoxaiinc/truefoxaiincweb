import test from "node:test";
import assert from "node:assert/strict";
import { allowsIndexing, isCanonicalSlug, canonicalUrl, validModifiedDate, buildSitemapEntries } from "../lib/seo-policy.ts";

const origin = "https://truefoxaiinc.com";
const publishedAt = "2026-11-04T00:00:00.000Z";
const post = { slug: "ai-cctv-security", publishedAt, updatedAt: publishedAt };

test("production default remains indexable; development and staging do not", () => {
  assert.equal(allowsIndexing({ NODE_ENV: "production" }), true);
  assert.equal(allowsIndexing({ NODE_ENV: "production", TRUEFOX_SEO_NOINDEX: "0", VERCEL_ENV: "production" }), true);
  for (const env of [{}, { NODE_ENV: "development" }, { NODE_ENV: "production", TRUEFOX_SEO_NOINDEX: "1" }, { NODE_ENV: "production", VERCEL_ENV: "preview" }]) {
    assert.equal(allowsIndexing(env), false);
  }
});
test("canonical paths preserve root and nested content URLs", () => {
  assert.equal(canonicalUrl(origin, "/"), origin);
  assert.equal(canonicalUrl(origin, "/ai-smart-security"), `${origin}/ai-smart-security`);
  assert.equal(canonicalUrl(origin + "/", "/blog/ai-cctv-security"), `${origin}/blog/ai-cctv-security`);
});
test("unsafe or noncanonical content paths are rejected", () => {
  for (const path of ["", "//evil.test", "/../admin", "/abc/", "/abc?x=y", "/abc#x", "/%2fadmin", "/Abc", "/abc//def", "/abc\n"]) assert.throws(() => canonicalUrl(origin, path));
  for (const slug of [null, 7, "a b", "a/b", "Upper", " leading", "trailing-", "x--y", "abc\n"]) assert.equal(isCanonicalSlug(slug), false);
  assert.equal(isCanonicalSlug("ai-cctv-security"), true);
});
test("last modified date falls back to the publication date", () => {
  assert.equal(validModifiedDate("bad", publishedAt), publishedAt);
  assert.equal(validModifiedDate("2025-01-01", publishedAt), publishedAt);
  assert.equal(validModifiedDate("2026-12-01", publishedAt), "2026-12-01");
});
test("shared sitemap is unique, preserves root and excludes malformed posts", () => {
  const entries = buildSitemapEntries(origin, ["services", "services", "blog"], [post, post, { ...post, slug: "bad/path" }, { ...post, slug: "bad-date", publishedAt: "bad" }]);
  assert.deepEqual(entries.map(e => e.url), [origin, `${origin}/services`, `${origin}/blog`, `${origin}/blog/ai-cctv-security`]);
  assert.equal(entries.at(-1).lastModified.toISOString(), publishedAt);
  assert.equal(entries[1].priority, 0.9);
});
test("invalid registry routes fail rather than publish a private or malformed URL", () => {
  for (const slug of ["admin", "bad/path", "Upper"]) assert.throws(() => buildSitemapEntries(origin, [slug], []));
});
