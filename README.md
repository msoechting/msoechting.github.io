# soechting.de

Personal website of Maximilian Söchting. Plain static HTML/CSS, no build step, served by GitHub Pages (`.nojekyll` disables Jekyll).

- `index.html`: English page
- `en/index.html`: redirect from the old `/en/` URL
- `style.css`: shared styles (light/dark via `prefers-color-scheme`)
- `bib/`: BibTeX files linked from the publication list

Local preview: `python -m http.server 8000`, then open http://localhost:8000.

When changing `style.css`, `globe.js` or the globe data, bump the `?v=` version tags in `index.html` so browsers do not mix cached old files with new ones.

The globe data is bundled into `globe-data.js` (so the page also works when opened directly from disk). After changing `tools/data/globe-kndvi.json`, `img/globe-kndvi.png` or `img/globe-land.png`, run `python tools/build-globe-data.py`.
