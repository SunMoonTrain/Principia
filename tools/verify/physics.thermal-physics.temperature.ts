// 独立验算 physics.thermal-physics.temperature 的 p1–p4（简单题、中等题）。
// 两套算法：一是题面的直线关系直接解出；二是不用闭式：p1 对两个读数做最小二乘直线，再二分求压强为零的温度；
// 华氏和摄氏读数相同的点用二分求。p3 的每一句逐条拿数算，B、C 两句另外把能用的刻度扫一遍，看有没有合得上的。
// 选择题用「热接触时热量按温差流动」的集总模型（热流率 G(T₁ − T₂)、各自的热容）逐条模拟，写明取的数。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.temperature.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.electromagnetism._es.ts';

const T0 = 273.15; // 0 °C 对应的热力学温度（K，定义值）
const R = 8.314462618; // J/(mol·K)

/** 摄氏度 → 开尔文：按两个定点 0 °C ↔ 273.15 K、100 °C ↔ 373.15 K 直线插值（不直接用 T = t + 273.15）。 */
function celsiusToKelvinByFixedPoints(t: number): number {
  const [t1, K1, t2, K2] = [0, 273.15, 100, 373.15];
  return K1 + ((t - t1) * (K2 - K1)) / (t2 - t1);
}

/**
 * 两个物体热接触的集总模型：热流率 G(T₁ − T₂) 从 1 流向 2，热容 C₁、C₂（J/K），显式欧拉积分到 tEnd。
 * 返回末了的两个温度和从 1 流到 2 的总热量。
 */
function contact(T1: number, C1: number, T2: number, C2: number, G = 0.05, tEnd = 2000, steps = 200_000): { T1: number; T2: number; Q: number } {
  let a = T1;
  let b = T2;
  let Q = 0;
  const h = tEnd / steps;
  for (let i = 0; i < steps; i++) {
    const P = G * (a - b);
    a -= (P * h) / C1;
    b += (P * h) / C2;
    Q += P * h;
  }
  return { T1: a, T2: b, Q };
}

/** 最小二乘直线 y = a + b x，返回截距 a。 */
function interceptLS(xs: number[], ys: number[]): number {
  const n = xs.length;
  const mx = xs.reduce((s, x) => s + x, 0) / n;
  const my = ys.reduce((s, y) => s + y, 0) / n;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < n; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
  }
  const b = sxy / sxx;
  return my - b * mx;
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.temperature',
  notes: {
    p1: 'p(t) 过 (0, 51.5)、(100, 73)，零点 t = −100×51.5/21.5 = −239.53；和最小二乘直线、再二分 p(t) = 0 核对。73/51.5 = 1.417，稀薄气体 373.12/273.15 = 1.366。',
    p2:
      '集总热接触模型（热流率 G(T₁ − T₂)，G = 0.05 W/K，积分 2000 s）。A 冰、水都在 273.15 K，流进冰的热量积出来是 0，冰一点不化（错）；对照：水在 275.15 K 时流进冰的热量为正。' +
      'B 取 T乙 = 301.7 K，热平衡即温度相等，甲 = 乙、丙 = 乙、丁 = 丙，让甲（C = 3 J/K）、丁（C = 5 J/K）接触，两边温度、热流都不变（对）。' +
      'C 反例：300 K 下 1 mol 理想气体装 0.0224 m³ 和 0.0112 m³，压强 1.11×10⁵ Pa 和 2.23×10⁵ Pa（错）。' +
      'D (18 + 273.15) − (−5 + 273.15) = 23 K（对）。' +
      'E 温度计热容 2 J/K、20 °C，水滴 0.05 g（热容 0.209 J/K）、80 °C，稳定后约 25.7 °C，远离 80 °C（错）；对照：200 g 水时约 79.9 °C。',
    p3: 'A 银 581 + 28×72.2 = 2602.6 °C，高 1640.6（对）。B 每度 0.01–200 °C、0 度 581 °C 扫一遍，最好的一种也差约 70 °C（错）。C 三个读数的所有单调配法等价于「读数的次序和熔点的次序一致」，铜 < 银 < 金 和 银 < 金 < 铜 不一致（错）；另随机造 20 万张递增的对照表，没有一张在 40 °C 以内对上。D 只留银、金：每度 5–100 °C、0 度 −500–1000 °C 扫一遍，找得到两个都在 1 °C 以内的；直接解出每度 25.5 °C、0 度 248 °C（对）。对照：扔掉银或扔掉金，每度取正数时都对不上。',
    p4: 't = 32 + 1.8t ⇒ t = −40 °C，T = 233.15 K；和在 [−100, 100] 上二分 t_F(t) − t = 0（t_F 由两个定点 (0, 32)、(100, 212) 插值）再换算核对。',
  },
  compute() {
    // p1（°C）
    const am = { t: [0, 100], p: [51.5, 73] };
    const p1Exact = (-100 * 51.5) / (73 - 51.5);
    const a1 = interceptLS(am.t, am.p);
    const b1 = (am.p[1] - a1) / am.t[1];
    const p1 = agree(bisect((t) => a1 + b1 * t, -1000, 100), p1Exact, 'p1 压强减到零的温度', 1e-9);
    check(Math.abs(p1 - -240) < 0.6, 'p1 照题面取整填 −240 判对');
    check(Math.abs(73 / 51.5 - 1.417) < 5e-4 && Math.abs(373.12 / 273.15 - 1.366) < 5e-4, 'p1 解答里的两个比值');

    // p2
    // A：冰、水都在 0 °C；冰的热容取 2.1 J/K（1 g），一大杯水取 836 J/K（200 g）
    const iceSame = contact(T0, 836, T0, 2.1);
    check(Math.abs(iceSame.Q) < 1e-12, 'p2 A 同温时流进冰的热量为 0');
    const iceWarm = contact(T0 + 2, 836, T0, 2.1);
    check(iceWarm.Q > 0, 'p2 A 对照：水比冰热时有热量流进冰');
    const optA = iceSame.Q > 0; // 冰要化，得有热量流进去

    // B：零定律 = 热平衡即温度相等；甲、丁接触
    const Tyi = 301.7;
    const [Tjia, Tbing] = [Tyi, Tyi];
    const Tding = Tbing;
    const jd = contact(Tjia, 3, Tding, 5);
    const optB = Math.abs(jd.T1 - Tjia) < 1e-12 && Math.abs(jd.T2 - Tding) < 1e-12 && Math.abs(jd.Q) < 1e-12;

    // C：同温的两份理想气体压强可以不同
    const pa = (1 * R * 300) / 0.0224;
    const pb = (1 * R * 300) / 0.0112;
    const optC = Math.abs(pa - pb) < 1e-9; // 「一定相同」要求同温就同压；反例说明不成立

    // D：温差
    const dT = celsiusToKelvinByFixedPoints(18) - celsiusToKelvinByFixedPoints(-5);
    const optD = Math.abs(dT - 23) < 1e-9;

    // E：冷温度计插进一小滴热水
    const cw = 4.18; // J/(g·K)
    const drop = contact(20 + T0, 2, 80 + T0, 0.05 * cw);
    const mix = (2 * 20 + 0.05 * cw * 80) / (2 + 0.05 * cw);
    check(Math.abs(drop.T1 - T0 - mix) < 1e-6 && Math.abs(drop.T2 - T0 - mix) < 1e-6, 'p2 E 模拟的末温和混合公式一致');
    const cup = (2 * 20 + 200 * cw * 80) / (2 + 200 * cw);
    check(Math.abs(cup - 80) < 0.2, 'p2 E 对照：水很多时读数接近原来的温度');
    const optE = Math.abs(mix - 80) < 0.5; // 0.5 °C 以内才算「就是原来的温度」

    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：韦奇伍德的三个读数（铜、银、金）和今天的熔点
    const deg = [27, 28, 32];
    const melt = [1085, 962, 1064];
    const his = deg.map((d) => 581 + 72.2 * d);
    const w3A = his[1] - melt[1] > 1500;
    let bestB = Infinity;
    for (let k = 0.01; k <= 200; k += 0.01) bestB = Math.min(bestB, Math.max(...deg.map((d, i) => Math.abs(581 + k * d - melt[i]))));
    const w3B = bestB < 5;
    const order = (xs: number[]) => xs.map((_, i) => i).sort((i, j) => xs[i] - xs[j]).join();
    const consistent = order(deg) === order(melt);
    // 随机的递增对照表：三个递增的温度配给 27、28、32 度
    let bestC = Infinity;
    let seed = 12345;
    const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    for (let i = 0; i < 200_000; i++) {
      const ts = [800 + 500 * rnd(), 800 + 500 * rnd(), 800 + 500 * rnd()].sort((x, y) => x - y);
      bestC = Math.min(bestC, Math.max(...ts.map((t, j) => Math.abs(t - melt[j]))));
    }
    check(bestC > 40, 'p3 C 随机的递增对照表一张也对不上'); // 最好也只能把铜、银放在正中间，差 (1085 − 962)/2 = 61.5
    const w3C = consistent;
    // D：只留两种金属，扫一遍每度 k（取正数）和 0 度 z，看最好的一种差多少
    const bestTwo = (i: number, j: number) => {
      let best = Infinity;
      for (let k = 5; k <= 100; k += 0.1) {
        for (let z = -500; z <= 1000; z += 1) {
          best = Math.min(best, Math.max(Math.abs(z + k * deg[i] - melt[i]), Math.abs(z + k * deg[j] - melt[j])));
        }
      }
      return best;
    };
    const k3 = (melt[2] - melt[1]) / (deg[2] - deg[1]);
    check(Math.abs(k3 - 25.5) < 1e-12 && melt[1] - 28 * k3 === 248, 'p3 D 每度 25.5 °C、0 度 248 °C');
    check(bestTwo(0, 1) > 10 && bestTwo(0, 2) > 10, 'p3 解答：扔掉金或扔掉银都不行');
    const w3D = bestTwo(1, 2) < 1;
    const p3 = chosen([w3A, w3B, w3C, w3D]);
    console.log(`  p3：银换算得 ${his[1].toFixed(1)} °C；B 最好的一种误差 ${bestB.toFixed(0)} °C，C 最好的一种 ${bestC.toFixed(1)} °C`);

    // p4（K）
    const tF = (t: number) => 32 + ((t - 0) * (212 - 32)) / (100 - 0);
    const tEq = bisect((t) => tF(t) - t, -100, 100);
    const p4 = agree(tEq + T0, -40 + T0, 'p4 华氏与摄氏读数相同处的热力学温度', 1e-12);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
