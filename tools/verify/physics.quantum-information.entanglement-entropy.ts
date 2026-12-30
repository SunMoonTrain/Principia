// 独立验算 physics.quantum-information.entanglement-entropy 的 p1–p4（简单题、中等题）。
// 只按题干算（npm run statements 导出的题面），算完后由 runVerification 读标准答案比对。
// 办法：状态写成矢量，密度算符写成实矩阵，部分迹、部分转置、投影逐格算，不套讲解的 h(p)、2p 和圈法的式子。
// 单独运行：npx tsx tools/verify/physics.quantum-information.entanglement-entropy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.electromagnetism._es.ts';

type Matrix = number[][];

const zeros = (n: number): Matrix => Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
const at = (m: Matrix, i: number, j: number): number => (m[i] as number[])[j] as number;
const add = (m: Matrix, i: number, j: number, x: number): void => {
  (m[i] as number[])[j] = at(m, i, j) + x;
};
const trace = (m: Matrix): number => m.reduce((t, row, i) => t + (row[i] as number), 0);
const purity = (m: Matrix): number => m.reduce((t, row) => t + row.reduce((u, x) => u + x * x, 0), 0); // 实对称
const log2C = (n: number, k: number): number => {
  let t = 0;
  for (let i = 1; i <= k; i++) t += Math.log2((n - k + i) / i);
  return t;
};
const choose = (n: number, k: number): bigint => {
  let t = 1n;
  for (let i = 1; i <= k; i++) t = (t * BigInt(n - k + i)) / BigInt(i);
  return t;
};

/** 实对称矩阵的本征值，雅可比转动。 */
function eigenvalues(input: Matrix): number[] {
  const a = input.map((row) => [...row]);
  const n = a.length;
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        const apq = at(a, p, q);
        off += apq * apq;
        if (Math.abs(apq) < 1e-300) continue;
        const theta = (at(a, q, q) - at(a, p, p)) / (2 * apq);
        const t = (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const [x, y] = [at(a, k, p), at(a, k, q)];
          (a[k] as number[])[p] = c * x - s * y;
          (a[k] as number[])[q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [at(a, p, k), at(a, q, k)];
          (a[p] as number[])[k] = c * x - s * y;
          (a[q] as number[])[k] = s * x + c * y;
        }
      }
    }
    if (off < 1e-28) break;
  }
  return a.map((row, i) => row[i] as number).sort((x, y) => y - x);
}
const bits = (values: number[]): number => values.reduce((t, x) => (x > 1e-14 ? t - x * Math.log2(x) : t), 0);

/** 实的状态矢量，前面 da 维归甲，后面 db 维归乙；对乙求部分迹。 */
function reduced(psi: number[], da: number): Matrix {
  const db = psi.length / da;
  const rho = zeros(da);
  for (let i = 0; i < da; i++) {
    for (let j = 0; j < da; j++) {
      for (let k = 0; k < db; k++) add(rho, i, j, (psi[i * db + k] as number) * (psi[j * db + k] as number));
    }
  }
  return rho;
}
const mixed = (parts: { p: number; psi: number[] }[]): Matrix => {
  const n = (parts[0] as { psi: number[] }).psi.length;
  const rho = zeros(n);
  for (const { p, psi } of parts) psi.forEach((x, i) => psi.forEach((y, j) => add(rho, i, j, p * x * y)));
  return rho;
};
/** 两个量子比特的部分转置（只转乙的一半）。 */
const flipB = (rho: Matrix): Matrix => {
  const out = zeros(4);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) add(out, (i & 2) | (j & 1), (j & 2) | (i & 1), at(rho, i, j));
  return out;
};

const h = Math.SQRT1_2;
const bell: Record<string, number[]> = { 'Φ+': [h, 0, 0, h], 'Φ-': [h, 0, 0, -h], 'Ψ+': [0, h, h, 0], 'Ψ-': [0, h, -h, 0] };

/** 两对贝尔对角的次品：次序是甲₁乙₁甲₂乙₂。两边各做受控非门，沿 z 轴测第二对，留下读数一样的。 */
function repair(weights: Record<string, number>): { keep: number; like: number } {
  const pair = mixed(Object.entries(weights).map(([name, p]) => ({ p, psi: bell[name] as number[] })));
  agree(trace(pair), 1, 'p4：机会加起来是 1');
  const move = (i: number): number => {
    const [a1, b1, a2, b2] = [(i >> 3) & 1, (i >> 2) & 1, (i >> 1) & 1, i & 1];
    return (a1 << 3) | (b1 << 2) | ((a2 ^ a1) << 1) | (b2 ^ b1);
  };
  const kept = zeros(4);
  for (let i = 0; i < 16; i++) {
    for (let j = 0; j < 16; j++) {
      const x = at(pair, i >> 2, j >> 2) * at(pair, i & 3, j & 3);
      const [u, v] = [move(i), move(j)];
      // 测过第二对：两边的读数要相同（同一支），而且甲、乙读数一样
      if ((u & 3) === (v & 3) && ((u & 3) === 0 || (u & 3) === 3)) add(kept, u >> 2, v >> 2, x);
    }
  }
  const keep = trace(kept);
  const target = bell['Φ+'] as number[];
  const like = target.reduce((t, x, i) => t + target.reduce((s, y, j) => s + x * y * at(kept, i, j), 0), 0) / keep;
  return { keep, like };
}

export const verification: Verification = {
  lesson: 'physics.quantum-information.entanglement-entropy',
  notes: {
    p1: '（1）四格各记 0、1、2 个，|11⟩|11⟩ 写成 9×9 的系数表求部分迹。（2）（3）把题面的状态写成 5×5 的系数表，对右边求部分迹，数值求本征值。另由四个玻色子全在同一个单粒子状态里、每个落在左边的机会是一半，重新乘出五个系数，和题面一致。',
    p2: '纯态的四样照甲、乙的分法求约化密度算符，不是 0 的本征值多于一个才有货：给得出一套做法（投到前两根施密特轴再配匀，机会大于 0），只有一个本征值就是直积态，永远造不出。硬币那一样照定义就是可分的，部分转置也没有负数。',
    p3: '（1）把长的一项乘上 t 磨到和短的一样，直接加长度的平方，再乘 100。（2）（3）用大整数算组合数，找不超过它的最大的 2 的幂；从 0 起逐个试 k。甲的平均另用二项分布逐项相加核过。表里的十二个组合数、十二个累计的机会，解答里的 0.46、1.4%、42.7 和两个标准差，也逐个核过。',
    p4: '两对的 16×16 密度矩阵，逐格做两个受控非门，投到读数相同的两支，再对第二对求部分迹，直接读机会和像的程度。另用「四种贝尔态配四种，逐格数」的账核对。（3）照题面掺 Ψ-。（4）全是 Φ-，另把每个量子比特各作用一次 H，核对回到 0.9。',
  },
  compute() {
    // ---------- p1 ----------
    const amp = [1 / 4, 1 / 2, Math.sqrt(6) / 4, 1 / 2, 1 / 4];
    const psi = Array.from({ length: 25 }, (_, i) => (Math.floor(i / 5) + (i % 5) === 4 ? (amp[Math.floor(i / 5)] as number) : 0));
    amp.forEach((x, k) => agree(x * x, Number(choose(4, k)) / 16, 'p1：四个玻色子都在同一个对半分的状态里'));
    const left = reduced(psi, 5);
    agree(trace(left), 1, 'p1：归一');
    const pinned = Array.from({ length: 81 }, (_, i) => (i === (1 * 3 + 1) * 9 + (1 * 3 + 1) ? 1 : 0));
    // 真的抛四枚硬币：五种情形掺在一起，整体的纯度和一半的一样（题末不判分的一问）
    const tossed = mixed(amp.map((x, k) => ({ p: x * x, psi: Array.from({ length: 25 }, (_, i) => (i === k * 5 + 4 - k ? 1 : 0)) })));
    agree(purity(tossed), purity(left), 'p1：抛硬币时整体也一样乱');
    const p1 = [purity(reduced(pinned, 9)), purity(left), bits(eigenvalues(left))];

    // ---------- p2 ----------
    const s50 = Math.sqrt(50);
    const goods: Record<string, { psi: number[]; da: number }> = {
      A: { psi: [1 / s50, 3 / s50, 2 / s50, 6 / s50], da: 2 },
      B: { psi: [Math.sqrt(0.999999), 0, 0, Math.sqrt(0.000001)], da: 2 },
      D: { psi: [h, 0, 0, 0, 0, 0, h, 0], da: 4 },
      E: { psi: [h, 0, 0, 0, 0, 0, 0, h], da: 4 },
    };
    const hasStock = (name: string): boolean => {
      const { psi: state, da } = goods[name] as { psi: number[]; da: number };
      const values = eigenvalues(reduced(state, da));
      agree(values.reduce((t, x) => t + x, 0), 1, `p2 ${name}：归一`);
      return (values[1] as number) > 1e-12;
    };
    const coin = mixed([{ p: 0.5, psi: [1, 0, 0, 0] }, { p: 0.5, psi: [0, 0, 0, 1] }]);
    check(Math.min(...eigenvalues(flipB(coin))) > -1e-12, 'p2 C：部分转置没有负数');
    check(Math.min(...eigenvalues(flipB(mixed([{ p: 1, psi: bell['Φ+'] as number[] }])))) < -0.49, 'p2：同一把尺子查得出贝尔态');
    const p2 = chosen([hasStock('A'), hasStock('B'), false, hasStock('D'), hasStock('E')]);

    // ---------- p3 ----------
    const n = 100;
    const small = 0.1; // 次品里小的那一项
    const filter = (big: number, small: number): number => {
      const t = Math.sqrt(small / big);
      const [x, y] = [Math.sqrt(big) * t, Math.sqrt(small)];
      agree(x, y, 'p3：磨过以后两项一样长');
      return x * x + y * y;
    };
    const one = n * filter(1 - small, small);
    const pairs = (k: number): number => {
      let m = 0;
      while (1n << BigInt(m + 1) <= choose(n, k)) m++;
      return m;
    };
    const chance = (k: number): number => 2 ** (log2C(n, k) + k * Math.log2(small) + (n - k) * Math.log2(1 - small));
    const likely = Array.from({ length: n + 1 }, (_, k) => k).reduce((a, k) => (chance(k) > chance(a) ? k : a), 0);
    check(likely === 10, 'p3：最可能读到 10');
    let least = 0;
    while (pairs(least) < Math.round(one)) least++;
    const singly = Array.from({ length: n + 1 }, (_, k) => k * 2 ** (log2C(n, k) + k * Math.log2(2 * small) + (n - k) * Math.log2(1 - 2 * small)));
    agree(singly.reduce((t, x) => t + x, 0), one, 'p3：甲的平均，照二项分布逐项加');
    const table: [number, number, string][] = [
      [1, 100, '0.0003'], [2, 4950, '0.0019'], [3, 1.62e5, '0.0078'], [4, 3.92e6, '0.024'], [5, 7.53e7, '0.058'], [6, 1.19e9, '0.117'],
      [7, 1.6e10, '0.206'], [8, 1.86e11, '0.321'], [9, 1.9e12, '0.451'], [10, 1.73e13, '0.583'], [11, 1.42e14, '0.703'], [12, 1.05e15, '0.802'],
    ];
    for (const [k, x, less] of table) {
      if (k === 2) check(Number(choose(n, k)) === x, 'p3：表里 k=2');
      else check(Number(choose(n, k)).toPrecision(3) === x.toPrecision(3), `p3：表里 k=${k}`);
      const upTo = Array.from({ length: k + 1 }, (_, m) => chance(m)).reduce((t, y) => t + y, 0);
      check(upTo.toFixed((less.split('.')[1] as string).length) === less, `p3：表里读到 ${k} 个或更少的机会`);
    }
    // 表里的三位有效数字够不够定出答案
    check(Math.floor(Math.log2(1.73e13)) === pairs(likely) && 3.92e6 > 2 ** 20 && 1.62e5 < 2 ** 20, 'p3：照表里的数也得同样的整数');
    // 读得太多也会输，机会可以不计
    let most = n;
    while (pairs(most) < Math.round(one)) most--;
    check(most === 96 && Array.from({ length: n - most }, (_, m) => chance(most + 1 + m)).reduce((t, y) => t + y, 0) < 1e-80, 'p3：高的一头可以不计');
    // 解答里顺带说的两个机会：甲自己不到 20 对，两人真的比一回时乙少于甲
    const single = (j: number): number => 2 ** (log2C(n, j) + j * Math.log2(2 * small) + (n - j) * Math.log2(1 - 2 * small));
    const below = (m: number): number => Array.from({ length: m }, (_, j) => single(j)).reduce((t, y) => t + y, 0);
    check(below(Math.round(one)).toFixed(2) === '0.46', 'p3：甲自己不到平均数的机会');
    check((1 - below(Math.round(one) + 1)).toFixed(2) === '0.44', 'p3：甲多过平均数的机会，和不到的差不多');
    check(Math.log2(Number(choose(n, likely))).toFixed(2) === '43.98' && Math.log2(1.73e13).toFixed(2) === '43.98', 'p3：读到 10 时的对数');
    const behind = Array.from({ length: n + 1 }, (_, k) => chance(k) * (1 - below(pairs(k) + 1))).reduce((t, y) => t + y, 0);
    check(behind.toFixed(3) === '0.014', 'p3：真的比一回，乙少于甲的机会');
    // 解答末尾说的上下摆动：两人换到的对数，平均和标准差
    const spread = (got: (i: number) => number, p: (i: number) => number): { mean: number; sd: number } => {
      const all = Array.from({ length: n + 1 }, (_, i) => i);
      const mean = all.reduce((t, i) => t + got(i) * p(i), 0);
      return { mean, sd: Math.sqrt(all.reduce((t, i) => t + (got(i) - mean) ** 2 * p(i), 0)) };
    };
    agree(spread((j) => j, single).sd, 4, 'p3：甲的标准差');
    const swing = spread(pairs, chance);
    check(swing.mean.toFixed(1) === '42.7' && swing.sd.toFixed(0) === '9', 'p3：乙的平均和标准差');
    const p3 = [Math.round(one), pairs(likely), least];

    // ---------- p4 ----------
    const mixedAll = repair({ 'Φ+': 0.75, 'Φ-': 1 / 12, 'Ψ+': 1 / 12, 'Ψ-': 1 / 12 });
    const oneKind = repair({ 'Φ+': 0.75, 'Ψ-': 0.25 });
    const signOnly = repair({ 'Φ+': 0.75, 'Φ-': 0.25 });
    const f = 0.75;
    const g = (1 - f) / 3;
    agree(mixedAll.keep, (f + g) ** 2 + (2 * g) ** 2, 'p4：数贝尔态的账');
    agree(mixedAll.like, (f * f + g * g) / mixedAll.keep, 'p4：数贝尔态的账');
    agree(repair({ 'Φ+': 1 }).like, 1, 'p4：好的配好的，还是好的');
    agree(repair({ 'Φ+': 0.75, 'Ψ+': 0.25 }).like, oneKind.like, 'p4（3）：换成全错成 Ψ+，结果一样');
    agree(signOnly.keep, 1, 'p4（4）：次次都留下');
    agree(signOnly.like, 0.75 ** 2 + 0.25 ** 2, 'p4（4）：数符号的账');
    // 每个量子比特各做一次 H：Φ+ 不变，Φ- 变成 Ψ+
    const hadamard = (psi: number[]): number[] =>
      psi.map((_, i) => psi.reduce((t, y, k) => t + (y * ((((i & k) >> 1) ^ (i & k & 1)) === 1 ? -1 : 1)) / 2, 0));
    const same = (x: number[], y: number[]): boolean => x.every((v, i) => Math.abs(v - (y[i] as number)) < 1e-12);
    check(same(hadamard(bell['Φ+'] as number[]), bell['Φ+'] as number[]) && same(hadamard(bell['Φ-'] as number[]), bell['Ψ+'] as number[]), 'p4（4）：先做 H 救得回来');
    agree(repair({ 'Φ+': 0.77, 'Ψ-': 0.23 }).like, 0.77 ** 2 / (0.77 ** 2 + 0.23 ** 2), 'p4（3）：0.77 给出约 0.918');
    const p4 = [mixedAll.keep, mixedAll.like, oneKind.like, signOnly.like];

    for (const x of [...p1, ...p4]) check(Math.abs(Number(x.toFixed(3)) - x) <= 0.0005, 'p1、p4：取三位小数不会判错');
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
