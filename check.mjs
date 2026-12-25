// Self-check: rolls, growth, and the rules the catalog has to follow. Usage: node check.mjs
import assert from "node:assert/strict";
import { BIRDS, ITEMS, PALETTE, PETS, TOPPERS } from "./catalog.mjs";
import { plant } from "./grow.mjs";
import { SEASONS, seasonOf } from "./seasons.mjs";
import { renderTree, traits } from "./tree.mjs";

const STEP = 7;

const AT = "2026-12-24T00:00:00Z";
const items = (svg) => svg.match(/^<g class="item">.*$/gm) ?? [];
const total = (svg) => Number(svg.match(/>\d+\/(\d+)</)[1]);
// The scene with decorations and the progress text removed: must not depend on commits.
const bare = (svg) => svg.replace(/^<g class="item">.*\n/gm, "").replace(/^<text x="584".*\n/gm, "").replace(/^\n/gm, "");

assert.equal(renderTree("soovwv", AT, 30), renderTree("soovwv", AT, 30));
assert.equal(JSON.stringify(traits("soovwv", AT)), JSON.stringify(traits("SoOvWv", AT)));
assert.notEqual(renderTree("soovwv", AT), renderTree("soovwv", "2026-12-24T00:00:01Z"));
for (const bad of ["", "-a", "a b", "<svg>", 'x"y', "a".repeat(40)]) assert.throws(() => renderTree(bad, AT, 1), /valid/);
for (const bad of [undefined, "", "today", "2026-99-99T00:00:00Z", `${AT}<x>`]) assert.throws(() => renderTree("soovwv", bad, 1), /PLANTED/);
for (const bad of [-1, NaN, "x"]) assert.throws(() => renderTree("soovwv", AT, bad), /non-negative/);

for (const bad of [0, -3, 1.5, NaN, "9"]) assert.throws(() => renderTree("soovwv", AT, 1, bad), /every/);

// Planting: remembered within a year, replanted in a new one, and an explicit time always wins.
const now = new Date("2026-12-25T10:20:30.456Z");
assert.equal(plant({ now }), "2026-12-25T10:20:30Z");
assert.equal(plant({ saved: AT + "\n", now }), AT);
assert.equal(plant({ saved: AT, now: new Date("2027-01-01T00:17:00Z") }), "2027-01-01T00:17:00Z");
assert.equal(plant({ input: "2025-12-01T00:00:00Z", saved: AT, now }), "2025-12-01T00:00:00Z");

// Seasons: every month has one, and each one grows a step at a time like the Christmas tree does.
assert.deepEqual(Array.from({ length: 12 }, (_, m) => seasonOf(new Date(Date.UTC(2026, m, 15)))[1]).join(""), "iippp" + "uuu" + "uuu" + "i");
assert.throws(() => renderTree("soovwv", AT, 1, 30, "Monsoon"), /season/);
for (const [season, s] of Object.entries(SEASONS)) {
  if (!s.trees) continue;
  const seen = {};
  for (let i = 0; i < 5000; i++) { const y = traits(`user${i}`, AT).year[season]; for (const k of ["tree", "pet"]) seen[`${k}:${y[k].name}`] = (seen[`${k}:${y[k].name}`] ?? 0) + 1; }
  for (const [k, list] of [["tree", s.trees], ["pet", s.pets]]) {
    assert.equal(list.reduce((sum, x) => sum + x.chance, 0), 100, `${season} ${k} chances`);
    for (const x of list) {
      const p = x.chance / 100, got = (seen[`${k}:${x.name}`] ?? 0) / 5000;
      assert.ok(Math.abs(got - p) < 5 * Math.sqrt((p * (1 - p)) / 5000), `${season} ${x.name}: ${got}`);
      for (const rows of [x.art, ...(x.legs ?? [])]) assert.ok(rows.every((row) => row.length === x.art[0].length && [...row].every((c) => c === "." || c in { ...PALETTE, ...x.colors })), `${season} ${x.name} art`);
    }
  }
  const range = {};
  for (let i = 0; i < 120; i++) {
    const name = `user${i}`, full = renderTree(name, AT, Infinity, 7, season), n = total(full), kind = traits(name, AT).year[season].tree.name;
    range[kind] = [Math.min(range[kind]?.[0] ?? 99, n), Math.max(range[kind]?.[1] ?? 0, n)];
    assert.ok(!/NaN|undefined/.test(full), `${season} ${name}`);
    let prev = [];
    for (let k = 0; k <= n; k++) {
      const svg = renderTree(name, AT, k * 7, 7, season), now = items(svg);
      assert.equal(now.length, k, name);
      assert.ok(prev.every((p) => now.includes(p)), `${season} ${name} moved something at ${k}`);
      assert.equal(bare(svg), bare(full), `${season} ${name}`);
      prev = now;
    }
  }
  console.log(season, JSON.stringify(range));
}

const N = 5000, tally = {};
for (let i = 0; i < N; i++) {
  const t = traits(`user${i}`, AT), px = Math.floor(276 / t.half.length);
  assert.ok(t.half.every(Number.isInteger) && t.lean.every(Number.isInteger) && t.lean.length === t.half.length, `user${i}`);
  // Nothing may stick out of the 600px frame.
  assert.ok(t.half.every((h, r) => 300 + (Math.abs(t.lean[r]) + h + 1.5) * px <= 600), `user${i} too wide`);
  for (const [k, v] of Object.entries({ shape: t.shape, colour: t.species.name, pattern: t.pattern.name, base: t.base, snow: t.snow, pet: t.pet.name, bird: t.bird.name, topper: t.topper.name })) (tally[k] ??= {})[v] = (tally[k][v] ?? 0) + 1;
  for (const item of t.items) (tally.item ??= {})[item.name] = (tally.item[item.name] ?? 0) + 1;
}
// The catalog: chances add up to 100, art is rectangular and uses known colours, and rolls match the stated chances.
for (const [key, list, extra] of [["item", ITEMS, "123"], ["topper", TOPPERS, ""], ["pet", PETS, ""], ["bird", BIRDS, ""]]) {
  assert.equal(list.reduce((s, x) => s + x.chance, 0), 100, `${key} chances`);
  const rolls = Object.values(tally[key]).reduce((s, x) => s + x, 0);
  for (const x of list) {
    const frames = x.wings ?? [x.art, ...(x.legs ?? []).filter((l) => l[0])];
    for (const rows of frames) {
      assert.ok(rows.every((row) => row.length === frames[0][0].length), `${x.name} is ragged: ${rows.map((row) => row.length)}`);
      assert.ok([...rows.join("")].every((c) => c === "." || extra.includes(c) || c in { ...PALETTE, ...x.colors }), `${x.name} colour`);
    }
    const p = x.chance / 100, got = (tally[key][x.name] ?? 0) / rolls;
    assert.ok(Math.abs(got - p) < 5 * Math.sqrt((p * (1 - p)) / rolls), `${x.name}: ${got} vs ${p}`);
  }
}

const seen = new Set(), range = {};
for (let i = 0; i < 210; i++) {
  const name = `user${i}`, full = renderTree(name, AT), n = total(full), kind = traits(name, AT).shape;
  const [lo, hi] = range[kind] ?? [99, 0];
  range[kind] = [Math.min(lo, n), Math.max(hi, n)];
  seen.add(full.replaceAll(name, ""));
  assert.ok(!/NaN|undefined/.test(full), name);
  assert.equal(items(full).length, n, name);
  // Nothing left off the tree may be rarer than something on it.
  const hung = [...full.matchAll(/data-item="([^"]+)"/g)].map((m) => m[1]), left = traits(name, AT).items.map((x) => x.name);
  for (const x of hung) left.splice(left.indexOf(x), 1);
  const chance = (x) => ITEMS.find((y) => y.name === x).chance;
  assert.ok(!left.length || Math.max(...hung.map(chance)) <= Math.min(...left.map(chance)), `${name} dropped a rarer item`);
  let prev = [];
  for (let k = 0; k <= n; k++) {
    const svg = renderTree(name, AT, k * STEP, STEP), now = items(svg);
    // Exactly one more item per step, and everything already hung is unchanged and in place.
    assert.equal(now.length, k, name);
    assert.ok(prev.every((p) => now.includes(p)), `${name} moved an item at ${k}`);
    assert.equal(bare(svg), bare(full), `${name} scene changed at ${k}`);
    assert.equal(items(renderTree(name, AT, k * STEP + STEP - 1, STEP)).length, k, name);
    assert.equal(svg.includes('class="top"'), k === n, `${name} topper must be last`);
    prev = now;
  }
}
assert.equal(seen.size, 210);
console.log("ok: every growth step checked for 210 users; items per finished tree:", JSON.stringify(range));
for (const [k, v] of Object.entries(tally)) {
  const sum = Object.values(v).reduce((s, c) => s + c, 0);
  console.log(k, Object.entries(v).map(([n, c]) => `${n} ${((c / sum) * 100).toFixed(1)}%`).join(", "));
}
