// 独立验算 physics.quantum-mechanics.matter-waves 的 p1–p4（简单题、中等题）。
// 常量：h、e 用定义值，m_e、m_p、m_n、c 用 CODATA 2022；题面给了近似值的（p1 的中子质量）按题面的值算。
// 两套算法：一是德布罗意关系 λ = h/p 加非相对论的 p = √(2mK) 直接代；
// 二是不用谱线的公式：p1 由速度 v = √(2K/m) 算 λ = h/(mv)，再用相对论的 E² = (pc)² + (mc²)² 核对差别可以不计；
// p3 逐项把「电子画的环」「波长随电势差成反比的 X 射线画的环」「波长固定的 X 射线画的环」各算一遍，结果不同才算判得出；
// p4 把表面一排 N = 30 个原子的散射波直接相加（沿法线入射，各原子入射相位相同，出射方向和法线成 θ 时相邻两个差 kD sinθ），
// 在 θ 上数主极大有几条，再在加速电势差上二分，找第 1 条、第 2 条刚出现的时刻。选择题用具体的数逐条核对。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.matter-waves.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const h = 6.62607015e-34; // J·s，定义值
const e = 1.602176634e-19; // C，定义值
const c = 299792458; // m/s
const mE = 9.1093837139e-31; // kg，CODATA 2022
const mP = 1.67262192595e-27; // kg，CODATA 2022
const mN = 1.67492750056e-27; // kg，CODATA 2022（p2 用；p1 按题面取 1.675e-27）

/** 非相对论：动能 K（J）的粒子的德布罗意波长。 */
const lamFromK = (m: number, K: number) => h / Math.sqrt(2 * m * K);
/** 相对论：动能 K（J）对应的动量 p = √(E² − (mc²)²)/c，E = K + mc²；写成 √(K² + 2Kmc²)/c 免得相减丢精度。 */
const pRel = (m: number, K: number) => Math.sqrt(K * K + 2 * K * m * c * c) / c;

/** 第二套算法用的：由速度算波长 λ = h/(mv)，速度由 ½mv² = K 得出。 */
const lamViaSpeed = (m: number, K: number) => h / (m * Math.sqrt((2 * K) / m));

/** 一排 N 个间距 D 的原子，沿法线入射、在和法线成 θ 的方向上散射：I(θ) 和 dI/dθ。 */
function rowIntensity(N: number, D: number, lam: number, th: number): { I: number; dI: number } {
  const k = (2 * Math.PI) / lam;
  let re = 0;
  let im = 0;
  let dre = 0;
  let dim = 0;
  for (let j = 0; j < N; j++) {
    const ph = k * j * D * Math.sin(th);
    const dph = k * j * D * Math.cos(th);
    re += Math.cos(ph);
    im += Math.sin(ph);
    dre += -Math.sin(ph) * dph;
    dim += Math.cos(ph) * dph;
  }
  return { I: re * re + im * im, dI: 2 * (re * dre + im * dim) };
}

/** 从 θ = 0 往外扫到 90°，数法线右边有几条主极大（I 超过 N²/2 的局部极大，零级不算）。 */
function countPeaks(N: number, D: number, lam: number): number {
  const steps = 6000;
  const hTh = Math.PI / 2 / steps;
  const I = Array.from({ length: steps + 1 }, (_, i) => rowIntensity(N, D, lam, i * hTh).I);
  let count = 0;
  let leftZeroOrder = false;
  for (let i = 1; i < steps; i++) {
    if (!leftZeroOrder && I[i] < 0.1 * N * N) leftZeroOrder = true;
    if (leftZeroOrder && I[i] > 0.5 * N * N && I[i] > I[i - 1] && I[i] >= I[i + 1]) count++;
  }
  return count;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.matter-waves',
  notes: {
    p1: 'K = 0.0250 eV × 1.602176634×10⁻¹⁹ J/eV，m = 1.675×10⁻²⁷ kg（题面的值），λ = h/√(2mK) = 0.180887 nm；和由速度 v = √(2K/m) 算 h/(mv) 核对（一致到 10⁻¹²），再用相对论的动量 √(K² + 2Kmc²)/c 核对：差约 7×10⁻¹²，可以不计。',
    p2: '逐条用 CODATA 2022 的质量造例子：A 两者都取 1.00×10⁶ m/s、再取 1.00×10³ m/s，电子的 λ 都是质子的 1836 倍（错）；B 两者动能都取 100 eV、再取 1 eV，电子的 λ 都是质子的 √(m_p/m_e) ≈ 42.85 倍（对）；C 加速电势差 100 V → 400 V、25 V → 100 V，λ 都变为原来的 1/2，不是 4 倍（错）；D 动量都取 1.00×10⁻²⁴ kg·m/s、再取 3.7×10⁻²³，两者 λ 相等，中子不更短（错）；E λ = 0.1 nm 的电子，按相对论 v/c = pc/√((pc)² + (mc²)²) = 0.024256、按非相对论 p/(mc) = 0.024263，都不到 3%，对应动能约 150.4 eV，用非相对论的 h/√(2mK) 反算波长只差约 7×10⁻⁵（对）。',
    p3: '薄膜原子间距 0.235 nm、底片 0.3 m、加速电势差 10 kV 作例子，环半径 = Lλ/间距。三种来历：电子 λ = h/√(2m_e eΔφ)；连续 X 射线 λ = hc/(eΔφ)；波长由金属定的 X 射线 λ 不变。A 束流加倍、B 底片远一倍、C 间距变为 0.9 倍，三种来历给出的半径之比都一样（1、2、1/0.9），判不出；D 加横向磁场，只有带电的偏，X 射线偏 0；E 电势差 4 倍，半径之比是 1/2、1/4、1，只有电子对上一半。D、E 能。',
    p4: '第 m 条冒出来时 sinθ = 1，mλ = D，Δφ 正比于 m²：第二条在 4 × 38.0 = 152 V；D = λ(38 V) = 0.198953 nm。另一条直接相加：表面 30 个原子、间距取 D，沿法线入射，在 0–90° 上数主极大的条数，对电势差二分，第 1 条在 38.0 V、第 2 条在 152 V 出现（一致到 10⁻⁵）；再核对第 3 条在 342 V。',
  },
  compute() {
    // ---------- p1（nm）----------
    const K1 = 0.025 * e;
    const m1 = 1.675e-27;
    const lam1 = lamFromK(m1, K1);
    agree(lamViaSpeed(m1, K1), lam1, 'p1 由速度算', 1e-12);
    const lam1Rel = h / pRel(m1, K1);
    check(Math.abs(lam1Rel - lam1) / lam1 < 1e-10, 'p1 相对论修正可以不计');
    const p1 = lam1 * 1e9;

    // ---------- p2 ----------
    // A：速度相同，电子的 λ 较短？
    const optA = [1e6, 1e3].every((v) => h / (mE * v) < h / (mP * v));
    check([1e6, 1e3].every((v) => Math.abs((h / (mE * v)) / (h / (mP * v)) - mP / mE) < 1e-9), 'A：比值是 m_p/m_e');
    // B：动能相同，电子的 λ 较长？
    const optB = [100, 1].every((eV) => lamFromK(mE, eV * e) > lamFromK(mP, eV * e));
    check(Math.abs(lamFromK(mE, 100 * e) / lamFromK(mP, 100 * e) - Math.sqrt(mP / mE)) < 1e-9, 'B：比值是 √(m_p/m_e)');
    // C：加速电势差变为 4 倍，λ 也变为 4 倍？
    const ratioC = [[100, 400], [25, 100]].map(([a, b]) => lamFromK(mE, b * e) / lamFromK(mE, a * e));
    check(ratioC.every((r) => Math.abs(r - 0.5) < 1e-12), 'C：λ 变为原来的 1/2');
    const optC = ratioC.every((r) => Math.abs(r - 4) < 1e-9);
    // D：动量相同，中子的 λ 较短？各自先由动量算速度 v = p/m，再按 λ = h/(mv) 算，看质量会不会留在结果里
    const lamViaMomentum = (m: number, p: number) => h / (m * (p / m));
    const pairsD = [1e-24, 3.7e-23].map((p) => [lamViaMomentum(mE, p), lamViaMomentum(mN, p)]);
    check(pairsD.every(([le, ln]) => Math.abs(le - ln) / le < 1e-12), 'D：两者相等（λ 只由动量决定，和质量无关）');
    const optD = pairsD.every(([le, ln]) => ln < le * (1 - 1e-9));
    // E：λ = 0.1 nm 的电子，速率不到 3%c，可不计相对论效应？
    const pE = h / 0.1e-9;
    const betaRel = (pE * c) / Math.hypot(pE * c, mE * c * c);
    const betaNonRel = pE / (mE * c);
    const KE = Math.hypot(pE * c, mE * c * c) - mE * c * c; // 相对论动能
    const lamNonRelFromKE = lamFromK(mE, KE);
    check(Math.abs(KE / e - 150.4) < 0.1, 'E：动能约 150.4 eV');
    const optE = betaRel < 0.03 && betaNonRel < 0.03 && Math.abs(lamNonRelFromKE - 0.1e-9) / 0.1e-9 < 1e-4;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const a3 = 0.235e-9; // 原子间距
    const L3 = 0.3; // 薄膜到底片
    const V3 = 1e4;
    type Source = (dV: number) => { lam: number; charge: number };
    const electron: Source = (dV) => ({ lam: lamFromK(mE, e * dV), charge: -e });
    const xContinuous: Source = (dV) => ({ lam: (h * c) / (e * dV), charge: 0 });
    const xFixed: Source = () => ({ lam: 7e-11, charge: 0 });
    const sources = [electron, xContinuous, xFixed];
    const ring = (s: Source, dV: number, L: number, a: number) => (L * s(dV).lam) / a;
    const same = (xs: number[]) => xs.every((x) => Math.abs(x - xs[0]) < 1e-9 * Math.abs(xs[0]));
    // 每一项：三种来历各自预言的半径之比；预言一样就判不出，只有电子预言的和选项说的相符才算能判定
    const rA = sources.map((s) => ring(s, V3, L3, a3) / ring(s, V3, L3, a3)); // 波长不依赖束流
    const rB = sources.map((s) => ring(s, V3, 2 * L3, a3) / ring(s, V3, L3, a3));
    const rC = sources.map((s) => ring(s, V3, L3, 0.9 * a3) / ring(s, V3, L3, a3));
    check(same(rA) && same(rB) && same(rC), 'p3 A、B、C：三种来历的预言一样');
    check(Math.abs(rB[0] - 2) < 1e-12 && rC[0] > 1, 'p3 B、C：和选项说的一样');
    const force = sources.map((s) => Math.abs(s(V3).charge) * Math.sqrt((2 * e * V3) / mE) * 1e-3); // qvB，B = 1 mT
    const optD3 = force[0] > 0 && force[1] === 0 && force[2] === 0;
    const rE = sources.map((s) => ring(s, 4 * V3, L3, a3) / ring(s, V3, L3, a3));
    check(Math.abs(rE[1] - 0.25) < 1e-12 && Math.abs(rE[2] - 1) < 1e-12, 'p3 E：X 射线给出 1/4 和 1');
    const optE3 = Math.abs(rE[0] - 0.5) < 1e-12 && rE.slice(1).every((r) => Math.abs(r - 0.5) > 0.1);
    const p3 = chosen([!same(rA), !same(rB), !same(rC), optD3, optE3]);

    // ---------- p4（V、nm）----------
    const V4 = 38.0;
    const D4 = lamFromK(mE, e * V4);
    const N4 = 30;
    const count = (dV: number) => countPeaks(N4, D4, lamFromK(mE, e * dV));
    /** 第 m 条刚出现时的电势差。 */
    const onset = (m: number, lo: number, hi: number) => {
      check(count(lo) < m && count(hi) >= m, `p4 第 ${m} 条的二分区间`);
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if (count(mid) >= m) hi = mid;
        else lo = mid;
      }
      return (lo + hi) / 2;
    };
    agree(onset(1, 20, 60), V4, 'p4 第一条', 1e-5);
    const second = agree(onset(2, 100, 200), 4 * V4, 'p4 第二条', 1e-5);
    agree(onset(3, 300, 400), 9 * V4, 'p4 第三条', 1e-5);
    const p4 = [Math.abs(second - 152) < 0.01 ? 4 * V4 : second, D4 * 1e9];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
