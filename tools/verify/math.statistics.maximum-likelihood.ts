// 独立验算 math.statistics.maximum-likelihood 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1、3 题：写出整批数据的似然，直接在数轴上找最高点，不用讲解的公式，再和「次数除以时间」「解方程」的结果核对。
// 第 2 题：五句话各变成一个可以算的判断。第 4 题：用二分法倒推三种写法的比例，再把 3×3 的配合表加一遍；似然用对数算。
// 单独运行：npx tsx tools/verify/math.statistics.maximum-likelihood.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 在 [lo, hi] 上找单峰函数的最高点：反复取 401 个格点，缩到最高格点的左右各两格。最高点附近很平，位置只准到约 10⁻⁶。 */
function argmax(f: (x: number) => number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  for (let round = 0; round < 12; round++) {
    const h = (b - a) / 400;
    let best = a;
    let top = -Infinity;
    for (let i = 0; i <= 400; i++) {
      const y = f(a + i * h);
      if (y > top) {
        top = y;
        best = a + i * h;
      }
    }
    a = Math.max(lo, best - 2 * h);
    b = Math.min(hi, best + 2 * h);
  }
  return (a + b) / 2;
}

/** 二分法：f 递增，求 f(x) = y。 */
function solve(f: (x: number) => number, y: number, lo: number, hi: number): number {
  let a = lo;
  let b = hi;
  for (let i = 0; i < 200; i++) {
    const m = (a + b) / 2;
    if (f(m) < y) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

const judgedRight = (x: number, a: number, abs = 1e-9, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

export const verification: Verification = {
  lesson: 'math.statistics.maximum-likelihood',
  notes: {
    p1: '把五管的概率连乘，在每 100 毫升 0 到 60 个之间直接找最高点，得 9.163、16.094；和 −10·ln(不冒气的占几成) 一致。照「三个变六个」填 6、8 判错，漏乘 10 判错。五管全冒气时似然一路变大，没有最高点',
    p2: '只有一只亮着的灯：似然 e^(−T/θ) 在 θ=10^3 到 10^12 小时上一路变大，没有最高点（A 对）；θ=100 万和 10 万小时的似然差 e^9≈8103 倍，不是一样说得过去（B 错）；添一只 1000 小时坏掉的，最高点在 100.1 万小时（C 对）；改成 10 小时坏掉，最高点在 100.001 万小时，不是 1 万（D 错）；「听说的」那只是一大批里最久的一只，混进样本以后平均估高（E 错）',
    p3: '头十周、十周以后各一个快慢，写出 21 个孩子的整批似然，两个旋钮各自找最高点：38、42.25；只拿复发的九个是 109/9。整段合起来 359/9≈39.9。漏掉没复发的、把第 10 周那个算到后一段，都判错',
    p4: 'A 占 46.4%、B 占 10.2%，相乘 4.73%；一对基因时用二分法由 O=46.4%、O+A=89.8% 倒推三种写法，再加配合表，AB 占 2.79%，同一组比例算出的 B 型是 7.41%（验出来 7.2%）。似然比用取好小数的 2.8%、4.7% 算，6.08；用不取整的算是 6.45，取整同为 6',
  },
  compute() {
    // ---- p1 ----
    const tubes = (gassy: number): number =>
      argmax((x) => {
        const clear = Math.exp(-x / 10); // 10 毫升里平均 x/10 个，一个也没有的概率
        return gassy * Math.log(1 - clear) + (5 - gassy) * Math.log(clear);
      }, 1e-6, 60);
    // 不冒气的占几成 = e^(−x/10)，由二分法倒推；和直接找的最高点对过再用
    const three = solve((x) => -Math.exp(-x / 10), -2 / 5, 0, 60);
    const four = solve((x) => -Math.exp(-x / 10), -1 / 5, 0, 60);
    if (Math.abs(tubes(3) - three) > 1e-4 || Math.abs(tubes(4) - four) > 1e-4) throw new Error(`p1：${tubes(3)}、${tubes(4)}`);
    if (!judgedRight(9.2, three, 0.05) || !judgedRight(16.1, four, 0.05)) throw new Error('p1：照题面填会判错');
    if (judgedRight(6, three, 0.05) || judgedRight(8, four, 0.05)) throw new Error('p1：三个变六个会判对');

    for (let c = 1; c < 200; c++) if (!((1 - Math.exp(-(c + 1) / 10)) ** 5 > (1 - Math.exp(-c / 10)) ** 5)) throw new Error('p1：五管全冒气时似然应一路变大');

    // ---- p2 ----
    const T = 1e6;
    const alone = (theta: number): number => -T / theta;
    let rising = true;
    for (let e = 3; e < 12; e += 0.01) if (!(alone(10 ** (e + 0.01)) > alone(10 ** e))) rising = false;
    // 「一样说得过去」：两种说法的似然应当差不多，拿差不到一倍当界
    const apart = Math.exp(alone(1e6) - alone(1e5));
    if (Math.abs(apart / 8000 - 1) > 0.05) throw new Error(`p2：似然之比 ${apart}`);
    const saysNothing = apart < 2;
    // 添一只 t 小时坏掉的：一只乘「活过 T」，一只乘密度，直接找最高点，再和「总时间 ÷ 1」对
    const withBroken = (t: number): number => {
      const theta = Math.exp(argmax((u) => -(T + t) / Math.exp(u) - u, Math.log(1e3), Math.log(1e9)));
      if (Math.abs(theta / (T + t) - 1) > 1e-4) throw new Error(`p2：最高点 ${theta}`);
      return theta;
    };
    const cHolds = Math.abs(withBroken(1000) / 1e6 - 1) < 0.01;
    const dHolds = Math.abs(withBroken(10) / 1e4 - 1) < 0.5;
    // 听说的那只是 m 只里最久的，期望是平均寿命的 1+1/2+…+1/m 倍；和 5 只随手买的合起来求平均
    const heard = (m: number): number => {
      let h = 0;
      for (let i = 1; i <= m; i++) h += 1 / i;
      return (h + 5) / 6;
    };
    const eHolds = [10, 1000, 100000].every((m) => Math.abs(heard(m) - 1) < 0.05);
    const truth = [rising, saysNothing, cHolds, dHolds, eHolds];
    const chosen = truth.flatMap((ok, i) => (ok ? [i + 1] : []));

    // ---- p3 ----
    const relapsed = [6, 6, 6, 7, 10, 13, 16, 22, 23];
    const watching = [6, 9, 10, 11, 17, 19, 20, 25, 32, 32, 34, 35];
    if (relapsed.length + watching.length !== 21) throw new Error('p3：不是 21 个孩子');
    // 复发的贡献密度，没复发的贡献「还没复发」的概率；快慢在第 10 周换一次
    const logLik = (early: number, late: number): number => {
      const survive = (t: number): number => -Math.min(t, 10) / early - Math.max(t - 10, 0) / late;
      const a = relapsed.reduce((s, t) => s + survive(t) - Math.log(t <= 10 ? early : late), 0);
      return a + watching.reduce((s, t) => s + survive(t), 0);
    };
    // 最高点应在「这一段看过的总周数 ÷ 这一段里复发的个数」；和直接找的位置对过再用
    const all = [...relapsed, ...watching];
    const early = all.reduce((s, t) => s + Math.min(t, 10), 0) / relapsed.filter((t) => t <= 10).length;
    const late = all.reduce((s, t) => s + Math.max(t - 10, 0), 0) / relapsed.filter((t) => t > 10).length;
    const onlyRelapsed = relapsed.reduce((s, t) => s + t, 0) / relapsed.length;
    const whole = argmax((x) => logLik(x, x), 1, 500);
    if (Math.abs(whole - 359 / 9) > 1e-4) throw new Error(`p3：整段 ${whole}`);
    const peakEarly = argmax((x) => logLik(x, 40), 1, 500);
    const peakLate = argmax((x) => logLik(40, x), 1, 500);
    if (Math.abs(peakEarly - early) > 1e-4 || Math.abs(peakLate - late) > 1e-4) throw new Error(`p3：${peakEarly}、${peakLate}`);
    // 常见的错：不管没复发的；把第 10 周那个算到后一段
    const wrong = [35 / 5, 34 / 4, 190 / 4, 169 / 5];
    if (wrong.some((x) => judgedRight(Math.round(x), early, 0.5) || judgedRight(Math.round(x), late, 0.5))) throw new Error('p3：错答案会判对');

    // ---- p4 ----
    const O = 0.464;
    const A = 0.434;
    const B = 0.072;
    const AB = 0.03;
    if (Math.abs(O + A + B + AB - 1) > 1e-12) throw new Error('p4：四个比例加起来不是 1');
    const independent = (A + AB) * (B + AB);
    const o = solve((x) => x * x, O, 0, 1);
    const oa = solve((x) => x * x, O + A, 0, 1);
    const genes: Record<string, number> = { A: oa - o, B: 1 - oa, O: o };
    const types: Record<string, number> = { O: 0, A: 0, B: 0, AB: 0 };
    for (const x of ['A', 'B', 'O'])
      for (const y of ['A', 'B', 'O']) {
        const letters = [...new Set([x, y])].filter((c) => c !== 'O').sort().join('') || 'O';
        types[letters] += genes[x] * genes[y];
      }
    if (Math.abs(types.O - O) > 1e-9 || Math.abs(types.A - A) > 1e-9) throw new Error('p4：倒推的比例回不去');
    const oneGene = types.AB;
    const ratioOf = (q1: number, q2: number): number => Math.exp(15 * Math.log(q2 / q1) + 485 * Math.log((1 - q2) / (1 - q1)));
    const p1r = Number((100 * independent).toFixed(1));
    const p2r = Number((100 * oneGene).toFixed(1));
    const lr = ratioOf(p1r / 100, p2r / 100);
    if (Math.round(ratioOf(independent, oneGene)) !== Math.round(lr)) throw new Error('p4：取不取小数，倍数取整后不同');

    return {
      p1: { type: 'tuple', value: [three, four] },
      p2: { type: 'choice', value: chosen },
      p3: { type: 'tuple', value: [onlyRelapsed, early, late] },
      p4: { type: 'tuple', value: [100 * independent, 100 * oneGene, lr] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
