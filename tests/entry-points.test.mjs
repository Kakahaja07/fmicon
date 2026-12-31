import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { registerHooks } from "node:module";
import { test } from "node:test";
import { compile } from "svelte/compiler";
import { fileURLToPath } from "node:url";

// Tests for the entry points the npm packages declare in their package.json.
// They run against the built packages in packages/<pkg>/dist, which `npm run
// packages` writes (CI runs it before `npm test`). Nothing is loaded from the
// npm registry: the packages are imported from packages/<pkg> by path.
//
// fmicon-mcp is not covered here: its package.json has no exports, and its
// `main` (index.js) is the stdio server bin, which waits on stdin when
// imported. Its server module is covered by tests/mcp.test.mjs.

const ROOT = new URL("../", import.meta.url);
const CORE = new URL("packages/core/dist/", ROOT);

// Let a package import `fmicon` and `fmicon/icons/*` from the built core package
// instead of node_modules, so the entry points are tested against this build.
// Also stand in for react-native-svg, which only runs inside React Native, and
// compile .svelte files so the Svelte entry point can be imported in Node.
registerHooks({
  resolve(specifier, context, next) {
    if (specifier === "react-native-svg") {
      const stub = "export function SvgXml() { return null; }";
      return { url: `data:text/javascript,${encodeURIComponent(stub)}`, shortCircuit: true };
    }
    if (specifier === "fmicon") return { url: new URL("index.js", CORE).href, shortCircuit: true };
    if (specifier === "fmicon/all") return { url: new URL("all.js", CORE).href, shortCircuit: true };
    if (specifier.startsWith("fmicon/icons/")) {
      const slug = specifier.slice("fmicon/icons/".length);
      return { url: new URL(`icons/${slug}.js`, CORE).href, shortCircuit: true };
    }
    return next(specifier, context);
  },
  load(url, context, next) {
    if (url.endsWith(".svelte")) {
      const source = readFileSync(fileURLToPath(url), "utf8");
      const compiled = compile(source, { filename: "Icon.svelte", generate: "server" });
      return { format: "module", source: compiled.js.code, shortCircuit: true };
    }
    return next(url, context);
  },
});

const readJson = (url) => JSON.parse(readFileSync(url, "utf8"));

const packages = readdirSync(new URL("packages/", ROOT), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && entry.name !== "mcp")
  .map((entry) => ({
    dir: entry.name,
    base: new URL(`packages/${entry.name}/`, ROOT),
    manifest: readJson(new URL(`packages/${entry.name}/package.json`, ROOT)),
  }));

const STYLES = ["linear", "outline", "bold", "bulk", "twotone", "broken", "glass", "glass-light", "duotone", "color"];

/** The path an exports value points to, picking the default condition in an object. */
function target(value) {
  if (typeof value === "string") return value;
  return value.default ?? value.browser ?? value.import ?? value.svelte;
}

/** Fails with a useful hint when a package has not been built. */
function built(url, what) {
  assert.ok(
    existsSync(url),
    `${fileURLToPath(url)} is missing (${what}). Run \`npm run packages\` before \`npm test\`.`,
  );
}

for (const { dir, base, manifest } of packages) {
  test(`${manifest.name}: package.json declares exports and built entry files`, () => {
    assert.ok(manifest.exports && typeof manifest.exports === "object", `${dir}/package.json has no exports`);
    assert.ok(Object.keys(manifest.exports).length > 0, `${dir}/package.json has empty exports`);
    if (manifest.main) built(new URL(manifest.main, base), `${manifest.name} main`);
    if (manifest.module) built(new URL(manifest.module, base), `${manifest.name} module`);
    if (manifest.types) built(new URL(manifest.types, base), `${manifest.name} types`);
  });

  for (const [key, value] of Object.entries(manifest.exports ?? {})) {
    if (key === "./package.json") {
      test(`${manifest.name}: ./package.json is readable and names the package`, () => {
        const file = new URL(target(value).replace(/^\.\//, ""), base);
        built(file, `${manifest.name} ./package.json`);
        const json = readJson(file);
        assert.equal(json.name, manifest.name);
        assert.equal(json.version, manifest.version);
      });
      continue;
    }

    if (key.includes("*")) {
      if (dir === "svg") {
        test(`${manifest.name}: ./icons/* resolves an SVG file`, () => {
          const sample = "linear/home.svg";
          const file = new URL(target(value).replace("*", sample).replace(/^\.\//, ""), base);
          built(file, `${manifest.name} ${key}`);
          const svg = readFileSync(file, "utf8");
          assert.match(svg, /^<svg\b/);
          assert.match(svg, /viewBox="0 0 24 24"/);
        });
      } else {
        const expected = dir === "core" ? ["home"] : ["Home", "HomeIcon"];
        test(`${manifest.name}: ./icons/* imports one icon module with its exports`, async () => {
          const js = new URL(target(value).replace("*", "home").replace(/^\.\//, ""), base);
          built(js, `${manifest.name} ${key}`);
          if (typeof value === "object" && value.types) {
            const types = new URL(value.types.replace("*", "home").replace(/^\.\//, ""), base);
            built(types, `${manifest.name} ${key} types`);
          }
          const mod = await import(js.href);
          assert.deepEqual(Object.keys(mod).sort(), [...expected].sort());
          for (const name of expected) assert.ok(mod[name], `${manifest.name} ${key}: missing export ${name}`);
        });
      }
      continue;
    }

    if (key === "." || key === "./all") {
      test(`${manifest.name}: ${key} imports with its exports`, async () => {
        const file = new URL(target(value).replace(/^\.\//, ""), base);
        built(file, `${manifest.name} ${key}`);
        if (typeof value === "object" && value.types) {
          built(new URL(value.types.replace(/^\.\//, ""), base), `${manifest.name} ${key} types`);
        }
        const mod = await import(file.href);
        if (key === "./all") {
          const index = readJson(new URL("packages/svg/icons.json", ROOT));
          assert.ok(Array.isArray(mod.icons), "fmicon/all must export the icons array");
          assert.equal(mod.icons.length, index.length);
          assert.ok(mod.icons.some((icon) => icon.name === "home"));
          for (const icon of mod.icons) {
            assert.ok(icon.name && icon.category && icon.variants, "an icon in fmicon/all is incomplete");
            for (const style of STYLES) assert.ok(icon.variants[style], `${icon.name} has no ${style} variant`);
          }
          assert.equal(typeof mod.getIconNames, "function", "fmicon/all must export getIconNames");
          assert.deepEqual(mod.getIconNames(), index.map((icon) => icon.name));
          assert.deepEqual(
            mod.getIconNames("security"),
            index.filter((icon) => icon.category === "security").map((icon) => icon.name),
          );
          assert.ok(mod.getIconNames("security").includes("lock"));
          assert.deepEqual(mod.getIconNames("no-such-category"), []);
          return;
        }
        switch (manifest.name) {
          case "fmicon":
            assert.equal(typeof mod.toSvg, "function");
            assert.equal(typeof mod.iconBody, "function");
            assert.deepEqual(mod.variants, STYLES);
            assert.equal(mod.home.name, "home");
            break;
          case "fmicon-react":
          case "fmicon-vue":
          case "fmicon-react-native":
            assert.ok(mod.Home, `${manifest.name} must export Home`);
            assert.ok(mod.HomeIcon, `${manifest.name} must export HomeIcon`);
            assert.ok(mod.Lock, `${manifest.name} must export Lock`);
            break;
          case "fmicon-svelte":
            assert.ok(mod.Icon, "fmicon-svelte must export Icon");
            break;
          default:
            assert.ok(Object.keys(mod).length > 0, `${manifest.name} exports nothing`);
        }
      });
      continue;
    }

    if (key === "./icons.json") {
      test(`${manifest.name}: ${key} is readable JSON with the icon list`, () => {
        const file = new URL(target(value).replace(/^\.\//, ""), base);
        built(file, `${manifest.name} ${key}`);
        const icons = readJson(file);
        assert.ok(Array.isArray(icons) && icons.length > 0);
        assert.ok(icons.some((icon) => icon.slug === "home"));
      });
    }
  }
}
