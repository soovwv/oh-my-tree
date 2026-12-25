// The year: scenery for every season, and the trees and animals that spring, summer and autumn roll.
// Winter has none of its own here, because that is when the Christmas tree in catalog.mjs is up.
// "chance" is a percentage; each list adds up to 100.
import { PETS } from "./catalog.mjs";

// What grows on the trees. "1" is the main colour, "2" the accent, "3" the shade.
const ROUND = ["...N22..", "..KNKK..", ".K1111K.", "K1W1113K", "K1W1113K", "K111113K", ".K1133K.", "..KKKK.."];
const PEAR = ["...N22..", "...NK...", "..K11K..", "..K1WK..", ".K1W13K.", "K1W1113K", "K111133K", ".KKKKKK."];
const BLOSSOM = [".KK.KK.", "K11K11K", "K11211K", ".K222K.", "K11211K", "K13K13K", ".KK.KK."];
const CONE = ["..KK..", ".K13K.", "K1313K", "K3131K", "K1313K", ".K31K.", "..KK.."];
const ACORN = ["...K...", ".KKKKK.", "K22222K", "KKKKKKK", "K1W113K", ".K113K.", "..KKK.."];
const COCONUT = [".KKKK.", "K1W13K", "K1113K", "K1K13K", "K1133K", ".KKKK."];
const MAPLE = ["...KK...", "K.K11K.K", "KKK11KKK", "K111113K", ".K1113K.", "K111113K", "KKK13KKK", "...N...."];
const FAN = [".KK..KK.", "K11KK13K", "K1W1113K", "K111113K", ".K1113K.", "..K13K..", "...N....", "...N...."];
const BURR = ["K.KKKK.K", ".K1111K.", "K12NN13K", "K1NWNN3K", "K1NNNN3K", "K13NN33K", ".K3333K.", "K.KKKK.K"];

// Canopies, on a grid 23 rows tall with column 0 above the roots. `r` is the tree's own dice.
// `blobs` are [column, row, half-width, half-height]; `trunk` pieces are [column, row, width, height].
const round = (r) => {
  const w = r.int(9, 12), h = r.int(13, 16), lean = r.int(-1, 1);
  return {
    blobs: [[lean, h * 0.55, w * 0.8, h * 0.45], [-w * 0.5, h * 0.62, w * 0.55, h * 0.34], [w * 0.5, h * (0.5 + r.next() * 0.15), w * 0.55, h * 0.34], [r.int(-3, 3), h * 0.3, w * 0.5, h * 0.32]],
    trunk: [[-1.5, h - 3, 3, 26 - h], [-3.5, h - 1, 2, 1.5], [1.5, h - 2, 2, 1.5]],
  };
};
const tall = (r) => {
  const w = r.int(6, 8), h = r.int(17, 19);
  return { blobs: [[0, h * 0.62, w, h * 0.38], [0, h * 0.35, w * 0.7, h * 0.36]], trunk: [[-1.5, h - 2, 3, 25 - h]] };
};
const pine = (r) => {
  const side = r.next() < 0.5 ? -1 : 1, blobs = [], trunk = [];
  [[1.8, 5], [5.8, 7], [10, 8], [14, 6]].forEach(([row, w], i) => {
    const c = i === 0 ? side : side * (i % 2 ? -1 : 1) * r.int(2, 4);
    blobs.push([c, row, w + r.int(0, 1), 2]);
    if (i) trunk.push([Math.min(0, c), row + 1, Math.abs(c) + 1, 1]);
  });
  return { blobs, trunk: [[side - 1, 2, 2, 5], [side * 0.5 - 1, 7, 2.4, 5], [-1.4, 12, 2.8, 11], ...trunk] };
};
const palm = (r) => {
  const lean = r.int(2, 4) * (r.next() < 0.5 ? -1 : 1), cells = [];
  for (const side of [-1, 1]) for (const [reach, rise, drop] of [[11, 0.75, 0.085], [10, 0.25, 0.075], [7, -0.35, 0.09]]) {
    for (let x = 0; x <= reach + r.int(0, 1); x++) {
      const row = Math.round(6 - rise * x + drop * x * x);
      cells.push([lean + side * x, row], [lean + side * x, row + 1]);
      if (x > 2 && x % 2) cells.push([lean + side * x, row + 2]);
    }
  }
  const trunk = Array.from({ length: 16 }, (_, i) => [lean * (1 - (i / 15) ** 0.8) - 1, 7 + i, i > 13 ? 3 : 2, 1]);
  return { blobs: [], cells, trunk, near: [lean, 8, 5], gap: 2, ringed: true };
};

const GREEN = ["#3c9a4b", "#55b45c", "#2c7f3f"], BARK = ["#6d4526", "#83552f"];
const tree = (name, chance, grow, leaf, art, colors, bark = BARK) => ({ name, chance, grow, leaf, art, colors, bark });

// Animals. The winter pets come along without their Santa hats; the first `hat` rows hold one.
const winter = (name, chance, hat = 0, more = {}) => {
  const pet = PETS.find((x) => x.name === name);
  return { ...pet, chance, art: pet.art.map((row, i) => (i < hat ? row.replace(/[RW]/g, ".") : row)), ...more };
};
const TIGERS = [winter("Tiger", 10, 4), winter("Golden Tiger", 1, 4)];
const FROG = {
  name: "Frog", colors: { a: "#5fc25a", b: "#3b9443", c: "#e6f5b8" },
  art: ["......KK.KK..", ".....KWKKWK..", "..KKKaaaaaaK.", ".KaaaaaaaaaaK", "KaabaaaaKKKKK", "KabaacccccccK", "KaaaaccccccK.", ".KKKKKKKKKK.."],
  legs: [[".KbK....KbK..", ".KKKK...KKKK."], ["..KbK..KbK...", "..KKKK.KKKK.."]],
};
const TURTLE = {
  name: "Turtle", colors: { a: "#8fcf6a", b: "#3f8f4e", c: "#d9c98a" },
  art: ["....KKKKKK......", "...KbbabbaK.....", "..KbaabbaabK.KK.", ".KbbabbaabbbKccK", ".KbaabbaabbaKcKK", ".KKKKKKKKKKKKccK", "..KccccccccccKK."],
  legs: [["..KcK....KcK....", "..KKK....KKK...."], ["...KcK..KcK.....", "...KKK..KKK....."]],
};
const SQUIRREL = {
  name: "Squirrel", colors: { a: "#c9793a", b: "#9a5526", c: "#f6e3c4" },
  art: ["..KKKK..........", ".KbaabK....K.K..", "KbaaaabK..KaKaK.", "KbaaKabK..KaaaaK", "KbaaKKK...KaaKaK", "KbaabK.KKKKaaaKK", ".KbaabKaaaaaccK.", "..KbaaaaaaaccK..", "...KKaaaaaccK..."],
  legs: [["....KaK..KaK....", "....KKK..KKKK..."], [".....KaKKaK.....", ".....KKKKKKK...."]],
};
const HEDGEHOG = {
  name: "Hedgehog", colors: { a: "#b08a62", b: "#6b4a33", c: "#f3dcbc" },
  art: ["...K.K.K.K.....", "..KbKbKbKbK....", ".KbabababbbK...", "KbababababbKK..", "KabababababccK.", "KbababababcKccK", "KababababcccccK", ".KKcccccccccKK.", "...KKKKKKKKK..."],
  legs: [["...KcK...KcK...", "...KKK...KKK..."], ["....KcK.KcK....", "....KKK.KKK...."]],
};

// `skies` follows the rolled sky, and `day` swaps its stars for clouds.
export const SEASONS = {
  Winter: {
    skies: { night: ["#14224a", "#2a3d73"], aurora: ["#0f1f3d", "#1d4a5c"], dusk: ["#3a2a5e", "#c0688a"], "full moon": ["#101a38", "#26365f"] },
    ground: ["#dcebfa", "#f6fbff"], litter: [], drift: { colors: ["#fff"], count: 40, sway: 14 },
  },
  Spring: {
    day: true,
    skies: { night: ["#2f62a3", "#a9d6ee"], aurora: ["#2f62a3", "#b5dcec"], dusk: ["#5a4c98", "#f5b3c0"], "full moon": ["#33689f", "#bfe3ee"] },
    ground: ["#7cc46a", "#93d67c"], litter: ["#ff9ec6", "#ffe27a", "#ffffff"], drift: { colors: ["#ffc4dc", "#ff9ec6", "#ffe3ef"], count: 24, sway: 70 },
    trees: [
      tree("Pine", 34, pine, ["#2f7d4a", "#439a5c", "#22633a"], CONE, { 1: "#b5793f", 3: "#7d4e26" }, ["#8a4b32", "#a9603f"]),
      tree("Oak", 30, round, GREEN, ACORN, { 1: "#c98b45", 2: "#8a5a2e", 3: "#a06a30" }),
      tree("Palm", 20, palm, ["#3fa35a", "#5dbf6c", "#2d8449"], COCONUT, { 1: "#8a5a36", 3: "#64401f" }, ["#a67c4e", "#c0955f"]),
      tree("Cherry Blossom", 15, round, ["#ffb7d3", "#ffd3e4", "#f294ba"], BLOSSOM, { 1: "#ffffff", 2: "#ff7fae", 3: "#ffe0ec" }),
      tree("Rainbow Eucalyptus", 1, tall, ["#4fae8a", "#6cc7a1", "#388f70"], BLOSSOM, { 1: "#ffe27a", 2: "#ff8a3c", 3: "#ffd54a" }, ["#e8504a", "#f08c3a", "#eac53f", "#4fb061", "#3f8fd6", "#8a5fd0"]),
    ],
    pets: [winter("Rabbit", 36), winter("Chick", 33, 3), winter("Cat", 20, 4), ...TIGERS],
  },
  Summer: {
    day: true,
    skies: { night: ["#1760b0", "#74c6f0"], aurora: ["#1760b0", "#83d0ee"], dusk: ["#3a4a9c", "#ffa46e"], "full moon": ["#1a68b6", "#8ad4f2"] },
    ground: ["#3f9d4a", "#52b45a"], litter: ["#ffd54a", "#ffffff"], drift: { colors: ["#fff3b0"], count: 10, sway: 90 },
    trees: [
      tree("Apple", 30, round, GREEN, ROUND, { 1: "#e8433c", 2: "#a4de5e", 3: "#b02d2a" }),
      tree("Tangerine", 28, round, ["#2f8a45", "#47a556", "#226e36"], ROUND, { 1: "#ff9a2e", 2: "#8fdc5a", 3: "#dd7415" }),
      tree("Pear", 26, tall, ["#4a9d45", "#66b757", "#378238"], PEAR, { 1: "#e6cf5a", 2: "#a4de5e", 3: "#c2a53a" }),
      tree("Peach", 15, round, ["#4ba85a", "#69bf6c", "#378c49"], ROUND, { 1: "#ffb3a0", 2: "#a4de5e", 3: "#f2809a" }),
      tree("Golden Apple", 1, round, GREEN, ROUND, { 1: "#ffd93b", 2: "#fff7c2", 3: "#d9a025" }),
    ],
    pets: [{ ...FROG, chance: 36 }, { ...TURTLE, chance: 33 }, winter("Cat", 20, 4), ...TIGERS],
  },
  Autumn: {
    skies: { night: ["#33305e", "#d98a52"], aurora: ["#1c2646", "#6a5058"], dusk: ["#4a2748", "#e56f45"], "full moon": ["#1e1c3e", "#7a4658"] },
    ground: ["#a8763a", "#c08d48"], litter: "leaf", drift: { colors: "leaf", count: 26, sway: 90 },
    trees: [
      tree("Maple", 35, round, ["#d1452b", "#e8642c", "#a93224"], MAPLE, { 1: "#ffb03a", 3: "#ef8a22" }),
      tree("Ginkgo", 34, tall, ["#e8b52a", "#f7cf4a", "#c9941c"], FAN, { 1: "#fff08a", 3: "#f0d050" }),
      tree("Chestnut", 30, round, ["#a8702c", "#c48a3c", "#875620"], BURR, { 1: "#c9d45a", 2: "#e6ec8a", 3: "#93a03a" }),
      tree("Rainbow Maple", 1, round, ["#e8504a", "#f08c3a", "#eac53f", "#4fb061", "#3f8fd6", "#8a5fd0"], MAPLE, { 1: "#ffffff", 3: "#dfe9ff" }),
    ],
    pets: [{ ...SQUIRREL, chance: 36 }, { ...HEDGEHOG, chance: 33 }, winter("Reindeer", 20, 0, { name: "Deer", colors: { R: "#1c1420" } }), ...TIGERS],
  },
};

// Northern half of the world, in UTC.
export const seasonOf = (date) => ["Winter", "Spring", "Summer", "Autumn"][Math.floor(((date.getUTCMonth() + 1) % 12) / 3)];
