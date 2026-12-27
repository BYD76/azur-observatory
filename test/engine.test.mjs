import assert from 'node:assert/strict';
import test from 'node:test';
import { rateAt, rateTable, validateSchedule } from '../dist/rules/schedule.js';
import {
  counterDistribution, expectedPullsPerGold, goldCountDistribution, nextGoldDistribution,
  perPullRarityProbabilities, probabilityAtLeastCopies, probabilityAtLeastGold,
  probabilityBoundsOverUnknownCounter, probabilityNoGold, pullsForCopiesProbability,
} from '../dist/prob/engine.js';

// A short fictional schedule allows exhaustive enumeration of all paths.
const curve = { base: 1 / 8, hardPity: 5, steps: [{ fromPull: 2, untilPull: 3, deltaPerPull: 1 / 8 }] };
const rates = [1 / 8, 2 / 8, 3 / 8, 3 / 8, 1];
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-12, actual + ' != ' + expected);
const total = xs => xs.reduce((acc, v) => acc + v, 0);

test('steps accumulate up to their end and the guarantee wins over overrides', () => {
  assert.deepEqual(rateTable(curve), rates);
  assert.deepEqual(rateTable({ ...curve, overrides: { 3: 0.5, 5: 0 } }), [1 / 8, 2 / 8, 0.5, 3 / 8, 1]);
  assert.deepEqual(validateSchedule(curve, 'example'), []);
  for (const patch of [{ hardPity: 0 }, { base: NaN }, { steps: [{ fromPull: 0, deltaPerPull: 0.1 }] }]) {
    assert.ok(validateSchedule({ ...curve, ...patch }, 'example').some(issue => issue.level === 'error'));
  }
  assert.throws(() => rateAt(curve, 0));
  assert.throws(() => nextGoldDistribution(curve, 5));
  assert.throws(() => goldCountDistribution(curve, -1));
});

test('waiting time and the chance of no hit agree at every starting counter', () => {
  for (let start = 0; start < curve.hardPity; start++) {
    const next = nextGoldDistribution(curve, start);
    near(total(next.pmf), 1);
    assert.equal(next.modePulls, next.pmf.indexOf(Math.max(...next.pmf)) + 1);
    assert.equal(next.quantile(1), curve.hardPity - start);
    for (let n = 0; n <= curve.hardPity; n++) {
      const miss = rates.slice(start, start + n).reduce((p, rate) => p * (1 - rate), 1);
      near(probabilityNoGold(curve, n, start), miss);
      near(total(next.pmf.slice(0, n)), 1 - miss);
    }
  }
  near(expectedPullsPerGold(curve), nextGoldDistribution(curve).meanPulls);
  assert.equal(nextGoldDistribution({ ...curve, overrides: { 3: 1 } }).quantile(1), 3);
});

test('the next five-star mode counts additional pulls from the current counter', () => {
  const anima = {
    base: 0.012,
    steps: [
      { fromPull: 61, untilPull: 70, deltaPerPull: 0.02 },
      { fromPull: 71, untilPull: 79, deltaPerPull: 0.08 },
    ],
    hardPity: 80,
  };
  const fresh = nextGoldDistribution(anima);
  near(fresh.meanPulls, 46.6982034853778);
  assert.equal(fresh.medianPulls, 58);
  assert.equal(fresh.modePulls, 66);
  assert.equal(nextGoldDistribution(anima, 60).modePulls, 6);
  assert.equal(nextGoldDistribution(anima, 79).modePulls, 1);
});

test('equal first-hit probabilities select the earliest most likely pull', () => {
  const tied = nextGoldDistribution({ base: 0.2, steps: [], overrides: { 2: 0.5 }, hardPity: 3 });
  assert.deepEqual(tied.pmf, [0.2, 0.4, 0.4]);
  assert.equal(tied.modePulls, 2);
});

test('dynamic programming matches enumeration for counts, counters and tail probabilities', () => {
  for (const pulls of [0, 1, 4, 9]) {
    for (let start = 0; start < curve.hardPity; start++) {
      const counts = Array(pulls + 1).fill(0);
      const counters = Array(rates.length).fill(0);
      function visit(remaining, counter, hits, chance) {
        if (!remaining) {
          counts[hits] += chance;
          counters[counter] += chance;
          return;
        }
        const rate = rates[counter];
        visit(remaining - 1, 0, hits + 1, chance * rate);
        if (rate < 1) visit(remaining - 1, counter + 1, hits, chance * (1 - rate));
      }
      visit(pulls, start, 0, 1);
      const dist = goldCountDistribution(curve, pulls, start);
      near(total(dist.pmf), 1);
      near(dist.expectedCount, total(counts.map((p, k) => k * p)));
      counts.forEach((p, k) => {
        near(dist.pmf[k], p);
        near(probabilityAtLeastGold(dist, k), total(counts.slice(k)));
      });
      counterDistribution(curve, pulls, start).forEach((p, k) => near(p, counters[k]));
    }
  }
});

test('a guaranteed rarity need not be a guaranteed featured item', () => {
  const certain = { base: 0.5, steps: [], hardPity: 1 };
  near(probabilityAtLeastCopies(goldCountDistribution(certain, 3), 0.5, 2), 0.5);
  assert.equal(pullsForCopiesProbability(curve, 1, 2, 1, 3), 7);
  assert.equal(pullsForCopiesProbability(curve, 0.5, 2, 1, 3, 20), 21);
});

test('four-star protection never displaces a five-star hit', () => {
  const four = { base: 0.1, hardPity: 3, steps: [] };
  const forced = perPullRarityProbabilities(curve, four, 3, 1, 4, 2);
  assert.deepEqual([forced.p5[0], forced.p4[0], forced.p3[0]], [1, 0, 0]);
  const out = perPullRarityProbabilities(curve, four, 3, 25, 1, 2);
  near(out.p4[0], 1 - rates[1]);
  out.p5.forEach((p, i) => near(p + out.p4[i] + out.p3[i], 1));
  near(out.expectedFiveStar, goldCountDistribution(curve, 25, 1).expectedCount);
});

test('unknown starting counter can be scanned without assuming monotonicity', () => {
  const uneven = { ...curve, overrides: { 2: 0.01 } };
  const bounds = probabilityBoundsOverUnknownCounter(uneven, 1, d => probabilityAtLeastGold(d, 1), true);
  near(bounds.min, 0.01);
  assert.equal(bounds.atMinCounter, 1);
  assert.equal(bounds.max, 1);
});
