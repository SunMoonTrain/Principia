// 独立验算 physics.newtonian-mechanics.free-body-diagrams 的 p1–p4（简单题、中等题）。
// 两套算法：一是手算的式子（sinθ = F/mg、阿特伍德机 T = 2m₁m₂g/(m₁ + m₂)、球受的三个力）；
// 二是不用解出来的式子：p1 在水平、竖直坐标轴上列方程组解推力，再从 1 个人往上试；p3 列方程组；
// p4 把两根线当作很硬的弹簧，手的力匀速加大，积分球的运动，看哪根线先到 30 N。
// p2 把绳子当作很硬的弹簧，积分猴子爬、松手、再抓住的全过程，逐条核对选项。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.free-body-diagrams.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, deg, linear, rk4Until, solveLinear } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.free-body-diagrams',
  notes: {
    p1: '人数是 5200g·sin60°/600 和 5200g/600 往上取整；和方程组核对：取水平、竖直坐标轴，解出匀速往上推的力 F 和支持力 N，人数从 1 往上试，（2）把 0° 到 89.9° 的坡都试一遍。帕普斯的 300 人、2600 多人，解答里的 81.5°、114 人也一起核对。',
    p2: '积分核对：猴子、重物各 1 kg，绳子是很硬的弹簧，只能拉。猴子先加速爬、再匀速爬、松手、再抓住：重物一直上升到猴子松手（B、C 错），两者的高度、速度始终相同（A、D 对）；匀速爬时拉力等于 mg（E 错）。',
    p3: 'T = 2m₁m₂g/(m₁ + m₂)；和方程组核对：未知数 a、T，两个物体各列一个方程。',
    p4: '慢拉：上面的线先到 30 N，手的力 30 − mg = 10.4 N；猛扯：ma = mg + 30 − T，T < 30，所以 a > g。和积分核对：线是劲度系数 3000 N/m 的弹簧，手的力每秒加 r。r = 0.01 时上面先断，手的力约 10.4 N；二分出两根线正好同时到 30 N 的 r，那时的加速度是 g，再快就是下面先断、加速度更大。',
  },
  compute() {
    // p1：匀速往上推，x 水平指向上坡一侧、y 竖直向上；未知数 [F, N]
    const W = 5200 * g;
    const formula1 = [Math.ceil((W * Math.sin(60 * deg)) / 600), Math.ceil(W / 600)];
    // F cosθ − N sinθ = 0，F sinθ + N cosθ = W
    const push = (d: number) => solveLinear([[Math.cos(d * deg), -Math.sin(d * deg)], [Math.sin(d * deg), Math.cos(d * deg)]], [0, W])[0];
    // 人数从 1 往上试，直到给定的坡全都推得上去
    const people = (slopes: number[]) => { let n = 1; while (slopes.some((d) => push(d) > 600 * n)) n++; return n; };
    const p1a = agree(people([60]), formula1[0], 'p1（1）人数', 0);
    const p1b = agree(people(Array.from({ length: 900 }, (_, i) => i / 10)), formula1[1], 'p1（2）人数', 0);
    agree(bisect((d) => push(d) - 84 * 600, 0, 90), 81.5, 'p1 84 个人最陡能推上的坡（度）', 1e-3);
    check(Math.ceil((push(60) + 40 * 600) / 600) === 114, 'p1 加上平地上的阻力，114 人');
    // 帕普斯：另一头的重物是球的 s/(1 − s) 倍，s = sinθ，60° 时他取 104/120
    const pappus = (s: number) => 40 + (40 * s) / (1 - s);
    agree(pappus(104 / 120), 300, 'p1 帕普斯的 300 人', 1e-9);
    check(Math.floor(pappus(Math.sin(80 * deg)) / 100) === 26, 'p1 照帕普斯的办法，80° 要 2600 多人');

    // p2：ym、yw 是猴子、重物的高度，c 是猴子从手里拉过去的绳子的长度，绳子的伸长是 c − ym − yw
    const stiff = 1e5;
    const h = 1e-5;
    let [ym, yw, vm, vw, c, cv] = [0, 0, 0, 0, 0, 0];
    let gap = 0;
    let dv = 0;
    let lowest = 0;
    let steady = 0;
    let count = 0;
    for (let i = 0; i < 300000; i++) {
      const t = i * h;
      if (t < 1) cv = t; // 加速爬，拉绳子的快慢从 0 到 1 m/s
      const loose = t >= 2 && t < 2.1;
      if (loose) { c = ym + yw; cv = 0; } // 松手；再抓住时绳子刚好拉直，猴子抓着不动
      const T = loose ? 0 : Math.max(0, stiff * (c - ym - yw) + 200 * (cv - vm - vw));
      if (t > 1.5 && t < 2) { steady += T; count++; }
      vm += (T - g) * h;
      vw += (T - g) * h;
      ym += vm * h;
      yw += vw * h;
      c += cv * h;
      gap = Math.max(gap, Math.abs(ym - yw));
      dv = Math.max(dv, Math.abs(vm - vw));
      if (t > 0.1 && t < 2) lowest = lowest === 0 ? yw : Math.min(lowest, yw);
    }
    const optA = lowest > 0 && dv < 1e-9;
    const optB = lowest < 0;
    const optC = Math.abs(lowest) < 1e-9;
    const optD = gap < 1e-9;
    const optE = steady / count > g * 1.001;
    agree(steady / count, g, 'p2 匀速爬时的拉力', 1e-3);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（N）：未知数 [a, T]；3 kg 向下为正：3g − T = 3a；2 kg 向上：T − 2g = 2a
    const formula3 = (2 * 3 * 2 * g) / 5;
    const [, T3] = solveLinear([[3, 1], [-2, 1]], [3 * g, 2 * g]);
    const p3 = agree(T3, formula3, 'p3 拉力', 1e-12);

    // p4（N、m/s²）
    const m = 2;
    // 手的力每秒加 rate；积到有一根线的拉力到 30 N
    const pull = (rate: number, dt: number) => {
      const top = (y: number) => m * g + 3000 * y;
      const e = rk4Until(linear((t, y) => (m * g + rate * t - top(y)) / m), [0, 0], 0, dt, 1e8,
        (t, s) => Math.max(rate * t, top(s[0])) - 30);
      const F = rate * e.t;
      const T = top(e.y[0]);
      return { F, T, y: e.y[0], a: (m * g + F - T) / m };
    };
    const slow = pull(0.01, 1e-3);
    check(slow.T > slow.F, 'p4 慢拉时先断的是上面那根');
    agree(slow.F, 30 - m * g, 'p4 慢拉时手的力', 1e-3);
    const p4a = 30 - m * g;
    const critical = bisect((r) => { const e = pull(r, 1e-5); return e.F - e.T; }, 300, 1000);
    agree(pull(critical, 1e-5).a, g, 'p4 猛扯时加速度的界限', 1e-6);
    for (const r of [1.1 * critical, 1000, 3000]) { const e = pull(r, 1e-5); check(e.F > e.T && e.a > g, 'p4 更快就是下面先断'); }
    const jerk = pull(1000, 1e-5);
    check(Math.abs(jerk.a - 11.8) < 0.05 && Math.abs(jerk.y - 0.002) < 2e-4 && Math.abs(jerk.T - 26) < 0.5, 'p4 解答里试的数');
    const p4b = g;

    return {
      p1: { type: 'tuple', value: [p1a, p1b] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [p4a, p4b] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
