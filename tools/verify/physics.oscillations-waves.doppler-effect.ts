// 独立验算 physics.oscillations-waves.doppler-effect 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的多普勒公式 f = f0(v + u_o)/(v − u_s)、马赫锥 sin α = 1/M；二是不用这些式子，直接数波峰：
// 波源每隔 1/f0 发出一个波峰，二分求每个波峰追上观察者的时刻（crestArrivals），频率是到达间隔的倒数；
// 子弹的激波用「对发声时刻求最早到达的声音」（earliestArrival）找它从弹道上哪一点出发，再比两个方向。
// 单独运行：npx tsx tools/verify/physics.oscillations-waves.doppler-effect.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, crestArrivals, earliestArrival, receivedFrequency } from './physics.oscillations-waves._ow.ts';

const c = 340;

export const verification: Verification = {
  lesson: 'physics.oscillations-waves.doppler-effect',
  notes: {
    p1: 'u = 340(1 − 2^(−1/12))，乘 3.6；和二分车速核对：波源从 1000 m 外以 u 驶来，数 30 个波峰的到达间隔，使接收频率正好是 2^(1/12) 倍。',
    p2: '取 c = 340，人以 2c 飞离。对乐队在 s 时刻奏的音，二分它追上（或被追上）人的时刻 t：s < 0 的都有解，t = −s，越早奏的越晚听到，间隔相同（C 对，A、B、D 错）；s > 0 的，到 10⁶ 秒也没有碰上（E 对）。',
    p3: 'f = 400 × (340 + 5)/(340 − 20)；和数波峰：汽车（波源）和自行车（观察者）相距 200 m、相向而行核对。',
    p4: '60° − arctan(40/300)；和对发声时刻求最早到达的声音核对：子弹沿弹道飞，人在 (300, 40)，求出头一声是从弹道上哪一点发出的，再算人看那一点和看枪口的视线夹角。',
  },
  compute() {
    // p1（km/h）
    const semitone = 2 ** (1 / 12);
    const heard = (u: number) => receivedFrequency(crestArrivals(c, 440, (t) => [u * t], () => [1000], 30)) / 440;
    const p1 = agree(bisect((u) => heard(u) - semitone, 1, 100) * 3.6, c * (1 - 1 / semitone) * 3.6, 'p1 车速', 1e-9);

    // p2：人在 2ct，s 时刻奏的音在 t 时刻离乐队 c(t − s)
    const gap = (s: number, t: number) => 2 * c * t - c * (t - s); // 正：人在这个音前面
    const hear = (s: number): number | null => (gap(s, 0) * gap(s, 1e6) < 0 ? bisect((t) => gap(s, t), 0, 1e6) : null);
    const before = [-1, -2, -3, -4].map(hear);
    check(before.every((t) => t !== null), 'p2 经过以前奏的音都听得到');
    const ts = before as number[];
    const gaps = [ts[1] - ts[0], ts[2] - ts[1], ts[3] - ts[2]];
    const reversed = gaps.every((g) => g > 0); // 早一秒奏的，晚一些才听到
    const rate = 1 / gaps[0];
    const hearAfter = [0.5, 1, 5, 60].some((s) => hear(s) !== null);
    const p2 = chosen([hearAfter, ts.length === 0, reversed && Math.abs(rate - 1) < 1e-6, reversed && Math.abs(rate - 2) < 1e-6, !hearAfter]);

    // p3（Hz）
    const p3 = agree(receivedFrequency(crestArrivals(c, 400, (tt) => [20 * tt], (tt) => [200 - 5 * tt], 30)), (400 * (c + 5)) / (c - 20), 'p3 骑车人听到的频率', 1e-12);

    // p4（度）
    const bullet = (t: number) => [680 * t, 0];
    const man = [300, 40];
    const first = earliestArrival(c, bullet, man, 0, 1, 4000);
    const [xe] = bullet(first.tEmit);
    const muzzle = Math.hypot(...man) / c;
    check(Math.abs(muzzle - first.tArrive - 0.347) < 1e-3, 'p4 枪声晚约 0.35 秒');
    const deg = (x: number) => (Math.atan2(man[1], man[0] - x) * 180) / Math.PI;
    const p4 = agree(deg(xe) - deg(0), 60 - (Math.atan(40 / 300) * 180) / Math.PI, 'p4 两个方向的夹角', 1e-5);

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
