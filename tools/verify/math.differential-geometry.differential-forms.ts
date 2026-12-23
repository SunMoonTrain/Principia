// 独立验算 math.differential-geometry.differential-forms 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.differential-forms.ts
//
// p1、p2 不用讲解的「挑法求和」和行列式：1 形式先乘成张量积的分量表，再对全部排列带号求和（反对称化），
//        系数取 1/(k!l!)，和讲解的约定是同一套（单位正方形上报 1）。
// p3 不用 2 形式：让空气里排好的一格格小点随风走，帆随板走，数 0.02 秒里有多少小点从帆的一面到了另一面。
// p4 不求导：在地面上取小格，地面面积按带形的精确公式算，图上面积用鞋带公式量，看比值是不是处处一样。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const round = (x: number, d = 7) => Math.round(x * 10 ** d) / 10 ** d;
const N = 3;

/** s 个入口的张量：按入口编号取值。 */
interface Tensor { s: number; at: (idx: number[]) => number }

const oneForm = (c: number[]): Tensor => ({ s: 1, at: ([i]) => c[i] });
const add = (a: Tensor, b: Tensor, k = 1): Tensor => ({ s: a.s, at: (i) => a.at(i) + k * b.at(i) });

/** 0…s−1 的全部排列，附逆序数定的正负号。 */
function permutations(s: number): { p: number[]; sign: number }[] {
  const out: { p: number[]; sign: number }[] = [];
  const go = (p: number[]) => {
    if (p.length === s) {
      let inv = 0;
      for (let a = 0; a < s; a++) for (let b = a + 1; b < s; b++) if (p[a] > p[b]) inv++;
      out.push({ p, sign: inv % 2 ? -1 : 1 });
      return;
    }
    for (let i = 0; i < s; i++) if (!p.includes(i)) go([...p, i]);
  };
  go([]);
  return out;
}
const fact = (k: number): number => (k < 2 ? 1 : k * fact(k - 1));

/** 外积：张量积对全部排列带号求和，除以 k!l!。 */
function wedge(a: Tensor, b: Tensor): Tensor {
  const s = a.s + b.s;
  const perms = permutations(s);
  return {
    s,
    at: (idx) =>
      perms.reduce((sum, { p, sign }) => {
        const q = p.map((j) => idx[j]);
        return sum + sign * a.at(q.slice(0, a.s)) * b.at(q.slice(a.s));
      }, 0) / (fact(a.s) * fact(b.s)),
  };
}

/** 把向量喂进去：全部分量逐个乘。 */
function feed(t: Tensor, vs: number[][]): number {
  let sum = 0;
  for (let c = 0; c < N ** t.s; c++) {
    const idx = Array.from({ length: t.s }, (_x, i) => Math.floor(c / N ** i) % N);
    sum += t.at(idx) * idx.reduce((m, i, j) => m * vs[j][i], 1);
  }
  return sum;
}

const [dx, dy, dz] = [oneForm([1, 0, 0]), oneForm([0, 1, 0]), oneForm([0, 0, 1])];

/** 每秒从帆的一面到另一面的空气（带正负号，立方米）：真的让小点走。 */
function crossing(alphaDeg: number): number {
  const a = (alphaDeg * Math.PI) / 180;
  const [wind, board] = [[6, 0], [3, -4]];
  const dt = 0.02;
  const h = 0.004; // 水平方向小点的间距；竖直方向每一层都一样，乘帆高 3
  let count = 0;
  const R = 2.3;
  for (let x = -R; x < R; x += h)
    for (let y = -R; y < R; y += h) {
      // 出发时、到达时小点相对桅杆的位置
      const side = (px: number, py: number) => -Math.sin(a) * px + Math.cos(a) * py;
      const along = (px: number, py: number) => Math.cos(a) * px + Math.sin(a) * py;
      const [px, py] = [x + h / 2, y + h / 2];
      const [qx, qy] = [px + wind[0] * dt - board[0] * dt, py + wind[1] * dt - board[1] * dt];
      const [s0, s1] = [side(px, py), side(qx, qy)];
      if (s0 < 0 === s1 < 0) continue;
      const t = s0 / (s0 - s1);
      const at = along(px + t * (qx - px), py + t * (qy - py));
      if (at >= 0 && at < 2) count += s1 > s0 ? 1 : -1;
    }
  return (count * h * h * 3) / dt;
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.differential-forms',
  notes: {
    p1: '用张量积对全部排列带号求和造出 ω 的九个分量，再喂 v、w。',
    p2: '同样造出左边的三形式，读 (1,2,3) 分量；27 个分量逐个和 c·dx∧dy∧dz 比。',
    p3: '空气里每 4 毫米一个小点，走 0.02 秒，数从帆的一面到另一面的净数。数出来的和「出发时占着的平行四边形柱体」的体积对得上，再由后者二分出零的角、扫出最大值。不减板速会得到 (0, 36)，和答案分得开。',
    p4: '纬度从 −85° 到 85° 取小格，图上面积用鞋带公式，地面面积用 Δφ(sin λ₂ − sin λ₁)，比值的最大、最小相差不到万分之一才算处处相同。',
  },
  compute() {
    // ---- p1 ----
    const omega = add(wedge(dx, dy), wedge(dy, dz), 3);
    const p1 = feed(omega, [[1, 0, 2], [3, 1, 1]]);

    // ---- p2 ----
    const left = wedge(add(dx, dy, 2), add(wedge(dx, dz), wedge(dy, dz), -1));
    const volume = wedge(wedge(dx, dy), dz);
    const p2 = left.at([0, 1, 2]) / volume.at([0, 1, 2]);
    for (let c = 0; c < 27; c++) {
      const idx = [c % 3, Math.floor(c / 3) % 3, Math.floor(c / 9)];
      if (Math.abs(left.at(idx) - p2 * volume.at(idx)) > 1e-12) throw new Error('p2：不是 c 倍');
    }

    // ---- p3 ----：精确值用几何量：t 秒里穿过帆的空气，出发时占着一个平行四边形底的柱体，底面积用鞋带公式
    const swept = (d: number) => {
      const c = (d * Math.PI) / 180;
      const [bx, by] = [2 * Math.cos(c), 2 * Math.sin(c)];
      const [ux, uy] = [6 - 3, 0 + 4]; // 风相对帆一秒走的位移
      const q = [[0, 0], [-ux, -uy], [bx - ux, by - uy], [bx, by]];
      let area = 0;
      for (let k = 0; k < 4; k++) area += (q[k][0] * q[(k + 1) % 4][1] - q[(k + 1) % 4][0] * q[k][1]) / 2;
      return 3 * area;
    };
    // 数小点的办法逐个方向核对大小（底边穿来穿去的格点误差在 0.3 以内）
    for (const d of [0, 20, 53.13, 75, 90, 110, 143.13, 170])
      if (Math.abs(Math.abs(crossing(d)) - Math.abs(swept(d))) > 0.3) throw new Error(`p3：${d}° 对不上`);
    let zeros = 0;
    let zero = 0;
    for (let d = 0; d < 180; d++) {
      if (swept(d) * swept(d + 1) > 0) continue;
      let [lo, hi] = [d, d + 1];
      for (let k = 0; k < 60; k++) {
        const m = (lo + hi) / 2;
        if (swept(lo) * swept(m) <= 0) hi = m;
        else lo = m;
      }
      zeros++;
      zero = (lo + hi) / 2;
    }
    if (zeros !== 1) throw new Error('p3：没有空气穿过的角不止一个');
    let most = 0;
    for (let k = 0; k < 180_000; k++) most = Math.max(most, Math.abs(swept(k / 1000)));
    const p3 = [round(zero), round(most, 6)];

    // ---- p4 ----
    const maps: ((p: number, l: number) => [number, number])[] = [
      (p, l) => [p, l],
      (p, l) => [Math.sqrt(2 - 2 * Math.sin(l)) * Math.cos(p), Math.sqrt(2 - 2 * Math.sin(l)) * Math.sin(p)],
      (p, l) => [(Math.PI / 2 - l) * Math.cos(p), (Math.PI / 2 - l) * Math.sin(p)],
      (p, l) => [p, Math.log(Math.tan(Math.PI / 4 + l / 2))],
      (p, l) => [p * Math.sqrt(1 - Math.sin(l)), -2 * Math.sqrt(1 - Math.sin(l))],
    ];
    const p4 = maps.flatMap((map, i) => {
      const ratios: number[] = [];
      const e = 1e-3;
      for (let deg = -85; deg <= 85; deg += 5)
        for (const p of [-3, -1, 0.4, 2.7]) {
          const l = (deg * Math.PI) / 180;
          const q = [map(p, l), map(p + e, l), map(p + e, l + e), map(p, l + e)];
          let area = 0;
          for (let k = 0; k < 4; k++) area += (q[k][0] * q[(k + 1) % 4][1] - q[(k + 1) % 4][0] * q[k][1]) / 2;
          ratios.push(area / (e * (Math.sin(l + e) - Math.sin(l))));
        }
      return Math.max(...ratios) - Math.min(...ratios) < 1e-4 * Math.abs(ratios[0]) ? [i + 1] : [];
    });

    return {
      p1: { type: 'number', value: round(p1) },
      p2: { type: 'number', value: round(p2) },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
