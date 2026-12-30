// <fm-icon> custom element: loads the icon SVG from the fmicon CDN and renders
// it with the same options as toSvg. Works without a build step:
//   <script type="module" src="https://cdn.jsdelivr.net/npm/fmicon@1.4.1/dist/element.js"></script>
//   <fm-icon name="home" size="24"></fm-icon>
// Importing this file in Node (SSR) does not touch the DOM and does not throw.

import { toSvg } from "./render.js";

export const CDN_BASE = "https://cdn.fmicon.dev/svg";
export const DEFAULT_TAG = "fm-icon";

const cache = new Map();

async function loadIcon(name, variant, fetcher) {
  if (typeof fetcher !== "function") throw new Error("fmicon: fetch is not available");
  const key = `${variant}/${name}`;
  if (cache.has(key)) return cache.get(key);
  const url = `${CDN_BASE}/${encodeURIComponent(variant)}/${encodeURIComponent(name)}.svg`;
  const promise = (async () => {
    const response = await fetcher(url);
    if (!response.ok) throw new Error(`fmicon: unknown icon "${name}"`);
    const markup = await response.text();
    const match = /<svg\b[^>]*>([\s\S]*?)<\/svg>/i.exec(markup);
    if (!match) throw new Error(`fmicon: could not read icon "${name}"`);
    return { name, variants: { [variant]: match[1].trim() } };
  })();
  cache.set(key, promise);
  promise.catch(() => cache.delete(key));
  return promise;
}

const Base = typeof HTMLElement !== "undefined" ? HTMLElement : class {};

/**
 * <fm-icon name="home" size="24" variant="linear" color="#1265ec"
 *          stroke-width="1.5" label="Home"></fm-icon>
 * Without a label the icon is decorative (aria-hidden="true").
 */
export class FmIcon extends Base {
  static get observedAttributes() {
    return ["name", "variant", "size", "color", "stroke-width", "label"];
  }

  constructor() {
    super();
    this._renderToken = 0;
  }

  connectedCallback() {
    return this.render();
  }

  disconnectedCallback() {
    this._renderToken++;
  }

  attributeChangedCallback() {
    if (this.isConnected) return this.render();
  }

  /** Fetches and draws the icon for the current attributes. Never rejects. */
  async render() {
    const token = ++this._renderToken;
    const name = this.getAttribute("name");
    if (!name) {
      this.innerHTML = "";
      return;
    }
    const variant = this.getAttribute("variant") || "linear";
    const size = this.getAttribute("size") || 24;
    const color = this.getAttribute("color") || undefined;
    const strokeWidth = this.getAttribute("stroke-width") || undefined;
    const label = this.getAttribute("label") || undefined;
    try {
      const icon = await loadIcon(name, variant, globalThis.fetch);
      if (token !== this._renderToken) return;
      this.innerHTML = toSvg(icon, { size, variant, color, strokeWidth, title: label });
      this.setAttribute("data-state", "ready");
    } catch {
      if (token !== this._renderToken) return;
      this.innerHTML = "";
      this.setAttribute("data-state", "missing");
    }
  }
}

/** Registers <fm-icon> (or a custom tag) once. Returns false when there is no DOM. */
export function defineFmIcon(tag = DEFAULT_TAG, registry = globalThis.customElements) {
  if (!registry || typeof registry.define !== "function") return false;
  if (!registry.get(tag)) registry.define(tag, FmIcon);
  return true;
}

defineFmIcon();
