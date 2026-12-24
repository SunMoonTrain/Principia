// 独立验算 math.logic-sets.implication 的 p1–p4（简单题、中等题）。
// 只按题意逐条列真值表、在整数的检验集上找反例，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.logic-sets.implication.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const BOOLS = [true, false] as const;

/** 蕴含的真值：只有前件真、后件假时为假。 */
const imp = (p: boolean, q: boolean): boolean => !p || q;

/** 两个由 P、Q 组成的复合命题在 4 种真值组合下是否处处同真同假。 */
function equivalent2(f: (p: boolean, q: boolean) => boolean, g: (p: boolean, q: boolean) => boolean): boolean {
  return BOOLS.every((p) => BOOLS.every((q) => f(p, q) === g(p, q)));
}

/** 整数检验集：-1000 到 1000，覆盖负数、0、1、2 和各种倍数。 */
const INTS: number[] = Array.from({ length: 2001 }, (_, i) => i - 1000);

/** 素数按中学的定义：大于 1、除了 1 和它本身没有别的正因数的正整数；负数、0、1 都不是素数。 */
function isPrime(n: number): boolean {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}

const isOdd = (n: number): boolean => Math.abs(n % 2) === 1;
const divides = (d: number, n: number): boolean => n % d === 0;

/** 「对每个整数 n，cond(n) ⇒ concl(n)」在检验集上是否成立；不成立时返回第一个反例。 */
function forAllInts(cond: (n: number) => boolean, concl: (n: number) => boolean): { holds: boolean; counterexample?: number } {
  for (const n of INTS) if (cond(n) && !concl(n)) return { holds: false, counterexample: n };
  return { holds: true };
}

/** 现行公历的闰年规则，照题面写。 */
const isLeap = (y: number): boolean => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;

export const verification: Verification = {
  lesson: 'math.logic-sets.implication',
  notes: {
    p1: '把 A–E 都看成 P、Q 的复合命题（A：¬Q⇒¬P，B：Q⇒P，C：¬P∨Q，D：¬P⇒¬Q，E：P∧¬Q），在 P、Q 的 4 种真值组合下逐一和 P⇒Q 比真值，处处相同的就逻辑等价。另在整数 -1000..1000 上按 P「6∣n」、Q「3∣n」的实际意思核对：处处为真的恰好也是 A、C（B、D 的反例 n=3，E 处处为假）。',
    p2: '小故「有之不必然，无之必不然」即必要不充分条件。第一种算法：年份取 1 到 4000，闰年照题面的规则判，逐条看「没有它就不是闰年」有没有反例、「有它就是闰年」有没有反例，前者没有、后者有的才算小故。第二种算法：不用题面的规则，让 JavaScript 的 Date（外推的公历）说出这一年 2 月有没有 29 日，再用集合判：闰年的集合真包含在这个选项的集合里，才算。A 的例外 2024，C、D 的例外 2000，B、E 不充分看 1900、2022。',
    p3: '（第 1 轮修订换了 B、E，复核时重写）「X 是 Y 的充分条件」写成 X⇒Y，「X 是 Y 的必要条件」写成 Y⇒X，「只要 X 就 Y」写成 X⇒Y，「只有 X 才 Y」写成 Y⇒X；在整数 -1000..1000 上逐条找反例。A：n²>0⇒n>0，反例 n=-1；B：4∣n²⇒4∣n，反例 n=2；C：12∣n⇒4∣n 无反例；D：n 奇⇒n² 奇 无反例；E：n 素数⇒n>1 无反例（素数按中学定义，只算大于 1 的正整数）。另把「只要」「只有」读反（B 读成 4∣n⇒4∣n²，E 读成 n>1⇒n 素数）再判一遍，B、E 的真假都和照本节读法相反（E 的反例 n=4），确认这两项真正考方向。',
    p4: '枚举 P、Q、R 的 8 种真值组合，按「前件真、后件假才假」算两个式子的真值，分别数为真的组合数。',
  },
  compute() {
    // p1：哪些和 P⇒Q 逻辑等价（按复合命题的真值表）
    const forms: ((p: boolean, q: boolean) => boolean)[] = [
      (p, q) => imp(!q, !p), // A 若非 Q 则非 P
      (p, q) => imp(q, p), // B 若 Q 则 P
      (p, q) => !p || q, // C 非 P 或 Q
      (p, q) => imp(!p, !q), // D 若非 P 则非 Q
      (p, q) => p && !q, // E P 且非 Q
    ];
    const p1 = forms.flatMap((f, i) => (equivalent2(f, imp) ? [i + 1] : []));
    // 旁证：按 6∣n、3∣n 的实际意思，在整数上处处为真的也应是同一组
    const P = (n: number): boolean => divides(6, n);
    const Q = (n: number): boolean => divides(3, n);
    const p1Actual = forms.flatMap((f, i) => (INTS.every((n) => f(P(n), Q(n))) ? [i + 1] : []));
    if (p1Actual.join(',') !== p1.join(',')) throw new Error(`p1 两种读法不一致：真值表 ${p1}，整数上 ${p1Actual}`);

    // p2：哪些是「这一年是闰年」的小故
    const YEARS = Array.from({ length: 4000 }, (_, i) => i + 1);
    const causes: ((y: number) => boolean)[] = [
      (y) => y % 400 === 0, // A
      (y) => y % 4 === 0, // B
      (y) => y % 100 !== 0, // C
      (y) => y % 4 === 0 && y % 100 !== 0, // D
      (y) => y % 2 === 0, // E
    ];
    const p2 = causes.flatMap((c, i) => {
      const without = YEARS.every((y) => c(y) || !isLeap(y)); // 无之必不然
      const enough = YEARS.every((y) => !c(y) || isLeap(y)); // 有之必然
      return without && !enough ? [i + 1] : [];
    });
    // 第二种算法：由 Date 得到闰年的集合，看真包含
    const leapByDate = YEARS.filter((y) => {
      const d = new Date(Date.UTC(2000, 1, 1));
      d.setUTCFullYear(y, 1, 29);
      return d.getUTCMonth() === 1;
    });
    const p2Sets = causes.flatMap((c, i) => {
      const having = new Set(YEARS.filter(c));
      return leapByDate.every((y) => having.has(y)) && having.size > leapByDate.length ? [i + 1] : [];
    });
    if (p2.join() !== p2Sets.join()) throw new Error(`p2 两种算法不一致：${p2}，${p2Sets}`);

    // p3：逐条在整数上找反例
    const claims = [
      forAllInts((n) => n * n > 0, (n) => n > 0), // A：「n>0」是「n²>0」的必要条件：n²>0 ⇒ n>0
      forAllInts((n) => divides(4, n * n), (n) => divides(4, n)), // B：只要 n² 是 4 的倍数，n 就是 4 的倍数
      forAllInts((n) => divides(12, n), (n) => divides(4, n)), // C：12∣n 是 4∣n 的充分条件
      forAllInts(isOdd, (n) => isOdd(n * n)), // D：「n² 奇」是「n 奇」的必要条件：n 奇 ⇒ n² 奇
      forAllInts(isPrime, (n) => n > 1), // E：只有 n>1，n 才是素数：n 素数 ⇒ n>1
    ];
    const p3 = claims.flatMap((c, i) => (c.holds ? [i + 1] : []));
    // 旁证：把 B、E 的「只要」「只有」读反，真假应当正好相反，这两项才真正考方向
    const bReversed = forAllInts((n) => divides(4, n), (n) => divides(4, n * n)).holds;
    const eReversed = forAllInts((n) => n > 1, isPrime).holds;
    if (bReversed === claims[1].holds || eReversed === claims[4].holds) throw new Error('p3 的 B、E 读反方向后真假没有变，考不出方向');

    // p4：8 种组合里分别有几种使两式为真
    let first = 0;
    let second = 0;
    for (const p of BOOLS)
      for (const q of BOOLS)
        for (const r of BOOLS) {
          if (imp(imp(p, q), r)) first++;
          if (imp(p, imp(q, r))) second++;
        }

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'tuple', value: [first, second] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
