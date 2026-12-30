# Troubleshooting fmicon

The most common problems, why they happen, and how to fix them. If yours is not here, see [How to report a bug](#how-to-report-a-bug) below.

## 1. The icon does not show up

**Symptom:** The page renders, but the icon is missing or empty.

**Causes and fixes:**

- **Wrong import name.** Components are the PascalCase of the icon's slug: `arrow-circle-right` is `ArrowCircleRight`, not `Arrow-circle-right` or `arrowCircleRight`. Data exports (`fmicon`, Svelte) are camelCase. Names that are JavaScript keywords get an `Icon` suffix (`export` is `Export` / `exportIcon`), and slugs that start with a digit get `Icon` in front (`3d-rotate` is `Icon3dRotate` / `icon3dRotate`). See [Icon names](../README.md#icon-names).
- **Name clash with a global.** `Map` or `Image` can shadow a browser global. Every icon is also exported with an `Icon` suffix: `MapIcon`, `ImageIcon`.
- **`aria-hidden` is not the problem.** A decorative icon is hidden from screen readers on purpose. If the icon is missing for sighted users, check the import, the style and the colour instead.
- **Wrong style name.** Styles are `linear`, `outline`, `bold`, `bulk`, `twotone`, `broken`, `glass`, `glass-light`, `duotone` and `color`. A typo throws `fmicon: unknown variant "..."`. The default is `linear`.
- **The icon is drawn in a colour close to the background.** With no `color`, an icon takes the text colour (`currentColor`). On a dark background it is light; on a light background it is dark. A near-black line icon on a dark section disappears. Pass `color`, or set a text colour on the parent.
- **The parent hides overflow or the icon has zero size.** `<Home size={0} />` produces `width="0" height="0"`. Use a positive size, like the default `24`.
- **CDN link blocked.** If you use `<img src="https://cdn.fmicon.dev/svg/linear/home.svg">`, check the slug, the style folder and that the address starts with `https://`. A strict Content Security Policy that does not list `https://cdn.fmicon.dev` in `img-src` also blocks it.
- **Wrong export from `fmicon`.** `fmicon` exports icon data, not components. Use `toSvg(home, ...)` or `import { Icon } from "fmicon-svelte"`.

## 2. The icon is the wrong size

**Symptom:** The icon renders smaller or larger than expected, or looks blurry.

**Causes and fixes:**

- **`size` is in pixels.** `size={32}` sets `width="32" height="32"`. A string such as `size="2rem"` is passed through as the attribute value.
- **CSS overrides the attributes.** A rule like `svg { width: 1em; height: 1em; }` or `.icon { width: 16px; }` beats the SVG's `width` and `height` attributes. In Tailwind, a class such as `size-6` on a wrapper or the icon sets the size. Pick one place to control the size: `size`, or CSS, not both.
- **Flex or grid stretches the icon.** An icon inside a flex container can be stretched if it has `flex-grow` or no fixed size. Set `flex: none` or a fixed `width`/`height`.
- **Resizing a bitmap.** If you downloaded a PNG (for example from the CDN) and stretched it far past 256 px, it gets soft. Use the SVG or a component for large icons.
- **Outline style stays thin when resized.** That is the point of `outline`: the lines keep their weight at any size. Use `linear` or `bold` if you want the lines to scale with the icon.

## 3. The colour does not change

**Symptom:** You passed `color`, or a CSS `color`, and the icon keeps its old colour.

**Causes and fixes:**

- **`glass` and `color` styles keep their own colours.** By design, `variant="glass"` (and `glass-light`) and `variant="color"` ignore `color` and `currentColor`. Switch to another style, such as `bold`, `linear` or `twotone`, when the icon should follow your theme.
- **The icon is not inheriting text colour.** With no `color`, the icon uses `currentColor`. Put the icon inside an element with the colour you want, or pass `color` directly: `<Home color="#1265ec" />`.
- **An `<img>` cannot change colour.** SVG or PNG loaded with `<img>` does not see the page's CSS. Use a component or `toSvg` for recolourable icons.
- **A CSS rule targets `svg path`.** Some global resets style all `path` elements. A rule like `svg path { fill: none; }` or `svg { color: inherit !important; }` can override the icon. Scope your CSS to your own SVGs.
- **An icon inside a disabled button is dimmed.** That comes from your button styles (`opacity`, `color`), not from fmicon.

## 4. The line weight (`strokeWidth`) has no effect

**Symptom:** You set `strokeWidth`, but the icon looks the same.

**Causes and fixes:**

- **Only line styles use `strokeWidth`.** It applies to `linear`, `twotone`, `broken` and `duotone`. Filled styles such as `bold`, `bulk`, `outline`, `glass` and `color` draw shapes, so there is no stroke to change. The default is `1.5`.
- **An invalid value.** Pass a number, like `strokeWidth={2}`. A value such as `"thick"` produces an invalid `stroke-width` attribute.
- **A style attribute on the SVG overrides it.** `style="stroke-width: 1px"` beats the attribute. Remove it or set `strokeWidth` to match.

## 5. "Cannot find module" or a build error

**Symptom:** The build or the dev server fails on `fmicon` or an icon import.

**Causes and fixes:**

- **Missing package.** Install the package for your framework: `npm install fmicon-react`, `fmicon-vue`, `fmicon-svelte`, `fmicon-react-native` or `fmicon`. For raw files, install `fmicon-svg`. See [Packages](../README.md#packages).
- **The wrong package name in the import.** React imports come from `fmicon-react`, Vue from `fmicon-vue`, Svelte components from `fmicon-svelte`, and icon data (`home`, `toSvg`) from `fmicon`.
- **A subpath import from an old version.** The `/icons/<slug>` entry points need a package version that ships them. Upgrade to the latest release, or import from the main entry with a fixed name.
- **React Native needs `react-native-svg`.** `fmicon-react-native` renders through it, so install it too: `npm install fmicon-react-native react-native-svg`.
- **ESM in an older toolchain.** The packages are ES modules. Very old bundlers or Jest setups may need a transform or `moduleNameMapper` for `fmicon-*`. Updating Vite, webpack or the test runner is usually easier.
- **The whole bundle got big.** A runtime lookup such as `import * as Icons from "fmicon-react"` followed by `Icons[name]` keeps every icon. Import by name instead. See [Bundle size](../README.md#bundle-size).

## 6. An icon takes the wrong name in TypeScript

**Symptom:** TypeScript reports that `Home`, `Export` or `Map` does not exist, or that a component is not a valid JSX element.

**Causes and fixes:**

- **`Export` is a keyword.** Use `Export` (React, Vue, React Native) or `exportIcon` (`fmicon` data, Svelte). A slug that starts with a digit becomes `Icon3dRotate` / `icon3dRotate`.
- **Check the spelling against the slug.** `fmicon.dev/icons/linear/arrow-circle-right` is `ArrowCircleRight`. Use the site search or the MCP `search_icons` tool to get the exact name.
- **Version types.** `fmicon` and the framework packages ship their own types. If TypeScript cannot find them, check that `node_modules/fmicon-react` has a `package.json` with `types` and that your `moduleResolution` is `bundler`, `node16` or `nodenext`.

## 7. The icon matches another attribute or style

**Symptom:** The icon flips, rotates or reports an accessibility warning you did not expect.

**Causes and fixes:**

- **Extra props go on the `<svg>`.** React passes any extra prop to the root SVG, so `className`, `style`, `onClick` and `aria-*` land on the icon. Check that you do not pass a prop meant for a wrapper.
- **A mirrored icon.** Right-to-left pages sometimes mirror arrow icons. `Icon` components do not flip automatically; add your own CSS with `[dir="rtl"]` if your design needs it.
- **Missing accessible name.** An icon is hidden from screen readers by default. When it carries meaning, pass `title` or `aria-label`; for an icon-only button, put `aria-label` on the button. See [Accessible icons](accessibility.md).

## How to report a bug

If none of the above helps, open a [GitHub issue](https://github.com/Kakahaja07/fmicon/issues/new/choose). Include:

1. **The package and version.** For example `fmicon-react 1.4.1` or `fmicon 1.4.1`, and your framework and version (React 19, Vue 3.5, Svelte 5, Next.js 15…).
2. **The icon and style.** Its slug and `variant`, for example `arrow-circle-right` with `variant="bold"`.
3. **What you expected and what you saw.** A screenshot helps.
4. **A small reproduction.** A few lines of code, a link to a CodeSandbox or StackBlitz, or a minimal repository. The smallest example that shows the problem is the fastest to fix.
5. **Your build setup.** Bundler and version (Vite, webpack, Next.js) and any custom CSS that targets `svg`.
6. **Error output.** The full message and stack trace for build errors.

The [FAQ](faq.md) and the [docs](https://fmicon.dev/docs) cover more questions about providers, styles and packages.
