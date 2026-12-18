import { defineConfig, type OxlintConfig } from 'oxlint';

import shared from './shared.ts';

const config: OxlintConfig = defineConfig({
  extends: [shared],
});

export default config;
