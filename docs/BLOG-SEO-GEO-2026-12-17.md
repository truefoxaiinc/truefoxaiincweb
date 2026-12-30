# Blog SEO and GEO editorial revision — 2026-12-17

Original 2026-12-17 revision scope: the existing thirteen published articles only. Approved by the owner; isolated branch and pull request. No merge, manual deployment, indexing requests, backend writes, routes, cover asset changes or design redesign.

## Approved addition — 2026-12-30
- Added `ai-quality-inspection-manufacturing-real-time-detection` to the checked-in public CMS fallback, with a distinct jewellery product-inspection intent. It complements the factory-pilot and retail analytics guides rather than replacing them.
- The public content loader merges checked-in posts not present in the remote feed. No backend CMS write or deployment was performed.
- The new article uses an original conceptual cover and makes no named-client, certification or performance claims. Its practical scenarios are illustrative and its technical references are linked without tracking parameters.

## Editorial decisions
- Expand the four August posts into distinct architecture, governance, feasibility and deployment guides.
- Replace shared boilerplate in eight November guides with topic-specific engineering explanations; retain their examples and illustrative-product disclaimers. Improve the October deployment article with evaluation decision criteria and structured FAQ questions.
- Add separate short search titles, unique descriptions, H2/H3 structure, visible source links, cross-article and service links, consistent estimated reading time and actual editorial modification date. Keep existing H1 titles, authors, publication dates, IDs, slugs and cover references.
- Treat cited standards and technical documentation as engineering references, not proof of company certifications, legal compliance or client results. Examples are illustrative; no new performance claims. No invented keyword volumes, rankings or AI citations.
- Source links: NIST AI RMF, NIST SP 800-82 Rev. 3, NIST SP 800-63B-4, OWASP GenAI security guidance, Microsoft Learn RAG design guide, Google ML Crash Course metrics and production ML systems, HHS Security Rule summary (US applicability only), Office of the Privacy Commissioner of Canada business video surveillance guidance.

## Search intent map
| Article slug | Intended information need | Main service |
|---|---|---|
| enterprise-rag-private-ai-approved-knowledge | Enterprise RAG architecture and access control | /private-ai-assistants |
| governed-ai-agent-workflows | Agent governance and approval boundaries | /agentic-automation |
| computer-vision-feasibility-quality-inspection | Pre-pilot inspection feasibility decision | /research-development |
| edge-ai-architecture-and-deployment | Edge vs cloud architecture decision | /iot-edge-ai |
| how-to-deploy-ai-in-business | Business AI rollout, cost and ROI | /services |
| private-ai | Private knowledge assistant planning and procurement | /private-ai-assistants |
| ai-cctv-security | CCTV implementation and responsible evaluation | /ai-smart-security |
| enterprise-ai-agents | Enterprise workflow orchestration | /agentic-automation |
| workforce-biometric-attendance | Attendance verification and fallback | /biometric-intelligence |
| ai-visual-quality-inspection | Factory inspection pilot engineering | /custom-ai-ml |
| healthcare-ai-document-workflows | Non-diagnostic administrative document assistance | /private-ai-assistants |
| industrial-iot-edge-monitoring | Reliable sensor monitoring and alerts | /iot-edge-ai |
| retail-computer-vision-analytics | Aggregate retail measurement and evaluation | /custom-ai-ml |
| ai-quality-inspection-manufacturing-real-time-detection | Jewellery product inspection and retail fulfilment checks | /custom-ai-ml |

These are proposed qualitative search intents, not measured query ownership or a finding of actual cannibalization.

## CMS precedence
The public CMS fetch previously prioritized remote posts by ID; simply editing the checked-in fallback would not reliably update rendered copy. For the same published ID and slug with a valid older remote revision, apply the newer checked-in editorial fields only. Equal/newer or invalid remote revision timestamps remain authoritative; draft/archived or mismatched records are not overridden. Existing cover overlay and remote fetch/fallback behavior otherwise remain unchanged. If remote CMS content is newer, the rendered parity check deliberately fails; reconcile the CMS record with its owner before release, not by silently forcing an overwrite. No backend admin edits performed. The existing fallback behavior for records omitted from the public feed is unchanged.

## Review gates
Run npm run test:blog-editorial, npm run validate:blog-seo, npm run typecheck, npm run lint:content and npm run build in an isolated local checkout. With an indexable production-mode local build (TRUEFOX_SEO_NOINDEX=0 at build and start), run npm run validate:blog-rendered -- http://localhost:3000, npm run validate:seo-foundation -- http://localhost:3000 and the existing regression suites. The rendered check compares all article content blocks, metadata, references, links, dates, H1, schema, cover markup and actual image response. It intentionally checks local candidate parity, not real search indexing. Verify mobile/desktop readability, navigation and preview noindex independently. Source links were selected from public official documentation; no automatic external link checker is run. Do not merge or deploy until separately approved. After authorized deployment, verify production parity and use GSC/Bing to measure change; avoid automatic bulk submissions.

## Static review evidence
All thirteen published record IDs, slugs, H1s, authors, categories, publication/creation dates and cover fields match main daae645; archived record and unrelated CMS collections are unchanged. Thirteen distinct concise search titles (50–60 characters with brand), unique descriptions (128–154 characters), FAQ subheadings, valid registry/peer links, and 28 reference placements across nine official HTTPS sources. The eleven identical boilerplate sentences identified in the prior audit are absent. No duplicate substantive paragraphs detected by exact normalized paragraph comparison. Content word counts are editorial estimates, not SEO thresholds. A byte-for-byte copy of lib/blog-editorial.ts (Git blob 9e612245df797c30b8e20bd1c8e1c4a16db93cee) passed six isolated Node 22.16.0 smoke tests on synthetic records, covering revision precedence, title fallback, reading time, heading parsing and safe references. This is not the full repository unit suite. GitHub DNS resolution in the terminal failed; full checkout, build, source validator and rendered validation still require the owner review checkout. The actual remote CMS revision timestamps have not been checked. Do not claim production content has changed until approved deployment and rendered parity verification.
