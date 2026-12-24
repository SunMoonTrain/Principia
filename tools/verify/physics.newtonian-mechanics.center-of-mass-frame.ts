// 独立验算 physics.newtonian-mechanics.center-of-mass-frame 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（K′ = m₁m₂|v₁ − v₂|²/[2(m₁ + m₂)]、质心系里弹性碰撞只转方向不改快慢）；
// 二是不用这些式子：p1 先求质心速度、再把各自相对质心的动能加起来；p3 在太阳参考系里按牛顿第二定律积分探测器和木星，
// 二分出让探测器按题里的方向离开的瞄准距离，量它离开时的速率；p4 用动量守恒、动能守恒直接解质量之比，
// 再用两个硬圆盘的二维模拟核对两个角。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.center-of-mass-frame.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, bisect, check, chosen, collide1D, deg, rk4Until } from './physics.newtonian-mechanics._nm.ts';

const K = (m: number, v: number) => 0.5 * m * v * v;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.center-of-mass-frame',
  notes: {
    p1: 'K′ = m₁m₂|v₁ − v₂|²/[2(m₁ + m₂)] = 2 × 1 × 36/6；和直接算核对：v_C = (2 × 3 − 1 × 3)/3 = 1 m/s，K′ = ½ × 2 × 2² + ½ × 1 × 4²。',
    p2: '逐条用例子（2 kg 以 3 m/s、1 kg 以 −3 m/s）：A 在以 w 运动的参考系里动能 K(w)，w 从 −10 扫到 10，最小值在 w = v_C 处（对）；B 质心系里速度 2、−4，大小之比 1 : 2 = m₂ : m₁（对）；C 质心系里总动能 12 J ≠ 0（错）；D 锁住后的动能损失，原参考系和质心系里都是 12 J（错）；E 质心系的速度就是 v_C = P/M = 1 m/s，扫描找到的最小点也在这里（对）。',
    p3: '换到木星：(7.6 − 12.8, 6.4)，速率 √(5.2² + 6.4²) 不变，方向转到 37°，再加上 12.8；和积分核对：太阳参考系里探测器（质量取木星的 1e-9）和木星只受彼此的引力，GM = 1.267e8 km³/s²，从相距 2.5e7 km 积到又相距 2.5e7 km，二分瞄准距离使离开的方向成 37°，读出相对太阳的速率。',
    p4: 'k = sin76.1°/sin13.5°（质心系里的三角形）；和原来参考系里核对：动量守恒解出 p₁′ = sin45.2°/sin121.3°、p₂′ = sin76.1°/sin121.3°，动能守恒给出 k = p₂′²/(1 − p₁′²)；再用质量 1 和 k 的两个硬圆盘模拟，二分瞄准距离使被撞的偏 45.2°，核对撞上去的偏 76.1°。',
  },
  compute() {
    // p1（J）
    const m1 = 2;
    const m2 = 1;
    const v1 = 3;
    const v2 = -3;
    const vC = (m1 * v1 + m2 * v2) / (m1 + m2);
    const direct = K(m1, v1 - vC) + K(m2, v2 - vC);
    const p1 = agree(direct, (m1 * m2 * (v1 - v2) ** 2) / (2 * (m1 + m2)), 'p1 质心系里的动能', 1e-12);

    // p2
    const Kw = (w: number) => K(m1, v1 - w) + K(m2, v2 - w);
    const wMin = argmax((w) => -Kw(w), -10, 10);
    const optA = Math.abs(wMin - vC) < 1e-6 && Kw(5) > Kw(vC) && Kw(-5) > Kw(vC);
    const optB = Math.abs(Math.abs(v1 - vC) / Math.abs(v2 - vC) - m2 / m1) < 1e-12;
    const optC = direct === 0;
    const [l1] = collide1D(m1, m2, v1, v2, true);
    const lossLab = K(m1, v1) + K(m2, v2) - K(m1 + m2, l1);
    const lossCM = K(m1, v1 - vC) + K(m2, v2 - vC) - K(m1 + m2, l1 - vC);
    const optD = lossLab > lossCM + 1e-6;
    const optE = Math.abs(wMin - (m1 * v1 + m2 * v2) / (m1 + m2)) < 1e-6;
    check(Math.abs(lossLab - lossCM) < 1e-6, 'D 两个参考系里的损失相同');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（km/s）：探测器掠过木星。时间变量换成 s，dt = r ds，靠近木星时自动走细
    const GMJ = 1.267e8;
    const eps = 1e-9; // 探测器和木星的质量之比（真实的还要小得多）
    const VJ = 12.8;
    const rel = [7.6 - VJ, 6.4];
    const u = Math.hypot(rel[0], rel[1]);
    const D = 2.5e7;
    // 状态：探测器的位置、速度，木星的位置、速度，都相对太阳
    const flyby = (b: number): number[] => {
      const e = [rel[0] / u, rel[1] / u];
      const back = Math.sqrt(D * D - b * b);
      const s0 = [-back * e[0] - b * e[1], -back * e[1] + b * e[0], 7.6, 6.4, 0, 0, VJ, 0];
      const rhs = (_s: number, y: number[]): number[] => {
        const dx = y[0] - y[4];
        const dy = y[1] - y[5];
        const r = Math.hypot(dx, dy);
        const k = GMJ / (r * r * r);
        return [r * y[2], r * y[3], -r * k * dx, -r * k * dy, r * y[6], r * y[7], r * eps * k * dx, r * eps * k * dy];
      };
      return rk4Until(rhs, s0, 0, 1e-4, 1e6, (_s, y) => Math.hypot(y[0] - y[4], y[1] - y[5]) - D * (1 - 1e-9)).y;
    };
    // 方向角：来时约 129°，顺时针转到 37°（木星在它的右手边），b > 0 时木星在右边
    const outAngle = (b: number) => {
      const y = flyby(b);
      return Math.atan2(y[3] - y[7], y[2] - y[6]) / deg;
    };
    const bFly = bisect((b) => outAngle(b) - 37, 1.0e6, 6.0e6);
    const yOut = flyby(bFly);
    const formula3 = Math.hypot(VJ + u * Math.cos(37 * deg), u * Math.sin(37 * deg));
    const p3 = agree(Math.hypot(yOut[2], yOut[3]), formula3, 'p3 离开时相对太阳的速率', 1e-6);

    // p4：α 粒子的质量取 1，原来的动量取 1
    const th = 76.1 * deg;
    const ph = 45.2 * deg;
    const pa = Math.sin(ph) / Math.sin(th + ph);
    const pn = Math.sin(th) / Math.sin(th + ph);
    const p4 = agree((pn * pn) / (1 - pa * pa), Math.sin(th) / Math.sin(Math.PI - 2 * ph - th), 'p4 质量之比', 1e-10);
    // 两个半径为 1 的硬圆盘，质量 1 和 k，瞄准距离 b，返回两者碰后的偏角（度）
    const hit = (k: number, b: number): [number, number] => {
      const stiff = 1e7;
      const rhs = (_t: number, s: number[]): number[] => {
        const dx = s[4] - s[0];
        const dy = s[5] - s[1];
        const d = Math.hypot(dx, dy);
        const g = d < 2 ? stiff * (2 - d) : 0;
        return [s[2], s[3], (-g * dx) / d, (-g * dy) / d, s[6], s[7], (g * dx) / d / k, (g * dy) / d / k];
      };
      const e = rk4Until(rhs, [-Math.sqrt(4 - b * b), b, 1, 0, 0, 0, 0, 0], 0, 1e-6, 1e6, (_t, s) => Math.hypot(s[4] - s[0], s[5] - s[1]) - 2 - 1e-12);
      return [Math.atan2(e.y[3], e.y[2]) / deg, -Math.atan2(e.y[7], e.y[6]) / deg];
    };
    const bHit = bisect((b) => hit(p4, b)[1] - 45.2, 0.5, 1.9);
    check(Math.abs(hit(p4, bHit)[0] - 76.1) < 0.02, 'p4 圆盘模拟里撞上去的偏 76.1°');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
