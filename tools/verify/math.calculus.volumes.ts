// 独立验算 math.calculus.volumes 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.volumes.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate } from './math.calculus._calc.ts';

function agree(a: number, b: number, what: string) {
  if (Math.abs(a - b) > 1e-10 * Math.max(1, Math.abs(a))) throw new Error(`${what}：两种切法不一致 ${a}、${b}`);
}

export const verification: Verification = {
  lesson: 'math.calculus.volumes',
  notes: {
    p1: '旋转体用圆盘法 π∫₋₁¹(1 − x²)²dx 和柱壳法（按 y 切，y 处的横条长 2√(1 − y)）2π∫₀¹y·2√(1 − y)dy 各做数值积分，一致才取；再除以圆柱的体积 2π。',
    p2: '柱壳法 2π∫x·(1/x)dx（0.001 到 1）和垫圈法（按 y 切：y ≤ 1 处外半径 1，y > 1 处外半径 1/y，内半径都是 0.001）各做数值积分，一致才取。垫圈法里 y 换成 eˢ 再积。',
    p3: '垫圈法 π∫₀¹(x² − x⁴)dx 和柱壳法（绕 x 轴，按 y 切，宽 √y − y）2π∫₀¹y(√y − y)dy 各做数值积分，一致才取。',
    p4: '垂直于刃切成三角形（底 2√(4 − x²)、高 4）积一遍；再按高度水平切：高 z 处的截面，每条弦缩到 (4 − z)/4，面积也数值积分得到，再对 z 积。两遍一致才取。',
  },
  compute() {
    const p1Solid = Math.PI * integrate((x) => (1 - x * x) ** 2, -1, 1);
    // 按 y 切成柱壳，换元 y = 1 − u²，避开端点处的根号：dy = 2u du，横条长 2u
    agree(p1Solid, 2 * Math.PI * integrate((u) => (1 - u * u) * 2 * u * 2 * u, 0, 1), 'p1');
    const p1 = p1Solid / (Math.PI * 1 ** 2 * 2);

    const hole = 0.001;
    const p2 = 2 * Math.PI * integrate((x) => x * (1 / x), hole, 1);
    const base = Math.PI * (1 - hole * hole) * 1;
    const spire = Math.PI * integrate((s) => (Math.exp(-2 * s) - hole * hole) * Math.exp(s), 0, Math.log(1 / hole));
    agree(p2, base + spire, 'p2');

    const p3 = Math.PI * integrate((x) => x * x - x ** 4, 0, 1);
    agree(p3, 2 * Math.PI * integrate((y) => y * (Math.sqrt(y) - y), 0, 1), 'p3');

    // x = 2sin s，弦长 2√(4 − x²) = 4cos s，dx = 2cos s ds
    const chordTimesDx = (s: number) => 4 * Math.cos(s) * 2 * Math.cos(s);
    const p4 = integrate((s) => 0.5 * 4 * chordTimesDx(s), -Math.PI / 2, Math.PI / 2);
    // 水平切：高 z 处的截面里，x 处的弦由下底的弦缩到 (4 − z)/4
    const byHeight = integrate((z) => integrate((s) => ((4 - z) / 4) * chordTimesDx(s), -Math.PI / 2, Math.PI / 2), 0, 4);
    agree(p4, byHeight, 'p4');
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
