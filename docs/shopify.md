# fmicon in Shopify

There is no Shopify app to install. Every fmicon icon is a plain SVG file, so the cleanest way to use one in a theme is to paste its SVG markup into a Liquid snippet and render that snippet wherever the icon is needed. Inline SVG can follow your theme's text colour with `currentColor`, needs no extra request, and stays crisp at every size.

This guide uses the artwork from [fmicon.dev](https://fmicon.dev/icons), which is the same artwork as the [`fmicon-svg`](https://www.npmjs.com/package/fmicon-svg) package.

## 1. Create an icon snippet

In your theme code, add a new snippet under **Snippets**, for example `snippets/icon-heart.liquid`. Copy the SVG for the icon and style you want from its page on [fmicon.dev](https://fmicon.dev/icons) — `heart` in the `linear` style is `fmicon.dev/icons/linear/heart` — and paste it into the snippet.

Then replace the fixed `width` and `height` with a `size` parameter, and add `class` and `label` parameters so each place that renders the icon can control its size, styling and accessible name:

```liquid
{% comment %}
  Renders the fmicon "heart" icon (linear style).

  Accepts:
  - size: {Number} Width and height in pixels. Default: 24
  - class: {String} Extra CSS classes (optional)
  - label: {String} Accessible name. Omit it for decorative icons (optional)

  Usage:
  {% render 'icon-heart', size: 20, class: 'header__icon' %}
{% endcomment %}
{%- liquid
  assign icon_size = size | default: 24
-%}
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="{{ icon_size }}"
  height="{{ icon_size }}"
  viewBox="0 0 24 24"
  fill="none"
  class="icon icon-heart {{ class }}"
  {% if label %}
    role="img" aria-label="{{ label | escape }}"
  {% else %}
    aria-hidden="true" focusable="false"
  {% endif %}
>
  <path d="M12.62 20.81C12.28 20.93 11.72 20.93 11.38 20.81C8.48 19.82 2 15.69 2 8.68C2 5.59 4.49 3.09 7.56 3.09C9.38 3.09 10.99 3.97 12 5.33C13.01 3.97 14.63 3.09 16.44 3.09C19.51 3.09 22 5.59 22 8.68C22 15.69 15.52 19.82 12.62 20.81Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/>
</svg>
```

Repeat this for each icon you use, naming the snippet after the icon's slug: `icon-shopping-cart.liquid`, `icon-user.liquid`, `icon-search.liquid`, and so on. Keep the snippet name the same as the slug on fmicon.dev so the next person can find the source artwork again.

> Prefer files over copy-paste? Install `fmicon-svg` in any project (`npm install --save-dev fmicon-svg`) and copy each icon from `node_modules/fmicon-svg/icons/<style>/<slug>.svg` into its snippet the same way. Do not upload the SVG to **Assets** and link it with an `<img>` tag if you want to colour it: an image cannot see your theme's CSS, so `currentColor` turns black.

## 2. Render the snippet in a section

Render the snippet from any section, block or layout file with `{% render %}`, passing the parameters you need:

```liquid
<a href="{{ routes.account_url }}" class="header__account-link">
  {% render 'icon-user', size: 20, class: 'header__icon' %}
  <span>{{ 'customer.account.title' | t }}</span>
</a>
```

The visible text names the link, so the icon itself is decorative: leave `label` out and the snippet adds `aria-hidden="true"` for you.

For a one-off icon in the theme editor, paste the SVG markup directly into a **Custom liquid** section instead. Use a snippet as soon as the same icon appears in more than one place, so size and accessibility stay consistent.

## 3. Name meaningful icons

When an icon stands alone — a cart, account or search button with no visible text — name the control, and keep the icon decorative inside it:

```liquid
<a href="{{ routes.cart_url }}" class="header__cart-link" aria-label="{{ 'sections.header.cart' | t }}">
  {% render 'icon-shopping-cart', size: 24, class: 'header__icon' %}
</a>
```

If there is no surrounding link or button to name, pass `label` to the snippet instead, and it renders `role="img"` with that accessible name:

```liquid
{% render 'icon-heart', size: 20, label: 'Favourite' %}
```

Use one approach or the other, not both, or screen readers will announce the name twice. The [accessible icons guide](accessibility.md) covers decorative versus informative icons in more detail.

## 4. Size and colour it with CSS

The line styles (`linear`, `outline`, `bold`, `bulk`, `twotone`, `broken` and `duotone`) are drawn in `currentColor`, so the icon follows the text colour of its parent. Colour it with your theme's CSS and colour-scheme settings like any other text:

```css
.header__icon {
  width: 1.25rem;
  height: 1.25rem;
  vertical-align: -0.2em;
  color: rgb(var(--color-foreground));
}

.header__cart-link:hover .header__icon {
  color: rgb(var(--color-button));
}
```

- The `size` parameter sets the default `width` and `height`. CSS rules like the ones above override them where they apply, so prefer one or the other in a given spot.
- `glass` and `glass-light` use their own gradients and masks, one tuned for dark backgrounds and one for light. `color` icons have their own bright colours. They do not follow the text colour, so leave them as imported and check them against your header and footer backgrounds.
- To change the size in one place, pass a different `size` when rendering, for example `size: 32` in a feature section.

## Keep the icon weight consistent

A storefront looks best when every icon comes from the same style at a small set of sizes:

- Pick one style for interface icons — `linear` or `bold` suit most themes — and use it in the header, footer, product cards and cart alike.
- Stick to two or three sizes, such as 20px in the header and 24px in sections, instead of sizing each icon by eye.
- Do not edit `stroke-width` in individual snippets to make one icon look bolder; switch that icon to the `bold` style instead, so the whole set stays in proportion.
- Keep the icon's slug in the snippet name (`icon-shopping-cart`, not `icon-basket`) so anyone can trace it back to fmicon.dev.

## Licence

The SVG files are MIT licensed. Some icons in the Brands and Payments categories are trademarks of their owners: use them only to point to that product or to show which payment methods you accept, and follow the owner's brand rules. [Payment logos](payment-logos.md) lists the payment marks.
