// 独立验算 physics.special-relativity.spacetime-interval 的 p1–p4（简单题、中等题）。
// 固有时、固有距离不用 √(Δs²) 的式子：对 S′ 的速度二分，用 _relativity.ts 的雷达法（只用光信号）找出让两个事件
// 同地（或同时）的惯性系，在那里直接读 Δt′（或 Δx′）；再和 √(c²Δt² − Δx²) 核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.spacetime-interval.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, boost, check, chosen, clockRate, radar, type Ev } from './physics.special-relativity._relativity.ts';

/** 雷达坐标下两个事件的坐标差。 */
function diff(v: number, c: number, a: Ev, b: Ev): { t: number; x: number; y: number } {
  const A = radar(v, c, a);
  const B = radar(v, c, b);
  return { t: B.t - A.t, x: B.x - A.x, y: B.y - A.y };
}

/** 让两个事件（空间位移沿 x）同地的惯性系里的 Δt′；没有这样的惯性系（|v| < c 里找不到变号）返回 null。 */
function sameplace(c: number, a: Ev, b: Ev): number | null {
  const f = (v: number): number => diff(v, c, a, b).x;
  const lo = -0.999999 * c;
  const hi = 0.999999 * c;
  if (f(lo) * f(hi) > 0) return null;
  const v = bisect(f, lo, hi);
  return Math.abs(diff(v, c, a, b).t);
}

/** 让两个事件同时的惯性系里的 |Δx′|；没有返回 null。 */
function sametime(c: number, a: Ev, b: Ev): number | null {
  const f = (v: number): number => diff(v, c, a, b).t;
  const lo = -0.999999 * c;
  const hi = 0.999999 * c;
  if (f(lo) * f(hi) > 0) return null;
  const v = bisect(f, lo, hi);
  return Math.abs(diff(v, c, a, b).x);
}

export const verification: Verification = {
  lesson: 'physics.special-relativity.spacetime-interval',
  notes: {
    p1: '表最多走多久：一是用雷达法找出让两次开瓶同地的惯性系，读 Δt′；二是在中途各处折一下，用光钟的读数比把两段加起来，取最大的。都是 12 分钟。A、B、C 另用等速率折返的走法找出一个比光慢的速率，确实走出那么多。',
    p2: '取同时的惯性系里相距 1 光秒的两件事。用雷达法换到一批惯性系：距离都不小于 1，也不都等于 1（B、E 错）；找不到同地的惯性系（C 错）；二分找回同时的惯性系，距离是 1（D 对）；β = 0.99999999 时时间差约 7071 秒，雷达法在 β = 0.999 处和公式一致（A 对）。',
    p3: '一是用大整数精确算 (T + δ)² − T² 再开方；二是把 T 缩成 1，用雷达法找出让「出发」「被记到」同地的惯性系，读固有时，在 δ/T = 0.01、0.001 两处求它和 √(δ/T) 之比，外推到 0 再放大回去。',
    p4: '对 S′ 的速度二分，找出让两事件同时的惯性系，读 |Δx′|；和 √(Δx² − c²Δt²) 核对。',
  },
  compute() {
    const c = 3e8;
    const O: Ev = { t: 0, x: 0 };

    // p1（c = 1，分钟、光分）
    const F: Ev = { t: 13, x: 5 };
    const longest = sameplace(1, O, F);
    if (longest === null) throw new Error('p1 不是类时');
    let bent = 0;
    for (let i = 1; i < 52; i++) {
      const t = i / 4;
      for (let j = -120; j <= 160; j++) {
        const x = (5 * t) / 13 + j / 40;
        if (Math.abs(x) >= t || Math.abs(5 - x) >= 13 - t) continue;
        bent = Math.max(bent, t * clockRate(x / t, 1) + (13 - t) * clockRate((5 - x) / (13 - t), 1));
      }
    }
    agree(bent, longest, 'p1 折一下的走法里最长的');
    agree(longest, Math.sqrt(13 ** 2 - 5 ** 2), 'p1');
    const claims = [0.5, 5, 11 + 50 / 60, 12.5, 13];
    claims.forEach((m, i) => {
      if (m > longest) return;
      const u = bisect((s) => 13 * clockRate(s, 1) - m, 5 / 13, 0.99999);
      check(u < 1 && u * 13 >= 5, `p1 第 ${i + 1} 人的走法`);
    });
    const p1 = chosen(claims.map((m) => m > longest));

    // p2（c = 1，秒、光秒）
    const S2: Ev = { t: 0, x: 1 };
    const dist = Array.from({ length: 199 }, (_, i) => Math.abs(diff(-0.99 + 0.01 * i, 1, O, S2).x));
    agree(Math.abs(diff(0.999, 1, O, S2).t), Math.abs(boost(0.999, 0, 1)[0]), 'p2 A');
    const A2 = Math.abs(boost(0.99999999, 0, 1)[0]) > 3600;
    const B2 = dist.some((d) => d < 1 - 1e-9);
    const C2 = sameplace(1, O, S2) !== null;
    const M2: Ev = { t: boost(0.6, 0, 1)[0], x: boost(0.6, 0, 1)[1] };
    const back = sametime(1, O, M2);
    const D2 = back !== null && Math.abs(back - 1) < 1e-9;
    const E2 = dist.every((d) => Math.abs(d - 1) < 1e-9);
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3（秒；T 是光走的时间，δ 是晚到的时间）
    const T3 = 168000n * 31600000n;
    const late3 = 13n;
    const exact3 = Math.sqrt(Number((T3 + late3) ** 2n - T3 ** 2n)) / 86400;
    const scale = (r: number): number => {
      const own = sameplace(1, O, { t: 1 + r, x: 1 });
      if (own === null) throw new Error('p3 不是类时');
      return own / Math.sqrt(r);
    };
    const limit3 = (10 * scale(0.001) - scale(0.01)) / 9;
    const p3 = agree((limit3 * Math.sqrt(Number(T3 * late3))) / 86400, exact3, 'p3', 1e-5);

    // p4
    const d4 = sametime(c, O, { t: 2e-6, x: 1000 });
    if (d4 === null) throw new Error('p4 不是类空');
    const p4 = agree(d4, Math.sqrt(1000 ** 2 - (c * 2e-6) ** 2), 'p4');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
