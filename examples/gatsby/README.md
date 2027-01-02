# fmicon + Gatsby example

A minimal [Gatsby](https://www.gatsbyjs.com/) site rendering `fmicon-react`
icons at several sizes, styles and colours.

## SSR note

No extra config is needed: `fmicon-react` icons are plain React components
that render inline SVG, so they work during Gatsby's server-side build
(`gatsby build`) exactly as they do in the browser. This example was
verified with `gatsby build` — the built HTML already contains the icon
SVGs, so there is no hydration flash or `window is not defined` error.

## Accessibility

- One meaningful icon is labelled with `title="Favourite"`.
- Decorative icon rows are wrapped in `aria-hidden="true"` so assistive
  tech skips them.

## Run it

```bash
npm install
npm run develop   # dev server on http://localhost:8000
npm run build     # production build into public/
npm run serve     # preview the production build
```

## Layout

- `gatsby-config.js` — site metadata, no plugins needed
- `src/pages/index.js` — the example page
