// Shared rendering helpers. Hand-written; build-packages.mjs copies this file
// into the dist folder of every package that needs it.

export const variants = [
  "linear",
  "outline",
  "bold",
  "bulk",
  "twotone",
  "broken",
  "glass",
  "glass-light",
  "duotone",
  "color",
];

// Styles drawn with strokes. Only these honour `strokeWidth`.
const lineVariants = new Set(["linear", "twotone", "broken", "duotone"]);

// The stroke width range that every entry point accepts: 0 to 10, fractional values allowed.
export const MIN_STROKE_WIDTH = 0;
export const MAX_STROKE_WIDTH = 10;

/** Check a strokeWidth option and return it as a number. Throws for anything outside 0 to 10. */
export function strokeWidthValue(value) {
  const number = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
  if (typeof number !== "number" || !Number.isFinite(number) || number < MIN_STROKE_WIDTH || number > MAX_STROKE_WIDTH) {
    throw new Error(`fmicon: invalid strokeWidth "${String(value)}" (expected a number from ${MIN_STROKE_WIDTH} to ${MAX_STROKE_WIDTH})`);
  }
  return number;
}

export function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

// Attribute names may only use XML name characters. Event handlers (on*) are refused.
const SAFE_ATTR_NAME = /^[a-zA-Z_:][a-zA-Z0-9_.:-]*$/;
// URL attributes may not carry script URLs.
const UNSAFE_URL = /^\s*(?:javascript|vbscript|data\s*:\s*text\/html)/i;

function safeAttrName(key) {
  if (!SAFE_ATTR_NAME.test(key) || /^on/i.test(key)) {
    throw new Error(`fmicon: unsafe attribute name "${key}"`);
  }
  return key;
}

function safeAttrValue(key, value) {
  if (/^(?:xlink:)?href$/i.test(key) && UNSAFE_URL.test(String(value))) {
    throw new Error(`fmicon: unsafe value for attribute "${key}"`);
  }
  return escapeAttr(value);
}

/**
 * Inner SVG markup of one icon variant, with colour, stroke width and an
 * optional <title> applied.
 */
export function iconBody(icon, { variant = "linear", color, strokeWidth, title } = {}) {
  let body = icon.variants[variant];
  if (body === undefined) {
    throw new Error(`fmicon: unknown variant "${variant}" for icon "${icon.name}"`);
  }
  if (strokeWidth != null) {
    const width = strokeWidthValue(strokeWidth);
    if (lineVariants.has(variant)) {
      body = body.replace(/stroke-width="1\.5"/g, `stroke-width="${escapeAttr(width)}"`);
    }
  }
  if (color && color !== "currentColor") {
    body = body.replace(/currentColor/g, escapeAttr(color));
  }
  if (title) {
    body = `<title>${escapeAttr(title)}</title>${body}`;
  }
  return body;
}

/** A complete, standalone <svg> string. */
export function toSvg(icon, { size = 24, variant = "linear", color, strokeWidth, title, attrs } = {}) {
  const all = {
    xmlns: "http://www.w3.org/2000/svg",
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    ...(title ? { role: "img" } : { "aria-hidden": "true" }),
    ...attrs,
  };
  let tag = "<svg";
  for (const [key, value] of Object.entries(all)) {
    if (value == null || value === false) continue;
    tag += ` ${safeAttrName(key)}="${safeAttrValue(key, value)}"`;
  }
  return `${tag}>${iconBody(icon, { variant, color, strokeWidth, title })}</svg>`;
}
