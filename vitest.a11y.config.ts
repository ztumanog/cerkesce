import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve('./src'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    testTimeout: 20000,
    setupFiles: ['src/tests/a11y/setup.ts'],
    include: ['src/tests/a11y/**/*.a11y.test.{ts,tsx}'],
    exclude: ['**/node_modules/**'],
  },
});
