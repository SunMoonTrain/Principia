// 独立验算 physics.quantum-field-theory.qed-processes 的 p1–p4（简单题、中等题）。
// 不套讲解里的迹、cosθ/2 和 √(1−4m²/s)(1+2m²/s)：把四条外线的平面波照手征的写法写成四个复分量，
// 两股流各算四个分量，缩在一起得 𝓜，平方，自旋想怎么排就怎么排，最后对方向做数值积分。电子的质量取 0，μ 子的质量照实放。
// 第 1 题一味一味地加电荷的平方；第 2 题 D 项逐条线配对找树图；第 3 题的加权平均由「χ² 最小」二分得到；第 4 题两种分布各自先归一成一个事例，再对份额二分。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.qed-processes.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

type C = readonly [number, number];
type Two = readonly [C, C];
interface Spinor {
  left: Two;
  right: Two;
}
type V = readonly [number, number, number];

const plus = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const times = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const scale = (k: number, a: C): C => [k * a[0], k * a[1]];
const size2 = (a: C) => a[0] ** 2 + a[1] ** 2;

/** 沿 (θ, φ) 自旋朝上的两个分量；朝下的由 flip 取反方向 (π−θ, φ+π)。 */
const up = (theta: number, phi: number): Two => [
  [Math.cos(theta / 2), 0],
  [Math.sin(theta / 2) * Math.cos(phi), Math.sin(theta / 2) * Math.sin(phi)],
];

/** (a + b n·σ)χ */
function act(a: number, b: number, n: V, chi: Two): Two {
  const [x, y] = chi;
  return [
    plus(scale(a + b * n[2], x), scale(b, times([n[0], -n[1]], y))),
    plus(scale(b, times([n[0], n[1]], x)), scale(a - b * n[2], y)),
  ];
}
/** √(E ∓ |p| n·σ)χ */
function root(energy: number, p: number, n: V, sign: 1 | -1, chi: Two): Two {
  const big = Math.sqrt(energy + p);
  const small = Math.sqrt(Math.max(0, energy - p));
  return act((big + small) / 2, (sign * (big - small)) / 2, n, chi);
}
const particle = (energy: number, p: number, n: V, xi: Two): Spinor => ({
  left: root(energy, p, n, -1, xi),
  right: root(energy, p, n, 1, xi),
});
/** eta 是空出来的那个自旋：正电子自己的自旋和它相反。 */
const antiparticle = (energy: number, p: number, n: V, eta: Two): Spinor => {
  const [a, b] = root(energy, p, n, 1, eta);
  return { left: root(energy, p, n, -1, eta), right: [scale(-1, a), scale(-1, b)] };
};

/** ψ̄_a γ^μ ψ_b 的四个分量：左手一份是 (1, −σ)，右手一份是 (1, σ)。 */
function current(a: Spinor, b: Spinor): C[] {
  const part = (x: Two, y: Two): C[] => {
    const e = (i: 0 | 1, j: 0 | 1) => times(conj(x[i]), y[j]);
    return [
      plus(e(0, 0), e(1, 1)),
      plus(e(0, 1), e(1, 0)),
      times([0, 1], plus(e(1, 0), scale(-1, e(0, 1)))),
      plus(e(0, 0), scale(-1, e(1, 1))),
    ];
  };
  const l = part(a.left, b.left);
  const r = part(a.right, b.right);
  return l.map((v, k) => plus(r[k]!, scale(k === 0 ? 1 : -1, v)));
}

const Z: V = [0, 0, 1];
const minus = (n: V): V => [-n[0], -n[1], -n[2]];
const direction = (theta: number, phi: number): V => [
  Math.sin(theta) * Math.cos(phi),
  Math.sin(theta) * Math.sin(phi),
  Math.cos(theta),
];

/** 总能量取 2（每个粒子 1）。电子沿 +z，自旋 e；正电子沿 −z，自旋 p；μ⁻ 飞向 (θ, φ)，自旋 a；μ⁺ 自旋 b。返回 |𝓜/e²|²。自旋都用「朝哪个方向」给。 */
type Spin = readonly [number, number];
const flip = ([t, f]: Spin): Spin => [Math.PI - t, f + Math.PI];
function square(e: Spin, p: Spin, a: Spin, b: Spin, theta: number, phi: number, mass: number): number {
  const n = direction(theta, phi);
  const k = Math.sqrt(1 - mass ** 2);
  const beam = current(antiparticle(1, 1, minus(Z), up(...flip(p))), particle(1, 1, Z, up(...e)));
  const pair = current(particle(1, k, n, up(...a)), antiparticle(1, k, minus(n), up(...flip(b))));
  const total = beam.reduce<C>((sum, v, m) => plus(sum, scale(m === 0 ? 1 : -1, times(v, pair[m]!))), [0, 0]);
  return size2(total) / 16;
}
const either = (theta: number, phi: number): readonly Spin[] => [[theta, phi], flip([theta, phi])];
const BEAM = either(0, 0);
/** 末态的自旋都加，两束的自旋照给的清单取平均。 */
function rate(es: readonly Spin[], ps: readonly Spin[], theta: number, phi: number, mass: number): number {
  let sum = 0;
  for (const e of es)
    for (const p of ps)
      for (const a of either(theta, phi)) for (const b of either(theta, phi)) sum += square(e, p, a, b, theta, phi, mass);
  return sum / (es.length * ps.length);
}
/** 对方向积分（cosθ 用中点，φ 均分）；cos 的范围可以只取一半。 */
function overSphere(f: (theta: number, phi: number) => number, from = -1, to = 1): number {
  const [n, m] = [2000, 8];
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const c = from + ((i + 0.5) * (to - from)) / n;
    for (let j = 0; j < m; j++) sum += f(Math.acos(c), (2 * Math.PI * j) / m);
  }
  return (sum * (to - from) * 2 * Math.PI) / (n * m);
}
const total = (es: readonly Spin[], ps: readonly Spin[], mass: number) =>
  Math.sqrt(1 - mass ** 2) * overSphere((t, f) => rate(es, ps, t, f, mass));

/** 只含进来的、出去的轻子，点上不换身份：一条线从进来的一头通到出去的一头，两头的种类要一样。数得出几种连法。 */
function pairings(incoming: readonly string[], outgoing: readonly string[]): number {
  if (incoming.length === 0) return 1;
  const [first, ...rest] = incoming;
  return outgoing.reduce(
    (count, kind, k) => count + (kind === first ? pairings(rest, outgoing.filter((_, j) => j !== k)) : 0),
    0,
  );
}

const UP = 2 / 3;
const DOWN = 1 / 3;
/** 逐味、逐色地加电荷的平方。 */
function ratio(charges: readonly number[], colours = 3): number {
  let sum = 0;
  for (const q of charges) for (let c = 0; c < colours; c++) sum += q * q;
  return sum;
}

/** 份数归一成一个事例的 1±cos²θ 混在一起：spinless 是自旋 0 的占的份额，返回 cos²θ 前面的数除以常数项。 */
function slope(spinless: number): number {
  const norm = (sign: 1 | -1) => {
    let sum = 0;
    for (let k = 0; k < 20000; k++) sum += 1 + sign * (-1 + (k + 0.5) / 10000) ** 2;
    return sum / 10000;
  };
  const at = (c2: number) => ((1 - spinless) * (1 + c2)) / norm(1) + (spinless * (1 - c2)) / norm(-1);
  return at(1) / at(0) - 1;
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.qed-processes',
  notes: {
    p1: '一味一味加电荷的平方，六种得 5；添上 4/3 以后是 5.333，比 4.13 高 7.5 个标准差；46.8 对半分是 23.4。常见的错：第（2）问忘了颜色只添 4/9 得 2.0，拿 5 去减得 5.4，把 4.0 按 5∶11/3 放大得 8.3，都判错。',
    p2: '四条外线的分量逐个自旋乘出来：A 两者一样；B 转一圈时数从 1−sin²θ 摆到 1+sin²θ；C 是高能时的 97.4%；D 没有一种连法；E 是 7。选 A、C、E。',
    p3: '两个点各高 2.636、2.625；χ² 最小的平均是 5.317±0.906，离 2 是 3.7，离 13/3 是 1.1。常见的错：不加权平均得 3.7（5.55±0.97 差 3.66），也判对；只添 c 夸克不添 τ 得 2.2，判错。',
    p4: '14.8；两种分布先各归一成一个事例，二分得 5.82%、9.29%。常见的错：不归一、直接照 1±cos²θ 加，得 11.0%、17.0%，判错。',
  },
  compute() {
    // ---------- p1 ----------
    const six = [UP, UP, UP, DOWN, DOWN, DOWN];
    const p1 = [ratio(six), (4.0 + ratio([UP]) - 4.13) / 0.16, 46.8 / 2];

    // ---------- p2 ----------
    const plain = total(BEAM, BEAM, 0);
    agree(plain, (16 * Math.PI) / 3, 'p2：不管自旋时方向积分是 16π/3', 1e-6);
    const along = total([[0, 0]], BEAM, 0);
    // B：电子的自旋沿 x 的正向，正电子的沿 x 的正向或反向，都绕着束流转一圈看
    const spread = ([0, Math.PI] as const).map((f) => {
      const ring = Array.from({ length: 72 }, (_, k) =>
        rate([[Math.PI / 2, 0]], [[Math.PI / 2, f]], 1.2, (2 * Math.PI * k) / 72, 0),
      );
      return Math.max(...ring) / Math.min(...ring);
    });
    const threshold = total(BEAM, BEAM, 0.5) / plain;
    agree(threshold, Math.sqrt(0.75) * 1.125, 'p2：带质量的因子', 1e-5);
    // E：飞出去的 μ⁻ 也顺着自己的运动，前半边比后半边
    const forward = (t: number, f: number) =>
      BEAM.reduce((s, p) => s + either(t, f).reduce((u, b) => u + square([0, 0], p, [t, f], b, t, f, 0), 0), 0);
    const seven = overSphere(forward, 0, 1) / overSphere(forward, -1, 0);
    const truth = [
      Math.abs(along / plain - 1) < 1e-9,
      spread.every((r) => r < 1 + 1e-9),
      threshold > 0.95,
      pairings(['e', 'e'], ['μ', 'μ']) > 0,
      Math.abs(seven - 7) < 1e-4,
    ];
    check(pairings(['e', 'e'], ['e', 'e']) === 2, 'p2：两个电子散射有两种连法');
    const p2 = truth.flatMap((t, i) => (t ? [i + 1] : []));

    // ---------- p3 ----------
    const points = [[4.9, 1.1], [6.2, 1.6]] as const;
    const old = ratio([UP, DOWN, DOWN]);
    const each = points.map(([r, s]) => (r - old) / s);
    check(each.every((x) => x.toFixed(1) === '2.6'), 'p3：两个答案保留一位小数后相同');
    const pull = (x: number) => points.reduce((s, [r, w]) => s + (r - x) / w ** 2, 0);
    const mean = bisectN(pull, 0, 10, 200);
    // 误差：χ² 比最小值多 1 的地方
    const chi2 = (x: number) => points.reduce((s, [r, w]) => s + ((r - x) / w) ** 2, 0);
    const sigma = bisectN((d) => chi2(mean + d) - chi2(mean) - 1, 0, 10, 200);
    const now = ratio([UP, DOWN, DOWN, UP]) + ratio([1], 1);
    const p3 = [each[0]!, (mean - old) / sigma, (mean - now) / sigma];

    // ---------- p4 ----------
    const share = (a: number) => 100 * bisectN((x) => slope(x) - a, 0, 1, 60);
    const p4 = [(0.78 + 1) / 0.12, share(0.78), share(0.66)];

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
