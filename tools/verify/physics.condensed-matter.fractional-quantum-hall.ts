// 独立验算 physics.condensed-matter.fractional-quantum-hall 的 p1–p4（简单题、中等题）。
// 第 2 题不靠代数恒等式：五个式子当成函数，用差商查有没有 x−iy，用真的对调查变号，把两个点一步步推近量概率的幂次。
// 第 3 题让颗粒随机地漏过去，数固定时间里过去几颗，由起伏读出噪声，再和题面给的 S=2qI 对。
// 第 4 题不先认定「差三分之一圈」：由两个读数各倒推两个可能的相位，看哪一种和 2π/3 的整数倍合得上。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.fractional-quantum-hall.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 答案 a 在绝对容差 abs、相对容差 rel 之内才算对。 */
const accepts = (a: number, x: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

type C = readonly [number, number];
const plus = (...zs: readonly C[]): C => zs.reduce<C>((s, z) => [s[0] + z[0], s[1] + z[1]], [0, 0]);
const minus = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
const times = (...zs: readonly C[]): C => zs.reduce<C>((p, z) => [p[0] * z[0] - p[1] * z[1], p[0] * z[1] + p[1] * z[0]], [1, 0]);
const power = (z: C, n: number): C => times(...Array.from({ length: n }, () => z));
const size = (z: C): number => Math.hypot(z[0], z[1]);

type Triple = readonly [C, C, C];
type Wave = (z: Triple) => C;
const delta: Wave = ([a, b, c]) => times(minus(a, b), minus(b, c), minus(c, a));
const candidates: readonly Wave[] = [
  ([a, b, c]) => plus(power(minus(a, b), 3), power(minus(b, c), 3), power(minus(c, a), 3)),
  (z) => times(power(delta(z), 3), power(plus(...z), 2)),
  (z) => times(power(delta(z), 3), plus(times(z[0], z[1]), times(z[1], z[2]), times(z[2], z[0]))),
  (z) => times(delta(z), [size(delta(z)) ** 2, 0]),
  (z) => power(delta(z), 4),
];

/** 可重复的随机数。 */
function lottery(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 三条规矩各守没守。 */
function rules(f: Wave): [boolean, boolean, boolean] {
  const random = lottery(37);
  const point = (): C => [3 * random() - 1.5, 3 * random() - 1.5];
  let [holomorphic, odd, apart] = [true, true, true];
  for (let trial = 0; trial < 40; trial++) {
    const z: Triple = [point(), point(), point()];
    const scale = size(f(z)) + 1e-3;
    const h = 1e-5;
    for (const i of [0, 1, 2]) {
      const moved = (d: C): C => f(z.map((w, j) => (j === i ? plus(w, d) : w)) as unknown as Triple);
      const dx = minus(moved([h, 0]), moved([-h, 0]));
      const dy = minus(moved([0, h]), moved([0, -h]));
      if (size(plus(dx, times([0, 1], dy))) / (2 * h) > 1e-5 * (scale + size(dx) / (2 * h))) holomorphic = false; // ∂x + i∂y
    }
    for (const swapped of [[z[1], z[0], z[2]], [z[0], z[2], z[1]], [z[2], z[1], z[0]]] as const)
      if (size(plus(f(z), f(swapped))) > 1e-9 * scale) odd = false;
    // 两个点推近，第三个停在别处；重心也取原点，让 z₁+z₂+z₃ 正好是 0，这是最容易出例外的地方
    for (const third of [z[2], [-2 * z[0][0], -2 * z[0][1]] as const]) {
      const near = (r: number): number => {
        const half: C = [0.5 * r * Math.cos(trial), 0.5 * r * Math.sin(trial)];
        return size(f([plus(z[0], half), minus(z[0], half), third])) ** 2;
      };
      const slope = Math.log(near(1e-3) / near(1e-4)) / Math.log(10);
      if (slope < 5.9) apart = false;
    }
  }
  return [holomorphic, odd, apart];
}

/** 每颗带 q，平均电流 I，随机地漏：由许多段时间里个数的方差读出单边噪声。 */
function measuredNoise(q: number, current: number): number {
  const random = lottery(1997);
  const mean = 40;
  const window = (mean * q) / current; // 每段平均过去 40 颗
  let [sum, squares] = [0, 0];
  const windows = 200000;
  for (let k = 0; k < windows; k++) {
    let [t, n] = [0, 0];
    for (;;) {
      t -= Math.log(1 - random()) / mean;
      if (t > 1) break;
      n++;
    }
    sum += n;
    squares += n * n;
  }
  const variance = squares / windows - (sum / windows) ** 2;
  return (2 * variance * q * q) / window; // S = 2 var(Q)/T
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.fractional-quantum-hall',
  notes: {
    p1: '座位个数正比于磁场，电子个数不变，所以填充正比于磁场的倒数，全由纸上的 7 厘米、21 厘米、每特 1.5 厘米算出：33 个、10.5 厘米（左边）、23.3 特。',
    p2: '差商、真的对调、把两点推近量幂次（也试了三点之和正好是 0 的位置）。A 只有平方，D 含有 x−iy，E 对调不变号；B、C 三条都守。',
    p3: '题面的 S 除以 2I。另让颗粒随机漏过去，由个数的方差读噪声，和 S=2qI 差不到 1%。第三次漏过去的只能是整个电子。0.33、0.20、3.2。',
    p4: '0.94、−0.77 各倒推两个相位，只有相差约 120° 的一种合得上（另一种差 160°）。每多一个准空穴加 2π/3，一共 3 个数，没见过的是 0.983。五分之一时 5 个。',
  },
  compute() {
    // ---------- p1 ----------
    const [perTesla, full, bend] = [1.5, 7, 21];
    const filling = (cm: number): number => full / cm;
    const place = (nu: number): number => {
      let [lo, hi] = [0.1, 1000];
      for (let k = 0; k < 200; k++) {
        const middle = (lo + hi) / 2;
        if (filling(middle) > nu) lo = middle;
        else hi = middle;
      }
      return (lo + hi) / 2;
    };
    const p1 = [100 * filling(bend), place(2 / 3), place(1 / 5) / perTesla];
    check(p1[1]! < bend && accepts(33, p1[0]!, 0.5) && accepts(10.5, p1[1]!, 0.05) && accepts(23.3, p1[2]!, 0.05), `p1：照题面的位数填，${p1.join('、')}`);

    // ---------- p2 ----------
    const table = candidates.map(rules);
    const expected = ['110', '111', '111', '011', '101'];
    table.forEach((row, i) => check(row.map((x) => (x ? '1' : '0')).join('') === expected[i], `p2 ${'ABCDE'[i]}：${row.join('、')}`));
    const keeps = table.map((row) => row.every(Boolean));

    // ---------- p3 ----------
    const [e, current] = [1.602e-19, 100e-12];
    const drops = [1.07e-29, 6.4e-30].map((s) => s / (2 * current) / e);
    for (const q of [e / 3, e / 5, e]) agree(measuredNoise(q, current), 2 * q * current, 'p3：随机漏过去的噪声', 1e-2);
    const whole = (2 * e * current) / 1e-29;
    check(accepts(0.33, drops[0]!, 0.005) && accepts(0.2, drops[1]!, 0.005) && accepts(3.2, whole, 0.05), `p3：${drops.join('、')}、${whole}`);
    check(!accepts(0.2, 0.4, 0.005) && !accepts(3.2, 1.07, 0.05), 'p3：猜 2/5、猜照旧是三分之一，都判错');

    // ---------- p4 ----------
    const [top, bottom] = [1.1, 0.9];
    const [middle, swing] = [(top + bottom) / 2, (top - bottom) / 2];
    const turn = 2 * Math.PI;
    const angles = (g: number): number[] => [1, -1].map((s) => s * Math.acos((g - middle) / swing));
    const pairs = angles(1.094).flatMap((a) => angles(0.923).map((b) => [a, b] as const));
    // 相差要是 2π/3 的整数倍，读数只有三位小数，容许 2 度
    const misses = ([a, b]: readonly [number, number]): number => {
      const k = (b - a) / (turn / 3);
      return Math.abs(k - Math.round(k)) * 120;
    };
    const fitting = pairs.filter((pair) => misses(pair) < 2);
    check(fitting.length === 2, `p4：合得上的有 ${fitting.length} 种（互为镜像）`);
    const values = (start: number, m: number): number[] => {
      const seen: number[] = [];
      for (let n = 0; n < 60; n++) {
        const g = middle + swing * Math.cos(start + (turn * n) / m);
        if (!seen.some((x) => Math.abs(x - g) < 1e-9)) seen.push(g);
      }
      return seen;
    };
    const unseen = fitting.flatMap(([a, b]) => [a, b]).map((start) => Math.max(...values(start, 3).filter((g) => Math.abs(g - 1.094) > 0.002 && Math.abs(g - 0.923) > 0.002)));
    check(unseen.every((g) => Math.abs(g - 0.983) < 0.0005), `p4：从哪个读数起算都是 0.983，${unseen.join('、')}`);
    const missing = 3 * middle - 1.094 - 0.923; // 三个余弦加起来是 0
    const states = [3, 5].map((m) => values(fitting[0]![0], m).length);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: chosen(keeps) },
      p3: { type: 'tuple', value: [...drops, whole] },
      p4: { type: 'tuple', value: [states[0]!, missing, states[1]!] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
