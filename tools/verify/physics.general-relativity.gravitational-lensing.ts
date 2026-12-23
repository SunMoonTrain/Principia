// 独立验算 physics.general-relativity.gravitational-lensing 的 p1–p4（简单题、中等题）。
// 不套讲解里的两个像、总放大率的式子：偏折由横着的引力沿路数值积分得来，透镜映射写成天上的平面到平面，
// 像用二分法找，放大率由「一小块像映到多大一块源」的有限差分面积比得来。
// 单独运行：npx tsx tools/verify/physics.general-relativity.gravitational-lensing.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type P = [number, number];

/** 偏折角 (2/c²)∫g⊥dl：m = GM/c²，离中心 b。令 x = b·tan a，把整条路换到有限区间，辛普森 */
function bending(m: number, b: number): number {
  const n = 2000;
  const f = (a: number) => {
    const x = b * Math.tan(a);
    return ((m * b) / (x * x + b * b) ** 1.5) * (b / Math.cos(a) ** 2);
  };
  const lo = -Math.PI / 2 + 1e-9;
  const h = -2 * lo / n;
  let s = f(lo) + f(-lo);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(lo + i * h);
  return (2 * s * h) / 3;
}

/** 天上的方向（弧度）映到源的真方向。三个距离都是普通的距离，平直空间里两段直线 */
function lensMap([x, y]: P, m: number, dl: number, ds: number): P {
  const th = Math.hypot(x, y);
  // 高度：源平面上看到的高度扣掉折角乘后一段路
  const k = 1 - ((ds - dl) * bending(m, dl * th)) / (ds * th);
  return [x * k, y * k];
}

/** 环的角半径：正背后的源（真方向为零）的像 */
const ring = (m: number, dl: number, ds: number, lo: number, hi: number) =>
  bisect((t) => lensMap([t, 0], m, dl, ds)[0], lo, hi);

// 以环的角半径为单位的映射：取 m、距离使环是 1e-6 弧度，再换单位
const M0 = 1;
const DL0 = 2e12;
const DS0 = 4e12;
const E0 = ring(M0, DL0, DS0, 1e-8, 1e-4);
const unit = ([x, y]: P): P => {
  const q = lensMap([x * E0, y * E0], M0, DL0, DS0);
  return [q[0] / E0, q[1] / E0];
};

/** 以环为单位，源在 (u, 0) 时的两个像 */
function images(u: number): [number, number] {
  const f = (t: number) => unit([t, 0])[0] - u;
  return [bisect(f, 1e-6, u + 2), bisect(f, -2, -1e-6)];
}

/** 一个像的放大率：像平面一小块的面积除以映过去的面积（四点差分） */
function brighten(t: number): number {
  const h = 1e-5 * Math.abs(t);
  const a = unit([t + h, 0]);
  const b = unit([t - h, 0]);
  const c = unit([t, h]);
  const d = unit([t, -h]);
  const area = (a[0] - b[0]) * (c[1] - d[1]) - (a[1] - b[1]) * (c[0] - d[0]);
  return Math.abs((4 * h * h) / area);
}

const total = (u: number) => images(u).reduce((s, t) => s + brighten(t), 0);

export const verification: Verification = {
  lesson: 'physics.general-relativity.gravitational-lensing',
  notes: {
    p1: '以环的角半径为单位数值找环外的像，减去真方向。',
    p2:
      'A 源在 10 倍处，找到两个像，各用面积比求亮度。B 源、透镜不动，人退到两倍、五倍、二十倍远，各求一次环。' +
      'C 照题干，人和源都离透镜极远，透镜在那两处的引力不计，透镜又静止，所以频率和没有透镜时一样，后半句错。' +
      'D 源在 0.1、0.5、1 倍处比两个像的亮度。E 四倍的质量、四倍的距离，环和原来比。',
    p3: '由总亮度的数值曲线倒求最近时的偏离和亮度等于 3/√5 时的偏离，再由勾股定理求走过的路。',
    p4: '在两侧各 5.2、1.0 处同时满足透镜映射，二分找环；真方向由映射给出；亮度比由面积比给出。',
  },
  compute() {
    agree(bending(1, 1e6), 4e-6, '横着的引力积分给出 4m/b', 1e-6);
    agree(images(1)[0] * images(1)[1], -1, '两个像的乘积', 1e-6);

    // p1
    const u1 = 103 / 31.5;
    const p1 = (images(u1)[0] - u1) * 31.5;

    // p2
    const [far, near] = images(10);
    const optA = near < 0 && near > -1 && brighten(near) / brighten(far) < 1e-3;
    const back = [1, 2, 5, 20].map((k) => ring(1, k * 1e12, k * 1e12 + 1e12, 1e-9, 1e-3));
    const optB = back.every((t) => Math.abs(t / back[0] - 1) < 1e-3);
    check(total(0.5) > 1, 'p2 C 的前半句：确实变亮');
    const optC = false;
    const optD = [0.1, 0.5, 1].every((u) => {
      const [a, b] = images(u).map(brighten);
      return Math.abs(a / b - 1) < 1e-3;
    });
    const optE = [[1e12, 2e12], [1e12, 7e12], [5e12, 6e12]].every(
      ([dl, ds]) => Math.abs(ring(4, 4 * dl, 4 * ds, 1e-9, 1e-3) / ring(1, dl, ds, 1e-9, 1e-3) - 1) < 1e-6,
    );
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：亮度随偏离单调降
    const at = (mu: number) => bisect((u) => total(u) - mu, 0.05, 5);
    const u0 = at(3);
    const ue = at(3 / Math.sqrt(5));
    const p3 = 60 / (2 * Math.sqrt(ue * ue - u0 * u0));

    // p4：环 e 使两侧的像指同一个真方向。x 处的映射以环为单位再换回角秒
    const src = (x: number, e: number) => unit([x / e, 0])[0] * e;
    const e4 = bisect((e) => src(5.2, e) - src(-1, e), 1, 5);
    const ratio = brighten(5.2 / e4) / brighten(-1 / e4);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [e4, src(5.2, e4), ratio] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
