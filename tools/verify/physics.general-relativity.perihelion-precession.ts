// 独立验算 physics.general-relativity.perihelion-precession 的 p1–p4（简单题、中等题）。
// 不用微扰式 6πGM/(c²p) 去算答案：给定两个转折点，由径向方程定出 ℓ、ℰ，
// 把 φ 从近心点到远心点直接积出来（被积式里两头的根号用 r 的代换消掉），减去 2π。
// 径向方程由度规和两个守恒量写出；另用度规数值差分得来的测地线逐步积一遍，核对这个积分。
// 单独运行：npx tsx tools/verify/physics.general-relativity.perihelion-precession.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const TAU = 2 * Math.PI;
const ARCSEC = 180 * 3600 / Math.PI;

/**
 * 每圈（近心点到近心点）φ 比 2π 多出多少。m = GM/c²，近心点 a(1−e)，远心点 a(1+e)，都是面积半径。
 * (du/dφ)² = (ℰ²c² − (1−2mu)(c² + ℓ²u²))/ℓ² 是 u 的三次式，两个根是 1/r₁、1/r₂，
 * 根的和是 1/(2m)，所以 (du/dφ)² = (u₁−u)(u−u₂)·(1 − 2m(u₁+u₂+u))。
 * 令 u = 中点 + 半幅·cosψ，前两个因子正好约掉，剩一个光滑的周期函数，等距求和收敛极快。
 */
function advance(m: number, a: number, e: number, n = 64): number {
  const u1 = 1 / (a * (1 - e));
  const u2 = 1 / (a * (1 + e));
  let extra = 0;
  for (let i = 0; i < n; i++) {
    const u = (u1 + u2) / 2 + ((u1 - u2) / 2) * Math.cos((TAU * (i + 0.5)) / n);
    const x = 2 * m * (u1 + u2 + u);
    const s = Math.sqrt(1 - x);
    extra += x / (s * (1 + s)); // 1/√(1−x) − 1，不丢有效数字
  }
  return (extra * TAU) / n;
}

/** 一阶的一份：把 m 缩小，外推到 m → 0 时每单位 m 多转的角，再乘回 m（题面的式子就是这个极限） */
function firstOrder(m: number, a: number, e: number): number {
  const k = 1e-4;
  const f = (s: number) => advance(m * s, a, e) / s;
  return 2 * f(k) - f(2 * k);
}

/** 用度规的差商积测地线，回到近心点时的 φ − 2π */
function advanceByGeodesic(m: number, a: number, e: number): number {
  const metric = (r: number) => [1 - (2 * m) / r, -1 / (1 - (2 * m) / r), -(r * r)];
  const slope = (r: number) => {
    const h = 1e-3 * r;
    const [p, q, s, t] = [metric(r + h), metric(r - h), metric(r + 2 * h), metric(r - 2 * h)];
    return p.map((_, i) => (8 * (p[i] - q[i]) - s[i] + t[i]) / (12 * h));
  };
  const rate = ([r, ur, ut, up]: number[]) => {
    const g = metric(r);
    const d = slope(r);
    return [ur, (d[0] * ut * ut - d[1] * ur * ur + d[2] * up * up) / (2 * g[1]), (-d[0] * ur * ut) / g[0], (-d[2] * ur * up) / g[2], up];
  };
  const step = (y: number[], h: number) => {
    const add = (k: number[], c: number) => y.map((v, i) => v + c * k[i]);
    const k1 = rate(y);
    const k2 = rate(add(k1, h / 2));
    const k3 = rate(add(k2, h / 2));
    const k4 = rate(add(k3, h));
    return y.map((v, i) => v + (h * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])) / 6);
  };
  const r1 = a * (1 - e);
  const start = (l: number) => {
    const up = l / (r1 * r1);
    return [r1, 0, Math.sqrt((1 + r1 * r1 * up * up) / metric(r1)[0]), up, 0];
  };
  // 从近心点走到掉头处；towards 是 r 变化的方向
  const half = (y: number[], towards: 1 | -1) => {
    for (let n = 0; n < 1e6; n++) {
      const h = 0.004 * Math.sqrt(y[0] ** 3 / m);
      const z = step(y, h);
      if (z[1] * towards < 0) return step(y, bisect((s) => step(y, s)[1] * towards, 0, h));
      y = z;
    }
    throw new Error('没有掉头');
  };
  const p = a * (1 - e * e);
  const newton = Math.sqrt(m * p);
  const l = bisect((x) => half(step(start(x), 1e-6 * r1), 1)[0] - a * (1 + e), newton * (1 + (0.5 * m) / p), newton * (1 + (4 * m) / p));
  const far = half(step(start(l), 1e-6 * r1), 1);
  const back = half(step(far, 1e-6 * r1), -1);
  return back[4] - TAU;
}

/** 照牛顿力学，扁的中心天体（赤道面里势 −(GM/r)(1 + J₂R²/2r²)），每圈多转的角；同样由两个转折点直接积。 */
function advanceJ2(J2: number, R: number, a: number, e: number, n = 64): number {
  // ½u̇ 式：(du/dφ)² ∝ 2ε/ℓ² + (2GM/ℓ²)(u + J₂R²u³/2) − u²，令 k = GM/ℓ²，j = J₂R²；两根 u₁、u₂，根的和 = 1/(kj)
  const u1 = 1 / (a * (1 - e));
  const u2 = 1 / (a * (1 + e));
  const j = J2 * R * R;
  // 两个转折点处相等，定 k：2k[(u₁−u₂) + j(u₁³−u₂³)/2] = u₁² − u₂²
  const k = (u1 + u2) / (2 + j * (u1 * u1 + u1 * u2 + u2 * u2));
  let extra = 0;
  for (let i = 0; i < n; i++) {
    const u = (u1 + u2) / 2 + ((u1 - u2) / 2) * Math.cos((TAU * (i + 0.5)) / n);
    const x = k * j * (u1 + u2 + u);
    const s = Math.sqrt(1 - x);
    extra += x / (s * (1 + s));
  }
  return (extra * TAU) / n;
}

const M = 1.477; // 千米
const C = 2.998e5; // 千米每秒
const near = (x: number, y: number, tol = 1e-6) => Math.abs(x / y - 1) < tol;

export const verification: Verification = {
  lesson: 'physics.general-relativity.perihelion-precession',
  notes: {
    p1: '由两个转折点把 φ 直接积出来，减 2π，乘近日点的 r。水星的二阶修正只有千万分之一上下，另用测地线逐步积核过积分式。',
    p2:
      '都取离得很远的轨道（p 约 10⁷ 倍 GM/c²），直接积。A：几条 a、e 不同而 a(1−e²) 相同的，先由转折点反解角动量，核它们相同，再比进动。' +
      'B、C：每圈的角除以周期（开普勒第三定律）得每世纪。D：a 和 GM/c² 同乘 4.3×10⁶。E：a(1−e) 不变，e 取 0.2、0.4、0.6。',
    p3: '两条现成结论照题干用：T 定 a，每圈的角由积分的一阶极限给，对总质量二分。',
    p4: '太阳扁的一份由牛顿力学的势直接积，广义相对论的一份由测地线的积分给，两份相除。',
  },
  compute() {
    // 积分式和逐步积的测地线对一遍（强一些的场，差别看得清）
    for (const [a, e] of [[60, 0.3], [400, 0.6], [2000, 0.2]]) {
      const [x, y] = [advance(1, a, e), advanceByGeodesic(1, a, e)];
      check(near(x, y, 2e-5), `a=${a} e=${e} 积分 ${x} 测地线 ${y}`);
    }

    // p1
    const AU = 1.496e8;
    const [a, e] = [0.3871 * AU, 0.2056];
    const p1 = advance(M, a, e) * a * (1 - e);
    check(near(advance(M, a, e), firstOrder(M, a, e)), 'p1 二阶可略');

    // p2
    const P = 1e7;
    const angular = (m: number, a_: number, e_: number) => {
      const [u, v] = [1 / (a_ * (1 - e_)), 1 / (a_ * (1 + e_))];
      return Math.sqrt((2 * m * (u - v)) / (u * u - v * v - 2 * m * (u ** 3 - v ** 3)));
    };
    const same = [0.1, 0.4, 0.8].map((x) => [P / (1 - x * x), x]);
    const optA = same.every(([q, x]) => near(angular(1, q, x), angular(1, ...(same[0] as [number, number]))) && near(advance(1, q, x), advance(1, ...(same[0] as [number, number]))));
    const century = (m: number, q: number, x: number) => advance(m, q, x) / Math.sqrt(q ** 3 / m);
    const optB = near(century(1, 2 * P, 0.3) / century(1, P, 0.3), 0.5, 0.01);
    const optC = near(century(2, P, 0.3) / century(1, P, 0.3), 2, 0.01);
    const optD = near(advance(4.3e6 * M, 4.3e6 * a, e), advance(M, a, e));
    const peri = [0.2, 0.4, 0.6].map((x) => advance(1, P / (1 - x), x));
    const optE = peri[1] < peri[0] && peri[2] < peri[1];
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const T = 2.454 * 3600;
    const perOrbit = ((16.9 * Math.PI) / 180) * (T / (365.25 * 86400));
    const p3 = bisect((x) => {
      const m = x * M;
      const axis = Math.cbrt((m * C * C * T * T) / (TAU * TAU));
      return firstOrder(m, axis, 0.088) - perOrbit;
    }, 0.1, 20);

    // p4
    const slr = 5.546e7;
    const [J2, R] = [2.5e-5, 6.957e5];
    const ratios = [0.2056, 0.05].map((x) => advanceJ2(J2, R, slr / (1 - x * x), x) / firstOrder(M, slr / (1 - x * x), x));
    check(near(ratios[0], ratios[1]), 'p4 的比和 e 无关');
    const p4 = 100 * ratios[0];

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
  console.log(`水星每圈 ${advance(M, 0.3871 * 1.496e8, 0.2056) * ARCSEC} 角秒`);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
