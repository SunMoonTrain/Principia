// 独立验算 math.differential-geometry.vector-fields-flows 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.vector-fields-flows.ts
//
// p1 不解方程：用龙格-库塔法把点沿场推到 t = ln 2。
// p2 不用分量公式：真的走四步（先 X 后 Y 再 −X、−Y），终点减起点除以 t²，外推到 t = 0；
//    再和定义 X(Yf) − Y(Xf) 作用在坐标函数上的差商对一遍。
// p3 不列算式：两台滑翔机一秒一秒地漂。
// p4 不算李括号：在许多起点、许多 (s, t) 上把两种次序各走一遍，比终点。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type P = [number, number];
type Field = (p: P) => P;

/** 沿场 X 走时间 t（可以是负数），四阶龙格-库塔法。 */
function flow(X: Field, t: number, p: P, n = 400): P {
  const h = t / n;
  let [x, y] = p;
  for (let k = 0; k < n; k++) {
    const a = X([x, y]);
    const b = X([x + (h / 2) * a[0], y + (h / 2) * a[1]]);
    const c = X([x + (h / 2) * b[0], y + (h / 2) * b[1]]);
    const d = X([x + h * c[0], y + h * c[1]]);
    x += (h / 6) * (a[0] + 2 * b[0] + 2 * c[0] + d[0]);
    y += (h / 6) * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
  }
  return [x, y];
}

const round = (x: number, d = 6) => Math.round(x * 10 ** d) / 10 ** d + 0;

/** 四步的缺口除以 t²。 */
function gap(X: Field, Y: Field, p: P, t: number): P {
  const q = flow(Y, -t, flow(X, -t, flow(Y, t, flow(X, t, p, 40), 40), 40), 40);
  return [(q[0] - p[0]) / t ** 2, (q[1] - p[1]) / t ** 2];
}

/** 缺口在 t → 0 的极限：±t 取平均消去奇次项，再外推一次。 */
function gapLimit(X: Field, Y: Field, p: P): P {
  const even = (t: number, i: 0 | 1) => (gap(X, Y, p, t)[i] + gap(X, Y, p, -t)[i]) / 2;
  const at = (i: 0 | 1) => {
    const e = (t: number) => (4 * even(t / 2, i) - even(t, i)) / 3;
    return (16 * e(0.01) - e(0.02)) / 15;
  };
  return [at(0), at(1)];
}

/** X 作用在函数 f 上，中心差商。 */
const act =
  (X: Field, f: (p: P) => number, h = 1e-3) =>
  (p: P) => {
    const v = X(p);
    return (f([p[0] + h * v[0], p[1] + h * v[1]]) - f([p[0] - h * v[0], p[1] - h * v[1]])) / (2 * h);
  };

export const verification: Verification = {
  lesson: 'math.differential-geometry.vector-fields-flows',
  notes: {
    p1: '龙格-库塔法 400 步。',
    p2: '四步缺口除以 t²，外推到 0；和 X(Yf) − Y(Xf)（f 取 x、y）的差商一致。次序是先 X 后 Y 再 −X、−Y。',
    p3: '一秒一步累加漂移，高度取当时的高度。',
    p4: '起点取 5×5 个格点，s、t 各取 −1、−0.4、0.7、1.2；两种次序的终点处处相差小于 1e-6 才算可交换。',
  },
  compute() {
    // ---- p1 ----
    const p1 = flow(([, y]) => [1, y], Math.LN2, [1, 3]);

    // ---- p2 ----
    const X: Field = ([, y]) => [y, 0];
    const Y: Field = ([x]) => [0, x];
    const at: P = [2, 3];
    const p2 = gapLimit(X, Y, at);
    [0, 1].forEach((i) => {
      const f = (p: P) => p[i];
      const byDefinition = act(X, act(Y, f))(at) - act(Y, act(X, f))(at);
      if (Math.abs(byDefinition - p2[i]) > 1e-4) throw new Error('p2：缺口和定义对不上');
    });

    // ---- p3 ----
    const drift = (z: number): P => {
      let east = 0;
      let north = 0;
      for (let s = 0; s < 3600; s++) {
        east += 0.2 + 0.003 * z;
        north += 0.1 - 0.001 * z;
      }
      return [east, north];
    };
    const jia = drift(0); // 先漂，漂的时候在起点的高度
    const yi = drift(50); // 先升，漂的时候高 50 米
    const p3 = [yi[0] - jia[0], yi[1] - jia[1]];

    // ---- p4 ----
    const pairs: [Field, Field][] = [
      [([, y]) => [y, 0], ([, y]) => [y * y, 0]],
      [([x]) => [x, 0], ([x]) => [0, x]],
      [([x, y]) => [x, y], ([x, y]) => [-y, x]],
      [([x]) => [x, 0], ([, y]) => [0, y]],
      [([x, y]) => [-y, x], () => [1, 0]],
    ];
    const starts = [-1.5, -0.6, 0, 0.8, 2];
    const times = [-1, -0.4, 0.7, 1.2];
    const p4 = pairs.flatMap(([A, B], i) => {
      let worst = 0;
      for (const x of starts)
        for (const y of starts)
          for (const s of times)
            for (const t of times) {
              const u = flow(A, s, flow(B, t, [x, y], 60), 60);
              const v = flow(B, t, flow(A, s, [x, y], 60), 60);
              worst = Math.max(worst, Math.hypot(u[0] - v[0], u[1] - v[1]));
            }
      return worst < 1e-6 ? [i + 1] : [];
    });

    return {
      p1: { type: 'tuple', value: p1.map((v) => round(v, 8)) },
      p2: { type: 'tuple', value: p2.map((v) => round(v)) },
      p3: { type: 'tuple', value: p3.map((v) => round(v)) },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
