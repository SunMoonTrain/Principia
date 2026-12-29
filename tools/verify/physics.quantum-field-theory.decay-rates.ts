// 独立验算 physics.quantum-field-theory.decay-rates 的 p1–p4（简单题、中等题）。
// 不套讲解里的「速率正比于 m²|p|²」：每一种衰变都把两个末态粒子的平面波写成四个分量，
// 逐个自旋取法代进作用、平方、相加，再乘两体的 |p|/(8πM²)。飞行的直线取作 z 轴，所以 σ·p 是对角的，全用实数就够。
// 第 2 题逐条改规则、整个重算；第 4 题由「份额 = 速率 × 寿命」对质量二分，不套五次方根。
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

/** 希格斯粒子变成一对轻子。题面说速率一律当作光速：平面波里的质量取 0，只留作用里的质量。 */
const higgs = (mass: number) =>
  rate(125200, 0, 0, (a, b) => ((mass / 246200) * (dot(a.left, b.right) + dot(a.right, b.left))) ** 2);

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
    p1: '由四分量的平面波逐个自旋加，去 μ 的约 1738 个，去电子的 1.919 亿个里才有一个。常见的错：速率当成正比于质量得 29200 个、5.5 万个里一个；当成一视同仁得 491000 个，都会判错。',
    p2: '每一条规则改完整个重算：换成右手 R 不变；π 加倍 R 掉到四分之一；自旋 1 时电子是 μ 子的 4.27 倍；两条路的平均寿命一样；电子质量为 0 时两体的速率是 0。选 A、C、E（E 只管「电子加中微子」这一条路）。',
    p3: '把带电轻子换成右手的一份重算得 5.487；(1.28 + 0.04)/0.09 = 14.67。常见的错：漏掉负号得 13.8，把第一种也去掉 m² 却忘了 |p| 平方得 2.34。',
    p4: '对质量二分得 1762.5；换上 1776.9 得 96.0%。常见的错：把 5.9% 全算在质量上得 1679，方向弄反得 1806；第（2）问方向弄反得 92.2%。',
  },
  compute() {
    // ---------- p1 ----------
    const share = (mass: number) => (0.063 * higgs(mass)) / higgs(TAU);
    const p1 = [7.8e6 * share(MUON), 1 / share(ELECTRON) / 1e8];

    // ---------- p2 ----------
    const usual = pion(PION, ELECTRON, 'left', 'left') / pion(PION, MUON, 'left', 'left');
    agree(usual, 1.2834e-4, 'p2：讲解里的 R', 1e-4);
    const mirrored = pion(PION, ELECTRON, 'right', 'right') / pion(PION, MUON, 'right', 'right');
    const doubled = pion(2 * PION, ELECTRON, 'left', 'left') / pion(2 * PION, MUON, 'left', 'left');
    const spinOne = vector(PION, ELECTRON) / vector(PION, MUON);
    const x = (MUON / PION) ** 2;
    agree(spinOne, 1 / ((1 - x) ** 2 * (1 + x / 2)), 'p2：自旋 1 的比值和 (1−x)²(1+x/2) 一致', 1e-4);
    const [viaElectron, viaMuon] = meanAges(usual, 1);
    const truth = [
      Math.abs(mirrored / usual - 1) < 1e-9,
      doubled > usual,
      spinOne > 1,
      Math.abs(viaElectron / viaMuon - 1e4) < 5e3,
      pion(PION, 0, 'left', 'left') === 0,
    ];
    check(Math.abs(viaElectron / viaMuon - 1) < 1e-9, 'p2：两条路的平均寿命一样');
    const p2 = truth.flatMap((t, i) => (t ? [i + 1] : []));

    // ---------- p3 ----------
    const pseudo = pion(PION, ELECTRON, 'right', 'left') / pion(PION, MUON, 'right', 'left');
    const p3 = [pseudo, (1.28e-4 - -4.0e-6) / 9.0e-6];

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
