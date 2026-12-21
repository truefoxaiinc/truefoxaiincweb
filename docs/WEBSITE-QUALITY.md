# Website quality checks

On pull requests and pushes to main, Website quality builds the app and runs both suites against local production servers. The workflow uses read-only repository access. Download the website-quality artifact from Actions within seven days to inspect browser screenshots, axe findings, failure traces and Lighthouse reports. Reports are not sent to Lighthouse public storage.

## Local run

Use Node 22 or later and installed Google Chrome. Run `npm ci`, `npx playwright install chromium` and `npm run quality`. Linux hosts may also need Playwright system dependencies. Set CHROME_PATH only to override browser discovery with a compatible local executable. Leave ports 4173 and 4174 free. To repeat a suite after building, use `npm run test:ui` or `npm run audit:lighthouse`.

Playwright checks the homepage, services and contact pages at 375, 768 and 1440 pixels. Page errors, missing or duplicate main headings, horizontal overflow, critical axe findings and broken navigation checks fail the suite. Screenshots support human review. No forms are submitted. Lighthouse CI audits the homepage and services twice each. Accessibility and SEO scores below 90 fail the configured assertions. Performance below 80, best practices below 90 and layout shift over 0.1 generate warnings. These are lab checks. Network availability and runner load affect scores.

## Claude Code review

- Use UI/UX Pro Max to evaluate visual hierarchy, interaction and typography before editing. The project declares the [official marketplace](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill). Accept the project prompt, check /plugin and use Python 3 for its search tools.
- Use /web-design-guidelines on the changed UI, and /vercel-react-best-practices for Next.js rendering, data fetching and bundle cost. Both are project skills from [Vercel Engineering](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills), distributed under MIT.
- Review the screenshots at each breakpoint and verify keyboard and touch behavior. These design and code reviews run in Claude Code when requested. CI does not send the project to an AI service.
