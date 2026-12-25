// 独立验算 physics.quantum-mechanics.second-quantization 的 p1–p4（简单题、中等题）。
// 费米子的算符不用讲解的符号公式，用「逐个对换、数换了几次」的办法作用在占据表上；玻色子的机会不用算符，
// 直接在「1 号、2 号……」的张量积里对称化、再逐个分量取模平方。
// p1 把一圈 101 个原子的占据表逐项踢一遍，数没有变成 0 的项；另用集合的差再数一次；
// p2 四个费米子状态的 16 维矩阵，查对易、平方、本征多项式；玻色子的 C 用两个粒子的对称张量，D 在截断的矩阵里查残差；
// p3 每个 n 逐步作用算符、记下长度的平方，对 n 直接求和到 400；再用题给的三个和核对；
// p4 三个光子编号，27 个张量分量对称化以后逐个取模平方；另把三个产生算符的乘积展开成多项式再算一遍。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.second-quantization.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Mat = number[][];

const mul = (a: Mat, b: Mat): Mat => a.map((r) => b[0]!.map((_v, j) => r.reduce((s, x, k) => s + x * b[k]![j]!, 0)));
const add = (a: Mat, b: Mat, k = 1): Mat => a.map((r, i) => r.map((x, j) => x + k * b[i]![j]!));
const transpose = (a: Mat): Mat => a[0]!.map((_v, j) => a.map((r) => r[j]!));
const size = (a: Mat): number => Math.max(...a.flat().map(Math.abs));

// ---------- 费米子：状态写成编号的列表，算符逐个对换到排好的位置 ----------
type Ket = { sign: number; list: number[] } | null;

/** 在列表最前面加上 k，再一步步换到从小到大的位置，每换一次变号。已经有 k 时得 0。 */
function create(k: number, s: Ket): Ket {
  if (s === null || s.list.includes(k)) return null;
  const list = [k, ...s.list];
  let sign = s.sign;
  for (let i = 0; i + 1 < list.length && list[i]! > list[i + 1]!; i++) {
    [list[i], list[i + 1]] = [list[i + 1]!, list[i]!];
    sign = -sign;
  }
  return { sign, list };
}

/** 把 k 一步步换到最前面再拿掉。没有 k 时得 0。 */
function remove(k: number, s: Ket): Ket {
  if (s === null || !s.list.includes(k)) return null;
  const list = [...s.list];
  let sign = s.sign;
  for (let i = list.indexOf(k); i > 0; i--) {
    [list[i], list[i - 1]] = [list[i - 1]!, list[i]!];
    sign = -sign;
  }
  return { sign, list: list.slice(1) };
}

const LEVELS = 4;
const states = Array.from({ length: 1 << LEVELS }, (_v, b) => Array.from({ length: LEVELS }, (_w, i) => i).filter((i) => b & (1 << i)));
const indexOf = (list: number[]): number => list.reduce((b, i) => b | (1 << i), 0);

/** 降算符 c_k 的 16 维矩阵。 */
function lower(k: number): Mat {
  const m = states.map(() => states.map(() => 0));
  states.forEach((list, j) => {
    const r = remove(k, { sign: 1, list });
    if (r) m[indexOf(r.list)]![j] = r.sign;
  });
  return m;
}

/** 本征多项式的系数（法捷耶夫-勒维耶递推），用来比两个矩阵的本征值，不必先求出来。 */
function charPoly(a: Mat): number[] {
  const n = a.length;
  const c = [1];
  let m: Mat = a.map((r, i) => r.map((_v, j) => (i === j ? 1 : 0)));
  for (let k = 1; k <= n; k++) {
    const am = mul(a, m);
    const t = -am.reduce((s, r, i) => s + r[i]!, 0) / k;
    c.push(t);
    m = am.map((r, i) => r.map((v, j) => v + (i === j ? t : 0)));
  }
  return c;
}

// ---------- 复数 ----------
type C = [number, number];
const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cadd = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const abs2 = (a: C): number => a[0] * a[0] + a[1] * a[1];

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.second-quantization',
  notes: {
    p1: '逐个踢，只有编号 48、49、50 的三个落到海外面，填 3；整圈 101 个里别的 98 个落点都有人。数成移动后多出来的编号也是 3。',
    p2: 'A 16 维矩阵里对易子为 0、平方为 0（对）；B ĉ₁ĉ₂ + ĉ₂ĉ₁ = 0，可是 n̂₁n̂₂ − n̂₂n̂₁ = 0，反对易子不是 0（错）；C 两个粒子的对称张量投影到 (|1⟩+|2⟩)/√2，个数是 0、1、2 的机会依次是 1/2、0、1/2（对）；D n = 0–8，g 取 0.1、1、−3，ε 取 0、1、−2，Ĥ|n⟩ 减去它沿 |n⟩ 的部分都不是 0（对）；E 换三种次序，矩阵元有变号的，本征多项式不变（错）。',
    p3: '直接求和到 n = 400：2、13/3、10/3，三位有效数字填 2.00、4.33、3.33。常见错：以为取走一个就少一个，填 0、1、1；忘了筛选只按 |n⟩ 改个数，都在容差以外；（2）（3）填反也判错。',
    p4: '张量积里对称化、27 个分量取模平方：1/3、2/3、0。展开产生算符的乘积得同样三个数。各走各的小球是 2/9、1/9、2/3。',
  },
  compute() {
    // ---------- p1 ----------
    const sea = Array.from({ length: 101 }, (_v, i) => i - 50);
    const kicked = sea.filter((k) => create(k + 3, remove(k, { sign: 1, list: sea })) !== null);
    const p1 = kicked.length;
    agree(p1, sea.map((k) => k + 3).filter((k) => !sea.includes(k)).length, 'p1 两种数法');
    check(kicked.join() === '48,49,50', 'p1 接得住的是编号最大的三个');

    // ---------- p2 ----------
    const c = [0, 1, 2, 3].map(lower);
    const cd = c.map(transpose);
    const pair12 = mul(cd[0]!, cd[1]!);
    const pair34 = mul(cd[2]!, cd[3]!);
    const optA = size(add(mul(pair12, pair34), mul(pair34, pair12), -1)) === 0 && size(mul(pair12, pair12)) === 0 && size(mul(pair34, pair34)) === 0;
    check(size(add(mul(c[0]!, c[1]!), mul(c[1]!, c[0]!))) === 0, 'p2 B：两个湮灭算符确实反对易');
    const n = c.map((m, i) => mul(cd[i]!, m));
    const optB = size(add(mul(n[0]!, n[1]!), mul(n[1]!, n[0]!))) === 0;
    check(size(add(mul(n[0]!, n[1]!), mul(n[1]!, n[0]!), -1)) === 0, 'p2 B：两个占据数算符对易');

    // C：对称张量 (|1⟩|2⟩+|2⟩|1⟩)/√2，逐个粒子问在不在 (|1⟩+|2⟩)/√2 里
    const h = Math.SQRT1_2;
    const psi = [[0, h], [h, 0]];
    const plusMinus = [[h, h], [h, -h]]; // 第 0 行是 +，第 1 行是 −
    const chance = [0, 0, 0];
    for (const a of [0, 1]) {
      for (const b of [0, 1]) {
        let amp = 0;
        for (const i of [0, 1]) for (const j of [0, 1]) amp += plusMinus[a]![i]! * plusMinus[b]![j]! * psi[i]![j]!;
        const count = Number(a === 0) + Number(b === 0);
        chance[count] = chance[count]! + amp * amp;
      }
    }
    agree(chance[0]! + chance[2]!, 1, 'p2 C：只会读到 0 个或 2 个');
    const optC = chance[1]! < 1e-12;

    // D：个数确定的状态作用以后，减去沿自己的部分，还剩多长
    const N = 12;
    const residual = (eps: number, g: number, k: number): number => {
      const out = new Array<number>(N).fill(0);
      out[k] = eps * k;
      out[k + 1] = g * Math.sqrt(k + 1);
      if (k > 0) out[k - 1] = g * Math.sqrt(k);
      return Math.hypot(...out.map((v, i) => (i === k ? 0 : v)));
    };
    const optD = [0.1, 1, -3].every((g) => [0, 1, -2].every((e) => [0, 1, 2, 3, 4, 5, 6, 7, 8].every((k) => residual(e, g, k) > 1e-6)));

    // E：同一个 h_ij（实对称），单粒子状态换一种次序编号
    const hop = [[0.3, 1.1, -0.4, 0.7], [1.1, -0.8, 0.9, 0.2], [-0.4, 0.9, 1.5, -1.3], [0.7, 0.2, -1.3, 0.6]];
    const many = (order: number[]): Mat => {
      let m = states.map(() => states.map(() => 0));
      for (let i = 0; i < LEVELS; i++) for (let j = 0; j < LEVELS; j++) m = add(m, mul(cd[order[i]!]!, c[order[j]!]!), hop[i]![j]!);
      return m;
    };
    const base = charPoly(many([0, 1, 2, 3]));
    const optE = [[1, 0, 2, 3], [3, 1, 0, 2], [2, 3, 1, 0]].some((o) => charPoly(many(o)).some((v, i) => Math.abs(v - base[i]!) > 1e-7 * (1 + Math.abs(base[i]!))));
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    type Op = 'take' | 'add';
    const act = (ops: Op[], k: number): { left: number; weight: number } => {
      let [left, amp] = [k, 1];
      for (const op of ops) {
        amp *= Math.sqrt(op === 'take' ? left : left + 1);
        left += op === 'take' ? -1 : 1;
        if (amp === 0) return { left: 0, weight: 0 };
      }
      return { left, weight: amp * amp };
    };
    const mean = (ops: Op[]): number => {
      let [top, bottom] = [0, 0];
      for (let k = 0; k <= 400; k++) {
        const { left, weight } = act(ops, k);
        top += left * weight * 2 ** -(k + 1);
        bottom += weight * 2 ** -(k + 1);
      }
      return top / bottom;
    };
    const p3 = [mean(['take']), mean(['take', 'add']), mean(['add', 'take'])];
    agree(p3[0]!, (3 - 1) / 1, 'p3（1）用题给的三个和');
    agree(p3[1]!, 13 / 3, 'p3（2）用题给的三个和');
    agree(p3[2]!, (13 + 2 * 3 + 1) / (3 + 2 * 1 + 1), 'p3（3）用题给的三个和');

    // ---------- p4 ----------
    const u = (j: number, k: number): C => {
      const t = (2 * Math.PI * j * k) / 3;
      return [Math.cos(t) / Math.sqrt(3), Math.sin(t) / Math.sqrt(3)];
    };
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    const p4 = [0, 0, 0];
    const poly = new Map<string, C>();
    for (let a = 0; a < 3; a++) {
      for (let b = 0; b < 3; b++) {
        for (let d = 0; d < 3; d++) {
          let amp: C = [0, 0];
          for (const p of perms) amp = cadd(amp, cmul(cmul(u(p[0]!, a), u(p[1]!, b)), u(p[2]!, d)));
          const w = abs2(amp) / 6;
          const kinds = new Set([a, b, d]).size;
          const slot = kinds === 3 ? 0 : kinds === 1 ? 1 : 2;
          p4[slot] = p4[slot]! + w;
          // 展开 (Σ u_{0a}â†_a)(Σ u_{1b}â†_b)(Σ u_{2d}â†_d)
          const key = [a, b, d].sort((x, y) => x - y).join('');
          poly.set(key, cadd(poly.get(key) ?? [0, 0], cmul(cmul(u(0, a), u(1, b)), u(2, d))));
        }
      }
    }
    const again = [0, 0, 0];
    for (const [key, amp] of poly) {
      const counts = [0, 1, 2].map((k) => [...key].filter((s) => Number(s) === k).length);
      const fact = counts.reduce((s, k) => s * [1, 1, 2, 6][k]!, 1);
      const slot = Math.max(...counts) === 1 ? 0 : Math.max(...counts) === 3 ? 1 : 2;
      again[slot] = again[slot]! + abs2(amp) * fact;
    }
    p4.forEach((v, i) => check(Math.abs(v - again[i]!) < 1e-12, `p4 第 ${i + 1} 个数两种算法一致`));
    agree(p4[0]! + p4[1]! + p4[2]!, 1, 'p4 三个机会合起来是 1');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
