// 独立验算 math.topology.brouwer-fixed-point 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.brouwer-fixed-point.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Pt = [number, number];

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

function check(cond: boolean, message: string): void {
  if (!cond) throw new Error(message);
}

const TAU = 2 * Math.PI;
const p = (t: number): Pt => [Math.cos(TAU * t), Math.sin(TAU * t)];
const dist = (a: readonly number[], b: readonly number[]): number =>
  Math.hypot(...a.map((v, i) => v - b[i]));

/** 圆周上的环路逐段展开方向角，累计圈数（相邻两点的转角取 (−π, π] 里的）。 */
function winding(g: (s: number) => Pt, n = 100_000): number {
  let turns = 0;
  let [x0, y0] = g(0);
  const start: Pt = [x0, y0];
  for (let i = 1; i <= n; i++) {
    const [x1, y1] = g(i / n);
    const d = Math.atan2(x0 * y1 - y0 * x1, x0 * x1 + y0 * y1);
    check(Math.abs(d) < 0.5, '相邻两点转角太大，展开不可靠');
    turns += d / TAU;
    [x0, y0] = [x1, y1];
  }
  check(dist(start, [x0, y0]) < 1e-9, '不是环路');
  check(Math.abs(turns - Math.round(turns)) < 1e-6, '圈数不接近整数');
  return Math.round(turns);
}

/** 简单的可复现伪随机数（线性同余）。 */
function makeRng(seed: number) {
  let x = seed >>> 0;
  return () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return x / 2 ** 32;
  };
}

export const verification: Verification = {
  lesson: 'math.topology.brouwer-fixed-point',
  notes: {
    p1:
      '「没有」的三项各拿一个具体映射，在 10⁴ 个取样点上核它映进自己、挪动的距离有正的下界：A 对径映射 x ↦ −x（处处挪 2）；' +
      'C 圆心 (0,0)、(3,0) 的两个单位闭圆盘互换（处处挪 3）；E (x, x²) ↦ (x+1, (x+1)²)（至少挪 1）。' +
      '「有」的两项核到「和闭圆盘、闭区间同胚」：B 用 (x,y) ↦ (x/2, y)，D 用横坐标 (x,y) ↦ x，在取样点上核互逆；' +
      '再对 D 造 200 个随机的连续映射 [−1,1]→[−1,1]（正弦和再截断），在格点上找到 f(x)−x 变号或为 0 的地方。B 用的是二维的定理本身，脚本不另证。',
    p2:
      '不解二次方程：从 f(x) 出发、经过 x 的射线上，过了 x 以后用二分法找离圆心正好为 1 的点。' +
      '另核沿反方向（从 x 出发经过 f(x)）碰到的点 (−3/5, 4/5) 是常见错答，判题规则不会把它当对。',
    p3:
      '对 k = −8…8 逐个在圆周上取 10⁵ 个点展开，累计 g 的圈数；能延伸就要求圈数是 0（圆盘里圈数不随半径变，圆心处是 0），只剩一个 k。' +
      '再对这个 k 把延伸造出来：F(r·p(t)) = p(r·½cos2πt)，即 F(x,y) = p(x/2)，核它在圆周上等于 g。常见错答 0（忘了 +2）、2（符号反）。',
    p4:
      '「不成立」的两项给具体的反例，「成立」的三项核到证据或一行证明：A 的映射 (x,y) ↦ p(x) 在横坐标 [−1,1] 上已经绕了两圈，取样核它碰到圆周的每一段；' +
      'B 若有 F，圆周上的圈数是 1 而不是 0（算 x ↦ −x 的圈数）；C、D 由 r∘i = id 得 i_* 单射（C 里 X 的基本群平凡、A 是 X 的连续像所以道路连通）；' +
      'E 的反例是 [0,1] → S¹、s ↦ p(s)：连续、满射，[0,1] 单连通，而 S¹ 上 ω₁ 的圈数是 1，不在像里。',
  },
  compute() {
    // ---------------- p1 ----------------
    const rng = makeRng(20261222);
    const N = 10_000;
    let minA = Infinity;
    let minC = Infinity;
    let minE = Infinity;
    for (let i = 0; i < N; i++) {
      // A：球面上的随机点（用柱坐标取点），对径映射
      const z = 2 * rng() - 1;
      const [c, s] = p(rng());
      const a = [Math.sqrt(1 - z * z) * c, Math.sqrt(1 - z * z) * s, z];
      const fa = a.map((v) => -v);
      check(Math.abs(Math.hypot(...fa) - 1) < 1e-12, 'p1 A：没有映进球面');
      minA = Math.min(minA, dist(a, fa));
      // C：两个圆盘互换
      const rad = Math.sqrt(rng());
      const [dc, ds] = p(rng());
      const left = rng() < 0.5;
      const q: Pt = [rad * dc + (left ? 0 : 3), rad * ds];
      const fq: Pt = left ? [q[0] + 3, q[1]] : [q[0] - 3, q[1]];
      check(Math.hypot(fq[0] - (left ? 3 : 0), fq[1]) <= 1 + 1e-12, 'p1 C：没有映进两个圆盘的并');
      minC = Math.min(minC, dist(q, fq));
      // E：抛物线上右移 1
      const x = 200 * rng() - 100;
      minE = Math.min(minE, dist([x, x * x], [x + 1, (x + 1) ** 2]));
      // B：椭圆闭区域与圆盘的同胚 (x,y) ↦ (x/2,y)，两边互逆、落点对
      const e: Pt = [2 * rad * dc, rad * ds];
      check(e[0] ** 2 / 4 + e[1] ** 2 <= 1 + 1e-12 && Math.hypot(e[0] / 2, e[1]) <= 1 + 1e-12, 'p1 B：同胚不对');
      // D：上半圆周与 [−1,1] 的同胚 (x,y) ↦ x，逆 x ↦ (x, √(1−x²))
      const u = 2 * rng() - 1;
      const back: Pt = [u, Math.sqrt(1 - u * u)];
      check(back[1] >= 0 && Math.abs(Math.hypot(...back) - 1) < 1e-12, 'p1 D：同胚不对');
    }
    for (let r = 0; r < 200; r++) {
      const cs = Array.from({ length: 6 }, () => [4 * rng() - 2, 8 * rng(), TAU * rng()]);
      const f = (x: number) =>
        Math.max(-1, Math.min(1, cs.reduce((a, [c, w, ph]) => a + c * Math.sin(w * x + ph), 0)));
      let found = false;
      for (let i = 0; i < 2000 && !found; i++) {
        const a = -1 + i / 1000;
        const b = -1 + (i + 1) / 1000;
        if ((f(a) - a) * (f(b) - b) <= 0) found = true;
      }
      check(found, 'p1 D：区间上没找到不动点');
    }
    const p1 = trueOptions([!(minA > 1.99), true, !(minC > 2.99), true, !(minE >= 1 - 1e-9)]);

    // ---------------- p2 ----------------
    const rot = ([x, y]: Pt): Pt => [-y, x];
    const hit = (from: Pt, through: Pt): Pt => {
      const u: Pt = [through[0] - from[0], through[1] - from[1]];
      const at = (t: number): Pt => [through[0] + t * u[0], through[1] + t * u[1]];
      let lo = 0;
      let hi = 1000;
      check(Math.hypot(...at(lo)) < 1 && Math.hypot(...at(hi)) > 1, 'p2：二分的两头不对');
      for (let i = 0; i < 200; i++) {
        const mid = (lo + hi) / 2;
        if (Math.hypot(...at(mid)) < 1) lo = mid;
        else hi = mid;
      }
      return at((lo + hi) / 2);
    };
    const x2: Pt = [1 / 5, 0];
    const p2 = hit(rot(x2), x2);
    check(dist(p2, hit(x2, rot(x2))) > 0.1, 'p2：和常见错答撞了');

    // ---------------- p3 ----------------
    const g = (k: number) => (t: number): Pt => p((k + 2) * t + 0.5 * Math.cos(TAU * t));
    const ks: number[] = [];
    for (let k = -8; k <= 8; k++) if (winding(g(k)) === 0) ks.push(k);
    check(ks.length === 1, `p3：圈数为 0 的 k 有 ${ks.length} 个`);
    const p3 = ks[0];
    for (let i = 0; i < 1000; i++) {
      const [x] = p(i / 1000);
      check(dist(p(x / 2), g(p3)(i / 1000)) < 1e-9, 'p3：造出的延伸在圆周上不等于 g');
    }

    // ---------------- p4 ----------------
    // A：圆盘上 (x,y) ↦ p(x)，把圆周分成 1000 段，每段都碰到
    const seen = new Set<number>();
    for (let i = 0; i <= 100_000; i++) {
      const x = -1 + i / 50_000;
      const [c, s] = p(x);
      seen.add(Math.floor((((Math.atan2(s, c) / TAU) % 1) + 1) % 1 * 1000) % 1000);
    }
    const a4 = seen.size === 1000;
    const b4 = winding((s) => p(s).map((v) => -v) as Pt) === 0;
    // C、D 由 r∘i = id 推出（见 notes）；E 的反例要求 ω₁ 的圈数不是 0
    const e4 = winding(p) === 0;
    const p4 = trueOptions([a4, b4, true, true, e4]);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
