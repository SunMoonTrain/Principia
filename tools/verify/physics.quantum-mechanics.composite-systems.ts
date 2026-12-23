// 独立验算 physics.quantum-mechanics.composite-systems 的 p1–p4（简单题、中等题）。
// 不用讲解里「先收拾成 |aₙ⟩|φₙ⟩」「系数交叉相乘」的式子一步代入：
// p1 用整数（BigInt）从 1 个两能级系统起逐个把维数加倍，数到存不下为止；
// p2 随机取两个两能级系统的状态和两边的正交规范基，直积与否由 1 的约化矩阵的行列式判，测量照「投影再归一化」逐次做，逐条找反例；
// p3 用四维矢量，偏振片写成 4×4 的投影，2 那片偏振片的方向靠扫描找最大的通过率；另外逐对抽样；
// p4 铝离子、第一轮的辅助离子、第二轮的辅助离子当作三个系统合起来的 8 维状态，两轮的辅助离子最后一起投影；另照「测一次、坍缩、重来」逐个抽样。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.composite-systems.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const inner = (u: C[], v: C[]): C => u.reduce<C>((s, x, i) => add(s, mul(conj(x), v[i]!)), [0, 0]);
const len2 = (u: C[]): number => inner(u, u)[0];
const scale = (c: C, u: C[]): C[] => u.map((x) => mul(c, x));
const vadd = (u: C[], v: C[]): C[] => u.map((x, i) => add(x, v[i]!));
const unit = (u: C[]): C[] => scale([1 / Math.sqrt(len2(u)), 0], u);
/** 张量积：先写的因子走得慢。 */
const kron = (u: C[], v: C[]): C[] => u.flatMap((x) => v.map((y) => mul(x, y)));
const re = (...xs: number[]): C[] => xs.map((x) => [x, 0] as C);
const project = (space: C[][], v: C[]): C[] =>
  space.reduce<C[]>((s, e) => vadd(s, scale(inner(e, v), e)), v.map(() => [0, 0] as C));

let seed = 31261223;
const uniform = (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const rnd = (): number => 2 * uniform() - 1;
const randomVec = (n: number): C[] => Array.from({ length: n }, () => [rnd(), rnd()] as C);
const randomBasis2 = (): [C[], C[]] => {
  const a = unit(randomVec(2));
  return [a, [mul([-1, 0], conj(a[1]!)), conj(a[0]!)]];
};
const E2: [C[], C[]] = [re(1, 0), re(0, 1)];
/** 1 的约化矩阵的行列式：0 就是直积态，和用哪组基无关。 */
const mixedness = (psi: C[]): number => {
  const [r1, r2] = [psi.slice(0, 2), psi.slice(2, 4)];
  const o = inner(r1, r2);
  return len2(r1) * len2(r2) - (o[0] ** 2 + o[1] ** 2);
};

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.composite-systems',
  notes: {
    p1: '8·2ⁿ 字节：54 个要约 144 PB，55 个要约 288 PB，所以最多 54。漏算每个系数 8 字节得 57，每个系数当成 16 字节得 53，都判错。',
    p2: '随机 4000 组：恰好一个系数为 0 时约化矩阵的行列式总大于 0（A 对）；测 1、没有重复，投影以后行列式总是 0（B 对）；四个模都是 1/2 而相位随意时一般是纠缠的（C 错）；(|xy⟩+|yx⟩)/√2 一边测 x、一边测 45° 时独立（D 错）；先测 1 再测 2 和倒过来，得到同一对读数的概率一样（E 错）。',
    p3: '扫 0°–180° 找 2 的通过率到 1 的方向，约 24.1°；概率 0.6647。照题面取三位填 0.665、24.1 判对；丢了相对相位得 0.472，判错。',
    p4: '三个系统合起来 8 维的算法和逐轮坍缩的抽样一致：0.490、0.992。照题面取三位判对；两轮当成独立得 0.336，只算一轮得 0.931，都判错。单看第二空，不计原来 0.6、0.4 的份额会得 0.988，超出绝对容差 0.0005（和默认的相对容差 0.1% 取大的），判错。',
  },
  compute() {
    // ---------- p1 ----------
    let n = 0;
    for (let amps = 1n; amps * 2n * 8n <= 250n * 10n ** 15n; amps *= 2n) n++;

    // ---------- p2 ----------
    let [A, B, Cc, D, E] = [true, true, true, true, true];
    let sameOrder = true;
    for (let t = 0; t < 4000; t++) {
      const [e, f] = [randomBasis2(), randomBasis2()];
      const pair = (j: number, k: number): C[] => kron(e[j]!, f[k]!);
      const build = (c: C[]): C[] => unit(c.reduce<C[]>((s, x, i) => vadd(s, scale(x, pair(i >> 1, i & 1))), re(0, 0, 0, 0)));
      // A：一个系数为 0，其余三个的模至少 0.05
      const cA = randomVec(4).map((x, i) => (i === t % 4 ? ([0, 0] as C) : len2([x]) > 0.0025 ? x : ([0.3, 0.1] as C)));
      if (mixedness(build(cA)) < 1e-9) A = false;
      // B、E：1 上测 e，2 上测 f
      const psi = unit(randomVec(4));
      for (const j of [0, 1]) {
        const on1 = E2.map((v) => kron(e[j]!, v));
        const p1 = len2(project(on1, psi));
        const after1 = unit(project(on1, psi));
        if (p1 > 1e-6 && Math.abs(mixedness(after1)) > 1e-9) B = false;
        for (const k of [0, 1]) {
          const on2 = E2.map((v) => kron(v, f[k]!));
          const p2 = len2(project(on2, psi));
          const after2 = unit(project(on2, psi));
          if (p1 < 1e-6 || p2 < 1e-6) continue;
          const oneFirst = p1 * len2(project(on2, after1));
          const twoFirst = p2 * len2(project(on1, after2));
          if (Math.abs(oneFirst - twoFirst) > 1e-9) sameOrder = false;
        }
      }
      // C：四个模相等，相位随意
      const phases = Array.from({ length: 4 }, () => 2 * Math.PI * uniform()).map((a) => [Math.cos(a), Math.sin(a)] as C);
      if (mixedness(build(phases)) > 1e-3) Cc = false;
    }
    if (sameOrder) E = false; // 选项说次序一般要紧；4000 组里没有一组不同
    // D：纠缠，但是有一对测法独立
    const bell = unit(vadd(kron(E2[0], E2[1]), kron(E2[1], E2[0])));
    const diag: [C[], C[]] = [unit(re(1, 1)), unit(re(-1, 1))];
    check(mixedness(bell) > 0.2, 'p2 D：用的状态是纠缠的');
    let independent = true;
    for (const a of E2) {
      for (const b of diag) {
        const joint = len2(project([kron(a, b)], bell));
        const pa = len2(project(E2.map((v) => kron(a, v)), bell));
        const pb = len2(project(E2.map((v) => kron(v, b)), bell));
        if (Math.abs(joint - pa * pb) > 1e-12) independent = false;
      }
    }
    if (independent) D = false;

    // ---------- p3 ----------
    const rad = Math.PI / 180;
    const dir = (deg: number): C[] => re(Math.cos(deg * rad), Math.sin(deg * rad));
    const psi3 = re(0 + 1 / 3, 2 / 3, 2 / 3, 0);
    const passed = project(E2.map((v) => kron(dir(60), v)), psi3);
    const prob = len2(passed);
    const after = unit(passed);
    const through = (deg: number): number => len2(project(E2.map((v) => kron(v, dir(deg))), after));
    let best = 0;
    for (let k = 0; k <= 1800; k++) if (through(k / 10) > through(best)) best = k / 10;
    for (let step = 0.05; step > 1e-9; step /= 2) for (const d of [best - step, best + step]) if (through(d) > through(best)) best = d;
    check(Math.abs(through(best) - 1) < 1e-12, 'p3：这个方向个个通过');
    // 极大处很平，扫描只准到约 1e-6 度；再用「和它垂直的方向一个也过不去」二分求准
    const cross = (deg: number): number => inner(kron(dir(60), dir(deg + 90)), after)[0];
    let [lo, hi] = [best - 1, best + 1];
    check(cross(lo) * cross(hi) < 0, 'p3：两侧变号');
    for (let i = 0; i < 100; i++) {
      const m = (lo + hi) / 2;
      if (cross(lo) * cross(m) <= 0) hi = m;
      else lo = m;
    }
    const angle = (lo + hi) / 2;
    check(Math.abs(angle - best) < 1e-4, 'p3：扫描和二分一致');
    let pass = 0;
    const total = 300000;
    for (let k = 0; k < total; k++) {
      // 先测 2（沿 x、y），再看 1 过不过：次序不影响 1 通过的比例
      const two = uniform() < 4 / 9 + 1 / 9 ? 0 : 1;
      const one = unit(two === 0 ? re(1, 2) : re(2, 0));
      const amp = inner(dir(60), one)[0];
      if (uniform() < amp * amp) pass++;
    }
    check(Math.abs(pass / total - prob) < 0.005, 'p3：先测 2 再看 1，抽样的比例一致');

    // ---------- p4 ----------
    const [g, e] = E2;
    const seen: Record<string, C[]> = { g: re(Math.sqrt(0.9), Math.sqrt(0.1)), e: re(Math.sqrt(0.1), Math.sqrt(0.9)) };
    const big = vadd(
      scale([Math.sqrt(0.6), 0], kron(g, kron(seen.g!, seen.g!))),
      scale([Math.sqrt(0.4), 0], kron(e, kron(seen.e!, seen.e!))),
    );
    const brightBoth = project(E2.map((v) => kron(v, kron(E2[0], E2[0]))), big);
    const both = len2(brightBoth);
    const inG = len2(project([kron(g, kron(E2[0], E2[0]))], unit(brightBoth)));
    let [twice, gThen] = [0, 0];
    for (let k = 0; k < total; k++) {
      let al = re(Math.sqrt(0.6), Math.sqrt(0.4));
      let bright = 0;
      for (let round = 0; round < 2; round++) {
        const joint = vadd(scale(al[0]!, kron(g, seen.g!)), scale(al[1]!, kron(e, seen.e!)));
        const yes = project(E2.map((v) => kron(v, E2[0])), joint);
        if (uniform() >= len2(yes)) break;
        bright++;
        const u = unit(yes);
        al = [u[0]!, u[2]!];
      }
      if (bright === 2) {
        twice++;
        if (uniform() < len2([al[0]!])) gThen++;
      }
    }
    check(Math.abs(twice / total - both) < 0.005, 'p4：两轮都亮的比例一致');
    check(Math.abs(gThen / twice - inG) < 0.003, 'p4：两轮都亮以后测到 g 的比例一致');

    // p3 写的容差是 rel 5e-3；p4 写的是 abs 0.0005，默认的 rel 1e-3 仍在，取两者较大的
    const ok = (x: number, a: number): boolean => Math.abs(x - a) <= 5e-3 * Math.abs(a);
    const ok4 = (x: number, a: number): boolean => Math.abs(x - a) <= Math.max(0.0005, 1e-3 * Math.abs(a));
    check(ok(0.665, prob) && ok(24.1, angle), 'p3：照题面的位数填进去判对');
    check(ok4(0.49, both) && ok4(0.992, inG), 'p4：照题面的位数填进去判对');
    check(![17 / 36, 13 / 18].some((x) => ok(x, prob)) && ![65.9, 60, 45].some((x) => ok(x, angle)), 'p3：常见的错答案判错');
    check(!ok4(0.58 ** 2, both) && !ok4(0.54 / 0.58, inG) && !ok4(1, inG), 'p4：常见的错答案判错');
    check(!ok4(0.81 / 0.82, inG) && !ok4(0.988, inG), 'p4：第二空不计原来的份额，判错');

    return {
      p1: { type: 'number', value: n },
      p2: { type: 'choice', value: chosen([A, B, Cc, D, E]) },
      p3: { type: 'tuple', value: [prob, angle] },
      p4: { type: 'tuple', value: [both, inG] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
