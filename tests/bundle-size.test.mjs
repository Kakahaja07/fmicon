import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";

import {
  evaluate,
  listBundles,
  loadBudgets,
  measureFiles,
  renderMarkdown,
} from "../scripts/check-bundle-size.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("measureFiles reports raw and gzip bytes for the files", () => {
  const dir = mkdtempSync(join(tmpdir(), "fmicon-size-"));
  try {
    const a = join(dir, "a.js");
    const b = join(dir, "b.js");
    writeFileSync(a, "export const a = 1;\n");
    writeFileSync(b, "export const b = 2;\n");
    const result = measureFiles([a, b]);
    const joined = Buffer.concat([readFileSync(a), readFileSync(b)]);
    assert.equal(result.raw, joined.length);
    assert.equal(result.gzip, gzipSync(joined, { level: 9 }).length);
    assert.equal(result.files, 2);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("evaluate passes when a bundle is at or below budget", () => {
  const rows = evaluate(
    [{ id: "x", label: "x", raw: 100, gzip: 50, files: 1 }],
    [{ id: "x", raw: 100, gzip: 50 }],
  );
  assert.equal(rows[0].status, "ok");
  assert.equal(rows[0].over, false);
});

test("evaluate fails when raw or gzip is over budget, or the bundle has no budget", () => {
  const budgets = [{ id: "x", raw: 100, gzip: 50 }];
  const overRaw = evaluate([{ id: "x", label: "x", raw: 101, gzip: 50, files: 1 }], budgets);
  assert.equal(overRaw[0].status, "over budget");
  assert.equal(overRaw[0].over, true);
  const overGzip = evaluate([{ id: "x", label: "x", raw: 100, gzip: 51, files: 1 }], budgets);
  assert.equal(overGzip[0].over, true);
  const missing = evaluate([{ id: "y", label: "y", raw: 1, gzip: 1, files: 1 }], budgets);
  assert.equal(missing[0].status, "no budget");
  assert.equal(missing[0].over, true);
});

test("renderMarkdown lists every bundle with sizes and status", () => {
  const rows = evaluate(
    [{ id: "x", label: "`toSvg` only", raw: 2048, gzip: 1024, files: 1 }],
    [{ id: "x", raw: 4096, gzip: 2048 }],
  );
  const markdown = renderMarkdown(rows);
  assert.match(markdown, /## Bundle size/);
  assert.match(markdown, /`toSvg` only/);
  assert.match(markdown, /2\.0 KB/);
  assert.match(markdown, /4\.0 KB/);
  assert.match(markdown, /ok/);
});

test("every bundle has a budget entry and the budget file is valid JSON", () => {
  const budgets = loadBudgets(join(ROOT, "bundle-size-budget.json"));
  const ids = new Set(budgets.map((budget) => budget.id));
  for (const bundle of listBundles(ROOT)) {
    assert.ok(ids.has(bundle.id), `missing budget for ${bundle.id}`);
  }
  for (const budget of budgets) {
    assert.equal(Number.isInteger(budget.raw) && budget.raw > 0, true, `${budget.id} raw`);
    assert.equal(Number.isInteger(budget.gzip) && budget.gzip > 0, true, `${budget.id} gzip`);
  }
});

test("each bundle lists existing built files when packages are built", () => {
  const bundles = listBundles(ROOT);
  let built = false;
  try {
    readFileSync(join(ROOT, "packages/core/dist/render.js"));
    built = true;
  } catch {
    built = false;
  }
  if (!built) return; // packages not built here; CI runs "npm run packages" first
  for (const bundle of bundles) {
    assert.ok(bundle.files.length > 0, `${bundle.id} has files`);
    for (const file of bundle.files) {
      assert.ok(readFileSync(file).length > 0, `${bundle.id}: ${file} is not empty`);
    }
  }
});
