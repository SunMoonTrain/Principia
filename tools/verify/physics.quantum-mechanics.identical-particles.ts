// 独立验算 physics.quantum-mechanics.identical-particles 的 p1–p4（简单题、中等题）。
// 不用讲解里「每级放几个」「1/4∓S²」「(I+1)/I」这些式子：
// p1 由质子、中子、电子的个数判奇偶，再把 8 个原子在「能级×核自旋」格子里的放法逐个列出来，取总能量最小的；
// p2 A 把四个自旋基矢各配上同一个空间状态，投影到对换变号的部分，看剩下的自旋沿 x 轴读到 ħ 的概率；
//    C、D 写成张量积的分量表，逐个对换去查变不变号，行列式按六种排列展开；E 由四份二维的对称子空间的维数数出来；
// p3 在 (x₁,x₂) 的格点上对 |Ψ|² 作二重积分，Ψ 照对称、反对称直接写；
// p4 造出「对换两个核自旋」的矩阵，由迹数出对称、反对称两部分的维数，I 从 1/2 试到 6。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.identical-particles.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

const isFermion = (...counts: number[]): boolean => counts.reduce((s, n) => s + n, 0) % 2 === 1;

/** n 个同种费米子在各格里（每格至多一个）的最低总能量；格子的能量由 levels 给出。逐个子集枚举。 */
function lowestFermi(levels: number[], n: number): number {
  let best = Infinity;
  const go = (from: number, left: number, sum: number): void => {
    if (left === 0) {
      best = Math.min(best, sum);
      return;
    }
    for (let i = from; i <= levels.length - left; i++) go(i + 1, left - 1, sum + levels[i]!);
  };
  go(0, n, 0);
  return best;
}

// ---------- 三份三维状态的张量积，分量按 9i+3j+k 排 ----------
type Vec = number[];
const at = (i: number, j: number, k: number): number => 9 * i + 3 * j + k;
const prod = (u: Vec, v: Vec, w: Vec): Vec => u.flatMap((x) => v.flatMap((y) => w.map((z) => x * y * z)));
const add = (a: Vec, b: Vec, q = 1): Vec => a.map((x, i) => x + q * b[i]!);
const norm = (a: Vec): number => Math.sqrt(a.reduce((s, x) => s + x * x, 0));
const PERMS: [number, number, number, number][] = [
  [0, 1, 2, 1], [1, 2, 0, 1], [2, 0, 1, 1], [1, 0, 2, -1], [0, 2, 1, -1], [2, 1, 0, -1],
];
/** 1/√6 det：第几列放哪个单粒子状态，系数固定。 */
const slater = (s: [Vec, Vec, Vec]): Vec =>
  PERMS.reduce<Vec>((out, [a, b, c, sg]) => add(out, prod(s[a]!, s[b]!, s[c]!), sg / Math.sqrt(6)), new Array<number>(27).fill(0));
const swap12 = (v: Vec): Vec => v.map((_, n) => v[at(Math.floor(n / 3) % 3, Math.floor(n / 9), n % 3)]!);

/** 对换两个 n 维系统的矩阵：|a,b⟩→|b,a⟩。返回 +1、−1 两部分的维数（由 P²=1 和迹定出）。 */
function swapDims(n: number): { sym: number; anti: number } {
  const N = n * n;
  const to = Array.from({ length: N }, (_, i) => (i % n) * n + Math.floor(i / n));
  check(to.every((t, i) => to[t] === i), '对换两次复原');
  const trace = to.filter((t, i) => t === i).length;
  return { sym: (N + trace) / 2, anti: (N - trace) / 2 };
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.identical-particles',
  notes: {
    p1: '70+103+70=243 是奇数，费米子。4 级、每级 6 种核自旋，24 个格子里逐个枚举，最低 14。全放最低一级的 8、每级两个的 60、每级一个的 204、每级五个的 17 都判错。',
    p2: 'A 同一个空间状态里只剩单态，沿 x 轴读到 ±ħ 的概率都是 0（拿 |1,0⟩ 对照是 1/2）；B 124 是偶数，玻色子；C 对换位置连自旋得 +1，不许；D 行列式按六项展开，改列以后分量全同；E 4 份二维、24 种排列，对称子空间维数是 5。',
    p3: '二重积分得 0.0699、0.430（交叠 4/(3π)）。填 0.0699、0.430 判对；两个都填 0.25、次序填反、把概率写成 1/4∓S 都判错。',
    p4: 'I 从 1/2 到 6 逐个造对换矩阵，只有 I=3/2 是 10 比 6。次序填反或把 6 当对称的都判错。',
  },
  compute() {
    // ---------- p1 ----------
    check(isFermion(70, 103, 70), 'p1：镱-173 原子是费米子');
    const cells: number[] = [];
    for (let n = 1; n <= 4; n++) for (let m = 0; m < 6; m++) cells.push(n * n);
    const e1 = lowestFermi(cells, 8);
    const twoEach: number[] = [];
    for (let n = 1; n <= 8; n++) twoEach.push(n * n, n * n);
    const oneEach = Array.from({ length: 8 }, (_, i) => (i + 1) ** 2);
    const wrong1 = [8, lowestFermi(twoEach, 8), lowestFermi(oneEach, 8), lowestFermi(cells.filter((_, i) => i % 6 < 5), 8)];
    check(!wrong1.includes(e1), 'p1：常见错答案（全放最低一级、每级两个、每级一个、每级五个）都不等于标准答案');

    // ---------- p2 ----------
    // A：空间部分 ψ(p1)ψ(p2)，ψ=(0.6, 0.8)；自旋取四个基矢（下标 2·s1+s2，0 是朝上），整个投影到「位置连自旋对换变号」的部分
    const orb = [0.6, 0.8];
    const allowed: number[][] = [];
    for (let k = 0; k < 4; k++) {
      const full = (p1: number, s1: number, p2: number, s2: number): number => orb[p1]! * orb[p2]! * (2 * s1 + s2 === k ? 1 : 0);
      // 投影以后，和空间部分作内积，留下自旋的四个分量
      const chi = [0, 0, 0, 0];
      for (let p1 = 0; p1 < 2; p1++) for (let s1 = 0; s1 < 2; s1++) for (let p2 = 0; p2 < 2; p2++) for (let s2 = 0; s2 < 2; s2++)
        chi[2 * s1 + s2]! += orb[p1]! * orb[p2]! * 0.5 * (full(p1, s1, p2, s2) - full(p2, s2, p1, s1));
      const len = norm(chi);
      if (len > 1e-12) allowed.push(chi.map((x) => x / len));
    }
    check(allowed.length === 2 && allowed.every((v) => Math.abs(Math.abs(v[1]! - v[2]!) - Math.SQRT2) < 1e-12), 'p2 A：剩下的只有单态');
    // 沿 x 轴总自旋读到 ±ħ，只有两个都朝 +x 或都朝 −x，分量是 1/2·(1, ±1, ±1, 1)
    const probX = (chi: number[], sg: number): number => (0.5 * (chi[0]! + sg * chi[1]! + sg * chi[2]! + chi[3]!)) ** 2;
    check(Math.abs(probX([0, Math.SQRT1_2, Math.SQRT1_2, 0], 1) - 0.5) < 1e-12, 'p2 A：对照，|1,0⟩ 沿 x 轴有一半机会读到 ħ');
    check(allowed.every((v) => probX(v, -1) < 1e-12), 'p2 A：−ħ 也读不到');
    const A = allowed.some((v) => probX(v, 1) > 1e-12);
    const B = isFermion(37, 50, 37);
    // C：两个粒子的「位置×自旋」分量，位置 a,b（0,1），自旋 ↑,↓（0,1）
    const psi = new Map<string, number>();
    const key = (p1: number, s1: number, p2: number, s2: number): string => [p1, s1, p2, s2].join();
    psi.set(key(0, 0, 1, 0), Math.SQRT1_2);
    psi.set(key(1, 0, 0, 0), Math.SQRT1_2);
    let C = true;
    for (let p1 = 0; p1 < 2; p1++) for (let s1 = 0; s1 < 2; s1++) for (let p2 = 0; p2 < 2; p2++) for (let s2 = 0; s2 < 2; s2++) {
      const [x, y] = [psi.get(key(p1, s1, p2, s2)) ?? 0, psi.get(key(p2, s2, p1, s1)) ?? 0];
      if (Math.abs(x + y) > 1e-12) C = false;
    }
    // D：ψ_a、ψ_b、ψ_c 取三维空间里一组任意转过的正交基
    const [t, u] = [0.7, 1.1];
    const a: Vec = [Math.cos(t), Math.sin(t), 0];
    const b: Vec = [-Math.sin(t) * Math.cos(u), Math.cos(t) * Math.cos(u), Math.sin(u)];
    const c: Vec = [Math.sin(t) * Math.sin(u), -Math.cos(t) * Math.sin(u), Math.cos(u)];
    const S0 = slater([a, b, c]);
    check(Math.abs(norm(S0) - 1) < 1e-12 && norm(add(S0, swap12(S0))) < 1e-12, 'p2 D：行列式归一化、对换变号');
    const D = norm(add(S0, slater([a, b, add(c, a, 2)]), -1)) < 1e-12;
    // E：四份二维，对称子空间的维数＝投影算符的迹＝24 种排列的迹的平均
    const perms4: number[][] = [];
    for (let n = 0; n < 256; n++) {
      const q = [n >> 6, (n >> 4) & 3, (n >> 2) & 3, n & 3];
      if (new Set(q).size === 4) perms4.push(q);
    }
    check(perms4.length === 24, 'p2 E：四个编号有 24 种排列');
    let tr = 0;
    for (const q of perms4)
      for (let i = 0; i < 16; i++) {
        const w = [i >> 3, (i >> 2) & 1, (i >> 1) & 1, i & 1];
        if (q.every((to, from) => w[to] === w[from])) tr++;
      }
    const E = tr / perms4.length === 5;

    // ---------- p3 ----------
    check(isFermion(3, 3, 3) && !isFermion(3, 4, 3), 'p3：锂-6 费米子，锂-7 玻色子');
    const f = (n: number, x: number): number => Math.SQRT2 * Math.sin(n * Math.PI * x); // a=1
    const both = (sign: number, hi: number): number => {
      const M = 1200;
      const h = hi / M;
      let sum = 0;
      for (let i = 0; i < M; i++)
        for (let j = 0; j < M; j++) {
          const [x, y] = [(i + 0.5) * h, (j + 0.5) * h];
          sum += ((f(1, x) * f(2, y) + sign * f(2, x) * f(1, y)) * Math.SQRT1_2) ** 2;
        }
      return sum * h * h;
    };
    check(Math.abs(both(-1, 1) - 1) < 1e-9 && Math.abs(both(1, 1) - 1) < 1e-9, 'p3：归一化');
    const s = 4 / (3 * Math.PI);
    const [li6, li7] = [0.25 - s * s, 0.25 + s * s];
    check(Math.abs(both(-1, 0.5) - li6) < 2e-7 && Math.abs(both(1, 0.5) - li7) < 2e-7, 'p3：格点积分和手算的闭式一致');

    // ---------- p4 ----------
    const fits: number[] = [];
    for (let twoI = 1; twoI <= 12; twoI++) {
      const d = swapDims(twoI + 1);
      if (Math.abs(d.sym * 3 - d.anti * 5) < 1e-9) fits.push(twoI / 2);
    }
    check(fits.length === 1, 'p4：只有一个 I 合得上');
    const I = fits[0]!;
    const sym = swapDims(2 * I + 1).sym;

    // 题面的位数填进去判对，常见错法判错
    const ok = (x: number, v: number, abs = 1e-9, rel = 1e-3): boolean => Math.abs(x - v) <= Math.max(abs, rel * Math.abs(v));
    check(ok(0.0699, li6, 5e-4, 1e-3) && ok(0.43, li7, 5e-4, 1e-3), 'p3：照三位有效数字填');
    check(![0.25, li7, 0.25 - s, 0.125].some((x) => ok(x, li6, 5e-4, 5e-3)), 'p3：常见的错判错');

    return {
      p1: { type: 'number', value: e1 },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'tuple', value: [li6, li7] },
      p4: { type: 'tuple', value: [I, sym] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
