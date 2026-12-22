// 独立验算 physics.quantum-mechanics.scattering-states 的 p1–p4（简单题、中等题）。
// 不套势阶、δ 势的 R、T 公式，也不套「R/T = |E_b|/E」「sinθ = √(V₀/E)」：
// 势能切成一段段常数，从右边远处写死的状态出发，用复数的 (ψ, ψ′) 一段段往左传，再在左边拆成来、去两列；
// δ 势当成宽 w、面积不变的方阱（方墙），w 一次次减半外推到 0。束缚能也由同一套传法扫出来。
// R、T 都由两边的概率流算（T 不由 1 − R 得到），R + T = 1 另外核。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.scattering-states.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const real = (s: number, a: C): C => [s * a[0], s * a[1]];
const abs2 = (a: C) => a[0] ** 2 + a[1] ** 2;

/** 在 ψ″ = cψ（c 是实常数）里走一段 d（可负），传 (ψ, ψ′)。 */
function carry(c: number, d: number, [y, v]: [C, C]): [C, C] {
  const s = Math.sqrt(Math.abs(c));
  if (s * Math.abs(d) < 1e-12) return [add(y, real(d, v)), v];
  const [p, q] = c > 0 ? [Math.cosh(s * d), Math.sinh(s * d)] : [Math.cos(s * d), Math.sin(s * d)];
  return [add(real(p, y), real(q / s, v)), add(real((c > 0 ? 1 : -1) * s * q, y), real(p, v))];
}

/** 中间一段势能：[宽, 高] 从左到右；左边远处 0，右边远处 vPlus。K = ħ²/2m。 */
interface Potential {
  K: number;
  middle: [number, number][];
  vPlus: number;
}

interface Outcome {
  R: number;
  T: number;
  /** 透射、反射波与入射波振幅之比的模。 */
  c: number;
  b: number;
  /** 右边界处的 |ψ|²（以 |A|² 为单位）。 */
  edge: number;
}

function scatter({ K, middle, vPlus }: Potential, E: number): Outcome {
  const k1 = Math.sqrt(E / K);
  const q = Math.sqrt(Math.abs(E - vPlus) / K);
  // 右边远处写死：E > V₊ 时 ψ = e^{iqx}，E < V₊ 时 ψ = e^{−qx}，在右边界取 1
  const start: [C, C] = E > vPlus ? [[1, 0], [0, q]] : [[1, 0], [-q, 0]];
  let s = start;
  for (const [w, v] of [...middle].reverse()) s = carry((v - E) / K, -w, s);
  // 左边界处：ψ = A + B，ψ′ = ik₁(A − B)
  const over = mul(s[1], [0, -1 / k1]);
  const A = real(0.5, add(s[0], over));
  const B = real(0.5, add(s[0], real(-1, over)));
  const flux = (y: C, v: C) => y[0] * v[1] - y[1] * v[0]; // Im(ψ* ψ′)，两边质量相同
  const T = flux(...start) / (k1 * abs2(A));
  const R = abs2(B) / abs2(A);
  agree(R + T, 1, 'R + T = 1', 1e-7);
  return { R, T, c: 1 / Math.sqrt(abs2(A)), b: Math.sqrt(R), edge: 1 / abs2(A) };
}

/** 误差按 w 的幂展开：w、w/2、w/4、w/8 外推到 w → 0。 */
function limit(f: (w: number) => number, w: number): number {
  let row = [0, 1, 2, 3].map((i) => f(w / 2 ** i));
  for (let k = 1; row.length > 1; k++) row = row.slice(1).map((r, i) => (2 ** k * r - row[i]!) / (2 ** k - 1));
  return row[0]!;
}

function bisect(f: (x: number) => number, a: number, b: number): number {
  const sign = Math.sign(f(a));
  check(sign * f(b) < 0, '两端异号');
  for (let i = 0; i < 100; i++) {
    const m = (a + b) / 2;
    if (Math.sign(f(m)) === sign) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

const step = (V0: number): Potential => ({ K: 1, middle: [], vPlus: V0 });
/** 面积 −alpha、宽 w 的方阱，代替 −α δ(x)。 */
const spike = (K: number, alpha: number, w: number): Potential => ({ K, middle: [[w, -alpha / w]], vPlus: 0 });
const deltaR = (K: number, alpha: number, E: number, w0: number) => limit((w) => scatter(spike(K, alpha, w), E).R, w0);

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.scattering-states',
  notes: {
    p1: '先扫能量找到「过去以后动能剩一半」（E = 2V₀），再传波函数得 R = 0.02944。常见的错：直接用动能之比 1/2 代替波数之比得 0.111，只取反射振幅比、忘了平方得 0.172，填 T 得 0.971，都在容差以外。',
    p2: 'A 八个 E/V₀ > 1 都有 |C/A| > 1 且 T < 1（对）；B 三组强度、能量，−2 倍强度配 4 倍能量 T 不变（对）；C 往上的势阶（V₀ = 0.5E）成立，往下的（V₀ = −3E）T = 0.889、|C/A|² = 0.444，不成立（错）；D 随机的中间一段（含窄的尖阱、墙，V₊ 正负都有）里调到 |B/A| = 0.6，由右边的流独立算 T 都是 0.64（对）；E 能量低于台阶时 x = 0 处 |ψ|² 不是 0（错）。',
    p3: '方阱缩窄外推，调面积使 R = 0.35，再扫同一个阱的束缚态，得 10.769 meV。电子质量取 K = 38.1 meV·nm²，换成 10 倍质量结果不变。常见的错：R、T 颠倒得 37.1，用 R 直接乘得 7.0，都在容差以外。',
    p4: '沿镜面方向的波数不变，垂直方向单独解；二分「R 刚好小于 1」的角，得 0.5031 度。常见的错：用弧度填 0.00878，cos、sin 弄反得 89.5，忘了开方（θ 取 V₀/E）得 0.0044，都在容差以外。',
  },
  compute() {
    // ---------- p1 ----------
    const E1 = bisect((E) => (E - 1) / E - 0.5, 1.01, 50); // V₀ = 1
    const p1 = scatter(step(1), E1).R;

    // ---------- p2 ----------
    const up = [1.0001, 1.01, 1.1, 1.5, 2, 5, 40, 1e4].map((E) => scatter(step(1), E));
    const optA = up.every((o) => o.c > 1 && o.T < 1);
    const optB = [[0.7, 0.4], [2, 1], [-3, 5]].every(
      ([a, E]) => Math.abs(deltaR(1, a!, E!, 1e-3) - deltaR(1, -2 * a!, 4 * E!, 1e-3)) < 1e-6,
    );
    const optC = [step(0.5), step(-3)].every((p) => {
      const o = scatter(p, 1);
      return o.T <= o.c ** 2 + 1e-9;
    });
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let hits = 0;
    let worst = 0;
    for (let n = 0; n < 400; n++) {
      const shape: [number, number][] = Array.from({ length: 4 }, () =>
        rnd() < 0.3 ? [1e-3, (rnd() - 0.5) * 8000] : [0.2 + rnd(), (rnd() - 0.5) * 12],
      );
      const vPlus = (rnd() - 0.6) * 3;
      const at = (E: number) => scatter({ K: 1, middle: shape, vPlus }, E);
      const from = Math.max(0, vPlus) + 1e-3;
      for (let i = 0; i < 60; i++) {
        const [a, b] = [from + i * 0.25, from + (i + 1) * 0.25];
        if ((at(a).b - 0.6) * (at(b).b - 0.6) >= 0) continue;
        const o = at(bisect((E) => at(E).b - 0.6, a, b));
        hits++;
        worst = Math.max(worst, Math.abs(o.T - 0.64));
      }
    }
    check(hits > 50, `p2 D：找到足够多个 |B/A| = 0.6 的例子（${hits}）`);
    const optD = worst < 1e-6;
    const optE = [0.05, 0.5, 0.95].every((E) => scatter(step(1), E).edge < 1e-6);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3（meV、nm）----------
    const removal = (K: number) => {
      const scale = K * Math.sqrt(20 / K);
      return limit((w) => {
        const alpha = bisect((a) => scatter(spike(K, a, w), 20).R - 0.35, 1e-3 * scale, 5 * scale);
        // 同一个阱的束缚态：左边收住的 e^{κx} 传到右沿，朝外长大的那一份为 0
        const grow = (kappa: number) => {
          const [y, v] = carry(kappa ** 2 - alpha / w / K, w, [[1, 0], [kappa, 0]]);
          return v[0] + kappa * y[0];
        };
        const top = Math.sqrt(alpha / w / K);
        const kappa = bisect(grow, 1e-6 * top, top);
        return K * kappa ** 2;
      }, 2e-3 / Math.sqrt(20 / K));
    };
    const p3 = removal(38.1);
    agree(p3, removal(3.81), 'p3：和质量无关', 1e-5);

    // ---------- p4（neV、nm）----------
    const K4 = 2.07e4;
    const k4 = (2 * Math.PI) / 0.5;
    const lost = (deg: number) => {
      const t = (deg * Math.PI) / 180;
      const along = K4 * (k4 * Math.cos(t)) ** 2; // 沿镜面的一份，进出不变
      const across = K4 * k4 ** 2 - along;
      return scatter({ K: K4, middle: [], vPlus: 252 }, across).T - 1e-9;
    };
    const p4 = bisect(lost, 0.05, 5);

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
