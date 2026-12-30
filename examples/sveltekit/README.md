# fmicon – SvelteKit Example

A small SvelteKit app that uses `fmicon-svelte`, with Vite.

## What it shows

- `fmicon-svelte` has one `Icon` component, and the icon data comes from the `fmicon` package: `<Icon icon={home} />`
- Named imports (`import { home, heart, lock } from "fmicon"`), so the bundle holds only those icons
- The `size`, `color`, `variant` and `title` props
- Icons that take the text colour when no `color` is set
- An icon in a button with text, and an icon-only button named with `aria-label`
- Picking a style with Svelte state, and rendering icons on the server (SSR) and in the browser

## How to run

You need [Node.js](https://nodejs.org) 22.17 or newer (SvelteKit 3). From the root of the repository, run:

```bash
cd examples/sveltekit
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

To build the app and look at the result:

```bash
npm run build
npm run preview
```

## The code

- `src/routes/+page.svelte` has everything that uses fmicon
- `src/app.html` is the HTML shell
- `vite.config.js` passes `@sveltejs/adapter-auto` to the `sveltekit()` plugin; add a specific adapter when you deploy

To use another icon, import its data from `fmicon` by the camelCase of its slug: the icon at `fmicon.dev/icons/linear/arrow-circle-right` is `arrowCircleRight`.

## Build

```bash
npm run build
```

[Svelte documentation](https://fmicon.dev/docs/svelte) · [Browse icons](https://fmicon.dev/icons)
