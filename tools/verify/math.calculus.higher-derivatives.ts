// 独立验算 math.calculus.higher-derivatives 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.higher-derivatives.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { derivativeAt } from './math.calculus._calc.ts';
import { Jet } from './math.calculus._jet.ts';

export const verification: Verification = {
  lesson: 'math.calculus.higher-derivatives',
  notes: {
    p1: '不用平移的规律：选项 a·sin x + b·cos x 看成向量 (a, b)，半次导是和平移交换的线性运算，对 cos x 给出 a·cos x − b·sin x；连做两次要得 (0, 1)。另两个选项不是这种样子，直接核对它们和 sin(x + π/4) 处处取值不同。',
    p2: '速度按定义外推 s 的差商；加速度用泰勒展开式算术取 s 在 t = 3 处的二阶导数。',
    p3: '泰勒展开式算术：x 在 0 处展开到 10 阶，算 cos 2x 的系数，取 10 阶导数（不用求导公式的规律）。',
    p4: '泰勒展开式算术：x⁵(1 − x)⁵ 在 0 处展开到 10 阶，取各阶导数，求它们的最大公约数；另用莱布尼茨公式逐项求和得各阶导数，从大到小试 N，看哪一个能整除每一阶。',
  },
  compute() {
    const opts: ((x: number) => number)[] = [
      (x) => Math.cos(x) / 2,
      (x) => (Math.sin(x) + Math.cos(x)) / 2,
      (x) => Math.sin(x / 2),
      (x) => Math.sin(x) * Math.cos(x),
      (x) => (Math.SQRT2 / 2) * (Math.sin(x) + Math.cos(x)),
    ];
    // 做法一：是 a sin x + b cos x 的，连做两次得 (a² − b²) sin x + 2ab cos x，要等于 cos x。
    const xs = Array.from({ length: 60 }, (_, i) => -3 + i * 0.11);
    const twice = opts.flatMap((f, i) => {
      const a = f(Math.PI / 2);
      const b = f(0);
      if (xs.some((x) => Math.abs(f(x) - a * Math.sin(x) - b * Math.cos(x)) > 1e-12)) return [];
      return Math.abs(a * a - b * b) < 1e-12 && Math.abs(2 * a * b - 1) < 1e-12 ? [i + 1] : [];
    });
    // 做法二：直接和 sin(x + π/4) 比。
    const shifted = opts.flatMap((f, i) => (xs.every((x) => Math.abs(f(x) - Math.sin(x + Math.PI / 4)) < 1e-12) ? [i + 1] : []));
    if (twice.length !== 1 || shifted.length !== 1 || twice[0] !== shifted[0]) throw new Error('p1：两种算法不一致');
    const p1 = twice[0];

    const s = (t: number): number => t ** 3 - 6 * t * t + 9 * t;
    const sJet = (t: Jet): Jet => t.mul(t).mul(t).sub(t.mul(t).mul(6)).add(t.mul(9));
    const p2 = [derivativeAt(s, 3), sJet(Jet.variable(3, 2)).derivative(2)];

    const p3 = Jet.variable(0, 10).mul(2).cos().derivative(10);
    const x4 = Jet.variable(0, 10);
    const w4 = x4.mul(x4.neg().add(1));
    const f4 = w4.mul(w4).mul(w4).mul(w4).mul(w4);
    const orders = Array.from({ length: 11 }, (_, n) => n);
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const p4 = orders.map((n) => Math.round(f4.derivative(n))).reduce(gcd, 0);
    const falling = (n: number, k: number): number => (k === 0 ? 1 : n * falling(n - 1, k - 1));
    const leibniz = (n: number): number => {
      let s = 0;
      for (let k = 0; k <= n; k++) {
        const u = k === 5 ? 120 : 0;
        const j = n - k;
        s += (falling(n, k) / falling(k, k)) * u * (-1) ** j * falling(5, j);
      }
      return s;
    };
    const exact = orders.map(leibniz);
    let largest = Math.max(...exact.map(Math.abs));
    while (exact.some((d) => d % largest !== 0)) largest--;
    if (largest !== p4) throw new Error('p4：两种算法不一致');
    for (let i = 0; i <= 1000; i++) if ((i / 1000) ** 5 * (1 - i / 1000) ** 5 / p4 >= 1e-5) throw new Error('p4：[0, 1] 上不小于十万分之一');

    return {
      p1: { type: 'choice', value: [p1] },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
