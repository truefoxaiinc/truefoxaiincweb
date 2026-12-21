# Public website review and updates

Reviewed the public site from main at c15b296. The shared changes cover marketing, service, legal and editorial pages. The work keeps the existing logo, orange palette, CMS data, metadata and routes. It does not change the admin interface, production analytics settings or lead API.

## Findings and decisions

| Area | Finding | Change |
| --- | --- | --- |
| Services | Visitors encountered industry examples before the eight service cards. All eight links had the same label. | Put the catalogue first, replace the long opening with the existing summary, retain the full introduction under delivery, and link to all three sections from the hero. Each service link names its destination. |
| Reading contrast | Section numbers on Services measured 3.17 to 1 against a 4.5 to 1 target. Other weak combinations included dark statistic text on dark cards and light orange labels on white. | Use theme-specific text and accent colors, remove redundant numbers, and increase label size and focus visibility. |
| Enquiries | The form could appear well below the introduction on phones. Generic submission text gave little context. | Link to the form from the hero, put the form first on narrow layouts and tailor the prompt and action to the enquiry type. Failed requests preserve input and provide an email link. |
| Navigation | The desktop quote link said “Get Started”. The blog clear button disappeared while focused. | Name the quote destination, identify active pages and restore focus to search when clearing filters. |
| Rendering | The decorative pointer effect loaded even for visitors who could not use it. | Only mount the dynamic component on wide fine-pointer displays with motion enabled. Reevaluate on preference or device changes. |

## Verification

- Local Next.js production build. All 44 public routes checked at widths of 375, 768 and 1440 pixels for one main heading and horizontal overflow. Checked 46 internal link destinations, including fragment variants, for HTTP errors on their base paths.
- Automated axe checks in dark and light mode at 375 pixels on home, About, Services, Custom AI, Contact, Case Studies, Blog, Request a Quote and Book a Demo. No violations reported for the tested WCAG 2 A, AA and 2.1 AA tags after transitions settled. Manual assistive technology testing is still outside this coverage.
- The 27 Playwright cases cover mobile, tablet and desktop. Lead tests intercept requests locally and simulate failure followed by success. They do not verify real email delivery or the remote API.
- Local checks cover public page structure, 11 phase-one SEO routes, service schema, article discovery, industries, brochure text and analytics event guards. The brochure test still expected a headline retired in the previous homepage update. It now checks the current heading and both business examples.
- Lighthouse CI checks the homepage and Services twice each. Google Tag Manager failed to load in the local browser. The analytics source checks passed, but live collection remains unverified. Lab performance varies with machine load.

Run `npm run quality` for the repeatable suite. Use `node scripts/validate-public-premium.mjs http://127.0.0.1:3000` and `npm run validate:phase-one -- http://127.0.0.1:3000` against a running production build for broader route coverage.
