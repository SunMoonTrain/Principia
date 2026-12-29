// 独立验算 physics.condensed-matter.spin-waves 的 p1–p4（简单题、中等题）。
// 不套讲解的式子：磁矩按温度的变化由自旋波的数目直接积分；新线从一块有限的晶体逐个磁矩加起来看哪里亮；
// 两种切法的能量逐对点积数出来；交界的层数把每个整数层数的能量都算一遍取最小。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.spin-waves.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

type Vec = [number, number, number];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const deg = 180 / Math.PI;

/** 面心立方 cells³ 块，边长 1。坐标用半条棱作单位的整数存着。 */
function fcc(cells: number): Vec[] {
  const out: Vec[] = [];
  for (let x = 0; x < 2 * cells; x++)
    for (let y = 0; y < 2 * cells; y++) for (let z = 0; z < 2 * cells; z++) if ((x + y + z) % 2 === 0) out.push([x, y, z]);
  return out;
}

/** 每个磁矩的方向：up 给出朝上还是朝下（±1），axis 是那根轴。 */
type Order = { up: (site: Vec) => number; axis: Vec };
/** 甲：垂直于一条棱，每半条棱换一次。乙：垂直于体对角线，每三分之一条体对角线换一次。 */
const cubeLayers = (site: Vec) => (site[2] % 2 === 0 ? 1 : -1);
const diagonalLayers = (site: Vec) => (((site[0] + site[1] + site[2]) / 2) % 2 === 0 ? 1 : -1);
const ferro = () => 1;

/**
 * 波矢 q（以 2π/边长 为单位）处磁散射的强度，除以各个磁矩都同相又都垂直于 q 时的强度。
 * 磁矩和中子之间是磁偶极作用，平行于 q 的那一份不散射。
 */
function magnetic(sites: Vec[], order: Order, q: Vec): number {
  let re = 0;
  let im = 0;
  for (const s of sites) {
    const phase = Math.PI * dot(q, s);
    re += order.up(s) * Math.cos(phase);
    im += order.up(s) * Math.sin(phase);
  }
  const along = dot(order.axis, q) ** 2 / dot(order.axis, order.axis) / dot(q, q);
  return ((re * re + im * im) / sites.length ** 2) * (1 - along);
}

/** 粉末：同样长短的 q 归一条线。q 的分量取二分之一的整数倍，返回 [长度的平方, 最亮的一个有多亮]，由小到大。 */
function lines(sites: Vec[], order: Order, top: number): Map<number, number> {
  const out = new Map<number, number>();
  const n = 2 * Math.ceil(Math.sqrt(top));
  for (let h = -n; h <= n; h++)
    for (let k = -n; k <= n; k++)
      for (let l = -n; l <= n; l++) {
        const q: Vec = [h / 2, k / 2, l / 2];
        const len = dot(q, q);
        if (len === 0 || len > top) continue;
        const b = magnetic(sites, order, q);
        out.set(len, Math.max(out.get(len) ?? 0, b));
      }
  return new Map([...out].sort((a, b) => a[0] - b[0]));
}
const firstLine = (all: Map<number, number>) => [...all].find(([, b]) => b > 1e-6)![0];

/** 一格和它的某一圈邻居：点积之和（自旋长度取 1），和相反的个数。 */
function shell(up: (s: Vec) => number, distance2: number): { sum: number; opposite: number; count: number } {
  const centre: Vec = [6, 6, 6];
  let sum = 0;
  let opposite = 0;
  let count = 0;
  for (const s of fcc(6)) {
    const d: Vec = [s[0] - centre[0], s[1] - centre[1], s[2] - centre[2]];
    if (dot(d, d) !== distance2) continue;
    const p = up(s) * up(centre);
    sum += p;
    count++;
    if (p < 0) opposite++;
  }
  return { sum, opposite, count };
}

const accepts = (x: number, a: number, abs: number, rel = 1e-3) => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

export const verification: Verification = {
  lesson: 'physics.condensed-matter.spin-waves',
  notes: {
    p1: '磁矩少掉的份数由自旋波的数目积分得到（能量正比于波长倒数的平方，机会照普朗克的写法），77 开和 293 开的比照积分走，只拿题面的系数定大小。3.02、0.46。只算磁化强度、忘了平方的得 1.50、0.23，判错。',
    p2: '把面心立方的一块（4³ 格）每个磁矩发的波逐个加起来。全朝一边的，亮处都在原来的线上，A 错。磁矩朝向随机时散开的总强度不变，B 对。C 按 X 射线磁散射振幅比中子小两个数量级判错。自旋垂直于层时，头一条新线正好没有，别的新线都在；躺在层里时头一条在，D 对。全部掉头，每条线的强弱不变，E 对。',
    p3: '同一块晶体逐个磁矩加起来，找波矢最短的亮处，再换成角。13.7、11.9；把层间隔当周期（漏了一上一下要两层）得 27.6、23.9，判错。两种切法的能量逐对数：乙的 12 个近邻一半相反，隔着氧的 6 个全相反；能量相等处在 J₁ = 3J₂。',
    p4: '层数从 2 到 3000 逐个算能量，余弦不作近似，最小在 373，填 370。题面说 N 很大，再把拧的劲放大，看最省的层数停在哪里，是 372.70。能量的倍数 75.5。余弦漏了一半、把 N 写成 π√(A/κ) 的得 527，判错。',
  },
  compute() {
    // ---------- p1 ----------
    // 自旋波的数目 ∝ ∫ k² dk /(e^{k²/T}−1)，积分变量换成 k = u²，去掉 k → 0 处的陡
    const waves = (T: number) => integrate((k) => (k === 0 ? T : (k * k) / Math.expm1((k * k) / T)), 0, Math.sqrt(45 * T), 60, 16);
    const unit = waves(100) / (3.4e-6 * 1000);
    const M = (T: number) => 1 - waves(T) / unit;
    agree(1 - M(77), 3.4e-6 * 77 * Math.sqrt(77), 'p1：二分之三次方', 1e-6);
    const p1 = [100 * ((M(77) / M(293)) ** 2 - 1), 100 * (1 / M(77) ** 2 - 1)];
    check(accepts(3.02, p1[0], 0.005) && accepts(0.46, p1[1], 0.005), 'p1：照位数填判对');
    check(!accepts(1.5, p1[0], 0.005) && !accepts(0.23, p1[1], 0.005), 'p1：忘了平方判错');

    // ---------- p2 ----------
    const sites = fcc(4);
    const normal: Vec = [1, 1, 1];
    const inPlane: Vec = [1, -1, 0];
    // 原来的线：面心立方允许的，三个指数全奇或全偶
    const old = new Set<number>();
    for (let h = -4; h <= 4; h++) for (let k = -4; k <= 4; k++) for (let l = -4; l <= 4; l++) if ((h - k) % 2 === 0 && (k - l) % 2 === 0) old.add(h * h + k * k + l * l);
    const ferroLines = lines(sites, { up: ferro, axis: normal }, 8);
    const aligned = [...ferroLines].every(([len, b]) => b < 1e-6 || old.has(len));
    // 朝向随机：总强度（对 q 平均）等于各个磁矩自己的强度之和，和排好的一样大，只是不再聚成线
    let seed = 1;
    const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const flips = new Map(sites.map((s) => [s.join(), random() < 0.5 ? 1 : -1]));
    const mixed = (s: Vec) => flips.get(s.join())!;
    const strengthAt = (up: (s: Vec) => number, q: Vec) => magnetic(sites, { up, axis: [q[1] - q[2], q[2] - q[0], q[0] - q[1]] }, q) * sites.length;
    const spread: number[] = [];
    for (let h = 0; h < 8; h++) for (let k = 0; k < 8; k++) for (let l = 0; l < 8; l++) if (h !== k || k !== l) spread.push(strengthAt(mixed, [h / 4, k / 4, l / 4]));
    const average = spread.reduce((a, b) => a + b, 0) / spread.length;
    check(average > 0.8 && average < 1.2, `p2：朝向随机时平均每个磁矩 ${average.toFixed(2)}`);
    check(Math.max(...spread) < 0.08 * sites.length, 'p2：没有一处聚成线');
    // X 射线对一个自旋的磁散射振幅 ≈ r_e·ħω/mc²，中子约 2.7 飞米
    const xray = 2.818 * (12.398 / 1.057 / 511);
    check(xray < 2.7 / 30, `p2：X 射线的磁振幅只有 ${xray.toFixed(3)} 飞米`);
    const upright = lines(sites, { up: diagonalLayers, axis: normal }, 8);
    const lying = lines(sites, { up: diagonalLayers, axis: inPlane }, 8);
    const fresh = [...lying].filter(([, b]) => b > 1e-6).map(([len]) => len);
    check(fresh.every((len) => !old.has(len)), 'p2：新线都不在原来的线上');
    const missing = fresh.filter((len) => upright.get(len)! < 1e-6);
    const layers = missing.length === 1 && missing[0] === fresh[0];
    // 换别的朝向（体对角线以外的十来个方向），头一条都在
    const others: Vec[] = [[1, 0, 0], [1, 1, 0], [1, 1, -1], [1, 1, -2], [2, 1, 0], [1, 1, 2], [3, 2, 1]];
    const only = others.every((axis) => magnetic(sites, { up: diagonalLayers, axis }, [0.5, 0.5, 0.5]) > 1e-3);
    const turned = lines(sites, { up: (s) => -diagonalLayers(s), axis: inPlane }, 8);
    const same = [...lying].every(([len, b]) => Math.abs(turned.get(len)! - b) < 1e-12);
    const p2 = chosen([!aligned, average > 0.5, false, layers && only, same]);

    // ---------- p3 ----------
    const bend = (len: number, wave = 1.057, edge = 4.43) => 2 * Math.asin((wave * Math.sqrt(len)) / (2 * edge)) * deg;
    // 自旋取一个和各处波矢都不平行的方向，免得碰巧看不见
    const free: Vec = [1, 2, 5];
    const first = firstLine(lines(sites, { up: cubeLayers, axis: free }, 3));
    const second = firstLine(lines(sites, { up: diagonalLayers, axis: free }, 3));
    const [a1, a2] = [bend(first), bend(second)];
    check(accepts(13.7, a1, 0.05) && accepts(11.9, a2, 0.05), 'p3：照位数填判对');
    check(!accepts(27.6, a1, 0.05) && !accepts(23.9, a2, 0.05), 'p3：把层间隔当周期判错');
    const [n1, n2, m1, m2] = [shell(cubeLayers, 2), shell(cubeLayers, 4), shell(diagonalLayers, 2), shell(diagonalLayers, 4)];
    check(n1.count === 12 && n2.count === 6 && m1.opposite === 6 && m2.opposite === 6, 'p3：乙的邻居');
    // 能量 J₁·sum/2 + J₂·sum/2，两种切法相等处的 J₁/J₂
    const ratio = (n2.sum - m2.sum) / (m1.sum - n1.sum);

    // ---------- p4 ----------
    const stiff = 760;
    const lean = 0.027;
    const wall = (n: number) => n * stiff * (1 - Math.cos(Math.PI / n)) + n * lean;
    let best = 2;
    for (let n = 2; n <= 3000; n++) if (wall(n) < wall(best)) best = n;
    check(accepts(Math.round(best / 10) * 10, best, 5), 'p4：填到十位判对');
    check(!accepts(527, best, 5) && !accepts(168, best, 5), 'p4：漏掉一半的判错');
    // 题面说 N 很大：把拧的劲放大 s² 倍，最省的层数除以 s，再让 s 变大，看它停在哪里（余弦仍不作近似）
    const slope = (n: number, s: number) => {
      const h = Math.PI / n;
      return 2 * Math.sin(h / 2) ** 2 - h * Math.sin(h) + lean / (stiff * s * s);
    };
    const widest = (s: number) => bisectN((n) => slope(n, s), 20 * s, 3000 * s, 80) / s;
    // 误差按 1/s² 变小，两次一减消掉它
    const layers4 = (100 * widest(10) - widest(1)) / 99;
    agree(layers4, best, 'p4：和逐个整数试的差不到一层', 2e-3);
    const slow = (s: number) => (s * stiff * layers4 * s * 2 * Math.sin(Math.PI / (2 * layers4 * s)) ** 2) + layers4 * lean;
    const times = (2 * stiff) / ((100 * slow(10) - slow(1)) / 99);
    check(accepts(75.5, times, 0), 'p4：照位数填判对');

    console.log({ p1, p2, a1, a2, ratio, opposite: m1.opposite, best, layers4, times });
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [a1, a2, ratio] },
      p4: { type: 'tuple', value: [layers4, times] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
