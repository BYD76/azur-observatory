export interface RateStep {
  /** 从循环内第几抽开始生效（1-indexed） */
  fromPull: number;
  /** 每向后一抽，概率增加多少（绝对值，例如 0.02 = 2 个百分点） */
  deltaPerPull: number;
  /** 到第几抽为止（含）不再继续增加；缺省 = 一直增加到硬保底 */
  untilPull?: number;
}

export interface RateSchedule {
  /** 循环内第 1 抽（未到台阶前）的概率 */
  base: number;
  /** 台阶（按 fromPull 升序书写即可，计算时不依赖顺序） */
  steps: RateStep[];
  /** 硬保底抽数：该抽概率视为 1（出金后循环重置） */
  hardPity: number;
  /** 逐抽覆盖（1-indexed）。用于精确还原官方公示的逐抽表；优先级最高（硬保底除外）。 */
  overrides?: Record<number, number>;
}
