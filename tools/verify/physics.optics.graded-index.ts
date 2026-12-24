// 独立验算 physics.optics.graded-index 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（分层介质里 n sinθ 沿光线不变、渐变折射率介质里近轴光线的周期 2π/√α）；
// 二是不用这些式子：p1 用龙格-库塔法积分光线方程，读弧顶处的含糖量，过渡层取两种厚度、两种形状；p3 把海水切成许多薄层，用向量形式的折射定律逐层折射，
// 把出发的方向均匀撒满球面，逐个看碰不碰得到海面、海底；p4 积分 r″ = (1/2β²) d(n²)/dr（β = n cosθ 沿光线不变，θ 从轴量起），振幅取两档外推到零。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.graded-index.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, deg, dirOf, paraxialLimit, refract, rk4Step, type V2 } from './physics.optics._op.ts';

/** 光线方程（n 只随 y 变）：状态 [x, y, θ]，θ 从水平量起、向上为正；以弧长 s 为自变量。 */
const rayRhs = (n: (y: number) => number, dndy: (y: number) => number) => (_s: number, u: number[]) => [Math.cos(u[2]), Math.sin(u[2]), (dndy(u[1]) * Math.cos(u[2])) / n(u[1])];

const P1_LEVELS = [
  [10, 1.348],
  [20, 1.364],
  [30, 1.381],
  [40, 1.4],
];

/** 由表按直线估：折射率 → 含糖百分数。 */
function sugarOf(n: number): number {
  for (let k = 1; k < P1_LEVELS.length; k++) {
    const [s0, n0] = P1_LEVELS[k - 1];
    const [s1, n1] = P1_LEVELS[k];
    if (n >= n0 && n <= n1) return s0 + ((s1 - s0) * (n - n0)) / (n1 - n0);
  }
  throw new Error('sugarOf：超出表的范围');
}

/** 下热上冷的沙地：0 到 H 高处折射率从 nHigh − dn 线性增到 nHigh，再往上不变。 */
const desert = (dn: number, H: number, nHigh = 1.00026) => ({
  n: (y: number) => nHigh - dn * (1 - Math.min(Math.max(y, 0), H) / H),
  dndy: (y: number) => (y >= 0 && y <= H ? dn / H : 0),
});

/** 从眼睛（高 eye）沿和水平成 −alpha 的方向倒着追光线。返回最低点的高度、有没有碰到沙地、转成向上时的水平距离。 */
function traceBack(alpha: number, eye: number, dn: number, H: number, ds: number) {
  const f = rayRhs(desert(dn, H).n, desert(dn, H).dndy);
  let u = [0, eye, -alpha];
  for (let k = 0; k < 5_000_000; k++) {
    u = rk4Step(f, 0, u, ds);
    if (u[1] <= 0) return { sand: true, x: u[0], y: 0 };
    if (u[2] >= 0) return { sand: false, x: u[0], y: u[1] };
  }
  return { sand: false, x: Infinity, y: u[1] };
}

/** 湖的近岸：刚好还能弯回去的最陡视线，按直线延长到地面的距离。 */
function shore(eye: number, dn: number): number {
  const H = 0.05;
  const a = bisect((x) => (traceBack(x, eye, dn, H, 0.02).sand ? 1 : -1), 1e-3, 3e-2);
  return eye / Math.tan(a);
}

export const verification: Verification = {
  lesson: 'physics.optics.graded-index',
  notes: {
    p1: '弧顶 n = 1.400 cos12°，查表按直线估；和积分光线方程核对：含糖随高度从 40% 降到 10%，光从 40% 处以 12° 向上，走到方向变平处读那里的含糖量。过渡层先取 20 cm 厚，再取 40 cm 厚，均匀降和先慢后快各算一遍：弧顶的高度翻倍，含糖量四次都相同。',
    p2: '贴地 5 cm 内折射率线性变化，倒着追视线，二分出刚好弯回去的角，得到近岸的距离：A 眼睛从 1.6 m 降到 0.8 m，近岸变近（对）；B Δn 从 2×10⁻⁵ 增到 4×10⁻⁵，近岸变近而不是变远（错）；C 沙地处 n 最小，光速 c/n 最大（错）；D 上下折射率相同，每条向下的视线都落到沙地上，没有湖（对）；E 追出来的视线先向下、到最低点再向上，处处向上弯，没有一段向下弯（错）。',
    p3: 'sinα = √(1 − (1480/1520)²)；和撒方向核对：球面上按 sin（仰角）均匀取 20000 个出发方向（等面积），从声速 1480 到 1520 均匀切成 400 层，折射率取 1/v，每个界面用向量形式的折射定律，数中途折回来的方向占几成；向下到 1530 的同样算一遍，折回来的更多，所以海面先碰到。',
    p4: 'α = 2(1 − n_壁/n_轴)/a²，四分之一周期 π/(2√α)；和积分光线方程核对：r″ = (1/2β²) d(n²)/dr，从离轴 r₀ 处平行射入算到 r = 0，r₀ 取 0.4、0.2 mm 外推到零。',
  },
  compute() {
    // p1
    const nTop = 1.4 * Math.cos(12 * deg);
    const formula1 = sugarOf(nTop);
    // 过渡层厚 depth，含糖从 40% 降到 10%，power = 1 是均匀降；折射率按表分段线性
    const nAt = (s: number) => {
      const k = Math.min(Math.max(Math.ceil(s / 10) - 1, 1), 3);
      const [s0, n0] = P1_LEVELS[k - 1];
      const [s1, n1] = P1_LEVELS[k];
      return n0 + ((n1 - n0) * (s - s0)) / (s1 - s0);
    };
    const arch = (depth: number, power: number) => {
      const sugarAt = (y: number) => 40 - 30 * (Math.max(y, 0) / depth) ** power;
      const nY = (y: number) => nAt(sugarAt(y));
      const dY = (y: number) => (nY(y + 1e-7) - nY(y - 1e-7)) / 2e-7;
      let u = [0, 0, 12 * deg];
      const f1 = rayRhs(nY, dY);
      let prev = u;
      while (u[2] > 0) {
        prev = u;
        u = rk4Step(f1, 0, u, 1e-4);
      }
      const height = (prev[1] + u[1]) / 2;
      return { height, sugar: sugarAt(height) };
    };
    const first = arch(0.2, 1);
    const later = arch(0.4, 1);
    check(Math.abs(later.height / first.height - 2) < 1e-3, 'p1 过渡层厚一倍，弧顶高一倍');
    for (const depth of [0.2, 0.4]) agree(arch(depth, 1.5).sugar, formula1, 'p1 换一种分布，弧顶的含糖量', 1e-3);
    const p1 = [first, later].map((a) => agree(a.sugar, formula1, 'p1 弧顶的含糖量', 1e-3));
    check(p1.every((s) => Math.round(s) === 23), 'p1 取整都是 23');

    // p2
    const dn = 2e-5;
    const stand = shore(1.6, dn);
    const optA = shore(0.8, dn) < stand;
    const optB = shore(1.6, 2 * dn) > stand;
    const desertN = desert(dn, 0.05).n;
    const optC = 1 / desertN(0) < 1 / desertN(1);
    const optD = [1e-3, 3e-3, 6e-3, 1e-2].every((a) => traceBack(a, 1.6, 0, 0.05, 0.05).sand);
    const seen = traceBack(4e-3, 1.6, dn, 0.05, 0.02);
    check(!seen.sand && seen.y > 0 && seen.y < 0.05, 'E：视线先向下，在沙地上方转成向上');
    const optE = desert(dn, 0.05).dndy(0.02) < 0;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const layered = (alpha: number, vEnd: number) => {
      const N = 400;
      let d: V2 | null = dirOf(alpha);
      for (let k = 1; k <= N && d; k++) {
        const v0 = 1480 + ((vEnd - 1480) * (k - 1)) / N;
        const v1 = 1480 + ((vEnd - 1480) * k) / N;
        d = refract(d, [0, 1], 1 / v0, 1 / v1);
      }
      return d; // null：中途全反射，折回去了
    };
    // 球面上按仰角的正弦均匀取方向，就是按面积均匀
    const M = 20000;
    const kept = (vEnd: number) => {
      let count = 0;
      for (let k = 0; k < M; k++) if (!layered(Math.asin((k + 0.5) / M), vEnd)) count++;
      return (100 * count) / M;
    };
    const formula3 = 100 * Math.sqrt(1 - (1480 / 1520) ** 2);
    const surface = kept(1520);
    check(kept(1530) > surface, 'p3 海面比海底先碰到');
    check(Math.abs(surface - formula3) < 0.01, 'p3 数方向得到的百分数');
    const p3 = formula3;

    // p4（长度用 m）
    const a4 = 3.2e-3;
    const nAxis = 1 + (2.93e-4 * 273) / 293;
    const nWall = 1 + (2.93e-4 * 273) / 353;
    const al = (2 * (1 - nWall / nAxis)) / (a4 * a4);
    const formula4 = Math.PI / (2 * Math.sqrt(al));
    const quarter = (r0: number) => {
      const nR = (r: number) => nAxis * (1 - (al * r * r) / 2);
      const beta = nR(r0);
      const rhs = (_z: number, w: number[]) => [w[1], (nR(w[0]) * nAxis * (-al * w[0])) / (beta * beta)];
      const h = 1e-3;
      let w = [r0, 0];
      let z = 0;
      for (;;) {
        const next = rk4Step(rhs, z, w, h);
        if (next[0] <= 0) return z + bisect((x) => rk4Step(rhs, z, w, x)[0], 0, h);
        w = next;
        z += h;
      }
    };
    const p4 = agree(paraxialLimit((r0) => quarter(r0), 4e-4), formula4, 'p4 会聚的距离', 1e-6);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
