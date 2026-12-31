# @dume/dev-config

## 2.0.1

### Patch Changes

- f799583: Updated dependency `lint-staged` to `17.7.1`.
- be0ba72: Updated dependency `stylelint` to `18.3.0`.
- 597d076: Updated dependency `oxlint` to `1.100.0`.
- 1b6f6c8: Updated dependency `oxlint` to `1.99.0`.
- 698933b: Updated dependency `@eslint/markdown` to `9.1.0`.

## 2.0.0

### Major Changes

- 7061eff: Stylelint 18: it is the version now required, with `stylelint-config-standard-scss` 18 and `stylelint-use-logical` 3, and it needs Node.js 22.22.2, 24.15 or 26. The properties are in Recess order (`stylelint-config-recess-order`), by theme and with the logical properties, rather than in idiomatic order: `stylelint-config-idiomatic-order` is no longer maintained and its `--fix` does not work with Stylelint 18. Run `stylelint --fix` once to reorder the styles.

### Patch Changes

- d82b364: Updated dependency `@changesets/cli` to `3.2.0`.
- 2c49057: Updated dependency `oxlint` to `1.98.0`.
- a6be41a: Updated dependency `@eslint/markdown` to `9.0.0`.
- 15d5ce2: Updated dependency `eslint` to `10.15.0`.
- faf6f21: Updated dependency `lint-staged` to `17.6.3`.
- 3576700: Updated dependency `oxlint` to `1.96.0`.
- 086f6b9: Updated dependency `prettier` to `3.10.1`.
- 86e183c: Updated dependency `playwright` to `1.66.0`.
- 4fa2258: Updated dependency `lint-staged` to `17.7.0`.
- e998fb0: Updated dependency `@changesets/cli` to `3.1.0`.
- 7102cb3: Updated dependency `lint-staged` to `17.6.2`.
- b7fbc71: Updated dependency `prettier` to `3.10.2`.
- fb4593d: Updated dependency `oxlint` to `1.97.0`.
- 64d03a9: Updated dependency `prettier` to `3.10.0`.
- 08f9f66: Updated dependency `oxlint` to `1.93.0`.
- 641d1a5: Updated dependency `axe-core` to `4.14.1`.
- fa39f97: Updated dependency `stylelint-declaration-strict-value` to `1.13.0`.
- 2743a8b: Updated dependency `eslint` to `10.16.0`.
- dfbc841: Updated dependency `playwright` to `1.65.1`.
- 7d50226: Updated dependency `playwright` to `1.66.1`.
- 6951cbe: Updated dependency `oxlint` to `1.95.0`.
- 415b455: Updated dependency `playwright` to `1.65.2`.
- 26f62c2: Updated dependency `lint-staged` to `17.6.1`.
- 7add6d5: Updated dependency `eslint` to `10.17.0`.
- 01eca56: Updated dependency `@scaleway/changesets-renovate` to `4.0.8`.
- 4f7895b: Updated dependency `prettier` to `3.10.3`.
- c0bd90e: Updated dependency `@eslint/json` to `2.1.2`.
- 4b12dbb: Updated dependency `oxlint` to `1.94.0`.
- b8bcf8c: Updated dependency `@scaleway/changesets-renovate` to `4.0.7`.

## 1.5.0

### Minor Changes

- 9508cb0: `.claude/CLAUDE.md`: Claude Code's instructions for every repository, copied by `dev-config sync` with its settings. They cover my stack, the design system and BEM for the interface, the base 4, flex rather than grid, standards rather than providers, accessibility, and delivery by pull request.

### Patch Changes

- cb71a9f: Updated dependency `oxlint` to `1.90.0`.
- 66b7c39: Updated dependency `playwright` to `1.65.0`.
- 78b9ee8: Updated dependency `oxlint` to `1.91.0`.
- 5d92c9d: Updated dependency `oxlint` to `1.92.0`.
- 94e3c86: Updated dependency `eslint` to `10.14.0`.
- 4074f15: Updated dependency `@scaleway/changesets-renovate` to `4.0.6`.
- 73b7e84: Updated dependency `stylelint-prettier` to `5.1.0`.

## 1.4.0

### Minor Changes

- 3cf269b: Stylelint: a custom property named `--ds-` follows @dume/ds's taxonomy (`--ds-b-{category}-…`, `--ds-c-{component}-{category}-…`, `--ds-l-{layout}-{category}-…`). Logical properties and values are required (stylelint-use-logical). Spacing, font sizes, radii and border widths come from custom properties (stylelint-declaration-strict-value), and sizes in rem are on the base 4, multiples of 0.25rem.

### Patch Changes

- 19119a1: Updated dependency `oxlint` to `1.89.0`.
- 54649d0: Updated dependency `eslint` to `10.13.0`.

## 1.3.0

### Minor Changes

- 0a2fafe: Pre-commit hook: `dev-config hooks` (husky) and `dev-config pre-commit` (lint-staged with the shared configuration, also exported as `@dume/dev-config/lint/lint-staged`), and `dev-config sync` copies `.husky/pre-commit`

## 1.2.0

### Minor Changes

- 521c40c: `axeScript` runs the same accessibility audit in a browser driven by something else than Playwright, such as Selenium, and `describeViolations` describes its violations as `audit` does.

## 1.1.0

### Minor Changes

- 09df7e7: Claude Code settings (no attribution in commits and pull requests), copied into each repository by the new `dev-config sync` command; `dev-config sync --check` fails when they differ.

## 1.0.0

### Major Changes

- 8fcf713: First version, replacing `@dume/linting`: the Prettier, oxlint, ESLint (Markdown and JSON only, JavaScript and TypeScript go through oxlint) and Stylelint configurations under `@dume/dev-config/lint/*`, and the accessibility checks under `@dume/dev-config/a11y` (`audit` with axe-core: WCAG 2.2 A and AA, best practices, RGAA 4 and EN 301 549; `contrastRatio`, `parseRgb`, `tabOrder`).
