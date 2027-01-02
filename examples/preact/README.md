# Preact example

A small Preact app that uses `fmicon-react`, built with [Vite](https://vite.dev).

## How it works

`fmicon-react` targets React, so this example aliases `react` and `react-dom` to `preact/compat` in `vite.config.js`. That gives the icon components the React API they import, implemented on top of Preact — no code changes and no extra wrapper needed:

```js
resolve: {
  alias: {
    react: "preact/compat",
    "react-dom": "preact/compat",
  },
},
```

The app itself is plain Preact: `render` from `preact` and `useState` from `preact/hooks`.

## What it shows

- Named imports (`import { Home, Heart } from "fmicon-react"`), so the bundle holds only those icons
- The `size`, `color`, `variant` and `title` props
- Icons that take the text colour when no `color` is set
- A labelled (meaningful) icon with `title`, and decorative icons that stay `aria-hidden` inside named buttons
- Swapping the icon and the style with Preact state

## How to run

From this folder:

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

To build the app into `dist/` and look at the result:

```bash
npm run build
npm run preview
```

## The code

- `src/App.jsx` has everything that uses fmicon
- `src/main.jsx` mounts the app
- `src/style.css` styles the page
- `vite.config.js` holds the `preact/compat` aliases

To use another icon, import it by the PascalCase of its slug: the icon at `fmicon.dev/icons/linear/arrow-circle-right` is `ArrowCircleRight`.
