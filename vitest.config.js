import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globalSetup: ['test/mongo-server.js'],
    setupFiles: ['test/setup.js'],
  },
});
