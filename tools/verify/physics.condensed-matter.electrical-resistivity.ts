// 独立验算 physics.condensed-matter.electrical-resistivity 的 p1–p4（简单题、中等题）。
// 不套讲解的式子：电阻各份当未知数，照题面量法列出比值再二分；声子的碰撞在费米球面上逐个角度加；
// 电子互撞的空位逐个能量数；多层膜一层一层地加，再两路并联。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.electrical-resistivity.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

/** 答案 a 在绝对容差 abs、相对容差 rel 之内才算对。 */
const accepts = (a: number, x: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

/**
 * 声子给的碰撞。电子在费米球面上（波数 kF 取 1），从一点散到另一点，拐角 θ，q = 2 sin(θ/2)。
 * 一种振动 ω = c q；矩阵元的平方和 q²⟨u_q²⟩ 成正比，⟨u²⟩ = (ħ/2Mω)·(...)；吸收、放出各一份，能量窗口的积分算进去是 x/((eˣ−1)(1−e⁻ˣ))/x。
 * weight 给出每次碰撞记多大：1 是数次数，1−cos θ 是数动量。ħ、kB 取 1，mass 只经过 1/M 和 c ∝ 1/√M 进来。
 */
function phononRate(t: number, mass: number, weight: (theta: number) => number): number {
  const c = 1 / Math.sqrt(mass);
  const top = 1.26; // 声子的波数到 q_D = 2^{1/3} k_F 为止（一价金属）
  const thetaTop = 2 * Math.asin(top / 2);
  const f = (theta: number): number => {
    const q = 2 * Math.sin(theta / 2);
    const x = (c * q) / t;
    if (x > 600) return 0;
    const occupation = x / (Math.expm1(x) * -Math.expm1(-x)); // 高温时是 1/x，低温时截掉 q > T/c 的
    return ((q * q) / (mass * c * q)) * occupation * weight(theta) * 2 * Math.PI * Math.sin(theta);
  };
  // 低温时只有小角度有贡献，在那里另外断开
  const cut = Math.min(thetaTop, (40 * t) / c);
  return integrate(f, 1e-9, cut, 60, 16) + (cut < thetaTop ? integrate(f, cut, thetaTop, 60, 16) : 0);
}

const slope = (g: (t: number) => number, t: number): number => Math.log(g(1.02 * t) / g(t)) / Math.log(1.02);

/**
 * 表面粗糙的圆丝，电导率是同一块料子大样品的几分之几。k 是直径除以大样品的平均自由程。
 * 电子现在的定向动量，是从最近一次碰壁以后攒起来的：截面上逐点、逐个方向往回走到壁，路长 s，攒到 1 − e^{−s/ℓ}，再照 cos²θ 平均（θ 从丝的方向量）。
 */
function wire(k: number): number {
  const chord = (r: number, phi: number): number => r * Math.cos(phi) + Math.sqrt(1 - (r * Math.sin(phi)) ** 2); // 半径取 1
  const sum = integrate(
    (r) =>
      integrate(
        (phi) =>
          integrate(
            (theta) => Math.cos(theta) ** 2 * Math.sin(theta) * -Math.expm1((-chord(r, phi) * k) / (2 * Math.sin(theta))),
            0,
            Math.PI / 2,
            6,
            8,
          ),
        0,
        Math.PI,
        6,
        8,
      ) * r,
    0,
    1,
    6,
    8,
  );
  return (sum * 6) / Math.PI; // 不碰壁时是 1
}

/** 费米面上的电子（ε₁ = 0）撞上 ε₂，撞完成 ε₃、ε₄：有伙伴、又有两个空位的机会，逐个能量加。 */
function partners(t: number): number {
  const f = (e: number) => 1 / (Math.exp(e / t) + 1);
  const L = 30 * t;
  return integrate((e3) => integrate((e4) => f(e3 + e4) * (1 - f(e3)) * (1 - f(e4)), -L, L, 24, 8), -L, L, 24, 8);
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.electrical-resistivity',
  notes: {
    p1: '20 °C 时声子的一份取 1，两次烤后的杂质各由量到的比二分出来，再比两次在 20 °C 的总电阻。5.85。猜「也降一半多」得六千多，判错；直接拿两个比相减得 5.85，和准确值 5.852 差在题面位数以下，也判对，道理上也只差万分之几。',
    p2: 'A：表面粗糙的圆丝，在截面上逐点、逐个方向往回走到壁，加出电导率；0.1 毫米的丝，剩余电阻比从 23000 掉到两千二百左右。极粗、极细两头都对过。B：费米球面上逐个角度加出声子在 4 K 和室温的一份，剩余电阻比取 200、500、900，漂移速度的倍数都是几百；费米面附近的平均速率在 4 K 和 300 K 差不到万分之一。C：同一个积分，从 20 K 到 10 K，丢动量的快慢变为 1/32，次数只变为 1/8；顺带验了次数是温度的 3 次方、动量是 5 次方。D：伙伴和两个空位逐个能量数，温度加倍，次数变 4 倍；4 K 时互撞每秒的次数取最宽松的估计，仍不到杂质的千分之一。E：费米球挪开以后，球里电子的平均速率（每秒扫过的路）逐点加，挪动加倍，它改变不到百万分之一。挪动取半径的万分之一，比真的大得多。所以 B、D。',
    p3: '两根丝的声子那一份在三个温度取作未知数，由乙的三个数定到只差杂质一项，再由甲在 20.16 K 的比二分出甲的杂质。0.2768。常见的错：把两根丝在 20.16 K 的差原样加上得 0.2789，照比例放大得 0.535，直接抄乙的得 0.2710，都判错。',
    p4: '两路并联，每一路一层一层加；朝向相反时隔一层换一次。二分出减半时的倍数，5.83。常见的错：当成两倍、四倍，或取另一个根 0.172，都判错。层数取 2、20、200 一样。',
  },
  compute() {
    // ---------- p1 ----------
    const residue = (ratio: number): number => bisectN((r) => r / (1 + r) - ratio, 0, 0.1, 80); // 声子的一份在 20 °C 是 1
    const before = 1 + residue(8.95e-4);
    const after = 1 + residue(3.1e-4);
    const p1 = ((before - after) / before) * 1e4;
    check(accepts(p1, 5.85, 0.005), 'p1：照三位有效数字填');

    // ---------- p2 ----------
    // A：平均自由程由电导率定，冷的时候是 23000 倍；丝的电导率在截面上逐点、逐个方向加
    const room = (9.109e-31 * 5.96e7 * 1.57e6) / (8.5e28 * 1.602e-19 ** 2); // 米
    const wireRatio = (d: number): number => (23000 * wire(d / (23000 * room))) / wire(d / room);
    agree(wireRatio(1), 23000, 'p2 A：一米粗的样品，比值不变', 5e-3);
    agree(wire(1e-3) / 1e-3, 1, 'p2 A：极细的丝，电子走的路就是直径', 1e-2);
    const thin = wireRatio(1e-4);
    check(thin > 2000 && thin < 3000, `p2 A：0.1 毫米的丝，比值是两千多（${thin.toFixed(0)}）`);
    // 声子在室温的一份取 1，杂质由剩余电阻比定
    const dirt = (rrr: number): number => residue(1 / rrr);
    // B：k_B 用 eV/K，铜的费米能 7.0 eV。费米面附近，能参加碰撞的电子（权重 f(1−f)）平均多快
    const kB = 8.617e-5;
    const speed = (T: number): number => {
      const w = (x: number) => 1 / (2 + 2 * Math.cosh(x));
      return integrate((x) => w(x) * Math.sqrt(1 + (x * kB * T) / 7.0), -30, 30, 40, 16);
    };
    const steady = Math.abs(speed(4) / speed(300) - 1) < 1e-3;
    // 漂移速度和丢动量的总快慢成反比。德拜温度 343 K 在 phononRate 的单位里是 1.26
    const momentum = (theta: number): number => 1 - Math.cos(theta);
    const kelvin = (T: number): number => (1.26 * T) / 343;
    const phononPart = (T: number): number => phononRate(kelvin(T), 1, momentum) / phononRate(kelvin(293), 1, momentum);
    const driftGain = (rrr: number): number => (1 + dirt(rrr)) / (phononPart(4) + dirt(rrr));
    const hundreds = [200, 500, 900].every((rrr) => driftGain(rrr) > 190 && driftGain(rrr) < 1000);
    // C：同一个积分，数动量和数次数，从 20 K 到 10 K 各变为几分之几
    agree(slope((t) => phononRate(t, 1, () => 1), 0.004), 3, 'p2 C：碰撞的次数是 T 的几次方', 1e-2);
    agree(slope((t) => phononRate(t, 1, momentum), 0.004), 5, 'p2 C：丢动量的快慢是 T 的几次方', 1e-2);
    const drop = (weight: (theta: number) => number): number => phononRate(kelvin(20), 1, weight) / phononRate(kelvin(10), 1, weight);
    agree(drop(momentum), 32, 'p2 C：电阻率变为 1/32', 2e-2);
    const fewer = drop(() => 1);
    agree(fewer, 8, 'p2 C：次数只变为 1/8', 2e-2);
    // D：互撞的次数
    agree(partners(1), Math.PI ** 2 / 4, 'p2 D：空位的面积，和已知的 π²/4 对', 1e-4);
    const fourfold = Math.abs(partners(2) / partners(1) - 4) < 1e-6;
    // 量级：每秒 (k_B T)²/(ħ E_F) 的十倍，对剩余电阻比 100 的铜里杂质每秒 4×10¹¹ 次
    const eePerSecond = (T: number): number => (10 * (kB * T) ** 2) / (6.582e-16 * 7.0);
    const flat = eePerSecond(4) / (1 / (2.5e-14 * 100)) < 1e-3;
    // E：半径是 1 的球挪开 s，球里的电子平均多快（每秒撞的次数和它成正比）
    const swept = (s: number): number =>
      integrate((k) => integrate((u) => k * k * Math.sqrt(k * k + 2 * k * s * u + s * s), -1, 1, 8, 8), 0, 1, 40, 8) * 1.5;
    agree(swept(0), 0.75, 'p2 E：没有挪开时的平均速率是费米速率的四分之三', 1e-6);
    const twice = swept(2e-4) / swept(1e-4) > 1.9;
    check(Math.abs(swept(2e-4) / swept(1e-4) - 1) < 1e-6, 'p2 E：挪动加倍，次数不变');
    const p2 = chosen([Math.abs(thin / 23000 - 1) < 0.2, hundreds && steady, Math.abs(fewer / 32 - 1) < 0.2, fourfold && flat, twice]);

    // ---------- p3 ----------
    // 冰点上声子的一份取 1，乙的杂质随便设一个数 b，看答案和它无关
    const blot = (b: number): number => {
      const phonon = (ratio: number): number => ratio * (1 + b) - b;
      const [warm, cold] = [phonon(0.271), phonon(0.0081)];
      const a = bisectN((x) => (cold + x) / (1 + x) - 0.016, 0, 0.1, 80);
      return (warm + a) / (1 + a);
    };
    agree(blot(0), blot(0.008), 'p3：和乙有多少杂质无关', 1e-9);
    const p3 = blot(0.004);
    check(accepts(p3, 0.2768, 0.00005) && !accepts(p3, 0.2789, 0.00005) && !accepts(p3, 0.271, 0.00005), 'p3：照四位小数填，错的办法判错');

    // ---------- p4 ----------
    const parallel = (x: number, y: number): number => (x * y) / (x + y);
    const film = (ratio: number, layers: number, aligned: boolean): number => {
      let up = 0;
      let down = 0;
      for (let i = 0; i < layers; i++) {
        const pointsUp = aligned || i % 2 === 0;
        up += pointsUp ? 1 : ratio;
        down += pointsUp ? ratio : 1;
      }
      return parallel(up, down);
    };
    const half = (layers: number): number => bisectN((x) => film(x, layers, true) / film(x, layers, false) - 0.5, 1, 100, 80);
    agree(half(2), half(200), 'p4：和层数无关', 1e-9);
    const p4 = half(20);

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
