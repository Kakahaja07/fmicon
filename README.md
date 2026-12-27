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
- **9 looks for every icon.** Each icon comes in 9 styles, from thin lines to shiny glass and bright animated colour. The shape stays the same, so you can mix them.
- **Free forever.** You can use them in personal and work projects. You don't need to pay or sign up.
- **Easy to change.** Make any icon bigger, smaller or a different colour.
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

**3. Link it from the web (no install).** Put this tag in your page and change the style and the name:

```html
<img src="https://cdn.fmicon.dev/svg/linear/home.svg" width="24" alt="Home" />
```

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

</td>
</tr>
</table>

## The 9 styles

Every icon has the same shape in all 9 styles. Only the look changes.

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

## Options

Every icon understands the same few settings.

| Setting | What it does | Example | Default |
|---|---|---|---|
| `size` | How big the icon is, in pixels | `size={32}` | `24` |
| `variant` | Which of the 9 styles to use | `variant="bold"` | `"linear"` |
| `color` | The icon's colour | `color="#1265ec"` | Same as your text |
| `strokeWidth` | How thick the lines are (line styles only) | `strokeWidth={1}` | `1.5` |
| `title` | A name screen readers say out loud | `title="Home"` | None |

Icon names follow the web address of the icon. For example, the icon at `fmicon.dev/icons/linear/arrow-circle-right` is called `ArrowCircleRight`. See [Icon names](#icon-names) for the full rules.

## Icon names

Every icon has a **slug**: its name in lowercase words joined by hyphens, like `home`, `home-2` or `arrow-circle-right`. The slug is the same in every style, so the style is never part of the name. You pick the style with `variant`.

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

**Is it really free?**
Yes. Every icon is free for personal and work projects, including apps you sell.

**Do I have to give credit?**
Not in your app. If you share the icon files themselves, keep the [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) files with them.

**Can I ask for a new icon?**
Yes. [Open an issue](https://github.com/Kakahaja07/fmicon/issues/new) and tell us which icon you need.

**I found a mistake. What do I do?**
[Open an issue](https://github.com/Kakahaja07/fmicon/issues/new) with the icon's name and style. Pull requests are welcome too.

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

**Brand and payment logos.** The icons in the Brands category (Figma, Slack, YouTube, Bitcoin…) and the [payment logos](https://fmicon.dev/icons/payments) (Visa, Mastercard, PayPal…) are trademarks of their owners. The MIT licence covers the files, not the marks. Use a logo only to point to that product or to show which payment methods you accept, and follow the owner's brand rules.

<br>

<div align="center">
  <img src=".github/assets/maker.png" width="48" height="48" alt="Prashant Sharma">
  <br>
  <sub>Made by <b>Prashant Sharma</b>, who loves icons.<br>If fmicon helps you, please give it a ⭐ so more people can find it.</sub>
</div>

