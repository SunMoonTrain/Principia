// 独立验算 physics.optics.reflection-refraction 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（折射定律 n₁ sinθ₁ = n₂ sinθ₂、平行板侧移、两次反射转过两镜夹角的 2 倍）；
// 二是不用这些式子：p1 用费马原理，对水面上的通过点做黄金分割搜索使光程最短，再二分调太阳的方向；
// p3 用向量形式的折射定律逐面追光线，量两条平行线的距离；p4 在两面镜子之间逐次求交、反射，换几个入射方向都试。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.reflection-refraction.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add2, agree, angleBetween, argmax, bisect, check, chosen, deg, dirOf, refract, reflect, scale2, type V2 } from './physics.optics._op.ts';

/** 费马原理：A 在空气里、B 在折射率 n 的介质里，界面是 y = 0。对通过点 x 求光程最短的位置。 */
function fermatCrossing(A: V2, B: V2, n: number): number {
  const L = (x: number) => Math.hypot(x - A[0], A[1]) + n * Math.hypot(B[0] - x, B[1]);
  return argmax((x) => -L(x), A[0], B[0]);
}

/** 射线和从原点出发、方向角为 phi、长 6 的镜面的交点参数；没有交点返回 null。 */
function hitMirror(p: V2, d: V2, phi: number): number | null {
  const m = dirOf(phi);
  const den = d[0] * m[1] - d[1] * m[0];
  if (Math.abs(den) < 1e-15) return null;
  // p + t d = s m
  const t = (p[1] * m[0] - p[0] * m[1]) / den;
  const s = (p[1] * d[0] - p[0] * d[1]) / den;
  return t > 1e-12 && s > 0 && s < 6 ? t : null;
}

/** 在夹角为 alpha 的两面镜子（方向角 0 和 alpha）之间追光线，返回 [反射次数, 最后的方向]。 */
function bounce(p0: V2, d0: V2, alpha: number): [number, V2] {
  let p = p0;
  let d = d0;
  let count = 0;
  for (let k = 0; k < 20; k++) {
    const t1 = hitMirror(p, d, 0);
    const t2 = hitMirror(p, d, alpha);
    if (t1 === null && t2 === null) break;
    const useFirst = t2 === null || (t1 !== null && t1 < t2);
    const t = useFirst ? t1! : t2!;
    const phi = useFirst ? 0 : alpha;
    const normal: V2 = [-Math.sin(phi), Math.cos(phi)];
    p = add2(p, scale2(t, d));
    d = reflect(d, normal);
    count++;
  }
  return [count, d];
}

export const verification: Verification = {
  lesson: 'physics.optics.reflection-refraction',
  notes: {
    p1: 'sinθ₁ = 1.33·sin40°，还有 (90° − θ₁)/15° 小时；和费马原理核对：潜水员在 B(tan40°, −1)，太阳方向上取一点 A(−tanθ₁, 1)，对水面上的通过点做黄金分割搜索使光程最短，再二分调 θ₁ 使通过点正好在原点（他看见的方向就是 40°）。',
    p2: '逐条用例子：A 杆高 1，阳光入射角 50°，有水时影长 0.70，放干后 1.19（错）；B 两边折射率相同时，向量形式的折射定律给出方向不变，垂直入射的反射率 ((n₁ − n₂)/(n₁ + n₂))² 是零（对）；C 玻璃厚 4、n = 1.5，从指尖出发逐面追光线（折射、反射），射出后反向延长，几乎正对着看时像在 5.33 深处，斜着看更浅，都不到 8（对）；D 眼高 1.6，人离镜子 0.3 到 50，对镜面上的反射点做黄金分割搜索使路程最短，高度都是 0.8（错）；E 车灯高 0.7，光射到 20 处的水面上，反射后继续往前走，离开司机（错）。',
    p3: '侧移 = t·sin(θ − θ₂)/cosθ₂；和逐面追光线核对：用向量形式的折射定律在 y = 0、y = −t 两个面上各折射一次，量出射线到入射线所在直线的距离，并核对出射方向和入射方向平行。',
    p4: '两次反射方向转过 2 × 60° = 120°；和逐次求交、反射核对：两面镜子的方向角为 0° 和 60°，镜长 6，从开口射进六条不同方向的光线，只取正好反射两次的，出射方向和入射方向的夹角都是 120°。',
  },
  compute() {
    // p1
    const n = 1.5; // p3 用
    const nw = 1.33;
    const sun = Math.asin(nw * Math.sin(40 * deg)) / deg;
    const B: V2 = [Math.tan(40 * deg), -1];
    const sunTrace = bisect((th) => fermatCrossing([-Math.tan(th * deg), 1], B, nw), 41, 80);
    const p1 = agree((90 - sunTrace) / 15, (90 - sun) / 15, 'p1 离日落的小时数', 1e-6);
    check(Math.abs((90 - 40) / 15 - 3.33) < 0.01, 'p1 他自己算的是三个多小时');
    check(Math.abs(Math.asin(1 / nw) / deg - 48.75) < 0.01, 'p1 日落时看见的方向 48.8°');

    // p2
    const sunRay = dirOf(-40 * deg); // 入射角 50°
    const wet = refract(sunRay, [0, 1], 1, nw)!;
    const shadow = (d: V2) => Math.abs(d[0] / d[1]);
    check(Math.abs(shadow(wet) - 0.7) < 0.01 && Math.abs(shadow(sunRay) - 1.19) < 0.01, 'A：0.70 和 1.19');
    const optA = shadow(sunRay) < shadow(wet);
    const slant = dirOf(-30 * deg);
    const optB = angleBetween(refract(slant, [0, 1], 1.47, 1.47)!, slant) < 1e-12 && ((1.47 - 1.47) / (1.47 + 1.47)) ** 2 === 0;
    // C：玻璃占 −4 < y < 0，反光层在 y = −4，指尖在原点；玻璃里和法线成 r 的光线
    const imageDepth = (r: number) => {
      const down = dirOf(-Math.PI / 2 + r);
      const hit = scale2(-4 / down[1], down);
      const up = reflect(down, [0, 1]);
      const exit = add2(hit, scale2(4 / up[1], up));
      const out = refract(up, [0, 1], 1.5, 1)!;
      return (exit[0] * out[1]) / out[0]; // 反向延长到 x = 0，深多少
    };
    check(Math.abs(imageDepth(1e-4) - 8 / 1.5) < 1e-6, 'C：几乎正对着看，像深 2t/n');
    const optC = [1e-4, 0.1, 0.3, 0.5, 0.7].every((r) => imageDepth(r) < 8);
    // D：脚在 (d, 0)，眼睛在 (d, 1.6)，镜面是 x = 0
    const heights = [0.3, 1, 3, 10, 50].map((d) => argmax((y) => -(Math.hypot(d, y) + Math.hypot(d, 1.6 - y)), 0, 1.6));
    const optD = heights[heights.length - 1] > heights[0] + 1e-4 || heights[heights.length - 1] < heights[0] - 1e-4;
    check(heights.every((y) => Math.abs(y - 0.8) < 1e-5), 'D：反射点高度总是眼高的一半');
    const lamp = scale2(1 / Math.hypot(20, 0.7), [20, -0.7]);
    const optE = reflect(lamp, [0, 1])[0] < 0; // 反射光要往回走，才到得了司机眼里
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（长度用 mm）
    const t = 10;
    const thi = 45 * deg;
    const tht = Math.asin(Math.sin(thi) / n);
    const shiftFormula = (t * Math.sin(thi - tht)) / Math.cos(tht);
    const d0 = dirOf(-45 * deg);
    const dIn = refract(d0, [0, 1], 1, n)!;
    const P2 = scale2(-t / dIn[1], dIn); // 从原点走到 y = −t
    const dOut = refract(dIn, [0, 1], n, 1)!;
    check(angleBetween(dOut, d0) < 1e-12, 'p3 出射光线和入射光线平行');
    const shiftTrace = Math.abs(P2[0] * d0[1] - P2[1] * d0[0]);
    const p3 = agree(shiftTrace, shiftFormula, 'p3 侧移', 1e-9);

    // p4
    const alpha = 60 * deg;
    const angles: number[] = [];
    for (const [px, py, a] of [
      [3, 1.0, 240],
      [3, 0.5, 250],
      [4, 1.0, 230],
      [3, 1.0, 260],
      [5, 1.5, 225],
      [3, 0.5, 200],
    ] as const) {
      const d = dirOf(a * deg);
      const [count, dEnd] = bounce([px, py], d, alpha);
      if (count === 2) angles.push(angleBetween(d, dEnd) / deg);
    }
    check(angles.length >= 3, 'p4 至少三条光线正好反射两次');
    for (const a of angles) agree(a, 120, 'p4 出射和入射方向的夹角', 1e-9);
    const p4 = agree(angles[0], 2 * 60, 'p4');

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
