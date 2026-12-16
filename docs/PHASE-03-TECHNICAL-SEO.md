# Phase 03 — technical SEO design note

Scope: shared SEO policy and validation, no landing-page templates or content expansion. See [phase report](../reports/seo/phase-03.md), [technical report](../reports/seo/technical-seo-report.md), [crawl policy](../reports/seo/crawl-indexing-report.md), and [validation handoff](../reports/seo/seo-validation-report.md).

Preserve the production canonical origin and existing routes. Set TRUEFOX_SEO_NOINDEX=1 before building and starting any custom staging environment, with authentication or network restriction. Production remains indexable by default for compatibility. Never deploy a preview build as production. No changes to training crawler consent without business approval. Run both indexable-local and preview checks before merge. Phase status PARTIAL until runtime and measurement gates pass.
