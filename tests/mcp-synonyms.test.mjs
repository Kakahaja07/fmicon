import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { after, before, test } from "node:test";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { createServer } from "../packages/mcp/server.js";

// Searches go through a client, as in mcp.test.mjs, so these test what an AI assistant gets back.
const load = createRequire(new URL("../packages/mcp/server.js", import.meta.url));
const { icons } = load("fmicon/all");
const client = new Client({ name: "test", version: "1.0.0" });
const server = createServer();

// The SYNONYMS table in server.js, read as text, since the server does not export it.
const source = readFileSync(new URL("../packages/mcp/server.js", import.meta.url), "utf8");
const start = source.indexOf("const SYNONYMS = {");
const table = source.slice(start, source.indexOf("\n};", start));
const SYNONYMS = [...table.matchAll(/(?:"([^"]+)"|([a-z_]+)):\s*"([^"]+)"/g)].map((m) => [m[1] ?? m[2], m[3]]);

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

test("every synonym points to an icon that exists", () => {
  assert.ok(SYNONYMS.length > 100, `Only ${SYNONYMS.length} synonyms were read from server.js, so the pattern no longer fits`);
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
