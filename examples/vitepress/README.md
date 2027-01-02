# VitePress example

A minimal [VitePress](https://vitepress.dev) docs site that uses `fmicon-vue` icons in Markdown pages and the theme.

## What it shows

- Icons registered globally in `docs/.vitepress/theme/index.js`, so Markdown pages use them with no import: `<FmHome />`, `<FmHeart :size="32" variant="bold" />`
- Icons on the home page (feature block area) and inline in the guide
- Light and dark mode: icons inherit the text colour, so they stay visible in both; `color` is only set for accents
- Only the registered icons are bundled

## How to run

From this folder:

```bash
npm install
npm run dev
```

Then open the address VitePress prints, usually http://localhost:5173. Try the appearance toggle in the nav bar to check dark mode.

To build the static site into `docs/.vitepress/dist/`:

```bash
npm run build
npm run preview
```

## The code

- `docs/.vitepress/theme/index.js` registers the icons globally
- `docs/index.md` is the home page, `docs/guide.md` the guide page
- `docs/.vitepress/config.mjs` is the site configuration
