// 独立验算 physics.general-relativity.geodesic-deviation 的 p1–p4（简单题、中等题）。
// 不套讲解里的 ∇²Φ = 0、GM/r³ (1, 1, −2)、2GMR/d³、−2GM/(c²r³)：
// p1 随便摆几个质点，用 −GM/r 的数值二阶差分搭出潮汐张量，调质量凑出题面的两个数，再读第三个；摆法换三种，得数应当相同；
// p2 逐条拿例子判，见 notes；
// p3 直接把两处的加速度相减。木星的 GM 由周期反推，到木星多远随便设（设两个差很多的值，得数应当相同）；
// p4 由两个落体的加速度之差读出每米的变化，再除以 c²，不用 2GM/r³ 的式子。
// 单独运行：npx tsx tools/verify/physics.general-relativity.geodesic-deviation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Vec = [number, number, number];
type Source = { at: Vec; gm: number };

/** 引力加速度，各质点相加。 */
function pull(sources: Source[], p: Vec): Vec {
  const out: Vec = [0, 0, 0];
  for (const { at, gm } of sources) {
    const d: Vec = [at[0] - p[0], at[1] - p[1], at[2] - p[2]];
    const r = Math.hypot(...d);
    for (let i = 0; i < 3; i++) out[i] += (gm * d[i]) / (r * r * r);
  }
  return out;
}

/** 潮汐张量：隔开一小步的两球，相对加速度取负。 */
function tidal(sources: Source[], p: Vec, step: number): number[][] {
  const e = [0, 1, 2].map(() => [0, 0, 0]);
  for (let j = 0; j < 3; j++) {
    const a = [...p] as Vec;
    const b = [...p] as Vec;
    a[j] += step;
    b[j] -= step;
    const ga = pull(sources, a);
    const gb = pull(sources, b);
    for (let i = 0; i < 3; i++) e[i][j] = -(ga[i] - gb[i]) / (2 * step);
  }
  return e;
}

/** p2 D：舱心 p 处，沿单位方向 n 隔开 step 的两球，起初彼此静止，间距的加速度除以间距。正的是分开。 */
function opening(field: (q: Vec) => Vec, p: Vec, n: Vec, step: number): number {
  const at = (k: number): Vec => [p[0] + k * n[0], p[1] + k * n[1], p[2] + k * n[2]];
  const g1 = field(at(-step / 2));
  const g2 = field(at(step / 2));
  return ((g2[0] - g1[0]) * n[0] + (g2[1] - g1[1]) * n[1] + (g2[2] - g1[2]) * n[2]) / step;
}

/** 单位球面上大致均匀的 count 个方向。 */
function directions(count: number): Vec[] {
  return Array.from({ length: count }, (_, k): Vec => {
    const z = 1 - (2 * k + 1) / count;
    const s = Math.sqrt(1 - z * z);
    const a = k * Math.PI * (3 - Math.sqrt(5));
    return [s * Math.cos(a), s * Math.sin(a), z];
  });
}

/** 固定种子的伪随机数，0 到 1，每次跑得数相同。 */
function seeded(seed: number): () => number {
  let x = seed;
  return () => {
    x = (x * 48271) % 2147483647;
    return x / 2147483647;
  };
}

/** p1：两个质点的质量待定，凑出 E11、E22，返回 E33。 */
function thirdDiagonal(at1: Vec, at2: Vec, e11: number, e22: number): number {
  const o: Vec = [0, 0, 0];
  const a = tidal([{ at: at1, gm: 1 }], o, 1e-3);
  const b = tidal([{ at: at2, gm: 1 }], o, 1e-3);
  const det = a[0][0] * b[1][1] - b[0][0] * a[1][1];
  const m1 = (e11 * b[1][1] - b[0][0] * e22) / det;
  const m2 = (a[0][0] * e22 - e11 * a[1][1]) / det;
  return m1 * a[2][2] + m2 * b[2][2];
}

/** p3：离木星 d（平均）处，正对点和中心的加速度之差，e 是距离的相对变化。 */
function ioTide(d: number, e: number): number {
  const T = 1.769 * 86400;
  const gm = ((2 * Math.PI) / T) ** 2 * d ** 3;
  const R = 1.8216e6;
  const step = R * 1e-4; // 只留半径的一次项：先走半径的万分之一，再放大
  const x = d * (1 + e);
  const near = gm / (x - step) ** 2;
  const far = gm / (x + step) ** 2;
  return ((near - far) / (2 * step)) * R;
}

/** p4：上下相隔 2·step 的两个落体，每米差多少加速度，折成曲率半径（米）。 */
function radiusOfCurvature(gmOverC2: number, r: number): number {
  const step = r * 1e-4;
  const spread = (-gmOverC2 / (r + step) ** 2 + gmOverC2 / (r - step) ** 2) / (2 * step);
  return 1 / Math.sqrt(Math.abs(spread));
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.geodesic-deviation',
  notes: {
    p1: '两个质点摆在三种不同的位置，调质量凑出 E11、E22，数值差分读 E33，三次相同。',
    p2:
      'A 在地月之间引力抵消的点上数值求潮汐张量，不是零。B 常数度规的导数全是零。' +
      'C 反例：dt² 减去一个三维球面的度规（半径取得很大，场就弱），g₀₀ = 1、小球不掉，空间那一块却是弯的。' +
      'D 舱心取在原点，周围随机摆 1 到 4 个质点，舱里是真空，两球的加速度直接相减。凡是沿连线靠拢的，' +
      '在一千个方向里都找得到沿连线分开的；' +
      '对照：均匀的球里面没有真空，处处只靠拢，找不到分开的方向。' +
      'E 反例：点质量旁边，隔开的方向和竖直成约 54.7° 时，间距的 t² 项是零，潮汐张量却不是零。',
    p3: '木星的 GM 由周期和假设的距离反推，两处加速度直接相减；距离设 4 亿米和 40 亿米，得数相同。',
    p4: '两个落体的加速度之差除以相隔的距离，铅球的半径取 1 厘米和 1 米各算一遍。',
  },
  compute() {
    // p1
    const layouts: [Vec, Vec][] = [
      [[1, 2, 7], [-3, 1, 2]],
      [[5, 0.3, 1], [0.2, 4, -1]],
      [[2, 2.5, -1], [1, -6, 3]],
    ];
    const thirds = layouts.map(([a, b]) => thirdDiagonal(a, b, 0.548, 0.959));
    const p1 = agree(agree(thirds[0], thirds[1], 'p1 摆法 1、2', 1e-5), thirds[2], 'p1 摆法 1、3', 1e-5);

    // p2
    const earth: Source = { at: [0, 0, 0], gm: 3.986e14 };
    const moon: Source = { at: [3.844e8, 0, 0], gm: 4.903e12 };
    let lo = 3e8;
    let hi = 3.7e8;
    for (let k = 0; k < 80; k++) {
      const mid = (lo + hi) / 2;
      if (pull([earth, moon], [mid, 0, 0])[0] < 0) lo = mid;
      else hi = mid;
    }
    const neutral: Vec = [lo, 0, 0];
    check(Math.abs(pull([earth, moon], neutral)[0]) < 1e-12, 'p2 A 引力抵消');
    const optA = tidal([earth, moon], neutral, 1e4).flat().some((x) => Math.abs(x) > 1e-13);
    const optB = true; // 常数度规：Γ 由导数搭成，全是零，R 也就是零
    // C：半径 a 的三维球面里，离一点距离 s 的球面，面积比平直的小；g₀₀ = 1 时小球不掉
    const a = 1e6;
    const s = 1e3;
    const deficit = 1 - (a * Math.sin(s / a)) ** 2 / (s * s);
    const optC = !(deficit > 1e-9); // 空间那块弯，反例成立
    // D：几个质点旁边的真空里，凡沿某个方向靠拢的，都要找得到沿它分开的方向
    const rand = seeded(20261223);
    const grid = directions(1000);
    let closing = 0;
    let optD = true;
    for (let trial = 0; trial < 400; trial++) {
      const count = 1 + Math.floor(4 * rand());
      const sources = Array.from({ length: count }, (): Source => {
        const u = grid[Math.floor(1000 * rand())];
        const r = 1 + 3 * rand(); // 舱心在原点，质点离它 1 到 4，所以舱里是真空
        return { at: [r * u[0], r * u[1], r * u[2]], gm: 0.1 + rand() };
      });
      const field = (q: Vec): Vec => pull(sources, q);
      const rates = grid.map((n) => opening(field, [0, 0, 0], n, 1e-3));
      const best = Math.max(...rates);
      for (const rate of rates) {
        if (rate >= -1e-6) continue;
        closing++;
        if (!(best > 1e-6)) optD = false;
      }
    }
    check(closing > 1e5, 'p2 D 试过的靠拢方向够多');
    // 对照：均匀的球里面，引力场是 −r，每个方向都靠拢，这个办法找不到分开的
    const inside = (q: Vec): Vec => [-q[0], -q[1], -q[2]];
    check(grid.every((n) => opening(inside, [0.2, 0.1, 0.3], n, 1e-3) < 0), 'p2 D 对照：有物质时可以处处靠拢');
    // E
    const e = tidal([{ at: [0, 0, -1], gm: 1 }], [0, 0, 0], 1e-4);
    const dir: Vec = [Math.sqrt(2 / 3), 0, Math.sqrt(1 / 3)];
    let stretch = 0;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) stretch -= dir[i] * e[i][j] * dir[j];
    const optE = !(Math.abs(stretch) < 1e-6 && Math.abs(e[2][2]) > 1);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const mean = agree(ioTide(4e8, 0), ioTide(4e9, 0), 'p3 平均', 1e-6);
    const swing = agree(
      ioTide(4e8, -0.0041) - ioTide(4e8, 0.0041),
      ioTide(4e9, -0.0041) - ioTide(4e9, 0.0041),
      'p3 起伏',
      1e-6,
    );

    // p4
    const au = 1.496e11;
    const ground = radiusOfCurvature(4.435e-3, 6.371e6) / au;
    const lead = (r: number): number => {
      const m = 11340 * (4 / 3) * Math.PI * r ** 3;
      return radiusOfCurvature((6.674e-11 * m) / 2.998e8 ** 2, r) / au;
    };
    const ball = agree(lead(0.01), lead(1), 'p4 铅球大小', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [mean * 1e3, swing * 1e4] },
      p4: { type: 'tuple', value: [ground, ball] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
