# 概率算法 / 確率計算

[中文首页](../README.md) · [日本語トップ](../README.ja.md) · [中文](#中文) · [日本語](#日本語) · [MIT](../LICENSE)

## 中文

### 运行

使用 Node.js 22 或更新版本和 npm。在仓库根目录运行以下命令。

```sh
npm ci
npm run build
npm test
```

唯一的开发依赖是 TypeScript。构建会把 JavaScript 模块和类型声明写入 `dist/`。测试会重新构建，再使用 Node.js 内置的测试工具。计算和测试均可离线运行，无须安装游戏、登录账号或导入档案。

### 限定灵子池的十连

举个例子，假设「絆心の観測」已经连续 60 抽没出 ★5，想看接下来的 10 抽至少出一次 ★5 的概率。把下面这段代码保存到仓库根目录的 `example.mjs`，运行 `node example.mjs`。参数取自[日服观测规则](SOURCES.md)。

```js
import { rateAt } from './dist/rules/schedule.js'
import { probabilityNoGold } from './dist/prob/engine.js'

const anima = {
  base: 0.012,
  steps: [
    { fromPull: 61, untilPull: 70, deltaPerPull: 0.02 },
    { fromPull: 71, untilPull: 79, deltaPerPull: 0.08 },
  ],
  hardPity: 80,
}

console.log(rateAt(anima, 61))
console.log(1 - probabilityNoGold(anima, 10, 60))
```

第一行输出对应下一抽的概率 **3.2%**。第二行是连续 10 抽至少出一次 ★5 的概率，约 **73.36%**。这里要逐抽计算，因为每次未出 ★5 后，下一抽的概率都会变化。

### 试算

把下面的内容存成根目录的 `example.mjs`，运行 `node example.mjs`。这是一个虚构的五抽保底示例。第 2、3 抽各增加 12.5 个百分点，第 4 抽保持第 3 抽的概率。

```js
import { rateTable } from './dist/rules/schedule.js'
import { probabilityNoGold, nextGoldDistribution } from './dist/prob/engine.js'

const curve = {
  base: 0.125,
  steps: [{ fromPull: 2, untilPull: 3, deltaPerPull: 0.125 }],
  hardPity: 5,
}

console.log(rateTable(curve))                       // [0.125, 0.25, 0.375, 0.375, 1]
console.log(1 - probabilityNoGold(curve, 2))       // 0.34375
console.log(nextGoldDistribution(curve, 3).quantile(1)) // 2
```

从零垫抽开始，前两抽都未中的概率为 `0.875 × 0.75`，所以两抽内至少中一次的概率是 **34.375%**。若已经连续三抽没有出 ★5，最迟再抽两次即可获得 ★5。

### 如何读结果

| 文件 | 输入和输出 |
| --- | --- |
| [类型](../src/domain/types.ts) | `RateSchedule` 使用 0 到 1 的概率。每个 `RateStep` 的起止抽数都含在区间内，结束后保留累积增量。 |
| [曲线](../src/rules/schedule.ts) | `rateAt` 从第 1 抽开始计数。`overrides` 可为特定一抽指定概率，硬保底始终优先。`validateSchedule` 可检查基础概率、台阶、保底和单调性。 |
| [分布](../src/prob/engine.ts) | `startCounter` 为上次 ★5 后已连续未中的抽数，取 0 至 `hardPity - 1`。每次出 ★5 后归零。`nextGoldDistribution().pmf[j - 1]` 是再抽第 j 次才首次命中的概率。`goldCountDistribution().pmf[k]` 表示指定预算下命中 k 次的概率。 |
| [测试](../test/engine.test.mjs) | 用短保底的虚构曲线逐条枚举结果，复核动态规划的命中次数、剩余垫抽数和累计概率。 |

动态规划保存每种垫抽数和命中次数的概率。每抽后，命中分支回到零垫抽，未中分支增加一抽。程序使用双精度浮点数计算。正抽数下，次数分布最后一格合并了极小的尾部概率，可从 `residualMass` 查看。

`probabilityAtLeastCopies` 假定每次 ★5 独立按固定比例命中目标。含有「上次未中目标，下次必定命中」机制的池子需要额外状态。使用 `pullsForCopiesProbability` 时，返回值 `maxPulls + 1` 表示预算上限内无法达到目标概率。起始垫抽不明时，`probabilityBoundsOverUnknownCounter` 默认仅看两端。曲线或评价指标可能不单调时，请将最后一个参数 `fullScan` 设为 `true`。

## 日本語

### 実行方法

Node.js 22 以降と npm を用意し、リポジトリのルートで次のコマンドを実行します。

```sh
npm ci
npm run build
npm test
```

開発用の依存パッケージは TypeScript のみです。ビルドすると JavaScript モジュールと型定義が `dist/` に出力されます。テスト時にもビルドを行い、Node.js 標準のテスト機能を使います。依存パッケージの導入後はオフラインで計算・テストできます。ゲームのインストール、ログイン、履歴の取り込みは不要です。

### 絆心の観測での10連

例えば「絆心の観測」で 60 回連続して ★5 が出なかった場合、次の 10 回で少なくとも 1 回は ★5 が出る確率を求めてみます。[日本版の観測ルール](SOURCES.ja.md)を使った以下の例をルートに `example.mjs` として保存し、`node example.mjs` を実行します。

```js
import { rateAt } from './dist/rules/schedule.js'
import { probabilityNoGold } from './dist/prob/engine.js'

const anima = {
  base: 0.012,
  steps: [
    { fromPull: 61, untilPull: 70, deltaPerPull: 0.02 },
    { fromPull: 71, untilPull: 79, deltaPerPull: 0.08 },
  ],
  hardPity: 80,
}

console.log(rateAt(anima, 61))
console.log(1 - probabilityNoGold(anima, 10, 60))
```

1 行目は次の 1 回で出る確率 **3.2%**、2 行目は次の 10 回で少なくとも 1 回出る確率 **約 73.36%** に相当します。この区間では ★5 が出ないたびに次の出現率が上がるため、1 回ごとに計算します。

### 計算例

以下をルートに `example.mjs` として保存し、`node example.mjs` を実行します。例では 5 回目が天井となる架空の条件を使います。2 回目と 3 回目にそれぞれ 12.5 ポイント上昇し、4 回目は 3 回目と同じ確率です。

```js
import { rateTable } from './dist/rules/schedule.js'
import { probabilityNoGold, nextGoldDistribution } from './dist/prob/engine.js'

const curve = {
  base: 0.125,
  steps: [{ fromPull: 2, untilPull: 3, deltaPerPull: 0.125 }],
  hardPity: 5,
}

console.log(rateTable(curve))                       // [0.125, 0.25, 0.375, 0.375, 1]
console.log(1 - probabilityNoGold(curve, 2))       // 0.34375
console.log(nextGoldDistribution(curve, 3).quantile(1)) // 2
```

カウントがゼロの状態から 2 回続けて外れる確率は `0.875 × 0.75` です。したがって 2 回以内に 1 回以上 ★5 が出る確率は **34.375%** となります。すでに 3 回連続で外れていれば、あと 2 回以内に必ず ★5 が出ます。

### 結果の読み方

| ファイル | 入出力 |
| --- | --- |
| [型定義](../src/domain/types.ts) | `RateSchedule` では確率を 0 から 1 の値で指定します。`RateStep` は開始回と終了回の両方を含み、終了後もそれまでの加算分が残ります。 |
| [確率曲線](../src/rules/schedule.ts) | `rateAt` は 1 回目から数えます。`overrides` で特定の回の確率を指定できます。天井では必ず 1 になります。`validateSchedule` で基本確率、加算区間、天井、単調性を確認できます。 |
| [分布](../src/prob/engine.ts) | `startCounter` は前回の ★5 から連続で外れた回数で、範囲は 0 から `hardPity - 1` です。★5 が出るたびにゼロに戻ります。`nextGoldDistribution().pmf[j - 1]` はこれから j 回目に初めて ★5 が出る確率、`goldCountDistribution().pmf[k]` は指定した回数で ★5 が k 回出る確率です。 |
| [テスト](../test/engine.test.mjs) | 天井が低い架空の例で全パターンを列挙し、獲得数、残ったカウント、累積確率を検証します。 |

動的計画法でカウントと獲得数の組み合わせごとに確率を保持します。毎回、★5 が出た場合はカウントをゼロに戻し、外れた場合は 1 増やします。計算には倍精度浮動小数点数を使います。1 回以上の試行では、獲得数分布の末尾にごく小さい確率をまとめています。その合計は `residualMass` で確認できます。

`probabilityAtLeastCopies` は ★5 が出るたびに独立した一定の確率で目標を獲得するモデルです。目標を逃した次の ★5 で必ず獲得できる仕組みには別の状態が必要です。`pullsForCopiesProbability` が `maxPulls + 1` を返した場合、指定した上限までに目標確率に届きません。開始カウントが不明なとき、`probabilityBoundsOverUnknownCounter` は既定で両端のみを調べます。曲線や評価指標が単調とは限らない場合は最後の引数 `fullScan` に `true` を指定してください。
