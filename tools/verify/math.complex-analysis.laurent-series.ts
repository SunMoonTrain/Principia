// 独立验算 math.complex-analysis.laurent-series 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.laurent-series.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cexp, circle, circleIntegral, Complex, contourIntegral, cx, partialSumsC, radiusByRatio } from './math.complex-analysis._complex.ts';

const twoPiI = cx(0, 2 * Math.PI);

/** z^n，n 可以是负整数。 */
function cpowInt(z: Complex, n: number): Complex {
  let base = n >= 0 ? z : cx(1).div(z);
  let k = Math.abs(n);
  let out = cx(1);
  while (k > 0) {
    if (k & 1) out = out.mul(base);
    base = base.mul(base);
    k >>= 1;
  }
  return out;
}

/** (1/2πi)∮_{|ζ−c|=ρ} g(ζ) dζ：折线和外推（contourIntegral）与圆周梯形公式（circleIntegral）两条路互相核对。 */
function onCircle(g: (z: Complex) => Complex, c: number, rho: number): Complex {
  const a = contourIntegral(g, circle(c, rho)).value;
  const b = circleIntegral(g, c, rho);
  if (!a.isClose(b, 1e-8)) throw new Error(`|z − ${c}| = ${rho} 上两种算法的复积分不一致`);
  return a.div(twoPiI);
}

/**
 * 圆环里第 n 项系数：(1/2πi)∮_{C_ρ} f(ζ)(ζ − c)^{−n−1} dζ，在圆环里取两三个不同的 ρ 各算一次，
 * 结果要和 ρ 无关（不一致说明 ρ 取到了圆环外面）。
 */
function laurentCoeff(f: (z: Complex) => Complex, c: number, rhos: number[], n: number): Complex {
  const vals = rhos.map((rho) => onCircle((z) => f(z).mul(cpowInt(z.sub(c), -n - 1)), c, rho));
  for (const v of vals) if (!v.isClose(vals[0], 1e-8)) throw new Error(`a_${n} 和所取的圆周有关：圆周不全在圆环里`);
  return vals[0];
}

/** 解复系数线性方程组，每行是 [系数…, 右边]，列主元消去。 */
function solveC(rows: Complex[][]): Complex[] {
  const m = rows.map((r) => [...r]);
  const n = m.length;
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++) if (m[r][i].abs() > m[p][i].abs()) p = r;
    [m[i], m[p]] = [m[p], m[i]];
    for (let r = 0; r < n; r++) {
      if (r === i) continue;
      const k = m[r][i].div(m[i][i]);
      for (let c = i; c <= n; c++) m[r][c] = m[r][c].sub(k.mul(m[i][c]));
    }
  }
  return m.map((r, i) => r[n].div(r[i]));
}

export const verification: Verification = {
  lesson: 'math.complex-analysis.laurent-series',
  notes: {
    p1:
      '正幂部分的系数 2^{−n}、负幂部分（看成 w = 1/z 的幂级数）的系数 2^{−n} 各用系数比外推求收敛半径（radiusByRatio），' +
      'R 是前者，r 是后者的倒数；再核对 |z| = 0.55、0.7、1、1.9 的点上正负两半的部分和都收敛，|z| = 0.45、2.1 和两条边界圆周 |z| = 0.5、2 上的点通项不趋于 0' +
      '（边界上通项的模恒为 1），算出的 r < |z| < R 和这两组点对得上。',
    p2:
      '题给的系数照规律写成 a_{−n} = (−2)^{n−1}（n ≥ 1）、a_n = 3^{−n−1}（n ≥ 0），和题面印出的七项核对。办法一：在圆环 2 < |z| < 3 里 4 个点求级数的和，' +
      '解线性方程拟合分式 (a + bz)/(1 + cz + dz²)，在另外 6 个点核对，取它在 0 处的值 a；办法二：拿 1/(z + 2) + 1/(3 − z) 沿 |z| = 2.3、2.5、2.8 积分求系数 a_{−6}…a_6，和级数的系数一致，再代 0。',
    p3:
      '办法一：在 |z| = 100 上取 360 个方向，直接算四根导线的两种和式之比，360 个比值都在 70.71 附近（相差不到千分之一），取平均；' +
      '办法二：沿 |z| = 2、4 积分求两个和式在 |z| > 1 里的洛朗系数，取头一个不为 0 的项算比值。返回后者，两者相差不到千分之一。',
    p4: '按定义求 ∮_{|z|=1} z³e^{1/z} dz（折线和外推，圆周梯形公式核对），再除以 2πi，不展开 e^{1/z}。',
  },
  compute() {
    // p1：正幂部分 ∑_{n≥0} z^n/2^n，负幂部分 ∑_{n≥1} z^{−n}/2^n = ∑ w^n/2^n（w = 1/z）。
    const Rpos = radiusByRatio((n) => -n * Math.LN2);
    const Rneg = radiusByRatio((n) => -n * Math.LN2);
    if (!Rpos.converged || !Rneg.converged) throw new Error('p1：系数比没有收敛');
    const R = Rpos.value;
    const r = 1 / Rneg.value;
    // 核对：圆环里面的点部分和收敛到同一个值，外面和边界上通项不趋于 0。
    // z^n/2^{|n|} 写成 (z/2)^n 或 (1/(2z))^{|n|}，免得 z^n 和 2^{−|n|} 分开算时溢出成 ∞·0。
    const term = (z: Complex, n: number) => (n >= 0 ? cpowInt(z.scale(0.5), n) : cpowInt(cx(1).div(z.scale(2)), -n));
    const converges = (z: Complex) => {
      const Ns = [1000, 2000, 4000];
      const pos = partialSumsC((n) => term(z, n), Ns, 0);
      const neg = partialSumsC((n) => term(z, -n), Ns, 1);
      const tail = Math.max(term(z, 4000).abs(), term(z, -4000).abs());
      if (!(Number.isFinite(tail)) || tail > 1e-6) return false;
      return pos[2].isClose(pos[1], 1e-10) && neg[2].isClose(neg[1], 1e-10);
    };
    const inside = [cx(0.55), cx(0, 1), Complex.fromPolar(1.9, 2.3), Complex.fromPolar(0.7, -1)];
    const outside = [cx(0.45), Complex.fromPolar(2.1, 0.4), Complex.fromPolar(0.5, 1.1), Complex.fromPolar(2, -2.5)];
    if (!inside.every(converges)) throw new Error('p1：圆环里有点不收敛');
    if (outside.some(converges)) throw new Error('p1：圆环外或边界上有点收敛');
    const inAnnulus = (z: Complex) => z.abs() > r + 1e-9 && z.abs() < R - 1e-9;
    if (!inside.every(inAnnulus) || outside.some(inAnnulus)) throw new Error('p1：算出的 r、R 和部分和的核对对不上');

    // p2：a(n) 是照题面规律写的系数
    const a2 = (n: number) => (n < 0 ? (-2) ** (-n - 1) : 3 ** (-n - 1));
    const printed: [number, number][] = [[-4, -8], [-3, 4], [-2, -2], [-1, 1], [0, 1 / 3], [1, 1 / 9], [2, 1 / 27]];
    for (const [n, v] of printed) if (Math.abs(a2(n) - v) > 1e-15) throw new Error(`p2：第 ${n} 项和题面不符`);
    const sum2 = (z: Complex) => {
      const [p1a, p1b] = partialSumsC((n) => cpowInt(z.scale(1 / 3), n).scale(1 / 3), [1000, 2000], 0);
      const [n1a, n1b] = partialSumsC((n) => cpowInt(cx(-2).div(z), n - 1).div(z), [1000, 2000], 1);
      if (!p1a.isClose(p1b, 1e-12) || !n1a.isClose(n1b, 1e-12)) throw new Error('p2：级数没有收敛');
      return p1b.add(n1b);
    };
    // (a + bz)/(1 + cz + dz²) = S ⇒ a + bz − cSz − dSz² = S
    const pts2 = [Complex.fromPolar(2.5, 0.3), Complex.fromPolar(2.4, 1.7), Complex.fromPolar(2.5, 3), Complex.fromPolar(2.6, -1.2)];
    const [ra, rb, rc, rd] = solveC(pts2.map((z) => {
      const S = sum2(z);
      return [cx(1), z, S.mul(z).neg(), S.mul(z).mul(z).neg(), S];
    }));
    for (let k = 0; k < 6; k++) {
      const z = Complex.fromPolar(2.35 + 0.1 * k, 0.9 * k + 0.1);
      const R = ra.add(rb.mul(z)).div(cx(1).add(rc.mul(z)).add(rd.mul(z).mul(z)));
      if (!R.isClose(sum2(z), 1e-8)) throw new Error('p2：拟合的分式和级数的和对不上');
    }
    const g2 = (z: Complex) => cx(1).div(z.add(2)).add(cx(1).div(cx(3).sub(z)));
    for (let n = -6; n <= 6; n++) if (!laurentCoeff(g2, 0, [2.3, 2.5, 2.8], n).isClose(a2(n), 1e-8)) throw new Error(`p2：a_${n} 对不上`);
    const p2v = g2(cx(0)).re;
    if (Math.abs(ra.re - p2v) > 1e-8 || Math.abs(ra.im) > 1e-8) throw new Error('p2：两种办法不一致');

    // p3
    const wires = [cx(1), cx(0, 1), cx(-1), cx(0, -1)];
    const field = (sign: number[]) => (z: Complex) => wires.reduce((s, c, i) => s.add(cx(sign[i]).div(z.sub(c))), cx(0));
    const adj = field([1, 1, -1, -1]);
    const opp = field([1, -1, 1, -1]);
    const ratios = Array.from({ length: 360 }, (_, k) => {
      const z = Complex.fromPolar(100, (2 * Math.PI * k) / 360);
      return adj(z).abs() / opp(z).abs();
    });
    const direct3 = ratios.reduce((s, x) => s + x, 0) / ratios.length;
    const leading = (f: (z: Complex) => Complex) => {
      for (let n = 1; n <= 6; n++) {
        const c = laurentCoeff(f, 0, [2, 4], -n).abs();
        if (c > 1e-8) return { n, c };
      }
      throw new Error('p3：前六项都是 0');
    };
    const L1 = leading(adj);
    const L2 = leading(opp);
    const p3v = (L1.c * 100 ** -L1.n) / (L2.c * 100 ** -L2.n);
    if (Math.abs(direct3 / p3v - 1) > 1e-3 || ratios.some((x) => Math.abs(x / p3v - 1) > 1e-3)) throw new Error('p3：两种办法不一致');

    // p4
    const p4 = onCircle((z) => cpowInt(z, 3).mul(cexp(cx(1).div(z))), 0, 1);

    if (Math.abs(p4.im) > 1e-10) throw new Error('p4 的结果应是实数');
    return {
      p1: { type: 'tuple', value: [r, R] },
      p2: { type: 'number', value: p2v },
      p3: { type: 'number', value: p3v },
      p4: { type: 'number', value: p4.re },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
