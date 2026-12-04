import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base keeps the built site working at a domain root or under a subpath.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    assetsInlineLimit: 2048,
  },
});
