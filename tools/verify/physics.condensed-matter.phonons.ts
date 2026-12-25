// 独立验算 physics.condensed-matter.phonons 的 p1–p4（简单题、中等题）。
// 不套讲解的色散、反冲和 ⟨u²⟩ 的式子：振子的波函数在格点上积分；链子列出每个原子的受力，整个矩阵对角化；
// ⟨u²⟩ 把德拜模型的各种频率逐个加起来。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.phonons.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

/** 实对称矩阵的本征值，从小到大（雅可比转动）。 */
function eigenvalues(input: number[][]): number[] {
  const a = input.map((row) => [...row]);
  const n = a.length;
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += a[p][q] ** 2;
    if (off < 1e-22) break;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(a[p][q]) < 1e-16) continue;
        const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
        const t = (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.hypot(theta, 1));
        const c = 1 / Math.hypot(t, 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const u = a[k][p];
          const v = a[k][q];
          a[k][p] = c * u - s * v;
          a[k][q] = s * u + c * v;
        }
        for (let k = 0; k < n; k++) {
          const u = a[p][k];
          const v = a[q][k];
          a[p][k] = c * u - s * v;
          a[q][k] = s * u + c * v;
        }
      }
  }
  return a.map((row, i) => row[i]).sort((x, y) => x - y);
}

/** 首尾相接的链，第 i 个原子重 masses[i]，它和下一个之间的弹簧是 springs[i]。返回全部 ω²。 */
function ring(masses: number[], springs: number[]): number[] {
  const n = masses.length;
  const m = masses.map(() => masses.map(() => 0));
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    m[i][i] += springs[i] / masses[i];
    m[j][j] += springs[i] / masses[j];
    m[i][j] -= springs[i] / Math.sqrt(masses[i] * masses[j]);
    m[j][i] -= springs[i] / Math.sqrt(masses[i] * masses[j]);
  }
  return eigenvalues(m);
}

const repeat = (pattern: number[], times: number): number[] => Array.from({ length: pattern.length * times }, (_, i) => pattern[i % pattern.length]);

export const verification: Verification = {
  lesson: 'physics.condensed-matter.phonons',
  notes: {
    p1: '基态波函数乘上 e^{ipx/ħ}，在格点上和原来的波函数叠一次，平方就是没有升级的机会；再把升到第 1、2、3 级的机会逐个积分加起来，一致。1.33%，13.5 千次。常见的错：能量用 ħω/2 得 2.65%，用 p²/m 得 2.65%，第二问忘了 ln 2 得 9.39，都判错。第一问不取指数得 1.34，也判错。',
    p2: 'A：金刚石的四根键列出受力，三条光学支在原胞中心都不为 0。B：20 个原子的环，温度加倍，声子的平均数变大。C：两种原子的环整个对角化，轻的换得更轻，能隙的下沿不动。D：绝对零度声子数是 0，⟨u²⟩ 不是 0。E：晶体能给的波矢是 G 加减 K，比 |K| 大的多得是。所以 C、D。',
    p3: '拉一拉链子得弹性模量，除以密度得声速，由题面的声速反求弹簧；再把 24 个离子的环整个对角化，取最高的频率。65.5 μm。常见的错：原子间距当成原胞的边长得 131 或 32.8，约化质量写成平均质量得 65.6（钾和氯差不多重，差千分之二，分不开，但差别在题面的位数以下），角频率当频率得 10.4。',
    p4: '德拜模型的各种频率逐个加：铅每种振动分 kT，氦每种振动取零点能。0.097、0.28。铅不用高温近似、把余切双曲函数照实加，仍是 0.097。常见的错：只算一个方向得 0.056、0.16，铅忘了平方根得 0.0094，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const h = 6.626e-34;
    const hbar = h / (2 * Math.PI);
    const ion = 6.64e-26;
    const p = h / 729e-9;
    // 升到第 n 级的机会：谐振子的波函数用递推写出，在格点上积分
    const chance = (hertz: number, n: number): number => {
      const omega = 2 * Math.PI * hertz;
      const len = Math.sqrt(hbar / (ion * omega));
      const psi = (y: number): number => {
        let prev = 0;
        let cur = Math.PI ** -0.25 * Math.exp((-y * y) / 2);
        for (let k = 0; k < n; k++) [prev, cur] = [cur, Math.sqrt(2 / (k + 1)) * y * cur - Math.sqrt(k / (k + 1)) * prev];
        return cur;
      };
      const ground = (y: number) => Math.PI ** -0.25 * Math.exp((-y * y) / 2);
      const kick = (p * len) / hbar;
      let re = 0;
      let im = 0;
      const step = 0.01;
      for (let y = -12; y <= 12; y += step) {
        re += psi(y) * ground(y) * Math.cos(kick * y) * step;
        im += psi(y) * ground(y) * Math.sin(kick * y) * step;
      }
      return re * re + im * im;
    };
    const jumped = 1 - chance(7e5, 0);
    agree([1, 2, 3, 4].reduce((s, n) => s + chance(7e5, n), 0), jumped, 'p1：升到各级的机会加起来', 1e-7);
    const half = bisectN((f) => chance(f, 0) - 0.5, 3e3, 7e5) / 1000;

    // ---------- p2 ----------
    // A：金刚石，每个原子四根键，键的方向 (±1,±1,±1)/√3。两个碳相对着动，合力的矩阵是 Σ e eᵀ
    const bonds = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map((v) => v.map((x) => x / Math.sqrt(3)));
    const pull = [0, 1, 2].map((i) => [0, 1, 2].map((j) => bonds.reduce((s, e) => s + e[i] * e[j], 0)));
    const cell = [0, 1, 2, 3, 4, 5].map((i) => [0, 1, 2, 3, 4, 5].map((j) => (Math.floor(i / 3) === Math.floor(j / 3) ? 1 : -1) * pull[i % 3][j % 3]));
    const diamond = eigenvalues(cell);
    const noOptical = diamond.filter((w2) => w2 > 1e-9).length === 0;
    check(diamond.filter((w2) => Math.abs(w2) < 1e-9).length === 3, 'p2 A：三条声学支从 0 开始');
    // B：k_B T 用 ħ√(C/M) 作单位
    const modes = ring(repeat([1], 20), repeat([1], 20)).filter((w2) => w2 > 1e-9).map(Math.sqrt);
    const count = (t: number) => modes.reduce((s, w) => s + (t === 0 ? 0 : 1 / Math.expm1(w / t)), 0);
    const fixedCount = Math.abs(count(1) - count(2)) < 1e-6;
    // C：12 个原胞，声学支占最低的 12 个，最高的那个就在边界上
    const edge = (light: number) => {
      const w2 = ring(repeat([light, 2], 12), repeat([1], 24));
      check(w2[12] - w2[11] > 0.05, 'p2 C：两支之间有空隙');
      return w2[11];
    };
    const edgeStays = Math.abs(edge(1) - edge(0.9)) < 1e-9 && Math.abs(edge(1) - edge(0.3)) < 1e-9;
    // D：每种振动在绝对零度仍有 ħ/(2Mω) 的抖动
    const zeroPoint = modes.reduce((s, w) => s + 1 / (2 * w * modes.length), 0);
    const dimAtZero = count(0) === 0 && Math.exp(-zeroPoint) < 1;
    // E：间距取 1 的一维晶体，波矢的改变是 2πn ± K
    const K = 0.7;
    const atMostK = [-2, -1, 0, 1, 2].every((n) => Math.abs(2 * Math.PI * n - K) <= K + 1e-12);
    const p2 = chosen([noOptical, fixedCount, edgeStays, dimAtZero, atMostK]);

    // ---------- p3 ----------
    const u = 1.66054e-27; // 只用到两种质量之比和弹簧，答案和它无关
    const [k39, cl] = [39.1 * u, 35.5 * u];
    const d = 0.3146e-9;
    // 每单位长度伸长一个分数 ε，弹簧里的力是 C·d·ε；密度是 (M₁ + M₂)/(2d)
    const speed = (C: number) => Math.sqrt((C * d) / ((k39 + cl) / (2 * d)));
    const C = bisectN((x) => speed(x) - 4.52e3, 1, 200, 80);
    const unit = C / u / 40;
    const top = (cells: number) => {
      const w2 = ring(repeat([39.1 / 40, 35.5 / 40], cells), repeat([1], 2 * cells));
      return Math.sqrt(w2[w2.length - 1] * unit);
    };
    agree(top(12), top(5), 'p3：最高的频率和链子多长无关', 1e-9);
    // 声速另从长环最慢的一种振动查一遍：40 个原胞，波长 80 个间距，色散的偏差不到千分之一
    const long = ring(repeat([39.1 / 40, 35.5 / 40], 40), repeat([1], 80));
    agree((Math.sqrt(long[1] * unit) * 80 * d) / (2 * Math.PI), 4.52e3, 'p3：最慢的一种振动跑多快', 2e-3);
    const p3 = ((2 * Math.PI * 3e8) / top(12)) * 1e6;

    // ---------- p4 ----------
    const dalton = 1.661e-27;
    const hb = 1.055e-34;
    const kB = 1.381e-23;
    // 每个原子 3 种振动，频率按 3ω²/ω_D³ 分布；一种振动给 ⟨u²⟩ 出 2×(势能)/(Mω²)
    const shake = (mass: number, debye: number, energy: (w: number) => number) => {
      const wD = (kB * debye) / hb;
      const sum = integrate((x) => 3 * x * x * (energy(x * wD) / (mass * dalton * (x * wD) ** 2)) * 1e22, 1e-9, 1, 40, 16);
      return Math.sqrt((3 * sum) / 1e22);
    };
    const T = 600.6;
    const lead = shake(207.2, 105, () => kB * T) / 0.35e-9;
    const leadExact = shake(207.2, 105, (w) => (hb * w) / 2 / Math.tanh((hb * w) / (2 * kB * T))) / 0.35e-9;
    agree(leadExact, lead, 'p4：铅在熔点，高温的式子够准', 2e-3);
    const helium = shake(4.003, 26, (w) => (hb * w) / 2) / 0.367e-9;

    return {
      p1: { type: 'tuple', value: [100 * jumped, half] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [lead, helium] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
