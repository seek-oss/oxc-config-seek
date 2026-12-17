---
'oxc-config-seek': major
---

Stop installing `eslint`

`@typescript-eslint/eslint-plugin`, `eslint-plugin-cypress` and `eslint-plugin-react` are no longer dependencies, as they pulled in `eslint` as a peer dependency.

`react-js/no-deprecated` has been replaced with oxlint's type-aware `typescript/no-deprecated`, enabled on TypeScript files in the React entrypoints. This also reports deprecated APIs outside React.

`typescript-js/naming-convention` and the `cypress/*` rules have been removed, as oxlint has no native equivalent. They are listed under Known gaps in the README.

The `oxc-config-seek/plugins/react` and `oxc-config-seek/plugins/typescript` exports have been removed.

**Migration:** Remove any overrides of `react-js/no-deprecated`, `typescript-js/naming-convention` or `cypress/*` from your oxlint config, and any imports of `oxc-config-seek/plugins/*`.
