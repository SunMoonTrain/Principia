// 独立验算 physics.quantum-information.state-discrimination 的 p1–p4（简单题、中等题）。
// 只按题干算（npm run statements 导出的题面），算完后由 runVerification 读标准答案比对。
// 只从「机会 = 振幅的平方」出发，写成 2×2 的实对称矩阵来算，不用布洛赫球，也不用讲解里的上限公式。
// 题里的偏振全是线偏振，振幅都是实数，测量算符的虚部对读数的机会没有贡献，所以用实矩阵就够。
// 单独运行：npx tsx tools/verify/physics.quantum-information.state-discrimination.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.electromagnetism._es.ts';

type Vec = [number, number];
/** 实对称矩阵 [[p, q], [q, r]]。 */
interface Sym {
  p: number;
  q: number;
  r: number;
}

const RAD = Math.PI / 180;
/** 偏振角（度）对应的振幅。 */
const pol = (deg: number): Vec => [Math.cos(deg * RAD), Math.sin(deg * RAD)];
/** 照玻恩规则：处在 a 的，测出 b 的机会。 */
const born = (a: Vec, b: Vec): number => (a[0] * b[0] + a[1] * b[1]) ** 2;
/** 算符 E 的读数在状态 v 上出现的机会。 */
const prob = (E: Sym, v: Vec): number => E.p * v[0] * v[0] + 2 * E.q * v[0] * v[1] + E.r * v[1] * v[1];
const minEig = (E: Sym): number => (E.p + E.r) / 2 - Math.hypot((E.p - E.r) / 2, E.q);
const maxEig = (E: Sym): number => (E.p + E.r) / 2 + Math.hypot((E.p - E.r) / 2, E.q);
const rankOne = (w: number, v: Vec): Sym => ({ p: w * v[0] * v[0], q: w * v[0] * v[1], r: w * v[1] * v[1] });

/** 在 [lo, hi] 上取 n+1 个点，返回最大值和取到它的地方。 */
function scanMax(f: (x: number) => number, lo: number, hi: number, n: number): { x: number; y: number } {
  let best = { x: lo, y: -Infinity };
  for (let i = 0; i <= n; i++) {
    const x = lo + ((hi - lo) * i) / n;
    const y = f(x);
    if (y > best.y) best = { x, y };
  }
  return best;
}

/** mulberry32，结果可复现。线性同余相邻的数有关联，模拟会偏。 */
function makeRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** 照题面取三位有效数字。 */
const round3 = (x: number): number => Number(x.toPrecision(3));

export const verification: Verification = {
  lesson: 'physics.quantum-information.state-discrimination',
  notes: {
    p1: '四个状态取实振幅，偏振角 22.5°、67.5°、112.5°、157.5°（z 轴的读数看第一位，x 轴的看第二位）。（1）先按 0°/90° 测，状态落到读出的那一个，再按 45°/135° 测，把两次都读错的机会逐支相乘、四种内容平均，得 sin²22.5°/2 = 0.07322；另用 40 万次模拟核对。（2）先核四个 ½|s_k><s_k| 加起来是单位矩阵；再逐个算「备 j 读 k」的机会，按错了几位归类，得都对 0.5、错一条 0.5、都错 0；另照这张概率表模拟 40 万次。普通比特的 16 种编法配 16 种猜法全列，两条都对最好也是 2/4（解答末尾那句）。',
    p2: '每种机器都是一组半正定、加起来等于 1 的 2×2 矩阵。A：四个算符的迹加起来是 2，每个的迹不小于它在自己方向上的机会，所以 4×60% = 2.4 > 2，做不到；另随机造 20 万组四读数测量，四个机会里最小的从没超过 0.5。B：扫投影的方向，两个机会相等时都到 96.98%，做得到。C：在全部 0 ≤ E ≤ 1 上扫，「0° 红 + 45° 红 + 90° 绿」最大是 2.707，到不了 3。D：E = 0.3 就行。E：两个光源的平均算符逐个矩阵元相等，任何算符给的机会都一样。选 B、D。',
    p3: '对一个光子把「四种偏振 × 两种读数」全列出来：读数的机会乘上两份各自验过的机会。ϑ = 0° 得 0.625，ϑ = 22.5° 也得 0.625；从 0° 到 90° 扫，机会不随 ϑ 变（最大最小相差不到 1e-12）；20 次方得 8.27×10⁻⁵。另照流程逐步模拟 40 万次，两个角各核一遍。',
    p4: '（1）逐支相乘：0° 的光子必过，45° 的一半不过，1/2 × 1/2 = 0.25。（2）决不说错逼得「沿 0°」的算符是 a|135°><135°|，「沿 45°」的是 b|90°><90°|；剩下的「不知道」要半正定。在 (a, b) 网格上找满足条件的最大开口机会，再在 a = b 上二分，得 1 − cos45° = 0.29289。不要求两种开口机会相等时，平均的最大值也是这个数。（3）例 1 那台猜对的机会由扫片子的方向得出，按得分相等解 k，得 3.8284；另在 k 上二分两台得分之差核对。',
  },
  compute() {
    // ---------- p1 ----------
    const Z: [Vec, Vec] = [pol(0), pol(90)];
    const X: [Vec, Vec] = [pol(45), pol(135)];
    // 内容 (a, b)：z 读数应是 a，x 读数应是 b。四个状态在布洛赫球上是 z-x 平面的对角线方向，偏振角是一半
    const code = (a: number, b: number): Vec => {
      const angle = Math.atan2(b === 0 ? 1 : -1, a === 0 ? 1 : -1) / RAD; // 布洛赫球上的角
      return pol(angle / 2);
    };
    let bothWrong = 0;
    for (const a of [0, 1] as const) {
      for (const b of [0, 1] as const) bothWrong += (born(code(a, b), Z[1 - a] as Vec) * born(Z[1 - a] as Vec, X[1 - b] as Vec)) / 4;
    }
    const rand = makeRand(20261230);
    let hit = 0;
    const N = 400_000;
    for (let i = 0; i < N; i++) {
      const a = rand() < 0.5 ? 0 : 1;
      const b = rand() < 0.5 ? 0 : 1;
      const z = rand() < born(code(a, b), Z[0]) ? 0 : 1;
      const x = rand() < born(Z[z], X[0]) ? 0 : 1;
      if (z !== a && x !== b) hit++;
    }
    agree(hit / N, bothWrong, 'p1（1）模拟', 2e-2);
    // （2）四种读数的仪器：½|s_k><s_k|，k = 2a + b
    const s4 = [code(0, 0), code(0, 1), code(1, 0), code(1, 1)];
    const E4 = s4.map((v) => rankOne(0.5, v));
    const sum4 = E4.reduce((t, m) => ({ p: t.p + m.p, q: t.q + m.q, r: t.r + m.r }), { p: 0, q: 0, r: 0 });
    check(Math.abs(sum4.p - 1) + Math.abs(sum4.q) + Math.abs(sum4.r - 1) < 1e-12, 'p1（2）：四个算符加起来是 1');
    const wrong = [0, 0, 0]; // 错 0、1、2 条的机会
    const wrongSim = [0, 0, 0];
    const bits = (x: number): number => (x & 1) + (x >> 1);
    s4.forEach((v, j) => E4.forEach((m, k) => (wrong[bits(j ^ k)]! += prob(m, v) / 4)));
    for (let i = 0; i < N; i++) {
      const j = Math.floor(rand() * 4);
      let u = rand();
      let k = 0;
      while (k < 3 && (u -= prob(E4[k]!, s4[j]!)) >= 0) k++;
      wrongSim[bits(j ^ k)]! += 1 / N;
    }
    check(wrong.every((w, i) => Math.abs(w - wrongSim[i]!) < 5e-3), 'p1（2）模拟');
    let classical = 0;
    for (let enc = 0; enc < 16; enc++) {
      for (let g0 = 0; g0 < 4; g0++) {
        for (let g1 = 0; g1 < 4; g1++) {
          let ok = 0;
          for (let m = 0; m < 4; m++) if ((((enc >> m) & 1) === 0 ? g0 : g1) === m) ok++;
          classical = Math.max(classical, ok / 4);
        }
      }
    }

    check(classical === 0.5, 'p1 解答：普通比特两条都对最好 0.5');

    // ---------- p2 ----------
    const four = [0, 45, 90, 135].map(pol) as [Vec, Vec, Vec, Vec];
    let bestA = 0;
    for (let t = 0; t < 200_000; t++) {
      // 随机的四个半正定矩阵 G_i，S = ΣG_i，E_i = S^(-1/2) G_i S^(-1/2)
      const g = four.map((v) => {
        const w = rand() + 0.05;
        const u = pol(Math.atan2(v[1], v[0]) / RAD + (rand() - 0.5) * 60);
        const m = rankOne(w, u);
        const noise = 0.2 * rand();
        return { p: m.p + noise, q: m.q, r: m.r + noise };
      });
      const S = g.reduce((s, m) => ({ p: s.p + m.p, q: s.q + m.q, r: s.r + m.r }), { p: 0, q: 0, r: 0 });
      const det = Math.sqrt(S.p * S.r - S.q * S.q);
      const tau = Math.sqrt(S.p + S.r + 2 * det);
      // √S = (S + det·1)/tau，再求逆
      const a = (S.p + det) / tau;
      const b = S.q / tau;
      const c = (S.r + det) / tau;
      const d = a * c - b * b;
      const [ia, ib, ic] = [c / d, -b / d, a / d];
      const sandwich = (m: Sym): Sym => {
        const h00 = ia * m.p + ib * m.q;
        const h01 = ia * m.q + ib * m.r;
        const h10 = ib * m.p + ic * m.q;
        const h11 = ib * m.q + ic * m.r;
        return { p: h00 * ia + h01 * ib, q: h00 * ib + h01 * ic, r: h10 * ib + h11 * ic };
      };
      const E = g.map(sandwich);
      if (t < 100) {
        const sum = E.reduce((s, m) => s + m.p + m.r, 0);
        check(Math.abs(sum - 2) < 1e-9 && E.every((m) => minEig(m) > -1e-12), 'p2 A：造出来的真是一组测量');
      }
      bestA = Math.max(bestA, Math.min(...E.map((m, i) => prob(m, four[i] as Vec))));
    }
    const boundA = 2 / 4; // 迹的账：4t ≤ ΣtrE_i = 2
    check(bestA <= boundA + 1e-9, 'p2 A：随机的测量都不超过迹给的界');

    // B：红灯是沿 α 的投影
    const redGreen = scanMax((al) => Math.min(born(pol(0), pol(al)), 1 - born(pol(70), pol(al))), -90, 90, 180_000);

    // C：0 ≤ E ≤ 1 的极端点是投影、0、1；三件事机会之和是线性的，最大值在极端点上
    const three = (E: Sym): number => prob(E, pol(0)) + prob(E, pol(45)) + (1 - prob(E, pol(90)));
    let bestC = Math.max(three({ p: 0, q: 0, r: 0 }), three({ p: 1, q: 0, r: 1 }));
    bestC = Math.max(bestC, scanMax((al) => three(rankOne(1, pol(al))), 0, 180, 180_000).y);

    const flat: Sym = { p: 0.3, q: 0, r: 0.3 };
    const okD = [0, 13, 45, 77, 120].every((d) => Math.abs(prob(flat, pol(d)) - 0.3) < 1e-12) && maxEig(flat) <= 1;

    let gapE = 0;
    for (let t = 0; t < 10_000; t++) {
      const E: Sym = { p: rand(), q: rand() - 0.5, r: rand() };
      const one = (prob(E, pol(0)) + prob(E, pol(90))) / 2;
      const two = (prob(E, pol(45)) + prob(E, pol(135))) / 2;
      gapE = Math.max(gapE, Math.abs(one - two));
    }
    const p2 = chosen([boundA >= 0.6, redGreen.y >= 0.95, bestC >= 3 - 1e-6, okD, gapE > 0.1]);

    // ---------- p3 ----------
    const passBoth = (th: number): number => {
      let s = 0;
      for (const v of four) for (const out of [pol(th), pol(th + 90)]) s += (born(v, out) * born(out, v) ** 2) / 4;
      return s;
    };
    const jia = passBoth(0);
    const yi = passBoth(22.5);
    for (const th of [0, 22.5]) {
      let ok = 0;
      for (let i = 0; i < N; i++) {
        const v = four[Math.floor(rand() * 4)] as Vec;
        const out = rand() < born(v, pol(th)) ? pol(th) : pol(th + 90);
        if (rand() < born(out, v) && rand() < born(out, v)) ok++;
      }
      agree(ok / N, passBoth(th), 'p3 模拟', 1e-2);
    }
    const bestTh = scanMax(passBoth, 0, 90, 9000).y;
    const worstTh = -scanMax((t) => -passBoth(t), 0, 90, 9000).y;
    check(bestTh - worstTh < 1e-12, 'p3：和 ϑ 无关');
    const all20 = Math.max(jia, yi) ** 20 / 1e-5;

    // ---------- p4 ----------
    const [s0, s45] = [pol(0), pol(45)];
    const open1 = 0.5 * (1 - born(s0, pol(0))) + 0.5 * (1 - born(s45, pol(0)));
    const rest = (a: number, b: number): Sym => {
      const e0 = rankOne(a, pol(135)); // 对 45° 的机会是 0
      const e45 = rankOne(b, pol(90)); // 对 0° 的机会是 0
      return { p: 1 - e0.p - e45.p, q: -e0.q - e45.q, r: 1 - e0.r - e45.r };
    };
    check(born(s45, pol(135)) < 1e-30 && born(s0, pol(90)) < 1e-30, 'p4：决不说错');
    // 两种开口机会：a·|<135|0>|²、b·|<90|45>|²，都是一半，所以要求相等就是 a = b
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 100; i++) {
      const m = (lo + hi) / 2;
      if (minEig(rest(m, m)) >= 0) lo = m;
      else hi = m;
    }
    const open2 = lo * born(s0, pol(135));
    let free = 0;
    for (let i = 0; i <= 1000; i++) {
      for (let j = 0; j <= 1000; j++) {
        const [a, b] = [i / 1000, j / 1000];
        if (minEig(rest(a, b)) >= 0) free = Math.max(free, 0.5 * a * born(s0, pol(135)) + 0.5 * b * born(s45, pol(90)));
      }
    }
    check(free <= open2 + 1e-9 && free > open2 - 1e-3, 'p4：不要求两种相等，平均的最大值也是同一个数');

    // （3）例 1 那台：片子过就猜 45°，不过就猜 0°，扫片子的方向取最好
    const right = scanMax((al) => 0.5 * born(s45, pol(al)) + 0.5 * (1 - born(s0, pol(al))), 0, 180, 180_000).y;
    const kEqual = (right - open2) / (1 - right);
    let [kLo, kHi] = [0, 10];
    for (let i = 0; i < 100; i++) {
      const m = (kLo + kHi) / 2;
      if (right - (1 - right) * m > open2) kLo = m;
      else kHi = m;
    }
    agree(kLo, kEqual, 'p4（3）二分', 1e-9);

    const answers = { p1: [bothWrong, wrong[0]!, wrong[2]!], p3: [jia, yi, all20], p4: [open1, open2, kEqual] };
    // 照题面的位数填，按各题的容差（p1、p4 绝对 0.0005，p3 相对 0.005）都判得对
    for (const x of [...answers.p1, ...answers.p4]) check(Math.abs(Number(x.toFixed(3)) - x) <= 0.0005, 'p1、p4：取三位小数不会判错');
    for (const x of answers.p3) check(Math.abs(round3(x) - x) <= 0.005 * x, 'p3：取三位有效数字不会判错');
    return {
      p1: { type: 'tuple', value: answers.p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: answers.p3 },
      p4: { type: 'tuple', value: answers.p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
