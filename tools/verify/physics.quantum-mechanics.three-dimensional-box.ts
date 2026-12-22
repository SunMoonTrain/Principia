// 独立验算 physics.quantum-mechanics.three-dimensional-box 的 p1–p4（简单题、中等题）。
// 不用讲解里 E = E₀(n_x² + n_y² + n_z²) 这条现成的式子：
// 一维的能级用打靶法求（从一面墙积 ψ″ = −(E/K)ψ，调 E 使 ψ 在对面墙上回到 0），三个方向相加、从低到高排队，再一个个填电子。
// 「没有别的状态」另用三维差分核对：把 −∇² 在盒子的立方格点上写成一个大矩阵，不分离变量，
// 用 LDLᵀ 分解数「小于某个能量的本征值有几个」（惯性定理），和排队数出来的状态数比。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.three-dimensional-box.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const STEPS = 400;

/** 从 0 积到 a，返回格点上的 ψ（未归一化）和阱内零点个数。K = ħ²/2m。 */
function shoot(E: number, K: number, a: number): { psi: number[]; nodes: number } {
  const h = a / STEPS;
  const k = -E / K;
  let y = 0;
  let v = 1;
  const psi = [0];
  let nodes = 0;
  for (let i = 0; i < STEPS; i++) {
    const [y1, v1] = [v, k * y];
    const [y2, v2] = [v + (h / 2) * v1, k * (y + (h / 2) * y1)];
    const [y3, v3] = [v + (h / 2) * v2, k * (y + (h / 2) * y2)];
    const [y4, v4] = [v + h * v3, k * (y + h * y3)];
    const next = y + (h / 6) * (y1 + 2 * y2 + 2 * y3 + y4);
    v += (h / 6) * (v1 + 2 * v2 + 2 * v3 + v4);
    if (y !== 0 && next * y < 0) nodes++;
    y = next;
    psi.push(y);
  }
  return { psi, nodes };
}

/** 一维第 n 级。 */
function level(n: number, K: number, a: number): number {
  let lo = 0;
  let hi = K / (a * a);
  while (shoot(hi, K, a).nodes < n) hi *= 2;
  for (let i = 0; i < 55; i++) {
    const mid = (lo + hi) / 2;
    if (shoot(mid, K, a).nodes < n) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

function simpson(f: number[], step: number, from = 0, to = f.length - 1): number {
  let sum = f[from]! + f[to]!;
  for (let i = from + 1; i < to; i++) sum += ((i - from) % 2 === 1 ? 4 : 2) * f[i]!;
  return (sum * step) / 3;
}

/** 一维第 n 个归一化定态（宽 1）在格点上的值。 */
function state(n: number, K = 1): number[] {
  const raw = shoot(level(n, K, 1), K, 1).psi;
  const norm = Math.sqrt(simpson(raw.map((y) => y * y), 1 / STEPS));
  return raw.map((y) => y / norm);
}

/** 三边为 sides 的盒子（K = 1），能量从低到高排队，只取一维编号不超过 max 的。 */
function queue(sides: [number, number, number], max: number): number[] {
  const one = sides.map((s) => Array.from({ length: max }, (_, i) => level(i + 1, 1, s)));
  const all: number[] = [];
  for (const x of one[0]!) for (const y of one[1]!) for (const z of one[2]!) all.push(x + y + z);
  return all.sort((p, q) => p - q);
}

/** 三维差分 −∇²（格距 h，内部格点 nx × ny × nz，墙上为 0）的本征值里小于 E 的个数。 */
function countBelow(nx: number, ny: number, nz: number, h: number, E: number): number {
  const N = nx * ny * nz;
  const band = nx * ny;
  const at = (x: number, y: number, z: number) => x + nx * (y + ny * z);
  // 按行存下三角带：L[i][j − i + band]
  const L = Array.from({ length: N }, () => new Float64Array(band + 1));
  for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const i = at(x, y, z);
    L[i]![band] = 6 / (h * h) - E;
    if (x > 0) L[i]![band - 1] = -1 / (h * h);
    if (y > 0) L[i]![band - nx] = -1 / (h * h);
    if (z > 0) L[i]![0] = -1 / (h * h);
  }
  const D = new Float64Array(N);
  let negative = 0;
  for (let i = 0; i < N; i++) {
    const row = L[i]!;
    const first = Math.max(0, i - band);
    // row[j] 先存 L_ij D_j
    for (let j = first; j < i; j++) {
      const other = L[j]!;
      let s = row[j - i + band]!;
      const start = Math.max(first, j - band);
      for (let k = start; k < j; k++) s -= row[k - i + band]! * other[k - j + band]!;
      row[j - i + band] = s;
    }
    let d = row[band]!;
    for (let j = first; j < i; j++) {
      const ld = row[j - i + band]!;
      const l = ld / D[j]!;
      d -= ld * l;
      row[j - i + band] = l;
    }
    D[i] = d;
    if (d < 0) negative++;
  }
  return negative;
}

/** 从低到高、每个状态两个，填 electrons 个电子，返回总能量和最高一个有电子的能级。 */
function fill(levels: number[], electrons: number): { total: number; top: number } {
  check(electrons % 2 === 0, '电子数是偶数');
  const used = levels.slice(0, electrons / 2);
  return { total: 2 * used.reduce((s, e) => s + e, 0), top: used[used.length - 1]! };
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.three-dimensional-box',
  notes: {
    p1: '排队到 14E₀ 为止共 17 个状态，放 34 个电子；三维差分矩阵小于 15.3E₀ 的本征值也是 17 个。常见错：每个状态放一个得 17，每级只算一个状态得 12（六个能级各两个），只数最高一级得 12，都判错。',
    p2: 'A 边长 1、2.3 各放大到 2 倍，能级变为 1/4（错）；B 编号到 5 的 125 个状态，八块各占 1/8（对）；C 两个状态能量相同，在 5 个点上取 6 个时刻，概率密度不动，拿 ψ₁₁₁ + ψ₂₁₁ 对照会动（错）；D 能量是 6E₀ 的状态恰有 3 个（排队和差分矩阵一致），在正中心的值都是 0，它们的组合也就是 0，拿 3E₀ 对照不是 0（对）；E 9E₀ 的定态组成三维的空间（差分矩阵在 7.5E₀ 和 10E₀ 之间恰有 3 个本征值），四个必线性相关（对）。',
    p3: '每粒 8 个电子共 42E₀，两粒 84E₀；长合以后排队，前 8 个状态的能量是 2.25、3、4.25、5.25×2、6×3，合 76E₀，减少 8E₀，最高一级简并度 3，正好填满。漏掉碰巧的 (1,1,4) 时简并度填 2，判错。',
    p4: '不舍入得 606.66 nm；边长、w 照题面留三位小数（0.647、0.083）得 606.8，都填 607；w 舍成 0.08 得 602、边长舍成 0.65 得 612、w = 0.1 得 635，w = 0（直接用例 1 的模型）得 479，按晶格常数的平方成比例得 630，都判错。',
  },
  compute() {
    const E0 = level(1, 1, 1);
    const cube = queue([1, 1, 1], 7).map((e) => e / E0);
    const same = (x: number, y: number) => Math.abs(x - y) < 1e-6;

    // ---------- p1 ----------
    const upTo14 = cube.filter((e) => e < 14 + 1e-6);
    check(same(upTo14[upTo14.length - 1]!, 14), 'p1：14E₀ 真有这一级');
    const n = 11; // 每边内部格点数
    const h = 1 / (n + 1);
    const pi2 = Math.PI * Math.PI;
    // 差分的本征值比真的略低（最高到 3 号，低不到 6%），分界取在两级中间偏下
    agree(countBelow(n, n, n, h, 15.3 * pi2), upTo14.length, 'p1：三维差分数出的状态数', 1e-12);
    const p1 = 2 * upTo14.length;

    // ---------- p2 ----------
    const optA = [1, 2.3].every((a) => [1, 2, 3].every((k) => same(level(k, 1, 2 * a) / level(k, 1, a), 1 / 8)));
    const psi = [1, 2, 3, 4, 5].map((k) => state(k));
    const step = 1 / STEPS;
    const half = psi.map((f) => [simpson(f.map((y) => y * y), step, 0, STEPS / 2), simpson(f.map((y) => y * y), step, STEPS / 2, STEPS)]);
    let optB = true;
    for (const x of half) for (const y of half) for (const z of half)
      for (const p of x) for (const q of y) for (const r of z) if (!same(p! * q! * r!, 1 / 8)) optB = false;
    /** 两个状态各 1/√2 叠加，概率密度随时间变不变。 */
    const moves = (s: number[], t: number[]): boolean => {
      const energy = (q: number[]) => q.reduce((sum, k) => sum + level(k, 1, 1), 0);
      const value = (q: number[], at: number[]) => q.reduce((prod, k, i) => prod * psi[k - 1]![at[i]!]!, 1);
      const points = [[90, 150, 310], [40, 220, 130], [333, 77, 201], [120, 120, 60], [250, 310, 370]];
      const w = energy(s) - energy(t);
      return points.some((at) => {
        const [u, v] = [value(s, at), value(t, at)];
        const rho = (time: number) => (u * u + v * v) / 2 + u * v * Math.cos(w * time);
        return [0.01, 0.03, 0.07, 0.1, 0.4, 1.3].some((time) => Math.abs(rho(time) - rho(0)) > 1e-5);
      });
    };
    const optC = moves([2, 2, 1], [1, 2, 2]);
    check(moves([1, 1, 1], [2, 1, 1]), 'p2 C：能量不同时会动，算法分得开');
    /** 编号到 5、能量是 E 的全部状态在盒子正中心的值。能量为 E 的定态在正中心都是 0，当且仅当这些值全是 0。 */
    const atCentre = (E: number): number[] => {
      const values: number[] = [];
      const one = [1, 2, 3, 4, 5];
      const e1 = one.map((k) => level(k, 1, 1) / E0);
      const mid = STEPS / 2;
      for (const x of one) for (const y of one) for (const z of one)
        if (same(e1[x - 1]! + e1[y - 1]! + e1[z - 1]!, E)) values.push(psi[x - 1]![mid]! * psi[y - 1]![mid]! * psi[z - 1]![mid]!);
      return values;
    };
    const centre6 = atCentre(6);
    const dim6 = countBelow(n, n, n, h, 7.5 * pi2) - countBelow(n, n, n, h, 4.5 * pi2);
    check(dim6 === centre6.length, 'p2 D：6E₀ 的状态数两种算法一致，没有漏掉别的');
    check(atCentre(3).some((v) => Math.abs(v) > 0.1), 'p2 D：3E₀ 在正中心不是 0，算法分得开');
    const optD = centre6.every((v) => Math.abs(v) < 1e-6);
    const dim9 = countBelow(n, n, n, h, 10 * pi2) - countBelow(n, n, n, h, 7.5 * pi2);
    check(dim9 === cube.filter((e) => same(e, 9)).length, 'p2 E：9E₀ 的状态数两种算法一致');
    const optE = dim9 < 4;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const single = fill(cube, 8);
    const long = queue([1, 1, 2], 9).map((e) => e / E0);
    const merged = fill(long, 16);
    const degeneracy = long.filter((e) => same(e, merged.top)).length;
    agree(countBelow(n, n, 2 * n + 1, h, 6.5 * pi2), long.filter((e) => e < 6.5).length, 'p3：三维差分数出的状态数', 1e-12);
    agree(countBelow(n, n, 2 * n + 1, h, 5.6 * pi2), long.filter((e) => e < 5.6).length, 'p3：6E₀ 以下的状态数', 1e-12);
    const drop = 2 * single.total - merged.total;
    check(same(drop, Math.round(drop)), 'p3：减少的是整数个 E₀');
    const p3 = [degeneracy, Math.round(drop)];

    // ---------- p4（eV、nm）----------
    const gapTimesL2 = level(2, 0.0381, 1) - level(1, 0.0381, 1); // 另两个方向不变，只差一个方向的两级
    const wavelength = (L: number) => (1240 * L * L) / gapTimesL2;
    let lo = 0.1;
    let hi = 3;
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (wavelength(mid) < 460) lo = mid;
      else hi = mid;
    }
    const L = (lo + hi) / 2;
    const w = L - 0.564;
    const p4 = wavelength(0.66 + w);
    const rounded = (x: number, digits: number) => Number(x.toPrecision(digits));
    const judgedRight = (x: number) => Math.abs(x - p4) <= 5e-3 * p4;
    check(rounded(p4, 3) === rounded(wavelength(0.66 + rounded(L, 3) - 0.564), 3), 'p4：边长、w 留三位小数，三位有效数字不变');
    check(rounded(p4, 3) === rounded(wavelength(0.66 + rounded(w, 3)), 3), 'p4：w 留四位小数，三位有效数字不变');
    check(judgedRight(rounded(p4, 3)), 'p4：照题面位数填判对');
    const wrong = [0.66 + 0.08, 0.66 + rounded(L, 2) - 0.564, 0.66 + 0.1, 0.66].map(wavelength);
    check([...wrong, 460 * (0.66 / 0.564) ** 2].every((x) => !judgedRight(x)), 'p4：常见错答都判错');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
