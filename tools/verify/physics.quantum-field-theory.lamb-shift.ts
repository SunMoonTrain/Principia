// 独立验算 physics.quantum-field-theory.lamb-shift 的 p1–p4（简单题、中等题）。
// 不引讲解的贝特式子：把「没有拴住的一份」减去「拴住的一份」对光子能量逐段积分，再对电子的各级求和。
// 氢的各级用拉盖尔基（束缚态和连续态一起离散化）对角化得到，权重的总和、平均激发能都由它算出，再拿来判第 2 题的 A、C、D（D 另要 2p 到 s、d 各级）。
// 第 1 题的 7.65 照题面当已知，只算「能级差都乘 Z²」以后变成多少；第 3、4 题由每一档光子出的一份逐档加起来。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.lamb-shift.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, integrate } from './physics.newtonian-mechanics._nm.ts';

const ALPHA = 1 / 137.036;
/** 电子的静能，单位是哈特里（原子单位里 m = ħ = 1，c = 1/α）。 */
const REST = 1 / ALPHA ** 2;

/** 实对称矩阵的雅可比对角化，返回特征值和特征向量（按列）。 */
function eigen(input: number[][]): { values: number[]; vectors: number[][] } {
  const n = input.length;
  const a = input.map((row) => [...row]);
  const v: number[][] = a.map((_, i) => a.map((__, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    let diag = 0;
    for (let i = 0; i < n; i++) {
      diag += a[i][i] ** 2;
      for (let j = 0; j < i; j++) off += a[i][j] ** 2;
    }
    if (off < 1e-26 * diag) break;
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        if (a[p][q] === 0) continue;
        const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
        const t = (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[k][p], a[k][q]];
          a[k][p] = c * x - s * y;
          a[k][q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[p][k], a[q][k]];
          a[p][k] = c * x - s * y;
          a[q][k] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [v[k][p], v[k][q]];
          v[k][p] = c * x - s * y;
          v[k][q] = s * x + c * y;
        }
      }
    }
  }
  return { values: a.map((row, i) => row[i]), vectors: v };
}

interface Radial {
  energies: number[];
  /** 每一级的径向函数 u(r) 和 u'(r) 在格点上的值。 */
  u: number[][];
  du: number[][];
}

/** 径向格点：r = x²，挨着原子核的地方密。 */
const GRID = 6000;
const RMAX = 120;
const H = Math.sqrt(RMAX) / GRID;
const nodes = Array.from({ length: GRID }, (_, i) => ((i + 0.5) * H) ** 2);
const weights = nodes.map((r) => 2 * Math.sqrt(r) * H);

/** 势能是 −charge/r、角动量是 l 时，用 size 个拉盖尔函数对角化。质量是 1。 */
function radial(charge: number, l: number, size: number, lambda: number): Radial {
  const a = 2 * l + 2;
  const phi: number[][] = [];
  const dphi: number[][] = [];
  for (let k = 0; k < size; k++) {
    phi.push(new Array<number>(GRID).fill(0));
    dphi.push(new Array<number>(GRID).fill(0));
  }
  let norm = 1;
  for (let j = 1; j <= a; j++) norm *= j;
  nodes.forEach((r, i) => {
    const x = 2 * lambda * r;
    let prev = 0;
    let cur = 1;
    let g = norm;
    for (let k = 0; k < size; k++) {
      const scale = Math.sqrt((2 * lambda) / g) * x ** (l + 1) * Math.exp(-x / 2);
      phi[k][i] = scale * cur;
      // x L_k' = k L_k − (k+a) L_{k−1}
      dphi[k][i] = 2 * lambda * scale * (((l + 1) / x - 0.5) * cur + (k * cur - (k + a) * prev) / x);
      const next = ((2 * k + 1 + a - x) * cur - (k + a) * prev) / (k + 1);
      prev = cur;
      cur = next;
      g *= (k + 1 + a) / (k + 1);
    }
  });
  const h = phi.map((_, p) =>
    phi.map((__, q) => {
      let s = 0;
      for (let i = 0; i < GRID; i++) {
        const r = nodes[i];
        s += weights[i] * (0.5 * dphi[p][i] * dphi[q][i] + ((l * (l + 1)) / (2 * r * r) - charge / r) * phi[p][i] * phi[q][i]);
      }
      return s;
    }),
  );
  const { values, vectors } = eigen(h);
  const order = values.map((_, i) => i).sort((p, q) => values[p] - values[q]);
  const combine = (basis: number[][], j: number): number[] =>
    nodes.map((_, i) => basis.reduce((s, row, k) => s + vectors[k][j] * row[i], 0));
  return { energies: order.map((j) => values[j]), u: order.map((j) => combine(phi, j)), du: order.map((j) => combine(dphi, j)) };
}

/** s 态到各个 p 态：能级差和 |p|² 的权重（三个方向、三个 m 都加起来）。 */
function transitions(s: Radial, p: Radial, which: number): { gap: number; strength: number }[] {
  return p.energies.map((energy, j) => {
    let element = 0;
    for (let i = 0; i < GRID; i++) element += weights[i] * p.u[j][i] * (s.du[which][i] - s.u[which][i] / nodes[i]);
    return { gap: energy - s.energies[which], strength: element ** 2 };
  });
}

/** 2p 到各个 s 态、d 态：能级差和 |p|² 的权重（末态的 m 都加起来，2p 的三个 m 结果相同）。 */
function fromP(p: Radial, s: Radial, d: Radial, which: number): { gap: number; strength: number }[] {
  const link = (to: Radial, share: number, slope: number): { gap: number; strength: number }[] =>
    to.energies.map((energy, j) => {
      let element = 0;
      for (let i = 0; i < GRID; i++) element += weights[i] * to.u[j][i] * (p.du[which][i] + (slope * p.u[which][i]) / nodes[i]);
      return { gap: energy - p.energies[which], strength: share * element ** 2 };
    });
  return [...link(s, 1 / 3, 1), ...link(d, 2 / 3, -2)];
}

/** 还没有减质量时的移动，单位同 shift：−(2α³/3π) Σ|p|²·∫k dk/(Δ+k)，积分就是 K 减去剩下的一份。 */
function unsubtracted(list: { gap: number; strength: number }[], cutoff: number): number {
  return -((2 * ALPHA ** 3) / (3 * Math.PI)) * list.reduce((sum, t) => sum + t.strength * (cutoff - survived(t.gap, cutoff)), 0);
}

/** 一档档光子加起来：没有拴住的一份减去拴住的一份，积到 cutoff。分母经过 0 时取对称的值。 */
function survived(gap: number, cutoff: number): number {
  if (gap === 0) return 0;
  // 对 ln k 积分；gap < 0 时，0 到 2|gap| 这一段关于 |gap| 对称，两边正好抵消，从 2|gap| 积起
  const d = Math.abs(gap);
  if (gap > 0) return integrate((x) => (d * Math.exp(x)) / (d + Math.exp(x)), Math.log(d) - 30, Math.log(cutoff), 80);
  return integrate((x) => (-d * Math.exp(x)) / (Math.exp(x) - d), Math.log(2 * d), Math.log(cutoff), 80);
}

/** 移动的大小，单位是哈特里：(2α³/3π) Σ|p|²·survived。质量是 mass 时，原子单位里的长度、能量照比例换。 */
function shift(list: { gap: number; strength: number }[], cutoff: number, mass = 1): number {
  return ((2 * ALPHA ** 3) / (3 * Math.PI * mass ** 2)) * list.reduce((sum, t) => sum + t.strength * survived(t.gap, cutoff), 0);
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.lamb-shift',
  notes: {
    p1: '能级差都乘 Z²，逐档积分的对数就少 ln Z²，前面乘 Z⁴；He⁺ 是 13.1 倍，铀是 −1.305×10⁷ 倍，对数减到 0 的 Z 是 45.8（解答里的 46）。照题面填 13.1、−1.3 判对。错法：直接答 16 倍、7.2 判错；把 ln Z² 写成 ln Z 得 14.6 倍、+2.9，判错。',
    p2: '对角化求出氢的各级，A 两种电荷的势能一样，移动不变；B 碗形势能前六级由升降算符的矩阵元算，移动相等且为正；C 质量 207 倍、K 也跟着 207 倍，移动 207 倍；D 不减质量，K 从静能的 1 倍加到 1000 倍，2s、2p 各自照 K 涨，两级之差只照对数变，1s、2s 之差照 K 涨，平均动能另由径向函数直接积分核对；E 动量是 0，矩阵元都是 0，一点也不动。',
    p3: '每一档光子出 3α/2π·dk/k，积到普朗克能量得 17.96%；反过来二分得 10^130.3 电子伏。照平方涨的错式子，把每一档的份 3α/π·k dk 从 0 积起，二分得 8.66 兆电子伏。照题面填 18、8.7、130 判对。把自然对数当成常用对数得 7.8%，忘了开平方得 146.6，都判错。',
    p4: '系数由逐档积分得 135.6 兆赫，六分之一是 22.6 兆赫，移动是 1073.6 兆赫。两个距离是 2.2 和 2.3（先取整成 1074 再减，得 2.4）。',
  },
  compute() {
    const hydrogenS = radial(1, 0, 40, 1);
    const hydrogenP = radial(1, 1, 40, 1);
    agree(hydrogenS.energies[0], -0.5, '氢 1s 的能量', 1e-4);
    agree(hydrogenS.energies[1], -0.125, '氢 2s 的能量', 1e-4);
    const from1s = transitions(hydrogenS, hydrogenP, 0);
    const from2s = transitions(hydrogenS, hydrogenP, 1);
    const kinetic = from2s.reduce((sum, t) => sum + t.strength, 0);
    agree(kinetic, 0.25, '2s 的 ⟨p²⟩', 1e-3);

    // p1：对数在 Z = 1 时是 7.65，由此定出「一个有代表性的能级差」，再把它乘 Z²
    const typical = REST * Math.exp(-7.65);
    // K 远大于能级差时，从那个能级差起，每一档光子（dk/k）出的一份一样多；带符号地从能级差积到静能
    const decades = (Z: number): number => integrate(() => 1, Math.log(typical * Z ** 2), Math.log(REST));
    agree(survived(typical, REST) / typical, decades(1), 'p1：两端截断的式子和逐档积分', 1e-3);
    const move = (Z: number): number => Z ** 4 * decades(Z);
    const helium = move(2) / move(1);
    const uranium = move(92) / move(1) / 1e7;
    agree(bisectN(move, 2, 200), 46, 'p1：对数减到 0 的 Z（解答）', 5e-3);

    // p2
    const claims: boolean[] = [];
    const s2 = shift(from2s, REST);
    const s1 = shift(from1s, REST);
    check(s2 > 0 && s1 > 0, '氢的 1s、2s 都升高');
    const coulomb = (nucleus: number, particle: number): number => -(nucleus * particle);
    // A：势能只看两边电荷的乘积；−1 与 +1、+1 与 −1 一样
    claims.push(coulomb(-1, 1) !== coulomb(1, -1));
    // B：|p|² 只连上下两级，(n+1)/2 和 n/2（单位 mħω），三个方向相加
    const omega = REST * 1e-6;
    const bowl = (n: number): number =>
      shift(
        [
          { gap: omega, strength: (3 * omega * (n + 1)) / 2 },
          { gap: -omega, strength: (3 * omega * n) / 2 },
        ],
        REST,
      );
    const levels = [0, 1, 2, 3, 4, 5].map(bowl);
    claims.push(levels.every((x) => x > 0 && Math.abs(x / levels[0] - 1) < 1e-3));
    // C：质量 M 倍时，长度除以 M：能级差、|p|² 分别乘 M、M²，K 取 Mmc²
    const M = 207;
    const heavy = shift(from2s.map((t) => ({ gap: t.gap * M, strength: t.strength * M ** 2 })), REST * M, M);
    claims.push(Math.abs(heavy / s2 / M - 1) < 1e-3);
    // D：不减质量。照 K 直线涨的部分，用 K 加到 1000 倍前后的变化除以 K 的变化来量
    const hydrogenD = radial(1, 2, 40, 1);
    const from2p = fromP(hydrogenP, hydrogenS, hydrogenD, 0);
    const u = hydrogenP.u[0];
    const du = hydrogenP.du[0];
    const direct = nodes.reduce((sum, r, i) => sum + weights[i] * (du[i] ** 2 + (2 * u[i] ** 2) / r ** 2), 0);
    agree(from2p.reduce((sum, t) => sum + t.strength, 0), direct, '2p 的 ⟨p²⟩：插入定态和直接积分', 2e-3);
    agree(direct, kinetic, '2s 和 2p 的 ⟨p²⟩ 相同', 2e-3);
    const slope = (list: { gap: number; strength: number }[]): number =>
      (unsubtracted(list, 1000 * REST) - unsubtracted(list, REST)) / (999 * REST);
    const [k1, k2, kp] = [slope(from1s), slope(from2s), slope(from2p)];
    check(k2 < 0 && Math.abs((k1 - k2) / k2) > 1, '没有减时，各级自己照 K 往下掉，1s、2s 之差也照 K 涨');
    claims.push(Math.abs((k2 - kp) / k2) < 3e-3);
    const p2p = shift(from2p, REST) * 6.579684e9;
    check(p2p > 3 && p2p < 5, `照贝特的式子，2p 升约 4 兆赫，算得 ${p2p}`);
    check(s1 / s2 > 7 && s1 / s2 < 8.5, '1s 和 2s 的移动之比约是 7.8');
    // E：没有拴住、动量是 p 时，没有减的一份是 −(2α/3πm²)p²K；p = 0 时是 0
    const free = (p: number): number => -((2 * ALPHA ** 3) / (3 * Math.PI)) * p ** 2 * REST;
    claims.push(free(0) < 0);

    // p3
    const portion = (K: number): number => integrate(() => 3 / (2 * Math.PI * 137), 0, Math.log(K / 5.11e5));
    const planck = portion(1.22e28) * 100;
    // 错的式子（平方）：一小段 dk 里出的一份是 (3α/π)·k dk/(mc²)²，从 0 积起，单位兆电子伏
    const wrongLaw = (K: number): number => integrate((k) => (3 * k) / (Math.PI * 137 * 0.511 ** 2), 0, K);
    const squared = bisectN((K) => wrongLaw(K) - 1, 0.1, 1000);
    const full = bisectN((x) => ((x * Math.LN10 - Math.log(5.11e5)) * 3) / (2 * Math.PI * 137) - 1, 10, 1000);

    // p4：对数每多 1，移动多多少兆赫（n = 2，用 |ψ(0)|² = 1/8π 的权重总和 2π|ψ(0)|² = 1/4）
    const MHZ = 6.579684e9;
    const unit = ((2 * ALPHA ** 3) / (3 * Math.PI)) * (1 / 4) * MHZ;
    // 题面叫人用讲解里的系数，那里写到 135.6；六分之一上差不到 0.01 兆赫
    const quoted = Math.round(unit * 10) / 10;
    agree(unit, 135.6, '对数前面的系数', 1e-3);
    const wrong = 1051 + quoted / 6;
    const p4 = [wrong, (1062 - 1051) / 5, (wrong - 1062) / 5];

    return {
      p1: { type: 'tuple', value: [helium, uranium] },
      p2: { type: 'choice', value: claims.flatMap((ok, i) => (ok ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [planck, squared, full] },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
