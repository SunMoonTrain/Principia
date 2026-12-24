// 独立验算 math.linear-algebra.dot-product 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.dot-product.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { dot, norm, rng, scale, sub } from './math.linear-algebra._la.ts';

const DEG = Math.PI / 180;

/** 顺着单位向量 n 看，三条坐标轴压到和 n 垂直的平面上以后，两两的夹角（度）：12、13、23。 */
function drawnAngles(n: number[]): number[] {
  const p = [0, 1, 2].map((i) => sub([0, 1, 2].map((j) => (i === j ? 1 : 0)), scale(n[i], n)));
  const angle = (i: number, j: number): number => Math.acos(dot(p[i], p[j]) / (norm(p[i]) * norm(p[j]))) / DEG;
  return [angle(0, 1), angle(0, 2), angle(1, 2)];
}

export const verification: Verification = {
  lesson: 'math.linear-algebra.dot-product',
  notes: {
    p1: '角上球心的长度减 1 是中间球的半径，逐个 n 和 2 比较。另一种办法不用这个减法：沿对角线从原点往外走，二分找第一次碰到角上那个球的地方。',
    p2: '对 k 找 u·v(k) 的零点（[−10, 10] 上细扫再二分，格点错开整数），核对只有一个。',
    p3: '随机取二十万个三个分量都为正的视线方向，直接算压平后的三个夹角，最小的也大于 90 度，所以含直角、锐角的画不出。其余选项用 n_i² = cot·cot 反解出视线，再压平核对三个角。',
    p4: '每种摆法都作两次投影（减去沿帆面的部分，再投影到船身），看朝前还是朝后。另一种办法全用角度：风力在帆面法向上的大小、再在船身方向上的大小，各是长度乘夹角的余弦。顺带核对解答里的 A、B 两种，以及 B 受到的推力最小、A 最大。',
  },
  compute() {
    // p1
    const byLength = (n: number): number => norm(new Array<number>(n).fill(1)) - 1;
    const byWalking = (n: number): number => {
      const center = new Array<number>(n).fill(1);
      const u = scale(1 / norm(center), center);
      let a = 0;
      let b = norm(center);
      for (let k = 0; k < 100; k++) {
        const m = (a + b) / 2;
        if (norm(sub(scale(m, u), center)) <= 1) b = m;
        else a = m;
      }
      return b;
    };
    const first = (r: (n: number) => number): number => {
      for (let n = 2; n < 100; n++) if (r(n) > 2 + 1e-9) return n;
      throw new Error('p1：没有找到');
    };
    const p1 = first(byLength);
    if (first(byWalking) !== p1) throw new Error('p1：两种办法不一致');

    // p2
    const roots = rootsOf((k) => dot([k, 2, -1], [3, k, 4]), -10.0123, 9.9871, 4000);
    if (roots.length !== 1) throw new Error('p2：零点不唯一');

    // p3
    const random = rng(20261224);
    let smallest = 180;
    for (let t = 0; t < 200_000; t++) {
      const v = [random() + 1e-3, random() + 1e-3, random() + 1e-3];
      smallest = Math.min(smallest, ...drawnAngles(scale(1 / norm(v), v)));
    }
    if (!(smallest > 90)) throw new Error('p3：找到了不是钝角的夹角');
    const drawings = [
      [90, 130, 140],
      [120, 120, 120],
      [80, 140, 140],
      [95, 100, 165],
      [100, 110, 150],
    ];
    const possible = drawings.map((d) => {
      if (d[0] + d[1] + d[2] !== 360) throw new Error('p3：三个角加起来不是 360 度');
      if (Math.min(...d) <= 90) return false;
      const [c12, c13, c23] = d.map((x) => 1 / Math.tan(x * DEG));
      const n = [c12 * c13, c12 * c23, c13 * c23].map(Math.sqrt);
      if (Math.abs(norm(n) - 1) > 1e-9) throw new Error('p3：反解出的视线不是单位向量');
      if (drawnAngles(n).some((x, i) => Math.abs(x - d[i]) > 1e-6)) throw new Error('p3：压平后的角对不上');
      return true;
    });
    const p3 = possible.flatMap((ok, i) => (ok ? [] : [i + 1]));

    // p4
    const wind = [0, -20];
    const sails = [
      [1, 0],
      [1, 3],
      [1, 1],
      [1, 2],
      [3, 1],
    ];
    const hull = [1, 1];
    const along = (u: number[], v: number[]): number[] => scale(dot(u, v) / dot(v, v), v);
    const pushes = sails.map((sail) => sub(wind, along(wind, sail)));
    const useful = pushes.map((push) => along(push, hull));
    const dir = (v: number[]): number => Math.atan2(v[1], v[0]);
    const forward = sails.map((sail) => {
      const normal = dir(sail) - Math.PI / 2;
      return Math.hypot(...wind) * Math.cos(dir(wind) - normal) * Math.cos(normal - dir(hull));
    });
    if (useful.some((v, i) => Math.abs(dot(v, hull) / norm(hull) - forward[i]) > 1e-9)) throw new Error('p4：两种办法不一致');
    const p4 = forward.flatMap((f, i) => (f > 1e-9 ? [i + 1] : []));
    const near = (u: number[], v: number[]): boolean => norm(sub(u, v)) < 1e-9;
    if (!near(useful[0], [-10, -10]) || !near(pushes[1], [6, -2]) || !near(useful[1], [2, 2])) throw new Error('p4：和解答里的数对不上');
    const sizes = pushes.map(norm);
    if (Math.max(...sizes) !== sizes[0] || Math.min(...sizes) !== sizes[1]) throw new Error('p4：推力最大、最小的不是 A、B');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: roots[0] },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
