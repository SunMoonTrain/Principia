// 独立验算 math.vector-calculus.stokes-theorem 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.stokes-theorem.ts
// p2–p4 不用斯托克斯公式：沿曲线切成折线直接累加。
// 边界的走向在一点上判断：法向量叉乘走向要指向曲面里面，不预设顺时针还是逆时针。p1、p4 各用两种办法算，对不上就报错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, dot, norm, polylineSum, richardson, type Vec } from './math.vector-calculus._vc.ts';

const work = (F: (p: Vec) => Vec, r: (t: number) => Vec, t0 = 0, t1 = 1): number =>
  richardson((n) => polylineSum(r, t0, t1, n, (p, d) => dot(F(p), d)), 2000);

const close = (name: string, a: number, b: number, tol: number): void => {
  if (!(Math.abs(a - b) <= tol)) throw new Error(`${name}：两种办法对不上，${a} 和 ${b}`);
};

/**
 * p1 甲：题面三段加起来为零，解出 x。
 * 乙：不用题面三段的数，从高斯 1839 年的原始表（纬度、东经、磁偏角偏西、磁倾角、总强度）重算。
 * 每段取两头沿路分量的平均，乘大圆弧长的度数；顺带核对题面的五个系数。
 */
function p1Paris(): number {
  const x = (3.01 - 1.38 - 0.17) / (2.37 + 0.46);

  const deg = Math.PI / 180;
  const dm = (d: number, m: number): number => (d + m / 60) * deg;
  type Station = { lat: number; lon: number; dec: number; inc: number; total: number };
  const G: Station = { lat: dm(51, 32), lon: dm(9, 58), dec: dm(18, 38), inc: dm(67, 56), total: 1.357 };
  const M: Station = { lat: dm(45, 28), lon: dm(9, 9), dec: dm(18, 33), inc: dm(63, 49), total: 1.294 };
  const P: Station = { lat: dm(48, 52), lon: dm(2, 21), dec: dm(22, 4), inc: dm(67, 24), total: 1.348 };
  const at = ({ lat, lon }: Station): Vec => [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
  const horizontal = (s: Station): number => s.total * Math.cos(s.inc);
  const needle = ({ lat, lon, dec }: Station): Vec => {
    const north: Vec = [-Math.sin(lat) * Math.cos(lon), -Math.sin(lat) * Math.sin(lon), Math.cos(lat)];
    const west: Vec = [Math.sin(lon), -Math.cos(lon), 0];
    return north.map((c, i) => c * Math.cos(dec) + west[i] * Math.sin(dec));
  };
  /** 从 a 走到 b 的一段：线积分 = ca·（a 处水平分量）+ cb·（b 处水平分量）。 */
  const leg = (a: Station, b: Station): [number, number] => {
    const c = dot(at(a), at(b));
    const arc = Math.acos(c);
    const ta = at(b).map((v, i) => (v - c * at(a)[i]) / Math.sin(arc));
    const tb = at(b).map((v, i) => (c * v - at(a)[i]) / Math.sin(arc));
    return [((arc / deg) * dot(ta, needle(a))) / 2, ((arc / deg) * dot(tb, needle(b))) / 2];
  };
  const [gm0, gm1] = leg(G, M);
  const [mp0, mp1] = leg(M, P);
  const [pg0, pg1] = leg(P, G);
  const first = gm0 * horizontal(G) + gm1 * horizontal(M);
  const second = mp0 * horizontal(M);
  const third = pg1 * horizontal(G);
  const printed: [string, number, number][] = [
    ['第一段', first, -3.01],
    ['第二段的常数', second, 1.38],
    ['第二段 x 的系数', mp1, 2.37],
    ['第三段的常数', third, 0.17],
    ['第三段 x 的系数', pg0, 0.46],
  ];
  for (const [name, value, shown] of printed) close(`p1 ${name}`, value, shown, 0.005);
  close('p1', x, -(first + second + third) / (mp1 + pg0), 1e-3);
  // 题面给的两地水平分量
  close('p1 哥廷根', horizontal(G), 0.51, 0.0005);
  close('p1 米兰', horizontal(M), 0.571, 0.0005);
  // 解答里说的：和实测只差千分之几，光取两座城市的平均就差远了
  if (Math.abs(x / horizontal(P) - 1) > 0.005) throw new Error('p1：和巴黎的实测差得太多');
  close('p1 两地平均', (horizontal(G) + horizontal(M)) / 2, 0.54, 0.0005);
  return x;
}

/** p4：中线是半径 2 的圆、宽 1 的莫比乌斯带，沿边缘走。甲：折线上累加 G·Δr。乙：逐步累加方位角的增量。 */
function p4Edge(): number {
  const strip = (u: number, v: number): Vec => [(2 + v * Math.cos(u / 2)) * Math.cos(u), (2 + v * Math.cos(u / 2)) * Math.sin(u), v * Math.sin(u / 2)];
  const edge = (u: number): Vec => strip(u, 0.5);
  const gap = (u: number): number => norm(edge(u).map((x, i) => x - edge(0)[i]));
  if (gap(2 * Math.PI) < 0.5) throw new Error('p4：绕一圈就回到了出发点');
  if (gap(4 * Math.PI) > 1e-9) throw new Error('p4：绕两圈没有回到出发点');
  const G = ([x, y]: Vec): Vec => [-y / (x * x + y * y), x / (x * x + y * y), 0];
  const a = work(G, edge, 0, 4 * Math.PI);
  let turned = 0;
  let last = 0;
  const n = 5000;
  for (let k = 1; k <= n; k++) {
    const [x, y] = edge((4 * Math.PI * k) / n);
    if (Math.hypot(x, y) < 1) throw new Error('p4：离 z 轴太近');
    const phi = Math.atan2(y, x);
    let d = phi - last;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    turned += d;
    last = phi;
  }
  close('p4', a, turned, 1e-6);
  return a;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.stokes-theorem',
  notes: {
    p1: '甲：题面三段之和为零，解出 x。乙：从高斯 1839 年的原始表重算，每段取两头沿路分量的平均乘弧长的度数，核对题面五个系数和 x。',
    p2: '上面那一圈 (cos t, sin t, 3) 切成折线累加；走向按「外法向 × 走向指向曲面里面（−z 方向）」在 (1, 0, 3) 处定。',
    p3: '沿三角形三条边切成折线直接累加 F·Δr。',
    p4: '中线半径 2、宽 1 的莫比乌斯带，先核对边缘绕两圈才闭合、不碰 z 轴。甲：沿边缘切成折线累加 G·Δr。乙：逐步累加方位角的增量。',
  },
  compute() {
    const p1 = p1Paris();

    // p2
    const F2 = ([x, y]: Vec): Vec => [-y, x, 0];
    const top = (t: number): Vec => [Math.cos(t), Math.sin(t), 3];
    const n0: Vec = [1, 0, 0]; // (1, 0, 3) 处的外法向
    const T0: Vec = [0, 1, 0]; // 参数 t 增大的走向
    const intoSurface: Vec = [0, 0, -1]; // 从上沿往曲面里面
    const sign = dot(cross(n0, T0), intoSurface) > 0 ? 1 : -1;
    const p2 = sign * work(F2, top, 0, 2 * Math.PI);

    // p3
    const F3 = ([x, y, z]: Vec): Vec => [z * z, x * x, y * y];
    const vs: Vec[] = [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ];
    const p3 = vs.reduce((s, a, i) => {
      const b = vs[(i + 1) % vs.length];
      return s + work(F3, (t) => a.map((ai, k) => ai + t * (b[k] - ai)));
    }, 0);

    const p4 = p4Edge();

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
