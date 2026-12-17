import { defineConfig } from 'eslint/config'
import * as config from '@lvce-editor/eslint-config'
import * as tsconfig from '@lvce-editor/eslint-plugin-tsconfig'

export default defineConfig([
  ...config.default,
  ...config.recommendedActions,
  ...tsconfig.default,
  {
    files: ['packages/chat-network-worker/test/Request.test.ts'],
    rules: {
      '@typescript-eslint/explicit-function-return-type': 'off',
      'unicorn/no-global-object-property-assignment': 'off',
    },
  },
  {
    // The root "overrides" pins @playwright/test to 1.60.0 because
    // @lvce-editor/test-with-playwright-worker 14.6.0 pins 1.58.2 (override added with the Node 26 update in #31).
    files: ['package.json'],
    rules: {
      'eslint-config/no-overrides': 'off',
    },
  },
  {
    files: ['packages/e2e/src/**/*.ts'],
    rules: {
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',
    },
  },
])
