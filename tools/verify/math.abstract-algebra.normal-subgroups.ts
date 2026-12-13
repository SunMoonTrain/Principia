// 独立验算 math.abstract-algebra.normal-subgroups 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.normal-subgroups.ts
//
// 群都真造出来：D_n 用正 n 边形顶点 0..n−1 的置换表示（r: i ↦ i+1 逆时针，s: i ↦ −i，
// 和 groups、cosets-lagrange 的约定一致：D3 里 s 不动位置 1，sr = r²s）；乘积 ab = a∘b，先做右边。
// 另外顺带核讲解、例题、图和几道难题、思考题里的事实（不对时直接抛错）：
// - 讲解：sr² = rs，rsr⁻¹ = r²s ∉ {e,s}，(rs)r = s，r·r = r² ∈ r²H；三条等价、商群良定义在 D3、D4、D6 的全部子群上逐个核。
// - 「N 不正规时规定一定会坏」：在 D3、D4、D6 的每个不正规子群上，按讲解的办法取 g、n，确实乘出两个不同的陪集。
// - 图 d3-tables.svg：从 SVG 里读出两张表 72 格的文字和底色，逐格和真算的 D3 乘法、所在陪集对照；
//   右表除最左一列块外，六块里都恰好混着两个左陪集。
// - 例 1、误区：D4/⟨r⟩ 的两个陪集是 4 个旋转、4 个翻折；s⟨r⟩ = sr⟨r⟩；D3 里 ⟨r⟩ 正规而 sr ≠ rs。
// - 第 7 题：穷举 Z10 的 945 种两两配法，能让组加组与挑法无关的只有相差 5 的一种。
// - 第 8 题：D3 的正规子群里使商群交换的是 ⟨r⟩、D3；(1) 的等价在 D3、D4、D6 的正规子群上逐个核。
// - 魔方：54 个色块的模拟（见 cube 部分）。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT, runVerification, type Verification } from './lib.ts';

// ---------------------------------------------------------------------------
// 置换与二面体群
// ---------------------------------------------------------------------------

type Perm = number[];
const compose = (a: Perm, b: Perm): Perm => b.map((x) => a[x]); // a∘b：先做 b
const inverse = (a: Perm): Perm => {
  const inv = new Array<number>(a.length);
  a.forEach((y, x) => (inv[y] = x));
  return inv;
};
const key = (p: Perm) => p.join(',');
const eqPerm = (a: Perm, b: Perm) => key(a) === key(b);

interface Dihedral {
  n: number;
  e: Perm;
  r: Perm;
  s: Perm;
  elems: Perm[];
  /** r^k s^j */
  word(k: number, j: number): Perm;
  name(p: Perm): string;
}

function power(p: Perm, k: number): Perm {
  let out = p.map((_, i) => i);
  for (let i = 0; i < k; i++) out = compose(p, out);
  return out;
}

function dihedral(n: number): Dihedral {
  const e = Array.from({ length: n }, (_, i) => i);
  const r = e.map((i) => (i + 1) % n);
  const s = e.map((i) => (n - i) % n);
  const word = (k: number, j: number) => compose(power(r, ((k % n) + n) % n), power(s, j));
  const elems: Perm[] = [];
  for (let j = 0; j < 2; j++) for (let k = 0; k < n; k++) elems.push(word(k, j));
  if (new Set(elems.map(key)).size !== 2 * n) throw new Error(`D${n} 应有 ${2 * n} 个元素`);
  const name = (p: Perm): string => {
    for (let j = 0; j < 2; j++)
      for (let k = 0; k < n; k++)
        if (eqPerm(word(k, j), p)) return (k === 0 ? (j ? '' : 'e') : k === 1 ? 'r' : `r${k}`) + (j ? 's' : '');
    throw new Error('不是 D_n 的元素');
  };
  return { n, e, r, s, elems, word, name };
}

const contains = (set: Perm[], p: Perm) => set.some((q) => eqPerm(q, p));
const sameSet = (a: Perm[], b: Perm[]) => a.length === b.length && a.every((p) => contains(b, p));

function isSubgroup(G: Perm[], H: Perm[]): boolean {
  if (!H.every((h) => contains(G, h))) return false;
  if (H.length === 0) return false;
  for (const a of H) for (const b of H) if (!contains(H, compose(a, inverse(b)))) return false;
  return true;
}

function leftCoset(g: Perm, H: Perm[]): Perm[] {
  return H.map((h) => compose(g, h));
}
function rightCoset(H: Perm[], g: Perm): Perm[] {
  return H.map((h) => compose(h, g));
}

/** gNg⁻¹ = N 对每个 g（定义），按集合比较。 */
function isNormalDef(G: Perm[], N: Perm[]): boolean {
  return G.every((g) => sameSet(N.map((n) => compose(compose(g, n), inverse(g))), N));
}
function isNormalCosets(G: Perm[], N: Perm[]): boolean {
  return G.every((g) => sameSet(leftCoset(g, N), rightCoset(N, g)));
}
function isNormalSubset(G: Perm[], N: Perm[]): boolean {
  return G.every((g) => N.every((n) => contains(N, compose(compose(g, n), inverse(g)))));
}

/** 所有子群：由不超过两个元素生成的子群就够了（D_n 的子群都最多由两个元素生成），再去重。 */
function generated(G: Perm[], gens: Perm[]): Perm[] {
  let H: Perm[] = [G[0].map((_, i) => i)];
  let grew = true;
  while (grew) {
    grew = false;
    for (const a of [...H, ...gens])
      for (const b of [...H, ...gens]) {
        const c = compose(a, b);
        if (!contains(H, c)) {
          H.push(c);
          grew = true;
        }
      }
  }
  H = H.filter((p) => contains(G, p));
  return H;
}
function allSubgroups(G: Perm[]): Perm[][] {
  const out: Perm[][] = [];
  for (const a of G)
    for (const b of G) {
      const H = generated(G, [a, b]);
      if (!out.some((K) => sameSet(K, H))) out.push(H);
    }
  return out;
}

/** 商群良定义：对每对陪集、每对代表元，积落在同一个陪集里。 */
function quotientWellDefined(G: Perm[], N: Perm[]): boolean {
  for (const a of G)
    for (const b of G) {
      const target = leftCoset(compose(a, b), N);
      for (const a2 of leftCoset(a, N))
        for (const b2 of leftCoset(b, N)) if (!contains(target, compose(a2, b2))) return false;
    }
  return true;
}

function checkTheorems(): void {
  for (const n of [3, 4, 6]) {
    const D = dihedral(n);
    const subs = allSubgroups(D.elems);
    for (const N of subs) {
      if (!isSubgroup(D.elems, N)) throw new Error('子群枚举有误');
      const a = isNormalDef(D.elems, N),
        b = isNormalCosets(D.elems, N),
        c = isNormalSubset(D.elems, N);
      if (a !== b || a !== c) throw new Error(`D${n}：三条判别不等价`);
      if (quotientWellDefined(D.elems, N) !== a) throw new Error(`D${n}：良定义和正规不一致`);
      if (!a) {
        // 讲解 :95 的办法：找 g、n 使 gng⁻¹ ∉ N；拿 gN 乘 g⁻¹N，代表元 (g, g⁻¹) 和 (gn, g⁻¹)
        let found = false;
        for (const g of D.elems)
          for (const x of N) {
            const conj = compose(compose(g, x), inverse(g));
            if (contains(N, conj)) continue;
            const p1 = compose(g, inverse(g));
            const p2 = compose(compose(g, x), inverse(g));
            if (!contains(N, p1) || contains(N, p2)) throw new Error('边界情况的推理不对');
            if (!contains(leftCoset(g, N), compose(g, x))) throw new Error('gn 不在 gN 里');
            found = true;
          }
        if (!found) throw new Error('不正规却找不到 gng⁻¹ ∉ N');
      }
      // 自然同态：满、核是 N（只在正规时）
      if (a) {
        const ker = D.elems.filter((g) => sameSet(leftCoset(g, N), N));
        if (!sameSet(ker, N)) throw new Error('自然同态的核不是 N');
      }
    }
    // 指数为 2 的子群都正规（第 5 题）
    for (const N of subs) if (N.length * 2 === D.elems.length && !isNormalDef(D.elems, N)) throw new Error('指数 2 却不正规');
  }
}

function checkLessonD3(): void {
  const D = dihedral(3);
  const { r, s, e } = D;
  const r2 = power(r, 2);
  if (!eqPerm(compose(s, r), compose(r2, s))) throw new Error('D3：sr ≠ r²s');
  if (!eqPerm(compose(s, r2), compose(r, s))) throw new Error('D3：sr² ≠ rs');
  const rsr1 = compose(compose(r, s), inverse(r));
  if (!eqPerm(rsr1, compose(r2, s))) throw new Error('rsr⁻¹ ≠ r²s');
  const H = [e, s];
  if (contains(H, rsr1)) throw new Error('rsr⁻¹ 应不在 H 里');
  // :101 rH = {r, rs}；r·r = r² ∈ r²H；(rs)r = s ∈ H
  if (!sameSet(leftCoset(r, H), [r, compose(r, s)])) throw new Error('rH');
  if (!contains(leftCoset(r2, H), compose(r, r))) throw new Error('r·r 不在 r²H');
  if (!eqPerm(compose(compose(r, s), r), s)) throw new Error('(rs)r ≠ s');
  // 误区 1：⟨r⟩ 正规，可 sr ≠ rs；s⟨r⟩ = ⟨r⟩s
  const R = [e, r, r2];
  if (!isNormalDef(D.elems, R)) throw new Error('⟨r⟩ 应正规');
  if (eqPerm(compose(s, r), compose(r, s))) throw new Error('sr 应 ≠ rs');
  if (!sameSet(leftCoset(s, R), rightCoset(R, s))) throw new Error('s⟨r⟩ ≠ ⟨r⟩s');
  // 共轭：A⁻¹BA 就是 gBg⁻¹，g = A⁻¹（对 D3 的每对元素）
  for (const A of D.elems)
    for (const B of D.elems) {
      const g = inverse(A);
      if (!eqPerm(compose(compose(inverse(A), B), A), compose(compose(g, B), inverse(g)))) throw new Error('共轭的写法');
    }
}

function checkExample1(): void {
  const D = dihedral(4);
  const { r, s, e } = D;
  const R = [0, 1, 2, 3].map((k) => power(r, k));
  if (!isNormalDef(D.elems, R)) throw new Error('⟨r⟩ 在 D4 里应正规');
  const sR = leftCoset(s, R);
  // s⟨r⟩ = {s, sr, sr², sr³}，都是翻折（置换的「行列式」= −1：顶点的循环次序反过来）
  const isReflection = (p: Perm) => (p[1] - p[0] + 4) % 4 === 3;
  if (!sR.every(isReflection) || R.some(isReflection)) throw new Error('例 1：陪集不是旋转/翻折');
  if (!sameSet(leftCoset(compose(s, s), R), R)) throw new Error('例 1：s² 不在 ⟨r⟩');
  // 误区 2：s⟨r⟩ = sr⟨r⟩，s ≠ sr
  if (!sameSet(sR, leftCoset(compose(s, r), R)) || eqPerm(s, compose(s, r))) throw new Error('误区 2');
  void e;
}

// ---------------------------------------------------------------------------
// 图 d3-tables.svg：读出格里的字和底色
// ---------------------------------------------------------------------------

function checkFigure(): void {
  const svg = fs.readFileSync(path.join(ROOT, 'content/math/abstract-algebra/normal-subgroups/d3-tables.svg'), 'utf8');
  const texts = [...svg.matchAll(/<text x="([\d.]+)" y="([\d.]+)"[^>]*>(.*?)<\/text>/g)].map((m) => ({
    x: Number(m[1]),
    y: Number(m[2]),
    t: m[3].replace(/<[^>]+>/g, ''),
  }));
  const rects = [...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="36" height="27" style="fill: var\(--(\w+)/g)].map((m) => ({
    x: Number(m[1]),
    y: Number(m[2]),
    c: m[3],
  }));
  const D = dihedral(3);
  const byName = new Map(D.elems.map((p) => [D.name(p), p]));
  const nm = (t: string) => t.replace('r2', 'r2'); // r²s 在 SVG 里拼成 r2s
  const toPerm = (t: string) => {
    const p = byName.get(nm(t));
    if (!p) throw new Error(`图里认不出 ${t}`);
    return p;
  };
  const cellText = (x: number, y: number) => {
    const hit = texts.find((t) => t.x === x && t.y === y);
    if (!hit) throw new Error(`图里 (${x},${y}) 没字`);
    return hit.t;
  };
  const colorAt = (x: number, y: number) => rects.find((q) => q.x === x && q.y === y)?.c ?? 'none';

  const tables = [
    { x0: 24, heads: ['e', 'r', 'r2', 's', 'rs', 'r2s'] },
    { x0: 384, heads: ['e', 's', 'r', 'rs', 'r2', 'r2s'] },
  ];
  const H = [D.e, D.s];
  const R = [D.e, D.r, power(D.r, 2)];
  for (const [ti, T] of tables.entries()) {
    for (let j = 0; j < 6; j++) {
      if (cellText(T.x0 + 54 + 36 * j, 66.5) !== T.heads[j]) throw new Error(`表 ${ti} 列头 ${j}`);
      if (cellText(T.x0 + 18, 93.5 + 27 * j) !== T.heads[j]) throw new Error(`表 ${ti} 行头 ${j}`);
    }
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 6; j++) {
        const prod = compose(toPerm(T.heads[i]), toPerm(T.heads[j])); // 第 i 行第 j 列 = 行头·列头，先做列头
        const cx = T.x0 + 54 + 36 * j,
          cy = 93.5 + 27 * i;
        if (cellText(cx, cy) !== D.name(prod)) throw new Error(`表 ${ti} 第 ${i + 1} 行第 ${j + 1} 列：图上 ${cellText(cx, cy)}，应为 ${D.name(prod)}`);
        const c = colorAt(T.x0 + 36 + 36 * j, 75 + 27 * i);
        let want: string;
        if (ti === 0) want = contains(R, prod) ? 'none' : 'good';
        else want = contains(H, prod) ? 'none' : contains(leftCoset(D.r, H), prod) ? 'accent' : 'muted';
        if (c !== want) throw new Error(`表 ${ti} 第 ${i + 1} 行第 ${j + 1} 列底色 ${c}，应为 ${want}`);
      }
    // 块里的颜色种数
    for (let bi = 0; bi < (ti === 0 ? 2 : 3); bi++)
      for (let bj = 0; bj < (ti === 0 ? 2 : 3); bj++) {
        const w = ti === 0 ? 3 : 2;
        const colors = new Set<string>();
        for (let i = 0; i < w; i++) for (let j = 0; j < w; j++) colors.add(colorAt(T.x0 + 36 + 36 * (bj * w + j), 75 + 27 * (bi * w + i)));
        const want = ti === 0 || bj === 0 ? 1 : 2;
        if (colors.size !== want) throw new Error(`表 ${ti} 块 (${bi},${bj}) 有 ${colors.size} 种颜色，应为 ${want}`);
      }
  }
}

// ---------------------------------------------------------------------------
// p1：D4 的五个集合，先查是不是子群，再按定义查正规。另核 rs 是对角线翻折。
// 正方形四个角在 45°+90°k，s 沿竖直轴：45° ↔ 135°、225° ↔ 315°，即 0 ↔ 1、2 ↔ 3。
// ---------------------------------------------------------------------------

function p1(): number[] {
  const n = 4;
  const e = [0, 1, 2, 3];
  const r = [1, 2, 3, 0];
  const s = [1, 0, 3, 2];
  const w = (k: number, j: number) => compose(power(r, k), power(s, j));
  const G: Perm[] = [];
  for (let j = 0; j < 2; j++) for (let k = 0; k < n; k++) G.push(w(k, j));
  const rs = compose(r, s);
  // rs 不动两个相对的角（1 和 3，即 135° 和 315°）：对角线翻折
  if (!(rs[1] === 1 && rs[3] === 3 && rs[0] === 2)) throw new Error('rs 应是对角线翻折');
  const options: Perm[][] = [
    [e, rs],
    [e, w(2, 0)],
    [e, r, w(3, 0)],
    [e, w(2, 0), s, w(2, 1)],
    [e, w(2, 0), rs, w(3, 1)],
  ];
  const res = options.map((N) => isSubgroup(G, N) && isNormalDef(G, N));
  if (isSubgroup(G, options[2])) throw new Error('C 应不是子群');
  if (!isSubgroup(G, options[0])) throw new Error('A 应是子群');
  return res.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p2：第 k 次自检在 9k 点（24 小时制）。电子钟（24 小时制）显示 0:00 ⇔ 9k ∈ 24ℤ；
// 墙上时针指 12 ⇔ 9k 落在 ⟨[12]⟩ 这个陪集 ⇔ 9k ∈ 12ℤ。显式造出 Z24/⟨[12]⟩ 的陪集来判。
// ---------------------------------------------------------------------------

function p2(): number[] {
  const N = [0, 12];
  const cosetOf = (a: number) => N.map((x) => (a + x) % 24).sort((p, q) => p - q).join(',');
  let k1 = 0,
    k2 = 0;
  for (let k = 1; k <= 100 && (!k1 || !k2); k++) {
    const t = (9 * k) % 24;
    if (!k1 && t === 0) k1 = k;
    if (!k2 && cosetOf(t) === cosetOf(0)) k2 = k;
  }
  return [k1, k2];
}

// ---------------------------------------------------------------------------
// p3：D6/{e, r³}，造出 6 个陪集，按代表元乘，数阶为 2 的陪集。另核 r³ 和每个元素交换。
// ---------------------------------------------------------------------------

function p3(): number {
  const D = dihedral(6);
  const r3 = power(D.r, 3);
  const N = [D.e, r3];
  if (!D.elems.every((g) => eqPerm(compose(g, r3), compose(r3, g)))) throw new Error('r³ 应和每个元素交换');
  // 转 180° 把每条边送到对边：边 i = 顶点 i 到 i+1
  for (let i = 0; i < 6; i++) if ((r3[i] - i + 6) % 6 !== 3) throw new Error('r³ 不是转 180°');
  const cosets: Perm[][] = [];
  for (const g of D.elems) if (!cosets.some((C) => contains(C, g))) cosets.push(leftCoset(g, N));
  if (cosets.length !== 6) throw new Error('D6/N 应有 6 个元素');
  let count = 0;
  for (const C of cosets) {
    if (contains(C, D.e)) continue;
    const sq = compose(C[0], C[0]);
    if (contains(N, sq)) count++;
  }
  return count;
}

// 复核时补的：题面改成「每个元素做一次会挪动对边、做两次三对对边都回原处」。
// 直接看 D6/N 在三对对边上的作用来数（不经过「阶」），和上面的数法对照。
function p3ByPairs(): number {
  const D = dihedral(6);
  const r3 = power(D.r, 3);
  const N = [D.e, r3];
  // 边 i 是顶点 i 到 i+1；对边对 = {i, i+3}，记作 i mod 3
  const edgeImage = (g: Perm, i: number) => {
    const a = g[i],
      b = g[(i + 1) % 6];
    return (b - a + 6) % 6 === 1 ? a : b; // 像的那条边的起点
  };
  const onPairs = (g: Perm) => [0, 1, 2].map((p) => edgeImage(g, p) % 3);
  // 同一个陪集里的两个对称在对边对上作用相同；只有 N 作用平凡（作用是忠实的）
  const cosets: Perm[][] = [];
  for (const g of D.elems) if (!cosets.some((C) => contains(C, g))) cosets.push(leftCoset(g, N));
  for (const C of cosets) if (key(onPairs(C[0])) !== key(onPairs(C[1]))) throw new Error('同一陪集在对边上作用不同');
  const trivial = cosets.filter((C) => key(onPairs(C[0])) === '0,1,2');
  if (trivial.length !== 1 || !contains(trivial[0], D.e)) throw new Error('只有 N 应不挪对边');
  let count = 0;
  for (const C of cosets) {
    const once = onPairs(C[0]);
    const twice = onPairs(compose(C[0], C[0]));
    if (key(once) !== '0,1,2' && key(twice) === '0,1,2') count++;
  }
  return count;
}

// ---------------------------------------------------------------------------
// p4（复核时换的新题）：角块位置 1..8 的置换（下标 0 不用），先做右边。
// A1 底层 5→6→7→8→5，A2 右层 7→3→2→6→7，B 1→2→3→1。时间上依次做 A1、A2、B，再撤回。
// 先撤 A2 再撤 A1：A1⁻¹∘A2⁻¹∘B∘A2∘A1；先撤 A1 再撤 A2：A2⁻¹∘A1⁻¹∘B∘A2∘A1。
// 每个选项 = (撤回的次序, 说的结果)，两样都对才算对。
// 另核：题面的两层在「上层 1234、下层 5678、5 在 1 下面」的编号下是真魔方的两个面，共用位置 6、7；
// 只拧一层（六个面的各种 90°、180° 拧法）没有一个能把位置 1、3、6 的块一起送进位置 1、2、3。
// ---------------------------------------------------------------------------

function p4(): number {
  const id = Array.from({ length: 9 }, (_, i) => i);
  const cyc = (...c: number[]) => {
    const P = [...id];
    c.forEach((x, i) => (P[x] = c[(i + 1) % c.length]));
    return P;
  };
  const B = cyc(1, 2, 3);
  const A1 = cyc(5, 6, 7, 8);
  const A2 = cyc(7, 3, 2, 6);
  const conj = (...ps: Perm[]) => ps.reduce((acc, p) => compose(acc, p));
  const right = conj(inverse(A1), inverse(A2), B, A2, A1); // 先撤 A2
  const wrong = conj(inverse(A2), inverse(A1), B, A2, A1); // 先撤 A1
  const moved = (P: Perm) => id.filter((x) => x > 0 && P[x] !== x);
  if (moved(right).join(',') !== '1,3,6') throw new Error('正确次序应只动 1、3、6');
  if (moved(wrong).length <= 3) throw new Error('错误次序应动更多块');
  if (wrong[2] !== 5) throw new Error('错误次序下位置 2 的块应停在 5');
  // 逐块跟踪一遍（和提示里写的序列对照）
  const trace = (x: number, steps: Perm[]) => steps.map((s) => (x = s[x]));
  const steps = [A1, A2, B, inverse(A2), inverse(A1)];
  if (trace(3, steps).join(',') !== '3,2,3,7,6') throw new Error('位置 3 的轨迹');
  if (trace(6, steps).join(',') !== '7,3,1,1,1') throw new Error('位置 6 的轨迹');
  if (trace(2, [A1, A2, B, inverse(A1), inverse(A2)]).join(',') !== '2,6,6,5,5') throw new Error('位置 2 在错误次序下的轨迹');
  // 五个选项
  const options: { undoA2First: boolean; claim: (P: Perm) => boolean }[] = [
    { undoA2First: false, claim: (P) => moved(P).join(',') === '1,3,6' },
    { undoA2First: true, claim: (P) => eqPerm(P, cyc(1, 2, 3)) },
    { undoA2First: true, claim: (P) => eqPerm(P, cyc(1, 6, 3)) },
    { undoA2First: true, claim: (P) => eqPerm(P, cyc(1, 3, 6)) },
    { undoA2First: true, claim: (P) => eqPerm(P, cyc(1, 3, 7)) },
  ];
  const hits = options.flatMap((o, i) => (o.claim(o.undoA2First ? right : wrong) ? [i + 1] : []));
  if (hits.length !== 1) throw new Error('p4 应恰有一个选项对');
  // E 是只算 A2 的 A2⁻¹BA2；C 是 D 的逆；B 是没做预备动作
  if (!eqPerm(conj(inverse(A2), B, A2), cyc(1, 3, 7))) throw new Error('E 应是 A2⁻¹BA2');
  // 真魔方上：面的四个角按圈的次序
  const faces = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [1, 2, 6, 5],
    [2, 3, 7, 6],
    [3, 4, 8, 7],
    [4, 1, 5, 8],
  ];
  const isFaceTurn = (c: number[]) =>
    faces.some((f) => [0, 1, 2, 3].some((k) => [1, -1].some((d) => c.every((x, i) => x === f[(((k + d * i) % 4) + 4) % 4]))));
  if (!isFaceTurn([5, 6, 7, 8]) || !isFaceTurn([7, 3, 2, 6])) throw new Error('题面的两层不是真魔方的面');
  for (const f of faces)
    for (let t = 1; t <= 3; t++) {
      let P = cyc(...f);
      P = power(P, t);
      if ([1, 3, 6].every((x) => [1, 2, 3].includes(P[x]))) throw new Error('一层就能搬过去');
    }
  return hits[0];
}

// ---------------------------------------------------------------------------
// 第 7 题：把 Z10 的 10 个尾号两两配成 5 组，穷举全部 945 种配法，
// 查「从两组里各挑一个相加，和所在的组与挑法无关」；应只剩相差 5 的那一种。
// 另核 (2)：相差 5 的配法每组加 1 仍是这 5 组；1&2、3&4… 加 1 以后乱了。
// ---------------------------------------------------------------------------

function pairings(rest: number[]): number[][][] {
  if (rest.length === 0) return [[]];
  const [a, ...others] = rest;
  const out: number[][][] = [];
  for (let i = 0; i < others.length; i++) {
    const b = others[i];
    for (const tail of pairings(others.filter((_, j) => j !== i))) out.push([[a, b], ...tail]);
  }
  return out;
}

function checkP7(): void {
  const all = pairings([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  if (all.length !== 945) throw new Error('配法应有 945 种');
  const good = all.filter((P) => {
    const blockOf = (x: number) => P.findIndex((g) => g.includes(((x % 10) + 10) % 10));
    for (const A of P)
      for (const B of P) {
        const blocks = new Set<number>();
        for (const a of A) for (const b of B) blocks.add(blockOf(a + b));
        if (blocks.size !== 1) return false;
      }
    return true;
  });
  if (good.length !== 1 || !good[0].every(([a, b]) => (b - a + 10) % 10 === 5)) throw new Error('第 7 题：配法应只有相差 5 的一种');
  const shifted = good[0].map(([a, b]) => [(a + 1) % 10, (b + 1) % 10].sort((p, q) => p - q).join(','));
  const orig = new Set(good[0].map(([a, b]) => [a, b].sort((p, q) => p - q).join(',')));
  if (!shifted.every((k) => orig.has(k))) throw new Error('第 7 题 (2)：加 1 后应仍是这 5 组');
  // 1&2 那种配法加 1：{2,3} 不是原来的一组
  const other = new Set(['1,2', '3,4', '5,6', '7,8', '0,9']);
  if (other.has('2,3')) throw new Error('第 7 题 (2)');
}

// ---------------------------------------------------------------------------
// 第 8 题 (2)：D3 的全部正规子群里，哪些使商群交换；rsr⁻¹s⁻¹ = r²。
// ---------------------------------------------------------------------------

function checkP8D3(): void {
  const D = dihedral(3);
  const subs = allSubgroups(D.elems);
  if (subs.length !== 6) throw new Error('D3 应有 6 个子群');
  const normals = subs.filter((N) => isNormalDef(D.elems, N));
  if (normals.length !== 3) throw new Error('D3 应有 3 个正规子群');
  const abelianQuotient = (N: Perm[]) =>
    D.elems.every((a) => D.elems.every((b) => sameSet(leftCoset(compose(a, b), N), leftCoset(compose(b, a), N))));
  const sizes = normals.filter(abelianQuotient).map((N) => N.length).sort((a, b) => a - b);
  if (sizes.join(',') !== '3,6') throw new Error('第 8 题 (2)：应是 ⟨r⟩ 和 D3');
  const comm = compose(compose(compose(D.r, D.s), inverse(D.r)), inverse(D.s));
  if (!eqPerm(comm, power(D.r, 2))) throw new Error('rsr⁻¹s⁻¹ ≠ r²');
  // (1)：G/N 交换 ⇔ 所有 aba⁻¹b⁻¹ ∈ N，在 D3、D4、D6 的全部正规子群上逐个核
  for (const n of [3, 4, 6]) {
    const G = dihedral(n);
    for (const N of allSubgroups(G.elems).filter((N) => isNormalDef(G.elems, N))) {
      const lhs = G.elems.every((a) => G.elems.every((b) => sameSet(leftCoset(compose(a, b), N), leftCoset(compose(b, a), N))));
      const rhs = G.elems.every((a) => G.elems.every((b) => contains(N, compose(compose(compose(a, b), inverse(a)), inverse(b)))));
      if (lhs !== rhs) throw new Error(`第 8 题 (1) 在 D${n} 上不成立`);
    }
  }
}

// ---------------------------------------------------------------------------
// 魔方：54 个色块的模拟。每个色块记 (所在小块的位置, 朝外的法向)，x 向右、y 向上、z 向前。
// R/U/F 是对着那一面看顺时针拧 90°（绕 +x/+y/+z 转 −90°），L/D/B 绕 −x/−y/−z 顺时针。
// 核：(a) 讲解说的那种 B，常见写法 R' F R' B2 R F' R' B2 R2（不转整个魔方时的 A-perm）只轮换顶层三个角块，
//        别的 23 块都在原位、原朝向，三个角块顶面的色块仍朝上；
//     (b) R U R' U'（第 8 题（4））挪动 7 块的位置（4 个角块、3 个棱块），阶是 6；
//     (c) 先 R 后 U 和先 U 后 R，有的块落的位置不同（第 8 题（4）末问）。
// ---------------------------------------------------------------------------

type V3 = [number, number, number];
interface Sticker {
  pos: V3;
  n: V3;
}

function rotate(v: V3, axis: 0 | 1 | 2, cw: boolean): V3 {
  const [x, y, z] = v;
  // cw：绕 +axis 转 −90°
  if (axis === 0) return cw ? [x, z, -y] : [x, -z, y];
  if (axis === 1) return cw ? [-z, y, x] : [z, y, -x];
  return cw ? [y, -x, z] : [-y, x, z];
}

const FACES: Record<string, { axis: 0 | 1 | 2; layer: number; cw: boolean }> = {
  R: { axis: 0, layer: 1, cw: true },
  L: { axis: 0, layer: -1, cw: false },
  U: { axis: 1, layer: 1, cw: true },
  D: { axis: 1, layer: -1, cw: false },
  F: { axis: 2, layer: 1, cw: true },
  B: { axis: 2, layer: -1, cw: false },
};

function solvedCube(): Sticker[] {
  const st: Sticker[] = [];
  for (const x of [-1, 0, 1])
    for (const y of [-1, 0, 1])
      for (const z of [-1, 0, 1]) {
        const p: V3 = [x, y, z];
        for (let a = 0; a < 3; a++)
          if (p[a] !== 0) {
            const n: V3 = [0, 0, 0];
            n[a] = p[a];
            st.push({ pos: [...p] as V3, n });
          }
      }
  if (st.length !== 54) throw new Error('应有 54 个色块');
  return st;
}

function applyMoves(state: Sticker[], alg: string): Sticker[] {
  let s = state.map((t) => ({ pos: [...t.pos] as V3, n: [...t.n] as V3 }));
  for (const tok of alg.trim().split(/\s+/)) {
    const f = FACES[tok[0]];
    const times = tok.endsWith("'") ? 3 : tok.endsWith('2') ? 2 : 1;
    for (let k = 0; k < times; k++)
      s = s.map((t) => (t.pos[f.axis] === f.layer ? { pos: rotate(t.pos, f.axis, f.cw), n: rotate(t.n, f.axis, f.cw) } : t));
  }
  return s;
}

const v3eq = (a: V3, b: V3) => a[0] === b[0] && a[1] === b[1] && a[2] === b[2];
const v3key = (a: V3) => a.join(',');

/** 每个小块（按原位置）现在的位置，以及是否原位原朝向。 */
function cubies(start: Sticker[], end: Sticker[]) {
  const map = new Map<string, { from: V3; to: V3; home: boolean; kind: number }>();
  start.forEach((t, i) => {
    const k = v3key(t.pos);
    const kind = t.pos.filter((c) => c !== 0).length; // 3 角块、2 棱块、1 中心块
    const cur = map.get(k) ?? { from: t.pos, to: end[i].pos, home: true, kind };
    if (!v3eq(end[i].pos, t.pos) || !v3eq(end[i].n, t.n)) cur.home = false;
    cur.to = end[i].pos;
    map.set(k, cur);
  });
  return [...map.values()];
}

function checkCube(): void {
  const start = solvedCube();
  // 单步拧四次复原
  for (const f of Object.keys(FACES)) {
    const s4 = applyMoves(start, `${f} ${f} ${f} ${f}`);
    if (!s4.every((t, i) => v3eq(t.pos, start[i].pos) && v3eq(t.n, start[i].n))) throw new Error(`${f} 拧四次应复原`);
  }
  // R 把前面右列送到顶面（顺时针对着右面看）
  const r1 = applyMoves(start, 'R');
  const idx = start.findIndex((t) => v3eq(t.pos, [1, 0, 1]) && v3eq(t.n, [0, 0, 1]));
  if (!v3eq(r1[idx].pos, [1, 1, 0]) || !v3eq(r1[idx].n, [0, 1, 0])) throw new Error('R 的方向不对');

  // (a) A-perm
  const aperm = applyMoves(start, "R' F R' B2 R F' R' B2 R2");
  const cs = cubies(start, aperm);
  const moved = cs.filter((c) => !c.home);
  if (moved.length !== 3 || !moved.every((c) => c.kind === 3 && c.from[1] === 1 && c.to[1] === 1)) throw new Error('A-perm 应只动顶层三个角块');
  if (moved.some((c) => v3eq(c.from, c.to))) throw new Error('A-perm 的三个角块都应换位置');
  // 三个角块顶面的色块仍朝上
  start.forEach((t, i) => {
    if (t.n[1] === 1 && moved.some((c) => v3eq(c.from, t.pos)) && aperm[i].n[1] !== 1) throw new Error('A-perm 改了角块朝向');
  });

  // (b) R U R' U'
  const sexy = applyMoves(start, "R U R' U'");
  const sc = cubies(start, sexy);
  const posMoved = sc.filter((c) => !v3eq(c.from, c.to));
  const corners = posMoved.filter((c) => c.kind === 3).length;
  const edges = posMoved.filter((c) => c.kind === 2).length;
  if (posMoved.length !== 7 || corners !== 4 || edges !== 3) throw new Error(`R U R' U' 挪动 ${corners} 角 ${edges} 棱`);
  let s = start;
  let order = 0;
  do {
    s = applyMoves(s, "R U R' U'");
    order++;
  } while (!s.every((t, i) => v3eq(t.pos, start[i].pos) && v3eq(t.n, start[i].n)) && order < 1000);
  if (order !== 6) throw new Error(`R U R' U' 的阶应是 6，算得 ${order}`);

  // (c) 只看位置也不交换
  const ru = cubies(start, applyMoves(start, 'R U'));
  const ur = cubies(start, applyMoves(start, 'U R'));
  if (ru.every((c, i) => v3eq(c.to, ur[i].to))) throw new Error('RU 与 UR 的位置应不同');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.normal-subgroups',
  notes: {
    p1:
      'D4 用正方形四个角的置换造出 8 个元素（s 沿竖直轴，rs 不动 135°、315° 两角，是对角线翻折）。' +
      '五个集合先查是不是子群（C 的 r·r = r² 不在里面，不是），再逐个 g 查 gNg⁻¹ = N：A {e,rs} 不正规（r·rs·r⁻¹ = r³s），B、D、E 正规。',
    p2:
      '第 k 次自检在 9k 点。从 k = 1 起逐个查：9k ≡ 0 (mod 24) 第一次是 k = 8；9k 落进陪集 ⟨[12]⟩ = {0, 12} 第一次是 k = 4（36 点 = 次日正午）。',
    p3: 'D6 用正六边形顶点的置换造出 12 个元素，r³ 和每个元素交换。造出 6 个陪集，逐个看：不是 N、平方落进 N 的，只有 3 个翻折的陪集（rN、r²N 的平方不在 N 里），共 3 个。',
    p4:
      '（复核时换的新题）角块位置 1–8 的置换，先做右边。先撤 A2 再撤 A1 是 A1⁻¹A2⁻¹BA2A1 = (A2A1)⁻¹B(A2A1)：' +
      '位置 1 → 1 → 1 → 2 → 3 → 3，3 → 3 → 2 → 3 → 7 → 6，6 → 7 → 3 → 1 → 1 → 1，即 1→3→6→1，只动这三块，选 D。' +
      '先撤 A1 再撤 A2 会动 6 块（位置 2 的块停在 5），所以 A 不对；B 是没做预备动作，C 是 D 的逆，E 是只算 A2 的 A2⁻¹BA2。',
  },
  compute() {
    checkTheorems();
    checkLessonD3();
    checkExample1();
    checkFigure();
    checkP7();
    checkP8D3();
    checkCube();
    if (p3ByPairs() !== p3()) throw new Error('第 3 题两种数法不一致');
    return {
      p1: { type: 'choice', value: p1() },
      p2: { type: 'tuple', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'choice', value: [p4()] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
