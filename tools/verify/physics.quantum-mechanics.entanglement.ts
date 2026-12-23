// 独立验算 physics.quantum-mechanics.entanglement 的 p1–p4（简单题、中等题）。
// 不代讲解的 E = −cos θ：自旋写成二维复矢量，单态写成四维矢量，沿任一方向的本征态由 a·σ 的投影 (1±a·σ)/2 得到，
// 联合概率都用 4×4 的投影去算；局域隐变量那一条把 16 种卡全数一遍，再随机混发。
// p1 用二分反求夹角；p3 把报反写成读数上的 2×2 转移、误报写成均匀的读数，二分求比例；
// p4 照「先测 2、坍缩、再送走」逐个结局加起来，另外逐对抽样。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.entanglement.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
type V3 = [number, number, number];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const len2 = (u: C[]): number => u.reduce((s, x) => s + x[0] ** 2 + x[1] ** 2, 0);
const scale = (k: number, u: C[]): C[] => u.map((x) => [k * x[0], k * x[1]] as C);
const inner = (u: C[], v: C[]): C => u.reduce<C>((s, x, i) => add(s, mul(conj(x), v[i]!)), [0, 0]);

/** 投影 (1 + s n·σ)/2 的 2×2 矩阵。 */
const projector = (n: V3, s: 1 | -1): C[][] => [
  [[(1 + s * n[2]) / 2, 0], [(s * n[0]) / 2, (-s * n[1]) / 2]],
  [[(s * n[0]) / 2, (s * n[1]) / 2], [(1 - s * n[2]) / 2, 0]],
];
const ID: C[][] = [[[1, 0], [0, 0]], [[0, 0], [1, 0]]];
/** (P ⊗ Q)ψ */
const act = (P: C[][], Q: C[][], psi: C[]): C[] =>
  [0, 1, 2, 3].map((r) =>
    [0, 1, 2, 3].reduce<C>((s, c) => add(s, mul(mul(P[r >> 1]![c >> 1]!, Q[r & 1]![c & 1]!), psi[c]!)), [0, 0]),
  );
const singlet: C[] = [[0, 0], [Math.SQRT1_2, 0], [-Math.SQRT1_2, 0], [0, 0]];
const signs = [1, -1] as const;
/** 四个联合概率：[++, +−, −+, −−] */
const joint = (psi: C[], a: V3, b: V3): number[] =>
  signs.flatMap((s) => signs.map((t) => len2(act(projector(a, s), projector(b, t), psi))));
const mean = (p: number[]): number => p[0]! - p[1]! - p[2]! + p[3]!;
const E = (psi: C[], a: V3, b: V3): number => mean(joint(psi, a, b));

const rad = Math.PI / 180;
const plane = (deg: number): V3 => [Math.sin(deg * rad), 0, Math.cos(deg * rad)];
/** 三项相加、一项相减；次序 a, a', b, b'。 */
const chsh = (f: (a: V3, b: V3) => number, [a, a2, b, b2]: V3[]): number => f(a!, b!) + f(a!, b2!) + f(a2!, b!) - f(a2!, b2!);

let seed = 19641223;
const uniform = (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const randomDir = (): V3 => {
  const z = 2 * uniform() - 1;
  const phi = 2 * Math.PI * uniform();
  const r = Math.sqrt(1 - z * z);
  return [r * Math.cos(phi), r * Math.sin(phi), z];
};
/** 随机的正常转动：两个随机方向做 Gram–Schmidt。 */
const randomRotation = (): ((v: V3) => V3) => {
  const u = randomDir();
  const w0 = randomDir();
  const d = u[0] * w0[0] + u[1] * w0[1] + u[2] * w0[2];
  const w1 = w0.map((x, i) => x - d * u[i]!);
  const l = Math.hypot(...w1);
  const w = w1.map((x) => x / l) as V3;
  const c: V3 = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  return (v) => [0, 1, 2].map((i) => v[0] * u[i]! + v[1] * w[i]! + v[2] * c[i]!) as V3;
};
const bisect = (f: (x: number) => number, lo: number, hi: number): number => {
  const s = Math.sign(f(lo));
  for (let i = 0; i < 200; i++) {
    const m = (lo + hi) / 2;
    if (Math.sign(f(m)) === s) lo = m;
    else hi = m;
  }
  return (lo + hi) / 2;
};

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.entanglement',
  notes: {
    p1: '相同占 0.100，夹角 36.87°，照三位填 36.9。把相同、相反弄反得 0.900，漏负号得 143°，都判错。',
    p2: '随机 500 对互相垂直的方向，联合概率总是两边的乘积（A 对）；16 种卡随机混发，平均大多不是 ±2（B 错）；单态换一组方向就得到 1.5（C 对）；四个方向整个随机转 500 次，|S| 不变（D 错）；沿 x 测仍次次相反（E 错）。',
    p3: '0.92² × 2√2 = 2.394，再乘 (1−f) 降到 2，f = 0.1646。只算一边报反得 2.60 和 0.231，忘了是两边都要乘 1−2p 得 2.61，都判错。两边的机会直接相加（乘 0.84）得 2.38 和 0.158，第一空在容差里，第二空超出，整题判错。',
    p4: '−0.8517 和 1.414。她在平面里选哪个方向，第二空都是 √2；出了平面更小。忘了坍缩的错答案 −0.707、2.83 都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const angle = bisect((d) => E(singlet, plane(0), plane(d)) + 0.8, 0, 180);
    const p = joint(singlet, plane(0), plane(angle));
    const same = p[0]! + p[3]!;

    // ---------- p2 ----------
    // A、B、E 说的是「总是」，先当作对，找到反例就改；C、D 说的是「可能」，先当作错，找到例子才改
    let [A, B, Cc, D, Ee] = [true, true, false, false, true];
    for (let t = 0; t < 500; t++) {
      const R = randomRotation();
      const [a, b] = [R([1, 0, 0]), R([0, 1, 0])];
      const q = joint(singlet, a, b);
      const pa = [q[0]! + q[1]!, q[2]! + q[3]!];
      const pb = [q[0]! + q[2]!, q[1]! + q[3]!];
      if ([0, 1, 2, 3].some((k) => Math.abs(q[k]! - pa[k >> 1]! * pb[k & 1]!) > 1e-12)) A = false;
      // B：16 种卡随机混发
      const w = Array.from({ length: 16 }, uniform);
      const tot = w.reduce((x, y) => x + y, 0);
      const Q = (k: number): number => {
        const [a1, a2, b1, b2] = [1, 2, 4, 8].map((m) => (k & m ? 1 : -1)) as [number, number, number, number];
        return a1 * b1 + a1 * b2 + a2 * b1 - a2 * b2;
      };
      for (let k = 0; k < 16; k++) check(Math.abs(Q(k)) === 2, 'p2：每一种卡的四项拼起来是 ±2');
      const S = w.reduce((s, x, k) => s + (x / tot) * Q(k), 0);
      check(Math.abs(S) <= 2 + 1e-12, 'p2：混发以后不超过 2');
      if (Math.abs(Math.abs(S) - 2) > 1e-6) B = false;
      // D：整个转一下
      const four = [90, 0, 45, 135].map(plane);
      const f = (x: V3, y: V3): number => E(singlet, x, y);
      if (Math.abs(chsh(f, four)) - Math.abs(chsh(f, four.map(R))) > 1e-9) D = true;
    }
    // C：纠缠的单态换一组方向，也测得到 1.5
    const f = (x: V3, y: V3): number => E(singlet, x, y);
    const tilt = bisect((d) => Math.abs(chsh(f, [2 * d, 0, d, 3 * d].map(plane))) - 1.5, 45, 90);
    if (Math.abs(Math.abs(chsh(f, [2 * tilt, 0, tilt, 3 * tilt].map(plane))) - 1.5) < 1e-9) Cc = true;
    // E：两边都沿 x
    const xx = joint(singlet, [1, 0, 0], [1, 0, 0]);
    if (xx[0]! + xx[3]! < 0.5) Ee = false;

    // ---------- p3 ----------
    const four = [90, 0, 45, 135].map(plane);
    check(Math.abs(Math.abs(chsh(f, four)) - 2 * Math.SQRT2) < 1e-12, 'p3：四个方向给出 2√2');
    const flip = 0.04;
    const T = (s: number, t: number): number => (s === t ? 1 - flip : flip);
    const reported = (fake: number) => (a: V3, b: V3): number => {
      const q = joint(singlet, a, b).map((x) => (1 - fake) * x + fake / 4);
      const r = signs.flatMap((s) => signs.map((t) =>
        signs.reduce((sum, s0, i) => sum + signs.reduce((u, t0, j) => u + q[2 * i + j]! * T(s, s0) * T(t, t0), 0), 0)));
      return mean(r);
    };
    const S3 = Math.abs(chsh(reported(0), four));
    const fake = bisect((x) => Math.abs(chsh(reported(x), four)) - 2, 0, 1);

    // ---------- p4 ----------
    const intercepted = (e: V3) => (a: V3, b: V3): number =>
      signs.reduce((sum, s) => {
        const after = act(ID, projector(e, s), singlet);
        const pr = len2(after);
        return sum + pr * E(scale(1 / Math.sqrt(pr), after), a, b);
      }, 0);
    const her = plane(20);
    const first = intercepted(her)(plane(0), plane(45));
    const S4 = Math.abs(chsh(intercepted(her), four));
    for (let k = 0; k < 360; k += 7) check(Math.abs(Math.abs(chsh(intercepted(plane(k)), four)) - Math.SQRT2) < 1e-12, 'p4：平面里选哪个方向都是 √2');
    for (let k = 0; k < 500; k++) check(Math.abs(chsh(intercepted(randomDir()), four)) <= Math.SQRT2 + 1e-12, 'p4：出了平面只会更小');
    let sum = 0;
    const total = 200000;
    for (let k = 0; k < total; k++) {
      // 三次测量逐个掷：她、1、2
      const s = uniform() < len2(act(ID, projector(her, 1), singlet)) ? 1 : -1;
      let psi = act(ID, projector(her, s), singlet);
      psi = scale(1 / Math.sqrt(len2(psi)), psi);
      const x = uniform() < len2(act(projector(plane(0), 1), ID, psi)) ? 1 : -1;
      psi = act(projector(plane(0), x), ID, psi);
      psi = scale(1 / Math.sqrt(len2(psi)), psi);
      const y = uniform() < len2(act(ID, projector(plane(45), 1), psi)) ? 1 : -1;
      sum += x * y;
    }
    check(Math.abs(sum / total - first) < 0.01, 'p4：抽样的平均一致');
    check(Math.abs(inner(singlet, singlet)[0] - 1) < 1e-12, '单态归一化');

    // 容差：p1、p4 是 rel 5e-3，p3 是 rel 1e-2。两空都对才算对
    const ok = (tol: number, x: number[], a: number[]): boolean => x.every((v, i) => Math.abs(v - a[i]!) <= tol * Math.abs(a[i]!));
    check(ok(5e-3, [0.1, 36.9], [same, angle]), 'p1：照题面的位数填判对');
    check(!ok(5e-3, [0.9, 36.9], [same, angle]) && !ok(5e-3, [0.1, 143], [same, angle]), 'p1：常见的错答案判错');
    check(ok(1e-2, [2.39, 0.165], [S3, fake]) && ok(1e-2, [2.39, 0.163], [S3, fake]), 'p3：照题面的位数填、拿 2.39 往下算都判对');
    check(![[2.6, 0.231], [2.61, 0.233], [2.38, 0.158]].some((x) => ok(1e-2, x, [S3, fake])), 'p3：常见的错答案判错');
    check(ok(5e-3, [-0.852, 1.41], [first, S4]), 'p4：照题面的位数填判对');
    check(![[-0.707, 2.83], [0.852, 1.41], [-0.852, 0.62]].some((x) => ok(5e-3, x, [first, S4])), 'p4：常见的错答案判错');

    return {
      p1: { type: 'tuple', value: [same, angle] },
      p2: { type: 'choice', value: chosen([A, B, Cc, D, Ee]) },
      p3: { type: 'tuple', value: [S3, fake] },
      p4: { type: 'tuple', value: [first, S4] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
