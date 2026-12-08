// 独立验算 math.probability.distribution-functions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.distribution-functions.ts
//
// 数值题每题走两条路，两条都要对上才交出答案：
//   甲：只用分布函数的式子，F(b) − F(a)、F(x) − F(x−)、1 − F(x−) 这类，左极限按分段的写法精确写出，用有理数（BigInt 分子分母）算；
//   乙：造一个分布函数正好是 F 的随机变量，再数样本点：Ω 取 (0, 1) 里 N 个等距的中点、等可能，
//       X(ω) = inf{x : F(x) ≥ ω}（广义逆，对 F 二分求），数 X 落进所问区间的样本点占多少；误差在 1/N 量级。
//       乙只调用 F 本身（浮点），不用甲推出的跳跃、左极限，所以是另一条路。
// 选择题 p2 逐个选项数值地查四条性质（单调不减、−∞ 处趋于 0、+∞ 处趋于 1、处处右连续），
// 并对判为是的选项照乙的办法造出随机变量，核对 P(X ≤ x) 和 F(x) 在一串点上相等。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

// ---- 精确的有理数 ----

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
  eq(o: Frac): boolean {
    return this.n === o.n && this.d === o.d;
  }
  lt(o: Frac): boolean {
    return this.n * o.d < o.n * this.d;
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
const Q = (n: number, d = 1): Frac => new Frac(BigInt(n), BigInt(d));
const ZERO = Q(0);
const ONE = Q(1);

// ---- 乙：广义逆造随机变量，数样本点 ----

/** inf{x : F(x) ≥ u}，在 [lo, hi] 上二分；要求 F(lo) < u ≤ F(hi)。 */
function quantile(F: (x: number) => number, u: number, lo: number, hi: number): number {
  if (!(F(lo) < u) || !(F(hi) >= u)) throw new Error(`二分的起点不对：u = ${u}`);
  for (let k = 0; k < 200 && hi - lo > 1e-12 * (1 + Math.abs(hi)); k++) {
    const m = (lo + hi) / 2;
    if (F(m) >= u) hi = m;
    else lo = m;
  }
  return hi;
}

/** Ω = {(i + ½)/N}，等可能；X(ω) 是 F 的广义逆。返回全部样本点上 X 的值。 */
function sampleX(F: (x: number) => number, lo: number, hi: number, N: number): Float64Array {
  const xs = new Float64Array(N);
  for (let i = 0; i < N; i++) xs[i] = quantile(F, (i + 0.5) / N, lo, hi);
  return xs;
}

function fraction(xs: Float64Array, inEvent: (x: number) => boolean): number {
  let c = 0;
  for (const x of xs) if (inEvent(x)) c++;
  return c / xs.length;
}

/** 二分收敛到跳跃点时停在它右边 1e-12 量级；比大小时留 δ 的余量，「X = a」读作 |X − a| < δ。 */
const DELTA = 1e-7;
const N_SAMPLE = 200_000;
const TOL_SAMPLE = 5e-5;

function agree(name: string, exact: Frac, sampled: number): void {
  if (Math.abs(exact.toNumber() - sampled) > TOL_SAMPLE)
    throw new Error(`${name}：甲算出 ${exact}（${exact.toNumber()}），乙数出 ${sampled}，对不上`);
}

// ---- p1：阶梯形的分布函数，0（x<1）、0.15、0.6、1（x≥4） ----

const F1 = (x: number): number => (x < 1 ? 0 : x < 3 ? 0.15 : x < 4 ? 0.6 : 1);
/** 甲：分段的值写成分数；左极限就是左边那一段的值。 */
const F1q = (x: Frac): Frac => (x.lt(Q(1)) ? ZERO : x.lt(Q(3)) ? Q(15, 100) : x.lt(Q(4)) ? Q(60, 100) : ONE);
const F1qLeft = (x: Frac): Frac => (!Q(1).lt(x) ? ZERO : !Q(3).lt(x) ? Q(15, 100) : !Q(4).lt(x) ? Q(60, 100) : ONE);

// ---- p2：五个候选函数 ----

const P2_OPTIONS: ((x: number) => number)[] = [
  (x) => 0.5 + 0.5 * Math.sin(x),
  (x) => (x < 0 ? 0 : x <= 1 ? x / 3 : 1),
  (x) => 1 / (1 + Math.exp(-x)), // 就是 e^x/(1+e^x)，这样写在 x 很大时不溢出
  (x) => (x < 0 ? 0 : (1 + x) / (2 + x)),
  (x) => (x < 0 ? 0.5 : 1),
];

/** 检验点：[-20, 20] 上步长 1/64 的格点（含 0、1 这些分段点），外加几个更远的点。 */
const GRID: number[] = (() => {
  const g: number[] = [];
  for (let i = -20 * 64; i <= 20 * 64; i++) g.push(i / 64);
  return [-1e4, -1e3, -100, ...g, 100, 1e3, 1e4];
})();

interface Props {
  monotone: boolean;
  limMinus: boolean;
  limPlus: boolean;
  rightCont: boolean;
}

function checkProps(F: (x: number) => number): Props {
  let monotone = true;
  for (let i = 1; i < GRID.length; i++) if (F(GRID[i]) < F(GRID[i - 1]) - 1e-12) monotone = false;
  // 极限：在一串越来越远的点上，值都要贴近 0（或 1），而且越来越近；只看一个点会被 sin 这类碰巧蒙过
  const far = [50, 100, 200, 400, 800, 1600, 3200, 6400];
  const limMinus = far.every((t) => Math.abs(F(-t)) < 0.03) && Math.abs(F(-6400)) < 1e-3;
  const limPlus = far.every((t) => Math.abs(F(t) - 1) < 0.03) && Math.abs(F(6400) - 1) < 1e-3;
  // 右连续：每个格点 x 处，F(x + h) 在 h = 1e-6、1e-8、1e-10 时都贴近 F(x)
  let rightCont = true;
  for (const x of GRID)
    for (const h of [1e-6, 1e-8, 1e-10]) if (Math.abs(F(x + h) - F(x)) > 1e-5) rightCont = false;
  return { monotone, limMinus, limPlus, rightCont };
}

// ---- p3：x ≥ 0 时 F(x) = c − k/(1+x)，P(X = 0) = 1/4 ----

/** 甲：c 由 +∞ 处的极限定（−k/(1+x) → 0，所以极限就是 c，得 c = 1）；P(X = 0) = F(0) − F(0−) = (c − k) − 0，得 k。 */
function solveP3(): { c: Frac; k: Frac } {
  const c = ONE;
  const k = c.sub(Q(1, 4));
  return { c, k };
}

// ---- p4：0（x<0）、x/4（0≤x<1）、1/2、11/12、1（x≥3） ----

const F4 = (x: number): number => (x < 0 ? 0 : x < 1 ? x / 4 : x < 2 ? 0.5 : x < 3 ? 11 / 12 : 1);
const F4q = (x: Frac): Frac =>
  x.lt(ZERO) ? ZERO : x.lt(Q(1)) ? x.div(Q(4)) : x.lt(Q(2)) ? Q(1, 2) : x.lt(Q(3)) ? Q(11, 12) : ONE;
/** 左极限：在分段点 a 处取左边那一段在 a 的值（x/4 那一段是连续的，左极限照式子代 a）。 */
const F4qLeft = (x: Frac): Frac =>
  !ZERO.lt(x) ? ZERO : !Q(1).lt(x) ? x.div(Q(4)) : !Q(2).lt(x) ? Q(1, 2) : !Q(3).lt(x) ? Q(11, 12) : ONE;

export const verification: Verification = {
  lesson: 'math.probability.distribution-functions',
  notes: {
    p1:
      '甲：P(X=3) = F(3) − F(3−) = 0.6 − 0.15，P(X≥3) = 1 − P(X<3) = 1 − F(3−) = 1 − 0.15，用分数算。' +
      '乙：Ω 取 (0,1) 里 20 万个等距中点、X 取 F 的广义逆，数 |X−3| < 1e-7、X > 3 − 1e-7 的样本点占多少，和甲差不过 5e-5。' +
      '另核：三个跳跃 0.15、0.45、0.4 加起来是 1。',
    p2:
      '五个选项逐个数值查四条：[-20,20] 上步长 1/64 的格点（含分段点 0、1）和 ±100、±1000、±10000 上查单调不减；' +
      '在 ±50 到 ±6400 一串点上查趋于 0、1；每个格点上 h = 1e-6、1e-8、1e-10 时查 F(x+h) 贴近 F(x)（右连续）。' +
      'A 不单调、两端没有极限；B 在 x=1 处 F(1)=1/3 而右极限是 1，不右连续；E 在 −∞ 处趋于 1/2。' +
      'C（逻辑斯谛函数，写成 1/(1+e^{−x}) 免得溢出）、D（0 处跳 1/2，x≥0 时 1 − 1/(2+x)）四条都满足；' +
      '再用乙的办法对 C、D 造出随机变量（20 万个样本点），在 −3 到 6 的一串点上核对 P(X≤x) 和 F(x) 差不过 5e-5，确实是分布函数。',
    p3:
      '甲：x→+∞ 时 k/(1+x)→0，F 的极限是 c，所以 c = 1；P(X=0) = F(0) − F(0−) = c − k − 0 = 1/4，k = 3/4；' +
      'P(1<X≤3) = F(3) − F(1) = (1 − 3/16) − (1 − 3/8) = 3/16。核对这样的 F 确是分布函数：k>0 时 1 − k/(1+x) 递增、F(0) = 1/4 ≥ 0、右连续。' +
      '乙：照 c=1、k=3/4 的 F 造随机变量数样本点（1 + 1e-7 < X < 3 + 1e-7），并核对 0 处的跳跃数出来是 1/4。',
    p4:
      '甲：P(½<X<2) = F(2−) − F(½) = ½ − ⅛ = 3/8；P(1≤X≤2) = F(2) − F(1−) = 11/12 − ¼ = 2/3，左极限按分段写出，用分数算。' +
      '另核：[0,1) 上连续地分到 ¼，1、2、3 处跳 ¼、5/12、1/12，合起来是 1；按这几块拆着加也得 3/8、2/3。' +
      '乙：广义逆造随机变量，数 ½ + 1e-7 < X < 2 − 1e-7、1 − 1e-7 < X < 2 + 1e-7 的样本点。',
  },
  compute() {
    // ---- p1 ----
    const p1a = F1q(Q(3)).sub(F1qLeft(Q(3)));
    const p1b = ONE.sub(F1qLeft(Q(3)));
    const jumps1 = [Q(1), Q(3), Q(4)].map((a) => F1q(a).sub(F1qLeft(a)));
    if (!jumps1.reduce((s, j) => s.add(j), ZERO).eq(ONE)) throw new Error('p1：跳跃加起来不是 1');
    {
      const xs = sampleX(F1, 0, 10, N_SAMPLE);
      agree('p1 P(X=3)', p1a, fraction(xs, (x) => Math.abs(x - 3) < DELTA));
      agree('p1 P(X≥3)', p1b, fraction(xs, (x) => x > 3 - DELTA));
    }

    // ---- p2 ----
    const props = P2_OPTIONS.map(checkProps);
    const chosen = props.flatMap((p, i) => (p.monotone && p.limMinus && p.limPlus && p.rightCont ? [i + 1] : []));
    // 手算的判断：A 不单调（也没有极限），B 不右连续，E 左端极限不是 0；脚本得出的毛病要和它一致
    const expectFail: Partial<Record<number, keyof Props>> = { 0: 'monotone', 1: 'rightCont', 4: 'limMinus' };
    for (const [i, key] of Object.entries(expectFail)) {
      if (props[Number(i)][key as keyof Props]) throw new Error(`p2：选项 ${'ABCDE'[Number(i)]} 的 ${key} 没查出毛病`);
    }
    if (!props[1].monotone || !props[1].limMinus || !props[1].limPlus) throw new Error('p2：B 除右连续外的三条应当都满足');
    for (const i of chosen) {
      const F = P2_OPTIONS[i - 1];
      const xs = sampleX(F, -1e6, 1e6, N_SAMPLE);
      for (const t of [-3, -1, -0.5, 0, 0.25, 0.5, 1, 2, 3, 6]) {
        const emp = fraction(xs, (x) => x <= t + DELTA);
        if (Math.abs(emp - F(t)) > TOL_SAMPLE)
          throw new Error(`p2：选项 ${'ABCDE'[i - 1]} 造出的随机变量在 x=${t} 处 P(X≤x)=${emp}，F=${F(t)}`);
      }
    }

    // ---- p3 ----
    const { c, k } = solveP3();
    const F3q = (x: Frac): Frac => (x.lt(ZERO) ? ZERO : c.sub(k.div(ONE.add(x))));
    if (!F3q(ZERO).sub(ZERO).eq(Q(1, 4))) throw new Error('p3：P(X=0) 不是 1/4');
    if (!ZERO.lt(k)) throw new Error('p3：k 不是正数，F 不单调');
    const p3 = F3q(Q(3)).sub(F3q(Q(1)));
    {
      const F3 = (x: number): number => (x < 0 ? 0 : c.toNumber() - k.toNumber() / (1 + x));
      const xs = sampleX(F3, -1, 1e9, N_SAMPLE);
      agree('p3 P(X=0)', Q(1, 4), fraction(xs, (x) => Math.abs(x) < DELTA));
      agree('p3 P(1<X≤3)', p3, fraction(xs, (x) => x > 1 + DELTA && x < 3 + DELTA));
    }

    // ---- p4 ----
    const p4a = F4qLeft(Q(2)).sub(F4q(Q(1, 2)));
    const p4b = F4q(Q(2)).sub(F4qLeft(Q(1)));
    {
      // 拆成几块再加：连续部分在 (½, 1) 上是 (1 − ½)/4，1、2 处的跳跃
      const jump = (a: Frac): Frac => F4q(a).sub(F4qLeft(a));
      const cont = (a: Frac, b: Frac): Frac => b.sub(a).div(Q(4)); // [0,1) 里的连续部分
      const total = cont(ZERO, Q(1)).add(jump(Q(1))).add(jump(Q(2))).add(jump(Q(3)));
      if (!total.eq(ONE)) throw new Error('p4：各块加起来不是 1');
      if (!cont(Q(1, 2), Q(1)).add(jump(Q(1))).eq(p4a)) throw new Error('p4：P(½<X<2) 两种算法不一致');
      if (!jump(Q(1)).add(jump(Q(2))).eq(p4b)) throw new Error('p4：P(1≤X≤2) 两种算法不一致');
      const xs = sampleX(F4, -1, 10, N_SAMPLE);
      agree('p4 P(½<X<2)', p4a, fraction(xs, (x) => x > 0.5 + DELTA && x < 2 - DELTA));
      agree('p4 P(1≤X≤2)', p4b, fraction(xs, (x) => x > 1 - DELTA && x < 2 + DELTA));
    }

    return {
      p1: { type: 'tuple', value: [p1a.toNumber(), p1b.toNumber()] },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'number', value: p3.toNumber() },
      p4: { type: 'tuple', value: [p4a.toNumber(), p4b.toNumber()] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
