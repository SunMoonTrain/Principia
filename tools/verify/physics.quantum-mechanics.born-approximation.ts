// 独立验算 physics.quantum-mechanics.born-approximation 的 p1–p4（简单题、中等题）。
// 不套讲解的径向积分式、汤川势和均匀球的现成结果：把 ∫e^{−iq·r}V(r)d³r 按垂直于 q 的平面一片片加，
// 一片上相位相同，先把势能在这片平面上加起来（面密度），再乘 cos(qz) 沿 q 的方向加。
// p4 的总数在球面上逐格加出来，不用对 q 的原函数。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.born-approximation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate } from './physics.newtonian-mechanics._nm.ts';

type Potential = { v: (r: number) => number; edge: number; panels: number };

/** 平面 z 上的面密度：∫V 2πρdρ，ρdρ = rdr。 */
const sheet = (p: Potential, z: number) => (z >= p.edge ? 0 : 2 * Math.PI * integrate((r) => p.v(r) * r, z, p.edge, p.panels, 16));

/** ∫e^{−iq·r}V d³r（V 只和 r 有关，虚部两两抵消）。 */
const transform = (p: Potential, q: number) => 2 * integrate((z) => Math.cos(q * z) * sheet(p, z), 0, p.edge, p.panels, 16);

const ball = (depth: number, R: number): Potential => ({ v: () => depth, edge: R, panels: 12 });
/** 屏蔽库仑势，积到 40 个屏蔽长度，丢掉的不到 e^{−40}。 */
const screened = (C: number, kappa: number): Potential => ({ v: (r) => (C / r) * Math.exp(-kappa * r), edge: 40 / kappa, panels: 40 });

const rad = (x: number) => (x * Math.PI) / 180;
/** 出射、入射两个波矢之差的长度，直接用分量算。 */
const change = (k: number, theta: number) => Math.hypot(k * Math.sin(theta), k * (Math.cos(theta) - 1));
const rate = (p: Potential, k: number, theta: number) => transform(p, change(k, theta)) ** 2;

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.born-approximation',
  notes: {
    p1: '逐片加出 90° 与 0° 的振幅，平方之比 0.1457，填 0.146。常见的错：忘了平方得 0.382；q 取成 k 得 0.305；q 取成 2k 得 0.0557；屏蔽长度当成 κ 得约 0；都判错。',
    p2: 'A 均匀球 θ = 60°，k 从 1/R 加到 12/R：先降后升（错）；B 动能 4 倍、k 加倍，60° 的 q 出现在 28.96°，三种势能都是（对）；C 逐个方向都是 4 倍（对）；D 均匀球、屏蔽库仑势的图样都拉宽到 2 倍（错）；E 正前方的值不随能量变（错）。',
    p3: '均匀球的变换逐片算出，扫 q 找前两个零点，再把 38.0° 对应的半径代回去找第二个角：68.07°。常见的错：角度按零点之比放大得 65.3°；第二个极小当成第一个的两倍 q 得 81.3°、两倍角得 76.0°；都判错。',
    p4: '球面上逐格加。0.888、56.33 mrad。4k² 当成无穷大得 0.888、56.37（填 56.4）。常见的错：幂次少一次、把立体角当成 dθ、通过的当成挡住的（0.112）都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const atom = screened(1, 1 / 0.15);
    const p1 = rate(atom, 6, rad(90)) / rate(atom, 6, 0);

    // ---------- p2 ----------
    const samples: [Potential, (s: number) => Potential, (s: number) => Potential][] = [
      [ball(1, 1), (s) => ball(s, 1), (s) => ball(1, 1 / s)],
      [screened(1, 1), (s) => screened(s, 1), (s) => screened(1 / s, s)], // V(sr) = (C/s)e^{−κsr}/r
      [
        { v: (r) => Math.exp(-r * r), edge: 7, panels: 12 },
        (s) => ({ v: (r) => s * Math.exp(-r * r), edge: 7, panels: 12 }),
        (s) => ({ v: (r) => Math.exp(-s * s * r * r), edge: 7 / s, panels: 12 }),
      ],
    ];
    let monotone = true;
    let last = Infinity;
    for (let k = 1; k <= 12; k += 0.25) {
      const now = rate(ball(1, 1), k, rad(60));
      if (now > last * (1 + 1e-6)) monotone = false;
      last = now;
    }
    const optA = monotone;
    // B：k 加倍后，找出 q 和原来 60° 一样的角，再核对截面真的相同
    const moved = bisectN((t) => change(2, t) - change(1, rad(60)), 0, Math.PI);
    check(Math.round((moved * 180) / Math.PI) === 29, 'p2 B：29°');
    const optB = samples.every(([p]) => Math.abs(rate(p, 2, moved) / rate(p, 1, rad(60)) - 1) < 1e-8);
    const angles = [10, 60, 120, 180].map(rad);
    const optC = samples.every(([p, scale]) => angles.every((t) => Math.abs(rate(scale(-2), 1.3, t) / rate(p, 1.3, t) - 4) < 1e-8));
    // D：截面降到正前方一半处的 q，换了以后和原来的比
    const half = (p: Potential) => bisectN((q) => transform(p, q) ** 2 / transform(p, 0) ** 2 - 0.5, 0, 4);
    const widths = samples.map(([p, , squeeze]) => half(squeeze(2)) / half(p));
    check(widths.every((w) => Math.abs(w - 2) < 1e-6), 'p2 D：图样拉宽到 2 倍');
    const optD = widths.every((w) => Math.abs(w - 0.5) < 1e-6);
    const optE = Math.abs(rate(screened(1, 1), 2, 0) / rate(screened(1, 1), 1, 0) - 1 / 16) < 1e-6;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // ---------- p3 ----------
    const zeros: number[] = [];
    const f = (q: number) => transform(ball(1, 1), q);
    for (let q = 0.5; zeros.length < 2; q += 0.1) if (f(q) * f(q + 0.1) < 0) zeros.push(bisectN(f, q, q + 0.1));
    const R = bisectN((x) => change(1, rad(38)) * x - zeros[0], 1, 100); // 以 1/k 为单位的核半径
    const p3 = (bisectN((t) => change(1, t) * R - zeros[1], 0, Math.PI) * 180) / Math.PI;

    // ---------- p4（长度以 nm 计）----------
    const k = 887;
    const heavy = screened(1, 50);
    // 逐片算的振幅和 1/(q² + κ²) 成正比，先核几个 q，球面上再用这个式子
    const norm = transform(heavy, 0) * 2500;
    for (const q of [10, 50, 200]) agree((transform(heavy, q) * (q * q + 2500)) / norm, 1, `p4：q = ${q} 的振幅`, 1e-8);
    const upTo = (t: number) => integrate((s) => 2 * Math.PI * Math.sin(s) * (change(k, s) ** 2 + 2500) ** -2, 0, t, 400, 16);
    const all = upTo(0.3) + integrate((s) => 2 * Math.PI * Math.sin(s) * (change(k, s) ** 2 + 2500) ** -2, 0.3, Math.PI, 400, 16);
    const blocked = 1 - upTo(0.02) / all;
    const middle = bisectN((t) => upTo(t) / all - 0.5, 0, 0.3, 45) * 1e3;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [blocked, middle] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
