// 独立验算 physics.quantum-mechanics.oscillator-series 的 p1–p4（简单题、中等题）。
// 不套讲解的递推公式、ε = 2n + 1 和厄米多项式的节点：
// p1 把厄米方程在 ξ = 0 处一次次求导，由各阶导数读系数，再用龙格-库塔解同一个初值问题核对；
// p2 直接往外积分 ψ″ = (ξ² − ε)ψ，看两头的正负和大小，逐条找反例；ψₙ 由升算符一级一级造出来；
// p3 用打靶法求能级，在波函数上数零点、量最外两个零点的距离；
// p4 在 0 处立一堵墙，从 ψ(0) = 0、ψ′(0) = 1 出发打靶，找第 3 个能级，数墙内的零点。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.oscillator-series.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Path = { xi: number[]; y: number[] };

/** 从 ξ = 0、给定的值和斜率出发，用龙格-库塔法解 y″ = f(ξ, y, y′)，走到 end（可以是负的）。 */
function shoot(f: (s: number, y: number, v: number) => number, y0: number, v0: number, end: number, steps = 4000): Path {
  const h = end / steps;
  let [y, v] = [y0, v0];
  const out: Path = { xi: [0], y: [y0] };
  for (let i = 0; i < steps; i++) {
    const s = i * h;
    const k1 = f(s, y, v);
    const k2 = f(s + h / 2, y + (h * v) / 2, v + (h * k1) / 2);
    const k3 = f(s + h / 2, y + (h * v) / 2 + (h * h * k1) / 4, v + (h * k2) / 2);
    const k4 = f(s + h, y + h * v + (h * h * k2) / 2, v + h * k3);
    y += h * v + ((h * h) / 6) * (k1 + k2 + k3);
    v += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
    out.xi.push(s + h);
    out.y.push(y);
  }
  return out;
}

/** 谐振子的方程，长度以 ℓ、能量以 ½ħω 为单位。 */
const oscillator = (eps: number) => (s: number, y: number) => (s * s - eps) * y;
const last = (p: Path) => p.y[p.y.length - 1]!;

/** 从 0 往右打靶，尾巴在 far 处变号的那些 ε，从小到大取 count 个。 */
function levels(y0: number, v0: number, count: number, far = 6): number[] {
  const tail = (eps: number) => last(shoot(oscillator(eps), y0, v0, far));
  const found: number[] = [];
  for (let e = -2.03; found.length < count; e += 0.5) {
    let [lo, hi] = [e, e + 0.5];
    if (tail(lo) * tail(hi) >= 0) continue;
    const s = Math.sign(tail(lo));
    for (let i = 0; i < 50; i++) {
      const m = (lo + hi) / 2;
      if (Math.sign(tail(m)) === s) lo = m;
      else hi = m;
    }
    found.push((lo + hi) / 2);
  }
  return found;
}

/** 0 < ξ < until 里的零点，用线性插值定位。 */
const zeros = ({ xi, y }: Path, until: number) =>
  xi.flatMap((s, i) => (i > 1 && s < until && y[i - 1]! * y[i]! < 0 ? [s - ((s - xi[i - 1]!) * y[i]!) / (y[i]! - y[i - 1]!)] : []));

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.oscillator-series',
  notes: {
    p1: '在 0 处求导得 −4/3、4/15、0，再高的都是 0；ξ − (4/3)ξ³ + (4/15)ξ⁵ 和数值解在 0 到 2 上相符。填 −1.333、0.267、0 判对；分子漏了 1（用 2j − ε）、分子用 ε 不减 1、分母错一位，都判错。',
    p2: 'n = 1–8 的 ψₙ 在最右节点以外都为正（A 对）；ξ²、ξ² + 1、2ξ² − 3 乘 e^{−ξ²/2} 都不满足方程（B 错）；ε = 9 时偶的初值收得住，奇的飞涨（C 对）；ε = 1 ± 10⁻⁶、9 ± 10⁻⁶ 时偶的、奇的、混合的都至少在一头飞涨（D 错）；ε = 10.4 时偶的解两头同号，都趋于 −∞（E 错）。',
    p3: '三个零点的是第 4 级（n = 3），最外两个零点相距 2.4495 个特征长度，15 pm ÷ 2.4495 = 6.1237 pm，填 6.12。当成两个零点（n = 2）得 10.6，忘了乘 2 得 12.2，用中间到外边的 7.5 pm 除以 2.4495 得 3.06，都在容差以外。',
    p4: '墙内打靶，能级是 1.5、3.5、5.5 个 ħω，第 3 个在 ξ > 0 有 2 个零点。没有墙的第 3 级 2.5、把墙上的零点也算进去的 3、连左半边一起数的 5，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    // h″ = 2ξh′ − 10h 求 k 次导数，再令 ξ = 0：h⁽ᵏ⁺²⁾(0) = 2k·h⁽ᵏ⁾(0) − 10·h⁽ᵏ⁾(0)
    const d = [0, 1];
    for (let k = 0; k < 12; k++) d.push(2 * k * d[k]! - 10 * d[k]!);
    let factorial = 1;
    const a = d.map((v, k) => v / (factorial *= Math.max(k, 1)));
    const direct = shoot((s, y, v) => 2 * s * v - 10 * y, 0, 1, 2);
    check(
      direct.xi.every((s, i) => Math.abs(direct.y[i]! - a.reduce((u, c, k) => u + c * s ** k, 0)) < 1e-8),
      'p1：级数和数值解相符',
    );
    check(a.slice(7).every((c) => Math.abs(c) < 1e-15), 'p1：从 a₇ 起都是 0');

    // ---------- p2 ----------
    // A：ψₙ ∝ â₊ⁿψ₀，作用在多项式上是 P → 2ξP − P′（正的倍数不管）
    let poly = [1];
    let optA = true;
    for (let n = 1; n <= 8; n++) {
      const up = [0, ...poly.map((c) => 2 * c)];
      poly.forEach((c, k) => { if (k > 0) up[k - 1]! -= k * c; });
      poly = up;
      const value = (s: number) => poly.reduceRight((u, c) => u * s + c, 0);
      const grid = Array.from({ length: 12000 }, (_, i) => -6 + i * 1e-3 + 0.0003);
      const at = grid.flatMap((s, i) => (i > 0 && value(grid[i - 1]!) * value(s) < 0 ? [i] : []));
      check(at.length === n, `p2 A：ψ_${n} 有 ${n} 个节点`);
      optA &&= grid.slice(at[at.length - 1]!).every((s) => value(s) > 0);
    }
    // B：q(ξ)e^{−ξ²/2} 满足方程，(ξ² − ψ″/ψ) 就该是常数
    const solves = (q: (s: number) => number) => {
      const psi = (s: number) => q(s) * Math.exp((-s * s) / 2);
      const eps = [0.31, 0.77, 1.9, 2.6].map((s) => s * s - (psi(s + 1e-3) - 2 * psi(s) + psi(s - 1e-3)) / (1e-6 * psi(s)));
      return Math.max(...eps) - Math.min(...eps) < 1e-3;
    };
    check(solves((s) => 4 * s * s - 2), 'p2 B：4ξ² − 2 满足');
    const optB = [(s: number) => s * s, (s: number) => s * s + 1, (s: number) => 2 * s * s - 3].every(solves);
    // C、D：收得住，就是在 ξ = ±5 处两头都比 ξ = 0 附近小得多
    const held = (eps: number, y0: number, v0: number) => {
      const both = [5, -5].map((end) => shoot(oscillator(eps), y0, v0, end));
      const top = Math.max(...both.flatMap((p) => p.y.filter((_, i) => Math.abs(p.xi[i]!) < 1.5).map(Math.abs)));
      return both.every((p) => Math.abs(last(p)) < 0.02 * top);
    };
    const optC = held(9, 1, 0) && !held(9, 0, 1);
    const optD = [1 - 1e-6, 1 + 1e-6, 9 - 1e-6, 9 + 1e-6].some((eps) =>
      [[1, 0], [0, 1], [1, 1], [1, -2]].some(([y0, v0]) => {
        // 差得极小时要走得更远才看得出：看 |ψ| 过了 ξ = 5 以后是不是又涨回来
        const ends = [9, -9].map((end) => Math.abs(last(shoot(oscillator(eps), y0!, v0!, end, 9000))));
        return ends.every((e) => e < 1);
      }),
    );
    const [right, left] = [last(shoot(oscillator(10.4), 1, 0, 6)), last(shoot(oscillator(10.4), 1, 0, -6))];
    check(right < -10 && Math.abs(left / right - 1) < 1e-9, 'p2 E：两头都趋于负无穷');
    const optE = right > 0 && left < 0;

    // ---------- p3 ----------
    const even = levels(1, 0, 3);
    const odd = levels(0, 1, 3);
    const all = [...even.map((e) => ({ e, y0: 1, v0: 0 })), ...odd.map((e) => ({ e, y0: 0, v0: 1 }))].sort((p, q) => p.e - q.e);
    const spans = all.map(({ e, y0, v0 }) => {
      const half = zeros(shoot(oscillator(e), y0, v0, 5, 20000), Math.sqrt(e));
      return { count: 2 * half.length + (y0 === 0 ? 1 : 0), span: 2 * (half[half.length - 1] ?? 0) };
    });
    const three = spans.filter((s) => s.count === 3);
    check(three.length === 1, 'p3：三个零点的状态只有一个');
    const p3 = 0.9 / 0.06 / three[0]!.span;

    // ---------- p4 ----------
    const third = odd[2]!;
    const inside = zeros(shoot(oscillator(third), 0, 1, 5), Math.sqrt(third)).length;
    agree(odd[0]! / 2, 1.5, 'p4：第 1 级', 1e-6);
    agree(odd[1]! / 2, 3.5, 'p4：第 2 级', 1e-6);

    return {
      p1: { type: 'tuple', value: [a[3]!, a[5]!, Math.abs(a[7]!) < 1e-15 ? 0 : a[7]!] },
      p2: { type: 'choice', value: chosen([optA, optB, optC, optD, optE]) },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [third / 2, inside] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
