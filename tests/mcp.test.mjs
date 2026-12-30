import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../packages/mcp/server.js";

// Compare with the icons that the server itself loads. After an install in packages/mcp
// that is another copy than the one at the root, and it can be another version.
const load = createRequire(new URL("../packages/mcp/server.js", import.meta.url));
const { iconBody } = load("fmicon");
const { icons } = load("fmicon/all");

// The tools are called through a client, like an AI assistant does, so the
// input checks and the default values are tested too.
const client = new Client({ name: "test", version: "1.0.0" });
const server = createServer();
const STYLES = ["linear", "outline", "bold", "bulk", "twotone", "broken", "glass", "glass-light", "duotone"];
const icon = (name) => icons.find((i) => i.name === name);

const call = (name, args = {}) => client.callTool({ name, arguments: args });
async function read(name, args) {
  const result = await call(name, args);
  assert.ok(!result.isError, result.content[0].text);
  return result.content[0].text;
}
const names = (text) => [...text.matchAll(/^- (\S+) \(/gm)].map((m) => m[1]);
const code = (text) => /```\w+\n([\s\S]*?)\n```/.exec(text)?.[1];

before(async () => {
  const [ours, theirs] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(theirs), client.connect(ours)]);
});
after(() => client.close());

test("the server offers its tools, all read-only", async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ["get_icon", "list_categories", "list_styles", "match_icons", "search_icons"]);
  for (const tool of tools) assert.equal(tool.annotations.readOnlyHint, true, tool.name);
});

test("search_icons puts the plain icon first and gives its component and page", async () => {
  const text = await read("search_icons", { query: "home" });
  const found = names(text);
  assert.equal(found[0], "home");
  assert.ok(found.length > 1 && found.length <= 10, `${found.length} results`);
  for (const name of found) assert.ok(icon(name), name);
  assert.match(text, /^- home \(.+\) · React: <Home \/> · https:\/\/fmicon\.dev\/icons\/linear\/home$/m);
});

test("search_icons knows everyday words and keeps to the limit", async () => {
  assert.equal(names(await read("search_icons", { query: "gear" }))[0], "setting-2");
  assert.equal(names(await read("search_icons", { query: "arrow", limit: 3 })).length, 3);
  assert.equal(names(await read("search_icons", { query: "arrow" })).length, 10); // The default.
});

test("search_icons says so when nothing matches", async () => {
  const text = await read("search_icons", { query: "zzqqxx" });
  assert.match(text, /^No icons matched "zzqqxx"/);
  assert.deepEqual(names(text), []);
});

test("search_icons tolerates small typos, ranked below exact and prefix matches", async () => {
  const exact = names(await read("search_icons", { query: "arrow" }));
  const typo = names(await read("search_icons", { query: "arow" }));
  assert.ok(typo.length > 0, "missing letter still finds icons");
  assert.ok(typo.every((name) => name.includes("arrow")));
  assert.equal(typo[0], exact[0]);
  assert.ok(names(await read("search_icons", { query: "arroww" })).length > 0, "extra letter");
  assert.ok(names(await read("search_icons", { query: "homr" }))[0].startsWith("home"), "swapped letters");
  assert.ok(names(await read("search_icons", { query: "settigns" }))[0].startsWith("setting"), "typo of a known word");
  assert.deepEqual(names(await read("search_icons", { query: "zzqqxx" })), [], "no near match, no results");
});

test("search_icons refuses an empty query and a limit out of range", async () => {
  for (const args of [{ query: "" }, {}, { query: "home", limit: 0 }, { query: "home", limit: 51 }]) {
    assert.equal((await call("search_icons", args)).isError, true, JSON.stringify(args));
  }
});

for (const style of STYLES) {
  test(`get_icon returns the ${style} SVG`, async () => {
    const svg = code(await read("get_icon", { name: "home", style }));
    assert.match(svg, /^<svg [^>]*viewBox="0 0 24 24"[^>]*>[\s\S]+<\/svg>$/);
    assert.ok(svg.includes(iconBody(icon("home"), { variant: style })), "the drawing is the one of this style");
  });
}

test("get_icon is linear, 24 px and hidden from screen readers by default", async () => {
  const text = await read("get_icon", { name: "home" });
  assert.match(text, /^home · linear · svg\n/);
  assert.match(code(text), /^<svg [^>]*width="24" height="24"/);
  assert.match(code(text), /aria-hidden="true"/);
});

test("get_icon applies size, colour, stroke width and an escaped title", async () => {
  const svg = code(await read("get_icon", { name: "home", size: 32, color: "#f00", strokeWidth: 2, title: "Home & away" }));
  assert.match(svg, /width="32" height="32"/);
  assert.match(svg, /stroke="#f00"/);
  assert.match(svg, /stroke-width="2"/);
  assert.match(svg, /<title>Home &amp; away<\/title>/);
});

test("get_icon gives code and an install command for each format", async () => {
  const cases = {
    react: ["npm i fmicon-react", 'import { ArrowRight } from "fmicon-react";', '<ArrowRight variant="bold" />'],
    "react-native": ["npm i fmicon-react-native react-native-svg", 'import { ArrowRight } from "fmicon-react-native";', '<ArrowRight variant="bold" />'],
    vue: ["npm i fmicon-vue", 'import { ArrowRight } from "fmicon-vue";', '<ArrowRight variant="bold" />'],
    svelte: ["npm i fmicon-svelte", 'import { arrowRight } from "fmicon";', '<Icon icon={arrowRight} variant="bold" />'],
    js: ["npm i fmicon", 'import { arrowRight } from "fmicon/icons/arrow-right";', 'variant: "bold"'],
  };
  for (const [format, [install, ...parts]] of Object.entries(cases)) {
    const text = await read("get_icon", { name: "arrow-right", format, style: "bold" });
    assert.ok(text.includes(`\nInstall: ${install}\n`), format);
    for (const part of parts) assert.ok(code(text).includes(part), `${format}: ${part}`);
  }
  const cdn = await read("get_icon", { name: "arrow-right", format: "cdn", style: "bold" });
  assert.match(code(cdn), /src="https:\/\/cdn\.fmicon\.dev\/svg\/bold\/arrow-right\.svg"/);
  assert.doesNotMatch(cdn, /Install:/);
});

test("get_icon takes an everyday word and names the icon it chose", async () => {
  assert.match(await read("get_icon", { name: "gear" }), /^\(Closest match for "gear": setting-2\)\n\nsetting-2 · linear · svg\n/);
});

test("get_icon explains an unknown icon and refuses an unknown style or format", async () => {
  assert.equal(await read("get_icon", { name: "zzqqxx" }), 'No icon called "zzqqxx". Call search_icons first.');
  for (const args of [{ style: "neon" }, { format: "angular" }, { size: 4 }]) {
    assert.equal((await call("get_icon", { name: "home", ...args })).isError, true, JSON.stringify(args));
  }
});

test("match_icons picks one icon for each label, in order", async () => {
  const text = await read("match_icons", { labels: ["Dashboard", "Preferences", "Settings", "zzqqxx"] });
  const rows = text.split("\n").slice(0, 4);
  assert.equal(rows[0], "- Dashboard → element-3 · <Element3 />");
  assert.equal(rows[1], "- Preferences → setting-2 · <Setting2 />");
  assert.equal(rows[2], "- Settings → settings · <Settings />"); // An icon with that very name comes first.
  assert.equal(rows[3], "- zzqqxx → no match");
  assert.equal((await call("match_icons", { labels: [] })).isError, true);
});

test("list_styles describes every style that get_icon takes", async () => {
  const text = await read("list_styles");
  assert.deepEqual([...text.matchAll(/^- ([\w-]+): \S/gm)].map((m) => m[1]), STYLES);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.find((t) => t.name === "get_icon").inputSchema.properties.style.enum, STYLES);
});

test("list_categories counts every icon once, under a readable name", async () => {
  const text = await read("list_categories");
  const rows = [...text.matchAll(/^- (.+): (\d+)$/gm)].map(([, label, count]) => [label, Number(count)]);
  assert.equal(rows.length, new Set(icons.map((i) => i.category)).size);
  assert.ok(rows.every(([, count]) => count > 0));
  assert.equal(rows.reduce((sum, [, count]) => sum + count, 0), icons.length);
  assert.ok(rows.some(([label]) => label === "Essentials"), "a label, not the slug in the data");
});

test("list_categories lists the icons of one category, by label or slug", async () => {
  const expected = icons.filter((i) => i.category === "essetional").map((i) => i.name);
  for (const category of ["Essentials", "essentials", "essetional"]) {
    assert.equal(await read("list_categories", { category }), `Essentials (${expected.length}): ${expected.join(", ")}`);
  }
  assert.equal(await read("list_categories", { category: "nope" }), 'No category "nope".');
});
