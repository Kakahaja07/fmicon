# How fmicon compares with other icon libraries

There are many good icon libraries. This page lays out the differences that matter when you pick one: licence, styles, framework support, how icons reach your page, and cost. Every claim links to the project's own page, so you can check it yourself.

## At a glance

| | **fmicon** | **Lucide** | **Font Awesome** | **Heroicons** | **Iconify** |
|---|---|---|---|---|---|
| **What it is** | One icon set with 1,021 icons in 9 styles | One open-source icon set | A family of icon sets, Free and Pro | One icon set by the Tailwind CSS team | A framework that brings many icon sets together |
| **Licence** | MIT for everything ([LICENSE](../LICENSE)) | ISC ([lucide.dev/license](https://lucide.dev/license)) | Free icons: CC BY 4.0; code: MIT; Pro is paid ([fontawesome.com/license/free](https://fontawesome.com/license/free)) | MIT ([heroicons.com](https://heroicons.com)) | MIT framework; each icon set keeps its own licence ([iconify.design](https://iconify.design)) |
| **Styles per icon** | 9 styles plus `glass-light` | 1 outline style | 3 styles in Free (solid, regular, brands); more in Pro | 4 sizes and weights (outline, solid, mini, micro) | Depends on the set |
| **Coloured icons** | Yes (`glass`, `color`), plus `glass-light` | No, colour follows CSS | Mostly monochrome; Pro has more | No, follows CSS | Depends on the set |
| **Framework packages** | React, React Native, Vue, Svelte, vanilla JS | React, Vue, Svelte and others ([lucide.dev](https://lucide.dev/guide/packages/lucide)) | React, Vue, Angular and others, plus web fonts | React and Vue, plus raw SVG | Components for React, Vue, Svelte, Solid and more |
| **Raw files** | `fmicon-svg` package and CDN | `lucide-static` package | SVG files in Free and Pro downloads | SVG files in the npm package | Through the Iconify API and offline bundles |
| **Copy from a website** | [fmicon.dev/icons](https://fmicon.dev/icons) | lucide.dev/icons | fontawesome.com/icons | heroicons.com | icon-sets.iconify.design |
| **Agent support** | Hosted MCP server ([fmicon.dev/mcp](https://fmicon.dev/mcp)) | Icons usable through Iconify's tools | No dedicated MCP server | No dedicated MCP server | Iconify API and tools |
| **Account or payment** | None | None | Free needs no account; Pro is a paid subscription | None | None |
| **Attribution** | None required in apps; keep LICENSE and NOTICE with the files | Keep the ISC licence text | Required for Free icons under CC BY 4.0, unless you have Pro or a waiver | Keep the MIT licence text | Follow each set's licence |

## Icon count

- **fmicon** has 1,021 icons. Every icon comes in all 9 styles, and 25 were drawn just for fmicon. Check the current count on [fmicon.dev/icons](https://fmicon.dev/icons) or in [`packages/svg/icons.json`](../packages/svg/icons.json).
- **Lucide, Font Awesome, Heroicons and Iconify** each publish their own counts on their sites, and those change over time. Follow the links in the table for current numbers instead of trusting a snapshot here.

## Style range

- **fmicon** gives every icon the same shape in 9 looks: `linear`, `outline`, `bold`, `bulk`, `twotone`, `broken`, `glass`, `glass-light`, `duotone` and `color`. You switch with one `variant` prop; the import name does not change. `glass` and `color` carry their own colours, while the other styles follow your text colour.
- **Lucide** and **Heroicons** are each built around a single visual family (Lucide outline; Heroicons in four sizes and weights). They are a good fit when you want one consistent look and a widely used icon set.
- **Font Awesome** is the oldest and broadest of these options, and its Pro tiers add styles and icons. The Free set is widely supported but requires attribution when used under CC BY 4.0.
- **Iconify** is not one style. It collects thousands of sets behind one interface, so you choose the look set by set. Brand consistency across sets is up to you.

## Framework support

- **fmicon** ships official packages for `fmicon-react`, `fmicon-react-native`, `fmicon-vue`, `fmicon-svelte` and `fmicon` (vanilla JS), plus `fmicon-svg` for raw files. Angular and Flutter copy ready code from each icon page or use the raw SVG files; PHP/Laravel and Eleventy have [guides](php-laravel.md) and use the SVG package.
- **Lucide** has packages for React, Vue, Svelte, Solid, Angular, Preact and more. Its docs list every package at [lucide.dev/guide/packages](https://lucide.dev/guide/packages/lucide).
- **Font Awesome** offers React, Vue and Angular components and web fonts. Web fonts are easy to drop into any page, though icon fonts are harder to make accessible and can be blocked by email clients.
- **Heroicons** has first-party React and Vue packages; other frameworks use the raw SVG files.
- **Iconify** has components for many frameworks that fetch or inline icons from its API, and can bundle sets offline for faster loading. It also works with [fmicon](iconify.md): fmicon is one of the sets available in Iconify.

## How icons reach your page

- **fmicon:** install a package and import icons by name (tree-shaken, about 2 KB gzipped per icon), import a single icon module, call `toSvg` for a string, link a file from the CDN, or copy from the site. There is a hosted MCP server so coding agents can search the icons and write the code.
- **Lucide:** install a package and import components, or use a framework-agnostic package that reads icon data. There is also `lucide-static` for SVG files.
- **Font Awesome:** full kits, individual SVG downloads, web fonts, or framework components. The Pro subscription unlocks more icons and styles; some Pro icons are not in Free.
- **Heroicons:** install the React or Vue package, or copy the SVG from the website. Each icon exists in 24 px outline/solid, 20 px solid, and 16 px solid/mini sizes.
- **Iconify:** use its API or components, or bundle the sets you need. Each icon is loaded from the Iconify collection; the icons are maintained by their original projects.

## Licence and attribution

- **fmicon** is MIT. You do not have to credit fmicon in your app or website. If you redistribute the icon files as a pack, keep [LICENSE](../LICENSE) and [NOTICE.md](../NOTICE.md). Brand and payment logos are trademarks of their owners; see [Licence](../README.md#licence).
- **Lucide** is ISC, which is similar to MIT: keep the copyright and permission notice when you redistribute.
- **Font Awesome Free** icons are CC BY 4.0, which requires attribution in most projects. Font Awesome's licence page explains the options; its Pro licence is commercial.
- **Heroicons** are MIT, so keep the licence when you redistribute.
- **Iconify** is an aggregator: the framework is MIT, but each icon set has its own licence, shown on the set's page. Some sets are permissive (MIT, Apache 2.0, ISC); others have attribution or non-commercial terms.

## Which one to pick?

- **Pick fmicon** if you want a large single set, many styles of the same shape (including coloured styles), a small React/Vue/Svelte/vanilla bundle, and no attribution requirement.
- **Pick Lucide** if you like its outline style and want the biggest community and integrations around it.
- **Pick Font Awesome** if you need its specific brand or solid icons, and are happy with its licence and paid tiers.
- **Pick Heroicons** if you use Tailwind CSS and want a small, consistent set in a few weights.
- **Pick Iconify** if you want to mix icons from several sets behind one API, or need a set that is not in the others.

You can use more than one library. If you use fmicon through Iconify, see [fmicon with Iconify](iconify.md).
