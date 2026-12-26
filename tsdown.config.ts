import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/base.ts',
    'src/vitest/index.ts',
    'src/vitest/base.ts',
    'src/oxfmt/index.ts',
    'src/extensions.ts',

    'src/globs.ts',
  ],
  format: ['esm'],
  dts: true,
  exports: true,
  failOnWarn: true,
  // Logged by rolldown-plugin-dts whenever it emits types with TypeScript 7.
  suppressWarnings: 'TypeScript Go is experimental',
  checks: {
    legacyCjs: false,
  },
  publint: true,
  attw: {
    profile: 'esm-only',
  },
});
