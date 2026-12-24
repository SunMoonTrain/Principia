// 独立验算 physics.optics.optical-instruments 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（放大镜 M = 25 cm/f、透镜组逐个用高斯公式）；
// 二是一步步追光线：p1 用向量形式的折射定律追穿过玻璃球的光线，外推到近轴；p3 追一条平行光线，量它和光轴的交点；
// p4 从苍蝇上的一点发出几条光线，穿过物镜、镜筒、目镜，二分物距使射出的光互相平行，量它们的角度。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.optical-instruments.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, axisCrossing, bisect, check, chosen, crossAhead, meet, paraxialLimit, refractAt, throughLens, travel } from './physics.optics._op.ts';

/** 物点（高 y0）在透镜前 s 处，两条光线穿过焦距 f 的薄透镜后的交点：[在透镜后多远（负为透镜前）, 高度]。 */
function lensImage(s: number, y0: number, f: number): [number, number] {
  const a = throughLens(travel({ y: y0, th: 0.01 }, s), f);
  const b = throughLens(travel({ y: y0, th: -0.02 }, s), f);
  return meet(a, b);
}

export const verification: Verification = {
  lesson: 'physics.optics.optical-instruments',
  notes: {
    p1: 'f = 250/266 mm，直径 = 4(n − 1)f/n；和精确追光线核对：平行光线在高 h 处射到半径 R 的玻璃球上，用向量形式的折射定律在两个球面上各折射一次，由射入高度和射出倾角得等效焦距 h/tan u，也量会聚点离球心多远，都外推到 h → 0，再二分半径使 250 mm/f = 266。',
    p2: "逐条用例子：A 物镜、目镜焦距 100、10 的开普勒望远镜倒过来，追平行光线，θ'/θ = −0.1，小了、仍是倒的（对）；B 长和宽各放大 31 倍，面积 961 倍（对）；C 1000、25 换成 1000、12.5，倍数加倍，筒长 1025 → 1012.5（错）；D 目镜焦距 25，中间像在目镜前 25 时像在无穷远，往外拉到 26，像是目镜后面的实像、射出的光会聚，往里推到 24 才是前面的虚像（错）；E 图案两端射出的两束光方向相差 y/f，和眼睛的位置无关（错）。",
    p3: "第一个像在会聚透镜后 20 cm，对发散透镜的物距 10 − 20 = −10，1/s' = 1/(−20) − 1/(−10)；和一步步追光线核对：一条平行光线穿过会聚透镜、走 10 cm、穿过发散透镜，量它和光轴的交点。",
    p4: '物镜像距 171 + 3 = 174，放大 174/60 − 1 = 1.9，像 1.52 cm，角 1.52/3.0，羊羔的距离 0.60/角；和一步步追光线核对：在物距上二分，使苍蝇一端发出的光线穿过物镜、走 171 cm、穿过目镜后互相平行，量这个角，和直接看羊羔时的角相等定出距离。',
  },
  compute() {
    // p1
    const n1 = 1.52;
    const p1Formula = ((4 * (n1 - 1)) / n1) * (250 / 266);
    // 平行光线穿过球（顶点在 0 和 2R，球心在 R）：返回 [等效焦距, 会聚点离球心]
    const ball = (R: number, h: number): [number, number] => {
      const r1 = refractAt({ p: [-1, h], d: [1, 0] }, 0, R, 1, n1)!;
      const r2 = refractAt(r1, 2 * R, -R, n1, 1)!;
      return [(-h * r2.d[0]) / r2.d[1], axisCrossing(r2) - R];
    };
    const efl = (R: number) => paraxialLimit((h) => ball(R, h)[0], 0.01 * R);
    const R1 = bisect((R) => 250 / efl(R) - 266, 0.1, 3);
    check(Math.abs(paraxialLimit((h) => ball(R1, h)[1], 0.01 * R1) - efl(R1)) < 1e-6, 'p1 焦点离球心正好是焦距');
    const p1 = agree(2 * R1, p1Formula, 'p1 球的直径', 1e-6);

    // p2
    const scope = (f1: number, f2: number) => (th: number) => throughLens(travel(throughLens({ y: 0.3, th }, f1), f1 + f2), f2).th / th;
    const back = scope(10, 100)(0.01);
    check(Math.abs(back + 0.1) < 1e-9, 'A：倒过来，角放大率 −0.1');
    const optA = Math.abs(back) < 1 && back < 0;
    const optB = 31 * 31 > 900 && 31 * 31 < 1000;
    check(Math.abs(scope(1000, 12.5)(0.01) / scope(1000, 25)(0.01) - 2) < 1e-9, 'C：倍数加倍');
    const optC = Math.abs((1000 + 12.5) / (1000 + 25) - 0.5) < 0.05;
    const pulled = lensImage(26, 1, 25)[0];
    const pushed = lensImage(24, 1, 25)[0];
    check(pushed < 0 && pulled > 0, 'D：往里推才成前面的虚像');
    const optD = pulled < 0;
    const beam = (y: number, th: number) => throughLens(travel({ y, th }, 5), 5).th; // f = 5，物在焦点上
    const angle = (eye: number) => {
      // 眼睛在镜片后 eye 处、光轴上：找图案两端发出的光线里射到瞳孔中心的那两条，量夹角
      const toEye = (y: number) => bisect((th) => travel(throughLens(travel({ y, th }, 5), 5), eye).y, -5, 5);
      return Math.abs(beam(0.5, toEye(0.5)) - beam(-0.5, toEye(-0.5)));
    };
    check(Math.abs(angle(0.1) - 0.2) < 1e-9 && Math.abs(angle(20) - 0.2) < 1e-9, 'E：张角都是 y/f');
    const optE = angle(20) < angle(0.1) - 1e-6;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const s2b = 10 - 20;
    const s2p = 1 / (1 / -20 - 1 / s2b);
    const ray = throughLens(travel(throughLens({ y: 1, th: 0 }, 20), 10), -20);
    const p3 = agree(crossAhead(ray), s2p, 'p3 像距', 1e-9);

    // p4（长度用 cm）
    const [fo, fe, tube] = [60, -3, 171];
    const p4Formula = 0.6 / ((((tube - fe) / fo - 1) * 0.8) / -fe);
    const outTh = (s: number, y: number, th: number) => throughLens(travel(throughLens(travel({ y, th }, s), fo), tube), fe).th;
    const so = bisect((s) => outTh(s, 0.8, 0.02) - outTh(s, 0.8, -0.01), 61, 300);
    check(Math.abs(outTh(so, 0.8, 0.05) - outTh(so, 0.8, 0)) < 1e-9, 'p4 射出的光线互相平行');
    check(Math.abs(so - 91.5789) < 1e-3, 'p4 苍蝇离物镜约 91.6 cm');
    const p4 = agree(0.6 / Math.abs(outTh(so, 0.8, 0) - outTh(so, 0, 0)), p4Formula, 'p4 羊羔的距离', 1e-7);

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
