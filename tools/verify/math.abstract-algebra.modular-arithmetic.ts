// 独立验算 math.abstract-algebra.modular-arithmetic 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用这一节教的办法（贝祖定理、辗转相除求逆元），一律逐个试，再用别的办法另核一遍。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.modular-arithmetic.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 非负余数。 */
function mod(a: number, n: number): number {
  return ((a % n) + n) % n;
}

/** 格里高利历的闰年。 */
function isLeap(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

const monthDays = (y: number) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export const verification: Verification = {
  lesson: 'math.abstract-algebra.modular-arithmetic',
  notes: {
    p1:
      '按格里高利历逐日往后数：从 2000-01-01（星期六，记 6）起，一天一天走到 2025-01-01，每走一天星期几加 1（7 之后回到 1）。' +
      '另核：JS 的 Date.UTC(2025,0,1) 的 getUTCDay()（0 是星期日）换成 1–7；再按「25×365 + 闰年个数」除以 7 的余数核一遍。',
    p2:
      '对每个类 [a]，b 从 0 到 11 逐个试 ab 除以 12 是否余 1，试得到就有乘法逆元。另核：逐个试 1..12 找 a、12 的公因数，只有 1 的才可逆。选项依次是 [8]、[-7]、[15]、[35]、[49]。',
    p3:
      '第 6 位从 0 到 9 逐个代入（不是最后一位，不能是 X），算加权和 Σ(11−i)d_i，取使它是 11 的倍数的那个；同时核对只有一个数字合适。',
    p4: 'x 从 0 到 59 逐个试 17x − 9 是否是 60 的倍数；同时核对只有一个解。',
  },
  compute() {
    // p1：逐日数
    let dow = 6; // 星期六
    let y = 2000;
    let m = 0;
    let d = 1;
    while (!(y === 2025 && m === 0 && d === 1)) {
      d++;
      if (d > monthDays(y)[m]) {
        d = 1;
        m++;
        if (m === 12) {
          m = 0;
          y++;
        }
      }
      dow = (dow % 7) + 1;
    }
    const p1 = dow;
    const js = new Date(Date.UTC(2025, 0, 1)).getUTCDay();
    if ((js === 0 ? 7 : js) !== p1) throw new Error('p1：逐日数和 Date 对不上');
    if (new Date(Date.UTC(2000, 0, 1)).getUTCDay() !== 6) throw new Error('p1：题面的 2000-01-01 不是星期六');
    let leaps = 0;
    for (let yy = 2000; yy <= 2024; yy++) if (isLeap(yy)) leaps++;
    const total = 25 * 365 + leaps;
    if (((6 - 1 + total) % 7) + 1 !== p1) throw new Error('p1：按天数取余对不上');

    // p2：逐个试逆元
    const reps = [8, -7, 15, 35, 49];
    const p2: number[] = [];
    reps.forEach((a, i) => {
      let inv = false;
      for (let b = 0; b < 12; b++) if (mod(a * b, 12) === 1) inv = true;
      let coprime = true;
      for (let c = 2; c <= 12; c++) if (a % c === 0 && 12 % c === 0) coprime = false;
      if (inv !== coprime) throw new Error(`p2 第 ${i + 1} 项两种算法不一致`);
      if (inv) p2.push(i + 1);
    });

    // p3：逐个代入看不清的那一位
    const digits = [7, 8, 2, 1, 5, -1, 8, 6, 8, 7];
    const ok: number[] = [];
    for (let t = 0; t <= 9; t++) {
      const ds = digits.map((v) => (v < 0 ? t : v));
      const s = ds.reduce((acc, v, i) => acc + (11 - (i + 1)) * v, 0);
      if (s % 11 === 0) ok.push(t);
    }
    if (ok.length !== 1) throw new Error(`p3：合适的数字有 ${ok.length} 个`);

    // p4：逐个试
    const sol: number[] = [];
    for (let x = 0; x < 60; x++) if (mod(17 * x - 9, 60) === 0) sol.push(x);
    if (sol.length !== 1) throw new Error(`p4：解有 ${sol.length} 个`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: ok[0] },
      p4: { type: 'number', value: sol[0] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
