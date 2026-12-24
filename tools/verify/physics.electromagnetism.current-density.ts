// 独立验算 physics.electromagnetism.current-density 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的公式 R = L/(σA)、J = σE、v = J/(ne)、同轴电缆的漏电电阻 ln(b/a)/(2πσL)；
// 二是不用这些式子：加上电势差，由 E、J 求出电流来比较；把电阻沿电流方向切成薄层、数值积分 dR 相加；选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.current-density.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { E_CHARGE, type V3, agree, bisect, check, chosen, cubeFlux, integrate, scale } from './physics.electromagnetism._es.ts';

export const verification: Verification = {
  lesson: 'physics.electromagnetism.current-density',
  notes: {
    p1: 'L细 = 41.9·(7.7/11.55)/(489/42.1)；和整条回路核对：由水银的密度、格令和英寸的公制值算出两根管子真正的横截面积，盐水取 5 S/m、身体取 1000 Ω，加同样的电势差求流过身体的电流，二分找出两次电流相同时细管里盐水的长度。并核对解答里卡文迪什的 2.75、2.85 英寸长出不到两成，两管电场、电流密度之比约 15 和 17。',
    p2: '逐条用例子：A 电子带负电，J = n(−e)v 和漂移方向相反（错）；B 截面积 A(x) = A₀(1 + x²) 的铜导线，恒定电流处处同一个 I，J = I/A，漂移速度 J/(ne) 在细处大（同一种铜 n 相同；对）；C 球里 ρ 均匀增加、J = −(ρ̇/3)r，小立方体的净通量数值积分为负，即净电流向里（对）；D 体积不变拉长 2 倍，ρL/A 变成 4 倍，同样的电势差下电流是 1/4（对）；E 反例：匀强的 J 穿过一个闭合的立方体面，净通量数值积分为零而 J 处处不为零（错）。',
    p3: 'v = σ(V/L)/(ne)；和 R = L/(σA)、I = V/R、v = I/(neA) 核对（直径约掉）。e 取 CODATA 值。',
    p4: 'R = ln(b/a)/(2πσL)；和沿半径切成薄圆筒、dR = dr/(σ·2πrL) 数值积分核对。',
  },
  compute() {
    // p1
    const inch = 0.0254; // m
    const grain = 64.79891e-6; // kg
    const rhoHg = 13546; // kg/m³
    const bore = (grains: number, inches: number) => (grains * grain) / (rhoHg * inches * inch); // m²
    const thin = bore(7.7, 11.55);
    const wide = bore(489, 42.1);
    // 莱顿瓶的电势差（取 1 V）加在盐水柱和身体上，求流过身体的电流
    const throughBody = (inches: number, areaTube: number) => 1 / ((inches * inch) / (5 * areaTube) + 1000);
    const felt = throughBody(41.9, wide);
    const p1 = agree(bisect((L) => throughBody(L, thin) - felt, 0.01, 40), (41.9 * (7.7 / 11.55)) / (489 / 42.1), 'p1');
    check(2.75 / p1 > 1.1 && 2.85 / p1 < 1.2, 'p1 解答：长了一成多、不到两成');
    check(Math.abs(41.9 / 2.8 - 15) < 0.5 && Math.abs(wide / thin - 17) < 0.5, 'p1 解答：电场 15 倍、电流密度 17 倍左右');

    // p2
    const vDrift: V3 = [1, 0, 0]; // 向东
    const J: V3 = scale(-E_CHARGE * 1e28, vDrift);
    const A = J[0] > 0;
    const Ix = 2;
    const nCu = 8.5e28;
    const area = (x: number) => 1e-6 * (1 + x * x);
    const vd = (x: number) => Ix / area(x) / (nCu * E_CHARGE);
    const B = vd(0) > vd(1.5);
    check(B, 'p2 B：x = 0 处细、漂移速度大');
    const rhoDot = 3;
    const Jgrow = (p: V3): V3 => scale(-rhoDot / 3, p);
    const fluxC = cubeFlux(Jgrow, [0.1, -0.2, 0.05], 0.2);
    check(Math.abs(fluxC - -rhoDot * 0.2 ** 3) < 1e-12, 'p2 C：净通量 = −ρ̇V');
    const C = fluxC < 0;
    const R0 = (1 * 1) / 1;
    const R2 = (1 * 2) / (1 / 2);
    const D = Math.abs(1 / R2 / (1 / R0) - 1 / 4) < 1e-12;
    const fluxE = cubeFlux(() => [3, -1, 2], [0, 0, 0], 1);
    const E = !(Math.abs(fluxE) < 1e-12); // 净电流为零、J 却处处不为零：说法不成立
    const p2 = chosen([A, B, C, D, E]);

    // p3
    const sigma = 5.96e7;
    const V3v = 0.1;
    const L3 = 2.0;
    const d3 = 1.0e-3;
    const n = 8.5e28;
    const area3 = (Math.PI * d3 * d3) / 4;
    const I3 = V3v / (L3 / (sigma * area3));
    const p3 = agree((I3 / (n * E_CHARGE * area3)) * 1e3, ((sigma * (V3v / L3)) / (n * E_CHARGE)) * 1e3, 'p3');

    // p4
    const a = 0.5e-3;
    const b = 2.0e-3;
    const s4 = 1.0e-10;
    const L4 = 100;
    const Rnum = integrate((r) => 1 / (s4 * 2 * Math.PI * r * L4), a, b, 64, 16);
    const p4 = agree(Rnum, Math.log(b / a) / (2 * Math.PI * s4 * L4), 'p4');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
