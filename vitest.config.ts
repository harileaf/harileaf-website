import { defineConfig } from 'vitest/config';

// Plain Node: the tested modules (admin gate, legacy redirects) use only Web APIs.
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
  },
});
