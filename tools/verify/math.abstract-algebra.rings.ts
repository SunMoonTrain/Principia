// 独立验算 math.abstract-algebra.rings 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用这一节讲的判别法（行列式可逆、最大公因数），有限的一律穷举，无限的用整数精确算、找具体的反例。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.rings.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 非负余数。 */
function mod(a: number, n: number): number {
  return ((a % n) + n) % n;
}

function gcd(a: number, b: number): number {
  let [x, y] = [Math.abs(a), Math.abs(b)];
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

/** 最简分数 [分子, 分母]，分母为正。 */
type Frac = readonly [number, number];
function frac(p: number, q: number): Frac {
  const g = gcd(p, q) || 1;
  const s = q < 0 ? -1 : 1;
  return [(s * p) / g, (s * q) / g];
}
const fsub = (a: Frac, b: Frac): Frac => frac(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
const fadd = (a: Frac, b: Frac): Frac => frac(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const fmul = (a: Frac, b: Frac): Frac => frac(a[0] * b[0], a[1] * b[1]);

/** 从 1 和 0.3 起真的按键：先按出 0.1，再逐次乘 0.1，然后一位一位加上去。按得出目标就返回 true，小数点后至多试 digits 位。 */
function pressTo(target: Frac, digits: number): boolean {
  const one = frac(1, 1);
  const three = frac(3, 10);
  let unit = fsub(fsub(fsub(one, three), three), three);
  const tenth = unit;
  let sum = one;
  while (fsub(target, sum)[0] >= 0) sum = fadd(sum, one);
  sum = fsub(sum, one);
  for (let k = 0; k < digits; k++) {
    if (same(sum, target)) return true;
    while (fsub(target, fadd(sum, unit))[0] >= 0) sum = fadd(sum, unit);
    unit = fmul(unit, tenth);
  }
  return same(sum, target);
}
const same = (a: Frac, b: Frac): boolean => a[0] === b[0] && a[1] === b[1];

/** 有限环：元素编号 0..size-1，查「非零、又不是零因子的元素是否都可逆」。 */
function finiteRingOk(size: number, zero: number, one: number, mul: (a: number, b: number) => number): boolean {
  for (let a = 0; a < size; a++) {
    if (a === zero) continue;
    let zeroDivisor = false;
    let unit = false;
    for (let b = 0; b < size; b++) {
      if (b !== zero && (mul(a, b) === zero || mul(b, a) === zero)) zeroDivisor = true;
      if (mul(a, b) === one && mul(b, a) === one) unit = true;
    }
    if (!zeroDivisor && !unit) return false;
  }
  return true;
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.rings',
  notes: {
    p1:
      '办法一：用精确分数模拟按键，1-0.3-0.3-0.3 得 0.1，逐次乘 0.1，一位一位加上去，至多到小数点后 6 位，看凑不凑得出五个数（0 由 1-1 得到）。' +
      '办法二：从 1、0.3 起把加、减、乘做三轮，得到的数约分后分母都不含 3；一般地，和、差、积的分母整除原来两个分母之积，所以分母含 3 的数按不出来。两种办法的结论要一致。',
    p2: '在 {0,2,4,6,8} 里逐个试谁乘每个元素都不变，再逐个试谁和 2 相乘得到它；两步都核对只有一个。',
    p3:
      'A：f(x)=x。对样本点 x=±1/m，x·g(x)=0 逼出 g(x)=0，这些点趋于 0，连续的 g 在 0 处也是 0，所以 f 不是零因子；f(0)=0，没有逆元，不合。B：每个函数由各点的值定，只看有没有零点；在 5 个点、每点取 -1、0、2 的全部 3⁵ 个函数上，照「零点处取 1、别处取 0」配对，或取倒数，都核对过。' +
      'C：(2,1) 乘 (x,y) 得 (2x,y)，既乘不出 (1,1)，也乘不出 (0,0)（除非 (x,y) 是零），不合。D 有 24 个元素，穷举。E：元素取 -2..2 的全部非零矩阵，行列式非零的写出两边逆，为零的写出两边都抵消成零的非零矩阵。',
    p4:
      '26⁴ = 456976 个矩阵全部试一遍：左乘列 (3,4) 得 (23,25)，左乘列 (0,17) 得 (16,23)；核对合适的恰好一个，并穷举核对它在 Z_26 上有两边逆。行向量的读法另算一遍，结果写进抛错信息以便对照。',
  },
  compute() {
    // p1
    const targets: Frac[] = [frac(1, 8), frac(1, 3), frac(7, 100), frac(5, 12), frac(33, 48)];
    const pressed = targets.map((x) => pressTo(x, 6));
    let pool: Frac[] = [frac(1, 1), frac(3, 10)];
    for (let round = 0; round < 3; round++) {
      const next = new Map<string, Frac>(pool.map((x) => [x.join('/'), x]));
      for (const x of pool)
        for (const y of pool)
          for (const z of [fadd(x, y), fsub(x, y), fmul(x, y)]) next.set(z.join('/'), z);
      pool = [...next.values()];
    }
    if (pool.some((x) => x[1] % 3 === 0)) throw new Error('p1：按出了分母含 3 的数');
    const p1: number[] = [];
    targets.forEach((x, i) => {
      const blocked = x[1] % 3 === 0;
      if (pressed[i] === blocked) throw new Error(`p1：选项 ${i + 1} 两种办法对不上`);
      if (pressed[i]) p1.push(i + 1);
    });

    // p2
    const evens = [0, 2, 4, 6, 8];
    const ones = evens.filter((e) => evens.every((x) => mod(e * x, 10) === x));
    if (ones.length !== 1) throw new Error(`p2：起 1 作用的类有 ${ones.length} 个`);
    const inv = evens.filter((x) => mod(2 * x, 10) === ones[0]);
    if (inv.length !== 1) throw new Error(`p2：[2] 的逆元有 ${inv.length} 个`);

    // p3
    const p3: number[] = [];
    // A：f(x)=x。样本点上 x·v=0 只有 v=0；这些点趋于 0，所以连续的 g 在 0 处也只能取 0。f(0)=0，没有 v 使 0·v=1。
    let xIsZeroDivisor = false;
    for (let m = 1; m <= 50; m++) for (const x of [1 / m, -1 / m]) for (let v = -5; v <= 5; v++) if (v !== 0 && x * v === 0) xIsZeroDivisor = true;
    let xInvertible = true;
    for (const x of [0, 1, 2]) if (![-2, -1, -0.5, 0, 0.5, 1, 2].some((v) => x * v === 1)) xInvertible = false;
    if (xIsZeroDivisor || xInvertible) p3.push(1);
    // B：5 个点上的全部非零函数
    let bOk = true;
    for (let code = 0; code < 3 ** 5; code++) {
      const f = Array.from({ length: 5 }, (_unused, i) => [-1, 0, 2][Math.floor(code / 3 ** i) % 3]);
      if (f.every((v) => v === 0)) continue;
      const g = f.map((v) => (v === 0 ? 1 : 0));
      const zeroDivisor = g.some((v) => v !== 0) && f.every((v, i) => v * g[i] === 0);
      const unit = f.every((v) => v !== 0 && v * (1 / v) === 1);
      if (zeroDivisor === unit) bOk = false;
    }
    if (bOk) p3.push(2);
    // C：看 (2,1)
    let cUnit = false;
    let cZero = false;
    for (let x = -50; x <= 50; x++)
      for (let y = 0; y < 6; y++) {
        if (2 * x === 1 && y === 1) cUnit = true;
        if ((x !== 0 || y !== 0) && 2 * x === 0 && y === 0) cZero = true;
      }
    if (cUnit || cZero) p3.push(3);
    // D：编号 6 个 × 4 个
    const mulD = (s: number, u: number): number =>
      mod(Math.floor(s / 4) * Math.floor(u / 4), 6) * 4 + mod((s % 4) * (u % 4), 4);
    if (finiteRingOk(24, 0, 5, mulD)) p3.push(4);
    // E
    type M = readonly [number, number, number, number];
    const mul = (a: M, b: M): M => [
      a[0] * b[0] + a[1] * b[2],
      a[0] * b[1] + a[1] * b[3],
      a[2] * b[0] + a[3] * b[2],
      a[2] * b[1] + a[3] * b[3],
    ];
    const isMul = (m: M, c: number): boolean => m[0] === c && m[3] === c && m[1] === 0 && m[2] === 0;
    const isZero = (m: M): boolean => m.every((v) => v === 0);
    let eOk = true;
    const r = [-2, -1, 0, 1, 2];
    for (const a of r)
      for (const b of r)
        for (const c of r)
          for (const d of r) {
            const m: M = [a, b, c, d];
            if (isZero(m)) continue;
            const adj: M = [d, -b, -c, a];
            const s = a * d - b * c;
            // s≠0 时 adj/s 是两边逆；s=0 时 adj 非零、两边都乘成零
            const good = isMul(mul(m, adj), s) && isMul(mul(adj, m), s) && (s !== 0 || !isZero(adj));
            if (!good) eOk = false;
          }
    if (eOk) p3.push(5);

    // p4
    const col: number[][] = [];
    const row: number[][] = [];
    for (let a = 0; a < 26; a++)
      for (let b = 0; b < 26; b++)
        for (let c = 0; c < 26; c++)
          for (let d = 0; d < 26; d++) {
            if (
              mod(3 * a + 4 * b, 26) === 23 &&
              mod(3 * c + 4 * d, 26) === 25 &&
              mod(17 * b, 26) === 16 &&
              mod(17 * d, 26) === 23
            )
              col.push([a, b, c, d]);
            if (
              mod(3 * a + 4 * c, 26) === 23 &&
              mod(3 * b + 4 * d, 26) === 25 &&
              mod(17 * c, 26) === 16 &&
              mod(17 * d, 26) === 23
            )
              row.push([a, b, c, d]);
          }
    if (col.length !== 1) throw new Error(`p4：合适的密钥有 ${col.length} 个（行向量读法：${JSON.stringify(row)}）`);
    const [ka, kb, kc, kd] = col[0];
    let invertible = false;
    for (let e = 0; e < 26; e++)
      for (let f = 0; f < 26; f++)
        for (let g = 0; g < 26; g++)
          for (let h = 0; h < 26; h++)
            if (
              mod(ka * e + kb * g, 26) === 1 &&
              mod(ka * f + kb * h, 26) === 0 &&
              mod(kc * e + kd * g, 26) === 0 &&
              mod(kc * f + kd * h, 26) === 1 &&
              mod(e * ka + f * kc, 26) === 1 &&
              mod(e * kb + f * kd, 26) === 0 &&
              mod(g * ka + h * kc, 26) === 0 &&
              mod(g * kb + h * kd, 26) === 1
            )
              invertible = true;
    if (!invertible) throw new Error('p4：求出的矩阵不可逆，当不了密钥');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [ones[0], inv[0]] },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'tuple', value: [ka, kb, kc, kd] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
