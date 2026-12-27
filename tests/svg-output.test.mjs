import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { test } from "node:test";
// The icon data as published in the fmicon package (a devDependency), as mcp.test.mjs uses it.
// packages/core/dist is built by npm run packages and is not in the repository.
import { icons } from "fmicon/all";
import { iconBody, toSvg, variants } from "../packages/core/runtime/render.js";

// Styles drawn in the text colour. Their only fixed colours are the black and white of masks.
const CURRENT_COLOR = ["linear", "outline", "bold", "bulk", "twotone", "broken", "duotone"];
const SHAPES = ["path", "rect", "circle", "ellipse", "line", "polyline", "polygon", "use"];
const ENTITY = /&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[\da-f]+);)/i;

/**
 * Reads the markup as XML, without a library: tags must nest and close, attributes must be
 * quoted and appear once per tag, and everything must sit inside one root element.
 * Returns the problem, or the root's attributes and every element name.
 */
function readXml(markup) {
  const token = /<(\/?)([A-Za-z][\w.:-]*)((?:\s+[\w.:-]+="[^"<]*")*)\s*(\/?)>|([^<]+)|</gy;
  const open = [];
  const elements = [];
  let root;
  for (let m; token.lastIndex < markup.length; ) {
    const at = token.lastIndex;
    if (!(m = token.exec(markup))) return { problem: `cannot read the markup at character ${at}` };
    const [, closing, name, attributes = "", selfClosing, text] = m;
    if (text !== undefined) {
      if (!open.length && text.trim()) return { problem: `text outside the root element: "${text.trim().slice(0, 20)}"` };
      if (ENTITY.test(text)) return { problem: `an unescaped & in the text of <${open.at(-1)}>` };
      continue;
    }
    if (name === undefined) return { problem: `a stray "<" or a malformed tag at character ${at}: ${markup.slice(at, at + 30)}` };
    if (closing) {
      if (open.at(-1) !== name) return { problem: `</${name}> closes <${open.at(-1) ?? "nothing"}>` };
      open.pop();
      continue;
    }
    if (!open.length && root) return { problem: `a second root element <${name}>` };
    const attrs = {};
    for (const [, key, value] of attributes.matchAll(/([\w.:-]+)="([^"]*)"/g)) {
      if (key in attrs) return { problem: `<${name}> has the attribute ${key} twice` };
      if (ENTITY.test(value)) return { problem: `an unescaped & in ${key} on <${name}>` };
      attrs[key] = value;
    }
    root ??= { name, attrs };
    elements.push({ name, attrs });
    if (!selfClosing) open.push(name);
  }
  if (open.length) return { problem: `<${open.at(-1)}> is never closed` };
  if (!root) return { problem: "no element at all" };
  return { root, elements };
}

/** Every icon in every style, as toSvg writes it with the default options. */
function* everySvg() {
  for (const icon of icons) {
    for (const variant of variants) yield { icon, variant, label: `${icon.category}/${icon.name} (${variant})`, svg: toSvg(icon, { variant }) };
  }
}

test("the XML check rejects broken markup", () => {
  assert.ok(readXml('<svg viewBox="0 0 24 24"><path d="M1 1"/></svg>').root);
  for (const broken of [
    '<svg><path d="M1 1"></svg>',
    '<svg><g></path></g></svg>',
    '<svg><path d="M1 1"/>',
    '<svg><path d="M1 1" d="M2 2"/></svg>',
    "<svg><path d=M1/></svg>",
    '<svg><path d="M1 1"/></svg><svg/>',
    '<svg><title>A & B</title></svg>',
    "<svg>< path/></svg>",
    "",
  ]) {
    assert.ok(readXml(broken).problem, `${JSON.stringify(broken)} was read as well-formed`);
  }
});

test("every icon gives well-formed SVG with a 24 by 24 viewBox in every style", () => {
  const problems = [];
  for (const { label, svg } of everySvg()) {
    const { problem, root } = readXml(svg);
    if (problem) problems.push(`${label}: ${problem}`);
    else if (root.name !== "svg") problems.push(`${label}: the root is <${root.name}>, not <svg>`);
    else if (root.attrs.viewBox !== "0 0 24 24") problems.push(`${label}: the viewBox is ${root.attrs.viewBox}`);
    else if (root.attrs.xmlns !== "http://www.w3.org/2000/svg") problems.push(`${label}: no SVG xmlns`);
  }
  assert.deepEqual(problems, []);
});

test("every icon draws something, and no path is empty", () => {
  const problems = [];
  for (const { label, svg } of everySvg()) {
    const { elements } = readXml(svg);
    if (!elements?.some((el) => SHAPES.includes(el.name))) problems.push(`${label}: no shape to draw`);
    for (const el of elements ?? []) {
      if (el.name === "path" && !el.attrs.d?.trim()) problems.push(`${label}: a <path> with no d`);
    }
  }
  assert.deepEqual(problems, []);
});

test("line and solid styles take the text colour, with no fixed colours outside masks", () => {
  const problems = [];
  for (const icon of icons) {
    for (const variant of CURRENT_COLOR) {
      const label = `${icon.category}/${icon.name} (${variant})`;
      const body = icon.variants[variant];
      if (!body.includes("currentColor")) problems.push(`${label}: never uses currentColor`);
      // Masks and clip paths use black and white to cut shapes out, which is not a colour that shows.
      const drawn = body.replace(/<(mask|clipPath)\b[\s\S]*?<\/\1>/g, "");
      for (const [paint] of drawn.matchAll(/\b(?:fill|stroke|stop-color|color)="(?!currentColor"|none"|url\(#)[^"]*"/g)) {
        problems.push(`${label}: ${paint}`);
      }
      const recoloured = iconBody(icon, { variant, color: "#123456" });
      if (recoloured.includes("currentColor")) problems.push(`${label}: still has currentColor after color is set`);
    }
  }
  assert.deepEqual(problems, []);
});

test("every url(#id) and href points to an id in the same icon, and ids never clash between icons", () => {
  const problems = [];
  const owner = new Map();
  for (const icon of icons) {
    for (const variant of variants) {
      const label = `${icon.category}/${icon.name} (${variant})`;
      const body = icon.variants[variant];
      const ids = [...body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
      for (const id of ids) {
        if (owner.has(id) && owner.get(id) !== label) problems.push(`${label}: the id "${id}" is also used by ${owner.get(id)}`);
        owner.set(id, label);
      }
      for (const [, url, href] of body.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g)) {
        if (!ids.includes(url ?? href)) problems.push(`${label}: points to #${url ?? href}, which it does not define`);
      }
    }
  }
  assert.deepEqual(problems, []);
});

// A few icons in every style, compared with the SVG stored in tests/snapshots/svg-output.json.
// After a change to toSvg or an update of the fmicon devDependency on purpose, rerun with UPDATE_SNAPSHOTS=1 and check the diff.
test("a sample of icons renders the same SVG as the stored snapshot", () => {
  const file = new URL("snapshots/svg-output.json", import.meta.url);
  const current = {};
  for (const name of ["home", "arrow-right"]) {
    const icon = icons.find((i) => i.name === name);
    for (const variant of variants) current[`${name} ${variant}`] = toSvg(icon, { variant });
  }
  if (process.env.UPDATE_SNAPSHOTS) {
    mkdirSync(new URL("snapshots/", import.meta.url), { recursive: true });
    writeFileSync(file, `${JSON.stringify(current, null, 2)}\n`);
  }
  assert.ok(existsSync(file), "tests/snapshots/svg-output.json is missing. Run UPDATE_SNAPSHOTS=1 npm test to make it");
  const stored = JSON.parse(readFileSync(file, "utf8"));
  assert.deepEqual(Object.keys(stored), Object.keys(current), "The sample has other icons or styles than the snapshot");
  for (const key of Object.keys(current)) {
    assert.equal(current[key], stored[key], `${key} renders differently from the snapshot. If that is on purpose, run UPDATE_SNAPSHOTS=1 npm test`);
  }
});
