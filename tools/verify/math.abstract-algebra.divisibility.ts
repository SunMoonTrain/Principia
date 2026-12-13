// 独立验算 math.abstract-algebra.divisibility 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用辗转相除法本身（那是这一节要教的），一律逐个试数，再用辗转相除法另核一遍。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.divisibility.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 逐个试：同时整除 a、b 的正整数（a、b 不全为 0）。 */
function commonDivisors(a: number, b: number): number[] {
  const m = Math.max(Math.abs(a), Math.abs(b));
  const out: number[] = [];
  for (let d = 1; d <= m; d++) if (a % d === 0 && b % d === 0) out.push(d);
  return out;
}

/** 辗转相除法，只用来另核。 */
function euclid(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.divisibility',
  notes: {
    p1:
      '题面规定砖的边长 s 是整厘米数：s 从 299 往下逐个试，取第一个使 391/s、299/s 都是整数的 s，块数 = (391/s)(299/s)。' +
      '另核：不限整数时（s = 391/k，k = 1..391 逐个试）最大的 s 也一样；辗转相除法得 gcd(391,299)=23。',
    p2: '对每对逐个试 1..max(|a|,|b|) 找公因数，只有 1 的算互素；另用辗转相除法核：35,64→1；91,119→7；1001,1003→1；133,209→19；−21,50→1。',
    p3:
      '平衡条件 216x = 156y + 12，x、y 是非负整数（左盘 x 个 216 g，右盘 y 个 156 g）。x 从 1 起逐个试，取第一个使 (216x−12)/156 是非负整数的 x。',
    p4:
      '模拟逐齿转动：转过 t 个齿后，大齿轮上的记号齿在啮合处当且仅当 52 | t，小齿轮的当且仅当 38 | t；t 从 1 起逐个试，取第一个两者同时成立的 t，各转 t/52、t/38 圈。',
  },
  compute() {
    // p1：整厘米的边长，从大往小试
    let side = 0;
    for (let s = 299; s >= 1; s--) {
      if (391 % s === 0 && 299 % s === 0) {
        side = s;
        break;
      }
    }
    const p1 = (391 / side) * (299 / side);
    // 另核：边长不限整数时最大的也是它
    let bestK = 0;
    for (let k = 1; k <= 391; k++) {
      // s = 391/k，299/s = 299k/391 要是整数
      if ((299 * k) % 391 === 0) {
        bestK = k;
        break; // k 越小 s 越大，第一个就是最大的 s
      }
    }
    if (391 / bestK !== side) throw new Error('p1：不限整数时最大边长不同');
    if (side !== euclid(391, 299)) throw new Error('p1：最大边长和 gcd 对不上');

    // p2
    const pairs: [number, number][] = [
      [35, 64],
      [91, 119],
      [1001, 1003],
      [133, 209],
      [-21, 50],
    ];
    const p2: number[] = [];
    pairs.forEach(([a, b], i) => {
      const cd = commonDivisors(a, b);
      const coprime = cd.length === 1 && cd[0] === 1;
      if (coprime !== (euclid(a, b) === 1)) throw new Error(`p2 第 ${i + 1} 对两种算法不一致`);
      if (coprime) p2.push(i + 1);
    });

    // p3
    let x = 0;
    let y = -1;
    for (let t = 1; t <= 10_000; t++) {
      const rest = 216 * t - 12;
      if (rest >= 0 && rest % 156 === 0) {
        x = t;
        y = rest / 156;
        break;
      }
    }
    if (216 * x !== 156 * y + 12) throw new Error('p3 不平衡');

    // p4
    let t = 1;
    while (!(t % 52 === 0 && t % 38 === 0)) t++;
    const p4 = [t / 52, t / 38];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [x, y] },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
