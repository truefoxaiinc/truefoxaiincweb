# Structured data report — Phase 03

| Type | Decision |
|---|---|
| Organization, ContactPoint, WebSite, Place, ImageObject | Retain existing entity IDs and company-stated facts. Verify office/contact data with owner before later changes. |
| WebPage | Retain marketing/home graphs; add distinct article WebPage node linked to BlogPosting and website. |
| BreadcrumbList | Reuse builder for existing two-item marketing trail and new article Home > Blog > Article trail matching visible navigation. |
| Service | Preserve allowlist of eight specialist services plus services hub, including exact AI CCTV service ID/name. |
| Product | Preserve explicit Attention Minder opt-in and existing visible offer; no product conversion for professional services. |
| BlogPosting / Article | BlogPosting is the specific article type; preserve existing publisher/byline, dates and images, add date fallback and WebPage reference. No redundant Article type. |
| FAQPage | Preserve existing visible FAQ logic. FAQ-rich results are subject to eligibility; no promise of rich results. |
| LocalBusiness | Withhold; current validators intentionally reject it, independent physical-office and business-type evidence required. |
| SoftwareApplication | Withhold until app properties/eligibility reviewed; retain current validated Product presentation. |
| Person, VideoObject | Withhold pending verified identity, video details and visible-page eligibility. |

JSON-LD serialization continues escaping less-than characters. Reusable canonical path and breadcrumb generation prevent URL drift. No invented reviews, ratings, prices, certifications, clients, authors or office locations. Existing bylines use organization type; future non-company bylines need identity/type review. New article image eligibility and exact visible matching remain runtime checks.

Validation: isolated canonical/date tests passed; source changes reviewed. Full rendered JSON-LD parsing and Google Rich Results Test/Schema Markup Validator NOT RUN. Run existing validate:schema, validate:kochi, validate:kitchener, validate:phase-one and validate:technical-seo on candidate, then new full-site validator. Schema syntax success is not search eligibility. Official reference: https://developers.google.com/search/docs/appearance/structured-data/sd-policies.
