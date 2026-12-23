// 独立验算 math.differential-geometry.tensor-fields 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.tensor-fields.ts
//
// p1 不用 g_ij：两架飞机在三维空间的单位球面上真的走一小段，对空间位置求差商，再用空间的点积求夹角。
// p2 不靠目测：把每个式子写成「项 → 因子的指标」，机器逐项数上下各出现几次，再比各项的自由指标。
// p3 不用迹和行列式：在每个方向 n 上量 D^{ij}n_in_j，直接找哪个方向最大；再核「垂直的各个方向都一样」对得上。
// p4 不用组合公式：把全部 4^s 个分量当未知数，写出（反）对称的线性条件，消元数自由变量。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const round = (x: number, d = 7) => Math.round(x * 10 ** d) / 10 ** d;
const deg = (x: number) => (x * 180) / Math.PI;
const dot = (a: number[], b: number[]) => a.reduce((s, x, i) => s + x * b[i], 0);
const angle = (a: number[], b: number[]) => deg(Math.acos(dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b))));

/** 一个因子的指标：up 是写在上面的字母，down 是写在下面的字母。 */
interface Factor { up: string; down: string }
type Term = Factor[];
const f = (up: string, down: string): Factor => ({ up, down });

/** 一项合不合法；合法时返回自由指标（上面的、下面的），不合法返回 null。 */
function freeIndices(term: Term): string | null {
  const ups = term.map((x) => x.up).join('');
  const downs = term.map((x) => x.down).join('');
  const letters = [...new Set(ups + downs)].sort();
  const free: string[] = [];
  for (const c of letters) {
    const u = [...ups].filter((x) => x === c).length;
    const d = [...downs].filter((x) => x === c).length;
    if (u === 1 && d === 1) continue;
    if (u + d === 1) free.push((u ? '^' : '_') + c);
    else return null;
  }
  return free.join('');
}

/** 一个等式里的全部项（左右两边放在一起）：每项合法，并且自由指标一样。 */
function legal(terms: Term[]): boolean {
  const frees = terms.map(freeIndices);
  return frees.every((x) => x !== null && x === frees[0]);
}

/** 齐次线性方程组的自由变量个数：每个方程只有两个未知数，系数 1 和 c（x_a + c x_b = 0），也允许 a = b。 */
function freeCount(unknowns: number, eqs: [number, number, number][]): number {
  const rows: number[][] = eqs.map(([a, b, c]) => {
    const r = new Array<number>(unknowns).fill(0);
    r[a] += 1;
    r[b] += c;
    return r;
  });
  let rank = 0;
  for (let col = 0; col < unknowns; col++) {
    const p = rows.findIndex((r, i) => i >= rank && Math.abs(r[col]) > 1e-9);
    if (p < 0) continue;
    [rows[rank], rows[p]] = [rows[p], rows[rank]];
    for (let i = 0; i < rows.length; i++) {
      if (i === rank || Math.abs(rows[i][col]) < 1e-9) continue;
      const k = rows[i][col] / rows[rank][col];
      for (let j = 0; j < unknowns; j++) rows[i][j] -= k * rows[rank][j];
    }
    rank++;
  }
  return unknowns - rank;
}

/** n 维、s 个指标：对换任意两个入口时分量乘 sign（+1 对称，-1 反对称），数自由的分量。 */
function independent(n: number, s: number, sign: 1 | -1): number {
  const total = n ** s;
  const digits = (k: number) => Array.from({ length: s }, (_x, i) => Math.floor(k / n ** i) % n);
  const code = (d: number[]) => d.reduce((acc, x, i) => acc + x * n ** i, 0);
  const eqs: [number, number, number][] = [];
  for (let k = 0; k < total; k++)
    for (let a = 0; a < s; a++)
      for (let b = a + 1; b < s; b++) {
        const d = digits(k);
        [d[a], d[b]] = [d[b], d[a]];
        eqs.push([code(d), k, -sign]);
      }
  return freeCount(total, eqs);
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.tensor-fields',
  notes: {
    p1: '单位球面上 (纬度, 经度) 各加 (1,±2)t，对空间位置求中心差商，用空间的点积求夹角；屏幕上的角 126.87° 也核过。',
    p2: '逐项数每个字母上、下各出现几次（一上一下是哑指标，单独一次是自由指标，别的不合法），再比各项的自由指标。A^2 按两个相同的因子展开。',
    p3: '方向 n 每 0.001° 扫一遍 D(n,n) 找最大；和它垂直的方向取值约 0.3002，非对角元为零。未舍入 60.0045°、1.69981。',
    p4: '4^s 个未知数、全部对换条件，高斯消元。对称 (0,2)、反对称 (0,2)、反对称 (0,3)。',
  },
  compute() {
    // ---- p1 ----
    const at = (lat: number, lon: number) => [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
    const velocity = (dLat: number, dLon: number) => {
      const h = 1e-4;
      const [a, b] = [1, -1].map((s) => at(Math.PI / 3 + s * h * dLat, 0.7 + s * h * dLon));
      return a.map((x, i) => (x - b[i]) / (2 * h));
    };
    const p1 = angle(velocity(1, 2), velocity(1, -2));
    // 屏幕上横向是经度、纵向是纬度，两支箭是 (2,1)、(−2,1)
    if (Math.round(angle([2, 1], [-2, 1])) !== 127) throw new Error('p1：题面说的 127° 不对');

    // ---- p2 ----
    const omega = (i: string) => f('', i);
    const vec = (i: string) => f(i, '');
    const statements: Term[][] = [
      // A：左边是一个数的平方（括号里自己合法、没有自由指标），右边照字面是四个因子
      [[omega('i'), vec('i'), omega('i'), vec('i')]],
      [[f('', 'i')], [f('', 'ij'), f('j', 'k'), vec('k')]],
      [[f('ij', ''), omega('j')], [f('', 'ij'), vec('j')]],
      [[f('', 'ij'), vec('i'), vec('j')], [f('', 'kl'), vec('k'), vec('l')], [omega('i'), vec('i')]],
      [[f('i', 'i'), vec('k')], [f('k', 'j'), vec('j')]],
    ];
    const p2 = statements.flatMap((s, i) => (legal(s) ? [i + 1] : []));

    // ---- p3 ----
    const D = [[0.65, 0.606], [0.606, 1.35]];
    const spread = (t: number, u = t) => {
      const [n, m] = [t, u].map((x) => [Math.cos((x * Math.PI) / 180), Math.sin((x * Math.PI) / 180)]);
      return D[0][0] * n[0] * m[0] + D[0][1] * (n[0] * m[1] + n[1] * m[0]) + D[1][1] * n[1] * m[1];
    };
    let best = 0;
    for (let k = 0; k < 180_000; k++) if (spread(k / 1000) > spread(best)) best = k / 1000;
    // 在最大值附近再细扫，把方向定准
    for (let step = 1e-4; step > 1e-9; step /= 10)
      for (let k = -20, c = best; k <= 20; k++) if (spread(c + k * step) > spread(best)) best = c + k * step;
    if (Math.abs(spread(best, best + 90)) > 1e-5) throw new Error('p3：沿纤维取轴时不是对角的');
    // 最大值附近是平的，方向用「非对角元为零」二分定到位
    let [lo, hi] = [best - 1, best + 1];
    for (let k = 0; k < 100; k++) {
      const m = (lo + hi) / 2;
      if (spread(lo, lo + 90) * spread(m, m + 90) <= 0) hi = m;
      else lo = m;
    }
    const p3 = [round((lo + hi) / 2, 6), round(spread((lo + hi) / 2), 6)];

    // ---- p4 ----
    const p4 = [independent(4, 2, 1), independent(4, 2, -1), independent(4, 3, -1)];

    return {
      p1: { type: 'number', value: round(p1, 4) },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
