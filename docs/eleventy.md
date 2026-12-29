# fmicon in Eleventy

Eleventy has no components, so the easiest way to use fmicon is a shortcode. It turns `{% icon "home" %}` into an inline `<svg>` when the site is built. Nothing runs in the browser, and the page gets only the icons it uses.

This guide was checked with Eleventy 3.2 and fmicon 1.4.1, in Nunjucks, Liquid and Markdown pages.

## 1. Install

```bash
npm install fmicon
```

The [`fmicon`](https://www.npmjs.com/package/fmicon) package has every icon as data, plus `toSvg`, which turns an icon into an SVG string.

## 2. Add the shortcode

Add this to `eleventy.config.js`. It uses ES modules, so your `package.json` needs `"type": "module"`. If you use `.eleventy.js` with `require`, the same code works with `await import("fmicon")` inside an async config function.

```js
import { toSvg } from "fmicon";
import { icons } from "fmicon/all";

const byName = new Map(icons.map((icon) => [icon.name, icon]));

export default function (eleventyConfig) {
  eleventyConfig.addShortcode("icon", (name, size = 24, variant = "linear", label = "") => {
    const icon = byName.get(name);
    if (!icon) throw new Error(`fmicon: there is no icon named "${name}"`);
    return toSvg(icon, { size, variant, title: label || undefined, attrs: { class: "icon" } });
  });
}
```

- `fmicon/all` loads every icon so the shortcode can find one by its name. It only runs at build time, so it adds nothing to your pages.
- A wrong name stops the build with a clear error, so a typo can't ship as an empty space.

## 3. Use it

The name is the icon's slug, the last part of its address on [fmicon.dev](https://fmicon.dev/icons): `fmicon.dev/icons/linear/arrow-circle-right` is `arrow-circle-right`. Then come the size, the style and an optional label, in that order.

```njk
{% icon "home" %}
{% icon "heart", 32 %}
{% icon "heart", 32, "bold" %}
{% icon "home", 24, "linear", "Home" %}
```

The same lines work in Nunjucks (`.njk`), Liquid (`.liquid`) and Markdown (`.md`) pages, because Eleventy runs Markdown through Liquid by default.

The styles are `linear` (the default), `outline`, `bold`, `bulk`, `twotone`, `broken`, `duotone`, `glass`, `glass-light` and `color`.

## Size and colour

- The size sets `width` and `height` on the `<svg>`. A CSS `width` and `height` on `.icon` win over it.
- Icons are drawn in `currentColor`, so they take the text colour around them. Set `color` on the icon or its parent:

```css
.icon {
  color: #1265ec;
  vertical-align: middle;
}
```

- The `glass`, `glass-light` and `color` styles carry their own colours, so `color` doesn't change them.
- To change the line width of the line styles (`linear`, `twotone`, `broken` and `duotone`), pass `strokeWidth` to `toSvg`, for example `strokeWidth: 2`.

## Accessibility

- With no label, the icon is decorative: the `<svg>` has `aria-hidden="true"`, and screen readers skip it. Use this when text next to the icon already says what it means, as in `{% icon "home" %} Home`.
- With a label, the `<svg>` gets `role="img"` and a `<title>`, so screen readers say the label. Use it when the icon stands alone, such as a button with no text:

```njk
<button type="button">{% icon "heart", 24, "linear", "Add to favourites" %}</button>
```

The label is escaped, so characters like `&` and `<` are safe. [Accessibility](accessibility.md) has more on when an icon needs a name.

## What you get

`{% icon "home", 24, "linear", "Home" %}` builds to:

```html
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" role="img" class="icon"><title>Home</title><path d="M12 18V15" stroke-width="1.5" … stroke="currentColor"/>…</svg>
```
