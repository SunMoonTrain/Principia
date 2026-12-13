// 独立验算 math.abstract-algebra.class-equation 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套类方程、轮换型的计数公式：群都真造出来，共轭类逐个共轭收集，中心化子逐个查交换。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.class-equation.ts
//
// 造法：
// - S_n：{0,…,n−1} 的全部置换（数组 p，p[i] 是 i 的像），乘积 ab = a∘b，先做右边。
// - 平面图形的对称（D_3、D_4、D_5）：用 2×2 正交矩阵，r 是逆时针转 360°/n，s 是关于竖直轴的反射 (x, y) ↦ (−x, y)，
//   和 groups、cosets-lagrange 例 1 的约定一致（D_3 的位置 1 在正上方，s 不动它）。
// - 三维的对称操作（BF₃ 的 D₃ₕ、立方体的旋转）：3×3 正交矩阵，由点集定出（见 orthoOf）。
//
// 另外顺带核讲解、例题、图和难题、思考题里的数（不对时直接抛错，不参与比对）：
// - 讲解：D_3 里 srs⁻¹ = r²、rsr⁻¹ = r²s、r(r²s)r⁻¹ = rs；共轭类 {e}、{r,r²}、{s,rs,r²s}，C(r) = ⟨r⟩；共轭作用满足作用的两条；
//   Z(G) 是正规子群（在 D_3、D_4、D_5、S_4、D₃ₕ、立方体旋转群上逐个核）；S_4 按轮换型 1+6+3+8+6，和共轭类一一对应；
//   S_n（n ≤ 6）里「共轭 ⇔ 轮换型相同」逐对核；Z(S_n) = {e}（n = 3..6）。
// - 例 1、图 d4-classes.svg：D_4 的 5 个类，中心 {e, r²}，srs⁻¹ = r³，r(r^k s)r⁻¹ = r²(r^k s)，
//   s 的轴竖直、r²s 水平、rs 左上到右下、r³s 右上到左下（图里虚线的方向从 SVG 读出来核）。
// - 化学的表头：NH₃ 的 C₃ᵥ 1、2、3；BrF₅ 的 C₄ᵥ（正方形的 8 个对称）1、2、1、2、2；BF₃ 的 D₃ₕ 按操作的种类
//   E、2C₃、3C₂、σₕ、2S₃、3σᵥ（种类由行列式、迹、是否把 z 换号定）和共轭类一一对应。
// - 难题、思考题（读过 problems.yaml 以后补的）：见文件末尾 checkHardProblems 的注释。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

// ---------------------------------------------------------------------------
// 一般的有限群：元素列表 + 乘法 + 键
// ---------------------------------------------------------------------------
interface Group<T> {
  els: T[];
  mul: (a: T, b: T) => T;
  key: (a: T) => string;
}
const cache = new WeakMap<object, { e: unknown; inv: Map<string, unknown> }>();
function info<T>(G: Group<T>) {
  let c = cache.get(G);
  if (!c) {
    const e = G.els.find((x) => G.els.slice(0, 8).every((y) => G.key(G.mul(x, y)) === G.key(y)) && G.key(G.mul(x, x)) === G.key(x))!;
    if (!G.els.every((y) => G.key(G.mul(e, y)) === G.key(y) && G.key(G.mul(y, e)) === G.key(y))) throw new Error('单位元找错了');
    const inv = new Map<string, unknown>();
    const ek = G.key(e);
    for (const a of G.els) inv.set(G.key(a), G.els.find((b) => G.key(G.mul(a, b)) === ek));
    c = { e, inv };
    cache.set(G, c);
  }
  return c as { e: T; inv: Map<string, T> };
}
function identityOf<T>(G: Group<T>): T {
  return info(G).e;
}
function invOf<T>(G: Group<T>, a: T): T {
  return info(G).inv.get(G.key(a))!;
}
function conjClasses<T>(G: Group<T>): T[][] {
  const seen = new Set<string>();
  const out: T[][] = [];
  for (const x of G.els) {
    if (seen.has(G.key(x))) continue;
    const cl = new Map<string, T>();
    for (const g of G.els) {
      const y = G.mul(G.mul(g, x), invOf(G, g));
      cl.set(G.key(y), y);
    }
    [...cl.keys()].forEach((k) => seen.add(k));
    out.push([...cl.values()]);
  }
  return out;
}
function centralizer<T>(G: Group<T>, x: T): T[] {
  return G.els.filter((g) => G.key(G.mul(g, x)) === G.key(G.mul(x, g)));
}
function center<T>(G: Group<T>): T[] {
  return G.els.filter((z) => G.els.every((g) => G.key(G.mul(g, z)) === G.key(G.mul(z, g))));
}
/** 中心是正规子群：含单位元、对 ab⁻¹ 封闭、对共轭封闭。 */
function checkCenterNormal<T>(G: Group<T>, name: string) {
  const Z = center(G);
  const inZ = (a: T) => Z.some((z) => G.key(z) === G.key(a));
  if (!inZ(identityOf(G))) throw new Error(`${name}：中心应含单位元`);
  for (const a of Z) for (const b of Z) if (!inZ(G.mul(a, invOf(G, b)))) throw new Error(`${name}：中心对 ab⁻¹ 不封闭`);
  for (const g of G.els) for (const z of Z) if (!inZ(G.mul(G.mul(g, z), invOf(G, g)))) throw new Error(`${name}：中心不正规`);
  // 自成一类 ⇔ 在中心里
  const singles = conjClasses(G).filter((c) => c.length === 1).map((c) => G.key(c[0])).sort();
  if (singles.join('|') !== Z.map(G.key).sort().join('|')) throw new Error(`${name}：自成一类的元素应正好是中心`);
  // 类方程：各类大小之和 = |G|，每类大小整除 |G|，等于中心化子的指数
  for (const c of conjClasses(G)) {
    if (G.els.length % c.length !== 0) throw new Error(`${name}：类的大小应整除 |G|`);
    if (c.length * centralizer(G, c[0]).length !== G.els.length) throw new Error(`${name}：|Cl(x)|·|C(x)| 应等于 |G|`);
  }
}
const classSizes = <T>(G: Group<T>) =>
  conjClasses(G)
    .map((c) => c.length)
    .sort((a, b) => a - b);

// ---------------------------------------------------------------------------
// 对称群 S_n
// ---------------------------------------------------------------------------
type Perm = number[];
const compose = (a: Perm, b: Perm): Perm => b.map((x) => a[x]); // a∘b：先做 b
function allPerms(n: number): Perm[] {
  const out: Perm[] = [];
  const rec = (a: number[], used: boolean[]) => {
    if (a.length === n) {
      out.push([...a]);
      return;
    }
    for (let i = 0; i < n; i++)
      if (!used[i]) {
        used[i] = true;
        a.push(i);
        rec(a, used);
        a.pop();
        used[i] = false;
      }
  };
  rec([], []);
  return out;
}
const S = (n: number): Group<Perm> => ({ els: allPerms(n), mul: compose, key: (p) => p.join(',') });
/** 轮换型：沿 i → p(i) → … 走出每个圈的长度，不动点记 1，从大到小。 */
function cycleType(p: Perm): string {
  const seen = new Array<boolean>(p.length).fill(false);
  const lens: number[] = [];
  for (let i = 0; i < p.length; i++) {
    if (seen[i]) continue;
    let len = 0;
    for (let j = i; !seen[j]; j = p[j]) {
      seen[j] = true;
      len++;
    }
    lens.push(len);
  }
  return lens.sort((a, b) => b - a).join(',');
}
/** 由不相交的轮换（1 起的编号）造 S_n 的元素。 */
function fromCycles(n: number, cycles: number[][]): Perm {
  const p = Array.from({ length: n }, (_, i) => i);
  for (const c of cycles) c.forEach((a, i) => (p[a - 1] = c[(i + 1) % c.length] - 1));
  return p;
}

// ---------------------------------------------------------------------------
// 矩阵表示的对称
// ---------------------------------------------------------------------------
type M = number[]; // 按行存
// 乘法里只把很小的数归零，不截位（截位会累积，r³ 凑不回单位阵）；比较用的键取 5 位小数
const round = (x: number) => (Math.abs(x) < 1e-9 ? 0 : x);
function matMul(d: number) {
  return (a: M, b: M): M => {
    const c = new Array<number>(d * d).fill(0);
    for (let i = 0; i < d; i++) for (let j = 0; j < d; j++) for (let k = 0; k < d; k++) c[d * i + j] += a[d * i + k] * b[d * k + j];
    return c.map(round);
  };
}
const mkey = (m: M) => m.map((x) => (Math.abs(x) < 1e-6 ? 0 : x).toFixed(5)).join(',');

/** 正 n 边形的对称 D_n：r 逆时针转 360°/n，s 关于竖直轴反射，元素 r^k s^j。 */
function dihedral(n: number) {
  const t = (2 * Math.PI) / n;
  const r: M = [Math.cos(t), -Math.sin(t), Math.sin(t), Math.cos(t)].map(round);
  const s: M = [-1, 0, 0, 1];
  const e: M = [1, 0, 0, 1];
  const mul = matMul(2);
  const pow = (a: M, k: number) => {
    let x = e;
    for (let i = 0; i < k; i++) x = mul(x, a);
    return x;
  };
  const els: M[] = [];
  for (let j = 0; j < 2; j++) for (let k = 0; k < n; k++) els.push(j ? mul(pow(r, k), s) : pow(r, k));
  return { G: { els, mul, key: mkey } as Group<M>, r, s, e, pow, mul };
}

/** 三维点集 P 的全部正交对称（含反射时 improper = true）：由两点 p、q 的去处和 p×q 的去处（可差一个负号）定出。 */
type V = [number, number, number];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const apply3 = (m: M, v: V): V => [
  m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
  m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
  m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
];
const near = (a: V, b: V) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 1e-6;
function inv3(a: V, b: V, c: V): M {
  const det = dot(a, cross(b, c));
  const r0 = cross(b, c).map((x) => x / det);
  const r1 = cross(c, a).map((x) => x / det);
  const r2 = cross(a, b).map((x) => x / det);
  return [...r0, ...r1, ...r2];
}
const fromCols = (a: V, b: V, c: V): M => [a[0], b[0], c[0], a[1], b[1], c[1], a[2], b[2], c[2]];
function orthoOf(P: V[], improper: boolean): M[] {
  const mul = matMul(3);
  const p = P[0];
  const q = P.find((x) => Math.hypot(...cross(p, x)) > 1e-6)!;
  const B = inv3(p, q, cross(p, q));
  const out: M[] = [];
  for (const p2 of P)
    for (const q2 of P) {
      if (Math.abs(dot(p2, p2) - dot(p, p)) > 1e-9 || Math.abs(dot(q2, q2) - dot(q, q)) > 1e-9) continue;
      if (Math.abs(dot(p2, q2) - dot(p, q)) > 1e-9) continue;
      for (const sg of improper ? [1, -1] : [1]) {
        const c = cross(p2, q2).map((x) => sg * x) as V;
        const m = mul(fromCols(p2, q2, c), B);
        if (P.every((x) => P.some((y) => near(apply3(m, x), y))) && !out.some((n) => mkey(n) === mkey(m))) out.push(m);
      }
    }
  return out;
}
const det3 = (m: M) => m[0] * (m[4] * m[8] - m[5] * m[7]) - m[1] * (m[3] * m[8] - m[5] * m[6]) + m[2] * (m[3] * m[7] - m[4] * m[6]);
const tr3 = (m: M) => m[0] + m[4] + m[8];

// ---------------------------------------------------------------------------
// 讲解、例题、图
// ---------------------------------------------------------------------------
function checkLesson() {
  // D_3（氨分子）
  const D3 = dihedral(3);
  const { r, s, mul, pow } = D3;
  const sInv = invOf(D3.G, s);
  const rInv = invOf(D3.G, r);
  const k = mkey;
  if (k(mul(s, r)) !== k(mul(pow(r, 2), s))) throw new Error('D3：sr = r²s');
  if (k(mul(mul(s, r), sInv)) !== k(pow(r, 2))) throw new Error('D3：srs⁻¹ = r²');
  if (k(mul(mul(r, s), rInv)) !== k(mul(pow(r, 2), s))) throw new Error('D3：rsr⁻¹ = r²s');
  if (k(mul(mul(r, mul(pow(r, 2), s)), rInv)) !== k(mul(r, s))) throw new Error('D3：r(r²s)r⁻¹ = rs');
  // s 不动位置 1（正上方）
  if (s[0] * 0 + s[1] * 1 !== 0 || s[3] !== 1) throw new Error('D3：s 应不动正上方的位置 1');
  if (classSizes(D3.G).join(',') !== '1,2,3') throw new Error('D3：类应为 1、2、3');
  const Cr = centralizer(D3.G, r).map(k).sort();
  if (Cr.join('|') !== [D3.e, r, pow(r, 2)].map(k).sort().join('|')) throw new Error('D3：C(r) = ⟨r⟩');
  const clR = conjClasses(D3.G).find((c) => c.some((x) => k(x) === k(r)))!;
  if (clR.map(k).sort().join('|') !== [r, pow(r, 2)].map(k).sort().join('|')) throw new Error('D3：Cl(r) = {r, r²}');
  if (center(D3.G).length !== 1) throw new Error('D3：中心只有 e');
  // 共轭作用满足两条
  for (const g of D3.G.els)
    for (const h of D3.G.els)
      for (const x of D3.G.els) {
        const act = (a: M, y: M) => mul(mul(a, y), invOf(D3.G, a));
        if (k(act(g, act(h, x))) !== k(act(mul(g, h), x))) throw new Error('共轭作用 (2)');
      }
  checkCenterNormal(D3.G, 'D3');

  // D_4（例 1、图）
  const D4 = dihedral(4);
  const r4 = D4.r;
  const s4 = D4.s;
  const m4 = D4.mul;
  const p4 = D4.pow;
  if (k(m4(m4(s4, r4), invOf(D4.G, s4))) !== k(p4(r4, 3))) throw new Error('D4：srs⁻¹ = r³');
  for (let j = 0; j < 4; j++) {
    const x = m4(p4(r4, j), s4);
    if (k(m4(m4(r4, x), invOf(D4.G, r4))) !== k(m4(p4(r4, 2), x))) throw new Error('D4：r(r^k s)r⁻¹ = r²(r^k s)');
  }
  const Z4 = center(D4.G).map(k).sort();
  if (Z4.join('|') !== [D4.e, p4(r4, 2)].map(k).sort().join('|')) throw new Error('D4：中心 {e, r²}');
  const cls4 = conjClasses(D4.G).map((c) => c.map(k).sort().join('|')).sort();
  const want4 = [[D4.e], [p4(r4, 2)], [r4, p4(r4, 3)], [s4, m4(p4(r4, 2), s4)], [m4(r4, s4), m4(p4(r4, 3), s4)]]
    .map((c) => c.map(k).sort().join('|'))
    .sort();
  if (cls4.join('/') !== want4.join('/')) throw new Error('D4：5 个类应是 {e}、{r²}、{r,r³}、{s,r²s}、{rs,r³s}');
  if (centralizer(D4.G, r4).length !== 4 || centralizer(D4.G, s4).length !== 4) throw new Error('D4：C(r)、C(s) 各 4 个');
  checkCenterNormal(D4.G, 'D4');
  // 各翻折的对称轴方向（数学坐标，y 朝上）：不动的方向 v，Mv = v
  const axisOf = (m: M): [number, number] => {
    for (const v of [
      [0, 1],
      [1, 0],
      [1, 1],
      [1, -1],
    ] as [number, number][])
      if (Math.abs(m[0] * v[0] + m[1] * v[1] - v[0]) < 1e-9 && Math.abs(m[2] * v[0] + m[3] * v[1] - v[1]) < 1e-9) return v;
    throw new Error('找不到对称轴');
  };
  const axes = {
    s: axisOf(s4).join(','),
    r2s: axisOf(m4(p4(r4, 2), s4)).join(','),
    rs: axisOf(m4(r4, s4)).join(','),
    r3s: axisOf(m4(p4(r4, 3), s4)).join(','),
  };
  // s 竖直 (0,1)，r²s 水平 (1,0)，rs 沿 (1,−1)（左上到右下），r³s 沿 (1,1)（左下到右上）
  if (axes.s !== '0,1' || axes.r2s !== '1,0' || axes.rs !== '1,-1' || axes.r3s !== '1,1') throw new Error(`D4 翻折的轴：${JSON.stringify(axes)}`);
  checkSvg();

  // S_4 的表、S_n 的定理
  const S4 = S(4);
  const byType = new Map<string, number>();
  for (const p of S4.els) byType.set(cycleType(p), (byType.get(cycleType(p)) ?? 0) + 1);
  const table = ['1,1,1,1', '2,1,1', '2,2', '3,1', '4'].map((t) => byType.get(t));
  if (table.join(',') !== '1,6,3,8,6') throw new Error(`S4 表：${table}`);
  if (byType.size !== 5) throw new Error('S4 应有 5 种轮换型');
  if (classSizes(S4).join(',') !== '1,3,6,6,8') throw new Error('S4：类应为 1、3、6、6、8');
  checkCenterNormal(S4, 'S4');
  for (let n = 1; n <= 6; n++) {
    const G = S(n);
    for (const c of conjClasses(G)) if (new Set(c.map(cycleType)).size !== 1) throw new Error(`S${n}：一个类里轮换型应相同`);
    const types = conjClasses(G).map((c) => cycleType(c[0]));
    if (new Set(types).size !== types.length) throw new Error(`S${n}：不同类的轮换型应不同`);
    if (n >= 3 && center(G).length !== 1) throw new Error(`S${n}：中心只有 e`);
  }
  // S_3：1 + 3 + 2
  if (classSizes(S(3)).join(',') !== '1,2,3') throw new Error('S3：1+3+2');

  // C₄ᵥ（BrF₅）：4 个 F 在 (±1, 0, 0)、(0, ±1, 0)，轴上的 F 在 (0, 0, 1)，Br 在原点附近的轴上（不影响对称）
  const brf5: V[] = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1.7],
  ];
  const C4v = orthoOf(brf5, true);
  const C4vG: Group<M> = { els: C4v, mul: matMul(3), key: mkey };
  if (C4v.length !== 8) throw new Error(`C4v 应有 8 个操作，得 ${C4v.length}`);
  if (classSizes(C4vG).join(',') !== '1,1,2,2,2') throw new Error('C4v：1、1、2、2、2');
  // 镜面过两个相对 F（含 x 轴或 y 轴）的一类，夹在中间的一类
  const mirrors = C4v.filter((m) => det3(m) < 0);
  const throughF = (m: M) => near(apply3(m, [1, 0, 0]), [1, 0, 0]) || near(apply3(m, [0, 1, 0]), [0, 1, 0]);
  for (const c of conjClasses(C4vG)) {
    const ms = c.filter((m) => det3(m) < 0);
    if (ms.length && new Set(ms.map(throughF)).size !== 1) throw new Error('C4v：σv、σd 应各成一类');
  }
  if (mirrors.length !== 4) throw new Error('C4v：4 个镜面');
  // NH₃ 的 C₃ᵥ：三个 H 在 z = 0 的平面上，N 在轴上
  const nh3: V[] = [0, 1, 2].map((i) => [Math.cos(Math.PI / 2 + (2 * Math.PI * i) / 3), Math.sin(Math.PI / 2 + (2 * Math.PI * i) / 3), 0] as V);
  nh3.push([0, 0, 0.4]);
  const C3v = orthoOf(nh3, true);
  if (C3v.length !== 6 || classSizes({ els: C3v, mul: matMul(3), key: mkey }).join(',') !== '1,2,3') throw new Error('C3v：6 个，1、2、3');
  // 立方体的旋转：5 类 1+3+6+6+8；面心轴的 9 个分成 6（转 ±90°）+ 3（转 180°）
  checkCubeClasses();
}

/** 从 SVG 读出翻折的虚线方向，和名字对上。 */
function checkSvg() {
  const svg = fs.readFileSync(path.join(ROOT, 'content/math/abstract-algebra/class-equation/d4-classes.svg'), 'utf8');
  const lines = [...svg.matchAll(/<line x1="(\d+)" y1="(\d+)" x2="(\d+)" y2="(\d+)"/g)].map((m) => m.slice(1).map(Number));
  const labels = [...svg.matchAll(/<text x="(\d+)" y="122">([^<]+)<\/text>/g)].map((m) => ({ x: Number(m[1]), t: m[2] }));
  const labelAt = (x: number) => labels.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a)).t;
  // SVG 的 y 朝下：dy/dx > 0 是左上到右下
  const dir = (l: number[]) => {
    const dx = l[2] - l[0];
    const dy = l[3] - l[1];
    if (dx === 0) return 'v';
    if (dy === 0) return 'h';
    return dx * dy > 0 ? '\\' : '/';
  };
  const got = lines.map((l) => `${labelAt((l[0] + l[2]) / 2)}:${dir(l)}`).join(' ');
  if (got !== 's:v r²s:h rs:\\ r³s:/') throw new Error(`图里翻折的虚线：${got}`);
  // 框：转角写在方框中间
  const angles = [...svg.matchAll(/<text x="(\d+)" y="84">([^<]+)<\/text>/g)].map((m) => `${labelAt(Number(m[1]))}:${m[2]}`).join(' ');
  if (angles !== 'e:0° r²:180° r:90° r³:270°') throw new Error(`图里的转角：${angles}`);
}

function checkCubeClasses() {
  const verts: V[] = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) verts.push([x, y, z]);
  const R = orthoOf(verts, false).filter((m) => det3(m) > 0);
  const G: Group<M> = { els: R, mul: matMul(3), key: mkey };
  if (R.length !== 24) throw new Error('立方体的旋转 24 个');
  if (classSizes(G).join(',') !== '1,3,6,6,8') throw new Error(`立方体：类应为 1、3、6、6、8，得 ${classSizes(G)}`);
  // 面心轴的旋转：转轴是坐标轴；转 90°/270° 的迹 1，转 180° 的迹 −1 且是对角阵
  const isFaceAxis = (m: M) => {
    const t = tr3(m);
    if (Math.abs(t - 3) < 1e-9) return null;
    for (const ax of [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ] as V[])
      if (near(apply3(m, ax), ax)) return Math.abs(t - 1) < 1e-9 ? 'q' : Math.abs(t + 1) < 1e-9 ? 'h' : null;
    return null;
  };
  const face = R.filter((m) => isFaceAxis(m));
  if (face.length !== 9) throw new Error('面心轴 9 个');
  for (const c of conjClasses(G)) {
    const kinds = new Set(c.map(isFaceAxis));
    if (c.some((m) => isFaceAxis(m)) && kinds.size !== 1) throw new Error('面心轴的旋转跨类');
  }
  const q = conjClasses(G).find((c) => c.some((m) => isFaceAxis(m) === 'q'))!;
  const h = conjClasses(G).find((c) => c.some((m) => isFaceAxis(m) === 'h'))!;
  if (q.length !== 6 || h.length !== 3) throw new Error('面心轴：6（±90°）+ 3（180°）');
  // 绕 x 轴转 90° 和绕 z 轴转 90° 共轭；同一轴的 90°、270° 共轭
  const rx: M = [1, 0, 0, 0, 0, -1, 0, 1, 0];
  const rz: M = [0, -1, 0, 1, 0, 0, 0, 0, 1];
  const rz3 = G.mul(G.mul(rz, rz), rz);
  const same = (a: M, b: M) => conjClasses(G).some((c) => c.some((m) => mkey(m) === mkey(a)) && c.some((m) => mkey(m) === mkey(b)));
  if (!same(rx, rz) || !same(rz, rz3)) throw new Error('立方体：x 轴 90° ~ z 轴 90° ~ z 轴 270°');
  checkCenterNormal(G, '立方体');
}

// ---------------------------------------------------------------------------
// p1–p4
// ---------------------------------------------------------------------------
function p1(): number {
  return conjClasses(S(5)).length;
}

/** BF₃：三个 F 在 z = 0 平面上的正三角形顶点，B 在原点；全部正交对称（含反射）。 */
function d3h(): Group<M> {
  const F: V[] = [0, 1, 2].map((i) => [Math.cos(Math.PI / 2 + (2 * Math.PI * i) / 3), Math.sin(Math.PI / 2 + (2 * Math.PI * i) / 3), 0] as V);
  const els = orthoOf(F, true);
  return { els, mul: matMul(3), key: mkey };
}
function p2(): number[] {
  const G = d3h();
  if (G.els.length !== 12) throw new Error(`D3h 应有 12 个操作，得 ${G.els.length}`);
  // 顺带核表头：按操作的种类分，种类和共轭类一一对应
  const kind = (m: M) => {
    const d = det3(m);
    const t = tr3(m);
    const flipsZ = near(apply3(m, [0, 0, 1]), [0, 0, -1]);
    if (d > 0) return Math.abs(t - 3) < 1e-9 ? 'E' : Math.abs(t) < 1e-9 ? 'C3' : 'C2';
    if (Math.abs(t - 1) < 1e-9) return flipsZ ? 'sh' : 'sv';
    return 'S3';
  };
  const got = conjClasses(G)
    .map((c) => {
      const ks = new Set(c.map(kind));
      if (ks.size !== 1) throw new Error('D3h：一类里混了不同种类的操作');
      return `${c.length}${[...ks][0]}`;
    })
    .sort();
  if (got.join(' ') !== ['1E', '2C3', '3C2', '1sh', '2S3', '3sv'].sort().join(' ')) throw new Error(`D3h 表头：${got}`);
  checkCenterNormal(G, 'D3h');
  // 复核后的第 2 题：再填和 C₃（绕三重轴转 120°）可交换的个数，逐个查交换，不用 12 ÷ 2
  const c3 = G.els.find((m) => det3(m) > 0 && Math.abs(tr3(m)) < 1e-9)!;
  return [center(G).length, centralizer(G, c3).length];
}

function p3(): number {
  const G = S(7);
  const sigma = fromCycles(7, [
    [1, 2, 3],
    [4, 5, 6],
  ]);
  const C = centralizer(G, sigma).length;
  // 顺带：共轭类 280 个，280 × 18 = 5040
  const invP = (p: Perm) => {
    const q = new Array<number>(p.length);
    p.forEach((y, i) => (q[y] = i));
    return q;
  };
  const cl = new Set(G.els.map((g) => compose(compose(g, sigma), invP(g)).join(',')));
  if (cl.size * C !== 5040) throw new Error('S7：|Cl|·|C| 应为 5040');
  if (cl.size !== 280) throw new Error(`S7：类的大小 ${cl.size}`);
  return C;
}

/**
 * 复核后的第 4 题：碗烯（C₅ᵥ）的表头选哪一个。
 * 用三维点集造 C₅ᵥ：z = 0 上半径 1 的正五边形、z = −0.6 上半径 2 的正五边形（两层对齐，像一只浅碗），
 * 全部正交对称（含反射）就是 10 个操作。逐个共轭收集类，每类写成「签名」：
 * 转动记成它的 k（转 k 个 72°，由 x 轴的像的辐角定），镜面反射记 m；再和五个选项的签名比。
 * 选项按「2C₅^k = 转 k 个 72° 和它的逆」的读法写签名；E 选项的个数加起来是 12，签名天然对不上。
 */
function p4(): number[] {
  const D5 = dihedral(5);
  if (D5.G.els.length !== 10) throw new Error('D5 应有 10 个元素');
  checkCenterNormal(D5.G, 'D5');
  if (classSizes(D5.G).join(',') !== '1,2,2,5') throw new Error(`D5：${classSizes(D5.G)}`);
  const P: V[] = [];
  for (let i = 0; i < 5; i++) {
    const t = (2 * Math.PI * i) / 5;
    P.push([Math.cos(t), Math.sin(t), 0], [2 * Math.cos(t), 2 * Math.sin(t), -0.6]);
  }
  const els = orthoOf(P, true);
  const G: Group<M> = { els, mul: matMul(3), key: mkey };
  if (els.length !== 10) throw new Error(`C5v 应有 10 个操作，得 ${els.length}`);
  if (els.some((m) => !near(apply3(m, [0, 0, 1]), [0, 0, 1]))) throw new Error('C5v：不应有把轴反向的操作');
  const label = (m: M) => {
    if (det3(m) < 0) return 'm';
    const x = apply3(m, [1, 0, 0]);
    const k = (Math.round(Math.atan2(x[1], x[0]) / ((2 * Math.PI) / 5)) + 5) % 5;
    return k === 0 ? 'E' : `r${k}`;
  };
  const sig = (classes: string[][]) =>
    classes
      .map((c) => [...c].sort().join('+'))
      .sort()
      .join(' | ');
  const got = sig(conjClasses(G).map((c) => c.map(label)));
  const m5 = ['m', 'm', 'm', 'm', 'm'];
  const options: string[][][] = [
    [['E'], ['r1', 'r2', 'r3', 'r4'], m5], // A
    [['E'], ['r1'], ['r2'], ['r3'], ['r4'], m5], // B
    [['E'], ['r1', 'r4'], ['r2', 'r3'], m5], // C
    [['E'], ['r1', 'r4'], ['r2', 'r3'], ['m', 'm', 'm'], ['m', 'm']], // D
    [['E'], ['r1', 'r4'], ['r2', 'r3'], ['r3', 'r2'], m5], // E
  ];
  return options.flatMap((o, i) => (sig(o) === got ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// 难题、思考题（读过 problems.yaml 以后补的，不参与比对）
// ---------------------------------------------------------------------------
function checkHardProblems() {
  checkP5();
  checkP6();
  checkP7();
  checkP8();
}

/** p5：p 群。造 8 阶的 D4、Q8，27 阶的海森堡群（模 3 的上三角幺幂阵）和 Z9 ⋊ Z3：中心都有 p 个元素，G/Z 都不是循环群；
 *  G/Z 循环 ⇒ G 交换：在这几个群和若干阿贝尔群上看「G/Z 循环」从不和「G 不交换」同时出现。 */
function checkP5() {
  // Q8：用 2×2 复矩阵太麻烦，用 (符号, 单位) 的乘法表
  const units = ['1', 'i', 'j', 'k'];
  const tab: Record<string, [number, string]> = {
    '1,1': [1, '1'], '1,i': [1, 'i'], '1,j': [1, 'j'], '1,k': [1, 'k'],
    'i,1': [1, 'i'], 'i,i': [-1, '1'], 'i,j': [1, 'k'], 'i,k': [-1, 'j'],
    'j,1': [1, 'j'], 'j,i': [-1, 'k'], 'j,j': [-1, '1'], 'j,k': [1, 'i'],
    'k,1': [1, 'k'], 'k,i': [1, 'j'], 'k,j': [-1, 'i'], 'k,k': [-1, '1'],
  };
  type Q = [number, string];
  const Q8: Group<Q> = {
    els: [1, -1].flatMap((sg) => units.map((u) => [sg, u] as Q)),
    mul: (a, b) => {
      const [sg, u] = tab[`${a[1]},${b[1]}`];
      return [a[0] * b[0] * sg, u];
    },
    key: (a) => `${a[0]}${a[1]}`,
  };
  type T3 = [number, number, number];
  const heis: Group<T3> = {
    els: [],
    mul: (a, b) => [(a[0] + b[0]) % 3, (a[1] + b[1]) % 3, (a[2] + b[2] + a[0] * b[1]) % 3],
    key: (a) => a.join(','),
  };
  for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) heis.els.push([a, b, c]);
  // Z9 ⋊ Z3：(x, y)(x′, y′) = (x + 4^y x′, y + y′)
  type P2 = [number, number];
  const pow4 = (y: number) => [1, 4, 7][y];
  const semi: Group<P2> = { els: [], mul: (a, b) => [(a[0] + pow4(a[1]) * b[0]) % 9, (a[1] + b[1]) % 3], key: (a) => a.join(',') };
  for (let x = 0; x < 9; x++) for (let y = 0; y < 3; y++) semi.els.push([x, y]);
  const D4 = dihedral(4).G;
  const check = <T>(G: Group<T>, p: number, name: string) => {
    const abelian = G.els.every((a) => G.els.every((b) => G.key(G.mul(a, b)) === G.key(G.mul(b, a))));
    if (abelian) throw new Error(`${name} 应不交换`);
    const Z = center(G);
    if (Z.length !== p) throw new Error(`${name}：中心应有 ${p} 个元素，得 ${Z.length}`);
    checkCenterNormal(G, name);
    if (quotientCyclic(G)) throw new Error(`${name}：G/Z 不应是循环群`);
  };
  check(D4, 2, 'D4');
  check(Q8, 2, 'Q8');
  check(heis, 3, '海森堡群');
  check(semi, 3, 'Z9⋊Z3');
  // 非交换的 S3、D5、S4：G/Z 也都不循环
  for (const [G, name] of [
    [S(3), 'S3'],
    [S(4), 'S4'],
  ] as [Group<Perm>, string][])
    if (quotientCyclic(G)) throw new Error(`${name}：G/Z 不应循环`);
}
/** G/Z(G) 是不是循环群：有没有 g，使 g 的各次幂乘上 Z 盖满 G。 */
function quotientCyclic<T>(G: Group<T>): boolean {
  const Z = center(G);
  const e = identityOf(G);
  return G.els.some((g) => {
    const cover = new Set<string>();
    let x = e;
    for (let i = 0; i < G.els.length; i++) {
      Z.forEach((z) => cover.add(G.key(G.mul(x, z))));
      x = G.mul(x, g);
    }
    return cover.size === G.els.length;
  });
}

/** p6：S4 里共轭类之并、能成子群的：含 e，对乘法封闭（有限集对乘法封闭就是子群）。 */
function checkP6() {
  const G = S(4);
  const cls = conjClasses(G);
  const eIdx = cls.findIndex((c) => c.length === 1);
  const sizes = new Set<number>();
  const found: string[] = [];
  for (let mask = 0; mask < 1 << cls.length; mask++) {
    if (!(mask & (1 << eIdx))) continue;
    const U = cls.filter((_, i) => mask & (1 << i)).flat();
    const keys = new Set(U.map(G.key));
    if (U.every((a) => U.every((b) => keys.has(G.key(compose(a, b)))))) {
      sizes.add(U.length);
      found.push(
        cls
          .filter((_, i) => mask & (1 << i))
          .map((c) => cycleType(c[0]))
          .join(' + '),
      );
    }
  }
  if ([...sizes].sort((a, b) => a - b).join(',') !== '1,4,12,24') throw new Error(`S4 共轭类之并的子群：${[...sizes]}`);
  // 第 3 级提示（2）列的 12 个和：1 加上 6、3、8、6 里任取几个
  const sums = new Set<number>();
  for (let m = 0; m < 16; m++) sums.add(1 + [6, 3, 8, 6].reduce((s, x, i) => s + (m & (1 << i) ? x : 0), 0));
  const sl = [...sums].sort((a, b) => a - b);
  if (sl.join(',') !== '1,4,7,9,10,12,13,15,16,18,21,24') throw new Error(`第 6 题提示里的和：${sl}`);
  if (sl.filter((x) => 24 % x === 0).join(',') !== '1,4,12,24') throw new Error('第 6 题：整除 24 的');
  // 12 个元素的那个：e、(2,2) 型、3-轮换，正是偶置换（用逆序数判奇偶，独立于轮换型）
  const inv = (p: Perm) => {
    let c = 0;
    for (let i = 0; i < p.length; i++) for (let j = i + 1; j < p.length; j++) if (p[i] > p[j]) c++;
    return c;
  };
  const twelve = found.find((f) => f.split(' + ').length === 3)!;
  if (twelve.split(' + ').sort().join('|') !== ['1,1,1,1', '2,2', '3,1'].sort().join('|')) throw new Error(`12 个元素的：${twelve}`);
  if (G.els.filter((p) => inv(p) % 2 === 0).some((p) => !['1,1,1,1', '2,2', '3,1'].includes(cycleType(p)))) throw new Error('12 个元素的应是偶置换');
}

/** p7：恩尼格玛。转子的排法和位置 6 × 26³；n-轮换的中心化子就是它生成的 n 个幂（n ≤ 7 穷举）；
 *  给定轮换型相同的 Q、Q′，满足 πQπ⁻¹ = Q′ 的 π 恰好是一个左陪集 π₀C(Q)，个数 |C(Q)|。 */
function checkP7() {
  if (6 * 26 ** 3 !== 105456) throw new Error('6 × 26³');
  for (let n = 2; n <= 7; n++) {
    const G = S(n);
    const c = fromCycles(
      n,
      [Array.from({ length: n }, (_, i) => i + 1)],
    );
    const C = centralizer(G, c);
    const pows = new Set<string>();
    let x = G.els[0].map((_, i) => i);
    for (let i = 0; i < n; i++) {
      pows.add(x.join(','));
      x = compose(x, c);
    }
    if (C.length !== n || !C.every((g) => pows.has(g.join(',')))) throw new Error(`S${n}：n-轮换的中心化子应是它的 n 个幂`);
    // n-轮换共 (n−1)! 个
    const fact = (m: number): number => (m <= 1 ? 1 : m * fact(m - 1));
    if (G.els.filter((p) => cycleType(p) === String(n)).length !== fact(n - 1)) throw new Error(`S${n}：n-轮换 (n−1)! 个`);
  }
  // S6 里：取 Q = (1 2 3)(4 5)(6)、Q′ 同型，满足 πQπ⁻¹ = Q′ 的 π 组成 π₀C(Q)
  const G = S(6);
  const Q = fromCycles(6, [
    [1, 2, 3],
    [4, 5],
  ]);
  const Qp = fromCycles(6, [
    [2, 6, 4],
    [1, 3],
  ]);
  const inv = (p: Perm) => {
    const q = new Array<number>(p.length);
    p.forEach((y, i) => (q[y] = i));
    return q;
  };
  const sols = G.els.filter((pi) => compose(compose(pi, Q), inv(pi)).join(',') === Qp.join(','));
  const C = centralizer(G, Q);
  const coset = new Set(C.map((c) => compose(sols[0], c).join(',')));
  if (sols.length !== C.length || !sols.every((p) => coset.has(p.join(',')))) throw new Error('第 7 题：解应是一个左陪集 π₀C(Q)');
  // 审查意见用的：恩尼格玛每个位置上的置换是没有不动点的对合（反射器），雷耶夫斯基算的 AD 是两个这样的对合之积。
  // 在 S_6、S_8 里穷举两个无不动点的对合之积：轮换总是成对等长（所以 Q 不可能是一个 2m-轮换）。
  for (const n of [6, 8]) {
    const invols = allPerms(n).filter((p) => p.every((y, i) => y !== i && p[y] === i));
    for (const a of invols)
      for (const d of invols) {
        const t = cycleType(compose(a, d)).split(',').map(Number);
        const cnt = new Map<number, number>();
        t.forEach((l) => cnt.set(l, (cnt.get(l) ?? 0) + 1));
        if ([...cnt.values()].some((c) => c % 2 !== 0)) throw new Error(`S${n}：两个无不动点的对合之积，轮换应成对等长`);
      }
  }
  // 13,13 型时中心化子 13 × 13 × 2 = 338：在 S_26 里算不动，按同样的道理在 S_6 的 3,3 型上核 3 × 3 × 2 = 18
  if (centralizer(S(6), fromCycles(6, [[1, 2, 3], [4, 5, 6]])).length !== 18) throw new Error('S6：3,3 型的中心化子 18');
  // 复核：k,k 型（k = 2, 3, 4）的中心化子是 2k²，其中幂只有 k 个；照此 13,13 型是 338，幂只有 13 个
  for (const k of [2, 3, 4]) {
    const n = 2 * k;
    const q = fromCycles(n, [Array.from({ length: k }, (_, i) => i + 1), Array.from({ length: k }, (_, i) => k + i + 1)]);
    const C = centralizer(S(n), q);
    if (C.length !== 2 * k * k) throw new Error(`S${n}：${k},${k} 型的中心化子应有 ${2 * k * k} 个，得 ${C.length}`);
  }
  if (13 * 13 * 2 !== 338) throw new Error('338');
}

/** p8：立方体的旋转（checkCubeClasses 已核 5 类、面心轴 6 + 3、x 轴 90° 与 z 轴 90° 共轭、90° 与 270° 共轭）。 */
function checkP8() {
  checkCubeClasses();
  const mul = matMul(3);
  const tp = (m: M): M => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]]; // 正交阵的逆
  const a: M = [0, -1, 0, 1, 0, 0, 0, 0, 1]; // 绕 z 轴逆时针 90°（从 +z 往原点看）
  const rx: M = [1, 0, 0, 0, 0, -1, 0, 1, 0]; // 绕 x 轴逆时针 90°
  const rz3: M = [0, 1, 0, -1, 0, 0, 0, 0, 1]; // 绕 z 轴 270°
  // g：绕 (1,1,1) 逆时针 120°，e_x → e_y → e_z → e_x
  const g: M = [0, 0, 1, 1, 0, 0, 0, 1, 0];
  if (!near(apply3(g, [1, 0, 0]), [0, 1, 0]) || !near(apply3(g, [0, 0, 1]), [1, 0, 0])) throw new Error('第 8 题：g 的换位');
  // 转向：从 (1,1,1) 往原点看是逆时针，即 (e_x, g e_x, 轴) 右手
  if (dot(cross([1, 0, 0], apply3(g, [1, 0, 0])), [1, 1, 1]) <= 0) throw new Error('第 8 题：g 应是从 (1,1,1) 看逆时针');
  if (mkey(mul(mul(g, a), tp(g))) !== mkey(rx)) throw new Error('第 8 题（1）：gag⁻¹ 应是绕 x 轴转 90°');
  const h: M = [1, 0, 0, 0, -1, 0, 0, 0, -1]; // 绕 x 轴 180°
  if (mkey(mul(mul(h, a), tp(h))) !== mkey(rz3)) throw new Error('第 8 题（2）：hah⁻¹ 应是绕 z 轴转 270°');
  // 绕 (1,−1,0) 转 180°：v ↦ 2(v·u)u − v，把 (1,1,1) 送到 (−1,−1,−1)
  const u: V = [1 / Math.SQRT2, -1 / Math.SQRT2, 0];
  const v: V = [1, 1, 1];
  const w = u.map((x, i) => 2 * dot(v, u) * x - v[i]) as V;
  if (!near(w, [-1, -1, -1])) throw new Error('第 8 题（3）：棱轴转 180° 应把体对角线两头对调');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.class-equation',
  notes: {
    p1: '造出 S5 的 120 个置换，逐个元素用全部 g 共轭、收集轨道，数共轭类的个数（不按 5 的分拆数）。',
    p2: '把 BF₃ 的三个 F 放在平面正三角形的顶点、B 在原点，按两个 F 的去处和法向（±）造出全部 12 个正交对称，逐对查交换，数和每个操作都可交换的个数、和 C₃（迹 0 的转动）可交换的个数（复核后改成两个数）；顺带核表头 E、2C₃、3C₂、σₕ、2S₃、3σᵥ 和共轭类一一对应。',
    p3: '造出 S7 的 5040 个置换，逐个查和 (1 2 3)(4 5 6) 是否交换并计数；顺带核它的共轭类有 280 个、280 × 18 = 5040。',
    p4: '（复核后改成选表头）用两层对齐的正五边形（像浅碗）造出 C5v 的 10 个正交操作，逐个共轭收集类，把每类写成转角 k 和镜面的签名，和五个选项的签名逐个比，只有 C 对得上；顺带用 2×2 矩阵造的 D5 核类 1、2、2、5。',
  },
  compute() {
    checkLesson();
    checkHardProblems();
    return {
      p1: { type: 'number', value: p1() },
      p2: { type: 'tuple', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'choice', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
