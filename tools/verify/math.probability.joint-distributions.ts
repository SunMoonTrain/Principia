// 独立验算 math.probability.joint-distributions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.joint-distributions.ts
//
// 每题走两条以上的路，都对上才交出答案：
//   甲：精确计算，用有理数（BigInt 分子分母），不经浮点；
//   乙：不用甲的式子，在细网格上直接数（离散的逐格加、连续的中点法二重求和）；
//   丙：模拟，用固定种子的线性同余发生器造独立的均匀随机数，数事件发生的频率。
// 选择题 p2：每个选项先由题设解出完整的 2×2 联合分布列（D、E 由边缘和 P(X=Y) 三个条件
// 加上总和为 1 解线性方程组，再核解唯一、各格非负），再逐格查是不是行和乘列和。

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
  sign(): number {
    return this.n > 0n ? 1 : this.n < 0n ? -1 : 0;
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
/** 小数字符串转分数，如 "0.15" → 3/20。 */
const D = (s: string): Frac => {
  const [i, f = ''] = s.split('.');
  return new Frac(BigInt(i + f), 10n ** BigInt(f.length));
};

// ---- 固定种子的均匀随机数（丙） ----

function lcg(seed: number): () => number {
  let s = BigInt(seed);
  const a = 6364136223846793005n;
  const c = 1442695040888963407n;
  const m = 1n << 64n;
  return () => {
    s = (a * s + c) % m;
    return Number(s >> 11n) / 2 ** 53;
  };
}

function closeTo(name: string, exact: number, other: number, tol: number): void {
  if (!(Math.abs(exact - other) <= tol)) throw new Error(`${name}：两条路对不上，${exact} 和 ${other}`);
}

// ---- p2：2×2 联合分布列，矩阵 [[p00, p01], [p10, p11]] ----

type Table = [[Frac, Frac], [Frac, Frac]];

function isIndependent(t: Table): boolean {
  const total = t[0][0].add(t[0][1]).add(t[1][0]).add(t[1][1]);
  if (!total.eq(Q(1))) throw new Error('p2：总和不是 1');
  for (const row of t) for (const v of row) if (v.sign() < 0) throw new Error('p2：有负的格');
  const rowSum = [t[0][0].add(t[0][1]), t[1][0].add(t[1][1])];
  const colSum = [t[0][0].add(t[1][0]), t[0][1].add(t[1][1])];
  for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) if (!t[j][k].eq(rowSum[j].mul(colSum[k]))) return false;
  return true;
}

/**
 * D、E 型：X、Y 都服从参数为 p 的两点分布（P(=1) = p），且 P(X=Y) = e。
 * 四个未知数 p00, p01, p10, p11，四个线性条件：
 *   p10 + p11 = p，p01 + p11 = p，p00 + p11 = e，总和 = 1。
 * 用分数做高斯消元解出来（系数矩阵可逆即解唯一），再核各格非负。
 */
function solveBernoulliPair(p: Frac, e: Frac): Table {
  // 变量次序 [p00, p01, p10, p11]
  const A: Frac[][] = [
    [Q(0), Q(0), Q(1), Q(1), p],
    [Q(0), Q(1), Q(0), Q(1), p],
    [Q(1), Q(0), Q(0), Q(1), e],
    [Q(1), Q(1), Q(1), Q(1), Q(1)],
  ];
  const n = 4;
  for (let col = 0; col < n; col++) {
    let piv = -1;
    for (let r = col; r < n; r++) if (A[r][col].sign() !== 0) piv = r;
    if (piv < 0) throw new Error('p2：方程组不唯一');
    [A[col], A[piv]] = [A[piv], A[col]];
    const pv = A[col][col];
    for (let c = col; c <= n; c++) A[col][c] = A[col][c].div(pv);
    for (let r = 0; r < n; r++) {
      if (r === col || A[r][col].sign() === 0) continue;
      const f = A[r][col];
      for (let c = col; c <= n; c++) A[r][c] = A[r][c].sub(f.mul(A[col][c]));
    }
  }
  const [p00, p01, p10, p11] = A.map((row) => row[n]);
  return [
    [p00, p01],
    [p10, p11],
  ];
}

export const verification: Verification = {
  lesson: 'math.probability.joint-distributions',
  notes: {
    p1:
      '甲：总和为 1 解出 c = 1 − (0.10+0.20+0.05+0.15+0.30) = 0.20（分数算），P(X=1) = 0.15+0.30+c = 0.65，P(Y=3) = 0.05+c = 0.25。' +
      '丙：按联合分布列抽 100 万对 (X,Y)（固定种子），数 X=1、Y=3 的频率，差不过 3e-3。',
    p2:
      '每个选项解出完整的 2×2 表再逐格比行和乘列和（分数算）。D、E：两个边缘、P(X=Y)、总和为 1 共四个线性条件，' +
      '高斯消元解唯一：D 每格 1/4，独立；E 得 p11 = 3/20、p00 = 7/20、p01 = p10 = 1/4，p11 ≠ 0.4² = 0.16，不独立' +
      '（E 若把参数读成 P(=0) = 0.4，解出 p00 = 3/20 ≠ 0.16，也不独立）。A 是 (0.3, 0.7) × (0.2, 0.8) 的乘积表；B 行和列和都是 ½，0.2 ≠ ¼；C 有一格是 0 而行和、列和都不是 0。所以 A、D。',
    p3:
      '（复核时照修订后的题改）记小林到达 L、小周到达 Z（分钟，均匀于 [0,60]，独立），小林最多等 t。碰面 ⇔ (L ≤ Z ≤ L+t) 或 (Z ≤ L ≤ Z+10)。' +
      '甲：碰不上的两块面积 (60−t)²/2 + 50²/2 = 1800，t = 60 − √1100 ≈ 26.834。' +
      '乙：不用面积公式，在 1200×1200 网格上数碰面的格，对 t 二分（两端 t = 0、60 的概率约 0.153、0.653，夹住 ½），差不过 0.06（网格误差）。' +
      '丙：t 取甲的值，模拟 200 万次，碰面频率和 ½ 差不过 2e-3。照题面一位小数填 26.8，差 0.034，在 abs 0.05 以内；填 26.9 差 0.066、27 差 0.166，都判错。',
    p4:
      '甲：∫∫_{[0,1]²}(x+y) = ½ + ½ = 1，所以 c = 1；P(X+Y ≤ 1) = ∫_0^1 ∫_0^{1−x}(x+y) dy dx = ∫_0^1 (1−x²)/2 dx = 1/3（分数算多项式的积分）。' +
      '乙：2000×2000 中点法二重求和，先求总积分定 c，再只加 x+y ≤ 1 的格，差不过 1e-3。' +
      '丙：用拒绝抽样从密度 x+y（上界 2）抽 100 万个点，数 x+y ≤ 1 的频率，差不过 3e-3。',
  },
  compute() {
    // ---- p1 ----
    const known = ['0.10', '0.20', '0.05', '0.15', '0.30'].map(D);
    const c1 = known.reduce((s, v) => s.sub(v), Q(1));
    if (c1.sign() < 0) throw new Error('p1：c 是负的');
    const px1 = D('0.15').add(D('0.30')).add(c1);
    const py3 = D('0.05').add(c1);
    {
      const cells: [number, number, number][] = [
        [0, 1, 0.1],
        [0, 2, 0.2],
        [0, 3, 0.05],
        [1, 1, 0.15],
        [1, 2, 0.3],
        [1, 3, c1.toNumber()],
      ];
      const rnd = lcg(20261214);
      const N = 1_000_000;
      let nx1 = 0;
      let ny3 = 0;
      for (let i = 0; i < N; i++) {
        let u = rnd();
        for (const [x, y, p] of cells) {
          if (u < p) {
            if (x === 1) nx1++;
            if (y === 3) ny3++;
            break;
          }
          u -= p;
        }
      }
      closeTo('p1 P(X=1) 甲、丙', px1.toNumber(), nx1 / N, 3e-3);
      closeTo('p1 P(Y=3) 甲、丙', py3.toNumber(), ny3 / N, 3e-3);
    }

    // ---- p2 ----
    const tA: Table = [
      [D('0.06'), D('0.24')],
      [D('0.14'), D('0.56')],
    ];
    const tB: Table = [
      [D('0.2'), D('0.3')],
      [D('0.3'), D('0.2')],
    ];
    const tC: Table = [
      [D('0.3'), Q(0)],
      [D('0.2'), D('0.5')],
    ];
    const tD = solveBernoulliPair(Q(1, 2), Q(1, 2));
    const tE = solveBernoulliPair(D('0.4'), D('0.5'));
    const tEalt = solveBernoulliPair(D('0.6'), D('0.5')); // 把参数读成 P(=0) = 0.4 的另一种读法
    if (!tE[1][1].eq(Q(3, 20)) || !tE[0][0].eq(Q(7, 20))) throw new Error('p2：E 的表和手算不一致');
    if (isIndependent(tEalt)) throw new Error('p2：E 的另一种读法竟然独立');
    const tables = [tA, tB, tC, tD, tE];
    const chosen = tables.flatMap((t, i) => (isIndependent(t) ? [i + 1] : []));

    // ---- p3（复核时照修订后的题改）：小周先到最多等 10 分钟，小林先到最多等 t 分钟，求使碰面概率为 ½ 的 t ----
    // 甲：碰不上的两块三角形面积 (60−t)²/2 + 50²/2 = 1800，(60−t)² = 1100，t = 60 − √1100（取 0 ≤ t ≤ 60 的根）。
    //     另用分数核 t 两边的符号：t² 项化成 (60−t)² = 1100，33² = 1089 < 1100 < 1156 = 34²，所以 t ∈ (26, 27)。
    if (!(33 * 33 < 1100 && 1100 < 34 * 34)) throw new Error('p3：√1100 不在 33 和 34 之间');
    const p3 = 60 - Math.sqrt(1100);
    const meetProb = (t: number): number => {
      // 乙：不用三角形公式，在 [0,60]² 的 1200×1200 网格中心上数碰面的格
      const M = 1200;
      const h = 60 / M;
      let cnt = 0;
      for (let i = 0; i < M; i++) {
        const l = (i + 0.5) * h;
        for (let j = 0; j < M; j++) {
          const z = (j + 0.5) * h;
          if ((l <= z && z - l <= t) || (z <= l && l - z <= 10)) cnt++;
        }
      }
      return cnt / (M * M);
    };
    {
      // 乙：对网格概率二分求 t（概率随 t 单调不减；t = 0 时约 0.153 < ½，t = 60 时约 0.653 > ½）
      if (!(meetProb(0) < 0.5 && meetProb(60) > 0.5)) throw new Error('p3：两端没有夹住 ½');
      let a = 0;
      let b = 60;
      for (let k = 0; k < 30; k++) {
        const m = (a + b) / 2;
        if (meetProb(m) < 0.5) a = m;
        else b = m;
      }
      closeTo('p3 甲、乙', p3, (a + b) / 2, 0.06);
      // 丙：t 取甲的值，模拟 200 万次，碰面频率应接近 ½
      const rnd = lcg(7);
      const N = 2_000_000;
      let hit = 0;
      for (let i = 0; i < N; i++) {
        const l = 60 * rnd();
        const z = 60 * rnd();
        if ((l <= z && z - l <= p3) || (z <= l && l - z <= 10)) hit++;
      }
      closeTo('p3 甲、丙', 0.5, hit / N, 2e-3);
      // 照题面一位小数填：26.8
      const typed = Math.round(p3 * 10) / 10;
      if (typed !== 26.8) throw new Error(`p3：一位小数是 ${typed}`);
    }

    // ---- p4 ----
    // 甲：∫_0^1∫_0^1 (x+y) = 1，故 c = 1；三角形上 ∫_0^1 [x(1−x) + (1−x)²/2] dx
    //   = ∫_0^1 (1 − x²)/2 dx = (1 − 1/3)/2 = 1/3
    const total4 = Q(1, 2).add(Q(1, 2));
    const c4 = Q(1).div(total4);
    // 多项式 (1 − x²)/2 的系数 [1/2, 0, −1/2]，逐项积分
    const coeffs = [Q(1, 2), Q(0), Q(-1, 2)];
    const tri = coeffs.reduce((s, a, k) => s.add(a.div(Q(k + 1))), Q(0));
    const p4b = c4.mul(tri);
    {
      const M = 2000;
      const h = 1 / M;
      let all = 0;
      let low = 0;
      for (let i = 0; i < M; i++)
        for (let j = 0; j < M; j++) {
          const x = (i + 0.5) * h;
          const y = (j + 0.5) * h;
          const v = (x + y) * h * h;
          all += v;
          if (x + y <= 1) low += v;
        }
      const cNum = 1 / all;
      closeTo('p4 c 甲、乙', c4.toNumber(), cNum, 1e-6);
      closeTo('p4 概率 甲、乙', p4b.toNumber(), cNum * low, 1e-3);
      const rnd = lcg(99);
      let acc = 0;
      let below = 0;
      while (acc < 1_000_000) {
        const x = rnd();
        const y = rnd();
        if (2 * rnd() <= x + y) {
          acc++;
          if (x + y <= 1) below++;
        }
      }
      closeTo('p4 概率 甲、丙', p4b.toNumber(), below / acc, 3e-3);
    }

    return {
      p1: { type: 'tuple', value: [px1.toNumber(), py3.toNumber()] },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [c4.toNumber(), p4b.toNumber()] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
