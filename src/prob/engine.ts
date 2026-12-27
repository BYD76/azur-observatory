import type { RateSchedule } from '../domain/types.js';
import { rateAt } from '../rules/schedule.js';

/**
 * 概率引擎：抽数 ↔ ★5 数量的精确分布。
 *
 * 模型（与规则包契约一致）：
 * - 循环计数器 c = 距离上次 ★5 已经抽了多少抽；下一次抽是循环内第 c+1 抽。
 * - 第 c+1 抽的 ★5 概率由 RateSchedule 决定；到 hardPity 时必出。
 * - 出 ★5 后计数器归零；否则 +1。
 * - 每颗 ★5 命中目标 UP 的概率为 featuredRatePerFiveStar（1 = 无歪）。
 *
 * 所有函数是纯函数；同输入必得同输出。极端数值用 Float64，误差量级 1e-15。
 */

export interface GoldCountDistribution {
  nPulls: number;
  startCounter: number;
  /** pmf[k] = N 抽后恰好 k 颗 ★5 的概率；末位之后的质量可忽略（< 1e-12） */
  pmf: number[];
  /** cdf[k] = P(K ≤ k) */
  cdf: number[];
  /** survival[k] = P(K ≥ k)；survival[0] = 1 */
  survival: number[];
  expectedCount: number;
  /** PMF 覆盖不到的质量（用于自检，正常应 < 1e-12） */
  residualMass: number;
}

function assertNonNegativeInt(value: number, name: string): void {
  if (!Number.isInteger(value) || value < 0) throw new Error(`${name} 必须是非负整数，收到 ${value}`);
}

/** 计数器状态转移：n 抽之后处于各计数器的概率（长度 = hardPity，索引即计数器）。 */
export function counterDistribution(schedule: RateSchedule, nPulls: number, startCounter = 0): number[] {
  const hardPity = Math.round(schedule.hardPity);
  assertNonNegativeInt(nPulls, 'nPulls');
  assertNonNegativeInt(startCounter, 'startCounter');
  if (startCounter >= hardPity) throw new Error(`startCounter(${startCounter}) 必须小于 hardPity(${hardPity})`);
  const rates: number[] = new Array(hardPity);
  for (let c = 0; c < hardPity; c++) rates[c] = rateAt(schedule, c + 1);

  let dist = new Float64Array(hardPity);
  dist[startCounter] = 1;
  for (let pull = 0; pull < nPulls; pull++) {
    const next = new Float64Array(hardPity);
    for (let c = 0; c < hardPity; c++) {
      const p = dist[c]!;
      if (p === 0) continue;
      const p5 = rates[c]!;
      if (p5 >= 1) {
        next[0] = (next[0] ?? 0) + p;
      } else {
        next[0] = (next[0] ?? 0) + p * p5;
        if (c + 1 < hardPity) next[c + 1] = (next[c + 1] ?? 0) + p * (1 - p5);
      }
    }
    dist = next;
  }
  return Array.from(dist);
}

/** N 抽内不出 ★5 的概率（从指定垫抽状态出发）。 */
export function probabilityNoGold(schedule: RateSchedule, nPulls: number, startCounter = 0): number {
  assertNonNegativeInt(nPulls, 'nPulls');
  if (nPulls === 0) return 1;
  const d = nextGoldDistribution(schedule, startCounter);
  if (nPulls > d.survival.length) return 0;
  return d.survival[nPulls - 1]!;
}

/**
 * 下一颗 ★5 出现在第几抽（从当前状态起算，1..hardPity-startCounter）的分布。
 * 返回 pmf（索引 j-1 = 第 j 抽首次出金的概率）、期望、中位数、众数与分位数查询。
 */
export interface NextGoldDistribution {
  pmf: number[];
  survival: number[];
  meanPulls: number;
  medianPulls: number;
  /** 从当前垫抽起，下一金最可能出现在第几抽。并列取最早的一抽。 */
  modePulls: number;
  /** 最小抽数 n 使 P(下一金 ≤ n) ≥ p；p ∈ (0,1] */
  quantile(p: number): number;
  /** 最坏情况抽数（硬保底） */
  maxPulls: number;
}

export function nextGoldDistribution(schedule: RateSchedule, startCounter = 0): NextGoldDistribution {
  const hardPity = Math.round(schedule.hardPity);
  assertNonNegativeInt(startCounter, 'startCounter');
  if (startCounter >= hardPity) throw new Error(`startCounter(${startCounter}) 必须小于 hardPity(${hardPity})`);
  const maxPulls = hardPity - startCounter;
  const rates: number[] = new Array(hardPity);
  for (let c = 0; c < hardPity; c++) rates[c] = rateAt(schedule, c + 1);

  const pmf: number[] = new Array(maxPulls).fill(0);
  const survival: number[] = new Array(maxPulls).fill(0);
  let modePulls = 1;
  let survive = 1;
  for (let j = 1; j <= maxPulls; j++) {
    const c = startCounter + j - 1;
    const p = rates[c]!;
    pmf[j - 1] = survive * p;
    if (pmf[j - 1]! > pmf[modePulls - 1]!) modePulls = j;
    survive *= 1 - p;
    // 直接保存连抽未中的乘积，避免用 1 - CDF 在保底附近留下舍入误差。
    survival[j - 1] = survive;
    if (survive === 0) break;
  }
  const meanPulls = pmf.reduce((acc, p, i) => acc + p * (i + 1), 0);
  const quantile = (p: number): number => {
    if (!(p > 0) || p > 1) throw new Error(`分位概率必须在 (0,1]，收到 ${p}`);
    // 100% 必须是规则保证，不能由浮点数舍入到 1 得出。
    if (p === 1) return rates.indexOf(1, startCounter) - startCounter + 1;
    for (let i = 0; i < survival.length; i++) {
      if (survival[i]! <= 1 - p + 1e-15) return i + 1;
    }
    return maxPulls;
  };
  return { pmf, survival, meanPulls, medianPulls: quantile(0.5), modePulls, quantile, maxPulls };
}

/** 从"全新循环"出发，两颗 ★5 之间的期望抽数（更新过程均值）。 */
export function expectedPullsPerGold(schedule: RateSchedule): number {
  const { survival } = nextGoldDistribution(schedule, 0);
  // E[N] = Σ_{n≥0} P(N > n)，n = 0..hardPity-1
  let sum = 1;
  for (const s of survival) sum += s;
  return sum;
}

/**
 * N 抽内 ★5 数量的精确分布（马尔可夫链 DP）。
 * startCounter = 0 表示从垫抽 0 开始。
 */
export function goldCountDistribution(schedule: RateSchedule, nPulls: number, startCounter = 0): GoldCountDistribution {
  const hardPity = Math.round(schedule.hardPity);
  assertNonNegativeInt(nPulls, 'nPulls');
  assertNonNegativeInt(startCounter, 'startCounter');
  if (startCounter >= hardPity) throw new Error(`startCounter(${startCounter}) 必须小于 hardPity(${hardPity})`);
  if (nPulls === 0) {
    return { nPulls, startCounter, pmf: [1], cdf: [1], survival: [1], expectedCount: 0, residualMass: 0 };
  }
  const rates: number[] = new Array(hardPity);
  for (let c = 0; c < hardPity; c++) rates[c] = rateAt(schedule, c + 1);

  const baseRate = Math.min(...rates);
  let kCap = Math.min(nPulls + 1, Math.max(8, Math.ceil(nPulls * Math.max(baseRate, 0.001) * 4) + 12));
  for (;;) {
    const result = runGoldDp(nPulls, hardPity, startCounter, rates, kCap);
    // 若最末一格仍承载可观概率，扩展 K 维重算（保证 pmf 截断误差可忽略）
    if (kCap >= nPulls + 1 || (result.pmf[result.pmf.length - 1] ?? 0) < 1e-12) return result;
    kCap = Math.min(nPulls + 1, kCap * 2);
  }
}

function runGoldDp(
  nPulls: number,
  hardPity: number,
  startCounter: number,
  rates: number[],
  kCap: number,
): GoldCountDistribution {
  const kDim = kCap + 1;
  const size = hardPity * kDim;
  let dp = new Float64Array(size);
  let next = new Float64Array(size);
  dp[startCounter * kDim + 0] = 1;

  for (let pull = 0; pull < nPulls; pull++) {
    next.fill(0);
    for (let c = 0; c < hardPity; c++) {
      const rowOff = c * kDim;
      const p5 = rates[c]!;
      const nextFailOff = (c + 1 < hardPity ? c + 1 : -1) * kDim;
      for (let k = 0; k < kDim; k++) {
        const p = dp[rowOff + k]!;
        if (p === 0) continue;
        // 出金后计数器归零。最后一格累计所有溢出概率，供外层判断是否扩容重算。
        const reset = Math.min(k + 1, kCap);
        next[reset] = next[reset]! + p * p5;
        if (nextFailOff >= 0) next[nextFailOff + k] = next[nextFailOff + k]! + p * (1 - p5);
      }
    }
    const tmp = dp;
    dp = next;
    next = tmp;
  }

  // 汇总 k 维。约定：pmf[k] = P(K = k)（k < kCap）；pmf[kCap] = P(K ≥ kCap)（溢出桶，正常应 < 1e-12）
  const pmf = new Array<number>(kDim).fill(0);
  for (let c = 0; c < hardPity; c++) {
    for (let k = 0; k < kDim; k++) pmf[k] = pmf[k]! + dp[c * kDim + k]!;
  }
  const tailMass = pmf[kDim - 1]!;
  const cdf: number[] = [];
  let acc = 0;
  for (let k = 0; k < kDim; k++) {
    acc += pmf[k]!;
    cdf.push(Math.min(1, acc));
  }
  const survival = new Array<number>(kDim).fill(0);
  survival[0] = 1;
  for (let k = 1; k < kDim; k++) {
    survival[k] = k === kDim - 1 ? pmf[k]! : Math.min(1, Math.max(0, 1 - cdf[k - 1]!));
  }
  let expectedCount = 0;
  for (let k = 0; k < kDim - 1; k++) expectedCount += k * pmf[k]!;
  expectedCount += kCap * tailMass; // 溢出桶下界估计（tailMass 可忽略时不产生影响）
  return { nPulls, startCounter, pmf, cdf, survival, expectedCount, residualMass: tailMass };
}

/** P(恰好 k 颗 ★5)。越界返回 0。 */
export function probabilityExactly(dist: GoldCountDistribution, k: number): number {
  return dist.pmf[k] ?? 0;
}

/** P(至少 k 颗 ★5)。 */
export function probabilityAtLeastGold(dist: GoldCountDistribution, k: number): number {
  if (k <= 0) return 1;
  const last = dist.pmf.length - 1;
  if (k > last) return 0;
  return dist.survival[k] ?? 0;
}

/** 至少命中 copies 个目标（每颗 ★5 以 featuredRate 独立命中）。 */
export function probabilityAtLeastCopies(
  dist: GoldCountDistribution,
  featuredRatePerFiveStar: number,
  copies: number,
): number {
  if (copies <= 0) return 1;
  const f = Math.min(1, Math.max(0, featuredRatePerFiveStar));
  if (f >= 1) return probabilityAtLeastGold(dist, copies);
  let total = 0;
  for (let k = 0; k < dist.pmf.length; k++) {
    const pk = dist.pmf[k]!;
    if (pk === 0 || k < copies) continue;
    total += pk * binomialTailAtLeast(k, f, copies);
  }
  return Math.min(1, total);
}

/** P(X ≥ m)，X ~ Binomial(n, p)。 */
export function binomialTailAtLeast(n: number, p: number, m: number): number {
  if (m <= 0) return 1;
  if (m > n) return 0;
  if (p <= 0) return 0;
  if (p >= 1) return 1;
  // 用对数组合数避免溢出
  let sum = 0;
  const logP = Math.log(p);
  const logQ = Math.log1p(-p);
  for (let k = m; k <= n; k++) {
    sum += Math.exp(logChoose(n, k) + k * logP + (n - k) * logQ);
  }
  return Math.min(1, sum);
}

function logChoose(n: number, k: number): number {
  return logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);
}

function logGamma(z: number): number {
  // Lanczos 近似（g=7, n=9），对整数 n! 足够精确
  const g = 7;
  const C = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
    12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  z -= 1;
  let x = C[0]!;
  for (let i = 1; i < g + 2; i++) x += C[i]! / (z + i);
  const t = z + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}

/** 达到至少 1 颗 ★5 概率 target 所需的最少抽数（从 startCounter 起）。 */
export function pullsForAtLeastOneGold(schedule: RateSchedule, targetProbability: number, startCounter = 0): number {
  return nextGoldDistribution(schedule, startCounter).quantile(targetProbability);
}

/** 达到至少 copies 个目标概率 target 所需的最少抽数（考虑了每金命中率）。 */
export function pullsForCopiesProbability(
  schedule: RateSchedule,
  featuredRatePerFiveStar: number,
  copies: number,
  targetProbability: number,
  startCounter = 0,
  maxPulls?: number,
): number {
  const hardPity = Math.round(schedule.hardPity);
  const cap = maxPulls ?? copies * hardPity + hardPity;
  if (targetProbability === 1 && copies > 0) {
    // 只在每颗 ★5 都命中时存在有限保底。已有垫抽只抵扣第一轮。
    if (featuredRatePerFiveStar < 1) return cap + 1;
    const first = pullsForAtLeastOneGold(schedule, 1, startCounter);
    const subsequent = pullsForAtLeastOneGold(schedule, 1);
    return Math.min(cap + 1, first + (copies - 1) * subsequent);
  }
  let lo = 1;
  let hi = cap;
  // 若上限仍达不到，返回 cap+1 表示"不可能/超出范围"
  const probAt = (n: number) => probabilityAtLeastCopies(goldCountDistribution(schedule, n, startCounter), featuredRatePerFiveStar, copies);
  if (probAt(hi) < targetProbability - 1e-12) return hi + 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (probAt(mid) >= targetProbability - 1e-12) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

/** 观测到 K 颗金时，在理论分布中的"欧非"分位：P(X ≤ K) 与 P(X ≥ K)。 */
export function observedGoldPercentile(dist: GoldCountDistribution, observed: number): { pAtMost: number; pAtLeast: number } {
  return { pAtMost: dist.cdf[observed] ?? 1, pAtLeast: dist.survival[observed] ?? 0 };
}

/**
 * 4★ 的逐抽边际概率（不输出 4★ 数量分布：跨稀有度计数耦合使精确分布意义有限）。
 * ★4 和 ★5 的基础概率都是单抽绝对概率。按最近一次 ★4 以上计数，
 * 第 guaranteeEvery 抽用 ★4 补足 ★5 外的全部概率，★5 自身的曲线保持不变。
 */
export interface PerPullRarity {
  p5: number[];
  p4: number[];
  p3: number[];
  expectedFiveStar: number;
  expectedFourStar: number;
}

export function perPullRarityProbabilities(
  five: RateSchedule,
  four: RateSchedule,
  guaranteeEvery: number,
  nPulls: number,
  startFiveCounter = 0,
  startFourCounter = 0,
): PerPullRarity {
  const hp5 = Math.round(five.hardPity);
  const hp4 = Math.round(four.hardPity);
  const g = guaranteeEvery;
  assertNonNegativeInt(nPulls, 'nPulls');
  assertNonNegativeInt(startFiveCounter, 'startFiveCounter');
  assertNonNegativeInt(startFourCounter, 'startFourCounter');
  if (!Number.isInteger(g) || g < 1) throw new Error('guaranteeEvery 必须是正整数');
  if (startFiveCounter >= hp5 || startFourCounter >= g) throw new Error('起始垫抽必须小于对应的保底抽数');
  const fiveRates: number[] = new Array(hp5);
  for (let c = 0; c < hp5; c++) fiveRates[c] = rateAt(five, c + 1);
  const fourRates: number[] = new Array(hp4);
  for (let c = 0; c < hp4; c++) fourRates[c] = rateAt(four, c + 1);

  // 状态 (c5, c4g)，c4g = 距离上次 ★4+ 的抽数，范围 0..g-1
  const size = hp5 * g;
  let dp = new Float64Array(size);
  dp[startFiveCounter * g + startFourCounter] = 1;
  const p5out: number[] = [];
  const p4out: number[] = [];
  const p3out: number[] = [];
  let exp5 = 0;
  let exp4 = 0;
  let next = new Float64Array(size);
  for (let pull = 0; pull < nPulls; pull++) {
    next.fill(0);
    let p5sum = 0;
    let p4sum = 0;
    let p3sum = 0;
    for (let c5 = 0; c5 < hp5; c5++) {
      const r5 = fiveRates[c5]!;
      for (let c4 = 0; c4 < g; c4++) {
        const p = dp[c5 * g + c4]!;
        if (p === 0) continue;
        const forced4 = c4 + 1 >= g;
        const r4 = forced4 ? 1 : fourRates[Math.min(c4, hp4 - 1)]!;
        const pFive = r5;
        const pFour = Math.min(1 - r5, r4);
        const pThree = 1 - r5 - pFour;
        p5sum += p * pFive;
        p4sum += p * pFour;
        p3sum += p * pThree;
        if (pFive > 0) {
          const nc5 = 0;
          const nc4 = 0;
          next[nc5 * g + nc4] = (next[nc5 * g + nc4] ?? 0) + p * pFive;
        }
        if (pFour > 0) {
          const nc5 = c5 + 1 < hp5 ? c5 + 1 : 0;
          next[nc5 * g + 0] = (next[nc5 * g + 0] ?? 0) + p * pFour;
        }
        if (pThree > 0) {
          const nc5 = c5 + 1 < hp5 ? c5 + 1 : 0;
          const nc4 = c4 + 1 < g ? c4 + 1 : g - 1;
          next[nc5 * g + nc4] = (next[nc5 * g + nc4] ?? 0) + p * pThree;
        }
      }
    }
    p5out.push(p5sum);
    p4out.push(p4sum);
    p3out.push(p3sum);
    exp5 += p5sum;
    exp4 += p4sum;
    const tmp = dp;
    dp = next;
    next = tmp;
  }
  return { p5: p5out, p4: p4out, p3: p3out, expectedFiveStar: exp5, expectedFourStar: exp4 };
}

/**
 * 起始垫抽未知时的概率边界：对 startCounter ∈ [0, hardPity-1] 取 min/max。
 * 产品上用于"数据不完整时不要假装知道垫抽"的诚实区间。
 */
export function probabilityBoundsOverUnknownCounter(
  schedule: RateSchedule,
  nPulls: number,
  evaluate: (dist: GoldCountDistribution) => number,
  fullScan = false,
): { min: number; max: number; atMinCounter: number; atMaxCounter: number } {
  const hardPity = Math.round(schedule.hardPity);
  let min = Number.POSITIVE_INFINITY;
  let max = Number.NEGATIVE_INFINITY;
  let atMin = 0;
  let atMax = 0;
  // 理论上"垫抽越高越接近保底"对任何"出金/命中"单调事件都成立，因此取两端点即可；
  // fullScan 仅用于测试里验证该单调假设。
  const counters = fullScan ? Array.from({ length: hardPity }, (_, i) => i) : [0, hardPity - 1];
  for (const c of counters) {
    const v = evaluate(goldCountDistribution(schedule, nPulls, c));
    if (v < min) {
      min = v;
      atMin = c;
    }
    if (v > max) {
      max = v;
      atMax = c;
    }
  }
  return { min, max, atMinCounter: atMin, atMaxCounter: atMax };
}
