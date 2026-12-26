import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { checkIcons } from "../scripts/check-icons.mjs";

const STYLES = ["linear", "outline", "bold", "bulk", "twotone", "broken", "glass", "glass-light", "duotone", "color"];
const home = { slug: "home", name: "home", category: "essetional" };
const send = { slug: "send-arrow", name: "send", category: "arrow" };

/** Makes a small icon set, lets `change` break it, and returns what the check reports. */
function check(icons, change = () => {}) {
  const dir = mkdtempSync(join(tmpdir(), "fmicon-"));
  try {
    writeFileSync(join(dir, "icons.json"), JSON.stringify(icons));
    for (const style of STYLES) {
      mkdirSync(join(dir, "icons", style), { recursive: true });
      for (const slug of ["home", "send-arrow"]) writeFileSync(join(dir, "icons", style, `${slug}.svg`), "<svg/>");
    }
    change(join(dir, "icons"));
    return checkIcons(dir);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test("the published icon set is complete", () => {
  assert.deepEqual(checkIcons(), []);
});

test("a complete set has no problems", () => {
  assert.deepEqual(check([home, send]), []);
});

test("hidden files are left out", () => {
  const change = (dir) => {
    writeFileSync(join(dir, ".DS_Store"), "");
    writeFileSync(join(dir, "bold", ".DS_Store"), "");
  };
  assert.deepEqual(check([home, send], change), []);
});

test("a removed file is reported with its icon and style", () => {
  assert.deepEqual(check([home, send], (dir) => rmSync(join(dir, "bold", "home.svg"))), [
    '"home" has no bold file (icons/bold/home.svg)',
  ]);
});

test("a renamed file is reported under both names", () => {
  const rename = (dir) => renameSync(join(dir, "glass", "home.svg"), join(dir, "glass", "Home.svg"));
  assert.deepEqual(check([home, send], rename), [
    '"home" has no glass file (icons/glass/home.svg)',
    "icons/glass/Home.svg has no entry in icons.json",
  ]);
});

test("an empty file, a missing style and an unknown style are reported", () => {
  const change = (dir) => {
    writeFileSync(join(dir, "linear", "home.svg"), "");
    renameSync(join(dir, "color"), join(dir, "colour"));
  };
  assert.deepEqual(check([home, send], change), [
    "icons/colour is not one of the known styles",
    "icons/linear/home.svg is empty",
    "The style folder icons/color is missing",
  ]);
});

test("duplicate, badly named and incomplete entries are reported", () => {
  assert.deepEqual(check([home, home, { ...send, category: "" }]), [
    '"home" is in icons.json more than once',
    '"send-arrow" has no category',
  ]);
  assert.deepEqual(check([home, send, { name: "Box 2", category: "shop" }]), [
    "icons.json entry 3 has no slug",
    'icons.json entry 3 has the name "Box 2", use lowercase letters, numbers and single hyphens',
  ]);
});
