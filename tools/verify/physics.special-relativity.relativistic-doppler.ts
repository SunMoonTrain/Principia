// 独立验算 physics.special-relativity.relativistic-doppler 的 p1–p4（简单题、中等题）。
// 频率比不用多普勒公式：光源的钟每走一个周期发一个波峰（S 里相隔多久由光钟追光算出），波峰沿传播方向
// 到达远处的观察者，到达的时间差 = 发出的时间差 − 光源位移在传播方向上的投影 / c（_relativity.ts 的 dopplerRatio）。
// 光源静止系里的发射方向换到观察者系，用批次 6 的雷达法算光的速度（radarVelocity）。都和公式核对。
// 单独运行：npx tsx tools/verify/physics.special-relativity.relativistic-doppler.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, clockRate, dopplerRatio, gamma, radarVelocity } from './physics.special-relativity._relativity.ts';

export const verification: Verification = {
  lesson: 'physics.special-relativity.relativistic-doppler',
  notes: {
    p1: '两股喷流以 ±β 飞，用光钟和波峰的到达时间差算频率比；先对夹角二分找两条线并到一处的方向，再对 β 二分使那时的波长是 1.04 倍；和 √(1 − 1/1.04²) 核对。',
    p2: '0.28c 去程、回程的帧率由光钟和到达时间差算，得 3/4、4/3（A、B 错）；看完两段的总时间是 25/12 而不是 2，和地球上过的时间一致（C 错）；450 nm 变 600 nm（D 对）；船员看地球另在地球系里数他追上的帧、用他的钟量（E 对）。',
    p3: '对 β 二分，使远离时的频率比（波峰到达时间差算）等于 1/1.5；和 (1.5² − 1)/(1.5² + 1) 核对。',
    p4: '光源静止系里光沿 +y 发出，用雷达法换到观察者系得传播方向 (0.6, 0.8)；再用波峰到达时间差算频率比；和 γ = 1.25 核对。',
  },
  compute() {
    // p1：喷流沿 ±x，光沿 (cos θ, sin θ) 传来。先找两股频率相同的 θ，再对 β 二分使波长是 1.04 倍。
    const both = (b: number, th: number): [number, number] => {
      const dir: [number, number] = [Math.cos(th), Math.sin(th)];
      return [dopplerRatio(b, 1, dir), dopplerRatio(-b, 1, dir)];
    };
    const merge = (b: number): number => {
      const th = bisect((s) => both(b, s)[0] - both(b, s)[1], 0.1, 3);
      return 1 / both(b, th)[0];
    };
    const p1 = agree(bisect((b) => merge(b) - 1.04, 0.05, 0.9), Math.sqrt(1 - 1 / 1.04 ** 2), 'p1', 1e-7);

    // p2
    const beta = 0.28;
    const away = dopplerRatio(beta, 1, [-1, 0]);
    const back = dopplerRatio(beta, 1, [1, 0]);
    agree(away, 3 / 4, 'p2 去程 3/4');
    agree(back, 4 / 3, 'p2 回程 4/3');
    const A2 = Math.abs(away - 0.96) < 1e-6;
    const B2 = back < 1;
    const C2 = Math.abs(1 / away + 1 / back - 2) < 1e-6;
    agree(1 / away + 1 / back, 2 / clockRate(beta, 1), 'p2 C：看完的总时间 = 地球上过的时间');
    const D2 = Math.abs(450 / away - 600) < 1e-6;
    // E：地球每 1 个单位发一帧，沿 +x 传播；飞船以 β 往前跑，隔 1/(1 − β) 追上一帧，船上的钟只走这段时间乘光钟读数比。
    const seenOnShip = 1 / ((1 / (1 - beta)) * clockRate(beta, 1));
    const E2 = Math.abs(seenOnShip - away) < 1e-9;
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p7（思考题，核对第 3 级提示的式子）：以太里两只钟都变慢，频率比只含相对速度。
    for (const [b1, b2] of [
      [0.6, 0.2],
      [-0.3, -0.7],
      [0.5, 0.5],
      [0.1, 0.8],
    ]) {
      const spacing = (1 - b1) / clockRate(b1, 1);
      const ratio = 1 / ((spacing / (1 - b2)) * clockRate(b2, 1));
      const rel = (b1 - b2) / (1 - b1 * b2);
      agree(ratio, Math.sqrt((1 + rel) / (1 - rel)), 'p7');
    }

    // p3
    const b3 = bisect((b) => dopplerRatio(b, 1, [-1, 0]) - 1 / 1.5, 0, 0.99);
    const p3 = agree(b3, (1.5 ** 2 - 1) / (1.5 ** 2 + 1), 'p3');

    // p4
    const dir = radarVelocity(-0.6, 1, 0, 1);
    check(Math.abs(Math.hypot(...dir) - 1) < 1e-9, 'p4：光在观察者系里速率仍是 c');
    const p4 = agree(dopplerRatio(0.6, 1, dir), gamma(0.6), 'p4');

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
