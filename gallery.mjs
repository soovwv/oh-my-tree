// Redraws the pictures and chance tables used by the READMEs. Usage: node gallery.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { ITEMS, PALETTE, PETS, TOPPERS } from "./catalog.mjs";
import { SHAPES, SPECIES, pixels, renderTree, traits } from "./tree.mjs";

// One finished tree of each silhouette, each with a different pet and colour where the rolls allow.
const pets = new Set(), colours = new Set();
SHAPES.forEach(({ name: shape }, i) => {
  const times = Array.from({ length: 1440 }, (_, m) => new Date(Date.UTC(2026, 11, 1 + i, 0, m)).toISOString().replace(".000Z", "Z"));
  const ours = times.filter((t) => traits("you", t).shape === shape);
  const fresh = (t) => { const x = traits("you", t); return (pets.has(x.pet.name) ? 0 : 1) + (colours.has(x.species.name) ? 0 : 1); };
  const best = ours.reduce((a, b) => (fresh(b) > fresh(a) ? b : a));
  pets.add(traits("you", best).pet.name);
  colours.add(traits("you", best).species.name);
  writeFileSync(`docs/${shape.toLowerCase()}.svg`, renderTree("you", best));
  if (i === 0) [0, 4, 10].forEach((k) => writeFileSync(`docs/grow-${k}.svg`, renderTree("you", best, k * 30)));
});

const pal = { ...PALETTE, 1: "#ff9ed2", 2: "#ffe27a", 3: "#b87297" };
let y = 0, body = "";
for (const [title, list, cell] of [["Items", ITEMS, 76], ["Toppers", TOPPERS, 104], ["Pets", PETS, 92]]) {
  body += `<text x="14" y="${y + 24}" font-size="14" font-weight="700">${title}</text>`;
  const height = Math.max(...list.map((x) => (x.art.length + (x.legs?.[0].length ?? 0)) * 4));
  list.forEach((x, i) => {
    const rows = [...x.art, ...(x.legs?.[0] ?? [])], left = 14 + i * cell + (cell - x.art[0].length * 4) / 2, base = y + 36 + height;
    body += `<g transform="translate(${left},${base - rows.length * 4})">${pixels(rows, 4, { pal: { ...pal, ...x.colors } })}</g>` +
      `<text x="${14 + i * cell + cell / 2}" y="${base + 15}" font-size="9" text-anchor="middle">${x.name}</text>` +
      `<text x="${14 + i * cell + cell / 2}" y="${base + 27}" font-size="9" text-anchor="middle" fill="#ffe27a">${x.chance}%</text>`;
  });
  y += 36 + height + 40;
}
writeFileSync("docs/catalog.svg", `<svg xmlns="http://www.w3.org/2000/svg" width="864" height="${y}" viewBox="0 0 864 ${y}" role="img" aria-label="Every item, topper and pet with its chance"><rect width="864" height="${y}" rx="10" fill="#26406f"/><g fill="#fff" font-family="ui-monospace,Menlo,Consolas,monospace">${body}</g></svg>\n`);

const row = (list) => list.map((x) => `${x.name} ${x.chance ?? x.weight}%`).join(" · ");
const chances = `<!-- chances: node gallery.mjs -->\n${[["Shapes", SHAPES], ["Colours", SPECIES], ["Items", ITEMS], ["Toppers", TOPPERS], ["Pets", PETS]].map(([k, l]) => `- **${k}:** ${row(l)}`).join("\n")}\n<!-- /chances -->`;
for (const file of ["README.md", "README.ko.md"]) {
  const text = readFileSync(file, "utf8"), next = text.replace(/<!-- chances[^]*?\/chances -->/, () => chances);
  if (!text.includes("<!-- /chances -->")) throw new Error(`${file}: chances markers missing`);
  writeFileSync(file, next);
}
