# Astryx in the Next.js app

Install dependencies with `npm ci`. The project uses precompiled Astryx CSS and the Neutral theme. No StyleX compiler is required for the built-in components. Keep Core, CLI and the theme on matching versions.

Use the provider around a new feature inside a client component. Existing routes retain their current styling. The provider imports the component and theme styles on demand. We omit the global Astryx reset because it would change unrelated elements. Check new controls against the existing unlayered global CSS, which takes precedence over Astryx layers.

```tsx
"use client";

import { Button } from "@astryxdesign/core/Button";
import AstryxProvider from "@/components/AstryxProvider";

export default function Example() {
  return (
    <AstryxProvider>
      <Button label="Astryx test" onClick={() => alert("Ready")} />
    </AstryxProvider>
  );
}
```

Use `npx astryx component Button` to inspect component props and `npx astryx theme list` for available themes. The CLI manages `astryx-themes.ts`. Run `npm run typecheck`, `npm run validate:phase-one` and `npm run build` after integration changes.
