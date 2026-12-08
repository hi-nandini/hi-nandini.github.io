# hi-nandini.github.io

Nandini's personal website, in a cut-paper style. GitHub Pages serves it straight from `main`.

- `plain/index.html`: all the text of the plain version.
- `assets/css/style.css`: the look, with light and dark paper.
- `assets/js/main.js`: fold-in motion, the day/night toggle and the photo viewer.
- `assets/me.jpg`: her profile photo. Until this file exists, the hero shows a paper "N".
- `assets/photos/`: nature-walk photos.

Run it locally with `python3 -m http.server`, then open http://localhost:8000.

Fonts: Alegreya, Marcellus and Tiro Devanagari Hindi (SIL Open Font License, see `assets/fonts/OFL.txt`). The site
serves its own fonts (no Google Fonts). Tiro Devanagari Hindi is cut to the Hindi letters the pages use
(`tiro-devanagari-hindi-subset.woff2`, in `assets/fonts/` and `paper-src/src/fonts/`): add a Hindi word with a new
letter and re-cut it, e.g. from `https://fonts.googleapis.com/css2?family=Tiro+Devanagari+Hindi&text=<all the letters>`.

## Two versions

- `/` — the paper railway: her tickets ride over the live Folded Earth world (three.js r187 and the
  [papercraft](https://github.com/xikhar/papercraft) kit, from skills-atlas `apps/papercraft`). Source is in
  `paper-src/`; build it with `cd paper-src && npm install && npm run build`, which writes the scripts and stills to
  `paper/`, the page to `index.html`, and turns `/paper/` into a redirect home. Commit both.
- `/plain/` — the plain version (HTML in `plain/index.html`, styles and scripts in `assets/`).

## How the railway loads (keep it fast on slow phones)

1. The page shows a still of the first stop at once; the 3D code and the board fonts start downloading with the page.
2. Only what the first stop needs is built before the ride starts: the ground, the track and train, the farm behind
   the platform, and her first board. Phones with 2 GB of memory or fewer than five cores build a lighter version.
3. Everything else is added while the ride runs: the station, town, hills, orchards and margin fold up in the
   background, and later boards are painted in idle moments. Book covers, photos and posters download after the ride
   starts, and each board waits for its picture.
4. If a phone draws fewer than about 33 frames a second, the ride lowers its drawing resolution step by step.

