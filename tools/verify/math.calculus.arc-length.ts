// 独立验算 math.calculus.arc-length 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.arc-length.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, curveLength, integrate, revolvedSurfaceArea } from './math.calculus._calc.ts';

function done(r: { value: number; converged: boolean }, what: string): number {
  if (!r.converged) throw new Error(`${what}：外推没有收敛`);
  return r.value;
}

export const verification: Verification = {
  lesson: 'math.calculus.arc-length',
  notes: {
    p1: '按定义算：内接折线长度，段数加倍、理查森外推（curveLength），不用弧长公式。曲线在 x = 0 处切线不竖直，直接用 x 作参数。',
    p2: '不用带的面积 2πrh：单位圆上夹角 0 到 1° 的一段弧绕 x 轴转，圆台求和外推（revolvedSurfaceArea），除 4π 再取倒数；再用纬线圈的窄环 2π·sin θ·dθ 积分核对。',
    p3: '不化简被积函数：螺线一圈的长用内接折线外推（curveLength），再对 c 二分，使抛物线 y = cx² 的内接折线长和它相等；并核对长度随 c 增加。再用中心差商求导，直接积弧长公式，核对螺线和这条抛物线的长。',
    p4: 'y = √x 在 0 处切线竖直，改用参数 x = t²、y = t（0 ≤ t ≤ √2），再用圆台求和外推（revolvedSurfaceArea）。',
  },
  compute() {
    const p1 = done(curveLength((t) => t, (t) => (2 / 3) * t ** 1.5, 0, 3), 'p1');
    const deg = Math.PI / 180;
    const p2 = (4 * Math.PI) / done(revolvedSurfaceArea((t) => Math.cos(t), (t) => Math.sin(t), 0, deg), 'p2');
    const rings = (4 * Math.PI) / integrate((t) => 2 * Math.PI * Math.sin(t), 0, deg);
    if (Math.abs(rings / p2 - 1) > 1e-7) throw new Error(`p2：两种算法不一致：${p2}、${rings}`);

    const spiral = done(curveLength((t) => t * Math.cos(t), (t) => t * Math.sin(t), 0, 2 * Math.PI), 'p3 螺线');
    const parabola = (c: number) => done(curveLength((x) => x, (x) => c * x * x, 0, 2 * Math.PI), 'p3 抛物线');
    if (!(parabola(0.2) < parabola(0.5) && parabola(0.5) < parabola(1))) throw new Error('p3：长度没有随 c 增加');
    const p3 = bisect((c) => parabola(c) - spiral, 0.2, 1, 45);
    // 第二种办法：导数用中心差商，直接积弧长公式，螺线和 c = p3 的抛物线各积一次。
    const h = 1e-5;
    const byFormula = (x: (t: number) => number, y: (t: number) => number) =>
      integrate((t) => Math.hypot((x(t + h) - x(t - h)) / (2 * h), (y(t + h) - y(t - h)) / (2 * h)), 0, 2 * Math.PI);
    const s1 = byFormula((t) => t * Math.cos(t), (t) => t * Math.sin(t));
    const s2 = byFormula((t) => t, (t) => p3 * t * t);
    if (Math.abs(s1 - spiral) > 1e-6 || Math.abs(s2 - s1) > 1e-6) throw new Error(`p3：两种算法不一致：${spiral}、${s1}、${s2}`);
    const p4 = done(revolvedSurfaceArea((t) => t * t, (t) => t, 0, Math.SQRT2), 'p4');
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
