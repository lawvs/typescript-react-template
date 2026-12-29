import { fixupConfigRules } from '@eslint/compat'
import { FlatCompat } from '@eslint/eslintrc'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import { defineConfig, globalIgnores } from 'eslint/config'
import prettier from 'eslint-plugin-prettier/recommended'

// Airbnb still publishes legacy presets and uses plugins with pre-v10 rule APIs.
const compat = new FlatCompat({ baseDirectory: import.meta.dirname })

export default defineConfig(
  globalIgnores(['dist/', 'build/', 'coverage/', '**/*.js']),
  {
    files: ['**/*.{ts,tsx,mts,cts}'],
    extends: [
      ...fixupConfigRules(
        compat.extends('airbnb', 'airbnb/hooks', 'plugin:import/typescript'),
      ),
      ...tsPlugin.configs['flat/recommended'],
      prettier,
    ],
    settings: {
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
