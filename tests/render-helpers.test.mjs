import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { escapeAttr, iconBody, toSvg, variants } from "../packages/core/runtime/render.js";

// One icon with every style, each drawn with currentColor and the default stroke width.
const part = (name) => `<path data-v="${name}" d="M1 1h2" stroke="currentColor" stroke-width="1.5"/>`;
const icon = { name: "dash", variants: Object.fromEntries(variants.map((v) => [v, part(v)])) };
const LINE = ["linear", "twotone", "broken", "duotone"];

test("variants lists the ten styles once each, with linear first", () => {
  assert.deepEqual(variants, ["linear", "outline", "bold", "bulk", "twotone", "broken", "glass", "glass-light", "duotone", "color"]);
  assert.equal(new Set(variants).size, variants.length);
});

test("variants matches the IconVariant type that the package ships", () => {
  const dts = readFileSync(new URL("../packages/core/runtime/render.d.ts", import.meta.url), "utf8");
  const union = dts.match(/export type IconVariant =([^;]+);/)[1];
  const names = [...union.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(names, [...variants]);
});

test("escapeAttr turns any value into a string and leaves safe text alone", () => {
  assert.equal(escapeAttr(""), "");
  assert.equal(escapeAttr(0), "0");
  assert.equal(escapeAttr(1.5), "1.5");
  assert.equal(escapeAttr(true), "true");
  assert.equal(escapeAttr(null), "null");
  assert.equal(escapeAttr("#ff0000"), "#ff0000");
  assert.equal(escapeAttr("rgb(0, 0, 0)"), "rgb(0, 0, 0)");
  assert.equal(escapeAttr("it's"), "it's");
});

test("escapeAttr escapes & first, so an existing entity is not decoded", () => {
  assert.equal(escapeAttr("&lt;"), "&amp;lt;");
  assert.equal(escapeAttr('"&"'), "&quot;&amp;&quot;");
});

test("iconBody returns each style's own markup", () => {
  for (const v of variants) assert.equal(iconBody(icon, { variant: v }), part(v), v);
});

test("iconBody applies strokeWidth to every line style and to no other style", () => {
  for (const v of variants) {
    const out = iconBody(icon, { variant: v, strokeWidth: 2 });
    if (LINE.includes(v)) assert.match(out, /stroke-width="2"/, v);
    else assert.equal(out, part(v), v);
  }
});

test("iconBody keeps the default stroke width when strokeWidth is missing, and rejects an invalid one", () => {
  assert.equal(iconBody(icon, { strokeWidth: null }), part("linear"));
  assert.equal(iconBody(icon, { strokeWidth: undefined }), part("linear"));
  assert.match(iconBody(icon, { strokeWidth: 0 }), /stroke-width="0"/);
  assert.throws(() => iconBody(icon, { strokeWidth: '2"' }), /^Error: fmicon: invalid strokeWidth/);
});

test("iconBody replaces every currentColor, in every style", () => {
  const two = { name: "two", variants: { linear: '<path stroke="currentColor"/><path fill="currentColor"/>' } };
  assert.equal(iconBody(two, { color: "red" }), '<path stroke="red"/><path fill="red"/>');
  for (const v of variants) assert.doesNotMatch(iconBody(icon, { variant: v, color: "red" }), /currentColor/, v);
});

test("iconBody leaves currentColor for an empty colour", () => {
  assert.equal(iconBody(icon, { color: "" }), part("linear"));
});

test("iconBody applies colour, stroke width and title together", () => {
  assert.equal(
    iconBody(icon, { color: "#00f", strokeWidth: 1, title: "A & B" }),
    '<title>A &amp; B</title><path data-v="linear" d="M1 1h2" stroke="#00f" stroke-width="1"/>',
  );
});

test("iconBody does not change the icon it is given", () => {
  const before = JSON.stringify(icon);
  iconBody(icon, { color: "red", strokeWidth: 3, title: "x" });
  toSvg(icon, { color: "red", strokeWidth: 3, title: "x", size: 48 });
  assert.equal(JSON.stringify(icon), before);
});

test("iconBody throws for a style that the icon does not have", () => {
  const linearOnly = { name: "one", variants: { linear: part("linear") } };
  assert.throws(() => iconBody(linearOnly, { variant: "bold" }), /"bold" for icon "one"/);
});

test("toSvg writes the attributes in a fixed order with the default size", () => {
  assert.equal(
    toSvg(icon),
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">${part("linear")}</svg>`,
  );
});

test("toSvg takes a size as a string and keeps a size of 0", () => {
  assert.match(toSvg(icon, { size: "1em" }), /width="1em" height="1em"/);
  assert.match(toSvg(icon, { size: 0 }), /width="0" height="0"/);
});

test("toSvg lets attrs override a default attribute and escapes their values", () => {
  const svg = toSvg(icon, { attrs: { fill: "red", "data-x": '"><b>' } });
  assert.match(svg, / fill="red"/);
  assert.doesNotMatch(svg, /fill="none"/);
  assert.match(svg, /data-x="&quot;&gt;&lt;b&gt;"/);
});

test("toSvg writes attrs that are 0 or true, and drops null, undefined and false", () => {
  const svg = toSvg(icon, { attrs: { tabindex: 0, focusable: true, a: null, b: undefined, c: false } });
  assert.match(svg, / tabindex="0"/);
  assert.match(svg, / focusable="true"/);
  assert.doesNotMatch(svg, / (a|b|c)=/);
});

test("toSvg passes the style, colour and stroke width on to the icon body", () => {
  const svg = toSvg(icon, { variant: "broken", color: "teal", strokeWidth: 2 });
  assert.ok(svg.endsWith(`>${part("broken").replace("currentColor", "teal").replace("1.5", "2")}</svg>`));
});
