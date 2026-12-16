# Crawl and indexing report — Phase 03

## Production policy preserved
Wildcard and the existing Googlebot, Bingbot, OAI-SearchBot, GPTBot, ClaudeBot and PerplexityBot groups allow public pages and disallow /api/. Important rendering resources remain crawlable. Production sitemap directive retained. No change to AI training consent or search eligibility preferences, no new provider-specific allow/deny rules. Google-Extended, separate AI training/grounding preferences and new Anthropic tokens need explicit company policy review before changing them. Crawl access does not guarantee inclusion or citations.

## Environment matrix
| Environment | Build/start flag | Metadata/headers | Sitemap |
|---|---|---|---|
| Existing production | NODE_ENV=production, flag unset or 0, production Vercel env or absent | Public index/follow; admin noindex/nofollow header and meta | XML and text same canonical entries |
| Staging built with next build/start | TRUEFOX_SEO_NOINDEX=1 at BOTH build/start; separate host access control | Public noindex/nofollow meta and header | Empty; no robots sitemap directive |
| Vercel preview | VERCEL_ENV=preview | noindex/nofollow | Empty |
| Development | NODE_ENV=development | noindex/nofollow | Empty |

Staging is not auto-detected on arbitrary production-mode hosts; deployment owner must set the flag and access-control the host. Rebuild when switching flags; do not reuse a preview artifact/config in production. Robots continues allowing public URL crawling in staging so compliant crawlers can read noindex; do not rely on robots or noindex for secrecy. Authentication/IP restriction is required for nonpublic material. Never place private data in preview HTML.

## Sitemap and canonical governance
Source baseline 28 marketing + home + 13 valid local published blog entries. CMS can change published count; live exact parity checked by new GET-only validator. Only current registry and published CMS filter, not Phase 02 drafts. LastModified fallback avoids invalid sitemap dates. No URL migration, no IndexNow or GSC submission. Existing redirects preserved; edge HTTPS/www consistency and true missing blog 404 still require HTTP checks. Verify public status 200, unique canonical, noindex absence, internal crawl links; indexability is not actual indexing. GSC URL Inspection and joined query/page evidence required.

## Official documentation reviewed
- Google robots/noindex: https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag and https://developers.google.com/search/docs/crawling-indexing/block-indexing
- Canonical/sitemap: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls and https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Google generative AI controls: https://developers.google.com/search/docs/fundamentals/gen-ai-controls and https://developers.google.com/crawling/docs/google-extended
- OpenAI search/training independent controls: https://developers.openai.com/api/docs/bots
- Anthropic crawler policy: https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- Perplexity: https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- Bing noindex and AI controls: https://www.bing.com/webmasters/help/robots-meta-tags-and-attributes-that-bing-supports-5198d240
- Optional llms.txt proposal: https://llmstxt.org/

llms.txt is now a Markdown resource index using existing public URLs and short descriptions. Not a search crawler directive or guaranteed discoverability signal. Exact Lighthouse warning was not provided expanded; re-run the Agentic Browsing check after candidate/authorized deployment. No fabricated Markdown mirror URLs.
