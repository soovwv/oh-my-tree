# Oh My Tree

A pixel tree for your GitHub profile. It grows with your commits.

**English** · [한국어](README.ko.md)

<p>
  <img src="docs/spring.svg" width="49%" alt="Spring">
  <img src="docs/summer.svg" width="49%" alt="Summer">
  <img src="docs/autumn.svg" width="49%" alt="Autumn">
  <img src="docs/winter.svg" width="49%" alt="Winter">
</p>

- A new tree every season, and a Christmas tree in winter.
- Trees, animals and birds are rolled from your username and the moment you plant. Some are 1%.
- Every 30 contributions add a fruit or a decoration.
- Everything starts over on January 1.

## Plant yours

**1.** Add `.github/workflows/tree.yml` to your profile repository:

```yaml
name: tree
on:
  schedule:
    - cron: "17 3 * * *"
  workflow_dispatch:
  push:
    paths: [.github/workflows/tree.yml]
permissions:
  contents: write
jobs:
  grow:
    runs-on: ubuntu-latest
    steps:
      - uses: soovwv/oh-my-tree@v1
```

**2.** Add this to your `README.md`. Replace both `YOU` with your username:

```html
<img src="https://raw.githubusercontent.com/YOU/YOU/tree/tree.svg" width="600" alt="My tree">
```

Your tree shows up in about a minute.

## Options

Set these under `with:`.

| Input | Default | |
|---|---|---|
| `every` | `30` | Contributions per fruit or decoration |
| `planted` | first run | Fix the planting time, such as `2026-12-24T00:00:00Z`, to keep the same rolls |
| `username` | repository owner | Whose tree to grow |
| `branch` | `tree` | Where the image goes. The branch is overwritten |

To roll again, delete the `tree` branch and run the workflow.

## Odds

![Decorations, toppers, winter animals and birds](docs/catalog.svg)

<details>
<summary>Everything you can roll</summary>

<!-- chances: node gallery.mjs -->
- **Christmas trees:** Classic 24% · Slender 14% · Pagoda 14% · Teardrop 12% · Lollipop 12% · Windswept 12% · Ladder 12%
- **Colours:** Evergreen 38% · Blue Spruce 22% · Snow Fir 15% · Cherry Blossom 12% · Midnight 8% · Golden 4% · Rainbow 1%
- **Decorations:** Bauble 20% · Bell 17% · Candy Cane 15% · Present 13% · Heart 10% · Stocking 8% · Gingerbread 7% · Little Star 5% · Diamond 2.5% · Crown 1.5% · Tiger Charm 1%
- **Toppers:** Star 30% · Bow 23% · Snowflake 20% · Santa Hat 12% · Moon 8% · Angel 4% · Royal Crown 2% · Tiger King 1%
- **Winter animals:** Penguin 20% · Cat 20% · Rabbit 17% · Snowman 14% · Chick 12% · Tiger 9% · Reindeer 5% · Ghost 2% · Golden Tiger 1%
- **Spring trees:** Pine 34% · Oak 30% · Palm 20% · Cherry Blossom 15% · Rainbow Eucalyptus 1%
- **Spring animals:** Rabbit 36% · Chick 33% · Cat 20% · Tiger 10% · Golden Tiger 1%
- **Summer trees:** Apple 30% · Tangerine 28% · Pear 26% · Peach 15% · Golden Apple 1%
- **Summer animals:** Frog 36% · Turtle 33% · Cat 20% · Tiger 10% · Golden Tiger 1%
- **Autumn trees:** Maple 35% · Ginkgo 34% · Chestnut 30% · Rainbow Maple 1%
- **Autumn animals:** Squirrel 36% · Hedgehog 33% · Deer 20% · Tiger 10% · Golden Tiger 1%
- **Birds:** Sparrow 18% · Pigeon 16% · Robin 12% · Swallow 11% · Gull 9% · Crow 9% · Wild Goose 7% · Magpie 5% · Parrot 6% · Crane 5% · Silver Tidebird 1% · Rainbow Phoenix 1%
<!-- /chances -->

</details>

## Contributing

Draw something in [`catalog.mjs`](catalog.mjs) or [`seasons.mjs`](seasons.mjs), keep each list at 100%, then run `node check.mjs && node gallery.mjs`. New entries change existing rolls, so they ship in the next major version.

Inspired by [gitanimals](https://github.com/git-goods/gitanimals). See also [merry-gitmas](https://github.com/chromeheartz/merry-gitmas).

[MIT](LICENSE), art included.
