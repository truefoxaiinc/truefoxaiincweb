# Service-to-blog internal linking — 17 December 2026

Owner approved Services and all eight capability routes on an isolated PR. Base main 2851fd51271f54e8ae13c4311fae5d5cccf63748. No merge, manual deploy, indexing requests, new routes, backend edits or article/cover asset modifications.

## Implementation
The dynamic marketing route previously fetched the public CMS only for /blog and /careers. Extend that condition to the nine curated pages. Use the existing publishedBlogPosts pipeline (CMS fallback, published validation, editorial revision precedence, branded covers and reading time). RelatedBlogs renders server-side with descriptive crawlable links, existing managed blog card design, H2/H3 structure, responsive grid and Explore all articles CTA. Extract the existing card markup into BlogArticleCard so the blog listing and related sections share the same fields. Existing blog listing design, metadata, canonical tags, schema, sitemap, redirects and capability CTAs are preserved. No new dependency. The two dedicated page renderers receive the same selected posts; AI Smart Security's three static resource links are replaced with cards to the same destinations. Other sections appear before the generic closing CTA or dedicated capability links.

## Curated mapping
| Page | Blog slugs |
|---|---|
| /services | ai-visual-quality-inspection, ai-cctv-security, enterprise-ai-agents |
| /ai-smart-security | ai-cctv-security, computer-vision-feasibility-quality-inspection, industrial-iot-edge-monitoring |
| /custom-ai-ml | ai-visual-quality-inspection, retail-computer-vision-analytics, how-to-deploy-ai-in-business |
| /private-ai-assistants | private-ai, enterprise-rag-private-ai-approved-knowledge, healthcare-ai-document-workflows |
| /agentic-automation | enterprise-ai-agents, governed-ai-agent-workflows |
| /iot-edge-ai | industrial-iot-edge-monitoring, edge-ai-architecture-and-deployment |
| /biometric-intelligence | workforce-biometric-attendance |
| /research-development | computer-vision-feasibility-quality-inspection, how-to-deploy-ai-in-business |
| /web-mobile-products | how-to-deploy-ai-in-business |

Twenty link placements, thirteen distinct current published articles. Every article already links back to at least one mapped page; not every supplementary recommendation needs an exact reciprocal link. Web and mobile product engineering has a broad business-deployment guide, not a dedicated article. Missing/unpublished matches are omitted; no unrelated filler, and an empty section is hidden. The mapping is intentionally curated; future blog additions need an explicit mapping review. Existing public CMS fallback behavior is unchanged (records omitted by the remote feed can still use checked-in fallback). No claim about actual indexing, ranking or conversion lift.

## Review gates
- npm ci; npm run lint:content; npm run typecheck; npm run test:related-blogs; npm run test:blog-editorial; npm run validate:blog-seo; npm run build.
- Start an indexable production-mode local build with TRUEFOX_SEO_NOINDEX=0 at build/start. Run npm run validate:related-blogs -- http://localhost:3107; npm run validate:blog-rendered -- http://localhost:3107; npm run validate:seo-foundation -- http://localhost:3107; legacy service/schema/redirect validators.
- The new GET-only rendered validator checks all nine page sections, exact curated cards/links, headings, article cover markup, canonical/indexability and sitemap membership, plus all thirteen actual article responses, reciprocal links and WebP cover responses. It intentionally allows current CMS copy in cards, while the existing blog-rendered validator separately checks editorial parity. Run on an indexable local candidate, not a noindex Vercel preview.
- Check card layout at desktop, tablet and mobile widths, keyboard focus, CTA/navigation, and no horizontal overflow. Full candidate build and runtime/visual results are not yet established by static review. Existing Vercel integration may automatically create a preview; no manual deployment authorized.
- After separate merge and production approval, re-run production GET-only validation. No automatic URL submissions.

Static scope comparison: nine mapped marketing routes, thirteen distinct published posts, twenty curated placements, every post has a reciprocal service link, all three existing security resource destinations retained. No edits to CMS data or image files.
