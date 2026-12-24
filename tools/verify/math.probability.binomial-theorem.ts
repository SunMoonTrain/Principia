// 独立验算 math.probability.binomial-theorem 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.binomial-theorem.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 多项式用系数数组表示（下标是 x 的次数），系数用 BigInt，乘法逐项相乘再合并同类项。 */
type Poly = bigint[];

function mul(p: Poly, q: Poly): Poly {
  const r: Poly = new Array(p.length + q.length - 1).fill(0n);
  p.forEach((a, i) => q.forEach((b, j) => (r[i + j] += a * b)));
  return r;
}

/** p 的 n 次方：一个因式一个因式地乘（就是把 n 个因式逐个乘开，不用二项式定理）。 */
function pow(p: Poly, n: number): Poly {
  let r: Poly = [1n];
  for (let i = 0; i < n; i++) r = mul(r, p);
  return r;
}

/** 组合数：直接按「n 个里取 k 个」的个数，用子集计数（n ≤ 20 时枚举 2ⁿ 个子集），与公式对照。 */
function chooseByEnumeration(n: number, k: number): bigint {
  let count = 0n;
  for (let mask = 0; mask < 1 << n; mask++) {
    let bits = 0;
    for (let t = mask; t; t >>= 1) bits += t & 1;
    if (bits === k) count++;
  }
  return count;
}

/** 组合数：n!/(k!(n−k)!)，BigInt 精确。k 超出 0..n 时为 0。 */
function choose(n: number, k: number): bigint {
  if (k < 0 || k > n) return 0n;
  let num = 1n;
  let den = 1n;
  for (let i = 0; i < k; i++) {
    num *= BigInt(n - i);
    den *= BigInt(i + 1);
  }
  return num / den;
}

export const verification: Verification = {
  lesson: 'math.probability.binomial-theorem',
  notes: {
    p1:
      '1001 自乘 n 次（BigInt），十进制写法从右往左每三位切一段，和 (1+x)ⁿ 逐个因式乘开的系数逐段比，找第一个不全对上的 n；' +
      '另一条路不看数字：找第一个使 C(n,0..n) 里有数到了 1000 的 n。两者一致。',
    p2:
      '只用题给的 C(10,3)=120、C(10,4)=210、C(10,5)=252 和递推 C(11,k)=C(10,k−1)+C(10,k)、对称 C(10,6)=C(10,4)：' +
      'C(11,5)=C(10,4)+C(10,5)，C(11,7)=C(10,6)+C(10,7)=C(10,4)+C(10,3)。另把题给的三个数和 2¹⁰ 个子集枚举出的个数对照，' +
      '结果再和 (1+x)¹¹ 逐个因式乘开的系数对照。',
    p3: '把 (1+x)⁵ 和 (1−2x)⁴ 都逐个因式乘开（BigInt 多项式乘法），再相乘，读 x³ 的系数；另按 Σ_j C(5,3−j)·C(4,j)·(−2)ʲ 分项核对。',
    p4:
      '「任意正整数 n 一定成立」逐条在 n = 1..80 上用 BigInt 精确计算两边（组合数先用枚举在 n ≤ 16 上核对公式）：' +
      'A 在 n=1 时左边是 (−1)·1·C(1,1) = −1 ≠ 0（n ≥ 2 时为 0），不一定成立；B 每个 n 都等于 1（即 (2−1)ⁿ）；' +
      'C 对 n = 1..80 都是偶数（C(2n,n) = 2·C(2n−1,n−1)，脚本也核这个等式）；D 在 n=1 时左边是 1+2 = 3 ≠ 2，且每个 n 都多出 C(2n,n)/2；' +
      'E 每个 n 都等于 3ⁿ（即 (1+2)ⁿ）。',
  },
  compute() {
    // 先核对组合数公式和枚举一致（n ≤ 16）
    for (let n = 0; n <= 16; n++) {
      for (let k = 0; k <= n; k++) {
        if (choose(n, k) !== chooseByEnumeration(n, k)) throw new Error(`组合数公式与枚举不一致：C(${n},${k})`);
      }
    }

    // p1：1001^n 的各段第一次不全是 (1+x)^n 的系数
    const segments = (v: bigint): bigint[] => {
      const out: bigint[] = [];
      for (let s = v.toString(); s.length > 0; s = s.slice(0, -3)) out.push(BigInt(s.slice(-3)));
      return out;
    };
    let p1 = 0;
    for (let n = 1, power = 1001n; p1 === 0; n++, power *= 1001n) {
      const coef = pow([1n, 1n], n);
      const seg = segments(power);
      if (seg.length !== coef.length || seg.some((v, k) => v !== coef[k])) p1 = n;
    }
    let p1Carry = 1;
    while (!Array.from({ length: p1Carry + 1 }, (_, k) => choose(p1Carry, k)).some((c) => c >= 1000n)) p1Carry++;
    if (p1 !== p1Carry) throw new Error('p1 两种算法不一致');

    // p2：只用题给的三个数和递推
    const c10 = { 3: 120n, 4: 210n, 5: 252n };
    if (c10[3] !== chooseByEnumeration(10, 3) || c10[4] !== chooseByEnumeration(10, 4) || c10[5] !== chooseByEnumeration(10, 5)) {
      throw new Error('p2 题给的组合数和枚举对不上');
    }
    const c11_5 = c10[4] + c10[5]; // C(10,4)+C(10,5)
    const c10_6 = c10[4]; // 对称：C(10,6)=C(10,4)
    const c10_7 = c10[3]; // 对称：C(10,7)=C(10,3)
    const c11_7 = c10_6 + c10_7;
    const poly11 = pow([1n, 1n], 11);
    if (poly11[5] !== c11_5 || poly11[7] !== c11_7) throw new Error('p2 递推结果和 (1+x)^11 的系数对不上');

    // p3：(1+x)^5 (1−2x)^4 的 x³ 系数
    const p3Poly = mul(pow([1n, 1n], 5), pow([1n, -2n], 4));
    const p3 = p3Poly[3];
    let p3Check = 0n;
    for (let j = 0; j <= 3; j++) p3Check += choose(5, 3 - j) * choose(4, j) * (-2n) ** BigInt(j);
    if (p3 !== p3Check) throw new Error('p3 两种算法不一致');

    // p4：在 n = 1..80 上逐条检验
    const N = 80;
    const holds = [true, true, true, true, true];
    const firstCounter: (number | null)[] = [null, null, null, null, null];
    const record = (opt: number, n: number, ok: boolean): void => {
      if (!ok && holds[opt]) {
        holds[opt] = false;
        firstCounter[opt] = n;
      }
    };
    for (let n = 1; n <= N; n++) {
      // A：Σ_{k=1}^n (−1)^k k C(n,k) = 0
      let a = 0n;
      for (let k = 1; k <= n; k++) a += (k % 2 === 0 ? 1n : -1n) * BigInt(k) * choose(n, k);
      record(0, n, a === 0n);
      // A 的精确值：−n·0^{n−1}，即 n=1 时 −1，n≥2 时 0
      if (a !== (n === 1 ? -1n : 0n)) throw new Error(`p4 A 在 n=${n} 的值和 −n(1−1)^{n−1} 对不上`);
      // B：Σ_{k=0}^n (−1)^k 2^{n−k} C(n,k) = 1
      let b = 0n;
      for (let k = 0; k <= n; k++) b += (k % 2 === 0 ? 1n : -1n) * 2n ** BigInt(n - k) * choose(n, k);
      record(1, n, b === 1n);
      // C：C(2n,n) 是偶数
      const c = choose(2 * n, n);
      record(2, n, c % 2n === 0n);
      if (c !== 2n * choose(2 * n - 1, n - 1)) throw new Error(`p4 C 的等式 C(2n,n)=2C(2n−1,n−1) 在 n=${n} 不成立`);
      // D：Σ_{k=0}^n C(2n,k) = 2^{2n−1}
      let d = 0n;
      for (let k = 0; k <= n; k++) d += choose(2 * n, k);
      record(3, n, d === 2n ** BigInt(2 * n - 1));
      if (d !== 2n ** BigInt(2 * n - 1) + c / 2n) throw new Error(`p4 D 的值在 n=${n} 不等于 2^{2n−1}+C(2n,n)/2`);
      // E：Σ_{k=0}^n 2^k C(n,k) = 3^n
      let e = 0n;
      for (let k = 0; k <= n; k++) e += 2n ** BigInt(k) * choose(n, k);
      record(4, n, e === 3n ** BigInt(n));
    }
    if (firstCounter[0] !== 1) throw new Error('p4 A 的第一个反例应是 n=1');
    if (firstCounter[3] !== 1) throw new Error('p4 D 的第一个反例应是 n=1');
    const p4 = holds.map((h, i) => (h ? i + 1 : 0)).filter((x) => x > 0);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'tuple', value: [Number(c11_5), Number(c11_7)] },
      p3: { type: 'number', value: Number(p3) },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
