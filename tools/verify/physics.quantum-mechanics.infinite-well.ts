// 独立验算 physics.quantum-mechanics.infinite-well 的 p1–p4（简单题、中等题）。
// 不用讲解里 Eₙ = n²π²ħ²/(2ma²)、ψₙ = √(2/a) sin(nπx/a) 这两条现成的式子：
// 能级一律用打靶法求。从左墙出发，ψ(0) = 0、ψ′(0) = 1，用四阶龙格-库塔法积分 ψ″ = −(E/K)ψ（K = ħ²/2m），
// 调 E 使 ψ 在右墙上又回到 0，按 ψ 在阱内的零点个数认出是第几级；波函数也是积出来的，再用辛普森法归一化。
// p1 直接打靶求最低两级之差；p2 拿 n = 1 到 6、几种阱宽和质量逐条找反例；
// p3 先由 605 nm 二分出链长（每试一个链长都重新打靶求能级），电子从低到高逐个填，再求加长以后的最长波长，两个数依次返回；
// p4 不拆 sin³，用差分作用 Ĥ 求 ⟨H⟩，用打靶得到的基态求 |c₁|²。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.infinite-well.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const STEPS = 600;

/** 从左墙积到右墙，返回等距格点上的 ψ（未归一化）和 ψ 在阱内的零点个数。K = ħ²/2m。 */
function shoot(E: number, K: number, a: number): { psi: number[]; nodes: number } {
  const h = a / STEPS;
  const k = -E / K;
  let y = 0;
  let v = 1;
  const psi = [0];
  let nodes = 0;
  for (let i = 0; i < STEPS; i++) {
    const [y1, v1] = [v, k * y];
    const [y2, v2] = [v + (h / 2) * v1, k * (y + (h / 2) * y1)];
    const [y3, v3] = [v + (h / 2) * v2, k * (y + (h / 2) * y2)];
    const [y4, v4] = [v + h * v3, k * (y + h * y3)];
    const next = y + (h / 6) * (y1 + 2 * y2 + 2 * y3 + y4);
    v += (h / 6) * (v1 + 2 * v2 + 2 * v3 + v4);
    if (y !== 0 && next * y < 0) nodes++;
    y = next;
    psi.push(y);
  }
  return { psi, nodes };
}

/** 第 n 级（n 从 1 起）：E 越大零点越多，二分「阱内零点少于 n 个」的分界。 */
function level(n: number, K: number, a: number): number {
  let lo = 0;
  let hi = K / (a * a);
  while (shoot(hi, K, a).nodes < n) hi *= 2;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (shoot(mid, K, a).nodes < n) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** 格点上的辛普森积分；from、to 是格点号，区间数须为偶数。 */
function simpson(f: number[], step: number, from = 0, to = f.length - 1): number {
  let sum = f[from]! + f[to]!;
  for (let i = from + 1; i < to; i++) sum += ((i - from) % 2 === 1 ? 4 : 2) * f[i]!;
  return (sum * step) / 3;
}

/** 第 n 个定态，格点上的归一化波函数。 */
function state(n: number, K: number, a: number): number[] {
  const raw = shoot(level(n, K, a), K, a).psi;
  const norm = Math.sqrt(simpson(raw.map((y) => y * y), a / STEPS));
  return raw.map((y) => y / norm);
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.infinite-well',
  notes: {
    p1: '打靶求最低两级，差 67.06 meV，填 67.1。只算 E₁ 得 22.4，算成 E₂ 得 89.4，忘了有效质量得 33.5，把 0.50 乘反得 16.8，都在容差以外。',
    p2: 'A 阱宽 1、2、3.7，差都变为 1/4（错）；B n = 2 的 ⟨x⟩ 正是 a/2（错）；C n = 1 到 5，相邻两级之差是 E₁ 的 3、5、7、9、11 倍（对）；D 质量变为 1836 倍，能级变为 1/1836，归一化波函数逐点相同（对）；E n = 3 时中间三分之一的概率是 1/3，同一算法给 n = 1 得 0.609，不是普遍的（对）。',
    p3: '由 605 nm 二分得链长 1.2851 nm，加长后 1.5631 nm，10 个电子的最长波长 732.3 nm，依次填 1.29、732。容差：链长 0.0064、波长 3.66。链长填 1.28、1.285、1.29 都判对。把第一种的跃迁认成 3→4、5→6、6→7，波长是 729.7、731.9、730.1，都在容差以内，链长却是 1.133、1.421、1.544，都判错。忘了多两个电子（仍用 4→5）波长得 895，链长不变得 495，把每级当成放一个电子（8→9、10→11）得 656，都判错。拿取成三位的 1.29 往下算得 737，也判错，所以题干写明算波长时链长要留四位有效数字。',
    p4: '差分作用 Ĥ 再积分得 ⟨H⟩/E₁ = 1.800，|c₁|² = 0.900。没归一化（系数直接用 3/4、1/4）得 0.5625、1.125；漏掉平方得 0.949；都在容差以外。',
  },
  compute() {
    // ---------- p1（meV，长度 nm）----------
    const K1 = 0.0381 / 0.5;
    const p1 = 1000 * (level(2, K1, 5.8) - level(1, K1, 5.8));

    // ---------- p2 ----------
    // 单位：K = 1
    const E = [1, 2, 3, 4, 5, 6].map((n) => level(n, 1, 1));
    const step = 1 / STEPS;

    // A：阱宽加倍，差变为原来的几分之几
    const optA = [1, 2, 3.7].every((a) => {
      const before = level(2, 1, a) - level(1, 1, a);
      const after = level(2, 1, 2 * a) - level(1, 1, 2 * a);
      return Math.abs(after / before - 0.5) < 1e-6;
    });

    // B：n = 2 的 ⟨x⟩
    const psi2 = state(2, 1, 1);
    const meanX = simpson(psi2.map((y, i) => i * step * y * y), step);
    check(Math.abs(psi2[STEPS / 2]!) < 1e-6, 'p2 B：n = 2 在正中间是 0');
    const optB = Math.abs(meanX - 0.5) > 1e-6;

    // C：相邻两级之差除以 E₁
    const ratios = E.slice(1).map((e, i) => (e - E[i]!) / E[0]!);
    const optC = ratios.every((r) => Math.abs(r - Math.round(r)) < 1e-6 && Math.round(r) % 2 === 1);

    // D：质量变为 1836.15 倍（K 变为几分之一），能级和波函数怎样变
    const mu = 1836.15;
    const optD = [1, 2, 3].every((n) => {
      const heavy = level(n, 1 / mu, 1);
      const [light, dense] = [state(n, 1, 1), state(n, 1 / mu, 1)];
      return Math.abs((heavy * mu) / E[n - 1]! - 1) < 1e-6 && light.every((y, i) => Math.abs(y - dense[i]!) < 1e-6);
    });

    // E：n = 3 落在中间三分之一的概率
    const middle = (n: number) => simpson(state(n, 1, 1).map((y) => y * y), step, STEPS / 3, (2 * STEPS) / 3);
    check(Math.abs(middle(1) - 1 / 3) > 0.2, 'p2 E：n = 1 时不是 1/3，算法分得开');
    const optE = Math.abs(middle(3) - 1 / 3) < 1e-6;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（nm）----------
    const h = 6.626e-34;
    const me = 9.109e-31;
    const c = 2.998e8;
    const hbar = h / (2 * Math.PI);
    /** 链长 a（nm）、electrons 个电子：从低到高逐个填，每级两个，再求最省的一步对应的波长（nm）。 */
    const longest = (a: number, electrons: number): number => {
      const K = (hbar * hbar) / (2 * me) / 1e-18; // J·nm²
      const filled: number[] = [];
      for (let e = 0; e < electrons; e++) {
        let n = 1;
        while (filled.filter((m) => m === n).length === 2) n++;
        filled.push(n);
      }
      const top = Math.max(...filled);
      const gap = level(top + 1, K, a) - level(top, K, a);
      return ((h * c) / gap) * 1e9;
    };
    let lo = 0.5;
    let hi = 3;
    for (let i = 0; i < 40; i++) {
      const mid = (lo + hi) / 2;
      if (longest(mid, 8) < 605) lo = mid;
      else hi = mid;
    }
    const chain = (lo + hi) / 2;
    agree(longest(chain, 8), 605, 'p3：反推出的链长给回 605 nm', 1e-6);
    const p3: [number, number] = [chain, longest(chain + 0.278, 10)];

    // ---------- p4 ----------
    // 阱宽 1，K = 1；波函数取 sin³(πx)，先数值归一化
    const f = Array.from({ length: STEPS + 1 }, (_, i) => Math.sin(Math.PI * i * step) ** 3);
    const A = 1 / Math.sqrt(simpson(f.map((y) => y * y), step));
    const psi = f.map((y) => A * y);
    const c1 = simpson(state(1, 1, 1).map((y, i) => y * psi[i]!), step);
    // −ψ″ 用四阶差分（sin³ 在墙外照式子延过去，只为差分取点）
    const g = (x: number) => A * Math.sin(Math.PI * x) ** 3;
    const d = 0.002;
    const H = psi.map((_, i) => {
      const x = i * step;
      return -(16 * (g(x + d) + g(x - d)) - (g(x + 2 * d) + g(x - 2 * d)) - 30 * g(x)) / (12 * d * d);
    });
    const mean = simpson(psi.map((y, i) => y * H[i]!), step);
    // 再用 ∫|ψ′|² 算一遍
    const kinetic = simpson(psi.map((_, i) => ((8 * (g(i * step + d) - g(i * step - d)) - (g(i * step + 2 * d) - g(i * step - 2 * d))) / (12 * d)) ** 2), step);
    agree(mean, kinetic, 'p4：∫ψĤψ 和 ∫|ψ′|² 两种算法', 1e-6);
    const p4: [number, number] = [c1 * c1, mean / E[0]!];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
