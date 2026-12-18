---
'oxc-config-seek': patch
---

Simplify oxlint config type declarations

The default exports of `oxc-config-seek`, `oxc-config-seek/base`, `oxc-config-seek/vitest` and `oxc-config-seek/vitest/base` are now typed as `OxlintConfig` rather than their full inferred literal types. This has no effect on configs that use them through `extends`.
