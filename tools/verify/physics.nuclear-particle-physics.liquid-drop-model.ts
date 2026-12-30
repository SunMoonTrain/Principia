// 独立验算 physics.nuclear-particle-physics.liquid-drop-model 的 p1–p4（简单题、中等题）。
// 都从题干出发，不套讲解的式子：
//   p1 五笔账逐个 Z、A 相加，每种关法都把 A 从 Z 一直扫到很大，看拢得住的 Z 到哪里为止；
//   p2 球切成薄壳数最外一层的核子，再把表面那一笔摊给它们，和里面的比；
//   p3 一个一个核子累加重量，扣掉抱住的能量，由称出来的重量二分出结合能；
//   p4 把两边每一个原子的质量都写成「散件减去结合能」，两边直接相减，不用「多出 22 个中子」这个捷径。
// 单独运行：npx tsx tools/verify/physics.nuclear-particle-physics.liquid-drop-model.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 五个系数，单位兆电子伏。 */
interface Prices {
  volume: number;
  surface: number;
  coulomb: number;
  asymmetry: number;
  pairing: number;
}

const REAL: Prices = { volume: 15.8, surface: 18.3, coulomb: 0.714, asymmetry: 23.2, pairing: 12 };

function binding(z: number, a: number, p: Prices): number {
  const n = a - z;
  const evenEven = z % 2 === 0 && n % 2 === 0;
  const oddOdd = z % 2 === 1 && n % 2 === 1;
  const sign = evenEven ? 1 : oddOdd ? -1 : 0;
  return (
    p.volume * a -
    p.surface * Math.cbrt(a) ** 2 -
    (p.coulomb * z * (z - 1)) / Math.cbrt(a) -
    (p.asymmetry * (n - z) ** 2) / a +
    (sign * p.pairing) / Math.sqrt(a)
  );
}

/** 这个 Z 拢不拢得住：A 从 Z 起逐个试到 dense，再按百分之一的步子试到 1e12，奇偶都试。 */
function held(z: number, p: Prices, dense = 8 * z + 400): boolean {
  for (let a = z; a <= dense; a++) if (binding(z, a, p) > 0) return true;
  for (let x = dense; x < 1e12; x *= 1.01) {
    const a = Math.floor(x);
    if (binding(z, a, p) > 0 || binding(z, a + 1, p) > 0) return true;
  }
  return false;
}

/** 从 1 号往上走，最后一个拢得住的 Z；一直到 far 都拢得住就返回 Infinity。 */
function lastElement(p: Prices, far = 6000): number {
  let last = 0;
  for (let z = 1; z <= far; z += z < 1500 ? 1 : 97) if (held(z, p)) last = z;
  return last > far - 97 ? Infinity : last;
}

export const verification: Verification = {
  lesson: 'physics.nuclear-particle-physics.liquid-drop-model',
  notes: {
    p1: '五种关法各把 Z 扫到 6000、A 扫到 1e12，找最后一个拢得住的 Z；1000 号元素再单独找最小的 A',
    p2: '球切 20 万层薄壳，数离球面不到 1.93 飞米的份额；表面那一笔全部摊给这一层，除以 a_V',
    p3: '质子、中子各半，逐个累加重量；结合能由「重量等于 0.999A、1.001A」二分；铅-208 逐个累加',
    p4: '两边各写成 1736 个散件的质量减结合能，相减；散件里质子带着电子，用题面的氢原子、中子质量',
  },
  compute() {
    // ---------- p1 ----------
    const real = lastElement(REAL);
    const noSurface = lastElement({ ...REAL, surface: 0 });
    const noAsymmetry = lastElement({ ...REAL, asymmetry: 0 });
    const noPairing = lastElement({ ...REAL, pairing: 0 });
    const noSurfaceNoPairing = lastElement({ ...REAL, surface: 0, pairing: 0 });
    check(real > 300 && real < 1000, 'p1：题面「大到几百，怎么配也拢不住」');
    // 解答里的 1000 号元素：关掉不对称项，配上两千多个中子就拢得住；真的五个系数不行
    let mass1000 = 1000;
    while (binding(1000, mass1000, { ...REAL, asymmetry: 0 }) <= 0) mass1000++;
    check(mass1000 - 1000 > 2000 && mass1000 - 1000 < 3000, 'p1：1000 号元素要两千多个中子');
    check(!held(1000, REAL), 'p1：真的系数拢不住 1000 号元素');
    const never = noAsymmetry === Infinity;
    const a = noSurface === Infinity;
    const c = noPairing === Infinity;
    const e = noSurfaceNoPairing === Infinity && !a;
    const d = !a && !never && !c && !e;

    // ---------- p2 ----------
    const R = 1.2 * Math.cbrt(208);
    const layers = 200000;
    /** 离球面不到 depth 的核子占几成。 */
    const share = (radius: number, depth: number): number => {
      let outer = 0;
      let whole = 0;
      for (let i = 0; i < layers; i++) {
        const r = ((i + 0.5) * radius) / layers;
        whole += r * r;
        if (radius - r < depth) outer += r * r;
      }
      return outer / whole;
    };
    // 逐层判断时，截止处的一层只能整层算进或算出，有 1e-5 上下的误差；标准答案用从截止处切齐的积分
    const cells = (from: number, to: number): number => {
      let sum = 0;
      for (let i = 0; i < layers; i++) sum += (from + ((i + 0.5) * (to - from)) / layers) ** 2 * ((to - from) / layers);
      return sum;
    };
    // 题干说小格是把球的体积分给 208 个核子得来的
    agree(Math.cbrt(((4 * Math.PI) / 3) * R ** 3 / 208), 1.93, 'p2：小格的边长', 5e-3);
    const outer = cells(R - 1.93, R) / cells(0, R);
    agree(share(R, 1.93), outer, 'p2：两种切法', 1e-4);
    const lost = (18.3 * Math.cbrt(208) ** 2) / (outer * 208) / 15.8;

    // ---------- p3 ----------
    const UNIT = 931.2;
    const weigh = (count: number, b: number): number => {
      let sum = 0;
      for (let i = 0; i < count; i++) sum += (i % 2 === 0 ? 1.0081 : 1.009) - b / UNIT;
      return sum;
    };
    const low = bisect((b) => weigh(100, b) - 100.1, 0, 50);
    const high = bisect((b) => weigh(100, b) - 99.9, 0, 50);
    const lead = weigh(208, 488);
    // 用真的质子、中子个数，填到整数还是一样
    check(Math.round(82 * 1.0081 + 126 * 1.009 - (208 * 488) / UNIT) === Math.round(lead), 'p3：铅按 82、126 算也一样');

    // ---------- p4 ----------
    /** 一堆原子的质量：散件加起来，再减去结合能。 */
    const mass = (atoms: number, z: number, m: number, b: number): number => atoms * (z * 938.783 + (m - z) * 939.565 - b);
    const more = 28 * 545.262 - 31 * 492.26;
    const released = mass(31, 26, 56, 492.26) - mass(28, 28, 62, 545.262);
    check(31 * 56 === 28 * 62, 'p4：两边核子一样多');
    // AME2020 的原子质量（单位 u）直接减，符号和大小都对得上
    const direct = (31 * 55.934935537 - 28 * 61.928344753) * 931.494;
    agree(released, direct, 'p4：和原子质量直接相减比', 1e-2);

    if (process.argv.includes('--show')) console.log({ real, noSurface, noAsymmetry, noPairing, noSurfaceNoPairing, outer, lost, low, high, lead, more, released, direct });

    return {
      p1: { type: 'choice', value: chosen([a, never, c, d, e]) },
      p2: { type: 'tuple', value: [outer, lost] },
      p3: { type: 'tuple', value: [low, high, lead] },
      p4: { type: 'tuple', value: [more, released] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
