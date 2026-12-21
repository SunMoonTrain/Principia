// 独立验算 math.topology.fundamental-group 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.fundamental-group.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Pt = [number, number];
type Path = (s: number) => Pt;
const EPS = 1e-9;

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

const dist = (p: Pt, q: Pt): number => Math.hypot(p[0] - q[0], p[1] - q[1]);
const lerp = (p: Pt, q: Pt): Path => (s) => [(1 - s) * p[0] + s * q[0], (1 - s) * p[1] + s * q[1]];

/** 道路的乘积（path-connectedness 的定义）：s ≤ 1/2 取 γ(2s)，否则 δ(2s−1)。接不上时报错。 */
function product(g: Path, d: Path): Path {
  if (dist(g(1), d(0)) > EPS) throw new Error('接不上');
  return (s) => (s <= 0.5 ? g(2 * s) : d(2 * s - 1));
}
/** 接得上就返回乘积，接不上返回 null（从左往右依次接）。 */
function tryChain(...segs: Path[]): Path | null {
  let acc = segs[0];
  for (const seg of segs.slice(1)) {
    if (dist(acc(1), seg(0)) > EPS) return null;
    acc = product(acc, seg);
  }
  return acc;
}
const reverse =
  (g: Path): Path =>
  (s) =>
    g(1 - s);
const constant =
  (x: Pt): Path =>
  () =>
    x;

/** 两条道路在 [0,1] 的 n+1 个点上逐点相同。 */
function samePath(a: Path, b: Path, n = 2000): boolean {
  for (let i = 0; i <= n; i++) if (dist(a(i / n), b(i / n)) > 1e-9) return false;
  return true;
}

export const verification: Verification = {
  lesson: 'math.topology.fundamental-group',
  notes: {
    p1:
      '照乘积的定义直接实现 γ·δ（前一半 γ(2s)，后一半 δ(2s−1)），接成 (α·β)·γ 和 α·(β·γ) 两条道路，在 s = 37.5/60 处取值，算两点的欧氏距离。' +
      '另查两张时刻表在 s = 0、1/2 以外的格点上确实走在同一条三角形线路上（像集相同）。',
    p2:
      '取 p = (0,0)、q = (2,0)、r = (0,2)，α、β、γ 是线段，δ 是以 p 为起点的小圆 (0.3(1−cos2πs), 0.3 sin2πs)。' +
      '每项从左往右逐段接，任一处终点不等于下一段起点就判「接不上」；接上的再看起点、终点是不是都是 p。括号只影响时间分配，不影响能不能接、起止点在哪。',
    p3:
      'A：在单位圆周上取一条不单调的道路 α（先往前、退一点、再走完），直接验证 (α·ᾱ)·α = α∘ψ，ψ 是 [0,1] 上 0→1→0→1 的折线、ψ(0)=0、ψ(1)=1，' +
      '由换参数（不要求单调）即道路同伦，所以对（另一种括号由结合律相同）。' +
      'B：论证：设 γ、δ 都从 x 到 y，γ·δ̄ 是以 x 为基点的环路，单连通时它的类是单位元；[γ] = [γ][δ̄][δ] = [δ]，对（无法数值穷举，按论证判）。' +
      'C：ℝ 里 α(s) = s，c₀·α 与 α 在 s = 1/2 处分别是 0、1/2，错。' +
      'D：群里 ab = e 推出 ba = e；在不交换的 S₃（6 个置换）上穷举 36 对核对，对。' +
      'E：ℝ 里 α(s) = s，两对 (α, ᾱ)、(ᾱ, α) 像集分别都是 [0,1]，乘积起点分别是 0、1，道路类里的道路起点相同，所以两类不同，错。',
    p4:
      '不套讲解的分点：取四条单射的道路首尾相接在 ℝ 上（α: 0→1，β: 1→2，γ: 2→3，δ: 3→4，都匀速），' +
      '这时 α·(β·(γ·δ)) 是 [0,1] → [0,4] 的严格增函数，φ(s) 由它的反函数在 ((α·β)·γ)·δ(s) 处取值唯一确定，二分求出。' +
      '再查这样得到的 φ 在 [1/4,1/2] 上确实是一次函数（三点共线），并换一组非匀速的单射道路（α(s)=s²、δ(s)=3+√s 等）重算，φ(3/8) 不变。',
  },
  compute() {
    // ---------------- p1 ----------------
    const a1: Path = (s) => [4 * s, 0];
    const b1: Path = (s) => [4, 3 * s];
    const g1: Path = (s) => [4 - 4 * s, 3 - 3 * s];
    const jia = product(product(a1, b1), g1);
    const yi = product(a1, product(b1, g1));
    const s1 = 37.5 / 60;
    const p1 = dist(jia(s1), yi(s1));
    // 两张时刻表走的是同一条线路：每一点都在三角形的三条边上
    const onRoute = (p: Pt) =>
      (Math.abs(p[1]) < EPS && p[0] >= -EPS && p[0] <= 4 + EPS) ||
      (Math.abs(p[0] - 4) < EPS && p[1] >= -EPS && p[1] <= 3 + EPS) ||
      Math.abs(3 * p[0] - 4 * p[1]) < 1e-7;
    for (let i = 0; i <= 400; i++) {
      if (!onRoute(jia(i / 400)) || !onRoute(yi(i / 400))) throw new Error('p1：时刻表跑出了线路');
    }

    // ---------------- p2 ----------------
    const P: Pt = [0, 0];
    const Q: Pt = [2, 0];
    const R: Pt = [0, 2];
    const al = lerp(P, Q);
    const be = lerp(Q, R);
    const ga = lerp(R, P);
    const de: Path = (s) => [0.3 * (1 - Math.cos(2 * Math.PI * s)), 0.3 * Math.sin(2 * Math.PI * s)];
    const loopAtP = (segs: Path[]): boolean => {
      const c = tryChain(...segs);
      return c !== null && dist(c(0), P) < EPS && dist(c(1), P) < EPS;
    };
    const p2 = trueOptions([
      loopAtP([be, al]),
      loopAtP([reverse(al), de, al]),
      loopAtP([al, be, ga]),
      loopAtP([de, al, be, ga]),
      loopAtP([al, reverse(al)]),
    ]);

    // ---------------- p3 ----------------
    // A：圆周上不单调的道路；(α·ᾱ)·α = α∘ψ
    const circ = (u: number): Pt => [Math.cos(u), Math.sin(u)];
    // θ' = 3 − 1.5π·sin2πs 在 s = 1/4 附近为负：往前、退一点、再往前
    const theta = (s: number) => 3 * s - 1.5 * Math.sin(Math.PI * s) ** 2;
    if (!(theta(0.3) < theta(0.2))) throw new Error('p3 A：θ 应当不单调');
    const alA: Path = (s) => circ(theta(s));
    const psi = (s: number) => (s <= 0.25 ? 4 * s : s <= 0.5 ? 2 - 4 * s : 2 * s - 1);
    const lhsA = product(product(alA, reverse(alA)), alA);
    const p3A = samePath(lhsA, (s) => alA(psi(s))) && psi(0) === 0 && psi(1) === 1;
    // B：按论证
    const p3B = true;
    // C
    const alC: Path = (s) => [s, 0];
    const cAl = product(constant([0, 0]), alC);
    const p3C = samePath(cAl, alC);
    // D：S3 上穷举
    const perms: number[][] = [
      [0, 1, 2],
      [0, 2, 1],
      [1, 0, 2],
      [1, 2, 0],
      [2, 0, 1],
      [2, 1, 0],
    ];
    const compose = (x: number[], y: number[]) => [0, 1, 2].map((i) => x[y[i]]);
    const isId = (x: number[]) => x[0] === 0 && x[1] === 1 && x[2] === 2;
    let p3D = true;
    let nonCommuting = false;
    for (const x of perms)
      for (const y of perms) {
        if (isId(compose(x, y)) && !isId(compose(y, x))) p3D = false;
        if (compose(x, y).join() !== compose(y, x).join()) nonCommuting = true;
      }
    if (!nonCommuting) throw new Error('p3 D：S3 应不交换');
    // E：起点不同的两个类
    const e1 = product(alC, reverse(alC));
    const e2 = product(reverse(alC), alC);
    const p3E = dist(e1(0), e2(0)) < EPS;
    const p3 = trueOptions([p3A, p3B, p3C, p3D, p3E]);

    // ---------------- p4 ----------------
    const phiAt = (segs: ((s: number) => number)[], s: number): number => {
      const [a, b, c, d] = segs;
      const P2 = (f: (s: number) => number, g: (s: number) => number) => (u: number) => (u <= 0.5 ? f(2 * u) : g(2 * u - 1));
      const former = P2(P2(P2(a, b), c), d);
      const latter = P2(a, P2(b, P2(c, d)));
      const target = former(s);
      let lo = 0;
      let hi = 1;
      for (let k = 0; k < 200; k++) {
        const m = (lo + hi) / 2;
        if (latter(m) < target) lo = m;
        else hi = m;
      }
      return (lo + hi) / 2;
    };
    const lin = [(s: number) => s, (s: number) => 1 + s, (s: number) => 2 + s, (s: number) => 3 + s];
    const curved = [(s: number) => s * s, (s: number) => 1 + Math.sin((Math.PI * s) / 2), (s: number) => 2 + s ** 3, (s: number) => 3 + Math.sqrt(s)];
    const p4 = phiAt(lin, 3 / 8);
    if (Math.abs(phiAt(curved, 3 / 8) - p4) > 1e-9) throw new Error('p4：换一组道路 φ(3/8) 变了');
    const [u0, u1, u2] = [0.3, 3 / 8, 0.45].map((s) => phiAt(lin, s));
    if (Math.abs((u1 - u0) / (3 / 8 - 0.3) - (u2 - u1) / (0.45 - 3 / 8)) > 1e-7) throw new Error('p4：φ 在这一段不是一次函数');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
