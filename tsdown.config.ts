import { defineConfig, type UserConfig } from 'tsdown';

const config: UserConfig = defineConfig({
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
  checks: {
    legacyCjs: false,
  },
  publint: true,
  attw: {
    profile: 'esm-only',
  },
});

export default config;
