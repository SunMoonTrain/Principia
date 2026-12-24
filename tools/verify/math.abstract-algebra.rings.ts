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

/** 在一组样本上查：含 1，任两个样本的和、差、积都留在集合里。 */
function closedOnSamples(samples: readonly Frac[], inside: (x: Frac) => boolean): boolean {
  if (!inside([1, 1])) return false;
  for (const x of samples)
    for (const y of samples)
      if (!inside(fadd(x, y)) || !inside(fsub(x, y)) || !inside(fmul(x, y))) return false;
  return true;
}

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
      '逐个圈子用精确算术查「含 1，和、差、积不出圈」。A：分母只含 2、5；C：分母是奇数；各取分子 -12..12、几十个分母的样本两两试，都不出圈（一般地，和、差、积的分母整除原来两个分母之积）。' +
      'B：1/3 自乘得 1/9，出圈。D：∛2 自乘得 ∛4，若 ∛4 = a+b∛2，两边乘 ∛2 推出 -b³=2，整数里无解；另用小整数搜一遍也没有。E：1 和 √2 的平方都是有理数，(1+√2)² = 3+2√2 不是。',
    p2: '在 {0,2,4,6,8} 里逐个试谁乘每个元素都不变，再逐个试谁和 2 相乘得到它；两步都核对只有一个。',
    p3:
      'B 有 24 个元素，穷举。A：2 在实数里只有 1/2 能抵消，1/2 不能写成 a+b√2（a、b 整数）；它又不是零因子，所以不合。C：(2,1) 乘 (x,y) 得 (2x,y)，既乘不出 (1,1)，也乘不出 (0,0)（除非 (x,y) 是零），不合。' +
      'D：元素取 -2..2 的全部非零矩阵，行列式非零的写出两边逆，为零的写出两边都抵消成零的非零矩阵。E：a、b 取分子分母不大的有理数，(a+b√2)(a-b√2)=a²-2b² 不为零，逆元在集合里。',
    p4:
      '26⁴ = 456976 个矩阵全部试一遍：左乘列 (3,4) 得 (23,25)，左乘列 (0,17) 得 (16,23)；核对合适的恰好一个，并穷举核对它在 Z_26 上有两边逆。行向量的读法另算一遍，结果写进抛错信息以便对照。',
  },
  compute() {
    // p1
    const samplesWith = (inside: (x: Frac) => boolean): Frac[] => {
      const out: Frac[] = [];
      for (let q = 1; q <= 50; q++)
        for (let p = -12; p <= 12; p += 5) {
          const x = frac(p, q);
          if (inside(x)) out.push(x);
        }
      return out;
    };
    const finiteDecimal = (x: Frac): boolean => {
      let q = x[1];
      while (q % 2 === 0) q /= 2;
      while (q % 5 === 0) q /= 5;
      return q === 1;
    };
    const thirds = (x: Frac): boolean => 3 % x[1] === 0;
    const oddDen = (x: Frac): boolean => x[1] % 2 === 1;
    const p1: number[] = [];
    if (closedOnSamples(samplesWith(finiteDecimal), finiteDecimal)) p1.push(1);
    if (closedOnSamples(samplesWith(thirds), thirds)) p1.push(2);
    if (closedOnSamples(samplesWith(oddDen), oddDen)) p1.push(3);
    // D：t=∛2。若 t²=a+bt，乘 t 得 2=at+bt²=ab+(a+b²)t；t 是无理数，所以 a+b²=0、ab=2，即 -b³=2，整数 b 不存在。
    let cubeOk = false;
    for (let b = -10; b <= 10; b++) if (-(b ** 3) === 2) cubeOk = true;
    for (let a = -200; a <= 200; a++)
      for (let b = -200; b <= 200; b++) if (Math.abs(a + b * Math.cbrt(2) - Math.cbrt(4)) < 1e-9) cubeOk = true;
    if (cubeOk) p1.push(4);
    // E：u+v√2 的平方是 u²+2v²+2uv√2，有理当且仅当 uv=0。1（v=0）、√2（u=0）都在，和 1+√2 不在。
    const squareRational = (u: number, v: number): boolean => u * v === 0;
    if (squareRational(1, 0) && squareRational(0, 1) && squareRational(1, 1)) p1.push(5);

    // p2
    const evens = [0, 2, 4, 6, 8];
    const ones = evens.filter((e) => evens.every((x) => mod(e * x, 10) === x));
    if (ones.length !== 1) throw new Error(`p2：起 1 作用的类有 ${ones.length} 个`);
    const inv = evens.filter((x) => mod(2 * x, 10) === ones[0]);
    if (inv.length !== 1) throw new Error(`p2：[2] 的逆元有 ${inv.length} 个`);

    // p3
    const p3: number[] = [];
    // A：2·(a+b√2)=1 要 2a=1、2b=0，整数里没有；实数里非零数之积非零。
    let twoInvertible = false;
    for (let a = -50; a <= 50; a++) if (2 * a === 1) twoInvertible = true;
    if (twoInvertible) p3.push(1);
    // B：编号 6 个 × 4 个
    const mulB = (s: number, t: number): number => {
      const u = mod(Math.floor(s / 4) * Math.floor(t / 4), 6);
      const v = mod((s % 4) * (t % 4), 4);
      return u * 4 + v;
    };
    if (finiteRingOk(24, 0, 5, mulB)) p3.push(2);
    // C：看 (2,1)
    let cUnit = false;
    let cZero = false;
    for (let x = -50; x <= 50; x++)
      for (let y = 0; y < 6; y++) {
        if (2 * x === 1 && y === 1) cUnit = true;
        if ((x !== 0 || y !== 0) && 2 * x === 0 && y === 0) cZero = true;
      }
    if (cUnit || cZero) p3.push(3);
    // D
    type M = readonly [number, number, number, number];
    const mul = (a: M, b: M): M => [
      a[0] * b[0] + a[1] * b[2],
      a[0] * b[1] + a[1] * b[3],
      a[2] * b[0] + a[3] * b[2],
      a[2] * b[1] + a[3] * b[3],
    ];
    const isMul = (m: M, c: number): boolean => m[0] === c && m[3] === c && m[1] === 0 && m[2] === 0;
    const isZero = (m: M): boolean => m.every((v) => v === 0);
    let dOk = true;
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
            if (!good) dOk = false;
          }
    if (dOk) p3.push(4);
    // E：a=p/q、b=s/q，a²-2b² 的分子 p²-2s² 只在 p=s=0 时为零
    let eOk = true;
    for (let p = -60; p <= 60; p++)
      for (let s = -60; s <= 60; s++) if ((p !== 0 || s !== 0) && p * p - 2 * s * s === 0) eOk = false;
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
