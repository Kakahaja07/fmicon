<div align="center">

<a href="https://fmicon.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/assets/wordmark-dark.png">
    <img src=".github/assets/wordmark-light.png" alt="fmicon" width="200">
  </picture>
</a>

### Free icons for your website or app

**1,021 icons. 9 styles. 39 payment logos. Free for everyone.**

<p>
  <a href="https://fmicon.dev"><img src="https://img.shields.io/badge/Website-fmicon.dev-1265ec?style=flat-square&logo=googlechrome&logoColor=white" alt="Website"></a>
  <a href="https://www.npmjs.com/package/fmicon-react"><img src="https://img.shields.io/npm/v/fmicon-react?style=flat-square&color=cb3837&logo=npm&label=npm" alt="npm version"></a>
  <a href="https://www.npmjs.com/package/fmicon-react"><img src="https://img.shields.io/npm/dm/fmicon-react?style=flat-square&color=2b2b2f" alt="downloads"></a>
  <a href="https://fmicon.dev/docs"><img src="https://img.shields.io/badge/Docs-read-2b2b2f?style=flat-square&logo=readthedocs&logoColor=white" alt="Docs"></a>
  <a href="https://fmicon.dev/icons"><img src="https://img.shields.io/badge/icons-1021-9b3dff?style=flat-square" alt="1,021 icons"></a>
  <a href="https://fmicon.dev/icons"><img src="https://img.shields.io/badge/styles-9-ff3d8b?style=flat-square" alt="9 styles"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/licence-MIT-22c55e?style=flat-square" alt="MIT licence"></a>
  <a href="https://github.com/Kakahaja07/fmicon/stargazers"><img src="https://img.shields.io/github/stars/Kakahaja07/fmicon?style=flat-square&logo=github&color=2b2b2f" alt="GitHub stars"></a>
</p>

<a href="https://fmicon.dev/icons">
  <img src=".github/assets/styles-demo.gif" alt="Six fmicon icons shown in all 9 styles. Each column pops in turn, then the Color icons squash and bounce as a cursor hovers them" width="820">
</a>

<sub>If fmicon saves you time, a ⭐ helps other people find it.</sub>

</div>

## Use it with your coding agent

fmicon has a hosted MCP server, so Claude Code, Cursor, VS Code and Codex can search all 1,021 icons and write the code for you. No account or API key needed.

```bash
claude mcp add --transport http fmicon https://mcp.fmicon.dev/mcp
```

Tools: `search_icons`, `get_icon`, `match_icons`, `list_styles`, `list_categories`. Setup for other apps: [fmicon.dev/mcp](https://fmicon.dev/mcp). Listed in the official MCP Registry as `io.github.Kakahaja07/fmicon`.

[![fmicon MCP connector](https://glama.ai/mcp/connectors/io.github.Kakahaja07/fmicon/badges/score.svg)](https://glama.ai/mcp/connectors/io.github.Kakahaja07/fmicon)

## What is fmicon?

fmicon is a free set of small pictures (icons) that you can put in your website, app or design.

- **Lots of icons.** There are 1,021 icons, like a home, a bell, a heart and a wallet. 25 of them (robot, chip, git, DNA, paw and more) were drawn just for fmicon. There are also brand and coin logos (Figma, Slack, Bitcoin, Ethereum and more).
- **9 looks for every icon.** Each icon comes in 9 styles, from thin lines to shiny glass and bright animated colour. The shape stays the same, so you can mix them. Coming from Font Awesome? [Moving from Font Awesome](docs/migrating-from-font-awesome.md) maps its styles and names.
- **Free forever.** You can use them in personal and work projects. You don't need to pay or sign up.
- **Easy to change.** Make any icon bigger, smaller or a different colour. With Tailwind CSS, classes like `size-6 text-blue-600` do it ([example](examples/tailwind)).
- **Works with your tools.** Copy an icon as a picture or as code for React, Vue, Svelte and more.

Browse and copy every icon at **[fmicon.dev](https://fmicon.dev)**.

## How to use it

You can use fmicon in three ways, plus an MCP server for coding agents. Pick the one that fits you.

**1. Copy an icon (no setup).** Open [fmicon.dev/icons](https://fmicon.dev/icons), click an icon, then copy it or download it as SVG, PNG or WebP.

**2. Install a package (for developers).** Add the package for your framework, then use icons by name:

```bash
npm install fmicon-react
```

```jsx
import { Home, Heart } from "fmicon-react";

<Home size={24} />
<Heart size={24} variant="bold" color="#ff383c" />
```

A small React app with Vite is in [examples/react](examples/react).

**3. Link it from the web (no install).** Put this tag in your page and change the style and the name:

```html
<img src="https://cdn.fmicon.dev/svg/linear/home.svg" width="24" alt="Home" />
```

Sending an email? Email clients strip inline SVG, so use the PNG form and the snippet in [fmicon in HTML email](docs/email.md).

### Icons from a CDN in a script (no install)

To recolour or resize icons from JavaScript without a build step, load the `fmicon` package from a CDN such as jsDelivr. Paste this into a blank HTML file and open it in a browser:

```html
<!doctype html>
<html>
  <body>
    <span id="home"></span>
    <span id="heart"></span>

    <script type="module">
      // Load toSvg and only the icons you use. Each file has every style of one icon.
      import { toSvg } from "https://cdn.jsdelivr.net/npm/fmicon@1.4.1/dist/render.js";
      import { home } from "https://cdn.jsdelivr.net/npm/fmicon@1.4.1/dist/icons/home.js";
      import { heart } from "https://cdn.jsdelivr.net/npm/fmicon@1.4.1/dist/icons/heart.js";

      document.querySelector("#home").innerHTML = toSvg(home);
      document.querySelector("#heart").innerHTML = toSvg(heart, { size: 32, variant: "bold", color: "#ff383c" });
    </script>
  </body>
</html>
```

- `toSvg` takes the same options as the packages: `size`, `variant`, `color`, `strokeWidth` and `title`. With no `color`, the icon takes the text colour of the element it sits in.
- The icon file is named after the icon's slug: `dist/icons/arrow-circle-right.js` exports `arrowCircleRight`.
- Import single icons like this, not `dist/index.js` or `dist/all.js`. Those load every icon, which is over a thousand files.
- **Pin a version** (`fmicon@1.4.1`) so a new release can't change your icons, and so browsers and the CDN can cache the files for a long time. A range like `fmicon@1` follows new releases, but the CDN may take a while to serve one. Check [npm](https://www.npmjs.com/package/fmicon) for the latest version.
- unpkg serves the same files with the same paths, like `https://unpkg.com/fmicon@1.4.1/dist/icons/home.js`.

Using a strict Content Security Policy? [fmicon and Content Security Policy](docs/csp.md) lists which directives each way of using icons needs.

### Export an icon as PNG

For slides, docs or anywhere SVG is not supported, export an icon to a transparent PNG at any size and colour:

```sh
npm run png -- home --size 128 --color "#1265ec" --output home.png
npm run png -- heart --variant bold --size 64 -o heart.png
```

The script is `scripts/export-png.mjs`; you can also call it with `node scripts/export-png.mjs home --size 128`. Options are `--variant`, `--size` (default 256), `--color` (default `#111111`), `--stroke-width` and `-o`/`--output`. It needs the repository's dev dependencies because it uses `@resvg/resvg-js`, the same renderer as the CDN build.

```js
// From your own script, with the repo checked out:
import { renderPng } from "./scripts/export-png.mjs";
import { writeFileSync } from "node:fs";

writeFileSync("home.png", renderPng("home", { size: 128, color: "#1265ec" }));
```

### SVG sprites (one file for many icons)

If your page shows many icons, put them in one SVG sprite and reference each one with `<use>`. `toSprite` from `fmicon` builds the sprite:

```js
import { toSprite } from "fmicon";
import { icons } from "fmicon/all";

// A list of icon names, or icon objects like `home` and `heart`.
const sprite = toSprite(["home", "heart", "search-normal"], { icons, variant: "bold" });
document.body.insertAdjacentHTML("afterbegin", sprite);
```

```html
<!-- Size and colour are set from the use site, so one symbol fits every size. -->
<svg width="24" height="24" aria-hidden="true"><use href="#fmicon-home" /></svg>
<svg width="32" height="32" color="#1265ec" aria-label="Search"><use href="#fmicon-search-normal" /></svg>
```

- Each symbol id is `fmicon-<name>`, and `prefix` changes the `fmicon-` part.
- `toSprite` takes `variant`, `color` and `strokeWidth` too, the same as `toSvg`.
- An unknown icon name throws `fmicon: unknown icon "name"`.

### The `<fm-icon>` web component (no build step)

Use `<fm-icon>` in plain HTML or any framework. The element ships in the next release — it is not in the published `fmicon@1.4.1` package yet, so the CDN and `fmicon/element` forms below start working once that release is out. Until then, load it from a checkout of this repository (`packages/core/runtime/element.js`), as the [web component example](examples/web-component/README.md) does.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/fmicon/dist/element.js"></script>

<fm-icon name="home"></fm-icon>
<fm-icon name="heart" size="32" color="#ff383c" label="Favourite"></fm-icon>
```

- Attributes: `name`, `variant`, `size`, `color`, `stroke-width` and `label`. Changes update the icon.
- Decorative by default (`aria-hidden="true"`). Add `label` to give the icon an accessible name.
- The element loads the SVG from `https://cdn.fmicon.dev/svg/<variant>/<name>.svg`. An unknown icon renders nothing and sets `data-state="missing"`.
- Importing `packages/core/runtime/element.js` in Node or SSR does not crash.

## Packages

<div align="center">

<table>
  <thead>
    <tr><th></th><th>Package</th><th>Use it with</th><th>Install</th><th>Help</th></tr>
  </thead>
  <tbody>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/react/61DAFB" width="24" alt=""></td>
      <td><code>fmicon-react</code></td>
      <td>React websites</td>
      <td><code>npm i fmicon-react</code></td>
      <td><a href="https://fmicon.dev/docs/react">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/vuedotjs/4FC08D" width="24" alt=""></td>
      <td><code>fmicon-vue</code></td>
      <td>Vue websites</td>
      <td><code>npm i fmicon-vue</code></td>
      <td><a href="https://fmicon.dev/docs/vue">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/svelte/FF3E00" width="24" alt=""></td>
      <td><code>fmicon-svelte</code></td>
      <td>Svelte websites</td>
      <td><code>npm i fmicon-svelte</code></td>
      <td><a href="https://fmicon.dev/docs/svelte">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/react/61DAFB" width="24" alt=""></td>
      <td><code>fmicon-react-native</code></td>
      <td>Phone apps (iOS and Android)</td>
      <td><code>npm i fmicon-react-native</code></td>
      <td><a href="https://fmicon.dev/docs/react-native">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/javascript/F7DF1E" width="24" alt=""></td>
      <td><code>fmicon</code></td>
      <td>Plain JavaScript</td>
      <td><code>npm i fmicon</code></td>
      <td><a href="https://fmicon.dev/docs/vanilla">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/svg/FFB13B" width="24" alt=""></td>
      <td><code>fmicon-svg</code></td>
      <td>Just the icon files</td>
      <td><code>npm i fmicon-svg</code></td>
      <td><a href="https://fmicon.dev/docs/svg">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/iconify/1769AA" width="24" alt=""></td>
      <td>Iconify</td>
      <td colspan="2">Use the <code>fmicon</code> and <code>fmicon-color</code> icon sets</td>
      <td><a href="docs/iconify.md">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/angular/E23237" width="24" alt=""></td>
      <td>Angular</td>
      <td colspan="2">Copy ready code from any icon's page</td>
      <td><a href="https://fmicon.dev/docs/angular">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/flutter/47C5FB" width="24" alt=""></td>
      <td>Flutter</td>
      <td colspan="2">Copy ready code from any icon's page</td>
      <td><a href="https://fmicon.dev/docs/flutter">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/laravel/FF2D20" width="24" alt=""></td>
      <td>PHP and Laravel</td>
      <td colspan="2">Use the files from <code>fmicon-svg</code></td>
      <td><a href="docs/php-laravel.md">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/wordpress/21759B" width="24" alt=""></td>
      <td>WordPress</td>
      <td colspan="2">Use the files from <code>fmicon-svg</code></td>
      <td><a href="docs/wordpress.md">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/shopify/7AB55C" width="24" alt=""></td>
      <td>Shopify</td>
      <td colspan="2">Use the files from <code>fmicon-svg</code> as Liquid snippets</td>
        <td><a href="docs/shopify.md">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/eleventy/9CA3AF" width="24" alt=""></td>
      <td>Eleventy</td>
      <td colspan="2">Add a shortcode that uses <code>fmicon</code></td>
      <td><a href="docs/eleventy.md">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/figma/F24E1E" width="24" alt=""></td>
      <td>Figma</td>
      <td colspan="2">Import the SVG files from <code>fmicon-svg</code></td>
      <td><a href="docs/figma.md">Guide</a></td>
    </tr>
    <tr>
      <td align="center"><img src="https://cdn.simpleicons.org/penpot/31EFB8" width="24" alt=""></td>
      <td>Penpot</td>
      <td colspan="2">Import the SVG files from <code>fmicon-svg</code></td>
      <td><a href="docs/penpot.md">Guide</a></td>
    </tr>
  </tbody>
</table>

</div>

### Code for every framework

<table>
<tr>
<td width="50%" valign="top">

<img src="https://cdn.simpleicons.org/vuedotjs/4FC08D" width="16" alt=""> **Vue**

```vue
<!-- npm i fmicon-vue -->
<script setup>
import { Home } from "fmicon-vue";
</script>

<template>
  <Home :size="24" variant="bold" />
</template>
```

</td>
<td width="50%" valign="top">

<img src="https://cdn.simpleicons.org/svelte/FF3E00" width="16" alt=""> **Svelte**

```svelte
<!-- npm i fmicon-svelte -->
<script>
  import { Icon } from "fmicon-svelte";
  import { home } from "fmicon";
</script>

<Icon icon={home} size={24} variant="bold" />
```

A small Svelte app is in [examples/svelte](examples/svelte).

</td>
</tr>
<tr>
<td width="50%" valign="top">

<img src="https://cdn.simpleicons.org/react/61DAFB" width="16" alt=""> **React Native**

```jsx
// npm i fmicon-react-native react-native-svg
import { Home } from "fmicon-react-native";

<Home size={24} variant="bold" color="#1265ec" />
```

</td>
<td width="50%" valign="top">

<img src="https://cdn.simpleicons.org/javascript/F7DF1E" width="16" alt=""> **Plain JavaScript**

```js
// npm i fmicon
import { home, toSvg } from "fmicon";

const svg = toSvg(home, { variant: "bold" });
document.querySelector("#icon").innerHTML = svg;
```

A small app with Vite is in [examples/vanilla](examples/vanilla).

</td>
</tr>
</table>

Rendering on a server? [Server-side rendering](docs/ssr.md) covers which packages are safe on the server and how to avoid hydration mismatches.

## Examples

See [examples/README.md](examples/README.md) for a full index of every example, what it demonstrates, and how to run it.

- [Plain HTML](examples/plain-html/index.html)
- [React](examples/react/README.md)
- [Vue 3 + Vite](examples/vue/README.md)
- [Svelte](examples/svelte/README.md)
- [Vanilla JavaScript](examples/vanilla/README.md)
- [Tailwind CSS](examples/tailwind/README.md)
- [Next.js](examples/nextjs/README.md)
- [Astro](examples/astro/README.md)
- [Angular](examples/angular/README.md)
- [React Native (Expo)](examples/react-native/README.md)

## Bundle size

Every package is marked `"sideEffects": false`, and every icon is a module of its own, so a bundler keeps only the icons you import. Importing two icons does not bundle the whole set.

```js
// Do: name the icons you use. Only these end up in your bundle.
import { Home, Heart } from "fmicon-react";

// Also fine: one icon per import, for setups without tree-shaking.
import { Home } from "fmicon-react/icons/home";

// Don't: pick icons by a name that is only known at runtime.
// The bundler can't tell which ones you need, so it keeps all of them.
import * as Icons from "fmicon-react";
const Icon = Icons[iconName];

// Don't: import the whole set unless you need every icon, like an icon picker.
import { icons } from "fmicon/all";
```

`import * as Icons` is fine when you only use fixed names like `Icons.Home`. Looking an icon up by a variable is what pulls in everything.

**What an icon costs.** Each icon module holds that icon in every style, so the cost is about the same whichever style you use. The median icon is about 15 KB of JavaScript, or about 2 KB gzipped. The shared helper adds about 1 KB. The whole set is about 17 MB, or about 1.5 MB gzipped, so keep it out of your app unless you need it.

These numbers come from fmicon 1.4.1 and fmicon-react 1.4.1, built with Vite 8 in library mode with minification on:

| What you import | Minified | Gzipped |
|---|---|---|
| `toSvg` only | 1.2 KB | 0.7 KB |
| `home` and `toSvg` | 10.4 KB | 2.2 KB |
| `home`, `heart` and `toSvg` | 20.7 KB | 3.2 KB |
| `Home` and `Heart` from `fmicon-react` (React not counted) | 21.0 KB | 3.3 KB |
| An icon picked by a runtime name, or `fmicon/all` | about 17 MB | about 1.5 MB |

CI checks these sizes against a budget on every pull request; see [CONTRIBUTING.md](CONTRIBUTING.md#bundle-size-budget) for how the budget works and how to update it on purpose.

The same holds for `fmicon-vue`, `fmicon-svelte` and `fmicon-react-native`, which are built the same way. Other bundlers that read `sideEffects`, such as webpack, Rollup and esbuild, should give similar results, but these numbers were measured with Vite only.

## The 9 styles

Every icon has the same shape in all 9 styles. Only the look changes.

New to the styles? The [icon styles glossary](docs/styles-glossary.md) shows the same icons in all 9 styles, with guidance on minimum readable sizes and background and contrast cautions.

| Style | What it looks like | Good for |
|---|---|---|
| [Linear](https://fmicon.dev/icons) | Thin, clean lines | Menus and buttons |
| [Outline](https://fmicon.dev/icons/outline) | Lines that never get thicker when you resize | Design files and print |
| [Bold](https://fmicon.dev/icons/bold) | Solid and filled in | Showing what is selected |
| [Bulk](https://fmicon.dev/icons/bulk) | Solid with a soft second layer | Lists of features |
| [Twotone](https://fmicon.dev/icons/twotone) | Main lines dark, small details light | Dashboards |
| [Broken](https://fmicon.dev/icons/broken) | Lines with small gaps, like a sketch | Fun, friendly brands |
| [Glass](https://fmicon.dev/icons/glass) | Shiny and 3D | App tiles and big headers |
| [Duotone](https://fmicon.dev/icons/duotone) | A line with a soft colour inside | Adding a little colour |
| [Color](https://fmicon.dev/icons/color) | Bright layers in six hues that move when you point at them | Playful apps and feature cards |

**Make color icons move.** Each part of a color icon has a class: `fmi-body`, `fmi-accent` and `fmi-detail`. Add this CSS and the body squashes while the details pop when you point at the icon:

```css
.fmi-body, .fmi-accent, .fmi-detail { transform-box: fill-box; transform-origin: 50% 100%; }
.fmi-detail { transform-origin: 50% 50%; }
:is(a, button):hover :is(.fmi-body, .fmi-accent) { animation: fmi-squash 560ms cubic-bezier(.2, .8, .2, 1); }
:is(a, button):hover .fmi-detail { animation: fmi-pop 560ms 50ms cubic-bezier(.2, .8, .2, 1) both; }
@keyframes fmi-squash { 22% { transform: scale(1.08, .88); } 48% { transform: scale(.96, 1.06); } 72% { transform: scale(1.02, .98); } }
@keyframes fmi-pop { 30% { transform: translateY(-1.6px) scale(1.14) rotate(-8deg); } 62% { transform: translateY(.3px) scale(.97) rotate(3deg); } }
@media (prefers-reduced-motion: reduce) { .fmi-body, .fmi-accent, .fmi-detail { animation: none; } }
```

## Dark mode

Most styles follow your theme on their own. Linear, outline, bold, bulk, twotone, broken and duotone draw with `currentColor`, so with no `color` set an icon takes the text colour of its parent. When the text turns light in dark mode, the icons turn light too.

```jsx
import { Home } from "fmicon-react";

// Tailwind: the icon follows the text colour of the button
<button className="text-gray-900 dark:text-gray-100">
  <Home size={24} />
</button>

// Or colour only the icon
<Home size={24} className="text-gray-900 dark:text-gray-100" />
```

```css
/* Plain CSS: icons take the text colour, so set it once per theme */
.toolbar { color: #1b1b1f; }
@media (prefers-color-scheme: dark) {
  .toolbar { color: #f4f4f5; }
}
```

Leave `color` unset when you want this. A fixed `color="#1265ec"` stays the same in both themes.

A few styles need more care:

- **Glass** is made for dark backgrounds. Use **glass-light** on light ones, and switch between them with the theme. On a web page with no framework, a `<picture>` tag does this for you:

  ```html
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://cdn.fmicon.dev/svg/glass/home.svg" />
    <img src="https://cdn.fmicon.dev/svg/glass-light/home.svg" width="40" alt="Home" />
  </picture>
  ```

  In a component, pick the variant from your theme: `<Home variant={isDark ? "glass" : "glass-light"} />`.
- **Color** icons keep their own bright colours, and `color` doesn't change them. They read well on both light and dark backgrounds, so check the contrast against your own background colour.
- **Duotone** fills its shapes with a soft, see-through copy of the line colour, so it follows `currentColor` like the line styles do.
- **React Native** has no inherited text colour, so icons are black unless you pass `color`. Read the theme with `useColorScheme()` from `react-native`:

  ```jsx
  import { useColorScheme } from "react-native";
  import { Home } from "fmicon-react-native";

  const dark = useColorScheme() === "dark";
  <Home size={24} color={dark ? "#f4f4f5" : "#1b1b1f"} />
  ```

## Options

Every icon understands the same few settings.

| Setting | What it does | Example | Default |
|---|---|---|---|
| `size` | How big the icon is, in pixels | `size={32}` | `24` |
| `variant` | Which of the 9 styles to use | `variant="bold"` | `"linear"` |
| `color` | The icon's colour | `color="#1265ec"` | Same as your text |
| `strokeWidth` | How thick the lines are (line styles only), a number from `0` to `10` | `strokeWidth={1}` | `1.5` |
| `title` | A name screen readers say out loud ([when to use it](docs/accessibility.md)) | `title="Home"` | None |

**Accessibility:** an icon with no name is decorative (`aria-hidden="true"`), which is right when visible text already says the same thing. Give a standalone icon a `title`, and name icon-only buttons on the button itself. The [accessible icons guide](docs/accessibility.md) has copy-paste examples for React, Vue, Svelte and plain SVG.

`toSvg` escapes every attribute value (`&`, `"`, `<`, `>`), the title and the colour, so they cannot inject markup. Extra `attrs` must have plain XML attribute names; event handler names such as `onload` or `onclick` are refused with an error. A `href` or `xlink:href` value that starts with `javascript:`, `vbscript:` or `data:text/html` is refused the same way.

Icon names follow the web address of the icon. For example, the icon at `fmicon.dev/icons/linear/arrow-circle-right` is called `ArrowCircleRight`. See [Icon names](#icon-names) for the full rules.

Something not working? [Troubleshooting](docs/troubleshooting.md) lists common problems, their causes and fixes.

## Icon names

Every icon has a **slug**: its name in lowercase words joined by hyphens, like `home`, `home-2` or `arrow-circle-right`. The slug is the same in every style, so the style is never part of the name. You pick the style with `variant`.

### Icon metadata as JSON

`packages/svg/icons.metadata.json` lists every icon and its styles in machine-readable JSON, generated by `npm run metadata` from `packages/svg/icons.json` and the SVG folders (a test checks that the file stays in sync).

```json
{
  "name": "fmicon",
  "version": "1.4.1",
  "count": 1021,
  "styles": ["bold", "broken", "bulk", "color", "duotone", "glass", "glass-light", "linear", "outline", "twotone"],
  "icons": [
    { "name": "home", "slug": "home", "category": "essetional", "styles": ["bold", "broken", "bulk", "color", "duotone", "glass", "glass-light", "linear", "outline", "twotone"] }
  ]
}
```

**Find a slug.** Open the icon on [fmicon.dev/icons](https://fmicon.dev/icons): the last part of the address is the slug (`fmicon.dev/icons/linear/arrow-circle-right`). `packages/svg/icons.json` lists every slug with its category, and the MCP server's `search_icons` tool gives the slug and the React name for a word like "gear".

**From a slug to an import name.** Each package turns the slug into a name with the same rules:

| Slug | React, React Native, Vue | `fmicon` and Svelte |
|---|---|---|
| `home` | `Home` | `home` |
| `home-2` | `Home2` | `home2` |
| `arrow-circle-right` | `ArrowCircleRight` | `arrowCircleRight` |
| `3d-rotate` (starts with a digit) | `Icon3dRotate` | `icon3dRotate` |
| `export` (a JavaScript keyword) | `Export` | `exportIcon` |

- Components (React, React Native, Vue) are the PascalCase of the slug. Every component is also exported with an `Icon` suffix, like `MapIcon` or `ImageIcon`, for when a name clashes with a global such as `Map` or `Image`.
- Icon data (`fmicon`, used by `toSvg` and by Svelte's `<Icon icon={...}>`) is the camelCase of the slug. Names that are JavaScript keywords, like `export` and `import`, get an `Icon` suffix.
- Slugs that start with a digit get an `Icon` or `icon` prefix, because a JavaScript name can't start with a digit.

**From an import name back to a slug**, undo the rules: drop the `Icon` suffix, or the `Icon` prefix before a digit, then put a hyphen before each capital letter and each number, and lowercase it. `ArrowCircleRight` is `arrow-circle-right`, and `Icon3dRotate` is `3d-rotate`. This works for all but three icons (`link-2-2`, `receipt-2-2` and `ui8`), so check `icons.json` if a slug isn't found.

**Files and links use the slug as it is:** `fmicon-svg/icons/<style>/<slug>.svg`, `https://cdn.fmicon.dev/svg/<style>/<slug>.svg`, and one icon per import with `fmicon-react/icons/<slug>` (also `fmicon`, `fmicon-vue` and `fmicon-react-native`).

**Names that appear twice.** A few icon names exist in two categories, like `send` in Essentials and in Arrow. One keeps the plain slug and the other gets its category added, so the arrow one is `send-arrow` (`SendArrow`). Apart from the `Icon` suffix, icons have no other names.

## Questions

The [FAQ](docs/faq.md) has more answers, on frameworks, server rendering, bundle size and accessibility.
[How fmicon compares with other icon libraries](docs/comparison.md) lays out licences, styles, framework support and delivery next to Lucide, Font Awesome, Heroicons and Iconify.

**Is it really free?**
Yes. Every icon is free for personal and work projects, including apps you sell.

**Do I have to give credit?**
Not in your app. If you share the icon files themselves, keep the [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) files with them.

**Can I ask for a new icon?**
Yes. [Open an issue](https://github.com/Kakahaja07/fmicon/issues/new) and tell us which icon you need.

**I found a mistake. What do I do?**
[Open an issue](https://github.com/Kakahaja07/fmicon/issues/new) with the icon's name and style. Pull requests are welcome too.

**I use Lucide. How do I switch?**
Most icons swap with a new import and a new name, since the props are almost the same. [Moving from Lucide](docs/migrating-from-lucide.md) has the steps and the names of the icons used most.

## Contributing

fmicon is open source, and anyone can help make it better. You don't need to write code to help.

<table>
<tr>
<td width="33%" align="center" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.fmicon.dev/svg/glass/danger.svg"><img src="https://cdn.fmicon.dev/svg/glass-light/danger.svg" width="40" alt=""></picture><br>
<b>Report a problem</b><br>
<sub>An icon looks wrong or a package breaks.</sub><br><br>
<a href="https://github.com/Kakahaja07/fmicon/issues/new">Open an issue →</a>
</td>
<td width="33%" align="center" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.fmicon.dev/svg/glass/lamp-on.svg"><img src="https://cdn.fmicon.dev/svg/glass-light/lamp-on.svg" width="40" alt=""></picture><br>
<b>Ask for an icon</b><br>
<sub>Tell us which icon you need and where you'd use it.</sub><br><br>
<a href="https://github.com/Kakahaja07/fmicon/issues/new">Request an icon →</a>
</td>
<td width="33%" align="center" valign="top">
<picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.fmicon.dev/svg/glass/code.svg"><img src="https://cdn.fmicon.dev/svg/glass-light/code.svg" width="40" alt=""></picture><br>
<b>Send a fix</b><br>
<sub>Improve the website, docs or packages.</sub><br><br>
<a href="CONTRIBUTING.md">Read the guide →</a>
</td>
</tr>
</table>

Run the website on your computer:

```sh
git clone https://github.com/Kakahaja07/fmicon.git
cd fmicon
npm install
npm run dev   # open http://localhost:3000
```

The **[contributing guide](CONTRIBUTING.md)** has every command, a map of where things are, and the steps for sending a pull request.
See the [changelog](CHANGELOG.md) for a history of releases and updates.

## Support fmicon

fmicon is free and open source. If it helps your project, a star on GitHub is appreciated — it helps other people discover it. Sharing it, reporting problems, and suggesting icons are welcome too. Thank you.

## Licence

Licence: code and packages are MIT. Icon artwork is adapted from 7000 Free UI Icons by Cristian Muñoz, licensed CC BY 4.0, shared with credit. Keep the licence notice when you redistribute the icon files. No credit is needed inside your app interface.

The code is free under the [MIT licence](LICENSE). The glass, duotone and color styles, and the icons in the AI & Dev, Science & Nature and Everyday categories, were made for this project.

**Brand and payment logos.** The icons in the Brands category (Figma, Slack, YouTube, Bitcoin…) and the [payment logos](https://fmicon.dev/icons/payments) (Visa, Mastercard, PayPal…) are trademarks of their owners. The MIT licence covers the files, not the marks. Use a logo only to point to that product or to show which payment methods you accept, and follow the owner's brand rules. [Payment logos](docs/payment-logos.md) lists every payment logo with its slug and sizes, and shows how to use them on a checkout page.

<br>

<div align="center">
  <img src=".github/assets/maker.png" width="48" height="48" alt="Prashant Sharma">
  <br>
  <sub>Made by <b>Prashant Sharma</b>, who loves icons.<br>If fmicon helps you, please give it a ⭐ so more people can find it.</sub>
</div>

