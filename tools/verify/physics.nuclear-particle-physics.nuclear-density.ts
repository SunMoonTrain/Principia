// 独立验算 physics.nuclear-particle-physics.nuclear-density 的 p1–p4（简单题、中等题）。
// 形状因子都由电荷分布切片积分（或逐点抽样）得到，不套讲解里的式子：
//   p1 三团东西各自切片求 F，逐个找零点和第二个峰，由「零点落在同一个 q」定半径比，再逐条判选项；
//   p2 按动量的矢量差求 q，二分出凹所在的角度和看得见凹的最低能量；
//   p3 金核切片求 F；电子走到核边时的动能由库仑力从无穷远积进来；
//   p4 质子、中子各摆成一团高斯，把「中心的分布」和「质子自己的电荷分布」逐点叠起来量方均根，二分出中心分布的宽度。
// 单独运行：npx tsx tools/verify/physics.nuclear-particle-physics.nuclear-density.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 球对称的一团：rho(r) 是密度，伸到 reach 为止。切成 n 层薄壳。 */
interface Ball {
  rho: (r: number) => number;
  reach: number;
}

const SLICES = 4000;

/** 切成薄壳：每层的平均相位是 sin(qr)/(qr)，按各层的电荷加权平均。 */
function form(ball: Ball, q: number): number {
  let sum = 0;
  let whole = 0;
  const h = ball.reach / SLICES;
  for (let i = 0; i < SLICES; i++) {
    const r = (i + 0.5) * h;
    const w = ball.rho(r) * r * r;
    whole += w;
    sum += q === 0 ? w : (w * Math.sin(q * r)) / (q * r);
  }
  return sum / whole;
}

/** 方均根半径。 */
function rms(ball: Ball): number {
  let sum = 0;
  let whole = 0;
  const h = ball.reach / SLICES;
  for (let i = 0; i < SLICES; i++) {
    const r = (i + 0.5) * h;
    const w = ball.rho(r) * r * r;
    whole += w;
    sum += w * r * r;
  }
  return Math.sqrt(sum / whole);
}

/** 从 q = 0 往外走，找 F 第一次变号的地方；走到 far 还没有就返回 undefined。 */
function firstZero(ball: Ball, far: number): number | undefined {
  const step = far / 400;
  for (let q = step; q < far; q += step) {
    if (form(ball, q) > 0 && form(ball, q + step) <= 0) return bisect((x) => form(ball, x), q, q + step);
  }
  return undefined;
}

/** 第一个零点以后 |F|² 的头一个峰。 */
function secondPeak(ball: Ball, zero: number): number {
  let top = 0;
  for (let q = zero; q < 2.2 * zero; q += zero / 2000) {
    const f = form(ball, q) ** 2;
    if (f < top - 1e-9) return top;
    top = Math.max(top, f);
  }
  return top;
}

/** 两个同样大小的动量，夹角 angle 度，差是多少。 */
function transfer(k: number, angle: number): number {
  const a = (angle * Math.PI) / 180;
  return Math.hypot(k * Math.cos(a) - k, k * Math.sin(a));
}

const HBAR_C = 197.3;

const solid = (radius: number): Ball => ({ rho: () => 1, reach: radius });
/** 厚度是半径千分之一的壳。 */
const shell = (radius: number): Ball => ({ rho: (r) => (r > 0.999 * radius ? 1 : 0), reach: radius });
/** 每个方向的标准差是 s 的高斯。 */
const gauss = (s: number): Ball => ({ rho: (r) => Math.exp(-(r * r) / (2 * s * s)), reach: 12 * s });

/**
 * 中心按 centres 摆，每个中心上再长出一团 grain。把两团各切成薄壳，再把两个半径之间的夹角切开，
 * 逐份量离总中心多远，平方以后按电荷加权平均，开方就是叠出来那一团的方均根半径。
 */
function stackedRms(centres: Ball, grain: Ball): number {
  const n = 300;
  const m = 20;
  let whole = 0;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const r = ((i + 0.5) * centres.reach) / n;
    const wr = centres.rho(r) * r * r;
    for (let j = 0; j < n; j++) {
      const u = ((j + 0.5) * grain.reach) / n;
      const w = wr * grain.rho(u) * u * u;
      for (let c = 0; c < m; c++) {
        const cos = -1 + (2 * (c + 0.5)) / m;
        const across = u * Math.sqrt(1 - cos * cos);
        const along = r + u * cos;
        whole += w;
        sum += w * (across * across + along * along);
      }
    }
  }
  return Math.sqrt(sum / whole);
}

export const verification: Verification = {
  lesson: 'physics.nuclear-particle-physics.nuclear-density',
  notes: {
    p1: '实心球、薄壳、高斯各切片求 F，找零点和第二个峰；让两团的零点对齐定半径比，再把五个选项逐条判；高斯团另外验它小 q 处就和点不同',
    p2: 'q 由两个动量的矢量差算，二分出角度；最低能量是 180 度才刚够到凹的那个能量',
    p3: '|F|² 切片积分；动能的增加由库仑力从很远处逐步积到核边',
    p4: '质子中心、质子自己各摆成高斯，切成小份叠起来量电荷的方均根；二分中心分布的宽度；整个核按个数加权',
  },
  compute() {
    // ---------- p1 ----------
    const zeroSolid = firstZero(solid(1), 8)!;
    const zeroShell = firstZero(shell(1), 8)!;
    const peakSolid = secondPeak(solid(1), zeroSolid);
    const peakShell = secondPeak(shell(1), zeroShell);
    agree(peakShell, 0.047, 'p1：甲的第二个峰是薄壳的', 1e-2);
    agree(peakSolid, 0.0074, 'p1：乙的第二个峰是实心球的', 1e-2);
    check(firstZero(gauss(1), 6) === undefined, 'p1：高斯没有零点');
    // 零点落在同一个 q：半径和「半径取 1 时的零点」成正比
    const ratio = zeroShell / zeroSolid;
    agree(firstZero(shell(ratio), 8)!, zeroSolid, 'p1：按这个比例缩壳，零点对齐', 1e-4);
    const A = Math.abs(form(gauss(1), 0.5) - 1) < 1e-3; // 没有零点就和点分不开？
    const shellIsJia = Math.abs(peakShell - 0.047) < Math.abs(peakSolid - 0.047);
    const B = !shellIsJia;
    const C = shellIsJia && Math.abs(ratio - 1) < 0.05;
    const D = shellIsJia && Math.abs(ratio - 0.7) < 0.02;
    const E = shellIsJia && Math.abs(ratio - 1.5) < 0.2;

    // ---------- p2 ----------
    const dip = 1.83;
    const angle = bisect((a) => transfer(187 / HBAR_C, a) - dip, 1, 180);
    const least = bisect((e) => transfer(e / HBAR_C, 180) - dip, 50, 400);
    check(angle > 138, 'p2：当年的 138 度够不到');

    // ---------- p3 ----------
    const R = 1.2 * Math.cbrt(197);
    // 从 4000 倍半径处走到核边，逐步累加库仑力做的功（对 1/r 等分）
    let gain = 0;
    const steps = 20000;
    for (let i = 0; i < steps; i++) {
      const u = (i + 0.5) / steps / R; // u = 1/r
      const r = 1 / u;
      const force = (79 * 1.44) / (r * r);
      gain += force * r * r * (1 / steps / R);
    }
    const beam = 15.7;
    const bare = form(solid(R), transfer(beam / HBAR_C, 150)) ** 2;
    const pulled = form(solid(R), transfer((beam + gain) / HBAR_C, 150)) ** 2;
    agree((2 * Math.PI * HBAR_C) / beam, 79, 'p3：题面的波长', 1e-2);
    agree(2 * R, 14, 'p3：题面的核宽', 1e-2);

    // ---------- p4 ----------
    // 电荷的 <r²> = 叠出来的 <r²> − 0.16；一维标准差 s 的高斯，方均根半径是 √3·s
    const proton = gauss(0.84 / Math.sqrt(3));
    agree(rms(proton), 0.84, 'p4：质子的高斯', 1e-4);
    const centreWidth = bisect((s) => stackedRms(gauss(s), proton) ** 2 - 0.16 - 3.48 ** 2, 1.5, 2.5);
    const protons = rms(gauss(centreWidth));
    const neutrons = protons + 0.12;
    const both = Math.sqrt((20 * protons ** 2 + 28 * neutrons ** 2) / 48);
    agree(3.48 * Math.cbrt(1.2), 3.7, 'p4：题面的 3.70', 2e-3);
    // 换一种形状的中心分布（整齐的球），答案不变
    const alt = bisect((a) => stackedRms(solid(a), proton) ** 2 - 0.16 - 3.48 ** 2, 3, 6);
    agree(rms(solid(alt)), protons, 'p4：和分布的形状无关', 1e-4);

    if (process.argv.includes('--show')) console.log({ zeroSolid, zeroShell, peakSolid, peakShell, ratio, angle, least, gain, bare, pulled, protons, neutrons, both });

    return {
      p1: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p2: { type: 'tuple', value: [angle, least] },
      p3: { type: 'tuple', value: [bare, pulled] },
      p4: { type: 'tuple', value: [neutrons, both] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
