// 独立验算 math.pde.well-posedness 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.pde.well-posedness.ts

import { fileURLToPath } from 'node:url';
import { runVerification, supOfPredicate, type Verification } from './lib.ts';
import { rng } from './math.vector-calculus._vc.ts';

type F1 = (x: number) => number;

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

const near = (a: number, b: number, tol: number): boolean => Math.abs(a - b) <= tol * (1 + Math.abs(a) + Math.abs(b));

/** 二阶常微分方程 y″ = k·y（k 是常数）的四阶龙格-库塔，返回 [y(T), y′(T)]。 */
function rk4Second(k: number, y0: number, v0: number, T: number, steps = 20000): [number, number] {
  const h = T / steps;
  let y = y0;
  let v = v0;
  for (let s = 0; s < steps; s++) {
    const a1 = v;
    const b1 = k * y;
    const a2 = v + (h / 2) * b1;
    const b2 = k * (y + (h / 2) * a1);
    const a3 = v + (h / 2) * b2;
    const b3 = k * (y + (h / 2) * a2);
    const a4 = v + h * b3;
    const b4 = k * (y + h * a3);
    y += (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4);
    v += (h / 6) * (b1 + 2 * b2 + 2 * b3 + b4);
  }
  return [y, v];
}

/** 一阶常微分方程 y′ = k·y 的四阶龙格-库塔。 */
function rk4First(k: number, y0: number, T: number, steps = 20000): number {
  const h = T / steps;
  let y = y0;
  for (let s = 0; s < steps; s++) {
    const k1 = k * y;
    const k2 = k * (y + (h / 2) * k1);
    const k3 = k * (y + (h / 2) * k2);
    const k4 = k * (y + h * k3);
    y += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
  }
  return y;
}

/**
 * u_tt = −u_xx、u(x,0) = 0、u_t(x,0) = g(x) 的解按 t 展开：由方程逐次求出 ∂_t^m u(x,0)，
 * 奇数阶 ∂_t^{2k+1} u(x,0) = (−1)^k g^{(2k)}(x)，偶数阶为 0。derivs(m, x) 是 g 的 m 阶导数。
 */
function cauchySeries(derivs: (m: number, x: number) => number, x: number, t: number, terms = 60): number {
  let sum = 0;
  let coef = t; // t^{2k+1}/(2k+1)!
  for (let k = 0; k < terms; k++) {
    sum += (k % 2 === 0 ? 1 : -1) * derivs(2 * k, x) * coef;
    coef *= (t * t) / ((2 * k + 2) * (2 * k + 3));
  }
  return sum;
}

/** u 在 (x, t) 处的 u_xx 与 u_tt（五点差分）。 */
function secondDerivatives(u: (x: number, t: number) => number, x: number, t: number, h = 1e-3): { xx: number; tt: number } {
  const d2 = (f: F1): number => (-f(2 * h) + 16 * f(h) - 30 * f(0) + 16 * f(-h) - f(-2 * h)) / (12 * h * h);
  return { xx: d2((s) => u(x + s, t)), tt: d2((s) => u(x, t + s)) };
}

/**
 * u_tt = c²u_xx 的初值问题，Courant 数为 1 的中心差分格式（格距 Δx = c·Δt，这时 c 不再单独出现；格式的解和达朗贝尔公式的
 * 格点值相同，只是初速度的积分换成格点上的求和）：返回 u(0, T) 对各个初位移格点值、初速度格点值的系数。
 * 用单位脉冲逐个推进得到，不代达朗贝尔公式。
 */
function influenceWeights(T: number, n: number): { phi: number[]; psi: number[] } {
  const dt = T / n;
  // 读 x = 0 处的值；只有 |j| ≤ n 的格点（x_j = j·c·dt）影响得到
  const M = 2 * n + 5;
  const mid = n + 2;
  const run = (f: number[], g: number[]): number => {
    let prev = f.slice();
    let cur = f.map((_, j) => (j === 0 || j === M - 1 ? 0 : (f[j + 1] + f[j - 1]) / 2 + dt * g[j]));
    for (let s = 1; s < n; s++) {
      const next = cur.map((_, j) => (j === 0 || j === M - 1 ? 0 : cur[j + 1] + cur[j - 1] - prev[j]));
      prev = cur;
      cur = next;
    }
    return cur[mid];
  };
  const zero = Array.from({ length: M }, () => 0);
  const phi: number[] = [];
  const psi: number[] = [];
  for (let j = 0; j < M; j++) {
    const e = zero.slice();
    e[j] = 1;
    phi.push(run(e, zero));
    psi.push(run(zero, e));
  }
  return { phi, psi };
}

/** 达朗贝尔公式，积分用复合辛普森公式。 */
function dalembert(c: number, phi: F1, psi: F1, x: number, t: number, m = 2000): number {
  const a = x - c * t;
  const b = x + c * t;
  const h = (b - a) / m;
  let s = psi(a) + psi(b);
  for (let i = 1; i < m; i++) s += (i % 2 === 1 ? 4 : 2) * psi(a + i * h);
  return 0.5 * (phi(a) + phi(b)) + ((h / 3) * s) / (2 * c);
}

export const verification: Verification = {
  lesson: 'math.pde.well-posedness',
  notes: {
    p1:
      'n = 5：由方程和初始条件逐次求出 t = 0 处对 t 的各阶偏导数（奇数阶 (−1)^k g^{(2k)}，g = ⅕sin 5x），把解按 t 展开成幂级数，代 x = π/10、t = 1（60 项）。' +
      '另用四阶龙格-库塔解 T″ = 25T、T(0) = 0、T′(0) = 1/5，乘 sin 5x 核对；再在 25 个随机点用五点差分核对级数的和满足 u_tt + u_xx = 0，用差分核对 t = 0 处 u = 0、u_t = ⅕sin 5x。',
    p2:
      '改动按处处相差的上确界量。A：「一列初值和解都只改 1/n」推不出连续依赖：反向热方程配初值 (e^{−1}/n)sin x，0 ≤ t ≤ 1 上解的改动不超过 1/n，可同一个方程配 (1/n)sin nx，t = 1 时改动是 e^{n²}/n（n = 1…8 都大于 1、越来越大），不连续依赖；所以只凭一列推不出，错。' +
      'B：w = u − v 沿 x − 3t = 常数满足 dw/dt = 2w（四阶龙格-库塔，200 个随机的 |w₀| ≤ 0.1），0 ≤ t ≤ 1 上的最大值不超过 0.1e²，w₀ = 0.1 时正好取到，对。' +
      'C：打靶法解 u″ + u = 0、u(0) = a，9 个斜率下 u(π) 都等于 −a：a = 0、b = 1 时无解，a = b = 0 时 sin x 的倍数都是解，不适定，对。' +
      'D：反例 u = 0.1t、v = 0：初位移都是 0，初速度处处差 0.1，t = 2 时差 0.2（差分核对 u 满足方程，另用达朗贝尔公式核对），错。' +
      'E：取 ε = 1，任给 δ，取 n ≥ 1/δ，φ_n 和 φ 处处差不超过 δ，解却在那个时刻有一处差超过 1，「任给 ε 有 δ」不成立；拿反向热方程配 (1/n)sin nx、t = 1 对 δ = 1, 0.5, …, 0.1 走了一遍，对。',
    p3:
      'c = 2，差 w 满足同一个方程。先算界：Courant 数为 1 的中心差分格式用单位脉冲逐个推进，得 w(0, 5) 对各格点初位移、初速度的系数（n = 40、80 步），' +
      '系数绝对值之和是 1 和 5，所以 |w| 的上确界是 0.01·1 + η·5（两套格点相同）；再取常数初值 0.01、η 核对取得到（w = 0.01 + ηt 是古典解，代入方程、初始条件残差为 0，达朗贝尔公式也给 0.01 + 5η）。' +
      '最后求使 0.01 + 5η ≤ 0.05 的最大 η（supOfPredicate 二分）；另取 400 组随机的光滑初值（三角多项式）用达朗贝尔公式核对没有超过这个界。',
    p4:
      '反向热方程 u_t = −u_xx，初值 (1/n)sin nx：分离变量得 T′ = n²T、T(0) = 1/n（四阶龙格-库塔积到 0.1），最大值是 T·max sin nx，' +
      '在 [0, π] 上 2 万个格点求 sin nx 的最大值；从 n = 1 起逐个试，第一个超过 1000 的就是答案，并核对前一个 n 不到 1000。解析表达式 e^{0.1n²}/n 另核对一遍。',
  },
  compute() {
    // ---- p1 ----
    const n1 = 5;
    const derivG = (m: number, x: number): number => {
      // g = (1/n) sin nx 的 m 阶导数：n^{m−1} sin(nx + mπ/2)
      const s = [Math.sin(n1 * x), Math.cos(n1 * x), -Math.sin(n1 * x), -Math.cos(n1 * x)][m % 4];
      return n1 ** (m - 1) * s;
    };
    const u1 = (x: number, t: number): number => cauchySeries(derivG, x, t);
    const p1 = u1(Math.PI / 10, 1);
    const [T1] = rk4Second(n1 * n1, 0, 1 / n1, 1, 100000);
    check(near(p1, T1 * Math.sin((n1 * Math.PI) / 10), 1e-9), `p1：幂级数 ${p1} 和龙格-库塔 ${T1} 对不上`);
    const r = rng(5);
    for (let k = 0; k < 25; k++) {
      const x = -3 + 6 * r();
      const t = -0.6 + 1.2 * r();
      const { xx, tt } = secondDerivatives(u1, x, t);
      check(Math.abs(tt + xx) < 1e-5 * (1 + Math.abs(tt)), `p1：(${x}, ${t}) 处 u_tt + u_xx = ${tt + xx}`);
      check(Math.abs(u1(x, 0)) < 1e-14, 'p1：u(x, 0) 应为 0');
      const ut = (u1(x, 1e-4) - u1(x, -1e-4)) / 2e-4;
      check(Math.abs(ut - Math.sin(5 * x) / 5) < 1e-7, 'p1：u_t(x, 0) 应为 sin 5x / 5');
    }

    // ---- p2 ----
    const truth: boolean[] = [];
    // A：推理的形式「一列初值的改动 ≤ 1/n、解的改动 ≤ 1/n ⟹ 连续依赖」有没有反例
    {
      const amp = (k: number, a0: number, t: number): number => rk4First(k, a0, t, 4000); // 反向热方程：T′ = k T，k = n²
      let seqLooksFine = true;
      for (let n = 1; n <= 50; n++) {
        const a0 = Math.exp(-1) / n;
        let worst = 0;
        for (let i = 0; i <= 10; i++) worst = Math.max(worst, amp(1, a0, i / 10));
        if (a0 > 1 / n || worst > 1 / n + 1e-9) seqLooksFine = false;
      }
      check(seqLooksFine, 'A：反向热方程配 (e^{−1}/n) sin x 时改动应不超过 1/n');
      let blowUp = true;
      let last = 0;
      for (let n = 1; n <= 8; n++) {
        const a = amp(n * n, 1 / n, 1);
        if (!(a > 1) || !(a > last)) blowUp = false;
        last = a;
      }
      check(blowUp, 'A：反向热方程配 (1/n) sin nx 时改动应越来越大');
      truth.push(!(seqLooksFine && blowUp)); // 有反例：这个推理不成立
    }
    // B：沿特征线 dw/dt = 2w
    {
      let ok = true;
      const rB = rng(17);
      for (let k = 0; k < 200; k++) {
        const w0 = -0.1 + 0.2 * rB();
        for (const t of [0.25, 0.5, 0.75, 1]) if (Math.abs(rk4First(2, w0, t, 2000)) > 0.1 * Math.exp(2) + 1e-12) ok = false;
      }
      check(near(rk4First(2, 0.1, 1), 0.1 * Math.exp(2), 1e-10), 'B：w₀ = 0.1 时应正好取到 0.1e²');
      // 用方程核对：w(x, t) = e^{2t} w0(x − 3t) 满足 w_t + 3w_x = 2w
      const w = (x: number, t: number): number => Math.exp(2 * t) * 0.1 * Math.sin(x - 3 * t);
      for (const [x, t] of [[0.3, 0.2], [-1.1, 0.7], [2.2, 0.9]] as [number, number][]) {
        const h = 1e-5;
        const res = (w(x, t + h) - w(x, t - h)) / (2 * h) + (3 * (w(x + h, t) - w(x - h, t))) / (2 * h) - 2 * w(x, t);
        check(Math.abs(res) < 1e-7, 'B：沿特征线的解不满足方程');
      }
      truth.push(ok);
    }
    // C：u″ + u = 0 的边值问题
    {
      const ends: number[] = [];
      for (let k = -4; k <= 4; k++) ends.push(rk4Second(-1, 0, k, Math.PI)[0]); // u(0) = 0，斜率任取
      const allZero = ends.every((e) => Math.abs(e) < 1e-9);
      const ends2: number[] = [];
      for (let k = -4; k <= 4; k++) ends2.push(rk4Second(-1, 1.7, k, Math.PI)[0]); // u(0) = 1.7
      const allMinusA = ends2.every((e) => Math.abs(e + 1.7) < 1e-9);
      // a = 0、b = 1：任何斜率都得 u(π) = 0，无解；a = b = 0：各个斜率都给出解，不唯一
      truth.push(allZero && allMinusA);
    }
    // D：反例 u = 0.1 t
    {
      const w = (_x: number, t: number): number => 0.1 * t;
      const { xx, tt } = secondDerivatives(w, 0.4, 1.3);
      check(Math.abs(xx) < 1e-8 && Math.abs(tt) < 1e-8, 'D：0.1t 应满足 u_tt = u_xx');
      const atTwo = dalembert(1, () => 0, () => 0.1, 0.4, 2);
      check(near(atTwo, 0.2, 1e-12), 'D：达朗贝尔公式应给 0.2');
      truth.push(!(Math.max(atTwo, w(0.4, 2)) > 0.1));
    }
    // E：「任给 ε > 0，有 δ > 0」的否定
    {
      let refutesEveryDelta = true;
      for (let i = 1; i <= 10; i++) {
        const delta = 1 / i;
        const n = Math.ceil(1 / delta);
        const dataGap = 1 / n; // φ_n = (1/n) sin nx 和 φ = 0 处处差不超过 1/n
        const solGap = rk4First(n * n, 1 / n, 1, 4000); // 在 t = 1，x = π/(2n) 处
        if (!(dataGap <= delta + 1e-15 && solGap > 1)) refutesEveryDelta = false;
      }
      truth.push(refutesEveryDelta); // 对每个 δ 都违反 ε = 1 的要求 ⟹ 不连续依赖
    }
    const p2 = truth.flatMap((b, i) => (b ? [i + 1] : []));

    // ---- p3 ----
    let bound = { phi: 0, psi: 0 };
    for (const n of [40, 80]) {
      const w = influenceWeights(5, n);
      const sPhi = w.phi.reduce((s, a) => s + Math.abs(a), 0);
      const sPsi = w.psi.reduce((s, a) => s + Math.abs(a), 0);
      check(near(sPhi, 1, 1e-12), `p3：初位移的系数绝对值之和是 ${sPhi}`);
      check(near(sPsi, 5, 1e-12), `p3：初速度的系数绝对值之和是 ${sPsi}`);
      bound = { phi: sPhi, psi: sPsi };
    }
    const sup = (eta: number): number => 0.01 * bound.phi + eta * bound.psi;
    // 取得到：w = 0.01 + ηt 是古典解
    for (const eta of [0.003, 0.008, 0.02]) {
      const w = (_x: number, t: number): number => 0.01 + eta * t;
      const { xx, tt } = secondDerivatives(w, -0.7, 2.1);
      check(Math.abs(tt - 4 * xx) < 1e-8, 'p3：0.01 + ηt 应是解');
      check(near(dalembert(2, () => 0.01, () => eta, 0.3, 5), 0.01 + 5 * eta, 1e-12), 'p3：达朗贝尔公式应给 0.01 + 5η');
      check(near(w(0, 5), sup(eta), 1e-12), 'p3：常数初值应正好取到上确界');
    }
    const rawP3 = supOfPredicate((eta) => eta >= 0 && sup(eta) <= 0.05 + 1e-15, 0, 0.1, 1000);
    if (rawP3 === null) throw new Error('p3：没有满足条件的 η');
    const p3 = rawP3;
    const r3 = rng(23);
    for (let k = 0; k < 400; k++) {
      const a = Array.from({ length: 4 }, () => -1 + 2 * r3());
      const b = Array.from({ length: 4 }, () => -1 + 2 * r3());
      const sa = a.reduce((s, v) => s + Math.abs(v), 0);
      const sb = b.reduce((s, v) => s + Math.abs(v), 0);
      const om = [0.3, 0.9, 1.7, 3.1];
      const ph = Array.from({ length: 8 }, () => 2 * Math.PI * r3());
      const f: F1 = (x) => (0.01 / sa) * a.reduce((s, v, i) => s + v * Math.sin(om[i] * x + ph[i]), 0);
      const g: F1 = (x) => (p3 / sb) * b.reduce((s, v, i) => s + v * Math.sin(om[i] * x + ph[i + 4]), 0);
      check(Math.abs(dalembert(2, f, g, -2 + 4 * r3(), 5, 400)) <= 0.05 + 1e-9, 'p3：随机的初值超过了界');
    }

    // ---- p4 ----
    const maxAt = (n: number): number => {
      const T = rk4First(n * n, 1 / n, 0.1, 4000);
      let m = 0;
      for (let i = 0; i <= 20000; i++) m = Math.max(m, Math.sin((n * Math.PI * i) / 20000));
      const v = T * m;
      check(near(v, Math.exp(0.1 * n * n) / n, 1e-4), `p4：n = ${n} 时龙格-库塔和 e^{0.1n²}/n 对不上`);
      return v;
    };
    let p4 = 1;
    while (maxAt(p4) <= 1000) p4++;
    check(maxAt(p4 - 1) < 1000, 'p4：前一个 n 应不到 1000');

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
