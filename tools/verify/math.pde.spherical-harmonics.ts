// 独立验算 math.pde.spherical-harmonics 的 p1–p4（简单题、中等题）。
// 只按题意和讲解里的定义计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 球谐函数用两套互不相干的办法算，互相核对：
//   一、讲解的定义：罗德里格斯公式的多项式系数 → 求 m 次导 → P_l^m（不带 (−1)^m）→ 乘规范化系数、(−1)^m、e^{imφ}，负的 m 取共轭；
//   二、直角坐标的显式公式 r^l Y_l^m = √((2l+1)/(4π)·(l+m)!(l−m)!) Σ (−(x+iy)/2)^p ((x−iy)/2)^q z^s /(p! q! s!)，p+q+s = l、p−q = m。
// 球面拉普拉斯算子不用角坐标的式子：把球面上的函数沿半径不变地延到空间，在 r = 1 处用直角坐标的六阶中心差分算 Δ。
// 球面上的积分：cosθ 用高斯-勒让德，φ 用等距梯形；另取一组斜着的轴再积一遍。
// 单独运行：npx tsx tools/verify/math.pde.spherical-harmonics.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { gaussLegendreRule, seededRandom } from './math.analysis._numeric.ts';

type C = [number, number];
type V3 = [number, number, number];
type SphereFn = (p: V3) => C;

function check(ok: boolean, what: string): void {
  if (!ok) throw new Error(`核对失败：${what}`);
}

const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const scale = (k: number, a: C): C => [k * a[0], k * a[1]];
const conj = (a: C): C => [a[0], -a[1]];
const abs = (a: C): number => Math.hypot(a[0], a[1]);
const cpow = (a: C, n: number): C => {
  let r: C = [1, 0];
  for (let k = 0; k < n; k++) r = mul(r, a);
  return r;
};
const fact = (n: number): number => {
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
};

// ---------- 球谐函数，办法一：讲解的定义 ----------

/** P_l 的系数（下标是次数）：(x² − 1)^l 求 l 次导，除以 2^l l!。 */
function legendreCoeffs(l: number): number[] {
  let p = [1];
  for (let k = 0; k < l; k++) {
    const q = new Array<number>(p.length + 2).fill(0);
    p.forEach((a, i) => {
      q[i] -= a;
      q[i + 2] += a;
    });
    p = q;
  }
  for (let k = 0; k < l; k++) p = derivative(p);
  return p.map((a) => a / (2 ** l * fact(l)));
}
function derivative(p: number[]): number[] {
  return p.length > 1 ? p.slice(1).map((a, i) => a * (i + 1)) : [0];
}
const evalPoly = (p: number[], x: number): number => p.reduceRight((s, a) => s * x + a, 0);

/** 连带勒让德函数 P_l^m(cosθ)，不带 (−1)^m；sinθ 单独传进来，免得两极附近损失精度。 */
function assocLegendre(l: number, m: number, cosT: number, sinT: number): number {
  let p = legendreCoeffs(l);
  for (let k = 0; k < m; k++) p = derivative(p);
  return sinT ** m * evalPoly(p, cosT);
}

function Y1(l: number, m: number, theta: number, phi: number): C {
  const am = Math.abs(m);
  const N = Math.sqrt(((2 * l + 1) / (4 * Math.PI)) * (fact(l - am) / fact(l + am)));
  const v = (-1) ** am * N * assocLegendre(l, am, Math.cos(theta), Math.sin(theta));
  const plus: C = [v * Math.cos(am * phi), v * Math.sin(am * phi)];
  return m >= 0 ? plus : scale((-1) ** am, conj(plus));
}

// ---------- 球谐函数，办法二：直角坐标的显式公式 ----------

/** r^l Y_l^m 在点 (x, y, z) 的值。 */
function solid(l: number, m: number, p: V3): C {
  const a: C = [-p[0] / 2, -p[1] / 2];
  const b: C = [p[0] / 2, -p[1] / 2];
  let s: C = [0, 0];
  for (let i = 0; i <= l; i++) {
    const j = i - m;
    const k = l - i - j;
    if (j < 0 || k < 0) continue;
    s = add(s, scale(p[2] ** k / (fact(i) * fact(j) * fact(k)), mul(cpow(a, i), cpow(b, j))));
  }
  return scale(Math.sqrt(((2 * l + 1) / (4 * Math.PI)) * fact(l + m) * fact(l - m)), s);
}
const onSphere = (theta: number, phi: number): V3 => [Math.sin(theta) * Math.cos(phi), Math.sin(theta) * Math.sin(phi), Math.cos(theta)];
const unit = (p: V3): V3 => {
  const r = Math.hypot(p[0], p[1], p[2]);
  return [p[0] / r, p[1] / r, p[2] / r];
};
const Y: (l: number, m: number) => SphereFn = (l, m) => (p) => solid(l, m, unit(p));

// ---------- 球面上的积分 ----------

const RULE = gaussLegendreRule(40);
const NPHI = 96;

/** 单位球面上的积分。frame 是一组正交的轴（极轴、起始轴、第三轴），默认直角坐标轴。 */
function sphereIntegral(f: SphereFn, frame: [V3, V3, V3] = [[0, 0, 1], [1, 0, 0], [0, 1, 0]]): C {
  const [e3, e1, e2] = frame;
  let s: C = [0, 0];
  RULE.nodes.forEach((mu, i) => {
    const st = Math.sqrt(1 - mu * mu);
    for (let k = 0; k < NPHI; k++) {
      const a = (2 * Math.PI * (k + 0.5)) / NPHI;
      const d = [0, 1, 2].map((t) => mu * e3[t] + st * (Math.cos(a) * e1[t] + Math.sin(a) * e2[t])) as V3;
      s = add(s, scale((RULE.weights[i] * 2 * Math.PI) / NPHI, f(d)));
    }
  });
  return s;
}
const TILTED: [V3, V3, V3] = (() => {
  const n = unit([0.37, -0.52, 0.77]);
  const h: V3 = [1, 0, 0];
  const c1 = unit([n[1] * h[2] - n[2] * h[1], n[2] * h[0] - n[0] * h[2], n[0] * h[1] - n[1] * h[0]]);
  const c2: V3 = [n[1] * c1[2] - n[2] * c1[1], n[2] * c1[0] - n[0] * c1[2], n[0] * c1[1] - n[1] * c1[0]];
  return [n, c1, c2];
})();

// ---------- 球面拉普拉斯算子：沿半径不变地延拓，在 r = 1 处做直角坐标的差分 ----------

function sphereLaplacian(f: SphereFn, p: V3, h = 0.02): C {
  const g = (x: number, y: number, z: number): C => f(unit([x, y, z]));
  const w = [1 / 90, -3 / 20, 3 / 2, -49 / 18, 3 / 2, -3 / 20, 1 / 90]; // 六阶中心差分
  let s: C = [0, 0];
  for (let axis = 0; axis < 3; axis++) {
    for (let k = -3; k <= 3; k++) {
      const q: V3 = [p[0], p[1], p[2]];
      q[axis] += k * h;
      s = add(s, scale(w[k + 3] / (h * h), g(q[0], q[1], q[2])));
    }
  }
  return s;
}

// ---------- p3 的另一种办法：多项式的拉普拉斯算子（系数用「x^a y^b z^c」作键） ----------

type Poly = Map<string, number>;
const key = (a: number, b: number, c: number): string => `${a},${b},${c}`;
function polyLap(p: Poly): Poly {
  const out: Poly = new Map();
  const put = (k: string, v: number): void => {
    out.set(k, (out.get(k) ?? 0) + v);
  };
  for (const [k, v] of p) {
    const [a, b, c] = k.split(',').map(Number);
    if (a >= 2) put(key(a - 2, b, c), v * a * (a - 1));
    if (b >= 2) put(key(a, b - 2, c), v * b * (b - 1));
    if (c >= 2) put(key(a, b, c - 2), v * c * (c - 1));
  }
  return out;
}
function polyMulR2(p: Poly): Poly {
  const out: Poly = new Map();
  const put = (k: string, v: number): void => {
    out.set(k, (out.get(k) ?? 0) + v);
  };
  for (const [k, v] of p) {
    const [a, b, c] = k.split(',').map(Number);
    put(key(a + 2, b, c), v);
    put(key(a, b + 2, c), v);
    put(key(a, b, c + 2), v);
  }
  return out;
}
const polyScale = (k: number, p: Poly): Poly => new Map([...p].map(([n, v]) => [n, k * v]));
function polySub(p: Poly, q: Poly): Poly {
  const out: Poly = new Map(p);
  for (const [k, v] of q) out.set(k, (out.get(k) ?? 0) - v);
  return out;
}
const polyEval = (p: Poly, v: V3): number => {
  let s = 0;
  for (const [k, c] of p) {
    const [a, b, d] = k.split(',').map(Number);
    s += c * v[0] ** a * v[1] ** b * v[2] ** d;
  }
  return s;
};
const polyMax = (p: Poly): number => Math.max(0, ...[...p.values()].map(Math.abs));

export const verification: Verification = {
  lesson: 'math.pde.spherical-harmonics',
  notes: {
    p1:
      '（1）办法一：讲解的定义（罗德里格斯公式）算 Y_2^0，在 0° 到 90° 的北纬上二分求零点；办法二：直角坐标的显式公式算 r²Y_2^0，沿经线每 0.001° 找绝对值最小的地方，两者相差 < 0.001°；再核对这一圈上 72 个经度都是零。' +
      '（2）北纬 34° 处，两套办法各算五个 |Y_2^m|，相差 < 10⁻¹²，最大的是 m = ±1；把纬度换成 33.5°、34.5° 也一样。另核对解答里的 0.020、0.358、0.265，十八分之一，往北约 140 千米；忘了换成余纬时的 54.7；震中（南纬 38.1°）离南半球那条纬线约三度，那里 |Y_2^0| 约是 |Y_2^1| 的八分之一。',
    p2:
      'A：球面上随机 500 个点，|conj(Y_5^{-3}) + Y_5^3| < 10⁻¹²，而 |Y_5^3| 最大约 0.43（不是空话）（对）。' +
      'B 反例：θ = π/4、φ = π/2 处 Y_2^1 + Y_2^{-1} 的虚部约 −0.77，实部 0（错）。' +
      'C：|Y_3^2 + iY_4^2|² 在球面上积分，两组轴各积一遍，都是 2（对）；另把 i 换成 1、−1、e^{0.7i} 也都是 2。' +
      'D：沿半径不变地延拓，随机 60 个点用六阶差分算 Δ_S，和 −12 倍相差 < 10⁻⁶（对）；对照：同一办法对 Y_2^1 + Y_3^1 不是任何常数倍。' +
      'E 反例：x² + y² − z² 在球面上的平均值是 1/3 ≠ 0，而 l = 2 的五个函数平均都是 0；投影到五个 Y_2^m 以后，剩下的平方积分是 4π/9 ≠ 0（错）。',
    p3:
      'c_20 = ∬ x²y²·conj(Y_2^0) dS，直角坐标轴、斜轴各积一遍；另用代数：x²y² = h₄ + r²h₂ + r⁴h₀，由 Δ(r²h₂) = 14h₂、Δ(r⁴h₀) = 20r²h₀ 解出 h₂、h₀（核对 h₄、h₂ 调和），再由 h₂ = Σ c_2m r²Y_2^m 在球面上和 Y_2^0 积分得 c_20；三种相差 < 10⁻¹³。',
    p4:
      '一、把初值的系数 c_lm（l ≤ 4，数值积分）各乘 e^{−l(l+1)t}，在北极求和；二、绕 z 轴平均后只剩 θ：ū(θ, 0) = sin²θ + cosθ，北极的值等于 ū(0, t)，用 μ = cosθ 的守恒形式有限体积 + 克兰克-尼科尔森，网格 N = 200、400、800（步数 4N），后两个理查森外推；' +
      '三、写出的闭式解 2/3 + ze^{−2t} + (1/3 − z² + 2xy)e^{−6t} 在随机点用差分核对 u_t = Δ_S u、t = 0 时等于初值。一、三相差 < 10⁻¹²，一、二相差 < 10⁻⁶。',
  },
  compute() {
    const rand = seededRandom(20261125);
    const randomPoint = (): V3 => {
      for (;;) {
        const p: V3 = [rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1];
        const r = Math.hypot(...p);
        if (r > 0.1 && r < 1) return unit(p);
      }
    };

    // 两套办法互相核对（l ≤ 5，全部 m）
    for (let l = 0; l <= 5; l++) {
      for (let m = -l; m <= l; m++) {
        for (let k = 0; k < 20; k++) {
          const th = Math.PI * rand();
          const ph = 2 * Math.PI * rand();
          const d = add(Y1(l, m, th, ph), scale(-1, solid(l, m, onSphere(th, ph))));
          check(abs(d) < 1e-12, `Y_${l}^${m} 两套办法不一致`);
        }
      }
    }

    // ---------------- p1 ----------------
    const deg = Math.PI / 180;
    // （1）办法一：定义，二分。南北对称，只看北半球
    let loLat = 0;
    let hiLat = 90;
    for (let k = 0; k < 60; k++) {
      const mid = (loLat + hiLat) / 2;
      if (Y1(2, 0, (90 - mid) * deg, 0.3)[0] < 0) loLat = mid;
      else hiLat = mid;
    }
    const latA = loLat;
    // 办法二：直角坐标的显式公式，沿一条经线逐点找
    let latB = 0;
    let least = Infinity;
    let signChanges = 0;
    let prevSign = Math.sign(solid(2, 0, onSphere(90 * deg, 1.1))[0]);
    for (let k = 0; k <= 90_000; k++) {
      const v = solid(2, 0, onSphere((90 - k / 1000) * deg, 1.1))[0];
      if (Math.abs(v) < least) {
        least = Math.abs(v);
        latB = k / 1000;
      }
      if (Math.sign(v) !== prevSign) signChanges += 1;
      prevSign = Math.sign(v);
    }
    check(signChanges === 1, 'p1 北半球只有一圈');
    check(Math.abs(latA - latB) < 1e-3, `p1 两种办法 ${latA}、${latB}`);
    for (let k = 0; k < 72; k++) check(abs(solid(2, 0, onSphere((90 - latA) * deg, k * 5 * deg))) < 1e-12, 'p1 整圈都是零');
    // （2）洛杉矶处五份的大小
    let kBest = -1;
    for (const lat of [33.5, 34.5, 34]) {
      const th = (90 - lat) * deg;
      const ph = -118.4 * deg;
      const size = [-2, -1, 0, 1, 2].map((m) => {
        const v = abs(Y1(2, m, th, ph));
        check(Math.abs(v - abs(solid(2, m, onSphere(th, ph)))) < 1e-12, 'p1 两套办法的 |Y_2^m|');
        return v;
      });
      check(Math.abs(size[1] - size[3]) < 1e-14 && Math.abs(size[0] - size[4]) < 1e-14, 'p1 正负 m 一样大');
      kBest = size[3] > size[4] && size[3] > size[2] ? 1 : 2;
      check(kBest === 1, `p1 北纬 ${lat} 处最大的不是 ±1`);
      if (lat === 34) {
        check(Math.abs(size[2] - 0.02) < 5e-4 && Math.abs(size[3] - 0.358) < 5e-4 && Math.abs(size[4] - 0.265) < 6e-4, 'p1 解答里的数');
        check(Math.round(size[3] / size[2]) === 18, 'p1 十八分之一');
      }
    }
    check(Math.abs((latA - 34) * 111.2 - 140) < 2, 'p1 往北的路程');
    check(Math.abs(90 - latA - 54.7) < 0.05, 'p1 忘了换成余纬');
    const quake = [0, 1].map((m) => abs(solid(2, m, onSphere((90 + 38.143) * deg, -73.4 * deg))));
    check(Math.round(quake[1] / quake[0]) === 8 && Math.abs(38.143 - latA - 3) < 0.2, `p1 震中处 ${quake}`);
    const p1 = [latA, kBest];

    // ---------------- p2 ----------------
    // A
    let maxA = 0;
    let maxY53 = 0;
    for (let k = 0; k < 500; k++) {
      const p = randomPoint();
      maxA = Math.max(maxA, abs(add(conj(Y(5, -3)(p)), Y(5, 3)(p))));
      maxY53 = Math.max(maxY53, abs(Y(5, 3)(p)));
    }
    check(maxY53 > 0.3, 'p2 A 不是空话');
    const A = maxA < 1e-12;
    // B
    const pB = onSphere(Math.PI / 4, Math.PI / 2);
    const vB = add(Y(2, 1)(pB), Y(2, -1)(pB));
    const B = Math.abs(vB[1]) < 1e-12;
    // C
    const cInt = (k: C): number[] =>
      [undefined, TILTED].map((fr) => {
        const f: SphereFn = (p) => {
          const v = add(Y(3, 2)(p), mul(k, Y(4, 2)(p)));
          return [abs(v) ** 2, 0];
        };
        return sphereIntegral(f, fr)[0];
      });
    const cVals = cInt([0, 1]);
    for (const k of [
      [1, 0],
      [-1, 0],
      [Math.cos(0.7), Math.sin(0.7)],
    ] as C[]) {
      for (const v of cInt(k)) check(Math.abs(v - 2) < 1e-12, 'p2 C 换相位');
    }
    const Cc = cVals.every((v) => Math.abs(v - 2) < 1e-12);
    // D
    const fD: SphereFn = (p) => add(Y(3, 2)(p), scale(2, Y(3, -1)(p)));
    let resD = 0;
    let sizeD = 0;
    for (let k = 0; k < 60; k++) {
      const p = randomPoint();
      resD = Math.max(resD, abs(add(sphereLaplacian(fD, p), scale(12, fD(p)))));
      sizeD = Math.max(sizeD, abs(fD(p)));
    }
    check(sizeD > 0.3, 'p2 D 不是空话');
    const D = resD < 1e-6;
    const fMix: SphereFn = (p) => add(Y(2, 1)(p), Y(3, 1)(p));
    const ratios = Array.from({ length: 6 }, () => {
      const p = randomPoint();
      const L = sphereLaplacian(fMix, p);
      const v = fMix(p);
      return (L[0] * v[0] + L[1] * v[1]) / abs(v) ** 2;
    });
    check(Math.max(...ratios) - Math.min(...ratios) > 0.5, 'p2 D 的对照');
    // E
    const fE: SphereFn = (p) => [p[0] ** 2 + p[1] ** 2 - p[2] ** 2, 0];
    const meanE = sphereIntegral(fE)[0] / (4 * Math.PI);
    const coefE: C[] = [];
    for (let m = -2; m <= 2; m++) {
      const mean2 = sphereIntegral(Y(2, m), TILTED);
      check(abs(mean2) < 1e-13, 'p2 E：Y_2^m 的平均是 0');
      coefE.push(sphereIntegral((p) => mul(fE(p), conj(Y(2, m)(p)))));
    }
    const restE = sphereIntegral((p) => {
      let v: C = fE(p);
      for (let m = -2; m <= 2; m++) v = add(v, scale(-1, mul(coefE[m + 2], Y(2, m)(p))));
      return [abs(v) ** 2, 0];
    })[0];
    check(Math.abs(restE - (4 * Math.PI) / 9) < 1e-12, 'p2 E 剩余');
    const E = Math.abs(meanE) < 1e-9 && restE < 1e-9;

    const p2: number[] = [];
    [A, B, Cc, D, E].forEach((ok, i) => {
      if (ok) p2.push(i + 1);
    });

    // ---------------- p3 ----------------
    const f3: SphereFn = (p) => [p[0] ** 2 * p[1] ** 2, 0];
    const c20 = [undefined, TILTED].map((fr) => sphereIntegral((p) => mul(f3(p), conj(Y(2, 0)(p))), fr));
    for (const c of c20) check(Math.abs(c[1]) < 1e-15, 'p3 虚部');
    // 代数分解：q = x²y²，Δq = 14h₂ + 20r²h₀，Δ²q = 20·6·h₀
    const q: Poly = new Map([[key(2, 2, 0), 1]]);
    const lap1 = polyLap(q);
    const lap2 = polyLap(lap1);
    const h0 = (lap2.get(key(0, 0, 0)) ?? 0) / 120;
    const r2: Poly = new Map([
      [key(2, 0, 0), 1],
      [key(0, 2, 0), 1],
      [key(0, 0, 2), 1],
    ]);
    const h2 = polyScale(1 / 14, polySub(lap1, polyScale(20 * h0, r2)));
    const h4 = polySub(polySub(q, polyMulR2(h2)), polyScale(h0, polyMulR2(r2)));
    check(polyMax(polyLap(h2)) < 1e-14 && polyMax(polyLap(h4)) < 1e-13, 'p3 h₂、h₄ 调和');
    const alg = sphereIntegral((p) => mul([polyEval(h2, p), 0], conj(Y(2, 0)(p))), TILTED)[0];
    const c20h4 = sphereIntegral((p) => mul([polyEval(h4, p), 0], conj(Y(2, 0)(p))), TILTED)[0];
    check(Math.abs(c20h4) < 1e-14, 'p3 h₄ 和 Y_2^0 正交');
    check(Math.abs(alg - c20[0][0]) < 1e-13 && Math.abs(c20[1][0] - c20[0][0]) < 1e-13, 'p3 三种办法');
    const p3 = c20[0][0];

    // ---------------- p4 ----------------
    const f4: SphereFn = (p) => [(p[0] + p[1]) ** 2 + p[2], 0];
    const t4 = 0.5 * Math.LN2;
    // 一、系数乘 e^{−l(l+1)t}
    const north: V3 = [0, 0, 1];
    let s4: C = [0, 0];
    let high = 0;
    for (let l = 0; l <= 4; l++) {
      for (let m = -l; m <= l; m++) {
        const c = sphereIntegral((p) => mul(f4(p), conj(Y(l, m)(p))));
        if (l >= 3) high = Math.max(high, abs(c));
        s4 = add(s4, scale(Math.exp(-l * (l + 1) * t4), mul(c, Y(l, m)(north))));
      }
    }
    check(high < 1e-12, 'p4 l ≥ 3 的系数是 0');
    check(Math.abs(s4[1]) < 1e-12, 'p4 虚部');
    // 二、绕 z 轴平均的一维问题：ū_t = ((1 − μ²) ū_μ)_μ，μ = cosθ ∈ [−1, 1]，有限体积 + 克兰克-尼科尔森
    const fv = (N: number): number => {
      const h = 2 / N;
      const mu = (i: number): number => -1 + (i + 0.5) * h;
      let u = Array.from({ length: N }, (_, i) => {
        // 单元平均用三点高斯
        const g = Math.sqrt(0.6);
        const f = (x: number): number => 1 - x * x + x;
        return (5 * f(mu(i) - (g * h) / 2) + 8 * f(mu(i)) + 5 * f(mu(i) + (g * h) / 2)) / 18;
      });
      const steps = 4 * N;
      const dt = t4 / steps;
      const k = Array.from({ length: N + 1 }, (_, i) => {
        const x = -1 + i * h;
        return (1 - x * x) / (h * h);
      });
      for (let n = 0; n < steps; n++) {
        const a: number[] = [];
        const b: number[] = [];
        const c: number[] = [];
        const d: number[] = [];
        for (let i = 0; i < N; i++) {
          const L = k[i];
          const R = k[i + 1];
          const lap = (i + 1 < N ? R * (u[i + 1] - u[i]) : 0) - (i > 0 ? L * (u[i] - u[i - 1]) : 0);
          a.push((-dt / 2) * L);
          b.push(1 + (dt / 2) * (L + R));
          c.push((-dt / 2) * R);
          d.push(u[i] + (dt / 2) * lap);
        }
        // 追赶法（两端 k = 0，不用边界条件）
        for (let i = 1; i < N; i++) {
          const w = a[i] / b[i - 1];
          b[i] -= w * c[i - 1];
          d[i] -= w * d[i - 1];
        }
        const v = new Array<number>(N);
        v[N - 1] = d[N - 1] / b[N - 1];
        for (let i = N - 2; i >= 0; i--) v[i] = (d[i] - c[i] * v[i + 1]) / b[i];
        u = v;
      }
      // 由靠近 μ = 1 的单元平均外推到端点（解是 μ 的多项式，四个单元平均定一个三次多项式）
      const M = 4;
      const rows = Array.from({ length: M }, (_, j) => {
        const i = N - 1 - j;
        const lo = 1 - (j + 1) * h;
        const hi = 1 - j * h;
        // 以 s = 1 − μ 为变量，单元 [1 − hi, 1 − lo] 上 s^p 的平均
        const sLo = 1 - hi;
        const sHi = 1 - lo;
        return { row: Array.from({ length: M }, (_, p) => (sHi ** (p + 1) - sLo ** (p + 1)) / ((p + 1) * (sHi - sLo))), val: u[i] };
      });
      const Am = rows.map((r) => [...r.row, r.val]);
      for (let i = 0; i < M; i++) {
        for (let j = i + 1; j < M; j++) {
          const w = Am[j][i] / Am[i][i];
          for (let c2 = i; c2 <= M; c2++) Am[j][c2] -= w * Am[i][c2];
        }
      }
      const coef = new Array<number>(M);
      for (let i = M - 1; i >= 0; i--) {
        let s = Am[i][M];
        for (let j = i + 1; j < M; j++) s -= Am[i][j] * coef[j];
        coef[i] = s / Am[i][i];
      }
      return coef[0];
    };
    const seq = [200, 400, 800].map(fv);
    const rich = (4 * seq[2] - seq[1]) / 3;
    // 三、闭式解的残差
    const u4 = (p: V3, t: number): number => 2 / 3 + p[2] * Math.exp(-2 * t) + (1 / 3 - p[2] ** 2 + 2 * p[0] * p[1]) * Math.exp(-6 * t);
    let res4 = 0;
    for (let k = 0; k < 30; k++) {
      const p = randomPoint();
      const t = rand();
      const h = 1e-4;
      const ut = (-u4(p, t + 2 * h) + 8 * u4(p, t + h) - 8 * u4(p, t - h) + u4(p, t - 2 * h)) / (12 * h);
      const L = sphereLaplacian((r) => [u4(r, t), 0], p);
      res4 = Math.max(res4, Math.abs(ut - L[0]));
      check(Math.abs(u4(p, 0) - f4(p)[0]) < 1e-13, 'p4 闭式解的初值');
    }
    check(res4 < 1e-6, `p4 闭式解残差 ${res4}`);
    const p4 = s4[0];
    check(Math.abs(u4(north, t4) - p4) < 1e-12, 'p4 一、三');
    check(Math.abs(rich - p4) < 1e-6, `p4 一、二：${rich}、${p4}`);

    console.log(
      `  （核对：p1 两种办法 ${latA.toFixed(6)}、${latB.toFixed(3)}；p2 A 最大差 ${maxA.toExponential(1)}（|Y_5^3| 最大 ${maxY53.toPrecision(3)}），B 虚部 ${vB[1].toPrecision(4)}，` +
        `C ${cVals.map((v) => v.toPrecision(13)).join('、')}，D 残差 ${resD.toExponential(1)}，E 平均 ${meanE.toPrecision(8)}、剩余 ${restE.toPrecision(8)}；` +
        `p3 数值 ${c20.map((c) => c[0].toPrecision(12)).join('、')}、代数 ${alg.toPrecision(12)}；p4 系数 ${s4[0].toPrecision(12)}、一维差分 ${seq.map((v) => v.toPrecision(9)).join('、')} → ${rich.toPrecision(10)}）`,
    );

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
