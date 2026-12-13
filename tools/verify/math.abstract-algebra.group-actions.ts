// 独立验算 math.abstract-algebra.group-actions 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 不套轨道-稳定子定理：旋转群都是真造出来的（见 rotationsOf），轨道、稳定子、排法都逐个数。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.group-actions.ts
//
// 旋转群的造法：多面体的顶点集 P，取 P 里两个不共线的点 p、q。旋转把 (p, q, p×q) 送到 (p′, q′, p′×q′)，
// 其中 p′、q′ 取遍 P 里和 p、q 同长、夹角相同的点；这样定出的线性映射保持内积和定向，
// 再逐个核它把 P 送回 P，留下的就是全部旋转。立方体、正四面体、正二十面体都这样造。
//
// 另外顺带核讲解、例题、图和难题、思考题里的数（不对时直接抛错）：
// - 开头、讲解末尾、例 1、图：立方体的旋转 24 个；面、顶点、棱三种轨道 6、8、12，稳定子 4、3、2；
//   顶面的稳定子是绕竖直轴转 90° 的倍数，前面的稳定子和它不同、一样大；棱的稳定子除不转只有转 180°、两端对调；
//   按转轴分类 1 + 9 + 8 + 6（面心轴 3 条各 3 个，顶点轴 4 条各 2 个，棱中点轴 6 条各 1 个）。
// - 左乘作用、右乘 xg 不是作用：在 S_3 里穷举。
// - 难题、思考题（读过 problems.yaml 以后补的，不参与比对）：见文件末尾 checkHardProblems 的注释。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type V = [number, number, number];
type M = number[]; // 3×3，按行存 9 个数

const EPS = 1e-7;
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V) => Math.sqrt(dot(a, a));
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (k: number, a: V): V => [k * a[0], k * a[1], k * a[2]];
const near = (a: V, b: V) => norm(sub(a, b)) < 1e-6;
const apply = (m: M, v: V): V => [
  m[0] * v[0] + m[1] * v[1] + m[2] * v[2],
  m[3] * v[0] + m[4] * v[1] + m[5] * v[2],
  m[6] * v[0] + m[7] * v[1] + m[8] * v[2],
];
const mul = (a: M, b: M): M => {
  const c = new Array<number>(9).fill(0);
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) c[3 * i + j] += a[3 * i + k] * b[3 * k + j];
  return c;
};
const sameM = (a: M, b: M) => a.every((x, i) => Math.abs(x - b[i]) < 1e-6);
const isI = (m: M) => sameM(m, [1, 0, 0, 0, 1, 0, 0, 0, 1]);

/** 由列向量 a、b、c 组成的矩阵的逆（按行存）。 */
function inv3(cols: [V, V, V]): M {
  const [a, b, c] = cols;
  const det = dot(a, cross(b, c));
  const r0 = scale(1 / det, cross(b, c));
  const r1 = scale(1 / det, cross(c, a));
  const r2 = scale(1 / det, cross(a, b));
  return [...r0, ...r1, ...r2];
}
const fromCols = (a: V, b: V, c: V): M => [a[0], b[0], c[0], a[1], b[1], c[1], a[2], b[2], c[2]];

const indexIn = (set: V[], v: V) => set.findIndex((w) => near(w, v));

/** 点集 P（关于原点对称地摆好）的全部旋转对称。 */
function rotationsOf(P: V[]): M[] {
  const p = P[0];
  const q = P.find((x) => norm(cross(p, x)) > EPS)!;
  const B = inv3([p, q, cross(p, q)]);
  const out: M[] = [];
  for (const p2 of P) {
    if (Math.abs(norm(p2) - norm(p)) > EPS) continue;
    for (const q2 of P) {
      if (Math.abs(norm(q2) - norm(q)) > EPS || Math.abs(dot(p2, q2) - dot(p, q)) > EPS) continue;
      const m = mul(fromCols(p2, q2, cross(p2, q2)), B);
      if (P.every((x) => indexIn(P, apply(m, x)) >= 0) && !out.some((n) => sameM(n, m))) out.push(m);
    }
  }
  return out;
}

/** 群 G 作用在对象集 S 上（对象是向量，作用就是旋转），x 的轨道大小和稳定子。 */
function orbitAndStab(G: M[], S: V[], x: V) {
  const orbit: V[] = [];
  const stab: M[] = [];
  for (const g of G) {
    const y = apply(g, x);
    if (indexIn(S, y) < 0) throw new Error('旋转把对象送出了集合');
    if (!orbit.some((z) => near(z, y))) orbit.push(y);
    if (near(y, x)) stab.push(g);
  }
  return { orbit, stab };
}

/** 旋转的转角（度）和单位转轴（转角 0 时轴为 null）。 */
function angleAxis(m: M): { deg: number; axis: V | null } {
  const tr = m[0] + m[4] + m[8];
  const c = Math.max(-1, Math.min(1, (tr - 1) / 2));
  const deg = Math.round((Math.acos(c) * 180) / Math.PI);
  if (deg === 0) return { deg, axis: null };
  // 转轴：M − I 的零空间，取 (M + Mᵀ)/2 − cosθ·I 的非零列也行；这里直接找满足 Mv = v 的方向
  const cands: V[] = [];
  const S: M = [m[0] - 1, m[1], m[2], m[3], m[4] - 1, m[5], m[6], m[7], m[8] - 1];
  const rows: V[] = [
    [S[0], S[1], S[2]],
    [S[3], S[4], S[5]],
    [S[6], S[7], S[8]],
  ];
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) cands.push(cross(rows[i], rows[j]));
  const v = cands.reduce((a, b) => (norm(b) > norm(a) ? b : a));
  return { deg, axis: scale(1 / norm(v), v) };
}

// ---------------------------------------------------------------------------
// 立方体
// ---------------------------------------------------------------------------
const cubeVerts: V[] = [];
for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) cubeVerts.push([x, y, z]);
const cubeFaces: V[] = [
  [1, 0, 0],
  [-1, 0, 0],
  [0, 1, 0],
  [0, -1, 0],
  [0, 0, 1],
  [0, 0, -1],
];
const cubeEdges: V[] = [];
for (let i = 0; i < cubeVerts.length; i++)
  for (let j = i + 1; j < cubeVerts.length; j++)
    if (Math.abs(norm(sub(cubeVerts[i], cubeVerts[j])) - 2) < EPS) cubeEdges.push(scale(0.5, add(cubeVerts[i], cubeVerts[j])));
const CUBE = rotationsOf(cubeVerts);

function checkCube() {
  if (CUBE.length !== 24) throw new Error(`立方体的旋转应有 24 个，造出 ${CUBE.length}`);
  if (cubeEdges.length !== 12) throw new Error('立方体应有 12 条棱');
  const top: V = [0, 0, 1];
  const front: V = [0, -1, 0];
  const f = orbitAndStab(CUBE, cubeFaces, top);
  if (f.orbit.length !== 6 || f.stab.length !== 4) throw new Error('顶面：轨道 6、稳定子 4');
  // 顶面的稳定子 = 绕竖直轴转 0、90、180、270 度
  const degs = f.stab.map((g) => angleAxis(g)).map(({ deg, axis }) => {
    if (axis && !(near(axis, top) || near(axis, scale(-1, top)))) throw new Error('顶面的稳定子应绕竖直轴转');
    return deg;
  });
  if (degs.sort((a, b) => a - b).join(',') !== '0,90,90,180') throw new Error(`顶面稳定子的转角 ${degs}`);
  const fr = orbitAndStab(CUBE, cubeFaces, front);
  if (fr.stab.length !== 4) throw new Error('前面的稳定子应有 4 个');
  const sameSub = f.stab.every((g) => fr.stab.some((h) => sameM(g, h)));
  if (sameSub) throw new Error('误区 2：顶面、前面的稳定子应不同');
  // 顶点、棱
  const v = orbitAndStab(CUBE, cubeVerts, [-1, -1, 1]);
  if (v.orbit.length !== 8 || v.stab.length !== 3) throw new Error('顶点：轨道 8、稳定子 3');
  for (const g of v.stab) {
    const { deg } = angleAxis(g);
    if (deg !== 0 && deg !== 120) throw new Error('顶点的稳定子应是转 120° 的倍数');
  }
  const e0: V = [0, -1, 1]; // 前面上方那条棱
  const e = orbitAndStab(CUBE, cubeEdges, e0);
  if (e.orbit.length !== 12 || e.stab.length !== 2) throw new Error('棱：轨道 12、稳定子 2');
  const flip = e.stab.find((g) => !isI(g))!;
  if (angleAxis(flip).deg !== 180) throw new Error('棱的稳定子除不转外应是转 180°');
  if (!near(apply(flip, [-1, -1, 1]), [1, -1, 1])) throw new Error('转 180° 应把棱的两端对调');
  // 按转轴分类
  let faceAx = 0;
  let vertAx = 0;
  let edgeAx = 0;
  let id = 0;
  const parallel = (a: V, set: V[]) => set.some((s) => norm(cross(a, s)) < 1e-6);
  for (const g of CUBE) {
    const { deg, axis } = angleAxis(g);
    if (!axis) {
      id++;
      continue;
    }
    if (parallel(axis, cubeFaces)) faceAx++;
    else if (parallel(axis, cubeVerts)) vertAx++;
    else if (parallel(axis, cubeEdges)) edgeAx++;
    else throw new Error(`转轴不属于三类：${axis}，${deg}°`);
  }
  if ([id, faceAx, vertAx, edgeAx].join(',') !== '1,9,8,6') throw new Error(`按转轴分类应是 1+9+8+6，得 ${[id, faceAx, vertAx, edgeAx]}`);
}

/** 左乘作用是作用；右乘 x·g = xg 在 S_3 里不满足 (2)。S_3 的元素写成长 3 的数组，乘积先做右边。 */
function checkLeftRight() {
  const perms: number[][] = [];
  const permute = (a: number[], k = 0) => {
    if (k === a.length) {
      perms.push([...a]);
      return;
    }
    for (let i = k; i < a.length; i++) {
      [a[k], a[i]] = [a[i], a[k]];
      permute(a, k + 1);
      [a[k], a[i]] = [a[i], a[k]];
    }
  };
  permute([0, 1, 2]);
  const comp = (a: number[], b: number[]) => b.map((x) => a[x]);
  const eq = (a: number[], b: number[]) => a.every((x, i) => x === b[i]);
  let leftOk = true;
  let rightFails = false;
  for (const g of perms)
    for (const h of perms)
      for (const x of perms) {
        if (!eq(comp(g, comp(h, x)), comp(comp(g, h), x))) leftOk = false;
        // 右乘：g·x = xg；g·(h·x) = (xh)g，(gh)·x = x(gh)
        if (!eq(comp(comp(x, h), g), comp(x, comp(g, h)))) rightFails = true;
      }
  if (!leftOk || !rightFails) throw new Error('左乘应是作用，右乘 xg 应不是');
}

// ---------------------------------------------------------------------------
// p1：甲烷，正四面体的旋转
// ---------------------------------------------------------------------------
const tetra: V[] = [
  [1, 1, 1],
  [1, -1, -1],
  [-1, 1, -1],
  [-1, -1, 1],
];
const TETRA = rotationsOf(tetra);
function p1(): number {
  return TETRA.length;
}

// ---------------------------------------------------------------------------
// p2：(Z, +) 在 R 上的作用，在一组整数、实数上逐条核两条公理
// 检验用的 k、l 取 −3…3，x 取 −2.5、0、0.7、1、π
// ---------------------------------------------------------------------------
function p2(): number[] {
  const rules: ((k: number, x: number) => number)[] = [
    (k, x) => x + k,
    (k, x) => k * x,
    (k, x) => x + k * k,
    (k, x) => (k % 2 === 0 ? 1 : -1) * x,
    (k, x) => x + Math.abs(k),
  ];
  const ks = [-3, -2, -1, 0, 1, 2, 3];
  const xs = [-2.5, 0, 0.7, 1, Math.PI];
  const ok = (f: (k: number, x: number) => number) =>
    xs.every((x) => Math.abs(f(0, x) - x) < 1e-12) &&
    ks.every((k) => ks.every((l) => xs.every((x) => Math.abs(f(k, f(l, x)) - f(k + l, x)) < 1e-12)));
  return rules.flatMap((f, i) => (ok(f) ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p3：MISSISSIPPI 的不同排法：按「第一个字母放什么」递推地数，不套多重组合数的公式
// ---------------------------------------------------------------------------
function countArrangements(counts: number[], memo = new Map<string, number>()): number {
  if (counts.every((c) => c === 0)) return 1;
  const key = counts.join(',');
  const hit = memo.get(key);
  if (hit !== undefined) return hit;
  let s = 0;
  for (let i = 0; i < counts.length; i++) {
    if (counts[i] === 0) continue;
    counts[i]--;
    s += countArrangements(counts, memo);
    counts[i]++;
  }
  memo.set(key, s);
  return s;
}
function p3(): number {
  const word = 'MISSISSIPPI';
  const letters = [...new Set(word)];
  return countArrangements(letters.map((c) => [...word].filter((d) => d === c).length));
}

// ---------------------------------------------------------------------------
// p4：骰子：6 个面上写 1–6 的 720 种写法，按立方体的 24 个旋转分成轨道，数轨道
// 写法记成数组 lab[i] = 第 i 个面（cubeFaces 的次序）上的数；旋转 g 把面 i 送到面 j 时，新写法 lab′[j] = lab[i]
// ---------------------------------------------------------------------------
function labelings(): number[][] {
  const out: number[][] = [];
  const rec = (a: number[], used: boolean[]) => {
    if (a.length === 6) {
      out.push([...a]);
      return;
    }
    for (let d = 1; d <= 6; d++)
      if (!used[d]) {
        used[d] = true;
        a.push(d);
        rec(a, used);
        a.pop();
        used[d] = false;
      }
  };
  rec([], []);
  return out;
}
function act(g: M, lab: number[]): number[] {
  const out = new Array<number>(6);
  cubeFaces.forEach((f, i) => (out[indexIn(cubeFaces, apply(g, f))] = lab[i]));
  return out;
}
function orbitsOf(G: M[], labs: number[][]) {
  const seen = new Set<string>();
  const orbits: string[][] = [];
  for (const lab of labs) {
    const k = lab.join('');
    if (seen.has(k)) continue;
    const orb = [...new Set(G.map((g) => act(g, lab).join('')))];
    orb.forEach((s) => seen.add(s));
    orbits.push(orb);
  }
  return orbits;
}
function p4(): number {
  const orbits = orbitsOf(CUBE, labelings());
  // 顺带核：每条轨道都有 24 种写法，即稳定子只有不转
  if (!orbits.every((o) => o.length === 24)) throw new Error('第 4 题：每条轨道应有 24 种写法');
  return orbits.length;
}

// ---------------------------------------------------------------------------
// 难题、思考题（读过 problems.yaml 以后补的，不参与比对）
// ---------------------------------------------------------------------------
// p6：截角二十面体（足球）。正二十面体的顶点取 (0, ±1, ±φ) 的轮换；每条棱上取三等分点，得足球的 60 个顶点。
// 五边形的中心方向是二十面体的顶点，六边形的中心方向是二十面体每个面的三个顶点之和。
// 足球的旋转群直接由足球的 60 个顶点造（rotationsOf），不借二十面体的。
// p7：相对两面之和为 7 的写法、两条轨道、镜像；手性用 1、2、3 三个面的外法向组成的行列式的正负判。
//     修订后的（3）：只写 1 对 6、2 对 5、另两面空着，24 种写法、一条轨道、镜像同轨道。
// p8：正四面体、可翻面的正方形各自的旋转作用在「两个顶点组成的一对」上，数轨道和稳定子。
// p5：在 S_3 上核 λ_g 两两不同、λ_{gh} = λ_g λ_h、全体 λ_g 对乘法和逆封闭。
function checkHardProblems() {
  const phi = (1 + Math.sqrt(5)) / 2;
  const ico: V[] = [];
  for (const s of [-1, 1])
    for (const t of [-1, 1]) {
      ico.push([0, s, t * phi], [s, t * phi, 0], [t * phi, 0, s]);
    }
  const icoEdges: [V, V][] = [];
  for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) if (Math.abs(norm(sub(ico[i], ico[j])) - 2) < EPS) icoEdges.push([ico[i], ico[j]]);
  if (icoEdges.length !== 30) throw new Error('二十面体应有 30 条棱');
  const icoFaces: V[] = [];
  for (let i = 0; i < 12; i++)
    for (let j = i + 1; j < 12; j++)
      for (let k = j + 1; k < 12; k++) {
        const d = (a: V, b: V) => Math.abs(norm(sub(a, b)) - 2) < EPS;
        if (d(ico[i], ico[j]) && d(ico[j], ico[k]) && d(ico[i], ico[k])) icoFaces.push(add(add(ico[i], ico[j]), ico[k]));
      }
  if (icoFaces.length !== 20) throw new Error('二十面体应有 20 个面');
  const ball: V[] = [];
  for (const [a, b] of icoEdges) ball.push(add(a, scale(1 / 3, sub(b, a))), add(a, scale(2 / 3, sub(b, a))));
  if (ball.length !== 60) throw new Error('足球应有 60 个顶点');
  const BALL = rotationsOf(ball);
  if (BALL.length !== 60) throw new Error(`足球的旋转应有 60 个，造出 ${BALL.length}`);
  // 每个顶点属于哪块五边形（离它最近的二十面体顶点）、哪些六边形（含它所在棱的两个面）
  const pentOf = (v: V) => ico.filter((a) => Math.abs(norm(sub(v, a)) - 2 / 3) < EPS).length;
  // 六边形的顶点：落在这个面的三条棱上的 6 个点，到面的重心距离相同，且是全部足球顶点里离重心最近的
  const dHex = Math.min(...icoFaces.map((c) => norm(sub(ball[0], scale(1 / 3, c)))));
  const minHexDist = () => dHex;
  const hexOf = (v: V) => icoFaces.filter((c) => Math.abs(norm(sub(v, scale(1 / 3, c))) - dHex) < 1e-6).length;
  for (const v of ball) {
    if (pentOf(v) !== 1) throw new Error('每个顶点应恰在一块五边形上');
    if (hexOf(v) !== 2) throw new Error('每个顶点应恰在两块六边形上');
  }
  // 五边形、六边形、顶点的轨道和稳定子
  const P = orbitAndStab(BALL, ico, ico[0]);
  if (P.orbit.length !== 12 || P.stab.length !== 5) throw new Error('五边形：轨道 12、稳定子 5');
  if (!P.stab.some((g) => angleAxis(g).deg === 72)) throw new Error('绕五边形的轴转 72° 应在群里');
  const H = orbitAndStab(BALL, icoFaces, icoFaces[0]);
  if (H.orbit.length !== 20 || H.stab.length !== 3) throw new Error('六边形：轨道 20、稳定子 3');
  if (H.stab.some((g) => angleAxis(g).deg === 60)) throw new Error('绕六边形的轴转 60° 不应在群里');
  if (!H.stab.some((g) => angleAxis(g).deg === 120)) throw new Error('绕六边形的轴转 120° 应在群里');
  const Vx = orbitAndStab(BALL, ball, ball[0]);
  if (Vx.orbit.length !== 60 || Vx.stab.length !== 1) throw new Error('顶点：轨道 60、稳定子只有不转');
  // 棱：两顶点距离 2/3；六边形的边交替挨着五边形、六边形
  const edges: [number, number][] = [];
  for (let i = 0; i < 60; i++) for (let j = i + 1; j < 60; j++) if (Math.abs(norm(sub(ball[i], ball[j])) - 2 / 3) < EPS) edges.push([i, j]);
  if (edges.length !== 90) throw new Error('足球应有 90 条棱');
  // 决定稿 3.12 第 6 题草案说「棱」数一遍 60：棱其实分两条轨道，五边形、六边形之间的 60 条（稳定子只有不转），
  // 两块六边形之间的 30 条（稳定子 2 个，绕过棱中点的轴转 180°）
  const mids = edges.map(([i, j]) => scale(0.5, add(ball[i], ball[j])));
  const ph = edges.findIndex(([i, j]) => nearestPentIdx(ball[i]) === nearestPentIdx(ball[j]));
  const hh = edges.findIndex(([i, j]) => nearestPentIdx(ball[i]) !== nearestPentIdx(ball[j]));
  const Eph = orbitAndStab(BALL, mids, mids[ph]);
  const Ehh = orbitAndStab(BALL, mids, mids[hh]);
  if (Eph.orbit.length !== 60 || Eph.stab.length !== 1 || Ehh.orbit.length !== 30 || Ehh.stab.length !== 2)
    throw new Error('足球的棱应分成 60（稳定子 1）、30（稳定子 2）两条轨道');
  function nearestPentIdx(v: V) {
    return ico.findIndex((a) => Math.abs(norm(sub(v, a)) - 2 / 3) < EPS);
  }
  const hexVerts = (c: V) => ball.filter((v) => Math.abs(norm(sub(v, scale(1 / 3, c))) - minHexDist()) < 1e-6);
  const hv = hexVerts(icoFaces[0]);
  if (hv.length !== 6) throw new Error('六边形应有 6 个顶点');
  const nearestPent = (v: V) => ico.findIndex((a) => Math.abs(norm(sub(v, a)) - 2 / 3) < EPS);
  // 六边形的边：hv 里相距 2/3 的对；挨着五边形的边两端属于同一块五边形
  const hexEdges: [V, V][] = [];
  for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) if (Math.abs(norm(sub(hv[i], hv[j])) - 2 / 3) < EPS) hexEdges.push([hv[i], hv[j]]);
  if (hexEdges.length !== 6) throw new Error('六边形应有 6 条边');
  const pentSide = hexEdges.filter(([a, b]) => nearestPent(a) === nearestPent(b)).length;
  if (pentSide !== 3) throw new Error('六边形应有 3 条边挨五边形、3 条挨六边形');
  // 交替：挨五边形的三条边两两不共顶点
  const pe = hexEdges.filter(([a, b]) => nearestPent(a) === nearestPent(b));
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (pe[i].some((x) => pe[j].some((y) => near(x, y)))) throw new Error('挨五边形的边应交替');

  // p7
  const labs7 = labelings().filter((l) => l[0] + l[1] === 7 && l[2] + l[3] === 7 && l[4] + l[5] === 7);
  if (labs7.length !== 48) throw new Error(`第 7 题：写法应有 48 种，得 ${labs7.length}`);
  const orb7 = orbitsOf(CUBE, labs7);
  if (orb7.length !== 2 || orb7.some((o) => o.length !== 24)) throw new Error('第 7 题：应有两条轨道，各 24 种');
  const chir = (s: string) => {
    const lab = [...s].map(Number);
    const n = (d: number) => cubeFaces[lab.indexOf(d)];
    return Math.sign(dot(n(1), cross(n(2), n(3))));
  };
  const c0 = new Set(orb7[0].map(chir));
  const c1 = new Set(orb7[1].map(chir));
  if (c0.size !== 1 || c1.size !== 1 || [...c0][0] === [...c1][0]) throw new Error('第 7 题：每条轨道的环绕方向应一致、两条相反');
  const mirror = (s: string) => {
    const lab = [...s].map(Number);
    const out = new Array<number>(6);
    cubeFaces.forEach((f, i) => (out[indexIn(cubeFaces, [-f[0], f[1], f[2]])] = lab[i]));
    return out.join('');
  };
  if (!orb7[1].includes(mirror(orb7[0][0]))) throw new Error('第 7 题：镜像应在另一条轨道');
  // 复核时的第 7 题（3）：只写 1 对 6、2 对 5，另两面空着（记作 0，两面不区分）。
  // 从 48 种里把 3、4 都换成 0，去重得写法；数轨道、看镜像
  const labs7b = [...new Set(labs7.map((l) => l.map((d) => (d === 3 || d === 4 ? 0 : d)).join(',')))].map((s) => s.split(',').map(Number));
  if (labs7b.length !== 24) throw new Error(`第 7 题（3）：写法应有 24 种，得 ${labs7b.length}`);
  const orb7b = orbitsOf(CUBE, labs7b);
  if (orb7b.length !== 1 || orb7b[0].length !== 24) throw new Error('第 7 题（3）：应只有一条轨道，24 种写法');
  const mirrorB = (lab: number[]) => {
    const out = new Array<number>(6);
    cubeFaces.forEach((f, i) => (out[indexIn(cubeFaces, [-f[0], f[1], f[2]])] = lab[i]));
    return out.join('');
  };
  if (!orb7b[0].includes(mirrorB(labs7b[0]))) throw new Error('第 7 题（3）：镜像应在同一条轨道');
  // 和（1）差在哪里：每个顶点围着的三个面里恰有一面空着；而且有一面镜子（交换两个空面）把写法变回它自己
  const lab0 = labs7b[0];
  const blankAxis = cubeFaces.findIndex((_, i) => lab0[i] === 0);
  const ax = cubeFaces[blankAxis];
  const reflect = (f: V): V => sub(f, scale(2 * dot(f, ax), ax));
  const fixed = cubeFaces.every((f, i) => lab0[indexIn(cubeFaces, reflect(f))] === lab0[i]);
  if (!fixed) throw new Error('第 7 题（3）：交换两个空面的镜面反射应不改变写法');
  for (const v of cubeVerts) {
    const blanks = cubeFaces.filter((f, i) => dot(f, v) > 0 && lab0[i] === 0).length;
    if (blanks !== 1) throw new Error('第 7 题（3）：每个顶点应恰有一面空着');
  }
  // 第二轮修订的理由：1、2 和空面围着的顶点有两个（两块空面各一个），按 1→2→空 从外面看一正一反
  for (const lab of labs7b) {
    const n1 = cubeFaces[lab.indexOf(1)];
    const n2 = cubeFaces[lab.indexOf(2)];
    const blanksN = cubeFaces.filter((_, i) => lab[i] === 0);
    const verts = cubeVerts.filter((v) => dot(v, n1) > 0 && dot(v, n2) > 0);
    if (verts.length !== 2) throw new Error('第 7 题（3）：1、2 两面应共有两个顶点');
    const signs = verts.map((v) => {
      const nb = blanksN.find((b) => dot(b, v) > 0)!;
      return Math.sign(dot(n1, cross(n2, nb)));
    });
    if (signs[0] === signs[1]) throw new Error('第 7 题（3）：两个顶点处 1→2→空 的转向应相反');
  }

  // p8
  const pairs = (pts: V[]) => {
    const out: [V, V][] = [];
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) out.push([pts[i], pts[j]]);
    return out;
  };
  const pairOrbits = (G: M[], pts: V[]) => {
    const key = (a: V, b: V) => [indexIn(pts, a), indexIn(pts, b)].sort().join('-');
    const seen = new Set<string>();
    const res: { size: number; stab: number }[] = [];
    for (const [a, b] of pairs(pts)) {
      const k = key(a, b);
      if (seen.has(k)) continue;
      const imgs = G.map((g) => key(apply(g, a), apply(g, b)));
      new Set(imgs).forEach((s) => seen.add(s));
      res.push({ size: new Set(imgs).size, stab: imgs.filter((s) => s === k).length });
    }
    return res;
  };
  const t8 = pairOrbits(TETRA, tetra);
  if (t8.length !== 1 || t8[0].size !== 6) throw new Error('第 8 题：四面体的 6 对应只有一条轨道');
  const square: V[] = [
    [1, 0, 0],
    [0, 1, 0],
    [-1, 0, 0],
    [0, -1, 0],
  ];
  const SQ = rotationsOf(square);
  if (SQ.length !== 8) throw new Error('可翻面的正方形应有 8 个旋转');
  const s8 = pairOrbits(SQ, square)
    .map((o) => `${o.size}/${o.stab}`)
    .sort();
  if (s8.join(',') !== '2/4,4/2') throw new Error(`第 8 题：正方形应有两条轨道（4 对稳定子 2、2 对稳定子 4），得 ${s8}`);

  // p5：S_3 的左乘
  const S3: number[][] = [
    [0, 1, 2],
    [1, 0, 2],
    [2, 1, 0],
    [0, 2, 1],
    [1, 2, 0],
    [2, 0, 1],
  ];
  const comp = (a: number[], b: number[]) => b.map((x) => a[x]);
  const idx = (p: number[]) => S3.findIndex((q) => q.every((x, i) => x === p[i]));
  const lambda = (g: number[]) => S3.map((x) => idx(comp(g, x))); // λ_g 写成 S3 下标的置换
  const lams = S3.map(lambda);
  if (new Set(lams.map((l) => l.join(','))).size !== 6) throw new Error('第 5 题：λ_g 应两两不同');
  for (const g of S3)
    for (const h of S3) {
      const lgh = lambda(comp(g, h)).join(',');
      const lglh = comp(lambda(g), lambda(h)).join(',');
      if (lgh !== lglh) throw new Error('第 5 题：λ_{gh} 应等于 λ_g λ_h');
    }
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.group-actions',
  notes: {
    p1: '正四面体 4 个顶点 (1,1,1)、(1,−1,−1)、(−1,1,−1)、(−1,−1,1)，按文件开头的办法造出全部把顶点集送回自己的旋转，数个数。',
    p2: '五条规定逐条在 k, l ∈ {−3,…,3}、x ∈ {−2.5, 0, 0.7, 1, π} 上核 0·x = x、k·(l·x) = (k+l)·x；A、D 全过，B 败在 0·x = 0，C 败在 k = l = 1，E 败在 k = 1、l = −1。',
    p3: '按第一个字母放什么递推地数不同的字母串（记忆化），不套 11!/(4!4!2!)。',
    p4: '造出立方体的 24 个旋转，作用在 6 个面写 1–6 的 720 种写法上，逐条收集轨道、数轨道；每条轨道都是 24 种写法。',
  },
  compute() {
    checkCube();
    checkLeftRight();
    checkHardProblems();
    return {
      p1: { type: 'number', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'number', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
