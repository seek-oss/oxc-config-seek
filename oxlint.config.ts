import { defineConfig, type OxlintConfig } from 'oxlint';

import base from './src/base.ts';

const config: OxlintConfig = defineConfig({
  extends: [base],
  ignorePatterns: ['node_modules', 'fixtures', 'dist', '.changeset'],
});

export default config;
