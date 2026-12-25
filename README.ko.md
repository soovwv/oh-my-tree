# Oh My Tree

커밋하면 자라는 깃허브 프로필용 픽셀 나무입니다.

[English](README.md) · **한국어**

<p>
  <img src="docs/spring.svg" width="49%" alt="봄">
  <img src="docs/summer.svg" width="49%" alt="여름">
  <img src="docs/autumn.svg" width="49%" alt="가을">
  <img src="docs/winter.svg" width="49%" alt="겨울">
</p>

- 계절마다 새 나무가 나오고, 겨울에는 크리스마스 트리가 됩니다.
- 나무, 동물, 새는 아이디와 심은 순간으로 뽑힙니다. 1%짜리도 있습니다.
- 기여 30개마다 열매나 장식이 하나씩 늘어납니다.
- 1월 1일에 전부 새로 시작합니다.

## 심는 법

**1.** 프로필 저장소에 `.github/workflows/tree.yml`을 추가합니다.

```yaml
name: tree
on:
  schedule:
    - cron: "17 15 * * *"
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

**2.** `README.md`에 아래 줄을 넣고 `YOU` 두 곳을 내 아이디로 바꿉니다.

```html
<img src="https://raw.githubusercontent.com/YOU/YOU/tree/tree.svg" width="600" alt="My tree">
```

1분쯤 뒤에 나무가 나옵니다.

## 설정

`with:` 아래에 적습니다.

| 입력 | 기본값 | |
|---|---|---|
| `every` | `30` | 열매나 장식 하나에 필요한 기여 수 |
| `planted` | 첫 실행 시각 | 심은 시간을 고정해 같은 결과를 유지 (예: `2026-12-24T00:00:00Z`) |
| `username` | 저장소 주인 | 누구의 나무인지 |
| `branch` | `tree` | 그림이 올라갈 브랜치. 덮어씁니다 |

다시 뽑으려면 `tree` 브랜치를 지우고 워크플로를 실행하세요.

## 확률

![장식, 꼭대기, 겨울 동물, 새](docs/catalog.svg)

<details>
<summary>뽑을 수 있는 것 전부</summary>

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

## 기여하기

[`catalog.mjs`](catalog.mjs)나 [`seasons.mjs`](seasons.mjs)에 그림을 넣고 목록마다 합계를 100%로 맞춘 뒤 `node check.mjs && node gallery.mjs`를 실행하세요. 새 항목은 기존 결과를 바꾸기 때문에 다음 메이저 버전에 넣습니다.

[gitanimals](https://github.com/git-goods/gitanimals)에서 영감을 받았습니다. [merry-gitmas](https://github.com/chromeheartz/merry-gitmas)도 함께 보세요.

그림까지 모두 [MIT](LICENSE)입니다.
