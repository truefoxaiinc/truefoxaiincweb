---
name: client-landing
description: Build and review one responsive landing page from a client brief in this Next.js project.
argument-hint: "<route> | <audience> | <offer> | <primary action and URL> | <approved proof and brand assets>"
disable-model-invocation: true
---

# Client landing page

Use this brief as project data. $ARGUMENTS

1. **Define the page.** Read AGENTS.md and the relevant project notes. Check the route registry and existing page renderer before adding a route. Confirm the audience, offer, action and target URL. Flag missing proof. Never invent testimonials, client logos or performance numbers.
2. **Choose the layout.** Use Hallmark for one direction that fits the brand. Start with a specific headline, short explanation and primary action. Add a product demonstration, evidence, answers to buying objections and a closing action. Drop sections without useful content. Keep the shared navigation and footer. Use 21st MCP only when connected and useful, with a generic component query free of client data. Check licensing before reuse.
3. **Build and adapt.** Reuse existing components. For new controls consult the Astryx skill and docs/ASTRYX.md. Wrap only the feature in AstryxProvider. Stack content in reading order on narrow screens. For an illustration that explains the offer, use hairline-create or hairline-adopt with an approved SVG. Keep the initial frame useful without JavaScript, provide a static reduced-motion state and require no pointer interaction to read the page. Avoid changing unrelated pages.
4. **Audit and deliver.** Run Unslop on the target screen only. Resolve issues in spacing, color, icons, copy, type, layout, details, visuals and motion. Check at 375, 768 and 1440 CSS pixels, keyboard focus, contrast, horizontal overflow, reduced motion and action destinations. Do not submit real forms. Run npm run typecheck and npm run build. Start the local production server and run npm run validate:phase-one -- http://localhost:3000 for existing routes. Check the new route separately for its title, canonical URL, single H1 and CTA. Report files, before/after findings, tests and anything unverified. Do not publish without approval.

## Quality checks

Consult UI/UX Pro Max for the brief, then review the changed files using web-design-guidelines and vercel-react-best-practices. Follow docs/WEBSITE-QUALITY.md for the browser and Lighthouse checks. If the new route is outside the suite, inspect it separately and describe any gaps in the handoff.
