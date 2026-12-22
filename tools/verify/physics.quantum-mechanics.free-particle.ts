// 独立验算 physics.quantum-mechanics.free-particle 的 p1–p4（简单题、中等题）。
// 不用讲解里的展宽公式 σ(t) = σ₀√(1+(ħt/2mσ₀²)²)、展宽时间：
// p1 用克兰克-尼科尔森格式直接解薛定谔方程，一步一步走到标准差加倍；再用「波数成分各乘相位、x 换成 i d/dk」在波数上积分核对；
// p2 在一批参数上逐条找反例，平面波的归一化看积分随区间怎样长；
// p3 在波数上积分（成分由开始时的波函数数值变换得到），质量、速度都用国际单位的数；
// p4 反过来二分开始时的宽度：按「开始时的宽度可以略去」算一次，不略去再算一次，看差多少。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.free-particle.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const HBAR = 1.0546e-34;
const ME = 9.109e-31;

/**
 * 自由粒子的位置标准差（单位：开始时的标准差）。开始时是标准差为 1 的高斯波包，中心波数 k0，s = ħt/m（以 σ₀² 为单位）。
 * 波数成分在格点上由 ψ(x,0) 数值变换得到，再乘 e^{−ik²s/2}；位置算符在波数上是 i d/dk，导数就是 −ixψ 的数值变换。
 */
function widthByWavenumbers(k0: number, s: number, dropInitial = false): { mean: number; sigma: number } {
  const nx = 400;
  const L = 9;
  const dx = (2 * L) / nx;
  const xs = Array.from({ length: nx + 1 }, (_, i) => -L + i * dx);
  const amp = xs.map((x) => (2 * Math.PI) ** -0.25 * Math.exp((-x * x) / 4));
  const nk = 1200;
  const Q = 4.5; // 波数偏离中心最多这么远（标准差是 1/2，九个标准差）
  const dk = (2 * Q) / nk;
  // ψ 的相位因子 e^{ik₀x} 和变换里的 e^{−ikx} 合成 e^{−iqx}，q = k − k₀；高斯函数是偶的，变换取实数值
  const c = dx / Math.sqrt(2 * Math.PI);
  let n0 = 0;
  let x1 = 0;
  let x2 = 0;
  for (let j = 0; j <= nk; j++) {
    const q = -Q + j * dk;
    const k = k0 + q;
    let f = 0;
    let df = 0;
    for (let i = 0; i <= nx; i++) {
      f += c * amp[i] * Math.cos(q * xs[i]);
      df -= c * amp[i] * xs[i] * Math.sin(q * xs[i]);
    }
    // i d/dk (f e^{−ik²s/2}) = (i f′ + k s f) e^{…}
    const re = k * s * f;
    const im = dropInitial ? 0 : df;
    n0 += f * f;
    x1 += f * re;
    x2 += re * re + im * im;
  }
  agree(n0 * dk, 1, '波数成分的总积分', 1e-8);
  const mean = x1 / n0;
  return { mean, sigma: Math.sqrt(x2 / n0 - mean * mean) };
}

/** 克兰克-尼科尔森：ψ(x,0) 是标准差为 1 的实高斯函数，解 i ∂ψ/∂s = −½ ∂²ψ/∂x²，返回标准差第一次到 target 的 s。 */
function spreadingClock(target: number, n: number, ds: number): number {
  const L = 24;
  const h = (2 * L) / n;
  const m = n - 1;
  let re = new Float64Array(m);
  let im = new Float64Array(m);
  for (let i = 0; i < m; i++) re[i] = Math.exp(-((-L + (i + 1) * h) ** 2) / 4);
  const width = () => {
    let a = 0;
    let b = 0;
    for (let i = 0; i < m; i++) {
      const w = re[i] ** 2 + im[i] ** 2;
      a += w;
      b += w * (-L + (i + 1) * h) ** 2;
    }
    return Math.sqrt(b / a);
  };
  const r = ds / (4 * h * h); // (1 + 2ir)ψⱼ − ir(ψⱼ₊₁+ψⱼ₋₁) = (1 − 2ir)ψⱼ + ir(…)
  let s = 0;
  let last = width();
  agree(last, 1, 'p1：开始时的标准差', 1e-6);
  for (;;) {
    const cr = new Float64Array(m);
    const ci = new Float64Array(m);
    const dr = new Float64Array(m);
    const di = new Float64Array(m);
    for (let i = 0; i < m; i++) {
      const lr = i > 0 ? re[i - 1] : 0;
      const li = i > 0 ? im[i - 1] : 0;
      const rr = i < m - 1 ? re[i + 1] : 0;
      const ri = i < m - 1 ? im[i + 1] : 0;
      let br = re[i] + 2 * r * im[i] - r * (li + ri);
      let bi = im[i] - 2 * r * re[i] + r * (lr + rr);
      // 分母 = 1 + 2ir + ir·c（前一行消去以后）
      let pr = 1;
      let pi = 2 * r;
      if (i > 0) {
        pr -= r * ci[i - 1];
        pi += r * cr[i - 1];
        br -= r * di[i - 1];
        bi += r * dr[i - 1];
      }
      const p = pr * pr + pi * pi;
      // c = −ir / 分母
      cr[i] = (-r * pi) / p;
      ci[i] = (-r * pr) / p;
      dr[i] = (br * pr + bi * pi) / p;
      di[i] = (bi * pr - br * pi) / p;
    }
    for (let i = m - 2; i >= 0; i--) {
      dr[i] -= cr[i] * dr[i + 1] - ci[i] * di[i + 1];
      di[i] -= cr[i] * di[i + 1] + ci[i] * dr[i + 1];
    }
    re = dr;
    im = di;
    s += ds;
    const now = width();
    if (now >= target) return s - (ds * (now - target)) / (now - last);
    last = now;
  }
}

/** 开始时标准差 sigma0、质量 m（国际单位）的高斯波包，过 t 秒以后的标准差。 */
const later = (m: number, sigma0: number, t: number, k0 = 0, dropInitial = false) =>
  sigma0 * widthByWavenumbers(k0 * sigma0, (HBAR * t) / (m * sigma0 * sigma0), dropInitial).sigma;

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.free-particle',
  notes: {
    p1: '克兰克-尼科尔森直接解方程，格距、步长减半外推，标准差到 2 倍；再在波数上积分二分，两种办法一致，得 0.2992 fs。常见错答：当成宽度正比于时间（两个展宽时间）得 0.345，漏掉 2 得 0.150，取展宽时间本身得 0.173，都在容差以外。',
    p2: 'A 换四组中心波数和时间；B 看 |A|² 乘区间长度随区间无限变大；C 在四个时刻算 σ_xσ_k；D 在格点上比几个时刻的 |Ψ|²，振幅取三组复数；E 用两倍质量在很长时间后的比值。',
    p3: '由动能算速率和时间，在波数上积分得 19.52 μm。常见错答：漏掉二分之一（σ_p = ħ/σ₀）得 39.0，用 h 代 ħ 得 123，把速率当成 √(E/m) 得 27.6，用相速度算时间得 39.0，都在容差以外。',
    p4: '开始时的宽度略去，二分得 0.6090 μm；不略去，小的那个根是 0.6098 μm，照三位填 0.610，也要判对。另一个根约 11.99 μm，被「远大于开始时的」排除。常见错答：漏掉二分之一（σ_p = ħ/σ₀）得 1.22，用 h 代 ħ 得 3.83，都在容差以外。',
  },
  compute() {
    // ---------- p1（fs）----------
    const rough = spreadingClock(2, 1200, 0.008);
    const fine = spreadingClock(2, 2400, 0.004);
    const direct = (4 * fine - rough) / 3; // 格距、步长都减半，误差减到四分之一
    const s1 = bisect((s) => widthByWavenumbers(0, s).sigma - 2, 1, 10);
    agree(direct, s1, 'p1：两种算法', 1e-4);
    const sigma1 = 1e-10;
    const p1 = (s1 * ME * sigma1 * sigma1) / HBAR / 1e-15;

    // ---------- p2 ----------
    const near = (a: number, b: number, tol = 1e-5) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b));
    const times = [0.3, 1, 4, 20];
    const optA = [1, 3, -5, 40].every((k0) => times.every((s) => near(widthByWavenumbers(k0, s).sigma, widthByWavenumbers(0, s).sigma, 1e-4)));
    // B：振幅取得再小，区间足够长，积分也超过 1
    const optB = ![1, 1e-3, 1e-9].every((amp) => {
      let len = 1;
      while (amp * amp * len <= 1 && len < 1e30) len *= 10;
      return amp * amp * len > 1;
    });
    // C：波数的标准差由成分定，时间因子的模是 1，它一直是 1/2；乘位置的标准差
    const optC = times.every((s) => near(widthByWavenumbers(2, s).sigma * 0.5, 0.5, 1e-3));
    const optD = ([[1, 0, 1, 0], [0.7, 0.2, -1.1, 0.5], [2, -1, 0, 0.3]] as const).every(([ar, ai, br, bi]) =>
      [0.4, 1.3, 5].every((k) =>
        [-2, 0.3, 1.7].every((x) => {
          const density = (t: number) => {
            const w = (k * k) / 2;
            // 两列各自按自己的能量转，ħ = m = 1；k 和 −k 的能量分别算
            const w2 = ((-k) * -k) / 2;
            const p = k * x - w * t;
            const q = -k * x - w2 * t;
            const re = ar * Math.cos(p) - ai * Math.sin(p) + br * Math.cos(q) - bi * Math.sin(q);
            const im = ar * Math.sin(p) + ai * Math.cos(p) + br * Math.sin(q) + bi * Math.cos(q);
            return re * re + im * im;
          };
          return times.every((t) => near(density(t), density(0), 1e-9));
        }),
      ),
    );
    const heavy = later(2 * ME, 1e-10, 1e-12);
    const light = later(ME, 1e-10, 1e-12);
    const optE = near(heavy / light, 2, 0.05);
    agree(heavy / light, 0.5, 'p2 E：时间很长以后，重的约是轻的一半宽', 1e-3);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（μm）----------
    const v = Math.sqrt((2 * 100 * 1.602e-19) / ME);
    check(v / 2.998e8 < 0.03, 'p3：速率远小于光速');
    const s0 = 5e-9;
    const p3 = later(ME, s0, 1e-2 / v) * 1e6;
    // 换一个中心波数也一样（真正的 k₀σ₀ ≈ 256）
    agree(later(ME, s0, 1e-2 / v, 256 / s0) * 1e6, p3, 'p3：和中心波数无关', 1e-6);

    // ---------- p4（μm）----------
    const m = 86.9 * 1.6605e-27;
    const target = 12e-6;
    const solve = (drop: boolean) => bisect((x) => later(m, x * 1e-6, 0.02, 0, drop) - target, 0.2, 3);
    const p4 = solve(true);
    const exact = solve(false);
    check(Math.abs(exact - p4) / p4 < 2e-3, 'p4：略去开始时的宽度，差不到千分之二');
    check(exact.toFixed(3) === '0.610' && p4.toFixed(3) === '0.609', 'p4：两种算法取三位差一个末位');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
