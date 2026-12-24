// 独立验算 physics.optics.prisms-dispersion 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（薄棱镜 δ ≈ (n − 1)A、最小偏向角 sin((A + δ)/2) = n·sin(A/2)、颜色分开的角度 (n_F − n_C)A）；
// 二是不用这些式子：用向量形式的折射定律逐面追光线。p1 二分调两个面的夹角，使 100 m 外正好挪开 10 cm；
// p3 列出六棱柱八个面的所有配对，对入射角做黄金分割搜索求最小偏向角，再用随机方向的三维光线核对没有更小的；
// p4 让光依次穿过贴在一起的两块棱镜的三个面，二分调第二块的顶角使 d 线照原方向射出，再量 F、C 两线的夹角，外推到顶角趋于零。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.prisms-dispersion.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, angleBetween, argmax, bisect, check, chosen, deg, dirOf, dot2, paraxialLimit, refract, type V2 } from './physics.optics._op.ts';

const C_LIGHT = 299792458;

type V3 = [number, number, number];
const dot3 = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
/** 三维的折射定律，normal 指向光射来的那一侧；背对界面或全反射时返回 null。 */
function refract3(d: V3, normal: V3, n1: number, n2: number): V3 | null {
  const ci = -dot3(d, normal);
  if (ci <= 0) return null;
  const eta = n1 / n2;
  const k = 1 - eta * eta * (1 - ci * ci);
  if (k < 0) return null;
  const m = eta * ci - Math.sqrt(k);
  return [eta * d[0] + m * normal[0], eta * d[1] + m * normal[1], eta * d[2] + m * normal[2]];
}

/** 顶角 A、顶点朝上、关于 y 轴对称的棱镜：入射面、出射面的外法线。 */
function faces(A: number): { n1: V2; n2: V2 } {
  return { n1: [-Math.cos(A / 2), Math.sin(A / 2)], n2: [Math.cos(A / 2), Math.sin(A / 2)] };
}

/** 入射角 i（弧度）的光线穿过顶角 A、折射率 n 的棱镜（外面折射率 n0）后的偏向角；射不到出射面、或在出射面全反射时返回 null。 */
function deviation(A: number, n: number, i: number, n0 = 1): { delta: number; r1: number } | null {
  const { n1, n2 } = faces(A);
  const dIn = dirOf(-A / 2 + i); // 入射面的内法线方向角是 −A/2，入射光线比它朝上转 i
  const dMid = refract(dIn, n1, n0, n);
  if (!dMid || dot2(dMid, n2) <= 0) return null; // 背对出射面的光线射不到它
  const dOut = refract(dMid, n2, n, n0);
  if (!dOut) return null;
  const r1 = angleBetween(dMid, [-n1[0], -n1[1]]);
  return { delta: angleBetween(dIn, dOut), r1 };
}

/** 最小偏向角：对入射角做黄金分割搜索（出射面全反射的入射角当作偏向角很大）。 */
function minDeviation(A: number, n: number, n0 = 1): { delta: number; i: number; r1: number } {
  const f = (i: number) => {
    const r = deviation(A, n, i, n0);
    return r ? r.delta : 10;
  };
  const i = argmax((x) => -f(x), 0, 89.999 * deg);
  const r = deviation(A, n, i, n0)!;
  return { delta: r.delta, i, r1: r.r1 };
}

export const verification: Verification = {
  lesson: 'physics.optics.prisms-dispersion',
  notes: {
    p1: 'α = δ/(n − 1) = (0.10/100)/0.50，厚度差 α × 10⁴ μm；和逐面追光线核对：光垂直射进第一个面，从倾斜 α 的第二个面折射出去，二分调 α 使 100 m 外正好挪开 0.10 m，厚度差 = 10⁴·tanα。',
    p2: '逐条用例子（都用向量形式的折射定律逐面追光线）：A 顶角 60°、n = 1.5 时最小偏向的入射角 48.6°、折射角 30.0°，和是 78.6°，不互余（错）；B 顶角 60° 时 n = 1.5、1.6 的最小偏向角 37.2°、46.3°，越大越大（对）；C n_C = 1.514 < n_F = 1.522，红光的速度 c/n 比紫光大（错）；D 顶角 4°、n = 1.52 的棱镜在空气里和在 n = 1.33 的水里，最小偏向角 2.08° 和 0.57°（对）；E n_d = 1.6，V = 30 时 n_F − n_C = 0.020，V = 60 时 0.010（对）。',
    p3: 'δ = 2·arcsin(1.31·sin(A/2)) − A，A = 60° 和 90°；和追光线核对：由正六棱柱八个面的外法线列出所有配对的顶角，对每一种在入射角上做黄金分割搜索求最小偏向角，120° 的一种任何入射角都穿不过去，只剩两个值；再取随机方向的三维光线穿过各对面，偏向角都不小于这两个值。',
    p4: 'α₂ = 0.5168·10°/0.6200，夹角 = 0.0170·α₂ − 0.008054·10°，再乘 60；和逐面追光线核对：光垂直射进第一块，依次穿过空气—N-BK7、N-BK7—火石玻璃、火石玻璃—空气三个面，给定第一块的顶角 A，二分调第二块的顶角使 d 线照原方向射出，量 F、C 两线射出方向的夹角，和 A 的比值外推到 A → 0，再乘 10° 换成角分；顶角真取 10° 时逐面追得 3.70 角分，取两位有效数字相同。',
  },
  compute() {
    // p1
    const wedge = (al: number) => refract(dirOf(-Math.PI / 2), [Math.sin(al), Math.cos(al)], 1.5, 1)!; // 第二个面的法线转过 al
    const shift = (al: number) => Math.abs((100 * wedge(al)[0]) / wedge(al)[1]);
    const al = bisect((x) => shift(x) - 0.1, 1e-5, 0.05);
    const p1 = agree(1e4 * Math.tan(al), (0.1 / 100 / (1.5 - 1)) * 1e4, 'p1 厚度差（μm）', 1e-5);

    // p2
    const m60 = minDeviation(60 * deg, 1.5);
    const sumA = (m60.i + m60.r1) / deg;
    check(Math.abs(m60.r1 / deg - 30) < 1e-4 && Math.abs(sumA - 78.59) < 0.01, 'A：48.6° + 30.0° = 78.6°');
    const optA = Math.abs(sumA - 90) < 1e-6;
    const d15 = minDeviation(60 * deg, 1.5).delta / deg;
    const d16 = minDeviation(60 * deg, 1.6).delta / deg;
    check(Math.abs(d15 - 37.18) < 0.01 && Math.abs(d16 - 46.26) < 0.01, 'B：37.2° 和 46.3°');
    const optB = d16 > d15;
    const nC = 1.514;
    const nF = 1.522;
    const optC = C_LIGHT / nC < C_LIGHT / nF;
    const air = minDeviation(4 * deg, 1.52).delta / deg;
    const water = minDeviation(4 * deg, 1.52, 1.33).delta / deg;
    check(Math.abs(air - 2.08) < 0.005 && Math.abs(water - 0.571) < 0.005, 'D：2.08° 和 0.57°');
    const optD = water < air;
    const dn = (V: number) => (1.6 - 1) / V;
    const optE = dn(30) > dn(60);
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const ice = 1.31;
    const normals: V3[] = [0, 1, 2, 3, 4, 5].map((k): V3 => [Math.cos((k * Math.PI) / 3), Math.sin((k * Math.PI) / 3), 0]);
    normals.push([0, 0, 1], [0, 0, -1]);
    const apexOf = (a: V3, b: V3) => Math.round(180 - Math.acos(Math.max(-1, Math.min(1, dot3(a, b)))) / deg);
    const apexes = new Set<number>();
    for (const a of normals) for (const b of normals) if (a !== b) apexes.add(apexOf(a, b));
    check([...apexes].sort((x, y) => x - y).join() === '0,60,90,120', 'p3 顶角只有 0°、60°、90°、120°');
    const passes = (Adeg: number) => {
      for (let i = -89.9; i < 90; i += 0.1) if (deviation(Adeg * deg, ice, i * deg)) return true;
      return false;
    };
    const halos = [...apexes].filter((A) => A > 0 && passes(A)).sort((x, y) => x - y);
    check(halos.join() === '60,90', 'p3 只有 60° 和 90° 穿得过去');
    const p3 = halos.map((A) => agree(minDeviation(A * deg, ice).delta / deg, (2 * Math.asin(ice * Math.sin((A * deg) / 2))) / deg - A, 'p3 光晕 ' + A, 1e-9));
    // 三维：方向按螺旋点取遍球面，逐对面追
    const least = new Map<number, number>();
    const M = 40000;
    for (let j = 0; j < M; j++) {
      const z = 1 - (2 * j + 1) / M;
      const ph = j * Math.PI * (3 - Math.sqrt(5));
      const d: V3 = [Math.sqrt(1 - z * z) * Math.cos(ph), Math.sqrt(1 - z * z) * Math.sin(ph), z];
      for (const a of normals) {
        const inside = refract3(d, a, 1, ice);
        if (!inside) continue;
        for (const b of normals) {
          if (a === b) continue;
          const out = refract3(inside, [-b[0], -b[1], -b[2]], ice, 1);
          if (!out) continue;
          const A = apexOf(a, b);
          const dev = Math.acos(Math.min(1, dot3(d, out))) / deg;
          least.set(A, Math.min(least.get(A) ?? 999, dev));
        }
      }
    }
    check(!least.has(120), 'p3 三维光线也穿不过 120° 的一对面');
    check(least.get(0)! < 1e-5, 'p3 平行的一对面不偏折');
    halos.forEach((A, k) => check(least.get(A)! >= p3[k] - 1e-9 && least.get(A)! < p3[k] + 0.05, 'p3 三维光线的最小偏向角 ' + A));

    // p4
    const crown = [1.51432, 1.5168, 1.51432 + 0.008054]; // C、d、F
    const flint = [1.615, 1.62, 1.632];
    // 第一个面竖直，光沿 +x 垂直射入；中间的面转过 A，最后一个面转回 B。返回射出方向的方向角。
    const through = (A: number, B: number, k: number) => {
      const facing = (t: number): V2 => [-Math.cos(t), -Math.sin(t)];
      const d1 = refract([1, 0], [-1, 0], 1, crown[k])!;
      const d2 = refract(d1, facing(A), crown[k], flint[k])!;
      const d3 = refract(d2, facing(A - B), flint[k], 1)!;
      return Math.atan2(d3[1], d3[0]);
    };
    const residual = (A: number) => {
      const straight = (x: number) => through(A, x, 1);
      const sign = straight(0.5 * A) < 0 ? 1 : -1;
      const B = bisect((x) => sign * straight(x), 0.5 * A, 1.2 * A);
      check(Math.abs(straight(B)) < 1e-9, 'p4 d 线照原方向射出');
      check(through(A, B, 0) * through(A, B, 2) < 0, 'p4 红光和蓝光分在 d 线两边');
      return Math.abs(through(A, B, 2) - through(A, B, 0));
    };
    const p4 = agree(
      paraxialLimit((A) => residual(A) / A, 0.05) * 10 * 60,
      ((0.017 * 0.5168) / 0.62 - 0.008054) * 10 * 60,
      'p4 F、C 两线的夹角（角分）',
      1e-4,
    );
    check(Math.abs((residual(10 * deg) / deg) * 60 - 3.7) < 0.01, 'p4 顶角真取 10° 时是 3.70 角分');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
