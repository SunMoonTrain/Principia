// 独立验算 physics.quantum-field-theory.feynman-diagrams 的 p1–p4（简单题、中等题）。
// 不套讲解的规则卡。第 1 题把 24 种先后逐个列出来数；第 2 题在升降算符的小矩阵上算 χ†χ 的符号，
// 用配对的穷举数连成一片的图，再对时间做数值积分核「一条线只算一次」；
// 第 3 题由四个动量的分量直接算交出去的动量；第 4 题把两个核的自旋态逐个列出来，换身份、平方、取平均。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.feynman-diagrams.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, integrate } from './physics.newtonian-mechanics._nm.ts';

/** 0 到 n−1 的全部排列。 */
function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  return permutations(n - 1).flatMap((p) => Array.from({ length: n }, (_, k) => [...p.slice(0, k), n - 1, ...p.slice(k)]));
}

// ---------- p1 ----------
/** 一张图四个点：0 拆，1 挨碰，2 合，3 电子那头。排列里第 k 个数是第 k 个点排在第几。 */
const orderings = permutations(4);
const asTold = orderings.filter((rank) => rank[0]! < rank[1]! && rank[1]! < rank[2]!);

// ---------- p2 ----------
/**
 * 一个动量取定的模，χ 正比于 a + b†。在 (a 的个数, b 的个数) 的格子上算 χ†χ 和电荷对角元，减去真空的。
 * χ|na,nb⟩ = √na |na−1,nb⟩ + √(nb+1) |na,nb+1⟩，两项落在不同的态上，长度的平方就是 χ†χ 的平均。
 */
const density = (na: number, nb: number): number => na + (nb + 1) - 1;
const charge = (na: number, nb: number): number => na - nb;

/** n 个点，每点一个 χ† 一个 χ、伸出一条外线 φ。χ† 连到哪一点的 χ 是一个排列，连成一片就是它只有一个圈。 */
function loops(n: number): number {
  return permutations(n).filter((to) => {
    let at = 0;
    let steps = 0;
    do {
      at = to[at]!;
      steps++;
    } while (at !== 0);
    return steps === n;
  }).length;
}

/** 每个点带一个 −g：n 条外线 φ、当中一个 χ 圈的那些图，前面共有的因子里和 g 有关的部分。 */
const loopWeight = (n: number, g: number): number => (-g) ** n * loops(n);

/** 编时：左头的时刻减右头的时刻是 t，虚时间里衰减 e^{−ω|t|}/(2ω)，外面带进来的能量差记作 e。 */
function orderedPart(omega: number, e: number, leftFirst: boolean): number {
  const f = (t: number): number => (Math.exp(-omega * t) / (2 * omega)) * Math.exp((leftFirst ? -1 : 1) * e * t);
  return integrate(f, 0, 60 / (omega - Math.abs(e)), 20000);
}

// ---------- p3 ----------
type Vec = readonly [number, number];
/** 平方振幅正比于 1/(k²+M²)²。k 是中间那条线从一个点带到另一个点的动量（两个核子一样重，能量不交换）。 */
const strength = (k: Vec, M: number): number => 1 / (k[0] ** 2 + k[1] ** 2 + M ** 2) ** 2;

function twoStories(p: number, M: number, degrees: number): { knocked: number; swapped: number } {
  const angle = (degrees * Math.PI) / 180;
  const neutronIn: Vec = [p, 0];
  const neutronOut: Vec = [p * Math.cos(angle), p * Math.sin(angle)];
  const protonOut: Vec = [-neutronOut[0], -neutronOut[1]];
  const minus = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1]];
  return {
    knocked: strength(minus(neutronIn, neutronOut), M), // 中子还是中子，交出的是动量之差
    swapped: strength(minus(neutronIn, protonOut), M), // 中子进、质子出，在同一个点上
  };
}

// ---------- p4 ----------
/**
 * 两个核，自旋各是 s，没有挑过，作用不管自旋，90 度处两条路的大小都是 1。
 * 分得出：探测器收到这种或那种，各 1，共 2。一样的：两条路对每个末态的自旋取法先相加再平方。
 */
function versusRutherford(twiceSpin: number, identical: boolean): number {
  if (!identical) return (1 + 1) / 2;
  const count = twiceSpin + 1;
  const sign = twiceSpin % 2 === 0 ? 1 : -1;
  let total = 0;
  for (let a = 0; a < count; a++)
    for (let b = 0; b < count; b++)
      for (let c = 0; c < count; c++)
        for (let d = 0; d < count; d++) {
          const straight = a === c && b === d ? 1 : 0;
          const exchanged = a === d && b === c ? 1 : 0;
          total += (straight + sign * exchanged) ** 2;
        }
  return total / count ** 2 / 2;
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.feynman-diagrams',
  notes: {
    p1: '24 种先后逐个列：拆、碰、合照次序的每张图 4 种，两张 8 种；全部 48 种，占六分之一。只插在中间两处得 4，两张图当成一张得 4、24，把电子那头忘了得 2、12，都判错。',
    p2: 'χ†χ 在一个 χ、一个反 χ 上的平均符号一样，电荷相反，所以照样相吸；n 条外线 φ 的单圈图带 (−g)^n，n=4、5 都不是 0；作用里把 φ 换成 −φ 就是把 g 换成 −g，自由的部分不变；虚时间里两种先后各积一次，加起来正好是一条线。选 B、D。',
    p3: '由动量分量直接算：甲 0.303，乙 29.8。填 0.30、30 判对。把两种说法对调、忘了平方（0.55、5.5）、忘了 M 都判错。',
    p4: '自旋态逐个列：分得出是 1，自旋 1/2 是 1/2，自旋 1 是 4/3；自旋 0 是 2，和题面的 α 打氦对得上。分母取成只数射来的那一种，会是 2、1、8/3，都判错。',
  },
  compute() {
    // p1
    check(orderings.length === 24, 'p1：四个点有 24 种先后');
    const p1 = [2 * asTold.length, 2 * orderings.length];

    // p2
    check(density(1, 0) > 0 && charge(1, 0) === -charge(0, 1), 'p2：χ 和反 χ 的电荷相反');
    const sameSign = density(1, 0) * density(0, 1) > 0; // 交换一个 φ，两头乘起来的符号和两个 χ 时一样
    const g = 0.3;
    check(loops(4) === 6 && loops(5) === 24, 'p2：四点、五点的单圈图各 6、24 张');
    // 外线 n 条的振幅换号以后差 (−1)^n，机会不变；一个 φ 多接一个点，每一阶都差同一个符号
    const flips = [3, 4, 5, 6].every((n) => Math.abs(loopWeight(n, -g) / loopWeight(n, g) - (-1) ** n) < 1e-12);
    const [omega, e] = [1.3, 0.4];
    const both = orderedPart(omega, e, true) + orderedPart(omega, e, false);
    agree(both, 1 / (omega ** 2 - e ** 2), 'p2：两种先后加起来是一条线', 1e-6);
    const claims = [
      !sameSign,
      flips,
      loopWeight(4, g) === 0,
      loopWeight(5, g) !== 0,
      false, // 上面核过：一条线已经把两种先后都算进去，再各算一次就重了
    ];
    const p2 = claims.flatMap((ok, i) => (ok ? [i + 1] : []));

    // p3
    const back = twoStories(206, 138, 180);
    const side = twoStories(206, 138, 90);
    const p3 = [back.knocked / side.knocked, back.swapped / side.swapped];

    // p4
    agree(versusRutherford(0, true), 2, 'p4：α 打氦', 1e-12);
    const p4 = [versusRutherford(0, false), versusRutherford(1, true), versusRutherford(2, true)];

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
