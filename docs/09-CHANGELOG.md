# Changelog

## 2026-12-27

### Changed

- Updated the website WhatsApp contact number to `+1 (519) 778-2078` and removed the previous Indian WhatsApp fallback/configuration from the public frontend setup.

## 2026-12-30

### Changed

- Updated the website WhatsApp contact number to `+91 90748 97768` in the frontend fallback and public environment configuration.
- Added a jewellery-focused AI quality inspection article to the checked-in public blog content.

## Audit phase — 2026-10-14

### Added

- `AGENTS.md` for workflow and project guardrails
- `docs/00-PROJECT-CONTEXT.md`
- `docs/01-CURRENT-WEBSITE-AUDIT.md`
- `docs/02-SEO-AUDIT.md`
- `docs/03-AEO-GEO-STRATEGY.md`
- `docs/04-PERFORMANCE-AUDIT.md`
- `docs/05-SECURITY-ACCESSIBILITY.md`
- `docs/06-IMPLEMENTATION-PLAN.md`
- `docs/07-SEO-CONTENT-MAP.md`
- `docs/08-VALIDATION-REPORT.md`
- `docs/09-CHANGELOG.md`

### Confirmed findings captured

- Custom AI/ML metadata contract mismatch in the phase-one validation output
- SEO and AEO improvement opportunities across service pages
- Structural performance risks from client-side motion and marketing scripts
- Security/accessibility hardening and monitoring opportunities for analytics and lead flows

### P0 fix

- Aligned the `/custom-ai-ml` `seoTitle` with the repository’s valid title contract to resolve the confirmed metadata validation failure.

### Status

P0 metadata fix completed; remaining audit and planning documentation preserved. No unrelated production code changes were made.
