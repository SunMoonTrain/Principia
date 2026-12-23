// 独立验算 physics.general-relativity.cosmic-expansion-history 的 p1–p4（简单题、中等题）。
// 不套讲解里的 sinh^{2/3}、t = 2/(3(1+w)H)、开始加速的公式：
// p1 把辐射的密度按「一块空间的能量账」逐步减，对时间积分；
// p2 D、p3、p4 从今天出发，逐步积分第二弗里德曼方程 ä = −(4πG/3)Σ(ρ+3p)a，倒着走回去；
// 时间以 1/H₀ 为单位，密度以今天的临界密度为单位。
// 单独运行：npx tsx tools/verify/physics.general-relativity.cosmic-expansion-history.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

interface State {
  t: number;
  a: number;
  v: number;
}

/** 今天的份额 share、尺度因子是 a 时的密度除以今天的密度 density(a)。 */
interface Part {
  share: number;
  density: (a: number) => number;
}

const dust: Part = { share: 0.3, density: (a) => a ** -3 };
const power = (share: number, w: number): Part => ({ share, density: (a) => a ** (-3 * (1 + w)) });
const lcdm: Part[] = [dust, { share: 0.7, density: () => 1 }];

/** ρ + 3p，p 由能量账 dρ/dln a = −3(ρ + p) 数值求导得出，不另代状态方程。 */
function pull(parts: Part[], a: number): number {
  const h = 1e-4;
  return parts.reduce((s, { share, density }) => {
    const slope = (density(a * Math.exp(h)) - density(a * Math.exp(-h))) / (2 * h);
    const p = -density(a) - slope / 3;
    return s + share * (density(a) + 3 * p);
  }, 0);
}

const acceleration = (parts: Part[], a: number): number => (-a * pull(parts, a)) / 2;

/** 从今天倒着走，步长随 a^{3/2} 缩小，每一步交给 stop；stop 返回 true 就停，返回停下前后两点。 */
function back(parts: Part[], stop: (s: State) => boolean, eps = 2e-4): [State, State] {
  let s: State = { t: 0, a: 1, v: 1 };
  const f = (a: number): number => acceleration(parts, a);
  for (let i = 0; i < 1e6; i++) {
    const h = -eps * s.a ** 1.5;
    const k1 = [s.v, f(s.a)];
    const k2 = [s.v + (h * k1[1]) / 2, f(s.a + (h * k1[0]) / 2)];
    const k3 = [s.v + (h * k2[1]) / 2, f(s.a + (h * k2[0]) / 2)];
    const k4 = [s.v + h * k3[1], f(s.a + h * k3[0])];
    const next: State = {
      t: s.t + h,
      a: s.a + (h * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])) / 6,
      v: s.v + (h * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])) / 6,
    };
    if (stop(next)) return [s, next];
    s = next;
  }
  throw new Error('没有走到要停的地方');
}

/** 两点之间按 key 线性插值，取 out 的值（步长很小，误差约 1e-8）。 */
function between([p, q]: [State, State], key: (s: State) => number, target: number, out: (s: State) => number): number {
  const u = (target - key(p)) / (key(q) - key(p));
  return out(p) + u * (out(q) - out(p));
}

/** 年龄：倒着走到 a = 1e-4，剩下的一小截按 a/ȧ 的 2/3 补上（那时只剩物质）。 */
function age(parts: Part[]): number {
  const [, end] = back(parts, (s) => s.a < 1e-4, 1e-3);
  return -end.t + ((2 / 3) * end.a) / end.v;
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.cosmic-expansion-history',
  notes: {
    p1: '辐射：dρ/dt = −4Hρ，H = √(8πGρ/3)，从约密 10²⁰ 倍的时候积起，走够 180 秒读出 ρ。对照：错当成物质（dρ/dt = −3Hρ）差得远。',
    p2: 'A：3000 开是 2.7 开乘 1+z 推出来的，不是量的，假。B：w 取 −0.6、−0.8、−1.2 时今天的 ä 都大于零，假。C、E：观测与推断的归类，前提写对了，真。D：真空密度不变得约 135 亿年；从前比今天小的三种取法（随 a 线性增大、随 a² 增大、近来才升上来）年龄都更大，真。',
    p3: '从今天倒着积分到 a = 1/15.18，记下时刻，再倒退 1/139.7，读出 a。',
    p4: '从今天倒着积分到 ä 由正变零，读出那时离今天多久。',
  },
  compute() {
    const G = 6.674e-11;

    // p1：以 ln ρ 为自变量，dt = −dlnρ/(nH)
    const dilution = (n: number): number => {
      const step = 1e-3;
      let x = Math.log(1e4) + Math.log(1e20);
      let t = 0;
      const rate = (y: number): number => 1 / (n * Math.sqrt((8 * Math.PI * G * Math.exp(y)) / 3));
      for (;;) {
        const dt = (step * (rate(x) + 4 * rate(x - step / 2) + rate(x - step))) / 6;
        if (t + dt >= 180) return Math.exp(x - (step * (180 - t)) / dt);
        t += dt;
        x -= step;
      }
    };
    const rho = dilution(4) / 1e4;
    check(Math.abs(dilution(3) / 1e4 / rho - 1) > 0.5, 'p1 错当成物质，差得远');

    // p2
    const A = false; // 3000 开由 2.7 开乘 1+z 推出
    const B = [-0.6, -0.8, -1.2].every((w) => acceleration([dust, power(0.7, w)], 1) <= 0);
    const constant = age(lcdm);
    const smaller: Part[] = [
      { share: 0.7, density: (a) => a },
      { share: 0.7, density: (a) => a * a },
      { share: 0.7, density: (a) => 0.5 + a ** 6 / 2 },
    ];
    const D = Math.abs(constant * 139.7 - 135) < 0.6 && smaller.every((p) => age([dust, p]) > constant + 1e-3);
    const C = true;
    const E = true;

    // p3
    const seen = between(back(lcdm, (s) => s.a < 1 / 15.18), (s) => s.a, 1 / 15.18, (s) => s.t);
    const target = seen - 1 / 139.7;
    const older = between(back(lcdm, (s) => s.t < target), (s) => s.t, target, (s) => s.a);
    const z = 1 / older - 1;

    // p4
    const force = (s: State): number => acceleration(lcdm, s.a);
    const onset = -between(back(lcdm, (s) => force(s) < 0), force, 0, (s) => s.t) * 139.7;
    agree(acceleration(lcdm, 1), 0.55, '今天的 ä', 1e-6);

    return {
      p1: { type: 'number', value: rho },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'number', value: z },
      p4: { type: 'number', value: onset },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
