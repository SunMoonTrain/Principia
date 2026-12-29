// 独立验算 physics.quantum-field-theory.qed-processes 的 p1–p4（简单题、中等题）。
// 不套讲解里的迹、cosθ/2 和 √(1−4m²/s)(1+2m²/s)：把四条外线的平面波照手征的写法写成四个复分量，
// 两股流各算四个分量，缩在一起得 𝓜，平方，自旋想怎么排就怎么排，最后对方向做数值积分。电子的质量取 0，μ 子的质量照实放。
// 第 1 题（2）拿同一套分量把末态的质量放进去；第 2 题每一条都拿逐个自旋的分量算；第 3 题的加权平均由「χ² 最小」二分得到；
// 第 4 题不用题面给的 cos2φ 式子：两束各按 (1±P)/2 混着朝上、朝下，自旋 ½ 用分量，自旋 0 用流点乘动量，绕一圈找最多、最少；份额由两种分布各自先归一成一个事例，再二分。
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

/** 末态换成两个没有自旋的带电粒子：点上只剩 k₁−k₂，|𝓜|² 正比于流点乘飞行方向的平方。 */
function squareScalar(e: Spin, p: Spin, theta: number, phi: number): number {
  const n = direction(theta, phi);
  const beam = current(antiparticle(1, 1, minus(Z), up(...flip(p))), particle(1, 1, Z, up(...e)));
  return size2(n.reduce<C>((sum, x, k) => plus(sum, scale(x, beam[k + 1]!)), [0, 0]));
}
/** 储存环：y 朝上，x–z 是环的平面。一束多半朝上，一束多半朝下，齐的程度都是 P。 */
function ring(f: (e: Spin, p: Spin, phi: number) => number, polar: number, steps = 360): number[] {
  const y: Spin = [Math.PI / 2, Math.PI / 2];
  const mix = [
    [y, (1 + polar) / 2],
    [flip(y), (1 - polar) / 2],
  ] as const;
  return Array.from({ length: steps }, (_, k) => {
    const phi = (2 * Math.PI * k) / steps;
    let sum = 0;
    for (const [p, a] of mix) for (const [e, b] of mix) sum += a * b * f(flip(e), p, phi);
    return sum;
  });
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
    p1: '13.5、27、49.1、23.4。（2）由四条外线的分量放进末态的质量、对方向积分得到。常见的错：只留根号得 34.1，只留括号得 144，都判错。',
    p2: '四条外线的分量逐个自旋乘出来：A 两者一样；B 只挑电子、μ⁻ 的自旋不挑，前后之比是 1；C 正好 2 倍；D 是 1.36 倍，不是 1.6；E 是 7。选 A、C、E。',
    p3: 'χ² 最小的平均是 5.317±0.906，离 2 是 3.66，离 10/3 是 2.19，离 13/3 是 1.09。常见的错：不加权平均得 3.66、2.28、1.25，后两个判错。',
    p4: '自旋 ½ 转一圈是 2.70 倍，最多在环的平面里；自旋 0 也是 2.70 倍，最多在上下，差 90°；份额 5.82%。常见的错：把 P² 当成 P 再平方得 1.54，不归一得 11.0，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const pattern = [0.5, 1.5, 4.5];
    const step = pattern[2]! / pattern[1]!;
    agree(step, pattern[1]! / pattern[0]!, 'p1：后一个是前一个的三倍', 1e-12);
    const guess = pattern[2]! * step;
    const opened = total(BEAM, BEAM, 22 / (46.8 / 2)) / total(BEAM, BEAM, 0);
    const p1 = [guess, 2 * guess, 100 * opened, 46.8 / 2];

    // ---------- p2 ----------
    const plain = total(BEAM, BEAM, 0);
    agree(plain, (16 * Math.PI) / 3, 'p2：不管自旋时方向积分是 16π/3', 1e-6);
    const along = total([[0, 0]], BEAM, 0);
    // B：μ⁻ 的两种自旋都收，前半边比后半边
    const half = (from: number, to: number) => overSphere((t, f) => rate([[0, 0]], BEAM, t, f, 0), from, to);
    const both = half(0, 1) / half(-1, 0);
    // C、D：正电子朝 −z 飞；自旋朝 +z 是逆着自己的运动，朝 −z 是顺着
    const against = total([[0, 0]], [[0, 0]], 0) / plain;
    // D：两束都是五个里四个朝 +z、一个朝 −z，二十五种搭配逐个算，再取平均
    const mostly: readonly Spin[] = [[0, 0], [0, 0], [0, 0], [0, 0], flip([0, 0])];
    const eighty = total(mostly, mostly, 0) / plain;
    agree(eighty, 1.36, 'p2：都只调好八成时是 1.36 倍', 1e-9);
    // E：飞出去的 μ⁻ 也顺着自己的运动，前半边比后半边
    const forward = (t: number, f: number) =>
      BEAM.reduce((s, p) => s + either(t, f).reduce((u, b) => u + square([0, 0], p, [t, f], b, t, f, 0), 0), 0);
    const seven = overSphere(forward, 0, 1) / overSphere(forward, -1, 0);
    const truth = [
      Math.abs(along / plain - 1) < 1e-9,
      both > 1 + 1e-6,
      Math.abs(against - 2) < 1e-9,
      Math.abs(eighty - 1.6) < 0.05,
      Math.abs(seven - 7) < 1e-4,
    ];
    const p2 = truth.flatMap((t, i) => (t ? [i + 1] : []));

    // ---------- p3 ----------
    const points = [[4.9, 1.1], [6.2, 1.6]] as const;
    const old = ratio([UP, DOWN, DOWN]);
    const each = points.map(([r, s]) => (r - old) / s);
    check(each.every((x) => x.toFixed(1) === '2.6'), 'p3：题面说两个点各高出 2.6 个');
    const pull = (x: number) => points.reduce((s, [r, w]) => s + (r - x) / w ** 2, 0);
    const mean = bisectN(pull, 0, 10, 200);
    // 误差：χ² 比最小值多 1 的地方
    const chi2 = (x: number) => points.reduce((s, [r, w]) => s + ((r - x) / w) ** 2, 0);
    const sigma = bisectN((d) => chi2(mean + d) - chi2(mean) - 1, 0, 10, 200);
    const charm = ratio([UP, DOWN, DOWN, UP]);
    const now = charm + ratio([1], 1);
    const p3 = [old, charm, now].map((r) => (mean - r) / sigma);

    // ---------- p4 ----------
    const share = (a: number) => 100 * bisectN((x) => slope(x) - a, 0, 1, 60);
    const side = Math.PI / 2;
    const rings = [
      ring((e, p, f) => rate([e], [p], side, f, 0), Math.sqrt(0.46)),
      ring((e, p, f) => squareScalar(e, p, side, f), Math.sqrt(0.46)),
    ];
    const [spin, none] = rings.map((r) => Math.max(...r) / Math.min(...r));
    agree(spin!, none!, 'p4：两种自旋的倍数一样', 1e-9);
    // 最多的方向，角度归到 0 到 180 度，步子是 1 度
    const [peak, other] = rings.map((r) => r.indexOf(Math.max(...r.slice(0, 180))));
    check(peak === 0 || peak === 180, 'p4：自旋 ½ 的最多在环的平面里');
    const apart = Math.abs(peak! - other!) % 180;
    // 不在正侧面时，也合题面给的式子
    const tilted = ring((e, p, f) => rate([e], [p], 1.1, f, 0), Math.sqrt(0.46));
    const formula = (f: number) => 1 + Math.cos(1.1) ** 2 + 0.46 * Math.sin(1.1) ** 2 * Math.cos(2 * f);
    agree(tilted[40]! / tilted[0]!, formula((40 * Math.PI) / 180) / formula(0), 'p4：题面的式子', 1e-9);
    const p4 = [spin!, Math.min(apart, 180 - apart), share(0.78)];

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
