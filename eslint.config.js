const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');

module.exports = [
  ...expoConfig,
  prettierConfig,
  {
    settings: {
      react: { version: '19' },
    },
    rules: {
      'no-console': 'warn',
    },
  },
  {
    ignores: ['node_modules/', '.expo/', 'dist/'],
  },
];
