export default [{
  files: ['src/**/*.jsx'],
  languageOptions: { parserOptions: { ecmaFeatures: { jsx: true } } },
  rules: { 'no-unreachable': 'error', 'no-dupe-keys': 'error', 'no-debugger': 'warn' }
}]
