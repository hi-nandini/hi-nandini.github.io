import path from 'path';
import { defineConfig } from 'vite';

// Built into ../paper/ and served at https://hi-nandini.github.io/paper/
export default defineConfig({
  base: '/paper/',
  resolve: {
    alias: {
      papercraft: path.resolve(__dirname, 'src/papercraft'),
    },
  },
  build: { outDir: '../paper', emptyOutDir: true, chunkSizeWarningLimit: 1200 },
  server: { host: '0.0.0.0', port: 41773, strictPort: true },
});
