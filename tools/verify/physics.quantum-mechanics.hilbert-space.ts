// 独立验算 physics.quantum-mechanics.hilbert-space 的 p1–p4（简单题、中等题）。
// 不用讲解里「分量的共轭乘分量再相加」「c_n = ⟨e_n|ψ⟩ 的现成积分」这些式子：
// p1 只用长度，由极化恒等式 ⟨u|v⟩ = ¼ Σ_k i^k‖v + i^k u‖² 得内积（对左边共轭线性、对右边线性的约定下成立，脚本里先核一遍约定）；
// p2 在 2 到 5 维里取随机的复矢量和随机的正交规范基，逐条找反例；
// p3 势阱的定态用打靶法积出来（ψ″ = −k²ψ，从左墙出发，调 k 使右墙上回到 0），再对常数波函数做辛普森积分，
//    另把前五个定态合成的函数和常数波函数的均方差算出来，核对「前五项之和 = 1 − 均方差」；
// p4 把 α、β 按 1° 全部扫一遍，再在圆上细扫，确认范围里没有别的（包括不是整数度的）解。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.hilbert-space.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const abs = (a: C): number => Math.hypot(a[0], a[1]);
const cis = (t: number): C => [Math.cos(t), Math.sin(t)];
const I: C = [0, 1];

const vadd = (u: C[], v: C[]): C[] => u.map((x, i) => add(x, v[i]!));
const vscale = (c: C, u: C[]): C[] => u.map((x) => mul(c, x));
const len2 = (u: C[]): number => u.reduce((s, x) => s + x[0] * x[0] + x[1] * x[1], 0);

/** 只用长度算 ⟨u|v⟩：¼ Σ_k i^k ‖v + i^k u‖²。 */
function inner(u: C[], v: C[]): C {
  let s: C = [0, 0];
  let ik: C = [1, 0];
  for (let k = 0; k < 4; k++) {
    s = add(s, vscale(ik, [[len2(vadd(v, vscale(ik, u))) / 4, 0]])[0]!);
    ik = mul(ik, I);
  }
  return s;
}

/** |u⟩⟨w| 的矩阵。 */
const outer = (u: C[], w: C[]): C[][] => u.map((x) => w.map((y) => mul(x, conj(y))));
const matmul = (A: C[][], B: C[][]): C[][] =>
  A.map((row) => B[0]!.map((_, j) => row.reduce<C>((s, x, k) => add(s, mul(x, B[k]![j]!)), [0, 0])));
const matdiff = (A: C[][], B: C[][]): number =>
  Math.max(...A.flatMap((row, i) => row.map((x, j) => abs(add(x, mul([-1, 0], B[i]![j]!))))));

let seed = 20261222;
const rnd = (): number => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return (2 * seed) / 2147483648 - 1;
};
const randomVec = (n: number): C[] => Array.from({ length: n }, () => [rnd(), rnd()] as C);

/** 随机的一组正交规范矢量（格拉姆-施密特）。 */
function randomBasis(n: number): C[][] {
  const out: C[][] = [];
  while (out.length < n) {
    let v = randomVec(n);
    for (let pass = 0; pass < 2; pass++) {
      for (const e of out) v = vadd(v, vscale(mul([-1, 0], inner(e, v)), e));
    }
    const l = Math.sqrt(len2(v));
    if (l > 1e-3) out.push(vscale([1 / l, 0], v));
  }
  return out;
}

// ---------- p3 用：打靶 ----------
const STEPS = 1200;

/** ψ″ = −k²ψ，ψ(0) = 0，ψ′(0) = 1，四阶龙格-库塔积到 x = 1。 */
function shoot(k: number): { psi: number[]; nodes: number } {
  const h = 1 / STEPS;
  let y = 0;
  let v = 1;
  const psi = [0];
  let nodes = 0;
  for (let i = 0; i < STEPS; i++) {
    const [y1, v1] = [v, -k * k * y];
    const [y2, v2] = [v + (h / 2) * v1, -k * k * (y + (h / 2) * y1)];
    const [y3, v3] = [v + (h / 2) * v2, -k * k * (y + (h / 2) * y2)];
    const [y4, v4] = [v + h * v3, -k * k * (y + h * y3)];
    const next = y + (h / 6) * (y1 + 2 * y2 + 2 * y3 + y4);
    v += (h / 6) * (v1 + 2 * v2 + 2 * v3 + v4);
    if (y !== 0 && next * y < 0) nodes++;
    y = next;
    psi.push(y);
  }
  return { psi, nodes };
}

function simpson(f: number[]): number {
  let sum = f[0]! + f[f.length - 1]!;
  for (let i = 1; i < f.length - 1; i++) sum += (i % 2 === 1 ? 4 : 2) * f[i]!;
  return sum / (3 * (f.length - 1));
}

/** 第 n 个定态，归一化；格点上的值。 */
function state(n: number): number[] {
  let lo = 0.1;
  let hi = 1;
  while (shoot(hi).nodes < n) hi *= 2;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (shoot(mid).nodes < n) lo = mid;
    else hi = mid;
  }
  const raw = shoot((lo + hi) / 2).psi;
  const norm = Math.sqrt(simpson(raw.map((y) => y * y)));
  return raw.map((y) => y / norm);
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.hilbert-space',
  notes: {
    p1: '只用长度的极化恒等式得 5 − 2i。忘了取共轭得 1 − 2i，共轭取在右边得 5 + 2i，都判错。',
    p2: '2 到 5 维各 40 组随机矢量：A 两个矢量差一个因子 i（对）；B 长度不等时 ⟨ψ+φ|ψ−φ⟩ = ‖ψ‖² − ‖φ‖² 不是 0（错）；C 矩阵一点没变（错）；D 用 n 个基矢全部正交这一条解出来只剩零矢量（对）；E 平方等于自己（对）。',
    p3: '打靶得到的定态和常数波函数积分，前五个分量的模平方是 0.8106、0、0.0901、0、0.0324，和 0.93306；又等于 1 减去前五项合成的函数和常数波函数的均方差。只算 n = 1 得 0.811，把「前五个」当成前五个不为 0 的得 0.960，都判错。',
    p4: '1° 一格全扫，只有 (120, 240)；0.05° 一格细扫，内积的模小于 0.002 的点全在它旁边 0.4° 以内。',
  },
  compute() {
    // ---------- 约定：对左边共轭线性、对右边线性 ----------
    {
      const u = randomVec(3);
      const v = randomVec(3);
      const c: C = [0.3, -1.1];
      check(abs(add(inner(u, vscale(c, v)), mul([-1, 0], mul(c, inner(u, v))))) < 1e-12, '约定：右边线性');
      check(abs(add(inner(vscale(c, u), v), mul([-1, 0], mul(conj(c), inner(u, v))))) < 1e-12, '约定：左边共轭线性');
    }

    // ---------- p1 ----------
    const p1raw = inner([[1, 2], [3, 0]], [[0, 1], [1, -1]]);
    const p1 = p1raw.map((x) => Math.round(x));
    check(Math.abs(p1raw[0] - p1[0]!) < 1e-12 && Math.abs(p1raw[1] - p1[1]!) < 1e-12, 'p1 是整数');

    // ---------- p2 ----------
    let [A, B, Cc, D, E] = [true, true, true, true, true];
    for (let n = 2; n <= 5; n++) {
      for (let t = 0; t < 40; t++) {
        const basis = randomBasis(n);
        const [a, b] = [basis[0]!, basis[1]!];
        // A：两个矢量成不成倍数——|⟨x|y⟩|² = ‖x‖²‖y‖² 才成倍数
        const x = vadd(a, vscale(I, b));
        const y = vadd(vscale(I, a), vscale([-1, 0], b));
        if (Math.abs(abs(inner(x, y)) ** 2 - len2(x) * len2(y)) > 1e-10) A = false;
        // B：长度任取的两个正交矢量
        const psi = vscale([rnd() * 2, rnd()], a);
        const phi = vscale([rnd(), rnd() * 2], b);
        if (abs(inner(vadd(psi, phi), vadd(psi, vscale([-1, 0], phi)))) > 1e-9) B = false;
        // C：|iu⟩⟨iu| 和 i|u⟩⟨u| 比
        const u = randomVec(n);
        const iu = vscale(I, u);
        const times = outer(u, u).map((row) => row.map((z) => mul(I, z)));
        if (matdiff(outer(iu, iu), times) > 1e-9) Cc = false;
        // D：从任意矢量里减去沿每个基矢的部分，剩下的就是「和每个基矢都正交」的矢量
        let r = randomVec(n);
        for (const e of basis) r = vadd(r, vscale(mul([-1, 0], inner(e, r)), e));
        if (len2(r) > 1e-18) D = false;
        // E
        const P = outer(a, a);
        if (matdiff(matmul(P, P), P) > 1e-10) E = false;
      }
    }
    const p2 = chosen([A, B, Cc, D, E]);

    // ---------- p3 ----------
    const flat = Array.from({ length: STEPS + 1 }, () => 1);
    const states = [1, 2, 3, 4, 5].map(state);
    const comps = states.map((s) => simpson(s.map((y, i) => y * flat[i]!)));
    const p3 = comps.reduce((s, c) => s + c * c, 0);
    const partial = flat.map((_, i) => states.reduce((s, st, n) => s + comps[n]! * st[i]!, 0));
    agree(1 - p3, simpson(flat.map((y, i) => (y - partial[i]!) ** 2)), 'p3：1 − Σ|c|² 就是均方差', 1e-6);
    // 照题面三位有效数字填进去判不判对，常见错答案判不判错，另在报告里对着容差核

    // ---------- p4 ----------
    const overlap = (al: number, be: number): number => {
      const s = 1 / Math.sqrt(3);
      const first: C[] = [[s, 0], [s, 0], [s, 0]];
      const second: C[] = [[s, 0], vscale(cis((al * Math.PI) / 180), [[s, 0]])[0]!, vscale(cis((be * Math.PI) / 180), [[s, 0]])[0]!];
      return abs(inner(first, second));
    };
    const hits: [number, number][] = [];
    for (let al = 1; al < 180; al++) for (let be = 0; be < 360; be++) if (overlap(al, be) < 1e-9) hits.push([al, be]);
    check(hits.length === 1, 'p4：1° 一格只有一组解');
    const p4 = hits[0]!;
    // 细扫：直接用三个单位复数之和，快一些
    for (let i = 1; i < 3600; i++) {
      const al = i * 0.05;
      const ca = cis((al * Math.PI) / 180);
      for (let j = 0; j < 7200; j++) {
        const be = j * 0.05;
        const t = (be * Math.PI) / 180;
        const m = Math.hypot(1 + ca[0] + Math.cos(t), ca[1] + Math.sin(t)) / 3;
        if (m < 0.002) check(Math.abs(al - p4[0]) < 0.4 && Math.abs(be - p4[1]) < 0.4, 'p4：细扫没有别的解');
      }
    }

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
