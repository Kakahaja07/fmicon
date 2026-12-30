// Builds an SVG sprite: one hidden <svg> with a <symbol> for each icon, used
// with <use href="#fmicon-home">. Hand-written; build-packages.mjs copies this
// file into the core dist folder.

import { escapeAttr, iconBody } from "./render.js";

export const spritePrefix = "fmicon";

/** The id of an icon's <symbol> in a sprite. */
export function symbolId(name, prefix = spritePrefix) {
  return `${prefix}-${name}`;
}

function resolveIcon(entry, icons) {
  if (typeof entry !== "string") return entry;
  const found = Array.isArray(icons) ? icons.find((icon) => icon.name === entry) : undefined;
  if (!found) throw new Error(`fmicon: unknown icon "${entry}"`);
  return found;
}

/**
 * A complete SVG sprite string with one <symbol> per icon. Pass icon objects,
 * or names together with the full icon list as `icons` in the options.
 * Each symbol uses the same `variant`, `color` and `strokeWidth` options as
 * `toSvg`; size and colour can still be set from each <use> site.
 */
export function toSprite(list, { icons, variant = "linear", color, strokeWidth, prefix = spritePrefix } = {}) {
  if (!Array.isArray(list) || list.length === 0) {
    throw new Error("fmicon: toSprite needs at least one icon");
  }
  const seen = new Set();
  const symbols = [];
  for (const entry of list) {
    const icon = resolveIcon(entry, icons);
    if (!icon || typeof icon.name !== "string" || icon.name === "") {
      throw new Error("fmicon: each icon needs a name");
    }
    if (seen.has(icon.name)) continue;
    seen.add(icon.name);
    const id = escapeAttr(symbolId(icon.name, prefix));
    const body = iconBody(icon, { variant, color, strokeWidth });
    symbols.push(`<symbol id="${id}" viewBox="0 0 24 24">${body}</symbol>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:none">${symbols.join("")}</svg>\n`;
}
