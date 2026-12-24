// 独立验算 physics.optics.fourier-optics 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（积化和差求空间频率、巴比涅原理、平移的相位因子、单元乘排列）；
// 二是不用变换的性质：把孔径函数在很细的格点上取值，各点的次波按 t(x)·e^{ikx sinθ} 直接相加，在 sinθ 上扫描、黄金分割找峰。
// 选择题用具体例子逐条核对。难题 p5 的数也顺带核一遍。
// 单独运行：npx tsx tools/verify/physics.optics.fourier-optics.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, check, chosen, deg } from './physics.optics._op.ts';

type Aperture = (x: number) => [number, number]; // 复数透过率 t(x)
/** 宽为 W（−W/2 到 W/2）的孔径，按每段 dx 取中点，次波直接相加，返回 sinθ = s 方向的光强。 */
function farIntensity(t: Aperture, W: number, dx: number, lambda: number, s: number): number {
  const k = (2 * Math.PI) / lambda;
  const n = Math.round(W / dx);
  let re = 0;
  let im = 0;
  for (let j = 0; j < n; j++) {
    const x = -W / 2 + (j + 0.5) * dx;
    const [tr, ti] = t(x);
    const c = Math.cos(k * x * s);
    const sn = Math.sin(k * x * s);
    re += tr * c - ti * sn;
    im += tr * sn + ti * c;
  }
  return (re * dx) ** 2 + (im * dx) ** 2;
}
/** N 条宽 a、间距 d 的缝（可以各带一个相位），中心对称排开。 */
const grating = (N: number, d: number, a: number, phase: (j: number) => number = () => 0): Aperture => (x) => {
  const j = Math.round(x / d + (N - 1) / 2);
  if (j < 0 || j >= N) return [0, 0];
  const xc = (j - (N - 1) / 2) * d;
  if (Math.abs(x - xc) > a / 2) return [0, 0];
  return [Math.cos(phase(j)), Math.sin(phase(j))];
};

export const verification: Verification = {
  lesson: 'physics.optics.fourier-optics',
  notes: {
    p1: '两个余弦相乘，sinθ = 0.60/0.40 − 0.60/0.48 = 0.25；和直接相加核对：宽 400 μm、带平滑窗的两片透过率之积，0 < sinθ < 1 里只有一个亮峰，再黄金分割；单用一片时整个范围里没有峰。',
    p2: '逐条用例子：把细杆铺成二维格点，次波直接相加（巴比涅原理，只看旁边的方向），在固定的偏角上绕一圈数亮峰。A 弯杆在绕一圈上的平均光强和直杆相差不到两成（错）；B 杆宽减半，近处光强 1/4，第一个暗处远一倍（对）；C 十字拆掉一根仍是 4 个（错）；D 三根杆的峰离最近的杆都有 30°（错）；E 三根互成 120° 的杆 6 个峰，十字 4 个（对）。',
    p3: '1 + e^{−2πims/P} 在 m = 4 为零，0.5 nm ≤ s ≤ P/2 里只有 3P/8；和直接相加核对：每条链一个周期里随手取 5 个强弱不同的散射点、共 40 个周期，两条链相差 s，在 0.5 到 1.7 nm 里找第 4 级最暗处；s = P/8 = 0.425 nm 也让第 4 级消失，被题设排除；s = 3P/8 时第 1、2、3、5 级都不为零。',
    p4: '相位交替的两组缝合成周期 2d、零级和原来各级相消，最近的亮纹 sinθ = λ/(2d)；和直接相加核对：缝的相位交替为 0、π（缝宽取 d/2 和 d/4 两种），40 条缝从正前方往外扫到第一个亮峰，再用 2000 条缝在它附近定位置。',
  },
  compute() {
    // p1（度），长度以 μm 为单位
    const d1a = 0.4;
    const d1b = 0.48;
    const lam1 = 0.6;
    const W1 = 400;
    // 平滑的 cos² 窗压掉有限宽度的旁瓣
    const film = (ds: number[]): Aperture => (x) => [
      ds.reduce((v, d) => v * 0.5 * (1 + Math.cos((2 * Math.PI * x) / d)), 1) * Math.cos((Math.PI * x) / W1) ** 2,
      0,
    ];
    const w1 = lam1 / W1;
    /** 0.02 < sinθ < 1 里最亮处的 [sinθ, 光强 / 正前方光强]。 */
    const brightest = (t: Aperture): [number, number] => {
      const i0 = farIntensity(t, W1, 0.05, lam1, 0);
      let best: [number, number] = [0, -1];
      for (let s = 0.02; s < 1; s += w1 / 3) {
        const v = farIntensity(t, W1, 0.05, lam1, s) / i0;
        if (v > best[1]) best = [s, v];
      }
      return best;
    };
    check(brightest(film([d1a]))[1] < 1e-6 && brightest(film([d1b]))[1] < 1e-6, 'p1 单用一片，旁边没有光');
    const both = film([d1a, d1b]);
    const [sBest, vBest] = brightest(both);
    check(vBest > 1e-3, 'p1 叠起来有光');
    const i0both = farIntensity(both, W1, 0.05, lam1, 0);
    for (let s = 0.02; s < 1; s += w1 / 3) {
      if (Math.abs(s - sBest) > 5 * w1) check(farIntensity(both, W1, 0.05, lam1, s) < 1e-5 * i0both, 'p1 只有这一束');
    }
    const sPeak = argmax((s) => farIntensity(both, W1, 0.05, lam1, s), sBest - w1 / 2, sBest + w1 / 2);
    const formula1 = Math.asin(lam1 * (1 / d1a - 1 / d1b)) / deg;
    const p1 = agree(Math.asin(sPeak) / deg, formula1, 'p1 衍射光的偏角', 1e-6);

    // p2：杆从半径 0.15 伸到 1（镜筒半径取 1），宽 w；bend 是弯杆两头方向之差（弧度）
    type Pt = [number, number, number];
    const rod = (angle: number, w: number, bend = 0): Pt[] => {
      const out: Pt[] = [];
      const nr = 340;
      const nw = 6;
      const L = 0.85;
      const dl = L / nr;
      let x = 0.15 * Math.cos(angle);
      let y = 0.15 * Math.sin(angle);
      for (let i = 0; i < nr; i++) {
        const a = angle + bend * ((i + 0.5) / nr - 0.5);
        x += (dl / 2) * Math.cos(a);
        y += (dl / 2) * Math.sin(a);
        for (let j = 0; j < nw; j++) {
          const h = ((j + 0.5) / nw - 0.5) * w;
          out.push([x - h * Math.sin(a), y + h * Math.cos(a), (dl * w) / nw]);
        }
        x += (dl / 2) * Math.cos(a);
        y += (dl / 2) * Math.sin(a);
      }
      return out;
    };
    const rods = (angles: number[], w: number, bend = 0) => angles.flatMap((a) => rod(a * deg, w, bend));
    const at = (pts: Pt[], q: number, phi: number) => {
      let re = 0;
      let im = 0;
      const qx = q * Math.cos(phi);
      const qy = q * Math.sin(phi);
      for (const [x, y, s] of pts) {
        re += s * Math.cos(qx * x + qy * y);
        im += s * Math.sin(qx * x + qy * y);
      }
      return re * re + im * im;
    };
    /** 在 |q| 固定的圆上找亮峰（高过最高峰的 15%，相隔 15° 以上算两个），返回方向（度）。 */
    const spikes = (pts: Pt[], q = 150): number[] => {
      const v = Array.from({ length: 1440 }, (_, i) => at(pts, q, (i / 4) * deg));
      const top = Math.max(...v);
      const peaks: number[] = [];
      for (let i = 0; i < v.length; i++) {
        const win = Array.from({ length: 121 }, (_, k) => v[(i + k - 60 + 1440) % 1440]);
        if (v[i] > 0.15 * top && v[i] === Math.max(...win)) peaks.push(i / 4);
      }
      return peaks;
    };
    const cross = [0, 90, 180, 270];
    const three = [0, 120, 240];
    const w2 = 0.01;
    check(spikes(rods(cross, w2)).length === 4, 'p2 十字四道');
    const ringMean = (pts: Pt[]) => {
      let s = 0;
      for (let i = 0; i < 1440; i++) s += at(pts, 150, (i / 4) * deg);
      return s / 1440;
    };
    const bent = ringMean(rods(three, w2, Math.PI / 3)) / ringMean(rods(three, w2));
    check(Math.abs(bent - 1) < 0.2, 'p2 A 弯杆的衍射光总量差不多：' + bent);
    const optA = bent < 0.1;
    const pk3 = spikes(rods(three, w2));
    // B：垂直于一根杆的方向上，近处光强之比和第一个暗处
    const firstDark = (w: number) => {
      const pts = rods([0], w);
      const amp = (q: number) => at(pts, q, Math.PI / 2);
      let q = 10;
      while (!(amp(q) < amp(q + 1) && amp(q) < 1e-3 * amp(0.001))) q += 1;
      return q;
    };
    const near = at(rods([0], w2 / 2), 20, Math.PI / 2) / at(rods([0], w2), 20, Math.PI / 2);
    const optB = Math.abs(near - 0.25) < 0.01 && Math.abs(firstDark(w2 / 2) / firstDark(w2) - 2) < 0.02;
    const pkC = spikes(rods([0, 90, 180], w2));
    check(pkC.length === 4, 'p2 拆掉一根还是四道');
    const optC = pkC.length === 3;
    const optD = pk3.some((a) => three.some((b) => Math.abs(((a - b + 540) % 360) - 180) < 5));
    const optE = pk3.length === 6;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（nm）
    const P = 3.4;
    const candidates = [1, 3, 5, 7].map((k) => (k * P) / 8).filter((s) => s >= 0.5 && s <= P / 2);
    check(candidates.length === 1, 'p3 只有一个解');
    const cell: [number, number][] = [
      [0, 1],
      [0.41, 0.6],
      [1.13, 0.9],
      [1.9, 0.3],
      [2.77, 0.7],
    ];
    const order = (m: number, s: number | null) => {
      let re = 0;
      let im = 0;
      const q = (2 * Math.PI * m) / P;
      for (const off of s === null ? [0] : [0, s])
        for (let j = 0; j < 40; j++)
          for (const [z, f] of cell) {
            re += f * Math.cos(q * (z + j * P + off));
            im += f * Math.sin(q * (z + j * P + off));
          }
      return re * re + im * im;
    };
    check(order(4, null) > 1, 'p3 单独一条链第 4 级不缺');
    check(order(4, P / 8) < 1e-12 * order(4, null), 'p3 s = P/8 也让第 4 级消失，由题设的 0.5 nm 排除');
    let s3 = 0.5;
    for (let s = 0.5; s <= P / 2; s += 0.005) if (order(4, s) < order(4, s3)) s3 = s;
    const p3 = agree(argmax((s) => -order(4, s), s3 - 0.01, s3 + 0.01), candidates[0], 'p3 错开的距离', 1e-6);
    check([1, 2, 3, 5].every((m) => order(m, p3) > 0.1 * order(m, null)), 'p3 第 1、2、3、5 级都有光');

    // p4（度）
    const d4 = 2.0e-6;
    const lam4 = 600e-9;
    const formula4 = Math.asin(lam4 / (2 * d4)) / deg;
    // 先用 40 条缝从正前方往外扫，找到第一个亮峰（亮过最亮处的一半）；单缝包络的斜率会把有限光栅的峰挤偏，
    // 偏移 ∝ 1/条数²，再用 2000 条缝在这个峰的附近细扫、黄金分割定位置。
    const firstPeak = (a: number) => {
      const coarse = grating(40, d4, a, (j) => (j % 2) * Math.PI);
      const Ic = (s: number) => farIntensity(coarse, 41 * d4, d4 / 40, lam4, s);
      const wc = lam4 / (40 * d4);
      let top = 0;
      for (let s = 0; s < 0.5; s += wc / 8) top = Math.max(top, Ic(s));
      let sc = NaN;
      for (let s = wc / 8; s < 0.5; s += wc / 8) {
        const v = Ic(s);
        if (v > 0.5 * top && v >= Ic(s - wc / 8) && v >= Ic(s + wc / 8)) {
          sc = s;
          break;
        }
      }
      const fine = grating(2000, d4, a, (j) => (j % 2) * Math.PI);
      // 格点取 d/24：缝边界正好落在两个格点之间，不和格点重合（重合时舍入会让各条缝宽窄不一）
      const If = (s: number) => farIntensity(fine, 2001 * d4, d4 / 24, lam4, s);
      const wf = lam4 / (2000 * d4);
      let sBest = sc;
      let vBest = -1;
      for (let s = sc - wc; s <= sc + wc; s += wf / 8) {
        const v = If(s);
        if (v > vBest) {
          vBest = v;
          sBest = s;
        }
      }
      return Math.asin(argmax(If, sBest - wf / 4, sBest + wf / 4)) / deg;
    };
    const a1 = firstPeak(d4 / 2);
    const a2 = firstPeak(d4 / 4);
    check(Math.abs(a1 - a2) < 1e-6 * a1, 'p4 和缝宽无关');
    const p4 = agree(a1, formula4, 'p4 最近的亮纹', 1e-6);

    // p5（难题，不判分）：三角形的口和全敞的口，直接相加核对解答里的数
    {
      const W = 1000;
      const open: Aperture = () => [1, 0];
      const tri: Aperture = (x) => [1 - (2 * Math.abs(x)) / W, 0];
      const rel = (t: Aperture, m: number) => farIntensity(t, W, 0.05, 1, m / W) / farIntensity(t, W, 0.05, 1, 0);
      check(Math.abs(rel(open, 6.5) / 1e-4 - 24.0) < 0.1, 'p5 全敞约 24 倍');
      check(Math.abs(rel(tri, 6.5) / 1e-4 - 0.23) < 0.005, 'p5 蒙膜约 0.23 倍');
      check(rel(open, 1) < 1e-9 && Math.abs(rel(tri, 1) - (2 / Math.PI) ** 4) < 1e-5, 'p5 第一条暗纹处');
      check([3, 5, 7].every((m) => rel(open, m) < 1e-9), 'p5 全敞的暗纹处');
      check(Math.abs(rel(tri, 3) / 1e-4 - 20.3) < 0.1 && Math.abs(rel(tri, 5) / 1e-4 - 2.63) < 0.01 && rel(tri, 7) < 1e-4, 'p5 蒙膜在 3π、5π、7π 处');
    }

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
