// Builds packages/svg/icons.metadata.json from the icon source of truth
// (packages/svg/icons.json) and the SVG files in packages/svg/icons/<style>/.
// Run with: npm run metadata
import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const icons = JSON.parse(readFileSync(new URL("packages/svg/icons.json", root), "utf8"));
const styles = readdirSync(new URL("packages/svg/icons/", root), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((name) => existsSync(new URL(`packages/svg/icons/${name}/home.svg`, root)))
  .sort();

const metadata = {
  name: "fmicon",
  version: JSON.parse(readFileSync(new URL("packages/svg/package.json", root), "utf8")).version,
  count: icons.length,
  styles,
  icons: icons.map((icon) => ({
    name: icon.name,
    slug: icon.slug,
    category: icon.category,
    styles: [...styles],
  })),
};

writeFileSync(new URL("packages/svg/icons.metadata.json", root), `${JSON.stringify(metadata, null, 2)}\n`);
console.log(`Wrote metadata for ${metadata.count} icons in ${styles.length} styles.`);
