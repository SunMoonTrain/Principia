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
    p1: '把题面的状态写成 5×5 的系数表，对右边求部分迹，数值求本征值。另由四个玻色子全在同一个单粒子状态里、每个落在左边的机会是一半，重新乘出五个系数，和题面一致。',
    p2: '纯态的四样照甲、乙的分法求约化密度算符，不是 0 的本征值多于一个才有货：给得出一套做法（投到前两根施密特轴再配匀，机会大于 0），只有一个本征值就是直积态，永远造不出。硬币那一样照定义就是可分的，部分转置也没有负数。',
    p3: '（1）把长的一项乘上 t 磨到和短的一样，直接加长度的平方，再乘 100。（2）（3）用大整数算组合数，找不超过它的最大的 2 的幂；从 0 起逐个试 k。表里的八个数也逐个核过。',
    p4: '两对的 16×16 密度矩阵，逐格做两个受控非门，投到读数相同的两支，再对第二对求部分迹，直接读机会和像的程度。另用「四种贝尔态配四种，逐格数」的账核对。',
  },
  compute() {
    // ---------- p1 ----------
    const amp = [1 / 4, 1 / 2, Math.sqrt(6) / 4, 1 / 2, 1 / 4];
    const psi = Array.from({ length: 25 }, (_, i) => (Math.floor(i / 5) + (i % 5) === 4 ? (amp[Math.floor(i / 5)] as number) : 0));
    amp.forEach((x, k) => agree(x * x, Number(choose(4, k)) / 16, 'p1：四个玻色子都在同一个对半分的状态里'));
    const left = reduced(psi, 5);
    agree(trace(left), 1, 'p1：归一');
    const p1 = [purity(left), bits(eigenvalues(left))];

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
    const small = 0.2; // 次品里小的那一项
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
    check(likely === 20, 'p3：最可能读到 20');
    let least = 0;
    while (pairs(least) < Math.round(one)) least++;
    const table: [number, number][] = [[7, 1.6e10], [8, 1.86e11], [9, 1.9e12], [10, 1.73e13], [16, 1.35e18], [18, 3.07e19], [20, 5.36e20], [22, 7.33e21]];
    for (const [k, x] of table) check(Number(choose(n, k)).toPrecision(3) === x.toPrecision(3), `p3：表里 k=${k}`);
    // 表里的三位有效数字够不够定出答案
    check(Math.floor(Math.log2(5.36e20)) === pairs(20) && 1.9e12 > 2 ** 40 && 1.86e11 < 2 ** 40, 'p3：照表里的数也得同样的整数');
    const p3 = [Math.round(one), pairs(likely), least];

    // ---------- p4 ----------
    const mixedAll = repair({ 'Φ+': 0.75, 'Φ-': 1 / 12, 'Ψ+': 1 / 12, 'Ψ-': 1 / 12 });
    const oneKind = repair({ 'Φ+': 0.75, 'Ψ+': 0.25 });
    const f = 0.75;
    const g = (1 - f) / 3;
    agree(mixedAll.keep, (f + g) ** 2 + (2 * g) ** 2, 'p4：数贝尔态的账');
    agree(mixedAll.like, (f * f + g * g) / mixedAll.keep, 'p4：数贝尔态的账');
    agree(repair({ 'Φ+': 1 }).like, 1, 'p4：好的配好的，还是好的');
    agree(repair({ 'Φ+': 0.75, 'Ψ-': 0.25 }).like, oneKind.like, 'p4（3）：换成全错成 Ψ-，结果一样');
    check(repair({ 'Φ+': 0.75, 'Φ-': 0.25 }).like < 0.75, 'p4：全错成 Φ- 时，照这个做法反而更坏');
    const p4 = [mixedAll.keep, mixedAll.like, oneKind.like];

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
