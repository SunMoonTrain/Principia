// 独立验算 physics.thermal-physics.brownian-motion 的 p1–p4（简单题、中等题）。
// 不直接代 D = k_BT/b：把朗之万方程 m·dv/dt = −b·v + ξ（ξ 取白噪声，强度由平衡态 m⟨v²⟩ = k_BT 定为 2b·k_BT）写成二阶矩的方程组
//   d⟨x²⟩/dt = 2⟨xv⟩，d⟨xv⟩/dt = ⟨v²⟩ − (b/m)⟨xv⟩，d⟨v²⟩/dt = −2(b/m)⟨v²⟩ + 2b·k_BT/m²，
// 用龙格-库塔法积分到 t = 40·m/b，由最后一段 ⟨x²⟩ 的斜率除以 2 得 D。小球的 b 取斯托克斯定律 6πηr，质量按密度 1.05e3 kg/m³ 的球（D 与它无关，p2 的 E 单独试）。
// p3、p1 都是「给出半径或 k_B 求 D」再二分反解。常量没给时 k_B = 1.380649e-23 J/K。
// 另外核对讲解、例题里的数：例 1、例 2、误区第三条、证明里略去的一段、随机游走穿过平面的通量；以及真实的水里（带着水一起加速）⟨x²⟩ 偏离 2Dt 多少。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.brownian-motion.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, rk4 } from './physics.electromagnetism._es.ts';

const KB = 1.380649e-23;

const stokes = (eta: number, r: number): number => 6 * Math.PI * eta * r;
const ballMass = (r: number, rho = 1.05e3): number => (rho * 4 * Math.PI * r ** 3) / 3;

/** 积分二阶矩方程组，返回扩散系数。时间以 m/b、长度平方以 kT·m/b² 为单位，免得数太小。 */
function diffusionByMoments(kT: number, b: number, m: number): number {
  // 从平衡态出发：⟨x²⟩ = 0，⟨xv⟩ = 0，⟨v²⟩ = 1（以 kT/m 为单位）
  const rhs = (_t: number, y: number[]): number[] => [2 * y[1], y[2] - y[1], -2 * y[2] + 2];
  const s30 = rk4(rhs, [0, 0, 1], 0, 30, 6000);
  const s40 = rk4(rhs, s30, 30, 40, 2000);
  const slope = (s40[0] - s30[0]) / 10; // 单位 (kT·m/b²)/(m/b)
  const tau = m / b;
  return ((slope * ((kT * m) / (b * b))) / tau) / 2;
}

const D = (T: number, eta: number, r: number, rho?: number, k = KB): number => diffusionByMoments(k * T, stokes(eta, r), ballMass(r, rho));

/** ⟨x²⟩ 在任意时刻（同一个模型，解析积分），用来核讲解里的数。 */
const msd = (kT: number, b: number, m: number, t: number): number => ((2 * kT) / b) * (t - (m / b) * -Math.expm1((-b * t) / m));

const near = (x: number, a: number, tol: number, what: string): void => check(Math.abs(x - a) <= tol, `${what}：${x}，稿里约 ${a}`);

export const verification: Verification = {
  lesson: 'physics.thermal-physics.brownian-motion',
  notes: {
    p1: '取 T = 298 K、η = 0.89e-3 Pa·s、单个分子半径 3 nm，由矩方程数值求 D；二分找 D 减半的球的半径，质量（密度相同）之比就是分子数。换半径 5 nm、T = 310 K 再算，结果一样。',
    p2: '逐条取数：A 沿 (x+y)/√2 的均方位移 = (⟨x²⟩+⟨y²⟩)/2 + ⟨xy⟩ = 2Dt（错）；B 半径 0.2、0.5、2 μm，由 2Dt = (2r)² 求 t，两两求幂次，都是 3（对）；C 两颗独立，差的平方平均 = 2Dt + 2Dt（对，另用两条独立随机游走枚举 8 步核对）；D D 变为 (313/293)·(1.00/0.65) ≈ 1.64 倍（错）；E 密度加倍，D 不变（错）。',
    p3: '把 k_B 当未知数：给 k_B 算出 D，水平面里 30 s 的均方距离是两个方向之和 2·(2D·30)；二分到等于 46.0 μm²，N_A = R/k_B。',
    p4: '匀速漂移时 b = F/v，把 b 代进矩方程数值求 D；半径之比由各自的 b 二分反解斯托克斯定律得到。',
  },
  compute() {
    // ---------- 讲解、例题里的数 ----------
    const T = 298;
    const eta = 0.89e-3;
    const r = 0.5e-6;
    const b = stokes(eta, r);
    const m = ballMass(r);
    const d1 = agree(D(T, eta, r), (KB * T) / b, '例 1 的 D：矩方程与 kT/b', 1e-9);
    near(b, 8.4e-9, 0.05e-9, '例 1 b');
    near(d1, 4.9e-13, 0.05e-13, '例 1 D');
    near(Math.sqrt(2 * d1), 0.99e-6, 0.005e-6, '例 1 一秒');
    near(Math.sqrt(120 * d1), 7.7e-6, 0.05e-6, '例 1 一分钟');
    near(m, 5.5e-16, 0.05e-16, '例 1 质量');
    const v = Math.sqrt((3 * KB * T) / m);
    near(v, 4.7e-3, 0.05e-3, '例 1 方均根速率');
    near(m / b, 6.6e-8, 0.05e-8, 'm/b');
    near((v * m) / b, 0.3e-9, 0.05e-9, '每次挪开');
    near(d1 * 5, 2.5e-12, 0.05e-12, '例 2 D');
    const days = 1e-4 / (2 * 5 * d1) / 86400;
    check(days / 30.4 > 7 && days / 30.4 < 8.5, `例 2：${days} 天`);
    near(Math.sqrt(2 * d1 * 0.01), 1e-7, 0.05e-7, '误区三');
    const lost = 1 - msd(KB * T, b, m, 1) / (2 * d1);
    check(lost > 0 && lost < 1e-7, `模型里 1 秒略去的那一段占 ${lost}`);
    // 真实的水：长时间渐近式 ⟨x²⟩ ≈ 2Dt[1 − 2√(τ_f/(πt))]，τ_f = r²ρ_水/η（由速度关联的 t^(−3/2) 长尾积分两次得到）
    const tauF = (r * r * 1000) / eta;
    const real = 2 * Math.sqrt(tauF / (Math.PI * 1));
    check(real > 5e-4 && real < 7e-4, `真实的水里 1 秒时偏离 2Dt 的相对大小 ${real}（比 1e-7 大得多）`);
    // thm-walk-diffusion：格点上的占据数按「一半往上、一半往下」走一步，穿过平面的净通量
    const a = 1;
    const tau = 1;
    const rho1 = (z: number): number => 100 - 0.3 * z;
    const up = 0.5 * a * rho1(-a / 2);
    const down = 0.5 * a * rho1(a / 2);
    agree((up - down) / tau, ((a * a) / (2 * tau)) * 0.3, '随机游走的通量 = −(a²/2τ)dρ₁/dz', 1e-12);

    // ---------- 难题、思考题里的数 ----------
    // p6（3）：t = m/b 时的均方根距离；短时间约是 (kT/m)t²；差的上界
    near(Math.sqrt(msd(KB * T, b, m, m / b)), 1.5e-10, 0.06e-10, 'p6 t = m/b 时');
    const tiny = (1e-4 * m) / b;
    check(Math.abs(msd(KB * T, b, m, tiny) / (((KB * T) / m) * tiny * tiny) - 1) < 1e-3, 'p6 短时间');
    for (const u of [0.01, 1, 5, 100]) {
      const gap = 2 * d1 * ((u * m) / b) - msd(KB * T, b, m, (u * m) / b);
      check(gap > 0 && gap <= ((2 * d1 * m) / b) * (1 + 1e-9), `p6 差的上界，u = ${u}`);
    }
    // p5：平衡分布下，扩散流和漂移流处处抵消（数值求导）
    const F5 = 3e-15;
    const rho5 = (z: number): number => Math.exp((-F5 * z) / (KB * T));
    for (const z of [0, 1e-6, 5e-6]) {
      const h = 1e-10;
      const up5 = (-d1 * (rho5(z + h) - rho5(z - h))) / (2 * h);
      check(Math.abs(up5 / ((rho5(z) * F5) / b) - 1) < 1e-6, `p5 两股流，z = ${z}`);
    }
    // p8：扩散时间、组织的厚度（量级估算和另一面不透氧的稳态解）、气管
    near((1e-4) ** 2 / (2 * 2e-9), 2.5, 1e-9, 'p8 0.1 毫米');
    near(0.1 ** 2 / (2 * 2e-9) / 86400, 29, 0.5, 'p8 10 厘米（天）');
    const L8 = Math.sqrt((2e-9 * 0.25) / 3e-3);
    near(L8, 4e-4, 0.1e-4, 'p8 厚度');
    near(L8 * Math.SQRT2, 5.8e-4, 0.05e-4, 'p8 稳态解的厚度');
    const gain = Math.sqrt((2e-5 / 2e-9) * (8.7 / 0.25));
    near(gain, 600, 15, 'p8 气管的倍数');
    check(gain * L8 > 0.2 && gain * L8 < 0.3, `p8 气管 ${gain * L8} m（二十多厘米）`);
    // 人安静时每分钟约 250 mL 氧、70 kg、密度约水：每立方米每秒的摩尔数
    near(250e-6 / 60 / 0.0224 / 0.07, 3e-3, 0.5e-3, 'p8 用氧');

    // ---------- p1 ----------
    const count = (T0: number, r0: number): number => {
      const target = D(T0, 0.89e-3, r0) / 2;
      const R = bisect((x) => D(T0, 0.89e-3, x) - target, r0, 10 * r0);
      return ballMass(R) / ballMass(r0);
    };
    const n1 = count(298, 3e-9);
    agree(count(310, 5e-9), n1, 'p1 换数再算', 1e-6);
    check(Math.abs(n1 - Math.round(n1)) < 1e-5, `p1 分子数 ${n1}`);

    // ---------- p2 ----------
    const d = D(293, 1.0e-3, r);
    const t = 5;
    const along = 0.5 * (2 * d * t) + 0.5 * (2 * d * t); // ⟨xy⟩ = 0
    const optA = Math.abs(along / (2 * Math.SQRT2 * d * t) - 1) < 1e-9;
    const need = (x: number): number => (2 * x) ** 2 / (2 * D(293, 1.0e-3, x));
    const power = (x: number, y: number): number => Math.log(need(y) / need(x)) / Math.log(y / x);
    const optB = [power(0.2e-6, 0.5e-6), power(0.5e-6, 2e-6)].every((p) => Math.abs(p - 3) < 1e-9);
    // 两条独立的 8 步随机游走，全部枚举：⟨(x₁−x₂)²⟩ 对 ⟨x₁²⟩ 的倍数
    let sum = 0;
    let one = 0;
    const pos = (bits: number): number => {
      let s = 0;
      for (let i = 0; i < 8; i++) s += (bits >> i) & 1 ? 1 : -1;
      return s;
    };
    for (let i = 0; i < 256; i++) {
      one += pos(i) ** 2 / 256;
      for (let j = 0; j < 256; j++) sum += (pos(i) - pos(j)) ** 2 / 65536;
    }
    const optC = Math.abs((sum / one) * (2 * d * t) - 4 * d * t) < 1e-9 * d * t;
    const warm = D(313, 0.65e-3, r) / D(293, 1.0e-3, r);
    check(Math.abs(warm - 1.64) < 0.01, `p2 D：${warm} 倍`);
    const optD = Math.abs(warm - 1.07) < 0.03;
    const optE = Math.abs(D(293, 1.0e-3, r, 2.1e3) / d - 0.5) < 1e-3;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const plane = (k: number): number => 2 * (2 * D(290, 1.1e-3, 0.53e-6, undefined, k) * 30);
    const k3 = bisect((k) => plane(k) / 46.0e-12 - 1, 0.5e-23, 5e-23);
    const p3 = 8.314 / k3 / 1e23;
    // 常见错答：当成一个方向（2Dt）、当成空间里（6Dt）、把 0.53 当直径；四舍五入到三位的正确答案应判对，这些应判错
    const right = Number(p3.toPrecision(3));
    check(Math.abs(right - 5.72) < 1e-9, `p3 三位有效数字 ${right}`);
    for (const wrong of [p3 / 2, p3 * 1.5, p3 * 2]) check(Math.abs(wrong - p3) > 0.1, `p3 错答 ${wrong}`);

    // ---------- p4 ----------
    const F = 1.602e-19;
    const bK = F / 7.62e-8;
    const bLi = F / 4.01e-8;
    const dK = diffusionByMoments(4.116e-21, bK, 6.5e-26) / 1e-9;
    const radius = (coef: number): number => bisect((x) => stokes(0.89e-3, x) / coef - 1, 1e-11, 1e-8);
    const ratio = radius(bLi) / radius(bK);

    return {
      p1: { type: 'number', value: Math.round(n1) },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [dK, ratio] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
