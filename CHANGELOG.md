# oxc-config-seek

## 2.0.0

### Major Changes

- Stop installing `eslint` ([#17](https://github.com/seek-oss/oxc-config-seek/pull/17) [`25dad7b`](https://github.com/seek-oss/oxc-config-seek/commit/25dad7b12804741a03e9496881e6b2b1bcbe997e))

  `@typescript-eslint/eslint-plugin`, `eslint-plugin-cypress` and `eslint-plugin-react` are no longer dependencies, as they pulled in `eslint` as a peer dependency.

  `react-js/no-deprecated` has been replaced with oxlint's type-aware `typescript/no-deprecated`, enabled on TypeScript files in the React entrypoints. This also reports deprecated APIs outside React.

  `typescript-js/naming-convention` and the `cypress/*` rules have been removed, as oxlint has no native equivalent. They are listed under Known gaps in the README.

  The `oxc-config-seek/plugins/react` and `oxc-config-seek/plugins/typescript` exports have been removed.

  **Migration:** Remove any overrides of `react-js/no-deprecated`, `typescript-js/naming-convention` or `cypress/*` from your oxlint config, and any imports of `oxc-config-seek/plugins/*`.

## 1.1.0

### Minor Changes

- Export the globs used by the config from `oxc-config-seek/globs` ([#18](https://github.com/seek-oss/oxc-config-seek/pull/18))

  oxlint applies `overrides` after top-level `rules`, so rule changes in consuming projects need to live in an override targeting the same files. `jsGlob`, `tsGlob`, `allGlob`, `cypressGlob` and `testGlobs` can now be imported instead of copied:

  ```ts
  import { tsGlob } from 'oxc-config-seek/globs';
  import config from 'oxc-config-seek/vitest/base';
  import { defineConfig } from 'oxlint';

  export default defineConfig({
    extends: [config],
    overrides: [
      {
        files: [tsGlob],
        rules: {
          'typescript/consistent-type-definitions': ['error', 'type'],
        },
      },
    ],
  });
  ```

## 1.0.0

### Major Changes

- Release stable version ([#5](https://github.com/seek-oss/oxc-config-seek/pull/5))
