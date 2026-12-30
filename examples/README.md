# fmicon examples

This folder holds one small example per framework or setup. Each example lists what it demonstrates, what you need to run it, and the install and run commands.

| Example | Framework | Shows | Run |
| --- | --- | --- | --- |
| [Plain HTML](plain-html/index.html) | None | Zero-build SVG icons from the CDN, sized with `width`/`height`, coloured with CSS filters | Open `index.html` in a browser, or `npx serve .` |
| [React](react/README.md) | React + Vite | Named imports, `size`/`color`/`variant`/`title` props, text colour, `aria-label`, swapping icons with state | `npm install && npm run dev` |
| [React + TypeScript](react-typescript/README.md) | React + TypeScript + Vite | Typed icon map (`FMIcon`), `IconVariant` style list, strict `tsconfig.json`, `npm run typecheck` | `cd examples/react-typescript && npm install && npm run dev` |
| [SolidJS](solid/README.md) | SolidJS + Vite | `toSvg()` in a small `Icon` component, sizes/colours/variants/titles, icon-only button, style picker | `cd examples/solid && npm install && npm run dev` |
| [Vue](vue/README.md) | Vue 3 + Vite | Icon components, `size`/`color`/`variant`/`title`, stroke widths, accessible titles | `cd examples/vue && npm install && npm run dev` |
| [Nuxt](nuxt/README.md) | Nuxt 4 + Vue | Vue components from `fmicon-vue`, `size`/`color`/`variant`/`title`, icon-only button, style picker, SSR | `cd examples/nuxt && npm install && npm run dev` |
| [Svelte](svelte/README.md) | Svelte 5 + Vite | `Icon` component with data from `fmicon`, named imports, `size`/`color`/`variant`/`title`, Svelte state | `npm install && npm run dev` |
| [SvelteKit](sveltekit/README.md) | SvelteKit 3 + Vite | `Icon` from `fmicon-svelte` with icon data from `fmicon`, sizes/colours/variants/titles, SSR, style picker | `cd examples/sveltekit && npm install && npm run dev` |
| [Vanilla JS](vanilla/README.md) | Plain JavaScript + Vite | `toSvg()` helper, named imports, text colour, swapping icon/style on click | `npm install && npm run dev` |
| [Tailwind CSS](tailwind/README.md) | React + Vite + Tailwind v4 | `size-*`/`text-*` classes, `group-hover:`, `aria-[current=page]:`, `dark:` mode | `npm install && npm run dev` |
| [Next.js](nextjs/README.md) | Next.js App Router | Server component and client component rendering, `size`/`color`/`variant`/`title`, stroke widths | `cd examples/nextjs && npm install && npm run dev` |
| [Remix](remix/README.md) | Remix 2 + Vite | Icons from `fmicon-react` in a route, server rendering, sizes/colours/variants/titles, style picker | `cd examples/remix && npm install && npm run dev` |
| [Astro](astro/README.md) | Astro | Inline SVG at build time with `toSvg()`, `size`/`color`/`variant`/`title`, stroke widths, titles | `cd examples/astro && npm install && npm run dev` |
| [Qwik](qwik/README.md) | Qwik City | `toSvg()` in a small `Icon` component, sizes/colours/variants/titles, icon-only button, style picker | `cd examples/qwik && npm install && npm run dev` |
| [Angular](angular/README.md) | Angular | Inline SVG in an Angular component via `toSvg()`, variants/sizes/colours, stroke widths, labels | `cd examples/angular && npm install && npm run dev` |
| [React Native](react-native/README.md) | React Native (Expo) | All styles, sizes/colours, stroke widths, screen-reader titles, switching style on press | `cd examples/react-native && npm install && npm start` |
| [Django](django/README.md) | Django templates | Inline SVG from an `{% icon %}` template tag, plus `{% static %}` file setup, at several sizes and styles | `cd examples/django && python manage.py runserver` |
| [HTMX](htmx/README.md) | Node.js + HTMX | Inline SVG in server-rendered HTML and in a swapped fragment, with a small `{{icon}}` helper | `cd examples/htmx && node server.mjs` |

## Prerequisites

Every example except Plain HTML needs [Node.js](https://nodejs.org) and `npm`. Some examples need a newer Node version:

- Angular: Node.js 22.22.3+, 24.15+, or 26+
- Astro: Node.js 22.23.4+
- Next.js: Node.js 20.11+
- React Native: Node.js 22.13+, plus the [Expo Go](https://expo.dev/go) app on your phone

Plain HTML needs only a web browser. You can serve it locally with `npx serve .`.

## How to run an example

From the repository root:

```sh
cd examples/<example>
npm install
npm run dev
```

Replace `<example>` with the folder name from the table above, then open the local URL shown in the terminal. Plain HTML just needs `index.html` opened in a browser.

Each example's folder has its own `README.md` with more detail and build commands.
