// 独立验算 physics.quantum-mechanics.spin-orbit-coupling 的 p1–p4（简单题、中等题）。
// 不套讲解的两级公式和 1/r³ 平均的公式：L̂·Ŝ 由升降算符的矩阵元写成 2(2l+1) 阶矩阵，本征值和本征态数值求；
// 径向平均拿波函数数值积分，并核它真是径向方程的解；能量、分裂对电荷数的依赖用二分反求，不套 Z²、Z⁴。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.spin-orbit-coupling.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type M = number[][];

/** 实对称矩阵的本征值（从小到大）和本征矢量（vec[k] 是第 k 个），雅可比旋转。 */
function eigen(input: M): { val: number[]; vec: M } {
  const a = input.map((r) => [...r]);
  const n = a.length;
  const v: M = a.map((_, i) => a.map((__, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 80; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const g = a[p]![q]!;
        off += g * g;
        if (Math.abs(g) < 1e-300) continue;
        const th = (a[q]![q]! - a[p]![p]!) / (2 * g);
        const t = (th >= 0 ? 1 : -1) / (Math.abs(th) + Math.sqrt(th * th + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[k]![p]!, a[k]![q]!];
          a[k]![p] = c * x - s * y;
          a[k]![q] = s * x + c * y;
          const [z, w] = [v[k]![p]!, v[k]![q]!];
          v[k]![p] = c * z - s * w;
          v[k]![q] = s * z + c * w;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[p]![k]!, a[q]![k]!];
          a[p]![k] = c * x - s * y;
          a[q]![k] = s * x + c * y;
        }
      }
    if (off < 1e-30) break;
  }
  const order = a.map((_, i) => i).sort((i, j) => a[i]![i]! - a[j]![j]!);
  return { val: order.map((i) => a[i]![i]!), vec: order.map((i) => v.map((r) => r[i]!)) };
}

type Basis = { m: number; s: number }[];
const basisOf = (l: number): Basis =>
  Array.from({ length: 2 * l + 1 }, (_, i) => l - i).flatMap((m) => [{ m, s: 0.5 }, { m, s: -0.5 }]);

/** L̂·Ŝ/ħ² = L̂zŜz + (L̂₊Ŝ₋ + L̂₋Ŝ₊)/2，基底 |l,m⟩|↑⟩、|l,m⟩|↓⟩。 */
function LS(l: number): M {
  const b = basisOf(l);
  return b.map((p) => b.map((q) => {
    if (p.m === q.m && p.s === q.s) return p.m * p.s;
    if (Math.abs(p.m - q.m) === 1 && p.m + p.s === q.m + q.s) return Math.sqrt(l * (l + 1) - p.m * q.m) / 2;
    return 0;
  }));
}
const at = (l: number, m: number, s: number) => basisOf(l).findIndex((b) => b.m === m && b.s === s);

/** 从基底里第 i 个状态出发，经过 Ĥ = L̂·Ŝ（ζ = ħ = 1）的时间 t 以后，⟨Lz⟩、⟨Sz⟩。 */
function evolve(l: number, i: number, t: number): [number, number] {
  const { val, vec } = eigen(LS(l));
  const b = basisOf(l);
  let [lz, sz] = [0, 0];
  b.forEach((q, j) => {
    let [re, im] = [0, 0];
    vec.forEach((v, k) => {
      re += v[i]! * v[j]! * Math.cos(val[k]! * t);
      im -= v[i]! * v[j]! * Math.sin(val[k]! * t);
    });
    lz += (re * re + im * im) * q.m;
    sz += (re * re + im * im) * q.s;
  });
  return [lz, sz];
}

const simpson = (f: (x: number) => number, a: number, b: number, n: number): number => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
};

/** Z = 1 的 u = rR（没有归一化），长度以玻尔半径为单位。电荷是 Z 时用 u(Zr)。 */
const waves = {
  '1s': { n: 1, l: 0, u: (r: number) => r * Math.exp(-r) },
  '2p': { n: 2, l: 1, u: (r: number) => r ** 2 * Math.exp(-r / 2) },
  '3p': { n: 3, l: 1, u: (r: number) => r ** 2 * (1 - r / 6) * Math.exp(-r / 3) },
  '4p': { n: 4, l: 1, u: (r: number) => r ** 2 * (1 - r / 4 + r ** 2 / 80) * Math.exp(-r / 4) },
};

/** 类氢离子的能量（原子单位 27.2 eV）：径向哈密顿量的局部能量，顺便核它处处一样，u 真是解。 */
function energy(k: keyof typeof waves, Z: number): number {
  const { l, u } = waves[k];
  const w = (r: number) => u(Z * r);
  const local = (r: number) => {
    const h = 2e-3 / Z;
    const d2 = (-w(r + 2 * h) + 16 * w(r + h) - 30 * w(r) + 16 * w(r - h) - w(r - 2 * h)) / (12 * h * h);
    return -d2 / (2 * w(r)) + (l * (l + 1)) / (2 * r * r) - Z / r;
  };
  const e = local(2 / Z);
  for (const x of [0.5, 1, 4, 9]) agree(local(x / Z), e, `${k} 是径向方程的解`, 1e-7);
  return e;
}

/** 两级间隔（原子单位）：(α²/2)⟨(1/r) dV/dr⟩ × L̂·Ŝ/ħ² 的两个本征值之差，V = −Z/r。 */
function splitting(k: keyof typeof waves, Z: number, alpha: number): number {
  const { l, u } = waves[k];
  const top = 90 / Z;
  const norm = simpson((r) => u(Z * r) ** 2, 0, top, 20000);
  const mean = simpson((r) => (r === 0 ? 0 : (u(Z * r) ** 2 * Z) / r ** 3), 0, top, 20000) / norm;
  const { val } = eigen(LS(l));
  return (alpha ** 2 / 2) * mean * (val[val.length - 1]! - val[0]!);
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.spin-orbit-coupling',
  notes: {
    p1: '10 × 10 的 L̂·Ŝ 数值对角化，由间隔反求 ζ 再读最高一级。得 39.04，填 39.0。把两级当成各移一半得 48.8、把 j = 3/2 的移动 58.6 当答案，都在容差以外。',
    p2: 'A、D 看 L̂·Ŝ 作用以后是不是还是自己的倍数；B、C 间隔由矩阵本征值和 1/r³ 的数值积分求（7/3、1/8），B 另核不是 3 倍；D 的移动直接读对角元 3/2；E 按时间演化逐点算两个平均值。',
    p3: '3p 的能量由径向哈密顿量的局部能量求，分裂由 dV/dr 除以 r 的数值积分求，各自对电荷数二分。填 1.42、3.55。分裂按立方反求得 5.42、按平方得 12.6，都在容差以外。',
    p4: '未知的比例从「间隔 ÷ 平均能量」里消掉，再对电荷数二分，得 25.99，取 26；间隔用 26 算，得 20.70。不理比例变小：单看收到的能量得 24.79，单看收到的差得 25.38，都取成 25，间隔 17.7，判错；第（2）问直接填收到的 18.8，也判错。',
  },
  compute() {
    // ---------- p1 ----------
    const e2 = eigen(LS(2)).val;
    const p1 = (97.6 / (e2[9]! - e2[0]!)) * e2[9]!;

    // ---------- p2 ----------
    const residual = (l: number, m: number, s: number) => {
      const i = at(l, m, s);
      return Math.max(...LS(l)[i]!.map((v, j) => (j === i ? 0 : Math.abs(v))));
    };
    const a = residual(2, 1, 0.5) < 1e-12;
    const gap = (l: number) => { const v = eigen(LS(l)).val; return v[v.length - 1]! - v[0]!; };
    const b = Math.abs(gap(3) / gap(1) - 3) < 1e-6;
    agree(gap(3) / gap(1), 7 / 3, 'p2 B：间隔之比', 1e-9);
    const ratio = splitting('4p', 1, 1 / 137) / splitting('2p', 1, 1 / 137);
    const c = Math.abs(ratio - 0.25) < 1e-6;
    const d = residual(3, 3, 0.5) < 1e-12 && Math.abs(LS(3)[at(3, 3, 0.5)]![at(3, 3, 0.5)]! - 1.5) < 1e-12;
    const track = Array.from({ length: 40 }, (_, k) => evolve(1, at(1, 1, -0.5), 0.1 * k));
    const spread = (x: number[]) => Math.max(...x) - Math.min(...x);
    const e = spread(track.map((t) => t[0])) > 0.1 && spread(track.map((t) => t[1])) > 0.1 && spread(track.map((t) => t[0] + t[1])) < 1e-10;
    const p2 = chosen([a, b, c, d, e]);

    // ---------- p3 ----------
    const E1 = energy('3p', 1);
    const S1 = splitting('3p', 1, 1 / 137);
    const byEnergy = bisect((Z) => energy('3p', Z) / E1 - 3.04 / 1.51, 1, 10);
    const bySplit = bisect((Z) => splitting('3p', Z, 1 / 137) / S1 - (17.2 * 29.98) / 3.244, 1, 10);
    // 题面给的氢 3p 的分裂 3.244 GHz 自己核一遍（α、里德伯频率用准确值，电子换成约化质量也只差千分之一二）
    agree(splitting('3p', 1, 1 / 137.036) * 6.5797e6, 3.244, 'p3：氢的 3p 分裂', 3e-3);

    // ---------- p4 ----------
    const hartree = 2 * 13.6;
    const line = (Z: number) => {
      const centre = (energy('2p', Z) - energy('1s', Z)) * hartree;
      const { val } = eigen(LS(1));
      const s = splitting('2p', Z, 1 / 137) * hartree;
      const zeta = s / (val[5]! - val[0]!);
      return { low: centre + zeta * val[0]!, high: centre + zeta * val[5]!, s };
    };
    const [gotLow, gotHigh] = [6255.8, 6274.6];
    const gotGap = gotHigh - gotLow;
    const Z4 = bisect((Z) => line(Z).high / line(Z).low - gotHigh / gotLow, 5, 80);
    const Zi = Math.round(Z4);
    const own = line(Zi);
    check(Math.abs(Z4 - Zi) < 0.05, 'p4：离整数够近');
    // 不理「能量都变小了」的两种错法都要判错：Z 取整不是 26，差也在容差（千分之五）以外
    const off = (x: number) => Math.abs(x / own.s - 1) > 5e-3;
    const byLine = bisect((Z) => (line(Z).low + line(Z).high) / 2 - (gotLow + gotHigh) / 2, 5, 80);
    const byGap = bisect((Z) => line(Z).s - gotGap, 5, 80);
    for (const [Z, name] of [[byLine, '单看能量'], [byGap, '单看差']] as const) {
      check(Math.round(Z) === 25 && off(line(25).s), `p4：${name}会取成 25，判错`);
    }
    check(off(gotGap), 'p4：直接填收到的差，判错');
    check(Math.abs(gotLow / own.low - gotHigh / own.high) < 1e-4, 'p4：两条线变小的比例相同');

    if (process.argv.includes('--show')) console.log({ p1, e2, ratio, byEnergy, bySplit, Z4, own, byLine, byGap, shrink: [gotLow / own.low, gotHigh / own.high], gotGap, S1GHz: splitting('3p', 1, 1 / 137.036) * 6.5797e6, abcde: [a, b, c, d, e] });
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [byEnergy, bySplit] },
      p4: { type: 'tuple', value: [Zi, own.s] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
