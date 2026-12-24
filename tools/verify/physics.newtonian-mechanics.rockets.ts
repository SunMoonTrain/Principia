// 独立验算 physics.newtonian-mechanics.rockets 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（反冲、火箭方程、推力 u|dm/dt|）；二是不用这些式子：
// p1 把枪和子弹之间一对内力交给四阶龙格-库塔法积分；p3 把燃气一小份一小份地喷出，每一份单独用动量守恒，
// 喷到速度达到 11.3 km/s 为止；p4 让火箭斜着飞，积分火箭的运动，由数值求导的加速度减去重力加速度得座椅的力。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.rockets.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, rk4, rk4Until } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;

/** 不受外力的火箭：每秒喷出 rate，排气速度 u，从质量 m0、速度 0 积到质量 m1，返回末速度（状态 [m, v]）。 */
function burn(m0: number, m1: number, u: number, rate: number): number {
  const e = rk4Until((_t, s) => [-rate, (u * rate) / s[0]], [m0, 0], 0, (m0 - m1) / rate / 20000, 1e7, (_t, s) => m1 - s[0]);
  return e.y[1];
}

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.rockets',
  notes: {
    p1: 'v = mv_弹/M = 0.010 × 800/4.0；和积分核对：枪和子弹之间一对内力 A sin(πt/τ)，二分出让子弹达到 800 m/s 的 A，读出枪的速度。',
    p2: '逐条用例子（u = 2 km/s）：A 从静止出发积分，质量剩 1/3 和 1/10 时比较动量 mv，后一个小（错），两个动量又和 u ln R / R 核对；B 质量比 5 的火箭，漆少 1 kg、燃料加 3 kg 各积分一次，前一种的末速度大（对），和直接比质量比 999/199 > 1003/200 的结论相同，又核对燃料加 4 kg 时两者多得的速度相差不到百分之一；C u ln R² = 2u ln R，R = 3 时 4.39 km/s 两边相等（对）；D 每秒喷出 1 kg、m₀ = 10 kg，第 0 s、第 5 s 的加速度 0.2、0.4 km/s²（错）；E u ln 2 = 0.693u（对）。',
    p3: '燃料 = e^{Δv/u} − 1 = e^{11.3/3.54} − 1（t）；和逐份喷气核对：从末质量 1 倒着加，每次加上剩余质量的 10⁻⁶，每一份单独用动量守恒，加到速度的增加满 11.3 km/s。',
    p4: 'F/(mg)：四台时 F = 4 × 7.8 × 10⁶ N，五台时 5 × 7.8 × 10⁶ N，m 都是 1.10 × 10⁶ − 4 × 2600 × 26 kg；和积分核对：推力和水平成 25°，二维积分到燃料用完（四台 26 s，五台 20.8 s），由末尾两步的速度差求加速度，减去重力加速度取大小。',
  },
  compute() {
    // p1（m/s）
    const mGun = 4;
    const mB = 0.01;
    const tau = 1e-3;
    const shoot = (A: number) => rk4((t) => {
      const f = A * Math.sin((Math.PI * t) / tau);
      return [f / mB, -f / mGun];
    }, [0, 0], 0, tau, 2000);
    const A = bisect((a) => shoot(a)[0] - 800, 0, 1e6);
    const p1 = agree(-shoot(A)[1], (mB * 800) / mGun, 'p1 枪后退的速度', 1e-9);

    // p2
    const u = 2;
    const third = agree((1 / 3) * burn(30, 10, u, 1), (u * Math.log(3)) / 3, 'A 剩 1/3 时的动量', 1e-6);
    const tenth = agree((1 / 10) * burn(100, 10, u, 1), (u * Math.log(10)) / 10, 'A 剩 1/10 时的动量', 1e-6);
    const optA = tenth > third;
    const base = burn(1000, 200, u, 1);
    const lighter = burn(999, 199, u, 1) - base;
    const optB = lighter > burn(1003, 200, u, 1) - base; // 漆少 1 kg，比燃料多 3 kg 快
    check(optB === 999 / 199 > 1003 / 200, 'B 由质量比直接比较，结论相同');
    check(Math.abs(lighter / (burn(1004, 200, u, 1) - base) - 1) < 0.01, 'B 要多装约 4 kg 燃料才抵得上');
    const optC = Math.abs(2 * u * Math.log(3) - u * Math.log(9)) < 1e-12;
    const aAt = (t: number) => (u * 1) / (10 - 1 * t);
    const optD = Math.abs(aAt(0) - aAt(5)) < 1e-12;
    const optE = Math.abs(burn(10, 5, u, 1) - 0.693 * u) < 0.001 * u;
    check(aAt(5) > aAt(0), 'D 的加速度在变大');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（t）：倒着算，从剩下的 1 t 开始，把喷掉的燃气一份份加回去
    const uu = 3.54;
    const target = 11.3;
    let m = 1;
    let v = 0;
    const eps = 1e-6;
    while (v < target) {
      const dm = m * eps;
      const dv = (uu * dm) / (m + dm / 2); // 这一份喷出时火箭的平均质量
      if (v + dv >= target) {
        m += (dm * (target - v)) / dv;
        break;
      }
      v += dv;
      m += dm;
    }
    const p3 = agree(m - 1, Math.exp(target / uu) - 1, 'p3 燃料的质量', 1e-6);

    // p4（座椅的力是体重的几倍）
    const mCut = 1.1e6;
    const rate = 2.6e3;
    const ue = 3.0e3;
    const mEnd = mCut - 4 * rate * 26;
    const seat = (n: number): number => {
      const tEnd = (mCut - mEnd) / (n * rate);
      const th = (25 * Math.PI) / 180;
      const rhs = (t: number): number[] => {
        const a = (n * rate * ue) / (mCut - n * rate * t);
        return [a * Math.cos(th), a * Math.sin(th) - g];
      };
      const h = 1e-3;
      const v1 = rk4(rhs, [2000, 1000], 0, tEnd - h, 4000);
      const v2 = rk4(rhs, v1, tEnd - h, tEnd, 10);
      return Math.hypot((v2[0] - v1[0]) / h, (v2[1] - v1[1]) / h + g) / g;
    };
    const f4 = (n: number) => (n * rate * ue) / mEnd / g;
    agree(seat(4), f4(4), 'p4 关掉一台', 1e-4);
    agree(seat(5), f4(5), 'p4 一直不关', 1e-4);
    const p4 = [f4(4), f4(5)];

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
