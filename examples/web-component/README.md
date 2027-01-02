# Web Component Example

A minimal, zero-build example showing the `<fm-icon>` custom element in plain HTML — no framework, no bundler.

## What it shows

- Registering the element with one script tag. This example loads it from this repository (`../../packages/core/runtime/element.js`) so it runs from a fresh clone; in your own project, load the published element instead (from the next release — `fmicon@1.4.1` does not include it yet):
  ```html
  <script type="module" src="https://cdn.jsdelivr.net/npm/fmicon/dist/element.js"></script>
  ```
- `name` — which icon to render, e.g. `<fm-icon name="home"></fm-icon>`
- `variant` — the icon style (`linear`, `outline`, `bold`, `bulk`, and the other 5 styles)
- `size` — width and height in pixels
- `color` — any CSS colour; without it the icon inherits the text colour
- `label` — an accessible name for screen readers; without it the icon is decorative

In a project with a bundler you can register the same element from the package instead:

```js
import "fmicon/element";
```

## How to run

Serve the repository root locally (the page loads the element from `packages/core/runtime/`, and the element fetches each icon's SVG from the fmicon CDN, so you need network access):

```bash
npx serve .
```

Then open `http://localhost:3000/examples/web-component/` (adjust the port to the one shown in the terminal).
