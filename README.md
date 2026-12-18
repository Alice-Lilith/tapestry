# tapestry

The shared design system for my apps: tokens, components, and motion built on Tailwind 4, Radix, and Motion. The apps share a look and feel; each picks its own colors and layout.

Run `make dev` to open the showcase.

## Use from an app

Add tapestry and its peers. Pin tapestry to a commit:

```sh
pnpm add github:Alice-Lilith/tapestry#<commit> motion lucide-react tailwindcss @tailwindcss/vite
```

Import the styles in the app's stylesheet, then set the app's accent. `accent` fills buttons and the thread, and `accent-ink` colors small text, so it needs 4.5:1 against the background in both themes:

```css
@import "@alice-lilith/tapestry/styles.css";
@source "./";

@theme {
  --color-accent: #b52b27;
  --color-accent-ink: light-dark(#b52b27, #d0665f);
}
```

```tsx
import { Button, PageHeader, SegmentedControl } from "@alice-lilith/tapestry";
```

To work on tapestry and an app at the same time, run `pnpm link ../tapestry` in the app. Your tapestry edits then show up live in the app.

See [AGENTS.md](AGENTS.md) for the rules behind it.
