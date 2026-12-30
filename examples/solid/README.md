# fmicon – SolidJS Example

A small SolidJS app that renders `fmicon` icons with `toSvg()`, built with [Vite](https://vite.dev).

## What it shows

- Importing icon data from `fmicon` (`home`, `lock`, `searchNormal`, `heart`)
- A small `Icon` component that calls `toSvg()` and sets the SVG markup with Solid's `innerHTML`
- The `size`, `color`, `variant` and `title` options
- Icons that take the text colour when no `color` is set
- An icon in a button with text, and an icon-only button named with `aria-label`
- Picking a style with Solid signals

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

- `src/Icon.jsx` wraps `toSvg()` in a tiny component you can copy
- `src/App.jsx` has everything that uses fmicon
- `src/index.jsx` mounts the app
- `src/style.css` styles the page

To use another icon, import its data from `fmicon` by the camelCase of its slug: the icon at `fmicon.dev/icons/linear/arrow-circle-right` is `arrowCircleRight`.

[Browse icons](https://fmicon.dev/icons)
