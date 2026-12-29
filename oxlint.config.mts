import { defineConfig } from 'oxlint'

export default defineConfig({
  plugins: [
    'typescript',
    'react',
    'jsx-a11y',
    'import',
    'vitest',
    'oxc',
    'unicorn',
  ],
  options: {
    denyWarnings: true,
    reportUnusedDisableDirectives: 'error',
  },
  rules: {
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'typescript/no-explicit-any': 'error',
    'react/rules-of-hooks': 'error',
    'react/exhaustive-deps': 'error',
    'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
    'react/function-component-definition': [
      'error',
      { namedComponents: 'arrow-function' },
    ],
    'jsx-a11y/alt-text': 'error',
    'import/no-duplicates': 'error',
    'import/no-cycle': 'error',
    'import/extensions': [
      'error',
      'ignorePackages',
      {
        js: 'never',
        mjs: 'never',
        jsx: 'never',
        ts: 'never',
        tsx: 'never',
      },
    ],
  },
})
