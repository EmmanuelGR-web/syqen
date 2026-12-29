import { defineConfig, globalIgnores } from 'eslint/config';
import reglasRendimiento from 'eslint-config-next/core-web-vitals';
import reglasTypescript from 'eslint-config-next/typescript';

export default defineConfig([
  ...reglasRendimiento,
  ...reglasTypescript,
  globalIgnores(['.next/**', 'next-env.d.ts']),
]);
