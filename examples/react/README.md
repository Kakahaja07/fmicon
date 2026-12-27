# React example

A small React app that uses `fmicon-react`, built with [Vite](https://vite.dev).

## What it shows

- Named imports (`import { Home, Heart } from "fmicon-react"`), so the bundle holds only those icons
- The `size`, `color`, `variant` and `title` props
- Icons that take the text colour when no `color` is set
- An icon in a button with text, and an icon-only button named with `aria-label`
- Swapping the icon and the style with React state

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

To use another icon, import it by the PascalCase of its slug: the icon at `fmicon.dev/icons/linear/arrow-circle-right` is `ArrowCircleRight`.
