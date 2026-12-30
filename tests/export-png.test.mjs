import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { inflateSync } from "node:zlib";
import { helpText, loadIcon, parseArgs, renderPng, run } from "../scripts/export-png.mjs";

const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** Reads the IHDR size and the RGBA pixels of an 8-bit RGB/RGBA PNG. */
function decodePng(buffer) {
  assert.ok(buffer.subarray(0, 8).equals(PNG_SIGNATURE), "PNG signature");
  let offset = 8;
  let width;
  let height;
  let colorType;
  const idat = [];
  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.toString("ascii", offset + 4, offset + 8);
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      colorType = data[9];
    } else if (type === "IDAT") {
      idat.push(data);
    } else if (type === "IEND") {
      break;
    }
    offset += 12 + length;
  }
  assert.equal(colorType, 6, "RGBA PNG");
  const channels = 4;
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const pixels = Buffer.alloc(height * stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    for (let x = 0; x < stride; x++) {
      const a = x >= channels ? pixels[y * stride + x - channels] : 0;
      const b = y > 0 ? pixels[(y - 1) * stride + x] : 0;
      const c = y > 0 && x >= channels ? pixels[(y - 1) * stride + x - channels] : 0;
      let value = line[x];
      if (filter === 1) value += a;
      else if (filter === 2) value += b;
      else if (filter === 3) value += (a + b) >> 1;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        value += pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
      }
      pixels[y * stride + x] = value & 0xff;
    }
  }
  return { width, height, channels, pixels };
}

test("loadIcon reads an icon from packages/svg", () => {
  const icon = loadIcon("home", "linear");
  assert.equal(icon.name, "home");
  assert.match(icon.variants.linear, /<path|<g/);
  assert.throws(() => loadIcon("not-an-icon"), /^Error: fmicon: unknown icon "not-an-icon"/);
});

test("renderPng exports a transparent PNG at the requested size with the requested colour", () => {
  const png = renderPng("home", { size: 32, color: "#ff0000" });
  const { width, height, channels, pixels } = decodePng(png);
  assert.equal(width, 32);
  assert.equal(height, 32);
  // Corner pixel is transparent.
  assert.equal(pixels[3], 0);
  let colored = 0;
  for (let i = 0; i < pixels.length; i += channels) {
    const [r, g, b, a] = pixels.subarray(i, i + channels);
    if (a === 255 && r > 200 && g < 60 && b < 60) colored++;
  }
  assert.ok(colored > 5, `expected red pixels, found ${colored}`);
});

test("renderPng supports another style, size and object icons", () => {
  const icon = loadIcon("heart", "bold");
  const png = renderPng(icon, { size: 48, variant: "bold", color: "#1265ec" });
  const decoded = decodePng(png);
  assert.equal(decoded.width, 48);
  assert.equal(decoded.height, 48);
  let colored = 0;
  for (let i = 0; i < decoded.pixels.length; i += decoded.channels) {
    const [r, g, b, a] = decoded.pixels.subarray(i, i + decoded.channels);
    if (a === 255 && b > 180 && r < 80) colored++;
  }
  assert.ok(colored > 5, `expected blue pixels, found ${colored}`);
  assert.throws(() => renderPng("home", { size: 0 }), /^Error: fmicon: invalid PNG size/);
});

test("parseArgs reads the icon, options and output", () => {
  assert.deepEqual(parseArgs(["home"]), { name: "home", options: { variant: "linear", size: 256, color: "#111111" } });
  assert.deepEqual(parseArgs(["home", "--variant", "bold", "--size=48", "--color", "#f00", "-o", "out.png"]), {
    name: "home",
    options: { variant: "bold", size: "48", color: "#f00", output: "out.png" },
  });
  assert.deepEqual(parseArgs(["--help"]), { help: true });
  assert.throws(() => parseArgs(["home", "--nope"]), /^Error: unknown option "--nope"$/);
});

test("the CLI writes a PNG file and reports unknown icons", () => {
  const dir = mkdtempSync(join(tmpdir(), "fmicon-png-"));
  try {
    const file = join(dir, "home.png");
    const out = [];
    const err = [];
    const code = run(["home", "--size", "16", "--color", "#00ff00", "--output", file], {
      stdout: (line) => out.push(line),
      stderr: (line) => err.push(line),
    });
    assert.equal(code, 0);
    assert.equal(err.length, 0);
    assert.match(out.join("\n"), /^Wrote /);
    const written = readFileSync(file);
    assert.ok(written.subarray(0, 8).equals(PNG_SIGNATURE));
    const decoded = decodePng(written);
    assert.equal(decoded.width, 16);
    assert.equal(decoded.height, 16);

    const badOut = [];
    const badErr = [];
    assert.equal(run(["not-an-icon"], { stdout: (line) => badOut.push(line), stderr: (line) => badErr.push(line) }), 1);
    assert.match(badErr.join("\n"), /^fmicon: unknown icon "not-an-icon"/);

    assert.equal(run([], { stdout: () => {}, stderr: () => {} }), 2);
    const help = [];
    assert.equal(run(["--help"], { stdout: (line) => help.push(line), stderr: () => {} }), 0);
    assert.equal(help.join("\n"), helpText);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
