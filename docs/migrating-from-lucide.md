# Moving from Lucide to fmicon

fmicon components take almost the same props as Lucide's, so most icons swap with a new import and a new name. This guide uses React. Vue, Svelte and React Native work the same way with their own packages (see the [README](../README.md#code-for-every-framework)).

## 1. Install

```bash
npm uninstall lucide-react
npm install fmicon-react
```

You can keep both installed while you move one screen at a time.

## 2. Change the imports

```jsx
// Before
import { Search, Settings, Trash2 } from "lucide-react";

<Search size={20} />
<Settings color="#1265ec" />
<Trash2 strokeWidth={1.5} className="text-red-600" />
```

```jsx
// After
import { SearchNormal, Setting2, Trash } from "fmicon-react";

<SearchNormal size={20} />
<Setting2 color="#1265ec" />
<Trash strokeWidth={1.5} className="text-red-600" />
```

## 3. Props

| Lucide | fmicon | Notes |
|---|---|---|
| `size` (default `24`) | `size` (default `24`) | The same. |
| `color` (default `currentColor`) | `color` (default: the text colour) | The same. With no `color`, both follow the text colour of the parent. |
| `strokeWidth` (default `2`) | `strokeWidth` (default `1.5`) | fmicon lines are thinner by default. Pass `strokeWidth={2}` to match Lucide. It works on the line styles only: linear, twotone, broken and duotone. |
| `absoluteStrokeWidth` | none | fmicon has no option that keeps the line width the same at every size. |
| `className`, `style`, `onClick`, `aria-*` | the same | Other props go straight to the `<svg>` element. |
| none | `variant` | Pick one of the 9 styles, like `variant="bold"`. Lucide has one style. |
| none | `title` | Gives the icon a name that screen readers say out loud. |

## 4. Find the new name

Lucide and fmicon draw different sets of icons, so the names don't always match. These are the fmicon icons for the Lucide icons used most:

| Lucide | fmicon |
|---|---|
| `Home` / `House` | `Home` |
| `Search` | `SearchNormal` |
| `Settings` | `Setting2` |
| `User` | `User` |
| `Users` | `People` |
| `Menu` | `Menu` |
| `X` | `CloseCircle` (or `CloseSquare`) |
| `Plus` | `Add` |
| `Minus` | `Minus` |
| `Check` | `TickCircle` (or `TickSquare`) |
| `Trash2` | `Trash` |
| `Pencil` | `Edit2` |
| `Bell` | `Notification` |
| `Heart` | `Heart` |
| `Star` | `Star` |
| `Mail` | `Sms` |
| `MessageCircle` | `Message` |
| `Calendar` | `Calendar` |
| `Clock` | `Clock` |
| `Lock` | `Lock` |
| `Eye` / `EyeOff` | `Eye` / `EyeSlash` |
| `Download` | `DocumentDownload` |
| `Upload` | `Export` |
| `ChevronRight` | `ArrowRight` |
| `ArrowRight` | `LineArrowRight` |
| `ShoppingCart` | `ShoppingCart` |
| `Copy` | `Copy` |
| `Share2` | `Share` |
| `Image` | `Gallery` |
| `LogOut` / `LogIn` | `Logout` / `Login` |

Two names to watch: Lucide's `ChevronRight` is fmicon's `ArrowRight`, and Lucide's `ArrowRight` is fmicon's `LineArrowRight`.

For any other icon, search [fmicon.dev/icons](https://fmicon.dev/icons). The last part of the icon's address is its slug, and the component is its PascalCase, so `arrow-circle-right` is `ArrowCircleRight`. A coding agent with the [fmicon MCP server](https://fmicon.dev/mcp) can also do it for you: its `match_icons` tool takes a list of labels like "settings, delete, profile" and picks one icon for each.

## 5. What's different

- **Styles.** Every fmicon icon comes in 9 styles. Lucide's look is closest to fmicon's default, linear.
- **Name clashes.** Lucide also exports names like `SearchIcon` and `LucideSearch`. fmicon exports every component with an `Icon` suffix too (`MapIcon`, `ImageIcon`), but has no prefix.
- **One icon per import.** Named imports from `fmicon-react` are tree-shaken, and `import { Home } from "fmicon-react/icons/home"` loads one icon even without tree-shaking.
- **Accessibility.** fmicon hides an icon from screen readers with `aria-hidden` unless you give it a name with `title`, `aria-label` or `aria-labelledby`.
