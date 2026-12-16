# Phase 03 — Technical SEO foundation

Date: 2026-12-16. **Status: PARTIAL — implementation candidate, runtime and measurement gates open.**
Baseline: main ed20fa3674003136bed54e616beee998fe40978a (PR #59 merged; its tree is the earlier documentation-only snapshot). Branch: feat/phase-03-technical-seo. No new marketing routes, no Phase 04, no production release.

## Goal and context
Re-read AGENTS.md, agent protocol, master brief, Phase 03 prompt and repository STATE/import status. Reviewed the locally available Phase 01/02 audit/strategy archive, including ownership register, launch plan, architecture and outstanding checks. The full archive is still not imported into main; only the three PR #59 snapshot files are present. Phase 01 remains PARTIAL; Phase 02 documentation strategy is complete locally, with evidence/metric gates. User explicitly approved Phase 03 and its separate branch/PR. No permission to publish conditional offerings.

## Implementation
- lib/seo-policy.ts: reusable canonical path validation, environment indexability policy, date fallback, unique sitemap entry builder.
- lib/seo.ts: common page metadata (title, description, canonical, robots, OG and Twitter) for homepage, registry pages and published articles; no self-only hreflang. Root layout no longer supplies homepage canonical to unrelated routes.
- lib/seo-sitemap.ts, app/sitemap.ts, app/sitemap.txt/route.ts: one published registry, shared output; preview sitemap empty; preserve 60-second content refresh. No new URLs.
- lib/content.ts: reject malformed CMS slugs and non-string required editorial fields; retain existing publication/date and duplicate filtering. No changes to backend or content.
- app/robots.ts, next.config.ts, app/admin/layout.tsx, .env.example: preserve production crawler rules and existing redirects/security headers; add preview configuration and noindex response header; explicit admin noindex for general and Googlebot metadata.
- components/seo/JsonLd.tsx: reuse breadcrumb builder; add BlogPosting-linked WebPage and three-level BreadcrumbList for articles; consistent canonical paths and modified date. Existing service/FAQ/product/company types retained.
- app/not-found.tsx: main-content target; missing route metadata uses notFound(). Verify actual status for streamed blog errors on the candidate.
- components/LeadForm.tsx: announce existing success/error status with roles. No change to submitted fields, API, event semantics or UX design.
- public/llms.txt: H1, summary and described Markdown links to existing canonical pages; no new service claims. Exact PageSpeed audit details and re-test still required.
- scripts/seo-policy.test.mjs and scripts/validate-seo-foundation.mjs, package.json: focused policy tests and GET-only rendered validation; no dependency or lockfile changes.
- Reports: phase-03.md, technical-seo-report.md, structured-data-report.md, performance-baseline.md, crawl-indexing-report.md, seo-validation-report.md and updated STATE.md; design note in docs/PHASE-03-TECHNICAL-SEO.md.

## Evidence and review
Phase 01 user-supplied output: build 51/51, content 95 files, TypeScript, blog editorial, analytics/reporting, IndexNow tests 8/8; technical 28/28, rendered 11/11, 42 public sitemap URLs. Mobile PSI 98/100 performance and 100/100 accessibility, SEO, best practices. These predate candidate code. Node 22.16.0 isolated policy tests 6/6 PASS; isolated TypeScript 5.8.3 strict check PASS; matched candidate blob bytes. GitHub and npm DNS failed in terminal. Full candidate build, lint, browser, network audit and full schema eligibility NOT RUN. Static review found and corrected validator indentation assumption; confirmed 42 local public routes and 24 llms links. New validator syntax PASS and local synthetic HTTP integration PASS (42 indexable, 30 preview pages; negative fixture correctly fails). These do not certify candidate app runtime. No source route added or deleted. See seo-validation-report.md.

## Risks and completion gates
- Production defaults to indexing to avoid unintended outage. Any staging deployment must set TRUEFOX_SEO_NOINDEX=1 consistently before build and start; Vercel preview and development auto-noindex. Access-control staging separately; noindex is not access control. Test staging and production configurations separately before merge/release.
- Verify actual SSR/SSG output, 404 status, metadata, XML/text sitemap parity, all links, admin headers, current blog CMS feed, and edge HTTPS/www redirects on candidate and then authorized production. No Apache/DNS changes.
- Existing mobile lab result is excellent; no speculative asset, JavaScript, font or motion changes. Comparable candidate measurements and field INP/CLS/LCP unavailable. Manual accessibility and screen reader checks pending.
- Existing forms/analytics/CSP/backend and security headers preserved; check consent, backend validation/auth/rate limiting, privacy, and edge configuration with owners. No private data or credentials in this report.
- Real indexing, demand, GSC, GA4, business capability and office verification remain open; no fabricated metrics or new schema claims.

## Preview and rollback
Use a separate worktree; see seo-validation-report.md for exact test commands. No production deployment. Before merge, resolve any failed candidate check and obtain separate approval. If rejected, close PR/discard only dedicated worktree after preserving user work. After an authorized future merge, use a reviewed revert commit or redeploy the prior known-good artifact/config; verify robots/noindex and sitemap before switching traffic. Never reset the user's working directory or force-push main.

## Next gate
Phase 03 cannot be marked COMPLETE until candidate runtime checks and comparable performance evidence are reviewed. Phase 04 is NOT STARTED and needs explicit authorization.
