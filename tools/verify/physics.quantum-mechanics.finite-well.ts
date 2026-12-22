// 独立验算 physics.quantum-mechanics.finite-well 的 p1–p4（简单题、中等题）。
// 不套讲解的图解（z tan z、−z cot z、不小于 2z₀/π 的最小整数），也不预先分奇偶：
// 从左墙里收得住的解 e^{κx} 出发，用四阶龙格-库塔法把 ψ″ = (V − E)ψ/K 一步步积过阱，
// 看右墙里朝外长大的那一份是不是 0；扫全部能量，变号处二分。p4 的 |ψ|² 直接在格点上量。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.finite-well.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** K = ħ²/2m，阱底 E = 0，阱在 [0, a]，墙高 V0。返回阱里各格点的 [ψ, ψ′]，左沿 ψ = 1、ψ′ = κ。 */
function inside(K: number, V0: number, a: number, E: number, n = 2000): [number, number][] {
  const h = a / n;
  const c = -E / K;
  let y = 1;
  let v = Math.sqrt((V0 - E) / K);
  const out: [number, number][] = [[y, v]];
  for (let i = 0; i < n; i++) {
    const [k1, l1] = [v, c * y];
    const [k2, l2] = [v + (h / 2) * l1, c * (y + (h / 2) * k1)];
    const [k3, l3] = [v + (h / 2) * l2, c * (y + (h / 2) * k2)];
    const [k4, l4] = [v + h * l3, c * (y + h * k3)];
    y += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    v += (h / 6) * (l1 + 2 * l2 + 2 * l3 + l4);
    out.push([y, v]);
  }
  return out;
}

/** 右墙里 e^{+κx} 的那一份（乘了 2κ），为 0 就是束缚态。 */
function growing(K: number, V0: number, a: number, E: number, n = 2000): number {
  const [y, v] = inside(K, V0, a, E, n).at(-1)!;
  return v + Math.sqrt((V0 - E) / K) * y;
}

/** (0, V0) 里全部束缚态的能量。 */
function levels(K: number, V0: number, a: number, scan = 600, n = 400): number[] {
  const f = (E: number) => growing(K, V0, a, E, n);
  const E = (i: number) => V0 * (1 - (1 - i / scan) ** 2 * (1 - 1e-12) - 1e-12); // 靠近阱口取得密
  const found: number[] = [];
  let [lo, flo] = [V0 * 1e-9, f(V0 * 1e-9)];
  for (let i = 1; i <= scan; i++) {
    const hi = E(i);
    const fhi = f(hi);
    if (flo * fhi < 0) found.push(bisectN(f, lo, hi, 50));
    [lo, flo] = [hi, fhi];
  }
  return found;
}

const count = (K: number, V0: number, a: number) => levels(K, V0, a).length;

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.finite-well',
  notes: {
    p1: '打靶扫全部能量，得 3 级。常见的错：ħ²/2m 忘了除以 0.067 得 11 级；把 a 当半宽得 6 级；当无限深势阱数低于 0.20 eV 的级得 2 级。都和 3 不同。',
    p2: '在 6 组（K, V₀, a）上逐条找反例。A 墙高加倍，个数并不都加倍；B 原来各级都升高；C 每组最低级升高、离墙顶更远；D 质量变成 1.05 到 5 倍，个数都不减；E 阱宽加到 40 倍，个数一直涨。',
    p3: '二分「第二级刚好出现」的宽度，得 5.297 nm；那个宽度上最低级算出波长 9.59 μm。用 5.30 往下算也一样。常见的错：用无限深势阱、忘了从墙顶减去 E，都在容差以外。',
    p4: 'κ 由 0.350 定，k 由最大值的位置定；再二分阱宽，使以中点为唯一零点的那一级正好收得住。得 0.2712 eV、10.85 nm。忘了 |ψ|² 是平方（κ = 1.05）得 0.741 eV，在容差以外。',
  },
  compute() {
    const K = 0.0381 / 0.067; // eV·nm²

    // ---------- p1 ----------
    const p1 = count(K, 0.2, 15);

    // ---------- p2 ----------
    const samples: [number, number, number][] = [
      [1, 1, 1],
      [1, 4, 2],
      [1, 9, 3.3],
      [K, 0.2, 5],
      [K, 0.2, 15],
      [K, 0.3, 8],
    ];
    const optA = samples.every(([k, V, a]) => count(k, 2 * V, a) === 2 * count(k, V, a));
    const optB = samples.every(([k, V, a]) => {
      const [low, high] = [levels(k, V, a), levels(k, 1.5 * V, a)];
      return low.every((E, i) => Math.abs(high[i]! / E - 1) < 1e-6);
    });
    const optC = samples.every(([k, V, a]) =>
      [1.01, 1.5, 4, 30].every((r) => {
        const [E1, E2] = [levels(k, V, a)[0]!, levels(k, r * V, a)[0]!];
        return E2 > E1 && r * V - E2 > V - E1;
      }),
    );
    const optD = samples.every(([k, V, a]) => [1.05, 1.5, 2, 5].every((r) => count(k / r, V, a) >= count(k, V, a)));
    const growth = [1, 5, 20, 40].map((r) => count(1, 1, r));
    const optE = !growth.every((c, i) => i === 0 || c > growth[i - 1]!);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    // 阱口能量 E = V0 时墙里的解是常数：第二级刚要出现，就是 ψ′ 从 0 出发、到右沿又回到 0，中间过一次零。
    const V = 0.2;
    const a3 = bisectN((a) => inside(K, V, a, V * (1 - 1e-14))
      .at(-1)![1], 3, 8, 50);
    check(count(K, V, a3 * 0.995) === 1 && count(K, V, a3 * 1.005) === 2, 'p3：薄一点一级，厚一点两级');
    const E3 = bisectN((E) => growing(K, V, a3, E), 1e-6, V * 0.9, 50);
    const p3: [number, number] = [a3, 1240 / (V - E3) / 1000];
    const E3r = levels(K, V, 5.3)[0]!;
    agree(1.24 / (V - E3r), p3[1], 'p3：用舍入后的厚度也一样', 2e-3);

    // ---------- p4 ----------
    // 墙里 |ψ|² 每 1 nm 变为 0.350 倍；阱里从正中间的零点出发积分，调能量使 |ψ|² 的最大值在 3.50 nm。
    const kappa = -Math.log(0.35) / 2;
    const fromNode = (E: number, L: number, n = 4000): [number, number] => {
      let [y, v] = [0, 1];
      const h = L / n;
      for (let i = 0; i < n; i++) {
        v -= ((h / 2) * E * y) / K;
        y += h * v;
        v -= ((h / 2) * E * y) / K;
      }
      return [y, v];
    };
    const rich = (E: number, L: number, j: 0 | 1) => (4 * fromNode(E, L, 8000)[j] - fromNode(E, L)[j]) / 3;
    const E4 = bisectN((E) => rich(E, 3.5, 1), 0.02, 0.4, 45);
    const V4 = E4 + K * kappa ** 2;
    const half = bisectN((L) => rich(E4, L, 1) + kappa * rich(E4, L, 0), 3.5, 6.9, 45);
    const all = levels(K, V4, 2 * half);
    agree(all[1]!, E4, 'p4：正是这个阱的第二级', 1e-5);
    const p4: [number, number] = [V4, 2 * half];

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
