// 独立验算 physics.special-relativity.lorentz-transformation 的 p1–p4（简单题、中等题）。
// 事件在 S′ 里的坐标用两种算法：一是洛伦兹变换的公式；二是 _relativity.ts 的雷达法（S′ 原点的光钟发光、收光，
// 按爱因斯坦对钟定 t′、x′，只用光在 S 里以 c 传播），两者先互相核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.lorentz-transformation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, boost, chosen, clockRate, gamma, lambdaMatrix, radar } from './physics.special-relativity._relativity.ts';

export const verification: Verification = {
  lesson: 'physics.special-relativity.lorentz-transformation',
  notes: {
    p1: '在航线上 0 到 3.84 光秒之间对 x 二分，使雷达法算出的 t′ 等于 4 s；和由 γ(t − βx) = t 解出的 x = t(1 − 1/γ)/β 核对。解答里的 x′ = −3 也用雷达法核对。',
    p2: 'A：取 t > 0、x < 0 的事件，雷达法算出 t′ > t（反例）；B：0.1c 到 0.95c 几个速度下，S 里同时、相距 1 光秒的两次闪灯，雷达法算出的 |Δx′| 和 γ 一致，都大于 1；C：同一个事件用 v、−v 各算一次雷达坐标，t′ 不同（反例）；D：在 0.1c 到 0.95c 几个速度下，雷达法把 (ct, x) = (1, 0)、(0, 1) 换成 S′ 坐标，拼成矩阵求行列式，等于 1，和 Λ(β) 的行列式一致；四个数里绝对值最小的是 γβ，速度取到 0.999999c 时一路变大，超过 500；E：S 里 x = 0 处隔 1 秒的两次闪灯，雷达法算出的 |Δx′| 和 γβ 一致，0.8c、0.95c 时大于 1（反例），而 |Δx′|/Δt′ 仍是 β。',
    p3: '对 v 二分，使雷达法算出 A、B 在 S′ 里的 t′ 相同；和 c²Δt/Δx 核对。',
    p4: '地球参考系里逐步追信号（二分），飞船的钟走多快用光钟算（clockRate）；和飞船参考系里地球以 0.8c 退去、信号来回追的算法核对，再和洛伦兹变换（逆变换、正变换）核对。',
  },
  compute() {
    // p1（c = 1）
    const v1 = 0.96;
    const x1 = bisect((x) => radar(v1, 1, { t: 4, x }).t - 4, 0, v1 * 4 - 1e-9);
    const p1 = agree(x1, (4 * (1 - 1 / gamma(v1))) / v1, 'p1', 1e-8);
    agree(radar(v1, 1, { t: 4, x: x1 }).x, -3, 'p1 解答里的 x′', 1e-7);

    // p2
    const early = radar(0.6, 1, { t: 1, x: -1 });
    const A2 = !(early.t > 1);
    const speeds = [0.1, 0.3, 0.6, 0.8, 0.95];
    const B2 = speeds.every((v) => {
      const gap = Math.abs(radar(v, 1, { t: 0, x: 1 }).x - radar(v, 1, { t: 0, x: 0 }).x);
      return agree(gap, gamma(v), 'p2 B', 1e-8) > 1;
    });
    const one = radar(0.6, 1, { t: 2, x: 0.5 });
    const other = radar(-0.6, 1, { t: 2, x: 0.5 });
    const C2 = Math.abs(one.t - other.t) < 1e-9 && Math.abs(one.x + other.x) < 1e-9;
    // 矩阵的四个数：雷达法把 (1, 0)、(0, 1) 换过去，看绝对值里最小的一个
    const smallest = (v: number): number => {
      const p = radar(v, 1, { t: 1, x: 0 });
      const q = radar(v, 1, { t: 0, x: 1 });
      const least = Math.min(...[p.t, p.x, q.t, q.x].map(Math.abs));
      return agree(least, gamma(v) * v, 'p2 D 四个数', 1e-6);
    };
    const near1 = [...speeds, 0.99, 0.9999, 0.999999].map(smallest);
    const grows = near1.every((s, i) => i === 0 || s > near1[i - 1]) && near1[near1.length - 1] > 500;
    const D2 = grows && speeds.every((v) => {
      const p = radar(v, 1, { t: 1, x: 0 });
      const q = radar(v, 1, { t: 0, x: 1 });
      const det = p.t * q.x - q.t * p.x;
      const L = lambdaMatrix(v);
      agree(det, L[0][0] * L[1][1] - L[0][1] * L[1][0], 'p2 D', 1e-8);
      return Math.abs(det - 1) < 1e-8;
    });
    const E2 = speeds.every((v) => {
      const first = radar(v, 1, { t: 0, x: 0 });
      const second = radar(v, 1, { t: 1, x: 0 });
      const gap = agree(Math.abs(second.x - first.x), gamma(v) * v, 'p2 E 相距', 1e-8);
      agree(gap / (second.t - first.t), v, 'p2 E 灯的速率', 1e-8);
      return gap <= 1;
    });
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const c = 3e8;
    const dt3 = 1e-6;
    const dx3 = 600;
    const v3 = bisect((v) => radar(v, c, { t: dt3, x: dx3 }).t - radar(v, c, { t: 0, x: 0 }).t, -0.99 * c, 0.99 * c);
    const p3 = agree(v3 / c, (c * c * dt3) / dx3 / c, 'p3', 1e-8);

    // p4
    // 地球参考系，单位：小时、光小时
    const v4 = 0.8;
    const rate = clockRate(v4, 1);
    const ask = 1 / rate;
    const heard = bisect((t) => v4 * ask - (t - ask), ask, ask + 10);
    const answered = bisect((t) => v4 * t - (t - heard), heard, 1000);
    const byEarth = rate * answered;
    // 飞船参考系：地球在 −v t′ 处退去
    const heard2 = bisect((t) => t - 1 - v4 * t, 1, 1000);
    const byShip = heard2 + v4 * heard2;
    agree(byEarth, byShip, 'p4：两个参考系', 1e-8);
    agree(heard, rate * heard2, 'p4：地球的钟收到时的读数', 1e-8);
    // 洛伦兹变换
    const [tAsk, xAsk] = boost(-v4, 1, 0);
    const tHeard = tAsk + xAsk;
    const tBack = tHeard / (1 - v4);
    const p4 = agree(byEarth, boost(v4, tBack, v4 * tBack)[0], 'p4', 1e-8);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
