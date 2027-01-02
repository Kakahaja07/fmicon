import assert from "node:assert/strict";
import { test } from "node:test";
import { escapeAttr, iconBody, toSvg } from "../packages/core/runtime/render.js";

const path = '<path d="M1 1h2" stroke="currentColor" stroke-width="1.5"/>';
const icon = { name: "dash", variants: { linear: path, bold: path } };

test("escapeAttr escapes &, quotes and angle brackets", () => {
  assert.equal(escapeAttr(`<a b="c">&amp;`), "&lt;a b=&quot;c&quot;&gt;&amp;amp;");
  assert.equal(escapeAttr(24), "24");
});

test("iconBody returns the linear variant unchanged by default", () => {
  assert.equal(iconBody(icon), path);
});

test("iconBody throws on an unknown variant, with the fmicon: prefix", () => {
  assert.throws(() => iconBody(icon, { variant: "neon" }), {
    name: "Error",
    message: 'fmicon: unknown variant "neon" for icon "dash"',
  });
});

test("toSvg passes on the same error for an unknown variant", () => {
  assert.throws(() => toSvg(icon, { variant: "neon" }), /^Error: fmicon: unknown variant "neon" for icon "dash"$/);
});

test("iconBody replaces currentColor with an escaped colour", () => {
  assert.equal(iconBody(icon, { color: "#f00" }), path.replace("currentColor", "#f00"));
  assert.equal(iconBody(icon, { color: '"><script>' }), path.replace("currentColor", "&quot;&gt;&lt;script&gt;"));
  assert.equal(iconBody(icon, { color: "currentColor" }), path);
});

test("iconBody applies strokeWidth to line styles only", () => {
  assert.equal(iconBody(icon, { strokeWidth: 2 }), path.replace("1.5", "2"));
  assert.equal(iconBody(icon, { variant: "bold", strokeWidth: 2 }), path);
});

test("iconBody puts an escaped title first", () => {
  assert.equal(iconBody(icon, { title: "Plus & minus" }), `<title>Plus &amp; minus</title>${path}`);
});

test("toSvg labels an icon with a title and hides one without", () => {
  const titled = toSvg(icon, { title: "Dash" });
  assert.match(titled, /^<svg [^>]*role="img"/);
  assert.doesNotMatch(titled, /aria-hidden/);
  assert.match(titled, /<title>Dash<\/title>/);

  const plain = toSvg(icon);
  assert.match(plain, /^<svg [^>]*aria-hidden="true"/);
  assert.doesNotMatch(plain, /role=|<title>/);
});

test("toSvg refuses event handler attributes and unsafe attribute names", () => {
  for (const key of ["onload", "onClick", "ONERROR", 'x=" onload="alert(1)', "bad name", "a>b", ""]) {
    assert.throws(() => toSvg(icon, { attrs: { [key]: "alert(1)" } }), /^Error: fmicon: unsafe attribute name/, key);
  }
  const quoted = toSvg(icon, { attrs: { "data-x": 'a" onload="alert(1)' } });
  assert.doesNotMatch(quoted, / onload="/);
  assert.match(quoted, /data-x="a&quot; onload=&quot;alert\(1\)"/);
});

test("toSvg refuses script URLs in href and xlink:href, and keeps safe links", () => {
  for (const key of ["href", "xlink:href"]) {
    for (const value of ["javascript:alert(1)", " JavaScript:alert(1)", "vbscript:msgbox(1)", "data:text/html,<script>alert(1)</script>"]) {
      assert.throws(() => toSvg(icon, { attrs: { [key]: value } }), /^Error: fmicon: unsafe value for attribute/, `${key}=${value}`);
    }
  }
  assert.match(toSvg(icon, { attrs: { href: "https://fmicon.dev/docs" } }), / href="https:\/\/fmicon\.dev\/docs"/);
});

test("toSvg escapes the title and the colour, so neither can inject markup", () => {
  const svg = toSvg(icon, { title: 'x"><script>alert(1)</script>', color: '"><img src=x onerror=alert(1)>' });
  assert.doesNotMatch(svg, /<script>|<img/);
  assert.match(svg, /<title>x&quot;&gt;&lt;script&gt;/);
  assert.match(svg, /stroke="&quot;&gt;&lt;img/);
});

test("toSvg sets the size and extra attributes, and skips empty ones", () => {
  const svg = toSvg(icon, { size: 32, attrs: { class: "big", id: null, focusable: false } });
  assert.match(svg, /^<svg [^>]*width="32" height="32"[^>]* class="big">/);
  assert.doesNotMatch(svg, /id=|focusable/);
  assert.ok(svg.endsWith(`>${path}</svg>`));
});

test("strokeWidth accepts numbers and numeric strings from 0 to 10, including fractions", () => {
  for (const [given, expected] of [[0, "0"], [1.5, "1.5"], [10, "10"], ["2", "2"], [" 1.5 ", "1.5"], ["10", "10"]]) {
    assert.match(iconBody(icon, { strokeWidth: given }), new RegExp(`stroke-width="${expected}"`), String(given));
    assert.match(toSvg(icon, { strokeWidth: given }), new RegExp(`stroke-width="${expected}"`), String(given));
  }
});

test("strokeWidth refuses negative, NaN, infinite, non-numeric and absurdly large values", () => {
  for (const bad of [-1, -0.5, NaN, Infinity, -Infinity, 10.5, 11, 1e9, "abc", "2px", "", "  ", '2"', true, false, {}, []]) {
    assert.throws(() => iconBody(icon, { strokeWidth: bad }), /^Error: fmicon: invalid strokeWidth/, `iconBody ${String(bad)}`);
    assert.throws(() => toSvg(icon, { strokeWidth: bad }), /^Error: fmicon: invalid strokeWidth/, `toSvg ${String(bad)}`);
  }
});

test("strokeWidth is checked for every style, even the ones that do not draw lines", () => {
  assert.throws(() => iconBody(icon, { variant: "bold", strokeWidth: -2 }), /^Error: fmicon: invalid strokeWidth/);
});
