// 独立验算 physics.quantum-information.phase-kickback 的 p1–p4（简单题、中等题）。
// 只按题干算（npm run statements 导出的题面），算完后由 runVerification 读标准答案比对。
// 办法：线路题写一个小的状态矢量模拟器逐门乘；计数题在小的位数上穷举，29 位的直接数或造出反例。
// 单独运行：npx tsx tools/verify/physics.quantum-information.phase-kickback.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.electromagnetism._es.ts';

type State = number[]; // 这几道题里振幅都是实数

const h = Math.SQRT1_2;
const zero: State = [1, 0];
const one: State = [0, 1];
const plus: State = [h, h];
const minus: State = [h, -h];

const wires = (s: State): number => Math.round(Math.log2(s.length));
/** 第 q 根线（0 是最上面的，对应编号里最高的一位）在编号 i 里的那一位。 */
const bitOf = (i: number, q: number, n: number): number => (i >> (n - 1 - q)) & 1;
const tensor = (a: State, b: State): State => a.flatMap((x) => b.map((y) => x * y));

function hadamard(q: number, s: State): State {
  const n = wires(s);
  const mask = 1 << (n - 1 - q);
  return s.map((_, i) => h * ((s[i & ~mask] as number) + (bitOf(i, q, n) === 1 ? -1 : 1) * (s[i | mask] as number)));
}
function cnot(control: number, target: number, s: State): State {
  const n = wires(s);
  return s.map((_, i) => s[bitOf(i, control, n) === 1 ? i ^ (1 << (n - 1 - target)) : i] as number);
}
/** 上面一位、下面一位的箱子：|x>|y> 变成 |x>|y ⊕ f(x)>。 */
function box(f: [number, number], s: State): State {
  const out: State = s.map(() => 0);
  s.forEach((a, i) => {
    out[i ^ (f[i >> 1] as number)] = a;
  });
  return out;
}

const parity = (x: number): number => {
  let t = 0;
  for (let v = x; v !== 0; v &= v - 1) t ^= 1;
  return t;
};
const dot = (a: number, b: number): number => parity(a & b);
function rank(vs: number[]): number {
  const basis: number[] = [];
  for (const v of vs) {
    let r = v;
    for (const b of basis) r = Math.min(r, r ^ b);
    if (r !== 0) basis.push(r);
  }
  return basis.length;
}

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

/** 一个线性箱子：images[k] 是只有第 k 位（从低位数）是 1 的那个输入的输出。 */
type Linear = number[];
const evalLinear = (m: Linear, x: number): number => m.reduce((t, col, k) => ((x >> k) & 1 ? t ^ col : t), 0);

/** n 位的全部合格箱子：受控非门任意接，f(x) = f(x′) 恰好在 x ⊕ x′ 是 0 或 s 时成立。 */
function allBoxes(n: number): { m: Linear; s: number }[] {
  const size = 1 << n;
  const found: { m: Linear; s: number }[] = [];
  for (let code = 0; code < size ** n; code++) {
    const m: Linear = [];
    for (let k = 0, v = code; k < n; k++, v = Math.floor(v / size)) m.push(v % size);
    const kernel: number[] = [];
    for (let x = 1; x < size; x++) if (evalLinear(m, x) === 0) kernel.push(x);
    if (kernel.length === 1) found.push({ m, s: kernel[0] as number });
  }
  return found;
}
/** 看着前面的答案随便挑下一问，最坏情形下 budget 次以内能不能次次定下 s。 */
function solvable(boxes: { m: Linear; s: number }[], n: number, budget: number): boolean {
  const first = (boxes[0] as { s: number }).s;
  if (boxes.every((b) => b.s === first)) return true;
  if (budget === 0) return false;
  for (let x = 1; x < 1 << n; x++) {
    const groups = new Map<number, { m: Linear; s: number }[]>();
    for (const b of boxes) {
      const y = evalLinear(b.m, x);
      const g = groups.get(y);
      if (g) g.push(b);
      else groups.set(y, [b]);
    }
    if (groups.size > 1 && [...groups.values()].every((g) => solvable(g, n, budget - 1))) return true;
  }
  return false;
}

export const verification: Verification = {
  lesson: 'physics.quantum-information.phase-kickback',
  notes: {
    p1: '四个箱子逐个跑：上面 |0> 过 H，下面 |0>，过箱子，两根都过 H，取振幅平方。01 只在两个估计一样时出现（一半），11 只在不一样时出现（一半），00 两种情形各一半，10 从不出现，得 B、D、A、C。',
    p2: '五种备法、两种消息，过一次受控非门（甲控制），再照选项的轴测甲，看两种消息下的读数是不是确定而且不同。A、B、C、D 都读不准，只有 E 次次对。',
    p3: '31 个非零的 s 逐个试，恰好和一遍配成单数、和另外五遍配成双数的只有一个；去掉那一遍，剩下五遍的秩是 4，s 也由它们单独定下。',
    p4: '（1）两批各 2¹⁴、2¹⁵ 个，用集合去重直接数，再在 2 到 11 位上照同样的分法核对每个非零的 s 都拆得成一批一个；（2）2、3 位时穷举全部线性箱子和全部随机应变的问法，最少是 2、3 次；29 位时随机挑 28 个问题，造出答案全同而 s 不同的两个箱子，所以 28 次不够，问 29 个单独一位的够；（3）一组读数全和 s 配成双数，要让非零的 s 只剩一个，秩得是 28，每遍至多加一。小的位数穷举核对。',
  },
  compute() {
    const rand = makeRand(20261230);

    // ---------- p1 ----------
    const chance = { same: [0, 0, 0, 0], different: [0, 0, 0, 0] };
    for (const f of [[0, 0], [1, 1], [0, 1], [1, 0]] as [number, number][]) {
      const out = hadamard(1, hadamard(0, box(f, tensor(hadamard(0, zero), zero))));
      const row = f[0] === f[1] ? chance.same : chance.different;
      out.forEach((a, i) => {
        row[i] = (row[i] as number) + (a * a) / 2;
      });
    }
    const letters = ['A', 'B', 'C', 'D'];
    const pick = (ok: (same: number, different: number) => boolean): string => {
      const hits = letters.filter((_, i) => ok(chance.same[i] as number, chance.different[i] as number));
      check(hits.length === 1, 'p1：每句话恰好对上一种读数');
      return hits[0] as string;
    };
    const tiny = 1e-12;
    const p1 = [
      pick((s, d) => s > tiny && d < tiny),
      pick((s, d) => s < tiny && d > tiny),
      pick((s, d) => s > tiny && d > tiny),
      pick((s, d) => s < tiny && d < tiny),
    ];
    agree(chance.same[0] as number, 0.5, 'p1：一样时一半没有答案');
    agree(chance.different[0] as number, 0.5, 'p1：不一样时一半没有答案');

    // ---------- p2 ----------
    const recipes: { a: State; b: [State, State]; axis: 'x' | 'z' }[] = [
      { a: zero, b: [zero, one], axis: 'z' },
      { a: zero, b: [plus, minus], axis: 'z' },
      { a: plus, b: [zero, one], axis: 'x' },
      { a: plus, b: [plus, minus], axis: 'z' },
      { a: plus, b: [plus, minus], axis: 'x' },
    ];
    const p2 = chosen(
      recipes.map(({ a, b, axis }) => {
        const readsOne = b.map((msg) => {
          const s = cnot(0, 1, tensor(a, msg));
          const t = axis === 'x' ? hadamard(0, s) : s;
          return (t[2] as number) ** 2 + (t[3] as number) ** 2;
        }) as [number, number];
        // 猜中的机会是 (1 + |差|)/2，次次对要求差是 1
        return Math.abs(Math.abs(readsOne[0] - readsOne[1]) - 1) < tiny;
      }),
    );

    // ---------- p3 ----------
    const runs = ['10111', '10010', '11011', '01010', '01011', '10101'].map((t) => parseInt(t, 2));
    const fits: { wrong: number; s: number }[] = [];
    for (let s = 1; s < 32; s++) {
      const odd = runs.flatMap((z, i) => (dot(z, s) === 1 ? [i] : []));
      check(odd.length > 0, 'p3：六遍不可能都对');
      if (odd.length === 1) fits.push({ wrong: odd[0] as number, s });
    }
    check(fits.length === 1, 'p3：答案只有一个');
    const { wrong, s: secret } = fits[0] as { wrong: number; s: number };
    check(rank(runs.filter((_, i) => i !== wrong)) === 4, 'p3：剩下五遍的秩是 4');
    check(rank(runs) === 5, 'p3：六遍合起来只剩全 0');

    // ---------- p4 ----------
    const asked = new Set<number>();
    for (let i = 0; i < 1 << 14; i++) asked.add(i * 2 ** 15);
    for (let i = 0; i < 1 << 15; i++) asked.add(i);
    for (let k = 0; k < 200_000; k++) {
      const s = 1 + Math.floor(rand() * (2 ** 29 - 1));
      const low = s % 2 ** 15;
      check(asked.has(low) && asked.has(s - low), 'p4（1）：s 拆成一批一个');
    }
    for (let n = 2; n <= 11; n++) {
      const cut = Math.ceil(n / 2);
      const small = new Set<number>();
      for (let i = 0; i < 1 << (n - cut); i++) small.add(i << cut);
      for (let i = 0; i < 1 << cut; i++) small.add(i);
      check(small.size === 2 ** (n - cut) + 2 ** cut - 1, 'p4（1）：小的位数上的个数');
      for (let s = 1; s < 1 << n; s++) check([...small].some((a) => small.has(a ^ s)), 'p4（1）：小的位数上每个 s 都碰得上');
    }

    for (const n of [2, 3]) {
      const boxes = allBoxes(n);
      check(!solvable(boxes, n, n - 1) && solvable(boxes, n, n), `p4（2）：${n} 位时最少 ${n} 次`);
    }
    const n = 29;
    // 28 个互相独立的问题 qs，外面再取一个 e。两个箱子在 qs 上答得一样，f(e) 分别取 f(v)、f(w)，s 就是 e⊕v、e⊕w。
    for (let round = 0; round < 50; round++) {
      const qs: number[] = [];
      while (qs.length < n - 1) {
        const x = 1 + Math.floor(rand() * (2 ** n - 1));
        if (rank([...qs, x]) === qs.length + 1) qs.push(x);
      }
      let e = 1;
      while (rank([...qs, e]) < n) e++;
      // 坐标：任何 x 唯一写成若干 qs 和（或不和）e 相加；答案取成「哪几个 qs」的编号
      const reduced: { v: number; tag: number }[] = [];
      [...qs, e].forEach((q, k) => {
        let v = q;
        let tag = 2 ** k;
        for (const r of reduced) if ((v ^ r.v) < v) [v, tag] = [v ^ r.v, tag ^ r.tag];
        reduced.push({ v, tag });
      });
      const coords = (x: number): number => {
        let v = x;
        let tag = 0;
        for (const r of reduced) if ((v ^ r.v) < v) [v, tag] = [v ^ r.v, tag ^ r.tag];
        check(v === 0, 'p4（2）：坐标写得出');
        return tag;
      };
      const answer = (img: number) => (x: number): number => {
        const t = coords(x);
        return t & (1 << (n - 1)) ? (t ^ (1 << (n - 1))) ^ img : t;
      };
      const [v, w] = [qs[0] as number, qs[1] as number];
      const [f, g] = [answer(1), answer(2)];
      check(qs.every((q) => f(q) === g(q) && f(q) !== 0), 'p4（2）：28 个答案一模一样，也没有撞上');
      check(f(e ^ v) === 0 && g(e ^ w) === 0 && (e ^ v) !== (e ^ w), 'p4（2）：藏着的 s 却不同');
    }

    // （3）最少几遍能让非零的 s 只剩一个：小的位数穷举所有的读数组合
    const fewest = (m: number): number => {
      for (let runsNeeded = 0; ; runsNeeded++) {
        const tryAll = (zs: number[]): boolean => {
          if (zs.length === runsNeeded) {
            let left = 0;
            for (let s = 1; s < 1 << m; s++) if (zs.every((z) => dot(z, s) === 0)) left++;
            return left === 1;
          }
          for (let z = 0; z < 1 << m; z++) if (tryAll([...zs, z])) return true;
          return false;
        };
        if (tryAll([])) return runsNeeded;
      }
    };
    for (const m of [2, 3, 4]) check(fewest(m) === m - 1, `p4（3）：${m} 位时最少 ${m - 1} 遍`);

    return {
      p1: { type: 'sequence', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [wrong + 1, ...secret.toString(2).padStart(5, '0').split('').map(Number)] },
      p4: { type: 'tuple', value: [asked.size, n, n - 1] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
