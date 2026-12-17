import { defineConfig, type OxlintConfig } from 'oxlint';

import react from '../react.ts';

import base from './base.ts';

const config: OxlintConfig = defineConfig({
  extends: [base, react],
});

export default config;
