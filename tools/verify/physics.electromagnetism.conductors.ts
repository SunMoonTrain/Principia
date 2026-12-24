// 独立验算 physics.electromagnetism.conductors 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里静电平衡导体的性质（表面外侧 E = σ/ε₀、等势、感应电荷）；
// 二是把导体换成具体的电荷分布直接算：均匀带电球面分成圆环积分库仑场，接地球用镜像电荷，电势从无穷远对电场做数值积分。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.conductors.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { EPS0, K8988, K_EXACT, agree, check, chosen, dot, fieldAt, integrate, potentialAt, scale, type Charge, type V3 } from './physics.electromagnetism._es.ts';

/** 半径 a、总电荷 Q 的均匀球面，离球心 r 处的径向电场：分成圆环，对极角积分（r 不等于 a）。 */
function shellField(Q: number, a: number, r: number, k = K_EXACT): number {
  return integrate(
    (th) => {
      const zc = a * Math.cos(th);
      const rho = a * Math.sin(th);
      return (k * (Q / 2) * Math.sin(th) * (r - zc)) / ((r - zc) ** 2 + rho * rho) ** 1.5;
    },
    0,
    Math.PI,
    256,
    16,
  );
}

/** 从无穷远沿径向积分到 R：φ(R) = −∫_∞^R E(r) dr = ∫_R^∞ E(r) dr，换成 r = R/u。 */
const potentialFromField = (E: (r: number) => number, R: number): number => integrate((u) => (E(R / u) * R) / (u * u), 1e-12, 1, 256, 16);

export const verification: Verification = {
  lesson: 'physics.electromagnetism.conductors',
  notes: {
    p1: '把地球看成半径 6.371×10⁶ m 的导体球，电荷均匀分布在球面上：球面分成圆环直接积分，核对外面的电场就是 kQ/r²；由表面处向下 100 V/m 定出 Q，σ = Q/(4πR²)；和 σ = ε₀E_n 核对。',
    p2: '用一个能严格算的例子代替起电盘：绝缘板换成固定的点电荷 −q，金属盘换成半径 1 的导体球，球心相距 1.5，用镜像电荷。A、D：接地时球面上各点电势为零，净电荷由 σ = ε₀E_n 对球面积分得 +q/1.5，是正的，不是零；B：不接地，净电荷始终是零；C：一来一回算账：盘不带电时从很远处放到近处，手做的功是负的；提起来做的功是正的。合起来是正数，等于火花的能量加上接地时放掉的能量，全由手付，绝缘板存下的能量没有动用；E：带着 +q/1.5 移到很远，两者的力一路都是吸引，外力克服它做的功积分出来是正的，和始末静电能之差一致。',
    p3: '由表面电场 3.0×10⁶ V/m 定出球的电荷，再从无穷远对 kQ/r² 做数值积分得电势；和 E·R 核对。',
    p4: '里面的球带 Q，壳的内表面 −Q、外表面 +Q；按 r 分段写出电场，从无穷远数值积分到 a；和三个球面的电势叠加 k(Q/a − Q/b + Q/c) 核对。',
  },
  compute() {
    // p1
    const R = 6.371e6;
    const Q1 = (-100 * R * R) / K_EXACT;
    check(Math.abs(shellField(Q1, R, 1.5 * R) - (K_EXACT * Q1) / (1.5 * R) ** 2) < 1e-10 * Math.abs((K_EXACT * Q1) / (1.5 * R) ** 2), 'p1：球面外电场是 kQ/r²');
    const p1 = agree(Q1 / (4 * Math.PI * R * R), EPS0 * -100, 'p1', 1e-12);

    // p2：点电荷 −q（代替绝缘板）在 (a, 0, 0)，导体球（代替金属盘）半径 1、球心在原点、净电荷 Qs
    const q = 1e-9;
    const images = (a: number, Qs: number): Charge[] => [
      { q: q / a, r: [1 / a, 0, 0] },
      { q: Qs - q / a, r: [0, 0, 0] },
    ];
    const a0 = 1.5;
    const Qg = q / a0; // 接地时的净电荷（镜像电荷），下面用球面积分核对
    const all = [{ q: -q, r: [a0, 0, 0] as V3 }, ...images(a0, Qg)];
    const surf = [0.3, 1.1, 2.0, 2.9].map((th): V3 => [Math.cos(th), Math.sin(th), 0]);
    check(surf.every((p) => Math.abs(potentialAt(all, p)) < 1e-12 * (K_EXACT * q)), 'p2：接地时球面电势为零');
    const net = integrate(
      (th) => {
        const n: V3 = [Math.cos(th), Math.sin(th), 0];
        return EPS0 * dot(fieldAt(all, scale(1 + 1e-9, n)), n) * 2 * Math.PI * Math.sin(th);
      },
      0,
      Math.PI,
      256,
      16,
    );
    check(Math.abs(net - Qg) < 1e-6 * Qg, 'p2：感应电荷的总量是 +q/a');
    const D2 = net < 0; // 留下的是负电荷
    const untouched = images(a0, 0).reduce((t, c) => t + c.q, 0);
    const B2 = Math.abs(untouched) > 1e-6 * q;
    const A2 = Math.abs(net) > 1e-6 * q; // 接地时盘上有净电荷
    // E：净电荷保持 Qg，距离从 a0 拉到很远；点电荷受的力（负 = 指向球）
    const force = (a: number) => -q * fieldAt(images(a, Qg), [a, 0, 0])[0];
    check([1.5, 2, 5, 50].every((a) => force(a) < 0), 'p2 E：一路都是吸引');
    const W = integrate((u) => (-force(a0 / u) * a0) / (u * u), 1e-9, 1, 256, 16);
    // 静电能（以相距无穷远为零）：U(a) = −kq·Qs/a − kq²/(2(a² − 1)) + kq²/(2a²)
    const U0 = -(K_EXACT * q * Qg) / a0 - (K_EXACT * q * q) / (2 * (a0 * a0 - 1)) + (K_EXACT * q * q) / (2 * a0 * a0);
    agree(W, -U0, 'p2 E：外力克服吸引做的功', 1e-7);
    const E2 = W > 0;
    // C：盘不带净电荷时从很远处放下来，外力做的功；接地放掉的能量 = 同一位置、不带电和接地两种状态的静电能之差
    const forceNeutral = (a: number) => -q * fieldAt(images(a, 0), [a, 0, 0])[0];
    const Wdown = -integrate((u) => (-forceNeutral(a0 / u) * a0) / (u * u), 1e-9, 1, 256, 16);
    check(Wdown < 0, 'p2 C：放下来时盘被吸过去，手做负功');
    const self = (Qs: number) => (K_EXACT * Qs * Qs) / 2; // 半径 1 的球自己的静电能，也就是火花能放出的能量
    const spark = self(Qg);
    const inducedPart = -(K_EXACT * q * q) / (2 * (a0 * a0 - 1)) + (K_EXACT * q * q) / (2 * a0 * a0);
    const uNeutral = inducedPart;
    const uGrounded = self(Qg) - (K_EXACT * q * Qg) / a0 + inducedPart;
    const lost = uNeutral - uGrounded;
    check(lost > 0, 'p2 C：接地时放掉能量');
    const byHand = agree(W + Wdown, spark + lost, 'p2 C：手净付出的功等于火花和接地放掉的能量之和', 1e-7);
    const C2 = byHand < spark; // 手付的不够，才轮到绝缘板出
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3
    const R3 = 0.2;
    const Emax = 3.0e6;
    const Q3 = (Emax * R3 * R3) / K_EXACT;
    const p3 = agree(potentialFromField((r) => (K_EXACT * Q3) / (r * r), R3), Emax * R3, 'p3', 1e-10);

    // p4
    const [a, b, c] = [0.05, 0.1, 0.12];
    const Q = 2.0e-9;
    const E4 = (r: number) => (r > c ? (K8988 * Q) / (r * r) : r > b ? 0 : (K8988 * Q) / (r * r));
    const numeric = integrate((r) => E4(r), a, b, 64, 16) + integrate((u) => (E4(c / u) * c) / (u * u), 1e-12, 1, 256, 16);
    const p4 = agree(numeric, K8988 * Q * (1 / a - 1 / b + 1 / c), 'p4', 1e-10);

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
