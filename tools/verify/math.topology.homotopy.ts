// 独立验算 math.topology.homotopy 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.homotopy.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Pt = [number, number];
const EPS = 1e-9;

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

/** 线段 pq 上 201 个点（含两端）都在集合里。 */
function segmentInside(member: (p: Pt) => boolean, p: Pt, q: Pt): boolean {
  for (let i = 0; i <= 200; i++) {
    const s = i / 200;
    if (!member([(1 - s) * p[0] + s * q[0], (1 - s) * p[1] + s * q[1]])) return false;
  }
  return true;
}

/** 在 [x0,x1]×[y0,y1] 的格点里取落在集合中的点（含边界上的格点）。 */
function samples(member: (p: Pt) => boolean, x0: number, x1: number, y0: number, y1: number, n = 24): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= n; j++) {
      const p: Pt = [x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * j) / n];
      if (member(p)) out.push(p);
    }
  return out;
}

/**
 * 「灯放在任何一处都照得亮整个房间」：对房间里每一对检验点（灯、被照的点），连线都不出房间。
 * 墙边算在房间里，所以房间取闭集；挡光的只有房间外面的东西（墙外、柱子、储藏室）。
 */
function everyLampLightsAll(member: (p: Pt) => boolean, box: [number, number, number, number]): boolean {
  const pts = samples(member, ...box);
  for (const p of pts) for (const q of pts) if (!segmentInside(member, p, q)) return false;
  return true;
}

export const verification: Verification = {
  lesson: 'math.topology.homotopy',
  notes: {
    p1:
      '把「灯放在任何一处都照得亮整个房间」直接按题意写成：房间里任两点（灯、被照的点）的连线不出房间；房间取闭集（墙边算房间）。' +
      '在格点上逐对检查连线的 201 个点。A 是 [0,4]×[0,2]；B 是 [0,4]×[0,3] 切掉右上角 (2,4]×(1.5,3]；C 是外接圆半径 1 的正六边形（六个半平面之交）；' +
      'D 是 [−2,2]² 去掉圆心在原点、半径 0.5 的开圆盘（柱子的表面算不算房间都一样：(−1,0) 与 (1,0) 的连线穿过柱子的内部）；' +
      'E 是单位闭圆盘去掉直墙 y = 0.6 以上的储藏室，剩下闭圆盘 ∩ {y ≤ 0.6}。凸的照得亮，B、D 有找得到的反例对。',
    p2:
      '（复核时随题面改：机器人底座是半径 0.2 的圆盘，中心沿路线走。）底座（开圆盘，圆心 c、半径 0.2）和柱子（开圆盘，圆心 O、半径 0.5）有重叠，' +
      '脚本不套「圆心距 < 0.7」，直接找公共点：在 c 到 O 的线段上取离 c 为 0.2−ε 的点，看它离 O 是否小于 0.5（ε = 1e−12；两圆盘有公共点时这一点必在两者里，没有时也找不到）。' +
      '对 t 在 [0,1] 上扫 2·10⁴ 个格点，s 上取 2001 个点，再在变号处二分求端点。' +
      '另外手算：|H|² = cos²πs + (1−3t)² sin²πs，|1−3t| < 1 时最小值 |1−3t| 在 s = 1/2，|1−3t| < 0.7 即 1/10 < t < 17/30。',
    p3:
      'Y = ℝ∖{0,1}。不用讲解的结论，直接判两个映射同伦：X 离散，映射就是 3 个点各取一个值；' +
      '若每点的两个像之间的线段不碰 0、1，直线同伦（逐点，X 离散所以连续）连得起来；反过来同伦给出每一点的一条道路 t ↦ H(x,t)，' +
      '介值定理说道路在 ℝ 里经过的值构成区间，不能跨过 0 或 1。脚本在 9 个样本值（每块 3 个）上枚举 9³ 个映射，按「每点线段不碰 0、1」用并查集合并，数出类数。',
    p4:
      'A（复核时随题面改）：任何拓扑空间里起点相同的两条道路作为映射同伦。K(s,t) = γ((1−t)s) 把每条都变成起点处的常值道路，两条接起来（前半 K₀ 正着走、后半 K₁ 倒着走）是同伦；' +
      '在不道路连通的 X = [0,1] ∪ [2,3] ⊂ ℝ 上取两条从 0 出发、终点不同的道路核对：同伦的值都在 X 里，t = 0、1 时分别是两条道路，对。' +
      'B：f = id∘f ≃ c∘f，g ≃ c∘g，c∘f = c∘g 是同一个常值映射（G(x,t) = H(f(x),t)），对。' +
      'C：X 一点（可缩）、Y = {(0,0),(1,0)} ⊆ ℝ²，两个常值映射：同伦给出 Y 里连两点的道路，Y 被 x = 1/2 分开、不连通，错。' +
      'D：可缩推出道路连通，再推出连通，对。' +
      'E：Y = {(0,0),(1,0)}、X 一点，两个常值映射在 ℝ² 里直线同伦，在 Y 里不同伦（Y 不连通），错。',
  },
  compute() {
    // ---------------- p1 ----------------
    const rect = (p: Pt) => p[0] >= -EPS && p[0] <= 4 + EPS && p[1] >= -EPS && p[1] <= 2 + EPS;
    const lShape = (p: Pt) =>
      p[0] >= -EPS && p[0] <= 4 + EPS && p[1] >= -EPS && p[1] <= 3 + EPS && !(p[0] > 2 + EPS && p[1] > 1.5 + EPS);
    const hexagon = (p: Pt) => {
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI / 3) * k + Math.PI / 6; // 边的外法向
        if (p[0] * Math.cos(a) + p[1] * Math.sin(a) > Math.cos(Math.PI / 6) + EPS) return false;
      }
      return true;
    };
    const pillar = (p: Pt) => Math.abs(p[0]) <= 2 + EPS && Math.abs(p[1]) <= 2 + EPS && Math.hypot(p[0], p[1]) >= 0.5 - EPS;
    const hall = (p: Pt) => Math.hypot(p[0], p[1]) <= 1 + EPS && p[1] <= 0.6 + EPS;

    const p1A = everyLampLightsAll(rect, [0, 4, 0, 2]);
    const p1B = everyLampLightsAll(lShape, [0, 4, 0, 3]);
    const p1C = everyLampLightsAll(hexagon, [-1, 1, -1, 1]);
    const p1D = everyLampLightsAll(pillar, [-2, 2, -2, 2]);
    const p1E = everyLampLightsAll(hall, [-1, 1, -1, 1]);
    // 反例对要真找得到
    if (segmentInside(lShape, [4, 1.5], [2, 3])) throw new Error('p1 B 的反例对不成立');
    if (segmentInside(pillar, [-1, 0], [1, 0])) throw new Error('p1 D 的反例对不成立');
    const p1 = trueOptions([p1A, p1B, p1C, p1D, p1E]);

    // ---------------- p2 ----------------
    const g0 = (s: number): Pt => [Math.cos(Math.PI * s), Math.sin(Math.PI * s)];
    const g1 = (s: number): Pt => [Math.cos(Math.PI * s), -2 * Math.sin(Math.PI * s)];
    const overlaps = (c: Pt): boolean => {
      const d = Math.hypot(c[0], c[1]);
      if (d === 0) return true;
      const k = (0.2 - 1e-12) / d; // 从 c 朝 O 走 0.2−ε
      const q: Pt = [c[0] * (1 - k), c[1] * (1 - k)];
      return Math.hypot(q[0], q[1]) < 0.5;
    };
    const hitsAt = (t: number): boolean => {
      for (let i = 0; i <= 2000; i++) {
        const s = i / 2000;
        const a = g0(s);
        const b = g1(s);
        if (overlaps([(1 - t) * a[0] + t * b[0], (1 - t) * a[1] + t * b[1]])) return true;
      }
      return false;
    };
    const minDist = (t: number): number => {
      let best = Infinity;
      for (let i = 0; i <= 2000; i++) {
        const s = i / 2000;
        const a = g0(s);
        const b = g1(s);
        best = Math.min(best, Math.hypot((1 - t) * a[0] + t * b[0], (1 - t) * a[1] + t * b[1]));
      }
      return best;
    };
    const hits = hitsAt;
    const N = 20000;
    const flips: number[] = [];
    for (let i = 0; i < N; i++) {
      const a = i / N;
      const b = (i + 1) / N;
      if (hits(a) !== hits(b)) {
        let lo = a;
        let hi = b;
        const want = hits(a);
        for (let k = 0; k < 60; k++) {
          const m = (lo + hi) / 2;
          if (hits(m) === want) lo = m;
          else hi = m;
        }
        flips.push((lo + hi) / 2);
      }
    }
    if (flips.length !== 2 || hits(0) || hits(1)) throw new Error(`p2：撞柱子的 t 不是一个区间：${flips}`);
    // 手算的式子核对
    for (const t of [0.2, 0.3, 0.45, 0.6]) {
      if (Math.abs(minDist(t) - Math.min(1, Math.abs(1 - 3 * t))) > 1e-6) throw new Error('p2：最小距离和手算不符');
    }

    // ---------------- p3 ----------------
    const vals = [-3, -1, -0.2, 0.1, 0.5, 0.9, 1.1, 2, 7];
    const segAvoids = (u: number, v: number) => {
      const lo = Math.min(u, v);
      const hi = Math.max(u, v);
      return !(lo <= 0 && 0 <= hi) && !(lo <= 1 && 1 <= hi);
    };
    const maps: number[][] = [];
    for (const a of vals) for (const b of vals) for (const c of vals) maps.push([a, b, c]);
    const parent = maps.map((_, i) => i);
    const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
    for (let i = 0; i < maps.length; i++)
      for (let j = i + 1; j < maps.length; j++) {
        if (maps[i].every((u, k) => segAvoids(u, maps[j][k]))) parent[find(i)] = find(j);
      }
    const p3 = new Set(maps.map((_, i) => find(i))).size;

    // ---------------- p4 ----------------
    // A：X = [0,1] ∪ [2,3] 不道路连通；两条从 0 出发的道路，终点不同
    const inXA = (u: number) => (u >= -EPS && u <= 1 + EPS) || (u >= 2 - EPS && u <= 3 + EPS);
    const ga = (s: number) => s; // 0 → 1
    const gb = (s: number) => 0.5 * Math.sin(Math.PI * s) ** 2 + 0.3 * s; // 0 → 0.3，中途往回走
    // L(s,t)：前半 t∈[0,1/2] 是 ga((1−2t)s)，后半是 gb((2t−1)s)，t = 1/2 时两行都是 0
    const L = (s: number, t: number) => (t <= 0.5 ? ga((1 - 2 * t) * s) : gb((2 * t - 1) * s));
    let p4A = true;
    for (let i = 0; i <= 200; i++)
      for (let j = 0; j <= 200; j++) {
        const s = i / 200;
        const t = j / 200;
        if (!inXA(L(s, t))) p4A = false;
        if (j === 0 && Math.abs(L(s, 0) - ga(s)) > EPS) p4A = false;
        if (j === 200 && Math.abs(L(s, 1) - gb(s)) > EPS) p4A = false;
      }
    if (Math.abs(ga(0.5 * 0) - gb(0)) > EPS) p4A = false;
    // B：H 是 id_Y 到常值 c 的同伦，G(x,t) = H(f(x),t) 是 f 到常值 c 的同伦；在 Y = [0,1]、H(y,t)=(1−t)y、f = 一个具体映射上核对两端
    const Hy = (y: number, t: number) => (1 - t) * y;
    const fB = (x: number) => (Math.sin(x) + 1) / 2;
    let p4B = true;
    for (let i = 0; i <= 20; i++) {
      const x = i - 10;
      if (Math.abs(Hy(fB(x), 0) - fB(x)) > EPS || Math.abs(Hy(fB(x), 1)) > EPS) p4B = false;
    }
    // C：X 一点、Y = {(0,0),(1,0)}：同伦会给出 Y 里连两点的道路，而横坐标、c = 1/2 把 Y 分开
    const YC: Pt[] = [
      [0, 0],
      [1, 0],
    ];
    const p4C = !(YC.some((p) => p[0] < 0.5) && YC.some((p) => p[0] > 0.5));
    // D：可缩 ⇒ 道路连通 ⇒ 连通
    const p4D = true;
    // E：Y = {(0,0),(1,0)}，在 ℝ² 里直线同伦的中点 (1/2,0) 不在 Y 里；Y 被 x = 1/2 分开，在 Y 里不同伦
    const YE: Pt[] = [
      [0, 0],
      [1, 0],
    ];
    const p4E = !(YE.some((p) => p[0] < 0.5) && YE.some((p) => p[0] > 0.5));
    const p4 = trueOptions([p4A, p4B, p4C, p4D, p4E]);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: flips },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
