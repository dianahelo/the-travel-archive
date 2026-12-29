# The Travel Archive

A personal digital travel scrapbook — not a conventional portfolio website.

## Structure

- `index.html` — the collectible stamp-album landing page.
- `trips/` — five individual trip journals, each opening as its own page.
- `photos/` — one folder per trip for original photographs.
- `styles.css` / `script.js` — stamp album styling and drag interactions.
- `styles.css` / `script.js` also run the sideways notebook pages.

## Add your photographs

Keep your original images in the matching folder:

| Trip | Folder |
|---|---|
| Verona | `photos/01-verona/` |
| Switzerland with family | `photos/02-switzerland-family/` |
| Switzerland with friends | `photos/03-switzerland-friends/` |
| Rome with Anton | `photos/04-rome-with-anton/` |
| Dolomites | `photos/05-dolomites/` |

Each journal looks for `cover-01`, `cover-02` and `01` to `08` in its folder, as `.jpg`, `.jpeg`, `.png` or `.webp`. No code changes needed. This repository is public: resize copies before uploading and remove location data.

**Photo rule:** images are displayed at their natural proportions using contain-style sizing. The scrapbook frames adapt to the photo; photographs are not cropped to fill a fixed frame. Portrait and landscape images can sit together.

Add your photographs inside the relevant folder in your local clone, then commit and push the files to GitHub for them to appear on the published site. The local folder and GitHub copy both use storage; Git history also retains previous versions.

## Fonts

Put Dudu Calligraphy in `assets/fonts/` as `DuduCalligraphy.ttf`, `.otf` or `.woff2`. It is picked up automatically. Until then handwriting uses Nanum Pen Script.

## GitHub Pages

The site is configured to publish from the `main` branch. Check the Actions tab for the latest Pages deployment.
