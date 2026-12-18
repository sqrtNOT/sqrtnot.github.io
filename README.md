# Portfolio site

Plain static HTML/CSS, no build step. Pages: `index.html` (a tile per project, then about), `planfacts.html`, `graded-reader.html`, `dead-weight.html`, `menace.html`, `rss-automated.html`, `climate.html`.

Live at https://sqrtnot.github.io (repo `sqrtNOT/sqrtnot.github.io`, Pages serves `main` from the root).

Preview locally: `python3 -m http.server 8123` in this folder, then open http://localhost:8123

## Tile pictures

Each tile on `index.html` shows `thumbs/<page>.webp` at 4:3 (800x600). To use a GIF instead, drop it in `thumbs/` and change that tile's `src`. The Planfacts and graded-reader tiles are drawings; their sources are in `thumbs/src/`.

## Custom domain later

Add a `CNAME` file containing the domain, point DNS at GitHub Pages (A records to 185.199.108-111.153, or a CNAME for `www` to `sqrtnot.github.io`), then set the domain and tick "Enforce HTTPS" in Settings > Pages.

## Graded-reader samples

`graded-reader.html` shows a level 1 story next to the same brief written without the mask, and a level 6 story. Both are unedited generator output.
