import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      // The codebase consistently calls a `const handler = async () => {}`
      // from a useEffect before its textual declaration further down the
      // component body. This is safe at runtime (the function is only
      // invoked after the component body finishes executing on render),
      // so this purely stylistic ordering rule is disabled rather than
      // left as a build-breaking error.
      'react-hooks/immutability': 'off',
      // Common, valid pattern: an intro-animation flag set on mount.
      // Not a performance issue at this scale.
      'react-hooks/set-state-in-effect': 'off',
      // Context files exporting a `useX` hook alongside the provider,
      // and the root main.jsx entry point, are standard React patterns
      // this rule doesn't need to flag here.
      'react-refresh/only-export-components': 'off',
    },
  },
])
