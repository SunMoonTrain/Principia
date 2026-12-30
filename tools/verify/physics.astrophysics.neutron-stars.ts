// 独立验算 physics.astrophysics.neutron-stars 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.astrophysics.neutron-stars.ts
// 设 NS_DEBUG=1 时另外打印讲解里各个数的重算结果（自由中子气的表、逐处加修正、硬模型）。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** f 在 [lo, hi] 上由负变正，二分找零点。 */
function root(f: (t: number) => number, lo: number, hi: number, steps = 80): number {
  check(f(lo) < 0 && f(hi) > 0, '二分法的两端要异号');
  for (let i = 0; i < steps; i++) {
    const mid = (lo + hi) / 2;
    if (f(mid) < 0) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

// ---------- 平衡方程的积分：长度用千米，质量用太阳质量，能量密度、压强用 MeV/fm³ ----------

const GSUN = 1.476625; // GM☉/c²，千米
const HBARC = 197.3269804; // MeV·fm
const MN = 939.56542; // MeV
const KG = 1.78266192e15; // 1 MeV/fm³ 折合的 kg/m³
const UNIT = (KG * 1e9) / 1.98841e30; // 1 MeV/fm³ 折合每立方千米多少个太阳
const K0 = MN ** 4 / HBARC ** 3 / (8 * Math.PI ** 2);

/** 自由中子气：x 是最快的中子的动量除以 mc。 */
function energy(x: number): number {
  if (x < 0.02) return 8 * K0 * (x ** 3 / 3 + x ** 5 / 10 - x ** 7 / 56);
  const s = Math.hypot(1, x);
  return K0 * (x * s * (2 * x * x + 1) - Math.asinh(x));
}
function pressure(x: number): number {
  if (x < 0.02) return 8 * K0 * (x ** 5 / 15 - x ** 7 / 42);
  const s = Math.hypot(1, x);
  return K0 * (x * s * ((2 * x * x) / 3 - 1) + Math.asinh(x));
}
const kgOf = (rho: number): number => rho / KG;

interface Matter {
  /** 由压强给出能量密度 */
  eps: (p: number) => number;
}
interface Terms {
  weight: boolean;
  pull: boolean;
  ruler: boolean;
}
const FULL: Terms = { weight: true, pull: true, ruler: true };

/** 自由中子气的 ε(p)，对数表插值；rho0 以上改成 ε 每涨一份、p 涨 slope 份。 */
function matter(rho0 = Infinity, slope = 1): Matter {
  const n = 1500;
  const [la, lb] = [Math.log(1e-4), Math.log(20)];
  const lp: number[] = [];
  const le: number[] = [];
  for (let i = 0; i <= n; i++) {
    const x = Math.exp(la + ((lb - la) * i) / n);
    lp.push(Math.log(pressure(x)));
    le.push(Math.log(energy(x)));
  }
  const free = (p: number): number => {
    const t = Math.log(p);
    let [a, b] = [0, n];
    while (b - a > 1) {
      const m = (a + b) >> 1;
      if (lp[m] < t) a = m;
      else b = m;
    }
    return Math.exp(le[a] + ((le[b] - le[a]) * (t - lp[a])) / (lp[b] - lp[a]));
  };
  if (!Number.isFinite(rho0)) return { eps: free };
  const e0 = kgOf(rho0);
  const p0 = pressure(root((x) => energy(x) - e0, 1e-3, 10));
  return { eps: (p) => (p > p0 ? e0 + (p - p0) / slope : free(p)) };
}

interface Star {
  mass: number;
  radius: number;
  center: number;
}
function star(kind: Matter, central: number, terms: Terms = FULL): Star {
  let r = 1e-3;
  let p = central;
  let m = (4 / 3) * Math.PI * r ** 3 * kind.eps(p) * UNIT;
  const slope = (rr: number, pp: number, mm: number): [number, number] => {
    if (pp <= 0) return [0, 0];
    const e = kind.eps(pp);
    const load = terms.weight ? e + pp : e;
    const source = mm + (terms.pull ? 4 * Math.PI * rr ** 3 * pp * UNIT : 0);
    const f = terms.ruler ? 1 - (2 * GSUN * mm) / rr : 1;
    return [(-GSUN * load * source) / (rr * rr * f), 4 * Math.PI * rr * rr * e * UNIT];
  };
  while (p > central * 1e-10 && p > 1e-11) {
    const a = slope(r, p, m);
    const h = Math.min(0.04, (0.06 * p) / -a[0]);
    if (h < 1e-6) break;
    const b = slope(r + h / 2, p + (h / 2) * a[0], m + (h / 2) * a[1]);
    const c = slope(r + h / 2, p + (h / 2) * b[0], m + (h / 2) * b[1]);
    const d = slope(r + h, p + h * c[0], m + h * c[1]);
    p += (h / 6) * (a[0] + 2 * b[0] + 2 * c[0] + d[0]);
    m += (h / 6) * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
    r += h;
  }
  return { mass: m, radius: r, center: kind.eps(central) * KG };
}

/** 一条曲线：中心压强从低到高的一串星，到最高点为止。 */
function curve(kind: Matter, terms: Terms = FULL, from = 1): Star[] {
  const list: Star[] = [];
  for (let l = Math.log(from); l < Math.log(2e4); l += 0.08) {
    const s = star(kind, Math.exp(l), terms);
    if (list.length > 0 && s.mass < list[list.length - 1].mass) break;
    list.push(s);
  }
  return list;
}
const peak = (list: Star[]): number => list[list.length - 1].mass;
/** 上升段上给定质量的半径，线性插值；够不着就返回 null。 */
function radiusAt(list: Star[], mass: number): number | null {
  for (let i = 1; i < list.length; i++) {
    const [a, b] = [list[i - 1], list[i]];
    if (a.mass <= mass && mass <= b.mass) return a.radius + ((b.radius - a.radius) * (mass - a.mass)) / (b.mass - a.mass);
  }
  return null;
}

/** 从星面和竖直方向成 alpha 角发出的光，最后偏到离正面多少弧度（史瓦西度规里直接积分）。u 是 r_s/R。 */
function bending(alpha: number, u: number): number {
  const b2 = Math.sin(alpha) ** 2 / (1 - u); // (b/R)²
  const n = 20000;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const y = 1 - t * t; // y = R/r
    sum += (Math.sqrt(b2) * 2 * t) / Math.sqrt(1 - b2 * y * y * (1 - u * y)) / n;
  }
  return sum;
}

/** 一小块往各个方向一样亮的热斑，在 psi（弧度）处的亮度，正对着时取 1。看不见时是 0。 */
function spot(psi: number, u: number): number {
  if (psi >= bending(Math.PI / 2, u)) return 0;
  const alpha = (t: number): number => root((a) => bending(a, u) - t, 1e-9, Math.PI / 2, 45);
  const h = 1e-3;
  const slope = (Math.cos(alpha(psi + h)) - Math.cos(alpha(psi - h))) / (Math.cos(psi + h) - Math.cos(psi - h));
  return (Math.cos(alpha(psi)) * slope) / (1 - u);
}

function debug(): void {
  const free = matter();
  const at = (rho: number): Star => {
    const x = root((t) => energy(t) - kgOf(rho * 1e17), 1e-3, 10);
    return star(free, pressure(x));
  };
  console.log('自由中子气', [1.7, 8.2, 14.5, 42, 143].map((r) => [r, at(r).mass.toFixed(3), at(r).radius.toFixed(2)]));
  const steps: [string, Terms][] = [
    ['牛顿', { weight: false, pull: false, ruler: false }],
    ['加压强的重量', { weight: true, pull: false, ruler: false }],
    ['再加尺子', { weight: true, pull: false, ruler: true }],
    ['再加压强的引力', FULL],
  ];
  for (const [name, terms] of steps) {
    const c = curve(free, terms);
    console.log(name, c[c.length - 1]);
  }
  for (const s of [1 / 3, 0.5, 1]) {
    const c = curve(matter(4.6e17, s));
    console.log('s =', s, c[c.length - 1]);
  }
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.neutron-stars',
  notes: {
    p1:
      '把两块热斑当作星面上相反的两个点，绕一根轴转，由坐标算 cosψ，再照题面的式子相加；另外在史瓦西度规里追光线，' +
      '算出不用近似的亮度，（1）是 1.004 倍，总亮度前后最多差约百分之六，并核对不弯时回到 cosψ。',
    p2:
      '用平衡方程积分出七条真的曲线当「理论」（自由中子气，和在 2.7、4.6、8×10¹⁷ kg/m³ 以上接一段硬物质的几种），按「最高点不到称到的质量就删」逐项判；' +
      'C 另找两种最高点同为 2.3 而半径不同的；D 找一种 1.4 个太阳处半径超过 10 千米、最高点却比那颗星重的理论当反例；E 轮流把剩下的每一种当成真的，量 1.4 个太阳处的半径，看最高点最高的那种会不会被删。',
    p3: '引力势能一层层加，动能由费米动量另算，和「放出的是引力势能的一半」相比；第二问用二分法找。',
    p4: '两颗星绕质心转，由受力算角速度，用二分法找让光程时间差等于 11.291 秒的中子星质量；第二问把中子星定在 0.71，同一段程序改找伴星的质量。',
  },
  compute() {
    // p1
    const u = (2 * 1.477 * 2.08) / 12.4;
    const deg = Math.PI / 180;
    // 视线沿 x 轴；两块斑是 ±(cos t, sin t)
    const both = (t: number, uu: number): number =>
      [1, -1].reduce((sum, sign) => sum + Math.max(0, uu + (1 - uu) * sign * Math.cos(t * deg)), 0);
    const p1 = [both(80, u) / both(60, u), both(80, 0) / both(60, 0)];
    const real = (t: number, uu: number): number => spot(t * deg, uu) + spot((180 - t) * deg, uu);
    check(Math.abs(spot(60 * deg, 1e-9) - 0.5) < 1e-3, 'p1 光线不弯时亮度就是 cosψ');
    const exact = real(80, u) / real(60, u);
    check(Math.abs(exact - 1.004) < 5e-4, 'p1 追光线算出 1.004');
    const swing = Array.from({ length: 45 }, (_, i) => real(2 * i + 1.5, u));
    check(Math.abs(Math.min(...swing) / Math.max(...swing) - 0.94) < 0.01, 'p1 总亮度前后最多差约百分之六');

    // p2
    const heavy = 1.97;
    const alive = (list: Star[], masses: number[]): boolean => masses.every((m) => m <= peak(list));
    const free = curve(matter());
    // 给定接口密度，调 slope 使最高点等于 want
    const tuned = (rho0: number, want: number): Star[] => curve(matter(rho0, root((s) => peak(curve(matter(rho0, s))) - want, 0.12, 1, 14)));
    const soft = tuned(4.6e17, 0.9 * heavy);
    const big = tuned(2.7e17, 2.3);
    const small = tuned(8e17, 2.3);
    const theories = [free, soft, big, small, ...[1 / 3, 0.5, 1].map((s) => curve(matter(4.6e17, s + 1e-3)))];
    const left = theories.filter((t) => alive(t, [heavy]));
    check(left.length >= 3 && !left.includes(free), 'p2 有删掉的，也有剩下的');
    const optA = radiusAt(soft, 1.4) !== null && !alive(soft, [heavy]);
    const light = Array.from({ length: 10 }, (_, i) => 1.3 + 0.02 * i);
    const optB = left.some((t) => !alive(t, light));
    const [rBig, rSmall] = [radiusAt(big, 1.4), radiusAt(small, 1.4)];
    if (rBig === null || rSmall === null) throw new Error('p2 C 的两条曲线都该经过 1.4');
    check(Math.abs(peak(big) - peak(small)) < 0.01 && rBig - rSmall > 2, 'p2 C 最高点相同、半径不同的两种理论真的有');
    const optC = [0.6, 1.4, 2.0, 2.29, 2.35].every((m) => alive(big, [m]) === alive(small, [m]));
    const tooBig = theories.filter((t) => (radiusAt(t, 1.4) ?? 0) > 10);
    check(tooBig.length > 0, 'p2 D 有半径给大了的理论');
    const optD = tooBig.every((t) => peak(t) < heavy);
    // E：轮流把每一种剩下的理论当成真的，量 1.4 个太阳的星的半径（差 0.3 千米以内算对得上），看最高点最高的那种是不是总能留下
    const highest = left.reduce((a, b) => (peak(b) > peak(a) ? b : a));
    const optE = left.every((truth) => {
      const seen = radiusAt(truth, 1.4);
      const said = radiusAt(highest, 1.4);
      if (seen === null || said === null) throw new Error('p2 E 剩下的曲线都该经过 1.4');
      return alive(highest, [heavy, 1.4]) && Math.abs(seen - said) < 0.3;
    });
    const p2 = [optA, optB, optC, optD, optE].flatMap((v, i) => (v ? [i + 1] : []));

    // p3
    const mc2 = 939.6;
    const hbar = 1.054571817e-34;
    const mn = 1.67492750e-27;
    const radius = (m: number): number => 12300 * m ** (-1 / 3);
    let layers = 0;
    for (let i = 0; i < 4000; i++) layers += (3 * ((i + 0.5) / 4000) ** 4) / 4000;
    check(Math.abs(layers - 0.6) < 1e-6, '均匀球的引力势能系数 3/5');
    const gravity = (m: number): number => ((0.6 * 1477 * m) / radius(m)) * mc2;
    const kinetic = (m: number): number => {
      const n = (m * 1.98841e30) / mn / ((4 / 3) * Math.PI * radius(m) ** 3);
      const pF = hbar * (3 * Math.PI ** 2 * n) ** (1 / 3);
      return ((0.6 * pF * pF) / (2 * mn) / 1.602176634e-19) * 1e-6;
    };
    const gain = (m: number): number => gravity(m) / 2;
    for (const m of [0.001, 0.1, 0.376]) check(Math.abs((gravity(m) - kinetic(m)) / gain(m) - 1) < 0.01, 'p3 引力减动能，剩一半');
    const p3 = [gain(0.001), root((m) => gain(m) - 9.2, 1e-3, 2)];

    // p4
    const [grav, c, sun] = [6.674e-11, 2.998e8, 1.989e30];
    const omega = (2 * Math.PI) / (8.6866 * 86400);
    const delay = (m1: number, m2: number): number => {
      const total = (m1 + m2) * sun;
      const apart = root((d) => omega ** 2 * d - (grav * total) / d ** 2, 1e6, 1e13, 100);
      return (apart * m2) / (m1 + m2) / c;
    };
    const p4 = [root((m1) => 11.291 - delay(m1, 0.5), 0.1, 20), root((m2) => delay(0.71, m2) - 11.291, 0.01, 5)];

    if (process.env.NS_DEBUG) {
      console.log({ p1, exact, rBig, rSmall, peaks: theories.map(peak), p2, p3, p4 });
      debug();
    }
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
