---
layout: home

hero:
  name: fmicon with VitePress
  text: Icons in your docs
  tagline: fmicon-vue components registered globally in the theme, usable in any Markdown page.
  actions:
    - theme: brand
      text: Read the guide
      link: /guide

features:
  - title: In Markdown
    details: Drop <FmHome /> straight into a page — no import needed, the theme registers it globally.
  - title: Light and dark
    details: Icons inherit the text colour, so they stay visible when the reader switches theme.
  - title: Every style
    details: Switch variant, size and colour per icon, right where you use it.
---

<div class="icon-row">
  <FmHome :size="32" title="Home" />
  <FmHeart :size="32" variant="bold" color="#e5484d" title="Favourite" />
  <FmSearch :size="32" title="Search" />
  <FmNotification :size="32" title="Notifications" />
  <FmSetting :size="32" title="Settings" />
  <FmStar :size="32" variant="bulk" color="#f59e0b" title="Star" />
</div>
