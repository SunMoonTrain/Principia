// 独立验算 physics.newtonian-mechanics.drag 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的解（v_T、v_T(1 − e^{−t/τ})、平方阻力下 1/v 线性增长）；二是不用这些解：
// 把运动方程交给四阶龙格-库塔法积分——p1 从静止积到落地，p3 积到 0.20 s，p4 积到速度减半。选择题把子弹的上升、下落各积一遍，逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.drag.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, linear, rk4, rk4Until } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;

/** 线性阻力下从静止下落（取向下为正），积到 t 时的速度。 */
const vLinear = (m: number, b: number, t: number) => rk4((_s, y) => [g - (b / m) * y[0]], [0], 0, t, 20000)[0];

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.drag',
  notes: {
    p1: '逐行假设「这一行被改过」：另外三行的 t√m 要彼此相差不到 5%，这一行要离它们的平均值 10% 以上，只有 97.5 格令那行满足；和积分核对：逐行去掉，用二分找 c，使另外三行由静止积分 83 m 的落地时间总误差为零，再看去掉的这一行和三行各差多少，得到同一行。E 的后半句（重量乘时间都差不多）属实，但查得出一行，所以错。',
    p2: '取终端速度 90 m/s、枪口速度 820 m/s，把整个上升、下落积分：A 最高点的加速度是 −g，不是零（错）；B 出枪口时加速度约 84g，终端速度取 80 到 95 m/s 都超过 70g（对）；C 上升约 13 s，下落更长（错）；D 枪口速度 1640 m/s，落地速度几乎不变（错）；E 在 5% 到 95% 的最大高度上逐处比较，上升都比下落快（对）。',
    p3: 'τ = m/b = 0.10 s，v_T = mg/b = 0.98 m/s，v = v_T(1 − e^{−2})；和积分核对。',
    p4: '平方阻力：1/v − 1/v₀ = ct/m，v = v₀/2 时 t = m/(cv₀) = 2.0 s；和积分核对：500 dv/dt = −25v² 从 10 m/s 积到 5 m/s。',
  },
  compute() {
    // p1：质量以格令为单位，c 的单位跟着变；rows 是题面的四行 [重量, 时间]
    const rows = [[156, 17.3], [137.5, 18.8], [97.5, 25.5], [128, 19.4]];
    const mean = (xs: number[]) => xs.reduce((s, x) => s + x, 0) / xs.length;
    const inv = rows.map(([m, t]) => t * Math.sqrt(m));
    const byProduct = rows.map((_r, i) => {
      const rest = inv.filter((_x, j) => j !== i);
      return Math.max(...rest) / Math.min(...rest) < 1.05 && Math.abs(inv[i] / mean(rest) - 1) > 0.1;
    });
    // 不假定一开始就是终端速度：从静止积分到落下 83 m
    const fallTime = (m: number, c: number) =>
      rk4Until(linear((_t, _x, v) => g - (c / m) * v * v), [0, 0], 0, 2e-2, 1e5, (_t, s) => s[0] - 83).t;
    const byIntegral = rows.map((r, i) => {
      const rest = rows.filter((_x, j) => j !== i);
      const c1 = bisect((c) => mean(rest.map(([m, t]) => fallTime(m, c) / t)) - 1, 1, 1000);
      return rest.every(([m, t]) => Math.abs(fallTime(m, c1) / t - 1) < 0.03) && Math.abs(r[1] / fallTime(r[0], c1) - 1) > 0.1;
    });
    check(JSON.stringify(chosen(byProduct)) === JSON.stringify(chosen(byIntegral)), 'p1 两种查法找出同一行');
    check(chosen(byProduct).length === 1, 'p1 只有一行可疑');
    // 当年记的 22 又 1/8 秒放回去，四行都合得上
    check(Math.abs((22.125 * Math.sqrt(97.5)) / mean([inv[0], inv[1], inv[3]]) - 1) < 0.03, 'p1 当年记的数合得上');
    // E：重量乘时间确实都差不多（离平均值不到 6%），但平方阻力下能查出一行，所以「查不出来」是错的
    const mt = rows.map(([m, t]) => m * t);
    check(mt.every((x) => Math.abs(x / mean(mt) - 1) < 0.06), 'p1 选项 E 的后半句属实');
    const p1 = chosen([...byProduct, !byProduct.some(Boolean)]);

    // p2：取向上为正，阻力和速度反向；c/m 由终端速度 90 m/s 定
    const shot = (v0: number) => {
      const acc = (v: number) => -g - (g / 90 ** 2) * v * Math.abs(v);
      const up = rk4Until(linear((_t, _x, v) => acc(v)), [0, v0], 0, 1e-3, 1e7, (_t, s) => -s[1]);
      const down = rk4Until(linear((_t, _x, v) => acc(v)), [up.y[0], 0], 0, 1e-3, 1e7, (_t, s) => -s[0]);
      return { top: up.y[0], a0: acc(v0), aTop: acc(0), tUp: up.t, tDown: down.t, vEnd: -down.y[1] };
    };
    const s1 = shot(820);
    check(Math.abs(s1.vEnd / 90 - 1) < 0.01, 'p2 落地时已经接近终端速度');
    const optA = s1.aTop === 0;
    const optB = -s1.a0 / g > 70 && [80, 85, 95].every((vT) => (820 / vT) ** 2 + 1 > 70);
    const optC = s1.tUp > s1.tDown;
    const optD = shot(1640).vEnd / s1.vEnd > 1.5;
    const kk = g / 90 ** 2;
    const optE = Array.from({ length: 19 }, (_, i) => 0.05 * (i + 1)).every((q) => {
      const h = q * s1.top;
      const up = rk4Until(linear((_t, _x, v) => -g - kk * v * Math.abs(v)), [0, 820], 0, 1e-3, 1e7, (_t, s) => s[0] - h);
      const down = rk4Until(linear((_t, _x, v) => -g - kk * v * Math.abs(v)), [s1.top, 0], 0, 1e-3, 1e7, (_t, s) => h - s[0]);
      return up.y[1] > -down.y[1];
    });
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（m/s）
    const m = 0.002;
    const b = 0.02;
    const vT = (m * g) / b;
    const tau = m / b;
    const p3 = agree(vLinear(m, b, 0.2), vT * (1 - Math.exp(-0.2 / tau)), 'p3 0.20 s 末的速度', 1e-9);

    // p4（s）
    const e4 = rk4Until((_t, y) => [-(25 / 500) * y[0] * y[0]], [10], 0, 1e-5, 1e8, (_t, y) => 5 - y[0]);
    const p4 = agree(e4.t, 500 / (25 * 10), 'p4 速度减半的时间', 1e-8);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
