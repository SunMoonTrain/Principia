// 独立验算 physics.electromagnetism.lienard-wiechert 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里匀速运动的结论（垂直方向的电场是静止时的 γ 倍；推迟距离 c τ = √(v²τ² + d²)）；
// 二是不用这些结论：对给定的轨道 w(t) 二分出推迟时间，用李纳-维谢尔场的一般式
// E = q/(4πε₀) · R/(R·u)³ · [(c² − v²)u + R × (u × a)]，u = cR̂ − v，B = R̂ × E / c 算场；
// p3、p4 都直接比较消息到达的时刻。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.lienard-wiechert.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add, agree, bisect, check, chosen, cross, dot, integrate, norm, scale, sub, type V3 } from './physics.electromagnetism._es.ts';

const C_GIVEN = 3.0e8;

type Orbit = { w: (t: number) => V3; v: (t: number) => V3; a: (t: number) => V3 };

/** 推迟时间：c(t − t_r) = |r − w(t_r)|，速度小于 c 时只有一个根。 */
function retardedTime(o: Orbit, r: V3, t: number, span = 1e-3): number {
  return bisect((tr) => C_GIVEN * (t - tr) - norm(sub(r, o.w(tr))), t - span, t);
}

/** 李纳-维谢尔场（q/(4πε₀) 取 1）：返回电场、磁场和其中的辐射部分。 */
function lwField(o: Orbit, r: V3, t: number, span = 1e-3): { E: V3; B: V3; Erad: V3; tr: number } {
  const tr = retardedTime(o, r, t, span);
  const R = sub(r, o.w(tr));
  const nR = norm(R);
  const v = o.v(tr);
  const a = o.a(tr);
  const u = sub(scale(C_GIVEN / nR, R), v);
  const k = nR / dot(R, u) ** 3;
  const Evel = scale(k * (C_GIVEN * C_GIVEN - dot(v, v)), u);
  const Erad = scale(k, cross(R, cross(u, a)));
  const E = add(Evel, Erad);
  const B = scale(1 / (C_GIVEN * nR), cross(R, E));
  return { E, B, Erad, tr };
}

/** 沿 x 轴匀速运动、t = 0 时过原点。 */
const uniform = (beta: number): Orbit => ({
  w: (t) => [beta * C_GIVEN * t, 0, 0],
  v: () => [beta * C_GIVEN, 0, 0],
  a: () => [0, 0, 0],
});

export const verification: Verification = {
  lesson: 'physics.electromagnetism.lienard-wiechert',
  notes: {
    p1: 's/d = (1 − β²)^(−3/4)；和李纳-维谢尔场的一般式核对：先算正前方 1 m 处的电场，再对侧方距离 s 二分，使那里的电场和它相等（每一处的推迟时间都用二分求）。',
    p2: '逐条用例子：A 正前方的磁场是零，正侧方不是（错）；B 正前方和正后方的电场相等，都是 1 − β²（对）；C 把 (1 − β²)/(1 − β² sin²θ)^{3/2} 在球面上积分，β = 0、0.8、0.99 时电通量都一样（错）；D 对 θ 二分，约 61.5° 处电场等于静止时的（对）；E 二分出两处的推迟时间，之比是 9，和 (1 + β)/(1 − β) 核对（错）。',
    p3: '推迟位置在上游 βd/√(1 − β²)，和二分出的推迟时间核对；消息晚到 √(L² + d²)/c − L/v，和「对场点时刻二分，使推迟时间正好是出管口的时刻」核对。',
    p4: 'λ = L(c/v − 1)；和到达时刻核对：正前方 1 km 处收到相邻两个波峰的时刻之差乘 c。',
  },
  compute() {
    // p1
    const b1 = 0.99999994;
    const o1 = uniform(b1);
    const front1 = norm(lwField(o1, [1, 0, 0], 0, 10).E);
    const s1 = bisect((s) => norm(lwField(o1, [0, s, 0], 0, 10).E) - front1, 1e3, 1e6);
    const p1 = agree(s1 / 1e3, (1 - b1 * b1) ** -0.75 / 1e3, 'p1', 1e-6);

    // p2
    const factor = (b: number, th: number) => (1 - b * b) / (1 - (b * Math.sin(th)) ** 2) ** 1.5;
    const flux = (b: number) => integrate((th) => (factor(b, th) * Math.sin(th)) / 2, 0, Math.PI, 64, 16);
    check(Math.abs(flux(0) - 1) < 1e-12, 'p2 C：静止时的电通量');
    // t = 0 时过原点、沿 x 飞；甲 θ = 0，乙 θ = π，丙 θ = π/2，离原点都是 1
    const b2 = 0.8;
    const o2 = uniform(b2);
    const at = (th: number) => lwField(o2, [Math.cos(th), Math.sin(th), 0], 0);
    const A = norm(at(0).B) > norm(at(Math.PI / 2).B);
    check(norm(at(0).B) * C_GIVEN < 1e-9 * norm(at(0).E), 'p2 A：正前方没有磁场');
    const B = Math.abs(norm(at(0).E) / norm(at(Math.PI).E) - 1) < 1e-9;
    check(Math.abs(norm(at(0).E) - factor(b2, 0)) < 1e-9, 'p2 B：0.36 倍');
    const C = flux(0.99) > flux(0.8) * (1 + 1e-6);
    const same = bisect((th) => norm(at(th).E) - 1, 0, Math.PI / 2);
    const D = same > 0 && same < Math.PI / 2 && Math.abs(norm(at(same).E) - 1) < 1e-9;
    check(Math.abs((same * 180) / Math.PI - 61.46) < 0.01, 'p2 D 的角度');
    const ages = at(0).tr / at(Math.PI).tr;
    const E = Math.abs(ages - 1) < 1e-6;
    check(Math.abs(ages - (1 + b2) / (1 - b2)) < 1e-6, 'p2 E：两份消息在路上的时间之比');
    check(!A && B && !C && D && !E, 'p2');
    const p2 = chosen([A, B, C, D, E]);

    // p3
    const v3 = (1 - 5.0e-7) * C_GIVEN;
    const o3 = uniform(1 - 5.0e-7);
    const d3 = 0.55;
    const L3 = 5.525;
    const tr3 = retardedTime(o3, [0, d3, 0], 0);
    const up = agree(-v3 * tr3, ((v3 / C_GIVEN) * d3) / Math.sqrt(1 - (v3 / C_GIVEN) ** 2), 'p3 推迟位置', 1e-6);
    // t = 0 时电子在最近点，出管口在 −L/v；场点收到这条消息的时刻就是它晚到的时间
    const late = bisect((t) => retardedTime(o3, [0, d3, 0], t, 1e-5) - -L3 / v3, 0, 1e-9);
    const p3t = agree(late * 1e12, (Math.hypot(L3, d3) / C_GIVEN - L3 / v3) * 1e12, 'p3 晚到', 1e-6);

    // p4
    const v4 = (1 - 1.3e-5) * C_GIVEN;
    const L4 = 0.04;
    const arrive = (k: number) => (k * L4) / v4 + (1000 - k * L4) / C_GIVEN;
    const p4 = agree((arrive(1) - arrive(0)) * C_GIVEN * 1e9, L4 * (C_GIVEN / v4 - 1) * 1e9, 'p4', 1e-5);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [up, p3t] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
