// 独立验算 physics.special-relativity.length-contraction 的 p1–p4（简单题、中等题）。
// S′ 里静止的杆在 S 里多长，不用 L/γ：用 _relativity.ts 的 restPoint，按雷达法（只用光信号和爱因斯坦对钟）
// 找出杆另一端在 S 的同一时刻 t = 0 的位置，再和 L/γ 核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.length-contraction.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, clockRate, gamma, radar, restPoint } from './physics.special-relativity._relativity.ts';

export const verification: Verification = {
  lesson: 'physics.special-relativity.length-contraction',
  notes: {
    p1: '雷达法求长 1 的杆在 β = 0.01、0.02 时在 S 里的长度，短掉的份额除以 β² 后外推到 β = 1e-4，乘地球直径；和 D(1 − √(1 − β²)) 核对，单位 m。',
    p2: '甲船在 S′ 里静止（船头 0、船尾 −1），乙船在 S 里静止（船尾 0、船头 −1），甲相对乙以 v 运动，v 取 0.1c 到 0.95c。炮响是 S′ 里 (0, −1) 的事件，换到 S：用雷达法解出它的 (t, x)，再用公式核对；x < −1 就没有打中。A、B、C 由此判；D：甲船在 S 里的长度（雷达法）小于 1；E：炮响在 S 里的时刻早于对齐（t = 0），那时甲的船头在乙的船尾后面（x < 0）。',
    p3: '对 v 二分：飞船的钟（光钟）测得的时间 = (90 m / v) × 读数比 = 0.4 μs；和 βγ = 90/(c·0.4 μs) 解出的 β 核对。',
    p4: '杆在 S′ 里从原点到 (cos 60°, sin 60°)，雷达法求另一端在 S 的 t = 0 时刻的位置（y 不变），求长度；和 √((0.5/γ)² + 0.75) 核对。',
  },
  compute() {
    // p1（c = 1）
    const share = (b: number): number => (1 - restPoint(b, 1, 1).x) / (b * b);
    const s1 = share(0.01);
    const s2 = share(0.02);
    const slope = (s2 - s1) / (0.02 ** 2 - 0.01 ** 2);
    const beta1 = 30 / 3.0e5;
    const shareEarth = (s1 - slope * 0.01 ** 2) * beta1 ** 2 + slope * beta1 ** 4;
    const p1 = agree(1.274e7 * shareEarth, 1.274e7 * (1 - Math.sqrt(1 - beta1 ** 2)), 'p1', 1e-6);

    // p2：S 是乙船静止的参考系，S′ 是甲船静止的参考系。对齐是两边的原点事件 (0, 0)
    const speeds = [0.1, 0.3, 0.6, 0.8, 0.95];
    const fires = speeds.map((v) => {
      // 炮响在 S′ 里是 (t′, x′) = (0, −1)。S 里炮沿 x = X0 + vt 运动，X0 由雷达法求；再对 t 二分使雷达坐标 t′ = 0
      const X0 = restPoint(v, 1, -1).x;
      const t = bisect((s) => radar(v, 1, { t: s, x: X0 + v * s }).t, -20, 20);
      const x = X0 + v * t;
      agree(t, -gamma(v) * v, 'p2 炮响的时刻', 1e-8);
      agree(x, -gamma(v), 'p2 炮响的地点', 1e-8);
      return { v, t, x };
    });
    // 乙船在 S 里占 −1 ≤ x ≤ 0
    const hitInB = fires.some((f) => f.x >= -1 && f.x <= 0);
    // 甲船的参考系里：乙船以 −v 运动，船尾在 0，船头伸到 −1/γ；炮在 −1
    const hitInA = speeds.some((v) => restPoint(-v, 1, -1).x <= -1);
    const A2 = hitInB;
    const B2 = hitInB && !hitInA;
    const C2 = !hitInA && !hitInB;
    const D2 = speeds.some((v) => Math.abs(restPoint(v, 1, -1).x) >= 1);
    // 炮响时甲的船头在 S 里的位置是 v·t，乙的船尾在 0
    const E2 = fires.every((f) => f.t < 0 && f.v * f.t < 0);
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const c = 3e8;
    const shipTime = (v: number): number => (90 / v) * clockRate(v / c, 1);
    const v3 = bisect((v) => shipTime(v) - 0.4e-6, 0.01 * c, 0.999 * c);
    const bg = 90 / (c * 0.4e-6);
    const p3 = agree(v3 / c, bg / Math.sqrt(1 + bg * bg), 'p3');

    // p4
    const end4 = restPoint(0.8, 1, Math.cos(Math.PI / 3), Math.sin(Math.PI / 3));
    check(end4.y === Math.sin(Math.PI / 3), 'p4 横向坐标不变');
    const p4 = agree(Math.hypot(end4.x, end4.y), Math.hypot(0.5 / gamma(0.8), Math.sqrt(3) / 2), 'p4');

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
