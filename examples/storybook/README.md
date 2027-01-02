# Storybook example

A minimal [Storybook](https://storybook.js.org) (React + Vite) that catalogues `fmicon-react` icons, for teams browsing icons in a design system.

## What it shows

- A **Playground** story with controls for `name` (a curated subset of icons), `variant` (all 9 styles), `size` and `color` — change them in the controls panel and the icon updates
- A **Gallery** story with the curated set in a labelled grid, so it doubles as a picker; the same controls restyle the whole grid
- Named imports (`import { Home, Heart } from "fmicon-react"`), so only the catalogued icons are bundled

To catalogue another icon, import it by the PascalCase of its slug and add it to the `icons` map in `src/Icon.stories.jsx`: the icon at `fmicon.dev/icons/linear/arrow-circle-right` is `ArrowCircleRight`.

## How to run

From this folder:

```bash
npm install
npm run storybook
```

Then open the address Storybook prints, usually http://localhost:6006.

To build the static catalogue into `storybook-static/`:

```bash
npm run build-storybook
```

## The code

- `src/Icon.stories.jsx` has the icon map, the controls and both stories
- `.storybook/main.js` and `.storybook/preview.js` are the Storybook configuration
