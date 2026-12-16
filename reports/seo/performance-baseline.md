# Performance baseline — Phase 03

| Evidence | Date/environment | Observed result |
|---|---|---|
| Historical Lighthouse 13.5.0 | 2026-10-14, localhost:3001 mobile lab | Performance 38; LCP 8.63s; CLS 0; TBT 3,086ms; FCP 1.673s; Speed Index 7.355s; INP not measured |
| User screenshots, PSI Lighthouse 13.8.0 | 2026-12-16, public homepage mobile lab | Performance 98; accessibility 100; best practices 100; SEO 100; Agentic Browsing 2/3. Current numeric vitals unavailable in supplied excerpt. |
| Candidate after changes | User local Windows production-mode build available | Lighthouse NOT RUN; no measured change or CWV pass claim. Build compiled 10.6s, 51/51 generated; these are build metrics, not page performance. |

The historical and current lab scores are not a controlled comparison (different date, host, version). Preserve responsive images, existing modern formats, deferral, animation design, static generation and caching. No bundle, image, font or rendering changes made solely to improve a synthetic score. The metadata refactor is not claimed as a performance optimization.

Field targets at 75th percentile: LCP <= 2.5s; INP <= 200ms; CLS <= 0.1. INP requires field data; TBT is lab diagnostic, not INP. Capture matching production and candidate mobile/desktop lab runs on homepage, services, ai-smart-security, custom-ai-ml, contact and representative blog. Save raw JSON privately; use npm run report:lighthouse -- <file>. Prefer repeated measurements with same tooling, device profile and network; review LCP element, long tasks, bundle sizes, requests and actual CrUX/RUM data. Compare against baseline only after measurement. Any material regression must be resolved before merge/release.

Performance gate remains OPEN pending actual comparable mobile/desktop Lighthouse and available field evidence. User can run local audits after rebuilding with indexable flag 0; use same version/profile for a separate unchanged baseline build and candidate. Do not compare local results directly with production PSI. Source review and user screenshots alone cannot certify actual CWV.
