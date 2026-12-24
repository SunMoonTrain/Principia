// 独立验算 math.pde.burgers-shocks 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.pde.burgers-shocks.ts
// 两样独立的工具：
// 1. 特征线：从 x0 出发的是 X_t(x0) = x0 + t φ(x0)；破裂时间按定义取「X_t 不再单调」的最早时刻，
//    由数值求导找 1 + t φ′ 的最小值何时到 0，再在网格上核对前后特征线是否相交。
// 2. 守恒型的戈杜诺夫（Godunov）有限体积格式：只用守恒律本身（流量 q(u) = u²/2 的精确黎曼解），
//    不用兰金-于戈尼奥公式，用来核对激波的位置和速度、总量守恒。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const q = (u: number): number => (u * u) / 2;

/** 凸流量 q(u) = u²/2 的戈杜诺夫数值流量（精确黎曼解在 x/t = 0 处的流量）。 */
function godunovFlux(uL: number, uR: number): number {
  if (uL <= uR) {
    if (uL > 0) return q(uL);
    if (uR < 0) return q(uR);
    return 0;
  }
  return Math.max(q(uL), q(uR));
}

/** 在 [lo, hi] 上用 n 个格子从初值 phi 推到时刻 T，返回格子中心和格子平均值。两端用常数外推（边界外的值不变）。 */
function godunov(phi: (x: number) => number, lo: number, hi: number, n: number, T: number): { xs: number[]; us: number[]; dx: number; mass: number[] } {
  const dx = (hi - lo) / n;
  const xs = Array.from({ length: n }, (_, i) => lo + (i + 0.5) * dx);
  // 格子平均：每格取 8 点中点求积
  let us = xs.map((x) => {
    let s = 0;
    for (let k = 0; k < 8; k++) s += phi(x - dx / 2 + ((k + 0.5) * dx) / 8);
    return s / 8;
  });
  const mass: number[] = [us.reduce((a, b) => a + b, 0) * dx];
  let t = 0;
  while (t < T - 1e-14) {
    const umax = Math.max(...us.map(Math.abs), 1e-12);
    const dt = Math.min(0.45 * (dx / umax), T - t);
    const F = new Array<number>(n + 1);
    F[0] = godunovFlux(us[0], us[0]);
    F[n] = godunovFlux(us[n - 1], us[n - 1]);
    for (let i = 1; i < n; i++) F[i] = godunovFlux(us[i - 1], us[i]);
    us = us.map((u, i) => u - (dt / dx) * (F[i + 1] - F[i]));
    t += dt;
    mass.push(us.reduce((a, b) => a + b, 0) * dx);
  }
  return { xs, us, dx, mass };
}

/** 数值解里 u 从大于 level 变到小于 level 的位置（向下的跳跃），线性插值。 */
function downCrossing(xs: number[], us: number[], level: number): number[] {
  const out: number[] = [];
  for (let i = 0; i + 1 < xs.length; i++) {
    if (us[i] > level && us[i + 1] <= level) out.push(xs[i] + ((us[i] - level) / (us[i] - us[i + 1])) * (xs[i + 1] - xs[i]));
  }
  return out;
}

/** 中心差分加理查森外推的导数。 */
function deriv(f: (x: number) => number, x: number, h = 1e-3): number {
  const d = (k: number): number => (f(x + k) - f(x - k)) / (2 * k);
  return (4 * d(h / 2) - d(h)) / 3;
}

/** 黄金分割法求 f 在 [a, b] 上的最大值点（要求单峰）。 */
function argmax(f: (x: number) => number, a: number, b: number): number {
  const g = (Math.sqrt(5) - 1) / 2;
  let c = b - g * (b - a);
  let d = a + g * (b - a);
  for (let k = 0; k < 200; k++) {
    if (f(c) > f(d)) b = d;
    else a = c;
    c = b - g * (b - a);
    d = a + g * (b - a);
  }
  return (a + b) / 2;
}

/** 过 (x, t) 的特征线：解 u = φ(x − u t)。1 + tφ′ > 0 时 u ↦ u − φ(x − u t) 严格递增，二分。 */
function implicitU(phi: (x: number) => number, x: number, t: number, lo = -50, hi = 50): number {
  const g = (u: number): number => u - phi(x - u * t);
  let a = lo;
  let b = hi;
  if (g(a) > 0 || g(b) < 0) throw new Error('implicitU：区间没有包住根');
  for (let k = 0; k < 200; k++) {
    const m = (a + b) / 2;
    if (g(m) < 0) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

/** 由一个解 u(x, t) 用差分算方程的残差 v_t + v v_x 在若干点上的最大绝对值。 */
function residual(v: (x: number, t: number) => number, pts: [number, number][]): number {
  let worst = 0;
  for (const [x, t] of pts) {
    const vt = deriv((s) => v(x, s), t, 1e-3);
    const vx = deriv((s) => v(s, t), x, 1e-3);
    worst = Math.max(worst, Math.abs(vt + v(x, t) * vx));
  }
  return worst;
}

export const verification: Verification = {
  lesson: 'math.pde.burgers-shocks',
  notes: {
    p1: 'φ = U sin(2πx/λ)，取三组 (U, λ)。查利斯的时刻：从 λ/4、λ/2 出发的两条特征线 x = x0 + φ(x0)t 的交点时刻，由两条直线联立。斯托克斯的时刻：数值求导，黄金分割法找 −φ′ 的最大值 m，取 1/m；再在一个波长上取 4 万个点核对 0.999/m 时特征线仍不相交、1.001/m 时已有相邻的相交。两个时刻之比三组都相同，等于 π/2。',
    p2: 'A、E：取两个可微解 u = x/(1+t) 和 u = arctan(x − ut)（隐式方程二分求解），在 6 个点上用差分算 v_t + v v_x：A 的 v = u(x − ct, t) + c（c = 2、−1.5）残差为 0；E 的 v = u(2x, t) 残差远离 0（u = x/(1+t) 时等于 2x/(1+t)²）。B：戈杜诺夫格式解 u− = 4、u+ = −2 的黎曼问题，t = 1 时跳跃在 x ≈ 1。C：反例 φ(0) = 0、φ(1) = 1，特征线 x = 0、x = 1 + t 不平行，交点 t = −1 < 0。D：初值 φ = x（0 ≤ x ≤ 1）、其余为 0，戈杜诺夫格式算到 t = 3（t = 0 就有激波），总量始终是 1/2；另取有激波形成的鼓包 max(0, 1 − x²) 核对总量不变。所以选 A、B、D。',
    p3: '由速度倒推：中间 u1 = 2·1 − 0，后面 u2 = 2·4 − u1，追上的时刻 12/(4 − 1)，合成的速度 (u2 + 0)/2。另用戈杜诺夫格式（只用守恒律，不用兰金-于戈尼奥公式）从初值 6、2、0（跳跃在 0 和 12）算到 t = 1、3 核对两道激波的速度是 4 和 1，算到 t = 6、8 核对只剩一道、速度是 3，由两段直线求交点得追上的时刻。',
    p4: '二分解 u = arctan(x − ut)（φ′ > 0，一直不破裂，根唯一），在 t = 1 附近差分求 u_t；手算 x0 = 1、u = π/4、u_x = (1/2)/(1 + 1/2) = 1/3，u_t = −u u_x = −π/12，两者核对。',
  },
  compute() {
    // p1
    const ratios = [[1, 2 * Math.PI], [0.3, 1.7], [4, 0.6]].map(([U, lam]) => {
      const phi = (x: number): number => U * Math.sin((2 * Math.PI * x) / lam);
      const challis = (lam / 2 - lam / 4) / (phi(lam / 4) - phi(lam / 2));
      const negD = (x: number): number => -deriv(phi, x, 1e-3 * lam);
      const stokes = 1 / negD(argmax(negD, lam / 4, (3 * lam) / 4));
      const ordered = (t: number): boolean => {
        const n = 40_000;
        let prev = -Infinity;
        for (let i = 0; i <= n; i++) {
          const X = (lam * i) / n + t * phi((lam * i) / n);
          if (X <= prev) return false;
          prev = X;
        }
        return true;
      };
      if (!ordered(0.999 * stokes) || ordered(1.001 * stokes)) throw new Error('p1：特征线相交的时刻和 1/m 对不上');
      return challis / stokes;
    });
    if (ratios.some((v) => Math.abs(v - Math.PI / 2) > 1e-7)) throw new Error('p1：比值 ' + ratios.join(', ') + ' 不是 π/2');
    const p1 = ratios[0];

    // p2
    const p2: number[] = [];
    const uLin = (x: number, t: number): number => x / (1 + t);
    const uAtan = (x: number, t: number): number => implicitU(Math.atan, x, t);
    const pts: [number, number][] = [
      [-1.3, 0.4],
      [0.2, 0.9],
      [0.8, 1.5],
      [2.1, 0.6],
      [-0.5, 2.2],
      [1.7, 3.1],
    ];
    if (residual(uLin, pts) > 1e-7 || residual(uAtan, pts) > 1e-6) throw new Error('p2：所取的解本身不满足方程');
    // A
    let aOk = true;
    for (const c of [2, -1.5]) {
      for (const u of [uLin, uAtan]) if (residual((x, t) => u(x - c * t, t) + c, pts) > 1e-6) aOk = false;
    }
    if (aOk) p2.push(1);
    // B：黎曼问题 u− = 4、u+ = −2，跳跃放在 x = 0，算到 t = 1
    const riemann = godunov((x) => (x < 0 ? 4 : -2), -6, 6, 4800, 1);
    const jumpB = downCrossing(riemann.xs, riemann.us, 1);
    if (jumpB.length !== 1) throw new Error('p2 B：跳跃个数不是 1');
    if (Math.abs(jumpB[0] - 1) < 0.01) p2.push(2);
    else if (Math.abs(jumpB[0] - 1) < 0.2) throw new Error('p2 B：跳跃位置分不清');
    // C：找一对不平行、在 t > 0 不相交的特征线
    const phiC = (x: number): number => x; // φ(0) = 0、φ(1) = 1
    const tCross = (1 - 0) / (phiC(0) - phiC(1));
    const cHasCounterexample = phiC(0) !== phiC(1) && tCross < 0;
    if (!cHasCounterexample) p2.push(3);
    // D：两个有激波的、初值有紧支集的例子，总量是否不变
    const tri = godunov((x) => (x >= 0 && x <= 1 ? x : 0), -2, 6, 3200, 3);
    const bump = godunov((x) => Math.max(0, 1 - x * x), -3, 5, 3200, 3);
    const drift = (m: number[]): number => Math.max(...m.map((v) => Math.abs(v - m[0])));
    // 精确解（三角形）：0 < x < √(1+t) 时 u = x/(1+t)，总量 (1+t)/(2(1+t)) = 1/2
    const triExactMass = 0.5;
    const triFinalPeak = downCrossing(tri.xs, tri.us, 0.5 / Math.sqrt(4)); // 激波两侧 u− = s/(1+t) = 1/2、u+ = 0
    if (drift(tri.mass) < 1e-10 && drift(bump.mass) < 1e-10 && Math.abs(tri.mass[0] - triExactMass) < 1e-3) {
      if (triFinalPeak.length < 1 || Math.abs(triFinalPeak[triFinalPeak.length - 1] - 2) > 0.02) throw new Error('p2 D：三角形的激波位置和 √(1+t) 对不上');
      p2.push(4);
    }
    // E
    if (residual((x, t) => uLin(2 * x, t), pts) < 1e-6 && residual((x, t) => uAtan(2 * x, t), pts) < 1e-6) p2.push(5);

    // p3
    const uMid = 2 * 1 - 0;
    const uBack = 2 * 4 - uMid;
    const tMeet = 12 / (4 - 1);
    const merged = (uBack + 0) / 2;
    const phi3 = (x: number): number => (x < 0 ? uBack : x < 12 ? uMid : 0);
    const run3 = (T: number): { rear: number[]; front: number[] } => {
      const s = godunov(phi3, -4, 36, 4000, T);
      return { rear: downCrossing(s.xs, s.us, (uBack + uMid) / 2), front: downCrossing(s.xs, s.us, uMid / 2) };
    };
    const [r1, r3, r6, r8] = [1, 3, 6, 8].map(run3);
    if ([r1, r3, r6, r8].some((r) => r.rear.length !== 1 || r.front.length !== 1)) throw new Error('p3：激波的个数不对');
    const speedOf = (a: number, b: number, dt: number): number => (b - a) / dt;
    const near = (a: number, b: number, tol: number): boolean => Math.abs(a - b) < tol;
    if (!near(speedOf(r1.rear[0], r3.rear[0], 2), 4, 0.02) || !near(speedOf(r1.front[0], r3.front[0], 2), 1, 0.02)) throw new Error('p3：两道激波的速度对不上');
    if (!near(r6.rear[0], r6.front[0], 0.05) || !near(speedOf(r6.rear[0], r8.rear[0], 2), merged, 0.02)) throw new Error('p3：合成的激波对不上');
    // 追上的时刻：后一道 x = x1 + 4(t − 1) 和合成后的 x = x6 + 3(t − 6) 的交点
    const tSim = (r6.rear[0] - 3 * 6 - (r1.rear[0] - 4 * 1)) / (4 - 3);
    if (!near(tSim, tMeet, 0.05)) throw new Error('p3：追上的时刻 ' + tSim + ' 对不上');

    // p4
    const x4 = 1 + Math.PI / 4;
    const ut = deriv((t) => uAtan(x4, t), 1, 1e-3);
    if (Math.abs(ut - -Math.PI / 12) > 1e-7) throw new Error(`p4：数值 ${ut} 和手算 −π/12 不符`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [tMeet, merged] },
      p4: { type: 'number', value: ut },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
