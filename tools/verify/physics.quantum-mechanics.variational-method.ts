// 独立验算 physics.quantum-mechanics.variational-method 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：期望值一律由波函数直接积分（动能用 |ψ′|² 的积分），准确能级由格点上的特征值或艾里方程求，
// 参数用一维搜索找最低点；p4 在一批允许的能量分布里直接找概率最小的。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.variational-method.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 合成 Simpson。 */
function simpson(f: (x: number) => number, a: number, b: number, steps = 2000): number {
  const h = (b - a) / steps;
  let s = f(a) + f(b);
  for (let i = 1; i < steps; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/** 黄金分割找单谷函数的最低点。 */
function lowest(f: (x: number) => number, lo: number, hi: number): { x: number; value: number } {
  const g = (Math.sqrt(5) - 1) / 2;
  let [a, b] = [lo, hi];
  for (let i = 0; i < 80; i++) {
    const x1 = b - g * (b - a);
    const x2 = a + g * (b - a);
    if (f(x1) < f(x2)) b = x2;
    else a = x1;
  }
  const x = (a + b) / 2;
  return { x, value: f(x) };
}

/** ⟨H⟩ = ∫(ψ′² + Vψ²) / ∫ψ²，单位取 ħ²/2m = 1。ψ′ 用中心差分。 */
function mean(psi: (x: number) => number, V: (x: number) => number, a: number, b: number, steps = 2000): number {
  const d = 1e-5;
  const slope = (x: number) => {
    const [l, r] = [Math.max(a, x - d), Math.min(b, x + d)];
    return (psi(r) - psi(l)) / (r - l);
  };
  return simpson((x) => slope(x) ** 2 + V(x) * psi(x) ** 2, a, b, steps) / simpson((x) => psi(x) ** 2, a, b, steps);
}

/** −ψ″ + Vψ = Eψ，两端为 0，第 k 个能级（从 1 数）：三对角矩阵数小于 E 的特征值个数，再二分；两种格距外推。 */
function level(V: (x: number) => number, a: number, b: number, k: number): number {
  const at = (n: number) => {
    const h = (b - a) / n;
    const v = Array.from({ length: n - 1 }, (_, i) => V(a + (i + 1) * h));
    const below = (E: number) => {
      let [count, q] = [0, 1];
      for (let i = 0; i < v.length; i++) {
        q = 2 / (h * h) + v[i]! - E - (i ? 1 / h ** 4 / q : 0);
        if (q < 0) count++;
      }
      return count;
    };
    let [lo, hi] = [Math.min(...v), Math.min(...v) + 1e4];
    for (let i = 0; i < 70; i++) {
      const m = (lo + hi) / 2;
      if (below(m) >= k) hi = m;
      else lo = m;
    }
    return (lo + hi) / 2;
  };
  return (4 * at(1600) - at(800)) / 3;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.variational-method',
  notes: {
    p1: '把 ψ₁、ψ₂、ψ₃ 按系数叠加（余下两份的正负号各试一遍），直接积分 ψ′² 再除以 E₁，得 1.4312。常见错：系数不平方（0.96 + 0.02×13 = 1.22）、忘掉基态那份（0.510）、能量按 n 不按 n²（1.118）、当成 1，都判错。',
    p2: 'A 余下的 0.0199 放在第 10 级得 2.97E₁（错）；B 在四种势能里两族各自调到最低，后一族都不高于前一族，因为 c = 0 就是前一族（对）；C 在同四种势能里试探函数都不低于准确值，低于实测只能是 Ĥ 或计算有错（错）；D 四种偶的 V 配五个奇函数，都不低于格点上算出的第 2 级（对）；E 单位谐振子里取一个能量低、⟨x²⟩ 偏离的和一个能量高、⟨x²⟩ 恰好准的（错）。',
    p3: '两个平均直接积分，对 b 搜索最低点，得 59.992，取三位是 60.0。准确的基态由艾里方程的格点解得 56.6。常见错：动能忘了四分之一（1.59 倍，95.2）、用 m_e 不用有效质量（24.4）、填准确值 56.6、V 忘掉单位换算，都判错。',
    p4: '在「一份在 −79.005，其余都在 −59.205 或更高」的分布里，平均定为 −77.49，基态那份最小时其余全落在 −59.205，得 0.92348。用 −77.489、−77.488 算，三位小数都是 0.923。常见错：1.515/19.8 = 0.077、77.49/79.005 = 0.981、开方 0.961，都判错。',
  },
  compute() {
    // ---------- p1 ---------- 阱宽取 1，E₁ = π²
    const box = (n: number) => (x: number) => Math.SQRT2 * Math.sin(n * Math.PI * x);
    const rest = Math.sqrt((1 - 0.96 ** 2) / 2);
    const mixes = [[1, 1], [1, -1], [-1, 1]].map(([s, t]) => {
      const psi = (x: number) => 0.96 * box(1)(x) + s! * rest * box(2)(x) + t! * rest * box(3)(x);
      agree(simpson((x) => psi(x) ** 2, 0, 1), 1, 'p1：归一化', 1e-9);
      return mean(psi, () => 0, 0, 1) / Math.PI ** 2;
    });
    const p1 = mixes[0]!;
    for (const m of mixes) agree(m, p1, 'p1：和正负号无关', 1e-6);

    // ---------- p2 ----------
    const L = 9;
    const wells: ((x: number) => number)[] = [(x) => x * x, (x) => x ** 4, (x) => x ** 4 - 4 * x * x, (x) => -6 * Math.exp(-x * x)];
    const isA = 0.99 ** 2 + (1 - 0.99 ** 2) * 100 <= 1.1;
    let isB = true;
    let neverBelow = true;
    for (const V of wells) {
      const ground = level(V, -L, L, 1);
      const gauss = lowest((b) => mean((x) => Math.exp(-b * x * x), V, -L, L, 800), 0.08, 3);
      let better = Infinity;
      for (let c = -4; c <= 4.001; c += 0.25) {
        better = Math.min(better, lowest((b) => mean((x) => (1 + c * x * x) * Math.exp(-b * x * x), V, -L, L, 800), 0.08, 3).value);
      }
      if (better > gauss.value + 1e-9) isB = false;
      if (Math.min(better, gauss.value) < ground - 1e-6) neverBelow = false;
    }
    check(neverBelow, 'p2 C：试探函数算出的数不低于准确值');
    const isC = !neverBelow;
    const evens: ((x: number) => number)[] = [() => 0, (x) => 40 * x * x, (x) => 80 * Math.exp(-40 * x * x), (x) => -60 * Math.cos(5 * x)];
    const odds: ((x: number) => number)[] = [
      (x) => Math.sin(2 * Math.PI * x), (x) => x * (0.25 - x * x), (x) => x ** 3 * (0.25 - x * x),
      (x) => (Math.abs(x) < 0.25 ? x : Math.sign(x) * (0.5 - Math.abs(x))), (x) => Math.sin(2 * Math.PI * x) - 0.4 * Math.sin(4 * Math.PI * x),
    ];
    const isD = evens.every((V) => {
      const second = level(V, -0.5, 0.5, 2);
      return odds.every((f) => mean(f, V, -0.5, 0.5, 4000) >= second - 1e-4 * Math.abs(second));
    });
    // E：谐振子 V = x²，E₁ = 1，⟨x²⟩₁ = 1/2
    const x2 = (f: (x: number) => number) => simpson((x) => (x * f(x)) ** 2, -L, L) / simpson((x) => f(x) ** 2, -L, L);
    const sq = (x: number) => x * x;
    const low = (x: number) => Math.exp(-0.45 * x * x);
    // 混进 ψ₁ 和 ψ₅ 都为偶的一份，⟨x²⟩ 只在 ψ₁、ψ₃ 之间有交叉项；调 ψ₃ 的系数让 ⟨x²⟩ 恰为 1/2
    const h2 = (x: number) => (4 * x * x - 2) / Math.sqrt(8);
    const h4 = (x: number) => (16 * x ** 4 - 48 * x * x + 12) / Math.sqrt(384);
    const mix = (c: number) => (x: number) => (1 + c * h2(x) + 0.15 * h4(x)) * Math.exp((-x * x) / 2);
    let [lo, hi] = [-0.6, 0];
    for (let i = 0; i < 60; i++) {
      const m = (lo + hi) / 2;
      if (x2(mix(m)) > 0.5) hi = m;
      else lo = m;
    }
    const high = mix((lo + hi) / 2);
    const isE = !(mean(low, sq, -L, L) < mean(high, sq, -L, L) && Math.abs(x2(low) - 0.5) > Math.abs(x2(high) - 0.5) + 0.01);
    const p2 = chosen([isA, isB, isC, isD, isE]);

    // ---------- p3 ---------- 长度 nm、能量 eV
    const k = 0.0381 / 0.067;
    const slope = 5.0e6 * 1e-9; // eV/nm
    const energy = (b: number, kk = k) => {
      const R = 60 / b;
      const psi = (z: number) => z * Math.exp((-b * z) / 2);
      const d = (z: number) => (1 - (b * z) / 2) * Math.exp((-b * z) / 2);
      return simpson((z) => kk * d(z) ** 2 + slope * z * psi(z) ** 2, 0, R) / simpson((z) => psi(z) ** 2, 0, R);
    };
    const p3 = lowest((b) => energy(b), 0.05, 3).value * 1000;
    const exact3 = level((z) => (slope / k) * z, 0, 60, 1) * k * 1000;
    check(exact3 < p3 && p3 < 1.07 * exact3, 'p3：上界在准确值上面不远');
    agree(exact3, 2.338107 * Math.cbrt(k * slope * slope) * 1000, 'p3：格点和艾里零点一致', 1e-4);
    const right3 = (x: number) => Math.abs(x - p3) <= 5e-3 * p3;
    check([exact3, lowest((b) => energy(b, 0.0381), 0.05, 3).value * 1000, p3 * Math.cbrt(4)].every((x) => !right3(x)), 'p3：常见错答都判错');

    // ---------- p4 ----------
    const [ground, gap] = [-79.005, 19.8];
    const share = (average: number) => {
      // 其余的读数的平均是 −79.005 + g，g ≥ 19.8；扫 g，看哪个让基态那份最小
      let least = Infinity;
      for (let g = gap; g < 400; g += 0.05) least = Math.min(least, 1 - (average - ground) / g);
      return least;
    };
    const p4 = share(-77.49);
    for (const E of [-77.49, -77.489, -77.488]) check(share(E).toFixed(3) === '0.923', 'p4：三位小数不看末位怎样取');
    check([1 - p4, 77.49 / 79.005, Math.sqrt(p4), 1 - 1.515 / 24.6].every((x) => Math.abs(x - p4) > 2e-3), 'p4：常见错答都判错');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
