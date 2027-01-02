# fmicon + Docusaurus example

A minimal [Docusaurus](https://docusaurus.io/) site using `fmicon-react`
icons in an MDX docs page and in a custom navbar item.

## How it works

- **MDX** — `docs/intro.mdx` imports icons from `fmicon-react` and uses
  them inline and in a row, at several sizes and styles.
- **Navbar** — `src/components/FmNavbarIcon.js` renders a `Heart` icon and
  is registered as the `custom-fmicon` navbar item type in
  `src/theme/NavbarItem/ComponentTypes.js`; `docusaurus.config.js` adds it
  to the navbar.
- **Dark mode** — icons without an explicit `color` inherit the text
  colour, so toggling Docusaurus dark mode keeps them visible; accent
  colours are set only where wanted.

## Run it

```bash
npm install
npm start        # dev server on http://localhost:3000
npm run build    # static build into build/
npm run serve    # preview the production build
```

## Layout

- `docusaurus.config.js` — site config, navbar (incl. the custom item)
- `docs/intro.mdx` — guide page with MDX icons
- `src/pages/index.js` — home page
- `src/components/FmNavbarIcon.js` — navbar icon component
- `src/theme/NavbarItem/ComponentTypes.js` — registers the navbar item type
- `src/css/custom.css` — icon alignment helpers
