# Angela Ma, online gallery

Plain HTML, CSS and JavaScript. No framework and no build step. To see it on your computer, run `python3 -m http.server` in this folder and open http://localhost:8000 (opening `index.html` directly does not load the artworks). GitHub Pages serves the `main` branch at https://elysialuo.github.io/angela-ma-gallery/.

- `data/works.json`: the artworks, in the order they appear. `kind` (`paper` or `watercolour`) decides which button on the works page shows it. The first one with `front: true` opens the slideshow.
- `data/texts.json`: the texts for About, h.land and Contact, and the speed of the slideshow.
- `index.html`: the page. Works is a view of the same page (`#works`). It holds a copy of the texts for when `data/` cannot load.
- `main.js`: draws the page from `data/`. The hand-chosen crops for the front page are at the top, by picture name.
- `style.css`: the look.
- `images/paintings/`: the artworks.
- `images/`: `cut-*.png` are the paper-cut words, `piece-*.webp` are pieces cut out of the collage Voyage.
- `gallery.html` and `about.html` only forward old links.

## Editing

Angela edits the artworks and texts at https://app.pagescms.org. `.pages.yml` describes her menus. Each save is a commit on `main` and goes live by itself, so pull before you change anything.

A new painting has no hand-chosen crop, so the front page shows it whole. She can choose another view in the menu, or you can add a crop in `main.js`.

`.github/workflows/shrink-photos.yml` replaces big photos (over 2400 px or 1.5 MB) with smaller copies after they are uploaded.

"Works", "About", "Contact", "Paper collage" and "Watercolour" in `cut-*.png` are temporary drawings. Replace them, and the name, with Angela's own cut letters when they are scanned.
