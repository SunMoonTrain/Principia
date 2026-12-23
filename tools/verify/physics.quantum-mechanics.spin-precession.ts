// 独立验算 physics.quantum-mechanics.spin-precession 的 p1–p4（简单题、中等题）。
// 不套讲解里的进动公式、cos(α/2) 和 sin²θ sin²(ωt/2)：状态一律由 iħψ′ = −γB·S ψ 用四阶龙格-库塔一步步积出来。
// p1 在两个磁场里各积一个周期，由自旋回到原方向的时刻反求磁场，再相减；
// p2 逐项积分：A 用两个相反的 γ，B、E 只看读数和概率，C 把两路真的叠起来，D 用忽大忽小、还会变成 0 的磁场；
// p3 两路分别积分，自旋开始时的方向在球面上均匀取，出口的亮度取平均；
// p4 线圈的电流由「没有导引磁场时正好全翻」用二分定出来，再加上导引磁场重积一遍。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.spin-precession.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 状态 a|↑⟩+b|↓⟩，依次是 Re a、Im a、Re b、Im b。 */
type S = [number, number, number, number];
type Field = (t: number) => [number, number, number];

/** ψ′ = (iγ/2)(B·σ)ψ。σ 由 S₊|↓⟩=|↑⟩ 拼出：(B·σ)₁₂ = Bx − iBy。 */
function slope(g: number, b: [number, number, number], s: S): S {
  const [x, y, z] = b;
  const [ar, ai, br, bi] = s;
  const ur = z * ar + x * br + y * bi;
  const ui = z * ai + x * bi - y * br;
  const dr = x * ar - y * ai - z * br;
  const di = x * ai + y * ar - z * bi;
  return [(-g / 2) * ui, (g / 2) * ur, (-g / 2) * di, (g / 2) * dr];
}
function evolve(g: number, field: Field, T: number, s0: S, n = 2000): S {
  const h = T / n;
  let s = s0;
  const go = (k: S, c: number): S => [s[0] + c * k[0], s[1] + c * k[1], s[2] + c * k[2], s[3] + c * k[3]];
  for (let i = 0; i < n; i++) {
    const t = i * h;
    const k1 = slope(g, field(t), s);
    const k2 = slope(g, field(t + h / 2), go(k1, h / 2));
    const k3 = slope(g, field(t + h / 2), go(k2, h / 2));
    const k4 = slope(g, field(t + h), go(k3, h));
    s = [0, 1, 2, 3].map((j) => s[j]! + (h / 6) * (k1[j]! + 2 * k2[j]! + 2 * k3[j]! + k4[j]!)) as S;
  }
  return s;
}
/** 平均自旋的方向 (⟨σx⟩,⟨σy⟩,⟨σz⟩)。 */
const arrow = ([ar, ai, br, bi]: S): [number, number, number] => [
  2 * (ar * br + ai * bi),
  2 * (ar * bi - ai * br),
  ar * ar + ai * ai - br * br - bi * bi,
];
const state = (t: number, p: number): S => [Math.cos(t / 2), 0, Math.sin(t / 2) * Math.cos(p), Math.sin(t / 2) * Math.sin(p)];
const norm2 = (s: S): number => s.reduce((q, x) => q + x * x, 0);
const plusX = state(Math.PI / 2, 0);

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.spin-precession',
  notes: {
    p1: '两处磁场各用二分找到「一个读数周期正好转一圈」的那个磁场，相减得 75.15 nT，取 75.2。用角频率代 42.58（漏 2π）得 472 或 12.0，按半角得 150，都判错。',
    p2: 'A：两个相反的 γ，积出来 y 分量正好相反、x 分量相同，对；B：S_x 的读数只有两个，变的是概率，错；C：两路各乘 −1，叠加后亮度仍是 1，错；D：磁场忽大忽小（含变到 0），⟨S_z⟩ 不变，对；E：朝上的概率一直是 1/2，错。',
    p3: '自旋方向在球面上均匀取，两路叠加求平均亮度，得 0.643。以为转一圈就复原、把半角写成整角得 0.081；直接用 cos²(α/2) 也是 0.081；都判错。',
    p4: '线圈磁场由二分得 1.3719 mT。加上 0.6 mT 后积分得 0.822。漏掉磁场变大使转角变大（只取 sin²θ）得 0.840，漏掉方向只算转角得 0.980，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const gp = 2 * Math.PI * 42.58e6;
    /** 找磁场，使自旋在一个读数周期里正好转回来（在 40 到 60 微特里二分）。 */
    const fieldFor = (f: number): number => {
      let [lo, hi] = [40e-6, 60e-6];
      const turned = (B: number): number => {
        const [x, y] = arrow(evolve(gp, () => [0, 0, B], 1 / f, plusX, 400));
        return Math.atan2(-y, x); // γ>0、磁场朝上时顺时针转，多转为正
      };
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (turned(mid) < 0) lo = mid;
        else hi = mid;
      }
      return lo;
    };
    const dB = (fieldFor(2047.2) - fieldFor(2044.0)) * 1e9;

    // ---------- p2 ----------
    let a = true;
    let bMean = false;
    let e = false;
    for (let k = 1; k <= 40; k++) {
      const T = k * 0.17;
      const el = evolve(-1.76, () => [0, 0, 1], T, plusX, 600);
      const po = evolve(1.76, () => [0, 0, 1], T, plusX, 600);
      const [u, v] = [arrow(el), arrow(po)];
      if (Math.abs(u[0] - v[0]) > 1e-8 || Math.abs(u[1] + v[1]) > 1e-8) a = false;
      if (T < 1.7 && !(u[1] > 0 && v[1] < 0)) a = false; // 电子逆时针、正电子顺时针
      if (Math.abs(u[0]) < 0.9) bMean = true; // 平均值确实连续地变，但读数是 S_x 的本征值
      if ((1 + u[2]) / 2 > 1 - 1e-6) e = true;
    }
    check(bMean, 'p2 B：平均值在变');
    const sx = [0.5, -0.5]; // S_x/ħ 的本征值：读数只有这两个
    const b = sx.some((x) => Math.abs(x) < 0.4);
    let c = false;
    for (const [t, p] of [[0.3, 1], [1.2, 4], [2.5, 2.2]] as const) {
      const s0 = state(t, p);
      const one = evolve(1, () => [0, 0, 1], 2 * Math.PI, s0, 4000);
      const two = evolve(1, () => [1, 0, 0], 2 * Math.PI, s0, 4000);
      const sum = one.map((x, j) => (x + two[j]!) / 2) as S;
      if (norm2(sum) < 0.5) c = true;
    }
    let d = true;
    for (const t0 of [0, 0.4, 1.3, Math.PI / 2, 2.8, Math.PI]) {
      const s0 = state(t0, 0.7);
      for (const T of [1, 3.3, 7]) {
        const s = evolve(-1.3, (t) => [0, 0, 1 + Math.sin(5 * t * t)], T, s0, 6000);
        if (Math.abs(arrow(s)[2] - Math.cos(t0)) > 1e-7) d = false;
      }
    }

    // ---------- p3 ----------
    const g = 1.832e8;
    const v3 = 6.626e-34 / (1.675e-27 * 0.144e-9);
    const len = 0.03; // 路程随便取，磁场跟着定
    const B3 = 150e-6 / len;
    let bright = 0;
    let count = 0;
    for (let i = 0; i < 20; i++)
      for (let j = 0; j < 8; j++) {
        const s0 = state(Math.acos(1 - (2 * (i + 0.5)) / 20), (j * Math.PI) / 4);
        const s = evolve(-g, () => [0, 0, B3], len / v3, s0, 1500);
        bright += norm2(s.map((x, q) => (x + s0[q]!) / 2) as S);
        count++;
      }
    const p3 = bright / count;

    // ---------- p4 ----------
    const T4 = 0.01 / 800;
    const down = (Bx: number, Bz: number): number => {
      const s = evolve(-g, () => [Bx, 0, Bz], T4, [1, 0, 0, 0]);
      return s[2] * s[2] + s[3] * s[3];
    };
    // 第一次全翻：朝下的概率由升转降的地方，用自旋的 y 分量变号来二分
    let [lo, hi] = [0.5e-3, 2.5e-3];
    const y0 = (Bx: number): number => arrow(evolve(-g, () => [Bx, 0, 0], T4, [1, 0, 0, 0]))[1];
    const sign = Math.sign(y0(lo));
    for (let i = 0; i < 50; i++) {
      const mid = (lo + hi) / 2;
      if (Math.sign(y0(mid)) === sign) lo = mid;
      else hi = mid;
    }
    check(down(lo, 0) > 1 - 1e-9, 'p4：没有导引磁场时全翻');
    check(Math.abs(down(lo, 0.6e-3) - down(-lo, 0.6e-3)) < 1e-9, 'p4：线圈磁场朝 +x、−x 一样');
    const p4 = down(lo, 0.6e-3);

    return {
      p1: { type: 'number', value: dB },
      p2: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
