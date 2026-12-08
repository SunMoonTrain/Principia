// 独立验算 math.probability.conditional-probability 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.conditional-probability.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 精确的有理数（BigInt 分子分母） ----

class Frac {
  readonly n: bigint;
  readonly d: bigint;
  constructor(n: bigint, d: bigint = 1n) {
    if (d === 0n) throw new Error('分母为 0');
    if (d < 0n) {
      n = -n;
      d = -d;
    }
    const g = gcd(n < 0n ? -n : n, d);
    this.n = g === 0n ? 0n : n / g;
    this.d = g === 0n ? 1n : d / g;
  }
  add(o: Frac): Frac {
    return new Frac(this.n * o.d + o.n * this.d, this.d * o.d);
  }
  sub(o: Frac): Frac {
    return new Frac(this.n * o.d - o.n * this.d, this.d * o.d);
  }
  mul(o: Frac): Frac {
    return new Frac(this.n * o.n, this.d * o.d);
  }
  div(o: Frac): Frac {
    return new Frac(this.n * o.d, this.d * o.n);
  }
  isZero(): boolean {
    return this.n === 0n;
  }
  isNeg(): boolean {
    return this.n < 0n;
  }
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  gt(o: Frac): boolean {
    return this.n * o.d > o.n * this.d;
  }
  ge(o: Frac): boolean {
    return this.n * o.d >= o.n * this.d;
  }
  toNumber(): number {
    return Number(this.n) / Number(this.d);
  }
  toString(): string {
    return this.d === 1n ? `${this.n}` : `${this.n}/${this.d}`;
  }
}
function gcd(a: bigint, b: bigint): bigint {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}
const F = (n: number, d = 1): Frac => new Frac(BigInt(n), BigInt(d));
const ZERO = F(0);
const ONE = F(1);

// ---- 有限样本空间：样本点 0..n−1，各点的概率；事件是位掩码 ----

interface Space {
  p: Frac[];
}
function prob(sp: Space, mask: number): Frac {
  let s = ZERO;
  for (let i = 0; i < sp.p.length; i++) if (mask & (1 << i)) s = s.add(sp.p[i]);
  return s;
}
/** P(A | B) = P(A∩B) / P(B)，要求 P(B) > 0。 */
function cond(sp: Space, a: number, b: number): Frac {
  return prob(sp, a & b).div(prob(sp, b));
}
/** 把位掩码写成样本点的集合，如 0b101 → {0, 2}。 */
function setStr(mask: number, n: number): string {
  const pts: number[] = [];
  for (let i = 0; i < n; i++) if (mask & (1 << i)) pts.push(i);
  return pts.length ? `{${pts.join(', ')}}` : '∅';
}

// ---- p2：在所有小的有限样本空间上逐条找反例 ----
// 样本点 3 个，每点的权重取 0..3（不全为 0），归一化成概率；A、B 取遍 8×8 个子集，只留 P(B) > 0 的。
// 权重允许取 0：概率为 0 的样本点是公理允许的（「概率为 0 不说明不可能」），A 项的反例要靠它。

interface P2Result {
  label: string;
  holds: boolean;
  counterexample?: string;
  checked: number;
}

function p2Search(): P2Result[] {
  const n = 3;
  const full = (1 << n) - 1;
  const labels = ['A', 'B', 'C', 'D', 'E'];
  const found: (string | undefined)[] = [undefined, undefined, undefined, undefined, undefined];
  let checked = 0;
  for (let w0 = 0; w0 <= 3; w0++)
    for (let w1 = 0; w1 <= 3; w1++)
      for (let w2 = 0; w2 <= 3; w2++) {
        const tot = w0 + w1 + w2;
        if (tot === 0) continue;
        const sp: Space = { p: [F(w0, tot), F(w1, tot), F(w2, tot)] };
        for (let a = 0; a <= full; a++)
          for (let b = 0; b <= full; b++) {
            const pb = prob(sp, b);
            if (pb.isZero()) continue;
            checked++;
            const pa = prob(sp, a);
            const pab = prob(sp, a & b);
            const pAgB = pab.div(pb);
            const ac = full & ~a;
            const desc = `权重 (${w0}, ${w1}, ${w2})，A = ${setStr(a, n)}，B = ${setStr(b, n)}`;
            // A：P(A|B) = 1 ⇒ B ⊆ A
            if (pAgB.eq(ONE) && (b & ~a) !== 0 && !found[0]) found[0] = desc;
            // B：P(A|B) > P(A) ⇒ P(Aᶜ|B) > P(Aᶜ)
            if (pAgB.gt(pa) && !cond(sp, ac, b).gt(prob(sp, ac)) && !found[1]) found[1] = desc;
            // C：P(A|B) ≥ P(A∩B)
            if (!pAgB.ge(pab) && !found[2]) found[2] = desc;
            // D：P(A∪B | B) = 1
            if (!cond(sp, a | b, b).eq(ONE) && !found[3]) found[3] = desc;
            // E：A ⊆ B ⇒ P(A|B) = P(A)/P(B)
            if ((a & ~b) === 0 && !pAgB.eq(pa.div(pb)) && !found[4]) found[4] = desc;
          }
      }
  return labels.map((label, i) => ({ label, holds: !found[i], counterexample: found[i], checked }));
}

// ---- p3：不放回地逐件抽检，枚举前三次抽到的有序三元组（10·9·8 个，等可能） ----

function p3Count(): { hit: number; total: number } {
  const N = 10;
  const isDefective = (i: number): boolean => i < 3; // 0、1、2 号是次品
  let hit = 0;
  let total = 0;
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      if (j === i) continue;
      for (let k = 0; k < N; k++) {
        if (k === i || k === j) continue;
        total++;
        if (!isDefective(i) && !isDefective(j) && isDefective(k)) hit++;
      }
    }
  return { hit, total };
}

/** 再枚举 10 件的全部排列（3628800 种），按「第一个次品出现在第 3 位」数，和三元组的结果对照。 */
function p3Permutations(): { hit: number; total: number } {
  const N = 10;
  const used = new Array<boolean>(N).fill(false);
  const order: number[] = [];
  let hit = 0;
  let total = 0;
  const rec = (): void => {
    if (order.length === N) {
      total++;
      const first = order.findIndex((x) => x < 3);
      if (first === 2) hit++;
      return;
    }
    for (let x = 0; x < N; x++) {
      if (used[x]) continue;
      used[x] = true;
      order.push(x);
      rec();
      order.pop();
      used[x] = false;
    }
  };
  rec();
  return { hit, total };
}

// ---- p4：波利亚罐子，逐次模拟（概率树，精确有理数） ----

function p4Tree(): Frac {
  let total = ZERO;
  const rec = (red: number, white: number, step: number, reds: number, pr: Frac): void => {
    if (step === 3) {
      if (reds === 2) total = total.add(pr);
      return;
    }
    const n = red + white;
    // 摸到红：放回，再添一个红
    rec(red + 1, white, step + 1, reds + 1, pr.mul(F(red, n)));
    // 摸到白：放回，再添一个白
    rec(red, white + 1, step + 1, reds, pr.mul(F(white, n)));
  };
  rec(2, 3, 0, 0, ONE);
  return total;
}

/** 另一种核对：把球都编号（添进的球也编号），枚举每一步摸到哪一个球，等可能，数「恰两次红」的路径。 */
function p4Labelled(): Frac {
  // 每一步的路径数是 5·6·7 = 210，逐条枚举
  let hit = 0;
  let all = 0;
  const rec = (balls: ('R' | 'W')[], step: number, reds: number): void => {
    if (step === 3) {
      all++;
      if (reds === 2) hit++;
      return;
    }
    for (let i = 0; i < balls.length; i++) {
      const c = balls[i];
      rec([...balls, c], step + 1, reds + (c === 'R' ? 1 : 0));
    }
  };
  rec(['R', 'R', 'W', 'W', 'W'], 0, 0);
  return F(hit, all);
}

export const verification: Verification = {
  lesson: 'math.probability.conditional-probability',
  notes: {
    p1:
      '由有限可加性 P(A∩B) = P(A) + P(B) − P(A∪B) = 0.28（有理数精确），P(A|B) = 0.28/0.7、P(B|A) = 0.28/0.35；' +
      '再造 100 个等可能样本点的具体样本空间（A∩B 28 个、只 A 7 个、只 B 42 个、都不 23 个，查四块非负），按条件概率的定义数点核对。',
    p2:
      '在 3 个样本点、每点权重取 0..3（不全为 0）归一化的全部概率模型上，A、B 取遍 8×8 个子集（只留 P(B) > 0），有理数精确地逐条找反例：' +
      'A 的反例要有概率为 0 的样本点落在 B∖A 里（如权重 (1, 0, ·)，A = {0}、B = {0, 1}），B 的反例是任何 P(A|B) > P(A) 的情形（这时 P(Aᶜ|B) = 1 − P(A|B) < P(Aᶜ)）；' +
      'C（P(B) ≤ 1）、D（(A∪B)∩B = B）、E（A∩B = A）找不到反例，且各有一行的证明。',
    p3:
      '把 10 件编号、0..2 号是次品，枚举前三次抽到的有序三元组（10·9·8 = 720 个，等可能），数「前两件正品、第三件次品」的 7·6·3 = 126 个；' +
      '再枚举 10 件的全部 3628800 个排列、数第一个次品排在第 3 位的，两种结果对照，并和乘法公式 (7/10)(6/9)(3/8) 对照。',
    p4:
      '按题意逐次模拟罐子（摸到什么颜色就放回并添一个同色球），对前三次的 8 条路径用有理数精确地乘出概率，加起「恰两次红」的 3 条；' +
      '再把每个球（含添进的）都编号、每一步等可能摸到其中一个，枚举 5·6·7 = 210 条路径数点，两种结果对照。',
  },
  compute() {
    // ---- p1 ----
    const pA = F(35, 100);
    const pB = F(70, 100);
    const pAuB = F(77, 100);
    const pAB = pA.add(pB).sub(pAuB);
    const onlyA = pA.sub(pAB);
    const onlyB = pB.sub(pAB);
    const none = ONE.sub(pAuB);
    if ([pAB, onlyA, onlyB, none].some((v) => v.isNeg())) throw new Error('p1 的数据不相容（有一块概率为负）');
    const p1a = pAB.div(pB);
    const p1b = pAB.div(pA);
    // 具体样本空间：100 个等可能的点
    const counts = [pAB, onlyA, onlyB, none].map((v) => v.mul(F(100)));
    if (counts.some((v) => v.d !== 1n)) throw new Error('p1 的四块不是 0.01 的整数倍');
    const pts: { a: boolean; b: boolean }[] = [];
    const kinds = [
      { a: true, b: true },
      { a: true, b: false },
      { a: false, b: true },
      { a: false, b: false },
    ];
    counts.forEach((c, i) => {
      for (let t = 0; t < Number(c.n); t++) pts.push(kinds[i]);
    });
    const nA = pts.filter((w) => w.a).length;
    const nB = pts.filter((w) => w.b).length;
    const nAB = pts.filter((w) => w.a && w.b).length;
    const nAuB = pts.filter((w) => w.a || w.b).length;
    if (pts.length !== 100 || nA !== 35 || nB !== 70 || nAuB !== 77) throw new Error('p1 的具体样本空间和题给数据对不上');
    if (!F(nAB, nB).eq(p1a) || !F(nAB, nA).eq(p1b)) throw new Error('p1 数点与公式不一致');

    // ---- p2 ----
    const p2Results = p2Search();
    // 反例必须真的找到（A、B），C、D、E 不该有反例
    if (p2Results[0].holds || p2Results[1].holds) throw new Error('p2 A 或 B 的反例没找到');
    const p2 = p2Results.flatMap((r, i) => (r.holds ? [i + 1] : []));

    // ---- p3 ----
    const t = p3Count();
    const perm = p3Permutations();
    const p3Frac = F(t.hit, t.total);
    if (!F(perm.hit, perm.total).eq(p3Frac)) throw new Error('p3 两种枚举不一致');
    const p3Mult = F(7, 10).mul(F(6, 9)).mul(F(3, 8));
    if (!p3Mult.eq(p3Frac)) throw new Error('p3 与乘法公式不一致');

    // ---- p4 ----
    const p4Frac = p4Tree();
    if (!p4Labelled().eq(p4Frac)) throw new Error('p4 两种算法不一致');

    return {
      p1: { type: 'tuple', value: [p1a.toNumber(), p1b.toNumber()] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3Frac.toNumber() },
      p4: { type: 'number', value: p4Frac.toNumber() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  for (const r of p2Search()) {
    console.log(`p2 ${r.label}：${r.holds ? `在 ${r.checked} 组 (模型, A, B) 上没有反例` : `反例 ${r.counterexample}（样本点记作 0、1、2，权重依次对应）`}`);
  }
  process.exitCode = runVerification(verification) ? 0 : 1;
}
