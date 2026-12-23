# 🎄 Oh My Tree

Roll your own pixel Christmas tree and decorate it with your commits.

**English** · [한국어](README.ko.md)

<p>
  <img src="docs/classic.svg" width="49%" alt="A finished classic tree">
  <img src="docs/windswept.svg" width="49%" alt="A finished windswept tree">
  <img src="docs/pagoda.svg" width="49%" alt="A finished pagoda tree">
  <img src="docs/lollipop.svg" width="49%" alt="A finished lollipop tree">
</p>

- **A gacha tree.** The moment you plant it and your username decide the shape, the colour, the sky, every ornament, the topper and the pet walking in front. Some of them are 1% finds.
- **Commits hang the decorations.** It starts bare. Every 30 contributions add one more, in a place that never changes, and the topper always comes last.
- **A new tree every year.** The count starts over on January 1, and so does the roll.
- **No server, no secrets.** One GitHub Action draws an animated SVG in your own repository.

## Plant yours

1. In your profile repository (the public one named after your username), add `.github/workflows/tree.yml`:

   ```yaml
   name: tree
   on:
     schedule:
       - cron: "17 3 * * *" # once a day, in UTC
     workflow_dispatch:
     push:
       paths: [.github/workflows/tree.yml]
   permissions:
     contents: write # to push the image to its own branch
   jobs:
     grow:
       runs-on: ubuntu-latest
       steps:
         - uses: soovwv/oh-my-tree@v1
   ```

2. Add this to your `README.md`, with your username in place of both `YOU`:

   ```html
   <img src="https://raw.githubusercontent.com/YOU/YOU/tree/tree.svg" width="600" alt="My Christmas tree">
   ```

The workflow runs as soon as you commit it, and the picture shows up a minute or so later. GitHub caches images for about five minutes, so later updates can take that long to appear.

Private contributions count only if your profile shows them.

## Settings

All optional, under `with:`.

| Input | Default | What it does |
|---|---|---|
| `every` | `30` | Commits needed for each new decoration. A tree has 14 to 25 of them, so 30 finishes it in about 420 to 750. |
| `planted` | the first run | A fixed planting time, such as `2026-12-24T00:00:00Z`. The tree then stays with that year. |
| `username` | the repository owner | Whose tree to grow. |
| `branch` | `tree` | Where the image goes. It is overwritten, so a branch that holds anything else is refused. |

**Want another roll?** Delete the `tree` branch and run the workflow again.

## What you can roll

![Every item, topper and pet with its chance](docs/catalog.svg)

<!-- chances: node gallery.mjs -->
- **Shapes:** Classic 24% · Slender 14% · Pagoda 14% · Teardrop 12% · Lollipop 12% · Windswept 12% · Ladder 12%
- **Colours:** Evergreen 38% · Blue Spruce 22% · Snow Fir 15% · Cherry Blossom 12% · Midnight 8% · Golden 4% · Rainbow 1%
- **Items:** Bauble 20% · Bell 17% · Candy Cane 15% · Present 13% · Heart 10% · Stocking 8% · Gingerbread 7% · Little Star 5% · Diamond 2.5% · Crown 1.5% · Tiger Charm 1%
- **Toppers:** Star 30% · Bow 23% · Snowflake 20% · Santa Hat 12% · Moon 8% · Angel 4% · Royal Crown 2% · Tiger King 1%
- **Pets:** Penguin 20% · Cat 20% · Rabbit 17% · Snowman 14% · Chick 12% · Tiger 9% · Reindeer 5% · Ghost 2% · Golden Tiger 1%
<!-- /chances -->

When a small tree has fewer places than ornaments, the rarest ones are hung first.

## Growing

<p>
  <img src="docs/grow-0.svg" width="32%" alt="A bare tree">
  <img src="docs/grow-4.svg" width="32%" alt="The same tree with 4 decorations">
  <img src="docs/grow-10.svg" width="32%" alt="The same tree with 10 decorations">
</p>

## Contributing

Everything a tree can roll lives in [`catalog.mjs`](catalog.mjs): a name, a chance, and pixel art typed as text. Draw something of your own, take its chance from another entry so that the list still adds up to 100, then run:

```sh
node check.mjs    # rolls, growth and catalog rules
node gallery.mjs  # redraws the pictures and tables here
```

Changing a list changes what planted trees roll, so additions are collected for the next major version instead of landing in `v1`.

To try a tree without GitHub: `OMT_USERNAME=you OMT_COMMITS=200 node grow.mjs` writes `tree.svg`.

## See also

[gitanimals](https://github.com/git-goods/gitanimals) raises pets with your commits and inspired this. [merry-gitmas](https://github.com/chromeheartz/merry-gitmas) also grows a pixel Christmas tree, with fixed milestones instead of rolls. All art here is original.

## License

[MIT](LICENSE), art included.
