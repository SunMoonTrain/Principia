// 独立验算 math.logic-sets.direct-proof 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.logic-sets.direct-proof.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** p2 的密文和猜的词，照题面抄。 */
const CIPHER = 'XKTBWSGEQM';
const CRIB = 'WETTER';
/** 已知的只有一条：每一位的原文和密文不同。 */
const possible = (plain: string, cipher: string): boolean => plain.length === cipher.length && [...plain].every((ch, i) => ch !== cipher[i]);

/** 整数 m 除以正整数 d 的余数，取 0 ≤ r < d（负数也这样取）。 */
const mod = (m: bigint, d: bigint): bigint => ((m % d) + d) % d;

export const verification: Verification = {
  lesson: 'math.logic-sets.direct-proof',
  notes: {
    p1:
      '反例要同时满足两条：在取值范围里（是正整数），并且使「2^n > n^2」不成立。逐个选项用 BigInt 算 2^n 和 n^2：' +
      'n = 1 时 2 > 1 成立，不是反例；n = 2、3、4 时 4 ≤ 4、8 ≤ 9、16 ≤ 16，不成立，是反例；n = −1 时 2^n = 1/2 < 1，式子也不成立，' +
      '但 −1 不是正整数，不在命题说的范围里，不算反例（用有理数 1/2 与 1 比较，不用浮点）。另在 n = 1..2000 上扫一遍：不成立的正整数恰好是 2、3、4。',
    p2:
      '已知的只有「每一位的原文和密文不同」。一句话证得出来，就是凡是满足它的原文都使这句话真。' +
      '第一种算法：WETTER 放在第 1 到 5 位，逐位和密文比，有一位相同就排除，得第 1、4、5 位排除（撞在第 3 位 T、第 8 位 E、第 5 位 W），第 2、3 位留着。' +
      '第二种算法：把密文每一位写成「不许是这个字母」的正则式，再拿 WETTER 在各处、其余位填上不撞的字母去匹配，填得出就是可能的。两种要一致。' +
      'A 用一份含 X 的可能原文推翻，D 用从第 3 位开始的可能原文推翻，E 用一份不全是 L、密文缺 L 的例子推翻。',
    p3:
      '对 n = −10000..10000 逐个算 n² 除以 8 的余数（BigInt，余数取 0..7），收集出现过的值，得 {0, 1, 4}。' +
      '余数只由 n 除以 8 的余数决定（(n + 8k)² = n² + 16kn + 64k²），所以扫一个完整周期就够，扫这么多只是核对。',
    p4:
      'n² > 20n + 100 等价于 (n − 10)² > 200。在 n = 1..10^6 上逐个检查，记下不满足的最大正整数（24：576 < 580）；' +
      '当 n ≥ 25 时 n − 10 ≥ 15，(n − 10)² ≥ 225 > 200，而且 n ≥ 10 时 (n − 10)² 随 n 增大，所以 24 以后全部满足。' +
      '于是 N = 24 满足要求；N ≤ 23 时 n = 24 > N 不满足，不行。最小的 N 是 24（是正整数）。',
  },
  compute() {
    // p1：对所有正整数 n，2^n > n^2
    const options1 = [1, 2, 3, 4, -1];
    const holds = (n: number): boolean => {
      // 2^n > n^2；n 为负数时 2^n = 1/2^{-n}，比较 1 > n^2·2^{-n}
      if (n >= 0) return 2n ** BigInt(n) > BigInt(n) ** 2n;
      return 1n > BigInt(n) ** 2n * 2n ** BigInt(-n);
    };
    const inDomain = (n: number): boolean => Number.isInteger(n) && n >= 1;
    const p1 = options1.map((n, i) => (inDomain(n) && !holds(n) ? i + 1 : 0)).filter((i) => i > 0);
    if (holds(-1)) throw new Error('p1：n = −1 时式子应不成立（只是不在取值范围里）');
    const failing: number[] = [];
    for (let n = 1; n <= 2000; n++) if (!holds(n)) failing.push(n);
    if (failing.join(',') !== '2,3,4') throw new Error(`p1：正整数里的反例应恰为 2、3、4，算得 ${failing.join('、')}`);

    // p2：第一种算法，逐位比
    const starts = [0, 1, 2, 3, 4];
    const clash = (k: number): boolean => [...CRIB].some((ch, i) => ch === CIPHER[k + i]);
    const alive = starts.filter((k) => !clash(k));
    // 第二种算法：造得出一份满足已知条件的原文，就排除不掉
    const pattern = new RegExp(`^${[...CIPHER].map((ch) => `[^${ch}]`).join('')}$`);
    const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const place = (k: number): string => {
      const filled = [...CIPHER].map((ch) => [...LETTERS].find((x) => x !== ch) as string);
      [...CRIB].forEach((ch, i) => (filled[k + i] = ch));
      return filled.join('');
    };
    const alive2 = starts.filter((k) => pattern.test(place(k)));
    if (alive.join() !== alive2.join()) throw new Error('p2：两种算法不一致');
    const withX = `A${place(1).slice(1, 9)}X`; // 原文第 10 位是 X
    const longCipher = 'ABCDEFGHIJKMNOPQRSTUVWXYZ'; // 25 个字母，只缺 L
    const longPlain = `B${'L'.repeat(24)}`; // 不全是 L
    const claims2 = [
      !(withX.includes('X') && possible(withX, CIPHER)), // A
      !alive.includes(0), // B：不从第 1 位开始
      !alive.includes(3), // C：不从第 4 位开始
      alive.every((k) => k === 1), // D：在的话就从第 2 位开始
      !(possible(longPlain, longCipher) && !longCipher.includes('L') && /[^L]/.test(longPlain)), // E
    ];
    const p2 = claims2.flatMap((t, i) => (t ? [i + 1] : []));

    // p3：整数的平方除以 8 的余数
    const rem = new Set<number>();
    for (let n = -10000n; n <= 10000n; n++) rem.add(Number(mod(n * n, 8n)));
    const p3 = [...rem].sort((x, y) => x - y);

    // p4：最小的正整数 N，使所有 n > N 都有 n^2 > 20n + 100
    const ok4 = (n: bigint): boolean => n * n > 20n * n + 100n;
    let lastFail = 0n;
    for (let n = 1n; n <= 1_000_000n; n++) if (!ok4(n)) lastFail = n;
    // n ≥ 25 时 (n − 10)² ≥ 225 > 200，且递增：之后全部满足
    for (let n = 25n; n <= 40n; n++) if (!ok4(n)) throw new Error('p4：n ≥ 25 应全部满足');
    const N4 = Number(lastFail);
    if (N4 < 1) throw new Error('p4：N 应是正整数');
    if (ok4(BigInt(N4))) throw new Error('p4：N 本身应不满足，否则 N − 1 也行');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'set', value: p3 },
      p4: { type: 'number', value: N4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
