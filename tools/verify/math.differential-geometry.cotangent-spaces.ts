// 独立验算 math.differential-geometry.cotangent-spaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.cotangent-spaces.ts
//
// p1 不写偏导数：让孩子照题面的势头长一小段，直接对体重指数求差商。
// p2 不靠辨认：每条规则写成「分量 → 数」，在一批切向量上逐条试相加、数乘。
//    B 用极坐标里的曲线：找出系数 a、b，使 r、θ 以 a、b 变化时，x、y 的变化率正好是 v。
// p3 不写微分：车真的走一小段（按比例缩短的位移），用经纬度算气压差，再按一阶放大。
// p4 不写链式法则：把滑杆的值换回 R、G、B，亮度对每根滑杆求差商。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 在 0 处的中心差商，两个步长做一次外推。 */
function rate(g: (t: number) => number, h = 1e-3): number {
  const d = (s: number) => (g(s) - g(-s)) / (2 * s);
  return (4 * d(h / 2) - d(h)) / 3;
}

const round = (x: number, d = 7) => Math.round(x * 10 ** d) / 10 ** d;

type V = [number, number];

export const verification: Verification = {
  lesson: 'math.differential-geometry.cotangent-spaces',
  notes: {
    p1: 'm = 25+2.5t，h = 1.25+0.05t，对 m/h² 求差商；换成弯的长法（加 t² 项）结果不变。',
    p2:
      '在 9×9 个切向量、5 个倍数上试 ω(cv+w) = cω(v)+ω(w)。A 在 v、−v 上就不行；D 在 (1,0)+(0,1) 上不行。'
      + 'B、C、E 全部通过。B 的系数由极坐标曲线的变化率反解，不用 ∂r 的公式。'
      + 'E 的 v(xy)、v(x) 都沿 p+tv 求差商，再照题面相减。',
    p3: '气压在车附近按题面写成经纬度的一次式。一度经度的长度是 111.19·cos50° 千米。未舍入 −5.4964。',
    p4: '(s,r,g) = (0.8, 0.125, 0.5)，R = sr，G = sg，B = s−R−G。未舍入 0.41125、0.11232、0.5144。',
  },
  compute() {
    // ---- p1 ----
    const bmi = (bend: number) => rate((t) => (25 + 2.5 * t + bend * t * t) / (1.25 + 0.05 * t - bend * t * t) ** 2);
    const p1 = bmi(0);
    if (Math.abs(bmi(0.3) - p1) > 1e-6) throw new Error('p1：结果依赖长法的弯曲');

    // ---- p2 ----
    const p: V = [3, 4];
    const polarCoeff = (v: V): number => {
      const r0 = Math.hypot(...p);
      const th0 = Math.atan2(p[1], p[0]);
      // 只让 r 变、只让 θ 变，各得到一支箭；解 a·箭1 + b·箭2 = v
      const er = [0, 1].map((k) => rate((t) => (r0 + t) * (k ? Math.sin(th0) : Math.cos(th0))));
      const et = [0, 1].map((k) => rate((t) => r0 * (k ? Math.sin(th0 + t) : Math.cos(th0 + t))));
      const det = er[0] * et[1] - er[1] * et[0];
      return (v[0] * et[1] - v[1] * et[0]) / det;
    };
    const rules: ((v: V) => number)[] = [
      (v) => Math.hypot(v[0], v[1]),
      polarCoeff,
      (v) => rate((t) => Math.log(p[0] + v[0] * t)),
      (v) => Math.max(v[0], v[1]),
      // v(xy)、v(x) 都是沿 p+tv 走时的变化率，照题面原样相减，不先化简
      (v) =>
        rate((t) => (p[0] + v[0] * t) * (p[1] + v[1] * t)) - 4 * rate((t) => p[0] + v[0] * t),
    ];
    const vs: V[] = [];
    for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) vs.push([i / 2, j / 2]);
    const p2 = rules.flatMap((w, i) => {
      for (const v of vs)
        for (const u of vs)
          for (const c of [-2, -1, 0, 0.5, 3]) {
            const lhs = w([c * v[0] + u[0], c * v[1] + u[1]]);
            if (Math.abs(lhs - c * w(v) - w(u)) > 1e-6) return [];
          }
      return [i + 1];
    });

    // ---- p3 ----
    const kmPerDeg = 111.19;
    const lat0 = 50;
    const pressure = (lon: number, lat: number) => 1000 - 2 * lon - 3 * (lat - lat0);
    const p3 = rate((t) => {
      const north = 100 * t;
      const east = 100 * t;
      return pressure(east / (kmPerDeg * Math.cos((lat0 * Math.PI) / 180)), lat0 + north / kmPerDeg);
    });

    // ---- p4 ----
    const [R0, G0, B0] = [0.1, 0.4, 0.3];
    const s0 = R0 + G0 + B0;
    const knobs = [s0, R0 / s0, G0 / s0];
    const lum = ([s, r, g]: number[]) => {
      const R = s * r;
      const G = s * g;
      const B = s - R - G;
      return 0.2126 * R + 0.7152 * G + 0.0722 * B;
    };
    const p4 = knobs.map((_k, i) => round(rate((t) => lum(knobs.map((k, j) => (j === i ? k + t : k))))));

    return {
      p1: { type: 'number', value: round(p1) },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: round(p3, 6) },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
