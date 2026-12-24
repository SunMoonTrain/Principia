// 独立验算 math.vector-calculus.double-integrals 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.double-integrals.ts
// p1 造两组不同的 g、h 和刀的位置，数值积出四块的质量；p2 数值积分，另用等分格子求平均。
// p3 区域按另一个次序（先对 x 积分）写出来，不照提示的次序；p4 照题面的次序硬算内层的 ∫e^{y³}dy，不交换次序。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate, integrate2 } from './math.vector-calculus._vc.ts';

/** 两种办法的结果要对得上。 */
function agree(name: string, a: number, b: number, tol = 1e-6): number {
  if (Math.abs(a - b) > tol) throw new Error(`${name}：两种办法不一致，${a} 和 ${b}`);
  return a;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.double-integrals',
  notes: {
    p1: '取两组 g、h 和刀的位置，调整倍数使三块是 6、10、9，数值积出第四块；另由 ac = 6、bc = 10、ad = 9 解出 bd。',
    p2: 'max(x, y) 在正方形上沿对角线拆开数值积分，再乘 60；另把正方形等分成 2000×2000 格，取格子中点求平均。',
    p3: '先对 x 积分：y 从 0 到 1，x 从 −√y 到 √y，被积函数 x²y。',
    p4: '不交换次序：外层 x 从 0 到 1，内层数值求 ∫_{√x}^1 e^{y³}dy；外层换元 x = t² 只为数值精度。',
  },
  compute() {
    // p1
    // 矩形 [0,X]×[0,Y]，竖的一刀在 x = s，横的一刀在 y = t，y > t 是上面一排。
    const fourth = (g: (x: number) => number, h: (y: number) => number, X: number, Y: number): number => {
      const mass = (x0: number, x1: number, y0: number, y1: number): number => integrate2((x, y) => g(x) * h(y), x0, x1, () => y0, () => y1);
      // 刀的位置由比例 左:右 = 6:10、上:下 = 6:9 二分求出，再把总的倍数定成左上 6 克。
      const root = (F: (u: number) => number, b: number): number => {
        let lo = 0;
        let hi = b;
        for (let i = 0; i < 80; i++) {
          const m = (lo + hi) / 2;
          if (F(m) < 0) lo = m;
          else hi = m;
        }
        return (lo + hi) / 2;
      };
      const s = root((u) => 10 * integrate(g, 0, u) - 6 * integrate(g, u, X), X);
      const t = root((u) => 6 * integrate(h, 0, u) - 9 * integrate(h, u, Y), Y);
      const k = 6 / mass(0, s, t, Y);
      agree('p1 右上', k * mass(s, X, t, Y), 10);
      agree('p1 左下', k * mass(0, s, 0, t), 9);
      return k * mass(s, X, 0, t);
    };
    const c = 1.7; // 随便取一个 c，由 ac = 6、bc = 10、ad = 9 解出 a、b、d
    const byAlgebra = (10 / c) * (9 / (6 / c));
    agree('p1', fourth((x) => 1 + x * x, (y) => Math.exp(-y), 3, 2), byAlgebra);
    const p1 = agree('p1', fourth((x) => 2 + Math.sin(3 * x), (y) => 1 / (1 + y), 5, 4), byAlgebra);

    // p2
    const tri = integrate2((x, y) => Math.max(x, y), 0, 1, () => 0, (x) => x) + integrate2((x, y) => Math.max(x, y), 0, 1, (x) => x, () => 1);
    const n = 2000;
    let sum = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) sum += Math.max(i + 0.5, j + 0.5) / n;
    const p2 = agree('p2', 60 * tri, (60 * sum) / (n * n), 1e-4);

    // p3
    const p3 = integrate2((y, x) => x * x * y, 0, 1, (y) => -Math.sqrt(y), (y) => Math.sqrt(y));

    // p4：∫_0^1 g(x) dx，g(x) = ∫_{√x}^1 e^{y³} dy；令 x = t²，dx = 2t dt
    const g = (x: number): number => integrate((y) => Math.exp(y ** 3), Math.sqrt(x), 1);
    const p4 = integrate((t) => g(t * t) * 2 * t, 0, 1);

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
