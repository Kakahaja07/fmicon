import assert from "node:assert/strict";
import { test } from "node:test";
import { toSprite, symbolId, spritePrefix } from "../packages/core/runtime/sprite.js";
import { iconBody } from "../packages/core/runtime/render.js";

const path = '<path d="M1 1h2" stroke="currentColor" stroke-width="1.5"/>';
const home = { name: "home", variants: { linear: path, bold: path } };
const heart = { name: "heart", variants: { linear: path, bold: path } };
const all = [home, heart];

test("symbolId prefixes the icon name", () => {
  assert.equal(spritePrefix, "fmicon");
  assert.equal(symbolId("home"), "fmicon-home");
  assert.equal(symbolId("home", "icon"), "icon-home");
});

test("toSprite wraps each icon in a symbol inside a hidden svg", () => {
  const sprite = toSprite([home, heart]);
  assert.match(sprite, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" aria-hidden="true" style="display:none">/);
  assert.match(sprite, /<symbol id="fmicon-home" viewBox="0 0 24 24">/);
  assert.match(sprite, /<symbol id="fmicon-heart" viewBox="0 0 24 24">/);
  assert.match(sprite, new RegExp(`<symbol id="fmicon-home" viewBox="0 0 24 24">${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</symbol>`));
  assert.match(sprite, /<\/svg>\n$/);
  assert.equal(sprite.match(/<symbol /g).length, 2);
});

test("toSprite resolves icon names and refuses unknown ones", () => {
  const sprite = toSprite(["home", "heart"], { icons: all });
  assert.match(sprite, /id="fmicon-home"/);
  assert.match(sprite, /id="fmicon-heart"/);
  assert.throws(() => toSprite(["home", "nope"], { icons: all }), {
    name: "Error",
    message: 'fmicon: unknown icon "nope"',
  });
  assert.throws(() => toSprite(["home"]), /^Error: fmicon: unknown icon "home"$/);
});

test("toSprite applies variant, colour and stroke width, and a custom prefix", () => {
  const sprite = toSprite([home], { variant: "bold", color: "#1265ec", strokeWidth: 2, prefix: "fmi" });
  assert.equal(sprite.includes("currentColor"), false);
  assert.match(sprite, /id="fmi-home"/);
  assert.match(sprite, /<symbol id="fmi-home" viewBox="0 0 24 24"><path d="M1 1h2" stroke="#1265ec" stroke-width="1\.5"\/><\/symbol>/);
  assert.equal(toSprite([home], { variant: "linear", color: "#f00" }).includes("stroke=\"#f00\""), true);
  assert.equal(toSprite([home], { variant: "linear", strokeWidth: 2 }).includes('stroke-width="2"'), true);
});

test("toSprite refuses an unknown variant and an empty list", () => {
  assert.throws(() => toSprite([home], { variant: "neon" }), /^Error: fmicon: unknown variant "neon" for icon "home"$/);
  assert.throws(() => toSprite([]), /^Error: fmicon: toSprite needs at least one icon$/);
  assert.throws(() => toSprite(), /^Error: fmicon: toSprite needs at least one icon$/);
});

test("toSprite keeps one symbol per icon name", () => {
  const sprite = toSprite([home, home, heart]);
  assert.equal(sprite.match(/<symbol /g).length, 2);
});

test("a symbol body matches iconBody so sprites and toSvg agree", () => {
  const sprite = toSprite([home], { variant: "linear" });
  assert.ok(sprite.includes(`<symbol id="fmicon-home" viewBox="0 0 24 24">${iconBody(home)}</symbol>`));
});
