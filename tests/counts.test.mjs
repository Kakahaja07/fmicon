import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { icons as packaged } from "../packages/core/dist/all.js";

// The numbers that the READMEs and the site advertise, checked against the icon data,
// so a release that adds icons or a style can't leave an old count behind.
const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const icons = JSON.parse(read("packages/svg/icons.json"));

// scripts/build-free-icons.mjs writes the site's counts as a TypeScript object of plain JSON.
const metaSource = read("src/content/freeIcons.meta.ts");
const meta = JSON.parse(metaSource.slice(metaSource.indexOf("{"), metaSource.lastIndexOf("}") + 1));

const READMES = [
  "README.md",
  ...readdirSync(new URL("packages/", root))
    .map((name) => `packages/${name}/README.md`)
    .filter((path) => existsSync(new URL(path, root))),
];

/** Every number that `pattern` finds in the READMEs, with where it is. */
function claims(pattern) {
  return READMES.flatMap((path) =>
    read(path)
      .split("\n")
      .flatMap((line, i) =>
        [...line.matchAll(pattern)].map((m) => ({ at: `${path}:${i + 1}`, text: m[0], value: Number(m[1].replace(/,/g, "")) })),
      ),
  );
}

test("the icon count is the same in the icon set, the packages and the site", () => {
  const rebuild = "Run npm run free-icons and npm run packages after changing the icon set.";
  assert.equal(meta.total, icons.length, `icons.json has ${icons.length} icons, but freeIconsMeta.total says ${meta.total}. ${rebuild}`);
  assert.equal(meta.free, icons.length, `icons.json has ${icons.length} icons, but freeIconsMeta.free says ${meta.free}. ${rebuild}`);
  assert.equal(meta.index.length, icons.length, `icons.json has ${icons.length} icons, but the site's index has ${meta.index.length}. ${rebuild}`);
  assert.equal(packaged.length, icons.length, `icons.json has ${icons.length} icons, but fmicon/all has ${packaged.length}. ${rebuild}`);
});

test("the READMEs give the real number of icons", () => {
  // "1,021 icons", "1021 icons" and the shields.io badge. Small numbers like "25 of them" are left alone.
  const found = [...claims(/\b(\d{1,3}(?:,\d{3})+|\d{3,}) icons\b/g), ...claims(/badge\/icons-(\d+)/g)];
  assert.ok(found.length > 0, "No README states the number of icons any more, so this test checks nothing");
  for (const { at, text, value } of found) {
    assert.equal(value, icons.length, `${at} says "${text}", but there are ${icons.length} icons`);
  }
});

test("the READMEs give the real number of styles", () => {
  const found = [...claims(/\b(\d+) (?:styles|looks)\b/g), ...claims(/badge\/styles-(\d+)/g)];
  assert.ok(found.length > 0, "No README states the number of styles any more, so this test checks nothing");
  for (const { at, text, value } of found) {
    assert.equal(value, meta.styles.length, `${at} says "${text}", but the site lists ${meta.styles.length} styles`);
  }
});

test("every icon has a file and a packaged body in every listed style", () => {
  const slugs = icons.map((icon) => icon.slug).sort();
  for (const style of meta.styles) {
    const folder = new URL(`packages/svg/icons/${style}/`, root);
    assert.ok(existsSync(folder), `The site lists the style "${style}", but packages/svg/icons/${style} is missing`);
    const files = readdirSync(folder).filter((name) => name.endsWith(".svg")).map((name) => name.slice(0, -4)).sort();
    assert.deepEqual(files, slugs, `packages/svg/icons/${style} does not have one file for each icon in icons.json`);
    const missing = packaged.filter((icon) => !icon.variants[style]).map((icon) => icon.name);
    assert.deepEqual(missing, [], `fmicon/all has no "${style}" body for ${missing.length} icons`);
  }
});

test("every icon is in a listed category, and the category counts add up", () => {
  const counted = Map.groupBy(icons, (icon) => icon.category);
  const listed = meta.categories.map((category) => category.slug);
  assert.equal(new Set(listed).size, listed.length, "freeIconsMeta.categories lists a category twice");
  for (const slug of counted.keys()) {
    assert.ok(listed.includes(slug), `icons.json uses the category "${slug}", which freeIconsMeta.categories does not list`);
  }
  for (const { slug, count } of meta.categories) {
    const real = counted.get(slug)?.length ?? 0;
    assert.equal(count, real, `freeIconsMeta.categories says "${slug}" has ${count} icons, but icons.json has ${real}`);
  }
  const sum = meta.categories.reduce((total, category) => total + category.count, 0);
  assert.equal(sum, icons.length, `The category counts add up to ${sum}, but there are ${icons.length} icons`);
});
