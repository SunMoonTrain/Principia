// 独立验算 math.analysis.parameter-integrals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.parameter-integrals.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { adaptiveSimpson, gaussLegendre, richardson } from './math.analysis._numeric.ts';

export const verification: Verification = {
  lesson: 'math.analysis.parameter-integrals',
  notes: {
    p1: 'F(y) 用自适应辛普森公式算（x = 0 处取 f(0, y) = y）；F′(π/3) 用对称差商对 h = 1/(100·2ⁱ) 做 Richardson 外推。',
    p2:
      '搬进去：x 取格点、避开 |x − y| < 2h，二阶差商（h = 2⁻¹⁰）全是 0，积分得 0。' +
      '先积分：F 在 x = y 处分两段用高斯-勒让德求积，再取二阶差商；另用两个直角三角形的面积 y²/2 + (1−y)²/2 核对 F。y 取 0.3、0.5、0.8，结果都一样。',
    p3: '自适应辛普森公式积分到 x = 12（余下的小于 e⁻²⁸⁸）。',
    p4:
      '内层积分用分段高斯-勒让德求积（每段 20 点）：被积函数的尺度是 x，分段点取 0、x·2⁻²⁰…x/2、x、2x、4x…直到 1，按几何级数加密；' +
      '外层在 [0, 1] 上分 2⁻³⁰…1/2、1 几何加密的段，同样求积（节点都不取 0）。',
  },
  compute() {
    // p1
    const F = (y: number): number => adaptiveSimpson((x) => (x === 0 ? y : Math.sin(x * y) / x), 0, 1, 1e-14);
    const p1 = richardson((k) => (F(Math.PI / 3 + 1 / k) - F(Math.PI / 3 - 1 / k)) * (k / 2), 100, 4);

    // p2
    const h = 2 ** -10;
    const second = (g: (y: number) => number, y: number): number => (g(y + h) - 2 * g(y) + g(y - h)) / (h * h);
    const G = (y: number): number => gaussLegendre((x) => Math.abs(x - y), [0, y, 1]);
    const p2 = [0.3, 0.5, 0.8].map((y): [number, number] => {
      let inside = 0;
      for (let i = 0; i < 1000; i++) {
        const x = (i + 0.5) / 1000;
        if (Math.abs(x - y) >= 2 * h) inside += Math.round(second((t) => Math.abs(x - t), y) * 1e6) / 1e6 / 1000;
      }
      if (Math.abs(G(y) - (y * y + (1 - y) ** 2) / 2) > 1e-12) throw new Error('p2：积分和面积不一致');
      return [inside, second(G, y)];
    });
    if (p2.some(([a, b]) => Math.abs(a - p2[0][0]) > 1e-8 || Math.abs(b - p2[0][1]) > 1e-8)) {
      throw new Error('p2：结果随 y 变');
    }

    // p3
    const p3 = adaptiveSimpson((x) => x ** 4 * Math.exp(-2 * x * x), 0, 12, 1e-14);

    // p4：两个累次积分
    const f = (x: number, y: number): number => (x * x - y * y) / (x * x + y * y) ** 2;
    /** [0, 1] 的分段点：在尺度 s 附近按 2 倍几何加密（往小到 s·2⁻²⁰，往大到 1）。 */
    const scaled = (s: number): number[] => {
      const pts = new Set<number>([0, 1]);
      for (let k = -20; k <= 40; k++) {
        const p = s * 2 ** k;
        if (p > 0 && p < 1) pts.add(p);
      }
      return [...pts].sort((p, q) => p - q);
    };
    const outer = [0, ...Array.from({ length: 30 }, (_, k) => 2 ** (k - 30)), 1];
    const I1 = gaussLegendre((x) => gaussLegendre((y) => f(x, y), scaled(x)), outer);
    const I2 = gaussLegendre((y) => gaussLegendre((x) => f(x, y), scaled(y)), outer);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: p2[0].map((v) => Math.round(v * 1e6) / 1e6) },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [I1, I2] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
