import { fixupConfigRules } from '@eslint/compat'
import { FlatCompat } from '@eslint/eslintrc'
import { defineConfig, globalIgnores } from 'eslint/config'
import * as oxcParser from 'eslint-parser-oxc'
import prettier from 'eslint-plugin-prettier/recommended'

// Airbnb still publishes legacy presets and uses plugins with pre-v10 rule APIs.
const compat = new FlatCompat({ baseDirectory: import.meta.dirname })
const tsExtensions = ['.ts', '.tsx', '.mts', '.cts']

export default defineConfig(
  globalIgnores(['dist/', 'build/', 'coverage/', '**/*.js']),
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    extends: [
      ...fixupConfigRules(compat.extends('airbnb', 'airbnb/hooks')),
      ...compat.env({ browser: true, node: true }),
      prettier,
    ],
    languageOptions: { parser: oxcParser, parserOptions: { jsxPragma: null } },
    settings: {
      'import/extensions': ['.js', '.jsx', '.mjs', '.cjs', ...tsExtensions],
      'import/parsers': { 'eslint-parser-oxc': tsExtensions },
      'import/resolver': { typescript: true },
      react: { version: 'detect' },
    },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'import/prefer-default-export': 'off',
      'import/no-extraneous-dependencies': [
        'error',
        {
          devDependencies: [
            '**/*.config.mts',
            '**/__tests__/**',
            '**/*.{test,spec}.{ts,tsx}',
          ],
          optionalDependencies: false,
        },
      ],
      'import/extensions': [
        'error',
        'ignorePackages',
        { js: 'never', mjs: 'never', jsx: 'never', ts: 'never', tsx: 'never' },
      ],
      'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
      'react/prop-types': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/jsx-props-no-spreading': 'off',
      'react/function-component-definition': [
        'error',
        { namedComponents: 'arrow-function' },
      ],
    },
  },
)
