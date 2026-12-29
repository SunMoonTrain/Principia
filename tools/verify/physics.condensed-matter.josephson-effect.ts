// 独立验算 physics.condensed-matter.josephson-effect 的 p1–p4（简单题、中等题）。
// 不套讲解的现成式子，各题另走一条路：
// p1 真的去解带微波的结：dφ/dτ = i + a·sin(Ωτ) − s·sin φ，读长时间的平均电压，逐条判选项；
// p2 两条支路的正弦相加，对公共的相位逐点找最大，再由最高、最低反解两只结；
// p3 不用「平方约等于两倍」，直接拿两个 α 的比算，电压由「第 n 级、频率、2e/h」算出两遍再相减；
// p4 把结切成两万条窄条，逐条相加成一支箭头，取它的长短；第一个零点由扫描磁场找到。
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
    p1: '解带微波的结：临界电流差 ±5%、微波的幅度改成 √2 倍，停在同一级时平均电压都不变；不同的结停在不同的级，总电压是整数份；一只跳级，总电压只差整整一份；频率偏亿分之一，总电压也只偏亿分之一。',
    p2: '对公共的相位逐点找最大：2.50、1.50、2.92。当成两只一样的结、直接取平均 2.50 之类都不等于 2.92。',
    p3: '分裂变大 42 ppm；电压读数要改小 26 nV。漏平方得 21 和 −13，方向反得 +26。',
    p4: '窄条逐条相加：第一个零点 2.585 高斯；0.50 高斯时大的那只只有小的 0.90 倍。只算一个 λ、按面积 25 倍都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const omega = 1;
    const amp = 1.5;
    const bias = 1.0;
    const base = meanStep(bias, amp, 1, omega);
    check(Math.abs(base - 1) < 1e-6, 'p1：偏流 1.0 时停在第 1 级');
    const spread = [0.95, 0.98, 1.02, 1.05].map((s) => meanStep(bias, amp, s, omega));
    const A = spread.some((v) => Math.abs(v - 1) > 1e-6);
    const power = meanStep(bias, amp * Math.SQRT2, 1, omega);
    const C = Math.abs(power - 1) > 1e-6;
    // 同一只结在不同的偏流下停在不同的级
    const seen = new Set<number>();
    for (let i = 0.9; i < 3.3; i += 0.04) {
      const v = meanStep(i, 2.5, 1, omega);
      if (Math.abs(v - Math.round(v)) < 1e-6) seen.add(Math.round(v));
    }
    check([1, 2, 3].every((n) => seen.has(n)), 'p1：换偏流，同一只结停得到第 1、2、3 级');
    // 14 184 只，每只取第 4 或第 5 级，凑 10 V
    const f = 75e9;
    const K = 483597.848e9;
    const one = f / K;
    const units = Math.round(10 / one);
    const five = units - 4 * 14184;
    check(five > 0 && five < 14184, `p1：${units} 份由第 4、5 级凑得出（第 5 级的 ${five} 只）`);
    const total = (four: number, fives: number, freq: number): number => ((4 * four + 5 * fives) * freq) / K;
    const whole = (V: number): boolean => Math.abs(V / one - Math.round(V / one)) < 1e-6;
    const B = whole(total(14184 - five, five, f));
    const D = whole(total(14184 - five - 1, five + 1, f)) && total(14184 - five - 1, five + 1, f) !== total(14184 - five, five, f);
    const off = Math.abs(total(14184 - five, five, f * (1 + 1e-8)) / total(14184 - five, five, f) - 1);
    const E = off > 1e-5;
    const p1 = [A, B, C, D, E].flatMap((ok, k) => (ok ? [k + 1] : []));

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
    // 第一个零点：从 0 往上扫，找第一个谷底
    let zero = 0;
    for (let B0 = 0.05; B0 < 6; B0 += 0.005) {
      if (strips(B0 * 1e-4, wS, d, flux) < 2e-3 * wS) {
        zero = B0;
        break;
      }
    }
    const field = bisect((g) => {
      // 正中对称时 Σcos 变号的地方就是零点
      let sum = 0;
      for (let k = 0; k < 20000; k++) sum += Math.cos((2 * Math.PI * g * 1e-4 * ((k + 0.5) / 20000 - 0.5) * wS * d) / flux);
      return sum;
    }, zero - 0.2, zero + 0.2);
    // 面积等于宽乘宽：每条的电流还要乘另一条边
    const ratio = (g: number, fl: number): number => (strips(g * 1e-4, wL, d, fl) * wL) / (strips(g * 1e-4, wS, d, fl) * wS);
    check(Math.abs(ratio(1e-6, flux) - 25) < 1e-3, 'p4：没有磁场时是 25 倍');
    const p4 = [field, ratio(0.5, flux)];
    check(near(2.6, p4[0]!, 3.5e-2) && near(0.9, p4[1]!, 3.5e-2), 'p4：照两位有效数字填，判对');
    check(near(ratio(0.5, 2.07e-15), p4[1]!, 3.5e-2) && near(ratio(0.5, 2.0678e-15), p4[1]!, 3.5e-2), 'p4：一份取 2.07 或 2.0678 也判对');
    check(![25, 1, 5, 0.85, 0.18].some((x) => near(x, p4[1]!, 3.5e-2)), 'p4：常见的错答案判错');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
