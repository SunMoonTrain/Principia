// 独立验算 math.vector-calculus.multivariable-chain-rule 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.multivariable-chain-rule.ts
// 不用链式法则：先把复合函数整个代出来，再对它数值求导；「保持不变」用二分法逐点解出来再差分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, derivative } from './math.vector-calculus._vc.ts';

export const verification: Verification = {
  lesson: 'math.vector-calculus.multivariable-chain-rule',
  notes: {
    p1: '设山脚第 0 天 5 度、开花要 12 度，用二分法解出第 50 天、第 51 天开花的高度，相减；再反过来，算相差 1000 米的两个高度各在哪一天到 12 度，天数差就是晚开的天数，高差除以它和前面一致；天数另用「温差 ÷ 每天升的度数」核对。',
    p2: '把 x = s + t、y = s − t 代进 z，固定 t = 0，对 s 在 s = 1 处中心差分求导。',
    p3: '不求导：对每个时刻用二分法解出使演员像高不变的焦距，再对焦距和路灯像高做中心差分；另用两个像高之比核对（比值里焦距消掉，只剩距离）。',
    p4: '把 x = r cos θ、y = r sin θ 代进 z，固定 r = 2，对 θ 在 π/6 处中心差分求导。',
  },
  compute() {
    // p1
    const T1 = (h: number, day: number): number => 5 + 0.2 * day - (0.6 * h) / 100;
    const bloomHeight = (day: number): number => bisect((h) => T1(h, day) - 12, -1e4, 1e4);
    const p1 = bloomHeight(51) - bloomHeight(50);
    const bloomDay = (h: number): number => bisect((day) => T1(h, day) - 12, 0, 1e4);
    const later = bloomDay(1300) - bloomDay(300);
    if (Math.abs(1000 / later - p1) > 1e-6) throw new Error('p1：两种算法不一致');
    if (Math.abs((1000 * 0.006) / 0.2 - later) > 1e-6) throw new Error('p1：晚开的天数应等于温差除以每天升的度数');

    // p2
    const z2 = (s: number, t: number): number => Math.exp((s + t) * (s - t));
    const p2 = derivative((s) => z2(s, 0), 1);

    // p3
    // 长度以毫米计。演员的高度随便设成 1700，不影响结果；路灯的高度由「离 20 米时像高 10」定出。
    const image = (p: number, H: number, d: number): number => (p * H) / d;
    const actor = 1700;
    const lamp = (10 * 20000) / 50;
    const focal = (t: number): number => bisect((p) => image(p, actor, 4000 + 1000 * t) - image(50, actor, 4000), 1, 1000);
    const lampImage = (t: number): number => image(focal(t), lamp, 20000 + 1000 * t);
    const p3 = [derivative(focal, 0), derivative(lampImage, 0)];
    // 路灯像高 ÷ 演员像高 = (H灯/H人)·(d人/d灯)，和焦距无关；演员像高不变，所以路灯像高正比于 d人/d灯
    const ratio = (t: number): number => (4 + t) / (20 + t);
    if (Math.abs((10 * derivative(ratio, 0)) / ratio(0) - p3[1]) > 1e-6) throw new Error('p3：两种算法不一致');
    if (Math.abs((50 * (4 + 0.4)) / 4 - focal(0.4)) > 1e-9) throw new Error('p3：焦距应和演员的距离成正比');

    // p4
    const z4 = (r: number, th: number): number => (r * Math.cos(th)) ** 2 - (r * Math.sin(th)) ** 2;
    const p4 = derivative((th) => z4(2, th), Math.PI / 6);

    return {
      p1: { type: 'tuple', value: [p1, later] },
      p2: { type: 'number', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
