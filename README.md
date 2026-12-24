# Portfolio site

Plain static HTML/CSS, no build step. Pages: `index.html` (a tile per project, then about), `planfacts.html`, `graded-reader.html`, `dead-weight.html`, `menace.html`, `rss-automated.html`, `climate.html`, `jhover.html`, `cosmic-distance-ladder.html`, `turing-patterns.html`, `satellites-at-true-scale.html`.

Live at https://sqrtnot.github.io (repo `sqrtNOT/sqrtnot.github.io`, Pages serves `main` from the root).

Preview locally: `python3 -m http.server 8123` in this folder, then open http://localhost:8123

## Tile pictures

Each tile on `index.html` shows `thumbs/<page>.webp` at 4:3 (800x600). To use a GIF instead, drop it in `thumbs/` and change that tile's `src`. The graded-reader tile is the real level 1 story from its page (source in `thumbs/src/`). The Planfacts tile and link preview are a frame of the made-up race on its page.

## Link previews

`og/home.jpg` (1200x630, a collage of the tiles) is the homepage preview; each project page uses `og/<page>.jpg`, a JPEG copy of its tile (Turing patterns and Satellites at true scale use a 1200x630 version, which the app itself also links to). Regenerate them when a tile changes.

## Satellites at true scale

The app itself is served from `satellites-at-true-scale/`, a copy of its own project folder. If it gets its own GitHub repo with Pages on, the address stays the same: delete this folder and point the source link at the repo.

## Custom domain later

Add a `CNAME` file containing the domain, point DNS at GitHub Pages (A records to 185.199.108-111.153, or a CNAME for `www` to `sqrtnot.github.io`), then set the domain and tick "Enforce HTTPS" in Settings > Pages.

## Graded-reader samples

`graded-reader.html` shows a level 1 story next to the same brief written without the mask, and a level 6 story. Both are unedited generator output.
