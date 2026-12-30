import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { helpText, parseArgs, run, suggestNames } from "../packages/core/runtime/cli.js";

const path = '<path d="M1 1h2" stroke="currentColor" stroke-width="1.5"/>';
const home = { name: "home", variants: { linear: path, bold: path } };
const heart = { name: "heart", variants: { linear: path, bold: path } };
const icons = [home, heart];

function call(argv) {
  const out = [];
  const err = [];
  const code = run(argv, { icons, stdout: (line) => out.push(line), stderr: (line) => err.push(line) });
  return { code, out, err, stdout: out.join("\n"), stderr: err.join("\n") };
}

test("parseArgs reads fetch, the icon name and options", () => {
  assert.deepEqual(parseArgs(["fetch", "home"]), { command: "fetch", name: "home", options: { variant: "linear", size: 24 } });
  assert.deepEqual(parseArgs(["fetch", "home", "--variant", "bold", "--size=32", "--color", "#f00", "--stroke-width", "2", "-o", "out.svg"]), {
    command: "fetch",
    name: "home",
    options: { variant: "bold", size: "32", color: "#f00", strokeWidth: "2", output: "out.svg" },
  });
  assert.deepEqual(parseArgs(["fetch", "--help"]), { help: true });
  assert.throws(() => parseArgs(["fetch", "home", "--nope"]), /^Error: unknown option "--nope"$/);
  assert.throws(() => parseArgs(["fetch", "home", "--color"]), /^Error: option "--color" needs a value$/);
  assert.throws(() => parseArgs(["fetch", "home", "extra"]), /^Error: unexpected argument "extra"$/);
});

test("fetch prints a complete SVG for the named icon", () => {
  const { code, stdout, stderr } = call(["fetch", "home"]);
  assert.equal(code, 0);
  assert.equal(stderr, "");
  assert.match(stdout, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="24" height="24" viewBox="0 0 24 24"/);
  assert.match(stdout, /aria-hidden="true"/);
  assert.ok(stdout.includes(path));
  assert.match(stdout, /<\/svg>$/);
});

test("fetch applies size, variant, color, strokeWidth and title", () => {
  const { code, stdout } = call(["fetch", "home", "--variant", "bold", "--size", "32", "--title", "Home"]);
  assert.equal(code, 0);
  assert.match(stdout, /width="32" height="32"/);
  assert.match(stdout, /role="img"/);
  assert.match(stdout, /<title>Home<\/title>/);

  const colored = call(["fetch", "home", "--color", "#1265ec", "--stroke-width", "2"]);
  assert.ok(colored.stdout.includes('stroke="#1265ec"'));
  assert.ok(colored.stdout.includes('stroke-width="2"'));
});

test("fetch --output writes the file and keeps stdout to a short message", () => {
  const dir = mkdtempSync(join(tmpdir(), "fmicon-cli-"));
  try {
    const file = join(dir, "home.svg");
    const { code, stdout } = call(["fetch", "home", "--output", file]);
    assert.equal(code, 0);
    assert.equal(stdout, `Wrote ${file}`);
    const written = readFileSync(file, "utf8").trim();
    assert.match(written, /^<svg /);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("an unknown icon exits 1 with a helpful message and suggestions", () => {
  const { code, stdout, stderr } = call(["fetch", "hme"]);
  assert.equal(code, 1);
  assert.equal(stdout, "");
  assert.match(stderr, /^fmicon: unknown icon "hme"/);
  assert.match(stderr, /Did you mean: home\?/);
});

test("an unknown icon with nothing close has no suggestion line", () => {
  const { code, stderr } = call(["fetch", "zzzzzzzzzzzz"]);
  assert.equal(code, 1);
  assert.equal(stderr, 'fmicon: unknown icon "zzzzzzzzzzzz"');
});

test("bad usage exits 2 and --help exits 0", () => {
  assert.equal(call(["fetch"]).code, 2);
  assert.equal(call([]).code, 2);
  assert.match(call([]).stderr, /usage is "fmicon fetch <name> \[options\]"/);
  assert.equal(call(["fetch", "home", "--nope"]).code, 2);
  const help = call(["--help"]);
  assert.equal(help.code, 0);
  assert.equal(help.stdout, helpText);
  assert.match(helpText, /fmicon fetch <name> \[options\]/);
  assert.match(helpText, /--stroke-width/);
  assert.match(helpText, /--output/);
});

test("an unknown variant reports the fmicon error and exits 1", () => {
  const { code, stderr, stdout } = call(["fetch", "home", "--variant", "neon"]);
  assert.equal(code, 1);
  assert.equal(stdout, "");
  assert.equal(stderr, 'fmicon: unknown variant "neon" for icon "home"');
});

test("suggestNames ranks close names first", () => {
  const names = suggestNames("hrt", icons);
  assert.equal(names[0], "heart");
});
