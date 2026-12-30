# fmicon in Penpot

Penpot has no plugin to install for SVG files. Every fmicon icon is a plain SVG file, so you can import the ones you need into a Penpot file, keep them as components in a library and hand the same names to developers.

This guide uses the files from the [`fmicon-svg`](https://www.npmjs.com/package/fmicon-svg) package, which has every icon as an SVG file in each style. The artwork on [fmicon.dev](https://fmicon.dev/icons) is the same.

## 1. Get the SVG files

Install the package in any project, or download only the files you need:

```bash
npm install --save-dev fmicon-svg
```

The files are laid out as `node_modules/fmicon-svg/icons/<style>/<slug>.svg`, for example `icons/linear/home.svg` and `icons/bold/arrow-circle-right.svg`.

You can also get one icon at a time:

- From its page on [fmicon.dev](https://fmicon.dev/icons), where **fmicon.dev/icons/bold/arrow-circle-right** shows the files for every style.
- From the CDN, as SVG or as a 256 px PNG: `https://cdn.fmicon.dev/svg/bold/arrow-circle-right.svg`.

## 2. Import an icon into Penpot

1. Open your Penpot file (or create a new one).
2. Do one of these:
   - Drag the `.svg` file from your folder onto the canvas, or use **Import** on the file menu and pick the file.
   - Copy the SVG code from the icon's page on fmicon.dev and paste it onto the canvas (`Ctrl`/`Cmd` + `V`).
3. Penpot turns the file into vector layers. Select them and check that the icon is on a `24 × 24` frame; every fmicon file has `width="24" height="24"` and a `24 × 24` viewBox.

## 3. Make reusable components and a library

1. Select the imported layers and right-click **Create component**. Name it after the icon's slug, for example `home` or `arrow-circle-right`.
2. If you use several styles, make one component per style and keep the style name in the component name or a variant, using the package names: `linear`, `outline`, `bold`, `bulk`, `twotone`, `broken`, `duotone`, `glass`, `glass-light` and `color`. `linear` is the default.
3. Move the components into a Penpot library (the project's **Assets** panel) and publish or share the library with your team. Designers can then drag an instance of any icon into a page instead of importing the file again.
4. Keep the component's main instance on a dedicated library page, so a change to the component updates every instance.

## 4. Change the size

The files are vectors, so scale the component instance, not the drawing:

- Select an instance and set its width and height in the design panel, for example `16`, `20`, `24` or `32`. The vector scales to fit.
- For line styles (`linear`, `outline`, `bold`, `bulk`, `twotone`, `broken` and `duotone`), a 24 px icon uses a stroke of about `1.5`. If you want the same line weight at every size, edit the stroke width on the layers inside the main component; all instances follow it.
- Don't redraw the icon for large sizes. One component scaled up stays sharp and keeps the same shape as the code package.

## 5. Change the colour and stroke width

Which part of the SVG you can recolour depends on the style:

- **Line and flat styles** (`linear`, `outline`, `bold`, `bulk`, `twotone`, `broken`, `duotone`) are drawn in `currentColor`. Penpot imports them as editable vector layers, so set their fill and stroke to a colour from your Penpot colour library. Because the colour lives on the layers, each instance can also be recoloured with an override in the design panel.
- **`glass` and `glass-light`** use gradients, masks and blur filters with their own colours, one tuned for dark backgrounds and one for light backgrounds. They do not follow a text colour, so leave them as imported.
- **`color`** icons have their own bright layered colours. Their parts are grouped in the SVG as `fmi-body`, `fmi-accent` and `fmi-detail`; in Penpot these become groups with those names, which makes it easier to change one part.

To change the stroke width, enter the component (double-click it) and select the path layers. Change **Stroke width** in the design panel and leave **Stroke** set to **Inside**, **Center** or **Outside** as imported. Edit the main component so every instance keeps the same weight.

Keep the colour values in a Penpot colour library or token so they match the app.

## 6. Keep names the same as the package

When a designer and a developer use the same icon, matching names save time at handoff. Use the icon's slug from `fmicon-svg/icons.json` (or the last part of its URL, like `arrow-circle-right`) as the component name, and keep the style in the component's name or properties.

The packages use these naming rules:

| Where | Name for `arrow-circle-right` |
|---|---|
| `fmicon-svg` file | `icons/<style>/arrow-circle-right.svg` |
| React, Vue, React Native, Svelte components | `ArrowCircleRight`, or `ArrowCircleRightIcon` when a name clashes with a global |
| Plain JavaScript (`fmicon`) | `arrowCircleRight`, or `arrowCircleRightIcon` on a clash |

Slugs that start with a digit get an `Icon` prefix (`3d-rotate` is `Icon3dRotate`). Groups in the icon file (`fmi-body`, `fmi-accent`, `fmi-detail`) keep those names after import; leave them as they are so developers can match the same parts in CSS.

## 7. Hand off to developers

Once the icon is in the design, the developer can use the same icon and style from a package instead of exporting a new file:

```jsx
// npm install fmicon-react
import { ArrowCircleRight } from "fmicon-react";

<ArrowCircleRight size={24} variant="bold" color="#1265ec" />
```

- The style names and the default size (`24`) are the same in Penpot and in the code.
- Sizes other than 24 are passed as `size`, and colours as `color`, so you do not need to export separate PNGs for each size.
- For icons that stand alone in a button or link, add a name in the design notes so the developer can pass `title` or `aria-label` in code. [Accessible icons](accessibility.md) explains when to do this.
- The `glass` and `color` styles carry their own colours, and their code packages render them with CSS and SVG filters. Check those two styles in the browser if a design relies on them.

## Licence

The SVG files are MIT licensed. Some icons in the Brands and Payments categories are trademarks of their owners: use them only to point to that product or to show which payment methods you accept, and follow the owner's brand rules. [Payment logos](payment-logos.md) lists the payment marks.
