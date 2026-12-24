// 独立验算 physics.analytical-mechanics.hamiltonian-chaos 的 p1–p4（简单题、中等题）。
// p1 直接迭代，再以整圈为单位、每步取模重算一遍；不动点的类型和李雅普诺夫指数由映射的雅可比矩阵数值求出（求迹、幂迭代），再用一串迭代的点核对。
// p2 直接积分埃农-海利斯系统，看截面上的点（会不会重复、进不进岛、铺成一条线还是一片）；速度的两个方向，对给定的分布数值积分，再对调两个分量核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.hamiltonian-chaos.ts

import { fileURLToPath } from 'node:url';
import type { Derivative } from '../../packages/anim/src/ode.ts';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, chosen, integrateTo, integrateUntil, jacobian, random, type Vec } from './physics.analytical-mechanics._mech.ts';

/** 标准映射（不取模）。 */
const standardMap =
  (K: number) =>
  ([q, p]: Vec): Vec => {
    const p1 = p + K * Math.sin(q);
    return [q + p1, p1];
  };

/** 两个轨道相距 10⁻⁸ 出发，每隔单位时间量一次距离再缩回 10⁻⁸，取对数的平均。 */
function lyapunov(f: Derivative, y0: Vec, T: number): number {
  let a: Float64Array = Float64Array.from(y0);
  let b: Float64Array = Float64Array.from(y0.map((x, i) => (i === 0 ? x + 1e-8 : x)));
  let sum = 0;
  for (let i = 0; i < T; i++) {
    a = integrateTo(f, Array.from(a), i, i + 1, 0.01);
    b = integrateTo(f, Array.from(b), i, i + 1, 0.01);
    const d = Math.hypot(...a.map((ai, k) => b[k] - ai));
    sum += Math.log(d / 1e-8);
    b = Float64Array.from(a.map((ai, k) => ai + ((b[k] - ai) * 1e-8) / d));
  }
  return sum / T;
}

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.hamiltonian-chaos',
  notes: {
    p1: '取 K = 2π，从 (π/2, 0) 直接迭代 100 次；另外以整圈为单位，角度每步取模，把 p 增加的量累加起来，两者核对。再随机取 400 个起点，100 次以后 p 的方均根约是 K√50，说明题面说的「7K 上下」对。',
    p2: '积分 H = (p_x² + p_y²)/2 + (x² + y²)/2 + x²y − y³/3，截面取 x = 0、p_x > 0。能量 1/12 时一条规则轨道的 400 个点两两不同，路线没有合拢（A 错）。能量 1/8 时，一条轨道散开（李雅普诺夫指数大于 0.02），另一条在岛里，指数约是零；散开的 6000 个点没有一个落进岛的闭合曲线里（B 错）。小格的边长减半，散开的轨道占的格数约变 3 倍（岸边和更小的岛占去一些），铺成一片，岛里的轨道约变 2 倍，是一条线（E 对）。取两种只依赖能量和角动量的分布，数值积分得 v_r、v_z 的方均根相等，对调两个分量时分布的值也不变（C 对）；让分布再依赖第三个守恒量，方均根之比就能是 2（D 错）。',
    p3: '数值求标准映射在 (π, 0) 的雅可比矩阵，对 K 二分出迹等于 −2 的地方；再从 (π + 10⁻³, 0) 出发迭代 5000 次核对：K = 3.5 时一直在附近，K = 4.5 时跑开。和迹 2 − K = −2 核对。',
    p4: '数值求 (0, 0) 处的雅可比矩阵，幂迭代得最大特征值；再沿不稳定方向偏离 10⁻¹²，迭代 15 次，偏离的增长倍数开 15 次方，两者核对；和特征方程 λ² − 2.5λ + 1 = 0 的大根 2 取对数核对。',
  },
  compute() {
    // p1：K = 2π
    let x1 = [Math.PI / 2, 0];
    let turns = 0;
    let angle = 0.25;
    for (let i = 0; i < 100; i++) {
      x1 = standardMap(2 * Math.PI)(x1);
      turns += Math.sin(2 * Math.PI * angle); // p 以 2π 为单位
      angle = (angle + turns) % 1;
    }
    const p1 = agree(agree(x1[1], 2 * Math.PI * turns, 'p1 两种算法', 1e-9), 200 * Math.PI, 'p1 p₁₀₀', 1e-9);
    const rnd = random(731);
    let sum2 = 0;
    for (let k = 0; k < 400; k++) {
      let x = [2 * Math.PI * rnd(), 2 * Math.PI * rnd()];
      const start = x[1];
      for (let i = 0; i < 100; i++) x = standardMap(2 * Math.PI)(x);
      sum2 += (x[1] - start) ** 2 / 400;
    }
    const typical = Math.sqrt(sum2) / (2 * Math.PI);
    if (typical < 5 || typical > 10) throw new Error(`p1 随机起点的 p 约是 ${typical}K，和题面的 7K 不符`);

    // p2
    const henonHeiles: Derivative = (_t, s, o) => {
      o[0] = s[2];
      o[1] = s[3];
      o[2] = -s[0] - 2 * s[0] * s[1];
      o[3] = -s[1] - s[0] * s[0] + s[1] * s[1];
    };
    /** 截面 x = 0 上能量为 E 的点 (y, p_y)，补出 p_x > 0；不在允许区域里返回 null。 */
    const onSection = (E: number, y: number, py: number): Vec | null => {
      const px2 = 2 * E - py * py - y * y + (2 * y ** 3) / 3;
      return px2 > 0 && y < 1 ? [0, y, Math.sqrt(px2), py] : null;
    };
    /** 从 s0 出发，记下 n 次穿过截面时的 (y, p_y)。 */
    const crossings = (s0: Vec, n: number): Vec[] => {
      const points: Vec[] = [];
      let state = s0;
      while (points.length < n) {
        const hit = integrateUntil(henonHeiles, state, 0, 0.02, 1000, (_t, s) => s[0])!;
        // 一圈里两个方向各穿过一次，只记 p_x > 0 的
        if (hit.y[2] > 0) points.push([hit.y[1], hit.y[3]]);
        state = Array.from(integrateTo(henonHeiles, Array.from(hit.y), 0, 0.02, 0.02));
      }
      return points;
    };
    // A：能量低时，规则轨道的点会不会重复
    const lowStart = onSection(1 / 12, 0.05, 0)!;
    if (lyapunov(henonHeiles, lowStart, 1000) > 0.02) throw new Error('p2 能量低时应当是规则轨道');
    const lowPoints = crossings(lowStart, 400);
    const repeats = lowPoints.some((a, i) => lowPoints.slice(i + 1).some((b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-8));
    // B、E：能量 1/8，一条散开的轨道和一条岛里的轨道
    const [seaStart, islandStart] = [onSection(1 / 8, -0.1, 0)!, onSection(1 / 8, 0.12, 0)!];
    if (lyapunov(henonHeiles, seaStart, 1000) < 0.02 || lyapunov(henonHeiles, islandStart, 1000) > 0.02) {
      throw new Error('p2 两条轨道的类型不对');
    }
    const [sea, island] = [crossings(seaStart, 6000), crossings(islandStart, 1000)];
    const middle = [0, 1].map((k) => island.reduce((s, p) => s + p[k] / island.length, 0));
    const polar = (p: Vec): Vec => [Math.atan2(p[1] - middle[1], p[0] - middle[0]), Math.hypot(p[0] - middle[0], p[1] - middle[1])];
    const shore = island.map(polar).sort((a, b) => a[0] - b[0]);
    const inside = (p: Vec): boolean => {
      const [angle, radius] = polar(p);
      return radius < (shore.find((s) => s[0] >= angle) ?? shore[0])[1];
    };
    const enters = sea.some(inside);
    const cells = (points: Vec[], size: number): number =>
      new Set(points.map((p) => `${Math.floor(p[0] / size)},${Math.floor(p[1] / size)}`)).size;
    const growth2 = (points: Vec[], size: number): number => cells(points, size / 2) / cells(points, size);
    if (growth2(island, 0.02) > 2.4) throw new Error('p2 岛里的点应当排成一条线');
    const spreads = growth2(sea, 0.06) > 2.8;
    // C、D：太阳附近 r = 1，速度分布 f(E, L, I₃)，求 v_r、v_z 方均根之比
    const ratio = (f: (E: number, L: number, I3: number) => number): number => {
      let [rr, zz] = [0, 0];
      for (let a = -5; a <= 5; a += 0.2)
        for (let b = -5; b <= 5; b += 0.2)
          for (let c = -5; c <= 5; c += 0.2) {
            const w = f((a * a + b * b + c * c) / 2, b, (c * c) / 2);
            rr += w * a * a;
            zz += w * c * c;
          }
      return Math.sqrt(rr / zz);
    };
    const twoIntegrals = [
      (E: number, L: number): number => Math.exp(-2 * E - (L - 1) ** 2),
      (E: number, L: number): number => Math.exp(-E * E) * (1 + 0.5 * Math.sin(3 * L)),
    ];
    const same = twoIntegrals.every((f) => Math.abs(ratio(f) - 1) < 1e-9);
    const swapped = twoIntegrals.every((f) => {
      const [a, b, c] = [3 * rnd(), 3 * rnd(), 3 * rnd()];
      return Math.abs(f((a * a + b * b + c * c) / 2, b) - f((c * c + b * b + a * a) / 2, b)) < 1e-12;
    });
    if (same !== swapped) throw new Error('p2 两种判法不一致');
    const withThird = ratio((E, L, I3) => Math.exp(-E - 3 * I3 - (L - 1) ** 2));
    agree(withThird, 2, 'p2 有第三个守恒量时的比', 1e-3);
    const p2 = chosen([repeats, enters, same, Math.abs(withThird - 1) < 1e-9, spreads]);

    // p3
    const traceAt = (K: number, x: Vec): number => {
      const J = jacobian(standardMap(K), x);
      return J[0][0] + J[1][1];
    };
    const Kstar = bisect((K) => traceAt(K, [Math.PI, 0]) + 2, 1, 10);
    const stays = (K: number): boolean => {
      let x = [Math.PI + 1e-3, 0];
      for (let i = 0; i < 5000; i++) {
        x = standardMap(K)(x);
        if (Math.hypot(x[0] - Math.PI, x[1]) > 0.05) return false;
      }
      return true;
    };
    if (!stays(3.5) || stays(4.5)) throw new Error('p3 迭代的结果和不动点的类型不符');
    const p3 = agree(Kstar, 4, 'p3 K*');

    // p4：K = 0.5
    const J = jacobian(standardMap(0.5), [0, 0]);
    let u = [1, 0.3];
    let growth = 1;
    for (let i = 0; i < 60; i++) {
      const v = [J[0][0] * u[0] + J[0][1] * u[1], J[1][0] * u[0] + J[1][1] * u[1]];
      growth = Math.hypot(...v) / Math.hypot(...u);
      u = v.map((vi) => vi / Math.hypot(...v));
    }
    let x4 = u.map((ui) => 1e-12 * ui);
    for (let i = 0; i < 15; i++) x4 = standardMap(0.5)(x4);
    const perStep = (Math.hypot(...x4) / 1e-12) ** (1 / 15);
    const p4 = agree(agree(Math.log(perStep), Math.log(growth), 'p4 两种算法', 1e-6), Math.log((2.5 + Math.sqrt(2.25)) / 2), 'p4 指数');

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
