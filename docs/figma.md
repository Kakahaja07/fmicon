# fmicon in Figma

Figma has no plugin to install. Every fmicon icon is a plain SVG file, so you can drag the ones you need onto a Figma file, keep them as components and hand the same names to developers.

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

## 2. Import an icon into Figma

1. Open your Figma file and turn on the **Assets** tab in the left panel (or press `Ctrl`/`Cmd` + `/` and search for the file).
2. Drag the `.svg` file from your folder onto the canvas, or copy the SVG code from fmicon.dev and paste it. Figma turns it into editable vector layers.
3. Select the pasted layers and click **Create component** (`Ctrl`/`Cmd` + `Alt` + `K`). Name it after the icon's slug, for example `home` or `arrow-circle-right`.

Every file has `width="24" height="24"` and a `24 × 24` viewBox. When you create a component from the imported icon, Figma keeps that 24 px frame, which matches the default size in every fmicon package.

## 3. Use an icon at more than one size

The files are vectors, so set the size on the instance, not on the drawing:

- Drag a corner of the instance while holding `K` to scale the vector and its stroke with it. Without `K`, Figma only resizes the frame and the stroke stays the same thickness.
- Or set the instance's width and height to a fixed value (for example `16`, `20`, `24` or `32`) in the right panel. The vector scales to fit.
- For line styles (`linear`, `twotone`, `broken` and `duotone`), the default stroke is `1.5` on a 24 px icon. If you scale the icon with `K`, the stroke stays in proportion. If you only resize the frame, the stroke stays thin, which is useful when you want the same line weight at every size.
- You can add the common sizes as variants of the component (for example a `size` property with `16`, `20` and `24`), or keep one component and resize instances. Both work.

Do not redraw the icon for large sizes. One component scaled up stays sharp and keeps the same shape as the code package.

## 4. Change colours

Which part of an SVG you can recolour depends on the style:

- **Line and flat styles** (`linear`, `outline`, `bold`, `bulk`, `twotone`, `broken`, `duotone`) are drawn in `currentColor`. Figma imports that as a solid colour, usually black. Select the vector layers in the component and set their fill or stroke to the colour you need. Because the colour lives on the layers, each instance can also be recoloured with a fill override or a colour variable.
- **`glass` and `glass-light`** use gradients, masks and blur filters with their own colours, one tuned for dark backgrounds and one for light backgrounds. They do not follow the text colour, so leave them as imported.
- **`color`** icons have their own bright layered colours. Their parts are grouped in the SVG as `fmi-body`, `fmi-accent` and `fmi-detail`; in Figma these become layer groups with those names, which makes it easier to change one part.

Keep the colour values in a Figma variable or style so they match the app. For the exact `currentColor` behaviour in code, see [Accessibility](accessibility.md) and the colour notes in the [PHP and Laravel guide](php-laravel.md#from-the-cdn).

## 5. Keep names the same as the package

When a designer and a developer use the same icon, matching names save time at handoff. Use the icon's slug from `fmicon-svg/icons.json` (or the last part of its URL, like `arrow-circle-right`) as the component name, and keep the style in the component's properties.

The packages use these naming rules:

| Where | Name for `arrow-circle-right` |
|---|---|
| `fmicon-svg` file | `icons/<style>/arrow-circle-right.svg` |
| React, Vue, React Native, Svelte components | `ArrowCircleRight`, or `ArrowCircleRightIcon` when a name clashes with a global |
| Plain JavaScript (`fmicon`) | `arrowCircleRight`, or `arrowCircleRightIcon` on a clash |

Slugs that start with a digit get an `Icon` prefix (`3d-rotate` is `Icon3dRotate`). Groups in the icon file (`fmi-body`, `fmi-accent`, `fmi-detail`) keep those names after import; leave them as they are so developers can match the same parts in CSS.

If you use several styles, make one component set per icon and add a **Style** variant property with the same names as the packages: `linear`, `outline`, `bold`, `bulk`, `twotone`, `broken`, `glass`, `glass-light`, `duotone`, `color`. `linear` is the default.

## 6. Hand off to developers

Once the icon is in the design, the developer can use the same icon and style from a package instead of exporting a new file:

```jsx
// npm install fmicon-react
import { ArrowCircleRight } from "fmicon-react";

<ArrowCircleRight size={24} variant="bold" color="#1265ec" />
```

- The style names and the default size (`24`) are the same in Figma and in the code.
- Sizes other than 24 are passed as `size`, and colours as `color`, so you do not need to export separate PNGs for each size.
- For icons that stand alone in a button or link, add a name in the design notes so the developer can pass `title` or `aria-label` in code. [Accessible icons](accessibility.md) explains when to do this.
- The `glass` and `color` styles carry their own colours, and their code packages render them with CSS and SVG filters. Check those two styles in the browser if a design relies on them.

## Licence

The SVG files are MIT licensed. Some icons in the Brands and Payments categories are trademarks of their owners: use them only to point to that product or to show which payment methods you accept, and follow the owner's brand rules. [Payment logos](payment-logos.md) lists the payment marks.
