import assert from "node:assert/strict";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createSSRApp, h } from "vue";
import { renderToString } from "vue/server-renderer";
import { compile } from "svelte/compiler";
import { render as renderSvelte } from "svelte/server";
import { home } from "fmicon/icons/home";

// Runtime tests for the framework packages, run on the hand-written code in packages/<pkg>/runtime.
// npm run packages copies core/runtime/render.js next to each package's runtime, so point
// "./render.js" there, and stand in for react-native-svg, which only runs inside React Native.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "./render.js" && /\/packages\/[\w-]+\/runtime\//.test(context.parentURL ?? "")) {
      return { url: new URL("../packages/core/runtime/render.js", import.meta.url).href, shortCircuit: true };
    }
    if (specifier === "react-native-svg") {
      const stub = "export function SvgXml() { return null; }";
      return { url: `data:text/javascript,${encodeURIComponent(stub)}`, shortCircuit: true };
    }
    return next(specifier, context);
  },
});

const { createIcon: createReactIcon } = await import("../packages/react/runtime/create-icon.js");
const { createIcon: createNativeIcon } = await import("../packages/react-native/runtime/create-icon.js");
const { createIcon: createVueIcon } = await import("../packages/vue/runtime/create-icon.js");

// Compile Icon.svelte for the server into node_modules, where it can import svelte and fmicon.
const svelteSource = readFileSync(new URL("../packages/svelte/runtime/Icon.svelte", import.meta.url), "utf8");
const compiled = compile(svelteSource, { filename: "Icon.svelte", generate: "server" });
const cache = new URL("../node_modules/.cache/fmicon-tests/", import.meta.url);
mkdirSync(cache, { recursive: true });
writeFileSync(new URL("Icon.svelte.js", cache), compiled.js.code);
const { default: SvelteIcon } = await import(new URL("Icon.svelte.js", cache).href);

const ReactHome = createReactIcon("Home", home);
const NativeHome = createNativeIcon("Home", home);
const VueHome = createVueIcon("Home", home);

const react = (props = {}) => renderToStaticMarkup(createElement(ReactHome, props));
const vue = (props = {}) => renderToString(createSSRApp({ render: () => h(VueHome, props) }));
const svelte = (props = {}) => renderSvelte(SvelteIcon, { props: { icon: home, ...props } }).body;

// The three web packages render the same <svg>, so they share these checks.
const web = [
  ["fmicon-react", react],
  ["fmicon-vue", vue],
  ["fmicon-svelte", svelte],
];

/** The attributes of the root <svg>, and the markup inside it, without Svelte's hydration comments. */
function parse(markup) {
  const svg = /<svg\b([^>]*)>([\s\S]*)<\/svg>/.exec(markup);
  assert.ok(svg, `no <svg> in ${markup.slice(0, 80)}`);
  const attrs = Object.fromEntries([...svg[1].matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
  return { attrs, body: svg[2].replace(/<!--[\s\S]*?-->/g, "") };
}

for (const [name, render] of web) {
  test(`${name}: renders a linear 24 px icon hidden from screen readers by default`, async () => {
    const { attrs, body } = parse(await render());
    assert.equal(attrs.width, "24");
    assert.equal(attrs.height, "24");
    assert.equal(attrs.viewBox, "0 0 24 24");
    assert.equal(attrs["aria-hidden"], "true");
    assert.equal(attrs.role, undefined);
    assert.equal(body, home.variants.linear);
  });

  test(`${name}: applies size, variant, color and strokeWidth`, async () => {
    assert.equal(parse(await render({ size: 32 })).attrs.width, "32");
    assert.equal(parse(await render({ variant: "bold" })).body, home.variants.bold);
    assert.equal(parse(await render({ variant: "color" })).body, home.variants.color);

    const colored = parse(await render({ color: "#1265ec" })).body;
    assert.match(colored, /#1265ec/);
    assert.doesNotMatch(colored, /currentColor/);

    const thin = parse(await render({ strokeWidth: 1 })).body;
    assert.match(thin, /stroke-width="1"/);
    assert.doesNotMatch(thin, /stroke-width="1\.5"/);
  });

  test(`${name}: a title or aria-label names the icon`, async () => {
    const titled = parse(await render({ title: "Home" }));
    assert.equal(titled.attrs.role, "img");
    assert.equal(titled.attrs["aria-hidden"], undefined);
    assert.match(titled.body, /^<title>Home<\/title>/);

    const labelled = parse(await render({ "aria-label": "Home" }));
    assert.equal(labelled.attrs.role, "img");
    assert.equal(labelled.attrs["aria-label"], "Home");
    assert.equal(labelled.attrs["aria-hidden"], undefined);
    assert.doesNotMatch(labelled.body, /<title>/);
  });

  test(`${name}: passes other attributes to the <svg>`, async () => {
    const { attrs } = parse(await render({ class: "icon", "data-test": "home" }));
    assert.equal(attrs.class, "icon");
    assert.equal(attrs["data-test"], "home");
  });
}

test("fmicon-react: forwards the ref to the <svg>", () => {
  const ref = () => {};
  const element = ReactHome.render({}, ref);
  assert.equal(element.type, "svg");
  assert.equal(element.props.ref, ref);
  assert.equal(ReactHome.displayName, "Home");
});

// React Native renders through SvgXml, so check the props it gets.
test("fmicon-react-native: passes toSvg markup and size to SvgXml, black by default", () => {
  const element = NativeHome.render({}, null);
  assert.equal(element.type.name, "SvgXml");
  assert.equal(element.props.width, 24);
  assert.equal(element.props.height, 24);
  const { attrs, body } = parse(element.props.xml);
  assert.equal(attrs.width, "24");
  assert.match(body, /stroke="black"/);
  assert.doesNotMatch(body, /currentColor/);
  assert.equal(element.props.accessible, undefined);
});

test("fmicon-react-native: applies size, variant, color and strokeWidth", () => {
  const { props } = NativeHome.render({ size: 32, variant: "linear", color: "#1265ec", strokeWidth: 2 }, null);
  assert.equal(props.width, 32);
  const { attrs, body } = parse(props.xml);
  assert.equal(attrs.width, "32");
  assert.match(body, /stroke="#1265ec"/);
  assert.match(body, /stroke-width="2"/);
  assert.equal(parse(NativeHome.render({ variant: "bold" }, null).props.xml).body, home.variants.bold.replace(/currentColor/g, "black"));
});

test("fmicon-react-native: a title becomes the accessibility label", () => {
  const { props } = NativeHome.render({ title: "Home" }, null);
  assert.equal(props.accessible, true);
  assert.equal(props.accessibilityRole, "image");
  assert.equal(props.accessibilityLabel, "Home");
});

test("fmicon-react-native: explicit accessibility props override title defaults on SvgXml", () => {
  const { props } = NativeHome.render({
    title: "Home",
    accessibilityLabel: "Go home",
    accessibilityRole: "button",
    testID: "home-icon",
  }, null);
  assert.equal(props.accessibilityLabel, "Go home");
  assert.equal(props.accessibilityRole, "button");
  assert.equal(props.testID, "home-icon");
});

test("fmicon-react-native: a decorative icon can opt out of accessibility", () => {
  const { props } = NativeHome.render({
    title: "Home",
    accessible: false,
    importantForAccessibility: "no-hide-descendants",
  }, null);
  assert.equal(props.accessible, false);
  assert.equal(props.importantForAccessibility, "no-hide-descendants");
});
