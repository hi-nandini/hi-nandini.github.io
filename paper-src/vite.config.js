import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

// Built into ../paper/ (scripts, styles, stills) and served as the home page, https://hi-nandini.github.io/: the
// built page is copied to ../index.html, and /paper/ itself becomes a redirect home so links shared earlier still work.
// The plain version lives at /plain/.
const home = () => ({
  name: 'railway-home',
  apply: 'build',
  closeBundle() {
    const out = path.resolve(__dirname, '../paper');
    fs.copyFileSync(path.join(out, 'index.html'), path.resolve(__dirname, '../index.html'));
    fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Nandini · a paper railway</title>
<link rel="canonical" href="https://hi-nandini.github.io/">
<meta http-equiv="refresh" content="0; url=/">
<script>location.replace('/' + location.search + location.hash)</script>
</head><body><a href="/">The paper railway has moved to hi-nandini.github.io</a></body></html>
`);
  },
});

export default defineConfig({
  base: '/paper/',
  plugins: [home()],
  resolve: {
    alias: {
      papercraft: path.resolve(__dirname, 'src/papercraft'),
    },
  },
  build: { outDir: '../paper', emptyOutDir: true, chunkSizeWarningLimit: 1200 },
  server: { host: '0.0.0.0', port: 41773, strictPort: true },
});
