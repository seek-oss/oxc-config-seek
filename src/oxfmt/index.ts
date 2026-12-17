import { defineConfig } from 'oxfmt';

// Spelled out because `isolatedDeclarations` cannot infer the nested literal
// tuples. `defineConfig` below still checks this against `OxfmtConfig`.
type Defaults = {
  readonly singleQuote: true;
  readonly tabWidth: 2;
  readonly trailingComma: 'all';
  readonly printWidth: 80;
  readonly sortPackageJson: true;
  readonly sortImports: {
    readonly ignoreCase: false;
    readonly groups: [
      'builtin',
      'external',
      'parent',
      'sibling',
      'index',
      ['internal', 'subpath', 'unknown'],
    ];
  };
  readonly ignorePatterns: [
    'dist',
    '/.gantry/**/*.yaml',
    '/.gantry/**/*.yml',
    'gantry*.yaml',
    'gantry*.yml',
    'pnpm-lock.yaml',
    'coverage',
  ];
};

export const defaults: Defaults = {
  singleQuote: true,
  tabWidth: 2,
  trailingComma: 'all',
  printWidth: 80,
  sortPackageJson: true,
  // Deliberately tries to match `import-x/order`'s default groups to minimize
  // changes with consumers migrating from eslint import-x to oxfmt
  sortImports: {
    ignoreCase: false,
    groups: [
      'builtin',
      'external',
      'parent',
      'sibling',
      'index',
      ['internal', 'subpath', 'unknown'],
    ],
  },
  ignorePatterns: [
    'dist',
    '/.gantry/**/*.yaml',
    '/.gantry/**/*.yml',
    'gantry*.yaml',
    'gantry*.yml',
    'pnpm-lock.yaml',
    'coverage',
  ],
};

const config: Defaults = defineConfig(defaults);

export default config;
