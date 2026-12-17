import { defineConfig, type OxlintConfig } from 'oxlint';

import base from './base.ts';
import react from './react.ts';

const config: OxlintConfig = defineConfig({
  extends: [base, react],
});

export default config;
