# Svelte example

A small Svelte 5 app that uses `fmicon-svelte`, built with [Vite](https://vite.dev).

## What it shows

- `fmicon-svelte` has one `Icon` component, and the icon data comes from the `fmicon` package: `<Icon icon={home} />`
- Named imports (`import { home, heart } from "fmicon"`), so the bundle holds only those icons
- The `size`, `color`, `variant` and `title` props
- Icons that take the text colour when no `color` is set
- An icon in a button with text, and an icon-only button named with `aria-label`
- Swapping the icon and the style with Svelte state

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

- `src/App.svelte` has everything that uses fmicon
- `src/main.js` mounts the app
- `src/style.css` styles the page

To use another icon, import its data from `fmicon` by the camelCase of its slug: the icon at `fmicon.dev/icons/linear/arrow-circle-right` is `arrowCircleRight`.
