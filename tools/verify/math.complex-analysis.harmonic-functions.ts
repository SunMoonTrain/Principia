// 独立验算 math.complex-analysis.harmonic-functions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.harmonic-functions.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { harmonicConjugateIncrement } from './math.complex-analysis._complex.ts';

/** 二分法求 [a, b] 里 g 的零点（两端异号）。 */
function bisect(g: (t: number) => number, a: number, b: number): number {
  let lo = a;
  let hi = b;
  let glo = g(lo);
  for (let i = 0; i < 200; i++) {
    const mid = (lo + hi) / 2;
    const gm = g(mid);
    if (gm === 0) return mid;
    if (Math.sign(gm) === Math.sign(glo)) {
      lo = mid;
      glo = gm;
    } else hi = mid;
  }
  return (lo + hi) / 2;
}

/** 单位圆上 F(cos θ, sin θ) = 0 的方向 θ ∈ [0, π)：细分区间找变号点再二分。 */
function zeroDirections(F: (x: number, y: number) => number): number[] {
  const g = (t: number) => F(Math.cos(t), Math.sin(t));
  const out: number[] = [];
  const n = 3600;
  for (let k = 0; k < n; k++) {
    const a = (Math.PI * k) / n + 1e-7;
    const b = (Math.PI * (k + 1)) / n + 1e-7;
    if (Math.sign(g(a)) !== Math.sign(g(b))) out.push(bisect(g, a, b) % Math.PI);
  }
  return out;
}

export const verification: Verification = {
  lesson: 'math.complex-analysis.harmonic-functions',
  notes: {
    p1: '共轭调和函数沿线段积出来：v(1, π/2) − v(0, 0) = ∫(−u_y dx + u_x dy)（偏导数数值求，harmonicConjugateIncrement），不先猜全纯函数。',
    p2: '两种办法：把「调和」写成 101 个系数的 99 个线性方程，消元求秩，自由的个数是 101 减秩；把每个方程连起来的两个系数归到一组，数组数。',
    p3: '同 p1，沿 (0, 0) 到 (1, 1) 的线段积。',
    p4: '在单位圆上找 u = 0、v = 0 的方向（细分加二分），两两求方向差（模 π，取到 [0, π/2]），取最小值。',
  },
  compute() {
    const p1 = harmonicConjugateIncrement((x, y) => Math.exp(x) * Math.cos(y), [0, 0], [1, Math.PI / 2]);

    const rank = (rows: number[][]): number => {
      const m = rows.map((r) => [...r]);
      let rk = 0;
      for (let c = 0; c < m[0].length && rk < m.length; c++) {
        let best = rk;
        for (let i = rk + 1; i < m.length; i++) if (Math.abs(m[i][c]) > Math.abs(m[best][c])) best = i;
        if (Math.abs(m[best][c]) < 1e-9) continue;
        [m[rk], m[best]] = [m[best], m[rk]];
        for (let i = rk + 1; i < m.length; i++) {
          const q = m[i][c] / m[rk][c];
          for (let k = c; k < m[i].length; k++) m[i][k] -= q * m[rk][k];
        }
        rk++;
      }
      return rk;
    };
    // n 次齐次式 Σ a_k x^{n−k} y^k：逐个单项式求 u_xx + u_yy，收集同类项；每行除以最大的系数
    const equations = (n: number): number[][] => {
      const rows = Array.from({ length: n - 1 }, () => new Array<number>(n + 1).fill(0));
      for (let k = 0; k <= n; k++) {
        const px = n - k;
        if (px >= 2) rows[k][k] += px * (px - 1); // x^{px−2} y^k
        if (k >= 2) rows[k - 2][k] += k * (k - 1); // x^{px} y^{k−2}
      }
      return rows.map((r) => r.map((v) => v / Math.max(...r.map(Math.abs))));
    };
    const eq = equations(100);
    const p2 = 101 - rank(eq);
    // 第二种办法：每个方程把两个系数连在一起，连到一起的定一个就全定，数有几组
    const group = Array.from({ length: 101 }, (_, k) => k);
    for (const r of eq) {
      const linked = r.map((v, k) => (v !== 0 ? k : -1)).filter((k) => k >= 0);
      const [to, ...rest] = linked.map((k) => group[k]);
      for (let k = 0; k <= 100; k++) if (rest.includes(group[k])) group[k] = to;
    }
    if (new Set(group).size !== p2) throw new Error('p2：两种办法不一致');
    const p3 = harmonicConjugateIncrement((x, y) => x * x - y * y + 3 * y, [0, 0], [1, 1]);

    const du = zeroDirections((x, y) => x ** 3 - 3 * x * y * y);
    const dv = zeroDirections((x, y) => 3 * x * x * y - y ** 3);
    if (du.length !== 3 || dv.length !== 3) throw new Error(`p4：应各有三个方向（找到 ${du.length}、${dv.length} 个）`);
    let p4 = Infinity;
    for (const a of du) {
      for (const b of dv) {
        let d = Math.abs(a - b) % Math.PI;
        if (d > Math.PI / 2) d = Math.PI - d;
        p4 = Math.min(p4, d);
      }
    }
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
