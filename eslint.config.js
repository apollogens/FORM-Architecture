import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['.playwright/', 'playwright-report/', 'test-results/']),
  js.configs.recommended,
  {
    files: ['public/scripts/**/*.js'],
    languageOptions: { globals: { document: 'readonly' } },
  },
]);
