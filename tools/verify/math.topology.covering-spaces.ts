// 独立验算 math.topology.covering-spaces 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.covering-spaces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

/**
 * 一元的情形：f 定义在 dom（若干开区间的并）上，取值点 b、半径 eps 的开区间 W = (b−eps, b+eps) ∩ 值域。
 * 在 dom 的细格点上找出 f⁻¹(W) 的各个连通段（相邻格点都在 f⁻¹(W) 里就算同一段，
 * dom 本身断开的地方另起一段），看每一段是否严格单调、并且像盖满 W ∩ 值域（两端各差不到一个格距的像）。
 * 段里有一段不满足（非单射或没盖满），这个 W 就不被均匀覆叠。
 */
function evenlyCovered1D(
  f: (x: number) => number,
  domPieces: [number, number][],
  b: number,
  eps: number,
  rangeLo: number,
  steps = 400_000,
): boolean {
  const lo = Math.max(b - eps, rangeLo);
  const hi = b + eps;
  const inW = (y: number) => y > b - eps && y < b + eps && y >= rangeLo;
  const segments: number[][] = [];
  for (const [a, c] of domPieces) {
    let cur: number[] = [];
    for (let i = 1; i < steps; i++) {
      const x = a + ((c - a) * i) / steps;
      if (inW(f(x))) cur.push(f(x));
      else if (cur.length) {
        segments.push(cur);
        cur = [];
      }
    }
    if (cur.length) segments.push(cur);
  }
  if (!segments.length) return false;
  for (const seg of segments) {
    const inc = seg.every((y, i) => i === 0 || y > seg[i - 1]);
    const dec = seg.every((y, i) => i === 0 || y < seg[i - 1]);
    if (!inc && !dec) return false; // 这一段上不是单射
    const mn = Math.min(...seg);
    const mx = Math.max(...seg);
    if (mn - lo > 0.05 * eps || hi - mx > 0.05 * eps) return false; // 没盖满 W（留 5% 给格距）
  }
  return true;
}

/** 平面上的单位向量序列逐段展开角度（相邻两点转角取 (−π, π] 里的那一个），返回累计的圈数。 */
function unwrapTurns(pts: [number, number][], startTurns: number): number {
  let t = startTurns;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const d = Math.atan2(x0 * y1 - y0 * x1, x0 * x1 + y0 * y1);
    t += d / (2 * Math.PI);
  }
  return t;
}

export const verification: Verification = {
  lesson: 'math.topology.covering-spaces',
  notes: {
    p1:
      '一元的 A、B、C：在取值点 b 附近取 W = (b−ε, b+ε)（B 的 b = 0 时 W = [0, ε)，C 取 b = 1），在细格点上找 f⁻¹(W) 的各段，' +
      '看每段是否严格单调、像是否盖满 W；ε 取 1、0.1、0.01 都试，b 还试了 −2、0.5、3（B、C 只试值域里的）。' +
      'A：x³ 在 ℝ 上严格递增、映满，各处都只有一段且盖满，是覆叠（只有一叶，就是同胚）。' +
      'B：b = 0 时 f⁻¹([0,ε)) = (−√ε, √ε) 只有一段，在其上 x² 不单调，任何 ε 都不行；而每一叶都要盖住 0、0 只有一个原像，所以不止是这几个 ε，任何含 0 的开集都不行。不是覆叠。' +
      'C：|x| 在 (−∞,0)、(0,+∞) 上各严格单调、映满 (0,+∞)，每个 W 都有两段盖满，是二叶覆叠。' +
      'D：(x,y) ↦ x，取 W 为含 x₀ 的任何开集，{x₀}×ℝ 整条在原像里；每一叶上投影是单射，只能含 {x₀}×ℝ 的一点，' +
      '这些点会是 {x₀}×ℝ ≅ ℝ 的开集，不可能。脚本另核：x₀ = 0 时 (0,0) 与 (0,1) 同像，任何含它们的连通开集（如 (−ε,ε)×ℝ 是 W×ℝ 本身、连通）上都不是单射。不是覆叠。' +
      'E：ℤ 作为 ℝ 的子空间是离散的，{0} 的原像 ℤ 是单点集 {n} 的不交并，每个都是开集、到 {0} 是同胚，是覆叠（无穷多叶）。',
    p2:
      '不套公式：把天线朝向的转动（先逆时针 90°、再顺时针 180°）按 10⁴ 步取样成圆周上的点，逐段展开角度（相邻两点的转角取 (−π, π] 里的），从 5 圈起累计。',
    p3:
      '不用「γ = p(arctan(u)/π)」这一认法：直接按题面的式子在 s ∈ [0,1] 上取 10⁶ 个点，逐段展开角度，从 −1/4 圈起累计；' +
      '相邻两点的转角远小于 π，展开不会跳错。再核 γ 的值都在 S¹ 上、γ(0) = (0,−1)。',
    p4:
      '计数 c 只能取 [−270, 270] 里的值，计数连续地变，所以从 200 转到 c 至少转 |c − 200| 度，并且单调转过去就做到。' +
      '枚举 [−270, 270] 里的整数 c，留下 c ≡ 300 (mod 360) 的（只有 −60），取 |c − 200| 的最小值。' +
      '另在整数度的格子上做广度优先搜索（每步 ±1°、不出 [−270, 270]，来回转也允许），到朝向角 300° 的最少步数，和枚举的一致。' +
      '不限位时的最短转法 +100°（转到 c = 300）出界；把「转到」读成「转过」的 300、只看朝向的 100 都和答案不同。',
  },
  compute() {
    // ---------------- p1 ----------------
    const epsList = [1, 0.1, 0.01];
    const A = epsList.every((e) =>
      [-2, 0.5, 3].every((b) => evenlyCovered1D((x) => x ** 3, [[-10, 10]], b, e, -Infinity)),
    );
    const Bzero = epsList.some((e) => evenlyCovered1D((x) => x * x, [[-10, 10]], 0, e, 0));
    const B = Bzero && epsList.every((e) => [0.5, 3].every((b) => evenlyCovered1D((x) => x * x, [[-10, 10]], b, Math.min(e, b / 2), 0)));
    const C = epsList.every((e) =>
      [0.5, 1, 3].every((b) =>
        evenlyCovered1D((x) => Math.abs(x), [[-10, -1e-12], [1e-12, 10]], b, Math.min(e, b / 2), 0),
      ),
    );
    // D：W 取含 0 的任一开集，J 是 W 里含 0 的那个开区间，J×ℝ 在原像里、连通，所以整个落在一叶里。
    // 脚本在 J = (−ε, ε) 上核两件事：J×ℝ 的格点按四邻接连成一块（连通的离散替身）；(0,0) 与 (0,1) 都在里面、像相同（不是单射）。
    const D = (() => {
      const proj = (x: number, _y: number) => x;
      return epsList.every((e) => {
        const n = 40;
        const xs = Array.from({ length: n - 1 }, (_, i) => -e + ((2 * e) * (i + 1)) / n);
        const ys = Array.from({ length: 2 * n + 1 }, (_, j) => -2 + (4 * j) / (2 * n));
        // 四邻接：所有格点都在 J×ℝ 里，矩形格点阵本身连通，BFS 核一遍
        const seen = new Set<string>(['0,0']);
        const queue: [number, number][] = [[0, 0]];
        while (queue.length) {
          const [i, j] = queue.shift()!;
          for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const a = i + di;
            const c = j + dj;
            if (a < 0 || a >= xs.length || c < 0 || c >= ys.length || seen.has(`${a},${c}`)) continue;
            if (Math.abs(proj(xs[a], ys[c])) < e) {
              seen.add(`${a},${c}`);
              queue.push([a, c]);
            }
          }
        }
        const connected = seen.size === xs.length * ys.length;
        const injective = proj(0, 0) !== proj(0, 1);
        return connected && injective; // 连通且单射才可能是唯一的一叶；这里不是单射
      });
    })();
    // E：ℤ ⊂ ℝ 离散：每个 n 的开球 B(n, 1/2) ∩ ℤ = {n}。
    const E = [-3, 0, 7].every((n) => {
      const ball = [n - 2, n - 1, n, n + 1, n + 2].filter((m) => Math.abs(m - n) < 0.5);
      return ball.length === 1 && ball[0] === n;
    });
    const p1 = trueOptions([A, B, C, D, E]);

    // ---------------- p2 ----------------
    const N2 = 10_000;
    const deg: number[] = [];
    for (let i = 0; i <= N2; i++) deg.push((90 * i) / N2);
    for (let i = 1; i <= N2; i++) deg.push(90 - (180 * i) / N2);
    const pts2 = deg.map((a): [number, number] => [Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)]);
    const p2 = unwrapTurns(pts2, 5);

    // ---------------- p3 ----------------
    const N3 = 1_000_000;
    const gamma = (s: number): [number, number] => {
      const u = 3 * s - 1;
      return [(1 - u * u) / (1 + u * u), (2 * u) / (1 + u * u)];
    };
    const pts3: [number, number][] = [];
    for (let i = 0; i <= N3; i++) {
      const q = gamma(i / N3);
      if (Math.abs(Math.hypot(q[0], q[1]) - 1) > 1e-12) throw new Error('p3：γ 不在 S¹ 上');
      pts3.push(q);
    }
    const g0 = gamma(0);
    if (Math.abs(g0[0]) > 1e-12 || Math.abs(g0[1] + 1) > 1e-12) throw new Error('p3：γ(0) ≠ (0,−1)');
    const p3 = unwrapTurns(pts3, -0.25);

    // ---------------- p4 ----------------
    const target4 = 300;
    const hits4 = (c: number) => (((c - target4) % 360) + 360) % 360 === 0;
    let p4 = Infinity;
    for (let c = -270; c <= 270; c++) {
      if (hits4(c)) p4 = Math.min(p4, Math.abs(c - 200));
    }
    // 广度优先：每步转 1°，计数不出 [−270, 270]
    const dist4 = new Map<number, number>([[200, 0]]);
    const q4 = [200];
    let bfs4 = Infinity;
    while (q4.length) {
      const c = q4.shift()!;
      if (hits4(c)) {
        bfs4 = dist4.get(c)!;
        break;
      }
      for (const d of [1, -1]) {
        const c2 = c + d;
        if (c2 < -270 || c2 > 270 || dist4.has(c2)) continue;
        dist4.set(c2, dist4.get(c)! + 1);
        q4.push(c2);
      }
    }
    if (bfs4 !== p4) throw new Error(`p4：枚举 ${p4} 与广度优先 ${bfs4} 不一致`);
    if (p4 === 300 || p4 === 100) throw new Error('p4：答案和常见错读撞了');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
