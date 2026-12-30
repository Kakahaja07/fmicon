# fmicon and Content Security Policy

A strict Content Security Policy (CSP) limits where scripts, styles and images can come from. fmicon is mostly a set of SVG shapes, so most ways of using it need **no** extra CSP directives. Only the CDN script import and the CDN `<img>` links need a `src` entry.

## What each way of using fmicon needs

| How you use fmicon | Renders as | Extra CSP needed? |
|---|---|---|
| `fmicon-react`, `fmicon-vue`, `fmicon-svelte`, `fmicon-react-native` | Inline `<svg>` in your page | None |
| `toSvg(...)` from `fmicon`, inserted into the page | Inline `<svg>` in your page | None |
| Local SVG files, bundled or copied into your site | `<img>` or inline `<svg>` from your own origin | None (`'self'` already covers it) |
| `<img src="https://cdn.fmicon.dev/...">` | An image from the fmicon CDN | Add `https://cdn.fmicon.dev` to `img-src` |
| `<img src="https://cdn.jsdelivr.net/npm/fmicon-svg@...">` | An image from jsDelivr | Add `https://cdn.jsdelivr.net` to `img-src` |
| `import { toSvg } from "https://cdn.jsdelivr.net/npm/fmicon@.../dist/render.js"` | An ES module from jsDelivr | Add `https://cdn.jsdelivr.net` to `script-src` |
| MCP server or icon search on fmicon.dev | Nothing in your page | None |

Details behind the table:

- **Inline SVG needs nothing.** The components and `toSvg` output plain `<svg>`, `<path>`, `<defs>`, `<linearGradient>` and `<stop>` elements. They contain no `<script>`, no inline event handlers such as `onclick`, no `<style>` blocks and no external URLs. `style-src`, `font-src` and `connect-src` are not involved. `img-src 'self'` is enough if you also reject `data:` images.
- **`dangerouslySetInnerHTML` is not a loophole, just a detail.** The React package builds the SVG markup itself and inserts it with `dangerouslySetInnerHTML`. CSP does not block that call, and the markup has no script in it to execute.
- **A CDN `<img>` is an image request.** SVG loaded this way is rendered as an image: its scripts do not run and its styles stay inside the image. The browser still enforces `img-src`, so list the CDN host there.
- **A CDN ES module is a script request.** The README example imports `render.js` and icon modules from `https://cdn.jsdelivr.net/...`. That needs the host in `script-src` (or `script-src-elem`). A strict policy without `'unsafe-inline'` still allows the module because the example has no inline `<script>`.
- **No fonts, no stylesheets.** fmicon packages ship no CSS and no web fonts, so you do not need to allow any extra host for them.

## A strict policy that still renders icons

This policy allows your own files and the fmicon CDN images, and nothing else:

```http
Content-Security-Policy: default-src 'self'; img-src 'self' https://cdn.fmicon.dev; script-src 'self'; style-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'
```

With it:

- React, Vue, Svelte, `fmicon` + `toSvg` and local SVG files render normally.
- `<img src="https://cdn.fmicon.dev/svg/linear/home.svg" width="24" height="24" alt="Home">` renders normally.
- The jsDelivr `<script type="module">` example is blocked, as intended. Use a package installed by npm if you want this policy.

If you also load the CDN script from jsDelivr, add the host to `script-src`:

```http
Content-Security-Policy: default-src 'self'; img-src 'self' https://cdn.fmicon.dev; script-src 'self' https://cdn.jsdelivr.net; style-src 'self'
```

The same policy works as a `<meta>` tag if you cannot set headers:

```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'self'; img-src 'self' https://cdn.fmicon.dev; script-src 'self'; style-src 'self'">
```

## Strict CSP features to know about

- **Trusted Types.** If your policy uses `require-trusted-types-for 'script'`, assigning a string to `innerHTML` is blocked. The README vanilla example does `document.querySelector("#home").innerHTML = toSvg(home)`, which hits that rule. Fixes: render `toSvg(home)` on the server or at build time, use a framework component instead of `innerHTML`, or create a Trusted Types policy that returns the SVG string. Trusted Types do not affect the React, Vue or Svelte components.
- **`style-src` with nonces or hashes.** The components do not add `style` attributes to the SVG, so a policy without `'unsafe-inline'` for styles works. If you pass your own `style={{ color: "red" }}` prop, that attribute is yours to allow or avoid; prefer `color` or CSS classes.
- **`img-src` with `data:`.** fmicon does not use `data:` URLs. You do not need to allow `data:` for icons.
- **`connect-src`.** Reading icon data from `fmicon` packages at runtime makes no network requests. Only the separate MCP server talks to the network, and it runs outside the page.
- **Multiple CDNs.** `cdn.fmicon.dev` (the icon CDN) and `cdn.jsdelivr.net` (the npm package mirror) are different hosts. Allow only the one you use.

## Quick check

Open the browser console with your policy in place. A blocked icon appears as a CSP violation naming the directive and the blocked host, like:

```text
Refused to load the image 'https://cdn.fmicon.dev/png/linear/home.png'
because it violates the following Content Security Policy directive: "img-src 'self'".
```

Add the host to that directive. If an inline SVG icon works, but a CDN `<img>` icon does not, the `img-src` entry is what is missing.

The [README](../README.md) covers the ways to use fmicon described above, including the CDN `<img>` and jsDelivr examples.
