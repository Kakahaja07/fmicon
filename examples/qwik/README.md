# fmicon – Qwik Example

A small Qwik City app that renders `fmicon` icons with `toSvg()`.

## What it shows

- Importing icon data from `fmicon` (`home`, `lock`, `searchNormal`, `heart`)
- A small `Icon` component that calls `toSvg()` and sets the SVG markup with `dangerouslySetInnerHTML`
- The `size`, `color`, `variant` and `title` options
- Icons that take the text colour when no `color` is set
- An icon in a button with text, and an icon-only button named with `aria-label`
- Picking a style with a Qwik signal, rendered on the server and in the browser

## How to run

You need [Node.js](https://nodejs.org) 20 or newer. From the root of the repository, run:

```sh
cd examples/qwik
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## Build

```sh
npm run build
npm run preview
```

## The code

- `src/components/icon.tsx` wraps `toSvg()` in a tiny component you can copy
- `src/routes/index.tsx` has everything that uses fmicon
- `src/routes/layout.tsx`, `src/root.tsx` and `src/components/router-head/` are the usual Qwik City app shell
- `src/global.css` styles the page

To use another icon, import its data from `fmicon` by the camelCase of its slug: the icon at `fmicon.dev/icons/linear/arrow-circle-right` is `arrowCircleRight`.

[Browse icons](https://fmicon.dev/icons)
