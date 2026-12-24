// 独立验算 physics.newtonian-mechanics.rotational-energy 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的 ½Iω²、平行轴定理、机械能守恒；二是 p1 把飞轮分成许多细圆环逐圈算 ½mv²，
// p3 在每枚硬币的盘面上数值积分到转轴的距离的平方（不用平行轴定理），p4 用转动定律和 RK4 模拟下落、二分出轮缘的等效质量。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.rotational-energy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate, rk4 } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.rotational-energy',
  notes: {
    p1: '¼MR²ω²/3.6×10⁶/3.4；和把飞轮沿半径分成 20000 个细圆环、逐圈算 ½(dm)(rω)² 再相加核对。',
    p2: '逐条用例子：A I = 0.8、ω = 5 的两个刚体，½Iω² 都是 10 J（对）；B I = 1、ω = 2 和 I = 4、ω = 1，动能都是 2 J，角动量 2 和 4（错）；C 半径 1、质量 1 的圆盘，数值二重积分对盘边一点的 I = 1.5（对）；D ω 加倍动能变成 4 倍（错）；E 长 1、质量 1 的细杆，分段求和得对一端、对中点的 I 之比为 4，动能之比也是 4（对）。',
    p3: '(½·7 + 6·4)/½ = 55；和对七枚半径 1 的硬币逐枚在盘面上数值积分 ∫(x²+y²)dm，再除以单枚的 ½ 核对；另验相邻的外圈硬币圆心相距也是 2，正好挨着。',
    p4: 'μ = m(gt²/2h − 1)；和取轮缘半径 0.15 m、转动惯量 μR²，用 RK4 积分 (m + μ)y″ = mg 三秒，二分出落下 0.978 m 的 μ 核对。',
  },
  compute() {
    // p1（km）
    const M1 = 1.5e3;
    const R1 = 0.8;
    const w1 = (3000 / 60) * 2 * Math.PI;
    const n1 = 20000;
    let K = 0;
    for (let i = 0; i < n1; i++) {
      const ra = (R1 * i) / n1;
      const rb = (R1 * (i + 1)) / n1;
      const dm = (M1 * (rb * rb - ra * ra)) / (R1 * R1);
      K += 0.5 * dm * w1 * w1 * ((ra * ra + rb * rb) / 2);
    }
    const p1 = agree(K / 3.6e6 / 3.4, (0.25 * M1 * R1 * R1 * w1 * w1) / 3.6e6 / 3.4, 'p1 路程', 1e-9);

    // p2
    const optA = Math.abs(0.5 * 0.8 * 25 - 0.5 * 0.8 * 25) < 1e-12;
    check(0.5 * 1 * 2 ** 2 === 0.5 * 4 * 1 ** 2, 'p2 B 两个飞轮动能相同');
    const optB = 1 * 2 === 4 * 1;
    // C：圆盘（面密度 1/π）对盘边一点 (1, 0) 的转动惯量，用极坐标数值积分
    const Iedge = integrate((r) => integrate((phi) => ((r * Math.cos(phi) - 1) ** 2 + (r * Math.sin(phi)) ** 2) * (1 / Math.PI) * r, 0, 2 * Math.PI, 16, 16), 0, 1, 16, 16);
    check(Math.abs(Iedge - 1.5) < 1e-10, 'p2 C 对盘边一点的转动惯量是 1.5');
    const optC = Math.abs(Iedge - 1.5) < 1e-10;
    const optD = Math.abs(0.5 * 1 * 4 ** 2 - 2 * 0.5 * 1 * 2 ** 2) < 1e-12;
    const rodI = (from: number) => {
      const N = 100000;
      let s = 0;
      for (let i = 0; i < N; i++) {
        const x = from + (i + 0.5) / N;
        s += x * x / N;
      }
      return s;
    };
    const optE = Math.abs(rodI(0) / rodI(-0.5) - 4) < 1e-6;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const centers: [number, number][] = [[0, 0]];
    for (let k = 0; k < 6; k++) centers.push([2 * Math.cos((k * Math.PI) / 3), 2 * Math.sin((k * Math.PI) / 3)]);
    check(Math.abs(Math.hypot(centers[1][0] - centers[2][0], centers[1][1] - centers[2][1]) - 2) < 1e-12, 'p3 外圈相邻的两枚也正好挨着');
    const coin = ([cx, cy]: [number, number]) =>
      integrate((r) => integrate((phi) => ((cx + r * Math.cos(phi)) ** 2 + (cy + r * Math.sin(phi)) ** 2) * (1 / Math.PI) * r, 0, 2 * Math.PI, 16, 16), 0, 1, 16, 16);
    const flower = centers.reduce((acc, c) => acc + coin(c), 0);
    agree(flower / coin([0, 0]), 55, 'p3 倍数', 1e-9);
    const p3 = Math.round(flower / coin([0, 0]));

    // p4（g；质量用 g，长度用 m）
    const m4 = 1.94;
    const h4 = 0.978;
    const R4 = 0.15;
    const drop = (mu: number) => {
      const I = mu * R4 * R4;
      const alpha = (m4 * g * R4) / (I + m4 * R4 * R4);
      return rk4((_t, s) => [s[1], alpha * R4], [0, 0], 0, 3, 300)[0];
    };
    const p4 = agree(bisectN((mu) => drop(mu) - h4, 1, 1000, 100), m4 * ((g * 9) / (2 * h4) - 1), 'p4 等效质量', 1e-9);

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
