import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

// Minimal DOM so the custom element can be imported and driven in Node.
const body = '<path d="M1 1h2" stroke="currentColor" stroke-width="1.5"/>';
const svgFor = () => `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">${body}</svg>`;
const calls = [];

class FakeHTMLElement {
  constructor() {
    this.attributes = new Map();
    this.innerHTML = "";
    this.isConnected = true;
  }
  getAttribute(name) {
    return this.attributes.has(name) ? this.attributes.get(name) : null;
  }
  setAttribute(name, value) {
    this.attributes.set(name, String(value));
  }
}

const registry = new Map();
globalThis.HTMLElement = FakeHTMLElement;
globalThis.customElements = {
  define(tag, cls) {
    registry.set(tag, cls);
  },
  get(tag) {
    return registry.get(tag);
  },
};
globalThis.fetch = async (url) => {
  calls.push(url);
  if (url.includes("/nope.svg") || url.includes("/offline.svg")) {
    if (url.includes("/offline.svg")) throw new Error("network down");
    return { ok: false, status: 404, text: async () => "" };
  }
  return { ok: true, status: 200, text: async () => svgFor() };
};

const { FmIcon, CDN_BASE, DEFAULT_TAG, defineFmIcon } = await import("../packages/core/runtime/element.js");

test("importing the module registers <fm-icon> once", () => {
  assert.equal(DEFAULT_TAG, "fm-icon");
  assert.equal(CDN_BASE, "https://cdn.fmicon.dev/svg");
  assert.equal(customElements.get("fm-icon"), FmIcon);
  assert.equal(defineFmIcon(), true);
  assert.equal(defineFmIcon("fm-icon-alt"), true);
  assert.equal(customElements.get("fm-icon-alt"), FmIcon);
});

test("renders the named icon from the CDN, decorative by default", async () => {
  const el = new FmIcon();
  el.setAttribute("name", "home");
  await el.render();
  assert.equal(calls.at(-1), "https://cdn.fmicon.dev/svg/linear/home.svg");
  assert.match(el.innerHTML, /^<svg [^>]*width="24" height="24"/);
  assert.match(el.innerHTML, /aria-hidden="true"/);
  assert.doesNotMatch(el.innerHTML, /<title>/);
  assert.ok(el.innerHTML.includes(body));
  assert.equal(el.getAttribute("data-state"), "ready");
});

test("size, variant, color, stroke-width and label attributes apply", async () => {
  const el = new FmIcon();
  el.setAttribute("name", "heart");
  el.setAttribute("variant", "bold");
  el.setAttribute("size", "32");
  el.setAttribute("color", "#1265ec");
  el.setAttribute("stroke-width", "2");
  el.setAttribute("label", "Favourite");
  await el.render();
  assert.match(el.innerHTML, /width="32" height="32"/);
  assert.match(el.innerHTML, /role="img"/);
  assert.match(el.innerHTML, /<title>Favourite<\/title>/);
  assert.match(el.innerHTML, /stroke="#1265ec"/);
  assert.match(el.innerHTML, /stroke-width="1\.5"/); // bold is a fill style, not a line style
});

test("an unknown icon fails gracefully and leaves the element empty", async () => {
  const el = new FmIcon();
  el.setAttribute("name", "nope");
  await el.render();
  assert.equal(el.innerHTML, "");
  assert.equal(el.getAttribute("data-state"), "missing");
});

test("a network error also fails gracefully without throwing", async () => {
  const el = new FmIcon();
  el.setAttribute("name", "offline");
  await el.render();
  assert.equal(el.innerHTML, "");
  assert.equal(el.getAttribute("data-state"), "missing");
});

test("changing an attribute while connected re-renders", async () => {
  const el = new FmIcon();
  el.setAttribute("name", "home");
  await el.connectedCallback();
  assert.match(el.innerHTML, /width="24" height="24"/);
  el.setAttribute("size", "48");
  await el.attributeChangedCallback("size", "24", "48");
  assert.match(el.innerHTML, /width="48" height="48"/);
  el.isConnected = false;
  el.setAttribute("size", "64");
  await el.attributeChangedCallback("size", "48", "64");
  assert.match(el.innerHTML, /width="48" height="48"/);
});

test("importing the module with no DOM does not crash (SSR)", () => {
  const file = fileURLToPath(new URL("../packages/core/runtime/element.js", import.meta.url));
  const script = `import(${JSON.stringify(`file:///${file.replace(/\\/g, "/")}`)}).then((m) => console.log(typeof m.FmIcon, typeof globalThis.customElements, typeof globalThis.HTMLElement));`;
  const output = execFileSync(process.execPath, ["--input-type=module", "-e", script], { encoding: "utf8" }).trim();
  assert.equal(output, "function undefined undefined");
});
