import pluginVue from 'eslint-plugin-vue'

export default [
  {
    files: ['**/*.{js,vue}'],
    ignores: ['dist/**', 'node_modules/**'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        document: 'readonly',
        localStorage: 'readonly',
        window: 'readonly',
        FileReader: 'readonly',
      },
    },
  },
  ...pluginVue.configs['flat/recommended'],
  {
    rules: {
      'vue/html-indent': 'off',
      'vue/html-self-closing': 'off',
      'vue/max-attributes-per-line': 'off',
      'vue/singleline-html-element-content-newline': 'off',
      'vue/html-closing-bracket-newline': 'off',
      'vue/require-default-prop': 'off',
    },
  },
]
