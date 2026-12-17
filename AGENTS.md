# Tapestry

The shared design system for Lilith's apps: reader, recipes, a calendar, budgeting, and whatever comes next. Every app looks and feels like one family. Each app picks its own accent color, theme, and layout, but buttons, controls, type, spacing, radii, and motion come from here.

## Layout

- `src/styles.css` (`@alice-lilith/tapestry/styles.css`) holds the Tailwind 4 theme: semantic color tokens (`canvas`, `surface`, `raised`, `line`, `glass`, `fg`, `muted`, `subtle`, `accent`, `on-accent`, `danger`), the Inter font, easing, and animations. Colors use `light-dark()`, so they follow `color-scheme` and `data-theme="light" | "dark"` on any element.
- `src/components/` holds the components, exported from `src/index.ts` (`@alice-lilith/tapestry`).
- `site/` is the showcase. It renders every component, plus sample apps with different accents. It is not shipped.

## Rules

- Ship TypeScript source with no build step. The apps' Vite and Tailwind compile it, and `styles.css` registers `src/` as a Tailwind source.
- Style only with Tailwind classes and the semantic tokens. Never hard-code a color in a component, so an app can restyle everything by overriding tokens in its own `@theme`.
- Build interactive pieces on Radix primitives (`radix-ui`) for keyboard and screen reader support, and animate with `motion`.
- Keep components generic. Anything every app could use belongs here from the start, such as buttons, inputs, controls, surfaces, page structure, and feedback. Anything tied to one app's data, such as a book cover tile, stays in that app.
- `react`, `react-dom`, `motion`, and `tailwindcss` are peer dependencies, so apps never load two copies.
- Add every new component to the showcase, in both light and dark.
- Changing a token or a component's props changes every app. Mark it as breaking (`!`) in the commit and update the apps that use it.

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
