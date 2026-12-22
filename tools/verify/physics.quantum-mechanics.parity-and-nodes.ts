// 独立验算 physics.quantum-mechanics.parity-and-nodes 的 p1–p4（简单题、中等题）。
// 不套「第 n 个有 n−1 个节点」「偶、奇交替」：一律把 −Kψ″ + Vψ = Eψ（K = ħ²/2m）写成三对角矩阵，
// 用二分求本征值、反迭代求本征矢量，再直接数变号、量左右、算积分。
// p1 用两个氩原子之间的伦纳德-琼斯势真的解出全部束缚态，照各自的节点数在能级表里找位置；
// p2 造几个偶的势（弹簧、四次、双谷、阶梯）和加了不对称小项的势，逐条找反例；
// p3 真的造一串 8 个阱，在解出的状态里找「8 个亮斑、没有 0」和「6 个亮斑、之间各有一个 0」的那两个；
// p4 用一个双谷势算 ∫ψₙxψₘ，看哪几条吸收不为 0，再拿题面的能级相减。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.parity-and-nodes.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Potential = (x: number) => number;
type State = { E: number; psi: number[]; nodes: number };
type Solved = { x: number[]; h: number; states: State[] };

/** 数变号的次数；极小的值（尾巴里的舍入误差）跳过。 */
function signChanges(psi: number[]): number {
  const top = Math.max(...psi.map(Math.abs));
  let [last, count] = [0, 0];
  for (const y of psi) {
    if (Math.abs(y) < 1e-9 * top) continue;
    const s = Math.sign(y);
    if (last !== 0 && s !== last) count++;
    last = s;
  }
  return count;
}

/** 区间 [a, b] 两头取 ψ = 0，n 个内点，解出最低的至多 count 个、且能量低于 below 的状态。ψ 归一化，第一个显著的值取正。 */
function solve(V: Potential, K: number, a: number, b: number, n: number, count: number, below = Infinity): Solved {
  const h = (b - a) / (n + 1);
  const x = Array.from({ length: n }, (_, i) => a + (i + 1) * h);
  const t = K / (h * h);
  const d = x.map((s) => V(s) + 2 * t);
  /** 比 E 低的本征值个数（主元的负号个数）。 */
  const lower = (E: number) => {
    let [q, m] = [1, 0];
    for (let i = 0; i < n; i++) {
      q = d[i]! - E - (i === 0 ? 0 : (t * t) / q);
      if (q === 0) q = 1e-300;
      if (q < 0) m++;
    }
    return m;
  };
  const floor = Math.min(...x.map(V));
  const states: State[] = [];
  for (let k = 0; k < count; k++) {
    let [lo, hi] = [floor, floor + 1e-3];
    while (lower(hi) <= k) hi = floor + 2 * (hi - floor);
    for (let j = 0; j < 90; j++) {
      const m = (lo + hi) / 2;
      if (lower(m) > k) hi = m;
      else lo = m;
    }
    const E = (lo + hi) / 2;
    if (E >= below) break;
    // 反迭代：解 (H − E)ψ = 上一次的 ψ；对前面的状态正交化，防止挨得很近的两级混在一起
    let psi = x.map((_, i) => 1 + 0.37 * Math.sin(1.7 * i) + (i / n) * 0.61);
    for (let r = 0; r < 6; r++) {
      const [c, y] = [new Array<number>(n), new Array<number>(n)];
      let q = d[0]! - E + 1e-14;
      c[0] = -t / q;
      y[0] = psi[0]! / q;
      for (let i = 1; i < n; i++) {
        q = d[i]! - E + 1e-14 + t * c[i - 1]!;
        c[i] = -t / q;
        y[i] = (psi[i]! + t * y[i - 1]!) / q;
      }
      for (let i = n - 2; i >= 0; i--) y[i] = y[i]! - c[i]! * y[i + 1]!;
      for (const s of states) {
        const overlap = h * s.psi.reduce((u, p, i) => u + p * y[i]!, 0);
        for (let i = 0; i < n; i++) y[i] = y[i]! - overlap * s.psi[i]!;
      }
      const norm = Math.sqrt(h * y.reduce((u, p) => u + p * p, 0));
      psi = y.map((p) => p / norm);
    }
    const top = Math.max(...psi.map(Math.abs));
    if (psi.find((p) => Math.abs(p) > 1e-3 * top)! < 0) psi = psi.map((p) => -p);
    states.push({ E, psi, nodes: signChanges(psi) });
  }
  return { x, h, states };
}

/** |ψ|² 的亮斑：局部最大、而且不是尾巴里的小抖动。返回格点编号。 */
function spots(psi: number[]): number[] {
  const p = psi.map((y) => y * y);
  const top = Math.max(...p);
  return p.flatMap((v, i) => (i > 0 && i < p.length - 1 && v > p[i - 1]! && v >= p[i + 1]! && v > 1e-3 * top ? [i] : []));
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.parity-and-nodes',
  notes: {
    p1: '伦纳德-琼斯势（深 12.3 meV，最低处 0.376 nm，约化质量 20 u）解出的束缚态，节点数从低到高恰是 0、1、2、……、7；在表里划掉 0、1、2、4、7，最高的下面剩 3 个。常见的错：7−4+1=4、8−4=4、只看相邻的漏洞得 2，都判错（exact）。',
    p2: 'A 四个偶的势、各前 6 个状态：斜率不是 0 的，中点的值都是 0（对）；B 第 4 个把直线分成 4 段（错）；C 第 2、4 个叠加，取 4 组系数、60 个时刻，右半边的概率都是 1/2（对）；D 第 1 个加 i 乘第 2 个，|ψ|² 左右对称，波函数不是偶也不是奇（错）；E 加上 0.3x、0.2x³、阶梯等不对称的项，第 2 个仍恰有 1 个节点（错）。',
    p3: '一串 8 个阱的最低 8 个状态里，8 个亮斑、没有 0 的只有第 1 个；6 个亮斑、之间各恰有一个 0 的只有第 6 个；它最右边亮斑的 ψ 是最左边的 −1.000 倍，所以是 −0.30。',
    p4: '双谷势里 ∫ψ₃xψ₁、∫ψ₄xψ₂ 是 0，∫ψ₄xψ₁、∫ψ₃xψ₂ 不是 0。968.1 − 0 和 932.4 − 0.79 相差 36.49，填 36.5。宇称用反（2→4、1→3）得 34.9，只拿上面两级相减得 35.7，都在容差以外。',
  },
  compute() {
    // ---------- p1（meV、nm）----------
    const [depth, rm] = [12.3, 0.376];
    const argon: Potential = (r) => depth * ((rm / r) ** 12 - 2 * (rm / r) ** 6);
    const ar2 = solve(argon, 2.0901e-2 / 20, 0.26, 6, 24000, 12, 0);
    const list = ar2.states.map((s) => s.nodes);
    check(list.length >= 8 && list.every((m, i) => m === i), 'p1：节点数从低到高依次是 0、1、2、……');
    const seen = [0, 1, 2, 4, 7];
    const highest = list.indexOf(7);
    const p1 = list.slice(0, highest).filter((m) => !seen.includes(m)).length;

    // ---------- p2（K = 1）----------
    const evens: Potential[] = [
      (x) => x * x,
      (x) => x ** 4,
      (x) => 0.5 * (x * x - 4) ** 2,
      (x) => 0.3 * x * x + 6 * Math.exp(-2 * x * x) + Math.abs(x),
    ];
    const n2 = 4001; // 奇数个内点，正中间是一个格点
    const mid = (n2 - 1) / 2;
    const L = 7;
    const all = evens.map((V) => solve(V, 1, -L, L, n2, 6));
    const optA = all.every(({ states, h }) =>
      states.every(({ psi }) => {
        const slope = (psi[mid + 1]! - psi[mid - 1]!) / (2 * h);
        return Math.abs(slope) < 1e-6 || Math.abs(psi[mid]!) < 1e-6;
      }),
    );
    const optB = all.every(({ states }) => states[3]!.nodes + 1 === 5);
    /** Σ cₖψₖ 随时间变，右半边的概率 */
    const rightHalf = ({ states, h }: Solved, terms: [number, number][], time: number) => {
      const size = terms.reduce((u, [, c]) => u + c * c, 0);
      let sum = 0;
      for (let i = mid; i < n2; i++) {
        let [re, im] = [0, 0];
        for (const [k, c] of terms) {
          const s = states[k]!;
          re += c * s.psi[i]! * Math.cos(s.E * time);
          im -= c * s.psi[i]! * Math.sin(s.E * time);
        }
        sum += (i === mid ? 0.5 : 1) * (re * re + im * im);
      }
      return (h * sum) / size;
    };
    const times = Array.from({ length: 60 }, (_, i) => 0.13 * i);
    const optC = all.every((sol) =>
      ([[1, 1], [1, -2], [0.3, 1], [3, 1]] as const).every(([p, q]) =>
        times.every((t) => Math.abs(rightHalf(sol, [[1, p], [3, q]], t) - 0.5) < 1e-6),
      ),
    );
    check(times.some((t) => Math.abs(rightHalf(all[0]!, [[0, 1], [1, 1]], t) - 0.5) > 0.2), 'p2 C：一偶一奇时不是一半');
    const optD = all.every(({ states }) => {
      const [u, v] = [states[0]!.psi, states[1]!.psi];
      const density = (i: number) => u[i]! ** 2 + v[i]! ** 2; // ψ = u + iv
      const symmetric = u.every((_, i) => Math.abs(density(i) - density(n2 - 1 - i)) < 1e-6);
      const even = v.every((y) => Math.abs(y) < 1e-6);
      const odd = u.every((y) => Math.abs(y) < 1e-6);
      return !symmetric || even || odd;
    });
    const tilts: Potential[] = [(x) => 0.3 * x, (x) => -0.05 * x, (x) => 0.2 * x ** 3 * Math.exp(-0.1 * x * x), (x) => (x > 0.4 ? 0.5 : 0)];
    const optE = evens.some((V) => tilts.some((w) => solve((x) => V(x) + w(x), 1, -L, L, n2, 2).states[1]!.nodes === 0));
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（eV、nm）----------
    const chain: Potential = (x) => {
      for (let j = 0; j < 8; j++) if (Math.abs(x - (j - 3.5) * 0.5) < 0.12) return -4;
      return 0;
    };
    const row = solve(chain, 0.0381, -5, 5, 8001, 8, 0);
    check(row.states.length === 8, 'p3：八个状态都低于外面的常数');
    const find = (bright: number, zeros: number) => {
      const hits = row.states.flatMap(({ psi }, k) => {
        const s = spots(psi);
        const between = s.slice(1).map((e, i) => signChanges(psi.slice(s[i], e + 1)));
        const fits = s.length === bright && signChanges(psi) === zeros && between.every((c) => c === (zeros === 0 ? 0 : 1));
        return fits ? [k] : [];
      });
      check(hits.length === 1, `p3：${bright} 个亮斑的只有一个`);
      return hits[0]!;
    };
    const [first, second] = [find(8, 0), find(6, 5)];
    const psi6 = row.states[second]!.psi;
    const s6 = spots(psi6);
    const p3: [number, number, number] = [first + 1, second + 1, (0.3 * psi6[s6[s6.length - 1]!]!) / psi6[s6[0]!]!];

    // ---------- p4 ----------
    const levels = [0, 0.79, 932.4, 968.1];
    const well = all[2]!;
    const dipole = (i: number, j: number) => well.h * well.x.reduce((u, x, k) => u + x * well.states[i]!.psi[k]! * well.states[j]!.psi[k]!, 0);
    const lines: number[] = [];
    for (const m of [0, 1]) {
      for (const n of [2, 3]) {
        const energy = levels[n]! - levels[m]!;
        if (Math.abs(dipole(n, m)) > 1e-4 && energy > 900 && energy < 1000) lines.push(energy);
      }
    }
    check(lines.length === 2, 'p4：正好两条');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: Math.max(...lines) - Math.min(...lines) },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
