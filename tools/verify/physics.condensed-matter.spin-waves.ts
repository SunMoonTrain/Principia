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
    p1: '铁少掉的份数由自旋波的数目积分得到（能量正比于波长倒数的平方，机会照普朗克的写法），只拿题面 293 开的 1.71% 定大小，77 开的照积分走。盐用互不理会的一上一下两档，磁场取得很弱，直接算平均。1.030、14.48。忘了平方的 1.015、3.81，把少掉的按 T 的一次方搬的 1.026，当成 77 开就到顶的 1.035，都判错。',
    p2: '把面心立方的一块（4³ 格）每个磁矩发的波逐个加起来。各层朝同一边的，一条新线也没有，和题面「别的新线都在」不合，A 错。自旋垂直于层，头一条正好没有、别的都在，掉头以后仍然没有，B 错。躺在层里的，掉头前后每条线一样亮，C 错。试过的别的朝向，头一条都在，所以少这一条只能是垂直于层，D、E 对。',
    p3: '同一块晶体逐个磁矩加起来，自旋取在层里，找波矢最短的亮处，再换成角。13.7、11.9；把层间隔当周期（漏了一上一下要两层）得 27.6、23.9，判错。离 12 度近的是乙。两种切法的能量逐对数：乙的 12 个近邻一半相反，隔着氧的 6 个全相反；能量相等处在 J₁ = 3J₂。',
    p4: '层数从 2 到 3000 逐个算能量，余弦不作近似，最小在 373，填 370。题面说 N 很大，再把拧的劲放大，看最省的层数停在哪里，是 372.70，合 93.2 纳米。偏爱减到四分之一，同样找一遍，厚 2 倍、能量一半。余弦漏了一半的 527、132 判错；以为厚 4 倍、能量四分之一的判错。',
  },
  compute() {
    // ---------- p1 ----------
    // 自旋波的数目 ∝ ∫ k² dk /(e^{k²/T}−1)
    const waves = (T: number) => integrate((k) => (k === 0 ? T : (k * k) / Math.expm1((k * k) / T)), 0, Math.sqrt(45 * T), 60, 16);
    const M = (T: number) => 1 - (0.0171 * waves(T)) / waves(293);
    agree(1 - M(77), 0.0171 * (77 / 293) * Math.sqrt(77 / 293), 'p1：二分之三次方', 1e-6);
    // 盐：两档能量 ±b，磁化是玻尔兹曼平均；b 取得很小，就是题面说的和温度成反比
    const salt = (T: number, b = 1e-4) => (Math.exp(b / T) - Math.exp(-b / T)) / (Math.exp(b / T) + Math.exp(-b / T));
    const p1 = [(M(77) / M(293)) ** 2, (salt(77) / salt(293)) ** 2];
    const ok1 = (x: number, i: number) => accepts(x, p1[i], 0, 3e-3);
    check(ok1(1.03, 0) && ok1(14.5, 1), 'p1：照位数填判对');
    check(![1.02, 1.015, 1.0258, 1.035].some((x) => ok1(x, 0)) && ![3.81, 14.4].some((x) => ok1(x, 1)), 'p1：常见的错判错');

    // ---------- p2 ----------
    const sites = fcc(4);
    const normal: Vec = [1, 1, 1];
    const inPlane: Vec = [1, -1, 0];
    // 原来的线：面心立方允许的，三个指数全奇或全偶
    const old = new Set<number>();
    for (let h = -4; h <= 4; h++) for (let k = -4; k <= 4; k++) for (let l = -4; l <= 4; l++) if ((h - k) % 2 === 0 && (k - l) % 2 === 0) old.add(h * h + k * k + l * l);
    const ferroLines = lines(sites, { up: ferro, axis: normal }, 8);
    const noNew = [...ferroLines].every(([len, b]) => b < 1e-6 || old.has(len));
    const upright = lines(sites, { up: diagonalLayers, axis: normal }, 8);
    const lying = lines(sites, { up: diagonalLayers, axis: inPlane }, 8);
    const fresh = [...lying].filter(([, b]) => b > 1e-6).map(([len]) => len);
    check(fresh.every((len) => !old.has(len)), 'p2：新线都不在原来的线上');
    const missing = fresh.filter((len) => upright.get(len)! < 1e-6);
    check(missing.length === 1 && missing[0] === fresh[0] && fresh.length > 1, 'p2：垂直于层时只少头一条');
    // 换别的朝向，头一条都在
    const others: Vec[] = [[1, 0, 0], [1, 1, 0], [1, 1, -1], [1, 1, -2], [2, 1, 0], [1, 1, 2], [3, 2, 1]];
    const only = others.every((axis) => magnetic(sites, { up: diagonalLayers, axis }, [0.5, 0.5, 0.5]) > 1e-3);
    const head = fresh[0];
    // 掉头以后，氧化亚铁的头一条回不回来；氧化锰的照片变不变
    const comesBack = lines(sites, { up: (s) => -diagonalLayers(s), axis: normal }, 1).get(head)! > 1e-6;
    const turned = lines(sites, { up: (s) => -diagonalLayers(s), axis: inPlane }, 8);
    const changes = [...lying].some(([len, b]) => Math.abs(turned.get(len)! - b) > 1e-12);
    const standing = missing[0] === head && only;
    const p2 = chosen([!noNew, comesBack, changes, standing, standing && lying.get(head)! > 1e-3]);

    // ---------- p3 ----------
    const bend = (len: number, wave = 1.057, edge = 4.43) => 2 * Math.asin((wave * Math.sqrt(len)) / (2 * edge)) * deg;
    // 自旋躺在层里
    const first = firstLine(lines(sites, { up: cubeLayers, axis: [1, 0, 0] }, 3));
    const second = firstLine(lines(sites, { up: diagonalLayers, axis: inPlane }, 3));
    const [a1, a2] = [bend(first), bend(second)];
    check(accepts(13.7, a1, 0.05) && accepts(11.9, a2, 0.05), 'p3：照位数填判对');
    check(!accepts(27.6, a1, 0.05) && !accepts(23.9, a2, 0.05), 'p3：把层间隔当周期判错');
    const which = Math.abs(12 - a1) < Math.abs(12 - a2) ? 1 : 2;
    const [n1, n2, m1, m2] = [shell(cubeLayers, 2), shell(cubeLayers, 4), shell(diagonalLayers, 2), shell(diagonalLayers, 4)];
    check(n1.count === 12 && n2.count === 6 && m1.opposite === 6 && m2.opposite === 6, 'p3：乙的邻居');
    // 能量 J₁·sum/2 + J₂·sum/2，两种切法相等处的 J₁/J₂
    const ratio = (n2.sum - m2.sum) / (m1.sum - n1.sum);

    // ---------- p4 ----------
    const stiff = 760;
    const fewest = (lean: number) => {
      const wall = (n: number) => n * stiff * (1 - Math.cos(Math.PI / n)) + n * lean;
      let best = 2;
      for (let n = 2; n <= 3000; n++) if (wall(n) < wall(best)) best = n;
      return best;
    };
    // 题面说 N 很大：把拧的劲放大 s² 倍，最省的层数除以 s，再让 s 变大，看它停在哪里（余弦仍不作近似）
    const slope = (n: number, s: number, lean: number) => {
      const h = Math.PI / n;
      return 2 * Math.sin(h / 2) ** 2 - h * Math.sin(h) + lean / (stiff * s * s);
    };
    // 误差按 1/s² 变小，两次一减消掉它
    const settle = (g: (s: number) => number) => (100 * g(10) - g(1)) / 99;
    const wide = (lean: number) => settle((s) => bisectN((n) => slope(n, s, lean), 20 * s, 3000 * s, 80) / s);
    const cost = (lean: number, n: number) => settle((s) => s * stiff * n * s * 2 * Math.sin(Math.PI / (2 * n * s)) ** 2) + n * lean;
    const [thick, loose] = [wide(0.027), wide(0.027 / 4)];
    const best = fewest(0.027);
    agree(thick, best, 'p4：和逐个整数试的差不到一层', 2e-3);
    agree(loose, fewest(0.027 / 4), 'p4：偏爱小了，也和逐个试的合', 2e-3);
    const p4 = [thick, 0.25 * thick, loose / thick, cost(0.027 / 4, loose) / cost(0.027, thick)];
    const ok4 = (x: number, i: number) => accepts(x, p4[i], 0, 9e-3);
    check([370, 93, 2, 0.5].every(ok4) && ok4(373, 0) && ok4(92.5, 1), 'p4：照位数填判对');
    check(!ok4(527, 0) && !ok4(132, 1) && !ok4(4, 2) && !ok4(0.25, 3), 'p4：常见的错判错');

    console.log({ p1, p2, a1, a2, which, ratio, opposite: m1.opposite, best, p4 });
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [a1, a2, which, ratio] },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
