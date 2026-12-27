# Vanilla JavaScript example

A small page that renders fmicon icons with the `toSvg` helper from the `fmicon` package, bundled with [Vite](https://vite.dev). No framework.

## What it shows

- Named imports (`import { home, heart } from "fmicon"`), so the bundle holds only those icons
- `toSvg` with `size`, `color`, `variant` and `title`
- Icons that take the text colour when no `color` is set
- Swapping the icon and the style when you click a button

## How to run

From this folder:

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

To build the page into `dist/` and look at the result:

```bash
npm run build
npm run preview
```

## The code

- `main.js` imports the icons and renders them with `toSvg`
- `index.html` is the page
- `style.css` styles the page and the buttons

To use another icon, import it by the camelCase of its slug: the icon at `fmicon.dev/icons/linear/arrow-circle-right` is `arrowCircleRight`.
