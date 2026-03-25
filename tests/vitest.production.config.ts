import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/production-smoke.test.ts'],
    globals: true,
    css: false,
  },
});
