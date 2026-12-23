// 独立验算 physics.general-relativity.light-deflection 的 p1–p4（简单题、中等题）。
// 不套讲解里的偏折式、瞄准距离的有效势、b_c：换成各向同性坐标，空间是平直空间乘一个倍数，
// 光（和有质量的物体）的路径化成平直空间里折射率随地点变的射线，在直角坐标里一步步积。
// 各向同性坐标量的角就是静止的人量的角。
// p1 从星那边积到两条光相会；p2 逐条拿例子积，见 notes；p3 从盖亚倒着往星那边积；p4 从船上射光，二分找射得出去的边界。
// 单独运行：npx tsx tools/verify/physics.general-relativity.light-deflection.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

// 长度的单位随题，m = GM/c²。各向同性坐标 ρ：r = ρ(1 + m/2ρ)²
const lapse2 = (rho: number, m: number) => ((1 - m / (2 * rho)) / (1 + m / (2 * rho))) ** 2; // g_tt/c²
const areal = (rho: number, m: number) => rho * (1 + m / (2 * rho)) ** 2;
const isotropic = (r: number, m: number) => (r - m + Math.sqrt(r * (r - 2 * m))) / 2;

/**
 * 射线的「折射率」的对数的导数 d ln n/dρ。n² = C(1/A − μ²)，μ = 静止能量比总能量，光取 0。
 * 由四维动量的长度不变和能量不变得来（质点的雅可比度规）。
 */
function bend(rho: number, m: number, mu: number): number {
  const w = m / (2 * rho);
  const dw = -w / rho;
  const A = lapse2(rho, m);
  const dlnA = 2 * dw * (-1 / (1 - w) - 1 / (1 + w));
  const dlnC = (4 * dw) / (1 + w);
  // ln n = ½ ln C + ½ ln(1/A − μ²)
  return 0.5 * dlnC - (0.5 * dlnA) / (1 - mu * mu * A);
}

type Ray = [x: number, y: number, ang: number]; // ang 是前进方向和 +x 的夹角

/** 平直弧长 s：dx/ds = cos，dy/ds = sin，d(ang)/ds = n̂·∇ln n */
function rate([x, y, a]: Ray, m: number, mu: number): Ray {
  const rho = Math.hypot(x, y);
  const g = bend(rho, m, mu);
  return [Math.cos(a), Math.sin(a), (g * (-Math.sin(a) * x + Math.cos(a) * y)) / rho];
}

function step(p: Ray, h: number, m: number, mu: number): Ray {
  const add = (k: Ray, e: number): Ray => [p[0] + e * k[0], p[1] + e * k[1], p[2] + e * k[2]];
  const k1 = rate(p, m, mu);
  const k2 = rate(add(k1, h / 2), m, mu);
  const k3 = rate(add(k2, h / 2), m, mu);
  const k4 = rate(add(k3, h), m, mu);
  return add([k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0], k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1], k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]], h / 6);
}

/** 积到 stop 为真为止，返回终点 */
function trace(p: Ray, m: number, mu: number, stop: (p: Ray) => boolean, fine = 0.02) {
  for (let i = 0; i < 1_000_000; i++) {
    const h = fine * Math.hypot(p[0], p[1]);
    const q = step(p, h, m, mu);
    if (stop(q)) return { p: step(p, bisect((e) => (stop(step(p, e, m, mu)) ? 1 : -1), 0, h), m, mu) };
    p = q;
  }
  throw new Error('没有走到');
}

const FAR = 1e6;

/** 光路上最近处的面积半径：径向速度变号的地方 */
function nearest(p: Ray, m: number, mu = 0): number {
  const q = trace(p, m, mu, (z) => z[0] * Math.cos(z[2]) + z[1] * Math.sin(z[2]) > 0).p;
  return areal(Math.hypot(q[0], q[1]), m);
}

/** 从极远处平行于 x 轴、离轴 b 射来，走到极远处转过的角（往中间为正） */
function deflection(b: number, m: number, mu = 0) {
  const start: Ray = [-FAR * b, b, 0];
  const { p } = trace(start, m, mu, (q) => Math.hypot(q[0], q[1]) > FAR * b * 1.0001);
  return { angle: -p[2], low: nearest(start, m, mu) };
}

const SUN = 1477; // GM/c²，米
const RSUN = 6.957e8;
const EARTH = 4.435e-3; // GM/c²，米
const REARTH = 6.371e6;
const AU = 1.496e11;

export const verification: Verification = {
  lesson: 'physics.general-relativity.light-deflection',
  notes: {
    p1: '一条光从极远处平行射来，调它离轴多远，使最近处的面积半径正好是太阳半径，再积到和轴相交；另一条对称。质量取两个，外推掉高阶的一份。',
    p2:
      'A 擦过地球表面（GM/c² = 4.435 毫米，半径 6371 千米）和擦过太阳表面的光各积一次，看两个偏折角之比是不是约 1/28（积出约 1/3050）。B 星外的度规只由 M 定（伯克霍夫），积出光最近处仍在最大的半径外面，所以整条路没有碰到星。' +
      'C 半径加倍、质量八倍，两条擦边的光各积一次。D 同一条直线上的光和 0.01c 的物体各积一次，都没有碰到太阳。E 两头静止的钟和 t 的比一样，动量的 t 分量不变，频率比是 1。',
    p3: '从盖亚沿着和太阳方向成直角的方向倒着积到极远处，看方向转了多少。',
    p4: '从 r = 2r_s 处朝各个方向射光，二分找逃得到远处和掉进去的分界。各向同性坐标里的角就是静止的人量的角。',
  },
  compute() {
    // 自查：坐标换对了；强场的光子球在 r = 3m
    agree(areal(isotropic(5, 1), 1), 5, '坐标互换', 1e-12);
    const ph = bisect((rho) => bend(rho, 1, 0) * rho + 1, 1, 4); // 圆形光路：d ln n/d ln ρ = −1
    agree(areal(ph, 1), 3, '圆形光路', 1e-9);

    // p1
    const meet = (m: number) => {
      const y0 = bisect((y) => nearest([-FAR * RSUN, y, 0], m) - RSUN, RSUN * 0.9, RSUN * 1.1);
      return trace([-FAR * RSUN, y0, 0], m, 0, (q) => q[1] < 0).p[0] / AU;
    };
    agree(meet(SUN), 547.61, 'p1 照太阳的质量直接积', 1e-5);
    // 直接积的含高阶的一份（百万分之二）。题目按弱偏折算：质量取一倍、两倍，把 D·m 外推到 m = 0
    const p1 = 2 * meet(SUN) - 2 * meet(2 * SUN);

    // p2
    const base = deflection(3 * RSUN, SUN).angle;
    // 题面给的「重力加速度约是 1/28」先核一遍，再看擦边的两个偏折角之比是不是也约 1/28
    agree(EARTH / REARTH ** 2 / (SUN / RSUN ** 2), 1 / 28, 'p2 A 表面重力加速度之比', 1e-2);
    const grazing = (m: number, R: number) => {
      const b = bisect((y) => nearest([-FAR * R, y, 0], m) - R, R * 0.9, R * 1.1);
      return deflection(b, m).angle;
    };
    const ratio = grazing(EARTH, REARTH) / grazing(SUN, RSUN);
    agree(ratio, 1 / 3050, 'p2 A 擦边偏折角之比', 1e-2);
    const optA = Math.abs(ratio * 28 - 1) < 0.1;
    // 路上每一处的度规只由 M 定；只要整条路都在最大的半径外面，脉动就进不了方程
    const optB = [1e-6, 1e-4, 1e-2].every((m) => deflection(3, m).low > 1);
    const optC = Math.abs(deflection(2 * RSUN, 8 * SUN).angle / deflection(RSUN, SUN).angle - 4) < 1e-3;
    const slow = deflection(3 * RSUN, SUN, Math.sqrt(1 - 1e-4));
    check(slow.low > RSUN, 'p2 D 陨石没有撞上太阳');
    const optD = base > slow.angle;
    const ends = [1, 3].map((k) => Math.sqrt(lapse2(k * 1e9 * RSUN, SUN)));
    const optE = ends[1] / ends[0] < 1 - 1e-9 || ends[1] / ends[0] > 1 + 1e-9;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：太阳在原点，盖亚在 (0, 1 AU)，朝 +x 看
    const out = trace([0, isotropic(AU, SUN), 0], SUN, 0, (q) => q[0] > FAR * AU);
    const p3 = (-out.p[2] * 180 * 3600 * 1000) / Math.PI;

    // p4：m = 1，船在 r = 4 处，朝中心的方向算 0
    const rho0 = isotropic(4, 1);
    const escapes = (deg: number) => {
      const a = Math.PI - (deg * Math.PI) / 180;
      const end = trace([rho0, 0, a], 1, 0, (q) => {
        const r = Math.hypot(q[0], q[1]);
        return r < 0.51 || r > 1000;
      }, 0.005);
      return Math.hypot(end.p[0], end.p[1]) > 1;
    };
    check(!escapes(5) && escapes(150), 'p4 两头');
    const p4 = bisect((d) => (escapes(d) ? 1 : -1), 5, 150);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
