// 独立验算 physics.thermal-physics.chemical-potential 的 p1–p4（简单题、中等题）。
// 题面没给 R，按 CODATA 取精确值 R = N_A·k_B（两个定义值的乘积，8.314 462 618…）。
// 只从「熵对 U、V、n 的函数」出发，不套 G = μN、ΔS = Δμ·ΔN/T 这些讲解里的结论：
//   理想气体 S(U, V, n) = nR[ln(V/n) + c·ln(U/(ncR)) + s₀]（c = C_{V,m}/R，s₀ 任取，取两个值核对结果和它无关）。
// 化学势一律按定义用数值求导得出：μ = −T(∂S/∂n)_{U,V} 或 (∂F/∂n)_{T,V}（五点差分）。
// 平衡态一律数值求总熵的最大（或恒温时总自由能的最小），再和分压、指数的闭式核对。
// 选择题模拟两只杯子之间搬水的过程，再用总自由能核对（数都写在 notes 里）。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.chemical-potential.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, bisect, check, chosen } from './physics.electromagnetism._es.ts';

const R = 6.022_140_76e23 * 1.380_649e-23; // J/(mol·K)

/** 理想气体的熵（n 用 mol）。 */
const entropyIdeal = (U: number, V: number, n: number, c: number, s0: number): number =>
  n * R * (Math.log(V / n) + c * Math.log(U / (n * c * R)) + s0);

/** 两个状态的熵差 S(U+du, V, n+dn) − S(U, V, n)，用 log1p 写，避免大数相减丢精度。 */
function entropyChange(U: number, V: number, n: number, du: number, dn: number, c: number, s0: number): number {
  // S = nR[ln V + c ln U − (1 + c) ln n − c ln(cR) + s0]
  const bracket = Math.log(V / n) + c * Math.log(U / (n * c * R)) + s0;
  const change = c * Math.log1p(du / U) - (1 + c) * Math.log1p(dn / n);
  return R * (dn * bracket + (n + dn) * change);
}

/** 五点差分。 */
const d5 = (f: (x: number) => number, x: number, h: number): number =>
  (f(x - 2 * h) - 8 * f(x - h) + 8 * f(x + h) - f(x + 2 * h)) / (12 * h);

/** 理想气体每摩尔的化学势，按定义 −T(∂S/∂n)_{U,V} 数值求导；T 由 U = ncRT 给出。 */
function muIdeal(T: number, V: number, n: number, c: number, s0: number): number {
  const U = n * c * R * T;
  return -T * d5((x) => entropyIdeal(U, V, x, c, s0), n, 1e-3 * n);
}

/** 亥姆霍兹自由能 F = U − TS（理想气体）。 */
const freeIdeal = (T: number, V: number, n: number, c: number, s0: number): number => {
  const U = n * c * R * T;
  return U - T * entropyIdeal(U, V, n, c, s0);
};

export const verification: Verification = {
  lesson: 'physics.thermal-physics.chemical-potential',
  notes: {
    p1: '闭式 R ln(53/88) = −4.2158 J/K。第二套：两个很大的理想气体部分（各 10⁸ mol），温度都取 300 K 或 310.15 K，体积取得使氧的分压是 53、88 毫米汞柱，把 1 mol 从前者搬到后者（总内能不变、体积不变），直接算总熵的变化；带走的能量取 0、cRT、1000 J、−500 J，单原子、双原子的热容，结果都一样，和温度无关。',
    p2: '左杯清水 10 mol，右杯 5 mol 水加 1 mol 糖，罩里空气能容的水汽最多 0.05 mol，水面进出的速率正比于「液体里水的活度 − 水汽分压 ÷ 清水的饱和蒸气压」。糖水的活度取理想溶液 x，另取一个比它更低的 x·exp(−3(1−x)²)。模拟到不再变：左杯 0，B 对、A 错、C 错；左减右增的每一步，水汽的化学势都在两者之间，D 对；两杯都是清水（10 mol、5 mol）时各自只供一点水汽，之后不再变，差一直是 5 mol，E 错。第二套：把总自由能写成左杯水量的函数，它随左杯水量单调增加，最小值在左杯为 0 处。所以选 B、D。',
    p3: '闭式 exp(−Mgz/RT)，M = 0.029、g = 9.8、z = 5000、T = 280、R 取精确值，得 0.543143…（R 取 8.314、8.31 时三位有效数字都是 0.543）。和两条路核对：一是静力学平衡 dp/dz = −pMg/(RT) 用 RK4 从 0 积到 5 km；二是把气柱分成 51 层（每层高 100 m，T 固定），每层的化学势按定义数值求导，让粒子在相邻层之间按「化学势 + Mgz」的差一小步一小步流动，直到不再流，读出顶层和底层的压强之比。',
    p4: '左右各 1 m³、300 K：总自由能（左边氮 + 右边氮 + 右边别的气体，按各成分互不影响的理想混合）对左边氮的物质的量求最小（先数值求最小，再解导数为零的方程），得两边氮的分压都是 89 kPa，左 89、右 89 + 22 = 111；另用「按化学势差流动」模拟到平衡核对。',
  },
  compute() {
    // ---------- p1（J/K）----------
    const TORR = 101_325 / 760;
    const p1 = R * Math.log(53 / 88);
    for (const T1 of [300, 310.15]) {
      for (const c of [1.5, 2.5]) {
        for (const s0 of [0, 7]) {
          const size = 1e8;
          const VA = (size * R * T1) / (53 * TORR);
          const VB = (size * R * T1) / (88 * TORR);
          const U = size * c * R * T1;
          for (const carried of [0, c * R * T1, 1000, -500]) {
            const dS = entropyChange(U, VA, size, -carried, -1, c, s0) + entropyChange(U, VB, size, carried, 1, c, s0);
            agree(dS, p1, `p1 总熵的改变（T = ${T1}，c = ${c}，带走能量 ${carried.toFixed(0)} J）`, 1e-6);
          }
          agree((muIdeal(T1, VA, size, c, s0) - muIdeal(T1, VB, size, c, s0)) / T1, p1, 'p1 化学势之差除以温度', 1e-6);
        }
      }
    }

    // ---------- p2 ----------
    // 水在液体里的活度：n 是水的物质的量，s 是糖的
    const ideal = (n: number, s: number): number => (n > 0 ? n / (n + s) : 0);
    const lower = (n: number, s: number): number => ideal(n, s) * Math.exp(-3 * (1 - ideal(n, s)) ** 2);
    const cap = 0.05; // 罩里空气被清水饱和时的水汽，mol
    let optA = false;
    let optB = true;
    let optC = false;
    let optD = true;
    let optE = false;
    const run = (left: number, right: number, sR: number, act: (n: number, s: number) => number) => {
      let l = left;
      let r = right;
      let v = 0;
      let between = true;
      const k = 0.02;
      for (let i = 0; i < 400_000; i++) {
        const aAir = v / cap;
        const outL = l > 0 ? Math.min(l, k * (1 - aAir)) : 0;
        const outR = k * (act(r, sR) - aAir);
        if (outL > 1e-12 && outR < -1e-12 && !(aAir < 1 && aAir > act(r, sR))) between = false;
        l -= outL;
        r -= outR;
        v += outL + outR;
      }
      return { l, r, v, between };
    };
    for (const act of [ideal, lower]) {
      const e = run(10, 5, 1, act);
      agree(e.l + e.r + e.v, 15, 'p2 水的总量不变', 1e-9);
      if (Math.abs(e.l - e.r) < 1e-3) optA = true;
      if (e.l > 0) optB = false;
      if (e.l > 0) optC = true; // 停下时左杯还有水
      if (!e.between) optD = false;
      agree(e.v / cap, act(e.r, 1), 'p2 最后水汽和糖水平衡', 1e-6);
      // 总自由能（不计罩里那点水汽）对左杯水量单调增加：糖水里水的化学势 RT ln a 总比清水低
      let g = 0;
      const N = 2000;
      for (let i = 0; i < N; i++) {
        const nl = (10 * (i + 0.5)) / N;
        const slope = 0 - R * 300 * Math.log(act(15 - nl, 1)); // dG/dn_左 = μ_清水 − μ_糖水
        check(slope > 0, 'p2 左杯水越多，总自由能越大');
        g += slope;
      }
      check(g > 0, 'p2 总自由能在左杯为 0 处最小');
    }
    const pure = run(10, 5, 0, ideal);
    agree(pure.l - pure.r, 5, 'p2 E：两杯清水，水量的差一直不变', 1e-9);
    if (Math.abs(pure.l - pure.r) < 1e-3) optE = true;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const M = 0.029;
    const g = 9.8;
    const z3 = 5000;
    const T3 = 280;
    const p3 = Math.exp((-M * g * z3) / (R * T3));
    {
      let p = 1;
      const N = 5000;
      const h = z3 / N;
      const f = (q: number): number => (-q * M * g) / (R * T3);
      for (let i = 0; i < N; i++) {
        const k1 = f(p);
        const k2 = f(p + (h / 2) * k1);
        const k3 = f(p + (h / 2) * k2);
        const k4 = f(p + h * k3);
        p += (h / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
      }
      agree(p, p3, 'p3 静力学平衡积分', 1e-9);
      // 分层：每层 1 m² × 100 m 的固定体积，T 固定；先由「化学势（数值求导）+ Mgz 处处相等」反解各层的物质的量
      const layers = 51;
      const Vlayer = 100;
      const n0 = 4000; // 底层的物质的量
      const base = muIdeal(T3, Vlayer, n0, 2.5, 3);
      const nTop = bisect(
        (x) => muIdeal(T3, Vlayer, x, 2.5, 3) + M * g * z3 - base,
        1e-3 * n0,
        n0,
      );
      agree(nTop / n0, p3, 'p3 分层：化学势 + Mgz 相等反解', 1e-6);
      // 流动模拟：相邻两层之间的流量正比于 (μ + Mgz) 之差（乘以两层物质的量的几何平均），小步长显式走
      const n: number[] = Array.from({ length: layers }, () => 3000);
      const total0 = n.reduce((s, x) => s + x, 0);
      const muClosed = (k: number): number => R * T3 * Math.log(n[k]) + M * g * 100 * k; // 只差与 k 无关的常数
      // 先核对 muClosed 和按定义求导的 μ 只差常数
      const d1 = muIdeal(T3, Vlayer, 3000, 2.5, 3) - R * T3 * Math.log(3000);
      const d2 = muIdeal(T3, Vlayer, 1000, 2.5, 3) - R * T3 * Math.log(1000);
      agree(d1, d2, 'p3 分层：μ − RT ln n 与 n 无关', 1e-7);
      for (let step = 0; step < 60000; step++) {
        const flow: number[] = [];
        for (let k = 0; k + 1 < layers; k++) {
          const drive = muClosed(k) - muClosed(k + 1);
          flow.push(0.2 * Math.sqrt(n[k] * n[k + 1]) * (drive / (R * T3)));
        }
        for (let k = 0; k + 1 < layers; k++) {
          n[k] -= flow[k];
          n[k + 1] += flow[k];
        }
      }
      const total1 = n.reduce((s, x) => s + x, 0);
      agree(total1, total0, 'p3 流动模拟：总物质的量守恒', 1e-9);
      agree(n[layers - 1] / n[0], p3, 'p3 流动模拟：顶层和底层的压强之比', 1e-6);
      console.log(
        `  p3：R 取精确值 ${p3.toPrecision(8)}，取 8.314 得 ${Math.exp((-M * g * z3) / (8.314 * T3)).toPrecision(8)}，取 8.31 得 ${Math.exp((-M * g * z3) / (8.31 * T3)).toPrecision(8)}，流动模拟 ${(n[layers - 1] / n[0]).toPrecision(8)}`,
      );
    }

    // ---------- p4（kPa）----------
    const T4 = 300;
    const Vbox = 1;
    const nL0 = (100e3 * Vbox) / (R * T4);
    const nR0 = (78e3 * Vbox) / (R * T4);
    const other = (22e3 * Vbox) / (R * T4);
    const nTot = nL0 + nR0;
    const totalF = (nl: number): number =>
      freeIdeal(T4, Vbox, nl, 2.5, 3) + freeIdeal(T4, Vbox, nTot - nl, 2.5, 3) + freeIdeal(T4, Vbox, other, 1.5, 9);
    const nlMin = argmax((x) => -totalF(x), 0.01 * nTot, 0.99 * nTot);
    // 自由能在最小值附近很平，先用黄金分割估计，再用导数为零精确求根
    const nlRoot = bisect((x) => muIdeal(T4, Vbox, x, 2.5, 3) - muIdeal(T4, Vbox, nTot - x, 2.5, 3), 0.05 * nTot, 0.95 * nTot);
    agree(nlMin, nlRoot, 'p4 自由能最小的位置', 1e-5);
    const pL = (nlRoot * R * T4) / Vbox / 1e3;
    const pR = ((nTot - nlRoot) * R * T4) / Vbox / 1e3 + 22;
    agree(pL, 89, 'p4 左边', 1e-7);
    agree(pR, 111, 'p4 右边', 1e-7);
    // 流动模拟
    let a = nL0;
    let b = nR0;
    for (let step = 0; step < 20000; step++) {
      const drive = R * T4 * Math.log(a / b); // 理想气体 μ 差（T、V 相同）
      const df = 0.05 * Math.sqrt(a * b) * (drive / (R * T4));
      a -= df;
      b += df;
    }
    agree((a * R * T4) / 1e3, 89, 'p4 流动模拟', 1e-9);
    console.log(`  p4：左 ${pL.toPrecision(8)} kPa，右 ${pR.toPrecision(8)} kPa；流过的氮 ${((nL0 - a) / nL0 * 100).toFixed(2)}%`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [89, 111] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
