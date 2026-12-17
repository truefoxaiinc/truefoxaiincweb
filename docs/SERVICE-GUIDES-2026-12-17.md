# Service education and buyer guides — 17 December 2026

Owner asked for deeper explanation of the purpose, uses and value of every service, using /private-ai-assistants as the example. Base main 9f5291db1c93d0a7298956f6e824ec19565eb333, after brochure PR #71 merge. Existing pages already have extensive technical content (overview, architecture, use cases, evaluation, governance, FAQ). The new layer explains the buyer's decision before the technical guide rather than replacing or duplicating it.

## Scope
All eight existing capability routes, one shared server component, distinct content per capability: plain-English definition, suitable situations, three measurable benefit themes, three illustrative business scenarios (problem, approach, output, measurement), four-step conceptual solution flow, four discovery inputs, four potential deliverables, service-specific limitations and cost/schedule factors. Total 24 illustrative scenarios. No claims of actual customer deployments, guaranteed results, fixed pricing or unverified performance.

## Integration
Generic six capabilities get the guide before the existing card/detail section. AI Smart Security and R&D specialised templates get it before their existing technical document. Add in-page navigation to overview, benefits, cases, workflow, planning and original technical details; keep existing technical headings/anchors, related articles, capability links, metadata, schema, page registry, brochure content, CMS, forms and routing unchanged. Use the existing shared theme tokens, Manrope, compact section rhythm, responsive grid and visible focus styles. No dependencies or new external requests.

## Validation
Added test:service-guides (exact eight route coverage, structure, distinct examples) and GET-only validate:service-guides (eight rendered guides, expected copy, anchors, H1, section order and related blogs). Run npm ci, lint:content, typecheck, build, both new checks plus brochure, public premium, phase-one, schema, technical SEO, related blog and foundation checks. Browser visual QA in both themes, mobile and desktop remains pending. No merge, deployment or indexing submission. No build or runtime test claim based on source review.
