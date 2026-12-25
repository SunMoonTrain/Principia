// 独立验算 math.representation-theory.orthogonality-relations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.orthogonality-relations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

/** 复数矩阵的秩（列主元消元）。每个数写成 [实部, 虚部]。 */
type C = readonly [number, number];
type Mat = C[][];
const EPS = 1e-9;
const add = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const sub = (a: C, b: C): C => [a[0] - b[0], a[1] - b[1]];
const mul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const abs = (a: C): number => Math.hypot(a[0], a[1]);
const div = (a: C, b: C): C => {
  const n = b[0] * b[0] + b[1] * b[1];
  return [(a[0] * b[0] + a[1] * b[1]) / n, (a[1] * b[0] - a[0] * b[1]) / n];
};
function rank(rows: readonly (readonly C[])[]): number {
  const m = rows.map((r) => [...r]);
  const width = m.length === 0 ? 0 : m[0].length;
  let r = 0;
  for (let j = 0; j < width && r < m.length; j++) {
    let p = r;
    for (let i = r; i < m.length; i++) if (abs(m[i][j]) > abs(m[p][j])) p = i;
    if (abs(m[p][j]) < EPS) continue;
    [m[r], m[p]] = [m[p], m[r]];
    for (let i = r + 1; i < m.length; i++) {
      const f = div(m[i][j], m[r][j]);
      if (abs(f) < EPS) continue;
      for (let k = j; k < width; k++) m[i][k] = sub(m[i][k], mul(f, m[r][k]));
    }
    r++;
  }
  return r;
}
const real = (x: number): C => [x, 0];
const mmul = (a: Mat, b: Mat): Mat => a.map((r) => b[0].map((_x, j) => r.reduce<C>((s, x, k) => add(s, mul(x, b[k][j])), [0, 0])));
const eye = (n: number): Mat => Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_x, j) => real(i === j ? 1 : 0)));
const trace = (a: Mat): C => a.reduce<C>((s, r, i) => add(s, r[i]), [0, 0]);
const key = (a: Mat): string => a.map((r) => r.map((x) => `${Math.round(x[0] * 1e5)},${Math.round(x[1] * 1e5)}`).join(' ')).join(';').replace(/-0(?!\d)/g, '0');

/** 由几个矩阵生成的群，大小超过 limit 就报错。 */
function generate(gens: readonly Mat[], limit: number): Mat[] {
  const list = [eye(gens[0].length)];
  const seen = new Set(list.map(key));
  for (let i = 0; i < list.length; i++) for (const g of gens) {
    const next = mmul(list[i], g);
    if (seen.has(key(next))) continue;
    seen.add(key(next));
    list.push(next);
    assert(list.length <= limit, '矩阵群没有封闭');
  }
  return list;
}

/** 和全部生成元都交换的矩阵，占几维。直接解 XA = AX，不用迹。有限群不可约当且仅当它是 1。 */
function commutant(gens: readonly Mat[]): number {
  const d = gens[0].length;
  const rows: C[][] = [];
  for (const a of gens) for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) {
    const row: C[] = Array.from({ length: d * d }, () => real(0));
    for (let k = 0; k < d; k++) {
      row[i * d + k] = add(row[i * d + k], a[k][j]);
      row[k * d + j] = sub(row[k * d + j], a[i][k]);
    }
    rows.push(row);
  }
  return d * d - rank(rows);
}

// ---------------------------------------------------------------------------
// p1：（1）d 次多项式里，对调任意两个字母都变号的占几维；（2）(t−t')² 是 [(x−y)(y−z)(z−x)]² 的几倍
// ---------------------------------------------------------------------------
/** 办法一：形式展开。多项式的系数写成 u+vω，u、v 是整数，ω²=−1−ω。键是三个指数。 */
type Poly = Map<string, readonly [number, number]>;
function pmul(p: Poly, q: Poly): Poly {
  const out = new Map<string, readonly [number, number]>();
  for (const [m, [a, b]] of p) for (const [n, [c, d]] of q) {
    const e = n.split(',').map(Number);
    const at = m.split(',').map((k, i) => Number(k) + e[i]).join();
    const [u, v] = out.get(at) ?? [0, 0];
    out.set(at, [u + a * c - b * d, v + a * d + b * c - b * d]);
  }
  for (const [m, [u, v]] of out) if (u === 0 && v === 0) out.delete(m);
  return out;
}
const poly = (...terms: (readonly [string, readonly [number, number]])[]): Poly => new Map(terms);
function squareRatio(): number {
  const X = '1,0,0', Y = '0,1,0', Z = '0,0,1';
  const w = [0, 1] as const, w2 = [-1, -1] as const, one = [1, 0] as const, minus = [-1, 0] as const;
  const cube = (a: string, b: string, c: string): Poly => {
    const line = poly([a, one], [b, w], [c, w2]);
    return pmul(line, pmul(line, line));
  };
  const same = (p: Poly, q: Poly): boolean => p.size === q.size && [...p].every(([m, [u, v]]) => q.get(m)?.[0] === u && q.get(m)?.[1] === v);
  const t = cube(X, Y, Z);
  const other = cube(X, Z, Y);
  assert(!same(t, other), "p1：t 和 t' 应当不同");
  assert(same(t, cube(Y, Z, X)) && same(t, cube(Z, X, Y)), 'p1：轮换时 t 应当不变');
  assert(same(other, cube(Y, X, Z)) && same(other, cube(Z, Y, X)), "p1：对调任意两个根都应当得到 t'");
  const gap: Poly = new Map();
  for (const m of new Set([...t.keys(), ...other.keys()])) {
    const [a, b] = t.get(m) ?? [0, 0];
    const [c, d] = other.get(m) ?? [0, 0];
    if (a !== c || b !== d) gap.set(m, [a - c, b - d]);
  }
  const product = pmul(poly([X, one], [Y, minus]), pmul(poly([Y, one], [Z, minus]), poly([Z, one], [X, minus])));
  const left = pmul(gap, gap);
  const right = pmul(product, product);
  const [lead, rest] = [...right][0];
  const ratio = (left.get(lead) ?? [0, 0])[0] / rest[0];
  assert(same(left, new Map([...right].map(([m, [u, v]]) => [m, [u * ratio, v * ratio] as const]))), 'p1：两个平方应当逐项成比例');
  // 办法二：代几组实数，用浮点复数直接算
  const W: C = [-0.5, Math.sqrt(3) / 2];
  const value = (x: number, y: number, z: number): C => {
    const s = add(add(real(x), mul(real(y), W)), mul(real(z), mul(W, W)));
    return mul(s, mul(s, s));
  };
  for (const [x, y, z] of [[1, 0, -1], [2, 5, -3], [7, 1.5, 4]]) {
    const g = sub(value(x, y, z), value(x, z, y));
    const r = div(mul(g, g), real(((x - y) * (y - z) * (z - x)) ** 2));
    assert(abs(sub(r, real(ratio))) < 1e-6, 'p1：代数进去的倍数和展开的不一致');
  }
  return ratio;
}

function antisymmetric(d: number): number {
  const monomials: number[][] = [];
  for (let a = 0; a <= d; a++) for (let b = 0; a + b <= d; b++) monomials.push([a, b, d - a - b]);
  const index = new Map(monomials.map((m, i) => [m.join(), i]));
  const at = (m: readonly number[]): number => {
    const i = index.get(m.join());
    if (i === undefined) throw new Error('自检没过：单项式不在表里');
    return i;
  };
  // 办法一：直接解「对调 x、y 变号，对调 y、z 也变号」
  const rows: C[][] = [];
  for (const swap of [[1, 0, 2], [0, 2, 1]]) for (const m of monomials) {
    const row: C[] = monomials.map(() => real(0));
    row[at(m)] = add(row[at(m)], real(1));
    const image = at(swap.map((s) => m[s]));
    row[image] = add(row[image], real(1));
    rows.push(row);
  }
  const solved = monomials.length - rank(rows);
  // 办法二：三个指数互不相同的单项式，六个一组，每组恰好凑出一个；指数有相同的凑不出
  const distinct = monomials.filter((m) => m[0] > m[1] && m[1] > m[2]).length;
  assert(solved === distinct, `p1：${d} 次的两种办法不一致`);
  return solved;
}

// ---------------------------------------------------------------------------
// p2：哪几句话单独就能断定可约
// ---------------------------------------------------------------------------
interface Pages { gens: Mat[]; traces: C[] }
function p2(): number[] {
  const h = Math.SQRT1_2;
  const turnX: Mat = [[real(h), [0, -h]], [[0, -h], real(h)]];
  const turnZ: Mat = [[[h, -h], real(0)], [real(0), [h, h]]];
  const scalar: Mat = [[[0, 1], real(0)], [real(0), [0, 1]]];
  // 2 维的例子：上面三个矩阵生成 96 个矩阵，取其中任意两个生成的全部子群
  const big = generate([turnX, turnZ, scalar], 200);
  assert(big.length === 96, `p2：大群应有 96 个，实得 ${big.length}`);
  const planar: Pages[] = [];
  const seen = new Set<string>();
  for (const a of big) for (const b of big) {
    const group = generate([a, b], 96);
    const name = group.map(key).sort().join('|');
    if (seen.has(name)) continue;
    seen.add(name);
    planar.push({ gens: [a, b], traces: group.map(trace) });
    // 同一个群再配一个什么也不做的二元群，每页抄两遍
    planar.push({ gens: [a, b], traces: [...group, ...group].map(trace) });
  }
  const irreducible = planar.filter((p) => commutant(p.gens) === 1);
  assert(irreducible.length > 20 && irreducible.length < planar.length, 'p2：例子里应当两种都有');

  // A：15 个矩阵至多张成 15 维，而 4 阶矩阵有 16 维。不可约时册子的页张满全部矩阵，张不满就一定可约
  const a = 15 < 4 * 4;
  // B：黄铁矿的 12 个转动，迹加起来是 0，和它们都交换的只有数的倍数
  const half: Mat = [[real(1), real(0), real(0)], [real(0), real(-1), real(0)], [real(0), real(0), real(-1)]];
  const cycle: Mat = [[real(0), real(0), real(1)], [real(1), real(0), real(0)], [real(0), real(1), real(0)]];
  const pyrite = generate([half, cycle], 12);
  const pyriteSum = pyrite.map(trace).reduce<C>((s, x) => add(s, x), [0, 0]);
  assert(pyrite.length === 12, `p2：黄铁矿应有 12 个转动，实得 ${pyrite.length}`);
  const b = !(abs(pyriteSum) < EPS && commutant([half, cycle]) === 1);
  // C：例子里找迹全是非零整数、又不可约的；另外模平方的平均至少是 1+3/n，大于 1
  const whole = (x: C): boolean => Math.abs(x[1]) < 1e-7 && Math.abs(x[0] - Math.round(x[0])) < 1e-7 && Math.abs(x[0]) > 0.5;
  assert(planar.some((p) => p.traces.length > 1 && p.traces.every(whole)), 'p2：C 说的情形应当真有');
  const c = !irreducible.some((p) => p.traces.every(whole));
  // D：不止一页迹是 2 的，有没有不可约的
  const d = !irreducible.some((p) => p.traces.filter((x) => abs(sub(x, real(2))) < 1e-7).length > 1);
  // E：迹加起来是 d，平均 d/n 是不动向量的维数，要是整数；不可约且 n>1 时，平方的平均 d²/n 要是 1
  let e = true;
  for (let n = 2; n <= 400; n++) for (let k = 1; k <= 400; k++) if (k % n === 0 && k * k === n) e = false;
  // 真造一个 E 说的册子：六个元素的群左乘自己，确实可约
  const s3 = [[0, 1, 2], [1, 0, 2], [0, 2, 1], [2, 1, 0], [1, 2, 0], [2, 0, 1]];
  const regular = s3.map((g): Mat => s3.map((row) => s3.map((col) => real(col.map((x) => g[x]).join() === row.join() ? 1 : 0))));
  assert(regular.filter((m) => abs(trace(m)) > EPS).length === 1 && commutant(regular) > 1, 'p2：E 的例子');
  return [a, b, c, d, e].flatMap((ok, i) => (ok ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p3：对上 k 张赔 k³ 枚，平均赔多少
// ---------------------------------------------------------------------------
function ticket(n: number): number {
  // 办法一：恰好对上 k 张的洗法有 C(n,k)·D(n−k) 种，整数精确算
  const derange = [1n, 0n];
  for (let i = 2; i <= n; i++) derange.push(BigInt(i - 1) * (derange[i - 1] + derange[i - 2]));
  let total = 0n;
  let all = 0n;
  let choose = 1n;
  let factorial = 1n;
  for (let k = 0; k <= n; k++) {
    total += BigInt(k) ** 3n * choose * derange[n - k];
    all += choose * derange[n - k];
    choose = (choose * BigInt(n - k)) / BigInt(k + 1);
    if (k > 0) factorial *= BigInt(k);
  }
  assert(all === factorial, 'p3：各种洗法合起来应是 n!');
  assert(total % factorial === 0n, 'p3：平均应是整数');
  const mean = Number(total / factorial);
  // 办法二：k³ 是可重复地挑三张对上的牌的挑法。三张里有 j 张不同，都对上的机会是 1/(n(n−1)…(n−j+1))
  let direct = 0;
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) for (let z = 0; z < n; z++) {
    const j = new Set([x, y, z]).size;
    direct += 1 / (j === 1 ? n : j === 2 ? n * (n - 1) : n * (n - 1) * (n - 2));
  }
  assert(Math.abs(direct - mean) < 1e-6, `p3：${n} 张的两种办法不一致`);
  return mean;
}

// ---------------------------------------------------------------------------
// p4：把发全零那一行、错任意 7 位的情形全部枚举
// ---------------------------------------------------------------------------
function popcount(x: number): number {
  let v = x - ((x >>> 1) & 0x55555555);
  v = (v & 0x33333333) + ((v >>> 2) & 0x33333333);
  return Math.imul((v + (v >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
}
function p4(): number[] {
  // 第 s 个特征标在状态 x 处是不是 −1，看 s 和 x 都拨上的开关是不是奇数个
  const code: number[] = [];
  for (let s = 0; s < 32; s++) {
    let word = 0;
    for (let x = 0; x < 32; x++) if (popcount(s & x) % 2 === 1) word |= 1 << x;
    code.push(word, ~word);
  }
  assert(new Set(code.map((w) => w >>> 0)).size === 64, 'p4：应有 64 个不同的码字');
  const score = (received: number, w: number): number => 32 - 2 * popcount(received ^ w);
  const energy = (received: number): number => code.reduce((t, w) => t + score(received, w) ** 2, 0);
  const clean = energy(code[0]);
  assert(code.every((w) => energy(w) === clean), 'p4：没有错时，总和应当和发哪个码字无关');
  // 两个码字逐位相加还是码字，所以只枚举发 code[0]（全是 1）的情形就够
  assert(code.every((u) => code.every((v) => code.some((w) => (u ^ v) === w))), 'p4：码字逐位相加应当还是码字');
  let best = -Infinity;
  const energies = new Set<number>();
  let count = 0;
  const walk = (from: number, left: number, word: number): void => {
    if (left === 0) {
      count++;
      assert(score(word, code[0]) === 18, 'p4：对的码字应得 18 分');
      let sum = 18 * 18;
      for (let i = 1; i < 64; i++) {
        const v = score(word, code[i]);
        if (v > best) best = v;
        sum += v * v;
      }
      energies.add(sum);
      return;
    }
    for (let i = from; i <= 32 - left; i++) walk(i + 1, left - 1, word | (1 << i));
  };
  walk(0, 7, 0);
  assert(count === 3365856, 'p4：错 7 位应有 3365856 种');
  assert(energies.size === 1, 'p4：总和应当和错在哪 7 位无关');
  return [best, clean, [...energies][0]];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.orthogonality-relations',
  notes: {
    p1: '（1）直接解「对调两个字母就变号」的线性方程组，求解空间的维数；另数三个指数互不相同的单项式有几组，两者相同。没有用迹。（2）系数写成 u+vω 的整数，把两个平方完全展开，逐项成比例；另代三组实数用浮点复数算，倍数相同。顺便查了 t 在六种重排下只有两个样子。',
    p2: '用「和全部页交换的矩阵占几维」判可约，不用迹。C、D 在 96 个 2 阶矩阵组成的群的全部二元生成子群（每个再配一份抄两遍的册子）上找反例；B 用黄铁矿的 12 个转动；A 用 15 页张不满 16 维；E 用 d/n 是整数、d²/n=1 在 n≤400 内枚举，另造六个元素的群左乘自己的册子。',
    p3: '用错排数精确数恰好对上 k 张的洗法，整数算平均；另按可重复地挑三张牌、三张都对上的机会逐项加，结果相同。',
    p4: '造出 64 个码字，发全 1 的那个，把错 7 位的 3365856 种情形全部枚举，取错码字的最高分，查 64 个得分的平方和都相同。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: [antisymmetric(2), antisymmetric(3), squareRatio()] },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'tuple', value: [2, 13, 52].map(ticket) },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
