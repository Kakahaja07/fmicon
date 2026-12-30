#!/usr/bin/env node
// fmicon command line: fetch one icon as SVG.
//   fmicon fetch home --size 32 --color "#1265ec" --output home.svg

import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { toSvg } from "./render.js";

export const helpText = `fmicon - free SVG icons

Usage:
  fmicon fetch <name> [options]

Options:
  --variant <style>      Style: linear (default), outline, bold, bulk, twotone,
                         broken, glass, glass-light, duotone, color
  --size <px>            Width and height (default 24)
  --color <css>          Colour (default currentColor)
  --stroke-width <n>     Line styles only (default 1.5)
  --title <text>         Accessible name
  -o, --output <file>    Write the SVG to a file instead of stdout
  -h, --help             Show this help

Examples:
  fmicon fetch home
  fmicon fetch heart --variant bold --size 32 --color "#ff383c" -o heart.svg
`;

const VALUE_OPTIONS = new Set(["variant", "size", "color", "stroke-width", "title", "output", "o"]);

/** Parses argv into a command, icon name and options. Throws on bad input. */
export function parseArgs(argv) {
  const options = { variant: "linear", size: 24 };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") return { help: true };
    if (arg === "--") {
      positional.push(...argv.slice(i + 1));
      break;
    }
    if (arg.startsWith("--")) {
      const eq = arg.indexOf("=");
      const key = eq === -1 ? arg.slice(2) : arg.slice(2, eq);
      if (!VALUE_OPTIONS.has(key)) throw new Error(`unknown option "--${key}"`);
      let value;
      if (eq !== -1) value = arg.slice(eq + 1);
      else {
        value = argv[++i];
        if (value === undefined) throw new Error(`option "--${key}" needs a value`);
      }
      if (key === "o") options.output = value;
      else if (key === "stroke-width") options.strokeWidth = value;
      else options[key] = value;
      continue;
    }
    if (arg.startsWith("-") && arg !== "-") {
      const key = arg.slice(1);
      if (!VALUE_OPTIONS.has(key) || key.length !== 1) throw new Error(`unknown option "${arg}"`);
      const value = argv[++i];
      if (value === undefined) throw new Error(`option "${arg}" needs a value`);
      if (key === "o") options.output = value;
      continue;
    }
    positional.push(arg);
  }
  const [command, name, ...rest] = positional;
  if (rest.length) throw new Error(`unexpected argument "${rest[0]}"`);
  return { command, name, options };
}

function editDistance(a, b) {
  const prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let diagonal = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, diagonal + (a[i - 1] === b[j - 1] ? 0 : 1));
      diagonal = temp;
    }
  }
  return prev[b.length];
}

/** The closest icon names to a misspelled one, best first. */
export function suggestNames(name, icons, limit = 3) {
  const query = name.toLowerCase();
  const maxScore = Math.max(2, Math.ceil(query.length / 3));
  return icons
    .map((icon) => {
      const candidate = icon.name.toLowerCase();
      let score = editDistance(query, candidate);
      if (candidate.startsWith(query) || query.startsWith(candidate)) score -= 2;
      else if (candidate.includes(query) || query.includes(candidate)) score -= 1;
      return { name: icon.name, score };
    })
    .filter((entry) => entry.score <= maxScore)
    .sort((a, b) => a.score - b.score || a.name.localeCompare(b.name))
    .slice(0, limit)
    .map((entry) => entry.name);
}

/**
 * Runs the command with the given icon list and output writers. Returns the
 * exit code: 0 on success, 1 for a missing icon, 2 for bad usage.
 */
export function run(argv, { icons, stdout = (text) => console.log(text), stderr = (text) => console.error(text), writeFile = writeFileSync } = {}) {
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
  if (parsed.command !== "fetch" || !parsed.name) {
    stderr(`fmicon: usage is "fmicon fetch <name> [options]"\n\n${helpText}`);
    return 2;
  }
  const icon = Array.isArray(icons) ? icons.find((entry) => entry.name === parsed.name) : undefined;
  if (!icon) {
    const suggestions = Array.isArray(icons) ? suggestNames(parsed.name, icons) : [];
    const hint = suggestions.length ? `\nDid you mean: ${suggestions.join(", ")}?` : "";
    stderr(`fmicon: unknown icon "${parsed.name}"${hint}`);
    return 1;
  }
  let svg;
  try {
    svg = toSvg(icon, parsed.options);
  } catch (error) {
    stderr(error.message);
    return 1;
  }
  if (parsed.options.output) {
    writeFile(parsed.options.output, `${svg}\n`);
    stdout(`Wrote ${parsed.options.output}`);
  } else {
    stdout(svg);
  }
  return 0;
}

async function main(argv = process.argv.slice(2)) {
  const { icons } = await import("./all.js");
  process.exitCode = run(argv, { icons });
}

const invoked = process.argv[1] ? resolve(process.argv[1]) : "";
if (invoked && invoked === fileURLToPath(import.meta.url)) {
  await main();
}
