// 独立验算 physics.optics.spherical-mirrors 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的镜面公式 1/s + 1/s' = 1/f = 2/R、放大率 m = −s'/s（实正：凹面镜 f > 0，镜前的像为正）；
// 二是不用近轴公式：用向量形式的反射定律对真实的球面精确追光线，取很小的倾角，量反射光线（或反向延长线）和光轴的交点，
// 理查森外推到近轴极限；像高由物点发出的两条光线的交点求出（物高取得很小，再按比例放大，近轴像高和物高成正比）。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.spherical-mirrors.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, axisCrossing, bisect, check, chosen, dirOf, intersect, paraxialLimit, reflectAt } from './physics.optics._op.ts';

// 约定：光沿 +x 射向镜面，镜面顶点在原点；凹面镜的球心在镜前（x < 0），这里记为 Rgeo = −|R|；凸面镜 Rgeo = +|R|。
// 镜前（x < 0）的像距记为正。

/** 轴上物点在镜前 s 处（x = −s），返回近轴像距（镜前为正）。 */
function mirrorImage(s: number, Rgeo: number): number {
  return paraxialLimit((u) => -axisCrossing(reflectAt({ p: [-s, 0], d: dirOf(u) }, 0, Rgeo)!), 1e-3);
}

/** 物点 (−s, y) 发出、射到镜面高 h1、h2 处的两条光线，反射后所在直线的交点：返回 [像距（镜前为正）, 像高]。 */
function imageBy(s: number, y: number, Rgeo: number, h1: number, h2: number): [number, number] {
  const R = Math.abs(Rgeo);
  const via = (h: number) => {
    const x = (Math.sign(Rgeo) * h * h) / (R + Math.sqrt(R * R - h * h));
    const L = Math.hypot(x + s, h - y);
    return reflectAt({ p: [-s, y], d: [(x + s) / L, (h - y) / L] }, 0, Rgeo)!;
  };
  const q = intersect(via(h1), via(h2));
  return [-q[0], q[1]];
}

/** 物高 y（很小）在镜前 s 处，由物点发出的两条光线反射后的交点求像点：返回 [像距（镜前为正）, 像高]。 */
function mirrorImagePoint(s: number, y: number, Rgeo: number): [number, number] {
  const g = (u: number, k: 0 | 1) => {
    const a = reflectAt({ p: [-s, y], d: dirOf(-u) }, 0, Rgeo)!;
    const b = reflectAt({ p: [-s, y], d: dirOf(u) }, 0, Rgeo)!; // 倾角 ±u 成对：交点是 u 的偶函数，理查森外推才消得掉 u² 项
    const q = intersect(a, b);
    return k === 0 ? -q[0] : q[1];
  };
  return [paraxialLimit((u) => g(u, 0), 1e-3), paraxialLimit((u) => g(u, 1), 1e-3)];
}

export const verification: Verification = {
  lesson: 'physics.optics.spherical-mirrors',
  notes: {
    p1: 'm 的大小 28/50 = 0.56，s\' = 0.84，1/f = 1/1.5 + 1/0.84，直径 4f = 2.154；和精确追光线核对：物距 1.5，物点离轴 0.0001，由两条反射光线的交点求像高，在镜面半径 R 上二分，使像高是物高的 −0.56 倍，直径就是 2R。',
    p2: '镜子焦距 30，街上的点在 5000 外、离轴 ±500，逐条精确追光线：A 只留射到上半边的光线，两个物点照样各会聚到原来的像点（错）；B 光线射到直径两倍处，像高不变（错）；C 只留镜面上一小块的光线，两个物点都还成像在原处（对）；D 物距从 5000 减到 1000，像距从 30.18 增到 30.93（对）；E 焦距 15 的镜子，像高只有一半（错）。',
    p3: '要正立放大 2 倍：s\' = −30，1/f = 1/15 − 1/30，R = 2f；和精确追光线核对：在 R 上二分，使物距 15 的近轴像距（追光线外推）等于 −30，再用两条光线的交点核对像高是物高的 +2 倍。',
    p4: '像高 80 × 11.7/468 = 2.0 mm，m = 1/850，s = 3.9 × (850 − 1) mm；和精确追光线核对：R = 7.8 mm 的凸面镜，物高取 1 mm，物点发出的两条光线射到顶点上下很近的两处（外推到高度为零），由反射后的反向延长线求交点，在物距上二分，使放大率等于 1/850。',
  },
  compute() {
    // p1
    const sImage1 = (1.5 * 28) / 50;
    const f1 = 1 / (1 / 1.5 + 1 / sImage1);
    const R1 = bisect((R) => mirrorImagePoint(1.5, 1e-4, -R)[1] / 1e-4 + 28 / 50, 0.5, 2);
    const p1 = agree(2 * R1, 4 * f1, 'p1 玻璃球的直径', 1e-6);
    agree(mirrorImage(1.5, -R1), sImage1, 'p1 像距', 1e-6);

    // p2（长度用 cm）。光线射到镜面上的高度比焦距小得多，球差可以不计。
    const near = (a: number, b: number) => Math.abs(a - b) <= 0.02 * Math.abs(b);
    const street = [500, -500];
    const full = street.map((y) => imageBy(5000, y, -60, -2, 2));
    full.forEach((q, i) => check(near(q[1], (-street[i] * 30) / 5000), 'p2：整面镜子成倒立的像，像高 fy/s'));
    const upper = street.map((y) => imageBy(5000, y, -60, 0.5, 2)); // 下半边遮住
    const optA = !upper.every((q, i) => near(q[1], full[i][1]) && near(q[0], full[i][0]));
    const wide = street.map((y) => imageBy(5000, y, -60, -4, 4)); // 直径两倍
    const optB = near(wide[0][1], 2 * full[0][1]);
    check(near(wide[0][1], full[0][1]), 'p2 B：像高不变');
    const piece = street.map((y) => imageBy(5000, y, -60, 1.5, 2)); // 一小块碎片
    const optC = piece.every((q, i) => near(q[1], full[i][1]) && near(q[0], full[i][0]));
    const optD = mirrorImage(1000, -60) > mirrorImage(5000, -60);
    agree(mirrorImage(1000, -60), 1 / (1 / 30 - 1 / 1000), 'p2 D：像距', 1e-3);
    const curved = imageBy(5000, 500, -30, -1, 1);
    const optE = Math.abs(curved[1]) > Math.abs(full[0][1]);
    check(near(curved[1], full[0][1] / 2), 'p2 E：焦距减半，像高减半');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const f3 = 1 / (1 / 15 - 1 / 30);
    const R3 = 2 * f3;
    const RTrace = bisect((R) => mirrorImage(15, -R) + 30, 31, 200);
    agree(RTrace, R3, 'p3 半径', 1e-7);
    const [, y3] = mirrorImagePoint(15, 1e-4, -R3);
    agree(y3 / 1e-4, 2, 'p3 放大率 +2', 1e-6);
    const p3 = R3;

    // p4（长度用 mm，答案用 m）
    const m4 = (80 * 11.7) / 468 / 1700;
    const s4 = 3.9 * (1 / m4 - 1);
    const sTrace = bisect((s) => paraxialLimit((h) => imageBy(s, 1, 7.8, -h, h)[1], 0.02) - m4, 1000, 10000);
    const p4 = agree(sTrace, s4, 'p4 物距', 1e-6) / 1000;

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
