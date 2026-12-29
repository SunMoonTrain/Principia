// 独立验算 physics.condensed-matter.josephson-effect 的 p1–p4（简单题、中等题）。
// 不套讲解的现成式子，各题另走一条路：
// p1 真的去解带微波的结：dφ/dτ = i + a·sin(Ωτ) − s·sin φ，读长时间的平均电压，看结停得住的是哪几级；
//    再拿停得住的级两两相减，凑四次变化，凑不出的那次就不是跳级。另用「一级 = hf/2e」直接相除核一遍；
// p2 两条支路的正弦相加，对公共的相位逐点找最大，再由最高、最低反解两只结；
// p3 不用「平方约等于两倍」，直接拿两个 α 的比算，电压由「第 n 级、频率、2e/h」算出两遍再相减；
// p4 把结切成窄条，逐条相加，扫磁场（或扫宽度）找第一次加成 0 的地方；另用 h/2e ÷（宽 × 厚）核一遍。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.josephson-effect.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, check } from './physics.newtonian-mechanics._nm.ts';

/** 过阻尼的结：电流以平均的临界电流为单位，s 是这一只的临界电流。返回平均电压，以 hf/2e 为单位。 */
function meanStep(i: number, a: number, s: number, omega: number): number {
  const per = 120; // 每个微波周期的步数
  const h = (2 * Math.PI) / omega / per;
  const f = (t: number, p: number): number => i + a * Math.sin(omega * t) - s * Math.sin(p);
  let p = 0.3;
  let t = 0;
  const run = (cycles: number): void => {
    for (let k = 0; k < cycles * per; k++) {
      const k1 = f(t, p);
      const k2 = f(t + h / 2, p + (h / 2) * k1);
      const k3 = f(t + h / 2, p + (h / 2) * k2);
      const k4 = f(t + h, p + h * k3);
      p += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      t += h;
    }
  };
  run(50);
  const from = p;
  run(100);
  return (p - from) / (2 * Math.PI * 100);
}

/** 若干支路的 (临界电流, 相位) 相加，对公共的相位逐点找最大。 */
function largest(branches: [number, number][]): number {
  let best = -Infinity;
  const n = 7200;
  for (let k = 0; k < n; k++) {
    const p = (2 * Math.PI * k) / n;
    let sum = 0;
    for (const [c, d] of branches) sum += c * Math.sin(p + d);
    best = Math.max(best, sum);
  }
  return best;
}

/** 把宽 w 的结切成窄条，返回它在磁场 B 里过得了的最大电流（每米宽的临界电流取 1）。 */
function strips(B: number, w: number, d: number, flux: number): number {
  const n = 20000;
  let s = 0;
  let c = 0;
  for (let k = 0; k < n; k++) {
    const y = ((k + 0.5) / n - 0.5) * w;
    const p = (2 * Math.PI * B * y * d) / flux;
    s += (w / n) * Math.sin(p);
    c += (w / n) * Math.cos(p);
  }
  // 对公共的相位取最大：两支互相垂直的箭头合起来的长短
  return Math.hypot(s, c);
}

const near = (x: number, a: number, rel: number): boolean => Math.abs(x - a) <= rel * Math.abs(a);

export const verification: Verification = {
  lesson: 'physics.condensed-matter.josephson-effect',
  notes: {
    p1: '解带微波的结：换偏流、换临界电流，停得住的都是整数级，没有半级；四次变化依次是 +1、−2、半级、+3 级，第三次不可能，另外三次合起来 +2 级。',
    p2: '对公共的相位逐点找最大：2.50、1.50、2.92。当成两只一样的结、直接取平均 2.50 之类都不等于 2.92。',
    p3: '分裂变大 42 ppm；电压读数要改小 26 nV。漏平方得 21 和 −13，方向反得 +26。',
    p4: '窄条逐条相加：第一次降到 0 是 258.5 高斯、2.585 高斯、0.517 毫米。只算一半厚度、把高斯和特斯拉换错都判错。解答里 0.50 毫米和 0.10 毫米的比是 0.903。',
  },
  compute() {
    // ---------- p1 ----------
    // 临界电流不同的几只结，扫偏流，记下平均电压停得住（偏流挪一点也不变）的那些级
    const held = new Set<number>();
    for (const s of [0.9, 1, 1.1]) {
      let last = NaN;
      for (let i = 0; i < 3.4; i += 0.04) {
        const v = meanStep(i, 2.5, s, 1);
        if (Math.abs(v - last) < 1e-6) held.add(Math.round(v * 1e4) / 1e4);
        last = v;
      }
    }
    const levels = [...held];
    check(levels.every(Number.isInteger) && [0, 1, 2, 3].every((n) => held.has(n)), `p1：停得住的级是 ${levels.join('、')}，没有半级`);
    const jumps = new Set<number>();
    for (const a of levels) for (const b of levels) jumps.add(a - b);
    const seen = [155.1, -310.2, 77.5, 465.3];
    const one = (75e9 / 483597.848e9) * 1e6; // 微伏
    const found = seen.map((v) => [...jumps].find((n) => Math.abs(n * one - v) < 0.3));
    const odd = found.flatMap((n, k) => (n === undefined ? [k + 1] : []));
    check(odd.length === 1, 'p1：恰好有一次凑不出');
    const sum = found.reduce<number>((acc, n) => acc + (n ?? 0), 0);
    const quotients = seen.map((v) => v / one);
    check(
      quotients.every((q, k) => (Math.abs(q - Math.round(q)) < 0.01) === (k + 1 !== odd[0])),
      'p1：直接相除，也只有这一次不是整数',
    );
    check(Math.abs((one * 1e-6) / 10 / 15.5e-6 - 1) < 1e-3, 'p1：跳一级，10 伏变百万分之十五点五');
    const p1 = [odd[0]!, sum];

    // ---------- p2 ----------
    // 最高是步调相同，最低是相反：由最高 4、最低 1 反解大的那只
    const big = bisect((x) => largest([[x, 0], [4 - x, Math.PI]]) - 1, 2, 4);
    const small = 4 - big;
    check(Math.abs(largest([[big, 0], [small, 0]]) - 4) < 1e-5, 'p2：最高 4.00');
    const p2 = [big, small, largest([[big, 0], [small, Math.PI / 2]])];
    check([2.5, 1.5, 2.92].every((x, k) => near(x, p2[k]!, 3e-3)), 'p2：照三位有效数字填，判对');
    check(![2.5, 2.83, 3.25, 3.62].some((x) => near(x, p2[2]!, 3e-3)), 'p2：常见的错答案判错');

    // ---------- p3 ----------
    const old = 1 / 137.0388;
    const now = 1 / 137.0359;
    const shift = ((now * now) / (old * old) - 1) * 1e6;
    const read = (perVolt: number): number => (30 * 10) / perVolt; // GHz ÷ (GHz/mV) = mV
    const need = 483.6 * ((now * now) / (old * old)); // 1/α² 正比于 2e/h
    const p3 = [shift, (read(need) - read(483.6)) * 1e6];
    check(near(42, p3[0]!, 2.5e-2) && near(-26, p3[1]!, 2.5e-2), 'p3：照两位有效数字填，判对');
    check(![21, -42, 85].some((x) => near(x, p3[0]!, 2.5e-2)) && ![26, -13, -0.87].some((x) => near(x, p3[1]!, 2.5e-2)), 'p3：漏平方、方向反、忘了 30 级都判错');

    // ---------- p4 ----------
    const flux = 2.068e-15;
    const d = 80e-9;
    const wS = 1e-4;
    const wL = 5e-4;
    /** 由小往大扫，找窄条第一次加成 0 的地方（正中对称，只剩余弦的和，看它变号）。 */
    const firstZero = (phase: (x: number) => number, step: number): number => {
      const n = 4000;
      const sum = (x: number): number => {
        let s = 0;
        for (let k = 0; k < n; k++) s += Math.cos(phase(x) * ((k + 0.5) / n - 0.5));
        return s / n;
      };
      let x = step;
      while (sum(x) > 0) x += step;
      return bisect(sum, x - step, x);
    };
    // 从结的一头到另一头，步调一共错开 2πBwd/(h/2e)
    const across = (gauss: number, w: number, thick = d): number => (2 * Math.PI * gauss * 1e-4 * w * thick) / flux;
    const p4 = [
      firstZero((g) => across(g, 1e-6), 2),
      firstZero((g) => across(g, wS), 0.02),
      firstZero((mm) => across(0.5, mm * 1e-3), 0.004),
    ];
    const direct = [flux / (1e-6 * d) / 1e-4, flux / (wS * d) / 1e-4, (flux / (0.5e-4 * d)) * 1e3];
    check(p4.every((x, k) => near(x, direct[k]!, 1e-5)), 'p4：和「一份 ÷（宽 × 厚）」一致');
    check([260, 2.6, 0.52].every((x, k) => near(x, p4[k]!, 3e-2)), 'p4：照两位有效数字填，判对');
    check(![517, 129, 0.026].some((x) => near(x, p4[0]!, 3e-2)) && ![1.03, 0.26, 0.1].some((x) => near(x, p4[2]!, 3e-2)), 'p4：厚度取错、单位换错都判错');
    // 解答末尾的 0.90 倍：面积等于宽乘宽，每条的电流还要乘另一条边
    const ratio = (g: number): number => (strips(g * 1e-4, wL, d, flux) * wL) / (strips(g * 1e-4, wS, d, flux) * wS);
    check(Math.abs(ratio(1e-6) - 25) < 1e-3 && Math.abs(ratio(0.5) - 0.9) < 0.005, 'p4：没有磁场时 25 倍，地磁场里 0.90 倍');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
