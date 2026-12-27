import type { RateSchedule } from '../domain/types.js';

const clamp01 = (x: number): number => Math.min(1, Math.max(0, x));

/** 循环内第 pull 抽（1-indexed，从上次出金后的下一抽算起）的 ★5 概率。 */
export function rateAt(schedule: RateSchedule, pull: number): number {
  if (!Number.isFinite(pull) || pull < 1) throw new Error(`pull 必须 ≥ 1，收到 ${pull}`);
  if (pull >= schedule.hardPity) return 1;
  const override = schedule.overrides?.[pull];
  if (override !== undefined) return clamp01(override);
  let rate = schedule.base;
  for (const step of schedule.steps) {
    if (pull < step.fromPull) continue;
    let span = pull - step.fromPull + 1;
    if (step.untilPull !== undefined) span = Math.min(span, step.untilPull - step.fromPull + 1);
    rate += step.deltaPerPull * span;
  }
  return clamp01(rate);
}

/** 完整循环的逐抽概率表（长度 = hardPity，最后一项必为 1）。 */
export function rateTable(schedule: RateSchedule): number[] {
  const hardPity = Math.round(schedule.hardPity);
  const out: number[] = new Array(hardPity);
  for (let pull = 1; pull <= hardPity; pull++) out[pull - 1] = rateAt(schedule, pull);
  return out;
}

export interface ScheduleIssue {
  level: 'error' | 'warning';
  message: string;
}

/** 检查概率曲线的基础概率、台阶、硬保底和单调性。 */
export function validateSchedule(schedule: RateSchedule, label: string): ScheduleIssue[] {
  const issues: ScheduleIssue[] = [];
  const push = (level: 'error' | 'warning', message: string) => issues.push({ level, message: `${label}: ${message}` });

  if (!Number.isFinite(schedule.base) || schedule.base <= 0 || schedule.base >= 1) {
    push('error', `基础概率 base=${schedule.base} 必须在 (0,1) 之间`);
  }
  if (!Number.isInteger(schedule.hardPity) || schedule.hardPity < 1 || schedule.hardPity > 2000) {
    push('error', `hardPity=${schedule.hardPity} 必须是 1..2000 的整数`);
    return issues;
  }
  for (const step of schedule.steps ?? []) {
    if (!Number.isInteger(step.fromPull) || step.fromPull < 2 || step.fromPull > schedule.hardPity) {
      push('error', `台阶 fromPull=${step.fromPull} 必须是 2..${schedule.hardPity} 的整数`);
    }
    if (step.untilPull !== undefined) {
      if (!Number.isInteger(step.untilPull) || step.untilPull < step.fromPull || step.untilPull > schedule.hardPity) {
        push('error', `台阶 untilPull=${step.untilPull} 必须 ≥ fromPull 且 ≤ hardPity`);
      }
    }
    if (!Number.isFinite(step.deltaPerPull) || Math.abs(step.deltaPerPull) >= 1) {
      push('error', `台阶 deltaPerPull=${step.deltaPerPull} 不合理（绝对值应 < 1）`);
    }
  }
  if (schedule.hardPity > 1) {
    const table = rateTable(schedule);
    for (let i = 1; i < table.length; i++) {
      if (table[i]! < table[i - 1]! - 1e-12) {
        push('warning', `第 ${i + 1} 抽概率(${table[i]})低于第 ${i} 抽(${table[i - 1]})，请确认是否官方规则`);
        break;
      }
    }
    if (Math.abs(table[table.length - 1]! - 1) > 1e-12) push('error', '硬保底抽概率必须为 1');
  }
  return issues;
}

/** 基准间隔（无保底时）对应的期望抽数，用于 sanity check。 */
export function nominalExpectedPulls(schedule: RateSchedule): number {
  return 1 / schedule.base;
}
