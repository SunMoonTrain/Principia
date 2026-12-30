// 独立验算 physics.continuum-mechanics.surface-tension 的 p1–p4（简单题、中等题）。
// p1、p3、p4 从能量出发：液面每多一平方米花 γ，完全沾湿的固体每盖上一平方米水省 γ，水的重力势能另加。
// p2 直接模拟洗洁精在水面上铺开，看粉被带走多远。
// 不用讲解里的 h = 2γcosθ/(ρgr) 和 Δp = γ/R，算完再拿它们核对。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.surface-tension.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;
const gamma = 0.073;

/** 从碗心到碗边的一条水面，长 1，分成 N 格；每格记着沾了多少洗洁精（铺满一层算 1）。 */
const N = 100;
const soapy = 0.025; // 铺满以后的 γ，照讲解表里的肥皂水
const tension = (amount: number): number => gamma - (gamma - soapy) * Math.min(Math.max(amount, 0), 1);

/**
 * 在中间十分之一的水面上添 dose（铺满整条水面要 1），让水面自己流到停下。
 * 水面往 γ 大的一边流，快慢和 γ 的坡度成正比，沾着的东西跟着走。返回停下后的分布和粉粒停的位置。
 */
function drop(film: number[], dose: number, grain: number): { film: number[]; grain: number } {
  const f = film.map((x, i) => x + (i < N / 10 ? dose * 10 : 0));
  const dx = 1 / N;
  let where = grain;
  const mobility = 1 / (gamma - soapy);
  const dt = 0.02 * dx * dx;
  for (let step = 0; step < 4e6; step++) {
    let fastest = 0;
    const u: number[] = [];
    for (let i = 0; i + 1 < N; i++) {
      u.push((mobility * (tension(f[i + 1]) - tension(f[i]))) / dx);
      fastest = Math.max(fastest, Math.abs(u[i]));
    }
    if (fastest < 1e-4) break;
    for (let i = 0; i + 1 < N; i++) {
      const moved = (u[i] * (u[i] > 0 ? f[i] : f[i + 1]) * dt) / dx;
      f[i] -= moved;
      f[i + 1] += moved;
    }
    const at = Math.min(Math.max(Math.round(where / dx) - 1, 0), N - 2);
    where = Math.min(Math.max(where + u[at] * dt, 0), 1);
  }
  return { film: f, grain: where };
}

/**
 * 两段接成的竖直管，从 start 出发，慢慢走到头一个走不动的地方（厘米）。
 * 每一小步只在能量往下走时才走。capillary(z) 是高 z 处那一段单独提得起的高度，能量斜率和 z − capillary(z) 同号。
 */
function settle(capillary: (z: number) => number, start: number, total: number): number {
  const steps = 1000; // 每厘米的步数
  let i = Math.round(start * steps);
  const end = Math.round(total * steps);
  const downhillUp = (j: number): boolean => j < end && (j + 0.5) / steps - capillary((j + 0.5) / steps) < 0;
  const downhillDown = (j: number): boolean => j > 0 && (j - 0.5) / steps - capillary((j - 0.5) / steps) > 0;
  while (downhillUp(i)) i++;
  while (downhillDown(i)) i--;
  return i / steps;
}

/** 照题面的位数取整。 */
const sig = (x: number, n: number): number => Number(x.toPrecision(n));

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.surface-tension',
  notes: {
    p1: '拉力最大时，贴身的一圈水面竖直往下拉。身体往上挪 dz，多扯出一圈高 dz 的水面，能量多 γ·周长·dz，数值求导得拉力，1.095 mN 对重力 0.1176 mN。第二个空：长度乘 k，周长乘 k、体重乘 k³，二分出拉力等于体重的 k = 3.051，体重 340.95 毫克。照题面两位填 9.3、340。',
    p2: '一条水面从碗心到碗边，水面往 γ 大的一边流，洗洁精跟着走，铺满一层后 γ 停在 0.025。每滴的量取铺满整个水面所要的 1.5 倍和 4 倍各算一遍。第一滴把粉带到靠碗边的地方，第二滴只带动不到第一次的百分之二，中间和四边的 γ 只差不到百分之二。五个选项的「怎样动」和「为什么」都拿这个结果判。',
    p3: '能量沿管子往上走，水面只往能量低的一边走，走到头一个走不动的地方：（1）从 0 往上；（2）（3）从 13 厘米往下。步长 0.001 厘米。粗管单独提 1、细管单独提 10。',
    p4: '水的体积不变，缝宽多 dd，两片玻璃各少沾一圈，露出来的玻璃每平方米花 γ；能量对缝宽数值求导得拉力，2 微米时 573.3 N，4 微米时 143.3 N，正好四分之一。边上那一圈水面的能量另算，只有 0.05 N 以下，不进题目要的数。',
  },
  compute() {
    // ---------- p1 ----------
    const pull = (perimeter: number): number => {
      const dz = 1e-4;
      const film = (z: number): number => gamma * integrate(() => perimeter, 0, z);
      return (film(2 * dz) - film(dz)) / dz;
    };
    const fly = pull(0.015) / (12e-6 * g);
    agree(fly, (gamma * 0.015) / (12e-6 * g), 'p1 苍蝇', 1e-9);
    const k = bisect((x) => pull(0.015 * x) - 12e-6 * x ** 3 * g, 1, 20);
    const heavy = 12 * k ** 3;
    agree(heavy, 12 * fly ** 1.5, 'p1 放大以后的体重', 1e-6);
    check(sig(fly, 2) === 9.3 && sig(heavy, 2) === 340, 'p1 照题面取两位');
    check(Math.abs(12 * fly - heavy) > 0.5 * heavy, 'p1 猜 9.3 倍重会被判错');
    check(sig(pull(0.8), 2) === 0.058 && sig((70 * g) / pull(0.8), 2) === 12000, 'p1 解答里人的两个数');

    // ---------- p2 ----------
    const verdicts = [1.5, 4].map((dose) => {
      const start = 0.15;
      const first = drop(new Array<number>(N).fill(0), dose, start);
      const second = drop(first.film, dose, start);
      const d1 = first.grain - start;
      const d2 = second.grain - start;
      check(first.grain > 0.7, 'p2 第一滴把粉赶到靠碗边的地方');
      const middle = tension(second.film[0]);
      const rim = tension(second.film[N - 1]);
      const still = Math.abs(d2) < 0.02 * d1;
      return chosen([
        d2 > 0.5 * d1, // A
        d2 > d1, // B
        still && Math.abs(middle - rim) < 0.02 * rim, // C
        d2 < -0.02 * d1 && middle > rim, // D
        still && middle < 0.1 * gamma, // E
      ]);
    });
    check(JSON.stringify(verdicts[0]) === JSON.stringify(verdicts[1]), 'p2 一滴的多少不影响判断');

    // ---------- p3 ----------
    const wideBelow = (z: number): number => (z < 5 ? 1 : 10);
    const thinBelow = (z: number): number => (z < 8 ? 10 : 1);
    const p3 = [settle(wideBelow, 0, 13), settle(wideBelow, 13, 13), settle(thinBelow, 13, 13)];

    // ---------- p4 ----------
    const R = 0.05;
    const d0 = 2.0e-6;
    const volume = Math.PI * R ** 2 * d0;
    const dry = (d: number): number => 2 * gamma * (Math.PI * R ** 2 - volume / d); // 两片上露出来的玻璃
    const edge = (d: number): number => gamma * 2 * Math.PI * Math.sqrt(volume / (Math.PI * d)) * d; // 四周一圈水面，量级
    const step = 1e-10;
    const slopeAt = (f: (d: number) => number, d: number): number => (f(d + step) - f(d - step)) / (2 * step);
    const force = slopeAt(dry, d0);
    const ratio = slopeAt(dry, 2 * d0) / force;
    agree(force, ((2 * gamma) / d0) * Math.PI * R ** 2, 'p4 和「压强差乘面积」一致', 1e-6);
    agree(ratio, 0.25, 'p4 缝宽加倍后的力', 1e-6);
    check(Math.abs(slopeAt(edge, d0)) < 0.05, 'p4 边上一圈的能量不影响三位有效数字');
    check(sig(force, 3) === 573, 'p4 照题面取三位');
    check(Math.abs(573 - force / 2) > 100, 'p4 漏掉「直径是缝宽」的 2 倍会被判错');

    return {
      p1: { type: 'tuple', value: [fly, heavy] },
      p2: { type: 'choice', value: verdicts[0] },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: [((2 * gamma) / d0) * Math.PI * R ** 2, (((2 * gamma) / (2 * d0)) * (volume / (2 * d0))) / (((2 * gamma) / d0) * Math.PI * R ** 2)] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
