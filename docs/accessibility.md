# Accessible icons

An icon either adds meaning that isn't written anywhere else, or it decorates text that already says the same thing. Screen readers should hear the first kind and skip the second. fmicon does the right thing for decorative icons by default, so you only need to act when an icon carries meaning on its own.

## Decorative icons: do nothing

With no name, every fmicon component and `toSvg` output gets `aria-hidden="true"`, so screen readers skip it.

```jsx
import { Trash } from "fmicon-react";

// The button already says "Delete", so the icon is decoration.
<button>
  <Trash size={20} />
  Delete
</button>
```

## Icons that carry meaning: give them a name

When the icon is the only thing that says something, like a warning sign next to a field, give it a name with `title`:

```jsx
import { Warning2 } from "fmicon-react";

<Warning2 title="Warning" color="#b42318" />
```

`title` adds `role="img"` and a `<title>` element inside the `<svg>`, which screen readers read as the icon's name. Browsers also show it as a tooltip on hover. If you don't want the tooltip, pass `aria-label="Warning"` instead: the icon still gets `role="img"` and loses `aria-hidden`, but has no `<title>`. `aria-labelledby` works the same way.

The same props work in every package:

| Package | Name an icon |
|---|---|
| `fmicon-react` | `<Warning2 title="Warning" />` or `aria-label="Warning"` |
| `fmicon-vue` | `<Warning2 title="Warning" />` or `aria-label="Warning"` |
| `fmicon-svelte` | `<Icon icon={warning2} title="Warning" />` or `aria-label="Warning"` |
| `fmicon-react-native` | `<Warning2 title="Warning" />` sets `accessible`, `accessibilityRole="image"` and `accessibilityLabel` |
| `fmicon` (`toSvg`) | `toSvg(warning2, { title: "Warning" })` |
| An `<img>` from the CDN | `alt="Warning"`, or `alt=""` for decoration |

## Icon-only buttons: name the button, not the icon

A button with only an icon in it needs a name of its own, or a screen reader announces just "button". Put the name on the button and leave the icon decorative, so the name is read once:

```jsx
import { CloseCircle } from "fmicon-react";

<button type="button" aria-label="Close dialog" onClick={onClose}>
  <CloseCircle size={20} />
</button>
```

Text that only screen readers see does the same job, if your CSS has a class for it:

```jsx
<button type="button" onClick={onClose}>
  <CloseCircle size={20} />
  <span className="sr-only">Close dialog</span>
</button>
```

The same goes for links: `<a href="/settings" aria-label="Settings"><Setting2 /></a>`.

Name the action, not the picture: "Close dialog" rather than "X", and "Delete message" rather than "Trash".

## Colour and size

- An icon that carries meaning should stand out from its background by a contrast ratio of at least 3:1, as WCAG asks for graphics ([success criterion 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)). Line styles follow the text colour, so they pass wherever your text does. Glass and color icons keep their own colours, so check them against your background.
- Don't let colour alone carry the meaning. A red and a green icon look the same to many people, so use different icons, like `TickCircle` and `CloseCircle`, or add text.
- Make the button around an icon at least 24 by 24 pixels, so it's easy to tap ([success criterion 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)). The icon itself can be smaller, with padding around it.

## Check it

- Turn on your screen reader (VoiceOver on a Mac or iPhone, NVDA or Narrator on Windows, TalkBack on Android) and move through the page. Each icon-only button should be read with its name, and decorative icons shouldn't be read at all.
- In the browser's developer tools, the accessibility pane shows the name of each element.
