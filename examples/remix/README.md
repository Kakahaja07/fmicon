# fmicon – Remix Example

A small Remix app that uses `fmicon-react` in a route. Icons render as plain SVG on the server and hydrate without a mismatch, because the components use no hooks or browser APIs.

## What it shows

- Importing icons as React components from `fmicon-react`
- The `size`, `color`, `variant` and `title` props
- Icons that take the text colour when no `color` is set
- An icon in a button with text, and an icon-only button named with `aria-label`
- Picking a style with React state

## How to run

You need [Node.js](https://nodejs.org) 20 or newer. From the root of the repository, run:

```sh
cd examples/remix
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Build

```sh
npm run build
npm start
```

## The code

- `app/routes/_index.jsx` has everything that uses fmicon
- `app/root.jsx` is the HTML shell and loads `app/app.css`
- `vite.config.js` enables the Remix Vite plugin with the v3 future flags

[React documentation](https://fmicon.dev/docs/react) · [Browse icons](https://fmicon.dev/icons)
