// 独立验算 math.calculus.parametric-curves 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.parametric-curves.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { asFunctionOfX, bisect, curveLength, derivativeAt, integrate } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.parametric-curves',
  notes: {
    p1: '一种办法不套 y′/x′：把后轮印子写成 y 关于 x 的函数（asFunctionOfX）数值求导得切线，看哪个点在切线上、离 P 有 1 米；另一种办法在两种骑行方向下各画出整条前轮印子，看它经过五点中的哪几个。',
    p2: '从几何出发，不用题里给的式子：小圆圆心转过 t，照不打滑算出小圆自转的角，定出记号的位置，折线逼近路程（分两段，各段单调）；再用速率 |2 sin t| 数值积分核对。',
    p3: '内接折线长按 t 等分加密、外推（curveLength），不用弧长积分。',
    p4: '二分解 x(t) = 2 得两个 t，核对 y = 0；在两处各把曲线写成 y 关于 x 的函数，数值求导，斜率相乘。',
  },
  compute() {
    const rear = (t: number) => [10 * t - 3 * t * t - 5, 4 * t * t - 5 * t + 2];
    const points = [[3, 1], [2.6, 1.8], [1.2, 0.4], [1.4, 1.8], [1.4, 0.2]];
    const [px, py] = rear(1);
    const slope = derivativeAt(asFunctionOfX((t) => rear(t)[0], (t) => rear(t)[1], 1), px);
    const onTangent = points
      .map(([x, y], i) => (Math.abs(y - py - slope * (x - px)) < 1e-6 && Math.abs(Math.hypot(x - px, y - py) - 1) < 1e-6 ? i + 1 : 0))
      .filter((i) => i > 0);
    // 两种骑行方向各画出前轮印子（切线方向用很近的两点估计），看经过哪几个点
    const passed = new Set<number>();
    for (const dir of [1, -1]) {
      for (let k = 0; k <= 15000; k++) {
        const t = k / 10000;
        const [ax, ay] = rear(t - 1e-6);
        const [bx, by] = rear(t + 1e-6);
        const len = Math.hypot(bx - ax, by - ay);
        const [rx, ry] = rear(t);
        const [fx, fy] = [rx + (dir * (bx - ax)) / len, ry + (dir * (by - ay)) / len];
        points.forEach(([x, y], i) => {
          if (Math.hypot(fx - x, fy - y) < 1e-3) passed.add(dir * (i + 1));
        });
      }
    }
    if (onTangent.length !== 1 || passed.size !== 1 || !passed.has(-onTangent[0])) throw new Error('p1：两种办法不一致，或不止一个点');

    // 小圆半径 1 在半径 2 的大圆里滚：圆心走过 t，滚过的弧长 2t = 小圆相对大圆滚过的弧长，自转角是 t − 2t = −t
    const mark = (t: number) => {
      const spin = t - (2 * t) / 1;
      return [Math.cos(t) + Math.cos(spin), Math.sin(t) + Math.sin(spin)];
    };
    const legs = [curveLength((t) => mark(t)[0], (t) => mark(t)[1], 0, Math.PI), curveLength((t) => mark(t)[0], (t) => mark(t)[1], Math.PI, 2 * Math.PI)];
    if (!legs.every((l) => l.converged)) throw new Error('p2：外推不收敛');
    const speed = integrate((t) => Math.abs(2 * Math.sin(t)), 0, Math.PI) + integrate((t) => Math.abs(2 * Math.sin(t)), Math.PI, 2 * Math.PI);
    const walked = legs[0].value + legs[1].value;
    if (Math.abs(walked - speed) > 1e-9) throw new Error(`p2：两种办法不一致 ${walked}、${speed}`);
    const p2 = Math.round(walked * 1e8) / 1e8;
    const p3 = curveLength((t) => t ** 3 / 3, (t) => (t * t) / 2, 0, Math.sqrt(3));
    if (!p3.converged) throw new Error('p3：外推不收敛');

    const x4 = (t: number) => t * t - 1;
    const y4 = (t: number) => t ** 3 - 3 * t;
    const ts = [bisect((t) => x4(t) - 2, 1, 2), bisect((t) => x4(t) - 2, -2, -1)];
    for (const t of ts) if (Math.abs(y4(t)) > 1e-12) throw new Error(`p4：t = ${t} 处 y 不是 0`);
    const slopes = ts.map((t) => derivativeAt(asFunctionOfX(x4, y4, t), 2));
    return {
      p1: { type: 'choice', value: onTangent },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3.value },
      p4: { type: 'number', value: slopes[0] * slopes[1] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
