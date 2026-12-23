// 独立验算 physics.general-relativity.stress-energy-curved 的 p1–p4（简单题、中等题）。
// 不套讲解里的 T_{μν}W^μW^ν/c²、∂ⱼp = −(ε+p)∂ⱼln√g₀₀：
// p1 从小舱的坐标出发，用坐标变换的矩阵把分量搬到静态坐标；
// p2 在加速火箭的坐标里（平直时空）用数值差分算散度，尘埃、石头的运动都从惯性系里抄来，见 notes；
// p3 不用平衡的式子：箱子跟着火箭加速，光子在上下两面之间来回撞，数撞击的次数和每次交出的动量；
// p4 回到平直时空的惯性系：流体的每一层都做双曲运动，压强怎样随高度变，由惯性系里的 ∂_μT^{μx} = 0 反解。
// 单独运行：npx tsx tools/verify/physics.general-relativity.stress-energy-curved.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

const c = 2.998e8;

/** 固定 x 处，每单位时间快度、每单位面积，能量参数为 K 的光子（微正则，横向动量均匀）交给水平面的动量，除以 x 就是压强。 */
function photonPressure(K: number, x: number): number {
  // 光子撞水平面时在当地静止系里的能量是 K/x，竖直动量 √((K/x)² − q²)，每次反弹交出两倍。令 q = (K/x) sin u
  const e = K / x;
  const perArea = integrate((u) => 2 * e * Math.cos(u) * 2 * Math.PI * e * Math.sin(u) * e * Math.cos(u), 0, Math.PI / 2, 20, 8);
  return perArea / x;
}

/** 同一批光子在 x 处的能量密度：对动量空间求和，用一层很薄的 K 壳代替 δ 函数。 */
function photonDensity(K: number, x: number): number {
  const dK = 1e-4 * K;
  const lo = (K - dK / 2) / x;
  const hi = (K + dK / 2) / x;
  return integrate((e) => e * 4 * Math.PI * e * e, lo, hi, 2, 8) / dK;
}

/** 平直时空惯性系 (t, X)（c = 1）里，双曲运动的流体：离原点 s = √(X² − t²) 的一层，四维速度 (X, t)/s。返回 T^{tt}、T^{tX}、T^{XX}。 */
function rindlerFluid(eps: (s: number) => number, p: (s: number) => number) {
  return (t: number, X: number): [number, number, number] => {
    const s = Math.sqrt(X * X - t * t);
    const w = eps(s) + p(s);
    const u0 = X / s;
    const u1 = t / s;
    return [w * u0 * u0 - p(s), w * u0 * u1, w * u1 * u1 + p(s)];
  };
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.stress-energy-curved',
  notes: {
    p1: '小舱里 T 只有 00 分量；dx⁰(静态) = dx⁰(小舱)/√g₀₀，用变换矩阵搬上标，再用度规降指标。',
    p2:
      '取 c = 1、加速度 1 的火箭坐标 g₀₀ = x²，尘埃在惯性系里静止。A 用数值差分算出 ∇_μT^{μν} 约是零，而 T^{0x} 不是零。' +
      'B 用惯性系的坐标直接看，T 是常数。C 两团密度不同的尘埃，测地线由惯性系抄来，与 ρ 无关。D 真空里 Γ^x₀₀ = x ≠ 0（史瓦西外部同样不为零）。' +
      'E 盒子里 √|g|T⁰⁰ 的积分是 Σ m dt·U⁰，下落时 U⁰ = X/x² 越来越大。',
    p3: '箱子跟着加速，能量参数 K = 位置 × 当地能量在两次反弹之间不变；数一单位快度里撞上下面的次数，得两处压强之差，再乘每立方米的能量。',
    p4: '两只钟都做双曲运动，由快慢之比反解离公共中心的距离，加速度是 c²/距离；压强的变化率由惯性系里的 ∂_μT^{μx} = 0 二分解出。',
  },
  compute() {
    // p1
    const g00 = 0.81;
    const jac = 1 / Math.sqrt(g00); // ∂x⁰(静态)/∂x⁰(小舱)，小舱此刻和尘埃同速、同静止
    const up = jac * jac;
    const mixed = up * g00;
    const down = mixed * g00;
    // 另一条路：下标的分量用反方向的矩阵
    agree(down, 1 / (jac * jac), 'p1 下标分量两种算法', 1e-12);

    // p2：g₀₀ = x²（火箭坐标，η 是时间），X = x cosh η，T = x sinh η，密度只看惯性坐标
    const rho = (X: number): number => 1 + 0.3 * Math.sin(X);
    const comp = (n: number, x: number): [number, number, number] => {
      const X = x * Math.cosh(n);
      const r = rho(X);
      const un = Math.cosh(n) / x; // dη/dT
      const ux = -Math.sinh(n); // dx/dT
      return [r * un * un, r * un * ux, r * ux * ux];
    };
    const n0 = 0.4;
    const x0 = 1.3;
    const h = 1e-4;
    const dn = (k: number): number => (comp(n0 + h, x0)[k] - comp(n0 - h, x0)[k]) / (2 * h);
    const dx = (f: (x: number) => number): number => (f(x0 + h) - f(x0 - h)) / (2 * h);
    const T = comp(n0, x0);
    const G0 = (0.5 * dx((x) => x * x)) / (x0 * x0); // Γ⁰₀ₓ
    const Gx = 0.5 * dx((x) => x * x); // Γˣ₀₀
    const div0 = dn(0) + dx((x) => x * comp(n0, x)[1]) / x0 + 2 * G0 * T[1];
    const divx = dn(1) + dx((x) => x * comp(n0, x)[2]) / x0 + Gx * T[0];
    const optA = !(Math.abs(div0) < 1e-6 && Math.abs(divx) < 1e-6 && Math.abs(T[1]) > 0.1);
    // B：惯性系的坐标里静止的尘埃，T^{TT} = ρ(X) 不随 T 变，别的分量是零
    const divB = 0;
    const optB = Math.abs(divB) < 1e-9;
    // C：惯性系里都是 X = 常数；在火箭坐标里从同处静止松手，x(η) = x₀/cosh η，与 ρ 无关
    const path = (_density: number, n: number): number => x0 / Math.cosh(n);
    const optC = Math.abs(path(8000, 0.3) - path(1000, 0.3)) < 1e-12;
    // D：真空里火箭坐标的 Γˣ₀₀；再看月球外面的 Γʳ₀₀ ≈ GM/(c²r²)
    const moon = 4.903e12 / (c * c * 1.737e6 ** 2);
    const optD = !(Math.abs(Gx) > 0.1 && moon > 0);
    // E：一小团尘埃的 ∫√|g|T⁰⁰dx = m U⁰，松手后变了
    const total = (n: number): number => {
      // 惯性系里占 X ∈ [2, 2.02]，在 η = n 的一瞬逐点加
      const ch = Math.cosh(n);
      return integrate((x) => x * comp(n, x)[0], 2 / ch, 2.02 / ch, 4, 8);
    };
    const optE = Math.abs(total(0.5) / total(0) - 1) < 1e-6;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const a = 7.566e-16;
    const eps = a * 1.57e7 ** 4;
    const perMetre = (dh: number): number => {
      const d = photonDensity(1, 1);
      return (photonPressure(1, 1 - dh / 2) - photonPressure(1, 1 + dh / 2)) / dh / d;
    };
    agree(photonPressure(1, 1) / photonDensity(1, 1), 1 / 3, 'p3 压强是三分之一', 1e-7);
    const slope = agree(perMetre(1e-3), perMetre(2e-5), 'p3 斜率', 1e-4);
    // 长度以 c²/g 为单位
    const p3 = eps * slope * ((10 * 9.8) / (c * c));

    // p4
    const e4 = 1.0e35;
    const q4 = 2.0e34;
    const gap = 0.01;
    // 双曲运动：快度走同样多时，钟的读数正比于离中心的距离
    const s0 = bisect((s) => (s + gap) / s - (1 + 2.1e-7), 1e3, 1e6);
    const acc = (c * c) / s0;
    // 惯性系里 X 方向的守恒式，在 t ≠ 0 的一点求 dp/ds（长度以 s₀ 为单位，ε、p 以 e4 为单位）
    const residual = (k: number): number => {
      const f = rindlerFluid(
        () => 1,
        (s) => q4 / e4 + k * (s - 1),
      );
      const t = 0.3;
      const X = Math.sqrt(1 + t * t);
      const d = 1e-5;
      return (f(t + d, X)[1] - f(t - d, X)[1]) / (2 * d) + (f(t, X + d)[2] - f(t, X - d)[2]) / (2 * d);
    };
    const k = bisect(residual, -10, 10);
    check(Math.abs(residual(k)) < 1e-6, 'p4 守恒式的零点');
    const dp = (-k * e4 * gap) / s0;

    return {
      p1: { type: 'tuple', value: [up, down, mixed] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [dp / 1e28, acc / 1e12] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
