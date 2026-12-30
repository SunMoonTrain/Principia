// 独立验算 physics.nuclear-particle-physics.nuclear-density 的 p1–p4（简单题、中等题）。
// 形状因子都由电荷分布切片积分（或逐点抽样）得到，不套讲解里的式子：
//   p1 三团东西各自切片求 F，逐个找零点和第二个峰，由「零点落在同一个 q」定半径比，再逐条判选项；
//   p2 整齐的球切片求 F，半径由方均根半径二分，零点所在的 q 和题面的 1.83 都按动量的矢量差二分成角度；
//   p3 金核切片求 F；电子走到核边时的动能由库仑力从无穷远积进来；
//   p4 不用方均根半径的公式：均匀球叠高斯，切小份量方均根，二分出高斯的宽度；边的厚度直接在叠出来的密度上找九成、一成。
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
  const square = (n: number): number => {
    const k = 100;
    const m = 4;
    let whole = 0;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const r = ((i + 0.5) * centres.reach) / n;
      const wr = centres.rho(r) * r * r;
      for (let j = 0; j < k; j++) {
        const u = ((j + 0.5) * grain.reach) / k;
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
    return sum / whole;
  };
  // 切得细一倍再外推，去掉切片的误差
  return Math.sqrt((4 * square(400) - square(200)) / 3);
}

export const verification: Verification = {
  lesson: 'physics.nuclear-particle-physics.nuclear-density',
  notes: {
    p1: '实心球、薄壳、高斯各切片求 F，找零点和第二个峰；让两团的零点对齐定半径比，再把五个选项逐条判；高斯团另外验它小 q 处就和点不同',
    p2: '球切片求 F，半径由方均根半径二分，零点二分；q 由两个动量的矢量差算，二分出角度；另验 2.37 飞米时的 102 度也在 138 度以内',
    p3: '|F|² 切片积分；动能的增加由库仑力从很远处逐步积到核边',
    p4: '整个核的方均根由 48 个核子逐个加；球的半径由个数二分；均匀球叠高斯切小份量方均根，二分 s；t 由平的边（正态分布函数的数值积分）找九成和一成',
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
    const dipAngle = (q: number): number => bisect((a) => transfer(187 / HBAR_C, a) - q, 1, 180);
    /** 方均根半径是 size 的整齐的球，头一个零点在多少度。 */
    const sharpAngle = (size: number): number => {
      const radius = bisect((x) => rms(solid(x)) - size, 1, 8);
      return dipAngle(firstZero(solid(radius), 4)!);
    };
    const sharp = sharpAngle(2.47);
    const real = dipAngle(1.83);
    check(sharp < 138 && real > 138, 'p2：整齐的球该看见，真的凹够不到');
    agree(real - 138, 12, 'p2：还差十二度', 3e-2);
    agree(sharpAngle(2.37), 102, 'p2：解答里照 2.37 飞米算', 1e-2);
    agree(transfer(181 / HBAR_C, 180), 1.83, 'p2：解答里的 181 兆电子伏', 5e-3);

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
    const list = [...Array<number>(20).fill(3.4), ...Array<number>(28).fill(3.4 + 0.12)];
    const whole48 = Math.sqrt(list.reduce((sum, r) => sum + r * r, 0) / list.length);
    // 正态分布的分布函数由密度数值积分，二分出九成的位置；对称，一成在另一边
    const phi = (x: number): number => {
      const n = 2000;
      let sum = 0;
      for (let i = 0; i < n; i++) sum += Math.exp(-((((i + 0.5) * x) / n) ** 2) / 2);
      return 0.5 + (sum * x) / n / Math.sqrt(2 * Math.PI);
    };
    const edge = 2 * bisect((x) => phi(x) - 0.9, 0, 4);
    agree(edge, 2.56, 'p4：t 和 s 的倍数', 2e-3);
    const thickness = (count: number, size: number): number => {
      const radius = bisect((x) => {
        let volume = 0;
        const n = 2000;
        for (let i = 0; i < n; i++) volume += 4 * Math.PI * (((i + 0.5) * x) / n) ** 2 * (x / n);
        return 0.16 * volume - count;
      }, 1, 10);
      const s = bisect((x) => stackedRms(solid(radius), gauss(x)) - size, 0.3, 1.5);
      return 2.56 * s;
    };
    const t40 = thickness(40, 3.39);
    const t48 = thickness(48, whole48);
    // 先把方均根半径取成 3.47，边差不到容差
    check(Math.abs(thickness(48, 3.47) - t48) < 0.02, 'p4：用 3.47 往下算也判对');
    // 忘了按 20 和 28 加权，直接取两个平方的平均，边超出容差
    const even = Math.sqrt((3.4 ** 2 + 3.52 ** 2) / 2);
    check(Math.abs(thickness(48, even) - t48) > 0.03, 'p4：不加权判错');
    // 常见错法：拿质子的或中子的当整个核，边都超出容差
    check(Math.abs(thickness(48, 3.4) - t48) > 0.1 && Math.abs(thickness(48, 3.52) - t48) > 0.1, 'p4：错法判错');

    if (process.argv.includes('--show')) console.log({ zeroSolid, zeroShell, peakSolid, peakShell, ratio, sharp, real, gain, bare, pulled, whole48, t40, t48 });

    return {
      p1: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p2: { type: 'tuple', value: [sharp, real] },
      p3: { type: 'tuple', value: [bare, pulled] },
      p4: { type: 'tuple', value: [whole48, t40, t48] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
