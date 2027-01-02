# Guide

Icons are registered globally in `docs/.vitepress/theme/index.js`, so any
Markdown page can use them inline: <FmHome title="Home" /> home,
<FmSearch title="Search" /> search, <FmSetting title="Settings" /> settings.

## Sizes and styles

<div class="icon-row">
  <FmHeart :size="16" />
  <FmHeart :size="24" />
  <FmHeart :size="32" variant="outline" />
  <FmHeart :size="48" variant="bold" color="#e5484d" />
  <FmStar :size="48" variant="bulk" color="#f59e0b" />
</div>

```md
<FmHeart :size="32" variant="outline" />
<FmHeart :size="48" variant="bold" color="#e5484d" />
```

## Dark mode

No `color` prop means the icon takes the surrounding text colour, so it
follows the VitePress theme automatically. Try the appearance toggle in the
nav bar — the icons above stay visible in both modes. Only set `color` for
accents that work on light and dark backgrounds.

## Adding another icon

Import it in the theme by the PascalCase of its slug and register it:

```js
import { ArrowCircleRight } from "fmicon-vue";

app.component("FmArrowCircleRight", ArrowCircleRight);
```

Then use `<FmArrowCircleRight />` in Markdown. Only registered icons are
bundled.
