// 独立验算 physics.optics.paraxial-refraction 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的近轴公式 n/s + n'/s' = (n' − n)/R、光焦度 Φ = (n' − n)/R（实正符号规则）；
// 二是不用近轴近似：用向量形式的折射定律对真实的球面精确追光线，取很小的倾角（或高度），
// 量折射光线（或它的反向延长线）和光轴的交点，再用理查森外推消去球差的平方项，得到近轴极限。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.paraxial-refraction.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, axisCrossing, bisect, check, chosen, dirOf, paraxialLimit, refractAt, type Ray } from './physics.optics._op.ts';

/** 光沿 +x 走，球面顶点在原点、半径 R（R > 0 球心在右边），从 n1 进入 n2；轴上物点在 x0。返回近轴像点的 x 坐标（精确追迹外推）。 */
function imageX(x0: number, R: number, n1: number, n2: number): number {
  return paraxialLimit((u) => axisCrossing(refractAt({ p: [x0, 0], d: dirOf(u) }, 0, R, n1, n2)!), 1e-3);
}

/** 平行光（高度 h）从左边射来时折射光线和光轴的交点（像方焦点）。 */
function focusX(R: number, n1: number, n2: number): number {
  return paraxialLimit((h) => axisCrossing(refractAt({ p: [-1, h * Math.abs(R)], d: [1, 0] } as Ray, 0, R, n1, n2)!), 1e-3);
}

export const verification: Verification = {
  lesson: 'physics.optics.paraxial-refraction',
  notes: {
    p1: 'n/(2R) = (n − 1.33)/R，n = 2 × 1.33；和精确追光线核对：半径 0.5（换 3 再试一次），平行光从水里射进珠子，在 n 上二分，使近轴会聚点（外推到高度为零）正好在 x = 2R。',
    p2: '罩子 R = +10、1.33 → 1，逐条用精确追光线外推到近轴，再和成像公式核对：A 平行光的反向延长线交在 x = −30.3（对）；B 物距 200 时像在 x = −25.2，挪近 5.08（对）；C 两边都是空气，物距 3000 时像还在 x = −3000（错）；D R = −10 时平行光会聚在 x = +30.3，罩子后面（错）；E R = 20 时像在 x = −60.6，更远（错）。题面的平玻璃：物距 3000 时像在 x = −2256，还是很远。',
    p3: '1.50/2.0 + 1/s\' = (1 − 1.50)/(−5.0)，s\' = −1.538；和精确追光线核对：玻璃在左、空气在右，球心在 x = −5，物点在 x = −2，折射光线的反向延长线和光轴交在 x = −1.538。',
    p4: 'Φ = (1.376 − 1)/0.0078 m；和精确追光线核对：平行光以很小的高度射到 R = 7.8 mm 的球面上，量像方焦点到顶点的距离 f\'，Φ = n\'/f\'。',
  },
  compute() {
    // p1
    const beadIndex = (R: number) => bisect((n) => focusX(R, 1.33, n) - 2 * R, 2, 4);
    const p1 = agree(beadIndex(0.5), 2 * 1.33, 'p1 珠子的折射率', 1e-7);
    agree(beadIndex(3), 2 * 1.33, 'p1 换一个半径，折射率不变', 1e-7);

    // p2（长度用 cm）
    const dome = (s: number, R: number) => 1 / ((1 - 1.33) / R - 1.33 / s);
    const xFar = agree(focusX(10, 1.33, 1), dome(Infinity, 10), 'p2 A：远处的像', 1e-7);
    const optA = xFar < 0 && Math.abs(-xFar - 30) < 0.5;
    const x200 = agree(imageX(-200, 10, 1.33, 1), dome(200, 10), 'p2 B：2 m 处的像', 1e-6);
    const optB = Math.abs(x200 - xFar - 5) < 0.5;
    const xShore = agree(imageX(-3000, 10, 1, 1), -3000, 'p2 C：两边都是空气', 1e-6);
    const optC = -xShore < 100;
    const xDent = agree(focusX(-10, 1.33, 1), dome(Infinity, -10), 'p2 D：球面装反', 1e-7);
    const optD = xDent < 0 && Math.abs(-xDent - 30) < 0.5;
    const xFlat = agree(imageX(-3000, Infinity, 1.33, 1), -3000 / 1.33, 'p2 题面：平玻璃', 1e-6);
    check(-xFlat > 2000, 'p2 题面：隔着平玻璃，像还在很远处');
    const x20 = agree(focusX(20, 1.33, 1), dome(Infinity, 20), 'p2 E：半径 20', 1e-7);
    const optE = -x20 < -xFar;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const s3 = 1 / ((1 - 1.5) / -5 - 1.5 / 2);
    const x3 = imageX(-2, -5, 1.5, 1);
    agree(x3, s3, 'p3 像距', 1e-7);
    const p3 = -s3;
    check(p3 > 0, 'p3 虚像在球面后面');

    // p4
    const PFormula = (1.376 - 1) / 0.0078;
    const fPrime = focusX(7.8, 1, 1.376) / 1000;
    const p4 = agree(1.376 / fPrime, PFormula, 'p4 光焦度', 1e-7);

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
