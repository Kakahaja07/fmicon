# fmicon – React Native Example

A small [Expo](https://expo.dev) app demonstrating `fmicon-react-native` with `react-native-svg`.

## Getting started

You need [Node.js](https://nodejs.org) 22.13 or newer, and the [Expo Go](https://expo.dev/go) app on your phone. From the root of the repository, run:

```sh
cd examples/react-native
npm install
npm start
```

Connect the phone to the same Wi-Fi as your computer, then scan the QR code in the terminal: with Expo Go on Android, or with the Camera app on an iPhone. If the phone can't connect, run `npm start -- --tunnel`.

With an emulator, press `a` for Android or `i` for iOS in the terminal instead.

## What it demonstrates

- Rendering icons in all the styles
- Changing icon sizes and colours
- Adjusting stroke widths for line icons
- Adding icon titles for screen readers
- Switching an icon's style when a button is pressed

## Importing icons

The example imports each icon from its own file:

```js
import { Home } from 'fmicon-react-native/icons/home'
```

`import { Home } from 'fmicon-react-native'` works too, but Metro, the bundler in Expo and React Native, then puts every icon in your app. In a test with one icon, the JavaScript bundle was 19 MB that way and 1 MB with the import above.

## Screen readers

Give a standalone icon a label when it conveys information on its own:

```jsx
<Home accessible accessibilityRole="image" accessibilityLabel="Home" testID="home-icon" />
```

If a button already says “Home”, keep its icon decorative so the label is read once:

```jsx
<Home accessible={false} importantForAccessibility="no-hide-descendants" />
```

These props go to the root `SvgXml`. Explicit props override the defaults set by `title`.

[React Native documentation](https://fmicon.dev/docs/react-native) · [Browse icons](https://fmicon.dev/icons)
