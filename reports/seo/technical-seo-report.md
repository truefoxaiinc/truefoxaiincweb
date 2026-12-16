# Technical SEO report — Phase 03

## Source changes and rationale
| Area | Before | Candidate |
|---|---|---|
| Metadata | Root, registry and article metadata duplicated | Shared createPageMetadata and publicRobots; preserve existing visible titles/descriptions, social images, OG types and article dates |
| Canonical | Root fallback canonical inherited; independent interpolation | Homepage-only canonical, shared validated URL helper; existing production origin from data/site.ts, root without trailing slash, nested blog supported |
| International | Self en-CA and x-default only | Remove redundant hreflang; retain html lang en-CA and OG locale; add genuine reciprocal alternates only when localized content exists |
| Sitemap | Separate XML/text loops | Same published entries and deduplication; safe dates; no preview URLs |
| Environment | Production metadata inherited on any production build | Explicit staging flag, automatic nonproduction/Vercel preview protection; preview noindex header/meta |
| Admin | Meta noindex | Meta plus X-Robots-Tag, Googlebot noindex; authentication remains separate |
| 404 | Custom UI without skip target | Preserve UI, add main-content; notFound in missing metadata |
| Content | CMS publication filter normalized slugs but could accept malformed URLs | Require canonical lowercase hyphenated slugs and string editorial fields; no new articles |
| Semantic/a11y | Existing main, headings, skip link, responsive CSS, reduced motion, labeled form | Existing patterns preserved, form success/status roles and 404 target added |
| AI readability | Plain URL bullets and non-link capability list | Descriptive Markdown links to existing pages; optional resource only |

## Hosting and security
Existing Next App Router, React 19, Motion, Three.js, static registry and ISR blog retained. Existing 308 aliases, trailingSlash false/explicit trailing-slash redirect, security headers, compression and AVIF/WebP config unchanged. No proxy trust changes or strict CSP introduced without staging script/network inventory. Verify HTTPS, certificate, www/non-www redirect hops and caching at actual reverse proxy; do not infer from source alone. Review external analytics scripts/consent and backend input/rate-limit/auth with owners; no live submissions. Staging must be access-controlled and use approved test integrations; existing production-mode analytics behavior is not changed by SEO noindex. No new dependencies; Phase 01 npm audit had zero reported vulnerabilities, not a fresh candidate dependency scan.

## Standards consulted (2026-12-16)
- https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- https://nextjs.org/docs/app/api-reference/file-conventions/not-found
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- https://developers.google.com/search/docs/specialty/international/localized-versions
- https://developers.google.com/search/docs/appearance/structured-data/sd-policies
- https://www.w3.org/TR/WCAG22/
- https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html

## Limitations
Do not claim full WCAG 2.2 AA compliance. Test keyboard focus/menu, contrast, reduced motion, zoom, mobile/tablet layouts, assistive technology and form status manually. Review images for meaningful alt text (empty alt can be valid for decoration), not just attribute presence. Existing public claims remain unchanged; independent fact verification pending. The candidate needs a full typecheck/build and rendered audits before approval.
