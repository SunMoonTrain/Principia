// 独立验算 math.abstract-algebra.isomorphism-theorems 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.isomorphism-theorems.ts
//
// 另外顺带核讲解、例题、图和几道难题、思考题里的事实（不对时直接抛错）：
// - 讲解：φ(t) = e^{2πit} 在一批检验数上保持运算，φ(t) = 1 恰在 t 是整数时（在细格点上扫）；
//   Z → S¹ 的 k ↦ e^{2πik/n} 在 n = 1..30 时像恰有 n 个不同的点、核是 nZ；θ ↦ e^{iθ} 的核是 2πZ。
// - 干支（homomorphisms 例 2）：Z60 → Z12 的核 5 个元素、像 12 个元素，60/5 = 12。
// - 例 1：ψ(r) = e^{2πi log2 r} 保持乘法，核里的 r 恰是 2 的整数次幂（在检验数上），半音 2^{1/12} 转 30°，
//   12 个十二平均律的音（相对 A4）恰落在 12 个不同的 12 次单位根上；√2 转半圈。
// - 误区 1：Z4 → Z8 的 [a]4 ↦ [2a]8 良定义、同态、核只有 [0]4；误区 2：0.6 + 0.7 = 1.3，陪集的 [0,1) 代表元 0.3。
// - 图 winding.svg：从 SVG 读出螺线的折线，每个顶点的半径和按角度展开的 t 满足 r = 75 + 34t（误差 < 1 像素），
//   t 从约 −0.4 走到约 2.4；6 个圆点恰是 t = 0、1、2 和 1/4、5/4、9/4（按 r = 75 + 34t 反解），
//   两条虚线是从圆心出发的径向线段，端点落在单位圆（半径 45）的 1、i 上；箭头指向沿螺线 t 增大的方向。
// - 第 5 题（3）：射线 {s e^{iθ}} 和圆 |w| = r 的交点，在检验数上只有 r e^{iθ}。
// - 第 6 题：m, n ≤ 24 时穷举 Z_m → Z_n 的全部同态（由 [1] 的像 x 定，n | m x），
//   像的元素个数都整除 gcd(m, n)；有满同态恰在 n | m；只有一个同态恰在 gcd = 1；同态个数是 gcd(m, n)。
// - 第 7 题（2）：船以恒定角速度向西绕一圈，按太阳的钟点逐分钟数午夜，船上比岸上少 1 天；向东多 1 天。
// - 第 8 题：(R/360Z) 上 θ ↦ 2θ 的核是 {0, 180}；359° 和 1° 的单位向量平均是 0°，两解中离两向都近的那个。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
const mod = (a: number, n: number) => ((a % n) + n) % n;
const close = (a: number, b: number, eps = 1e-9) => Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b));

type Cx = [number, number];
const cmul = (a: Cx, b: Cx): Cx => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cexp = (theta: number): Cx => [Math.cos(theta), Math.sin(theta)];
const cclose = (a: Cx, b: Cx, eps = 1e-9) => Math.abs(a[0] - b[0]) <= eps && Math.abs(a[1] - b[1]) <= eps;

// ---------------------------------------------------------------------------
// 有限循环群 Z_n 的商群：把 Z_n 商掉 ⟨[g]⟩，真造出陪集，数个数，再看商群里有没有阶等于个数的元素（即是否循环）。
// ---------------------------------------------------------------------------

interface FiniteQuotient {
  size: number;
  cyclic: boolean;
}

function quotientZn(n: number, g: number): FiniteQuotient {
  const H = new Set<number>();
  let x = 0;
  do {
    H.add(x);
    x = mod(x + g, n);
  } while (x !== 0);
  const cosetOf = (a: number) => Math.min(...[...H].map((h) => mod(a + h, n)));
  const cosets = new Set<number>();
  for (let a = 0; a < n; a++) cosets.add(cosetOf(a));
  const size = cosets.size;
  // 商群里 c 的阶：反复加 c 直到落回 H 的陪集代表 0。
  let cyclic = false;
  for (const c of cosets) {
    let k = 1;
    let y = c;
    while (cosetOf(y) !== 0) {
      y = mod(y + c, n);
      k++;
    }
    if (k === size) cyclic = true;
  }
  return { size, cyclic };
}

/** 两个有限阿贝尔群同构的判法这里只需要：一边是循环群 Z_k，另一边是 size、cyclic 已知的商群。 */
const isoToZ = (q: FiniteQuotient, k: number) => q.size === k && q.cyclic;

function p1(): number[] {
  // A：Z12/⟨[3]⟩ 与 Z4
  const A = isoToZ(quotientZn(12, 3), 4);
  // B：Z24/⟨[8]⟩ 与 Z8
  const B = isoToZ(quotientZn(24, 8), 8);
  // C：R/Z 与 R/3Z。候选映射 t + Z ↦ 3t + 3Z：在一批检验数上查良定义（t 换成 t + k）、保持加法、单射（3t ∈ 3Z ⟺ t ∈ Z）、满射（u + 3Z 是 u/3 的像）。
  const inR3Z = (u: number) => close(u / 3, Math.round(u / 3), 1e-12);
  const sample = [-2.75, -1, -0.4, 0, 0.3, 0.5, 1.2, 2.9, 7.125];
  let C = true;
  for (const t of sample) {
    for (const k of [-3, -1, 1, 4]) if (!inR3Z(3 * (t + k) - 3 * t)) C = false; // 良定义
    for (const s of sample) if (!inR3Z(3 * (s + t) - (3 * s + 3 * t))) C = false; // 保持加法
    const inZ = close(t, Math.round(t), 1e-12);
    if (inR3Z(3 * t) !== inZ) C = false; // 核恰是 Z
    if (!inR3Z(3 * (t / 3) - t)) C = false; // 满射
  }
  // D：R/Z 里 1/2 + Z 的阶是 2（1/2 ∉ Z，1 ∈ Z）；(R,+) 里 2x = 0 只有 x = 0。同构保持元素的阶，所以不同构。
  const halfOrder2 = !close(0.5, Math.round(0.5)) && close(2 * 0.5, Math.round(2 * 0.5));
  const D = !halfOrder2;
  // E：Z12/⟨[4]⟩ 与 Z3
  const E = isoToZ(quotientZn(12, 4), 3);
  if (quotientZn(12, 3).size !== 3 || quotientZn(12, 4).size !== 4) throw new Error('p1：A、E 的商群个数不对');
  return [A, B, C, D, E].flatMap((t, i) => (t ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p2：Z36 上 [a] ↦ [8a]，逐个 a 算像，数核与像集的元素个数（不套同态基本定理）。
// ---------------------------------------------------------------------------

function p2(): number[] {
  const n = 36;
  let ker = 0;
  const img = new Set<number>();
  for (let a = 0; a < n; a++) {
    const y = mod(8 * a, n);
    if (y === 0) ker++;
    img.add(y);
  }
  // 顺带查它确实是同态、良定义
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) if (mod(8 * (a + b), n) !== mod(8 * a + 8 * b, n)) throw new Error('p2 不是同态');
  for (let a = 0; a < 3 * n; a++) if (mod(8 * a, n) !== mod(8 * (a % n), n)) throw new Error('p2 不良定义');
  return [ker, img.size];
}

// ---------------------------------------------------------------------------
// p3：零点起 t 小时（0 ≤ t < 24），分针转角 t 圈、时针 t/12 圈（都取小数部分）。
// 法一：在 [0, 24) 上以 1/(11·12·100) 小时为步长扫，数两针位置之差（模 1）从「略小于 1」跳到「略大于 0」的次数，加上 t = 0。
// 法二：精确有理数：两针重合 ⟺ t − t/12 是整数；对 t = p/q（q = 11·12，p = 0..24q−1）逐个查。
// ---------------------------------------------------------------------------

function p3(): number {
  // 法二（精确）
  const q = 11 * 12;
  let exact = 0;
  for (let p = 0; p < 24 * q; p++) {
    // t = p/q；11t/12 = 11p/(12q) 是整数 ⟺ 12q | 11p
    if ((11 * p) % (12 * q) === 0) exact++;
  }
  // 法一（数值扫描）
  const steps = 24 * 11 * 12 * 100;
  let crossings = 1; // t = 0 那次
  let prev = 0;
  for (let i = 1; i < steps; i++) {
    const t = (24 * i) / steps;
    const minute = t - Math.floor(t);
    const hour = t / 12 - Math.floor(t / 12);
    const d = mod(minute - hour, 1);
    // 差从接近 1 绕回接近 0：分针又追上时针。重合点正好落在格点上时，浮点误差让它在这一步或下一步被数到，只数一次。
    if (d < prev - 0.5) crossings++;
    prev = d;
  }
  if (crossings !== exact) throw new Error(`p3 两种数法不一致：${crossings} 与 ${exact}`);
  return exact;
}

// ---------------------------------------------------------------------------
// p4：逐格模拟。第 k 格时 6 根辐条的转角（圈）是 j/6 + k·3.5/24（mod 1）。
// 相邻两格之间，找所有把前一格的辐条集合送到后一格的转动 δ（在 (−1/2, 1/2] 里按 1/2400 圈的格扫，再精修），
// 取 |δ| 最小的那个作「看起来」的转动；连拍 24 格（1 秒），把各格的 δ 加起来。正转记正。
// ---------------------------------------------------------------------------

function p4(): number {
  const spokes = 6;
  const perSecond = 3.5;
  const fps = 24;
  const angles = (k: number) => Array.from({ length: spokes }, (_, j) => mod(j / spokes + (k * perSecond) / fps, 1)).sort((a, b) => a - b);
  const sameSet = (a: number[], b: number[]) => {
    const as = [...a].sort((x, y) => x - y);
    const bs = [...b].sort((x, y) => x - y);
    return as.every((x, i) => {
      const d = Math.abs(x - bs[i]);
      return d < 1e-9 || Math.abs(d - 1) < 1e-9;
    });
  };
  let total = 0;
  for (let k = 0; k < fps; k++) {
    const A = angles(k);
    const B = angles(k + 1);
    // 候选 δ：把 A 的第一根送到 B 的任意一根，再查整组是否对上
    const cands: number[] = [];
    for (const b of B) {
      let d = mod(b - A[0], 1);
      if (d > 0.5) d -= 1;
      if (sameSet(A.map((a) => mod(a + d, 1)), B)) cands.push(d);
    }
    if (cands.length !== spokes) throw new Error('p4：每格之间应有 6 种对得上的转动');
    cands.sort((x, y) => Math.abs(x) - Math.abs(y));
    if (Math.abs(Math.abs(cands[0]) - Math.abs(cands[1])) < 1e-12) throw new Error('p4：转得最少的那种不唯一');
    total += cands[0];
  }
  return total;
}

// ---------------------------------------------------------------------------
// 讲解、例题、误区
// ---------------------------------------------------------------------------

function checkLesson() {
  const phi = (t: number) => cexp(2 * Math.PI * t);
  const sample = [-2.3, -1, -0.25, 0, 0.3, 0.75, 1, 1.5, 3.125];
  for (const s of sample) for (const t of sample) if (!cclose(phi(s + t), cmul(phi(s), phi(t)))) throw new Error('φ 不保持运算');
  // 核：在 [-3, 3] 上按 1/1000 扫，φ(t) = 1 恰在整数处
  for (let i = -3000; i <= 3000; i++) {
    const t = i / 1000;
    const one = cclose(phi(t), [1, 0], 1e-9);
    if (one !== (i % 1000 === 0)) throw new Error(`φ(${t}) = 1 判断不对`);
  }
  // θ ↦ e^{iθ} 的核是 2πZ
  for (const k of [-2, -1, 0, 1, 3]) if (!cclose(cexp(2 * Math.PI * k), [1, 0])) throw new Error('2πk 不在核里');
  if (cclose(cexp(Math.PI), [1, 0]) || cclose(cexp(1), [1, 0])) throw new Error('π、1 不该在核里');
  // Z → S¹，k ↦ e^{2πik/n}：像恰有 n 个点，核是 nZ
  for (let n = 1; n <= 30; n++) {
    const pts: Cx[] = [];
    for (let k = -3 * n; k <= 3 * n; k++) {
      const z = cexp((2 * Math.PI * k) / n);
      if (cclose(z, [1, 0], 1e-9) !== (k % n === 0)) throw new Error(`n = ${n} 的核不对`);
      if (!pts.some((p) => cclose(p, z, 1e-9))) pts.push(z);
    }
    if (pts.length !== n) throw new Error(`n = ${n} 的像不是 n 个点`);
  }
  // 干支：Z60 → Z12
  let ker = 0;
  const img = new Set<number>();
  for (let k = 0; k < 60; k++) {
    if (k % 12 === 0) ker++;
    img.add(k % 12);
  }
  if (ker !== 5 || img.size !== 12) throw new Error('干支的核、像不对');
  // 误区 1：Z4 → Z8，[a]4 ↦ [2a]8
  for (let a = 0; a < 20; a++) if (mod(2 * a, 8) !== mod(2 * (a % 4), 8)) throw new Error('误区 1 的映射不良定义');
  let ker1 = 0;
  for (let a = 0; a < 4; a++) if (mod(2 * a, 8) === 0) ker1++;
  if (ker1 !== 1) throw new Error('误区 1 的核不只 [0]');
  // 误区 2
  if (!close(mod(0.6 + 0.7, 1), 0.3, 1e-12)) throw new Error('误区 2 的代表元不对');
}

function checkExample1() {
  const psi = (r: number) => cexp(2 * Math.PI * Math.log2(r));
  const sample = [0.3, 0.5, 1, 1.5, 2, Math.SQRT2, 3, 440 / 261.6, 7.9];
  for (const r of sample) for (const s of sample) if (!cclose(psi(r * s), cmul(psi(r), psi(s)), 1e-9)) throw new Error('例 1：ψ 不保持乘法');
  for (const r of [0.125, 0.25, 0.5, 1, 2, 4, 8, 1024]) if (!cclose(psi(r), [1, 0], 1e-9)) throw new Error('例 1：2 的幂不在核里');
  for (const r of [0.3, 1.5, 3, Math.SQRT2, 880 / 660]) if (cclose(psi(r), [1, 0], 1e-6)) throw new Error('例 1：非 2 的幂落进了核');
  if (!cclose(psi(880 / 440), [1, 0])) throw new Error('例 1：A5 和 A4 不在同一个陪集');
  if (!cclose(psi(Math.SQRT2), [-1, 0], 1e-9)) throw new Error('例 1：半个八度不是半圈');
  const semitone = Math.pow(2, 1 / 12);
  const ang = (Math.atan2(psi(semitone)[1], psi(semitone)[0]) * 180) / Math.PI;
  if (!close(ang, 30, 1e-9)) throw new Error('例 1：半音不是 30°');
  const pts: Cx[] = [];
  for (let k = 0; k < 12; k++) {
    const z = psi(Math.pow(semitone, k));
    if (!cclose(z, cexp((2 * Math.PI * k) / 12), 1e-9)) throw new Error('例 1：音不在 12 次单位根上');
    if (!pts.some((p) => cclose(p, z, 1e-9))) pts.push(z);
  }
  if (pts.length !== 12) throw new Error('例 1：12 个音没落在 12 个不同的点');
}

// ---------------------------------------------------------------------------
// 图 winding.svg
// ---------------------------------------------------------------------------

function checkFigure() {
  const svg = fs.readFileSync(path.join(ROOT, 'content/math/abstract-algebra/isomorphism-theorems/winding.svg'), 'utf8');
  const cx = 330;
  const cy = 200;
  const spiral = svg.match(/<path d="(M280[^"]+)"/);
  if (!spiral) throw new Error('图：找不到螺线');
  const pts = [...spiral[1].matchAll(/([\d.]+) ([\d.]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
  // 屏幕上 y 向下，换成数学方向：角度 atan2(cy − y, x − cx)，逐点展开
  let prevAng = Math.atan2(cy - pts[0][1], pts[0][0] - cx);
  let turns = prevAng / (2 * Math.PI);
  const ts: number[] = [];
  for (const [x, y] of pts) {
    const a = Math.atan2(cy - y, x - cx);
    let d = a - prevAng;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    if (d <= 0 && ts.length > 0) throw new Error('图：螺线不是一直逆时针绕');
    turns += d / (2 * Math.PI);
    prevAng = a;
    ts.push(turns);
  }
  // 起点在第三象限：atan2 给的展开角从约 −0.4 圈起（若从 +0.6 起就差一整圈），按整圈对齐到 t ≈ −0.4
  const shift = Math.round(-0.4 - ts[0]);
  for (let i = 0; i < pts.length; i++) {
    const t = ts[i] + shift;
    const r = Math.hypot(pts[i][0] - cx, pts[i][1] - cy);
    if (Math.abs(r - (75 + 34 * t)) > 1) throw new Error(`图：螺线第 ${i} 点半径 ${r.toFixed(2)} 和 t = ${t.toFixed(3)} 对不上`);
  }
  const t0 = ts[0] + shift;
  const t1 = ts[ts.length - 1] + shift;
  if (Math.abs(t0 + 0.4) > 0.02 || Math.abs(t1 - 2.4) > 0.02) throw new Error(`图：螺线的 t 范围是 ${t0}–${t1}`);
  // 6 个小圆点
  const dots = [...svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="3.5"/g)].map((m) => [Number(m[1]), Number(m[2])]);
  const want = [
    [0, 0],
    [1, 0],
    [2, 0],
    [0.25, 1],
    [1.25, 1],
    [2.25, 1],
  ]; // [t, 方向：0 向右、1 向上]
  if (dots.length !== 6) throw new Error('图：圆点不是 6 个');
  for (const [t, dir] of want) {
    const r = 75 + 34 * t;
    const p = dir === 0 ? [cx + r, cy] : [cx, cy - r];
    if (!dots.some((d) => Math.hypot(d[0] - p[0], d[1] - p[1]) < 0.2)) throw new Error(`图：t = ${t} 的圆点不在螺线上该在的地方`);
  }
  // 强调色的两点在单位圆（半径 45）上的 1、i
  if (!/<circle cx="330" cy="200" r="45"/.test(svg)) throw new Error('图：单位圆不对');
  if (!/<circle cx="375" cy="200" r="4.5"/.test(svg) || !/<circle cx="330" cy="155" r="4.5"/.test(svg)) throw new Error('图：1、i 两点不对');
  // 虚线是径向的：水平线 y = 200 从 473 到 375，竖直线 x = 330 从 48.5 到 155
  if (!/M473\.0 200 L375 200/.test(svg) || !/M330 48\.5 L330 155/.test(svg)) throw new Error('图：虚线不对');
  // 箭头：三角形里离另两点中点最远的那个顶点是箭尖，方向和螺线在那里 t 增大的方向一致
  const arrow = svg.match(/<path d="M([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) L([\d.]+) ([\d.]+) Z"/);
  if (!arrow) throw new Error('图：找不到箭头');
  const tri = [
    [Number(arrow[1]), Number(arrow[2])],
    [Number(arrow[3]), Number(arrow[4])],
    [Number(arrow[5]), Number(arrow[6])],
  ];
  const tip = tri[0];
  const mid = [(tri[1][0] + tri[2][0]) / 2, (tri[1][1] + tri[2][1]) / 2];
  const dir = [tip[0] - mid[0], tip[1] - mid[1]];
  // 螺线上离箭尖最近的点和它的后一个点
  let best = 0;
  for (let i = 0; i < pts.length; i++) if (Math.hypot(pts[i][0] - tip[0], pts[i][1] - tip[1]) < Math.hypot(pts[best][0] - tip[0], pts[best][1] - tip[1])) best = i;
  const tan = [pts[best + 1][0] - pts[best][0], pts[best + 1][1] - pts[best][1]];
  if (dir[0] * tan[0] + dir[1] * tan[1] <= 0) throw new Error('图：箭头指反了');
}

// ---------------------------------------------------------------------------
// 难题、思考题里的事实
// ---------------------------------------------------------------------------

function checkP5() {
  for (const theta of [0, 0.7, 2, -2.5]) {
    for (const r of [0.5, 1, 3]) {
      // 射线 s e^{iθ}（s > 0）与圆 |w| = r 的交点：按 s 扫，只在 s = r 处模为 r
      const hits: number[] = [];
      for (let i = 1; i <= 4000; i++) {
        const s = i / 1000;
        if (Math.abs(Math.hypot(...([s * Math.cos(theta), s * Math.sin(theta)] as [number, number])) - r) < 1e-12) hits.push(s);
      }
      if (hits.length !== 1 || !close(hits[0], r)) throw new Error('第 5 题（3）：交点不唯一');
    }
  }
}

function checkP6() {
  for (let m = 1; m <= 24; m++)
    for (let n = 1; n <= 24; n++) {
      const homs: number[] = [];
      for (let x = 0; x < n; x++) if ((m * x) % n === 0) homs.push(x);
      if (homs.length !== gcd(m, n)) throw new Error(`第 6 题：Z${m} → Z${n} 的同态个数不是 gcd`);
      let surj = false;
      for (const x of homs) {
        const img = new Set<number>();
        for (let a = 0; a < m; a++) img.add((a * x) % n);
        if (gcd(m, n) % img.size !== 0) throw new Error('第 6 题：像的个数不整除 gcd');
        if (img.size === n) surj = true;
      }
      if (surj !== (m % n === 0)) throw new Error('第 6 题（2）不对');
      if ((homs.length === 1) !== (gcd(m, n) === 1)) throw new Error('第 6 题（3）不对');
    }
}

function checkP7() {
  // 地球自转 15°/h；船以恒定角速度绕一圈用 D 天（D = 30、100、1000）。
  for (const dir of [-1, 1]) {
    for (const D of [30, 100, 1000]) {
      const totalH = 24 * D;
      const dt = 1 / 60;
      let shipDays = 0;
      let shoreDays = 0;
      let prevShip = 0;
      let prevShore = 0;
      for (let T = dt; T <= totalH + 1e-9; T += dt) {
        const Lambda = (dir * 360 * T) / totalH;
        const ship = T + Lambda / 15;
        if (Math.floor(ship / 24) > Math.floor(prevShip / 24)) shipDays++;
        if (Math.floor(T / 24) > Math.floor(prevShore / 24)) shoreDays++;
        prevShip = ship;
        prevShore = T;
      }
      if (shipDays - shoreDays !== dir) throw new Error(`第 7 题：方向 ${dir}、${D} 天时差 ${shipDays - shoreDays} 天`);
    }
  }
}

function checkP8() {
  const ker: number[] = [];
  for (let th = 0; th < 360; th += 0.5) if (mod(2 * th, 360) === 0) ker.push(th);
  if (ker.join(',') !== '0,180') throw new Error('第 8 题：核不对');
  const vx = Math.cos((359 * Math.PI) / 180) + Math.cos((1 * Math.PI) / 180);
  const vy = Math.sin((359 * Math.PI) / 180) + Math.sin((1 * Math.PI) / 180);
  const mean = mod((Math.atan2(vy, vx) * 180) / Math.PI, 360);
  if (!(Math.abs(mean) < 1e-9 || Math.abs(mean - 360) < 1e-9)) throw new Error('第 8 题：向量平均不是 0°');
  // 两个解 180 和 0：离 359、1 都近的是 0
  if (Math.abs(mod(2 * 0 - (359 + 1), 360)) > 1e-9 || Math.abs(mod(2 * 180 - (359 + 1), 360)) > 1e-9) throw new Error('第 8 题：两解不对');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.isomorphism-theorems',
  notes: {
    p1:
      '有限的三项真造出 Z_n 的陪集：Z12/⟨[3]⟩ 3 个元素、Z12/⟨[4]⟩ 4 个，个数对不上，A、E 不同构；Z24/⟨[8]⟩ 8 个元素且有 8 阶元素，是 Z8。' +
      'C 用 t + Z ↦ 3t + 3Z 在一批检验数上查良定义、保持加法、核恰是 Z、满射；D 由 1/2 + Z 的阶是 2 而 (R,+) 没有非零有限阶元素判否。选 B、C。',
    p2: '逐个 a = 0..35 算 8a mod 36：等于 0 的有 a = 0、9、18、27 四个；像集是 4 的倍数的 9 个类。',
    p3:
      '法一：t 在 [0, 24) 上按 1/13200 小时扫，数两针位置差（模 1）从接近 1 绕回接近 0 的次数，加上 t = 0；法二：t = p/132 逐个查 t − t/12 是否整数。两法都是 22。' +
      '题面「从零点起，到次日零点前」「零点那次也算」把 24 点排除、0 点算上。',
    p4:
      '逐格模拟 24 格：第 k 格 6 根辐条的转角是 j/6 + 3.5k/24（模 1）。相邻两格之间对得上的转动有 6 种，取绝对值最小的那种（每格都是 −1/48 圈，唯一），' +
      '24 格加起来是 −0.5 圈。',
  },
  compute() {
    checkLesson();
    checkExample1();
    checkFigure();
    checkP5();
    checkP6();
    checkP7();
    checkP8();
    return {
      p1: { type: 'choice', value: p1() },
      p2: { type: 'tuple', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'number', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
