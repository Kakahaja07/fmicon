// Checks the size of the main package entry points against bundle-size-budget.json.
//
//   npm run packages && npm run size
//
// Measures the emitted (built) JavaScript for a few typical imports: the
// `toSvg` helper alone, one tree-shaken icon, the whole set, and one React/Vue
// component without counting React or Vue itself. Each bundle is the list of
// dist files a bundler would keep, concatenated; we report raw bytes and gzip
// bytes (level 9). The built files are plain ESM data + small helpers, so gzip
// is the size that matters to the browser.
//
// In CI the table is also written to $GITHUB_STEP_SUMMARY so it shows on the PR.
// How to update the budget: see "Bundle size budget" in CONTRIBUTING.md.

import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const BUDGET_FILE = join(ROOT, "bundle-size-budget.json");

function iconFiles(dir) {
  return readdirSync(dir)
    .filter((name) => name.endsWith(".js"))
    .sort()
    .map((name) => join(dir, name));
}

// Each bundle lists the dist files a bundler keeps for that import.
export function listBundles(root = ROOT) {
  const core = join(root, "packages/core/dist");
  const react = join(root, "packages/react/dist");
  const vue = join(root, "packages/vue/dist");
  return [
    {
      id: "fmicon:toSvg",
      label: "`toSvg` only",
      files: [join(core, "render.js")],
    },
    {
      id: "fmicon:home",
      label: "`home` and `toSvg`",
      files: [join(core, "render.js"), join(core, "icons/home.js")],
    },
    {
      id: "fmicon:all",
      label: "whole set (`fmicon/all`)",
      files: [join(core, "render.js"), ...iconFiles(join(core, "icons"))],
    },
    {
      id: "fmicon-react:home",
      label: "`Home` from `fmicon-react` (React not counted)",
      files: [join(react, "create-icon.js"), join(react, "render.js"), join(react, "icons/home.js")],
    },
    {
      id: "fmicon-vue:home",
      label: "`Home` from `fmicon-vue` (Vue not counted)",
      files: [join(vue, "create-icon.js"), join(vue, "render.js"), join(vue, "icons/home.js")],
    },
  ];
}

export function measureFiles(files) {
  const buffers = files.map((file) => readFileSync(file));
  const contents = Buffer.concat(buffers);
  return {
    raw: contents.length,
    gzip: gzipSync(contents, { level: 9 }).length,
    files: files.length,
  };
}

export function measureBundles(root = ROOT) {
  const bundles = listBundles(root);
  const missing = bundles.flatMap((bundle) => bundle.files).filter((file) => !existsSync(file));
  if (missing.length > 0) {
    throw new Error(
      `Built package files are missing (${missing[0]}). Run "npm run packages" before "npm run size".`,
    );
  }
  return bundles.map((bundle) => ({ ...bundle, ...measureFiles(bundle.files) }));
}

export function loadBudgets(file = BUDGET_FILE) {
  const data = JSON.parse(readFileSync(file, "utf8"));
  return data.budgets;
}

export function evaluate(measurements, budgets) {
  const budgetById = new Map(budgets.map((budget) => [budget.id, budget]));
  return measurements.map((measurement) => {
    const budget = budgetById.get(measurement.id);
    if (!budget) {
      return { ...measurement, budget: null, status: "no budget", over: true };
    }
    const overRaw = measurement.raw > budget.raw;
    const overGzip = measurement.gzip > budget.gzip;
    return {
      ...measurement,
      budget,
      status: overRaw || overGzip ? "over budget" : "ok",
      over: overRaw || overGzip,
    };
  });
}

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export function renderMarkdown(rows) {
  const lines = [
    "## Bundle size",
    "",
    "| Bundle | Raw | Budget | Gzip | Budget | Status |",
    "| --- | ---: | ---: | ---: | ---: | --- |",
  ];
  for (const row of rows) {
    const rawBudget = row.budget ? row.budget.raw : "-";
    const gzipBudget = row.budget ? row.budget.gzip : "-";
    lines.push(
      `| ${row.label} | ${formatKb(row.raw)} | ${typeof rawBudget === "number" ? formatKb(rawBudget) : rawBudget} | ${formatKb(row.gzip)} | ${typeof gzipBudget === "number" ? formatKb(gzipBudget) : gzipBudget} | ${row.status} |`,
    );
  }
  lines.push("");
  lines.push("Budgets live in `bundle-size-budget.json`; see CONTRIBUTING.md for how to update them.");
  return `${lines.join("\n")}\n`;
}

function main() {
  const args = process.argv.slice(2);
  const summaryFlag = args.indexOf("--summary");
  const summaryPath = summaryFlag >= 0 ? args[summaryFlag + 1] : process.env.GITHUB_STEP_SUMMARY;

  let rows;
  try {
    rows = evaluate(measureBundles(ROOT), loadBudgets(BUDGET_FILE));
  } catch (error) {
    console.error(`Bundle size check failed: ${error.message}`);
    process.exit(1);
  }

  const markdown = renderMarkdown(rows);
  process.stdout.write(markdown);
  if (summaryPath && summaryPath !== "-") {
    try {
      writeFileSync(summaryPath, markdown, { flag: "a" });
    } catch (error) {
      console.error(`Could not write the job summary: ${error.message}`);
    }
  }

  const failed = rows.filter((row) => row.over);
  if (failed.length > 0) {
    for (const row of failed) {
      const reasons = [];
      if (!row.budget) {
        reasons.push("no budget entry in bundle-size-budget.json");
      } else {
        if (row.raw > row.budget.raw) reasons.push(`raw ${row.raw} > ${row.budget.raw}`);
        if (row.gzip > row.budget.gzip) reasons.push(`gzip ${row.gzip} > ${row.budget.gzip}`);
      }
      console.error(`${row.id}: ${row.status} (${reasons.join(", ")})`);
    }
    console.error(
      "If the growth is intended, update bundle-size-budget.json in this PR and explain why in the description.",
    );
    process.exit(1);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
