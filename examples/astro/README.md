# fmicon – Astro Example

A small Astro site demonstrating `fmicon`. Icons are rendered to inline SVG at build time, so the built page contains no JavaScript.

## Getting started

You need [Node.js](https://nodejs.org) 22.23.4 or newer. From the root of the repository, run:

```sh
cd examples/astro
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## What it demonstrates

- Rendering icons as inline SVG with `toSvg()`
- Changing icon variants, sizes and colours
- Adjusting stroke widths for line icons
- Adding accessible icon titles

## Using an icon

[`src/components/Icon.astro`](src/components/Icon.astro) is a small wrapper you can copy into your own site. It accepts every `toSvg()` option:

```astro
---
import { lock } from 'fmicon'
import Icon from '../components/Icon.astro'
---

<Icon icon={lock} variant="bold" size={32} color="#2563eb" title="Lock" />
```

## Build

```sh
npm run build
```

[fmicon documentation](https://fmicon.dev/docs/vanilla) · [Browse icons](https://fmicon.dev/icons)
