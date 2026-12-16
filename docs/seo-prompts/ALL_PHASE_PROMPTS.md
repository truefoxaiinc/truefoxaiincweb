# Truefox AI — follow-up prompt pack

Use the master prompt already provided in chat first. Append this instruction to it: **Read the master brief as context only. Do not implement all phases at once. Wait for Phase 01.**

Then use one numbered Markdown file at a time in Cursor or Claude Code, with the existing website repository open. Review the output and approve the phase before sending the next file. Commit or back up reviewed changes between phases. Start a fresh agent chat if context becomes too long, but provide the master brief and point it to reports/seo/STATE.md. Never paste API keys into prompts.

The prompts are in English for coding-agent compatibility. The order is intentional: audit first, then architecture, technical foundations, content, conversion, QA, approved release and measurement. All page suggestions are conditional on actual business capabilities and keyword intent. No live audit, search-volume research or implementation has been performed in preparing this pack.

## Sequence

01. Audit and baseline
02. Keyword strategy and architecture
03. Technical SEO foundation
04. Reusable landing page templates
05. High-intent commercial pages
06. Industry and solution expansion
07. International and partnership expansion
08. Lead generation and analytics
09. Content authority and AI search
10. Performance, accessibility and release QA
11. Launch and indexing
12. 30/60/90 day growth and optimization

Phase 12 can be repeated monthly. Do not proceed past critical blockers or publish unsupported claims.


---

# Phase 01 — Audit and baseline

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Perform a read-only audit of the existing website and repository. Inventory all routes, titles, descriptions, H1s, canonicals, sitemap entries, redirects, robots directives, indexed status if data is available, forms, existing analytics and reusable components. Inspect mobile layout, accessibility, rendering and performance; use live tools only if available. Review search intent and actual competitors in India, Canada and UAE using public sources if browsing is available. Do not invent search volume, rankings or traffic. Request Search Console/GA4 exports if unavailable; proceed with a clearly labeled provisional baseline. Identify overlapping routes and content gaps. Produce reports/seo/audit.md, inventory.csv and STATE.md with a prioritized backlog, verified capabilities, evidence sources and risk list. No production code changes in this phase. Acceptance: every proposed page is mapped to an existing page, a new page, a merge or a deferred item; blockers are explicit.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 02 — Keyword strategy and architecture

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Using the audit, create reports/seo/keyword-map.csv with page type, target market, primary query, secondary queries, intent, existing/proposed URL, canonical, priority, evidence and verification status. Separate commercial development intent from installation or consumer camera shopping intent. Cluster AI CCTV development, white label, computer vision, video analytics, OEM, integrator, industry and solution queries. Use data if available; otherwise label priorities qualitative. Design a sitemap and internal-link plan. Consolidate AI CCTV/surveillance/video analytics pages where intent overlaps; preserve existing URLs when feasible. Specify navigation and redirects only when needed. Select 8–10 distinct high-intent launch pages, excluding unverified offerings. Produce reports/seo/architecture.md and a launch manifest with proposed slugs, titles and page purpose. Do not publish routes yet. Acceptance: each launch page has distinct intent, verified service evidence or a hold flag, and an internal-link path.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 03 — Technical SEO foundation

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Implement shared SEO infrastructure in the existing stack: page metadata, canonical generation using the verified production origin, indexability controls, sitemap containing only canonical indexable 200-status URLs, robots.txt, Open Graph, breadcrumbs, semantic heading conventions and relevant structured-data helpers. Preserve existing indexing and redirects; ensure staging is noindex or access-controlled without accidentally blocking production. Check SSR/SSG or prerendering suitability, crawlable links, 404 status, redirects, mobile accessibility and performance. Fix material issues without unnecessary framework migration. Keep secrets out of client code. Test representative routes, sitemap/robots output, canonicals and duplicate metadata. Document deployment-specific settings and baseline versus measured results. Acceptance: valid build, crawlable public pages and no unintended indexing regression.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 04 — Reusable landing page templates

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Build reusable service, industry, solution, market and partner landing-page components appropriate to the current framework and design system. Include hero, clear value proposition, capabilities, workflow, deployment/integration options, evidence, relevant FAQ, related pages and CTA; omit sections without verified content rather than fabricate. Add accessible breadcrumbs, responsive layouts, image optimization, keyboard navigation and form links. Keep core copy server-rendered or crawlable. Provide a typed or validated content model for metadata, slug, canonical, evidence status, links and publication state. Create one representative draft using verified material and ensure unpublished content stays out of navigation and sitemap. Acceptance: template renders on mobile and desktop, no layout regressions, no placeholders exposed to public visitors, and reusable components documented.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 05 — High-intent commercial pages

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Implement the approved launch manifest from phase 02. Candidate pages: AI CCTV Software Development, White Label AI CCTV, Computer Vision Development, Custom Video Analytics Development, AI Development for CCTV Manufacturers, AI Solutions for Security Companies, AI CCTV Development in Kerala, AI CCTV Services for UAE, PPE Detection and Retail Video Analytics. Use only distinct and verified offerings; merge or defer overlaps. Write unique English copy addressing buyer requirements, supported integrations, deployment, scope, development process and evidence. Do not guarantee accuracy, cost savings, IP transfer or delivery times. Add page-specific metadata, canonical, breadcrumbs, relevant Service schema, useful FAQs and contextual CTAs. Verify internal links and include only approved pages in the sitemap. Acceptance: each page answers a distinct commercial query, links to related services and has a working enquiry path. Produce page-by-page content and QA report.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 06 — Industry and solution expansion

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Expand only where verified capabilities and distinct customer needs support useful pages. Industry candidates: retail/supermarkets, manufacturing, warehouses, construction, security integrators, healthcare, education, logistics, oil and gas and smart cities. Solution candidates: people counting, intrusion detection, PPE, fire/smoke, vehicle detection, ANPR, crowd, queues, fall detection, camera tampering, heatmaps, occupancy, perimeter and visual inspection. Distinguish available product, custom development and proposed features. Explain practical inputs, limitations, deployment and privacy considerations, particularly for biometric or employee monitoring. Do not imply safety-critical detection replaces certified safety systems. Create hub pages and contextual links to commercial services. Batch pages by priority; avoid mass thin pages. Acceptance: each published page has unique use cases, evidence, metadata and links; deferred pages documented.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 07 — International and partnership expansion

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Optimize existing Kochi and Kitchener pages after verifying office facts. Create market pages only where there is meaningful demand and distinct content: Kerala/India, Canada, UAE/Dubai, USA, UK and Saudi Arabia as supported. State remote service availability honestly; never invent office addresses or local phone numbers. Avoid doorway pages, duplicate city pages and unnecessary hreflang; use hreflang only for actual alternate regional/language versions. Add partnership pages for verified OEM, CCTV manufacturers, system integrators, white-label and dedicated teams; explain scope, licensing and IP only where confirmed. Build market and partner hubs, relevant internal links and market-specific enquiry CTAs. Acceptance: unique market value, factual business identity, no duplicate search intent and no misleading local schema.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 08 — Lead generation and analytics

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Audit and improve conversion flows: Book a Demo, Request a Quote, Contact, partnership enquiries and verified business WhatsApp. Reuse existing backend/CRM where available; do not fake delivery or success. Implement accessible validation, server-side validation, rate limiting/spam protection, safe error handling and privacy-aware consent. Collect minimum necessary data; do not send personal information to analytics. Configure GA4/GTM events using approved IDs or document pending configuration: demo_submit, quote_submit, contact_submit, whatsapp_click, email_click and relevant CTA clicks. Count successful submissions only after backend confirmation; prevent duplicates. Use test/staging recipients or mocks, not real unsolicited emails. Document Search Console and Bing verification steps, conversion definitions and UTM convention. Acceptance: test successful and failed submissions, mobile usability, event deduplication and consent behavior. Report what requires credentials or manual setup.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 09 — Content authority and AI search

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Build or improve resource center, author information, case study templates and technical guides. Prepare a 12-week editorial calendar with intent, target URL, outline, evidence needs, author/reviewer and related services. Prioritize existing CCTV to AI integration, RTSP/ONVIF, white-label AI CCTV, edge versus cloud, development cost factors, factory PPE and enterprise deployment. Draft 3–5 launch articles with original technical substance, clear answers, limitations, credible sources and contextual CTAs. Publish only after factual review. Create case studies only from authorized real projects; otherwise label demonstration or illustrative architecture. Add applicable Article/VideoObject schema and review current search crawler policies; avoid conflating training and search crawlers. Optional llms.txt is experimental, not a ranking guarantee. No fake citations, testimonials, spam backlinks or promises of AI recommendations. Acceptance: useful content, transparent authorship, valid links and evidence log.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 10 — Performance, accessibility and release QA

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Perform full release QA across all changed routes. Check desktop/tablet/mobile, keyboard navigation, focus, labels, contrast, alt text, layout shifts, broken links, forms, redirects, status codes, canonical tags, indexability, structured data and sitemap completeness. Run available automated tests, lint, production build and link checks. Measure Core Web Vitals/lab performance if tools allow and distinguish lab from real-user data. Optimize oversized images, fonts, JS and unnecessary animation without breaking design. Review security, privacy, secret exposure and public claims. Produce reports/seo/release-checklist.md with pass/fail/not-tested status, exact commands and evidence. Provide staging smoke test, deployment and rollback instructions. Do not deploy until explicitly approved. Acceptance: no unresolved critical blockers; any remaining issues listed with severity and owner.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 11 — Launch and indexing

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Prepare approved release from phase 10. Verify production configuration, environment variables, redirects, backups and rollback plan. If deployment is not explicitly authorized, stop with exact manual instructions. If authorized and tools are available, deploy using existing workflow and verify live routes, sitemap, robots, canonical, forms and analytics without sending real customer data. Submit sitemap in Google Search Console/Bing only with authorized access; otherwise give manual steps. Request indexing only for priority pages where appropriate; never guarantee indexing or rankings. Document deployment identifier, date, checks, outstanding setup and rollback. Establish a 28-day baseline for impressions, clicks, qualified leads and conversions when data exists. Acceptance: live verification evidence or clear manual handoff.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.


---

# Phase 12 — 30/60/90 day growth and optimization

## Prompt (copy everything below)

Continue the existing Truefox AI project (https://truefoxaiinc.com) using the master prompt already supplied in this conversation. Work in the actual repository, not a new demo project. Read the existing code, project instructions and reports/seo/STATE.md before editing. If the report is missing, reconstruct the relevant state from the repository and mark unknowns. Preserve branding, existing URLs, working integrations and unrelated user changes. Never invent services, offices, reviews, clients, metrics, certifications or legal claims. Use verified business information; flag unsupported claims and keep affected pages unpublished. Do not expose secrets, install unnecessary dependencies, transmit customer data, or deploy to production without approval. Use the existing stack and conventions. Run available build, lint and tests; report failures rather than claiming success. Update reports/seo/STATE.md with completed work, decisions, changed files, evidence, checks, blockers and next steps. Stop at the end of this phase; do not silently start the next phase.

## Phase task

Use actual Search Console, GA4 and CRM exports or connected reports if authorized. Compare consistent periods and segment by landing page, query, country and device; label incomplete attribution. Review indexed pages, impressions, CTR, organic sessions, qualified enquiries and conversion rates. Diagnose high-impression low-CTR pages, low conversion pages, cannibalization and technical regressions. Recommend prioritized improvements with evidence, effort and success measure. Propose targeted case studies, demo videos, legitimate partner mentions, directories and editorial outreach; do not buy spam links or fabricate reviews. Create a 30/60/90-day action plan and reports/seo/growth-review.md. If data is missing, provide export instructions and a measurement template instead of invented numbers. Implement only approved changes and retest. Repeat this prompt monthly as needed.

## End-of-phase response

Return: summary, files changed, checks and actual results, assumptions, unresolved blockers, and whether the phase is ready for approval. Wait for the next phase prompt.