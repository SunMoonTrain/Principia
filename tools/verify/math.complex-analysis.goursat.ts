// 独立验算 math.complex-analysis.goursat 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.goursat.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cexp, Complex, contourIntegral, contourIntegralPieces, cx, segment } from './math.complex-analysis._complex.ts';

/** 三个顶点，按逆时针排。 */
type Tri = [Complex, Complex, Complex];

export const verification: Verification = {
  lesson: 'math.complex-analysis.goursat',
  notes: {
    p1: '沿三角形三条边按定义求复积分再相加（contourIntegralPieces），不用格林公式。',
    p2: '沿三角形的积分都按定义算。A、D 各造一个反例；B、C 用一批整函数、一批连续而只有一个例外点的函数，量出积分都是 0；E 量四个小三角形的积分之和，等于原来的。',
    p3: '沿线段 [0, i] 按定义积 2ζ + 1，不用原函数。',
    p4: '一是把大三角形里的整数点挨个试，用叉积判断每次落在哪个小三角形里，和题面的记录全部相符的只有一个；二是取 f = 1/(z − p)，把三次分出的 12 个积分都按定义算出来，核对每次只有记录里的那个不为 0。',
  },
  compute() {
    const tri = [segment(0, 2), segment(2, cx(0, 2)), segment(cx(0, 2), 0)];
    const p1 = contourIntegralPieces((z) => cx(z.re), tri).value;

    const around = (f: (z: Complex) => Complex, [a, b, c]: Tri) => contourIntegralPieces(f, [segment(a, b), segment(b, c), segment(c, a)]).value;
    const quarter = ([a, b, c]: Tri): Tri[] => {
      const mid = (u: Complex, v: Complex) => u.add(v).scale(0.5);
      const [ab, bc, ca] = [mid(a, b), mid(b, c), mid(c, a)];
      return [
        [a, ab, ca],
        [ab, b, bc],
        [ca, bc, c],
        [ab, bc, ca],
      ];
    };
    const zero = 1e-7;
    const small: Tri = [cx(0), cx(1), cx(0, 1)];
    const big: Tri = [0, 1, 2].map((k) => Complex.fromPolar(4, (2 * Math.PI * k) / 3)) as Tri;
    // A 的反例：圆盘里 z̄、圆盘外 1/z。大三角形的边离原点至少 2，边上是 1/z，全纯
    const patched = (z: Complex) => (z.abs() < 1 ? z.conj() : cx(1).div(z));
    const refuteA = around(patched, big).abs() > 1;
    // D 的反例：|z|²，小三角形上不为 0，套住它的大三角形上为 0
    const sq = (z: Complex) => cx(z.abs() ** 2);
    const refuteD = around(sq, small).abs() > 0.1 && around(sq, big).abs() < zero;
    // B、C：处处复可导的、连续且只有一个例外点的（例外点取在三角形里），积分都量出来是 0
    const entire = [cexp, (z: Complex) => z.mul(z).mul(z), (z: Complex) => z.scale(3).add(cx(1, 2))];
    const p0 = cx(0.2, 0.3);
    const oneBad = [
      (z: Complex) => (z.sub(p0).abs() === 0 ? cx(1) : cexp(z.sub(p0)).sub(1).div(z.sub(p0))),
      (z: Complex) => (z.sub(p0).abs() === 0 ? cx(0) : z.sub(p0).mul(z)),
    ];
    const zeroWhenEntire = entire.every((f) => around(f, small).abs() < zero);
    const zeroWhenOneBad = oneBad.every((f) => around(f, small).abs() < zero && around(f, big).abs() < zero);
    // E：四个小三角形的积分之和等于原来的
    const sumsUp = [sq, (z: Complex) => z.conj(), (z: Complex) => cx(z.re)].every((f) => {
      const parts = quarter(small).map((t) => around(f, t));
      return parts.reduce((s, v) => s.add(v), cx(0)).isClose(around(f, small), zero);
    });
    const p2 = [!refuteA, zeroWhenEntire && zeroWhenOneBad, !zeroWhenEntire, !refuteD, sumsUp].map((ok, i) => (ok ? i + 1 : 0)).filter((i) => i > 0);

    const p3 = contourIntegral((z) => z.scale(2).add(1), segment(0, cx(0, 1))).value;

    // p4：挨个试大三角形里的整数点（在某条边上的跳过），看三次搜查里哪一个小三角形把它围住（四个小三角形的次序见 quarter：
    // 0 是第一个顶点那角，1、2 是另两个，3 是正中间），和题面的记录对照
    const start: Tri = [cx(0), cx(24), cx(0, 24)];
    const side = (p: Complex, u: Complex, v: Complex) => (v.re - u.re) * (p.im - u.im) - (v.im - u.im) * (p.re - u.re);
    const where = (p: Complex, [a, b, c]: Tri) => {
      const s = [side(p, a, b), side(p, b, c), side(p, c, a)];
      return s.every((x) => x > 0) ? 'in' : s.some((x) => x < 0) ? 'out' : 'edge';
    };
    const isMiddle = (_t: Tri, k: number) => k === 3;
    const has12i = (t: Tri) => t.some((v) => v.isClose(cx(0, 12), 1e-12));
    const record = [isMiddle, has12i, isMiddle];
    const found: { p: Complex; path: Tri[] }[] = [];
    for (let x = 1; x < 24; x++) {
      for (let y = 1; x + y < 24; y++) {
        const p = cx(x, y);
        const path: Tri[] = [start];
        const ok = record.every((test) => {
          const parts = quarter(path[path.length - 1]);
          const k = parts.findIndex((t) => where(p, t) === 'in');
          if (k < 0 || !test(parts[k], k)) return false;
          path.push(parts[k]);
          return true;
        });
        if (ok) found.push({ p, path });
      }
    }
    if (found.length !== 1) throw new Error(`p4：符合记录的点有 ${found.length} 个`);
    const { p: p4, path } = found[0];
    // 第二种办法：取 f = 1/(z − p)，每一步真的把四个积分都算出来，核对只有被选中的那个不为 0
    for (let n = 0; n < 3; n++) {
      const parts = quarter(path[n]);
      const nonzero = parts.filter((t) => around((z) => cx(1).div(z.sub(p4)), t).abs() > 1e-3);
      if (nonzero.length !== 1 || !nonzero[0].every((v, i) => v.isClose(path[n + 1][i], 1e-12))) throw new Error(`p4：第 ${n + 1} 次的积分和记录不符`);
    }
    return {
      p1: { type: 'tuple', value: [p1.re, p1.im] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [p3.re, p3.im] },
      p4: { type: 'tuple', value: [p4.re, p4.im] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
