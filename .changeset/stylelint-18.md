---
'@dume/dev-config': major
---

Stylelint 18: it is the version now required, with `stylelint-config-standard-scss` 18 and `stylelint-use-logical` 3, and it needs Node.js 22.22.2, 24.15 or 26. The properties are in Recess order (`stylelint-config-recess-order`), by theme and with the logical properties, rather than in idiomatic order: `stylelint-config-idiomatic-order` is no longer maintained and its `--fix` does not work with Stylelint 18. Run `stylelint --fix` once to reorder the styles.
