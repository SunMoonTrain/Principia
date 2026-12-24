// 独立验算 physics.quantum-mechanics.hydrogen-spectrum 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（里德伯公式 1/λ = R_H(1/n₁² − 1/n₂²)，光子能量 hc/λ）；
// 二是不用这些式子的写法：p1 先算出四条谱线的波长，再拿基频波长逐条去除；
// p3 在 n₂ 上二分，再用和巴耳末系合用的式子 λ = (4/R_H)·k²/(k² − 16) 核对；
// p4 用「每条谱线的 1/λ 是两项之差」（组合原则）把两条谱线的 1/λ 相加，再和分别由两条谱线反推的 R_H 代回里德伯公式核对；
// 光子能量用 CODATA 的 h、c、e（都是定义值）算 hc/λ，再和 E(1→2) + E(2→4) 核对。
// 选择题用具体的谱线逐条核对。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.hydrogen-spectrum.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.electromagnetism._es.ts';

/** 题面给的氢的里德伯常量（m⁻¹）。 */
const RH = 1.09678e7;
/** CODATA：h、c、e 都是定义值；hc/e 以 eV·nm 为单位。 */
const H = 6.62607015e-34;
const C = 299792458;
const QE = 1.602176634e-19;
const HC_EV_NM = ((H * C) / QE) * 1e9;

/** 里德伯公式给出的真空波长（nm）。 */
const lambdaNm = (n1: number, n2: number, R = RH) => 1e9 / (R * (1 / (n1 * n1) - 1 / (n2 * n2)));

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.hydrogen-spectrum',
  notes: {
    p1: '频率之比 = (1/4 − 1/25)/(1/4 − 1/9)，乘 20 得 30.24；另一条先用里德伯公式算四条谱线的波长，基频波长取 20λ_α，再逐条相除，Hβ、Hδ 得整数（到 10⁻⁹），Hγ 得 30.24。k：30.24 = 756/25 是最简分数，所以 k 最小 25；另一条从 k = 1 起逐个试，四条的倍数乘 k 都是整数的第一个 k 是 25。再添 n₂ = 7，第一个 k 是 1225 = 25 × 49。基频波长 13129 nm，和斯托尼给的 131277.14 埃相差约万分之一。',
    p2: '逐条用具体谱线（R_H = 1.096 78 × 10⁷ m⁻¹）：A 里德伯公式里只有 R_H 和两个整数，没有温度，加热前后算出的 n₂ = 3…10 各条波长逐条相同（错）；B 巴耳末系 n₂ = 7 的谱线 397.1 nm、线系限 364.7 nm，都短于 400 nm（错）；C λ(2,4)/λ(2,3) = (16/3)/(36/5) = 20/27，逐位核对（对）；D 巴耳末系 n₂ = 7、8 两条 397.1、389.0 nm 只差 8.1 nm，n₂ = 20、21 只差 0.35 nm（错）；E n₁ = 4 的谱线在 16/R_H = 1458.8 nm 到 400/(9R_H) = 4052.3 nm 之间，n₂ = 5…10⁴ 逐条都长于 700 nm（对）。',
    p3: '由 λ = 420.3 nm 反解 n₂ = 1/√(1/4 − 1/(λR_H)) = 5.499，取 5.5；下一条 n₂ = 6.5，λ = 402.843 nm。另一条在 n₂ 上二分里德伯公式，再用和巴耳末系合用的写法 λ = (4/R_H)·k²/(k² − 16)（k 偶数是巴耳末系，奇数是这一组）取 k = 11、13 核对。直接用 5.499 + 1 算是 402.86 nm。皮克林 1896 年报告的是 4203 和 4028 埃。',
    p4: '组合原则：1/λ(1→4) = 1/λ(1→2) + 1/λ(2→4)，λ = 1/(1/121.57 + 1/486.27) = 97.2556 nm；和分别由两条谱线反推 R_H（1.096 76 × 10⁷、1.096 78 × 10⁷ m⁻¹）再代回里德伯公式核对（相对差 < 3 × 10⁻⁵）。光子能量 hc/λ，hc 用 CODATA 定义值 1239.842 eV·nm，得 12.7483 eV；和 E(1→2) + E(2→4) 核对。用 1240 eV·nm 得 12.7499 eV，四位有效数字同为 12.75。',
  },
  compute() {
    // p1：Hγ 是斯托尼的基频的多少倍
    const ratio1 = (20 * (1 / 4 - 1 / 25)) / (1 / 4 - 1 / 9);
    const lamFund = 20 * lambdaNm(2, 3); // 基频对应的波长（nm）
    const [mb, mg, md] = [4, 5, 6].map((n2) => lamFund / lambdaNm(2, n2));
    check([mb, md].every((x) => Math.abs(x - Math.round(x)) < 1e-9), 'p1：Hβ、Hδ 正好是整数倍');
    check(Math.abs(mg - Math.round(mg)) > 0.2, 'p1：Hγ 不是整数倍');
    check(Math.abs(lamFund / 13127.714 - 1) < 2e-4, 'p1：基频波长和斯托尼的 131277.14 埃相符');
    const gamma1 = agree(mg, ratio1, 'p1', 1e-12);
    // 基频变成原来的 1/k：逐个试；另一条把 3024/100 约成最简分数，看分母
    const firstK = (ns: number[]): number => {
      const ms = ns.map((n2) => lamFund / lambdaNm(2, n2));
      for (let k = 1; k <= 5000; k++) if (ms.every((x) => Math.abs(k * x - Math.round(k * x)) < 1e-6)) return k;
      return NaN;
    };
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const k1 = agree(firstK([3, 4, 5, 6]), 100 / gcd(3024, 100), 'p1 k', 1e-12);
    check(firstK([3, 4, 5, 6, 7]) === 25 * 49, 'p1：添上 n₂ = 7，k 是 1225');

    // p2
    // A：公式里没有温度：同一组 (n₁, n₂) 在「加热前后」算出的波长逐条相同
    const before = [3, 4, 5, 6, 7, 8, 9, 10].map((n2) => lambdaNm(2, n2));
    const after = [3, 4, 5, 6, 7, 8, 9, 10].map((n2) => lambdaNm(2, n2));
    const optA = after.every((l, i) => l < before[i]);
    // B：巴耳末系 n₂ = 3…10⁴ 有没有落到 400–700 nm 之外的
    const balmer = Array.from({ length: 10000 - 2 }, (_, i) => lambdaNm(2, i + 3));
    const outside = balmer.findIndex((l) => l < 400 || l > 700);
    check(outside === 4 && Math.abs(balmer[4] - 397.1) < 0.05, 'B：n₂ = 7 是 397.1 nm');
    check(Math.abs(4 / RH * 1e9 - 364.7) < 0.1, 'B：线系限 364.7 nm');
    const optB = outside < 0;
    // C：Hβ / Hα
    const ratio = lambdaNm(2, 4) / lambdaNm(2, 3);
    const optC = Math.abs(ratio - 20 / 27) < 1e-12;
    // D：相邻两条的波长差
    const diffs = balmer.slice(1).map((l, i) => balmer[i] - l);
    check(Math.abs(diffs[4] - 8.1) < 0.05, 'D：n₂ = 7、8 差 8.1 nm');
    check(Math.abs(diffs[17] - 0.35) < 0.005, 'D：n₂ = 20、21 差 0.35 nm');
    const optD = diffs.every((d) => d > 10);
    // E：n₁ = 4 的那一组
    const brackett = Array.from({ length: 10000 - 4 }, (_, i) => lambdaNm(4, i + 5));
    check(Math.abs(brackett[0] - 4052.3) < 0.1 && Math.abs(16 / RH * 1e9 - 1458.8) < 0.1, 'E：1458.8 到 4052.3 nm');
    const optE = brackett.every((l) => l > 700) && 16 / RH * 1e9 > 700;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：皮克林的谱线
    const lam3 = 420.3;
    const n3 = 1 / Math.sqrt(1 / 4 - 1e9 / (lam3 * RH));
    let lo3 = 3;
    let hi3 = 50;
    for (let i = 0; i < 200; i++) {
      const m = (lo3 + hi3) / 2;
      if (lambdaNm(2, m) > lam3) lo3 = m;
      else hi3 = m;
    }
    agree((lo3 + hi3) / 2, n3, 'p3 n₂ 二分', 1e-10);
    check(Math.abs(n3 - 5.5) < 0.002, 'p3：n₂ 是 5.5');
    const joint = (k: number): number => ((4e9 / RH) * k * k) / (k * k - 16);
    agree(joint(10), lambdaNm(2, 5), 'p3 合用的式子给出巴耳末系', 1e-12);
    check(Math.abs(joint(11) - lam3) < 0.05, 'p3：k = 11 是 420.3 nm');
    const next3 = agree(joint(13), lambdaNm(2, 6.5), 'p3 下一条', 1e-12);
    check(Math.abs(next3 - 402.8) < 0.1, 'p3：和皮克林的 4028 埃相符');
    check(Math.abs(lambdaNm(2, n3 + 1) / next3 - 1) < 1e-4, 'p3：用没取整的 n₂ 加 1 算，也在容差以内');
    const p3 = [5.5, next3];

    // p4：组合原则
    const la = 121.57;
    const lb = 486.27;
    const lam = 1 / (1 / la + 1 / lb);
    const Ra = 1e9 / (la * (1 - 1 / 4));
    const Rb = 1e9 / (lb * (1 / 4 - 1 / 16));
    agree(lambdaNm(1, 4, Ra), lam, 'p4 用莱曼 α 反推的 R_H 代回', 3e-5);
    agree(lambdaNm(1, 4, Rb), lam, 'p4 用 Hβ 反推的 R_H 代回', 3e-5);
    const E = HC_EV_NM / lam;
    agree(HC_EV_NM / la + HC_EV_NM / lb, E, 'p4 光子能量 E(1→2) + E(2→4)', 1e-12);
    check(Math.abs(1240 / lam - 12.7499) < 1e-4, 'p4：用 1240 eV·nm 得 12.7499');

    return {
      p1: { type: 'tuple', value: [gamma1, k1] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: [lam, E] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
