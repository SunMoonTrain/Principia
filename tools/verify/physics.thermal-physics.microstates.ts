// 独立验算 physics.thermal-physics.microstates 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.microstates.ts
// 四道题都把微观态逐个列出来数，不用组合数、隔板法的公式；公式只在最后拿来对照枚举。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

/** 组合数 C(n, k)，只用来对照枚举。 */
function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1);
  return Math.round(r);
}

/** 二进制里 1 的个数。 */
function ones(m: number): number {
  let c = 0;
  for (let x = m; x > 0; x >>= 1) c += x & 1;
  return c;
}

/** 把 q 份能量分给 N 个振子的全部分法，逐个交给 visit；返回个数。 */
function forEachSharing(N: number, q: number, visit: (s: number[]) => void): number {
  const cur: number[] = new Array<number>(N).fill(0);
  let count = 0;
  const rec = (i: number, left: number): void => {
    if (i === N - 1) {
      cur[i] = left;
      count++;
      visit(cur);
      return;
    }
    for (let k = 0; k <= left; k++) {
      cur[i] = k;
      rec(i + 1, left - k);
    }
  };
  rec(0, q);
  return count;
}

const count = (N: number, q: number): number => forEachSharing(N, q, () => {});

/** 指定的一个振子（第 1 个）至少有 m 份的概率，各种分法机会相等。 */
function pAtLeast(N: number, q: number, m: number): { fav: number; all: number } {
  let fav = 0;
  const all = forEachSharing(N, q, (s) => {
    if (s[0] >= m) fav++;
  });
  return { fav, all };
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.microstates',
  notes: {
    p1: '列出 9 个小磁针的 2⁹ = 512 种朝向，逐个算「朝上的个数 − 朝下的个数」，数恰好等于 3 的。',
    p2:
      '在小系统上逐条找反例。A：两能级系统 N = 1–10 的多重性逐个枚举，看 n₁ 每加 1 是不是都变大；B：N = 2–6、q = 0–8 的爱因斯坦固体逐个枚举，看加一份是不是都变大（N = 1 时不变，所以选项里的「至少 2 个」少不得）；' +
      'C：例子取 6 个小磁针按朝上的个数分类，每个微观态的机会都是 1/64，不随所在宏观态的大小变；D：N = 1–8、q = 1 逐个枚举；' +
      'E：4 个小磁针先只量总共几个朝上，再多量左边两个里几个朝上，看有没有哪个宏观态的多重性变大。',
    p3: '把 9 份能量分给 3 个、6 个振子的分法全部列出来（55 种、2002 种），数第 1 个振子至少有 6 份的，求两个概率之比。',
    p4: '16 个格点里选 8 个放铜，枚举全部 2¹⁶ 个子集里恰有 8 个元素的 12870 个，按甲、乙两类上铜原子个数之差的绝对值 d 归类，找个数最多的 d。',
  },
  compute() {
    // p1
    let p1 = 0;
    for (let m = 0; m < 1 << 9; m++) if (ones(m) - (9 - ones(m)) === 3) p1++;
    check(p1 === choose(9, 6), 'p1 枚举和 C(9,6) 一致');

    // p2
    let optA = true;
    for (let N = 1; N <= 10; N++) {
      const w = new Array<number>(N + 1).fill(0);
      for (let m = 0; m < 1 << N; m++) w[ones(m)]++;
      for (let k = 0; k < N; k++) if (w[k + 1] <= w[k]) optA = false;
    }
    let optB = true;
    for (let N = 2; N <= 6; N++) for (let q = 0; q <= 8; q++) if (count(N, q + 1) <= count(N, q)) optB = false;
    check(count(1, 5) === count(1, 4), 'p2 B 只有 1 个振子时多重性不变，条件少不得');
    // C：等概率假设规定每个能到达的微观态机会相等，和它所在宏观态的大小无关
    const w6 = new Array<number>(7).fill(0);
    for (let m = 0; m < 64; m++) w6[ones(m)]++;
    const perMicro = w6.map((w) => w / 64 / w);
    const optC = perMicro.some((x) => Math.abs(x - perMicro[0]) > 1e-15);
    let optD = true;
    for (let N = 1; N <= 8; N++) if (count(N, 1) !== N) optD = false;
    // E：多量一个量，宏观态只会分得更细
    const coarse = new Map<number, number>();
    const fine = new Map<string, number>();
    for (let m = 0; m < 16; m++) {
      const up = ones(m);
      const left = ones(m & 3);
      coarse.set(up, (coarse.get(up) ?? 0) + 1);
      fine.set(`${up},${left}`, (fine.get(`${up},${left}`) ?? 0) + 1);
    }
    let optE = true;
    for (const [key, w] of fine) if (w <= (coarse.get(Number(key.split(',')[0])) ?? 0)) optE = false;
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const three = pAtLeast(3, 9, 6);
    const six = pAtLeast(6, 9, 6);
    check(three.fav === 10 && three.all === 55, 'p3 三个振子 10/55');
    check(six.fav === 56 && six.all === 2002, 'p3 六个振子 56/2002');
    const p3 = three.fav / three.all / (six.fav / six.all);

    // p4：低 8 位是甲类格点，高 8 位是乙类
    const byD = new Map<number, number>();
    let all = 0;
    for (let m = 0; m < 1 << 16; m++) {
      if (ones(m) !== 8) continue;
      all++;
      const d = Math.abs(ones(m & 255) - ones(m >> 8));
      byD.set(d, (byD.get(d) ?? 0) + 1);
    }
    check(all === choose(16, 8), 'p4 总数 12870');
    const best = [...byD].sort((x, y) => y[1] - x[1]);
    check(best[0][1] > best[1][1], 'p4 最可能的 d 唯一');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [best[0][0], best[0][1] / all] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
