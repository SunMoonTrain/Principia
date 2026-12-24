// 独立验算 physics.optics.total-internal-reflection 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（sinθ_c = n₂/n₁、亮圈半径 h·tanθ_c、逐面用折射定律）；
// 二是不用这些式子：用向量形式的折射定律判断折射光线还在不在，在折射率（或水面上的位置、视线的仰角）上二分出全反射的边界。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.total-internal-reflection.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add2, agree, bisect, check, chosen, deg, dirOf, dot2, reflect, refract, scale2, unit2, type V2 } from './physics.optics._op.ts';

/** 光从 n1 以入射角 i 射向法线为 (0, 1) 的界面（向上射），进入 n2：有折射光线返回 −1，全反射返回 1。 */
const tirSign = (i: number, n1: number, n2: number): number => (refract(dirOf(Math.PI / 2 - i), [0, 1], n1, n2) ? -1 : 1);

export const verification: Verification = {
  lesson: 'physics.optics.total-internal-reflection',
  notes: {
    p1: 'v = c·sin42.2°；和追光线核对：用向量形式的折射定律，在折射率上二分，使入射角 42.2° 正好是折射光线消失的边界，再算 v = c/n。',
    p2: '逐条用例子（都用向量形式的折射定律）：A 声波的「折射率」取 1/v（343 和 1480 m/s），入射角 60° 时没有折射波（对）；B 玻璃 n = 1.5，入射角 42°–89° 在空气界面上都全反射，加一层水以后，凡是进得了水的，到水面又全反射（错）；C 光线以不同的偏离射进 n = 1.5 的球，连追 20 次反射，每次都有折射光线射出（错）；D 光从空气射进水，倒过来总能沿原路射回空气（错）；E 光射在 n = 1.33 的液体里的气泡上，偏离球心 0.9 倍半径时没有折射光线，0.5 倍时有（对）。',
    p3: 'r = h·tanθ_c = h/√(n² − 1)；和追光线核对：眼睛在 (0, −2)，看水面上的点 (x, 0)，用向量形式的折射定律在 x 上二分出折射光线消失的位置。',
    p4: 'φ = arcsin√(1.33² − 1)；和追光线核对：让光从眼睛倒着走，以和水平方向成 φ 的角从空气射到竖直的杯壁上，依次穿过玻璃（n = 1.5）、水、杯底的玻璃，看最后还能不能射进硬币上面的空气，在 φ 上二分出边界。',
  },
  compute() {
    const nw = 1.33;
    const tc = Math.asin(1 / nw);

    // p1
    const nPlastic = bisect((x) => tirSign(42.2 * deg, x, 1), 1.01, 3);
    const p1 = agree(3.0 / nPlastic, 3.0 * Math.sin(42.2 * deg), 'p1 光速（10⁸ m/s）', 1e-9);

    // p2
    const optA = tirSign(60 * deg, 1 / 343, 1 / 1480) > 0;
    let rescued = false;
    for (let th = 42; th < 89; th += 0.1) {
      const d = dirOf(Math.PI / 2 - th * deg);
      check(refract(d, [0, 1], 1.5, 1) === null, 'B：原来在空气界面上全反射');
      const inWater = refract(d, [0, 1], 1.5, nw);
      if (inWater && refract(inWater, [0, 1], nw, 1)) rescued = true;
    }
    const optB = rescued;
    // C：单位圆球，光沿 +x 射来，偏离球心 s
    let trapped = false;
    for (let s = 0; s < 0.9999; s += 0.0101) {
      let p: V2 = [-Math.sqrt(1 - s * s), s];
      let d = refract([1, 0], p, 1, 1.5)!;
      for (let k = 0; k < 20; k++) {
        p = unit2(add2(p, scale2(-2 * dot2(p, d), d)));
        if (!refract(d, p, 1.5, 1)) trapped = true;
        d = reflect(d, p);
      }
    }
    const optC = trapped;
    let oneWay = false;
    for (let th = 0; th < 89.99; th += 0.05) {
      const d = dirOf(-Math.PI / 2 + th * deg);
      const w = refract(d, [0, 1], 1, nw)!;
      const back = refract(scale2(-1, w), [0, 1], nw, 1);
      if (!back || dot2(back, scale2(-1, d)) < 1 - 1e-9) oneWay = true;
    }
    const optD = oneWay;
    const bubble = (s: number) => refract([1, 0], [-Math.sqrt(1 - s * s), s], nw, 1);
    check(bubble(0.5) !== null, 'E：靠近中间的光射得进气泡');
    const optE = bubble(0.9) === null;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const h = 2.0;
    const rFormula = h / Math.sqrt(nw * nw - 1);
    const eye: V2 = [0, -h];
    const rTrace = bisect((x) => (refract(unit2([x - eye[0], -eye[1]]), [0, 1], nw, 1) ? -1 : 1), 0.1, 10);
    const p3 = agree(rTrace, rFormula, 'p3 亮圈半径', 1e-9);
    check(Math.abs(rFormula - h * Math.tan(tc)) < 1e-12, 'p3 两种写法');

    // p4
    const phFormula = Math.asin(Math.sqrt(nw * nw - 1)) / deg;
    const visible = (ph: number): number => {
      let d: V2 | null = dirOf(-ph); // 从眼睛斜着往下射
      for (const [N, a, b] of [
        [[1, 0], 1, 1.5],
        [[1, 0], 1.5, nw],
        [[0, 1], nw, 1.5],
        [[0, 1], 1.5, 1],
      ] as [V2, number, number][]) {
        d = refract(d, N, a, b);
        if (!d) return -1;
      }
      return 1;
    };
    const phTrace = bisect(visible, 1 * deg, 89 * deg) / deg;
    const p4 = agree(phTrace, phFormula, 'p4 视线和水平方向的夹角', 1e-9);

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
