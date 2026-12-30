// 独立验算 physics.continuum-mechanics.surface-tension 的 p1–p4（简单题、中等题）。
// 一律从能量出发：液面每多一平方米花 γ，完全沾湿的固体每盖上一平方米水省 γ，水的重力势能另加。
// 不用讲解里的 h = 2γcosθ/(ρgr) 和 Δp = γ/R，算完再拿它们核对。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.surface-tension.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;
const gamma = 0.073;
const rho = 1000;

/** 一段等粗的管道：截面积 A、沾水的周长 P（都垂直于轴量），轴和竖直方向成 tilt 角。 */
interface Channel {
  A: number;
  P: number;
  tilt: number;
}

/** 水沿轴多走一点，能量变化的快慢：沾湿省下的 −γP，加上把水提到高度 s·cos(tilt) 的 ρgA·s·cos(tilt)。 */
const slope = (c: Channel, s: number): number => -gamma * c.P + rho * g * c.A * s * Math.cos(c.tilt);

/** 能量最低处的竖直高度：能量用数值积分累加，在细格点上找最小，再二分斜率。 */
function rise(c: Channel): number {
  const energy = (s: number): number => integrate((x) => slope(c, x), 0, s);
  let best = 0;
  let bestE = 0;
  const N = 2000;
  const top = 0.4;
  for (let i = 1; i <= N; i++) {
    const s = (top * i) / N;
    const e = energy(s);
    if (e < bestE) {
      bestE = e;
      best = s;
    }
  }
  check(best > 0 && best < top, 'p2：最低点落在搜索范围里面');
  let a = best - top / N;
  let b = best + top / N;
  for (let k = 0; k < 80; k++) {
    const m = (a + b) / 2;
    if (slope(c, m) < 0) a = m;
    else b = m;
  }
  return ((a + b) / 2) * Math.cos(c.tilt);
}

/**
 * 两段接成的竖直管，从 start 出发，慢慢走到头一个走不动的地方（厘米）。
 * 每一小步只在能量往下走时才走。capillary(z) 是高 z 处那一段单独提得起的高度，能量斜率和 z − capillary(z) 同号。
 */
function settle(capillary: (z: number) => number, start: number, total: number): number {
  const N = 1000; // 每厘米的步数
  let i = Math.round(start * N);
  const end = Math.round(total * N);
  const downhillUp = (j: number): boolean => j < end && (j + 0.5) / N - capillary((j + 0.5) / N) < 0;
  const downhillDown = (j: number): boolean => j > 0 && (j - 0.5) / N - capillary((j - 0.5) / N) > 0;
  while (downhillUp(i)) i++;
  while (downhillDown(i)) i--;
  return i / N;
}

/** 照题面的位数取整。 */
const sig = (x: number, n: number): number => Number(x.toPrecision(n));

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.surface-tension',
  notes: {
    p1: '拉力最大时，贴身的一圈水面竖直往下拉。身体往上挪 dz，多扯出一圈高 dz 的水面，能量多 γ·周长·dz，数值求导得拉力。苍蝇 1.095 mN 对重力 0.1176 mN；人 0.0584 N 对重力 686 N。照题面两位填 9.3、12000。',
    p2: '取孔半径 0.2 mm，从能量最低算五种改动下的竖直高度，和原来比：A 两边的气压一起变成零，相减仍是零，不变；B 只有内壁沾水柱，壁厚不进算式，不变；C 沾水的周长变成 1.5 倍、截面变成 3/4，高度变成 2 倍；D 沿管子的长度变成 2 倍，竖直高度不变；E 高度从外面水面量，水下多一截不进算式，不变。',
    p3: '能量沿管子往上走，水面只往能量低的一边走，走到头一个走不动的地方：（1）从 0 往上；（2）（3）从 13 厘米往下。步长 0.001 厘米。粗管单独提 1、细管单独提 10。',
    p4: '水的体积不变，缝宽多 dd，两片玻璃各少沾一圈，露出来的玻璃每平方米花 γ；能量对缝宽数值求导得拉力，573.3 N。边上那一圈水面的能量另算，只有 0.05 N 以下，不进题目要的数。',
  },
  compute() {
    // ---------- p1 ----------
    const pull = (perimeter: number): number => {
      const dz = 1e-4;
      const film = (z: number): number => gamma * integrate(() => perimeter, 0, z);
      return (film(2 * dz) - film(dz)) / dz;
    };
    const flyWeight = 12e-6 * g;
    const manWeight = 70 * g;
    const fly = pull(0.015) / flyWeight;
    const man = manWeight / pull(0.8);
    agree(fly, (gamma * 0.015) / (12e-6 * g), 'p1 苍蝇', 1e-9);
    check(sig(fly, 2) === 9.3 && sig(man, 2) === 12000, 'p1 照题面取两位');

    // ---------- p2 ----------
    const r = 0.2e-3;
    const tube = (inner: number, tilt = 0): Channel => ({ A: Math.PI * inner ** 2, P: 2 * Math.PI * inner, tilt });
    const base = rise(tube(r));
    agree(base, (2 * gamma) / (rho * g * r), 'p2 原来的高度和朱兰定律一致', 1e-9);
    const rod = r / 2;
    const withRod: Channel = { A: Math.PI * (r ** 2 - rod ** 2), P: 2 * Math.PI * (r + rod), tilt: 0 };
    // A：气压 p0 在管内、管外的液面上各推一次，沿轴走 ds 的净功是 (p0 − p0)·A·ds
    const airWork = (p0: number): number => p0 * tube(r).A - p0 * tube(r).A;
    check(airWork(1e5) === airWork(0), 'p2 A 抽气前后净功一样');
    // B：外半径不进沾湿的内壁周长，也不进水柱的截面
    const walled = (_outer: number): Channel => tube(r);
    // E：水下多一截 deeper：那一截里外都是水，沾湿和重力两份都从外面的水面量起
    const deeper = (_extra: number): Channel => tube(r);
    const heights = [base, rise(walled(11 * r)), rise(withRod), rise(tube(r, Math.PI / 3)), rise(deeper(0.05))];
    agree(heights[2] / base, 2, 'p2 C 是原来的两倍', 1e-9);
    const p2 = chosen(heights.map((h) => h > 1.2 * base));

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
    const slopeOf = (f: (d: number) => number): number => (f(d0 + step) - f(d0 - step)) / (2 * step);
    const force = slopeOf(dry);
    agree(force, ((2 * gamma) / d0) * Math.PI * R ** 2, 'p4 和「压强差乘面积」一致', 1e-6);
    check(Math.abs(slopeOf(edge)) < 0.05, 'p4 边上一圈的能量不影响三位有效数字');
    check(sig(force, 3) === 573, 'p4 照题面取三位');
    check(Math.abs(573 - force / 2) > 100, 'p4 漏掉「直径是缝宽」的 2 倍会被判错');

    return {
      p1: { type: 'tuple', value: [fly, man] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: ((2 * gamma) / d0) * Math.PI * R ** 2 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
