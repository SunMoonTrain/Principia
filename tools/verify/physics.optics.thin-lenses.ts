// 独立验算 physics.optics.thin-lenses 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（透镜制造者公式 1/f = (n − 1)(1/R₁ − 1/R₂)、高斯公式 1/s + 1/s' = 1/f、m = −s'/s，实正符号规则）；
// 二是不用这些公式：p1 对两面一样弯的冰透镜用向量形式的折射定律精确追光线（厚度为零），在半径上二分，使近轴平行光聚在 56 cm 处；
// p3、p4 把理想薄透镜只当作「高度不变、角度减去 y/f」的元件，从物点发出两条光线一步步追，求交点，再在物距上二分。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.thin-lenses.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, axisCrossing, bisect, check, chosen, meet, paraxialLimit, refractAt, throughLens, travel } from './physics.optics._op.ts';

/** 物点（高 y0）在透镜前 s 处，从它发出的两条光线穿过焦距 f 的薄透镜后的交点：[在透镜后多远（负为透镜前）, 高度]。 */
function lensImage(s: number, y0: number, f: number): [number, number] {
  const a = throughLens(travel({ y: y0, th: 0.01 }, s), f);
  const b = throughLens(travel({ y: y0, th: -0.02 }, s), f);
  return meet(a, b);
}

export const verification: Verification = {
  lesson: 'physics.optics.thin-lenses',
  notes: {
    p1: 'R = 2(1.31 − 1) × 56 cm，凹深 = 8²/(2R)；和精确追光线核对：半径 ±R 的两个球面都在 x = 0（厚度为零），平行光逐面折射，外推到近轴，在 R 上二分使交点在 56 cm；凹深用圆的精确式 R − √(R² − h²) 取小 h、外推出 h² 的系数再乘 8²。圆的精确深度是 9.34 mm，和近似式的 9.22 只差约 1.4%，也在容差以内。',
    p2: '逐条用例子（薄透镜只当作「高度不变、角度减去 y/f」）：A 两片 f₁ 贴起来等于 f = 10 的透镜，二分得 f₁ = 20（错）；B 从两个很远的点来的平行光，各交在焦平面上不同的点，间距 = f × 夹角，上下颠倒，太阳的像和太阳形状一样（对）；C 对面的楼在 20 m 外，f = 0.10 m，像在镜片后 0.1005 m，离眼睛（0.6 m）比镜片近（错）；D f = −0.5 m，平行光射出后越走越散（错）；E 眼睛在镜片后 0.6 m，f = −0.5 m 的镜片左右挪 1 cm，求进眼睛的那条平行光打在镜片哪里，看到的方向和镜片同侧（对）；解答补的老花镜，f = 0.5 m、离眼 0.3 m，方向相反。',
    p3: '1/s = 1/10 − 1/300，宽 = 2.40 × 300/s；和一步步追光线核对：胶片边缘的点发出两条光线，在物距上二分，使交点在透镜后 300 cm，量交点高度。',
    p4: '近端 1/(2.5 + 1/0.75) m，远端 1/2.5 m；和一步步追光线核对：物点发出两条光线穿过 f = 0.4 m 的镜片，在物距上二分，近端使反向延长线交在镜前 0.75 m，远端使射出的两条光线平行。',
  },
  compute() {
    // p1
    const [n, f1, h1] = [1.31, 56, 8];
    const RFormula = 2 * (n - 1) * f1;
    const focus = (R: number) =>
      paraxialLimit((h) => {
        const r1 = refractAt({ p: [-1, R * h], d: [1, 0] }, 0, R, 1, n)!;
        return axisCrossing(refractAt(r1, 0, -R, n, 1)!);
      }, 1e-3);
    const RTrace = agree(bisect((R) => focus(R) - f1, 10, 100), RFormula, 'p1 冰面半径', 1e-6);
    const sag = (h: number) => RTrace - Math.sqrt(RTrace * RTrace - h * h);
    const coef = paraxialLimit((h) => sag(h) / (h * h), 0.1);
    const p1 = agree(coef * h1 * h1 * 10, ((h1 * h1) / (2 * RFormula)) * 10, 'p1 凹深', 1e-5);
    check(Math.abs(sag(h1) * 10 - 9.34) < 0.01, 'p1 圆的精确深度 9.34 mm');

    // p2
    // A：两片一样的贴起来等于 f = 10 的透镜，求每一片的焦距
    const half = bisect((f) => throughLens(throughLens({ y: 1, th: 0 }, f), f).th + 1 / 10, 5, 100);
    check(Math.abs(half - 20) < 1e-6, 'A：每一片 20');
    const optA = Math.abs(half - 5) < 1e-6;
    // B：两束平行光，方向差 0.009 rad（约太阳的视角），焦平面上交点的高度差是 f·θ
    const spot = (th: number) => meet(throughLens({ y: 1, th }, 10), throughLens({ y: -1, th }, 10));
    const [b0, b1] = [spot(0), spot(0.009)];
    const optB = Math.abs(b0[0] - 10) < 1e-9 && Math.abs(b1[0] - 10) < 1e-9 && Math.abs(b1[1] - b0[1] - 0.09) < 1e-9;
    // C：楼在 20 m 外，镜片在眼前 0.6 m
    const [zC, yC] = lensImage(20, 1, 0.1);
    check(zC > 0 && zC < 0.6 && yC < 0, 'C：倒立的实像在镜片和眼睛之间');
    const optC = zC < 0; // 像在镜片的那一边（入射一侧）才算对
    // D：平行光穿过近视镜片，往后走是不是收拢
    const out = travel(throughLens({ y: 1, th: 0 }, -0.5), 0.3);
    const optD = Math.abs(out.y) < 1;
    // E：镜片中心挪到 delta，眼睛在光轴上镜片后 d 处。平行光（θ = 0）打在镜片高 y 处，出射角 −(y − delta)/f，要正好进眼睛；眼睛看到的方向由 y 的符号定
    const seen = (f: number, d: number, delta: number) => bisect((y) => y + d * throughLens({ y: y - delta, th: 0 }, f).th, -1, 1);
    const optE = seen(-0.5, 0.6, 0.01) > 0 && seen(-0.5, 0.6, -0.01) < 0;
    check(seen(0.5, 0.3, 0.01) < 0, 'E 的解答：老花镜离眼睛比焦距近时，灯反着跑');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const s3 = 1 / (1 / 10 - 1 / 300);
    const wFormula = (2.4 * 300) / s3;
    const sTrace = bisect((s) => lensImage(s, 1.2, 10)[0] - 300, 10.01, 20);
    const [z3, y3] = lensImage(sTrace, 1.2, 10);
    check(Math.abs(z3 - 300) < 1e-6, 'p3 像在 300 cm');
    const p3 = agree(2 * Math.abs(y3), wFormula, 'p3 画面宽', 1e-7);

    // p4
    const near = 100 / (2.5 + 1 / 0.75);
    const far = 100 / 2.5;
    const nearTrace = bisect((s) => lensImage(s, 0.01, 0.4)[0] + 0.75, 0.1, 0.39) * 100;
    const farTrace =
      bisect((s) => throughLens(travel({ y: 0.01, th: 0.01 }, s), 0.4).th - throughLens(travel({ y: 0.01, th: -0.02 }, s), 0.4).th, 0.1, 2) * 100;
    const p4 = [agree(nearTrace, near, 'p4 最近', 1e-7), agree(farTrace, far, 'p4 最远', 1e-7)];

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
