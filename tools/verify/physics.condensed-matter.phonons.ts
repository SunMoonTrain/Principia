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
    p1: '基态波函数乘上 e^{ipx/ħ}，在格点上和原来的波函数叠一次，平方就是没有升级的机会。升了级的那些次平均收多少：把升到第 n 级的机会乘 n 份逐个加起来，除以升级的机会；另用格点上的动能算出平均多收的能量，再除以升级的机会，一致。75.1 倍，13.5 千次。常见的错：当成每次正好一份得 74.6，忘了倒数得 0.0134，一份用 ħω/2 得 37.8，第二问忘了 ln 2 得 9.39，都判错。',
    p2: 'A：金刚石的四根键列出受力，三条光学支在原胞中心都不为 0。B：20 个原子的环，温度在各频率之上很多，再加倍，声子的总数加倍，平均每个声子的能量不变。C：两种原子的环整个对角化，轻的换得更轻，能隙的下沿不动。D：一种原子的环整个对角化，再把德拜模型的频率逐个加：换重的以后，绝对零度抖动变小，高温时不变。E：取一个倒格矢，解出两粒射来的波矢，一粒丢一份、一粒得一份，波矢的改变相同。所以 C、D、E。',
    p3: '拉一拉链子得弹性模量，除以密度得声速，由题面的声速反求弹簧；再把 24 个离子的环整个对角化，取最高的频率。65.5 μm。常见的错：原子间距当成原胞的边长得 131 或 32.8，约化质量写成平均质量得 65.6（钾和氯差不多重，差千分之二，分不开，但差别在题面的位数以下），角频率当频率得 10.4。',
    p4: '德拜模型的各种频率逐个加：氦每种振动取零点能，得 0.279。铅每种振动分 kT，用二分法找抖动占同样一份的温度，得 4.99 千开。另把余切双曲函数照实加，温度只差万分之几。常见的错：只算一个方向得 0.161（第二问不受影响），两种间距当成一样得 5.49 千开，忘了平方（和 T 成正比）得 1.73 千开，都判错。',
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
    const upper = [1, 2, 3, 4].map((n) => chance(7e5, n));
    agree(upper.reduce((s, c) => s + c, 0), jumped, 'p1：升到各级的机会加起来', 1e-7);
    // 反冲能量由光子的动量算；升到第 n 级收 n 份
    const recoil = (p * p) / (2 * ion);
    const perJump = upper.reduce((s, c, i) => s + c * (i + 1) * h * 7e5, 0) / jumped / recoil;
    // 第二条路：波函数乘上 e^{ipx/ħ} 以后的动能减去原来的动能，在格点上求导
    const gain = (() => {
      const len = Math.sqrt(hbar / (ion * 2 * Math.PI * 7e5));
      const kick = (p * len) / hbar;
      const step = 0.005;
      const g = (y: number) => Math.PI ** -0.25 * Math.exp((-y * y) / 2);
      let before = 0;
      let after = 0;
      for (let y = -10; y < 10; y += step) {
        const [a, b] = [g(y), g(y + step)];
        const [ca, cb] = [Math.cos(kick * y), Math.cos(kick * (y + step))];
        const [sa, sb] = [Math.sin(kick * y), Math.sin(kick * (y + step))];
        before += (b - a) ** 2 / step;
        after += ((b * cb - a * ca) ** 2 + (b * sb - a * sa) ** 2) / step;
      }
      return ((after - before) / 2) * h * 7e5;
    })();
    agree(gain / jumped / recoil, perJump, 'p1：升级的那些次平均收多少，两条路', 1e-4);
    const half = bisectN((f) => chance(f, 0) - 0.5, 3e3, 7e5) / 1000;

    // ---------- p2 ----------
    // A：金刚石，每个原子四根键，键的方向 (±1,±1,±1)/√3。两个碳相对着动，合力的矩阵是 Σ e eᵀ
    const bonds = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map((v) => v.map((x) => x / Math.sqrt(3)));
    const pull = [0, 1, 2].map((i) => [0, 1, 2].map((j) => bonds.reduce((s, e) => s + e[i] * e[j], 0)));
    const cell = [0, 1, 2, 3, 4, 5].map((i) => [0, 1, 2, 3, 4, 5].map((j) => (Math.floor(i / 3) === Math.floor(j / 3) ? 1 : -1) * pull[i % 3][j % 3]));
    const diamond = eigenvalues(cell);
    const noOptical = diamond.filter((w2) => w2 > 1e-9).length === 0;
    check(diamond.filter((w2) => Math.abs(w2) < 1e-9).length === 3, 'p2 A：三条声学支从 0 开始');
    // B：k_B T 用 ħ√(C/M) 作单位，频率最高是 2
    const modes = ring(repeat([1], 20), repeat([1], 20)).filter((w2) => w2 > 1e-9).map(Math.sqrt);
    const count = (t: number) => modes.reduce((s, w) => s + 1 / Math.expm1(w / t), 0);
    const heat = (t: number) => modes.reduce((s, w) => s + w / Math.expm1(w / t), 0);
    agree(count(400) / count(200), 2, 'p2 B：声子的总数加倍', 1e-2);
    const eachDoubles = Math.abs(heat(400) / count(400) / (heat(200) / count(200)) - 2) < 0.1;
    // C：12 个原胞，声学支占最低的 12 个，最高的那个就在边界上
    const edge = (light: number) => {
      const w2 = ring(repeat([light, 2], 12), repeat([1], 24));
      check(w2[12] - w2[11] > 0.05, 'p2 C：两支之间有空隙');
      return w2[11];
    };
    const edgeStays = Math.abs(edge(1) - edge(0.9)) < 1e-9 && Math.abs(edge(1) - edge(0.3)) < 1e-9;
    // D：换成 1.5 倍重的原子，弹簧不变。每种振动的 ⟨x²⟩ = (ħ/2Mω)coth(ħω/2kT)，ħ、弹簧取 1
    const wobble = (mass: number, t: number) =>
      ring(repeat([mass], 40), repeat([1], 40)).filter((w2) => w2 > 1e-9).reduce((s, w2) => {
        const w = Math.sqrt(w2);
        return s + (1 / (2 * mass * w)) * (t === 0 ? 1 : 1 / Math.tanh(w / (2 * t))) / 40;
      }, 0);
    // 再按德拜模型查一遍：频率的上限和 1/√M 成正比
    const debyeWobble = (mass: number, t: number) => {
      const top = 1 / Math.sqrt(mass);
      return integrate((x) => (3 * x * x) * (1 / (2 * mass * x * top)) * (t === 0 ? 1 : 1 / Math.tanh((x * top) / (2 * t))), 1e-6, 1, 40, 16);
    };
    const isotope = [wobble, debyeWobble].every((f) => f(1.5, 0) < 0.95 * f(1, 0) && Math.abs(f(1.5, 100) / f(1, 100) - 1) < 1e-3);
    // E：平面里，倒格矢 G=(2π,0)，K=(0.7,0.4)，一份能量 5（ħ²/2m 取 1）。改变都取 G−K，解射来的波矢
    const q = [2 * Math.PI - 0.7, -0.4];
    const incoming = (loss: number) => { // k₀² − |k₀+q|² = loss，k₀ 沿 q 的分量定，另加一点垂直的
      const q2 = q[0] ** 2 + q[1] ** 2;
      const s = -(loss + q2) / (2 * q2);
      return [s * q[0] - 0.3 * q[1], s * q[1] + 0.3 * q[0]];
    };
    const lossOf = (k0: number[]) => k0[0] ** 2 + k0[1] ** 2 - (k0[0] + q[0]) ** 2 - (k0[1] + q[1]) ** 2;
    const sameChange = Math.abs(lossOf(incoming(5)) - 5) < 1e-9 && Math.abs(lossOf(incoming(-5)) + 5) < 1e-9;
    const p2 = chosen([noOptical, eachDoubles, edgeStays, isotope, sameChange]);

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
    const helium = shake(4.003, 26, (w) => (hb * w) / 2) / 0.367e-9;
    const lead = (T: number) => shake(207.2, 105, () => kB * T) / 0.35e-9;
    const leadExact = (T: number) => shake(207.2, 105, (w) => (hb * w) / 2 / Math.tanh((hb * w) / (2 * kB * T))) / 0.35e-9;
    const asWild = bisectN((T) => lead(T) - helium, 300, 20000);
    agree(bisectN((T) => leadExact(T) - helium, 300, 20000), asWild, 'p4：这么热，高温的式子够准', 1e-3);
    check(lead(2022) < helium, 'p4：沸点上的铅抖得也不如氦');

    return {
      p1: { type: 'tuple', value: [perJump, half] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [helium, asWild / 1000] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
