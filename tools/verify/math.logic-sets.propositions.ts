// 独立验算 math.logic-sets.propositions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.logic-sets.propositions.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** n 个字母的全部真假组合，按讲解约定的行序：从全真排到全假，第一个字母变得最慢。 */
function rows(n: number): boolean[][] {
  const out: boolean[][] = [];
  for (let k = 0; k < 2 ** n; k++) {
    out.push(Array.from({ length: n }, (_, i) => ((k >> (n - 1 - i)) & 1) === 0));
  }
  return out;
}

/** 两个复合命题在真值表的每一行都同真假，就逻辑等价。 */
function equivalent(f: (v: boolean[]) => boolean, g: (v: boolean[]) => boolean, n: number): boolean {
  return rows(n).every((v) => f(v) === g(v));
}

export const verification: Verification = {
  lesson: 'math.logic-sets.propositions',
  notes: {
    p1: '普尔西弗的读法写成 ¬(P∧Q∧R)，检察官的读法写成 ¬P∧¬Q∧¬R。五个选项在 8 行真值表上逐行判。第二种算法不碰真值表：只数一个人占了几样（0 到 3），前者是「不到 3 样」，后者是「0 样」，按占的样数重判一遍，两种要一致。顺带数出两种读法判得不一样的行数（6 行），解答里用到。',
    p2: '按讲解的行序列出 P、Q、R 的 8 行，逐行算 ¬P∨(Q∧R)，数为真的行。',
    p3: '把 ¬(P∨¬Q) 和五个选项在 P、Q 的 4 行上逐行比较，每行都相同的算逻辑等价。',
    p4: '（第 1 轮修订后的新题，复核时重写）把「a、b 中至少有一个是正数」写成 a>0 或 b>0，否定是 ¬(a>0 ∨ b>0)；五种说法照字面写成 a、b 的判断式（A：a≤0 且 b≤0，B：a≤0 或 b≤0，C：并非 a、b 都是正数，D：a<0 且 b<0，E：a 不是正数且 b 不是正数），在 a、b ∈ {−2, −1, −0.5, −10⁻⁹, 0, 10⁻⁹, 0.5, 1, 2} 的 81 组取值（含 0，D 靠它判错）上和否定逐个比较，每组都同真假的才算。',
  },
  compute() {
    // p1：第一种算法，8 行真值表
    const his = ([P, Q, R]: boolean[]): boolean => !(P && Q && R);
    const theirs = ([P, Q, R]: boolean[]): boolean => !P && !Q && !R;
    const pulsifer = [true, true, false];
    const byTable = [
      equivalent(his, ([P, Q, R]) => !P && !Q && !R, 3), // A
      equivalent(theirs, ([P, Q, R]) => !(P || Q || R), 3), // B
      equivalent(his, theirs, 3), // C
      !his(pulsifer) && !theirs(pulsifer), // D
      rows(3).every((v) => !theirs(v) || his(v)), // E
    ];
    // 第二种算法：只看占了几样
    const counts = [0, 1, 2, 3];
    const hisN = (n: number): boolean => n < 3;
    const theirsN = (n: number): boolean => n === 0;
    const byCount = [
      counts.every((n) => hisN(n) === (n === 0)), // A 的式子说的是一样也没有
      counts.every((n) => theirsN(n) === !(n >= 1)), // B 的式子说的是并非至少有一样
      counts.every((n) => hisN(n) === theirsN(n)),
      !hisN(2) && !theirsN(2), // 普尔西弗占了两样
      counts.every((n) => !theirsN(n) || hisN(n)),
    ];
    if (byTable.join() !== byCount.join()) throw new Error('p1：两种算法不一致');
    if (rows(3).filter((v) => his(v) !== theirs(v)).length !== 6) throw new Error('p1：判得不一样的应是 6 行');
    const p1 = byTable.flatMap((t, i) => (t ? [i + 1] : []));

    // p2
    const p2 = rows(3).filter(([P, Q, R]) => !P || (Q && R)).length;

    // p3
    const target = ([P, Q]: boolean[]): boolean => !(P || !Q);
    const options3: ((v: boolean[]) => boolean)[] = [
      ([P, Q]) => !P && Q,
      ([P, Q]) => !P || Q,
      ([P, Q]) => Q && !(P && Q),
      ([P, Q]) => !(!Q || P),
      ([P, Q]) => P && !Q,
    ];
    const p3 = options3.flatMap((g, i) => (equivalent(target, g, 2) ? [i + 1] : []));

    // p4
    const vals = [-2, -1, -0.5, -1e-9, 0, 1e-9, 0.5, 1, 2];
    const pts = vals.flatMap((a) => vals.map((b) => [a, b] as const));
    const negation = (a: number, b: number): boolean => !(a > 0 || b > 0);
    const options4: ((a: number, b: number) => boolean)[] = [
      (a, b) => a <= 0 && b <= 0,
      (a, b) => a <= 0 || b <= 0,
      (a, b) => !(a > 0 && b > 0),
      (a, b) => a < 0 && b < 0,
      (a, b) => !(a > 0) && !(b > 0),
    ];
    const p4 = options4.flatMap((g, i) => (pts.every(([a, b]) => g(a, b) === negation(a, b)) ? [i + 1] : []));

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
