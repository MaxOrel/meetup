// ESLint ищет ошибки в логике JS: неиспользуемые переменные, опечатки в именах, == вместо ===.
// Flat config: массив настроек, каждая может ограничиться своими файлами.
import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default defineConfig([
  { ignores: ['dist'] },

  {
    files: ['js/**/*.{js,ts}'],
    // Рекомендованный набор правил: то, что почти всегда — ошибка
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.browser }, // document, window, fetch — известны
    rules: {
      eqeqeq: 'error', // только === и !==
      'prefer-const': 'error', // let, который не меняется, — это const
      'no-console': ['warn', { allow: ['error', 'warn'] }], // забытый console.log — предупреждение
    },
  },

  // TypeScript-файлам — парсер TS и его правила: например, запрет any
  {
    files: ['js/**/*.ts'],
    extends: [tseslint.configs.recommended],
  },

  {
    files: ['*.config.js'],
    extends: [js.configs.recommended],
    languageOptions: { globals: globals.node },
  },
]);
