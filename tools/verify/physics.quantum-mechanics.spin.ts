// 独立验算 physics.quantum-mechanics.spin 的 p1–p4（简单题、中等题）。
// 不套讲解里 cos²(α/2)、|n̂+⟩ 的式子：
// p1 把 S 的矩阵作指数，真的把 |↑⟩ 转过去，用二分找通过率正好 0.85 的转角；
// p2 逐项算：读数由 2×2 矩阵的特征多项式求，状态在一批系数上扫，分辨两个状态用赫尔斯特伦界（扫测量方向求最大成功率）；
// p3 在球面上先粗后细地找方向，使沿它朝上的概率最大，概率由三个比例拼出的密度矩阵算；
// p4 用小时间步一步步积分原子的轨迹（磁极里、磁极外两段），条数由 l=0 时 L_z 的 1×1 矩阵的级数数出来。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.spin.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type C = [number, number];
type V = [C, C];
type M = [[C, C], [C, C]];
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const conj = (a: C): C => [a[0], -a[1]];
const act = (m: M, v: V): V => [add(mul(m[0][0], v[0]), mul(m[0][1], v[1])), add(mul(m[1][0], v[0]), mul(m[1][1], v[1]))];
const dot = (a: V, b: V): C => add(mul(conj(a[0]), b[0]), mul(conj(a[1]), b[1]));
const scale = (c: C, v: V): V => [mul(c, v[0]), mul(c, v[1])];
const vadd = (a: V, b: V): V => [add(a[0], b[0]), add(a[1], b[1])];

/** n·S（以 ħ 为单位），由升降算符 S₊|↓⟩=|↑⟩、S₋|↑⟩=|↓⟩ 拼出。 */
const spin = (n: number[]): M => [
  [[n[2]! / 2, 0], [n[0]! / 2, -n[1]! / 2]],
  [[n[0]! / 2, n[1]! / 2], [-n[2]! / 2, 0]],
];
/** 本征值：解 λ² − (tr)λ + det = 0。 */
function eigen(m: M): number[] {
  const tr = m[0][0][0] + m[1][1][0];
  const det = mul(m[0][0], m[1][1])[0] - mul(m[0][1], m[1][0])[0];
  const r = Math.sqrt(Math.max(0, (tr * tr) / 4 - det));
  return [tr / 2 + r, tr / 2 - r];
}
/** 沿 n 读到 +ħ/2 的概率：投影 P = 1/2 + n·S，直接作用到状态上取长度的平方。 */
function up(n: number[], v: V): number {
  const w = vadd(scale([0.5, 0], v), act(spin(n), v));
  return dot(w, w)[0];
}
/** exp(−iβ n·S) v，用级数求和。 */
function rotate(n: number[], beta: number, v: V): V {
  let term = v;
  let sum = v;
  for (let k = 1; k < 60; k++) {
    term = scale([0, -beta / k], act(spin(n), term));
    sum = vadd(sum, term);
  }
  return sum;
}
const dir = (t: number, p: number): number[] => [Math.sin(t) * Math.cos(p), Math.sin(t) * Math.sin(p), Math.cos(t)];
const deg = 180 / Math.PI;
let seed = 37;
const rnd = (): number => {
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647;
};

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.spin',
  notes: {
    p1: '把 |↑⟩ 用矩阵指数真的转过去，通过率 0.85 对应 45.573°，取 45.6°。漏掉半角得 22.8°，cos α=0.85 得 31.8°，cos²α=0.85 同 22.8°，弧度 0.795 都判错。',
    p2: 'A：任何方向的读数都是 ±ħ/2，没有 0，错；B：S² 在每个状态里都是 3/4 ħ²，错；C：yz 平面里 (0,−0.96,−0.28) 方向读到 ħ/2 的概率是 1，对；D：|c₁|=|c₂| 的状态绕赤道有一整圈，相位取 45° 就不在四个里，错；E：扫遍测量方向，成功率最大是 ½+½ sin(α/2)，只有 α=180° 才到 1，对。',
    p3: '球面上搜索，朝上概率最大（等于 1）的方向是 θ=36.870°、φ=53.130°，即 36.9、53.1。两个角颠倒、φ 用 arctan(0.36/0.48) 得 36.9 都判错；把比例当分量（0.68、0.74、0.90）得 48.2°、47.4°，判错。',
    p4: '（1）l=0 只有一级，1 条。（2）逐步积分得 5.355 mm。只算磁极里那一段 1.24、漏掉乘 2 得 2.68、漏掉磁极里的偏开 4.12，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const upState: V = [[1, 0], [0, 0]];
    let angle = 0;
    for (const ax of [[1, 0, 0], [0, 1, 0], [0.6, 0.8, 0]]) {
      let [lo, hi] = [0, Math.PI];
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (up([0, 0, 1], rotate(ax, mid, upState)) > 0.85) lo = mid;
        else hi = mid;
      }
      if (angle) check(Math.abs(angle - lo * deg) < 1e-9, 'p1：绕水平面里哪根轴歪都一样');
      angle = lo * deg;
    }

    // ---------- p2 ----------
    let a = false;
    let b = false;
    for (let t = 0; t < 300; t++) {
      const n = dir(Math.acos(2 * rnd() - 1), 2 * Math.PI * rnd());
      if (eigen(spin(n)).some((e) => Math.abs(e) < 1e-6)) a = true;
    }
    const plus: V = [[Math.SQRT1_2, 0], [Math.SQRT1_2, 0]];
    const s2 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].reduce((s, n) => s + dot(plus, act(spin(n), act(spin(n), plus)))[0], 0);
    if (Math.abs(s2) < 1e-9) b = true;
    const psi: V = [[0.6, 0], [0, -0.8]];
    let c = false;
    for (let k = 0; k < 360000; k++) {
      const w = (2 * Math.PI * k) / 360000;
      if (up([0, Math.sin(w), Math.cos(w)], psi) > 1 - 1e-9) c = true;
    }
    // D：找一个各占一半、却不是四个里任何一个的状态
    const half: V = [[Math.SQRT1_2, 0], [0.5, 0.5]];
    const four = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0]];
    const d = !(Math.abs(up([0, 0, 1], half) - 0.5) < 1e-12 && four.every((n) => up(n, half) < 1 - 1e-6));
    // E：两个状态夹角 α（以先验各半），扫测量方向求最大成功率
    let e = true;
    for (let deg1 = 10; deg1 <= 180; deg1 += 10) {
      const v1 = rotate([0, 1, 0], 0, upState);
      const v2 = rotate([0, 1, 0], deg1 / deg, upState);
      let best = 0;
      for (let i = 0; i <= 180; i++)
        for (let j = 0; j < 72; j++) {
          const n = dir(i / deg, (j * 5) / deg);
          best = Math.max(best, (up(n, v1) + 1 - up(n, v2)) / 2);
        }
      if (deg1 < 180 ? best > 1 - 1e-4 : best < 1 - 1e-9) e = false;
    }

    // ---------- p3 ----------
    const [px, py, pz] = [0.68, 0.74, 0.9];
    // 密度矩阵的三个平均：2p−1；沿 n 朝上的概率是 n 的线性函数，逐格缩小地找最大
    const prob = (t: number, p: number): number => {
      const n = dir(t, p);
      return 0.5 + 0.5 * (n[0]! * (2 * px - 1) + n[1]! * (2 * py - 1) + n[2]! * (2 * pz - 1));
    };
    let [bt, bp, w] = [Math.PI / 2, Math.PI, Math.PI / 2];
    for (let it = 0; it < 60; it++) {
      let best = -1;
      let [nt, np] = [bt, bp];
      for (let i = -10; i <= 10; i++)
        for (let j = -20; j <= 20; j++) {
          const [t, p] = [bt + (i * w) / 10, bp + (j * w) / 10];
          if (t < 0 || t > Math.PI) continue;
          const q = prob(t, p);
          if (q > best) [best, nt, np] = [q, t, p];
        }
      [bt, bp, w] = [nt, np, w * 0.6];
    }
    check(Math.abs(prob(bt, bp) - 1) < 1e-9, 'p3：这个方向朝上的概率是 1');

    // ---------- p4 ----------
    const [mu, G, m, v] = [9.27e-24, 1200, 1.674e-27, 2200];
    const fly = (sign: number): number => {
      const N = 200000;
      const dt = 0.08 / v / N;
      let [x, z, vz] = [0, 0, 0];
      for (let i = 0; i < N; i++) {
        const acc = x + (v * dt) / 2 < 0.03 ? (sign * mu * G) / m : 0;
        z += vz * dt + (acc * dt * dt) / 2;
        vz += acc * dt;
        x += v * dt;
      }
      return z;
    };
    const levels = (l: number): number => {
      let k = 0;
      for (let q = -l; q <= l; q++) k++;
      return k;
    };
    const sep = (fly(1) - fly(-1)) * 1000;

    return {
      p1: { type: 'number', value: angle },
      p2: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p3: { type: 'tuple', value: [bt * deg, bp * deg] },
      p4: { type: 'tuple', value: [levels(0), sep] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
