// 独立验算 math.probability.random-walks 的 p1–p4（简单题、中等题），另核讲解、例题、图、误区和难题、思考题里的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.random-walks.ts
//
// 不套讲解的公式：
//   p1 把 2^6 条路逐条走一遍数个数；
//   p2 逐条路枚举（n ≤ 11，几个 p），逐项找反例；
//   p3 不用 2Dt：取几种步数 m，逐步推位置的分布，由分布算平方的平均，再解出时间和路程；
//   p4 不用定理 3：每走一段，由余弦定理对方向求平均，得距离平方的平均；半径二分解，段数一段一段试。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 固定种子的伪随机数（mulberry32）。 */
function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- 逐条路枚举 ----

type Path = { pos: number[]; prob: number };
/** 从 0 出发走 n 步的全部 2^n 条路，pos[j] 是第 j 步以后的位置。 */
function paths(n: number, p: number): Path[] {
  const out: Path[] = [];
  for (let m = 0; m < 1 << n; m++) {
    const pos = [0];
    let prob = 1;
    for (let j = 0; j < n; j++) {
      const up = (m >> j) & 1;
      pos.push(pos[j] + (up ? 1 : -1));
      prob *= up ? p : 1 - p;
    }
    out.push({ pos, prob });
  }
  return out;
}
const mean = (ps: Path[], g: (s: number[]) => number): number => ps.reduce((s, w) => s + g(w.pos) * w.prob, 0);
const close = (a: number, b: number): boolean => Math.abs(a - b) < 1e-9;

// ---- p1 ----

function p1Value(): number {
  const all = paths(6, 0.5);
  return all.filter((w) => Math.abs(w.pos[6]) <= 3).length / all.length;
}

// ---- p2 ----

const p2Options: { label: string; holds: () => string | null }[] = [
  {
    label: 'A 对称，m < n：E((S_n − S_m)²) = n − m',
    holds: () => {
      for (let n = 2; n <= 10; n++) {
        const all = paths(n, 0.5);
        for (let m = 1; m < n; m++) if (!close(mean(all, (s) => (s[n] - s[m]) ** 2), n - m)) return `m=${m}, n=${n}`;
      }
      return null;
    },
  },
  {
    label: 'B p = 0.6 时方差比对称时大',
    holds: () => {
      for (let n = 1; n <= 8; n++) {
        const v = (p: number): number => {
          const a = paths(n, p);
          return mean(a, (s) => s[n] ** 2) - mean(a, (s) => s[n]) ** 2;
        };
        if (!(v(0.6) > v(0.5) + 1e-12)) return `n=${n}：${v(0.6).toFixed(4)} 对 ${v(0.5).toFixed(4)}`;
      }
      return null;
    },
  },
  {
    label: 'C P(S_n = k) = (p/q)^k P(S_n = −k)',
    holds: () => {
      // k 取到 ±(n + 1)，含奇偶不合、走不到的
      for (const p of [0.05, 0.3, 0.5, 0.6, 0.95])
        for (let n = 1; n <= 9; n++) {
          const all = paths(n, p);
          for (let k = -n - 1; k <= n + 1; k++) {
            const at = (x: number): number => mean(all, (s) => (s[n] === x ? 1 : 0));
            const l = at(k);
            const r = (p / (1 - p)) ** k * at(-k);
            if (Math.abs(l - r) > 1e-9 * Math.max(l, r, 1e-300)) return `p=${p}, n=${n}, k=${k}`;
          }
        }
      return null;
    },
  },
  {
    label: 'D 对称：S_{2n} 和 2S_n 分布相同',
    holds: () => {
      for (let n = 1; n <= 5; n++) {
        const a = paths(2 * n, 0.5);
        const b = paths(n, 0.5);
        for (let x = -2 * n; x <= 2 * n; x++) {
          const u = mean(a, (s) => (s[2 * n] === x ? 1 : 0));
          const v = mean(b, (s) => (2 * s[n] === x ? 1 : 0));
          if (!close(u, v)) return `n=${n}，取 ${x} 的概率 ${u} 对 ${v}`;
        }
      }
      return null;
    },
  },
  {
    label: 'E 对称，n 奇：P(S_n > 0) = 1/2',
    holds: () => {
      for (let n = 1; n <= 11; n += 2) if (!close(mean(paths(n, 0.5), (s) => (s[n] > 0 ? 1 : 0)), 0.5)) return `n=${n}`;
      return null;
    },
  },
];

// ---- p3 ----

/** 步长 a 的对称游走，走 n 步以后平方的平均：逐步推分布再求和。 */
function meanSquare(a: number, n: number): number {
  let d = new Map<number, number>([[0, 1]]);
  for (let i = 0; i < n; i++) {
    const e = new Map<number, number>();
    for (const [x, q] of d) for (const s of [-1, 1]) e.set(x + s, (e.get(x + s) ?? 0) + q / 2);
    d = e;
  }
  let v = 0;
  for (const [x, q] of d) v += (x * a) ** 2 * q;
  return v;
}
/** 每秒里平方的平均长多少（平方微米每秒）：0.1 秒算作 m 步，a 由「0.1 秒平方的平均 2.0」定出，再看 1 秒。 */
function perSecond(m: number): number {
  const a = Math.sqrt(2.0 / meanSquare(1, m));
  return meanSquare(a, 10 * m);
}
function p3Value(m = 7): [number, number] {
  const rate = perSecond(m);
  const years = 1e6 ** 2 / rate / 3.16e7;
  // 马达 1 μm/s：L / 1 = L² / rate，二分求正根
  let lo = 0.1;
  let hi = 1e6;
  for (let i = 0; i < 200; i++) {
    const L = (lo + hi) / 2;
    if ((L * L) / rate < L / 1) lo = L;
    else hi = L;
  }
  return [years, (lo + hi) / 2];
}

// ---- p4 ----

/** 平面里走 n 段、每段长 l：离起点的距离平方的平均。已走开 ρ 时，下一段和它的夹角是 θ，新距离的平方是 ρ² + l² + 2ρl cosθ，对 θ 求平均。 */
function planeMeanSquare(n: number, l: number): number {
  let m = 0;
  const K = 720;
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let j = 0; j < K; j++) s += m + l * l + 2 * Math.sqrt(m) * l * Math.cos((2 * Math.PI * (j + 0.5)) / K);
    m = s / K;
  }
  return m;
}
/** 瑞利的近似（题面给的）。界线直接用 95%；换成题面给的 ln 20 ≈ 2.996，半径是 4.15415，三位有效数字一样。 */
const LEVEL = 0.95;
const inside = (r: number, n: number): number => 1 - Math.exp(-(r * r) / planeMeanSquare(n, 0.2));
/** 半径 r（千米）时，圆里的概率仍不低于 95% 的最大段数：一段一段加。 */
function maxSegments(r: number): number {
  let n = 1;
  while (inside(r, n + 1) >= LEVEL - 1e-12) n++;
  return n;
}
function p4Value(): [number, number] {
  let lo = 0;
  let hi = 100;
  for (let i = 0; i < 100; i++) {
    const r = (lo + hi) / 2;
    if (inside(r, 144) >= LEVEL) hi = r;
    else lo = r;
  }
  return [hi, maxSegments(1.5 * hi)];
}
/** 真的去走：n 段、方向均匀，落在半径 r（以每段的长为单位）里的频率，和平均距离。 */
function planeSim(n: number, r: number, M = 100_000): [number, number] {
  const g = rng(1905);
  let c = 0;
  let s = 0;
  for (let i = 0; i < M; i++) {
    let x = 0;
    let y = 0;
    for (let j = 0; j < n; j++) {
      const t = 2 * Math.PI * g();
      x += Math.cos(t);
      y += Math.sin(t);
    }
    const d = Math.hypot(x, y);
    s += d;
    if (d <= r) c++;
  }
  return [c / M, s / M];
}

// ---- 讲解、例题、图、误区里的数（只在单独运行时打印） ----

/** 从 0 出发的对称游走走 n 步以后的分布：[位置, 概率]，用对数阶乘算，n 可以很大。 */
function symDist(n: number): [number, number][] {
  const lf = new Float64Array(n + 1);
  for (let i = 2; i <= n; i++) lf[i] = lf[i - 1] + Math.log(i);
  return Array.from({ length: n + 1 }, (_, j) => [2 * j - n, Math.exp(lf[n] - lf[j] - lf[n - j] - n * Math.LN2)]);
}
const ev = (d: [number, number][], g: (x: number) => number): number => d.reduce((s, [x, q]) => s + g(x) * q, 0);
/** 标准正态的分布函数：中点法。 */
function Phi(x: number): number {
  const n = 100000;
  let s = 0;
  for (let i = 0; i < n; i++) s += Math.exp(-((((i + 0.5) * x) / n) ** 2) / 2);
  return 0.5 + (s * x) / n / Math.sqrt(2 * Math.PI);
}
function lessonNumbers(): string[] {
  const out: string[] = [];
  out.push('S_4：' + symDist(4).map(([x, q]) => `${x}:${(q * 16).toFixed(0)}/16`).join('、'));
  // 定理 1、2 逐条路核（n ≤ 8，三个 p）
  let bad = 0;
  for (const p of [0.5, 0.51, 0.9])
    for (let n = 1; n <= 8; n++) {
      const all = paths(n, p);
      const q = 1 - p;
      const m = mean(all, (s) => s[n]);
      if (!close(m, n * (p - q)) || !close(mean(all, (s) => s[n] ** 2) - m * m, 4 * n * p * q)) bad++;
      for (let k = -n - 1; k <= n + 1; k++) {
        let c = 0;
        if (Math.abs(k) <= n && (n + k) % 2 === 0) {
          c = 1;
          for (let i = 1; i <= (n + k) / 2; i++) c = (c * (n + 1 - i)) / i;
          c *= p ** ((n + k) / 2) * q ** ((n - k) / 2);
        }
        if (!close(mean(all, (s) => (s[n] === k ? 1 : 0)), c)) bad++;
      }
    }
  out.push(`定理 1、2 逐条路核：不合的 ${bad} 处`);
  for (const n of [1, 2, 100, 400, 10000]) {
    const d = symDist(n);
    const r = Math.sqrt(n);
    out.push(
      `n=${n}：E|S_n|/√n = ${(ev(d, Math.abs) / r).toFixed(4)}；不超过 √n 的概率 ${ev(d, (x) => (Math.abs(x) <= r ? 1 : 0)).toFixed(4)}，不超过 2√n 的 ${ev(d, (x) => (Math.abs(x) <= 2 * r ? 1 : 0)).toFixed(4)}`,
    );
  }
  // 「E|S_n| ≤ √n」在不对称时：p = 0.9
  for (const n of [1, 2, 10]) out.push(`p=0.9、n=${n}：E|S_n| = ${mean(paths(n, 0.9), (s) => Math.abs(s[n])).toFixed(4)}，√n = ${Math.sqrt(n).toFixed(4)}`);
  // 「同一步的三个坐标独立不了」的反例：三个坐标各自独立地取 ±ℓ/√3，长总是 ℓ
  {
    let r2 = [0, 0, 0];
    // 走 3 步，(2^3)^3 种等可能
    for (let m = 0; m < 512; m++) {
      const c = [0, 0, 0];
      for (let i = 0; i < 9; i++) c[i % 3] += ((m >> i) & 1 ? 1 : -1) / Math.sqrt(3);
      r2 = [r2[0] + (c[0] ** 2 + c[1] ** 2 + c[2] ** 2) / 512, 0, 0];
    }
    out.push(`三个坐标独立地取 ±ℓ/√3：每步长 ℓ，走 3 步 E|R|² = ${r2[0].toFixed(6)} ℓ²`);
  }
  // 例 1：方向均匀，模拟
  {
    const r = rng(77);
    const n = 100;
    const M = 40000;
    let s = 0;
    let c = 0;
    for (let i = 0; i < M; i++) {
      const v = [0, 0, 0];
      for (let j = 0; j < n; j++) {
        const z = 2 * r() - 1;
        const f = 2 * Math.PI * r();
        const w = Math.sqrt(1 - z * z);
        v[0] += w * Math.cos(f);
        v[1] += w * Math.sin(f);
        v[2] += z;
      }
      s += v[0] ** 2 + v[1] ** 2 + v[2] ** 2;
      if (Math.abs(v[2]) <= 2 * Math.sqrt(n / 3)) c++;
    }
    out.push(
      `例 1：模拟 100 节，E|R|²/(nℓ²) ≈ ${(s / M / n).toFixed(3)}，一个坐标在 2 个标准差内 ${(c / M).toFixed(3)}；` +
        `${0.5 * 100} nm，${(0.5 * 1e4) / 1000} μm，标准差 ${(50 / Math.sqrt(3)).toFixed(2)}，两倍 ${(100 / Math.sqrt(3)).toFixed(2)}，2Φ(2)−1 = ${(2 * Phi(2) - 1).toFixed(4)}`,
    );
  }
  // 开头和 :139–:143：平面里走 100、400 段
  for (const n of [100, 400]) {
    const rms = Math.sqrt(planeMeanSquare(n, 1));
    const [f, d] = planeSim(n, 1.5 * rms, 40000);
    out.push(`平面走 ${n} 段：均方根距离 ${rms.toFixed(4)} 段，平均距离约 ${d.toFixed(2)} 段，在均方根的一半到一倍半之间的约 ${(f - planeSim(n, 0.5 * rms, 40000)[0]).toFixed(3)}`);
  }
  // 例 2：p = 0.516，精确的二项概率
  {
    const above = (n: number, p: number): number => {
      const lr = Math.log(p / (1 - p));
      const c = (n / 2) * Math.log(4 * p * (1 - p));
      return symDist(n).reduce((s, [x, q]) => s + (x > 0 && q > 0 ? Math.exp(Math.log(q) + c + (x / 2) * lr) : 0), 0);
    };
    let n = 243;
    while (above(n, 0.516) < 0.95) n += 1;
    out.push(`例 2：一天后 ${above(1, 0.516).toFixed(3)}，243 天后高于起点 ${above(243, 0.516).toFixed(4)}（Φ(0.50) = ${Phi(0.5).toFixed(4)}）；第一次到 0.95 是第 ${n} 天，${(n / 243).toFixed(2)} 年；(1.645/0.032)² = ${((1.645 / 0.032) ** 2).toFixed(0)}，Φ(1.645) = ${Phi(1.645).toFixed(5)}`);
  }
  out.push(`误区 1：P(|S_10^6| ≤ 100) = ${ev(symDist(1e6), (x) => (Math.abs(x) <= 100 ? 1 : 0)).toFixed(4)}`);
  return out;
}

function hardNumbers(): string[] {
  const out: string[] = [];
  // 第 5 题：每一步照旧的概率 α。方向串逐条枚举，和题面的式子比
  {
    const formula = (n: number, rho: number): number => ((1 + rho) / (1 - rho)) * n - (2 * rho * (1 - rho ** n)) / (1 - rho) ** 2;
    let bad5 = 0;
    for (const alpha of [0.1, 0.5, 0.75, 0.9])
      for (let n = 1; n <= 10; n++) {
        let e = 0;
        for (let m = 0; m < 1 << n; m++) {
          let x = m & 1 ? 1 : -1;
          let pos = x;
          let pr = 0.5;
          for (let i = 1; i < n; i++) {
            const same = (m >> i) & 1;
            if (!same) x = -x;
            pr *= same ? alpha : 1 - alpha;
            pos += x;
          }
          e += pr * pos * pos;
        }
        if (!close(e, formula(n, 2 * alpha - 1))) bad5++;
      }
    out.push(`第 5 题：枚举和式子不合的 ${bad5} 处；α=0.9，n=100：${formula(100, 0.8).toFixed(2)}，√ = ${Math.sqrt(formula(100, 0.8)).toFixed(2)}；n=10000：${formula(10000, 0.8).toFixed(1)}，√ = ${Math.sqrt(formula(10000, 0.8)).toFixed(2)}；n=20、α=0.999999：${formula(20, 2 * 0.999999 - 1).toFixed(2)}（n² = 400）`);
  }
  // 第 6 题：a+b ≤ 14 全部枚举
  {
    let badB = 0;
    for (let n = 1; n <= 14; n++) {
      const tot = Array(n + 1).fill(0);
      const lead = Array(n + 1).fill(0);
      for (const w of paths(n, 0.5)) {
        const a = (n + w.pos[n]) / 2;
        tot[a]++;
        if (w.pos.slice(1).every((x) => x > 0)) lead[a]++;
      }
      for (let a = 0; a <= n; a++) if (2 * a > n && !close(lead[a] / tot[a], (2 * a - n) / n)) badB++;
    }
    out.push(`第 6 题：a+b ≤ 14 枚举，和 (a−b)/(a+b) 不合的 ${badB} 处；520 对 480 是 ${40 / 1000}`);
  }
  // 第 7 题：两条独立的游走，位置的相关系数、步子的相关系数
  {
    const g = rng(1926);
    const corr = (n: number, walk: boolean): number => {
      let [S, T, sx, sy, xx, yy, xy] = [0, 0, 0, 0, 0, 0, 0];
      for (let i = 0; i < n; i++) {
        const x = g() < 0.5 ? 1 : -1;
        const y = g() < 0.5 ? 1 : -1;
        S = walk ? S + x : x;
        T = walk ? T + y : y;
        sx += S;
        sy += T;
        xx += S * S;
        yy += T * T;
        xy += S * T;
      }
      return (n * xy - sx * sy) / Math.sqrt((n * xx - sx * sx) * (n * yy - sy * sy));
    };
    for (const [n, M] of [
      [100, 40000],
      [1000, 10000],
      [10000, 2000],
    ]) {
      let c = 0;
      for (let i = 0; i < M; i++) if (Math.abs(corr(n, true)) > 0.5) c++;
      out.push(`第 7 题 n=${n}：位置的 |r| > 0.5 占 ${(c / M).toFixed(3)}`);
    }
    let big = 0;
    for (let i = 0; i < 40000; i++) big = Math.max(big, Math.abs(corr(100, false)));
    out.push(`第 7 题：步子的 |r|，n=100 走四万遍，最大 ${big.toFixed(3)}`);
  }
  for (const l of [1e-3, 1e-4, 1e-2]) out.push(`第 8 题 ℓ=${l} m：${((7e8 / l) ** 2).toExponential(2)} 步，${((7e8 / l) ** 2 * (l / 3e8)).toExponential(3)} 秒，${(((7e8 / l) ** 2 * l) / 3e8 / 3.16e7).toFixed(0)} 年`);
  return out;
}

/** 判题：照题面的位数填能不能判对，常见的错答会不会判对。容差抄自 problems.yaml，只用于这一项检查。 */
function judging(): string[] {
  const right = (x: number, a: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));
  const out: string[] = [];
  const show = (name: string, a: number, abs: number, rel: number, xs: [string, number][]): void => {
    out.push(`${name}：` + xs.map(([l, x]) => `${l} ${x} ${right(x, a, abs, rel) ? '判对' : '判错'}`).join('；'));
  };
  const r3 = (x: number): number => Math.round(x * 1000) / 1000;
  show('p1', p1Value(), 0.0005, 1e-3, [
    ['三位小数', 0.781],
    ['正态近似（没想到奇偶）', r3(2 * Phi(3 / Math.sqrt(6)) - 1)],
    ['漏了 0', r3(30 / 64)],
  ]);
  const [y, L] = p3Value();
  show('p3（1）', y, 1e-9, 0.02, [
    ['两位有效数字', 1600],
    ['多除了 2', 790],
    ['少除了 2', 3200],
  ]);
  show('p3（2）', L, 1e-9, 0.02, [
    ['对', 20],
    ['错', 10],
    ['错', 40],
  ]);
  const [r4, n4] = p4Value();
  show('p4（1）', r4, 1e-9, 0.005, [
    ['三位有效数字', 4.15],
    ['两个标准差', 4.8],
    ['按一个坐标 1.96 个标准差', 3.33],
    ['取均方根', 2.4],
  ]);
  show('p4（2）', n4, 1e-9, 0.005, [
    ['对', 324],
    ['拿 4.15 往下算再取整', maxSegments(1.5 * 4.15)],
    ['按 1.5 倍', 216],
  ]);
  return out;
}

export const verification: Verification = {
  lesson: 'math.probability.random-walks',
  notes: {
    p1: '64 条 6 步的路逐条走，数终点离起点不超过 3 的条数：50 条，50/64 = 0.78125。',
    p2:
      'A、E 逐条路枚举（n ≤ 10、11）没有反例；C 对五个 p、n ≤ 9、|k| ≤ n + 1（含奇偶不合、走不到的）逐个比，没有反例；' +
      'B 在 n = 1 就不成立（0.96 对 1）；D 在 n = 1 就不成立（S_2 取 0 的概率是一半，2S_1 取不到 0）。选 A、C、E。',
    p3: '把 0.1 秒看成 m 步（m = 1、7、30 结果一样），逐步推分布算平方的平均，每秒 20 平方微米；1 米要 5×10^10 秒，除以 3.16×10^7；路程用二分解 L = L²/20。',
    p4: '每走一段由余弦定理对方向求平均，得距离平方的平均；代进题面给的瑞利近似，半径二分解，段数一段一段加到概率低于 95% 为止。',
  },
  compute() {
    return {
      p1: { type: 'number', value: p1Value() },
      p2: { type: 'choice', value: p2Options.flatMap((o, i) => (o.holds() === null ? [i + 1] : [])) },
      p3: { type: 'tuple', value: p3Value() },
      p4: { type: 'tuple', value: p4Value() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  console.log(`p1 ${p1Value()}`);
  for (const o of p2Options) {
    const c = o.holds();
    console.log(`p2 ${o.label}：${c === null ? '没有反例' : '反例 ' + c}`);
  }
  for (const m of [1, 7, 30]) console.log(`p3 m=${m}：每秒 ${perSecond(m).toFixed(6)}，答案 ${p3Value(m).map((x) => x.toPrecision(8)).join('、')}`);
  const [r, n] = p4Value();
  console.log(`p4 ${r.toFixed(6)}、${n}；真的走 144 段落在圆里的频率 ${planeSim(144, r / 0.2)[0].toFixed(4)}`);
  for (const l of [...lessonNumbers(), ...hardNumbers(), ...judging()]) console.log(l);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
