// 独立验算 physics.general-relativity.gravitational-wave-sources 的 p1–p4（简单题、中等题）。
// 不套讲解的双星功率、啁啾质量、应变振幅三个现成式子。起点只有两条：远处的横向无迹应变是 2G/(c⁴D)·d²I/dt² 的横向无迹部分，
// 能流是 c³/(32πG)·⟨ḣ_ij ḣ_ij⟩。二阶、三阶导数对质点的位置直接差分，功率对整个球面做数值积分；
// 轨道怎样变小由「能量的减少率 = 功率」数值解。质量只以「总质量 + 质量比」给出，啁啾质量是最后才换算的。
// 单独运行：npx tsx tools/verify/physics.general-relativity.gravitational-wave-sources.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type V = number[];
type M = number[][];
interface Body { m: number; at: (t: number) => V }

const N = [0, 1, 2];
const mat = (f: (i: number, j: number) => number): M => N.map((i) => N.map((j) => f(i, j)));

const second = (bodies: Body[], t: number): M => mat((i, j) => bodies.reduce((s, b) => {
  const x = b.at(t);
  return s + b.m * x[i] * x[j];
}, 0));

/** I 的三阶导数（四阶精度的中心差分，h 是步长） */
function third(bodies: Body[], t: number, h: number): M {
  const c = [1 / 8, -1, 13 / 8, 0, -13 / 8, 1, -1 / 8];
  const s = c.map((_, k) => second(bodies, t + (k - 3) * h));
  return mat((i, j) => c.reduce((a, w, k) => a + w * s[k][i][j], 0) / h ** 3);
}

/** I 的二阶导数 */
function accel(bodies: Body[], t: number, h: number): M {
  const c = [-1 / 12, 4 / 3, -5 / 2, 4 / 3, -1 / 12];
  const s = c.map((_, k) => second(bodies, t + (k - 2) * h));
  return mat((i, j) => c.reduce((a, w, k) => a + w * s[k][i][j], 0) / h ** 2);
}

/** 沿 n 看过去的横向无迹部分 */
function tt(A: M, n: V): M {
  const P = mat((i, j) => (i === j ? 1 : 0) - n[i] * n[j]);
  const B = mat((i, j) => N.reduce((s, k) => s + N.reduce((r, l) => r + P[i][k] * A[k][l] * P[l][j], 0), 0));
  const tr = B[0][0] + B[1][1] + B[2][2];
  return mat((i, j) => B[i][j] - (P[i][j] * tr) / 2);
}

/** 功率，单位是 G/c⁵：对整个球面积 (1/8π)·(I‴ 的横向无迹部分)²。余弦用三点高斯求积，方位角 16 等分（被积的是四次多项式，这样是精确的） */
function power(A: M): number {
  const g = [[-Math.sqrt(0.6), 5 / 9], [0, 8 / 9], [Math.sqrt(0.6), 5 / 9]];
  let s = 0;
  for (const [u, w] of g) for (let k = 0; k < 16; k++) {
    const f = (2 * Math.PI * k) / 16;
    const r = Math.sqrt(1 - u * u);
    const B = tt(A, [r * Math.cos(f), r * Math.sin(f), u]);
    s += (w * 2 * Math.PI) / 16 * B.flat().reduce((q, v) => q + v * v, 0);
  }
  return s / (8 * Math.PI);
}

const mean = (bodies: Body[], t0: number, T: number, h: number, n = 48) =>
  Array.from({ length: n }, (_, k) => power(third(bodies, t0 + ((k + 0.5) * T) / n, h))).reduce((a, b) => a + b) / n;

/** G = 1 时的圆轨道双星，质心在原点 */
function binary(m1: number, m2: number, a: number, w: number): Body[] {
  const [r1, r2] = [(a * m2) / (m1 + m2), (a * m1) / (m1 + m2)];
  return [
    { m: m1, at: (t) => [r1 * Math.cos(w * t), r1 * Math.sin(w * t), 0] },
    { m: m2, at: (t) => [-r2 * Math.cos(w * t), -r2 * Math.sin(w * t), 0] },
  ];
}

/** G = c = 1、质量以秒计的圆轨道双星：给出轨道角频率，返回间距、平均功率、角频率的变化率 */
function shrink(m1: number, m2: number, w: number) {
  // 牛顿：向心力等于引力，二分求间距
  const sep = (om: number) => {
    let [lo, hi] = [1e-12, 1e12];
    for (let i = 0; i < 200; i++) {
      const a = Math.sqrt(lo * hi);
      if (om * om * a > (m1 + m2) / (a * a)) hi = a;
      else lo = a;
    }
    return Math.sqrt(lo * hi);
  };
  const energy = (om: number) => {
    const a = sep(om);
    return (0.5 * m1 * m2 * (om * a) ** 2) / (m1 + m2) - (m1 * m2) / a;
  };
  const a = sep(w);
  const T = (2 * Math.PI) / w;
  // 在 w·t 的刻度上差分，免得丢位数
  const P = mean(binary(m1, m2, 1, 1), 0, 2 * Math.PI, 0.02) * a ** 4 * w ** 6;
  const e = 1e-4;
  const dEdw = (energy(w * (1 + e)) - energy(w * (1 - e))) / (2 * e * w);
  return { a, T, P, dw: -P / dEdw };
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.gravitational-wave-sources',
  notes: {
    p1: '三阶导数差分、对球面数值积分、对一圈平均；间距和角频率照题面的数由牛顿引力定。',
    p2: '每个选项用一组质点代表，算那段时间里的平均功率。C 由静止开始数值积分到间距剩一成。A、D 的数在舍入误差以内是零，拿同尺度的 C、E 作对照。',
    p3: '轨道能量随角频率的变化率差分，除以数值功率得周期的变化率；对总质量二分，质量比取 1、0.5、0.2 三种，啁啾质量都相同。',
    p4: '先由频率的升高率定出质量，再由正对时应变的振幅（取一圈里 h₊ 的最大值）反求距离；质量比也取三种。',
  },
  compute() {
    // ---- p1
    const [G, c] = [6.674e-11, 2.998e8];
    const [Ms, Me, a] = [1.989e30, 5.972e24, 1.496e11];
    const w = Math.sqrt((G * (Ms + Me)) / a ** 3);
    const p1 = (G / c ** 5) * a ** 4 * w ** 6 * mean(binary(Ms, Me, 1, 1), 0, 2 * Math.PI, 0.02);

    // ---- p2（G = 1，尺度都是 1）
    const h = 0.02;
    const apart: Body[] = [{ m: 1, at: (t) => [0.6 * t + 1, 0.3, 0] }, { m: 2, at: (t) => [-0.3 * t - 1, 0, 0.2] }];
    const lump = [[0.9, 0.1, 0.3], [-0.4, 0.8, 0], [0.1, -0.5, 0.7], [-0.2, -0.3, -0.9]];
    const rock: Body[] = lump.map((x, k) => ({ m: 1 + 0.3 * k, at: () => x }));
    const egg: Body[] = [[1.5, 0, 0], [-1.5, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]]
      .map((x) => ({ m: 1, at: (t) => [x[0] + 0.7 * t, x[1] + 0.2 * t, x[2]] }));
    // 自转的星：绕 z 轴对称的一圈质点，外加赤道上一个包
    const spin: Body[] = Array.from({ length: 12 }, (_, k) => ({
      m: 1, at: (t: number) => [Math.cos(t + (k * Math.PI) / 6), Math.sin(t + (k * Math.PI) / 6), 0],
    }));
    const round = mean(spin, 0, 2 * Math.PI, h);
    const bump: Body[] = [...spin, { m: 0.05, at: (t) => [Math.cos(t), Math.sin(t), 0] }];
    // 径向落下：μ = 1/2（两颗各 1），r̈ = −2/r²，由静止从 r = 1 落起；三阶导数由解析的 r、ṙ 递推
    let [r, v, t, sum] = [1, 0, 0, 0];
    const dt = 1e-5;
    while (r > 0.1) {
      v -= dt / (r * r);
      r += v * dt;
      v -= dt / (r * r);
      t += dt;
      // I₁₁ = r²/2 → I‴ = 3ṙr̈ + r·r⃛，r̈ = −2/r²，r⃛ = 4ṙ/r³
      const d3 = 3 * v * (-2 / r ** 2) + r * ((4 * v) / r ** 3);
      sum += power(mat((i, j) => (i === 0 && j === 0 ? d3 : 0))) * dt;
    }
    const fall = sum / t;
    const powers = [mean(apart, 0, 3, h), mean(rock, 0, 3, h), fall, mean(egg, 0, 3, h), mean(bump, 0, 2 * Math.PI, h)];
    check(round < 1e-9, '对称的星自转不发');
    check(powers.every((p) => p < 1e-9 || p > 1e-4), '零和不是零分得开');
    const p2 = chosen(powers.map((p) => p > 1e-6));

    // ---- p3、p4 共用：给出要对上的变化率，二分总质量（以秒计）
    const chirp = (m1: number, m2: number) => (m1 * m2) ** 0.6 / (m1 + m2) ** 0.2;
    const same = (list: number[]) => {
      check(list.every((x) => Math.abs(x / list[0] - 1) < 1e-6), '和质量比无关');
      return list[0];
    };
    const massFor = (q: number, om: number, dom: number) => {
      let [lo, hi] = [1e-9, 1e-1];
      for (let i = 0; i < 100; i++) {
        const m = Math.sqrt(lo * hi);
        if (shrink(m / (1 + q), (m * q) / (1 + q), om).dw > dom) hi = m;
        else lo = m;
      }
      const m = Math.sqrt(lo * hi);
      return [m / (1 + q), (m * q) / (1 + q)];
    };
    const T = 321.5;
    const dT = -1.16e-3 / 3.156e7;
    const p3 = same([1, 0.5, 0.2].map((q) => {
      const [m1, m2] = massFor(q, (2 * Math.PI) / T, (-2 * Math.PI * dT) / T ** 2);
      return chirp(m1, m2) / 4.926e-6;
    }));

    // 引力波的频率由数值定：h₊ 在半圈里走完一个周期
    const p4 = same([1, 0.5, 0.2].map((q) => {
      const plus = (x: number) => tt(accel(binary(1, q, 1, 1), x, 0.02), [0, 0, 1])[0][0];
      check(Math.abs(plus(0.3 + Math.PI) / plus(0.3) - 1) < 1e-6 && Math.abs(plus(0.3 + Math.PI / 2) / plus(0.3) + 1) < 1e-6, '频率是轨道的两倍');
      const om = Math.PI * 100;
      const [m1, m2] = massFor(q, om, Math.PI * 17);
      const { a: sep } = shrink(m1, m2, om);
      const b = binary(m1, m2, 1, 1);
      let top = 0;
      for (let k = 0; k < 720; k++) top = Math.max(top, Math.abs(tt(accel(b, (k * Math.PI) / 360, 0.02), [0, 0, 1])[0][0]));
      // h = 2/D·Ï（D 以秒计），再换成米
      return ((2 * top * sep ** 2 * om ** 2) / 8.0e-23) * c / 3.086e22;
    }));

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
