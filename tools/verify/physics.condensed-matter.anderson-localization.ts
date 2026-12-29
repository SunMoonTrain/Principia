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
    p1: '（1）设 50 张透过 x，两个 50 张乱叠，对数相加得 1.0%，二分出 x = 10%；由他们论文里的 0.046 另算一遍，也是 10%。猜「拿走一半，光加倍」得 2%，或 50%，判错。（2）单张少掉的 4.5% 里扣掉吃掉的 0.27%，剩下的是两个面弹回的；一百张的厚度一层层吃过去，再扣掉两个面。73%。只算吸收得 76%，判错。',
    p2: '每片写成 2×2 的复矩阵相乘。A：随手叠 10 张、60 张，随手抽走一张，约 39%、43% 的机会反而变暗；两张调到最合时透过 100%，抽走一张剩 92%。B：每层折射率、厚薄都乱取的 200 摞，从左从右照，相差在舍入误差以内。C：120 张的平均用不抽样的准数，1.03%，是 0.45% 的两倍多；60 张准数 6.71%。D：两摞各取三种内部排法，把当中空隙扫一圈，最大的透射是 1。E：取三条形状不同、都在门槛处为 0 且单调上升的 β，从门槛以下出发放大十倍，g 都变小。所以 B、D。',
    p3: '（1）半径 0.5 微米的圆里把 2.6 毫特一圈圈积出磁通量；单个电子绕一圈多出的相位除以 2π，就是 h/e 的几倍，0.49。拿直径当半径得 1.97，按 h/2e 数得 0.99，都判错。断案另查：正着、倒着两路拨开的相位除以 2π 约是 1，单个电子就够。（2）5000 个随机相位的摆动相加，对相位取方均根再除以 5000 个圈的总电阻，1.41%。当成除以 5000 得 0.02，判错。',
    p4: '（1）每添一片都把空隙扫一圈取最小的透射：7 片 5.8%，8 片 3.2%，所以 8 片。题面的 3.7% 由 37 片一片片乘、对每个空隙的相位逐点取平均，3.74%，照它比也是 8 片。（2）8 片同样逐点取平均，49.1%。按光线来回弹算得 57%，拿排齐的 3.2% 填，都判错。',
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
    // 两个 50 张之间的空隙乱取，对数相加：找单独一半透过多少，合起来的 ln T 平均正好是 ln 0.01
    const meanLog = (a: number, b: number): number => circleMean((phi) => Math.log((a * b) / (1 + (1 - a) * (1 - b) - 2 * Math.sqrt((1 - a) * (1 - b)) * Math.cos(phi))));
    const half = 100 * bisectN((x) => meanLog(x, x) - Math.log(0.01), 0.01, 0.9, 80);
    agree(half, 100 * Math.exp(-0.046) ** 50, 'p1（1）：由论文里的 0.046 算也一样', 5e-3);
    const lost = 1 - 0.955; // 一张让光少掉的份额
    agree(0.955, Math.exp(-0.046), 'p1：单张的数', 1e-3);
    const bounced = 1 - (1 - lost) / (1 - 0.0027); // 扣掉吃掉的，剩下是弹回的
    let block = 100 * (1 - bounced);
    for (let i = 0; i < 100; i++) block *= 1 - 0.0027;
    check(accepts(half, 10, 0.5) && !accepts(half, 2, 0.5) && !accepts(half, 50, 0.5), 'p1（1）：照两位有效数字填');
    check(accepts(block, 73, 0.5) && !accepts(block, 76, 0.5) && !accepts(block, 95, 0.5), 'p1（2）：照两位有效数字填');

    // ---------- p2 ----------
    // A：随手叠一摞，随手抽走一张，剩下的位置不动
    const darker = (n: number): number => {
      let worse = 0;
      const trials = 20000;
      for (let i = 0; i < trials; i++) {
        const gaps = Array.from({ length: n }, () => 2 * Math.PI * random());
        const taken = Math.floor(random() * n);
        const full = chain(gaps.flatMap((g) => [gap(g), sheet(0.08)]));
        const less = chain(gaps.flatMap((g, j) => (j === taken ? [gap(g)] : [gap(g), sheet(0.08)])));
        if (fromRight(less) < fromRight(full)) worse += 1;
      }
      return worse / trials;
    };
    const [ten, sixtyLess] = [darker(10), darker(60)];
    check(ten > 0.35 && ten < 0.45 && sixtyLess > 0.35 && sixtyLess < 0.48, `p2 A：抽走一张反而变暗的机会 ${ten.toFixed(3)}、${sixtyLess.toFixed(3)}`);
    let bestPair = 0;
    for (let i = 0; i < 3600; i++) bestPair = Math.max(bestPair, fromRight(chain([sheet(0.08), gap((Math.PI * i) / 3600), sheet(0.08)])));
    agree(bestPair, 1, 'p2 A：两张调到最合', 1e-5);
    const alwaysBrighter = ten === 0 && bestPair <= 0.92;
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
    const p2 = chosen([alwaysBrighter, bothWays, squared, open, alwaysGrows]);

    // ---------- p3 ----------
    const [h, e] = [6.626e-34, 1.602e-19];
    const flux = (B: number): number => integrate((r) => 2 * Math.PI * r * B, 0, 0.5e-6, 4, 8);
    const swing = 2.6e-3; // 题面设的一个来回
    const once = (2 * Math.PI * e * flux(swing)) / h; // 单个电子绕一整圈多出的相位
    const share1 = once / (2 * Math.PI); // 占 h/e 的几倍
    // 断案：正着、倒着两路拨开的相位，约是一整圈，单个电子就够
    check(Math.abs((2 * once) / (2 * Math.PI) - 1) < 0.02, 'p3：两路正好又合上');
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
    check(accepts(share1, 0.49, 0.01) && accepts(share1, 0.5, 0.01) && !accepts(share1, 1.97, 0.01) && !accepts(share1, 0.99, 0.01), 'p3（1）：照两位小数填');
    check(accepts(share, 1.41, 0.01) && !accepts(share, 0.02, 0.01), 'p3（2）：照两位小数填');

    // ---------- p4 ----------
    // 前面已弹回 0.3 时，添一片
    const oneMore = circleMean((phi) => Math.log(0.915 / (1 + 0.3 * 0.085 - 2 * Math.sqrt(0.3 * 0.085) * Math.cos(phi))));
    const messy = (n: number): number => 100 * Math.exp(Array.from({ length: n }, () => oneMore).reduce((a, b) => a + b, 0));
    agree(messy(37), 3.7, 'p4：题面的 3.7%', 0.02);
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
    check(history[6]! > 0.0374 && history[7]! < 0.037, `p4（1）：逐片 ${history.map((t) => (100 * t).toFixed(1)).join('、')}`);
    const shuffled = messy(sheets);
    let sampledLog = 0;
    for (let i = 0; i < 20000; i++) sampledLog += Math.log(fromRight(pile(0.085, sheets))) / 20000;
    agree(100 * Math.exp(sampledLog), shuffled, 'p4（2）：抽样', 2e-2);
    check(accepts(shuffled, 49, 0.5) && !accepts(shuffled, 57, 0.5) && !accepts(shuffled, 3.2, 0.5), 'p4（2）：照两位有效数字填');

    return {
      p1: { type: 'tuple', value: [half, block] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [share1, share] },
      p4: { type: 'tuple', value: [sheets, shuffled] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
