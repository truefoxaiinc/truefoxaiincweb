# Truefox AI SEO project state

Updated 2026-12-16. Current reviewed main baseline ed20fa3674003136bed54e616beee998fe40978a. PR #59 merged into main with three documentation snapshot files only. Full Phase 01/02 report archive remains local (see IMPORT-STATUS.md); reviewed for Phase 03. User authorized Phase 03 implementation, dedicated feature branch and PR. No authorization to merge, deploy, submit indexing requests, change external accounts or start Phase 04.

| Phase | Status |
|---|---|
| 01 Audit and baseline | PARTIAL — actual selected runtime checks and mobile PSI recorded; outstanding measurement/verification |
| 02 Keyword strategy and architecture | COMPLETE for provisional local documentation; full repository report import pending; metrics and publication gates remain open |
| 03 Technical SEO foundation | PARTIAL — candidate build, indexable and preview HTTP validation passed locally; regression, performance, accessibility and release gates remain open |
| 04–12 | NOT STARTED |

## Prior baseline and decisions
Next.js 16.4.5, React 19.2, static marketing registry, blog ISR, dynamic admin. User-supplied Phase 01 build 51/51, content 95 files, editorial 8 checks, analytics/reporting, typecheck, IndexNow 8/8, production technical SEO 28/28, rendered 11/11, 42 sitemap URLs. PSI 2026-12-16 mobile homepage performance 98, accessibility/best practices/SEO 100; Agentic Browsing 2/3 with llms.txt warning. Historical localhost score 38 is not comparable.
Phase 02: retain 42 owners, 88 owner/candidate records, 355 qualitative keyword records, 103 topic dispositions, 15 competitor observations; metrics unavailable. Ten launch priorities (nine existing updates, one conditional computer vision candidate). Keep CCTV/surveillance/video analytics/integration together on /ai-smart-security. Preserve /services, /custom-ai-ml, /iot-edge-ai, /web-mobile-products, /research-development, /kochi, /kitchener and /clients-partners. Hold white-label, OEM, specific detection, staffing and new markets pending verification. No page publication authorization.

## Phase 03 implementation and checks
Branch feat/phase-03-technical-seo. See phase-03.md and six companion/state reports for changes, evidence, policies, test commands and rollback. Shared canonical/metadata/sitemap, preview noindex, admin header, blog breadcrumb graph, malformed CMS slug handling, 404 skip target, form status roles, llms link formatting and reusable GET-only validator. Existing URL registry, brand, API, redirects, dependencies and production crawler preferences preserved. No new commercial pages. Node 22.16 policy unit tests 6/6 PASS and isolated strict TypeScript check PASS. Static route/link inventory PASS (42/24); validator syntax and synthetic HTTP tests PASS (42 indexable and 30 preview fixture pages; negative fixture correctly fails). Draft PR #60 open. User-supplied Windows validation on implementation commit 315e910: npm ci (47 packages, 48 audited, zero reported vulnerabilities), content lint 101 files, policy tests 6/6, typecheck and production build 51/51 PASS. Indexable HTTP audit 42/42 pages, 84 parseable JSON-LD blocks, 42 sitemap entries in both formats, 24 llms links, two admin and two 404 checks, zero failures. Preview HTTP audit 30/30 full-page checks, 12 additional blog-link HTTP checks, both sitemaps empty, no sitemap directive, zero failures. These are local candidate results, not production deployment, actual indexing or rich-result eligibility. Earlier DNS failures were specific to assistant terminal. Candidate legacy regression suite, performance and manual accessibility remain open. Do not mark COMPLETE before remaining gates.

## Open risks and next prerequisites
- Rebuild isolated review worktree in indexable mode for remaining legacy regression and performance tests; do not reuse preview artifact as production. Preserve user's generated next-env.d.ts and unrelated files; no blanket staging/cleanup.
- Local production/preview HTTP policy, sitemap, 404, metadata and schema syntax passed. Verify candidate legacy exact service/FAQ/product/redirect regressions and actual CMS/edge HTTPS/www behavior; staging must be access-controlled and build/start flag consistent.
- Comparable mobile/desktop performance and field vitals, manual accessibility/keyboard/contrast/screen-reader review. No optimization claims.
- Actual GSC/GA4/CRM baseline, authorized keyword metrics, empirical cannibalization, company/office/held capability evidence, backend and analytics security/consent; no private exports in public GitHub.
- Import prior full report archive after review, preserving this newer STATE.md; PR #59 only snapshot. Expanded original llms warning not available; rerun audit.
- Phase 03 approval/merge only after review and successful candidate checks; Phase 04 requires separate approval. Deployment and indexing require separate authorization.
