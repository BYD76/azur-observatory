# 概率算法 / 確率計算

[返回首页 / トップ](../README.md) · [数据来源 / データの出典](SOURCES.md) · [MIT 许可 / MIT ライセンス](../LICENSE)

想算接下来十抽出 ★5 的概率，直接看[限定灵子池示例](#anima)。想知道平均还要抽多少次，或哪一抽最可能首次出 ★5，请看[下一次 ★5](#next-gold)。

次の 10 回で ★5 が出る確率は[限定アニマの計算例](#anima)で確認できます。平均であと何回かかるのか、何回目に初めて出る確率が最も高いのかは、[次の ★5 までの回数](#next-gold)で説明します。

<a name="run"></a>

## 安装与测试 / インストールとテスト

准备 Node.js 22 或更高版本和 npm，在仓库根目录执行以下命令。

Node.js 22 以降と npm を用意し、リポジトリのルートで次のコマンドを実行します。

```sh
npm ci
npm test
```

`npm ci` 安装唯一的开发依赖 TypeScript。`npm test` 会先把 JavaScript 和类型声明编译到 `dist/`，再运行 Node.js 自带的测试工具。只想编译可用 `npm run build`。依赖装好后可以离线计算和测试，无需游戏、账号或个人档案。

`npm ci` で唯一の開発用依存パッケージである TypeScript をインストールします。`npm test` は JavaScript と型定義を `dist/` に出力してから、Node.js 標準のテスト機能で検証します。ビルドのみなら `npm run build` を使えます。インストール後はオフラインで計算・テストでき、ゲームやアカウント、個人の履歴は不要です。

<a name="anima"></a>

## 限定灵子池的十连 / 「絆心の観測」での10連

假设在「絆心の観測」连续 60 抽没有出 ★5。按[日服观测规则](SOURCES.md)，**下一抽出 ★5 的概率是 3.2%，接下来十抽至少出一次的概率约为 73.36%**。这段时间每次未中都会提高下一抽的概率，因此要逐抽计算。

「絆心の観測」で 60 回連続して ★5 が出なかったとします。[日本版の観測ルール](SOURCES.md)では、**次の 1 回で ★5 が出る確率は 3.2%、次の 10 回で少なくとも 1 回出る確率は約 73.36%** です。この区間では外れるたびに次の出現率が上がるため、1 回ずつ計算します。

将以下代码保存到仓库根目录的 `example.mjs`，执行 `node example.mjs`。第二行结果用 1 减去连续十抽都没出 ★5 的概率得到。

次のコードをルートに `example.mjs` として保存し、`node example.mjs` を実行します。2 行目の結果は、10 回連続で ★5 が出ない確率を 1 から引いて求めます。

```js
import { rateAt } from './dist/rules/schedule.js'
import { nextGoldDistribution, probabilityNoGold } from './dist/prob/engine.js'

const anima = {
  base: 0.012,
  steps: [
    { fromPull: 61, untilPull: 70, deltaPerPull: 0.02 },
    { fromPull: 71, untilPull: 79, deltaPerPull: 0.08 },
  ],
  hardPity: 80,
}

const percent = p => (p * 100).toFixed(2) + '%'
console.log(percent(rateAt(anima, 61)))                 // 下一抽 / 次の1回 → 3.20%
console.log(percent(1 - probabilityNoGold(anima, 10, 60))) // 十抽内 / 10回以内 → 73.36%
```

<a name="next-gold"></a>

## 下一次 ★5 还要几抽 / 次の ★5 までの回数

在同一个 `example.mjs` 末尾加上以下代码，再执行一次。所有结果都从现在往后数，下一抽记作第 1 抽。

同じ `example.mjs` の末尾に次のコードを追加し、もう一度実行します。結果はすべて次の 1 回を起点に数えます。

```js
const next = nextGoldDistribution(anima, 60)
console.log(next.meanPulls.toFixed(2))            // 平均值 / 平均値 → 7.74
console.log(next.medianPulls)                     // 中位数 / 中央値 → 8
console.log(next.modePulls)                       // 众数 / 最頻値 → 6
console.log(percent(next.pmf[next.modePulls - 1])) // 恰好第6抽 / ちょうど6回目 → 9.06%
console.log(next.quantile(1))                     // 最迟 / 遅くとも → 20
```

**平均约 7.74 抽**指从相同的 60 抽垫抽状态反复试算，等待抽数的长期平均值。**中位数为 8** 表示到了第 8 抽，至少出一次 ★5 的累计概率首次达到或超过 50%。

**平均約 7.74 回**は、毎回 60 回連続で外れた状態から始めた場合に、次の ★5 までにかかる回数の平均です。**中央値が 8 回**というのは、8 回目までに少なくとも 1 回出る確率が初めて 50% 以上になるという意味です。

**众数为 6** 表示最可能在接下来的第 6 抽首次出 ★5，也就是这个保底周期的第 66 抽。这个结果本身只有 **9.06%** 的概率。`pmf[j - 1]` 等于前 `j - 1` 抽都未中的概率乘以那之后第 `j` 抽的出金率。若多项并列最高，`modePulls` 取最早的一抽。

**最頻値が 6 回**というのは、次の ★5 がちょうど 6 回目、通算 66 回目に出る確率が最も高いという意味です。その確率は **9.06%** です。`pmf[j - 1]` は、最初の `j - 1` 回すべて外れる確率に、その状態での `j` 回目の出現率を掛けた値です。最大値が複数ある場合、`modePulls` は最も早い回を返します。

<a name="reference"></a>

## 接口与限制 / 関数の使い方と制約

**[概率曲线](../src/rules/schedule.ts)**　[类型定义](../src/domain/types.ts)中的 `RateSchedule` 用 0 到 1 表示概率。`rateAt` 从第 1 抽起算。`RateStep` 包含首尾两抽，结束后保留累积增量。`overrides` 只改变指定抽的概率，硬保底优先。`validateSchedule` 检查参数和曲线是否单调。

**[確率曲線](../src/rules/schedule.ts)**　[型定義](../src/domain/types.ts)の `RateSchedule` では確率を 0 から 1 の値で表します。`rateAt` は 1 回目から数えます。`RateStep` は開始回と終了回を含み、終了後もそれまでの加算分が残ります。`overrides` は指定した回だけに適用され、天井が優先されます。`validateSchedule` で各パラメーターと曲線の単調性を確認できます。

**[出金次数分布](../src/prob/engine.ts)**　`startCounter` 是上次 ★5 后连续未中的抽数，范围为 0 至 `hardPity - 1`。`goldCountDistribution` 用动态规划逐抽跟踪垫抽数和 ★5 数量。命中时垫抽归零，未中时加 1。`pmf[k]` 是预算内恰好出 k 次 ★5 的概率。抽数大于零时，最后一格合并了极小的尾部概率，可通过 `residualMass` 查看。

**[★5 の獲得数分布](../src/prob/engine.ts)**　`startCounter` は前回の ★5 から連続で外れた回数で、範囲は 0 から `hardPity - 1` です。`goldCountDistribution` は動的計画法でカウントと ★5 の獲得数を追跡します。★5 が出るとカウントはゼロに戻り、外れると 1 増えます。`pmf[k]` は指定回数で ★5 がちょうど k 回出る確率です。1 回以上の試行では、最後の要素に分布の裾のごく小さな確率をまとめており、合計は `residualMass` で確認できます。

**目标数量**　`probabilityAtLeastCopies` 假定每次 ★5 都以固定概率独立命中目标。若歪一次后下次 ★5 必中目标，需要另行记录这一状态。`pullsForCopiesProbability` 返回 `maxPulls + 1` 表示在指定抽数内达不到目标概率。

**目標の獲得数**　`probabilityAtLeastCopies` は、★5 が出るたびに一定の確率で独立に目標を獲得できると仮定します。すり抜けた次の ★5 で目標が確定する仕組みには、別途その状態の記録が必要です。`pullsForCopiesProbability` が `maxPulls + 1` を返した場合、指定した回数の上限までに目標確率に届きません。

**垫抽未知**　`probabilityBoundsOverUnknownCounter` 默认只检查两个端点。若曲线或评价指标可能不单调，请把最后一个参数 `fullScan` 设为 `true`，遍历全部起点。

**開始カウントが不明な場合**　`probabilityBoundsOverUnknownCounter` は既定で両端のみを調べます。曲線や評価指標が単調とは限らない場合、最後の引数 `fullScan` を `true` に設定すると、すべての開始カウントを調べます。

**[测试](../test/engine.test.mjs)**　用五抽保底的虚构曲线枚举所有结果，核对 ★5 数量、剩余垫抽和累计概率。另用上面的限定灵子池示例，核对起点变化时的众数。

**[テスト](../test/engine.test.mjs)**　5 回目が天井となる架空の例ですべての結果を列挙し、★5 の獲得数、残ったカウント、累積確率を検証します。また、上記の限定アニマの例で開始カウントに応じた最頻値を確認します。
