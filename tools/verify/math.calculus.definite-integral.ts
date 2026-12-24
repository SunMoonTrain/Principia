// 独立验算 math.calculus.definite-integral 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.definite-integral.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { integrate } from './math.calculus._calc.ts';

/** f 在 [a, b] 上等分成 n 段的黎曼和，每段取点的位置由 at 定：0 是左端点，0.5 是中点，1 是右端点。 */
function riemann(f: (x: number) => number, a: number, b: number, n: number, at: number): number {
  const dx = (b - a) / n;
  let s = 0;
  for (let k = 0; k < n; k++) s += f(a + (k + at) * dx) * dx;
  return s;
}

export const verification: Verification = {
  lesson: 'math.calculus.definite-integral',
  notes: {
    p1: '两种办法。一、取四种从 0 一直加速到 30 米每秒的速度曲线，各算左、右端点的黎曼和再相减，四次结果一样；顺便核对真正的路程在两者之间。二、中间五个读数随便编 1000 组递增的整数，直接用读数相加，差总是同一个数。',
    p2: '在拐点 x = 1 处分成两段，数值积分 |x − 1|（几何上是两个三角形，面积 1/2 和 9/2）。',
    p3: '两种办法。一、照题意切面条：圆心在原点、半径 20，n 根的中线长直接求平均，n = 10³、10⁴、10⁵、10⁶ 时看它稳定下来。二、平均长度 = 面积 ÷ 直径，面积用极坐标的扇形累加（不用被积函数 2√(400 − x²)），两者相差不到 10⁻⁵。',
    p4: '在整数点 1、2 处分成三段，每段上 x − ⌊x⌋ 是一条斜率 1 的线段，逐段数值积分再相加。',
  },
  compute() {
    const speeds: ((t: number) => number)[] = [
      (t) => t / 2,
      (t) => t ** 2 / 120,
      (t) => 30 * Math.sin((Math.PI * t) / 120),
      (t) => (30 * (1 - Math.exp(-t / 20))) / (1 - Math.exp(-3)),
    ];
    const gaps = speeds.map((v) => {
      const left = riemann(v, 0, 60, 6, 0);
      const right = riemann(v, 0, 60, 6, 1);
      const road = integrate(v, 0, 60);
      if (!(left < road && road < right)) throw new Error('p1：路程不在两个估计之间');
      return right - left;
    });
    const p1 = Math.round(gaps[0]);
    if (gaps.some((g) => Math.abs(g - p1) > 1e-9)) throw new Error('p1：四种曲线的差不一样');
    let seed = 1;
    const rand = (): number => (seed = (seed * 48271) % 2147483647) / 2147483647;
    for (let trial = 0; trial < 1000; trial++) {
      const middle = new Set<number>();
      while (middle.size < 5) middle.add(1 + Math.floor(rand() * 29));
      const v = [0, ...[...middle].sort((a, b) => a - b), 30];
      const left = 10 * v.slice(0, 6).reduce((a, b) => a + b, 0);
      const right = 10 * v.slice(1).reduce((a, b) => a + b, 0);
      if (right - left !== p1) throw new Error('p1：两种办法不一致');
    }
    const p2 = integrate((x) => Math.abs(x - 1), 0, 1) + integrate((x) => Math.abs(x - 1), 1, 4);
    // 每根的平均长度 = Σ 长度 / n = (1/40) Σ 长度·(40/n)
    const means = [1e3, 1e4, 1e5, 1e6].map((n) => riemann((x) => 2 * Math.sqrt(400 - x * x), -20, 20, n, 0.5) / 40);
    let disk = 0;
    for (let i = 0; i < 360000; i++) disk += 0.5 * 20 * 20 * Math.sin((2 * Math.PI) / 360000);
    const p3 = disk / 40;
    const errors = means.map((m) => Math.abs(m - p3));
    if (!errors.every((e, i) => i === 0 || e < errors[i - 1]) || errors[3] > 1e-5) throw new Error(`p3：切面条的平均 ${means} 和面积 ÷ 直径 ${p3} 不一致`);
    const frac = (x: number) => x - Math.floor(x);
    const p4 = integrate(frac, 0, 1) + integrate(frac, 1, 2) + integrate(frac, 2, 3);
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
