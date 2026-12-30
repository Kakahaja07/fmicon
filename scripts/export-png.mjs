// Exports fmicon icons as PNG images at a chosen size, colour and style.
//   npm run png -- home --size 128 --color "#1265ec" --output home.png
//   node scripts/export-png.mjs heart --variant bold --size 64 -o heart.png
//
// Uses @resvg/resvg-js (already a devDependency for the CDN build).

import { Resvg } from "@resvg/resvg-js";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { toSvg } from "../packages/core/runtime/render.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ICONS_DIR = join(ROOT, "packages/svg/icons");
const ICONS_JSON = join(ROOT, "packages/svg/icons.json");
export const DEFAULT_PNG_COLOR = "#111111";
export const DEFAULT_PNG_SIZE = 256;

/** Reads one icon from packages/svg as IconData for the given style. */
export function loadIcon(name, variant = "linear") {
  const file = join(ICONS_DIR, variant, `${name}.svg`);
  if (!existsSync(file)) {
    const styles = existsSync(ICONS_DIR) ? "linear, outline, bold, bulk, twotone, broken, glass, glass-light, duotone, color" : "unknown";
    throw new Error(`fmicon: unknown icon "${name}" in style "${variant}" (styles: ${styles})`);
  }
  const markup = readFileSync(file, "utf8");
  const match = /<svg\b[^>]*>([\s\S]*?)<\/svg>/i.exec(markup);
  if (!match) throw new Error(`fmicon: could not read icon "${name}"`);
  return { name, variants: { [variant]: match[1].trim() } };
}

/** Renders one icon or name as a transparent PNG buffer. */
export function renderPng(iconOrName, { size = DEFAULT_PNG_SIZE, variant = "linear", color = DEFAULT_PNG_COLOR, strokeWidth } = {}) {
  const width = Number(size);
  if (!Number.isFinite(width) || width <= 0) throw new Error(`fmicon: invalid PNG size "${size}"`);
  const icon = typeof iconOrName === "string" ? loadIcon(iconOrName, variant) : iconOrName;
  const svg = toSvg(icon, { size: width, variant, color, strokeWidth });
  return new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    background: "rgba(0,0,0,0)",
    font: { loadSystemFonts: false },
  })
    .render()
    .asPng();
}

export const helpText = `fmicon PNG export

Usage:
  node scripts/export-png.mjs <name> [options]

Options:
  --variant <style>      linear (default), outline, bold, bulk, twotone, broken, glass, glass-light, duotone, color
  --size <px>            Width and height in pixels (default 256)
  --color <css>          Colour for line styles (default #111111)
  --stroke-width <n>     Line styles only (default 1.5)
  -o, --output <file>    Output file (default <name>.png)
  -h, --help             Show this help
`;

export function parseArgs(argv) {
  const options = { variant: "linear", size: DEFAULT_PNG_SIZE, color: DEFAULT_PNG_COLOR };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") return { help: true };
    if (arg.startsWith("--")) {
      const eq = arg.indexOf("=");
      const key = eq === -1 ? arg.slice(2) : arg.slice(2, eq);
      if (!["variant", "size", "color", "stroke-width", "output"].includes(key)) throw new Error(`unknown option "--${key}"`);
      const value = eq === -1 ? argv[++i] : arg.slice(eq + 1);
      if (value === undefined) throw new Error(`option "--${key}" needs a value`);
      if (key === "stroke-width") options.strokeWidth = value;
      else options[key] = value;
    } else if (arg === "-o") {
      const value = argv[++i];
      if (value === undefined) throw new Error('option "-o" needs a value');
      options.output = value;
    } else if (arg.startsWith("-")) {
      throw new Error(`unknown option "${arg}"`);
    } else {
      positional.push(arg);
    }
  }
  if (positional.length > 1) throw new Error(`unexpected argument "${positional[1]}"`);
  return { name: positional[0], options };
}

/** Runs the CLI with injectable output for tests. Returns the exit code. */
export function run(argv, { stdout = (line) => console.log(line), stderr = (line) => console.error(line), write = writeFileSync } = {}) {
  let parsed;
  try {
    parsed = parseArgs(argv);
  } catch (error) {
    stderr(`fmicon: ${error.message}`);
    return 2;
  }
  if (parsed.help) {
    stdout(helpText);
    return 0;
  }
  if (!parsed.name) {
    stderr(`fmicon: usage is "node scripts/export-png.mjs <name> [options]"\n\n${helpText}`);
    return 2;
  }
  try {
    const png = renderPng(parsed.name, parsed.options);
    const output = parsed.options.output ?? `${parsed.name}.png`;
    if (existsSync(ICONS_JSON)) {
      const icons = JSON.parse(readFileSync(ICONS_JSON, "utf8"));
      if (!icons.some((icon) => icon.slug === parsed.name)) {
        const close = icons.map((icon) => icon.slug).filter((slug) => slug.includes(parsed.name) || parsed.name.includes(slug)).slice(0, 3);
        throw new Error(`fmicon: unknown icon "${parsed.name}"${close.length ? `\nDid you mean: ${close.join(", ")}?` : ""}`);
      }
    }
    write(output, png);
    stdout(`Wrote ${output} (${png.length} bytes)`);
    return 0;
  } catch (error) {
    stderr(error.message);
    return 1;
  }
}

const invoked = process.argv[1] ? resolve(process.argv[1]) : "";
if (invoked && invoked === fileURLToPath(import.meta.url)) {
  process.exitCode = run(process.argv.slice(2));
}
