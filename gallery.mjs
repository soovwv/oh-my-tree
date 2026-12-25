// Redraws the pictures and chance tables used by the READMEs. Usage: node gallery.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { BIRDS, ITEMS, PALETTE, PETS, TOPPERS } from "./catalog.mjs";
import { SEASONS } from "./seasons.mjs";
import { SHAPES, SPECIES, pixels, renderTree } from "./tree.mjs";

// One person, four seasons.
const best = "2026-12-01T00:00:00Z";
for (const season of Object.keys(SEASONS)) writeFileSync(`docs/${season.toLowerCase()}.svg`, renderTree("you", best, Infinity, 30, season));

const pal = { ...PALETTE, 1: "#ff9ed2", 2: "#ffe27a", 3: "#b87297" };
let y = 0, body = "";
for (const [title, list, cell, px = 4] of [["Items", ITEMS, 76], ["Toppers", TOPPERS, 104], ["Pets", PETS, 92], ["Birds", BIRDS.map((b) => ({ ...b, art: b.wings[0] })), 138, 3]]) {
  body += `<text x="14" y="${y + 24}" font-size="14" font-weight="700">${title}</text>`;
  const height = Math.max(...list.map((x) => (x.art.length + (x.legs?.[0].length ?? 0)) * px));
  const per = Math.floor(836 / cell), lines = Math.ceil(list.length / per);
  list.forEach((x, n) => {
    const i = n % per, down = Math.floor(n / per) * (height + 36);
    const rows = [...x.art, ...(x.legs?.[0] ?? [])], left = 14 + i * cell + (cell - x.art[0].length * px) / 2, base = y + 36 + height + down;
    body += `<g transform="translate(${left},${base - rows.length * px})">${pixels(rows, px, { pal: { ...pal, ...x.colors } })}</g>` +
      `<text x="${14 + i * cell + cell / 2}" y="${base + 15}" font-size="9" text-anchor="middle">${x.name}</text>` +
      `<text x="${14 + i * cell + cell / 2}" y="${base + 27}" font-size="9" text-anchor="middle" fill="#ffe27a">${x.chance}%</text>`;
  });
  y += 36 + height + 40 + (lines - 1) * (height + 36);
}
writeFileSync("docs/catalog.svg", `<svg xmlns="http://www.w3.org/2000/svg" width="864" height="${y}" viewBox="0 0 864 ${y}" role="img" aria-label="Every item, topper, pet and bird with its chance"><rect width="864" height="${y}" rx="10" fill="#26406f"/><g fill="#fff" font-family="ui-monospace,Menlo,Consolas,monospace">${body}</g></svg>\n`);

const row = (list) => list.map((x) => `${x.name} ${x.chance ?? x.weight}%`).join(" · ");
const rows = [["Christmas trees", SHAPES], ["Colours", SPECIES], ["Decorations", ITEMS], ["Toppers", TOPPERS], ["Winter animals", PETS]];
for (const season of ["Spring", "Summer", "Autumn"]) rows.push([`${season} trees`, SEASONS[season].trees], [`${season} animals`, SEASONS[season].pets]);
rows.push(["Birds", BIRDS]);
const chances = `<!-- chances: node gallery.mjs -->\n${rows.map(([k, l]) => `- **${k}:** ${row(l)}`).join("\n")}\n<!-- /chances -->`;
for (const file of ["README.md", "README.ko.md"]) {
  const text = readFileSync(file, "utf8"), next = text.replace(/<!-- chances[^]*?\/chances -->/, () => chances);
  if (!text.includes("<!-- /chances -->")) throw new Error(`${file}: chances markers missing`);
  writeFileSync(file, next);
}
