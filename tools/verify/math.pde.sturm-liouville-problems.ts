// 独立验算 math.pde.sturm-liouville-problems 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.pde.sturm-liouville-problems.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { d1, d2, rk4Vec, simpson } from './math.ode._numeric.ts';

/** 一个斯图姆-刘维尔问题：−(p y′)′ + q y = λ w y，a ≤ x ≤ b；两端 A·y + B·y′ = 0。 */
interface Problem {
  p: (x: number) => number;
  q: (x: number) => number;
  w: (x: number) => number;
  a: number;
  b: number;
  /** 左端的 (A, B)：A y(a) + B y′(a) = 0。 */
  left: [number, number];
  /** 右端的 (A, B)：A y(b) + B y′(b) = 0。 */
  right: [number, number];
}

/**
 * 左端满足 A y + B y′ = 0 的初值 (y, v)，v = p y′：B ≠ 0 时取 y = 1、y′ = −A/B，B = 0 时取 y = 0、y′ = 1。
 */
function initial(P: Problem): [number, number] {
  const [A, B] = P.left;
  return B === 0 ? [0, P.p(P.a)] : [1, (-A / B) * P.p(P.a)];
}

/**
 * 打靶：把方程写成一阶方程组 y′ = v/p、v′ = (q − λw) y（v = p y′），不用展开 p 的导数；
 * 从左端满足边界条件的初值积到 b，返回 (y, v)。
 */
function shoot(P: Problem, lambda: number, steps = 400): [number, number] {
  const Y = rk4Vec((x, Y2) => [Y2[1] / P.p(x), (P.q(x) - lambda * P.w(x)) * Y2[0]], P.a, initial(P), P.b, steps);
  return [Y[0], Y[1]];
}

/** 打靶的残差：右端条件的左边 A y(b) + B y′(b)。 */
function mismatch(P: Problem, lambda: number, steps = 400): number {
  const [y, v] = shoot(P, lambda, steps);
  return P.right[0] * y + (P.right[1] * v) / P.p(P.b);
}

/** 在 [lo, hi] 上粗扫 g 的变号，再二分，返回所有零点（升序）。 */
function scanRoots(g: (s: number) => number, lo: number, hi: number, step: number): number[] {
  const roots: number[] = [];
  let a = lo;
  let ga = g(a);
  for (let k = 1; lo + (k - 1) * step < hi; k++) {
    const b = lo + k * step;
    const gb = g(b);
    if (ga === 0) roots.push(a);
    else if (ga * gb < 0) {
      let l = a;
      let r = b;
      let gl = ga;
      for (let i = 0; i < 60; i++) {
        const m = (l + r) / 2;
        const gm = g(m);
        if (gl * gm <= 0) r = m;
        else {
          l = m;
          gl = gm;
        }
      }
      roots.push((l + r) / 2);
    }
    a = b;
    ga = gb;
  }
  return roots;
}

function eigenvalues(P: Problem, lo: number, hi: number, step: number): number[] {
  return scanRoots((lam) => mismatch(P, lam), lo, hi, step);
}

/** 特征函数在 N+1 个等距点上的值（从左端积过来，没有归一）。 */
function eigenfunction(P: Problem, lambda: number, N = 400, sub = 4): number[] {
  const h = (P.b - P.a) / N;
  let Y: number[] = initial(P);
  const values = [Y[0]];
  for (let j = 0; j < N; j++) {
    Y = rk4Vec((x, Y2) => [Y2[1] / P.p(x), (P.q(x) - lambda * P.w(x)) * Y2[0]], P.a + j * h, Y, P.a + (j + 1) * h, sub);
    values.push(Y[0]);
  }
  return values;
}

/** 等距点上的辛普森公式。 */
function simpsonValues(values: number[], h: number): number {
  const n = values.length - 1;
  let s = values[0] + values[n];
  for (let i = 1; i < n; i++) s += (i % 2 === 1 ? 4 : 2) * values[i];
  return (s * h) / 3;
}

/** 带权的「夹角余弦」⟨y, z⟩_w / (‖y‖_w ‖z‖_w)，正交时为 0。 */
function weightedCos(P: Problem, w: (x: number) => number, y: number[], z: number[]): number {
  const N = y.length - 1;
  const h = (P.b - P.a) / N;
  const W = y.map((_, j) => w(P.a + j * h));
  const yz = simpsonValues(y.map((v, j) => v * z[j] * W[j]), h);
  const yy = simpsonValues(y.map((v, j) => v * v * W[j]), h);
  const zz = simpsonValues(z.map((v, j) => v * v * W[j]), h);
  return yz / Math.sqrt(yy * zz);
}

/** 两个函数在等距点上的值是不是只差一个常数倍。 */
function proportional(y: number[], z: number[], tol = 1e-6): boolean {
  const yy = y.reduce((s, v) => s + v * v, 0);
  const zz = z.reduce((s, v) => s + v * v, 0);
  const yz = y.reduce((s, v, j) => s + v * z[j], 0);
  return Math.abs(Math.abs(yz) / Math.sqrt(yy * zz) - 1) < tol;
}

/**
 * 候选的 p、q、w 是不是真的把原方程 L(y, λ) = 0 写成了 −(p y′)′ + q y = λ w y：
 * 两边之差应当恒等于「−乘子 × L」（乘子恒不为零），对几个和解无关的试验函数、几个 λ 逐点核对。
 */
function isSameEquation(
  form: { p: (x: number) => number; q: (x: number) => number; w: (x: number) => number },
  L: (x: number, y: number, y1: number, y2: number, lambda: number) => number,
  multiplier: (x: number) => number,
  xs: number[],
): boolean {
  const tests: ((x: number) => number)[] = [(x) => Math.sin(2 * x + 0.3), (x) => x * x * x - 2 * x + 1, (x) => Math.exp(0.7 * x)];
  for (const f of tests)
    for (const lambda of [-1.7, 0, 2.3, 11])
      for (const x of xs) {
        const flux = (t: number): number => form.p(t) * d1(f, t, 1e-3);
        const left = -d1(flux, x, 1e-3) + form.q(x) * f(x) - lambda * form.w(x) * f(x);
        const right = -multiplier(x) * L(x, f(x), d1(f, x, 1e-3), d2(f, x, 1e-3), lambda);
        if (Math.abs(left - right) > 1e-5 * (1 + Math.abs(left) + Math.abs(right))) return false;
      }
  return true;
}

const seq = (a: number, b: number, n: number): number[] => Array.from({ length: n }, (_, k) => a + ((b - a) * k) / (n - 1));

export const verification: Verification = {
  lesson: 'math.pde.sturm-liouville-problems',
  notes: {
    p1:
      '两张照片按质量加权正交：3·2·m + 5·(−1)·M + 3·2·m = 0，二分求 M/m。' +
      '另外从运动方程做：轻弦、张力处处一样，珠子受的回复力和相邻珠子的位移差成正比。先设间距相等（四段的弹性系数都是 1，两边质量 1），由第一张照片的左边一颗定出 ω²，' +
      '再由中间一颗定出 M，和上面一致；把 M 代回去，两张照片都满足 K v = ω² M v，ω² 是 1/3 和 5/2，确实快慢不同。这也说明题面的两张照片真的拍得到。',
    p2:
      '逐条判。A：用试验函数核对 p = 1 + x、q = 0、w = 1 和原方程是同一个，且 p、w 在 [0, 1] 上为正，对。' +
      'B：打靶（y′(0) = 0 起，残差 y(1) + 2y′(1)）求出 λ ∈ [−20, 200] 的全部特征值，两两算 ∫yz dx 的夹角余弦（辛普森 400 段），都 < 10⁻⁶，对。' +
      'C、E：取三组 (p, q, w) 和两端条件（含一组 q 很负、有负特征值的，一组一端带 y(b) + 2y′(b) = 0 的），' +
      '打靶求前 4 个特征值：q 换成 q + w 后特征函数不变、特征值恰好都加 1，C 错；w 换成 2w 后特征函数不变、特征值减半，E 对。' +
      'D：p = x、w = x 时 −(xy′)′ = λxy 和 x²y″ + xy′ + λy = 0 不是同一个方程（w = 1/x 时才是），错。',
    p3:
      '不用换元，直接打靶：对每个 λ 解 x²y″ + xy′ + λy = 0、y(1) = 0、y′(1) = 1（写成 (xy′)′ = −λy/x），看 y(e²) 何时为零；' +
      'λ ∈ [−30, 40] 以 0.1 为步粗扫、二分，λ ≤ 0 一段没有零点，取升序第三个，和换元 x = e^s 后的 (nπ/2)² 核对到相对误差 10⁻⁷。',
    p4:
      '打靶：y(0) = 1、y′(0) = 0，残差 y′(1) + y(1)，λ ∈ [−60, 60] 以 0.1 为步粗扫、二分；λ ≤ 0 一段残差恒为正（没有特征值），取最小的零点。' +
      '再和 μ tan μ = 1 的最小正根的平方核对到相对误差 10⁻⁸。题面要三位有效数字，比对用全精度的值。',
  },
  compute() {
    // ---- p1 ----
    const photo1 = [3, 5, 3];
    const photo2 = [2, -1, 2];
    const weighted = (M: number): number => [1, M, 1].reduce((s, m, j) => s + m * photo1[j] * photo2[j], 0);
    let loM = 0;
    let hiM = 100;
    for (let i = 0; i < 100; i++) {
      const m = (loM + hiM) / 2;
      if (weighted(m) > 0) loM = m;
      else hiM = m;
    }
    const p1 = (loM + hiM) / 2;
    {
      // 回复力：第 j 颗珠子受 2v_j − v_{j−1} − v_{j+1}（两端固定）
      const force = (v: number[]): number[] => v.map((x, j) => 2 * x - (v[j - 1] ?? 0) - (v[j + 1] ?? 0));
      const w2 = force(photo1)[0] / photo1[0];
      const M = force(photo1)[1] / (w2 * photo1[1]);
      if (Math.abs(M - p1) > 1e-12 * p1) throw new Error(`p1：运动方程给出 ${M}，正交给出 ${p1}`);
      const speeds = [photo1, photo2].map((v) => {
        const lam = force(v).map((f, j) => f / ([1, M, 1][j] * v[j]));
        if (Math.max(...lam) - Math.min(...lam) > 1e-12) throw new Error('p1：照片不是一种振动的形状');
        return lam[0];
      });
      if (Math.abs(speeds[0] - speeds[1]) < 1e-3) throw new Error('p1：两种振动应当快慢不同');
    }

    // ---- p2 ----
    const truth: boolean[] = [];
    const xs01 = seq(0.05, 0.95, 9);
    // A
    {
      const same = isSameEquation(
        { p: (x) => 1 + x, q: () => 0, w: () => 1 },
        (x, y, y1, y2, lam) => (1 + x) * y2 + y1 + lam * y,
        () => 1,
        xs01,
      );
      truth.push(same && xs01.every((x) => 1 + x > 0));
    }
    // B
    {
      const P: Problem = { p: (x) => 1 + x * x, q: (x) => x, w: () => 1, a: 0, b: 1, left: [0, 1], right: [1, 2] };
      const lams = eigenvalues(P, -20, 200, 0.25);
      if (lams.length < 4) throw new Error('p2 B：特征值太少');
      const ys = lams.map((lam) => eigenfunction(P, lam));
      let ok = true;
      for (let i = 0; i < ys.length; i++) for (let j = 0; j < i; j++) if (Math.abs(weightedCos(P, () => 1, ys[i], ys[j])) > 1e-6) ok = false;
      truth.push(ok);
    }
    // C、E 共用的例子
    const samples: { P: Problem; lo: number; hi: number }[] = [
      { P: { p: (x) => 1 + x, q: (x) => x, w: (x) => 1 + x * x, a: 0, b: 1, left: [1, 0], right: [1, 0] }, lo: -10, hi: 260 },
      { P: { p: (x) => 1 + x * x, q: () => -40, w: (x) => 2 + Math.cos(3 * x), a: 0, b: 1, left: [0, 1], right: [1, 2] }, lo: -60, hi: 120 },
      { P: { p: (x) => 2 - x, q: (x) => Math.sin(5 * x), w: (x) => Math.exp(x), a: 0, b: 1.5, left: [1, -0.5], right: [3, 1] }, lo: -20, hi: 120 },
    ];
    let cSame = true; // 「特征函数和特征值都不变」
    let cShift = true; // 特征值恰好都加 1，特征函数不变（核对用）
    let eOk = true;
    for (const { P, lo, hi } of samples) {
      const base = eigenvalues(P, lo, hi, 0.25).slice(0, 4);
      if (base.length < 4) throw new Error('p2 C/E：特征值太少');
      const Pc: Problem = { ...P, q: (x) => P.q(x) + P.w(x) };
      const Pe: Problem = { ...P, w: (x) => 2 * P.w(x) };
      const shifted = eigenvalues(Pc, lo, hi, 0.25).slice(0, 4);
      const halved = eigenvalues(Pe, lo, hi, 0.125).slice(0, 4);
      for (let k = 0; k < 4; k++) {
        const y = eigenfunction(P, base[k]);
        if (Math.abs(shifted[k] - base[k]) > 1e-6) cSame = false;
        if (Math.abs(shifted[k] - base[k] - 1) > 1e-5 || !proportional(y, eigenfunction(Pc, shifted[k]))) cShift = false;
        if (Math.abs(halved[k] - base[k] / 2) > 1e-5 || !proportional(y, eigenfunction(Pe, halved[k]))) eOk = false;
      }
    }
    if (!cShift) throw new Error('p2 C：特征值没有恰好加 1');
    truth.push(cSame);
    // D
    {
      const L = (x: number, y: number, y1: number, y2: number, lam: number): number => x * x * y2 + x * y1 + lam * y;
      const claimed = [(x: number) => 1 / x, (_x: number) => 1, (x: number) => x].some((m) =>
        isSameEquation({ p: (x) => x, q: () => 0, w: (x) => x }, L, m, seq(0.5, 3, 9)),
      );
      const correct = isSameEquation({ p: (x) => x, q: () => 0, w: (x) => 1 / x }, L, (x) => 1 / x, seq(0.5, 3, 9));
      if (!correct) throw new Error('p2 D：w = 1/x 也没有给出原方程');
      truth.push(claimed);
    }
    truth.push(eOk);
    const p2 = truth.flatMap((t, i) => (t ? [i + 1] : []));

    // ---- p3 ----
    const P3: Problem = { p: (x) => x, q: () => 0, w: (x) => 1 / x, a: 1, b: Math.exp(2), left: [1, 0], right: [1, 0] };
    const roots3 = scanRoots((lam) => mismatch(P3, lam, 1600), -30, 40, 0.1);
    if (roots3.length < 3 || roots3[0] <= 0) throw new Error('p3：特征值不对');
    roots3.forEach((lam, i) => {
      const exact = (((i + 1) * Math.PI) / 2) ** 2;
      if (Math.abs(lam - exact) > 1e-7 * exact) throw new Error(`p3：第 ${i + 1} 个特征值 ${lam} 和 ${exact} 对不上`);
    });
    const p3 = roots3[2];

    // ---- p4 ----
    const P4: Problem = { p: () => 1, q: () => 0, w: () => 1, a: 0, b: 1, left: [0, 1], right: [1, 1] };
    const roots4 = scanRoots((lam) => mismatch(P4, lam, 800), -60, 60, 0.1);
    const nonPositive = seq(-60, 0, 601).map((lam) => mismatch(P4, lam));
    if (!(nonPositive.every((v) => v > 0) || nonPositive.every((v) => v < 0))) throw new Error('p4：λ ≤ 0 时残差变号');
    const transcendental = scanRoots((m) => m * Math.sin(m) - Math.cos(m), 1e-6, Math.PI, 0.01)[0] ** 2;
    if (Math.abs(roots4[0] - transcendental) > 1e-8 * transcendental) throw new Error(`p4：打靶 ${roots4[0]} 和 μ tan μ = 1 的 ${transcendental} 对不上`);
    // 归一化检验：瑞利商（能量形式）在特征函数 cos μx 上的值等于 λ
    const m4 = Math.sqrt(transcendental);
    const num = simpson((x) => (m4 * Math.sin(m4 * x)) ** 2, 0, 1) + Math.cos(m4) ** 2;
    const den = simpson((x) => Math.cos(m4 * x) ** 2, 0, 1);
    if (Math.abs(num / den - transcendental) > 1e-8) throw new Error('p4：瑞利商和特征值对不上');
    const p4 = roots4[0];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
