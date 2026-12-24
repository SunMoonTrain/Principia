// 独立验算 physics.special-relativity.four-vectors 的 p1–p4（简单题、中等题）。
// 内积用两条路：一是按度规 η = diag(1, −1, −1, −1) 逐项相乘；二是不写度规，用「时间分量² − 空间部分的几何长度²」
// 和极化恒等式（dotByPolarization），再把两个矢量一起做几次任意方向的推进，核对内积不变。
// 两个惯性系的相对速率另用「让矩阵把某个运动的东西变成静止」反过来搜。
// 单独运行：npx tsx tools/verify/physics.special-relativity.four-vectors.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, dot4, dotByPolarization, type Four } from './physics.special-relativity._relativity.ts';

const boosts: [number, [number, number, number]][] = [
  [0.7, [1, 0, 0]],
  [1.3, [0.3, -1, 0.5]],
  [-0.4, [0, 0.2, 1]],
];

/** 贝里格伦的一组式子，作用在 (r, p, q) 上；第四个分量不变。 */
const berggren = ([r, p, q, z]: Four): Four => [3 * r + 2 * p - 2 * q, 2 * r + p - 2 * q, 2 * r + 2 * p - q, z];

const add = (P: Four, Q: Four): Four => P.map((v, i) => v + Q[i]) as Four;

export const verification: Verification = {
  lesson: 'physics.special-relativity.four-vectors',
  notes: {
    p1: '讲稿里的 W 取 0.6c：按度规逐项相乘，另用极化恒等式，方向换几个，都是 0.28；静止时是 1；根号挪到分母上，各种速率下都是 1。',
    p2: '给每个选项的假设在整数格点上（时间分量 1 到 5，空间分量 −5 到 5）穷举两段的四维矢量，用度规和极化恒等式两种办法分类，看结论是不是都成立（D）、有没有这样的例子（E），A、B、C 由反例否定；D 再随机取 20000 组实数核对。',
    p3: '把 (1, 0, 0, 0) 代进三个式子，空间部分除以时间部分；另反过来搜：在原来的惯性系里以怎样的速度运动的东西，变过去是静止的，它的速率就是两个惯性系的相对速率；和 √8/3 核对。又核对三个式子保持内积、(5, 3, 4) 变成 (13, 5, 12)、(25, 7, 24)。',
    p4: 'A·B = 2k − 3 = 0 解出 k；另对 k 二分求零点；再算 B·B < 0，是类空的。',
  },
  compute() {
    // p1
    const W = (u: number, n: [number, number, number]): Four => {
      const len = Math.hypot(...n);
      return [Math.sqrt(1 - u * u), (u * n[0]) / len, (u * n[1]) / len, (u * n[2]) / len];
    };
    const p1 = agree(dotByPolarization(W(0.6, [1, 0, 0]), W(0.6, [1, 0, 0])), 1 - 2 * 0.36, 'p1');
    for (const [, n] of boosts) agree(dot4(W(0.6, n), W(0.6, n)), p1, 'p1 换方向');
    check(dot4(W(0, [1, 0, 0]), W(0, [1, 0, 0])) === 1, 'p1 静止时是 1');
    for (const u of [0.1, 0.6, 0.95]) {
      const k = 1 / Math.sqrt(1 - u * u);
      const V: Four = [k, 0.6 * u * k, 0.8 * u * k, 0];
      agree(dot4(V, V), 1, 'p1 根号在分母上');
    }

    // p2
    const kind = (V: Four): number => {
      const a = dot4(V, V);
      check(Math.abs(a - dotByPolarization(V, V)) < 1e-9 * (1 + Math.abs(a)), 'p2 两种办法算内积');
      return Math.abs(a) < 1e-9 ? 0 : Math.sign(a);
    };
    const byKind = new Map<number, Four[]>([[1, []], [0, []], [-1, []]]);
    for (let t = 1; t <= 5; t++) for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) byKind.get(kind([t, x, y, 0]))!.push([t, x, y, 0]);
    const pick = (k: number): Four[] => byKind.get(k)!.filter((_, i) => i % 2 === 0 || k !== -1);
    const sums = (k1: number, k2: number): Set<number> => {
      const out = new Set<number>();
      for (const P of pick(k1)) for (const Q of pick(k2)) out.add(kind(add(P, Q)));
      return out;
    };
    const only = (s: Set<number>, k: number): boolean => s.size === 1 && s.has(k);
    const A2 = only(sums(-1, -1), -1);
    const B2 = only(sums(0, 0), 0);
    const C2 = only(sums(1, -1), -1);
    const D2 = only(sums(1, 0), 1);
    const E2 = sums(-1, -1).has(0);
    for (let i = 1; i <= 20000; i++) {
      const r = (k: number): number => (Math.abs(Math.sin(i * k) * 43758.5453) % 1);
      const t = 0.1 + r(1.1);
      const s1 = t * r(2.3) * 0.999;
      const w = 0.1 + r(3.7);
      const [a1, a2] = [6.283 * r(4.1), 6.283 * r(5.9)];
      const S = add([t, s1 * Math.cos(a1), s1 * Math.sin(a1), 0], [w, w * Math.cos(a2), w * Math.sin(a2), 0]);
      check(dot4(S, S) > 0, 'p2 D 随机核对');
    }
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const still = berggren([1, 0, 0, 0]);
    // 反过来：原来的惯性系里速度 (u cosφ, u sinφ) 的东西，变过去空间分量全为零。两个式子 2 + p − 2q = 0、2 + 2p − q = 0，先定 q 再对 p 二分
    const px = bisect((p) => berggren([1, p, (2 + p) / 2, 0])[2], -1, 1);
    const speedBack = Math.hypot(px, (2 + px) / 2);
    const p3 = agree(Math.hypot(still[1], still[2]) / still[0], Math.sqrt(8) / 3, 'p3');
    agree(speedBack, p3, 'p3 反过来搜');
    const X: Four = [1.7, -0.4, 2.2, 0.9];
    const Y: Four = [0.3, 1.1, -0.6, 2.5];
    agree(dot4(berggren(X), berggren(Y)), dot4(X, Y), 'p3 保持内积');
    const once = berggren([5, 3, 4, 0]);
    check(once.join() === '13,5,12,0' && berggren(once).join() === '25,7,24,0', 'p3 题面的例子');

    // p4
    const A4: Four = [2, 1, 0, 0];
    const k = bisect((kk) => dot4(A4, [kk, 3, 1, 0]), -10, 10);
    const p4 = agree(k, 3 / 2, 'p4');
    check(dot4([p4, 3, 1, 0], [p4, 3, 1, 0]) < 0, 'p4：B 是类空的');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
