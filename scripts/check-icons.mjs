/**
 * Checks the published icon set in packages/svg: every icon in icons.json has
 * a slug, a name and a category, and one SVG file in each style folder.
 *
 * Usage: node scripts/check-icons.mjs
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const STYLES = ["linear", "outline", "bold", "bulk", "twotone", "broken", "glass", "glass-light", "duotone", "color"];
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Finder leaves a .DS_Store in the folders it opens.
const list = (folder) => readdirSync(folder).filter((name) => !name.startsWith("."));

/** Returns one message per problem, or an empty list when the set is fine. */
export function checkIcons(dir = join(ROOT, "packages", "svg")) {
  const problems = [];
  const slugs = new Set();

  JSON.parse(readFileSync(join(dir, "icons.json"), "utf8")).forEach((icon, i) => {
    const label = icon?.slug ? `"${icon.slug}"` : `icons.json entry ${i + 1}`;
    for (const key of ["slug", "name", "category"]) {
      const value = icon?.[key];
      if (typeof value !== "string" || !value) problems.push(`${label} has no ${key}`);
      else if (!NAME.test(value)) {
        problems.push(`${label} has the ${key} "${value}", use lowercase letters, numbers and single hyphens`);
      }
    }
    if (typeof icon?.slug !== "string" || !icon.slug) return;
    if (slugs.has(icon.slug)) problems.push(`${label} is in icons.json more than once`);
    slugs.add(icon.slug);
  });

  for (const folder of list(join(dir, "icons"))) {
    if (!STYLES.includes(folder)) problems.push(`icons/${folder} is not one of the known styles`);
  }
  for (const style of STYLES) {
    const folder = join(dir, "icons", style);
    if (!existsSync(folder)) {
      problems.push(`The style folder icons/${style} is missing`);
      continue;
    }
    // Compare with the names in the folder, so a wrong capital letter also fails on Windows and macOS.
    const files = new Set(list(folder));
    for (const slug of slugs) {
      if (!files.delete(`${slug}.svg`)) problems.push(`"${slug}" has no ${style} file (icons/${style}/${slug}.svg)`);
      else if (statSync(join(folder, `${slug}.svg`)).size === 0) problems.push(`icons/${style}/${slug}.svg is empty`);
    }
    for (const file of files) problems.push(`icons/${style}/${file} has no entry in icons.json`);
  }
  return problems;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const problems = checkIcons();
  if (problems.length) {
    console.error(`${problems.length} ${problems.length === 1 ? "problem" : "problems"} in the icon set:`);
    for (const problem of problems) console.error(`- ${problem}`);
    process.exitCode = 1;
  } else {
    console.log("The icon set is complete.");
  }
}
