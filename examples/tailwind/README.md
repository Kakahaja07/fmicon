# Tailwind CSS example

A small page that styles `fmicon-react` icons with [Tailwind CSS](https://tailwindcss.com) v4, built with [Vite](https://vite.dev).

## What it shows

- Sizing icons with classes like `size-6`. A size class wins over the `width` and `height` that the component sets
- Colouring icons with text colour classes like `text-rose-600`, since icons draw with `currentColor`
- Hover and selected states with `group-hover:` and `aria-[current=page]:`, including a switch to the bold style
- Dark mode with `dark:` classes, which follow your system setting

## How to run

From this folder:

```bash
npm install
npm run dev
```

Then open the address Vite prints, usually http://localhost:5173.

To build the page into `dist/` and look at the result:

```bash
npm run build
npm run preview
```

## The code

- `src/App.jsx` has the icons and the Tailwind classes
- `src/style.css` loads Tailwind
- `vite.config.js` adds the Tailwind and React plugins

Glass and color icons keep their own colours, so text colour classes don't change them. On dark backgrounds use the glass style, and on light ones glass-light.
