# React + TypeScript example

A small React app written in TypeScript that uses `fmicon-react`, built with [Vite](https://vite.dev).

## What it shows

- Typed named imports (`import { Home, Heart } from "fmicon-react"`), so the bundle holds only those icons
- `IconVariant` for the style list and `FMIcon` for a typed icon map
- The `size`, `color`, `variant` and `title` props
- Icons that take the text colour when no `color` is set
- An icon in a button with text, and an icon-only button named with `aria-label`
- Swapping the icon and the style with typed React state

## How to run

From this folder:

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

To type-check and build the app into `dist/`:

```bash
npm run typecheck
npm run build
npm run preview
```

## The code

- `src/App.tsx` has everything that uses fmicon
- `src/main.tsx` mounts the app
- `src/style.css` styles the page
- `tsconfig.json` uses strict mode and `jsx: "react-jsx"`

To use another icon, import it by the PascalCase of its slug: the icon at `fmicon.dev/icons/linear/arrow-circle-right` is `ArrowCircleRight`.
