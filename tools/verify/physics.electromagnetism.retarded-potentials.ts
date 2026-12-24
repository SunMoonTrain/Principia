// 独立验算 physics.electromagnetism.retarded-potentials 的 p1–p4（简单题、中等题），顺带核对 p8 的数。
// 两套算法：一是直接用推迟时间 t − |r − r'|/c 的式子；
// 二是不用现成的式子：p1 让地球以匀速离开木星，对每一次露面的光追上地球的时刻二分，再逐次相减；
// p2 把两头说话、听话的时刻逐个排出来，让反应时间从 0 到 5 秒取遍，看两头的录音机各录到多长的空当；
// p3 放好塔、住家、大楼的坐标，对大楼的位置二分；p4 把圆弧切成折线求长，再逐对比较求最远的两点。
// p8 按环上各点的坐标算「超新星 → 环 → 地球」的路程，数值求最早、最晚到的时刻。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.retarded-potentials.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.electromagnetism._es.ts';

const C_GIVEN = 3.0e8;

const ONE_WAY = 1.28; // 地球到月亮，电波单程的秒数
type Place = 'earth' | 'moon';
const delay = (from: Place, to: Place) => (from === to ? 0 : ONE_WAY);

/** first 那头在 0 时刻说完，answerer 那头听完、过 think 秒开口。返回两头的录音机各录到多长的空当。 */
function gap(answerer: Place, first: Place, think: number): Record<Place, number> {
  const reply = delay(first, answerer) + think;
  const at = (rec: Place) => reply + delay(answerer, rec) - delay(first, rec);
  return { earth: at('earth'), moon: at('moon') };
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.retarded-potentials',
  notes: {
    p1: '每圈多用 vT/c，四十圈晚 40vT/c；和追及核对：木卫一每 42.5 小时露面一次，地球从 7×10¹¹ m 处以 30 km/s 离开，对光追上地球的时刻二分，取第 0、1、40 次看到的时刻相减（光走的这段时间里地球又远了一点，差万分之一）。',
    p2: '单程 1.28 s。反应时间 w 从 0 到 5 s 取遍，排出两头录到的空当：休斯敦接话，休斯敦录到 w，月亮上录到 w + 2.56；宇航员接话正好对调。A 两份一样长（错），B 休斯敦录到不足 0.5 s（对），C 月亮上录到不足 0.5 s（错），D 空当 3.0 s 时 w = 0.44 s（错），E 宇航员 1 s 内答话录不到（对）。',
    p3: '距离 = c·Δt/2，Δt = (1.2/48)·52 μs；和二分核对：塔在 −20 km，住家在原点，对大楼的坐标二分，使两条路的时间差等于 Δt。',
    p4: '弧长 0.75πD、直径 D 除以每拍走的路；和数值核对：把 270° 的弧切成折线求长，再在弧上逐对比较求最远的两点。',
  },
  compute() {
    // p1
    const T1 = 42.5 * 3600;
    const v1 = 3.0e4;
    const earthAt = (t: number) => 7e11 + v1 * t; // 木星在原点不动
    const seenAt = (k: number) => bisect((t) => C_GIVEN * (t - k * T1) - earthAt(t), k * T1, k * T1 + 1e5);
    const p1 = [
      agree(seenAt(1) - seenAt(0) - T1, (T1 * v1) / C_GIVEN, 'p1 一圈', 2e-4),
      agree((seenAt(40) - seenAt(0) - 40 * T1) / 60, (40 * T1 * v1) / C_GIVEN / 60, 'p1 四十圈', 2e-4),
    ];

    // p2
    const gapE = (think: number) => gap('earth', 'moon', think); // 宇航员说完、休斯敦接话
    const gapM = (think: number) => gap('moon', 'earth', think); // 休斯敦说完、宇航员接话
    const thinks = Array.from({ length: 501 }, (_, i) => i / 100); // 反应 0 到 5 秒
    for (const w of thinks) {
      check(Math.abs(gapE(w).earth - w) < 1e-9 && Math.abs(gapE(w).moon - w - 2 * ONE_WAY) < 1e-9, 'p2 休斯敦接话的空当');
      check(Math.abs(gapM(w).moon - w) < 1e-9 && Math.abs(gapM(w).earth - w - 2 * ONE_WAY) < 1e-9, 'p2 宇航员接话的空当');
    }
    const A = thinks.every((w) => Math.abs(gapE(w).earth - gapE(w).moon) < 1e-9);
    const B = thinks.some((w) => gapE(w).earth < 0.5);
    const C = thinks.some((w) => gapE(w).moon < 0.5);
    const thinkFor3 = bisect((w) => gapM(w).earth - 3.0, 0, 5);
    const D = Math.abs(thinkFor3 - 3.0) < 0.01;
    const E = !thinks.some((w) => gapM(w).earth <= 1.0);
    check(Math.abs(thinkFor3 - 0.44) < 1e-9, 'p2 宇航员想了 0.44 秒');
    const p2 = chosen([A, B, C, D, E]);

    // p3
    const dt = (1.2 / 48) * 52e-6;
    const tower = -20e3;
    const building = bisect((x) => (x - tower + x) / C_GIVEN - (0 - tower) / C_GIVEN - dt, 0, 1e5);
    const p3 = agree(building, (C_GIVEN * dt) / 2, 'p3', 1e-9);

    // p4
    const D4 = 1.44;
    const v = 2.0e8;
    const beat = 12.5e-9;
    const n = 2700; // 每 0.1° 一点，隔着圆心正相对的点正好在格点上
    const pts = Array.from({ length: n + 1 }, (_, i) => {
      const th = ((i / n) * 1.5 * Math.PI);
      return [(D4 / 2) * Math.cos(th), (D4 / 2) * Math.sin(th)] as const;
    });
    let arc = 0;
    for (let i = 0; i < n; i++) arc += Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    let far = 0;
    for (let i = 0; i <= n; i += 10) for (let j = i; j <= n; j += 10) far = Math.max(far, Math.hypot(pts[j][0] - pts[i][0], pts[j][1] - pts[i][1]));
    const p4 = [agree(arc / v / beat, (0.75 * Math.PI * D4) / v / beat, 'p4 拉直', 1e-6), agree(far / v / beat, D4 / v / beat, 'p4 弯着', 1e-9)];

    // p8（思考题，不进结果）：R = 248 光日、sin i = 165/248 时，环上各点的光晚到的天数
    const R8 = (83 + 413) / 2;
    const sini = (413 - 83) / (413 + 83);
    let tMin = Infinity;
    let tMax = -Infinity;
    for (let k = 0; k < 3600; k++) {
      const ph = (k / 3600) * 2 * Math.PI;
      const towards = R8 * Math.cos(ph) * sini; // 朝地球一侧的坐标，光日
      tMin = Math.min(tMin, R8 - towards);
      tMax = Math.max(tMax, R8 - towards);
    }
    check(Math.abs(tMin - 83) < 1e-9 && Math.abs(tMax - 413) < 1e-9, 'p8 最早 83 天、最晚 413 天');
    check(Math.abs((Math.asin(sini) * 180) / Math.PI - 41.7) < 0.05, 'p8 由天数得 41.7°');
    check(Math.abs((Math.acos(1.21 / 1.66) * 180) / Math.PI - 43.2) < 0.05, 'p8 由椭圆得 43.2°');
    const dist = R8 / (((1.66 / 2 / 3600) * Math.PI) / 180) / 365.25;
    check(Math.abs(dist / 1.687e5 - 1) < 2e-3, 'p8 距离约 1.7×10⁵ 光年');
    check(Math.abs((Math.PI * R8) / 330 - 2.36) < 0.005, 'p8 看上去约 2.4 倍光速');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
