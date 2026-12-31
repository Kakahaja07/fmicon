import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { after, before, test } from "node:test";
import ts from "typescript";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../packages/mcp/server.js";

// Searches go through a client, as in mcp.test.mjs, so these test what an AI assistant gets back.
const load = createRequire(new URL("../packages/mcp/server.js", import.meta.url));
const { icons } = load("fmicon/all");
const client = new Client({ name: "test", version: "1.0.0" });
const server = createServer();

// Read the source before JavaScript overwrites duplicate keys. A text pattern can
// also miss the very entries we need to flag, such as an uppercase alias.
function readSynonyms(source) {
  const file = ts.createSourceFile("server.js", source, ts.ScriptTarget.Latest);
  const table = file.statements.filter(ts.isVariableStatement)
    .flatMap((statement) => statement.declarationList.declarations)
    .find((entry) => entry.name.text === "SYNONYMS")?.initializer;
  assert.ok(table && ts.isObjectLiteralExpression(table), "Expected the SYNONYMS table in server.js");
  return table.properties.map((entry) => {
    assert.ok(ts.isPropertyAssignment(entry) && (ts.isIdentifier(entry.name) || ts.isStringLiteral(entry.name))
      && ts.isStringLiteral(entry.initializer), `Unexpected synonym: ${entry.getText(file)}`);
    return [entry.name.text, entry.initializer.text];
  });
}

const SYNONYMS = readSynonyms(readFileSync(new URL("../packages/mcp/server.js", import.meta.url), "utf8"));

const names = (text) => [...text.matchAll(/^- (\S+) \(/gm)].map((m) => m[1]);
async function search(query, limit) {
  const result = await client.callTool({ name: "search_icons", arguments: { query, ...(limit && { limit }) } });
  assert.ok(!result.isError, result.content[0].text);
  return result.content[0].text;
}
const first = async (query) => names(await search(query, 3))[0];

before(async () => {
  const [ours, theirs] = InMemoryTransport.createLinkedPair();
  await Promise.all([server.connect(theirs), client.connect(ours)]);
});
after(() => client.close());

test("each alias is claimed once", () => {
  const owners = new Map();
  for (const [alias, icon] of SYNONYMS) {
    assert.ok(!owners.has(alias), `Alias "${alias}" belongs to both "${owners.get(alias)}" and "${icon}"`);
    owners.set(alias, icon);
  }
});

// Existing search behavior, pending a decision on #215. Pin the exact pairs
// so a different target, a new alias or a new icon cannot inherit an exception.
const repeats = `activity add archive bag barcode book bookmark box brush calendar call camera card chart clock
  cloud code command copy crown danger document export eye filter folder gallery gift health heart home import
  key keyboard link location lock login logout map menu message messages microphone mobile monitor moon more
  music note notification paperclip pause play printer receipt refresh scan share shop sort star sun tag timer
  trash truck unlock user video wallet wifi`.split(/\s+/);
const redirects = [
  "settings:setting-2", "setting:setting-2", "profile:profile-circle", "like:heart", "check:tick-circle",
  "ok:tick-circle", "edit:edit-2", "clipboard:copy", "send:send-2", "house:home", "image:gallery",
  "money:moneys", "graph:chart", "sound:volume-high", "volume:volume-high", "terminal:command",
  "award:medal", "security:shield-tick", "shield:shield-tick", "task:task-square", "bill:receipt",
  "next:arrow-right", "forward:arrow-right", "previous:arrow-left",
];

test("aliases introduce no new conflicts with catalogue names or slugs", () => {
  const catalogue = JSON.parse(readFileSync(new URL("../packages/svg/icons.json", import.meta.url), "utf8"));
  const names = new Set(catalogue.flatMap(({ name, slug }) => [name, slug]));
  const known = new Set([...redirects, ...repeats.map((name) => `${name}:${name}`)]);
  for (const [alias, icon] of SYNONYMS) {
    if (!names.has(alias)) continue;
    assert.ok(known.delete(`${alias}:${icon}`), `Alias "${alias}" for "${icon}" shadows icon "${alias}"`);
  }
  assert.deepEqual([...known], [], "Remove resolved name conflicts from the list");
});

test("aliases use lowercase letters, numbers and single hyphens", () => {
  const known = new Set(["sign out:logout", "sign in:login", "phone_device:mobile"]);
  for (const [alias, icon] of SYNONYMS) {
    if (/^[a-z0-9]+(-[a-z0-9]+)*$/.test(alias)) continue;
    assert.ok(known.delete(`${alias}:${icon}`), `Invalid alias "${alias}" for "${icon}"`);
  }
  assert.deepEqual([...known], [], "Remove corrected spellings from the list");
});

test("every synonym points to an icon that exists", () => {
  assert.ok(SYNONYMS.length > 100, `Only ${SYNONYMS.length} synonyms were read from server.js`);
  const known = new Set(icons.map((icon) => icon.name));
  const broken = SYNONYMS.filter(([, name]) => !known.has(name)).map(([word, name]) => `${word} -> ${name}`);
  assert.deepEqual(broken, [], "These synonyms name an icon that is not in fmicon/all");
});

test("search_icons puts the synonym's icon first for every synonym", async () => {
  const wrong = [];
  for (const [word, name] of SYNONYMS) {
    const found = await first(word);
    if (found !== name) wrong.push(`"${word}" gave ${found}, not ${name}`);
  }
  assert.deepEqual(wrong, []);
});

test("search_icons finds the everyday words for the same icon", async () => {
  for (const word of ["trash", "delete", "remove", "bin", "garbage"]) assert.equal(await first(word), "trash", word);
  for (const word of ["settings", "gear", "cog", "preferences"]) assert.equal(await first(word), "setting-2", word);
  assert.equal(await first("bell"), "notification");
  assert.equal(await first("hamburger"), "menu");
  assert.equal(await first("sign out"), "logout");
});

test("search_icons ignores case and spaces around the query", async () => {
  assert.equal(await first("TRASH"), "trash");
  assert.equal(await first("Gear"), "setting-2");
  assert.equal(await first("Sign Out"), "logout");
  assert.equal(await first("  settings  "), "setting-2");
});

test("search_icons matches plurals and parts of names", async () => {
  assert.equal(await first("hearts"), "heart");
  assert.equal(await first("notifications"), "notification");
  assert.equal(await first("calen"), "calendar");
  assert.equal(await first("arrow righ"), "arrow-right");
  const found = names(await search("wall", 5));
  assert.equal(found.length, 5);
  for (const name of found) assert.match(name, /wall/);
});

test("search_icons answers a nonsense query with no results, not an error", async () => {
  for (const query of ["zzqqxx", "!!!", "😀", "x".repeat(200)]) {
    const text = await search(query);
    assert.deepEqual(names(text), [], query);
    assert.match(text, /^No icons matched/, query);
  }
});
