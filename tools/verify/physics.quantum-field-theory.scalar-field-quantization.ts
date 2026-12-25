// 独立验算 physics.quantum-field-theory.scalar-field-quantization 的 p1–p4（简单题、中等题）。
// 第 1 题先逐种列出只碎一个反质子时的碎片，找看得见的能量最大多少，再逐个数正负电荷和能量；第 2 题在福克空间里直接作用算符，算 8 个球在几个时刻的平均和散开；
// 第 3 题从两级方程一步步积分，找第一次搬完的时刻；第 4 题对各个波矢的零点抖动数值积分，窗口取两种形状。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.scalar-field-quantization.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

/** 两个模式 k、−k 的态：键是「k 上的份数,−k 上的份数」，值是复振幅 [实部, 虚部]。 */
type State = Map<string, [number, number]>;

const ket = (entries: [number, number, number][]): State => new Map(entries.map(([p, q, c]) => [`${p},${q}`, [c, 0]]));

function addTo(s: State, p: number, q: number, re: number, im: number): void {
  const old = s.get(`${p},${q}`) ?? [0, 0];
  s.set(`${p},${q}`, [old[0] + re, old[1] + im]);
}

/** 第 j 个球（共 8 个）的位移作用一次，系数取 1：a_k e^{iθ} + a_k† e^{−iθ} + a_{−k} e^{−iθ} + a_{−k}† e^{iθ}，θ = 2πj/8。 */
function displace(s: State, j: number): State {
  const out: State = new Map();
  const th = (2 * Math.PI * j) / 8;
  for (const [key, [re, im]] of s) {
    const [p, q] = key.split(',').map(Number) as [number, number];
    const put = (np: number, nq: number, size: number, angle: number) => {
      if (size === 0) return;
      const [c, d] = [size * Math.cos(angle), size * Math.sin(angle)];
      addTo(out, np, nq, re * c - im * d, re * d + im * c);
    };
    put(p - 1, q, Math.sqrt(p), th);
    put(p + 1, q, Math.sqrt(p + 1), -th);
    put(p, q - 1, Math.sqrt(q), -th);
    put(p, q + 1, Math.sqrt(q + 1), th);
  }
  return out;
}

/** 两个态的内积的实部。 */
function overlap(a: State, b: State): number {
  let s = 0;
  for (const [key, [re, im]] of a) {
    const other = b.get(key);
    if (other) s += re * other[0] + im * other[1];
  }
  return s;
}

/** 过了 ωt = phase，每份多一个 e^{−i·phase}。 */
function evolve(s: State, phase: number): State {
  const out: State = new Map();
  for (const [key, [re, im]] of s) {
    const [p, q] = key.split(',').map(Number) as [number, number];
    const [c, d] = [Math.cos((p + q) * phase), -Math.sin((p + q) * phase)];
    out.set(key, [re * c - im * d, re * d + im * c]);
  }
  return out;
}

/** 8 个球的平均位移和方差（只算这两个模式的一份，别的模式在各个态里都一样）。 */
function readings(s: State, phase: number): { mean: number[]; variance: number[] } {
  const now = evolve(s, phase);
  const mean: number[] = [];
  const variance: number[] = [];
  for (let j = 0; j < 8; j++) {
    const moved = displace(now, j);
    const m = overlap(now, moved);
    mean.push(m);
    variance.push(overlap(moved, moved) - m * m);
  }
  return { mean, variance };
}

/** 两级系统 i ẋ = g√n y，i ẏ = g√n x，从 x = 1 起步。返回 x 第一次降到 0 的时刻，一步步积分得到。 */
function swapTime(g: number, n: number): number {
  const w = g * Math.sqrt(n);
  const h = 1e-4 / w;
  // x 取实数，y = −i v：ẋ = −w v，v̇ = w x
  const step = (x: number, v: number, d: number): [number, number] => {
    const [a1, b1] = [-w * v, w * x];
    const [a2, b2] = [-w * (v + (d / 2) * b1), w * (x + (d / 2) * a1)];
    const [a3, b3] = [-w * (v + (d / 2) * b2), w * (x + (d / 2) * a2)];
    const [a4, b4] = [-w * (v + d * b3), w * (x + d * a3)];
    return [x + (d / 6) * (a1 + 2 * a2 + 2 * a3 + a4), v + (d / 6) * (b1 + 2 * b2 + 2 * b3 + b4)];
  };
  let [x, v, t] = [1, 0, 0];
  for (;;) {
    const [nx, nv] = step(x, v, h);
    if (nx <= 0) return t + bisectN((d) => step(x, v, d)[0], 0, h);
    [x, v, t] = [nx, nv, t + h];
  }
}

/** 窗口（傅里叶变换是 shape(kL)）里平均以后，场在真空里的方差：每个波矢的零点抖动 1/(2ω)，乘窗口的平方，加起来。 */
function windowVariance(m: number, L: number, shape: (u: number) => number): number {
  const n = 200000;
  const top = 12; // kL 积到这里，两种窗口都早已降没
  let s = 0;
  for (let i = 0; i < n; i++) {
    const u = (top * (i + 0.5)) / n;
    const k = u / L;
    s += ((4 * Math.PI * k * k) / (2 * Math.hypot(k, m))) * shape(u) ** 2;
  }
  return (s * top) / n / L / (2 * Math.PI) ** 3;
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.scalar-field-quantization',
  notes: {
    p1: '（1）照「只碎反质子一个」逐种列出碎片（带电的 π 奇数个、π⁰ 若干、动能随便分），看得见的能量最大是 938.3；826 装得下，1300 装不下。（2）逐个试正、负 π 的个数：电荷总和是 0，静能加起来不超过 2×938.3。最多 12 个；只看能量会得 13（常见的错），电荷凑不平。',
    p2: '在 k、−k 两个模式的福克空间里直接作用位移算符，5 种状态、7 个时刻、8 个球逐个算平均和方差。选 B、C、E；C 里第 2、6 个球（从 0 编号）的方差和真空一样。',
    p3: '由第一份 0.714 μs 定出 g，两级方程一步步积分，七次相加 2.8688，照题面填 2.87；（2）按份数 1 到 30 逐个算接满的时刻，和 0.319 最近的是 5 份（0.31931），4 份是 0.357，6 份是 0.291；0.300 离每一档都差 0.008 以上，超过读数的 0.001，所以不可能。常见的错：七次等长得 5.00，时间正比于 1/n 得 1.85。',
    p4: '波矢积分直接数值算，窗口取高斯和另一种平滑形状，每边减半，比值一样：大窗口 2.828427（mL 取 10⁴）、小窗口 2.000000（mL 取 10⁻⁴，和 m = 0 一致）。照题面填 2.828、2.000。两空填反、或两空都填 √8（当作处处互不相干），都判错。另核过 mL 从 1 起连着减半 12 次，标准差每次都变大，没有停下。',
  },
  compute() {
    // ---------- p1 ----------
    // 照那个人的说法，只碎反质子一个。逐种列出碎片：几个带电的 π（看得见）、几个 π⁰（看不见），动能怎样分给两拨，
    // 总能量守恒，看得见的那一份最多能有多大。
    let most = 0;
    for (let charged = 1; charged <= 7; charged += 2) {
      // 反质子带 −1，带电的 π 是奇数个
      for (let neutral = 0; neutral <= 7; neutral++) {
        const kinetic = 938.3 - charged * 139.6 - neutral * 135.0;
        if (kinetic < 0 || charged + neutral < 2) continue;
        for (let s = 0; s <= 100; s++) {
          const share = neutral === 0 ? 1 : s / 100;
          most = Math.max(most, charged * 139.6 + share * kinetic);
        }
      }
    }
    check(826 <= most && 1300 > most, 'p1：826 还能照他说的解释，1300 不能');
    let p1 = 0;
    for (let plus = 0; plus < 20; plus++) {
      for (let minus = 0; minus < 20; minus++) {
        if (plus - minus === 0 && (plus + minus) * 139.6 <= 2 * 938.3) p1 = Math.max(p1, plus + minus);
      }
    }

    // ---------- p2 ----------
    const r = Math.SQRT1_2;
    const phases = [0, 0.3, 0.9, 1.7, 2.6, 4.1, 5.5];
    const run = (s: State) => phases.map((ph) => readings(s, ph));
    const vacuum = readings(ket([[0, 0, 1]]), 0).variance[0]!;
    const same = (a: number, b: number) => Math.abs(a - b) < 1e-9;
    /** 平均位移是一列往前走的正弦波：mean_j(t) = A cos(2πj/8 − ωt + δ)，A 不是 0。 */
    const travels = (rows: { mean: number[] }[]) => {
      const [c, d] = [rows[0]!.mean[0]!, rows[0]!.mean[2]!]; // θ = 0 和 θ = π/2 处的值
      if (Math.hypot(c, d) < 1e-9) return false;
      return rows.every((row, i) => row.mean.every((m, j) => same(m, c * Math.cos((Math.PI * j) / 4 - phases[i]!) + d * Math.sin((Math.PI * j) / 4 - phases[i]!))));
    };
    const one = run(ket([[1, 0, 1]]));
    const split = run(ket([[1, 0, r], [0, 1, r]]));
    const hundred = run(ket([[100, 0, 1]]));
    const mixed = run(ket([[0, 0, r], [1, 0, r]]));
    const options = [
      travels(one),
      one.every((row) => row.variance.every((x) => same(x, one[0]!.variance[0]!) && x > vacuum + 1e-6)),
      split.every((row) => row.variance.some((x) => x > vacuum + 1e-6) && row.variance.some((x) => same(x, vacuum))),
      travels(hundred),
      travels(mixed),
    ];
    const p2 = options.flatMap((ok, i) => (ok ? [i + 1] : []));

    // ---------- p3 ----------
    const g = Math.PI / 2 / 0.714; // 从零份起，搬完是四分之一圈
    agree(swapTime(g, 1), 0.714, 'p3：第一份 0.714 μs', 1e-9);
    let total = 0;
    for (let n = 1; n <= 7; n++) total += swapTime(g, n);
    let best = 1;
    for (let n = 1; n <= 30; n++) if (Math.abs(swapTime(g, n) - 0.319) < Math.abs(swapTime(g, best) - 0.319)) best = n;
    /** 读数准到 0.001 时，和某个整数份数对得上吗。 */
    const readable = (t: number) => Array.from({ length: 30 }, (_, i) => swapTime(g, i + 1)).some((x) => Math.abs(x - t) <= 0.001);
    const impossible = [0.319, 0.3].filter((t) => !readable(t));
    check(impossible.length === 1, 'p3：两个时间里恰有一个不可能');

    // ---------- p4 ----------
    const gauss = (u: number) => Math.exp((-u * u) / 2);
    const other = (u: number) => (1 + (u * u) / 3) * Math.exp((-u * u) / 1.5);
    const ratio = (m: number, L: number, f: (u: number) => number) => Math.sqrt(windowVariance(m, L / 2, f) / windowVariance(m, L, f));
    const p4 = [ratio(1, 1e4, gauss), ratio(1, 1e-4, gauss)];
    agree(ratio(1, 1e4, other), p4[0]!, 'p4：大窗口，换一种窗口', 1e-6);
    agree(ratio(1, 1e-4, other), p4[1]!, 'p4：小窗口，换一种窗口', 1e-6);
    agree(ratio(0, 1, gauss), p4[1]!, 'p4：小窗口和没有质量时一样', 1e-6);
    for (let i = 0; i < 12; i++) check(ratio(1, 2 ** -i, gauss) > 1.9, 'p4：一直减半，一直变大');

    return {
      p1: { type: 'tuple', value: [most, p1] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [total, impossible[0]!, best] },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
