# Moving from Font Awesome to fmicon

Font Awesome is usually used as an icon font with classes like `fa-solid fa-house`, or through its React component. fmicon has no font: every icon is an SVG, as a component, a string from `toSvg`, or a file on the CDN. This guide shows how to swap each kind of use.

## Styles

Font Awesome's free styles have a close match in fmicon. Every fmicon icon comes in every style, so you pick it with `variant` instead of a different icon set.

| Font Awesome | fmicon |
|---|---|
| Solid (`fa-solid`, `fas`) | `variant="bold"` |
| Regular (`fa-regular`, `far`) | `variant="linear"` (the default) or `variant="outline"` |
| Brands (`fa-brands`, `fab`) | Icons in the Brands category, like `Apple`, `Figma` or `Youtube`, in any style |

fmicon also has styles Font Awesome doesn't: bulk, twotone, broken, glass, duotone and color.

## Class-based icons (HTML)

```html
<!-- Before: the font and a class -->
<link rel="stylesheet" href="…/font-awesome/css/all.min.css" />
<i class="fa-solid fa-house"></i>
```

With fmicon, link the SVG file. The address is the style, then the icon's name:

```html
<!-- After: one SVG file per icon -->
<img src="https://cdn.fmicon.dev/svg/bold/home.svg" width="24" height="24" alt="" />
```

An `<img>` can't take the text colour of the page. To colour icons with CSS, put the SVG in the page instead, with the `fmicon` package and `toSvg`:

```js
import { home, toSvg } from "fmicon";

document.querySelector("#home").innerHTML = toSvg(home, { variant: "bold" });
```

## React

```jsx
// Before
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHouse } from "@fortawesome/free-solid-svg-icons";

<FontAwesomeIcon icon={faHouse} size="2x" />
```

```jsx
// After
import { Home } from "fmicon-react";

<Home variant="bold" size={32} />
```

Vue and Svelte work the same way with `fmicon-vue` and `fmicon-svelte`.

## Size and colour

| Font Awesome | fmicon |
|---|---|
| `fa-xs`, `fa-sm`, `fa-lg`, `fa-2x`, `size="2x"` | `size` in pixels, like `size={32}`, or a CSS width and height |
| `fa-fw` (fixed width) | Not needed. Every icon has the same square 24 by 24 box |
| `color: red` on the icon or its parent | The same. Icons draw with `currentColor`, or pass `color="#e5484d"` |
| `fa-spin`, `fa-beat` and other animations | No built-in animation. Use your own CSS animation on the `<svg>` |
| `aria-hidden="true"` on the `<i>` | Set for you, unless you give the icon a `title` or `aria-label` |

Font Awesome icons sit on the text line and scale with the font size. fmicon icons are a fixed size, so set `size`, or give them a CSS size in `em`, like `width: 1em; height: 1em`, to follow the text.

## Names

The names often differ. These are the fmicon icons for common Font Awesome icons:

| Font Awesome | fmicon component | fmicon slug |
|---|---|---|
| `house` | `Home` | `home` |
| `magnifying-glass` | `SearchNormal` | `search-normal` |
| `gear` | `Setting2` | `setting-2` |
| `user` | `User` | `user` |
| `users` | `People` | `people` |
| `bars` | `Menu` | `menu` |
| `xmark` | `CloseCircle` | `close-circle` |
| `plus` | `Add` | `add` |
| `minus` | `Minus` | `minus` |
| `check` / `circle-check` | `TickCircle` | `tick-circle` |
| `trash` / `trash-can` | `Trash` | `trash` |
| `pen` / `pencil` | `Edit2` | `edit-2` |
| `bell` | `Notification` | `notification` |
| `heart` | `Heart` | `heart` |
| `star` | `Star` | `star` |
| `envelope` | `Sms` | `sms` |
| `comment` | `Message` | `message` |
| `calendar` | `Calendar` | `calendar` |
| `clock` | `Clock` | `clock` |
| `lock` | `Lock` | `lock` |
| `eye` / `eye-slash` | `Eye` / `EyeSlash` | `eye` / `eye-slash` |
| `download` | `DocumentDownload` | `document-download` |
| `upload` | `Export` | `export` |
| `chevron-right` | `ArrowRight` | `arrow-right` |
| `arrow-right` | `LineArrowRight` | `line-arrow-right` |
| `cart-shopping` | `ShoppingCart` | `shopping-cart` |
| `copy` | `Copy` | `copy` |
| `share-nodes` | `Share` | `share` |
| `image` | `Gallery` | `gallery` |
| `circle-info` | `InfoCircle` | `info-circle` |
| `triangle-exclamation` | `Warning2` | `warning-2` |
| `right-from-bracket` / `right-to-bracket` | `Logout` / `Login` | `logout` / `login` |

Watch the arrows: Font Awesome's `chevron-right` is fmicon's `arrow-right`, and Font Awesome's `arrow-right` is fmicon's `line-arrow-right`.

The Brands category has a few dozen logos, like `apple`, `android`, `facebook`, `figma`, `slack`, `spotify`, `youtube`, `whatsapp` and many crypto coins. It doesn't cover every Font Awesome brand, so check [fmicon.dev/icons](https://fmicon.dev/icons) for the ones you use.

For any other icon, search [fmicon.dev/icons](https://fmicon.dev/icons). A coding agent with the [fmicon MCP server](https://fmicon.dev/mcp) can also pick them: its `match_icons` tool takes a list of labels like "settings, delete, profile" and returns one icon for each.

## Licence

fmicon is MIT licensed. You can use the icons in personal and commercial work without giving credit in your app. Brand logos are trademarks of their owners, so use them only to point to that product.
