# SEO validation report — Phase 03

## Actual executed checks
| Check | Result | Evidence |
|---|---|---|
| GitHub main/tree and prior PR status read | PASS | Main ed20fa3674003136bed54e616beee998fe40978a, PR #59 merged |
| Phase 01/02 archive integrity/context | PASS | Local 20-file import archive ZIP tested, prior reports reviewed; full archive not in main |
| Isolated SEO policy unit suite | PASS 6/6 | Node 22.16.0, node --experimental-strip-types --test scripts/seo-policy.test.mjs; exact candidate policy/test blob hashes checked |
| Isolated policy strict TypeScript | PASS | Global tsc 5.8.3, tsc --strict --target ES2017 --module esnext --noEmit lib/seo-policy.ts; not app typecheck |
| Static registry and llms link check | PASS | 28 marketing + homepage + 13 local published articles = 42; 24 llms Markdown links resolve to known registry entries or existing summary; no live status claim |
| Validator syntax | PASS | node --check; exact tested candidate blob bytes |
| Validator synthetic HTTP integration | PASS | Local mock server, 42 indexable pages and 30 preview pages, zero errors; negative fixture correctly exited 1, identifying invalid canonical, missing ALT, invalid JSON-LD, duplicate title/description and broken link. Mock content only; not Truefox runtime. |
| GitHub direct terminal access | FAIL (environment) | Could not resolve github.com |
| npm registry access | FAIL (environment) | EAI_AGAIN registry.npmjs.org |
| Full npm ci, lint, typecheck, production build, integration validators | NOT RUN | No full checkout or installed dependencies; Phase 01 passes are prior evidence only |
| Rendered foundation validator, actual HTTP 404/headers/sitemap parity, schema eligibility | NOT RUN | Candidate server unavailable |
| Mobile/desktop, keyboard/contrast/assistive technology, live forms | NOT RUN | Candidate server/browser unavailable; no live form submissions |
| Candidate performance and field vitals | NOT RUN | No comparable candidate measurement |

The new full-site validator checks XML/text membership and duplicates, all listed HTML routes, title/description uniqueness, canonical, H1, alt attribute presence, JSON-LD syntax, article schema types, social metadata, noindex, internal HTML links, admin headers, missing routes and llms link format. It is dependency-free and GET-only, same-origin only; regex-based source/HTML checks are not a DOM browser, rich-results validator or exhaustive external/asset link crawl. Preview audits all marketing routes and a representative article. Existing validators remain authoritative for exact service/FAQ/product assertions. Static review corrected indentation-sensitive registry extraction. Any failure must be investigated, not suppressed.

## Reproduce safely on Windows (PowerShell)
Do not clean/reset the user's existing tree. Fetch and create a separate worktree from the remote branch.

    cd C:\Users\USER\truefocaiinc
    git fetch origin
    git worktree add --detach ..\truefox-phase03-review origin/feat/phase-03-technical-seo
    cd ..\truefox-phase03-review

Provision approved local/staging API settings without copying private data or credentials into Git. Use Node >=22.6 for the policy test flag (tested on 22.16). npm ci requires normal registry connectivity. For an isolated indexable local test only, ensure the test server is not public; do not deploy.

    $env:TRUEFOX_SEO_NOINDEX = "0"
    npm ci
    npm run lint:content
    npm run validate:blog-seo
    npm run validate:analytics
    npm run validate:reporting
    npm run test:indexnow
    npm run test:seo-policy
    npm run typecheck
    npm run build
    npm run start -- -p 3103

In another terminal in the review worktree:

    npm run validate:seo-foundation -- http://localhost:3103
    npm run validate:technical-seo -- http://localhost:3103
    npm run validate:phase-one -- http://localhost:3103
    npm run validate:schema -- http://localhost:3103
    npm run validate:kochi -- http://localhost:3103
    npm run validate:kitchener -- http://localhost:3103

Stop server. Rebuild with preview flag and start using same flag; do not run indexable-only legacy validators against preview.

    $env:TRUEFOX_SEO_NOINDEX = "1"
    npm run build
    npm run start -- -p 3103

In second terminal:

    npm run validate:seo-foundation -- http://localhost:3103 --preview

Record exit codes/output, inspect 404s and admin headers, test browser/mobile and Lighthouse. Use separate approved backend/analytics configuration for any staging interaction. Stop local server when finished. Do not deploy or merge pending review.

## User local validation follow-up — 2026-12-16
User reported 42 sitemap entries and 29 marketing-page passes, 13 article-schema failures, two admin header failures, robots and llms format failures (17 total). Legacy technical, phase-one, service and location validators passed; both missing routes returned 404. HEAD 2c7a71d confirmed clean; source llms has 24 Markdown links but earlier HTTP audit saw 19 list entries. Admin HEAD lacked X-Robots-Tag. This is consistent with an older running build, not yet proven. Fresh build and isolated port re-test required. Confirmed validator defect: Next.js emits User-Agent rather than User-agent; corrected case-insensitive parsing without removing required agents or indexing assertions. Six parser fixtures (provided production output, alternate casing, missing agent, blocked root, preview without sitemap, preview with sitemap) passed in isolated JavaScript checks. Added diagnostic schema types and separate admin header/meta flags. No application changes in this follow-up. Full candidate runtime and preview remain pending.
