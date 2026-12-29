# The Travel Archive

A personal digital travel scrapbook — not a conventional portfolio website.

## Structure

- `index.html` — the collectible stamp-album landing page.
- `trips/` — five individual trip journals, each opening as its own page.
- `photos/` — one folder per trip for original photographs.
- `styles.css` / `script.js` — stamp album styling and drag interactions.
- `trips/trip.css` / `trips/trip.js` — journal styling and movable photo prints.

## Add your photographs

Keep your original images in the matching folder:

| Trip | Folder |
|---|---|
| Verona | `photos/01-verona/` |
| Switzerland with family | `photos/02-switzerland-family/` |
| Switzerland with friends | `photos/03-switzerland-friends/` |
| Rome with Anton | `photos/04-rome-with-anton/` |
| Dolomites | `photos/05-dolomites/` |

For each trip, the page looks for `cover-01.jpg`, `cover-02.jpg`, and `01.jpg` through `08.jpg`. You can use other image formats by changing the matching file names in that trip's HTML.

**Photo rule:** images are displayed at their natural proportions using contain-style sizing. The scrapbook frames adapt to the photo; photographs are not cropped to fill a fixed frame. Portrait and landscape images can sit together.

Add your photographs inside the relevant folder in your local clone, then commit and push the files to GitHub for them to appear on the published site. The local folder and GitHub copy both use storage; Git history also retains previous versions.

## Fonts

The current visual build uses a handwritten Google font fallback (Caveat) and a typewriter face (Special Elite). To use the exact Dudu Calligraphy font, place the licensed font file in `assets/fonts/` and add an @font-face declaration in the CSS. The font is available from [DaFont](https://www.dafont.com/dudu-calligraphy.font).

## GitHub Pages

The site is configured to publish from the `main` branch. Check the Actions tab for the latest Pages deployment.
