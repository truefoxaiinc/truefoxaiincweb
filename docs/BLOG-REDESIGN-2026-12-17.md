# Blog editorial experience redesign — 17 December 2026

Scope: /blog and the shared /blog/[postSlug] template. Base main f0a38ce2cc4910805f214c1d78fcc5c57a39341d. User requested a complete redesign. Isolated draft PR only; no main merge or manual deployment.

## Design decisions
Use Truefox's existing dark surfaces and orange accent. Replace the generic video marketing hero with a compact editorial masthead, a live article/topic count, a featured business deployment guide, searchable/filterable article library and responsive three/two/one column card grid. Preserve all current articles in initial server-rendered HTML; feature is not duplicated in the unfiltered grid, and filters operate on all summaries. Use actual CMS categories; no separate category URLs or query-string indexable duplicates. Keep the existing Attention Minder launch section and include a project CTA. Search is local title/excerpt/category/author matching, not full-text or external search. The client receives summary fields only, not full article body or CMS private collections.

For article views, use a more compact headline, existing cover image and disclaimer, visible publication/modified dates and author, a sticky desktop contents navigation (inline on mobile), readable body typography, accessible anchors, references, existing reciprocal service links, relevant published recommendations and project CTA. Related reading uses explicit blog peers first and same-category articles second, at most three; do not invent unrelated links. Retain all actual content blocks and H1 text. No nested related article cards inside the main article, so existing validators continue to inspect the original article container.

## Preservation
No changes to data/cms.json, published/archived status, original URLs, source articles, cover files, metadata generation, structured data, sitemap, robots, redirects, CMS resolution, services cards, header/footer, or dependencies. /blog retains PageEntityGraph; all detail pages retain BlogPostingEntityGraph. Existing dedicated marketing page renderer is unchanged; /blog now takes a dedicated presentation path in the existing dynamic route. New CSS rules scoped to editorial components.

## Review
Run npm ci; npm run lint:content; npm run test:blog-discovery; npm run test:blog-editorial; npm run test:related-blogs; npm run validate:blog-seo; npm run typecheck; npm run build. Build/start with TRUEFOX_SEO_NOINDEX=0 in isolated localhost review. Run validate:blog-experience, validate:blog-rendered, validate:related-blogs and validate:seo-foundation against the candidate origin. Verify the actual browser at 360/390/768/1024/1440 px: full article cards, keyboard focus, filters, empty/reset state, feature removal during search, heading jump offsets, sticky sidebar, no overflow, cover loading, CTA and navigation. Confirm all content remains visible with JavaScript disabled; client search requires JS. Review contrast and reduced motion. No claim of ranking, Core Web Vitals or visual accessibility pass until measured. Automatic Git preview may run; do not merge/deploy without separate approval.

## Evidence
Source changes reviewed against pinned main. Full repository build/runtime and visual QA pending. No article content edits or service-page card changes in this PR.
