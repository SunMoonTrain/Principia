// 独立验算 physics.analytical-mechanics.noether-theorem 的 p1–p4（简单题、中等题）。
// 拉格朗日量由质点的直角坐标数值地算出；守恒量积分一段运动核对；
// 引力场的对称性看力和力矩在随机点上是不是处处为零；再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.noether-theorem.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import {
  agree,
  bisect,
  chosen,
  gradient,
  integrateTo,
  integrateUntil,
  lagrangian,
  random,
  systemDerivative,
  velocities,
  type System,
  type Vec,
} from './physics.analytical-mechanics._mech.ts';

const rnd = random(1918);

/** 广义动量 p_j = ∂L/∂q̇_j（数值求导）。 */
const momenta = (sys: System, q: Vec, qd: Vec, t: number): Vec =>
  gradient((v) => lagrangian(sys, q, v, t), qd);

/** 一圈均匀的物质（半径 a、高度 h）的引力势，用 400 个点代替，离得不近时和真的圆环相差可以忽略。 */
const ring =
  (a: number, h: number) =>
  ([x, y, z]: Vec): number => {
    let s = 0;
    for (let i = 0; i < 400; i++) {
      const t = (2 * Math.PI * i) / 400;
      s -= 1 / Math.hypot(x - a * Math.cos(t), y - a * Math.sin(t), z - h);
    }
    return s / 400;
  };

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.noether-theorem',
  notes: {
    p1: '空气当作地球表面上的质点，用纬度和经度作坐标，从回归线随地面转的状态出发，由一个只依赖纬度的势能推向赤道，积分到赤道，量它一天比地面落后多少；赤道周长由 2083/(1 − 0.917) 定；和 2083·1.917 核对。',
    p2: '平板取 V = |z|，圆柱取 ln ρ，球取 −1/r，圆锥用 12 圈越往上越小的圆环，轮胎用一圈圆环。在随机点上数值求力和力矩：L_z 的变化率要处处为零，p_x、p_z、L_x 的变化率都要有不为零的地方；再对圆锥、轮胎各积分一段运动核对。',
    p3: '随便取一个只依赖 ρ 和 φ − kz 的势能，积分一段运动确认 p_φ + p_z/k 守恒（L_z、p_z 各自在变）；再由守恒量对 ż 二分求解。',
    p4: '质点 (x, y)、V = (x² + 4y²)/2，按达朗贝尔原理积分到 t = π/4，算 xẏ − yẋ。',
  },
  compute() {
    // p1：q = (纬度, 经度)，地球半径取 1，一天取 1
    const Omega = 2 * Math.PI;
    const earth: System = {
      masses: [1],
      positions: ([lat, lon]) => [[Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)]],
      potential: ([lat]) => 30 * Math.sin(lat) ** 2,
    };
    const lat0 = Math.acos(0.917);
    const spin0 = momenta(earth, [lat0, 0], [0, Omega], 0)[1];
    const atEquator = integrateUntil(systemDerivative(earth), [lat0, 0, 0, Omega], 0, 1e-4, 5, (_t, y) => y[0]);
    if (!atEquator) throw new Error('p1 空气没有到赤道');
    const rates = [atEquator.y[2], atEquator.y[3]];
    if (Math.abs(momenta(earth, [atEquator.y[0], atEquator.y[1]], rates, 0)[1] - spin0) > 1e-6) throw new Error('p1 角动量没有守恒');
    const circumference = 2083 / (1 - 0.917);
    const p1 = agree(circumference * (1 - rates[1] / Omega), 2083 * 1.917, 'p1 落后的英里数');

    // p2
    const cone = Array.from({ length: 12 }, (_, i) => ring(1 - i / 12, i / 12));
    const fields: ((r: Vec) => number)[] = [
      ([, , z]) => Math.abs(z),
      (r) => cone.reduce((acc, f) => acc + f(r) / 12, 0),
      ([x, y]) => Math.log(Math.hypot(x, y)),
      ring(1, 0),
      (r) => -1 / Math.hypot(...r),
    ];
    /** [L_z, p_x, p_z, L_x] 的变化率 */
    const change = (V: (r: Vec) => number, r: Vec): Vec => {
      const F = gradient(V, r).map((v) => -v);
      return [r[0] * F[1] - r[1] * F[0], F[0], F[2], r[1] * F[2] - r[2] * F[1]];
    };
    const far = (): Vec => {
      const v = [2 * rnd() - 1, 2 * rnd() - 1, 2 * rnd() - 1];
      return v.map((c) => (3 * c) / Math.hypot(...v));
    };
    const p2 = chosen(
      fields.map((V) => {
        const samples = Array.from({ length: 8 }, () => change(V, far()));
        const never = [0, 1, 2, 3].map((k) => samples.every((c) => Math.abs(c[k]) < 1e-7));
        return never[0] && !never[1] && !never[2] && !never[3];
      }),
    );
    for (const V of [fields[1], fields[3]]) {
      const sys: System = { masses: [1], positions: (q) => [q], potential: V };
      const y0 = [3, 0, 0.8, -0.2, 0.35, 0.15];
      const y1 = integrateTo(systemDerivative(sys), y0, 0, 3, 2e-2);
      const v1 = velocities(sys, [y1[0], y1[1], y1[2]], [y1[3], y1[4], y1[5]], 3);
      const Lz = [3 * 0.35, y1[0] * v1[1] - y1[1] * v1[0]];
      const Lx = [-0.8 * 0.35, y1[1] * v1[2] - y1[2] * v1[1]];
      if (Math.abs(Lz[1] - Lz[0]) > 1e-6) throw new Error('p2 L_z 没有守恒');
      if ([v1[0] + 0.2, v1[2] - 0.15, Lx[1] - Lx[0]].some((d) => Math.abs(d) < 1e-3)) throw new Error('p2 p_x、p_z、L_x 该变没变');
    }

    // p3：螺旋对称，m = 1、k = 2；q = (ρ, φ, z)
    const k = 2;
    const helix: System = {
      masses: [1],
      positions: ([rho, phi, z]) => [[rho * Math.cos(phi), rho * Math.sin(phi), z]],
      potential: ([rho, phi, z]) => 0.5 * rho * rho + 0.8 * rho * Math.cos(phi - k * z) + 0.3 * Math.sin(2 * (phi - k * z)),
    };
    const conserved = (q: Vec, qd: Vec): number => {
      const pp = momenta(helix, q, qd, 0);
      return pp[1] + pp[2] / k;
    };
    const qs = [1.1, 0.2, -0.3];
    const qds = [0.4, 1.5, 0.7];
    const end = integrateTo(systemDerivative(helix), [...qs, ...qds], 0, 3, 1e-3);
    const qe = Array.from(end.subarray(0, 3));
    const qde = Array.from(end.subarray(3));
    const before = momenta(helix, qs, qds, 0);
    const after = momenta(helix, qe, qde, 3);
    const changes = Math.abs(after[1] - before[1]) > 1e-2 && Math.abs(after[2] - before[2]) > 1e-2;
    if (!changes || Math.abs(conserved(qe, qde) - conserved(qs, qds)) > 1e-8) throw new Error('p3：p_φ + p_z/k 没有守恒');
    // 题中的数：开始 ρ = 1、φ̇ = 3、ż = 4；后来 ρ = 2、φ̇ = 0.5（ρ̇ 不影响 p_φ、p_z，随便取）
    const I0 = conserved([1, 0, 0], [0.3, 3, 4]);
    const zdot = bisect((v) => conserved([2, 0.4, 0.1], [-0.2, 0.5, v]) - I0, -100, 100);
    const p3 = agree(zdot, k * (1 * 1 * 3 + 4 / k - 2 * 2 * 0.5), 'p3 ż');

    // p4：V = (x² + 4y²)/2，从 (1, 0)、速度 (0, 1) 出发到 t = π/4
    const aniso: System = { masses: [1], positions: ([x, y]) => [[x, y]], potential: ([x, y]) => 0.5 * (x * x + 4 * y * y) };
    const s4 = integrateTo(systemDerivative(aniso), [1, 0, 0, 1], 0, Math.PI / 4, 1e-4);
    const [x4, y4] = [s4[0], s4[1]];
    const [vx4, vy4] = velocities(aniso, [x4, y4], [s4[2], s4[3]], Math.PI / 4);
    const p4 = agree(x4 * vy4 - y4 * vx4, Math.sqrt(2) / 4, 'p4 L_z');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
