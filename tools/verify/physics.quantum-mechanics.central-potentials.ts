// 独立验算 physics.quantum-mechanics.central-potentials 的 p1–p4（简单题、中等题）。
// 不用讲解里的现成结论：
// p1 不认球谐函数，直接拿 ψ(x,y,z) 做三维差分、绕 z 轴转、随便转动以后数线性无关的个数；
// p2、p3 的径向方程用打靶法解；p4 的「又窄又深的谷」真的解一遍径向方程，和题里的近似对照。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.central-potentials.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Complex = [number, number];
type Point = [number, number, number];
type Field = (p: Point) => Complex;

const mul = (a: Complex, b: Complex): Complex => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const abs2 = (a: Complex): number => a[0] * a[0] + a[1] * a[1];

/** 先绕 z 转 α，再绕 x 转 β，再绕 z 转 γ。 */
function rotate(p: Point, alpha: number, beta: number, gamma: number): Point {
  const aboutZ = ([x, y, z]: Point, t: number): Point => [x * Math.cos(t) - y * Math.sin(t), x * Math.sin(t) + y * Math.cos(t), z];
  const [x, y, z] = aboutZ(p, alpha);
  return aboutZ([x, y * Math.cos(beta) - z * Math.sin(beta), y * Math.sin(beta) + z * Math.cos(beta)], gamma);
}

/** 复矩阵的秩（列主元消去）。 */
function rank(rows: Complex[][]): number {
  const m = rows.map((r) => r.map((c) => [...c] as Complex));
  let r = 0;
  for (let c = 0; c < m[0]!.length && r < m.length; c++) {
    let best = r;
    for (let i = r; i < m.length; i++) if (abs2(m[i]![c]!) > abs2(m[best]![c]!)) best = i;
    if (abs2(m[best]![c]!) < 1e-16) continue;
    [m[r], m[best]] = [m[best]!, m[r]!];
    const pivot = m[r]![c]!;
    const inv: Complex = [pivot[0] / abs2(pivot), -pivot[1] / abs2(pivot)];
    for (let i = r + 1; i < m.length; i++) {
      const f = mul(m[i]![c]!, inv);
      for (let j = c; j < m[0]!.length; j++) {
        const s = mul(f, m[r]![j]!);
        m[i]![j] = [m[i]![j]![0] - s[0], m[i]![j]![1] - s[1]];
      }
    }
    r++;
  }
  return r;
}

/** 只留方向：把 f 在单位球面上的值沿半径延伸，差分算 r²∇²，除以自己就是 −l(l+1)。 */
function angularEigenvalue(f: Field, p: Point): number {
  const g: Field = (q) => {
    const r = Math.hypot(...q);
    return f([q[0] / r, q[1] / r, q[2] / r]);
  };
  const h = 1e-3;
  const lap: Complex = [0, 0];
  for (let axis = 0; axis < 3; axis++) {
    for (const [d, w] of [[-h, 1], [0, -2], [h, 1]] as const) {
      const q = [...p] as Point;
      q[axis]! += d;
      const v = g(q);
      lap[0] += (w * v[0]) / (h * h);
      lap[1] += (w * v[1]) / (h * h);
    }
  }
  const v = g(p);
  const r2 = p[0] ** 2 + p[1] ** 2 + p[2] ** 2;
  const ratio = mul(lap, [v[0] / abs2(v), -v[1] / abs2(v)]);
  check(Math.abs(ratio[1]) < 1e-4, 'p1：角向的本征值是实数');
  return -ratio[0] * r2;
}

/** ħ²/2μ = 1：u″ = [V + l(l+1)/r² − E]u，从 r = h 起用 RK4 往外积到 R。返回格点上的 u 和零点个数。 */
function radial(V: (r: number) => number, l: number, E: number, R: number, steps: number): { u: number[]; nodes: number } {
  const h = R / steps;
  const q = (r: number) => V(r) + (l * (l + 1)) / (r * r) - E;
  let y = h ** (l + 1);
  let v = (l + 1) * h ** l;
  const u = [0, y];
  let nodes = 0;
  for (let i = 1; i < steps; i++) {
    const r = i * h;
    const [y1, v1] = [v, q(r) * y];
    const [y2, v2] = [v + (h / 2) * v1, q(r + h / 2) * (y + (h / 2) * y1)];
    const [y3, v3] = [v + (h / 2) * v2, q(r + h / 2) * (y + (h / 2) * y2)];
    const [y4, v4] = [v + h * v3, q(r + h) * (y + h * y3)];
    const next = y + (h / 6) * (y1 + 2 * y2 + 2 * y3 + y4);
    v += (h / 6) * (v1 + 2 * v2 + 2 * v3 + v4);
    if (next * y < 0) nodes++;
    y = next;
    u.push(y);
  }
  return { u, nodes };
}

/** 第 n 个（n 从 1 起）让 u(R) = 0 的能量。 */
function level(V: (r: number) => number, l: number, n: number, R: number, steps: number, from: number, to: number): number {
  let [lo, hi] = [from, to];
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (radial(V, l, mid, R, steps).nodes < n) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

const trapezoid = (f: number[], h: number): number => f.reduce((s, x, i) => s + (i === 0 || i === f.length - 1 ? x / 2 : x), 0) * h;

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.central-potentials',
  notes: {
    p1: '角向的三维差分在 4 个点上都给出 l(l+1) = 6；绕 z 轴转 0.7 弧度，相位变 0.7，m = 1；随机转 12 次，这些波函数在 20 个点上的值的秩是 5。f(r) 取库仑势 n = 3、谐振子、有墙的球和随便一个 1/(1 + r⁴)，三个数都一样。常见错：m = 0 或 l = 1（只看 x + iy）判错。下界取得到：打靶数出这三个势里同一级的状态共有 9、6、5 个，有墙的球正好是 5。',
    p2: 'A Y₂¹ 转 30° 只差一个常相位（对）；B 半径减半，P 变为 1/8、1/32、1/128，l = 0、1、2（错）；C V = −60e^{−r²} 时 l = 1 有 E < 0 的束缚态（错）；D 同一个势里 l = 0 的两个束缚态，∫R₁R₂dr 不是 0，∫R₁R₂r²dr 是 0（错）；E 组合的方程照样满足（l 相同），|角向|² 绕一圈在 0 和最大值之间变，能量只有一个所以不随时间变（对）。',
    p3: '打靶法求 a = 1 的基态能量，按 1/a² 缩放，三分法求最低点得 2.3586。常见错：表面积写成 πa² 得 3.34，基态能量漏掉 π² 得 1.33，两项的系数差一倍得 2.80 或 1.98，都判错。',
    p4: '近似式直接算得 0.11745；另把 V 取成又窄又深的谐振谷解径向方程，两级之差和近似式相差千分之一以内。常见错：离心项的差写成 l(l+1) 之差的一半得 0.0830、ħ 写成 h 得 0.738、质量用一个碳原子得 0.0862、用两个原子质量之和得 0.0586，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const points: Point[] = [[0.6, 0.3, 0.8], [-0.4, 0.9, -0.5], [1.1, -0.2, 0.4], [-0.7, -0.8, 1.2]];
    const probes: Point[] = Array.from({ length: 20 }, (_, i) => [Math.sin(3 * i + 1), Math.cos(5 * i + 2), Math.sin(7 * i + 3)]);
    /** ψ = z(x + iy)f(r) 的 l、m，和随便转动以后线性无关的个数。 */
    const readOff = (f: (r: number) => number): number[] => {
      const psi: Field = ([x, y, z]) => {
        const s = z * f(Math.hypot(x, y, z));
        return [s * x, s * y];
      };
      const eigen = points.map((p) => angularEigenvalue(psi, p));
      for (const e of eigen) agree(e, eigen[0]!, 'p1：角向的本征值处处一样', 1e-4);
      const l = Math.round((-1 + Math.sqrt(1 + 4 * eigen[0]!)) / 2);
      agree(l * (l + 1), eigen[0]!, 'p1：l(l+1)', 1e-4);
      const angle = 0.7;
      const phases = points.map((p) => {
        const [a, c] = [psi(p), psi(rotate(p, angle, 0, 0))];
        const ratio = mul(c, [a[0] / abs2(a), -a[1] / abs2(a)]);
        return Math.atan2(ratio[1], ratio[0]) / angle;
      });
      const m = Math.round(phases[0]!);
      for (const x of phases) agree(x, m, 'p1：绕 z 轴转的相位', 1e-9);
      const turned = Array.from({ length: 12 }, (_, i) => probes.map((p) => psi(rotate(p, 1.3 * i + 0.2, 0.9 * i + 0.5, 2.1 * i + 0.4))));
      return [l, m, rank(turned)];
    };
    const wall = 2; // 有墙的球的半径，上面的点都在里面
    const kBall = 5.763459196895 / wall;
    const p1 = readOff((r) => Math.exp(-r / 3)); // 库仑势 n = 3
    const others: ((r: number) => number)[] = [
      (r) => Math.exp((-r * r) / 2), // 各向同性谐振子
      (r) => (((3 / (kBall * r) ** 3 - 1 / (kBall * r)) * Math.sin(kBall * r) - (3 / (kBall * r) ** 2) * Math.cos(kBall * r)) / r ** 2), // 球里 l = 2 的最低一级
      (r) => 1 / (1 + r ** 4), // 随便一个
    ];
    for (const f of others) check(readOff(f).every((x, i) => x === p1[i]), 'p1：换了 f(r)，三个数不变');
    // 同一级里一共有几个状态：能量 E 上下各退一点，看每个 l 的零点个数差几（ħ²/2μ = 1）
    const count = (V: (r: number) => number, E: number, d: number, R: number, steps: number): number => {
      let total = 0;
      for (let q = 0; q <= 8; q++) total += (2 * q + 1) * (radial(V, q, E + d, R, steps).nodes - radial(V, q, E - d, R, steps).nodes);
      return total;
    };
    const totals = [
      count((r) => -2 / r, -1 / 9, 3e-3, 60, 12000), // n = 3：9 个
      count((r) => r * r, 7, 0.05, 6, 6000), // 6 个
      count(() => 0, kBall * kBall, 0.05, wall, 4000), // 只有 l = 2 的 5 个
    ];
    check(totals[0] === 9 && totals[1] === 6, 'p1：库仑势 9 个，谐振子 6 个，都不少于下界');
    check(Math.min(...totals) === p1[2], 'p1：下界在有墙的球里取得到，不能再提高');

    // ---------- p2 ----------
    const y1: Field = ([x, y, z]) => [-x * z, -y * z]; // Y_2^{±1}，略去共同的常数，单位球面上
    const y2: Field = ([x, y, z]) => [x * z, -y * z];
    const optA = (() => {
      const ratios = points.map((p) => {
        const [a, c] = [y1(p), y1(rotate(p, -Math.PI / 6, 0, 0))];
        return mul(c, [a[0] / abs2(a), -a[1] / abs2(a)]);
      });
      return ratios.every((q) => Math.abs(abs2(q) - 1) < 1e-12 && Math.hypot(q[0] - ratios[0]![0], q[1] - ratios[0]![1]) < 1e-12);
    })();
    const well = (r: number) => -60 * Math.exp(-r * r);
    const [R, steps] = [6, 6000];
    const h = R / steps;
    const shrink = [0, 1, 2].map((q) => {
      const E = level(well, q, 1, R, steps, -60, 0);
      const dens = radial(well, q, E, R, steps).u.map((x) => x * x);
      return trapezoid(dens.slice(0, 41), h) / trapezoid(dens.slice(0, 21), h);
    });
    shrink.forEach((x, q) => agree(x, 2 ** (2 * q + 3), 'p2 B：半径减半', 2e-2));
    const optB = shrink.every((x) => Math.abs(x - 8) < 0.5);
    const optC = level(well, 1, 1, R, steps, -60, 0) > -1e-3;
    const [E1, E2] = [level(well, 0, 1, R, steps, -60, 0), level(well, 0, 2, R, steps, -60, 0)];
    check(E1 < E2 && E2 < -1, 'p2 D：l = 0 有两个束缚态');
    const cut = Math.round(3 / h); // 打靶在远处会带上一点飞涨的解，只积到波函数已经很小的地方
    const states = [E1, E2].map((E) => {
      const s = radial(well, 0, E, R, steps).u.slice(0, cut);
      const n = Math.sqrt(trapezoid(s.map((x) => x * x), h));
      return s.map((x) => x / n);
    });
    const product = states[0]!.map((x, i) => x * states[1]![i]!);
    // R₁R₂ = u₁u₂/r²；r = 0 处用第一个格点的值
    const overlapR = trapezoid(product.map((x, i) => (i === 0 ? product[1]! / (h * h) : x / (i * h) ** 2)), h);
    const overlapU = trapezoid(product, h);
    check(Math.abs(overlapU) < 1e-3, 'p2 D：带着 r² 的积分是 0，算法分得开');
    const optD = Math.abs(overlapR) < 1e-2;
    const optE = (() => {
      const sum: Field = (p) => {
        const [a, c] = [y1(p), y2(p)];
        return [(a[0] + c[0]) / Math.SQRT2, (a[1] + c[1]) / Math.SQRT2];
      };
      const satisfies = points.every((p) => Math.abs(angularEigenvalue((q) => sum(q), p) - 6) < 1e-3);
      const ring = Array.from({ length: 72 }, (_, i) => abs2(sum([Math.cos((i * Math.PI) / 36) * 0.6, Math.sin((i * Math.PI) / 36) * 0.6, 0.8])));
      return satisfies && Math.max(...ring) - Math.min(...ring) > 0.1;
    })();
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（eV、nm）----------
    const unit = level(() => 0, 0, 1, 1, 2000, 0.1, 30); // a = 1、ħ²/2μ = 1
    const total = (a: number, sigma = 9.67e-4 * 4 * Math.PI, k = 0.0381 * unit) => k / (a * a) + sigma * a * a;
    const lowest = (f: (a: number) => number) => {
      let [lo, hi] = [0.2, 20];
      for (let i = 0; i < 200; i++) {
        const [s, t] = [lo + (hi - lo) / 3, hi - (hi - lo) / 3];
        if (f(s) < f(t)) hi = t;
        else lo = s;
      }
      return (lo + hi) / 2;
    };
    // 最低点附近能量太平，三分法只到 1e-7 左右；再对两项相等的条件二分到机器精度
    const rough = lowest((a) => total(a));
    const p3 = ((0.0381 * unit) / (9.67e-4 * 4 * Math.PI)) ** 0.25;
    agree(rough, p3, 'p3：三分法和驻点条件', 1e-6);
    const rounded = (x: number) => Number(x.toPrecision(3));
    const right = (x: number, a: number) => Math.abs(x - a) <= 5e-3 * a;
    check(right(rounded(p3), p3), 'p3：照题面位数填判对');
    const wrong3 = [lowest((a) => total(a, 9.67e-4 * Math.PI)), lowest((a) => total(a, undefined, 0.0381)), p3 * 2 ** 0.25, p3 / 2 ** 0.25];
    check(wrong3.every((x) => !right(rounded(x), p3)), 'p3：常见错答都判错');

    // ---------- p4 ----------
    const planck = 6.626e-34;
    const u0 = 1.6605e-27;
    const mu = ((12 * 14) / 26) * u0;
    const hbar = planck / (2 * Math.PI);
    const gap = (r: number, mass = mu) => (hbar * hbar * 2) / (2 * mass * r * r);
    let [lo, hi] = [1e-12, 1e-8];
    for (let i = 0; i < 200; i++) {
      const mid = Math.sqrt(lo * hi);
      if (gap(mid) > planck * 113.4e9) lo = mid;
      else hi = mid;
    }
    const p4 = lo * 1e9;
    // 又窄又深的谷：r₀ = 1，V = K(r − 1)²，K 取大；l = 1 和 l = 0 的能量差应当接近 2
    const valley = (r: number) => 4e6 * (r - 1) ** 2;
    const narrow = (q: number) => {
      // 从 0.88 积到 1.12，两头当作墙；谷宽约 0.02
      const f = (E: number) => radial((x) => valley(x + 0.88) + (q * (q + 1)) / (x + 0.88) ** 2, 0, E, 0.24, 4000).nodes;
      let [a, c] = [0, 6000];
      for (let i = 0; i < 60; i++) {
        const mid = (a + c) / 2;
        if (f(mid) < 1) a = mid;
        else c = mid;
      }
      return (a + c) / 2;
    };
    agree(narrow(1) - narrow(0), 2, 'p4：真的解窄谷，能量差接近近似式', 2e-3);
    check(right(rounded(p4), p4), 'p4：照题面位数填判对');
    const wrong4 = [p4 / Math.SQRT2, p4 * 2 * Math.PI, p4 * Math.sqrt(mu / (12 * u0)), p4 * Math.sqrt(mu / (26 * u0)), p4 * Math.SQRT2];
    check(wrong4.every((x) => !right(rounded(x), p4)), 'p4：常见错答都判错');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
