// 独立验算 physics.quantum-field-theory.feynman-diagrams 的 p1–p4（简单题、中等题）。
// 不套讲解的规则卡。第 1 题把 24 种先后逐个列出来数，倒着来的那一项用两种办法数在场的粒子（线跨过哪些时段；一个点一个点地收、放）；第 2 题用配对的穷举数连成一片的圈，
// 用 4×4 的狄拉克矩阵把电子圈顺、逆两种走向各算一遍，再数值积出低能的 χ 圈，和解析式 π²/(6m⁴) 对照，不是 0；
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

/** 一条线：带多少电荷，从哪个点出来，到哪个点进去。从外面来的起点写 −1，到外面去的终点写 3。 */
interface Line {
  charge: number;
  from: number;
  to: number;
}
/** 光子碰质子、碰 π⁻ 的两张图。点的编号同上，电子那头不管。 */
const PICTURES: Line[][] = [1, -1].map((struck) => [
  { charge: 0, from: -1, to: 0 },
  { charge: struck, from: 0, to: 1 },
  { charge: struck, from: 1, to: 2 },
  { charge: -struck, from: 0, to: 2 },
  { charge: 0, from: 2, to: 3 },
]);

/** 第一种数法：三个点依次发生，每条线跨在它两头的时刻之间，数相邻两个点之间有几条线。 */
function presentBySpan(lines: Line[], order: number[]): number {
  const time = (point: number): number => (point === -1 ? -1 : point === 3 ? 3 : order.indexOf(point));
  return Math.max(
    ...[0.5, 1.5].map((now) => lines.filter((l) => (time(l.from) - now) * (time(l.to) - now) < 0).length),
  );
}

/** 第二种数法：一个点一个点地收、放。该收的还没有，就放出反粒子；该放的已经有反粒子在，就收下它。每一步核对电荷。 */
function presentByLedger(lines: Line[], order: number[]): number {
  const here = new Map<Line, number>([[lines[0]!, 0]]);
  const total = (): number => [...here.values()].reduce((a, b) => a + b, 0);
  let most = here.size;
  for (const point of order) {
    const before = total();
    for (const line of lines) {
      if (line.from !== point && line.to !== point) continue;
      if (here.has(line)) here.delete(line);
      else here.set(line, line.from === point ? line.charge : -line.charge);
    }
    check(total() === before, 'p1：每个点上电荷守恒');
    most = Math.max(most, here.size);
  }
  check(here.size === 1 && here.has(lines[4]!), 'p1：最后只剩出去的中子');
  return most;
}

// ---------- p2 ----------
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

type Complex = readonly [number, number];
type Matrix = Complex[][];
const times = (a: Complex, b: Complex): Complex => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const multiply = (a: Matrix, b: Matrix): Matrix =>
  a.map((row) =>
    b[0]!.map((_, j) =>
      row.reduce<Complex>((sum, x, k) => {
        const t = times(x, b[k]![j]!);
        return [sum[0] + t[0], sum[1] + t[1]];
      }, [0, 0]),
    ),
  );

/** 狄拉克表示的 γ^0 到 γ^3。 */
const O: Complex = [0, 0];
const P: Complex = [1, 0];
const N: Complex = [-1, 0];
const I: Complex = [0, 1];
const J: Complex = [0, -1];
const GAMMA: Matrix[] = [
  [[P, O, O, O], [O, P, O, O], [O, O, N, O], [O, O, O, N]],
  [[O, O, O, P], [O, O, P, O], [O, N, O, O], [N, O, O, O]],
  [[O, O, O, J], [O, O, I, O], [O, I, O, O], [J, O, O, O]],
  [[O, O, P, O], [O, O, O, N], [N, O, O, O], [O, P, O, O]],
];
/** v_μ γ^μ 再加上 m 倍的单位矩阵，v 的下标已经放低。 */
const slash = (v: readonly number[], m: number): Matrix =>
  GAMMA[0]!.map((row, i) =>
    row.map((_, j): Complex => {
      let re = i === j ? m : 0;
      let im = 0;
      for (let mu = 0; mu < 4; mu++) {
        re += v[mu]! * GAMMA[mu]![i]![j]![0];
        im += v[mu]! * GAMMA[mu]![i]![j]![1];
      }
      return [re, im];
    }),
  );

/** 电子圈上挂 n 条光子线，一种走向的迹（分母两种走向相同，略去）。线上的动量 k、光子的极化随手取定。 */
function electronLoop(n: number, reversed: boolean): Complex {
  const vector = (seed: number): number[] => [0, 1, 2, 3].map((mu) => Math.sin(seed * 2.3 + mu * 1.7) + 0.2 * mu);
  let product: Matrix | null = null;
  for (let step = 0; step < n; step++) {
    const j = reversed ? n - 1 - step : step;
    // 顺着走：点 j，再走 j 到 j+1 的线。倒着走：点 j，再走 j−1 那条线，动量反号
    const line = vector(100 + (reversed ? (j - 1 + n) % n : j)).map((x) => (reversed ? -x : x));
    const piece = multiply(slash(vector(j), 0), slash(line, 0.7));
    product = product ? multiply(product, piece) : piece;
  }
  return product!.reduce<Complex>((sum, row, i) => [sum[0] + row[i]![0], sum[1] + row[i]![1]], [0, 0]);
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

/** 第二种办法：把汤川势的傅里叶积分 ∫ e^{−Mr} sin(qr) dr / q 直接积出来，再平方。 */
function yukawaStrength(q: number, M: number): number {
  const amplitude = integrate((x) => Math.exp(-x) * (q === 0 ? x : Math.sin((q / M) * x) / (q / M)), 0, 45, 40000) / M ** 2;
  return amplitude ** 2;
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
    p1: '次序逐个列：合乎故事的每张图 4 种，两张 8 种；全部 48 种。倒着来的一项，两张图、两种数法都是最多 4 个在场，合乎故事的是 2 个。两张图当成一张得 4、24，第三问漏了进来的中子得 3，都判错。解答里说的六个点 720 种也列过。',
    p2: '电子圈五个点，顺、逆两种走向的迹大小一样、正负相反，加起来是 0，四个点时相等；n 条外线 φ 的单圈图带 (−g)^n，n=4、5 都不是 0；外线数定了，g 换号只差一个总的符号；外线动量都是 0 时 χ 圈的积分是正数。选 B、D。',
    p3: '由动量分量直接算：甲 0.303、8.69，乙 29.8、0.363；再把势能的傅里叶积分积出来，一致。填 0.30、8.7、30、0.36 判对。两种说法对调、忘了平方（0.55、2.9、5.5、0.60）、忘了 M 都判错。',
    p4: '自旋态逐个列：分得出是 1，自旋 1/2 是 1/2，自旋 1 是 4/3；自旋 0 是 2，和题面的 α 打氦对得上；2 到 4/3 差 2 的 1/3。另用 1±1/(2s+1) 核过。分母取成只数射来的那一种，会是 2、1、8/3；误差照 4/3 去除得 1/2，都判错。',
  },
  compute() {
    // p1
    check(orderings.length === 24, 'p1：四个点有 24 种先后');
    const six = new Set(permutations(6).map((order) => order.join(''))).size;
    check(six === 720, 'p1：解答里六个点的 720 种');
    const [told, backwards] = [
      [0, 1, 2],
      [2, 1, 0],
    ].map((order) => {
      const counts = PICTURES.flatMap((lines) => [presentBySpan(lines, order), presentByLedger(lines, order)]);
      check(new Set(counts).size === 1, 'p1：两张图、两种数法，在场的个数一样');
      return counts[0]!;
    });
    check(told === 2, 'p1：合乎故事的次序里最多 2 个在场');
    const p1 = [2 * asTold.length, 2 * orderings.length, backwards!];

    // p2
    const [five, fiveBack] = [electronLoop(5, false), electronLoop(5, true)];
    const [four, fourBack] = [electronLoop(4, false), electronLoop(4, true)];
    const size = (z: Complex): number => Math.hypot(z[0], z[1]);
    check(size(five) > 1e-3 && size(four) > 1e-3, 'p2：单独一种走向不是 0');
    const oddCancels = size([five[0] + fiveBack[0], five[1] + fiveBack[1]]) < 1e-9 * size(five);
    check(size([four[0] - fourBack[0], four[1] - fourBack[1]]) < 1e-9 * size(four), 'p2：四个点时两种走向相等');
    const g = 0.3;
    check(loops(4) === 6 && loops(5) === 24, 'p2：四点、五点的单圈图各 6、24 张');
    // 外线 n 条的振幅换号以后差 (−1)^n，机会不变；一个 φ 多接一个点，每一阶都差同一个符号
    const flips = [3, 4, 5, 6].every((n) => Math.abs(loopWeight(n, -g) / loopWeight(n, g) - (-1) ** n) < 1e-12);
    // 外线动量都是 0（能量远不够造一对 χ）时，四个点的 χ 圈是 ∫d⁴k/(k²+m²)⁴（虚时间里），m = 1.4
    const m = 1.4;
    const radial = integrate((k) => (2 * Math.PI ** 2 * k ** 3) / (k ** 2 + m ** 2) ** 4, 0, 200, 200000);
    agree(radial, Math.PI ** 2 / (6 * m ** 4), 'p2：低能的 χ 圈是正数', 1e-5);
    const claims = [
      !oddCancels, // 顺、逆两张图加起来不是 0，才飞得出三个光子
      flips,
      loopWeight(4, g) === 0,
      loopWeight(5, g) !== 0,
      Math.abs(radial) < 1e-12,
    ];
    const p2 = claims.flatMap((ok, i) => (ok ? [i + 1] : []));

    // p3
    const back = twoStories(206, 138, 180);
    const side = twoStories(206, 138, 90);
    const forward = twoStories(206, 138, 36);
    const p3 = [
      back.knocked / side.knocked,
      forward.knocked / side.knocked,
      back.swapped / side.swapped,
      forward.swapped / side.swapped,
    ];
    // 偏开 θ 的甲，动量改变是 2p sin(θ/2)；乙是 2p cos(θ/2)
    const half = (degrees: number): number => (degrees * Math.PI) / 360;
    const reference = yukawaStrength(412 * Math.sin(half(90)), 138);
    [
      412 * Math.sin(half(180)),
      412 * Math.sin(half(36)),
      0,
      412 * Math.cos(half(36)),
    ].forEach((q, i) => agree(yukawaStrength(q, 138) / reference, p3[i]!, `p3：第 ${i + 1} 个比，两种办法`, 1e-5));

    // p4
    agree(versusRutherford(0, true), 2, 'p4：α 打氦', 1e-12);
    [0, 1, 2, 3].forEach((n) =>
      agree(versusRutherford(n, true), 1 + (n % 2 === 0 ? 1 : -1) / (n + 1), 'p4：逐个列和 1±1/(2s+1)', 1e-12),
    );
    const alpha = versusRutherford(0, true);
    const ifSpinOne = versusRutherford(2, true);
    const p4 = [versusRutherford(0, false), versusRutherford(1, true), ifSpinOne, (alpha - ifSpinOne) / alpha];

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
