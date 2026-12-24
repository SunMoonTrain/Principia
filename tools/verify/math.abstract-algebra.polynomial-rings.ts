// 独立验算 math.abstract-algebra.polynomial-rings 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不用这一节的定理（根的个数、插值公式、费马的分解），能穷举的一律穷举。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.polynomial-rings.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** p1：两个等腰三角形共用底边 base，腰长 leg1、leg2。放在底边两侧得面积之和，放在同一侧得面积之差。 */
function kiteAreas(base: number, leg1: number, leg2: number): [number, number] {
  const area = (leg: number): number => (base / 2) * Math.sqrt(leg * leg - (base / 2) ** 2);
  return [area(leg1) + area(leg2), Math.abs(area(leg1) - area(leg2))];
}

/** p2：有没有首一的 degree 次整系数多项式，在每个整数处的值都是 m 的倍数。系数和 x 都只要看除以 m 的余数，逐个穷举。 */
function monicVanishes(degree: number, m: number): boolean {
  const total = m ** degree;
  for (let code = 0; code < total; code++) {
    let good = true;
    for (let x = 0; x < m && good; x++) {
      let value = 1;
      let rest = code;
      for (let k = 0; k < degree; k++) {
        value = (value * x + (rest % m)) % m;
        rest = Math.floor(rest / m);
      }
      good = value === 0;
    }
    if (good) return true;
  }
  return false;
}

/** p3：一串 0、1 当作 Z_2 上的多项式，能不能写成 除式 x 某个 10 次以下的多项式。先把倍数全部列出来。 */
function codewords(divisor: number, contentBits: number): Set<number> {
  const words = new Set<number>();
  for (let q = 0; q < 2 ** contentBits; q++) {
    let product = 0;
    for (let k = 0; k < contentBits; k++) if ((q >> k) & 1) product ^= divisor << k;
    words.add(product);
  }
  return words;
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.polynomial-rings',
  notes: {
    p1:
      '从 -5000 到 5000 逐个整数代进方程（BigInt），得 4 个根；方程是 4 次的，再用两根之积、平方和核对左边恰好等于四个一次因式之积乘 -1，所以没有别的实数根。另用几何核对：高 36 和 20，面积之和 840，之差 240。',
    p2:
      '30：1 到 4 次的首一多项式，系数取遍 0..29，全部穷举，没有一个合要求；5 次用 x(x-1)(x-2)(x-3)(x-4) 核对。31：d 次首一整系数多项式的 d 阶差分恒等于 d!（用随机的整系数多项式核对过），值全是 31 的倍数时 d! 也得是，最小的 d 是 31；31 次用 x^31-x 对 0..30 逐个核对。',
    p3:
      '第一个数：列出除式的全部 2^11 个倍数，再把收到的串逐位翻一次，看翻哪一位落在里面，核对恰好一位。后两个数：换了除式再列全部倍数，两个位置各放一个 1 的串落在里面，就是这两位单独出错时余式一样；另用逐位长除求 15 位各自的余式，两种办法核对一致。',
    p4: '穷举 31^3 个次数不超过 2 的多项式当作真的，再穷举由三个报出的值还原的多项式（列表查），留下「还原出 10」的，核对真秘密只有一个值。',
  },
  compute() {
    // p1
    const lhs = (x: bigint): bigint => -(x ** 4n) + 763200n * x ** 2n - 40642560000n;
    const roots: number[] = [];
    for (let x = -5000; x <= 5000; x++) if (lhs(BigInt(x)) === 0n) roots.push(x);
    for (let t = -7n; t <= 7n; t++) {
      const product = roots.reduce((u, r) => u * (t - BigInt(r)), -1n);
      if (product !== lhs(t)) throw new Error('p1：四个一次因式乘不回原式');
    }
    const other = roots.find((r) => r > 0 && r !== 840);
    if (other === undefined) throw new Error('p1：没有另一个正根');
    const [sum, difference] = kiteAreas(30, 39, 25);
    if (sum !== 840 || difference !== other) throw new Error('p1：和几何算出来的面积对不上');

    // p2
    let first = 1;
    while (first < 5 && !monicVanishes(first, 30)) first++;
    for (let x = -60; x <= 60; x++)
      if ((x * (x - 1) * (x - 2) * (x - 3) * (x - 4)) % 30 !== 0) throw new Error('p2：五个相邻整数的积不是 30 的倍数');
    // d 阶差分恒等于 d!，拿小的 d 和几组系数核对
    for (let d = 1; d <= 8; d++)
      for (let seed = 1; seed <= 5; seed++) {
        const f = (x: number): number => {
          let v = 1;
          for (let k = 0; k < d; k++) v = v * x + (((seed * 7 + k * 5) % 11) - 5);
          return v;
        };
        let row = Array.from({ length: d + 1 }, (_unused, x) => f(x));
        let factorial = 1;
        for (let k = 1; k <= d; k++) {
          row = row.slice(1).map((v, i) => v - (row[i] ?? 0));
          factorial *= k;
        }
        if (row[0] !== factorial) throw new Error(`p2：${d} 阶差分不等于 ${d}!`);
      }
    let second = 1;
    for (let factorial = 1n; ; second++) {
      factorial *= BigInt(second);
      if (factorial % 31n === 0n) break;
    }
    for (let x = 0n; x < 31n; x++) if ((x ** BigInt(second) - x) % 31n !== 0n) throw new Error('p2：x^31-x 不合要求');

    // p3
    const received = '110000110000100';
    const words = codewords(0b10011, 11);
    const wrong: number[] = [];
    for (let place = 1; place <= 15; place++)
      if (words.has(parseInt(received, 2) ^ (1 << (15 - place)))) wrong.push(place);
    if (wrong.length !== 1 || words.has(parseInt(received, 2))) throw new Error('p3：出错的位置不是恰好一个');
    const first3 = wrong[0] as number;
    const bit = (place: number): number => 1 << (15 - place);
    const places = Array.from({ length: 15 }, (_unused, i) => i + 1);
    const otherWords = codewords(0b11111, 11);
    const twins = places.filter((place) => place !== first3 && otherWords.has(bit(place) ^ bit(first3)));
    const remainder = (word: number, divisor: number): number => {
      for (let k = 14; k >= 4; k--) if ((word >> k) & 1) word ^= divisor << (k - 4);
      return word;
    };
    if (remainder(parseInt(received, 2), 0b10011) !== remainder(bit(first3), 0b10011)) throw new Error('p3：长除对不上');
    const twinsByDivision = places.filter(
      (place) => place !== first3 && remainder(bit(place), 0b11111) === remainder(bit(first3), 0b11111),
    );
    if (twins.length !== 2 || twins.join() !== twinsByDivision.join()) throw new Error('p3：余式相同的位置对不上');

    // p4
    const p = 31;
    const value = (c0: number, c1: number, c2: number, x: number): number => (c0 + c1 * x + c2 * x * x) % p;
    const secretOf = new Map<string, number>();
    for (let c0 = 0; c0 < p; c0++)
      for (let c1 = 0; c1 < p; c1++)
        for (let c2 = 0; c2 < p; c2++) secretOf.set([1, 2, 5].map((x) => value(c0, c1, c2, x)).join(), c0);
    if (secretOf.size !== p ** 3) throw new Error('p4：三个值定不下多项式');
    const secrets = new Set<number>();
    for (const [shares, secret] of secretOf) {
      const [s1, s2, s5] = shares.split(',').map(Number) as [number, number, number];
      if (secretOf.get([s1, (s2 + 1) % p, s5].join()) === 10) secrets.add(secret);
    }
    if (secrets.size !== 1) throw new Error('p4：真的秘密定不下来');

    return {
      p1: { type: 'tuple', value: [roots.length, other] },
      p2: { type: 'tuple', value: [first, second] },
      p3: { type: 'tuple', value: [first3, ...twins] },
      p4: { type: 'number', value: [...secrets][0] as number },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
