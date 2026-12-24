// 独立验算 math.calculus.infinitesimal-orders 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.infinitesimal-orders.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { extrapolate, limitAt, roundTo } from './math.calculus._calc.ts';

export const verification: Verification = {
  lesson: 'math.calculus.infinitesimal-orders',
  notes: {
    p1: '两种办法。一、三个标志放在半径 6371 的圆上，用坐标算两头连线的中点到圆弧顶的距离（弓形的高，写成 d²/(R + √(R² − d²)) 免得相减丢精度，d 是半弦长）。二、直接算 R(1 − cos x)，写成 2R sin²(x/2)。都不用等价无穷小。',
    p2: '比 x 高阶即 f(x)/x → 0：六个函数逐个求 f(x)/x 在 0 处的两侧极限，存在且为 0 的入选（√|x|/x 两侧趋于 ±∞，不入选）。',
    p3: '两种办法。一、不用等价无穷小：用 160 位小数的大整数，从正方形起照阿基米德的递推（外切周长取调和平均、内接周长取几何平均）一次次加倍，数到里外相差小于 10⁻³⁵ 为止。二、用相差约 π³/(32·4^m) 取对数算出次数，两者相等才取。',
    p4: '阶数 k = lim log₂(f(2h)/f(h))，h → 0⁺ 外推，得到的数离整数不到 1e-6 才取整；再外推 f(x)/x^k 在 0 处的两侧极限得 c。',
  },
  compute() {
    const R = 6371;
    const x1 = 4.83 / R;
    const half = R * Math.sin(x1);
    const p1 = (1000 * half * half) / (R + Math.sqrt(R * R - half * half));
    if (Math.abs(p1 - 1000 * 2 * R * Math.sin(x1 / 2) ** 2) > 1e-9) throw new Error('p1：两种办法不一致');

    const fs: ((x: number) => number)[] = [
      (x) => x * Math.sin(x),
      (x) => Math.sqrt(1 + x * x) - 1,
      (x) => Math.tan(2 * x),
      (x) => Math.sqrt(Math.abs(x)),
      (x) => Math.log(1 + x * x),
      (x) => x + x * x,
    ];
    const p2 = fs.flatMap((f, i) => {
      const L = limitAt((x) => f(x) / x, 0);
      return L !== null && Math.abs(L) < 1e-9 ? [i + 1] : [];
    });

    const one = 10n ** 160n;
    const isqrt = (v: bigint): bigint => {
      let r = 1n << BigInt(Math.ceil(v.toString(2).length / 2));
      for (;;) {
        const next = (r + v / r) >> 1n;
        if (next >= r) return r;
        r = next;
      }
    };
    let outer = 4n * one;
    let inner = isqrt(8n * one * one);
    let p3 = 0;
    while (outer - inner >= one / 10n ** 35n) {
      outer = (2n * outer * inner) / (outer + inner);
      inner = isqrt(outer * inner);
      p3++;
    }
    const byLog = Math.ceil((35 + Math.log10(Math.PI ** 3 / 32)) / Math.log10(4));
    if (p3 !== byLog) throw new Error(`p3：两种办法不一致 ${p3}、${byLog}`);

    const f4 = (x: number): number => 1 - Math.cos(x) * Math.cos(2 * x);
    const kRaw = extrapolate((h) => Math.log2(f4(2 * h) / f4(h)));
    if (!kRaw.converged || Math.abs(kRaw.value - Math.round(kRaw.value)) > 1e-6) throw new Error('p4：阶数不是整数');
    const k = Math.round(kRaw.value);
    const c = limitAt((x) => f4(x) / x ** k, 0)!;
    const p4 = [roundTo(c, 12), k];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
