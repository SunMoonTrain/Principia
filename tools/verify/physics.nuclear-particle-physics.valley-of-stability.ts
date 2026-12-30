// 独立验算 physics.nuclear-particle-physics.valley-of-stability 的 p1–p4（简单题、中等题）。
// 都从题干出发，不套讲解里的抛物线和谷底公式：
//   p1 题面三个反应按核子数配平，算出三种核的质子、中子数；放哪一种电子由称出来的原子质量定，
//      公式的谷底再核一遍；五个选项各写成一条规则，和三种核逐一对，全对的才留；
//   p2 把五级台阶画成图，搜出全部只往下走的路，看哪几步走得通；数由相邻两级相减；
//   p3 把 45.5 亿年切成小步，从今天的钾往回一步步加，不用题面给的十二倍半；氩由每一步变掉的加起来；
//   p4 铅放 α 不用结合能，改用整个原子的质量过剩；铋的半衰期用二分去凑「五天正好 128 下」，不用近似式倒过来解。
// 单独运行：npx tsx tools/verify/physics.nuclear-particle-physics.valley-of-stability.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 题面里的一个反应：靶子加 α（2 个质子、4 个核子），吐掉一个中子或质子。 */
interface Made {
  name: string;
  z: number;
  a: number;
  out: 'n' | 'p';
}

const REACTIONS: Made[] = [
  { name: '铝-27', z: 13, a: 27, out: 'n' },
  { name: '镁-24', z: 12, a: 24, out: 'n' },
  { name: '镁-25', z: 12, a: 25, out: 'p' },
];

/** AME2020 的原子质量过剩，单位兆电子伏，键是「质子数-核子数」。 */
const EXCESS: Record<string, number> = {
  '15-30': -20.200856,
  '14-30': -24.432962,
  '14-27': -12.384505,
  '13-27': -17.196864,
  '13-28': -16.850719,
  '14-28': -21.492797,
  '82-208': -21.748519,
  '80-204': -24.690148,
  '2-4': 2.424916,
};
const ex = (z: number, a: number): number | undefined => EXCESS[`${z}-${a}`];

/** 每种元素停得住的质量数（题面给的）。 */
const STABLE: Record<number, number[]> = { 13: [27], 14: [28, 29, 30], 15: [31] };

export const verification: Verification = {
  lesson: 'physics.nuclear-particle-physics.valley-of-stability',
  notes: {
    p1: '三个反应配平得磷-30、硅-27、铝-28；由 AME2020 的原子质量定放哪一种电子，再把五个选项当规则逐一对',
    p2: '五级台阶里搜只往下走的路，两步各由相邻两级相减',
    p3: '45.5 亿年切成 20 万步往回加（中点法），氩由每步变掉的钾加起来；题面取整的十二倍半和它差千分之三',
    p4: '铅放 α 由 AME2020 的质量过剩算；半衰期由二分凑出五天 128 下，摩尔质量取 209 克，阿伏伽德罗常数取 6.022e23',
  },
  compute() {
    // ---------- p1 ----------
    const made = REACTIONS.map((r) => {
      const z = r.z + 2 - (r.out === 'p' ? 1 : 0);
      const a = r.a + 4 - 1;
      // 放正电子：左邻要轻 1.022 以上；放负电子：右邻要轻
      const here = ex(z, a) ?? NaN;
      const left = ex(z - 1, a);
      const right = ex(z + 1, a);
      const plus = left !== undefined && here - left > 1.022;
      const minus = right !== undefined && here > right;
      check(plus !== minus, `p1：${z} 号、${a} 个核子，只有一边走得通`);
      return { z, a, n: a - z, emits: plus ? '+' : '-' };
    });
    check(made.map((m) => `${m.z}-${m.a}`).join() === '15-30,14-27,13-28', 'p1：造出来的是磷-30、硅-27、铝-28');
    // 公式的谷底在哪一边，和称出来的一致
    const smooth = (z: number, m: number): number => {
      const n = m - z;
      return z * 938.783 + n * 939.565 - (15.8 * m - 18.3 * Math.cbrt(m) ** 2 - (0.714 * z * (z - 1)) / Math.cbrt(m) - (23.2 * (n - z) ** 2) / m);
    };
    const floor = (m: number): number => bisect((z) => smooth(z + 1e-4, m) - smooth(z - 1e-4, m), 0.1 * m, 0.7 * m);
    check(made.every((m) => (m.emits === '+') === m.z > floor(m.a)), 'p1：放正电子的在谷底质子多的一边');
    type Rule = (m: (typeof made)[number]) => string;
    const mean = made.reduce((t, m) => t + m.a, 0) / made.length;
    const rules: Rule[] = [
      () => '+',
      (m) => (m.z % 2 === 1 && m.n % 2 === 1 ? '+' : '-'),
      (m) => (m.a > mean ? '+' : '-'),
      (m) => {
        const all = STABLE[m.z] ?? [];
        return m.a < Math.min(...all) ? '+' : m.a > Math.max(...all) ? '-' : '?';
      },
      (m) => (m.z > m.n ? '+' : '-'),
    ];
    const fits = rules.map((r) => made.every((m) => r(m) === m.emits));
    // C 的分界随便划在哪里都不行：最轻的硅-27 放正电子，比它重的铝-28 放负电子
    check([26.5, 27.5, 28.5, 30.5].every((c) => !made.every((m) => (m.a > c ? '+' : '-') === m.emits)), 'p1：C 换哪条分界都不通');

    // ---------- p2 ----------
    const level = [0, 0.757, 0.018, 1.09, 0.46]; // 下标是氧-24 以外还带着的中子数
    const at = (k: number): number => level[k] ?? NaN;
    const walk = (k: number): number[][] => {
      if (k === 0) return [[0]];
      const out: number[][] = [];
      for (let j = 0; j < k; j++) if (at(j) < at(k)) for (const w of walk(j)) out.push([k, ...w]);
      return out;
    };
    const paths = walk(4).map((w) => w.join('>'));
    check(!paths.some((w) => w.startsWith('4>3')), 'p2：头一步只吐一个走不通');
    check(paths.includes('4>2>0') && paths.length === 2, 'p2：只剩两个两个走，和四个一起走');
    const one = at(4) - at(3);
    const two = at(4) - at(2);
    agree(two + at(2), at(4), 'p2：两步加起来等于四个一起走', 1e-9);

    // ---------- p3 ----------
    const rate = Math.log(2) / 12.5;
    const steps = 200000;
    const h = 45.5 / steps;
    const today = 4.0e24 * 0.24e-3 * 1.17e-4;
    let k = today;
    let gone = 0;
    for (let i = 0; i < steps; i++) {
      const mid = k + (rate * k * h) / 2;
      gone += rate * mid * h;
      k += rate * mid * h;
    }
    const left = (today * 0.107) / 1e17;
    const argon = (gone * 0.107) / 1e17;
    const share = 0.66 / argon;
    agree(k - today, gone, 'p3：少掉的钾等于变掉的', 1e-9);
    // 题面把倍数取成十二倍半。两种算法照题面写两位有效数字要一样
    const given = left * 11.5;
    check(argon.toPrecision(2) === given.toPrecision(2) && share.toPrecision(2) === (0.66 / given).toPrecision(2), 'p3：取十二倍半不改两位有效数字');

    // ---------- p4 ----------
    const energy = (ex(82, 208) ?? NaN) - (ex(80, 204) ?? NaN) - (ex(2, 4) ?? NaN);
    check(energy.toFixed(2) === (1608.65 + 28.3 - 1636.43).toFixed(2), 'p4：质量过剩和题面的结合能给同一个数');
    const atoms = (93 / 209) * 6.022e23;
    // T 以 1e19 年为单位；1 - 2^(-t/T) 用 expm1 免得丢光有效数字
    const half = bisect((t) => -atoms * Math.expm1((-Math.LN2 * (5 / 365)) / (t * 1e19)) - 128, 0.1, 100);

    if (process.argv.includes('--show')) {
      console.log({ made, floors: made.map((m) => floor(m.a)), fits, paths, one, two, times: k / today, left, argon, share, energy, half });
    }

    return {
      p1: { type: 'choice', value: chosen(fits) },
      p2: { type: 'tuple', value: [one, two] },
      p3: { type: 'tuple', value: [left, left * 11.5, 0.66 / (left * 11.5)] },
      p4: { type: 'tuple', value: [1608.65 + 28.3 - 1636.43, half] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
