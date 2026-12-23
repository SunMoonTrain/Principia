// 独立验算 physics.quantum-mechanics.bloch-electrons 的 p1–p4（简单题、中等题）。
// 不套「速度是 E(k) 的斜率除以 ħ」「周期是 h/|F|a」「范围是 W/|F|」这些现成的式子：
// p1 把两点的平面波叠起来，看拍的峰一段时间里走了多远；
// p2 真的解两种周期势（平面波展开，整个矩阵用雅可比法对角化），速度由状态的 ⟨p⟩/m 算；
//    标号随外力走时，隔一小步解一次，把 ⟨p⟩/m 累加成位置；
// p3 在标号上扫出最低点，用附近几点配抛物线，再让 E(k) 上的波包真的受力走一小段，由速度的增量定出质量；
// p4 让标号照外力一步一步走，记下位置来回一次的时间、最远和最近的位置，对两个频率定出格长和内建电场。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.bloch-electrons.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 实对称矩阵的本征值、本征矢（循环雅可比法），按本征值升序。 */
function eigen(input: number[][]): { vals: number[]; vecs: number[][] } {
  const n = input.length;
  const A = input.map((r) => [...r]);
  const V = A.map((_, i) => Array.from({ length: n }, (_x, j): number => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 40; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += A[p]![q]! ** 2;
    if (off < 1e-22) break;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const apq = A[p]![q]!;
        if (Math.abs(apq) < 1e-17) continue;
        const th = (A[q]![q]! - A[p]![p]!) / (2 * apq);
        const t = Math.sign(th || 1) / (Math.abs(th) + Math.hypot(th, 1));
        const c = 1 / Math.hypot(t, 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const [x, y] = [A[k]![p]!, A[k]![q]!];
          A[k]![p] = c * x - s * y;
          A[k]![q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [A[p]![k]!, A[q]![k]!];
          A[p]![k] = c * x - s * y;
          A[q]![k] = s * x + c * y;
          const [u, v] = [V[p]![k]!, V[q]![k]!];
          V[p]![k] = c * u - s * v;
          V[q]![k] = s * u + c * v;
        }
      }
  }
  const order = Array.from({ length: n }, (_, i) => i).sort((i, j) => A[i]![i]! - A[j]![j]!);
  return { vals: order.map((i) => A[i]![i]!), vecs: order.map((i) => V[i]!) };
}

const GMAX = 6;
interface Crystal { shift: number; v1: number; v2: number }
/** 单位 ħ = 1、质量 1、格长 1。势能 shift + 2v1 cos 2πx + 2v2 cos 4πx。返回第 band 个能带（从 0 起）的能量和 ⟨p⟩/m。 */
function bloch(c: Crystal, k: number, band: number): { e: number; v: number } {
  const G = Array.from({ length: 2 * GMAX + 1 }, (_, i) => 2 * Math.PI * (i - GMAX));
  const H = G.map((g, i) =>
    G.map((_, j) => {
      const d = Math.abs(i - j);
      return d === 0 ? (k + g) ** 2 / 2 + c.shift : d === 1 ? c.v1 : d === 2 ? c.v2 : 0;
    }),
  );
  const { vals, vecs } = eigen(H);
  return { e: vals[band]!, v: vecs[band]!.reduce((s, x, i) => s + x * x * (k + G[i]!), 0) };
}

/** 外力 F 下从带底 k = 0 出发，走到状态复原为止：返回用时和走过的最大范围。 */
function swing(c: Crystal, F: number): { period: number; range: number } {
  const steps = 200;
  // 复原：标号挪到哪里，全部平面波分量的动量集合才和开始时重合（差 2π 的整数倍）
  let dk = 0;
  const same = (k: number): boolean => Math.abs(k / (2 * Math.PI) - Math.round(k / (2 * Math.PI))) < 1e-9;
  let n = 0;
  const step = Math.PI / 100;
  let [x, lo, hi] = [0, 0, 0];
  do {
    const v = bloch(c, dk + step / 2, 0).v; // 中点法
    x += v * (step / F);
    lo = Math.min(lo, x);
    hi = Math.max(hi, x);
    dk += step;
    n++;
  } while (!same(dk) && n < 10 * steps);
  check(Math.abs(x) < 1e-6 * (hi - lo) + 1e-9, 'p2 E：走满一圈回到原处');
  return { period: (n * step) / F, range: hi - lo };
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.bloch-electrons',
  notes: {
    p1: '两列波叠成的拍，峰在 50 fs 里走的路除以时间。填 2.73 判对；用 ħk/m、用 E/ħk、忘了 E 的零点的几种都判错。',
    p2: 'A、D 用两个不同的周期势，⟨p⟩/m 由展开系数直接算；B 第一带顶和第二带底，标号各挪一小步看速度往哪边变；C 把势能关掉，E(k) 配抛物线得到的质量回到 1；E 两种势能的格长相同，走满一圈用时相同，宽的走得远。',
    p3: '带底在 cos kd = −0.893 处，不在布里渊区的边上。配抛物线和推一小段两种办法都得 0.907。拿 k = 0 或 kd = π 处的弯曲来算、只留第一项都判错。',
    p4: '标号一步一步走，对两个频率二分出格长和内建电场。填 11.4、20.0 判对（拿 11.4 往下算得 20.0 也对）；不管内建电场、范围忘了内建电场都判错。',
  },
  compute() {
    const ok = (x: number, v: number, rel = 5e-3): boolean => Math.abs(x - v) <= Math.max(1e-9, rel * Math.abs(v));

    // ---------- p1 ----------
    const hbar = 6.582e-16;
    const [k1, k2, E1, E2] = [6.9e9, 7.1e9, -0.045, -0.009];
    // |e^{i(k1x−ω1t)} + e^{i(k2x−ω2t)}|² 的峰，从 x=0 附近跟过去
    const beat = (x: number, t: number): number => {
      const [p, q] = [k1 * x - (E1 / hbar) * t, k2 * x - (E2 / hbar) * t];
      return (Math.cos(p) + Math.cos(q)) ** 2 + (Math.sin(p) + Math.sin(q)) ** 2;
    };
    const crest = (t: number, near: number): number => {
      let best = near;
      for (let w = 2e-9; w > 1e-18; w /= 5) {
        const c0 = best;
        for (let i = -20; i <= 20; i++) if (beat(c0 + (i * w) / 20, t) > beat(best, t)) best = c0 + (i * w) / 20;
      }
      return best;
    };
    let at = crest(0, 1e-10);
    const start = at;
    for (let i = 1; i <= 20; i++) at = crest(i * 2.5e-15, at);
    const p1 = (at - start) / 5e-14 / 1e5;
    const me = 9.109e-31;
    const wrong1 = [(1.0546e-34 * 7e9) / me / 1e5, 0.027 / hbar / 7e9 / 1e5, p1 / 2, p1 * 2];
    check(ok(2.73, p1), 'p1：照三位有效数字填');
    check(!wrong1.some((x) => ok(x, p1)), 'p1：常见的错判错');

    // ---------- p2 ----------
    const narrow: Crystal = { shift: 0, v1: -7, v2: 1.5 };
    const wide: Crystal = { shift: 0, v1: -3, v2: 0.5 };
    const ks = Array.from({ length: 24 }, (_, i) => ((i - 11) * Math.PI) / 12); // 一圈 24 格
    const curve = (c: Crystal, k: number, b: number): number => (bloch(c, k + 0.02, b).v - bloch(c, k - 0.02, b).v) / 0.04;
    const A = [narrow, wide].every((c) =>
      [0, 1].every((b) =>
        [0.3, 1.1, 2.7].every((k) => {
          const d = { ...c, shift: 5.7 };
          return Math.abs(bloch(c, k, b).v - bloch(d, k, b).v) < 1e-8 && Math.abs(curve(c, k, b) - curve(d, k, b)) < 1e-6;
        }),
      ),
    );
    // B：第一带（从 0 起编号 0）的顶在 π，第二带的底也在 π（或 0），找出来再推
    const B = [narrow, wide].every((c) => {
      const all = ks.map((k) => ({ k, e0: bloch(c, k, 0).e, e1: bloch(c, k, 1).e }));
      const top = all.reduce((x, y) => (y.e0 > x.e0 ? y : x)).k;
      const bottom = all.reduce((x, y) => (y.e1 < x.e1 ? y : x)).k;
      const push = -0.05; // 两处的标号都往同一边挪
      const dHole = bloch(c, top + push, 0).v - bloch(c, top, 0).v;
      const dElectron = bloch(c, bottom + push, 1).v - bloch(c, bottom, 1).v;
      return Math.abs(dHole) > 1e-4 && Math.abs(dElectron) > 1e-4 && dHole * dElectron < 0;
    });
    // C：晶体里带底的质量和 1 不同；势能关掉（取出来），配抛物线又得到 1
    const massIn = 1 / curve(narrow, 0, 0);
    const massOut = 1 / curve({ shift: 0, v1: 0, v2: 0 }, 0, 0);
    check(Math.abs(massOut - 1) < 1e-6, 'p2 C：取出来以后是原来的质量');
    const C = Math.abs(massIn - massOut) < 1e-3;
    // D：满带的速度之和是 0，可是每个各自并不是 0
    const vs = ks.map((k) => bloch(wide, k, 0).v);
    check(Math.abs(vs.reduce((s, x) => s + x, 0)) < 1e-8, 'p2 D：前半句对');
    const D = vs.every((v) => Math.abs(v) < 1e-6);
    const width = (c: Crystal): number => {
      const es = ks.map((k) => bloch(c, k, 0).e);
      return Math.max(...es) - Math.min(...es);
    };
    const [sw, sn] = [swing(wide, 0.2), swing(narrow, 0.2)];
    check(width(wide) > 1.5 * width(narrow), 'p2 E：一宽一窄');
    const E = Math.abs(sw.period - sn.period) < 1e-9 && sw.range > 1.2 * sn.range;

    // ---------- p3 ----------
    const d = 0.272;
    const K = 0.0381; // ħ²/2mₑ，eV·nm²
    const band = (k: number): number => 5 * Math.cos(k * d) + 1.4 * Math.cos(2 * k * d);
    const minimize = (lo0: number, hi0: number): number => {
      let [lo, hi] = [lo0, hi0];
      let best = lo;
      for (let r = 0; r < 12; r++) {
        const h = (hi - lo) / 200;
        for (let i = 0; i <= 200; i++) if (band(lo + i * h) < band(best)) best = lo + i * h;
        [lo, hi] = [best - 2 * h, best + 2 * h];
      }
      return best;
    };
    const kb = minimize(0, Math.PI / d);
    check(band(kb) < band(0) - 1 && band(kb) < band(Math.PI / d) - 0.01, 'p3：带底不在 0，也不在边上');
    const bend = (k: number): number => {
      const f = (h: number): number => (band(k + h) + band(k - h) - 2 * band(k)) / h ** 2;
      return (4 * f(0.005) - f(0.01)) / 3;
    };
    const ratio = (2 * K) / bend(kb);
    // 推一小段：单位 ħ = 1（能量 eV，长 nm），mₑ = 1/(2K)
    const slope = (k: number): number => (band(k + 1e-4) - band(k - 1e-4)) / 2e-4;
    const pushed = 0.01 / (slope(kb + 0.005) - slope(kb - 0.005)) * 2 * K;
    check(ok(pushed, ratio, 1e-3), 'p3：两种办法一致');
    const wrong3 = [(2 * K) / Math.abs(bend(0)), (2 * K) / Math.abs(bend(Math.PI / d)), (2 * K) / (5 * d * d), K / bend(kb), 1 / ratio];
    check(ok(0.907, ratio), 'p3：照三位有效数字填');
    check(!wrong3.some((x) => ok(x, ratio)), 'p3：常见的错判错');

    // ---------- p4 ----------
    const h = 4.136e-15;
    const hb = h / (2 * Math.PI);
    const W = 0.018;
    /** 格长 a（m）、电场 F（V/m）时，从带底出发走一遍，返回频率和范围（m）。 */
    const run = (a: number, F: number): { f: number; range: number } => {
      const N = 20000;
      const guess = 4e-12 / N; // 时间步长
      let [k, x, t, hi, prev] = [0, 0, 0, 0, 0];
      let moved = false;
      for (let i = 0; i < 40 * N; i++) {
        const mid = k + (F / hb) * (guess / 2);
        const v = ((W / 2) * a * Math.sin(mid * a)) / hb;
        prev = x;
        x += v * guess;
        k += (F / hb) * guess;
        t += guess;
        hi = Math.max(hi, x);
        if (x > hi / 2) moved = true;
        if (moved && v < 0 && x < 1e-4 * hi) {
          // 落回出发处：末尾按抛物线，x ∝ (T−t)²，由前后两点推出 T
          const [r0, r1] = [Math.sqrt(prev), Math.sqrt(Math.max(x, 0))];
          t += (guess * r1) / (r0 - r1);
          break;
        }
      }
      return { f: 1 / t, range: hi };
    };
    const solve = (g: (x: number) => number, lo0: number, hi0: number): number => {
      let [lo, hi] = [lo0, hi0];
      const up = g(hi) > 0;
      for (let i = 0; i < 28; i++) {
        const m = (lo + hi) / 2;
        if (g(m) > 0 === up) hi = m;
        else lo = m;
      }
      return (lo + hi) / 2;
    };
    // 给定 a，由第一次的频率定内建电场，再看第二次的频率
    const built = (a: number): number => solve((Fb) => run(a, 0.3e6 + Fb).f - 1.1e12, 0, 1e6);
    const a = solve((x) => run(x, 0.8e6 + built(x)).f - 2.48e12, 6e-9, 14e-9);
    const Fb = built(a);
    const p4 = [a * 1e9, run(a, 0.8e6 + Fb).range * 1e9];
    const naive = (h * 2.48e12) / 0.8e6 * 1e9;
    check(ok(11.4, p4[0]!) && ok(20.0, p4[1]!), 'p4：照三位有效数字填');
    check(![naive, (h * 1.1e12) / 0.3e6 * 1e9, p4[0]! / 2, p4[0]! / (2 * Math.PI)].some((x) => ok(x, p4[0]!)), 'p4：格长常见的错判错');
    check(![(W / 0.8e6) * 1e9, p4[1]! / 2, p4[1]! * 2].some((x) => ok(x, p4[1]!)), 'p4：范围常见的错判错');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'number', value: ratio },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
