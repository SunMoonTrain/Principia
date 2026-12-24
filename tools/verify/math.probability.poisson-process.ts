// 独立验算 math.probability.poisson-process 的 p1–p4（简单题、中等题），另核讲解、例题、图、难题和思考题里的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.probability.poisson-process.ts
//
// 不套讲解里间隔的定理、第 n 次到达时刻的定理和「分成两类」的结论：
//   一段里的个数只照定义的 (ii) 用泊松分布列 e^{-μ}μ^k/k! 直接求和；另用「切成 n 小段、每段一次伯努利试验」的二项分布取 n 很大核对。
//   p3 的第（2）问在切碎的离散模型里逐段模拟老人的规则（不用指数分布），再和几何级数的部分和比。
//   p4 先按 5 小时的总来电数 N（泊松 20）分块，每块里投诉数照二项分布逐个加，不用「投诉数服从泊松 5」。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

const LOGFACT: number[] = [0];
function logFact(k: number): number {
  for (let i = LOGFACT.length; i <= k; i++) LOGFACT.push(LOGFACT[i - 1] + Math.log(i));
  return LOGFACT[k];
}
/** 参数 mu 的泊松分布取 k 的概率（照定义）。 */
function poi(mu: number, k: number): number {
  if (k < 0) return 0;
  return Math.exp(-mu + k * Math.log(mu) - logFact(k));
}
function poiCdf(mu: number, c: number): number {
  let s = 0;
  for (let k = 0; k <= c; k++) s += poi(mu, k);
  return s;
}
/** B(n, p) 取 k 的概率。 */
function bin(n: number, p: number, k: number): number {
  if (k < 0 || k > n) return 0;
  return Math.exp(logFact(n) - logFact(k) - logFact(n - k) + k * Math.log(p) + (n - k) * Math.log1p(-p));
}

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

// ---- p1：每小时 12 颗，看 20 分钟，一颗也没有 ----
function p1Value(): { v: number; sliced: number } {
  const mu = 12 * (20 / 60);
  const n = 1_000_000;
  return { v: poi(mu, 0), sliced: bin(n, mu / n, 0) };
}

// ---- p2：五个选项，各取几组 λ、t 检查 ----
type Opt = { label: string; holds: boolean; why: string };
function p2Check(): Opt[] {
  const lams = [0.1, 0.5, 1, 2, 7];
  // A：只要 P(N(2) 取奇数) > 0 就不是「总有」。N(2) 只照 (ii) 是泊松 2λ。
  const a = lams.every((l) => poi(2 * l, 1) > 0);
  // B：N(1) ≤ N(2)，P(N(1)=1, N(2)=0) = 0；两个边缘概率之积 > 0 就不独立。
  const b = lams.every((l) => poi(l, 1) * poi(2 * l, 0) > 0);
  // C：{S_2 > t} = {(0,t] 里至多 1 个}。这里在切碎的模型里算「至多 1 次成功」再取 n 很大，和式子比，含 t = 0。
  let cMax = 0;
  for (const l of lams)
    for (const t of [0, 0.01, 0.3, 1, 2.5, 6]) {
      const want = Math.exp(-l * t) * (1 + l * t);
      let got: number;
      if (t === 0) got = 1; // (0,0] 里没有到达，S_2 > 0 必然成立
      else {
        const n = 2_000_000;
        got = bin(n, (l * t) / n, 0) + bin(n, (l * t) / n, 1);
      }
      cMax = Math.max(cMax, Math.abs(got - want));
    }
  // D：{N(0,2]=0} ∩ {N(2,3]=0} = {N(0,3]=0}，只用 (ii)：e^{-3λ} / e^{-2λ}。
  let dMax = 0;
  for (const l of lams) dMax = Math.max(dMax, Math.abs(poi(3 * l, 0) / poi(2 * l, 0) - Math.exp(-l)));
  // E：标准差 / 期望，由分布列直接求和算期望、方差（不套「都是 λt」），看是否随 t 严格减小。
  let eOk = true;
  for (const l of [0.5, 2]) {
    let prev = Infinity;
    for (const t of [0.05, 0.2, 1, 3, 10, 30]) {
      const mu = l * t;
      let m1 = 0;
      let m2 = 0;
      for (let k = 0; k < 400; k++) {
        const p = poi(mu, k);
        m1 += k * p;
        m2 += k * k * p;
      }
      const r = Math.sqrt(m2 - m1 * m1) / m1;
      if (!(r < prev)) eOk = false;
      prev = r;
    }
  }
  return [
    { label: 'A', holds: !a, why: 'P(N(2)=1) = 2λe^{-2λ} > 0，这时 2N(1) 是偶数' },
    { label: 'B', holds: b, why: 'P(N(1)=1, N(2)=0) = 0，边缘概率之积 > 0' },
    { label: 'C', holds: cMax < 1e-5, why: `切碎模型 n = 2·10^6 与 e^{-λt}(1+λt) 最大差 ${cMax.toExponential(2)}（含 t = 0）` },
    { label: 'D', holds: dMax < 1e-12, why: `e^{-3λ}/e^{-2λ} 与 e^{-λ} 最大差 ${dMax.toExponential(2)}` },
    { label: 'E', holds: eOk, why: '分布列求和得 sd/mean，在 t 的网格上严格减小' },
  ];
}

// ---- p3：车流每秒 0.2 辆，要大于 8 秒的空当 ----
/** 精确：(1) 到路边时 (s, s+8] 里没车，由 (ii)；(2) 驶过的车数 K，P(K=k) = (1−p)^k p，部分和到余项可略。 */
function p3Value(): { p: number; ek: number } {
  const p = poi(0.2 * 8, 0);
  let ek = 0;
  for (let k = 0; k < 2000; k++) ek += k * (1 - p) ** k * p;
  return { p, ek };
}
/** 模拟：时间切成 dt 秒，每段独立地以 0.2·dt 来一辆车，逐段照老人的规则走。 */
function p3Sim(dt: number, trials: number, seed: number): { go: number; ek: number } {
  const r = rng(seed);
  const q = 0.2 * dt;
  const need = Math.round(8 / dt);
  let goNow = 0;
  let sumK = 0;
  for (let i = 0; i < trials; i++) {
    let k = 0;
    let empty = 0; // 从「看」的那一刻起连着没车的段数
    for (;;) {
      if (r() < q) {
        // 一辆车在这一段里来了：空当不够 8 秒，等它驶过，从它起重新数
        k++;
        empty = 0;
      } else {
        empty++;
        if (empty >= need) break;
      }
    }
    if (k === 0) goNow++;
    sumK += k;
  }
  return { go: goNow / trials, ek: sumK / trials };
}

// ---- p4：每小时 4 个，每个以 1/4 是投诉，5 小时里投诉不超过 2 个 ----
function p4Value(): number {
  const mu = 4 * 5;
  let s = 0;
  for (let n = 0; n < 200; n++) {
    let c = 0;
    for (let k = 0; k <= Math.min(2, n); k++) c += bin(n, 0.25, k);
    s += poi(mu, n) * c;
  }
  return s;
}

// ---- 讲解、例题、图、难题、思考题里的数 ----
function lessonNumbers(): string[] {
  const out: string[] = [];
  // 边界情况：λt = 0.1 时「两个以上」与「恰一个」之比
  const lt = 0.1;
  const ge2 = 1 - Math.exp(-lt) * (1 + lt);
  out.push(`边界情况 λt=0.1：P(≥2)/P(=1) = ${(ge2 / (lt * Math.exp(-lt))).toFixed(5)}（正文约 5%）`);
  // E(S_n) 从密度直接积：中点法
  for (const [lam, n] of [
    [0.5, 1],
    [0.5, 3],
    [2, 5],
  ]) {
    const H = 200 / lam;
    const M = 400_000;
    let s = 0;
    let tot = 0;
    for (let i = 0; i < M; i++) {
      const t = ((i + 0.5) / M) * H;
      const f = Math.exp(n * Math.log(lam) + (n - 1) * Math.log(t) - logFact(n - 1) - lam * t);
      s += t * f;
      tot += f;
    }
    out.push(`E(S_${n})（λ=${lam}）中点法 ${(s * (H / M)).toFixed(6)}，n/λ = ${(n / lam).toFixed(6)}；密度总积分 ${(tot * (H / M)).toFixed(6)}`);
  }
  // 第 n 次到达时刻的分布函数求导：数值导数和密度比
  {
    const lam = 0.7;
    const n = 4;
    const F = (t: number): number => 1 - Array.from({ length: n }, (_, k) => poi(lam * t, k)).reduce((a, b) => a + b, 0);
    let d = 0;
    for (const t of [0.3, 1, 2.2, 5, 9]) {
      const h = 1e-5;
      const num = (F(t + h) - F(t - h)) / (2 * h);
      const den = Math.exp(n * Math.log(lam) + (n - 1) * Math.log(t) - logFact(n - 1) - lam * t);
      d = Math.max(d, Math.abs(num - den));
    }
    out.push(`F'(t) 与 λ^n t^{n-1}e^{-λt}/(n-1)! 的最大差（λ=0.7, n=4）${d.toExponential(2)}`);
  }
  // 例 1
  out.push(`例 1：e^{-2.5} = ${Math.exp(-2.5).toFixed(5)}；1−4e^{-3} = ${(1 - 4 * Math.exp(-3)).toFixed(5)}；√30 = ${Math.sqrt(30).toFixed(4)}；1/e^{-2.5} = ${(1 / Math.exp(-2.5)).toFixed(2)}`);
  // 例 2：卢瑟福和盖革的表（10 以上按 10:10、11:4、12:0、13:1、14:1，凭已有知识）
  const obs = [57, 203, 383, 525, 532, 408, 273, 139, 45, 27];
  const tail: [number, number][] = [
    [10, 10],
    [11, 4],
    [12, 0],
    [13, 1],
    [14, 1],
  ];
  const segs = obs.reduce((a, b) => a + b, 0) + tail.reduce((a, [, c]) => a + c, 0);
  const parts = obs.reduce((a, c, k) => a + k * c, 0) + tail.reduce((a, [k, c]) => a + k * c, 0);
  const minParts = obs.reduce((a, c, k) => a + k * c, 0) + 16 * 10;
  out.push(`例 2：段数 ${segs}，粒子数 ${parts}（只看表、10 以上按 10 算至少 ${minParts}），平均 ${(parts / segs).toFixed(4)}`);
  for (const mu of [3.87, parts / segs]) {
    const exp = obs.map((_, k) => segs * poi(mu, k));
    const rest = segs * (1 - poiCdf(mu, 9));
    const all = [...exp, rest];
    const o = [...obs, 16];
    const diffs = all.map((e, k) => ({ k, e, d: Math.abs(o[k] - e), rel: Math.abs(o[k] - e) / e, chi: (o[k] - e) ** 2 / e }));
    out.push(`  参数 ${mu.toFixed(4)}：期望段数 ${all.map((e) => e.toFixed(1)).join('、')}`);
    const byAbs = [...diffs].sort((x, y) => y.d - x.d).slice(0, 3);
    const byRel = [...diffs].sort((x, y) => y.rel - x.rel).slice(0, 2);
    out.push(`  差的段数最多：${byAbs.map((x) => `${x.k}个 ${x.d.toFixed(1)}`).join('，')}；相对差最大：${byRel.map((x) => `${x.k}个 ${(100 * x.rel).toFixed(1)}%`).join('，')}；χ² 项最大 ${[...diffs].sort((x, y) => y.chi - x.chi)[0].k} 个`);
  }
  const rate = parts / (segs * 7.5);
  out.push(`  强度 ${rate.toFixed(5)} 每秒，${(rate * 60).toFixed(3)} 每分钟；1−e^{-rate} = ${(1 - Math.exp(-rate)).toFixed(5)}，用 0.516 算 ${(1 - Math.exp(-0.516)).toFixed(5)}；平均间隔 ${(1 / rate).toFixed(3)} 秒`);
  // p5 的上下界：取 λ=1, a=0.3, b=2, t=0.8，看 m 增大时两边夹住 c
  {
    const lam = 1;
    const a = 0.3;
    const b = 2;
    const t = 0.8;
    const c = (Math.exp(-lam * a) - Math.exp(-lam * b)) * Math.exp(-lam * t);
    const rows: string[] = [];
    for (const m of [10, 100, 10000]) {
      const h = (b - a) / m;
      let lo = 0;
      let hi = 0;
      for (let j = 0; j < m; j++) {
        const x = a + j * h;
        lo += poi(lam * x, 0) * poi(lam * h, 1) * poi(lam * t, 0);
        hi += poi(lam * x, 0) * (1 - poi(lam * h, 0)) * poi(lam * (t - h), 0);
      }
      rows.push(`m=${m}: ${lo.toFixed(6)} ≤ ${c.toFixed(6)} ≤ ${hi.toFixed(6)}`);
    }
    out.push(`p5 夹逼：${rows.join('；')}`);
  }
  // p6：刷套装。次数按「已有哪几件」逐状态推算（不换成时间），和换成时间以后的积分比
  {
    const draws = (p: number[], k: number): number => {
      const memo = new Map<number, number>();
      const f = (have: number): number => {
        if (p.filter((_, i) => (have >> i) & 1).length >= k) return 0;
        const old = memo.get(have);
        if (old !== undefined) return old;
        let num = 1;
        let hitNew = 0;
        p.forEach((pi, i) => {
          if ((have >> i) & 1) return;
          hitNew += pi;
          num += pi * f(have | (1 << i));
        });
        const v = num / hitNew;
        memo.set(have, v);
        return v;
      };
      return f(0);
    };
    const integral = (tail: (t: number) => number, H: number): number => {
      const M = 1_000_000;
      let s = 0;
      for (let i = 0; i < M; i++) s += tail(((i + 0.5) / M) * H);
      return (s * H) / M;
    };
    const c = 1 / 10;
    const rare = 1 / 50;
    const has = (p: number, t: number): number => 1 - Math.exp(-p * t);
    const any4 = integral((t) => 1 - has(c, t) ** 4 - 4 * (1 - has(c, t)) * has(c, t) ** 3 * has(rare, t), 2000);
    const common4 = integral((t) => 1 - has(c, t) ** 4, 2000);
    const all5 = integral((t) => 1 - has(c, t) ** 4 * has(rare, t), 2000);
    const five = [c, c, c, c, rare];
    out.push(
      `p6（4）逐状态推算 / 积分：任意 4 件 ${draws(five, 4).toFixed(6)} / ${any4.toFixed(6)}；只等 4 件常见的 ${draws([c, c, c, c], 4).toFixed(6)} / ${common4.toFixed(6)}；5 件全齐 ${draws(five, 5).toFixed(6)} / ${all5.toFixed(6)}`,
    );
    const q = 0.999 / 107;
    const odd = integral((t) => 1 - has(0.001, t) * has(q, t) ** 107, 40_000);
    const even = integral((t) => 1 - has(1 / 108, t) ** 108, 40_000);
    out.push(`p6 108 件：一件 0.001 时积分 ${odd.toFixed(3)}，等可能时 ${even.toFixed(3)}`);
  }
  // p7：泊松 6 的尾巴
  const tails = [6, 10, 11, 12, 13].map((c) => `P(X>${c}) = ${(1 - poiCdf(6, c)).toFixed(5)}`);
  out.push(`p7：${tails.join('，')}`);
  // p7（1）：在切碎模型里数 (t−3, t] 里打进的、t 时还在打的（t = 10 分钟）
  {
    const r = rng(11);
    const dt = 0.01;
    const q = 2 * dt;
    let s1 = 0;
    let s2 = 0;
    const T = 40_000;
    for (let i = 0; i < T; i++) {
      let busy = 0;
      for (let k = 0; k < 1000; k++) {
        const u = (k + 0.5) * dt; // 0..10 分钟
        if (r() < q && u + 3 > 10) busy++;
      }
      s1 += busy;
      s2 += busy * busy;
    }
    const m = s1 / T;
    out.push(`p7（1）模拟 t=10：正在通话的个数 均值 ${m.toFixed(3)}，方差 ${(s2 / T - m * m).toFixed(3)}（泊松 6 两个都是 6）`);
  }
  // p8：串车的平均等车时间，直接对乘客到站时刻 U 在一轮里均匀取值积分
  {
    const wait = (g: number): number => {
      const M = 200_000;
      let s = 0;
      for (let i = 0; i < M; i++) {
        const u = ((i + 0.5) / M) * 20;
        s += u <= g ? g - u : 20 - u;
      }
      return s / M;
    };
    const rows = [2, 5, 0.01, 9.99].map((g) => `g=${g}: ${wait(g).toFixed(4)}（式子 ${((g * g + (20 - g) ** 2) / 40).toFixed(4)}）`);
    out.push(`p8：${rows.join('；')}；准点每 10 分钟一班 5`);
  }
  return out;
}

/** 图：读 arrivals.svg 里的坐标，按注释的比例尺（每分钟 40 像素，0 在 x=40）换回分钟。 */
function figureCheck(): string[] {
  const svg = fs.readFileSync(path.join(ROOT, 'content/math/probability/poisson-process/arrivals.svg'), 'utf8');
  const out: string[] = [];
  const xs = [...svg.matchAll(/<circle cx="(\d+)" cy="110"/g)].map((m) => (Number(m[1]) - 40) / 40);
  out.push(`图：到达在 ${xs.join('、')} 分钟`);
  const gaps = xs.map((x, i) => +(x - (i === 0 ? 0 : xs[i - 1])).toFixed(2));
  out.push(`  间隔 ${gaps.join('、')}；最长 T${gaps.indexOf(Math.max(...gaps)) + 1}`);
  const sLine = /<line x1="(\d+)" y1="48"/.exec(svg);
  const s = sLine ? (Number(sLine[1]) - 40) / 40 : NaN;
  const next = xs.find((x) => x > s) ?? NaN;
  out.push(`  s = ${s}，下一次到达 ${next}，W = ${(next - s).toFixed(2)}；S3 = ${xs[2]}`);
  return out;
}

export const verification: Verification = {
  lesson: 'math.probability.poisson-process',
  notes: {
    p1: '照定义 (ii)，20 分钟里的颗数是参数 12×⅓ = 4 的泊松分布，取 0 的概率；另用 B(10^6, 4/10^6) 取 0 核对。（修订时由 15 分钟改成 20 分钟，免得和例 1 第 2 问的 e^{-3} 撞。）',
    p2:
      'λ 取 0.1、0.5、1、2、7。A：P(N(2)=1) > 0 时 N(2) 是奇数，A 错。B：N(1)=1 与 N(2)=0 不能同时发生、边缘概率之积 > 0，B 对。' +
      'C：在切碎模型（n = 2·10^6）里算「至多 1 次成功」，t 取 0、0.01、0.3、1、2.5、6，和式子一致，C 对。D：只用 (ii)，e^{-3λ}/e^{-2λ} = e^{-λ}，D 对。' +
      'E：由分布列直接求和算期望、方差，sd/mean 在 t 的网格上严格减小，E 对。选 B、C、D、E。',
    p3:
      '（1）照 (ii)，(s, s+8] 里没车，泊松 1.6 取 0。（2）驶过的车数 P(K=k) = (1−p)^k p，部分和到 k = 2000；' +
      '另在切碎模型（dt = 0.004 秒）里逐段照老人的规则模拟 4 万次，不用指数分布。',
    p4: '5 小时来电数 N 是泊松 20，按 N 的每个值 n 分块，块里投诉数是 B(n, ¼)，把 k = 0、1、2 的概率加起来，n 加到 200；不先用「投诉数是泊松 5」。',
  },
  compute() {
    const r1 = p1Value();
    const r2 = p2Check();
    const r3 = p3Value();
    return {
      p1: { type: 'number', value: r1.v },
      p2: { type: 'choice', value: r2.flatMap((o, i) => (o.holds ? [i + 1] : [])) },
      p3: { type: 'tuple', value: [r3.p, r3.ek] },
      p4: { type: 'number', value: p4Value() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const r1 = p1Value();
  console.log(`p1 ${r1.v.toFixed(6)}，切碎模型 ${r1.sliced.toFixed(6)}`);
  for (const o of p2Check()) console.log(`p2 ${o.label}：${o.holds ? '成立' : '不成立'}；${o.why}`);
  const r3 = p3Value();
  const sim = p3Sim(0.004, 40_000, 3);
  console.log(`p3 精确 (${r3.p.toFixed(6)}, ${r3.ek.toFixed(6)})；切碎模型模拟 (${sim.go.toFixed(4)}, ${sim.ek.toFixed(3)})；数「看了几次」会得 ${(r3.ek + 1).toFixed(3)}`);
  console.log(`p4 ${p4Value().toFixed(6)}`);
  for (const l of lessonNumbers()) console.log(l);
  for (const l of figureCheck()) console.log(l);
  process.exitCode = runVerification(verification) ? 0 : 1;
}
