# Portfolio site

Plain static HTML/CSS, no build step. Pages: `index.html` (about + project list), `planfacts.html`, `graded-reader.html`, `dead-weight.html`, `menace.html`, `rss-automated.html`, `climate.html`.

Live at https://sqrtnot.github.io (repo `sqrtNOT/sqrtnot.github.io`, Pages serves `main` from the root).

Preview locally: `python3 -m http.server 8123` in this folder, then open http://localhost:8123

## Custom domain later

Add a `CNAME` file containing the domain, point DNS at GitHub Pages (A records to 185.199.108-111.153, or a CNAME for `www` to `sqrtnot.github.io`), then set the domain and tick "Enforce HTTPS" in Settings > Pages.

## Graded-reader samples

`graded-reader.html` has a commented-out Samples block at the bottom - drop excerpts in there.
