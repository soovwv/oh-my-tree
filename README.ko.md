# 🎄 Oh My Tree

나만의 픽셀 크리스마스 트리를 뽑고, 커밋으로 꾸미세요.

[English](README.md) · **한국어**

<p>
  <img src="docs/classic.svg" width="49%" alt="완성된 기본 트리">
  <img src="docs/windswept.svg" width="49%" alt="완성된 바람에 휜 트리">
  <img src="docs/pagoda.svg" width="49%" alt="완성된 층층탑 트리">
  <img src="docs/lollipop.svg" width="49%" alt="완성된 막대사탕 트리">
</p>

- **트리 가챠.** 심은 순간과 아이디로 나무 모양, 색, 하늘, 장식, 꼭대기, 앞을 돌아다니는 펫까지 전부 뽑힙니다. 1%짜리 희귀템도 있습니다.
- **커밋하면 장식이 달립니다.** 처음엔 빈 나무이고, 기여 30개마다 하나씩 달립니다. 한 번 달린 장식은 자리가 바뀌지 않고, 꼭대기는 항상 마지막입니다.
- **해마다 새 나무.** 1월 1일이 되면 기여 수를 처음부터 세고 나무도 새로 뽑습니다.
- **서버도 시크릿도 필요 없습니다.** GitHub Action 하나가 내 저장소에 움직이는 SVG를 그립니다.

## 심는 법

1. 프로필 저장소(아이디와 이름이 같은 공개 저장소)에 `.github/workflows/tree.yml`을 추가합니다.

   ```yaml
   name: tree
   on:
     schedule:
       - cron: "17 15 * * *" # 매일 한국 시각 0시 17분
     workflow_dispatch:
     push:
       paths: [.github/workflows/tree.yml]
   permissions:
     contents: write # 그림을 전용 브랜치에 올리는 권한
   jobs:
     grow:
       runs-on: ubuntu-latest
       steps:
         - uses: soovwv/oh-my-tree@v1
   ```

2. `README.md`에 아래 줄을 넣고, `YOU` 두 곳을 내 아이디로 바꿉니다.

   ```html
   <img src="https://raw.githubusercontent.com/YOU/YOU/tree/tree.svg" width="600" alt="My Christmas tree">
   ```

커밋하면 워크플로가 바로 돌고, 1분쯤 뒤에 그림이 나옵니다. 깃허브가 이미지를 5분쯤 캐시하기 때문에 이후 갱신은 그만큼 늦게 보일 수 있습니다.

비공개 기여는 프로필에 표시하도록 설정했을 때만 셉니다.

## 설정

모두 선택 사항이고 `with:` 아래에 적습니다.

| 입력 | 기본값 | 설명 |
|---|---|---|
| `every` | `30` | 장식 하나에 필요한 커밋 수. 장식은 나무마다 14~25개라, 30이면 420~750개쯤에 완성됩니다. |
| `planted` | 첫 실행 시각 | 심은 시간을 고정합니다(예: `2026-12-24T00:00:00Z`). 이때 나무는 그 해에 머뭅니다. |
| `username` | 저장소 주인 | 누구의 나무를 키울지 정합니다. |
| `branch` | `tree` | 그림이 올라갈 브랜치. 덮어쓰기 때문에 다른 파일이 있는 브랜치는 거부합니다. |

**다시 뽑고 싶다면** `tree` 브랜치를 지우고 워크플로를 다시 실행하세요.

## 뽑을 수 있는 것

![모든 아이템, 꼭대기, 펫과 확률](docs/catalog.svg)

<!-- chances: node gallery.mjs -->
- **Shapes:** Classic 24% · Slender 14% · Pagoda 14% · Teardrop 12% · Lollipop 12% · Windswept 12% · Ladder 12%
- **Colours:** Evergreen 38% · Blue Spruce 22% · Snow Fir 15% · Cherry Blossom 12% · Midnight 8% · Golden 4% · Rainbow 1%
- **Items:** Bauble 20% · Bell 17% · Candy Cane 15% · Present 13% · Heart 10% · Stocking 8% · Gingerbread 7% · Little Star 5% · Diamond 2.5% · Crown 1.5% · Tiger Charm 1%
- **Toppers:** Star 30% · Bow 23% · Snowflake 20% · Santa Hat 12% · Moon 8% · Angel 4% · Royal Crown 2% · Tiger King 1%
- **Pets:** Penguin 20% · Cat 20% · Rabbit 17% · Snowman 14% · Chick 12% · Tiger 9% · Reindeer 5% · Ghost 2% · Golden Tiger 1%
<!-- /chances -->

작은 나무라 자리가 모자라면 희귀한 장식부터 달립니다.

## 자라는 모습

<p>
  <img src="docs/grow-0.svg" width="32%" alt="빈 나무">
  <img src="docs/grow-4.svg" width="32%" alt="장식 4개가 달린 같은 나무">
  <img src="docs/grow-10.svg" width="32%" alt="장식 10개가 달린 같은 나무">
</p>

## 기여하기

뽑을 수 있는 모든 것은 [`catalog.mjs`](catalog.mjs)에 이름, 확률, 글자로 찍은 도트 그림으로 들어 있습니다. 직접 그린 그림을 넣고, 합계가 100이 되도록 다른 항목에서 확률을 덜어낸 다음 실행하세요.

```sh
node check.mjs    # 확률, 성장, 목록 규칙 검사
node gallery.mjs  # 이 문서의 그림과 확률표 다시 그리기
```

목록이 바뀌면 이미 심은 나무의 결과도 바뀝니다. 그래서 새 항목은 `v1`에 바로 넣지 않고 다음 메이저 버전에 모아서 넣습니다.

깃허브 없이 그려 보려면 `OMT_USERNAME=you OMT_COMMITS=200 node grow.mjs`를 실행하세요. `tree.svg`가 만들어집니다.

## 함께 보기

커밋으로 펫을 키우는 [gitanimals](https://github.com/git-goods/gitanimals)에서 영감을 받았습니다. [merry-gitmas](https://github.com/chromeheartz/merry-gitmas)도 픽셀 크리스마스 트리를 키우는데, 뽑기 대신 정해진 단계로 장식이 열립니다. 이 저장소의 그림은 모두 직접 그린 것입니다.

## 라이선스

그림까지 모두 [MIT](LICENSE)입니다.
