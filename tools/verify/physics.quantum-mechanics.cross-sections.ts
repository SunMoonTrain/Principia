// 独立验算 physics.quantum-mechanics.cross-sections 的 p1–p4（简单题、中等题）。
// 不套讲解的 e^{−nσx}、卢瑟福公式、|f|² 的积分式：
// p1 把镉切成极薄的层，一层层乘剩下的比例；p3 由能量、角动量守恒的径向积分算每条轨道的偏角，
// 再由「挨着的两条轨道之间的圆环送进多大的一圈方向」数微分截面；p4 在球面上逐格把 |f|² 加起来。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.cross-sections.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
const abs2 = (a: C) => a[0] ** 2 + a[1] ** 2;
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];

/** 排斥势能 κ/r（κ/E = d）下瞄准距离 b 的轨道偏多少（弧度）：径向积分，令 u = 1/r = u_m(1 − s²) 去掉端点的奇性。 */
function deflection(b: number, d: number): number {
  const um = (-d + Math.sqrt(d * d + 4 * b * b)) / (2 * b * b); // 最近点：1 − b²u² − du = 0
  const swept = integrate((s) => (2 * b * Math.sqrt(um)) / Math.sqrt(b * b * um * (2 - s * s) + d), 0, 1);
  return Math.PI - 2 * swept;
}

/** 偏到 θ 附近的微分截面：二分出两条轨道，圆环面积除以立体角。 */
function rate(theta: number, d: number): number {
  const h = 1e-4;
  const at = (t: number) => bisectN((b) => deflection(b, d) - t, 1e-3 * d, 100 * d);
  const [near, far] = [at(theta + h), at(theta - h)];
  return (Math.PI * (far ** 2 - near ** 2)) / (2 * Math.PI * (Math.cos(theta - h) - Math.cos(theta + h)));
}

const rad = (x: number) => (x * Math.PI) / 180;

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.cross-sections',
  notes: {
    p1: '逐层相乘（每层 0.1 nm）到剩千分之一，0.5920 mm。常见的错：薄靶式子 nσx = 0.999 得 0.0856；用 log₁₀ 得 0.257；都在容差以外。',
    p2: 'A 面积之比乘个数 = 5（对）；B 两个能量下逐条轨道算出的 20° 与 90° 之比相同（错）；C 两组只差辐角的振幅，用差分算大球面上的流，个数相同（对）；D 实势能的例子：两个分波相移相等，cosθ = −1/3 处 f = 0，而弹性总截面等于由 Im f(0) 算的全部截面，没有吸收（错）；E nσx = 0.001 加到 0.002，碰过一次的比例之比 1.999（对）。',
    p3: '轨道逐条算出 45° 与 120° 之比 26.228。填 1361、2127。常见的错：能量按一次方得 1701，乘 0.64 得 871，幂次写成 sin²得 266，都判错；第二空由四舍五入后的 1361 再除 0.64 仍是 2127。',
    p4: '球面上 1.58 b、0.788。常见的错：丢干涉项得一半 0.500；把 cos²θ 的平均当 1/2 得 1.73 b；都在容差以外。',
  },
  compute() {
    // ---------- p1（m）----------
    const perLayer = 4.63e28 * 1e-10 * 2.52e3 * 1e-28; // 0.1 nm 一层里各原子挡住的面积之和，占正面的几成
    let left = 1;
    let layers = 0;
    while (left > 1e-3) {
      left *= 1 - perLayer;
      layers++;
    }
    const p1 = (Math.log(1e-3) / Math.log1p(-perLayer)) * 1e-10 * 1e3;
    check(Math.abs(layers * 1e-7 - p1) < 2e-7, 'p1：逐层数出来的和对数一致');

    // ---------- p2 ----------
    const optA = Math.abs((1e22 * 5e-28) / 1e-6 - 5) < 1e-9;
    const shape = (d: number) => rate(rad(20), d) / rate(rad(90), d);
    const optB = shape(0.5) > shape(1) * (1 + 1e-3);
    // C：数流。ψ = f e^{ikr}/r，用差分求 Im(ψ* ∂ψ/∂r) r²/k
    const flux = (f: C, k: number, r: number) => {
      const psi = (x: number): C => {
        const e = mul(f, [Math.cos(k * x), Math.sin(k * x)]);
        return [e[0] / x, e[1] / x];
      };
      const h = 1e-5;
      const [p, m, c] = [psi(r + h), psi(r - h), psi(r)];
      const dr: C = [(p[0] - m[0]) / (2 * h), (p[1] - m[1]) / (2 * h)];
      return ((c[0] * dr[1] - c[1] * dr[0]) * r * r) / k;
    };
    const optC = [0.3, 1, 2, 3].every((t) => {
      const f: C = [1 + Math.cos(t), 0.4 * Math.sin(t)];
      const turned = mul(f, [Math.cos(5 * t), Math.sin(5 * t)]); // 辐角随方向变
      return Math.abs(flux(f, 2, 50) - flux(turned, 2, 50)) < 1e-6 * abs2(f);
    });
    // D：k = 1，δ₀ = δ₁ = δ，f = e^{iδ} sinδ (1 + 3cosθ)，cosθ = −1/3 处为 0
    const delta = 0.7;
    const f = (c: number): C => {
      const s = Math.sin(delta) * (1 + 3 * c);
      return [Math.cos(delta) * s, Math.sin(delta) * s];
    };
    const elastic = 2 * Math.PI * integrate((c) => abs2(f(c)), -1, 1);
    const removed = 4 * Math.PI * f(1)[1];
    agree(elastic, removed, 'p2 D：弹性截面等于束里少掉的全部', 1e-9);
    const optD = !(abs2(f(-1 / 3)) < 1e-20 && Math.abs(elastic - removed) < 1e-6);
    const once = (u: number) => u * Math.exp(-u);
    const optE = Math.abs(once(0.002) / once(0.001) - 2) < 0.01;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const first = (51.9 * rate(rad(45), 1)) / rate(rad(120), 1);
    const second = (51.9 * rate(rad(45), 1 / 0.8)) / rate(rad(120), 1); // d ∝ 1/E
    check(Math.round(Math.round(first) / 0.64) === Math.round(second), 'p3：先舍入再算第二空也一样');

    // ---------- p4 ----------
    const amp = (c: number): C => [2.46 + 2.57 * c, 2.07 + 0.45 * c];
    const over = (lo: number, hi: number) => {
      const n = 4000;
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const t = lo + ((i + 0.5) * (hi - lo)) / n;
        sum += abs2(amp(Math.cos(t))) * 2 * Math.PI * Math.sin(t) * ((hi - lo) / n);
      }
      return sum;
    };
    const rich = (lo: number, hi: number) => {
      // 中点法误差按格宽平方：再细一倍外推
      const coarse = over(lo, (lo + hi) / 2) + over((lo + hi) / 2, hi);
      const once1 = over(lo, hi);
      return (4 * coarse - once1) / 3;
    };
    const total = rich(0, Math.PI);
    const front = rich(0, Math.PI / 2);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [first, second] },
      p4: { type: 'tuple', value: [total / 100, front / total] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
