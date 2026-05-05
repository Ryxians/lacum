import { createTypeScriptImportResolver } from 'eslint-import-resolver-typescript'
import { tanstackConfig } from '@tanstack/eslint-config'
import jsdoc from 'eslint-plugin-jsdoc'
import react from 'eslint-plugin-react'
import reactHooks from 'eslint-plugin-react-hooks'
import sonarjs from 'eslint-plugin-sonarjs'

export default [
  ...tanstackConfig,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  reactHooks.configs.flat['recommended-latest'],
  jsdoc.configs['flat/recommended-typescript-error'],
  sonarjs.configs.recommended,
  {
    settings: {
      react: {
        version: 'detect',
      },
      'import-x/resolver-next': [
        createTypeScriptImportResolver({
          project: './tsconfig.json',
        }),
      ],
    },
    rules: {
      /* React - disable prop-types in TypeScript projects */
      'react/prop-types': 'off',

      /* React - extra bug-prevention rules (not in recommended) */
      'react/no-unsafe': 'error',
      'react/no-array-index-key': 'error',
      'react/no-danger': 'error',
      'react/no-object-type-as-default-prop': 'error',
      'react/no-unstable-nested-components': 'error',
      'react/forward-ref-uses-ref': 'error',
      'react/hook-use-state': 'error',
      'react/jsx-no-leaked-render': 'error',
      'react/no-invalid-html-attribute': 'error',
      'react/style-prop-object': 'error',

      /* React Hooks - upgrade warnings to errors */
      'react-hooks/exhaustive-deps': 'error',
      'react-hooks/incompatible-library': 'error',
      'react-hooks/unsupported-syntax': 'error',

      /* JSDoc - disable noisy mandatory rules while keeping validation */
      'jsdoc/require-returns': 'off',

      /* Re-enable rules that were previously turned off */
      'import/no-cycle': 'error',
      '@typescript-eslint/array-type': ['error', { default: 'array-simple' }],
      '@typescript-eslint/require-await': 'error',
    },
  },
  {
    ignores: ['eslint.config.js', 'prettier.config.js'],
  },
]
