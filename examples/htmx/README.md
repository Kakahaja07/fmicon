# HTMX example

A small server-rendered page that shows fmicon icons with [HTMX](https://htmx.org). It uses only Node.js, with no dependencies to install.

## What it shows

- Icons written into server-rendered HTML as inline SVG, so they take the text colour and can be sized per icon
- Icons in an HTML fragment that HTMX fetches with `hx-get` and swaps into the page
- A tiny `{{icon "style/name" size "label"}}` helper in `server.mjs` that reads `icons/<style>/<name>.svg` and sets width, height and an accessible name

## How to run

From this folder:

```bash
node server.mjs
```

Then open http://127.0.0.1:3000, or set `PORT` to use another port:

```bash
PORT=4000 node server.mjs
```

The HTMX library is loaded from the unpkg CDN, so the browser needs network access for the swap button.

## Files

- `server.mjs` serves `/` and the `/fragment` route, and replaces `{{icon ...}}` placeholders with inline SVG
- `templates/index.html` is the first page load
- `templates/fragment.html` is the part HTMX swaps in
- `icons/<style>/<name>.svg` are copies from `fmicon-svg`; add more styles or names by copying their file from `packages/svg/icons/`
