# Claude Code design workflow

Open this branch in Claude Code after running `npm ci`. Review the project trust and plugin prompts. Check `/plugin` for Astryx, Hallmark and Unslop, then use `/reload-plugins` if necessary. The project references the default branches of the official marketplaces. The revisions below identify the versions tested during setup.

| Tool | Source | Purpose |
| --- | --- | --- |
| Astryx | [Meta](https://github.com/meta/astryx/tree/3c72e1c3a530a4102e77c187c6b96f221971a9b0) | [Component setup](ASTRYX.md) |
| Hallmark | [Nutlope](https://github.com/Nutlope/hallmark/tree/04977e15f3dfd6ee4b74c887dac3eb52665d6c92) | Design direction |
| Unslop | [Damir Sokolovsky](https://github.com/heydamir/unslop/tree/7b01aa91a3f0074dadc00d6d4b3d098ab12dcbfd) (CC BY 4.0) | Screen review |
| Hairline | [Lucas Marques](https://github.com/lucasmarkes/hairline/tree/034f4bf9902c6adcf3cf39d82f85e6010cb4e094) (MIT) | Both skills copied unchanged under .claude/skills. License in hairline-create/LICENSE covers both. |
| 21st MCP | [21st.dev](https://github.com/21st-dev/magic-mcp) | Component discovery through the hosted successor to Magic MCP |

Approve the project server and authenticate with 21st via `/mcp` on first use. Do not commit keys. The other tools can be used without 21st. Hairline's optional browser check may install playwright-core locally.

## Example brief

```text
/client-landing /demo | warehouse managers | live stock visibility | Book a demo at /request-quote | approved product screenshots only
```

Replace the sample values for each client. Run this in a working branch. The command requests a page and a design review in one session. It has no automatic deployment or background audit.
