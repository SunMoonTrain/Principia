// 独立验算 physics.quantum-mechanics.delta-potential 的 p1–p4（简单题、中等题）。
// 不套「ψ′ 的跳跃等于 −(2mα/ħ²)ψ(0)」「E = −mα²/2ħ²」这两条现成的式子：
// 把 δ 势阱当成宽 w、深 α/w 的方阱（面积不变），一段常数势里的解直接用三角、双曲函数传过去，
// 两边收得住就是束缚态（不预先假定偶），再让 w 一次次减半，外推到 w → 0。积分都用数值积分。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.delta-potential.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 在 ψ″ = cψ（c 是常数）里走一段 d，传 (ψ, ψ′)。 */
function carry(c: number, d: number, y: number, v: number): [number, number] {
  const s = Math.sqrt(Math.abs(c));
  if (s * d < 1e-12) return [y + v * d, v];
  return c > 0
    ? [y * Math.cosh(s * d) + (v / s) * Math.sinh(s * d), y * s * Math.sinh(s * d) + v * Math.cosh(s * d)]
    : [y * Math.cos(s * d) + (v / s) * Math.sin(s * d), -y * s * Math.sin(s * d) + v * Math.cos(s * d)];
}

/** 误差按 w 的幂展开：w、w/2、w/4、w/8 四个值外推到 w → 0。 */
function limit(f: (w: number) => number, w: number): number {
  let row = [0, 1, 2, 3].map((i) => f(w / 2 ** i));
  for (let k = 1; row.length > 1; k++) row = row.slice(1).map((r, i) => (2 ** k * r - row[i]!) / (2 ** k - 1));
  return row[0]!;
}

/** 方阱（面积 alpha、宽 w，K = ħ²/2m）里，从左边收住的解走到右沿，朝外长大的那一份；为 0 就是束缚态。 */
function growing(K: number, alpha: number, w: number, kappa: number): number {
  const [y, v] = carry(kappa * kappa - alpha / w / K, w, 1, kappa);
  return v + kappa * y;
}

/** 扫 (0, top) 里全部 κ。 */
function bound(K: number, alpha: number, w: number, top: number): number[] {
  const found: number[] = [];
  const N = 4000;
  for (let i = 1; i < N; i++) {
    let [a, b] = [(top * i) / N, (top * (i + 1)) / N];
    if (growing(K, alpha, w, a) * growing(K, alpha, w, b) > 0) continue;
    for (let j = 0; j < 60; j++) {
      const m = (a + b) / 2;
      if (growing(K, alpha, w, a) * growing(K, alpha, w, m) <= 0) b = m;
      else a = m;
    }
    found.push((a + b) / 2);
  }
  return found;
}

/** 没有归一化的束缚态，原点在阱的左沿。返回 [ψ, ψ′]。 */
function state(K: number, alpha: number, w: number, kappa: number): (x: number) => [number, number] {
  const c = kappa * kappa - alpha / w / K;
  const [yR] = carry(c, w, 1, kappa);
  return (x) => {
    if (x < 0) return [Math.exp(kappa * x), kappa * Math.exp(kappa * x)];
    if (x <= w) return carry(c, x, 1, kappa);
    const t = yR * Math.exp(-kappa * (x - w));
    return [t, -kappa * t];
  };
}

function simpson(f: (x: number) => number, a: number, b: number, n = 4000): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
}

/** 在 [−far, w + far] 里分三段积分，跳跃点都在分点上。 */
const total = (f: (x: number) => number, w: number, far: number) =>
  simpson(f, -far, -1e-13) + simpson(f, 0, w, 200) + simpson(f, w + 1e-13, w + far);

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.delta-potential',
  notes: {
    p1: '方阱缩窄外推，E 取四个值（负、零、正）都得 −2.000。常见的错：漏掉因子 2 得 −0.5，符号弄反得 4，只写跳跃得 −3，都在容差以外。',
    p2: 'A 墙（α < 0）在很宽的 κ 范围里没有束缚态（错）；B 质量变成 1836 倍，衰减长度变成 1/1836（错）；C 三个 L 都有 P(2α) = P(α)²（对）；D |ψ|² 在 0 两侧的斜率一正一负、不趋于 0（错）；E 四个能量、两种左边的斜率，跳跃除以 ψ(0) 都是同一个数（对）。',
    p3: '每个宽度先调面积使 E = −13.6 eV，再把面积加倍，积分得 −40.8、0.8889。常见的错：用新束缚态的能量 −54.4，忘了 ⟨V⟩ 要用新势得 −13.6，系数不平方得 0.943，都在容差以外。',
    p4: '面积 0.12 eV·nm、宽度外推到 0，得 6.331 meV、3.116%。用 2κ × 0.15 nm 近似得 3.17，只差 1.6%；忘了有效质量得 94.5 meV，漏掉 |ψ|² 两边都算得 1.57，在容差以外。',
  },
  compute() {
    // ---------- p1（nm；K = 1，α = 2 × 3.0）----------
    const after = (E: number, y: number, v: number, area: number) =>
      limit((w) => carry(-E - area / w, w, y, v)[1], 1e-3);
    const slopes = [-9, -1, 0, 20].map((E) => after(E, 0.5, 1, 6));
    for (const s of slopes) agree(s, slopes[0]!, 'p1：和能量无关', 1e-6);

    // ---------- p2（K = 1）----------
    const kappaOf = (K: number, area: number, w0: number, top: number) =>
      limit((w) => {
        const all = bound(K, area, w, top);
        check(all.length === 1, '窄阱里恰有一个束缚态');
        return all[0]!;
      }, w0);
    const wall = [1e-1, 1e-2, 1e-3].every((w) => bound(1, -2, w, 60).length === 0);
    const kLight = kappaOf(1, 2, 1e-3, 4);
    const kHeavy = kappaOf(1 / 1836, 2, 1e-7, 4 * 1836);
    const optA = !wall;
    const optB = kHeavy < kLight;
    const outside = (area: number, L: number) =>
      limit((w) => {
        const k = bound(1, area, w, 10)[0]!;
        const f = state(1, area, w, k);
        const rho = (x: number) => f(x)[0] ** 2;
        const far = 25 / k;
        const mid = w / 2;
        return (simpson(rho, mid - L - far, mid - L) + simpson(rho, mid + L, mid + L + far)) / total(rho, w, far);
      }, 4e-3);
    const optC = [0.2, 0.5, 1].every((L) => Math.abs(outside(4, L) / outside(2, L) ** 2 - 1) < 1e-5);
    const bend = limit((w) => {
      const k = bound(1, 2, w, 4)[0]!;
      const f = state(1, 2, w, k);
      const [[a, b], [c, d]] = [f(0), f(w)];
      return 2 * c * d - 2 * a * b;
    }, 1e-3);
    const optD = Math.abs(bend) < 1e-2;
    const ratios = [-4, 0, 1, 30].flatMap((E) => [-2, 3].map((v) => (after(E, 1, v, 2) - v) / 1));
    const optE = ratios.every((r) => Math.abs(r - ratios[0]!) < 1e-5);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（eV、nm）----------
    const K3 = 0.0381;
    const k3 = Math.sqrt(13.6 / K3);
    const decay = (w: number): [number, number] => {
      let [lo, hi] = [0.01 * K3 * k3, 10 * K3 * k3]; // 调面积，使束缚态正好在 −13.6
      for (let i = 0; i < 80; i++) {
        const m = (lo + hi) / 2;
        if (growing(K3, m, w, k3) > 0) lo = m;
        else hi = m;
      }
      const area = (lo + hi) / 2;
      const all = bound(K3, 2 * area, w, 5 * k3);
      check(all.length === 1, 'p3：新阱恰有一个束缚态');
      const [old, now] = [state(K3, area, w, k3), state(K3, 2 * area, w, all[0]!)];
      const far = 25 / k3;
      const norm = total((x) => old(x)[0] ** 2, w, far);
      const energy = total((x) => K3 * old(x)[1] ** 2, w, far) - ((2 * area) / w) * simpson((x) => old(x)[0] ** 2, 0, w, 200);
      const overlap = total((x) => old(x)[0] * now(x)[0], w, far);
      return [energy / norm, overlap ** 2 / norm / total((x) => now(x)[0] ** 2, w, far)];
    };
    const p3: [number, number] = [limit((w) => decay(w)[0], 2e-4), limit((w) => decay(w)[1], 2e-4)];

    // ---------- p4（eV、nm）----------
    const K4 = 0.0381 / 0.067;
    const area4 = 0.4 * 0.3;
    const k4 = kappaOf(K4, area4, 0.02, 1);
    const inside = limit((w) => {
      const k = bound(K4, area4, w, 1)[0]!;
      const f = state(K4, area4, w, k);
      const rho = (x: number) => f(x)[0] ** 2;
      const [mid, far] = [w / 2, 25 / k];
      const near = simpson(rho, mid - 0.15, -1e-13) + simpson(rho, 0, w, 200) + simpson(rho, w + 1e-13, mid + 0.15);
      return near / total(rho, w, far);
    }, 0.02);
    const p4: [number, number] = [1000 * K4 * k4 ** 2, 100 * inside];

    return {
      p1: { type: 'number', value: slopes[0]! },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
