# Questions about fmicon

Short answers, with links to more.

## Using fmicon

**Is it free?**
Yes. Every icon is free for personal and commercial work, including apps and products you sell. You don't need to sign up or pay.

**What licence is it under?**
The [MIT licence](../LICENSE). It lets you use, change and share the icons and the code.

**Do I have to give credit?**
Not in your app or website. If you share the icon files themselves, for example in your own icon pack, keep the [LICENSE](../LICENSE) and [NOTICE.md](../NOTICE.md) files with them.

**Can I use the brand and payment logos?**
Yes, but they are trademarks of their owners. The MIT licence covers the files, not the marks. Use a logo only to point to that product or to show which payment methods you accept, and follow the owner's brand rules. See [Licence](../README.md#licence) in the README.

**Which frameworks does it work with?**
There are packages for React (`fmicon-react`), React Native (`fmicon-react-native`), Vue (`fmicon-vue`), Svelte (`fmicon-svelte`) and plain JavaScript (`fmicon`), plus raw SVG files (`fmicon-svg`). For Angular, Flutter and anything else, copy the code from an icon's page on [fmicon.dev](https://fmicon.dev), or link the SVG from the CDN. See [Packages](../README.md#packages) and the [docs](https://fmicon.dev/docs).

**Does it work with server-side rendering?**
Yes. The components render a plain `<svg>` with no effects and no browser APIs, so they work with server rendering in Next.js, Nuxt, SvelteKit and Astro. In React, the components don't use hooks, so they also render in React Server Components.

**Will it make my bundle big?**
No, as long as you import icons by name, like `import { Home, Heart } from "fmicon-react"`. Bundlers keep only the icons you import. Each icon adds about 2 KB gzipped, in every style. Importing everything, with `fmicon/all` or by looking icons up by a name known only at runtime, adds the whole set.

**How do I change the size or colour?**
Pass `size` and `color`, like `<Home size={32} color="#1265ec" />`. With no `color`, an icon takes the text colour of the element around it, so CSS and Tailwind classes like `text-blue-600` colour it too. The line styles also take `strokeWidth`. See [Options](../README.md#options).

**How do I pick a style?**
Pass `variant`, like `variant="bold"`. There are 9 styles: linear (the default), outline, bold, bulk, twotone, broken, glass, duotone and color, plus glass-light for glass icons on light backgrounds. See [The 9 styles](../README.md#the-9-styles). The [icon styles glossary](styles-glossary.md) compares all 9 styles side by side.

**Why doesn't `color` change a glass or color icon?**
Those styles have their own colours by design. Use the other styles when an icon should follow your theme.

**How do I make an icon accessible?**
Icons are hidden from screen readers unless you give them a name. When an icon means something on its own, pass `title` or `aria-label`. For a button with only an icon in it, put `aria-label` on the button instead.

**Can my coding agent use it?**
Yes. The hosted [MCP server](https://fmicon.dev/mcp) lets Claude Code, Cursor, VS Code and other agents search the icons and write the code. It needs no account or API key.

## Helping out

**Can I ask for a new icon?**
Yes. [Ask for an icon](https://github.com/Kakahaja07/fmicon/issues/new/choose) with the "Ask for an icon" form, and say where you'd use it.

**Can I draw an icon myself and send it in?**
The icons are drawn in the maker's own design files, which aren't in this repository, so new icons come in through requests. Ask for the icon, and link a picture of what you have in mind.

**I found a mistake. How do I report it?**
[Report a problem](https://github.com/Kakahaja07/fmicon/issues/new/choose) with the icon's name and style, or the package and its version. A screenshot helps.

**How do I send a fix to the code or the docs?**
The [contributing guide](../CONTRIBUTING.md) shows how to run the site, which commands to run, and how to send a pull request.
