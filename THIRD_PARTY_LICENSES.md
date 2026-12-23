# Third-party licenses

Every package and font Tapestry depends on directly, with its license and any terms worth knowing. Versions are the ranges in `package.json`. Packages ship their full license text in `node_modules`.

## Shipped in apps

The fonts come as Fontsource packages. Fontsource's packaging is MIT, and each font is under the SIL Open Font License 1.1, which lets apps bundle, embed, and redistribute the fonts, but not sell them on their own. A modified font must be renamed.

| Package                                | Version | Used by             | License | Notes                                                        |
| -------------------------------------- | ------- | ------------------- | ------- | ------------------------------------------------------------ |
| `@fontsource-variable/fraunces`        | ^5.3.2  | styles              | OFL-1.1 | Fraunces, the display face.                                  |
| `@fontsource-variable/instrument-sans` | ^5.3.1  | styles              | OFL-1.1 | Instrument Sans, the interface face.                         |
| `@fontsource/shippori-mincho-b1`       | ^5.3.1  | styles              | OFL-1.1 | Shippori Mincho B1, the Japanese serif.                      |
| `@fontsource/zen-kaku-gothic-new`      | ^5.3.2  | styles              | OFL-1.1 | Zen Kaku Gothic New, the Japanese sans.                      |
| `@fontsource-variable/noto-serif-sc`   | ^5.3.2  | styles              | OFL-1.1 | Noto Serif SC, the simplified Chinese serif.                 |
| `@fontsource-variable/noto-sans-sc`    | ^5.3.2  | styles              | OFL-1.1 | Noto Sans SC, the simplified Chinese sans.                   |
| `@fontsource-variable/noto-serif-tc`   | ^5.3.2  | styles              | OFL-1.1 | Noto Serif TC, the traditional Chinese serif.                |
| `@fontsource-variable/noto-sans-tc`    | ^5.3.2  | styles              | OFL-1.1 | Noto Sans TC, the traditional Chinese sans.                  |
| `radix-ui`                             | ^1.9.0  | components          | MIT     |                                                              |
| `clsx`                                 | ^2.1.1  | `cn`                | MIT     |                                                              |
| `tailwind-merge`                       | ^3.7.3  | `cn`                | MIT     |                                                              |
| `react`, `react-dom`                   | ^19.3.1 | components, as peer | MIT     | Apps install them; Tapestry lists them as peer dependencies. |
| `motion`                               | ^15.0.3 | components, as peer | MIT     | Apps install it; Tapestry lists it as a peer dependency.     |
| `lucide-react`                         | ^1.94.0 | components, as peer | ISC     | Apps install it; Tapestry lists it as a peer dependency.     |
| `tailwindcss`                          | ^4.3.5  | styles, as peer     | MIT     | Apps install it; Tapestry lists it as a peer dependency.     |

## Used only to build and check

| Package                            | Version          | Used by  | License    |
| ---------------------------------- | ---------------- | -------- | ---------- |
| `typescript`                       | ^7.1.2           | checks   | Apache-2.0 |
| `vite`                             | ^8.4.4           | showcase | MIT        |
| `@vitejs/plugin-react`             | ^6.3.1           | showcase | MIT        |
| `@tailwindcss/vite`                | ^4.3.5           | showcase | MIT        |
| `vitest`                           | ^5.1.2           | tests    | MIT        |
| `jsdom`                            | ^31.3.0          | tests    | MIT        |
| `@testing-library/react`           | ^16.3.3          | tests    | MIT        |
| `@testing-library/jest-dom`        | ^8.0.0           | tests    | MIT        |
| `@testing-library/user-event`      | ^14.6.15         | tests    | MIT        |
| `oxlint`                           | 1.98.0           | checks   | MIT        |
| `oxfmt`                            | 0.83.0           | checks   | MIT        |
| `@types/react`, `@types/react-dom` | ^19.3.4, ^19.3.0 | checks   | MIT        |
