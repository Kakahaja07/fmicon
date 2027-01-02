# fmicon examples

This folder holds one small example per framework or setup. Each example lists what it demonstrates, which fmicon package it uses, and the exact install and run commands.

All run commands below are copy-pasteable from the repository root.

| Example | Framework | Package used | Shows | Run |
| --- | --- | --- | --- | --- |
| [Plain HTML](plain-html/README.md) | None | SVG files from the fmicon CDN (no package) | Zero-build SVG icons from the CDN, sized with `width`/`height`, coloured with CSS filters | `cd examples/plain-html && npx serve .` |
| [Web Component](web-component/README.md) | None (custom element) | `fmicon` (`<fm-icon>` element, loaded from this repo) | Zero-build `<fm-icon>` element, `name`/`variant`/`size`/`color`/`label` attributes | `npx serve .` then open `/examples/web-component/` |
| [React](react/README.md) | React + Vite | `fmicon-react` | Named imports, `size`/`color`/`variant`/`title` props, text colour, `aria-label`, swapping icons with state | `cd examples/react && npm install && npm run dev` |
| [Preact](preact/README.md) | Preact + Vite | `fmicon-react` (via `preact/compat`) | React icon components on Preact with compat aliases, `size`/`color`/`variant`/`title` props, labelled and decorative icons | `cd examples/preact && npm install && npm run dev` |
| [React + TypeScript](react-typescript/README.md) | React + TypeScript + Vite | `fmicon-react` | Typed icon map (`FMIcon`), `IconVariant` style list, strict `tsconfig.json`, `npm run typecheck` | `cd examples/react-typescript && npm install && npm run dev` |
| [Storybook](storybook/README.md) | Storybook (React + Vite) | `fmicon-react` | Icon catalogue with controls for name/style/size/colour and a labelled gallery grid | `cd examples/storybook && npm install && npm run storybook` |
| [SolidJS](solid/README.md) | SolidJS + Vite | `fmicon` | `toSvg()` in a small `Icon` component, sizes/colours/variants/titles, icon-only button, style picker | `cd examples/solid && npm install && npm run dev` |
| [Vue](vue/README.md) | Vue 3 + Vite | `fmicon-vue` | Icon components, `size`/`color`/`variant`/`title`, stroke widths, accessible titles | `cd examples/vue && npm install && npm run dev` |
| [Nuxt](nuxt/README.md) | Nuxt 4 + Vue | `fmicon-vue` | Vue components, `size`/`color`/`variant`/`title`, icon-only button, style picker, SSR | `cd examples/nuxt && npm install && npm run dev` |
| [Docusaurus](docusaurus/README.md) | Docusaurus | `fmicon-react` | Icons in an MDX docs page and a custom navbar item, light/dark mode | `cd examples/docusaurus && npm install && npm start` |
| [VitePress](vitepress/README.md) | VitePress + Vue | `fmicon-vue` | Icons registered globally in the theme, used in Markdown and on the home page, light/dark mode | `cd examples/vitepress && npm install && npm run dev` | 
| [Svelte](svelte/README.md) | Svelte 5 + Vite | `fmicon` + `fmicon-svelte` | `Icon` component with data from `fmicon`, named imports, `size`/`color`/`variant`/`title`, Svelte state | `cd examples/svelte && npm install && npm run dev` |
| [SvelteKit](sveltekit/README.md) | SvelteKit 3 + Vite | `fmicon` + `fmicon-svelte` | `Icon` from `fmicon-svelte` with icon data from `fmicon`, sizes/colours/variants/titles, SSR, style picker | `cd examples/sveltekit && npm install && npm run dev` |
| [Vanilla JS](vanilla/README.md) | Plain JavaScript + Vite | `fmicon` | `toSvg()` helper, named imports, text colour, swapping icon/style on click | `cd examples/vanilla && npm install && npm run dev` |
| [Tailwind CSS](tailwind/README.md) | React + Vite + Tailwind v4 | `fmicon-react` | `size-*`/`text-*` classes, `group-hover:`, `aria-[current=page]:`, `dark:` mode | `cd examples/tailwind && npm install && npm run dev` |
| [Gatsby](gatsby/README.md) | Gatsby | `fmicon-react` | Icons at several sizes/styles/colours, SSR-safe build verified | `cd examples/gatsby && npm install && npm run develop` |
| [Next.js](nextjs/README.md) | Next.js App Router | `fmicon-react` | Server component and client component rendering, `size`/`color`/`variant`/`title`, stroke widths | `cd examples/nextjs && npm install && npm run dev` |
| [Remix](remix/README.md) | Remix 2 + Vite | `fmicon-react` | Icons in a route, server rendering, sizes/colours/variants/titles, style picker | `cd examples/remix && npm install && npm run dev` |
| [Astro](astro/README.md) | Astro | `fmicon` | Inline SVG at build time with `toSvg()`, `size`/`color`/`variant`/`title`, stroke widths, titles | `cd examples/astro && npm install && npm run dev` |
| [Qwik](qwik/README.md) | Qwik City | `fmicon` | `toSvg()` in a small `Icon` component, sizes/colours/variants/titles, icon-only button, style picker | `cd examples/qwik && npm install && npm run dev` |
| [Angular](angular/README.md) | Angular | `fmicon` | Inline SVG in an Angular component via `toSvg()`, variants/sizes/colours, stroke widths, labels | `cd examples/angular && npm install && npm run dev` |
| [React Native](react-native/README.md) | React Native (Expo) | `fmicon-react-native` | All styles, sizes/colours, stroke widths, screen-reader titles, switching style on press | `cd examples/react-native && npm install && npm start` |
| [Django](django/README.md) | Django templates | Copied SVG files from `fmicon-svg` | Inline SVG from an `{% icon %}` template tag, plus `{% static %}` file setup, at several sizes and styles | `cd examples/django && pip install 'django>=5.0' && python manage.py runserver` |
| [HTMX](htmx/README.md) | Node.js + HTMX | Copied SVG files from `fmicon-svg` | Inline SVG in server-rendered HTML and in a swapped fragment, with a small `{{icon}}` helper | `cd examples/htmx && node server.mjs` |

## Prerequisites

Most examples need [Node.js](https://nodejs.org) and `npm`. Some examples need a newer Node version:

- Angular: Node.js 22.22.3+, 24.15+, or 26+
- Astro: Node.js 22.23.4+
- Next.js: Node.js 20.11+
- React Native: Node.js 22.13+, plus the [Expo Go](https://expo.dev/go) app on your phone

The exceptions are:

- Plain HTML and Web Component need only a web browser (Web Component also needs network access, as the element loads icons from the CDN). The `npx serve .` command above serves it locally; you can also open `examples/plain-html/index.html` directly in a browser.
- Django needs Python and Django 5 or newer, which the run command above installs with `pip`.
- HTMX needs only Node.js. It has no dependencies to install, but the browser needs network access to load the HTMX library from its CDN.

## How to run an example

Copy the run command for the example you want from the table above and paste it into a terminal at the repository root, then open the local URL shown in the terminal.

Each example's folder has its own `README.md` with more detail and build commands.
