// 独立验算 physics.quantum-information.quantum-circuits 的 p1–p4（简单题、中等题）。
// 只按题干算（npm run statements 导出的题面），算完后由 runVerification 读标准答案比对。
// 办法：写一个小的状态矢量模拟器，把每条线路逐门乘出来，机会一律取振幅模的平方，不套讲解的公式。
// 单独运行：npx tsx tools/verify/physics.quantum-information.quantum-circuits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.electromagnetism._es.ts';

interface C {
  re: number;
  im: number;
}
type Gate = [C, C, C, C]; // 2×2，按行
type State = C[];

const c = (re: number, im = 0): C => ({ re, im });
const mul = (a: C, b: C): C => c(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const plus = (a: C, b: C): C => c(a.re + b.re, a.im + b.im);
const abs2 = (a: C): number => a.re * a.re + a.im * a.im;

const h = Math.SQRT1_2;
const X: Gate = [c(0), c(1), c(1), c(0)];
const Z: Gate = [c(1), c(0), c(0), c(-1)];
const H: Gate = [c(h), c(h), c(h), c(-h)];

/** 第 q 根线（0 是最上面的，对应编号里最高的一位）在编号 i 里的那一位。 */
const bitOf = (i: number, q: number, n: number): number => (i >> (n - 1 - q)) & 1;
const wires = (s: State): number => Math.round(Math.log2(s.length));

function apply(g: Gate, q: number, s: State): State {
  const n = wires(s);
  const mask = 1 << (n - 1 - q);
  return s.map((_, i) => {
    const row = bitOf(i, q, n);
    return plus(mul(g[2 * row] as C, s[i & ~mask] as C), mul(g[2 * row + 1] as C, s[i | mask] as C));
  });
}
function cnot(control: number, target: number, s: State): State {
  const n = wires(s);
  return s.map((_, i) => s[bitOf(i, control, n) === 1 ? i ^ (1 << (n - 1 - target)) : i] as C);
}
const tensor = (a: State, b: State): State => a.flatMap((x) => b.map((y) => mul(x, y)));
const overlap2 = (a: State, b: State): number => abs2(a.reduce((t, x, i) => plus(t, mul(c(x.re, -x.im), b[i] as C)), c(0)));
/** 第 q 根线量出 v 的机会，和量完以后（归一化）的状态。 */
function measure(s: State, q: number, v: number): { p: number; after: State } {
  const n = wires(s);
  const kept = s.map((x, i) => (bitOf(i, q, n) === v ? x : c(0)));
  const p = kept.reduce((t, x) => t + abs2(x), 0);
  return { p, after: p > 1e-15 ? kept.map((x) => c(x.re / Math.sqrt(p), x.im / Math.sqrt(p))) : kept };
}

const zero: State = [c(1), c(0)];
const one: State = [c(0), c(1)];

/** mulberry32，结果可复现。 */
function makeRand(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const verification: Verification = {
  lesson: 'physics.quantum-information.quantum-circuits',
  notes: {
    p1: '从 Ψ⁺ 出发把每个字的动作乘上去，和 Φ⁻、Ψ⁺、Ψ⁻ 逐个求内积，只有一个的模方是 1，读出 0、1、2；动作放在第一个或第二个光子上读数都一样。连成三进制数得 02210₃ = 75（K）、02212₃ = 77（M）、20122₃ = 179；另由编号倒着写成三进制，逐个试三样动作，翻回动作表。没有纠缠时，n 个量子比特猜中 24 位消息的机会至多 2ⁿ/2²⁴，逐个试 n，头一个许可 1 的是 24。',
    p2: '状态矢量逐门乘：H、皮卡德的动作、H，再看正面的机会。X 得 1，Z 得 0，H 得 1/2，先 X 后 Z 得 0；偷偷掷骰子是 X 和不动各一半，两支都得 1。另把动作写成布洛赫球的转动再算一遍，机会一致。选 A、E。',
    p3: '好炸弹在两台门之间量一次下路：走下路就炸，没炸状态落到上路，再过第二台。（1）逐支相乘 0.25；（2）认出 /（认出 + 炸）= 1/3；（3）R 和 R 倒着做，0.09/0.19 = 0.47368。另核坏炸弹决不从下路出来；（2）（3）按「重做到炸或认出为止」各模拟 40 万颗。',
    p4: '三根线的传态线路全算：四种读数都列，乙照错的电话改，再求和原状态重合的机会，六种状态平均。m₁ 当 0 得 2/3，两位都当 0 得 1/2，m₂ 次次听反得 1/3；m₁ 以机会 p 听反时平均是 p 的一次函数，由两头的值解出 0.80 对应 p = 0.3，并代回核对。另一种办法：听错剩下的门是球上绕轴转半圈，由六个轴端的方向余弦直接平均，四个数一致；m₂ 听反而乙知道、反过来用时是 1；少听 m₁ 和沿 z 轴量一次再补造一样。',
  },
  compute() {
    const rand = makeRand(20261231);

    // ---------- p1 ----------
    const [ket00, ket01, ket10, ket11] = [0, 1, 2, 3].map((k) => [0, 1, 2, 3].map((i) => c(i === k ? 1 : 0))) as [State, State, State, State];
    const mix = (a: State, b: State, sign: number): State => a.map((x, i) => c(h * (x.re + sign * (b[i] as C).re)));
    const psiPlus = mix(ket01, ket10, 1);
    const symbols = [mix(ket00, ket11, -1), psiPlus, mix(ket01, ket10, -1)]; // 0、1、2
    const actions: Record<string, Gate[]> = { XZ: [X, Z], Z: [Z], I: [] };
    const read = (name: string): number => {
      const got = [0, 1].map((q) => {
        const s = (actions[name] as Gate[]).reduce((t, g) => apply(g, q, t), psiPlus);
        const hits = symbols.flatMap((b, k) => (Math.abs(overlap2(b, s) - 1) < 1e-12 ? [k] : []));
        check(hits.length === 1, `p1：${name} 恰好对上一种贝尔态`);
        return hits[0] as number;
      });
      check(got[0] === got[1], 'p1：碰哪一个光子都一样');
      return got[0] as number;
    };
    const decode = (word: string[]): number => word.reduce((t, a) => 3 * t + read(a), 0);
    const first = decode(['XZ', 'Z', 'Z', 'I', 'XZ']);
    const middle = decode(['XZ', 'Z', 'Z', 'I', 'Z']);
    const last = decode(['Z', 'XZ', 'I', 'Z', 'Z']);
    check(String.fromCharCode(first, middle) === 'KM', 'p1：前两个字符是 KM');
    const back = (code: number): string => code.toString(3).padStart(5, '0').split('').map((d) => Object.keys(actions).find((a) => read(a) === Number(d))).join(' ');
    check(back(75) === 'XZ Z Z I XZ' && back(77) === 'XZ Z Z I Z' && back(179) === 'Z XZ I Z Z', 'p1：由编号倒着写回动作表');
    const bits = 3 * 8;
    let photons = 0;
    while (2 ** photons / 2 ** bits < 1) photons++; // 猜中的上限 d/N
    check(photons > 15, 'p1：没有纠缠时 15 个不够');

    // ---------- p2 ----------
    const heads = (moves: Gate[]): number => abs2([H, ...moves, H].reduce((s, g) => apply(g, 0, s), zero)[0] as C);
    const qWins = [heads([X]), heads([Z]), heads([H]), heads([X, Z]), (heads([X]) + heads([])) / 2];
    check(Math.abs((qWins[1] as number) - 0) < 1e-12, 'p2：Z 让皮卡德次次赢');
    check(Math.abs((qWins[2] as number) - 0.5) < 1e-12, 'p2：H 一半一半');
    check(Math.abs(qWins[3] as number) < 1e-12, 'p2：先 X 后 Z 也让皮卡德次次赢');
    // 另一种办法：球上的转动。X、Z 绕 x、z 轴转半圈，H 绕两轴正中间转半圈。
    type V3 = [number, number, number];
    const turnX = ([x, y, z]: V3): V3 => [x, -y, -z];
    const turnZ = ([x, y, z]: V3): V3 => [-x, -y, z];
    const turnH = ([x, y, z]: V3): V3 => [z, -y, x];
    const onBall = (moves: ((v: V3) => V3)[]): number => (1 + [turnH, ...moves, turnH].reduce((v, g) => g(v), [0, 0, 1] as V3)[2]) / 2;
    [onBall([turnX]), onBall([turnZ]), onBall([turnH]), onBall([turnX, turnZ]), (onBall([turnX]) + onBall([])) / 2].forEach((w, k) => agree(w, qWins[k] as number, 'p2：球上转动'));
    const p2 = chosen(qWins.map((w) => w > 1 - 1e-12));

    // ---------- p3 ----------
    const run = (g1: Gate, g2: Gate): { boom: number; found: number; up: number } => {
      const mid = apply(g1, 0, zero);
      check(abs2(apply(g2, 0, mid)[1] as C) < 1e-12, 'p3：坏炸弹决不从下路出来');
      const boom = measure(mid, 0, 1).p;
      const live = measure(mid, 0, 0);
      const out = apply(g2, 0, live.after);
      return { boom, found: live.p * abs2(out[1] as C), up: live.p * abs2(out[0] as C) };
    };
    const [sn, cs] = [Math.sqrt(0.1), Math.sqrt(0.9)];
    const R: Gate = [c(cs), c(-sn), c(sn), c(cs)];
    const Rinv: Gate = [c(cs), c(sn), c(-sn), c(cs)];
    const [a, b] = [run(H, H), run(R, Rinv)];
    const share = [a, b].map((r) => r.found / (r.found + r.boom)) as [number, number];
    [a, b].forEach((r, k) => {
      agree(r.boom + r.found + r.up, 1, 'p3：三种结局加起来是 1');
      let found = 0;
      const N = 400_000;
      for (let i = 0; i < N; i++) {
        for (;;) {
          const u = rand();
          if (u < r.boom) break;
          if (u < r.boom + r.found) {
            found++;
            break;
          }
        }
      }
      agree(found / N, share[k] as number, 'p3 模拟', 1e-2);
    });

    // ---------- p4 ----------
    const six: State[] = [zero, one, [c(h), c(h)], [c(h), c(-h)], [c(h), c(0, h)], [c(h), c(0, -h)]];
    const bell = mix(ket00, ket11, 1);
    /** 平均像几成：hear 把真的两位换成乙听到的两位。 */
    const fidelity = (hear: (m1: number, m2: number) => [number, number] | null): number => {
      let sum = 0;
      for (const psi of six) {
        const s = apply(H, 0, cnot(0, 1, tensor(psi, bell)));
        for (const m1 of [0, 1]) {
          for (const m2 of [0, 1]) {
            const r1 = measure(s, 0, m1);
            const r2 = measure(r1.after, 1, m2);
            const base = 4 * m1 + 2 * m2;
            let mine: State = [r2.after[base] as C, r2.after[base + 1] as C];
            const heard = hear(m1, m2);
            if (heard && heard[1] === 1) mine = apply(X, 0, mine);
            if (heard && heard[0] === 1) mine = apply(Z, 0, mine);
            sum += (r1.p * r2.p * overlap2(psi, mine)) / 6;
          }
        }
      }
      return sum;
    };
    agree(fidelity((m1, m2) => [m1, m2]), 1, 'p4：电话没毛病时分毫不差');
    const neither = fidelity(() => [0, 0]);
    agree(fidelity(() => null), neither, 'p4：两位都当 0，等于什么也不做');
    const noM1 = fidelity((_m1, m2) => [0, m2]);
    const badM2 = fidelity((m1, m2) => [m1, 1 - m2]);
    const badM1 = fidelity((m1, m2) => [1 - m1, m2]);
    const flip = (1 - 0.8) / (1 - badM1);
    agree((1 - flip) * 1 + flip * badM1, 0.8, 'p4（4）代回');
    agree(fidelity((m1, m2) => { const heard = 1 - m2; return [m1, 1 - heard]; }), 1, 'p4：知道它次次听反，反过来用，没有损失');
    // 另一种办法：剩下的门绕第 k 根轴转半圈，轴上两个状态不动，另外四个到正对面。
    const axes = [0, 1, 2];
    const left = (k: number | null): number => axes.reduce((t, a) => t + (1 + (k === null || a === k ? 1 : -1)) / 2, 0) / 3;
    agree((left(null) + left(2)) / 2, noM1, 'p4（1）球上');
    agree((left(null) + left(0) + left(1) + left(2)) / 4, neither, 'p4（2）球上');
    agree(left(0), badM2, 'p4（3）球上');
    agree(0.7 * left(null) + 0.3 * left(2), 0.8, 'p4（4）球上');
    const cheat = six.reduce((t, psi) => t + overlap2(zero, psi) ** 2 + overlap2(one, psi) ** 2, 0) / 6;
    agree(cheat, noM1, 'p4：少听 m₁ 和沿 z 轴量一次再补造一样');

    const p3 = [a.found, share[0], share[1]];
    const p4 = [noM1, neither, badM2, flip];
    for (const x of [...p3, ...p4]) check(Math.abs(Number(x.toFixed(3)) - x) <= 0.0005, 'p3、p4：取三位小数不会判错');
    return {
      p1: { type: 'tuple', value: [first, middle, last, photons] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
