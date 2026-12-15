// 独立验算 math.topology.quotient-topology 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.quotient-topology.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- 并查集 ----

class DSU {
  parent: number[];
  constructor(n: number) {
    this.parent = Array.from({ length: n }, (_, i) => i);
  }
  find(a: number): number {
    while (this.parent[a] !== a) {
      this.parent[a] = this.parent[this.parent[a]];
      a = this.parent[a];
    }
    return a;
  }
  union(a: number, b: number): void {
    this.parent[this.find(a)] = this.find(b);
  }
}

// ---- 正方形的格点剖分：点的坐标写成 (i/2N, j/2N) 的整数 (i, j)，顶点取偶数，边中点有一个奇数 ----

type Pt = [number, number];
/** 粘合：把格点（2N 为单位）送到它所在类的一个代表。D 项（顶点不粘、边上粘）不是 CW 粘合，另用豪斯多夫的检验。 */
type Canon = (p: Pt, M: number) => Pt;

interface Invariants {
  chi: number;
  boundaryComponents: number;
  orientable: boolean;
}

/**
 * 正方形剖成 N×N 个小正方形、每个再沿对角线剖成两个三角形，照 canon 把顶点、边（用边的中点认）粘起来，
 * 退化成一点的边（两端和中点都粘成同一点，如把下边缩成一点）去掉，三个顶点粘成一点的三角形也去掉。
 * 数 V − E + F、只属于一个三角形的边组成几个圈、能否给三角形一致地定向。
 */
function invariants(canon: Canon, N: number): Invariants {
  const M = 2 * N;
  const key = (p: Pt) => {
    const [a, b] = canon(p, M);
    return `${a},${b}`;
  };
  const vertices = new Set<string>();
  const edges = new Map<string, { ends: [string, string]; tris: { tri: number; dir: number }[] }>();
  const tris: [Pt, Pt, Pt][] = [];
  for (let i = 0; i < N; i++)
    for (let j = 0; j < N; j++) {
      const a: Pt = [2 * i, 2 * j];
      const b: Pt = [2 * i + 2, 2 * j];
      const c: Pt = [2 * i + 2, 2 * j + 2];
      const d: Pt = [2 * i, 2 * j + 2];
      tris.push([a, b, c], [a, c, d]); // 都按逆时针排
    }
  const live: number[] = [];
  tris.forEach((t, ti) => {
    const ks = t.map(key);
    if (new Set(ks).size < 2) return; // 三个顶点粘成一点才算退化；两个顶点粘在一起的成了二边形，仍是一个面
    live.push(ti);
    for (const k of ks) vertices.add(k);
    for (let e = 0; e < 3; e++) {
      const p = t[e];
      const q = t[(e + 1) % 3];
      const mid: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      const kp = key(p);
      const kq = key(q);
      const km = key(mid);
      if (kp === kq && kq === km) continue;
      let rec = edges.get(km);
      if (!rec) {
        rec = { ends: [kp, kq], tris: [] };
        edges.set(km, rec);
      }
      // 这条边在三角形里的走向，和记下的 ends 同向记 +1，反向记 −1
      const dir = rec.ends[0] === kp && rec.ends[1] === kq ? 1 : -1;
      rec.tris.push({ tri: ti, dir });
    }
  });
  const V = vertices.size;
  const E = edges.size;
  const F = live.length;

  // 边界：只属于一个三角形的边；数它们连成几个圈
  const vIndex = new Map<string, number>();
  [...vertices].forEach((v, i) => vIndex.set(v, i));
  const dsu = new DSU(V);
  const onBoundary = new Set<number>();
  for (const rec of edges.values())
    if (rec.tris.length === 1) {
      const a = vIndex.get(rec.ends[0])!;
      const b = vIndex.get(rec.ends[1])!;
      dsu.union(a, b);
      onBoundary.add(a);
      onBoundary.add(b);
    }
  const roots = new Set([...onBoundary].map((v) => dsu.find(v)));

  // 定向：给每个三角形一个符号 s，共用一条边的两个三角形要满足 s1·dir1 = −s2·dir2
  const sign = new Map<number, number>();
  let orientable = true;
  for (const start of live) {
    if (sign.has(start)) continue;
    sign.set(start, 1);
    const queue = [start];
    while (queue.length) {
      const t = queue.shift()!;
      for (const rec of edges.values()) {
        const mine = rec.tris.find((x) => x.tri === t);
        if (!mine) continue;
        for (const other of rec.tris) {
          if (other === mine) continue;
          const want = -(sign.get(t)! * mine.dir) * other.dir;
          if (!sign.has(other.tri)) {
            sign.set(other.tri, want);
            queue.push(other.tri);
          } else if (sign.get(other.tri) !== want) orientable = false;
        }
      }
    }
  }
  return { chi: V - E + F, boundaryComponents: roots.size, orientable };
}

const same = (a: Invariants, b: Invariants) =>
  a.chi === b.chi && a.boundaryComponents === b.boundaryComponents && a.orientable === b.orientable;

export const verification: Verification = {
  lesson: 'math.topology.quotient-topology',
  notes: {
    p1: '正方形的格点（分母 12）照 (0,y)~(1,1−y) 用并查集合并，数四个顶点落进几类。',
    p2:
      '（复核时换了选项。）圆柱面紧致，紧致是拓扑性质。A 开圆环、C 只往上伸长的圆柱面、D 少了上边一圈的圆柱面、E 闭圆环都是 ℝⁿ 的子集，照海涅-博雷尔定理在样本点上查：' +
      '沿坐标方向走出 10⁶ 远还在集合里算无界（C）；集合外的候选点（圆环取半径 0.25…3 的同方向点，圆柱面取同一条竖线上 c=−1…3 的点）沿着往样本点挪 10⁻³…10⁻⁹ 都落进集合，算不闭（A 在半径 1、2 处，D 在 c=1 处）。' +
      'E 查得有界、闭，A、C、D 不紧致，不同胚。B 在 6×6 格的三角剖分上比 V−E+F、边界圈数、能否定向（0、2、能，和圆柱面一样），坐标对调后正是圆柱面的粘法。' +
      'E 再验具体的同胚：φ(x,y)=(1+y)(cos2πx, sin2πx) 在 41×41 格点上只把 (0,y)、(1,y) 送到同一点，圆环上 2000 个随机点都有原像，由讲解的定理与圆柱面同胚。',
    p3: '把正方形按 y 方向分成 100 条细格（中心 y=(j+½)/100）、x 方向 100 格，相邻格不隔着剪线就连通，右边第 j 格接左边第 99−j 格（莫比乌斯带的粘法），数连通块。',
    p4: '航迹 (½+t, ⅕+3t/5)。第一次回到出发点：t 是整数且 3t/5 是整数，t=5。数 (0,5) 里横坐标、纵坐标碰到整数的时刻（以 1/30 为单位的整数，同一时刻只算一次）；出发点在屏幕内部，首尾两段在出发点接成一条，所以线段数就是碰边的次数。',
  },
  compute() {
    // ---------- p1 ----------
    const n1 = 12;
    const idx = (i: number, j: number) => i * (n1 + 1) + j;
    const d1 = new DSU((n1 + 1) ** 2);
    for (let j = 0; j <= n1; j++) d1.union(idx(0, j), idx(n1, n1 - j));
    const corners = [idx(0, 0), idx(n1, 0), idx(n1, n1), idx(0, n1)];
    const p1 = new Set(corners.map((c) => d1.find(c))).size;

    // ---------- p2 ----------
    const cylinder: Canon = ([a, b], M) => (a === M ? [0, b] : [a, b]);
    // 复核时题目换了选项：A 开圆环，B 正方形粘 (x,0)~(x,1)，C 只往上无限伸长的圆柱面，D 少了上边一圈的圆柱面，E 闭圆环。
    // 圆柱面紧致（正方形的连续像），紧致是拓扑性质，所以不紧致的项都不同胚。A、C、D、E 是 ℝⁿ 的子集，
    // 照海涅-博雷尔定理查有界、闭：不看题面的提示，在网格上自己找出界外的点、不在集合里却被集合里的点逼近的点。
    type Member = (p: number[]) => boolean;
    // 半径比较留 10⁻¹² 的余量：候选点由方向乘半径算出，半径 1 可能算成 0.9999999999999999
    const tol = 1e-12;
    const annulusOpen: Member = ([a, b]) => Math.hypot(a, b) > 1 + tol && Math.hypot(a, b) < 2 - tol;
    const annulusClosed: Member = ([a, b]) => Math.hypot(a, b) >= 1 - tol && Math.hypot(a, b) <= 2 + tol;
    const onUnitCircle = (a: number, b: number) => Math.abs(a * a + b * b - 1) < 1e-12;
    const halfInfinite: Member = ([a, b, c]) => onUnitCircle(a, b) && c >= 0;
    const missingTop: Member = ([a, b, c]) => onUnitCircle(a, b) && c >= 0 && c < 1;
    // 集合里的样本点（圆柱面上的点按参数取，圆环按极坐标取）
    const samples2 = (m: Member) => {
      const out: number[][] = [];
      for (let i = 0; i < 64; i++)
        for (let j = 0; j <= 40; j++) {
          const th = (2 * Math.PI * i) / 64;
          const r = 0.5 + (2 * j) / 40;
          const p = [r * Math.cos(th), r * Math.sin(th)];
          if (m(p)) out.push(p);
        }
      return out;
    };
    const samples3 = (m: Member) => {
      const out: number[][] = [];
      for (let i = 0; i < 64; i++)
        for (let j = 0; j <= 40; j++) {
          const th = (2 * Math.PI * i) / 64;
          const p = [Math.cos(th), Math.sin(th), -1 + (4 * j) / 40];
          if (m(p)) out.push(p);
        }
      return out;
    };
    /** 有界：从样本点沿各坐标方向走出 10⁶ 远，还在集合里就是无界。 */
    function bounded(m: Member, pts: number[][]): boolean {
      for (const p of pts)
        for (let k = 0; k < p.length; k++)
          for (const s of [1, -1]) {
            const q = [...p];
            q[k] += s * 1e6;
            if (m(q)) return false;
          }
      return true;
    }
    /** 闭：找不在集合里、却被集合里的点 q_n → p 逼近的点。候选 p 取样本点的径向放缩、沿第三个坐标平移（覆盖圆环的两圈边、圆柱面的上下边）。 */
    function closed(m: Member, pts: number[][]): boolean {
      for (const p of pts) {
        const cands: number[][] = [];
        if (p.length === 2) {
          const r = Math.hypot(p[0], p[1]);
          for (let R = 0.25; R <= 3; R += 0.25) cands.push([(p[0] / r) * R, (p[1] / r) * R]);
        } else for (let t = -1; t <= 3; t += 0.25) cands.push([p[0], p[1], t]);
        for (const c of cands) {
          if (m(c)) continue;
          // 把 c 往 p 那边挪 10⁻ᵏ（k = 3…9）的一小段，若每一步都在集合里，c 就是集合外的极限点
          const dir = c.map((x, i) => p[i] - x);
          const len = Math.hypot(...dir);
          if (len === 0) continue;
          let all = true;
          for (let k = 3; k <= 9 && all; k++) {
            const q = c.map((x, i) => x + (dir[i] / len) * 10 ** -k);
            // 圆柱面上的候选点和样本点只差第三个坐标，沿这条竖线挪，前两个坐标不动，仍在圆周上
            if (!m(q)) all = false;
          }
          if (all) return false;
        }
      }
      return true;
    }
    const compactSet = (m: Member, pts: number[][]) => bounded(m, pts) && closed(m, pts);
    const aCompact = compactSet(annulusOpen, samples2(annulusOpen));
    const cCompact = compactSet(halfInfinite, samples3(halfInfinite));
    const dCompact = compactSet(missingTop, samples3(missingTop));
    const eCompact = compactSet(annulusClosed, samples2(annulusClosed));
    if (!eCompact) throw new Error('p2：闭圆环应当查得出有界、闭');
    const aHomeo = aCompact; // 不紧致 ⇒ 不同胚（紧致时还得另证，这里三项都不紧致）
    const cHomeo = cCompact;
    const dHomeo = dCompact;
    if (aHomeo || cHomeo || dHomeo) throw new Error('p2：A、C、D 应当查出不紧致');

    // B：粘法 (x,0)~(x,1)，比不变量，再由坐标对调换成圆柱面的粘法
    const optB: Canon = ([a, b], M) => (b === M ? [a, 0] : [a, b]);
    const N = 6;
    const ref = invariants(cylinder, N);
    if (ref.chi !== 0 || ref.boundaryComponents !== 2 || !ref.orientable) throw new Error('p2：圆柱面的不变量算错了');
    const swapped: Canon = ([a, b], M) => {
      const [u, v] = optB([b, a], M);
      return [v, u];
    };
    const bHomeo = same(invariants(optB, N), ref) && same(invariants(swapped, N), ref);

    // E：φ(x,y) = (1+y)(cos 2πx, sin 2πx)
    const phi = (x: number, y: number): Pt => [(1 + y) * Math.cos(2 * Math.PI * x), (1 + y) * Math.sin(2 * Math.PI * x)];
    const g = 40;
    const pts: { x: number; y: number; v: Pt }[] = [];
    for (let i = 0; i <= g; i++) for (let j = 0; j <= g; j++) pts.push({ x: i / g, y: j / g, v: phi(i / g, j / g) });
    let eInjectiveModGluing = true;
    for (const a of pts)
      for (const b of pts) {
        const equal = Math.hypot(a.v[0] - b.v[0], a.v[1] - b.v[1]) < 1e-9;
        const glued = (a.x === b.x && a.y === b.y) || (a.y === b.y && ((a.x === 0 && b.x === 1) || (a.x === 1 && b.x === 0)));
        if (equal !== glued) eInjectiveModGluing = false;
      }
    let seed = 12345;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    let eOnto = true;
    for (let k = 0; k < 2000; k++) {
      const r = 1 + rnd();
      const th = 2 * Math.PI * rnd();
      const z: Pt = [r * Math.cos(th), r * Math.sin(th)];
      // 求原像：x = 辐角 / 2π ∈ [0,1)，y = |z| − 1
      let x = Math.atan2(z[1], z[0]) / (2 * Math.PI);
      if (x < 0) x += 1;
      const y = Math.hypot(z[0], z[1]) - 1;
      const back = phi(x, y);
      if (!(y >= 0 && y <= 1 && Math.hypot(back[0] - z[0], back[1] - z[1]) < 1e-9)) eOnto = false;
    }
    const eHomeo = eInjectiveModGluing && eOnto;
    const p2 = trueOptions([aHomeo, bHomeo, cHomeo, dHomeo, eHomeo]);

    // ---------- p3 ----------
    const m = 100;
    const cuts = [1 / 5, 2 / 5, 3 / 5, 4 / 5];
    const cell = (i: number, j: number) => i * m + j; // i: x 方向 0…m−1，j: y 方向 0…m−1
    const d3 = new DSU(m * m);
    const yc = (j: number) => (j + 0.5) / m;
    const crosses = (y1: number, y2: number) => cuts.some((c) => (y1 - c) * (y2 - c) < 0);
    for (let i = 0; i < m; i++)
      for (let j = 0; j < m; j++) {
        if (i + 1 < m) d3.union(cell(i, j), cell(i + 1, j));
        if (j + 1 < m && !crosses(yc(j), yc(j + 1))) d3.union(cell(i, j), cell(i, j + 1));
      }
    // 右边一列接左边一列：右边高 y 的格接左边高 1−y 的格
    for (let j = 0; j < m; j++) d3.union(cell(m - 1, j), cell(0, m - 1 - j));
    const comps = new Set<number>();
    for (let k = 0; k < m * m; k++) comps.add(d3.find(k));
    const p3 = comps.size;

    // ---------- p4 ----------
    // 时间以 1/30 为单位：x = 1/2 + t，y = 1/5 + 3t/5
    let T = 0;
    for (let k = 1; k <= 100; k++) {
      // t = k：x 回到 1/2；y 增加 3k/5，要是整数
      if ((3 * k) % 5 === 0) {
        T = k;
        break;
      }
    }
    const times = new Set<number>();
    for (let u = 1; u < 30 * T; u++) {
      // 30t = u；x 碰整数：1/2 + u/30 ∈ ℤ ⇔ (15 + u) % 30 = 0；y 碰整数：1/5 + 3u/150 = (30 + 3u)/150 ∈ ℤ
      if ((15 + u) % 30 === 0) times.add(u);
      if ((30 + 3 * u) % 150 === 0) times.add(u);
    }
    const p4 = times.size;

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
