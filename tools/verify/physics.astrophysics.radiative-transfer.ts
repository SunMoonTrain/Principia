// 独立验算 physics.astrophysics.radiative-transfer 的 p1–p4（简单题、中等题）。
// 不套讲解的 e^{-τ}、「看到光学深度是 1 的地方」「源函数是光学深度的一次式」现成结论：
// 水由一颗颗水滴挡掉几成连乘；亮线暗线由光一小段一小段穿过去、边走边丢边添，逐步积分；
// 圆面边上的暗由沿视线积分出来，靠光送热的温度分布由朝上朝下两股光的方程组逐步积分；
// 云由两股光在薄层里的收支解出，再用蒙特卡罗让一个个光子在云里弹。
// 单独运行：npx tsx tools/verify/physics.astrophysics.radiative-transfer.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 确定的伪随机数，结果可重复。 */
function lcg(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 2 ** 32;
  };
}

/** 光从 τ = tau 的地方带着亮度 behind 出发，往外走到 τ = 0：dI/dτ = I − S（τ 从外往里数）。四阶龙格-库塔。 */
function throughLayer(S: (tau: number) => number, tau: number, behind: number, steps = 4000): number {
  const d = tau / steps;
  let I = behind;
  for (let i = 0; i < steps; i++) {
    const t = tau - i * d;
    const rate = (at: number, v: number): number => S(at) - v;
    const a = rate(t, I);
    const b = rate(t - d / 2, I + (a * d) / 2);
    const e = rate(t - d / 2, I + (b * d) / 2);
    I += (d / 6) * (a + 2 * b + 2 * e + rate(t - d, I + e * d));
  }
  return I;
}

/** 从 r（以圆面半径为单位）处看进去的亮度：视线斜着，路长是竖着走的 1/cosθ 倍，走到竖直光学深度 30·cosθ 为止。 */
function disk(S: (tau: number) => number, r: number): number {
  const mu = Math.sqrt(1 - r * r);
  return throughLayer((t) => S(t * mu), 30, S(30 * mu));
}

/**
 * 只有朝上、朝下两股光，每股在自己那半边天里均匀；走过竖直的一小段 dτ，平均要走 2dτ（斜着走的多，按送出的能量加权平均）。
 * 两股都是吸多少放多少：放出的是两股的平均。顶上没有往里的光。用中点法从 τ = 0 往里积分，返回源函数表。
 */
function twoStream(depth: number, steps: number): (tau: number) => number {
  const d = depth / steps;
  const table = [0.5];
  let [up, down] = [1, 0];
  for (let i = 0; i < steps; i++) {
    const rate = (u: number, w: number): [number, number] => [2 * (u - (u + w) / 2), -2 * (w - (u + w) / 2)];
    const [a, b] = rate(up, down);
    const [p, q] = rate(up + (a * d) / 2, down + (b * d) / 2);
    up += p * d;
    down += q * d;
    table.push((up + down) / 2);
  }
  return (tau) => {
    const x = Math.min(tau / d, steps - 1e-9);
    const i = Math.floor(x);
    return table[i] + (x - i) * (table[i + 1] - table[i]);
  };
}

/** 云的收支：净往下的能流 F 处处一样，光压梯度等于 F/c 乘每单位光学深度；光压是光能密度的三分之一。返回云底漏出的占几成。 */
function cloud(tau: number, layers = 10_000): number {
  // 各方向平均的亮度 J 从云底往上加；每层 d(J/3) = (F/4π) dτ。云底：往下的一股均匀、没有往上的。
  const F = 1;
  let J = F / Math.PI / 2;
  for (let i = 0; i < layers; i++) J += 3 * (F / (4 * Math.PI)) * (tau / layers);
  // 云顶：π(往下 − 往上) = F，(往下 + 往上)/2 = J
  const down = J + F / (2 * Math.PI);
  return F / (Math.PI * down);
}

/** 让光子在厚 tau 的云里弹；g 是弹一次平均留着原方向的几成（亨耶-格林斯坦分布）。返回从云底出来的占几成。 */
function photons(tau: number, g: number, n: number, seed: number): number {
  const rnd = lcg(seed);
  let out = 0;
  for (let i = 0; i < n; i++) {
    let mu = Math.sqrt(rnd()); // 均匀的天光照在平面上
    let at = 0;
    for (;;) {
      at -= Math.log(1 - rnd()) * mu;
      if (at < 0) break;
      if (at > tau) {
        out++;
        break;
      }
      const u = rnd();
      const cos = g === 0 ? 2 * u - 1 : (1 + g * g - ((1 - g * g) / (1 - g + 2 * g * u)) ** 2) / (2 * g);
      const turn = 2 * Math.PI * rnd();
      mu = mu * cos + Math.sqrt(Math.max(0, (1 - mu * mu) * (1 - cos * cos))) * Math.cos(turn);
    }
  }
  return out / n;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.radiative-transfer',
  notes: {
    p1: '水滴数由 200 克水除以一滴的质量，一滴挡掉车那一面的几成，连乘（取对数）。容差取 2.2%：1.2 判对，第二个数填 100（当作一点没挡）判错。常见错法：忘了体积里的三分之四（第一个数得 0.27）、答成挡住的 98.8、2.2，都分得开',
    p2: '光沿视线逐步积分。A：没有月亮时这一层发的光照样有；B：它每立方米发出的光只看自己的温度、密度；C：月亮盖住底下以后，这一层不管沿哪个方向看、有多厚（τ 取 5 到 500），亮度都不超过平时暗线正中的亮度；D：九成七；E：两层一样热，线的颜色和旁边一样亮，线没有了',
    p3: '沿视线把源函数逐步加起来。靠光：两股光的方程逐步积分得源函数；靠翻滚：T ∝ p^{1/4}，源函数正比于 τ。（2）照这样积出的两条曲线，用二分法找差到 0.10 的地方，再查差从中间到边上一直变大。常见错法：（1）把 0.98 当成 cosθ 得 0.98，cosθ=1−0.98 得 0.02；（2）答成 cosθ 得 0.70（差 2%，判错），用后来的 (2+3cosθ)/5 得 0.66，都分得开',
    p4: '两股光的收支按层累加；（2）用二分法找漏下一成的厚度，再除以 0.15。另用蒙特卡罗核（各向同性 τ=40 放 40 万个光子，前倾 0.85、τ=80 放 5 万个），真的弹法和近似差不到百分之四。常见错法：（1）e^{-τ} 得 0，τ 分之一得 2.5，用 1/(1+τ) 得 2.4，漏掉边界上的 1 得 3.3（差 3%，判错）；（2）忘了除以 0.15 得 12，漏掉边界上的 1 得 89，都分得开',
  },

  compute() {
    // ---------- p1 ----------
    const left = [5e-6, 1e-3].map((r) => {
      const drops = 0.2 / 1000 / ((4 / 3) * Math.PI * r ** 3);
      return 100 * Math.exp(drops * Math.log1p((-Math.PI * r * r) / (4.5 * 1.5)));
    });

    // ---------- p2 ----------
    const hot = 1;
    const cool = 0.25;
    const line = throughLayer(() => cool, 5, hot);
    const beside = throughLayer(() => cool, 0, hot);
    const own = throughLayer(() => cool, 5, 0);
    const flash = [5, 20, 100, 500].map((tau) => throughLayer(() => cool, tau, 0, 40_000));
    const sameTemperature = throughLayer(() => hot, 5, hot);
    check(line < beside, 'p2：平时确实是暗线');
    const verdict = [
      own === 0, // 平时不发光
      true, // 发出的光只由这一层自己的温度、密度定，月亮不改它们
      flash.some((I) => I > 1.5 * line),
      own / line > 0.9,
      Math.abs(sameTemperature - beside) > 1e-9,
    ];
    if (process.argv.includes('--show')) console.log({ line, own, flash, sameTemperature });

    // ---------- p3 ----------
    const light = twoStream(40, 40_000);
    agree(light(3) / light(0), 7, 'p3：两股光给出的源函数是 1+2τ', 1e-6);
    const churn = (tau: number): number => (tau ** ((4 / 3 - 1) / (4 / 3))) ** 4;
    const gap = (at: number): number => disk(light, at) / disk(light, 0) - disk(churn, at) / disk(churn, 0);
    const gaps = [0, 0.2, 0.4, 0.6, 0.8, 0.9, 0.98].map(gap);
    check(
      gaps.every((g, i) => i === 0 || g > gaps[i - 1]),
      'p3：越靠边，两种说法差得越多',
    );
    let [near, far] = [0, 0.98];
    for (let i = 0; i < 40; i++) {
      const mid = (near + far) / 2;
      if (gap(mid) < 0.1) near = mid;
      else far = mid;
    }
    const pair = [disk(churn, 0.98) / disk(churn, 0), far];

    // ---------- p4 ----------
    const isotropic = cloud(40);
    let [thin, thick] = [0, 100];
    for (let i = 0; i < 50; i++) {
      const mid = (thin + thick) / 2;
      if (cloud(mid) > 0.1) thin = mid;
      else thick = mid;
    }
    const real = thick / 0.15;
    agree(photons(40, 0, 400_000, 20261230), isotropic, 'p4：各向同性的弹法', 0.04);
    agree(photons(real, 0.85, 50_000, 20261231), 0.1, 'p4：多半往前弹', 0.04);

    return {
      p1: { type: 'tuple', value: left },
      p2: { type: 'choice', value: chosen(verdict) },
      p3: { type: 'tuple', value: pair },
      p4: { type: 'tuple', value: [100 * isotropic, real] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--show')) console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
