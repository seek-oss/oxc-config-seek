import { js as jsExtensions, ts as tsExtensions } from './extensions.ts';

const allExtensions = [...jsExtensions, ...tsExtensions].join(',');

// The `string` annotations below are required by `isolatedDeclarations`, which
// cannot infer template literal types, despite `no-inferrable-types`.

// oxlint-disable-next-line typescript/no-inferrable-types
export const jsGlob: string = `**/*.{${jsExtensions.join(',')}}`;

// oxlint-disable-next-line typescript/no-inferrable-types
export const tsGlob: string = `**/*.{${tsExtensions.join(',')}}`;

// oxlint-disable-next-line typescript/no-inferrable-types
export const allGlob: string = `**/*.{${allExtensions}}`;

// oxlint-disable-next-line typescript/no-inferrable-types
export const cypressGlob: string = `**/cypress/**/*.{${allExtensions}}`;

// Frozen because this array is shared with every consumer and with our own
// config; spread it (`[...testGlobs]`) where a mutable `files` array is needed.
export const testGlobs: readonly string[] = Object.freeze([
  `**/__tests__/**/*.{${allExtensions}}`,
  `**/*.{spec,test}.{${allExtensions}}`,
]);
