<div align="center">

<a href="https://fmicon.dev"><img src="https://raw.githubusercontent.com/Kakahaja07/fmicon/main/.github/assets/wordmark-light.png" width="260" alt="fmicon"></a>

### Free icons for any JavaScript project

<a href="https://www.npmjs.com/package/fmicon"><img src="https://img.shields.io/npm/v/fmicon?style=flat-square&color=1e8cff&label=npm" alt="npm version"></a>
<a href="https://www.npmjs.com/package/fmicon"><img src="https://img.shields.io/npm/dm/fmicon?style=flat-square&color=2b2b2f" alt="downloads"></a>
<a href="https://github.com/Kakahaja07/fmicon/blob/main/LICENSE"><img src="https://img.shields.io/badge/licence-MIT-22c55e?style=flat-square" alt="MIT licence"></a>

**[Website](https://fmicon.dev)** · **[Browse icons](https://fmicon.dev/icons)** · **[Docs](https://fmicon.dev/docs/vanilla)** · **[GitHub](https://github.com/Kakahaja07/fmicon)**

<img src="https://raw.githubusercontent.com/Kakahaja07/fmicon/main/.github/assets/showcase-light.png" width="640" alt="fmicon icons in the linear, bold, duotone and glass styles">

</div>

fmicon is a free, open-source set of 1021 icons, each drawn in 9 styles. Use them in personal and commercial projects. No sign-up, and no credit needed in your app.

1021 icons as plain data with no framework, plus helpers that turn them into SVG strings. The other fmicon packages are built on the same data.

## Install

```sh
npm install fmicon
```

## Usage

```js
import { lock, toSvg } from "fmicon";

el.innerHTML = toSvg(lock, { size: 24, variant: "bold" });
```

Each icon is an object:

```js
{ name: "lock", category: "security", variants: { linear: "<path …/>", outline: "…", … } }
```

Export names are the camelCase of the slug: `home-2` is `home2`, `arrow-circle-right` is `arrowCircleRight`, slugs that start with a digit get an `icon` prefix (`3d-rotate` is `icon3dRotate`), and names that are reserved words get an `Icon` suffix (`exportIcon`, `importIcon`).

Need every icon, for a picker or search? Import the full list from a separate entry so the main one stays tree-shakeable:

```js
import { icons, getIconNames } from "fmicon/all";

getIconNames(); // every icon name
getIconNames("security"); // only the names in the security category
```

## Web component

Import `fmicon/element` once, or load it from a CDN (`https://cdn.jsdelivr.net/npm/fmicon/dist/element.js`), then use `<fm-icon>` (the element ships in the next release; it is not in `fmicon@1.4.1`):

```html
<fm-icon name="home"></fm-icon>
<fm-icon name="heart" size="32" color="#ff383c" label="Favourite"></fm-icon>
```

Attributes are `name`, `variant`, `size`, `color`, `stroke-width` and `label`. The icon is decorative by default (`aria-hidden="true"`); `label` adds a `<title>` and `role="img"`. An unknown icon name renders nothing and sets `data-state="missing"`. Importing it in Node or SSR does not throw.

## API

### `toSvg(icon, options?)`

Returns a complete `<svg>` string.

| Option | Type | Default | Notes |
|---|---|---|---|
| `size` | `number \| string` | `24` | Width and height |
| `variant` | `IconVariant` | `"linear"` | One of the styles below |
| `color` | `string` | `currentColor` | Replaces `currentColor` in the artwork |
| `strokeWidth` | `number \| string` | `1.5` | Line styles only |
| `title` | `string` | none | Adds a `<title>` and `role="img"`. Without it the SVG is `aria-hidden` |
| `attrs` | `object` | none | Extra attributes for the `<svg>` tag, e.g. `{ class: "icon" }` |

### `iconBody(icon, options?)`

The inner markup only, with `variant`, `color`, `strokeWidth` and `title` applied. Useful when you build the `<svg>` element yourself.

### `getIconNames(category?)`

From `fmicon/all`: every icon name, or only the names in one category when `category` is given (for example `"security"`). An unknown category returns an empty array.

### `variants`

The list of variant names.

### `toSprite(icons, options?)`

Returns a complete SVG sprite: one hidden `<svg>` with a `<symbol>` for each icon, referenced with `<use href="#fmicon-home">`. Each symbol takes the same `variant`, `color` and `strokeWidth` options as `toSvg`, and `prefix` changes the symbol id prefix (default `fmicon`). Pass icon objects, or icon names together with `{ icons }` from `fmicon/all`. An unknown icon name throws `fmicon: unknown icon "name"`.

```js
import { toSprite } from "fmicon";
import { icons } from "fmicon/all";

const sprite = toSprite(["home", "heart"], { icons, variant: "bold" });
document.body.insertAdjacentHTML("afterbegin", sprite);
```

```html
<svg width="24" height="24" aria-hidden="true"><use href="#fmicon-home" /></svg>
```

## Variants

`linear`, `outline`, `bold`, `bulk`, `twotone`, `broken`, `glass`, `glass-light`, `duotone`, `color`. The default is `linear`.

- `linear`, `twotone`, `broken` and `duotone` are line styles and accept `strokeWidth`.
- `glass` is tuned for dark backgrounds and `glass-light` for light ones. Both carry their own colours, so `color` has no effect on them.
- `color` icons are bright and layered, with their own hues. Their parts carry the classes `fmi-body`, `fmi-accent` and `fmi-detail`, so you can animate them with CSS (the snippet is in the fmicon README on GitHub).

## Links

- Browse all 1021 icons: https://fmicon.dev/icons
- Accessible icons guide (decorative vs informative icons, icon-only buttons): https://github.com/Kakahaja07/fmicon/blob/main/docs/accessibility.md
- Source and issues: https://github.com/Kakahaja07/fmicon
- Licence: MIT for the code. The icon artwork comes with an attribution notice, see [LICENSE](https://github.com/Kakahaja07/fmicon/blob/main/LICENSE).
