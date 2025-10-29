// vitest.config.ts
import { defineConfig } from 'vitest/config';
import tsconfigPaths from "vite-tsconfig-paths"; 

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/tests/setupTests.ts',
    globals: true,
  },
  esbuild: {
    jsx: 'automatic',
    jsxImportSource: 'react',
  }
});