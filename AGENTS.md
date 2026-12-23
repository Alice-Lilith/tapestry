# Tapestry

The shared design system for Lilith's apps: reader, recipes, a calendar, budgeting, and whatever comes next. Every app looks and feels like one family. Each app picks its own accent color, theme, and layout, but buttons, controls, type, spacing, radii, and motion come from here.

## Layout

- `src/styles.css` (`@alice-lilith/tapestry/styles.css`) holds the Tailwind 4 theme: semantic color tokens (`canvas`, `surface`, `raised`, `line`, `fg`, `muted`, `subtle`, `accent`, `accent-ink`, `on-accent`, `danger`, `success`, `scrim`, `paper`, `paper-shade`), radii (`sm` 6px, `md` 10px, `lg` 16px), the `--thread` width, shadows (`lift`, `sheet`), the `out-soft` easing, animations, and the `font-display` and `text-display-*` utilities. Colors use `light-dark()`, so they follow `color-scheme` and `data-theme="light" | "dark"` on any element, and the `dark:` variant follows the same rule.
- Type is Fraunces for display and Instrument Sans for the interface. Japanese falls through to Shippori Mincho B1 and Zen Kaku Gothic New, simplified Chinese to Noto Serif SC and Noto Sans SC, and traditional Chinese to Noto Serif TC and Noto Sans TC; their `unicode-range` subsets load only when a page uses those characters. Without a `lang`, Han characters take the Japanese faces. An element with `lang="zh"` (or `zh-Hant`, `zh-TW`, `zh-HK`) switches `--font-display` and `--font-sans` to the Chinese faces and sets its own font to the sans stack, so put `font-display` on that same element when it should stay in the display face.
- The thread is the family signature: one `--thread` line in `accent` marks the current tab, segment, page, or progress, and draws focus. Use `Thread` or `Progress` for it, and keep the accent off everything else except primary buttons.
- Each app sets `accent` and `accent-ink` in its own `@theme`. `accent` must reach 4.5:1 against `on-accent`, and `accent-ink` must reach 4.5:1 against `canvas` and `surface` in both themes, because it colors small text.
- `src/components/` holds the components, exported from `src/index.ts` (`@alice-lilith/tapestry`).
- `site/` is the showcase. It renders every component, plus sample apps with different accents. It is not shipped.

## Rules

- Ship TypeScript source with no build step. The apps' Vite and Tailwind compile it, and `styles.css` registers `src/` as a Tailwind source.
- Style only with Tailwind classes and the semantic tokens. Never hard-code a color in a component, so an app can restyle everything by overriding tokens in its own `@theme`.
- Build interactive pieces on Radix primitives (`radix-ui`) for keyboard and screen reader support, and animate with `motion`.
- `react`, `react-dom`, `motion`, and `tailwindcss` are peer dependencies, so apps never load two copies.
- Add every new component to the showcase, in both light and dark.
- Every third-party package and font in `package.json` has a row in [THIRD_PARTY_LICENSES.md](THIRD_PARTY_LICENSES.md) with its license and any terms worth knowing. Add, change, or remove the row in the same commit as the dependency.
- Changing a token or a component's props changes every app. Mark it as breaking (`!`) in the commit and update the apps that use it.

## What belongs here

Shared early is the default. A piece of UI moves here the first time it is written, not once it has been copied, when any of these is true:

- It is an interactive control: anything that renders a `button`, `input`, `select`, `textarea`, slider, toggle, menu, dialog, popover, or tooltip. Apps enforce this with lint.
- It is page structure or a surface every app has: headers, toolbars, sheets, panels, empty states, alerts, loading placeholders, backgrounds.
- It is an interaction pattern another app could plausibly use, even if only one app uses it today: drag and drop, tap zones in a full screen viewer, a grid that animates its items, a search field.
- It defines a visual choice that should feel the same across apps: a color, shadow, radius, spacing step, easing, or animation. That becomes a token in `styles.css`.

It stays in the app when it is built around that app's own data or vocabulary, such as a book cover, a recipe card, a budget row, or a calendar cell. Even then it is assembled from tapestry pieces and tokens. When unsure, ask whether a recipes, calendar, or budgeting app would want it with different content. If yes, it belongs here.

## Moving a component here

1. Write it in `src/components/` with props named for what it does, not for the app it came from: `TapZones` with `left` and `right`, not `PageTurner` with `onNextPage`. It takes no app types.
2. Export it from `src/index.ts`, add it to the showcase, and add a test when it has behavior worth protecting.
3. Run `make check`, commit as `feat(<component>): ...`, and push.
4. In each app, point the tapestry dependency at the new commit, replace the app's copy with the import, and commit as `build: bump tapestry and use <Component>`.

While working on both at once, run `pnpm link ../tapestry` in the app so edits show up live, then pin the commit before committing the app.

## Guidance for apps

Every app that uses tapestry copies this section into its own `AGENTS.md`, so agents working there know to send shared UI here:

```markdown
## Shared UI lives in tapestry

This app's UI is built from [tapestry](https://github.com/Alice-Lilith/tapestry), the design system shared by all of Lilith's apps. Before writing a component, read tapestry's AGENTS.md, "What belongs here".

- Use tapestry's components and tokens first. Never hard-code a color, shadow, radius, or easing; add or override a token instead.
- Anything that renders a raw `button`, `input`, `select`, or `textarea` belongs in tapestry. Lint fails on those elements here.
- When a new piece of UI could serve another app with different content, build it in tapestry first, push it, and bump the pinned commit here. Don't build it here and plan to move it later.
- When you notice existing code here that fits tapestry, move it as part of your change, or say so in your final message.
- Only pieces built around this app's own data stay here, and they are assembled from tapestry pieces.
```

## Commands

`make` is the entry point. Don't call pnpm directly.

```sh
make install
make dev     # showcase on http://localhost:5173
make check   # typecheck, lint, test
make format
```

## Commits

Write commits as [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) in Lilith's voice.

- Use `type(scope): subject`. The scope is optional and names the area changed, such as a component or `tokens`. Types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style`, `build`, `ci`, `chore`.
- Write the subject in lowercase and the imperative mood, with no trailing period. Say plainly what the change does, joining two related changes with "and", and use "let" for new abilities.
- Most commits are only a subject. Add a body only when the reason isn't clear from the diff: one or two plain, casual sentences wrapped at 72 characters.
- Mark breaking changes with `!` after the type or scope.
- Make one logical change per commit, and sign off every commit with `git commit -s`.

Her own commits, to match:

```text
feat(ai-gateway): let capture purge jobs record an account admin
docs(ai-gateway): allow only external comments and keep readmes lean
chore(CI): add CI actions
fix: add support for https agent endpoints from ingress/gwapi
```

A body, when one is needed:

```text
test: update default mapping-strategy tests

These tests are using the default mapping strategy which has changed.
They now expect to not create any CloudEndpoint resources.
```

## No code comments

Code comments are not allowed anywhere: no line or block comments, no JSDoc, and no commented-out code, in source, tests, styles, or config files. Let names, types, and small functions carry the meaning. Put what a reader still needs to know in the commit message or in this file. If a tool seems to require a directive comment, find another way, and ask before adding one.
