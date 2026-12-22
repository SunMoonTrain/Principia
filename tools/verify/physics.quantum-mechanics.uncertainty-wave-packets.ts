// 独立验算 physics.quantum-mechanics.uncertainty-wave-packets 的 p1–p4（简单题、中等题）。
// 不用讲解里「高斯波包的 σ_xσ_p = ħ/2」和不确定关系的不等式当已知：
// p1 把题给的波函数放在格点上，用数值傅里叶变换求动量分布，直接算它的标准差；
// p2 对一批够好的波函数（高斯、带二次相位的、带尖角的、两团的、实的、复的），用数值傅里叶变换算 σ_p、⟨K⟩，逐条找反例；
// p3、p4 要的下限，用数值求极小：在格点上固定 ⟨x²⟩，求 ⟨k²⟩ 的最小值（谐振子型矩阵的最低特征值，反幂法）。
//    p3 直接在波数上求极小：限定动能对 150 eV 的均方偏差，求 ∫|dψ̃/dk|²（就是 σ_x²）的最小值，范围连 k = 0 和反方向也算进去。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.uncertainty-wave-packets.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = readonly [number, number];
type Fn = (x: number) => C;

const expi = (t: number): C => [Math.cos(t), Math.sin(t)];
const scale = (s: number, a: C): C => [s * a[0], s * a[1]];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];

interface Spread {
  meanX: number;
  sigmaX: number;
  meanK: number;
  sigmaK: number;
  k2: number;
}

/** 位置、波数两个分布的平均值和标准差。波数这一边直接用数值傅里叶变换，不用 ∫|ψ′|²。 */
function spreads(psi: Fn, L: number, Kmax: number, nx = 1600, nk = 1600): Spread {
  const dx = (2 * L) / nx;
  const xs = Array.from({ length: nx }, (_, i) => -L + (i + 0.5) * dx);
  const vals = xs.map(psi);
  let n0 = 0;
  let n1 = 0;
  let n2 = 0;
  xs.forEach((x, i) => {
    const w = vals[i][0] ** 2 + vals[i][1] ** 2;
    n0 += w;
    n1 += w * x;
    n2 += w * x * x;
  });
  const dk = (2 * Kmax) / nk;
  let m0 = 0;
  let m1 = 0;
  let m2 = 0;
  for (let j = 0; j < nk; j++) {
    const k = -Kmax + (j + 0.5) * dk;
    let re = 0;
    let im = 0;
    // 用旋转递推省掉三角函数
    let c = Math.cos(k * xs[0]);
    let s = -Math.sin(k * xs[0]);
    const cd = Math.cos(k * dx);
    const sd = -Math.sin(k * dx);
    for (let i = 0; i < nx; i++) {
      re += vals[i][0] * c - vals[i][1] * s;
      im += vals[i][0] * s + vals[i][1] * c;
      const c2 = c * cd - s * sd;
      s = c * sd + s * cd;
      c = c2;
    }
    const w = re * re + im * im;
    m0 += w;
    m1 += w * k;
    m2 += w * k * k;
  }
  // 两边的总积分应当相等：∫|ψ|²dx = ∫|ψ̃|²dk
  agree((m0 * dx * dx * dk) / (2 * Math.PI), n0 * dx, '两边的总积分相等', 5e-3);
  const meanX = n1 / n0;
  const meanK = m1 / m0;
  return { meanX, sigmaX: Math.sqrt(n2 / n0 - meanX ** 2), meanK, sigmaK: Math.sqrt(m2 / m0 - meanK ** 2), k2: m2 / m0 };
}

/**
 * 一切波函数里 σ_xσ_k 的最小值（数值）：在格点上求 −d²/dx² + x² 的最低特征值 λ。
 * 对任意 ψ 有 ⟨k²⟩ + ⟨x²⟩ ≥ λ；伸缩以后 s²⟨k²⟩ + ⟨x²⟩/s² ≥ λ 对一切 s 成立，取最小的 s 得 2√(⟨k²⟩⟨x²⟩) ≥ λ。
 */
function minimalProduct(n: number): number {
  const L = 8;
  const h = (2 * L) / n;
  const off = -1 / (h * h);
  const diag = Array.from({ length: n - 1 }, (_, i) => 2 / (h * h) + (-L + (i + 1) * h) ** 2);
  let v = diag.map((_, i) => Math.exp(-Math.abs(-L + (i + 1) * h)));
  let lambda = 0;
  for (let it = 0; it < 40; it++) {
    // 追赶法解三对角方程
    const c = new Array<number>(n - 1);
    const d = new Array<number>(n - 1);
    c[0] = off / diag[0];
    d[0] = v[0] / diag[0];
    for (let i = 1; i < n - 1; i++) {
      const m = diag[i] - off * c[i - 1];
      c[i] = off / m;
      d[i] = (v[i] - off * d[i - 1]) / m;
    }
    for (let i = n - 3; i >= 0; i--) d[i] -= c[i] * d[i + 1];
    const norm = Math.sqrt(d.reduce((a, b) => a + b * b, 0));
    lambda = Math.sqrt(v.reduce((a, b) => a + b * b, 0)) / norm;
    v = d.map((x) => x / norm);
  }
  return lambda / 2;
}

/**
 * 动能对 mean 的均方根偏差是 sd 时，σ_x 的最小值（nm）。σ_x² 的极小就是 ∫|dψ̃/dk|²dk 的极小（平移到 ⟨x⟩ = 0），
 * 求 −d²/dk² + λ(E(k) − mean)² 的最低特征函数，二分 λ 使偏差等于 sd。k 从 −75 到 75 nm⁻¹。
 */
function shortest(mean: number, sd: number, h2m: number): number {
  const n = 30000;
  const h = 150 / n;
  const off = -1 / (h * h);
  const dev2 = Array.from({ length: n - 1 }, (_, i) => (h2m * (-75 + (i + 1) * h) ** 2 - mean) ** 2);
  const ground = (lam: number): [number, number] => {
    let v = dev2.map(() => 1);
    for (let it = 0; it < 60; it++) {
      const c = new Array<number>(n - 1);
      const d = new Array<number>(n - 1);
      for (let i = 0; i < n - 1; i++) {
        const m = 2 / (h * h) + lam * dev2[i] - (i > 0 ? off * c[i - 1] : 0);
        c[i] = off / m;
        d[i] = (v[i] - (i > 0 ? off * d[i - 1] : 0)) / m;
      }
      for (let i = n - 3; i >= 0; i--) d[i] -= c[i] * d[i + 1];
      const norm = Math.sqrt(d.reduce((a, b) => a + b * b, 0));
      v = d.map((x) => x / norm);
    }
    let e2 = 0;
    let slope = v[0] ** 2 / (h * h);
    for (let i = 0; i < n - 1; i++) {
      e2 += v[i] ** 2 * dev2[i];
      slope += (((v[i + 1] ?? 0) - v[i]) / h) ** 2;
    }
    return [Math.sqrt(e2), Math.sqrt(slope)];
  };
  let lo = 1;
  let hi = 1e6;
  for (let i = 0; i < 24; i++) {
    const m = Math.sqrt(lo * hi);
    if (ground(m)[0] > sd) lo = m;
    else hi = m;
  }
  return ground(hi)[1];
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.uncertainty-wave-packets',
  notes: {
    p1: '数值傅里叶变换求波数分布的标准差，取 q = 0、5、−12 nm⁻¹ 都一样，乘 ħ/m 得 3.859。常见错答：把 b 当位置的标准差得 1.93，把 b/√2 当标准差（|ψ|² 降到 1/e）得 2.73，用 ħ/σ_x 得 7.72，用 h 代 ħ 得 24.2，都在容差以外。',
    p2: '在九个够好的波函数上逐条检验。A、B 用带二次相位的高斯函数、不同 k₀ 的高斯函数；C 用全部九个，λ 取 1.7、3；D 用 σ_p 小而 k₀ 大的高斯函数；E 用四个实函数（含三角形和两团的）。',
    p3: 'σ_xσ_k 的最小值由数值特征值得到。按平均 150、标准差 0.30 的窄分布抽动能，换成波数求标准差，得 0.06275 nm⁻¹，下限 7.97 nm；再在 −75 到 75 nm⁻¹ 上直接求极小，也是 7.97，所以不用另设动能的分布长什么样。常见错答：把 p = √(2mE) 的二分之一漏掉（σ_k/k = σ_E/E）得 3.98，漏掉不等式里的二分之一得 15.9，直接用 σ_E 当动能算 σ_k 得 0.178，都在容差以外。',
    p4: '最小乘积同上。cσ_p 得 32.88；中子一个方向得 0.5764。常见错答：漏二分之一得 65.8、2.31，把三个方向都算上得 1.73，动能多除或少除一个 2 得 0.288、1.15，都在容差以外。',
  },
  compute() {
    const least = (4 * minimalProduct(3200) - minimalProduct(1600)) / 3; // 格距减半，误差减到四分之一，外推
    agree(least, 0.5, '数值特征值给出的最小乘积', 1e-8);

    // ---------- p1（10⁵ m/s）----------
    const hbar = 1.0546e-34;
    const me = 9.109e-31;
    const b = 0.3; // nm
    const speed = (q: number) => {
      const psi: Fn = (x) => scale(Math.exp((-x * x) / (b * b)), expi(q * x));
      const s = spreads(psi, 1.6, 45, 1200, 1200);
      check(Math.abs(s.meanK - q) < 1e-6, 'p1：平均波数');
      return ((hbar * s.sigmaK * 1e9) / me) / 1e5;
    };
    const p1 = speed(0);
    agree(speed(5), p1, 'p1：和 q 无关', 1e-6);
    agree(speed(-12), p1, 'p1：和 q 无关', 1e-6);

    // ---------- p2（ħ = m = 1）----------
    const gauss = (sig: number, k0: number, chirp = 0): Fn => (x) => scale(Math.exp((-x * x) / (4 * sig * sig)), expi(k0 * x + chirp * x * x));
    const reals: Fn[] = [
      gauss(0.8, 0),
      (x) => [Math.max(0, 1 - Math.abs(x - 0.5)), 0],
      (x) => [Math.exp(-((x - 3) ** 2)) - 0.6 * Math.exp(-((x + 3) ** 2)), 0],
      (x) => [Math.sin(2 * x + 0.4) * Math.exp((-x * x) / 3), 0],
    ];
    const complexes: Fn[] = [
      gauss(1, 2),
      gauss(1, 0, 0.6),
      gauss(1.4, -1.5, 0.2),
      (x) => add(scale(Math.exp(-((x - 1.5) ** 2)), expi(2 * x)), scale(0.5 * Math.exp(-((x + 1) ** 2) / 2), expi(-x))),
      (x) => scale(Math.max(0, 1 - x * x / 4), expi(1.3 * x + 0.3 * x ** 3)),
    ];
    const all = [...reals, ...complexes];
    const L = 9;
    const Kmax = 60;
    const of = (psi: Fn) => spreads(psi, L, Kmax);
    const base = all.map(of);
    const near = (u: number, v: number, tol = 1e-3) => Math.abs(u - v) < tol * Math.max(1, Math.abs(u));
    base.forEach((s) => check(s.sigmaX * s.sigmaK > 0.5 - 1e-3, 'p2：检验例子都不违反不确定关系'));

    // A：换成共轭，σ_p「一般会变」。只要全部例子都不变，这句话就不成立
    const conj = (psi: Fn): Fn => (x) => [psi(x)[0], -psi(x)[1]];
    const optA = !all.every((psi, i) => {
      const s = of(conj(psi));
      return near(s.sigmaK, base[i].sigmaK, 1e-6) && near(s.meanK, -base[i].meanK, 1e-6);
    });
    // B：|ψ|² 相同，σ_p 可以不同：有一对就成立
    const flat = of(gauss(1, 0));
    const bent = of(gauss(1, 0, 0.6));
    check(near(flat.sigmaX, bent.sigmaX, 1e-9), 'p2 B：两个状态的位置分布相同');
    const optB = Math.abs(flat.sigmaK - bent.sigmaK) > 0.1;
    // C：伸缩
    const optC = [1.7, 3].every((lam) =>
      all.every((psi, i) => {
        const s = spreads((x) => psi(lam * x), L / lam, Kmax * lam);
        return (
          near(s.sigmaX * s.sigmaK, base[i].sigmaX * base[i].sigmaK) &&
          Math.abs(s.sigmaX - base[i].sigmaX) > 1e-2 &&
          Math.abs(s.sigmaK - base[i].sigmaK) > 1e-2
        );
      }),
    );
    // D：σ_p 较大的平均动能也较大
    let optD = true;
    for (const s of base) for (const t of base) if (s.sigmaK > t.sigmaK + 1e-2 && s.k2 <= t.k2 - 1e-2) optD = false;
    // E：实函数的 ⟨K⟩ = σ_p²/2m
    const optE = reals.every((_, i) => near(base[i].k2, base[i].sigmaK ** 2, 1e-6));
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（nm）----------
    const h2m = 0.0381; // eV·nm²
    const sigmaKofE = (mean: number, sd: number) => {
      // 动能取窄的钟形分布，换成波数再算标准差
      let w0 = 0;
      let w1 = 0;
      let w2 = 0;
      const n = 4000;
      for (let i = 0; i <= n; i++) {
        const u = -6 + (12 * i) / n;
        const k = Math.sqrt((mean + sd * u) / h2m) - Math.sqrt(mean / h2m); // 减去中心，免得相消
        const w = Math.exp((-u * u) / 2);
        w0 += w;
        w1 += w * k;
        w2 += w * k * k;
      }
      return Math.sqrt(w2 / w0 - (w1 / w0) ** 2);
    };
    // 动能散开得很小时的比例：取千分之一的散布再放大，去掉二阶的零头（相对大小约 2e-6）
    const p3 = least / (1000 * sigmaKofE(150, 0.0003));
    agree(least / sigmaKofE(150, 0.3), p3, 'p3：按 0.30 eV 直接算', 1e-5);
    agree(shortest(150, 0.3, h2m), p3, 'p3：在波数上直接求极小', 1e-3);
    // 反过来核对：这么长的高斯波包，动能的标准差确实是 0.30 eV
    const sdOfE = (sigX: number) => {
      const sk = least / sigX;
      const k0 = Math.sqrt(150 / h2m - sk * sk);
      let w0 = 0;
      let w1 = 0;
      let w2 = 0;
      for (let i = 0; i <= 4000; i++) {
        const u = -8 + (16 * i) / 4000;
        const E = h2m * (k0 + sk * u) ** 2;
        const w = Math.exp((-u * u) / 2);
        w0 += w;
        w1 += w * E;
        w2 += w * E * E;
      }
      agree(w1 / w0, 150, 'p3：平均动能', 1e-6);
      return Math.sqrt(w2 / w0 - (w1 / w0) ** 2);
    };
    agree(bisect((x) => sdOfE(x) - 0.3, 2, 30), p3, 'p3：反过来由能量的散布二分出 σ_x', 1e-3);

    // ---------- p4（MeV）----------
    const hc = 197.3;
    const sx = 3;
    const cp = (least * hc) / sx;
    const Kn = 0.5 * 41.5 * (least / sx) ** 2;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [cp, Kn] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
