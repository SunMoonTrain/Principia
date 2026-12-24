// 独立验算 math.ode.what-is-ode 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.ode.what-is-ode.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { blowUpTime, rk4 } from './math.ode._numeric.ts';

/** 五点差分求一阶、二阶导数，误差是步长的四次方量级。 */
function d1(y: (x: number) => number, x: number, h = 1e-2): number {
  return (-y(x + 2 * h) + 8 * y(x + h) - 8 * y(x - h) + y(x - 2 * h)) / (12 * h);
}
function d2(y: (x: number) => number, x: number, h = 1e-2): number {
  return (-y(x + 2 * h) + 16 * y(x + h) - 30 * y(x) + 16 * y(x - h) - y(x - 2 * h)) / (12 * h * h);
}

/** 照题意一小步一小步地拉：链头沿 x 轴右移一点，表被拽到离新链头正好一条链长的地方。返回表的路线。 */
function drag(length: number, y0: number, pull: number, h: number): [number, number][] {
  let hand = Math.sqrt(length * length - y0 * y0);
  let x = 0;
  let y = y0;
  const path: [number, number][] = [[x, y]];
  for (let i = 1; i * h <= pull; i++) {
    hand += h;
    const d = Math.hypot(x - hand, y);
    x = hand + ((x - hand) * length) / d;
    y = (y * length) / d;
    path.push([x, y]);
  }
  return path;
}

/** 路线第一次降到高 y 处的 [横坐标, 斜率]。 */
function crossing(path: [number, number][], y: number): [number, number] {
  const i = path.findIndex((p) => p[1] <= y);
  const [x0, y0] = path[i - 1];
  const [x1, y1] = path[i];
  return [x0 + ((y0 - y) * (x1 - x0)) / (y0 - y1), (path[i + 20][1] - path[i - 20][1]) / (path[i + 20][0] - path[i - 20][0])];
}

export const verification: Verification = {
  lesson: 'math.ode.what-is-ode',
  notes: {
    p1:
      '把 y = x^r 代进 x²y″ − 2xy′ + 2y，导数用五点差分算（不用求导公式），在 x = 1.7 处把残差除以 x^r，' +
      '对 r ∈ [−10, 10] 找零点；再核对找到的 r 在 x = 0.6、2.3 处残差也是 0。',
    p2:
      '把每个选项写成「未知函数的自变量个数」和关于各阶导数的式子 F；把某一阶导数换成别的值看 F 变不变，' +
      '变的最高一阶就是方程的阶。自变量只有一个、阶数是 2 的才选。',
    p3:
      '四阶龙格-库塔法从 (0, 1/2) 往右积 y′ = y²，步长随 y 变小，直到 y 超过 10⁹，那时的 x 就是右端点；' +
      '另往左积到 x = −1000，确认解一直有限，区间左边没有端点。',
    p4:
      '两种办法。一是模拟：链头每次右移 0.002 厘米，表被拽到离链头 20 厘米处，得到路线。二是对 x′(y) = −√(400 − y²)/y 做数值积分，' +
      '算出路线降到各个高度时的横坐标，和模拟的比对。五句话逐条查：拉 400 厘米后 y 仍大于 0，并且和 20/cosh(拉的距离/20) 一致；' +
      'y = 12 处的斜率；三点定圆，看各段的半径是否相同；斜率随 y 变小是否变陡；从 12 厘米处开始的路线和原路线平移后是否重合。',
  },
  compute() {
    // p1
    const residual = (r: number, x: number): number => {
      const y = (t: number): number => t ** r;
      return (x * x * d2(y, x) - 2 * x * d1(y, x) + 2 * y(x)) / y(x);
    };
    // 格点故意错开整数：差分有 10⁻¹² 量级的舍入误差，格点正好落在零点上时会看不出变号
    const p1 = rootsOf((r) => residual(r, 1.7), -10.0123, 9.9871, 4000);
    for (const r of p1) for (const x of [0.6, 2.3]) if (Math.abs(residual(r, x)) > 1e-6) throw new Error(`p1：r = ${r} 在 x = ${x} 处残差不为 0`);

    // p2：d[k] 是 k 阶导数（偏微分方程的选项列出了它用到的偏导数）
    const options: { variables: number; F: (d: number[]) => number }[] = [
      { variables: 1, F: (d) => d[2] - d[1] ** 3 - 0.7 }, // A：y″ = (y′)³ + x，取 x = 0.7
      { variables: 1, F: (d) => d[1] ** 2 + d[0] ** 2 - 1 }, // B：(y′)² + y² = 1
      { variables: 2, F: (d) => d[2] + d[3] }, // C：u_xx + u_yy = 0，这里 d[2]、d[3] 是两个二阶偏导数
      { variables: 1, F: (d) => 0.7 * d[2] + d[1] - d[0] - Math.exp(0.7) }, // D：xy″ + y′ − y = eˣ
    ];
    const order = (F: (d: number[]) => number): number => {
      const base = [0.3, -0.8, 1.1, 0.4, -0.6, 0.9];
      let highest = 0;
      for (let k = 1; k < base.length; k++) {
        const changed = [...base];
        changed[k] += 0.37;
        if (Math.abs(F(changed) - F(base)) > 1e-12) highest = k;
      }
      return highest;
    };
    const p2: number[] = [];
    options.forEach((o, i) => {
      if (o.variables === 1 && order(o.F) === 2) p2.push(i + 1);
    });

    // p3
    const p3 = blowUpTime((_, y) => y * y, 0, 0.5);
    const left = rk4((_, y) => y * y, 0, 0.5, -1000, 200_000);
    if (!(Number.isFinite(left) && left > 0)) throw new Error('p3：往左积分时解跑到了无穷');

    // p4
    const path = drag(20, 20, 400, 0.002);
    const xAt = (y: number): number => rk4((v) => -Math.sqrt(Math.max(0, 400 - v * v)) / v, 12, 0, y);
    const x12 = crossing(path, 12)[0];
    for (const y of [16, 8, 4, 1]) if (Math.abs(crossing(path, y)[0] - x12 - xAt(y)) > 1e-2) throw new Error(`p4：y = ${y} 处两种办法的路线对不上`);
    const last = path[path.length - 1][1];
    if (Math.abs(last * Math.cosh(400 / 20) / 20 - 1) > 1e-2) throw new Error('p4：最后离桌边的距离和 20/cosh 对不上');
    const slopes = [16, 12, 8, 4, 1].map((y) => crossing(path, y)[1]);
    const radius = (ys: number[]): number => {
      const [a, b, c] = ys.map((y): [number, number] => [crossing(path, y)[0], y]);
      const side = (p: [number, number], q: [number, number]): number => Math.hypot(p[0] - q[0], p[1] - q[1]);
      const area = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2;
      return (side(a, b) * side(b, c) * side(c, a)) / (4 * area);
    };
    const second = drag(20, 12, 200, 0.002);
    const said = [
      last <= 0, // A：碰到桌边
      Math.abs(slopes[1] + 3 / 4) < 1e-3, // B
      Math.abs(radius([18, 16, 14]) - radius([8, 5, 2])) < 0.1, // C：各段半径相同
      slopes.every((s, i) => i === 0 || Math.abs(s) > Math.abs(slopes[i - 1])), // D：越近越陡
      [10, 7, 4, 1].every((y) => Math.abs(crossing(second, y)[0] - (crossing(path, y)[0] - x12)) < 1e-2), // E
    ];
    const p4 = said.flatMap((ok, i) => (ok ? [i + 1] : []));

    return {
      p1: { type: 'set', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
