// 独立验算 math.complex-analysis.complex-derivative 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.complex-derivative.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { circle, Complex, complexDifferentiableAt, cx, derivativeC, mullerRoot } from './math.complex-analysis._complex.ts';

/**
 * 集合是不是区域（开、连成一片），只在窗口 [−3, 3]² 里看：
 * 开：给出边界上坐标恰好可以精确表示的点（如 ±1、±i、实轴上的点），其中有一个属于集合就不是开集
 * （这几个集合的每段边界要么整段属于集合、要么整段不属于，取几个点就够；曲线上的一般点在浮点数里落不准，所以不二分去找）；
 * 连成一片：步长 0.05 的网格上，属于集合的格点之间连边，一条边要两端都在集合里、沿边 20 个点都在集合里，
 * 并且每个 boundary 函数沿边不变号（变号说明穿过了边界曲线），再数连通块。
 */
function isDomain(inSet: (z: Complex) => boolean, boundary: ((z: Complex) => number)[], boundaryPoints: Complex[]): boolean {
  const step = 0.05;
  const N = Math.round(6 / step);
  const pt = (i: number, j: number) => cx(-3 + i * step + 1e-3, -3 + j * step + 2e-3);
  if (boundaryPoints.some(inSet)) return false;
  // 连成一片：并查集
  const parent = Array.from({ length: (N + 1) * (N + 1) }, (_, k) => k);
  const find = (k: number): number => (parent[k] === k ? k : (parent[k] = find(parent[k])));
  const idx = (i: number, j: number) => i * (N + 1) + j;
  const edgeOk = (p: Complex, q: Complex) => {
    for (let k = 0; k <= 20; k++) if (!inSet(p.add(q.sub(p).scale(k / 20)))) return false;
    return boundary.every((b) => b(p) * b(q) > 0);
  };
  for (let i = 0; i <= N; i++) {
    for (let j = 0; j <= N; j++) {
      if (!inSet(pt(i, j))) continue;
      if (i < N && inSet(pt(i + 1, j)) && edgeOk(pt(i, j), pt(i + 1, j))) parent[find(idx(i, j))] = find(idx(i + 1, j));
      if (j < N && inSet(pt(i, j + 1)) && edgeOk(pt(i, j), pt(i, j + 1))) parent[find(idx(i, j))] = find(idx(i, j + 1));
    }
  }
  const roots = new Set<number>();
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) if (inSet(pt(i, j))) roots.add(find(idx(i, j)));
  return roots.size === 1;
}

export const verification: Verification = {
  lesson: 'math.complex-analysis.complex-derivative',
  notes: {
    p1: '办法一：导数用小圆上的柯西积分求（derivativeC），解 f′(0) = 3e^{−iπ/2} 得 c，再解 f′(z) = 1（Muller 法），不用求导公式。办法二：照题面量小人：在 [−3, 3]² 的格点上取一段很小的身子，比变形前后的长短和方向，找变得最少的格点。',
    p2: '在窗口 [−3, 3]² 里按定义查：边界上取几个坐标能精确表示的点，有一个属于集合就不是开集；网格上连边（沿边不穿过边界曲线）数连通块。先拿闭圆盘（不开）、{Re z ≠ 0}（不连通）、去掉原点的平面（是区域）检验判法。',
    p3: '按定义：12 个方向的差商极限（complexDifferentiableAt），相同才取。',
    p4: '办法一：Muller 法解 f′(z) = 0（导数用 derivativeC），挑出落在圆上的根，代入 f。办法二：直接把圆上 20 万个点搬过去，找折线转角最大的顶点，转角要接近 180°，别处的转角都很小。',
  },
  compute() {
    const quad = (c: Complex) => (z: Complex) => z.mul(z).add(c.mul(z));
    const c = mullerRoot((t) => derivativeC(quad(t), 0).sub(Complex.fromPolar(3, -Math.PI / 2)), cx(0.3, 0.2));
    const p1 = mullerRoot((z) => derivativeC(quad(c), z).sub(1), cx(0.1, -0.2));
    let still: Complex = cx(0);
    let least = Infinity;
    for (let i = -30; i <= 30; i++) {
      for (let j = -30; j <= 30; j++) {
        const z = cx(i / 10, j / 10);
        const body = cx(0, 1e-5);
        const after = quad(cx(0, -3))(z.add(body)).sub(quad(cx(0, -3))(z));
        const change = after.div(body).sub(1).abs();
        if (change < least) [least, still] = [change, z];
      }
    }
    if (!still.isClose(p1, 1e-9) || least > 1e-4) throw new Error('p1：两种办法不一致');

    const unit = [cx(1), cx(0, 1), cx(-1), cx(0, -1)];
    const radius2 = [cx(2), cx(0, 2), cx(-2), cx(0, -2)];
    const realAxis = [cx(-2), cx(0), cx(1.5)];
    const imagAxis = [cx(0, -2), cx(0), cx(0, 1.5)];
    const known: [string, (z: Complex) => boolean, ((z: Complex) => number)[], Complex[], boolean][] = [
      ['闭圆盘', (z) => z.abs() <= 1, [(z) => z.abs() - 1], unit, false],
      ['Re z ≠ 0', (z) => z.re !== 0, [(z) => z.re], imagAxis, false],
      ['去掉原点的平面', (z) => z.abs() !== 0, [], [cx(0)], true],
    ];
    for (const [name, s, b, bp, want] of known) if (isDomain(s, b, bp) !== want) throw new Error(`p2：判法在 ${name} 上判错`);
    const options: [(z: Complex) => boolean, ((z: Complex) => number)[], Complex[]][] = [
      [(z) => z.abs() > 1 && z.abs() < 2, [(z) => z.abs() - 1, (z) => z.abs() - 2], [...unit, ...radius2]],
      [(z) => z.re > 0, [(z) => z.re], imagAxis],
      [(z) => z.im >= 0, [(z) => z.im], realAxis],
      [(z) => z.abs() !== 1, [(z) => z.abs() - 1], unit],
    ];
    const p2 = options.map(([s, b, bp], i) => (isDomain(s, b, bp) ? i + 1 : 0)).filter((i) => i > 0);

    const d3 = complexDifferentiableAt((z) => z.mul(z).add(z.scale(3)), cx(1, -1));
    if (!d3.differentiable) throw new Error('p3：各方向的差商极限不一致');
    const wing = (z: Complex) => z.add(cx(4).div(z));
    const center = cx(-0.4, 0.7);
    const onCircle = [cx(1.7, 0.2), cx(-1.7, 0.2)].map((s) => mullerRoot((z) => derivativeC(wing, z), s)).filter((z) => Math.abs(z.sub(center).abs() - 2.5) < 1e-8);
    if (onCircle.length !== 1) throw new Error('p4：圆上导数为 0 的点不是恰好一个');
    const p4 = wing(onCircle[0]);
    const N = 200000;
    const ring = circle(center, 2.5);
    const image = Array.from({ length: N }, (_, k) => wing(ring.z((2 * Math.PI * k) / N)));
    const turn = image.map((w, k) => Math.abs(image[(k + 1) % N].sub(w).div(w.sub(image[(k + N - 1) % N])).arg()));
    let sharp = 0;
    for (let k = 1; k < N; k++) if (turn[k] > turn[sharp]) sharp = k;
    if (turn[sharp] < 3 || !image[sharp].isClose(p4, 1e-3)) throw new Error('p4：两种办法不一致');
    if (turn.some((t, k) => t > 0.1 && !image[k].isClose(p4, 1e-3))) throw new Error('p4：别处还有尖点');
    return {
      p1: { type: 'tuple', value: [p1.re, p1.im] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [d3.derivative.re, d3.derivative.im] },
      p4: { type: 'tuple', value: [p4.re, p4.im] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
