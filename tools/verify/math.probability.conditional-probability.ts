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

// ---- p3：3 红 2 黑，黑牌一比红牌多就喊停，等不到就押最后一张 ----

/** 走概率树：r、b 是剩下的红牌、黑牌，lead 是翻开的黑牌比红牌多几张；返回从这里起赢的条件概率。 */
function p3Tree(r: number, b: number, lead: number): Frac {
  // 喊停，或者只剩最后一张：赌下一张是红的
  if (lead > 0 || r + b === 1) return F(r, r + b);
  let win = ZERO;
  if (r > 0) win = win.add(F(r, r + b).mul(p3Tree(r - 1, b, lead - 1)));
  if (b > 0) win = win.add(F(b, r + b).mul(p3Tree(r, b - 1, lead + 1)));
  return win;
}

/** 再把 5 张牌编号，枚举全部 5! 个等可能的次序，照他的办法一局一局地玩。0、1、2 号是红牌。 */
function p3Permutations(): { hit: number; total: number } {
  let hit = 0;
  let total = 0;
  const rec = (order: number[]): void => {
    if (order.length < 5) {
      for (let x = 0; x < 5; x++) if (!order.includes(x)) rec([...order, x]);
      return;
    }
    total++;
    let lead = 0;
    let next = 0; // 下一张要翻的位置
    while (next < 4 && lead <= 0) lead += order[next++] < 3 ? -1 : 1;
    if (order[next] < 3) hit++;
  };
  rec([]);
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
      '报错 95 次 = (100 − x) + (51 − x)，解出两样都有的 x = 28，再除以 100 和 51；' +
      '另让 x 取遍 0..51，造 2803 个等可能的样本点（四块依次是有报有、有报无、无报有、无报无），只有一个 x 使报对的是 2708 次，按条件概率的定义数点核对。' +
      '一律报「没有」：(2803 − 51)/2803，另在同一批样本点里数真没有的。',
    p2:
      '在 3 个样本点、每点权重取 0..3（不全为 0）归一化的全部概率模型上，A、B 取遍 8×8 个子集（只留 P(B) > 0），有理数精确地逐条找反例：' +
      'A 的反例要有概率为 0 的样本点落在 B∖A 里（如权重 (1, 0, ·)，A = {0}、B = {0, 1}），B 的反例是任何 P(A|B) > P(A) 的情形（这时 P(Aᶜ|B) = 1 − P(A|B) < P(Aᶜ)）；' +
      'C（P(B) ≤ 1）、D（(A∪B)∩B = B）、E（A∩B = A）找不到反例，且各有一行的证明。',
    p3:
      '照他的办法走概率树（黑牌比红牌多就赌下一张，只剩一张也赌它），用有理数一层一层乘；' +
      '再把 5 张牌编号，枚举 120 个等可能的次序，一局一局玩，数赢的次数，两种结果对照。',
    p4:
      '按题意逐次模拟罐子（摸到什么颜色就放回并添一个同色球），对前三次的 8 条路径用有理数精确地乘出概率，加起「恰两次红」的 3 条；' +
      '再把每个球（含添进的）都编号、每一步等可能摸到其中一个，枚举 5·6·7 = 210 条路径数点，两种结果对照。',
  },
  compute() {
    // ---- p1 ----
    const x = (100 + 51 - (2803 - 2708)) / 2;
    const p1a = F(x, 100);
    const p1b = F(x, 51);
    const p1c = F(2803 - 51, 2803);
    const fits: { a: Frac; b: Frac; c: Frac }[] = [];
    for (let t = 0; t <= 51; t++) {
      // 四块：报有且真有、报有却没有、没报却有、没报也没有
      const pts: { said: boolean; real: boolean }[] = [];
      const kinds = [
        { said: true, real: true },
        { said: true, real: false },
        { said: false, real: true },
        { said: false, real: false },
      ];
      [t, 100 - t, 51 - t, 2803 - 100 - 51 + t].forEach((c, i) => {
        for (let k = 0; k < c; k++) pts.push(kinds[i]);
      });
      if (pts.length !== 2803) throw new Error('p1 样本点不是 2803 个');
      if (pts.filter((w) => w.said === w.real).length !== 2708) continue;
      const said = pts.filter((w) => w.said);
      const real = pts.filter((w) => w.real);
      fits.push({
        a: F(said.filter((w) => w.real).length, said.length),
        b: F(real.filter((w) => w.said).length, real.length),
        c: F(pts.filter((w) => !w.real).length, pts.length),
      });
    }
    if (fits.length !== 1) throw new Error(`p1 有 ${fits.length} 个 x 对得上`);
    if (!fits[0].a.eq(p1a) || !fits[0].b.eq(p1b) || !fits[0].c.eq(p1c)) throw new Error('p1 数点与解出的不一致');

    // ---- p2 ----
    const p2Results = p2Search();
    // 反例必须真的找到（A、B），C、D、E 不该有反例
    if (p2Results[0].holds || p2Results[1].holds) throw new Error('p2 A 或 B 的反例没找到');
    const p2 = p2Results.flatMap((r, i) => (r.holds ? [i + 1] : []));

    // ---- p3 ----
    const perm = p3Permutations();
    const p3Frac = p3Tree(3, 2, 0);
    if (perm.total !== 120 || !F(perm.hit, perm.total).eq(p3Frac)) throw new Error('p3 两种算法不一致');

    // ---- p4 ----
    const p4Frac = p4Tree();
    if (!p4Labelled().eq(p4Frac)) throw new Error('p4 两种算法不一致');

    return {
      p1: { type: 'tuple', value: [p1a.toNumber(), p1b.toNumber(), p1c.toNumber()] },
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
