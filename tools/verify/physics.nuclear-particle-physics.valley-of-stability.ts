// 独立验算 physics.nuclear-particle-physics.valley-of-stability 的 p1–p4（简单题、中等题）。
// 都从题干出发，不套讲解里的抛物线和谷底公式：
//   p1 列出几种真的人造放射性核（怎样造的、放哪一种电子），每个选项当成一句全称的话去找反例；
//      D 再用半经验质量公式逐格算整个原子的质量，看每个核往哪一边走才变轻；
//   p2 把三种状态当成三级台阶，列出全部的出路，逐条相减；
//   p3 把 45.5 亿年切成小步，从今天的钾往回一步步加，不用 2 的幂；氩由每一步变掉的加起来；
//   p4 五笔账逐项写出两个核的结合能再相减；半衰期用二分去凑「五天正好 128 下」，不用近似式倒过来解。
// 单独运行：npx tsx tools/verify/physics.nuclear-particle-physics.valley-of-stability.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 半经验质量公式（liquid-drop-model 一节的五个系数），单位兆电子伏。 */
function binding(z: number, a: number): number {
  const n = a - z;
  const pair = z % 2 === 0 && n % 2 === 0 ? 12 : z % 2 === 1 && n % 2 === 1 ? -12 : 0;
  return 15.8 * a - 18.3 * Math.cbrt(a) ** 2 - (0.714 * z * (z - 1)) / Math.cbrt(a) - (23.2 * (n - z) ** 2) / a + pair / Math.sqrt(a);
}

/** 整个中性原子的质量（兆电子伏）。 */
const atom = (z: number, a: number): number => z * 938.783 + (a - z) * 939.565 - binding(z, a);

/** 一种人造的放射性核：怎样造的、放哪一种电子。 */
interface Made {
  name: string;
  z: number;
  a: number;
  by: 'alpha' | 'neutron' | 'gamma';
  emits: '+' | '-';
}

// 都是查得到的真核。磷-30 用 α 打铝、用 γ 光从磷-31 里打掉一个中子，两条路都造得出来。
const MADE: Made[] = [
  { name: '磷-30，α 打铝-27 吐中子', z: 15, a: 30, by: 'alpha', emits: '+' },
  { name: '氮-13，α 打硼-10 吐中子', z: 7, a: 13, by: 'alpha', emits: '+' },
  { name: '铝-28，α 打镁-25 吐质子', z: 13, a: 28, by: 'alpha', emits: '-' },
  { name: '磷-30，γ 光打磷-31 吐中子', z: 15, a: 30, by: 'gamma', emits: '+' },
  { name: '铝-28，铝-27 吃中子', z: 13, a: 28, by: 'neutron', emits: '-' },
  { name: '磷-32，磷-31 吃中子', z: 15, a: 32, by: 'neutron', emits: '-' },
  { name: '钠-24，钠-23 吃中子', z: 11, a: 24, by: 'neutron', emits: '-' },
  { name: '金-198，金-197 吃中子', z: 79, a: 198, by: 'neutron', emits: '-' },
];

export const verification: Verification = {
  lesson: 'physics.nuclear-particle-physics.valley-of-stability',
  notes: {
    p1: '用磷-30、氮-13、铝-28（两种造法）、磷-32、钠-24、金-198 逐句找反例；D 用公式逐格算原子质量看下坡的方向',
    p2: '三种状态当三级台阶，两条出路逐条相减',
    p3: '45.5 亿年切成 20 万步往回加（中点法），氩由每步变掉的钾加起来',
    p4: '五笔账逐项相减；半衰期由二分凑出五天 128 下，摩尔质量取 209 克，阿伏伽德罗常数取 6.022e23',
  },
  compute() {
    // ---------- p1 ----------
    const odd = (m: Made): boolean => m.z % 2 === 1 && (m.a - m.z) % 2 === 1;
    // A：α 造的都放正电子，中子造的都放负电子
    const a = MADE.every((m) => (m.by === 'alpha' ? m.emits === '+' : m.by === 'neutron' ? m.emits === '-' : true));
    // B：两样都是奇数的放正电子，而且吃中子造出来的不会两样都奇
    const b = MADE.every((m) => !odd(m) || m.emits === '+') && MADE.every((m) => m.by !== 'neutron' || !odd(m));
    // C：轻的（铝、磷上下）放正电子
    const c = MADE.every((m) => (m.a < 60 ? m.emits === '+' : m.emits === '-'));
    // E：正电子是撞进去的 α 粒子碎的，没有 α 进去就没有正电子
    const e = MADE.every((m) => m.emits !== '+' || m.by === 'alpha');
    // D：放正电子的那些，质子换成中子变轻，反着走变重；放负电子的倒过来。
    // 奇奇核两边都可能是下坡，这时看同一个 A 上最轻的（不计成对项）在哪一边。
    const smooth = (z: number, m: number): number => {
      const n = m - z;
      return z * 938.783 + n * 939.565 - (15.8 * m - 18.3 * Math.cbrt(m) ** 2 - (0.714 * z * (z - 1)) / Math.cbrt(m) - (23.2 * (n - z) ** 2) / m);
    };
    const floor = (m: number): number => bisect((z) => smooth(z + 1e-4, m) - smooth(z - 1e-4, m), 0.1 * m, 0.7 * m);
    const d = MADE.every((m) => (m.emits === '+' ? m.z > floor(m.a) : m.z < floor(m.a)));
    // 题面的话：磷只有磷-31、铝只有铝-27。磷-30 比它少一个中子，铝-28 多一个
    check(atom(14, 30) < atom(15, 30) && atom(14, 28) < atom(13, 28), 'p1：公式也说磷-30 变硅-30、铝-28 变硅-28 都变轻');

    // ---------- p2 ----------
    const level = { o24: 0, o25: 0.757, o26: 0.018 };
    const one = level.o26 - level.o25;
    const two = level.o26 - level.o24;
    // 第二步单独看：氧-25 再吐一个。两步加起来要等于一次吐两个
    agree(one + (level.o25 - level.o24), two, 'p2：两步加起来等于一次吐两个', 1e-9);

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
    const argon = (gone * 0.107) / 1e17;
    const share = 0.66 / argon;
    agree(k - today, gone, 'p3：少掉的钾等于变掉的', 1e-9);

    // ---------- p4 ----------
    const energy = binding(81, 205) + 28.3 - binding(83, 209);
    const atoms = (93 / 209) * 6.022e23;
    // T 以 1e19 年为单位；1 - 2^(-t/T) 用 expm1 免得丢光有效数字
    const half = bisect((t) => -atoms * Math.expm1((-Math.LN2 * (5 / 365)) / (t * 1e19)) - 128, 0.1, 100);

    if (process.argv.includes('--show')) {
      console.log({ floors: MADE.map((m) => [m.name, m.z, floor(m.a)]), one, two, times: k / today, argon, share, energy, half });
    }

    return {
      p1: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p2: { type: 'tuple', value: [one, two] },
      p3: { type: 'tuple', value: [k / today, argon, share] },
      p4: { type: 'tuple', value: [energy, half] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
