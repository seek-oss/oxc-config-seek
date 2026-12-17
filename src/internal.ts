import { fileURLToPath } from 'node:url';

export const resolvePlugin = (specifier: string): string =>
  fileURLToPath(import.meta.resolve(specifier));
