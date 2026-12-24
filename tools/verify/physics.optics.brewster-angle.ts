// 独立验算 physics.optics.brewster-angle 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（tanθ_B = n₂/n₁、菲涅耳公式 r_s、r_p、偏振度 P = (R_s − R_p)/(R_s + R_p)）；
// 二是不用菲涅耳公式：对 s、p 两种偏振直接解界面上电场、磁场切向分量连续的线性方程组（不显磁性），得到反射振幅，
// 布儒斯特角由 p 偏振反射振幅变号的地方二分；偏振度按定义用转动的偏振片检查反射光（s、p 两部分互不相干）。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.brewster-angle.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, analyze, bisect, check, chosen, deg, fieldOf, meanSq, polarizer, solveLinear } from './physics.optics._op.ts';

/**
 * 解边界条件：光从 n1 以入射角 th 射到 n2 上（界面 z = 0，入射面 xz）。返回 s、p 偏振的反射振幅、透射振幅。
 * s：电场沿 y，Ey、Hx 连续；p：磁场沿 y，Hy、Ex 连续（所有量取入射波为 1，H 的单位里约去了 1/(μ₀c)）。
 */
function boundary(n1: number, n2: number, th: number) {
  const ci = Math.cos(th);
  const st = (n1 * Math.sin(th)) / n2;
  const ct = Math.sqrt(1 - st * st);
  // s：1 + r = t；Hx：−n1·ci·1 + n1·ci·r = −n2·ct·t
  const [rs, ts] = solveLinear([[1, -1], [n1 * ci, n2 * ct]], [-1, n1 * ci]);
  // p：1 + r = t（Hy）；Ex：(1 − r)·ci/n1 = t·ct/n2
  const [rp, tp] = solveLinear([[1, -1], [-ci / n1, -ct / n2]], [-1, -ci / n1]);
  // 能量守恒核对：透射能流 = (n2 ct)/(n1 ci)·t²（s）；p 的 H 振幅换成 E 要乘 n1/n2
  const Ts = ((n2 * ct) / (n1 * ci)) * ts * ts;
  const Tp = ((n2 * ct) / (n1 * ci)) * (tp * n1 / n2) ** 2;
  return { rs, rp, Rs: rs * rs, Rp: rp * rp, Ts, Tp };
}
/** 讲解和电磁学里的菲涅耳公式。 */
function fresnel(n1: number, n2: number, th: number) {
  const ci = Math.cos(th);
  const ct = Math.sqrt(1 - ((n1 * Math.sin(th)) / n2) ** 2);
  const rs = (n1 * ci - n2 * ct) / (n1 * ci + n2 * ct);
  const rp = (n1 * ct - n2 * ci) / (n1 * ct + n2 * ci);
  return { Rs: rs * rs, Rp: rp * rp };
}
/** p 偏振反射振幅变号的入射角（二分）。 */
const brewsterBC = (n1: number, n2: number) => bisect((th) => boundary(n1, n2, th).rp, 0.01, Math.PI / 2 - 0.01);

export const verification: Verification = {
  lesson: 'physics.optics.brewster-angle',
  notes: {
    p1: 'arctan 2.42 − 63°8′、n = tan 63°8′；和边界条件核对：由折射率 2.42 二分出 p 偏振反射振幅为零的入射角，再把入射角取定为 63°8′，二分出哪个折射率使它为零。',
    p2: '逐条算偏振度（边界方程加转动的偏振片）和 s 偏振的方向（法线、视线的叉积）：A 0.9999、水平（会）；B 混进 10 倍自然光后 0.091（不会）；C 板仰起 30°，0.943、水平（会）；D 88° 时 0.061（不会）；E 垂直入射 0（不会）。',
    p3: 's、p 各剩 (1 − R)²R（菲涅耳公式），比例 p/(s + p)；和边界条件核对：射入、后壁反射、射出三个界面各解一次边界方程，能流相乘，再用偏振片挡掉水平的一份。',
    p4: 'P = (R_s − R_p)/(R_s + R_p)（菲涅耳公式）；和定义核对：边界方程算出 R_s、R_p，反射光是强度 ½R_s、½R_p 的两束互不相干的线偏振光，转动偏振片求最大、最小光强。',
  },
  compute() {
    // 边界方程的能量守恒（核对方程本身没写错）
    for (const th of [10, 45, 70]) {
      const b = boundary(1, 1.5, th * deg);
      check(Math.abs(b.Rs + b.Ts - 1) < 1e-12 && Math.abs(b.Rp + b.Tp - 1) < 1e-12, `能量守恒 ${th}°`);
      const f = fresnel(1, 1.5, th * deg);
      check(Math.abs(f.Rs - b.Rs) < 1e-12 && Math.abs(f.Rp - b.Rp) < 1e-12, `和菲涅耳公式一致 ${th}°`);
    }

    // p1：真钻石的角和量到的差几度；布儒斯特角反求折射率。核对都用边界方程二分
    const th1 = (63 + 8 / 60) * deg;
    const n1 = bisect((n) => boundary(1, n, th1).rp, 1.2, 3.5);
    const p1 = [
      agree((brewsterBC(1, 2.42) - th1) / deg, Math.atan(2.42) / deg - (63 + 8 / 60), 'p1 差几度', 1e-9),
      agree(n1, Math.tan(th1), 'p1 折射率', 1e-9),
    ];

    // p2：偏振度按定义用转动的偏振片求（x 沿水平方向、垂直于来光和视线，y 是另一个横向），
    // 占多数的电场方向由板的法线和视线用叉积求（s 偏振沿 k × 法线）
    /** 板的法线 m 和射向眼睛的光的方向 k（z 竖直向上）：返回 s 偏振方向的竖直分量的绝对值；垂直入射时返回 NaN。 */
    const sVertical = (m: number[], k: number[]) => {
      const c = [k[1] * m[2] - k[2] * m[1], k[2] * m[0] - k[0] * m[2], k[0] * m[1] - k[1] * m[0]];
      const len = Math.hypot(...c);
      return len < 1e-9 ? NaN : Math.abs(c[2]) / len;
    };
    /** 自然光入射，反光（光强 ½R_s、½R_p）再混进 mix 倍反光那么强的自然光，求偏振度。 */
    const degreeOf = (n: number, th: number, mix = 0) => {
      const b = boundary(1, n, th);
      const extra = (mix * (b.Rs + b.Rp)) / 2;
      const r = analyze([
        fieldOf(Math.sqrt(b.Rs), 0, 0), fieldOf(0, Math.sqrt(b.Rp), 0),
        fieldOf(Math.sqrt(extra), 0, 0), fieldOf(0, Math.sqrt(extra), 0),
      ]);
      return (r.max - r.min) / (r.max + r.min);
    };
    const water = (P: number, m: number[], k: number[]) => P > 0.5 && sVertical(m, k) < 1e-9;
    const up = [0, 0, 1];
    const away = (th: number) => [Math.sin(th), 0, Math.cos(th)];
    const optA = water(degreeOf(1.5, 56 * deg), up, away(56 * deg));
    const pB = degreeOf(1.5, 56 * deg, 10);
    check(Math.abs(pB - 1 / 11) < 1e-3, 'B：偏振度 0.09');
    const optB = water(pB, up, away(56 * deg));
    // C：法线在南北竖直面里（x 朝南），朝南仰起 30° 时法线偏离竖直 30°；眼睛在同一竖直面里、和法线成 50°
    const tilt = [Math.sin(30 * deg), 0, Math.cos(30 * deg)];
    const optC = water(degreeOf(1.5, 50 * deg), tilt, away(80 * deg));
    check(Math.abs(degreeOf(1.5, 50 * deg) - 0.943) < 1e-3, 'C：偏振度 0.943');
    const pD = degreeOf(1.33, 88 * deg);
    check(Math.abs(pD - 0.0613) < 1e-3, 'D：偏振度 0.061');
    const optD = water(pD, up, away(88 * deg));
    const optE = water(degreeOf(1.33, 1e-6), up, away(0));
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（%）：虹，s、p 各剩 (1 − R)²R；核对：逐个界面解边界方程，用透射、反射的能流相乘
    const n3 = 1.333;
    const th3 = 59.4 * deg;
    const f3 = fresnel(1, n3, th3);
    const sLeft = (1 - f3.Rs) ** 2 * f3.Rs;
    const pLeft = (1 - f3.Rp) ** 2 * f3.Rp;
    const inS = boundary(1, n3, th3);
    const inside = boundary(n3, 1, Math.asin(Math.sin(th3) / n3));
    const s3 = inS.Ts * inside.Rs * inside.Ts;
    const q3 = inS.Tp * inside.Rp * inside.Tp;
    // 太阳镜的透振方向沿 y（p 偏振），两束互不相干
    const seen = [fieldOf(Math.sqrt(s3), 0, 0), fieldOf(0, Math.sqrt(q3), 0)];
    const through = seen.reduce((a, E) => a + meanSq(polarizer(90 * deg)(E)), 0);
    const total = seen.reduce((a, E) => a + meanSq(E), 0);
    const p3 = agree((100 * through) / total, (100 * pLeft) / (sLeft + pLeft), 'p3 虹顶剩下的百分比', 1e-9);

    // p6 里写出的数（难题不判，只核对）：8 个表面，来回一趟剩下多少
    const left8 = (th: number, pol: 's' | 'p') => {
      const a = boundary(1, 1.5, th);
      const b = boundary(1.5, 1, Math.asin(Math.sin(th) / 1.5));
      return pol === 's' ? (a.Ts * b.Ts) ** 4 : (a.Tp * b.Tp) ** 4;
    };
    const thB = brewsterBC(1, 1.5);
    check(Math.abs(left8(1e-6, 's') - 0.721) < 1e-3, 'p6：垂直入射剩 0.721');
    check(Math.abs(left8(thB, 'p') - 1) < 1e-9 && Math.abs(left8(thB, 's') - 0.278) < 1e-3, 'p6：布儒斯特角 p 剩 1、s 剩 0.278');
    check(Math.abs(left8(thB + 3 * deg, 'p') - 0.9908) < 1e-4, 'p6：歪 3° 剩 0.9908');
    const limit = bisect((x) => 1.05 * left8(thB + x * deg, 'p') - 1, 0, 15);
    check(Math.abs(limit - 6.33) < 0.01, 'p6：偏大到 6.3° 才起不来');

    // p4
    const f4 = fresnel(1, 1.52, 45 * deg);
    const formula4 = (f4.Rs - f4.Rp) / (f4.Rs + f4.Rp);
    const b4 = boundary(1, 1.52, 45 * deg);
    const r4 = analyze([fieldOf(0, Math.sqrt(b4.Rs), 0), fieldOf(Math.sqrt(b4.Rp), 0, 0)]);
    const p4 = agree((r4.max - r4.min) / (r4.max + r4.min), formula4, 'p4 反射光的偏振度', 1e-9);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
