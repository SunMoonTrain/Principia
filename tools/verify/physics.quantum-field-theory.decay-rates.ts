// 独立验算 physics.quantum-field-theory.decay-rates 的 p1–p4（简单题、中等题）。
// 不套讲解里的「速率正比于 m²|p|²」：每一种衰变都把两个末态粒子的平面波写成四个分量，
// 逐个自旋取法代进作用、平方、相加，再乘两体的 |p|/(8πM²)。飞行的直线取作 z 轴，所以 σ·p 是对角的，全用实数就够。
// 第 1 题两边的动量由能量守恒二分，质量照实放进平面波，不套 β³ 的式子，造不出的一对速率记 0。
// 第 2 题逐条改规则、整个重算，E 项一档一档地扫 μ 子的质量；第 3 题（2）对 ε 二分，找电子那条路的振幅过零的地方；第 4 题由「份额 = 速率 × 寿命」对质量二分，不套五次方根。
// 单独运行：npx tsx tools/verify/physics.quantum-field-theory.decay-rates.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check } from './physics.newtonian-mechanics._nm.ts';

type Pair = readonly [number, number];
interface Spinor {
  left: Pair;
  right: Pair;
}

const [ELECTRON, MUON, TAU, PION] = [0.511, 105.66, 1776.9, 139.57] as const;
const SPINS: readonly Pair[] = [[1, 0], [0, 1]];

/** √(E ∓ σ·p)：p 沿 z 轴（可正可负），sign 取 −1 是左手、+1 是右手。E 和 |p| 很接近时用 m²/(E+|p|)，免得相减丢位。 */
function boost(mass: number, p: number, sign: 1 | -1, chi: Pair): Pair {
  const energy = Math.hypot(mass, p);
  const diagonal = (s: 1 | -1) => (sign * s * p >= 0 ? energy + Math.abs(p) : mass ** 2 / (energy + Math.abs(p)));
  return [Math.sqrt(diagonal(1)) * chi[0], Math.sqrt(diagonal(-1)) * chi[1]];
}
const particle = (mass: number, p: number, xi: Pair): Spinor => ({
  left: boost(mass, p, -1, xi),
  right: boost(mass, p, 1, xi),
});
const antiparticle = (mass: number, p: number, eta: Pair): Spinor => {
  const [a, b] = boost(mass, p, 1, eta);
  return { left: boost(mass, p, -1, eta), right: [-a, -b] };
};
const dot = (a: Pair, b: Pair) => a[0] * b[0] + a[1] * b[1];

/** 静止的 M 变成质量 m1、m2 的一对：动量由能量守恒二分，|𝓜|² 对两边的自旋逐个加。 */
function rate(M: number, m1: number, m2: number, square: (a: Spinor, b: Spinor) => number): number {
  const p = bisectN((x) => Math.hypot(x, m1) + Math.hypot(x, m2) - M, 0, M, 200);
  let sum = 0;
  for (const xi of SPINS) for (const eta of SPINS) sum += square(particle(m1, p, xi), antiparticle(m2, -p, eta));
  return (p / (8 * Math.PI * M ** 2)) * sum;
}

/** 自旋 0 的 π，静止时只剩对时间的那一项，带出一个 M。lepton、neutrino 说各取哪一只手。 */
const pion = (M: number, m: number, lepton: keyof Spinor, neutrino: keyof Spinor) =>
  rate(M, m, 0, (l, n) => (M * dot(l[lepton], n[neutrino])) ** 2);

/** 自旋 1 的「π」，左手的流：三个极化方向各取一个 σ，对极化取平均。 */
const vector = (M: number, m: number) =>
  rate(M, m, 0, ({ left: a }, { left: b }) => {
    const x = a[0] * b[1] + a[1] * b[0];
    const y = a[1] * b[0] - a[0] * b[1]; // σ_y 公有的 i 不影响大小
    const z = a[0] * b[0] - a[1] * b[1];
    return (x * x + y * y + z * z) / 3;
  });

/** 重 M 的希格斯粒子变成一对轻子，单位都是 MeV。能量不够造一对，速率是 0。 */
const higgs = (M: number, mass: number) =>
  M <= 2 * mass
    ? 0
    : rate(M, mass, mass, (a, b) => ((mass / 246200) * (dot(a.left, b.right) + dot(a.right, b.left))) ** 2);

/** 左手的作用里掺一点第二种：带电轻子的左手一份，加上 ε 乘右手一份。 */
const mixed = (m: number, epsilon: number) =>
  rate(PION, m, 0, (l, n) => (PION * (dot(l.left, n.left) + epsilon * dot(l.right, n.left))) ** 2);
/** 自旋顺着运动的那个轻子，掺过以后的振幅（带正负号）。 */
const mixedAmplitude = (m: number, epsilon: number) => {
  const p = bisectN((x) => Math.hypot(x, m) + x - PION, 0, PION, 200);
  const l = particle(m, p, [1, 0]);
  return l.left[0] + epsilon * l.right[0];
};

/** 两条路一起走，一小步一小步地推，分别记下走每条路的那些平均活了多久。 */
function meanAges(slow: number, fast: number): Pair {
  const dt = 1e-3 / (slow + fast);
  let alive = 1;
  const seen = [0, 0];
  const total = [0, 0];
  for (let k = 0; k < 40000; k++) {
    const lost = alive * (1 - Math.exp(-(slow + fast) * dt));
    for (const [i, g] of [slow, fast].entries()) {
      const part = (lost * g) / (slow + fast);
      seen[i]! += part;
      total[i]! += part * (k + 0.5) * dt;
    }
    alive -= lost;
  }
  return [total[0]! / seen[0]!, total[1]! / seen[1]!];
}

export const verification: Verification = {
  lesson: 'physics.quantum-field-theory.decay-rates',
  notes: {
    p1: '由四分量的平面波逐个自旋加，0.200 GeV 只有正负电子一条路，1.920e-11 秒；0.220 GeV 开了 μ 子对，寿命是 1/1013。常见的错：把 β 当成 1 得 47000，没看见门槛得 1.1，第（1）问把 μ 子对也算进去得 4.5e-16 秒，都会判错。',
    p2: '每一条规则改完整个重算：换成右手 R 不变；π 加倍 R 掉到四分之一；自旋 1 时电子是 μ 子的 4.27 倍；两条路的平均寿命一样；μ 子的质量从 105.7 往下扫，R 降到 0.905e-4（80.6 附近）再升到 1。选 A、C、E。',
    p3: '把带电轻子换成右手的一份重算得 5.487；对 ε 二分得 −0.3661%，μ 子的速率变 −0.9649%。常见的错：漏负号得 0.366，忘了速率是振幅的平方得 −0.484，都判错。填 −0.96 也判对。',
    p4: '对质量二分得 1762.5；换上 1776.9 得 96.0%。常见的错：把 5.9% 全算在质量上得 1679，方向弄反得 1806；第（2）问方向弄反得 92.2%。',
  },
  compute() {
    // ---------- p1 ----------
    const life = (M: number) => 6.582e-22 / [ELECTRON, MUON, TAU].reduce((sum, m) => sum + higgs(M, m), 0);
    const p1 = [life(200) / 1e-11, life(200) / life(220)];

    // ---------- p2 ----------
    const usual = pion(PION, ELECTRON, 'left', 'left') / pion(PION, MUON, 'left', 'left');
    agree(usual, 1.2834e-4, 'p2：讲解里的 R', 1e-4);
    const mirrored = pion(PION, ELECTRON, 'right', 'right') / pion(PION, MUON, 'right', 'right');
    const doubled = pion(2 * PION, ELECTRON, 'left', 'left') / pion(2 * PION, MUON, 'left', 'left');
    const spinOne = vector(PION, ELECTRON) / vector(PION, MUON);
    const x = (MUON / PION) ** 2;
    agree(spinOne, 1 / ((1 - x) ** 2 * (1 + x / 2)), 'p2：自旋 1 的比值和 (1−x)²(1+x/2) 一致', 1e-4);
    const [viaElectron, viaMuon] = meanAges(usual, 1);
    // E：μ 子的质量从 105.7 一档一档减到电子的质量，R 应当先一直降、后一直升
    const scan: number[] = [];
    for (let k = 0; k <= 2000; k++) {
      const m = 105.7 + ((ELECTRON - 105.7) * k) / 2000;
      scan.push(pion(PION, ELECTRON, 'left', 'left') / pion(PION, m, 'left', 'left'));
    }
    const lowest = scan.indexOf(Math.min(...scan));
    const downThenUp =
      lowest > 0 && lowest < 2000 && scan.every((v, k) => k === 0 || (k <= lowest ? v < scan[k - 1]! : v > scan[k - 1]!));
    agree(scan[lowest]!, 0.9048e-4, 'p2：R 最小的值', 1e-3);
    agree(scan[2000]!, 1, 'p2：减到和电子一样重', 1e-9);
    const truth = [
      Math.abs(mirrored / usual - 1) < 1e-9,
      doubled > usual,
      spinOne > 1,
      Math.abs(viaElectron / viaMuon - 1e4) < 5e3,
      downThenUp,
    ];
    check(Math.abs(viaElectron / viaMuon - 1) < 1e-9, 'p2：两条路的平均寿命一样');
    const p2 = truth.flatMap((t, i) => (t ? [i + 1] : []));

    // ---------- p3 ----------
    const pseudo = pion(PION, ELECTRON, 'right', 'left') / pion(PION, MUON, 'right', 'left');
    const epsilon = bisectN((e) => mixedAmplitude(ELECTRON, e), -0.1, 0.1, 200);
    check(mixed(ELECTRON, epsilon) / mixed(ELECTRON, 0) < 1e-12, 'p3：掺过以后电子那条路断了');
    const p3 = [pseudo, 100 * epsilon, 100 * (mixed(MUON, epsilon) / mixed(MUON, 0) - 1)];

    // ---------- p4 ----------
    // 真的速率不变；该有的速率随质量走，逐次乘五遍，不开五次方
    const expected = (mass: number) => [1, 2, 3, 4, 5].reduce((r) => (r * mass) / 1784.1, 1);
    const mass = bisectN((m) => expected(m) - 0.941, 1500, 1784.1, 200);
    const p4 = [mass, (100 * 0.941) / expected(1776.9)];

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
