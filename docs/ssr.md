# Server-side rendering (SSR)

Every fmicon package renders plain SVG. There are no hooks, no effects, no `window` or `document` access in the components, and no random or time-based values in the output. That makes fmicon safe in server rendering and in React Server Components, as long as you pass the same props on the server and in the browser.

## Safe entry points on the server

| Entry point | Safe on the server? | Notes |
|---|---|---|
| `fmicon-react` | Yes | Uses `createElement` and `forwardRef` only. Works in Next.js App Router Server Components without `"use client"` |
| `fmicon-vue` | Yes | Renders through Vue's `h()`; works with Nuxt server rendering |
| `fmicon-svelte` | Yes | `Icon.svelte` renders a plain `<svg>`; works in SvelteKit SSR |
| `fmicon` (`toSvg`, icon data) | Yes | Pure string output; works in any Node.js build step or server |
| `fmicon-react-native` | Yes in Expo/SSR output | Needs `react-native-svg`; browser colour APIs like `useColorScheme` are the only thing to watch |
| `fmicon-svg` files | Yes | Static files; copy or import them at build time |
| fmicon MCP server | Not part of the page | Runs as a separate tool for coding agents |

None of these reads `window`, `document`, `navigator` or `localStorage` while rendering.

## A minimal SSR example

React with the Next.js App Router, rendered on the server and sent as HTML:

```jsx
// app/page.tsx  (Server Component: no "use client" needed)
import { Home, SearchNormal } from "fmicon-react";

export default function Page() {
  return (
    <header>
      <Home size={20} variant="bold" title="Home" />
      <SearchNormal size={20} color="#1265ec" />
    </header>
  );
}
```

The server sends the full `<svg>` markup in the HTML. The browser does not need JavaScript to show the icon, and there is no flash of missing icons.

The same idea in a plain Node.js server with `fmicon`:

```js
import { home, toSvg } from "fmicon";

const html = `<button>${toSvg(home, { size: 20, title: "Home" })} Home</button>`;
```

And in SvelteKit or Nuxt, use the component as usual; it runs on the server and hydrates to the same markup:

```svelte
<script>
  import { Icon } from "fmicon-svelte";
  import { home } from "fmicon";
</script>

<Icon icon={home} size={20} variant="linear" title="Home" />
```

## Hydration pitfalls and how to avoid them

Hydration mismatches happen when the server HTML and the first browser render differ. fmicon itself is deterministic; the mismatch usually comes from props that depend on something only the browser knows.

### 1. Colours chosen from the browser

A theme read from `localStorage`, a media query or `matchMedia` is not available during server rendering. If you pick `color` or `variant` from it, the server renders one icon and the browser another.

```jsx
// Avoid: the server has no window.matchMedia
const dark = typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
<Home color={dark ? "#fff" : "#111"} />
```

Fix it in one of these ways:

- **Let CSS choose the colour.** Leave `color` off and use `currentColor` with a CSS variable: `<Home className="icon" />` and `.icon { color: var(--text); }`. The icon markup is the same on both sides; the browser paints the right colour with no mismatch.
- **Render the same icon and update after mount.** Use a `useEffect` or `onMount` flag to switch colours after hydration, and render the default on the server.

```jsx
"use client";
import { useEffect, useState } from "react";
import { Home } from "fmicon-react";

export function ThemeHome() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);
  return <Home color={dark ? "#f4f4f5" : "#1b1b1f"} />;
}
```

### 2. React Native colour scheme

In `fmicon-react-native`, `useColorScheme()` returns the device scheme. During static rendering it may not know the scheme yet, so the icon can change after mount. That is a colour change on the same SVG, not a structural difference, and React Native updates it without a hydration error. If you see a flash, pass a fixed `color` or read the scheme in a parent that renders after mount.

### 3. Values from `Date`, `Math.random()` or counters

Do not compute `size`, `variant`, `color` or `title` from a random number, the current time or a module-level counter during render. The server and browser would produce different attributes. Compute them once outside the render, or do not use them for icon props.

### 4. Passing different children or wrappers

Icons do not accept children in React, Vue or Svelte; extra children are ignored. Keep the same wrapper element and the same props on both sides. A common cause of mismatch is rendering an icon only in the browser:

```jsx
// Avoid: server renders nothing, browser renders the icon
{typeof window !== "undefined" && <Home />}
```

### 5. Accessibility props

`title`, `aria-label` and `aria-labelledby` change `aria-hidden` and `role="img"` in the output. Pass the same values on the server and the client. If the label comes from a translation or a user setting, load it before rendering, not in an effect.

### 6. Generated gradient ids

The `glass` and `color` styles contain `<defs>` with ids such as `g-essetional-home-dark-s0`. They are fixed per icon, so server and browser output match. If you render the same glass or colour icon many times on one page, the duplicate ids still resolve to identical gradients, so the icons look the same; if you need unique ids, wrap one copy or use another style.

## Checking your app

- **Disable JavaScript in the browser** and reload. The icons should still show. If they vanish, they are being rendered only on the client.
- **Compare the HTML.** View source and search for `<svg`. The icon is in the server HTML when SSR works.
- **Watch the console.** React prints hydration mismatch details with the differing attribute. Vue and Svelte report mismatches too.
- **Test a hard reload and a client navigation.** Initial server render and client-side navigation should look identical.

## Related docs

- [Accessibility](accessibility.md)
- [FAQ](faq.md)
