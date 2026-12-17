# About page redesign — 17 December 2026

User requested a complete About page redesign following the homepage redesign. Base main 51baedfc1ea4ca4e0b5c47b3fa425c3ee940c73b. Isolated draft PR; no merge or manual deployment.

## Design
Dedicated server-rendered AboutPage, selected only for /about in the existing marketing route. Seven sections: editorial brand hero with existing static poster and section navigation; company identity and operating-model counts; mission, working model and engineering standards; Kitchener Home Office and Kochi Branch; four partnership stages and all eight capabilities; six company discovery links; closing contact/project CTA. All page-data source text is reused where applicable. Existing office descriptions, published addresses, legal entity name and contact email retained. No new corporate registration, team-size, client, certification or performance claims. Existing branding and office facts are retained as published, not independently reverified.

## Boundaries
No changes to page registry, CMS, home/blog/service templates, header/footer, assets, dependencies, metadata, canonical, schema, redirects, robots or sitemap. PageEntityGraph retained; CTA location selectors extended without changing analytics events. Generic PageRenderer remains unchanged for other routes. Static image replaces About's automatic video background. CSS scoped to About; responsive breakpoints, native anchor links, focus-visible and reduced-motion support.

## Review gates
Run npm ci, npm run lint:content, npm run typecheck, npm run build. Set TRUEFOX_SEO_NOINDEX=0 for local production-mode review on port 3110. Run validate:about-experience, validate:seo-foundation, validate:phase-one, validate:technical-seo, validate:home-experience, validate:blog-experience and validate:related-blogs against local origin. New GET-only validator checks company facts, all 19 main-content destination links, five jump links, six secondary headings, H1, two addresses, poster response, metadata/schema and indexing policy. Browser QA remains required at 360/390/768/1024/1440px, keyboard focus, contrast, anchor offsets, links and no overflow. No runtime or performance improvement claim based on source review. Automatic Vercel Git preview may run; separate merge approval required.
