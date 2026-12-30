# fmicon in HTML email

Email clients are much stricter than browsers. Most of them remove inline `<svg>` markup, scripts and external styles, so fmicon components and `toSvg` output do not work in an email. Use a hosted image instead.

## Which format to use

| Format | Works in HTML email? | Notes |
|---|---|---|
| Inline `<svg>` from `fmicon-react`, `fmicon-vue`, `toSvg`, etc. | No | Gmail, Outlook and many other clients strip `<svg>` from the message body |
| `<img src="https://.../icon.svg">` | Sometimes | Gmail and Apple Mail show SVG images, but Outlook for Windows does not. Good as a fallback, not as the only choice |
| `<img src="https://.../icon.png">` | Yes | The safest choice. Works in Gmail, Outlook, Apple Mail, Yahoo and others |
| `<picture>` with WebP or AVIF | Partly | Outlook does not support WebP or AVIF, so you still need a PNG fallback |
| Icon fonts or CSS `background-image` | No | Email clients block web fonts and strip most CSS |

**Use a PNG for email.** fmicon has a 256 × 256 PNG of every icon in every style on its CDN:

```text
https://cdn.fmicon.dev/png/<style>/<slug>.png
```

Here `<slug>` is the last part of the icon's page address and `<style>` is one of the 9 styles, or `glass-light` for glass icons on light backgrounds. For example, the bold home icon is:

```text
https://cdn.fmicon.dev/png/bold/home.png
```

Find the slug and style on [fmicon.dev/icons](https://fmicon.dev/icons), or open the icon's page and download it as PNG.

## A copy-paste snippet

```html
<!-- Decorative icon next to text: alt="" so screen readers skip it -->
<td style="width:40px;vertical-align:middle;padding-right:8px;">
  <img src="https://cdn.fmicon.dev/png/bold/home.png"
       width="24" height="24" alt=""
       style="display:block;border:0;outline:none;text-decoration:none;">
</td>
<td style="font:16px/24px Arial,sans-serif;color:#1b1b1f;vertical-align:middle;">
  Go to dashboard
</td>
```

```html
<!-- Icon that carries meaning on its own: give it alt text -->
<img src="https://cdn.fmicon.dev/png/linear/heart.png"
     width="24" height="24" alt="Saved"
     style="display:block;border:0;outline:none;text-decoration:none;">
```

Rules that keep icons looking right in email clients:

- **Set both `width` and `height`.** Outlook ignores many CSS sizes. Without the attributes, a 256 px PNG displays at 256 px.
- **Add `style="display:block;border:0;"`.** It removes the gap some clients add under images and the border older Outlook versions draw around linked images.
- **Give every image a purpose.** Use `alt=""` for decoration, or a short `alt` such as `Saved` when the icon is the only text. Do not leave `alt` out: some screen readers then read the file address.
- **Keep the image hosted.** Do not attach icons or embed them as `data:` URLs; Gmail and Outlook block `data:` images. If you prefer your own host, download the PNG from the icon page and serve it from your domain.
- **Use a full `https://` address.** Relative links do not resolve in email.
- **Do not rely on `color` or `variant`.** An image cannot follow the page's text colour or CSS classes. Pick the style and colour when you download the PNG. The PNGs on the CDN are drawn in near-black, so the `glass` and `color` styles are the right pick for a coloured icon, and the line styles are the right pick for a neutral one.
- **Dark mode.** PNGs keep the same colours in light and dark mode. The `glass` and `color` styles read well on both; a near-black line icon can disappear on a dark background, so add a light background behind it or use a colour style.

## Other ways to get the PNG

- **From the icon page.** Open the icon on [fmicon.dev/icons](https://fmicon.dev/icons), switch to the style you want and choose the PNG download. Upload that file to your own host and link it.
- **From the package.** The [`fmicon-svg`](https://www.npmjs.com/package/fmicon-svg) package contains every icon as an SVG file, not as PNG. Convert the SVG to PNG in your build if you need a custom size or colour, for example with `@resvg/resvg-js`.
- **The CDN is a convenience, not a guarantee.** For production campaigns, download the PNG and host it on your own domain so an outgoing email never depends on a third-party server.

## Not sure which icon to use?

The [fmicon FAQ](faq.md) answers licence questions, and the [README](../README.md#packages) lists every package. The homepage [fmicon.dev](https://fmicon.dev) lets you search all 1,021 icons and copy the HTML for any icon.
