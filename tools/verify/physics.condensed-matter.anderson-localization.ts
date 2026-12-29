// 独立验算 physics.condensed-matter.anderson-localization 的 p1–p4（简单题、中等题）。
// 不套「典型的相乘」：片子一律用左右两边的复振幅连成 2×2 矩阵，一片片乘上去；杂乱的空隙逐个相位取平均。
// 许多摞的平均另用勒让德函数 P(−1/2+ik) 的乘法性质算出准数（不靠抽样），和矩阵乘法的抽样对。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.anderson-localization.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

/** 答案 a 在绝对容差 abs、相对容差 rel 之内才算对。 */
const accepts = (a: number, x: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

type Cx = readonly [number, number];
type M2 = readonly [Cx, Cx, Cx, Cx];
const mul = (a: Cx, b: Cx): Cx => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const plus = (a: Cx, b: Cx): Cx => [a[0] + b[0], a[1] + b[1]];
const abs2 = (a: Cx): number => a[0] ** 2 + a[1] ** 2;
const polar = (r: number, phi: number): Cx => [r * Math.cos(phi), r * Math.sin(phi)];
const times = (a: M2, b: M2): M2 => [
  plus(mul(a[0], b[0]), mul(a[1], b[2])),
  plus(mul(a[0], b[1]), mul(a[1], b[3])),
  plus(mul(a[2], b[0]), mul(a[3], b[2])),
  plus(mul(a[2], b[1]), mul(a[3], b[3])),
];
const ONE: M2 = [[1, 0], [0, 0], [0, 0], [1, 0]];
/** 空隙：往右、往左的波各走一段。 */
const gap = (phi: number): M2 => [polar(1, phi), [0, 0], [0, 0], polar(1, -phi)];
/** 折射率从 1 到 n 的一个面（垂直照），用交界处场和斜率相等列出。 */
const face = (from: number, to: number): M2 => {
  const p = (1 + from / to) / 2;
  const m = (1 - from / to) / 2;
  return [[p, 0], [m, 0], [m, 0], [p, 0]];
};
/** 弹回 R 的一片（镜面对称、不吃光）。 */
const sheet = (R: number): M2 => {
  const t = Math.sqrt(1 - R);
  const r = Math.sqrt(R);
  return [[0, 1 / t], [r / t, 0], [r / t, 0], [0, -1 / t]];
};
const chain = (parts: readonly M2[]): M2 => parts.reduce((acc, m) => times(m, acc), ONE);
/** 从左边照：右边没有往回来的波。 */
const fromLeft = (m: M2): number => 1 / abs2(m[3]) * abs2(plus(mul(m[0], m[3]), mul([-1, 0], mul(m[1], m[2])))); // |det|²/|m22|²
/** 从右边照：左边没有往右走的波。 */
const fromRight = (m: M2): number => 1 / abs2(m[3]);

/** 可以重来的伪随机数。 */
function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** 照角度把函数取平均，周期函数等分取点就很准。 */
const circleMean = (f: (phi: number) => number, n = 4000): number => {
  let s = 0;
  for (let i = 0; i < n; i++) s += f((2 * Math.PI * (i + 0.5)) / n);
  return s / n;
};

/** 许多摞的平均透射系数的准数：⟨P(−1/2+ik)(2/T−1)⟩ 一片一片相乘，再用 1/(1+z) 的展开合回来。 */
function meanExact(R: number, sheets: number): number {
  const z = (1 + R) / (1 - R);
  const s = Math.sqrt(z * z - 1);
  const legendre = (k: number): number =>
    circleMean((phi) => {
      const u = z + s * Math.cos(phi);
      return Math.cos(k * Math.log(u)) / Math.sqrt(u);
    }, 200);
  return integrate((k) => (2 * Math.PI * k * Math.tanh(Math.PI * k) * legendre(k) ** sheets) / Math.cosh(Math.PI * k), 0, 9, 60, 8);
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.anderson-localization',
  notes: {
    p1: '（1）题面的 0.046 和 1.0% 两种起点各算一遍，都是 10%。猜「拿走一半，透过一半」会得 2%、50%，判错。（2）每张让光少掉的份额里扣掉吃掉的 0.27%，剩下的是两个面弹回的 4.2%；一百张的厚度一层层吃过去，再扣掉两个面。73%。把 0.046 全当作弹回，或直接用一百张的吸收 76%，前一个取两位仍是 73%，后一个判错。',
    p2: '每片写成 2×2 的复矩阵相乘。A：镜子放在 0、20、40 张之后，对空隙的相位取平均，ln T 的平均一样。B：每层折射率、厚薄都乱取的 200 摞，从左从右照，相差在舍入误差以内。C：120 张的平均用不抽样的准数，1.03%，是 0.45% 的两倍多；60 张准数 6.71%。D：两摞各取三种内部排法，把当中空隙扫一圈，最大的透射是 1。E：取三条形状不同、都在门槛处为 0 且单调上升的 β，从门槛以下出发放大十倍，g 都变小。所以 B、D。',
    p3: '（1）半径 0.5 微米的圆里磁通从 0 加到半个 h/e，两条绕行方向相反的路相位差走完一整圈，二分出磁场，2.63 mT。按一整个 h/e 算得 5.27，拿直径当半径得 0.658，都判错。（2）5000 个随机相位的摆动相加，对相位取方均根再除以 5000 个圈的总电阻，1.41%。当成除以 5000 得 0.02，判错。',
    p4: '（1）一片片乘，对每个空隙的相位逐点取平均，3.7%。按光线来回弹算得 22.5%，判错。（2）每添一片都把空隙扫一圈取最小的透射：7 片 5.8%，8 片 3.2%，所以 8 片。照（1）没有舍入的 3.74% 比，也是 8 片。',
  },
  compute() {
    // ---------- 工具先对一遍 ----------
    agree(fromRight(sheet(0.08)), 0.92, '一片的矩阵', 1e-12);
    const glass = chain([face(1, 1.5), gap(0.7), face(1.5, 1)]);
    agree(fromLeft(glass), 1 / (1 + ((1.5 ** 2 - 1) / 3) ** 2 * Math.sin(0.7) ** 2), '玻璃片，和艾里的式子对', 1e-12);
    agree(meanExact(0.08, 1), 0.92, '平均的准数：一张', 1e-6);
    const random = lcg(20260117);
    const pile = (R: number, n: number): M2 => chain(Array.from({ length: n }, () => [gap(2 * Math.PI * random()), sheet(R)]).flat());

    // ---------- p1 ----------
    const half = 100 * Math.exp(-0.046) ** 50;
    agree(half, 100 * Math.sqrt(0.01), 'p1（1）：由 1.0% 开方也一样', 5e-3);
    const lost = 1 - Math.exp(-0.046); // 一张让光少掉的份额
    const bounced = 1 - (1 - lost) / (1 - 0.0027); // 扣掉吃掉的，剩下是弹回的
    let block = 100 * (1 - bounced);
    for (let i = 0; i < 100; i++) block *= 1 - 0.0027;
    check(accepts(half, 10, 0.5) && !accepts(half, 2, 0.5) && !accepts(half, 50, 0.5), 'p1（1）：照两位有效数字填');
    check(accepts(block, 73, 0.5) && !accepts(block, 76, 0.5) && !accepts(block, 95, 0.5), 'p1（2）：照两位有效数字填');

    // ---------- p2 ----------
    // A：前 k 张、镜子、后 40−k 张。空隙的相位逐个取平均：只有相邻两段之间的相位进得来，一段段接。
    const joined = (a: number, b: number): number => circleMean((phi) => Math.log((a * b) / (1 + (1 - a) * (1 - b) - 2 * Math.sqrt((1 - a) * (1 - b)) * Math.cos(phi))));
    agree(joined(0.01, 0.6), Math.log(0.006), 'p2 A：接一次', 1e-9);
    const typical = (k: number): number => {
      let s = 0;
      const stacks = 4000;
      for (let i = 0; i < stacks; i++) {
        const parts = Array.from({ length: 41 }, (_, j) => [gap(2 * Math.PI * random()), sheet(j === k ? 0.99 : 0.08)]).flat();
        s += Math.log(fromRight(chain(parts)));
      }
      return s / stacks;
    };
    const mirrorAt = [0, 20, 40].map(typical);
    const samePlace = mirrorAt.every((x) => Math.abs(x - (Math.log(0.01) + 40 * Math.log(0.92))) < 0.2);
    // B
    let worst = 0;
    for (let i = 0; i < 200; i++) {
      const parts: M2[] = [];
      for (let j = 0; j < 12; j++) {
        const n = 1.2 + 2 * random();
        parts.push(gap(7 * random()), face(1, n), gap(9 * random()), face(n, 1));
      }
      const m = chain(parts);
      worst = Math.max(worst, Math.abs(fromLeft(m) / fromRight(m) - 1));
    }
    const bothWays = worst < 1e-6;
    // C
    const sixty = meanExact(0.08, 60);
    const twice = meanExact(0.08, 120);
    agree(sixty, 0.067, 'p2 C：题面的 6.7%', 5e-3);
    let sampled = 0;
    for (let i = 0; i < 40000; i++) sampled += fromRight(pile(0.08, 60)) / 40000;
    agree(sampled, sixty, 'p2 C：抽样和准数对', 5e-2);
    const squared = Math.abs(twice / 0.0045 - 1) < 0.1;
    // D：两摞内部的空隙各取三种，摞里的一片调到使这一摞刚好透过 1%
    const open = [1, 2, 3].every((seed) => {
      const dice = lcg(seed);
      const inner = chain([sheet(0.5), gap(6 * dice()), sheet(0.4), gap(6 * dice())]);
      const R = bisectN((x) => fromRight(chain([inner, sheet(x)])) - 0.01, 0, 1 - 1e-9, 80);
      const block1 = chain([inner, sheet(R)]);
      agree(fromRight(block1), 0.01, 'p2 D：单独一摞', 1e-6);
      let best = 0;
      for (let i = 0; i < 200000; i++) best = Math.max(best, fromRight(chain([block1, gap((Math.PI * i) / 200000), block1])));
      return best > 0.9999;
    });
    // E：β = d ln g/d ln L，门槛取 1；大 g 趋于 1，小 g 往下走
    const betas: ((g: number) => number)[] = [(g) => 1 - 1 / g, (g) => Math.tanh(Math.log(g)), (g) => 1 - Math.LN2 / Math.log1p(g)];
    const grown = betas.map((beta) => {
      let x = Math.log(0.9);
      for (let i = 0; i < 10000; i++) x += (beta(Math.exp(x)) * Math.LN10) / 10000;
      return Math.exp(x);
    });
    const alwaysGrows = grown.every((g) => g > 0.9);
    check(grown.every((g) => g < 0.9), `p2 E：放大十倍以后 ${grown.map((g) => g.toFixed(3)).join('、')}`);
    const p2 = chosen([!samePlace, bothWays, squared, open, alwaysGrows]);

    // ---------- p3 ----------
    const [h, e] = [6.626e-34, 1.602e-19];
    const flux = (B: number): number => integrate((r) => 2 * Math.PI * r * B, 0, 0.5e-6, 4, 8);
    // 顺着绕多出相位 eΦ/ħ，倒着绕少掉同样多；两条路相差一整圈时又同相
    const apart = (B: number): number => 2 * ((2 * Math.PI * e * flux(B)) / h);
    const field = 1e3 * bisectN((B) => apart(B) - 2 * Math.PI, 0, 0.1, 80);
    const rings = 5000;
    let square = 0;
    const trials = 400;
    for (let i = 0; i < trials; i++) {
      let sum = 0;
      for (let j = 0; j < rings; j++) sum += Math.cos(2 * Math.PI * random());
      square += (2 * (sum / rings) ** 2) / trials; // 单独一圈的方均是 1/2
    }
    // 相位独立时交叉项平均为 0，准数是 1/√5000；抽样只用来对一对
    const share = 100 * Math.sqrt((rings * 0.5) / rings ** 2 / 0.5);
    agree(100 * Math.sqrt(square), share, 'p3（2）：抽样', 0.15);
    check(accepts(field, 2.63, 0.005) && !accepts(field, 5.27, 0.005) && !accepts(field, 0.658, 0.005), 'p3（1）：照三位有效数字填');
    check(accepts(share, 1.41, 0.005) && !accepts(share, 0.02, 0.005), 'p3（2）：照三位有效数字填');

    // ---------- p4 ----------
    let logs = 0;
    for (let i = 0; i < 37; i++) logs += circleMean((phi) => Math.log(0.915 / (1 + 0.3 * 0.085 - 2 * Math.sqrt(0.3 * 0.085) * Math.cos(phi)))); // 前面已弹回 0.3 时，添一片
    const fish = 100 * Math.exp(logs);
    let tuned = 1;
    let sheets = 0;
    const history: number[] = [];
    let stack: M2 = ONE;
    while (tuned > 0.037 && sheets < 50) {
      let best = Infinity;
      let kept: M2 = stack;
      for (let i = 0; i < 3600; i++) {
        const next = chain([stack, gap((Math.PI * i) / 3600), sheet(0.085)]);
        if (fromRight(next) < best) {
          best = fromRight(next);
          kept = next;
        }
      }
      stack = kept;
      tuned = best;
      sheets += 1;
      history.push(best);
    }
    check(history[6]! > 0.0374 && history[7]! < 0.037, `p4（2）：逐片 ${history.map((t) => (100 * t).toFixed(1)).join('、')}`);
    check(accepts(fish, 3.7, 0.05) && !accepts(fish, 22.5, 0.05), 'p4（1）：照两位有效数字填');

    return {
      p1: { type: 'tuple', value: [half, block] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [field, share] },
      p4: { type: 'tuple', value: [fish, sheets] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
