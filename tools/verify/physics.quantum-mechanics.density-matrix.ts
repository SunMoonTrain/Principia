// 独立验算 physics.quantum-mechanics.density-matrix 的 p1–p4（简单题、中等题）。
// 不代讲解的 (1 + r·n)/2：p1 逐路加权、再逐个原子抽样；p2 每个选项随机找例子或反例，
// 密度算符由许多个随机右矢按随机比例混出来；p3 不求部分迹，直接拿四维矢量算「第一个朝 n」的概率，在整个球面上找最大；
// p4 用两个模型：环境留下重叠 e^(−t/T2) 的记录，和相位随机翻转、逐个掷。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.density-matrix.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
type M = C[][];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const abs2 = (a: C): number => a[0] ** 2 + a[1] ** 2;
const inner = (u: C[], v: C[]): C => u.reduce<C>((s, x, i) => add(s, mul(conj(x), v[i]!)), [0, 0]);
const rad = Math.PI / 180;

let seed = 19270812;
const uniform = (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const normal = (): number => Math.sqrt(-2 * Math.log(1 - uniform())) * Math.cos(2 * Math.PI * uniform());
const randomKet = (n: number): C[] => {
  const v = Array.from({ length: n }, () => [normal(), normal()] as C);
  const l = Math.sqrt(v.reduce((s, x) => s + abs2(x), 0));
  return v.map((x) => [x[0] / l, x[1] / l] as C);
};
/** 按比例 w 混合右矢 kets，得到 ρ_ij = Σ w a_i a_j*。 */
const mix = (w: number[], kets: C[][]): M => {
  const n = kets[0]!.length;
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) =>
    kets.reduce<C>((s, k, m) => add(s, mul([w[m]!, 0], mul(k[i]!, conj(k[j]!)))), [0, 0])));
};
const purity = (r: M): number => r.reduce((s, row) => s + row.reduce((t, x) => t + abs2(x), 0), 0);
const gap = (a: M, b: M): number => Math.max(...a.flatMap((row, i) => row.map((x, j) => Math.sqrt(abs2(add(x, [-b[i]![j]![0], -b[i]![j]![1]]))))));
const mulM = (a: M, b: M): M => a.map((row) => b[0]!.map((_, j) => row.reduce<C>((s, x, k) => add(s, mul(x, b[k]![j]!)), [0, 0])));
const dag = (a: M): M => a[0]!.map((_, j) => a.map((row) => conj(row[j]!)));

/** 自旋沿 (θ, φ) 朝上的右矢。 */
const up = (th: number, ph: number): C[] => [[Math.cos(th / 2), 0], [Math.sin(th / 2) * Math.cos(ph), Math.sin(th / 2) * Math.sin(ph)]];

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.density-matrix',
  notes: {
    p1: '0.7443，照三位填 0.744。只算朝上那一路得 0.723，当成纯的朝上得 0.821，拿 50° 当半角得 0.434，把两路的振幅相加再平方得 0.993 或 0.495，都判错。',
    p2: 'A 错：沿 +y 和 −y 两束，沿 z、沿 x 都各半。B 对：随机混出 400 个三维的 ρ，非对角元都满足 |ρ_ij|² ≤ ρ_ii ρ_jj，对角元是 0 的行、列全为 0。C 错：|↑z⟩ 在沿 x 的磁场里转，|ρ_12| 从 0 变到 1/2，纯度一直是 1。D 对：|↑⟩⟨↑| ⊗ 1/2。E 错：朝上、朝下两束各半，纯度 1、1 混出 1/2。',
    p3: 'arctan 2 = 63.43°，(1 + √5/3)/2 = 0.8727，照三位填 63.4 和 0.873。整个球面粗扫、再细扫，最大处方位角是 0。沿 z 的 0.667、沿 x 的 0.833、把方向错当 31.7°，都判错。',
    p4: '(1 + e^−0.4)/2 = 0.8352，(1 + e^−0.8)/2 = 0.7247，照三位填 0.835 和 0.725。漏掉 1/2 的 0.670、把纯度算成第一空的平方 0.698、纯度里忘了平方得 0.835，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const dir = up(50 * rad, 0);
    const pUp = abs2(inner(dir, up(0, 0)));
    const pDown = abs2(inner(dir, up(Math.PI, 0)));
    const p1 = 0.88 * pUp + 0.12 * pDown;
    let hits = 0;
    const total = 400000;
    for (let k = 0; k < total; k++) if (uniform() < (uniform() < 0.88 ? pUp : pDown)) hits++;
    check(Math.abs(hits / total - p1) < 0.004, 'p1：逐个原子抽样一致');

    // ---------- p2 ----------
    // A、B、C、E 说「总是」，先当作对，找到反例就改；D 说「这种情形是有的」，找到例子才改成对
    let [A, B, Cc, D, E] = [true, true, true, false, true];
    const yPlus = up(Math.PI / 2, Math.PI / 2);
    const yMinus = up(Math.PI / 2, -Math.PI / 2);
    const same = [up(0, 0), up(Math.PI / 2, 0)].every((n) => Math.abs(abs2(inner(n, yPlus)) - abs2(inner(n, yMinus))) < 1e-12);
    if (same && gap(mix([1], [yPlus]), mix([1], [yMinus])) > 0.1) A = false;
    for (let t = 0; t < 400; t++) {
      const m = 1 + Math.floor(uniform() * 5);
      const w0 = Array.from({ length: m }, uniform);
      const w = w0.map((x) => x / w0.reduce((a, b) => a + b, 0));
      const r = mix(w, w.map(() => randomKet(3)));
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
        if (abs2(r[i]![j]!) > r[i]![i]![0] * r[j]![j]![0] + 1e-12) B = false;
      }
    }
    // 对角元 1、0、0 时混在里面的每个右矢后两个分量都得是 0：混进一点别的，主对角元马上不是 0
    const spoiled = mix([0.99, 0.01], [[[1, 0], [0, 0], [0, 0]], randomKet(3)]);
    check(spoiled[1]![1]![0] + spoiled[2]![2]![0] > 0, 'p2 B：混进别的，后两个主对角元就不全是 0');
    // C：|↑z⟩ 绕 x 轴转
    const traj = [0, 0.3, 0.8].map((a) => mix([1], [[[Math.cos(a), 0], [0, -Math.sin(a)]]]));
    if (Math.sqrt(abs2(traj[2]![0]![1]!)) - Math.sqrt(abs2(traj[0]![0]![1]!)) > 0.3 && traj.every((r) => Math.abs(purity(r) - 1) < 1e-12)) Cc = false;
    // D：合起来各半混合 |↑↑⟩、|↑↓⟩，第一个总是朝上
    const whole = mix([0.5, 0.5], [[[1, 0], [0, 0], [0, 0], [0, 0]], [[0, 0], [1, 0], [0, 0], [0, 0]]]);
    const part: M = [0, 1].map((i) => [0, 1].map((j) => add(whole[2 * i]![2 * j]!, whole[2 * i + 1]![2 * j + 1]!)));
    if (purity(whole) < 0.99 && Math.abs(purity(part) - 1) < 1e-12) D = true;
    // E：朝上、朝下各半
    if (purity(mix([0.5, 0.5], [up(0, 0), up(Math.PI, 0)])) < 1 - 1e-6) E = false;

    // ---------- p3 ----------
    const s = 1 / Math.sqrt(3);
    const psi: C[] = [[s, 0], [s, 0], [s, 0], [0, 0]];
    /** 第一个沿 (θ, φ) 读到朝上：剩下的第二个的矢量，长度平方。 */
    const first = (th: number, ph: number): number => {
      const n = up(th, ph);
      return [0, 1].reduce((sum, k) => sum + abs2(inner(n, [psi[k]!, psi[2 + k]!])), 0);
    };
    let best = { th: 0, ph: 0, p: -1 };
    for (let i = 0; i <= 360; i++) for (let j = 0; j < 360; j++) {
      const p = first((i * Math.PI) / 360, j * 2 * rad / 2);
      if (p > best.p) best = { th: (i * Math.PI) / 360, ph: j * rad, p };
    }
    for (let step = 0.01; step > 1e-10; step /= 2) {
      for (let again = true; again;) {
        again = false;
        for (const [dt, df] of [[step, 0], [-step, 0], [0, step], [0, -step]] as const) {
          const p = first(best.th + dt, best.ph + df);
          if (p > best.p) { best = { th: best.th + dt, ph: best.ph + df, p }; again = true; }
        }
      }
    }
    // 爬山在顶上只准到 1e-8 左右，用导数为零再收一次
    const slope = (th: number): number => first(th + 1e-3, 0) - first(th - 1e-3, 0);
    let [lo, hi] = [best.th - 0.1, best.th + 0.1];
    for (let k = 0; k < 100; k++) { const m = (lo + hi) / 2; if (slope(m) > 0) lo = m; else hi = m; }
    const angle = lo / rad;
    const top = first(lo, 0);
    check(Math.abs(best.th - lo) < 1e-5 && Math.abs(Math.sin(best.ph)) < 1e-5, 'p3：整个球面上的最大处就在 xz 平面里');

    // ---------- p4 ----------
    const x = Math.exp(-100 / 250);
    const h = Math.SQRT1_2;
    // 模型一：两级各留一个环境状态，两个环境状态的内积是 x；对环境求和
    const e1: C[] = [[1, 0], [0, 0]];
    const e2: C[] = [[x, 0], [Math.sqrt(1 - x * x), 0]];
    const both: C[] = [...e1.map((c) => [h * c[0], 0] as C), ...e2.map((c) => [h * c[0], 0] as C)];
    const rho: M = [0, 1].map((i) => [0, 1].map((j) => add(mul(both[2 * i]!, conj(both[2 * j]!)), mul(both[2 * i + 1]!, conj(both[2 * j + 1]!)))));
    const yes = [0, 1].reduce((sum, k) => sum + abs2(inner([[h, 0], [h, 0]], [both[k]!, both[2 + k]!])), 0);
    const pur = purity(rho);
    // 模型二：相位以每 μs 1/(2·250) 的机会翻一次
    let keep = 0;
    const N = 100000;
    for (let k = 0; k < N; k++) {
      let t = 0;
      let sign = 1;
      for (;;) { t -= 500 * Math.log(1 - uniform()); if (t > 100) break; sign = -sign; }
      if (sign === 1) keep++;
    }
    check(Math.abs(keep / N - yes) < 0.006, 'p4：相位随机翻转的模型一致');
    check(Math.abs(gap(mulM(rho, rho), mulM(dag(rho), rho))) < 1e-12 && Math.abs(mulM(rho, rho)[0]![0]![0] + mulM(rho, rho)[1]![1]![0] - pur) < 1e-12, 'p4：纯度就是 ρ² 的迹');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen([A, B, Cc, D, E]) },
      p3: { type: 'tuple', value: [angle, top] },
      p4: { type: 'tuple', value: [yes, pur] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
