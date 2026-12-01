import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // gh-pages publishes build/, and the add-domain script writes build/CNAME.
  build: { outDir: 'build' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/setupTests.js'],
    exclude: ['e2e/**', 'node_modules/**', 'dist/**', 'build/**', '.claude/**'],
  },
});
