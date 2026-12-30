// 独立验算 physics.quantum-information.phase-estimation 的 p1–p4（简单题、中等题）。
// 只按题干算（npm run statements 导出的题面），算完后由 runVerification 读标准答案比对。
// 办法：不套讲解的读数公式和钟的说法。p1 直接在能量上扫，p2、p4 存全部系数逐步做，p3 在细网格上逐点试。
// 单独运行：npx tsx tools/verify/physics.quantum-information.phase-estimation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.electromagnetism._es.ts';

const TAU = 2 * Math.PI;
const mod1 = (x: number): number => x - Math.floor(x);
/** 绕着圈量的距离，单位是圈。 */
const ring = (a: number, b: number): number => {
  const d = mod1(a - b);
  return Math.min(d, 1 - d);
};

/** 一列复数系数，实部、虚部分开存。 */
interface Wave {
  re: Float64Array;
  im: Float64Array;
}
const wave = (n: number, f: (x: number) => readonly [number, number]): Wave => {
  const w: Wave = { re: new Float64Array(n), im: new Float64Array(n) };
  let sum = 0;
  for (let x = 0; x < n; x++) {
    const [a, b] = f(x);
    w.re[x] = a;
    w.im[x] = b;
    sum += a * a + b * b;
  }
  const s = 1 / Math.sqrt(sum);
  for (let x = 0; x < n; x++) {
    w.re[x] = (w.re[x] as number) * s;
    w.im[x] = (w.im[x] as number) * s;
  }
  return w;
};
/** 照定义逐项相加的变换，sign 取 1 是正着做，取 -1 是倒着做。 */
function transform(w: Wave, sign: 1 | -1): Wave {
  const n = w.re.length;
  const cos = Float64Array.from({ length: n }, (_, j) => Math.cos((TAU * j) / n));
  const sin = Float64Array.from({ length: n }, (_, j) => sign * Math.sin((TAU * j) / n));
  const out: Wave = { re: new Float64Array(n), im: new Float64Array(n) };
  for (let y = 0; y < n; y++) {
    let a = 0;
    let b = 0;
    for (let x = 0; x < n; x++) {
      const j = (x * y) % n;
      const c = cos[j] as number;
      const s = sin[j] as number;
      const p = w.re[x] as number;
      const q = w.im[x] as number;
      a += p * c - q * s;
      b += p * s + q * c;
    }
    out.re[y] = a / Math.sqrt(n);
    out.im[y] = b / Math.sqrt(n);
  }
  return out;
}
const chances = (w: Wave): number[] => Array.from(w.re, (a, i) => a * a + (w.im[i] as number) ** 2);
/** 两种读数的分布重叠多少：0 是一次就分得清，大于 0 就有时分不清。 */
const overlap = (p: readonly number[], q: readonly number[]): number => p.reduce((t, x, i) => t + Math.min(x, q[i] as number), 0);
const tone = (n: number, k: number, x: number): readonly [number, number] => [Math.cos((TAU * ((k * x) % n)) / n), Math.sin((TAU * ((k * x) % n)) / n)];

export const verification: Verification = {
  lesson: 'physics.quantum-information.phase-estimation',
  notes: {
    p1: '（1）20 位照二进制换成整数除以 2^20，在 (-2π, 0) 里逐点扫 e^{-iE}，找和 e^{2πiφ} 对得上的 E，只有一个。（2）拿找到的 E 走 4 步长的时间，去掉整圈。（3）两个放出的能量相减，除以一格。',
    p2: 'B：8192 个系数照定义逐项变换，k 取 0、1、4095、5000、8191，读到 k 的机会都是 1；另在 64 个编号上把 k 全试。A、C、D、E 在 64 个编号上各举一对要分清的情形，算两种读数分布的重叠：A 两段频谱不同的录音，C 三七开和七三开，D 挪 0 格和挪 9 格（两个读数的联合分布一模一样），E 测过以后倒着变换，和原来的波形比内积。',
    p3: '一圈分成 6400 格，逐点看四只表的读数说不说得通（取格子的中点，避开端点），连成段取中点。丢一只的四种情形全做，只有一种剩两段。另把真值在（1）那一段里走一遍，确认四只表的读数都差得不超过 1/8 圈。',
    p4: '控制线两种、下面两种本征态，四个系数逐步做：备 |+>、受控的 U 做 2^(k-1) 次、照已读的位往回拨、H、测。读完一位以后，或者留着剩下的状态，或者换一份新的。四种读数的机会全列出，核对加起来是 1。',
  },
  compute() {
    // ---------- p1 ----------
    const digits = '01001011101011100000';
    check(digits.length === 20, 'p1：二十位');
    const phi = Number.parseInt(digits, 2) / 2 ** 20;
    check(Math.abs(phi - 0.295624) < 5e-7, 'p1：题面的十进制小数');
    const found: number[] = [];
    const steps = 2 ** 20;
    for (let i = 1; i < steps; i++) {
      const e = (-TAU * i) / steps;
      if (Math.hypot(Math.cos(-e) - Math.cos(TAU * phi), Math.sin(-e) - Math.sin(TAU * phi)) < 1e-7) found.push(e);
    }
    check(found.length === 1, 'p1（1）：这一圈里只有一个能量');
    const energy = found[0] as number;
    const four = mod1((-energy * 4) / TAU);
    const grid = (0.20399 - 0.17448) / (TAU / 2 ** 20) / 1000;

    // ---------- p2 ----------
    for (const k of [0, 1, 4095, 5000, 8191]) agree(chances(transform(wave(8192, (x) => tone(8192, k, x)), -1))[k] as number, 1, `p2 B：k = ${k}`, 1e-9);
    const n = 64;
    const good: boolean[] = [];
    // A：两段频谱不同的录音，一次读数分不分得清
    const tape = (a: number): Wave => wave(n, (x) => [Math.cos((TAU * 3 * x) / n) + a * Math.cos((TAU * 7 * x) / n), 0]);
    good.push(overlap(chances(transform(tape(1), 1)), chances(transform(tape(0.3), 1))) < 1e-9);
    good.push(Array.from({ length: n }, (_, k) => chances(transform(wave(n, (x) => tone(n, k, x)), -1))[k] as number).every((p) => p > 1 - 1e-9));
    // C：两个频率，三七开和七三开
    const mix = (p: number): Wave =>
      wave(n, (x) => {
        const [a, b] = tone(n, 5, x);
        const [c, d] = tone(n, 20, x);
        return [Math.sqrt(p) * a + Math.sqrt(1 - p) * c, Math.sqrt(p) * b + Math.sqrt(1 - p) * d];
      });
    good.push(overlap(chances(transform(mix(0.3), -1)), chances(transform(mix(0.7), -1))) < 1e-9);
    // D：同一段波形挪几格，读数的分布不变；两次测量互不相干，联合分布就是乘积
    const shape = (x: number): number => Math.exp(-(((x % n) - 20) ** 2) / 30) + 0.4 * Math.cos(x % n) ** 3;
    const moved = (m: number): number[] => chances(transform(wave(n, (x) => [shape((x - m + n) % n), 0]), 1));
    moved(9).forEach((p, y) => agree(p, moved(0)[y] as number, 'p2 D：挪过以后每个读数的机会不变', 1e-9));
    good.push(false);
    // E：读到 y 以后只剩一个编号，倒着变换回去的状态和原来的波形比
    const before = wave(n, (x) => [shape(x), 0]);
    const after = Array.from({ length: n }, (_, y) => transform(wave(n, (x) => [x === y ? 1 : 0, 0]), -1));
    const same = after.map((w) => (w.re.reduce((t, a, x) => t + a * (before.re[x] as number), 0)) ** 2 + (w.im.reduce((t, a, x) => t + a * (before.re[x] as number), 0)) ** 2);
    good.push(Math.max(...same) > 1 - 1e-9);
    check(good.filter(Boolean).length === 1, 'p2：恰好一件办得成');
    check((13 * 14) / 2 === 91, 'p2：题面的 91 个门');

    // ---------- p3 ----------
    const dials = [5 / 8, 3 / 8, 5 / 8, 2 / 8];
    const cells = 6400;
    const pieces = (kept: readonly number[]): number[] => {
      const ok = Array.from({ length: cells }, (_, i) => kept.every((d) => ring(((i + 0.5) / cells) * 2 ** d, dials[d] as number) <= 1 / 8));
      const mids: number[] = [];
      for (let i = 0; i < cells; i++) {
        if (!ok[i] || ok[(i + cells - 1) % cells]) continue;
        let j = i;
        while (ok[(j + 1) % cells]) j++;
        mids.push(mod1((i + j + 1) / 2 / cells));
        agree((j - i + 1) / cells <= 1 / 4 ? 1 : 0, 1, 'p3：段长不超过四分之一圈');
      }
      return mids;
    };
    const all = pieces([0, 1, 2, 3]);
    check(all.length === 1, 'p3（1）：四只合起来只剩一段');
    const centre = all[0] as number;
    for (let t = -1; t <= 1; t += 0.25) check(dials.every((r, d) => ring((centre + t / 64) * 2 ** d, r) <= 1 / 8 + 1e-9), 'p3（1）：正负 1/64 圈以内都说得通');
    const lost = [0, 1, 2, 3].map((gone) => pieces([0, 1, 2, 3].filter((d) => d !== gone)));
    const two = lost.map((m, i) => (m.length === 2 ? i + 1 : 0)).filter((i) => i > 0);
    check(two.length === 1 && lost.every((m) => m.length <= 2), 'p3（2）：只有丢一只会剩两段');
    const which = two[0] as number;
    const other = (lost[which - 1] as number[]).filter((m) => ring(m, centre) > 0.01);
    check(other.length === 1, 'p3（3）：另一段只有一个');

    // ---------- p4 ----------
    const phases = [1 / 4, 1 / 2];
    /** 下面两个系数是 c，走 power 步、往回拨 back 圈、H、测：给出两种读数的机会和剩下的系数。 */
    const ask = (c: readonly (readonly [number, number])[], power: number, back: number): { p: number; left: [number, number][] }[] =>
      [1, -1].map((sign) => {
        const left = c.map(([a, b], j): [number, number] => {
          const turn = TAU * ((phases[j] as number) * power - back);
          const u = (1 + sign * Math.cos(turn)) / 2;
          const v = (sign * Math.sin(turn)) / 2;
          return [a * u - b * v, a * v + b * u];
        });
        const p = left.reduce((t, [a, b]) => t + a * a + b * b, 0);
        return { p, left: left.map(([a, b]): [number, number] => (p > 1e-15 ? [a / Math.sqrt(p), b / Math.sqrt(p)] : [0, 0])) };
      });
    const fresh: [number, number][] = [
      [Math.SQRT1_2, 0],
      [Math.SQRT1_2, 0],
    ];
    /** 键是头一位乘 2 加末位。 */
    const table = (renew: boolean): number[] => {
      const out = [0, 0, 0, 0];
      ask(fresh, 2, 0).forEach((last, bit2) => {
        ask(renew ? fresh : last.left, 1, bit2 / 4).forEach((first, bit1) => {
          out[2 * bit1 + bit2] = (out[2 * bit1 + bit2] as number) + last.p * first.p;
        });
      });
      agree(out.reduce((t, x) => t + x, 0), 1, 'p4：机会加起来是 1');
      return out;
    };
    const kept = table(false) as [number, number, number, number];
    const renewed = table(true) as [number, number, number, number];
    agree(kept[1], 0.5, 'p4：不丢时读到 0.01');
    agree(kept[2], 0.5, 'p4：不丢时读到 0.10');

    return {
      p1: { type: 'tuple', value: [energy, four, grid] },
      p2: { type: 'choice', value: [good.indexOf(true) + 1] },
      p3: { type: 'tuple', value: [centre, which, other[0] as number] },
      p4: { type: 'tuple', value: [Math.round((kept[0] + kept[3]) * 1e12) / 1e12, renewed[1], renewed[0] + renewed[3]] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
