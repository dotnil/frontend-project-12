export default {
  plugins: [
    'typescript',
    'unicorn',
    'oxc',
    'import',
    'promise',
    'node',
    'react',
    'react-perf',
    'jsx-a11y',
  ],
  categories: {
    correctness: 'error',
  },
  rules: {
    'react/rules-of-hooks': 'error',
    'react/only-export-components': ['warn', { allowConstantExport: true }],
  },
  env: {
    builtin: true,
    browser: true,
    node: true,
  },
  ignorePatterns: ['**/node_modules/**', '**/dist/**'],
}
