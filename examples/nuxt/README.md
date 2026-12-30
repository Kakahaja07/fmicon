# fmicon – Nuxt Example

A small Nuxt app that uses `fmicon-vue`, with Vue components rendered on the server and in the browser.

## What it shows

- Importing icons as Vue components from `fmicon-vue`
- The `size`, `color`, `variant` and `title` props
- Icons that take the text colour when no `color` is set
- An icon in a button with text, and an icon-only button named with `aria-label`
- Picking a style with Vue state, and server rendering through Nuxt

## How to run

You need [Node.js](https://nodejs.org) 22.22.3 or newer (Nuxt 4). From the root of the repository, run:

```sh
cd examples/nuxt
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

- `app/app.vue` has everything that uses fmicon
- `nuxt.config.ts` sets the page title and turns devtools off

[Vue documentation](https://fmicon.dev/docs/vue) · [Browse icons](https://fmicon.dev/icons)
