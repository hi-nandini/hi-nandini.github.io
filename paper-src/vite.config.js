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
    // the world's code and the fonts its boards are lettered in start downloading with the page, not after its script
    // has run: on a slow connection that is a second or more before the building can start
    const files = fs.readdirSync(path.join(out, 'assets'));
    const scene = files.find((f) => /^scene-.*\.js$/.test(f));
    const fonts = files.filter((f) => /\.woff2$/.test(f));
    const early = [
      ...(scene ? [`<link rel="modulepreload" href="/paper/assets/${scene}">`] : []),
      ...fonts.map((f) => `<link rel="preload" as="font" type="font/woff2" href="/paper/assets/${f}" crossorigin>`),
    ].map((l) => `  ${l}\n`).join('');
    const html = fs.readFileSync(path.join(out, 'index.html'), 'utf8').replace('</head>', `${early}</head>`);
    fs.writeFileSync(path.resolve(__dirname, '../index.html'), html);
    fs.writeFileSync(path.join(out, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Nandini Mishra</title>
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
