# fmicon – Next.js Example

A small Next.js App Router site demonstrating `fmicon-react` in server and client components.

## Getting started

You need [Node.js](https://nodejs.org) 20.11 or newer. From the root of the repository, run:

```sh
cd examples/nextjs
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## What it demonstrates

- Rendering icons in a server component
- Using an icon in an interactive client component
- Changing icon variants, sizes and colours
- Adjusting stroke widths for line icons
- Adding accessible icon titles

## Server and client components

The icons render plain SVG without hooks or browser APIs, so they work with server rendering and don't need `"use client"`. [`app/page.js`](app/page.js) is a server component that renders them directly.

Add `"use client"` only when your own component needs state or event handlers. [`app/FavouriteButton.js`](app/FavouriteButton.js) does, because it switches the icon's style when you click it.

## Build

```sh
npm run build
npm start
```

[React documentation](https://fmicon.dev/docs/react) · [Browse icons](https://fmicon.dev/icons)
