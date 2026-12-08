# hi-nandini.github.io

Nandini's personal website, in a cut-paper style. GitHub Pages serves it straight from `main`.

- `plain/index.html`: all the text of the plain version.
- `assets/css/style.css`: the look, with light and dark paper.
- `assets/js/main.js`: fold-in motion, the day/night toggle and the photo viewer.
- `assets/me.jpg`: her profile photo. Until this file exists, the hero shows a paper "N".
- `assets/photos/`: nature-walk photos.

Run it locally with `python3 -m http.server`, then open http://localhost:8000.

Fonts: Alegreya and Marcellus (SIL Open Font License, see `assets/fonts/OFL.txt`).

## Two versions

- `/` — the paper railway: her tickets ride over the live Folded Earth world (three.js r187 and the
  [papercraft](https://github.com/xikhar/papercraft) kit, from skills-atlas `apps/papercraft`). Source is in
  `paper-src/`; build it with `cd paper-src && npm install && npm run build`, which writes the scripts and stills to
  `paper/`, the page to `index.html`, and turns `/paper/` into a redirect home. Commit both.
- `/plain/` — the plain version (HTML in `plain/index.html`, styles and scripts in `assets/`).
