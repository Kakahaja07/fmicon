# Accessible icons

An icon either adds meaning that isn't written anywhere else, or it decorates text that already says the same thing. Screen readers should hear the first kind and skip the second. fmicon does the right thing for decorative icons by default, so you only need to act when an icon carries meaning on its own.

## The three cases

| Case | Example | What to do |
|---|---|---|
| Icon + visible text | A trash icon next to the word "Delete" | Nothing. With no name, the icon gets `aria-hidden="true"` and screen readers skip it. |
| Standalone informative icon | A warning sign with no text next to it | Give the icon a name with `title` (or `aria-label` in React, Vue and Svelte). It gets `role="img"` and is read as an image with that name. |
| Icon-only button or link | A close (×) button with no visible text | Name the button or link with `aria-label`, and leave the icon unnamed so it stays hidden. The name is then read once, as the button's name. |

The examples below cover all three cases in React, Vue, Svelte and plain SVG. They use the actual props each package accepts: `size`, `variant`, `color`, `strokeWidth` and `title`, plus `aria-label` and `aria-labelledby`, which the React, Vue and Svelte components pass through to the `<svg>`.

## React

```jsx
import { CloseCircle, Trash, Warning2 } from "fmicon-react";

// 1. Icon + visible text: the icon is decorative, so give it no name.
<button type="button">
  <Trash size={20} />
  Delete
</button>

// 2. Standalone informative icon: name the icon itself.
<Warning2 title="Warning" color="#b42318" />

// 3. Icon-only button: name the button, not the icon.
<button type="button" aria-label="Close dialog">
  <CloseCircle size={20} />
</button>
```

## Vue

```vue
<script setup>
import { CloseCircle, Trash, Warning2 } from "fmicon-vue";
</script>

<template>
  <!-- 1. Icon + visible text: the icon is decorative, so give it no name. -->
  <button type="button">
    <Trash :size="20" />
    Delete
  </button>

  <!-- 2. Standalone informative icon: name the icon itself. -->
  <Warning2 title="Warning" color="#b42318" />

  <!-- 3. Icon-only button: name the button, not the icon. -->
  <button type="button" aria-label="Close dialog">
    <CloseCircle :size="20" />
  </button>
</template>
```

## Svelte

In Svelte the icon data comes from `fmicon` and the component from `fmicon-svelte`:

```svelte
<script>
  import { Icon } from "fmicon-svelte";
  import { closeCircle, trash, warning2 } from "fmicon";
</script>

<!-- 1. Icon + visible text: the icon is decorative, so give it no name. -->
<button type="button">
  <Icon icon={trash} size={20} />
  Delete
</button>

<!-- 2. Standalone informative icon: name the icon itself. -->
<Icon icon={warning2} title="Warning" color="#b42318" />

<!-- 3. Icon-only button: name the button, not the icon. -->
<button type="button" aria-label="Close dialog">
  <Icon icon={closeCircle} size={20} />
</button>
```

## Plain SVG

With `toSvg` from the `fmicon` package, the same rule applies: no `title` means decorative, and `title` means informative.

```js
import { closeCircle, toSvg, trash, warning2 } from "fmicon";

// 1. Icon + visible text: no title, so the SVG gets aria-hidden="true".
deleteButton.innerHTML = `${toSvg(trash, { size: 20 })} Delete`;

// 2. Standalone informative icon: title adds role="img" and a <title> element.
warningSlot.innerHTML = toSvg(warning2, { title: "Warning", color: "#b42318" });

// 3. Icon-only button: name the button in your HTML, keep the icon unnamed.
// <button type="button" aria-label="Close dialog" id="close-button"></button>
document.querySelector("#close-button").innerHTML = toSvg(closeCircle, { size: 20 });
```

If you paste an SVG file's markup directly into HTML instead, add the attributes yourself:

```html
<!-- Decorative: hide it from screen readers and keep it out of the tab order. -->
<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24"><!-- icon paths --></svg>

<!-- Informative: give it a role and a name. -->
<svg role="img" aria-label="Warning" viewBox="0 0 24 24"><!-- icon paths --></svg>
```

An `<img>` pointing at an icon file follows the usual image rule: `alt="Warning"` when it carries meaning, and `alt=""` when it is decoration.

## `title` or `aria-label`?

`title` adds `role="img"` and a `<title>` element inside the `<svg>`, which screen readers read as the icon's name. Browsers also show it as a tooltip on hover. If you don't want the tooltip, pass `aria-label="Warning"` instead in React, Vue or Svelte: the icon still gets `role="img"` and loses `aria-hidden`, but has no `<title>`. `aria-labelledby` works the same way when the name already exists as text elsewhere on the page.

In React Native, `title` sets `accessible`, `accessibilityRole="image"` and `accessibilityLabel` on the icon.

Don't name a decorative icon "just in case": a button that reads "Trash, Delete" or an icon announced next to the same word in text is noise for screen reader users. And don't use both `title` and `aria-label` on the same icon; one name is enough.

## Icon-only buttons and links

A button with only an icon in it needs a name of its own, or a screen reader announces just "button". Put the name on the button and leave the icon decorative, so the name is read once, as in the examples above.

Text that only screen readers see does the same job, if your CSS has a class for it:

```jsx
<button type="button">
  <CloseCircle size={20} />
  <span className="sr-only">Close dialog</span>
</button>
```

The same goes for links: `<a href="/settings" aria-label="Settings"><Setting2 /></a>` in React, and the equivalent in Vue and Svelte.

Name the action, not the picture: "Close dialog" rather than "X", and "Delete message" rather than "Trash".

## Colour and size

- An icon that carries meaning should stand out from its background by a contrast ratio of at least 3:1, as WCAG asks for graphics ([success criterion 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)). Line styles follow the text colour, so they pass wherever your text does. Glass and color icons keep their own colours, so check them against your background.
- Don't let colour alone carry the meaning. A red and a green icon look the same to many people, so use different icons, like `TickCircle` and `CloseCircle`, or add text.
- Make the button around an icon at least 24 by 24 pixels, so it's easy to tap ([success criterion 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). The icon itself can be smaller, with padding around it.

## Check it

- Turn on your screen reader (VoiceOver on a Mac or iPhone, NVDA or Narrator on Windows, TalkBack on Android) and move through the page. Each icon-only button should be read with its name, standalone informative icons should be read with theirs, and decorative icons shouldn't be read at all.
- In the browser's developer tools, the accessibility pane shows the name of each element. A decorative icon should not appear in the accessibility tree at all.
