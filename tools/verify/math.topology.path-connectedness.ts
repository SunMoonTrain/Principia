// 独立验算 math.topology.path-connectedness 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.path-connectedness.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Pt = [number, number];
type Path = (s: number) => Pt;
const EPS = 1e-12;

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

const d2 = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1]);
const lerp = (p: Pt, q: Pt): Path => (s) => [(1 - s) * p[0] + s * q[0], (1 - s) * p[1] + s * q[1]];

/** 道路的乘积：s ≤ 1/2 取 γ(2s)，否则 δ(2s−1)。 */
const product =
  (g: Path, d: Path): Path =>
  (s) =>
    s <= 0.5 ? g(2 * s) : d(2 * s - 1);
/** 逆道路 γ̄(s) = γ(1−s)。 */
const reverse =
  (g: Path): Path =>
  (s) =>
    g(1 - s);
/** 依次走完若干段（按段数均分时间；只用来检查像落在集合里，时间怎样分不要紧）。 */
function chain(...segs: Path[]): Path {
  return (s) => {
    const k = Math.min(segs.length - 1, Math.floor(s * segs.length));
    return segs[k](s * segs.length - k);
  };
}

/** 道路在 [0,1] 的 4001 个点（含两端）上都落在集合里，首尾是给定的点；再查相邻采样点不跳（≤ 0.01）。 */
function pathStaysIn(member: (p: Pt) => boolean, g: Path, from: Pt, to: Pt): boolean {
  if (d2(g(0), from) > 1e-9 || d2(g(1), to) > 1e-9) return false;
  const N = 4000;
  let prev = g(0);
  for (let i = 0; i <= N; i++) {
    const p = g(i / N);
    if (!member(p)) return false;
    if (d2(p, prev) > 0.01) return false;
    prev = p;
  }
  return true;
}

/** 把集合分开的见证：连续函数 h、数 c，集合的采样点里没有 h = c 的（由集合的式子保证），两边都有点。 */
function separates(member: (p: Pt) => boolean, h: (p: Pt) => number, c: number, a: Pt, b: Pt): boolean {
  return member(a) && member(b) && h(a) < c && h(b) > c;
}

/** 单位圆盘内一组检验点（含圆周上的点、直径上的点）。 */
function diskSamples(cx: number, cy: number, r: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i <= 12; i++)
    for (let j = 0; j < 24; j++) {
      const rho = (r * i) / 12;
      const th = (2 * Math.PI * j) / 24;
      out.push([cx + rho * Math.cos(th), cy + rho * Math.sin(th)]);
    }
  return out;
}

export const verification: Verification = {
  lesson: 'math.topology.path-connectedness',
  notes: {
    p1:
      '每个区域写成 ℝ² 的子集的判定式（圆盘取半径 1，相切的两个圆盘圆心 (±1,0)，岛的圆心 (±2,0)、桥是 [−1,1]×{0}，湖是半径 1/2 的开圆盘，D 的河是 y = 0 上的直径，E 的河是正 x 轴上从圆心到 (1,0) 的半径，两端都去掉）。' +
      '道路连通的：取一个中心点，对区域里的每个检验点写出到中心点的折线或圆弧（B：先直走到桥头再过桥；C：先沿半径走到 r = 3/4 再沿圆弧；E：极坐标 0 < r ≤ 1、0 < θ < 2π，极径、极角各自线性地变到 (−1/2,0)，绕着泉眼走），在 4001 个采样点上逐点核对落在区域里。' +
      '不道路连通的：找连续函数 h 和数 c，区域里没有 h = c 的点、两边都有点，这是分离，由道路连通推出连通即可排除；A 取 h = x、c = 0（切点不在里面），D 取 h = y、c = 0（整条直径连端点都去掉）。',
    p2:
      '早上是 γ·δ；晚上原路返回、两段各一半时间，先倒着坐公交再倒着坐地铁，是 δ̄·γ̄（γ̄·δ̄ 首尾接不上：γ̄(1) = (0,0) ≠ δ̄(0) = (2,0)，脚本里核对）。' +
      '照乘积、逆道路的定义写成函数求值：(γ·δ)(3/4) = δ(1/2)，(δ̄·γ̄)(3/4) = γ̄(1/2) = γ(1/2)；先核对 γ(1) = δ(0) = (1,1)，乘积有定义。',
    p3:
      'G₊、G₋ 各是区间在 t ↦ (t, sin(1/t)) 下的连续像，道路连通（任两点沿参数走）；I 是线段，道路连通。所以至多 3 组。' +
      '不同组：G₊ 与 G₋ 之间的道路由介值定理要经过 x = 0，即经过 I，只需 I 与 G₊ 之间没有道路。设 γ = (u,v) 从 I 到 G₊，s₀ 为 u⁻¹(0) 的上确界（闭集，含于其中），s > s₀ 时 u ≠ 0、由介值定理 u > 0；v 在 s₀ 连续，取 s₁ 使 |v − v(s₀)| < 1/2，u 在 [s₀,s₁] 上取遍 (0,u(s₁)]，其中有 1/(π/2+2kπ)、1/(3π/2+2kπ)，v 取到 ±1，矛盾。' +
      '数值上只核对那一步：对若干 u(s₁) 求出满足 1/(π/2+2kπ) < u(s₁) 的 k，两点都小于 u(s₁)，sin(1/·) 分别是 1、−1。',
    p4:
      'A：h(x,y) = xy 连续，沿集合里的道路 h∘γ 只取有理值，而 [0,1] 的连续像是区间，含两个不同的有理数就含无理数，所以 h 沿道路不变；(1,1) 处 h = 1、(0,0) 处 h = 0，连不起来（{xy < √2}、{xy > √2} 甚至把它分开，不连通）。' +
      'B：γ 连到 x、y，f∘γ 是 f(X) 里连到 f(x)、f(y) 的道路，对；在 X = [0,1]、f(t) = (cos 7t, sin 3t) 上采样核对。' +
      'C：领结形（圆心 (±1,0)、半径 1 的两个闭圆盘之并）经切点 (0,0) 道路连通；内部是两个开圆盘，不含切点，h = x、c = 0 分开，错。' +
      'D：两个道路连通集 A、B 有公共点 p，任两点各自连到 p 再接起来（逆道路与乘积），对；在两条相交线段的并上采样核对。' +
      'E：X 道路连通推出连通，f(X) 是连通集的连续像、连通，ℝ 的连通集是区间（∅ 也算区间，X = ∅ 时 f(X) = ∅），对。',
  },
  compute() {
    // ---------------- p1 ----------------
    const inClosedDisk = (p: Pt, c: Pt, r: number) => d2(p, c) <= r + EPS;
    const inOpenDisk = (p: Pt, c: Pt, r: number) => d2(p, c) < r - EPS;
    const O: Pt = [0, 0];

    // A：圆心 (±1,0)、半径 1 的两个开圆盘
    const memA = (p: Pt) => inOpenDisk(p, [-1, 0], 1) || inOpenDisk(p, [1, 0], 1);
    if (memA(O)) throw new Error('p1 A：切点不应在里面');
    const p1A = !separates(memA, (p) => p[0], 0, [-1, 0], [1, 0]);

    // B：圆心 (±2,0)、半径 1 的两个闭圆盘加桥 [−1,1]×{0}
    const onBridge = (p: Pt) => Math.abs(p[1]) <= EPS && p[0] >= -1 - EPS && p[0] <= 1 + EPS;
    const memB = (p: Pt) => inClosedDisk(p, [-2, 0], 1) || inClosedDisk(p, [2, 0], 1) || onBridge(p);
    let p1B = true;
    for (const p of [...diskSamples(-2, 0, 1), ...diskSamples(2, 0, 1)]) {
      const head: Pt = p[0] < 0 ? [-1, 0] : [1, 0];
      if (!pathStaysIn(memB, chain(lerp(p, head), lerp(head, O)), p, O)) p1B = false;
    }

    // C：闭圆盘挖去中间半径 1/2 的开圆盘
    const memC = (p: Pt) => inClosedDisk(p, O, 1) && !inOpenDisk(p, O, 0.5);
    let p1C = true;
    const hubC: Pt = [0.75, 0];
    for (const p of diskSamples(0, 0, 1).filter(memC)) {
      const r = Math.hypot(p[0], p[1]);
      const th = Math.atan2(p[1], p[0]);
      const radial: Path = (s) => {
        const rr = (1 - s) * r + s * 0.75;
        return [rr * Math.cos(th), rr * Math.sin(th)];
      };
      const arc: Path = (s) => [0.75 * Math.cos((1 - s) * th), 0.75 * Math.sin((1 - s) * th)];
      if (!pathStaysIn(memC, chain(radial, arc), p, hubC)) p1C = false;
    }

    // D：闭圆盘去掉整条直径（y = 0，含两端）
    const memD = (p: Pt) => inClosedDisk(p, O, 1) && p[1] !== 0;
    const p1D = !separates(memD, (p) => p[1], 0, [0, -0.5], [0, 0.5]);

    // E：闭圆盘去掉一条半径 {(x,0) : 0 ≤ x ≤ 1}（连同圆心和圆周上的那一端）
    const onRadius = (p: Pt) => p[1] === 0 && p[0] >= 0 && p[0] <= 1;
    const memE = (p: Pt) => inClosedDisk(p, O, 1) && !onRadius(p);
    if (memE(O) || memE([1, 0])) throw new Error('p1 E：圆心和河口应去掉');
    let p1E = true;
    // 中心点取 (−1/2, 0)；每个检验点沿 (r, θ) 的线段走过去，θ 取在 (0, 2π) 里，r 在 (0, 1] 里
    const hubE: Pt = [-0.5, 0];
    const polar = (p: Pt): [number, number] => {
      let th = Math.atan2(p[1], p[0]);
      if (th <= 0) th += 2 * Math.PI; // 正 x 轴上的点已去掉，θ 落在 (0, 2π)
      return [Math.hypot(p[0], p[1]), th];
    };
    const [rh, thh] = polar(hubE);
    for (const p of diskSamples(0, 0, 1).filter(memE)) {
      const [r0, th0] = polar(p);
      const g: Path = (s) => {
        const r = (1 - s) * r0 + s * rh;
        const th = (1 - s) * th0 + s * thh;
        return s === 0 ? p : s === 1 ? hubE : [r * Math.cos(th), r * Math.sin(th)];
      };
      if (!pathStaysIn(memE, g, p, hubE)) p1E = false;
    }
    // 对照：同样的走法若允许 θ = 0（即穿过河）会落到河上
    if (memE([0.5, 0])) throw new Error('p1 E：河上的点应不在区域里');
    const p1 = trueOptions([p1A, p1B, p1C, p1D, p1E]);

    // ---------------- p2 ----------------
    const gamma: Path = (s) => [s, s * s];
    const delta: Path = (s) => [1 + s, 1 - s];
    if (d2(gamma(1), delta(0)) > 0) throw new Error('p2：γ(1) 应等于 δ(0)');
    const go = product(gamma, delta)(0.75);
    const back = product(reverse(delta), reverse(gamma))(0.75);
    if (d2(reverse(delta)(1), reverse(gamma)(0)) > 0) throw new Error('p2：回程应首尾相接');
    if (d2(reverse(gamma)(1), reverse(delta)(0)) === 0) throw new Error('p2：γ̄·δ̄ 应首尾接不上');

    // ---------------- p3 ----------------
    // 三块各自道路连通（参数化），至多 3 组；下面核对讲解证明的那一步对任意小的 u(s₁) 都走得通
    for (const u1 of [0.5, 0.1, 0.01, 1e-3, 1e-5]) {
      let k = 1;
      while (1 / (Math.PI / 2 + 2 * k * Math.PI) >= u1) k++;
      const a = 1 / (Math.PI / 2 + 2 * k * Math.PI);
      const b = 1 / ((3 * Math.PI) / 2 + 2 * k * Math.PI);
      if (!(a < u1 && b < a)) throw new Error('p3：两点应都在 (0,u(s₁)) 里');
      if (Math.abs(Math.sin(1 / a) - 1) > 1e-6 || Math.abs(Math.sin(1 / b) + 1) > 1e-6) throw new Error('p3：sin(1/u) 应取 ±1');
    }
    // G₊ 到 G₋ 的道路横坐标要变号，由介值定理过 x = 0，即过 I；I 与 G₊（G₋ 对称）之间没有道路
    const p3 = 3;

    // ---------------- p4 ----------------
    // A
    const hA = (p: Pt) => p[0] * p[1];
    if (!(hA([1, 1]) === 1 && hA(O) === 0)) throw new Error('p4 A');
    // 两个不同的有理数 a < b 之间有无理数 a + (b−a)/√2，所以 h∘γ 不变，(1,1) 与 (0,0) 连不起来
    const p4A = false;
    // B：X = [0,1]，f(t) = (cos 7t, sin 3t)，f∘γ 首尾是 f(x)、f(y)，像在 f(X) 里
    const f = (t: number): Pt => [Math.cos(7 * t), Math.sin(3 * t)];
    let p4B = true;
    for (const [x, y] of [
      [0, 1],
      [0.2, 0.9],
      [0.7, 0.1],
    ]) {
      const g: Path = (s) => f((1 - s) * x + s * y);
      const inImage = (p: Pt) => {
        // p 是 f 在 [0,1] 某点的值：在细网格上找最近的
        let best = Infinity;
        for (let i = 0; i <= 20000; i++) best = Math.min(best, d2(p, f(i / 20000)));
        return best < 1e-3;
      };
      for (let i = 0; i <= 50; i++) if (!inImage(g(i / 50))) p4B = false;
    }
    // C：领结形
    const bow = (p: Pt) => inClosedDisk(p, [-1, 0], 1) || inClosedDisk(p, [1, 0], 1);
    if (!pathStaysIn(bow, chain(lerp([-1, 0], O), lerp(O, [1, 0])), [-1, 0], [1, 0])) throw new Error('p4 C：领结形应道路连通');
    const interior = (p: Pt) => inOpenDisk(p, [-1, 0], 1) || inOpenDisk(p, [1, 0], 1);
    const p4C = !separates(interior, (p) => p[0], 0, [-1, 0], [1, 0]);
    // D：两条线段 [(−1,0),(1,0)]、[(0,−1),(0,1)] 交于原点
    const cross = (p: Pt) => (Math.abs(p[1]) <= EPS && Math.abs(p[0]) <= 1) || (Math.abs(p[0]) <= EPS && Math.abs(p[1]) <= 1);
    const p4D = pathStaysIn(cross, product(lerp([1, 0], O), lerp(O, [0, -1])), [1, 0], [0, -1]);
    // E：道路连通 ⇒ 连通，ℝ 的连通集是区间（含 ∅、单点）
    const p4E = true;
    const p4 = trueOptions([p4A, p4B, p4C, p4D, p4E]);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [go[0], go[1], back[0], back[1]] },
      p3: { type: 'number', value: p3 },
      p4: { type: 'choice', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
