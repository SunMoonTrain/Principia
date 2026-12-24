// 独立验算 physics.electromagnetism.electric-dipole 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里偶极子的近似式（φ = kp cosθ/r²、E 的两个分量、U = −p·E）；
// 二是用两个点电荷 ±q（间距取场点距离的 10⁻⁵，q = p/d）直接按库仑定律算，做功按两个电荷各自的位移算。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.electric-dipole.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { K8988, add, agree, bisect, check, chosen, cross, dot, fieldAt, norm, potentialAt, scale, type Charge, type V3 } from './physics.electromagnetism._es.ts';

/** 中心在原点、电偶极矩为 p（沿单位矢量 u）的一对点电荷，间距 d。 */
function pair(p: number, u: V3, d: number, center: V3 = [0, 0, 0]): Charge[] {
  const q = p / d;
  return [
    { q, r: add(center, scale(d / 2, u)) },
    { q: -q, r: add(center, scale(-d / 2, u)) },
  ];
}

/** 匀强电场 E 里一对电荷 ±q（间距 d）的电偶极矩从和 E 成 th1 转到 th2，电场力对两个电荷做的功（按各自的位移算）。 */
function fieldWork(q: number, d: number, E: V3, th1: number, th2: number): number {
  const pos = (th: number): V3 => [(d / 2) * Math.cos(th), (d / 2) * Math.sin(th), 0];
  const dr = [pos(th2)[0] - pos(th1)[0], pos(th2)[1] - pos(th1)[1], 0] as V3;
  // +q 位移 dr，−q 位移 −dr；匀强电场里功和路径无关
  return q * dot(E, dr) + -q * dot(E, scale(-1, dr));
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.electric-dipole',
  notes: {
    p1: '用 ±q 一对点电荷（间距 d = 2×10⁻¹⁴ m，q = p/d）按点电荷公式算 2.0 nm、60° 处的电势；和 kp cosθ/r² 核对。',
    p2: 'A：E 沿 x，p 和 E 成 0° 到 180° 每隔 1° 算 |p×E|，最大值在 90°；B：一对点电荷（d 取 r 的 10⁻⁵）在 r 和 2r 处的电势之比 1/4；C：电场之比是 1/8（反例）；D：p 从和 E 同向转到垂直，电场力对两个电荷做的功按位移算是 −pE；E：+2q 和 −q 相距 d，在 10⁴d 外的电场和 q 的点电荷场相比只差 10⁻⁴ 量级，主要是点电荷的场（反例）。',
    p3: '三个电极放在离中心 1 m 的等边三角形顶点上，中心放一对相距 10⁻⁵ m 的点电荷，方向从 −90° 扫到 90°，找出（左脚 − 右手）和（左手 − 右手）电势差之比等于 1.00/0.60 的角（二分法）；和 arctan[(2×1.00/0.60 − 1)/√3] 核对，并核对这时左脚比左手高 0.40 mV。',
    p4: '每个氯换成一对点电荷（−q 在 1.2、+q 在 0.8，朝着六边形的中心），由定义 Σqr 直接求总的电偶极矩；和 2m·cos(θ/2) 核对。六个位置里取两个的 15 种取法全部算一遍，长度只有三种，按大小认出甲（挨着）、乙（隔一个碳）、丙（正对着）。A：甲不是正对着；B：丙在一个氯外侧近处的电场不是零；C：甲、乙长度不同，分得清；D：在乙上换第三个氯，四个位置逐个试，正好一个使总和为零；E：拿掉乙的一个氯，长度不变。',
  },
  compute() {
    const k = K8988;
    // p1
    const p = 1.0e-29;
    const r1 = 2.0e-9;
    const th = Math.PI / 3;
    const pt: V3 = [r1 * Math.sin(th), 0, r1 * Math.cos(th)];
    const exact1 = potentialAt(pair(p, [0, 0, 1], r1 * 1e-5), pt, k);
    const p1 = agree(exact1, (k * p * Math.cos(th)) / (r1 * r1), 'p1', 1e-8);

    // p2
    const E: V3 = [1, 0, 0];
    const torques = Array.from({ length: 181 }, (_, deg) => norm(cross([Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180), 0], E)));
    const A2 = torques.indexOf(Math.max(...torques)) === 90;
    const dir: V3 = [Math.sin(0.7), 0, Math.cos(0.7)];
    const at = (r: number): V3 => scale(r, dir);
    const dip = pair(1, [0, 0, 1], 1e-5);
    const B2 = Math.abs(potentialAt(dip, at(2), k) / potentialAt(dip, at(1), k) - 0.25) < 1e-6;
    const C2 = Math.abs(norm(fieldAt(dip, at(2), k)) / norm(fieldAt(dip, at(1), k)) - 0.25) < 1e-6;
    check(Math.abs(norm(fieldAt(dip, at(2), k)) / norm(fieldAt(dip, at(1), k)) - 0.125) < 1e-6, 'p2 C：电场之比是 1/8');
    const W = fieldWork(1, 1, [1, 0, 0], 0, Math.PI / 2);
    const D2 = W < 0 && Math.abs(W + 1) < 1e-12;
    const mixed: Charge[] = [
      { q: 2, r: [0, 0, 0.5] },
      { q: -1, r: [0, 0, -0.5] },
    ];
    const far: V3 = scale(1e4, dir);
    const ratio = norm(fieldAt(mixed, far, k)) / ((k * 1) / 1e8);
    check(Math.abs(ratio - 1) < 1e-3, 'p2 E：远处主要是净电荷的点电荷场');
    const E2 = Math.abs(ratio - 1) > 0.5;
    const p2 = chosen([A2, B2, C2, D2, E2]);

    // p3：x 指向左手那一侧，y 朝上，α 是往下偏的角
    const LA: V3 = [Math.sqrt(3) / 2, 0.5, 0];
    const RA: V3 = [-Math.sqrt(3) / 2, 0.5, 0];
    const LL: V3 = [0, -1, 0];
    const leads = (a: number) => {
      const heart = pair(1, [Math.cos(a), -Math.sin(a), 0], 1e-5);
      const [l, r, f] = [LA, RA, LL].map((x) => potentialAt(heart, x, k));
      return { I: l - r, II: f - r, III: f - l };
    };
    const a3 = bisect((a) => leads(a).II - (1.0 / 0.6) * leads(a).I, 0, 1.5);
    check(leads(a3).I > 0, 'p3：左手比右手高');
    check(Math.abs((leads(a3).III / leads(a3).I) * 0.6 - 0.4) < 1e-6, 'p3：左脚比左手高 0.40 mV');
    const p3 = agree((a3 * 180) / Math.PI, (Math.atan((2 * (1.0 / 0.6) - 1) / Math.sqrt(3)) * 180) / Math.PI, 'p3', 1e-7);

    // p4：六边形的六个位置编号 0–5，氯在哪几个位置就放哪几对点电荷（每对的电偶极矩长 0.4）
    const m4 = 0.4;
    const site = (n: number): V3 => [Math.cos((n * Math.PI) / 3), Math.sin((n * Math.PI) / 3), 0];
    const molecule = (sites: number[]): Charge[] =>
      sites.flatMap((n) => [
        { q: -1, r: scale(1.2, site(n)) },
        { q: 1, r: scale(0.8, site(n)) },
      ]);
    const moment = (sites: number[]) => norm(molecule(sites).reduce<V3>((s, c) => add(s, scale(c.q, c.r)), [0, 0, 0])) / m4;
    const gapOf = (i: number, j: number) => Math.min((j - i + 6) % 6, (i - j + 6) % 6);
    const byGap = new Map<number, number>();
    for (let i = 0; i < 6; i++)
      for (let j = i + 1; j < 6; j++) {
        const gap = gapOf(i, j);
        const len = moment([i, j]);
        check(Math.abs(len - 2 * Math.cos((gap * Math.PI) / 6)) < 1e-12, 'p4：两支箭头加起来是 2m·cos(θ/2)');
        byGap.set(gap, len);
      }
    // 按电偶极矩从大到小排：甲、乙、丙
    const [jia, yi, bing] = [...byGap.entries()].sort((a, b) => b[1] - a[1]).map(([gap]) => gap);
    check(bing === 3 && byGap.get(bing)! < 1e-12, 'p4：丙正对着，电偶极矩是零');
    const A4 = jia === 3;
    const B4 = norm(fieldAt(molecule([0, bing]), [2, 0, 0], 1)) < 1e-6;
    const C4 = Math.abs(byGap.get(jia)! - byGap.get(yi)!) < 1e-6;
    const third = [0, 1, 2, 3, 4, 5].filter((n) => n !== 0 && n !== yi).map((n) => moment([0, yi, n]));
    const D4 = third.filter((len) => len < 1e-12).length === 1;
    const E4 = Math.abs(moment([0]) - moment([0, yi])) < 1e-12;
    const p4 = chosen([A4, B4, C4, D4, E4]);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
