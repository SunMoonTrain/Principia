// 独立验算 math.abstract-algebra.subgroups 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.subgroups.ts
//
// 另外顺带核讲解、例题和图（不对时直接抛错）：
// - 魔方：「右层、上层顺时针各拧一下」当一个动作，重复 105 遍第一次复原；R U R′ U′ 的阶是 6；R 的阶是 4。
// - D4：d4-clock.svg 上 8 个小正方形的顶点标号，照「先做右边」的复合逐个算；例 1 各元素的阶、V 是子群且不是循环群、D4 不是循环群。
// - Z12：例 2 的 ⟨[8]⟩ = {[0],[8],[4]}，阶 3；误区 3 的 {1,5,7,11} 对模 12 乘法成群、不含 [0]。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p1：C\{0} 的乘法群。用子群判别（非空、a b⁻¹ 仍在里面）在一批检验元素上找反例。
// 检验元素：A 取 1±i、2+i、1、3；B 取三个三次单位根；C 取 e^{iθ}，θ = kπ/7 等；D 取 1/3, 1/2, 1, 2, 5；
// E 取 1/2, i/3, (1+i)/2, 1。找不到反例的（B、C、D）另有一句理由：
// B 是 z³=1 的解，(ab⁻¹)³ = a³(b³)⁻¹ = 1；C 是 |ab⁻¹| = |a|/|b| = 1；D 是正数之商为正。
// ---------------------------------------------------------------------------

type Cx = [number, number];
const cmul = (a: Cx, b: Cx): Cx => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cinv = (a: Cx): Cx => {
  const d = a[0] * a[0] + a[1] * a[1];
  return [a[0] / d, -a[1] / d];
};
const cabs = (a: Cx) => Math.hypot(a[0], a[1]);
const EPS = 1e-9;

function subgroupCounterexample(sample: Cx[], inSet: (z: Cx) => boolean): string | null {
  for (const s of sample) if (!inSet(s)) throw new Error(`检验元素 ${s} 不在集合里`);
  for (const a of sample)
    for (const b of sample) {
      const z = cmul(a, cinv(b));
      if (!inSet(z)) return `${a} · (${b})⁻¹ = ${z} 不在里面`;
    }
  return null;
}

function p1Results(): boolean[] {
  const A = subgroupCounterexample(
    [
      [1, 1],
      [1, -1],
      [2, 1],
      [1, 0],
      [3, 0],
    ],
    (z) => z[0] > EPS,
  );
  const w = (k: number): Cx => [Math.cos((2 * Math.PI * k) / 3), Math.sin((2 * Math.PI * k) / 3)];
  const cube = (z: Cx) => cmul(z, cmul(z, z));
  const B = subgroupCounterexample([w(0), w(1), w(2)], (z) => cabs([cube(z)[0] - 1, cube(z)[1]]) < 1e-9);
  const circle: Cx[] = [0, 1, 2, 3, 5, 9, 13].map((k) => [Math.cos((k * Math.PI) / 7), Math.sin((k * Math.PI) / 7)]);
  const C = subgroupCounterexample(circle, (z) => Math.abs(cabs(z) - 1) < 1e-9);
  const D = subgroupCounterexample(
    [1 / 3, 1 / 2, 1, 2, 5].map((x): Cx => [x, 0]),
    (z) => Math.abs(z[1]) < EPS && z[0] > 0,
  );
  const E = subgroupCounterexample(
    [
      [0.5, 0],
      [0, 1 / 3],
      [0.5, 0.5],
      [1, 0],
    ],
    (z) => cabs(z) > 0 && cabs(z) <= 1 + EPS,
  );
  if (A === null || E === null) throw new Error('p1：A、E 应找得到反例');
  return [A, B, C, D, E].map((r) => r === null);
}

// ---------------------------------------------------------------------------
// p2：10 个螺母排成一圈，编号 0–9，从 0 起每次 +4（模 10），拧回起点就停，数走到的不同位置。
// ---------------------------------------------------------------------------

function p2Count(): number {
  const seen = new Set<number>();
  let x = 0;
  do {
    seen.add(x);
    x = (x + 4) % 10;
  } while (x !== 0);
  return seen.size;
}

// ---------------------------------------------------------------------------
// D_n 用顶点 0..n−1 的置换表示：r 把 i 送到 i+1，s 把 i 送到 −i（模 n）。
// 由 r、s 生成全部元素（闭包），再对每个元素求 ⟨g⟩（作为集合），数不同的集合。
// ---------------------------------------------------------------------------

type Perm = number[];
const compose = (a: Perm, b: Perm): Perm => b.map((x) => a[x]); // a∘b，先做 b
const pk = (p: Perm) => p.join(',');

function generate(gens: Perm[], n: number): Map<string, Perm> {
  const id = Array.from({ length: n }, (_, i) => i);
  const all = new Map<string, Perm>([[pk(id), id]]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const g of [...all.values()])
      for (const h of gens) {
        const k = compose(h, g);
        if (!all.has(pk(k))) {
          all.set(pk(k), k);
          grew = true;
        }
      }
  }
  return all;
}

function cyclicSubgroup(g: Perm): Set<string> {
  const n = g.length;
  const id = Array.from({ length: n }, (_, i) => i);
  const out = new Set<string>([pk(id)]);
  let cur = g;
  while (!out.has(pk(cur))) {
    out.add(pk(cur));
    cur = compose(g, cur);
  }
  return out;
}

function dihedral(n: number): Map<string, Perm> {
  const r = Array.from({ length: n }, (_, i) => (i + 1) % n);
  const s = Array.from({ length: n }, (_, i) => (n - i) % n);
  const G = generate([r, s], n);
  if (G.size !== 2 * n) throw new Error(`D${n} 应有 ${2 * n} 个元素，得 ${G.size}`);
  return G;
}

function countCyclicSubgroups(G: Map<string, Perm>): number {
  const subs = new Set<string>();
  for (const g of G.values()) subs.add([...cyclicSubgroup(g)].sort().join('|'));
  return subs.size;
}

// ---------------------------------------------------------------------------
// p4：使 41 | 10^k − 1 的 k，1 ≤ k ≤ 100，用 BigInt 逐个直接算。另核 1/41 的循环节是 5 位（10 模 41 的阶）。
// ---------------------------------------------------------------------------

function p4Count(): number {
  let c = 0;
  for (let k = 1; k <= 100; k++) if ((10n ** BigInt(k) - 1n) % 41n === 0n) c++;
  return c;
}
function orderMod(a: number, m: number): number {
  let x = a % m;
  for (let k = 1; k <= m; k++) {
    if (x === 1) return k;
    x = (x * a) % m;
  }
  return -1;
}

// ---------------------------------------------------------------------------
// 魔方：54 个色块（所在小块中心坐标、朝外法向、颜色）。x 右、y 上、z 前。
// R：x = 1 的层绕 +x 轴转 −90°（对着右面看顺时针）；U：y = 1 的层绕 +y 轴转 −90°。撇号反向。
// ---------------------------------------------------------------------------

type V3 = [number, number, number];
interface Sticker {
  p: V3;
  n: V3;
  color: string;
}
function solvedCube(): Sticker[] {
  const out: Sticker[] = [];
  const dirs: V3[] = [
    [1, 0, 0],
    [-1, 0, 0],
    [0, 1, 0],
    [0, -1, 0],
    [0, 0, 1],
    [0, 0, -1],
  ];
  for (const n of dirs) {
    const axis = n.findIndex((v) => v !== 0);
    const others = [0, 1, 2].filter((i) => i !== axis);
    for (const a of [-1, 0, 1])
      for (const b of [-1, 0, 1]) {
        const p: V3 = [0, 0, 0];
        p[axis] = n[axis];
        p[others[0]] = a;
        p[others[1]] = b;
        out.push({ p, n: [...n] as V3, color: n.join(',') });
      }
  }
  return out;
}
function rotate(v: V3, axis: 0 | 1, quarter: number): V3 {
  let r: V3 = [...v] as V3;
  const q = ((quarter % 4) + 4) % 4;
  for (let k = 0; k < q; k++) {
    if (axis === 0) r = [r[0], -r[2], r[1]];
    else r = [r[2], r[1], -r[0]];
  }
  return r;
}
function applyMove(cube: Sticker[], move: string): Sticker[] {
  const axis: 0 | 1 = move[0] === 'R' ? 0 : 1;
  const quarter = move.endsWith("'") ? 1 : -1;
  return cube.map((s) =>
    s.p[axis] === 1 ? { p: rotate(s.p, axis, quarter), n: rotate(s.n, axis, quarter), color: s.color } : s,
  );
}
const cubeKey = (cube: Sticker[]) =>
  cube
    .map((s) => `${s.p.join(',')}|${s.n.join(',')}=${s.color}`)
    .sort()
    .join(' ');
function cubeOrder(seq: string[]): { order: number; distinct: number } {
  const solved = cubeKey(solvedCube());
  let cube = solvedCube();
  const seen = new Set<string>([solved]);
  for (let k = 1; k <= 5000; k++) {
    cube = seq.reduce(applyMove, cube);
    const key = cubeKey(cube);
    if (key === solved) return { order: k, distinct: seen.size };
    seen.add(key);
  }
  return { order: -1, distinct: seen.size };
}

// ---------------------------------------------------------------------------
// D4 和图：位置 0 右上、1 左上、2 左下、3 右下（逆时针）。开始时位置 i 上是顶点 i+1。
// r：逆时针转 90°，位置 i → i+1；s：沿竖直轴翻折，右上↔左上、左下↔右下。
// 图上每个小正方形记作 [右上, 左上, 左下, 右下] 的标号（d4-clock.svg 的 text 坐标读出来的）。
// ---------------------------------------------------------------------------

function checkD4(): void {
  const e: Perm = [0, 1, 2, 3];
  const r: Perm = [1, 2, 3, 0];
  const s: Perm = [1, 0, 3, 2];
  const r2 = compose(r, r);
  const r3 = compose(r, r2);
  const named: [string, Perm][] = [
    ['e', e],
    ['r', r],
    ['r2', r2],
    ['r3', r3],
    ['s', s],
    ['rs', compose(r, s)],
    ['r2s', compose(r2, s)],
    ['r3s', compose(r3, s)],
  ];
  // 做完对称 g 以后，位置 q 上的标号：原来在位置 p、g(p) = q 的那个顶点 p+1
  const labels = (g: Perm) => {
    const out = [0, 0, 0, 0];
    g.forEach((q, p) => (out[q] = p + 1));
    return out.join('');
  };
  const svg: Record<string, string> = {
    e: '1234',
    r: '4123',
    r2: '3412',
    r3: '2341',
    s: '2143',
    rs: '3214',
    r2s: '4321',
    r3s: '1432',
  };
  for (const [name, g] of named)
    if (labels(g) !== svg[name]) throw new Error(`d4-clock.svg 的 ${name}：算得 ${labels(g)}，图上 ${svg[name]}`);
  // r²s 是沿水平轴翻折：右上↔右下、左上↔左下
  if (pk(compose(r2, s)) !== pk([3, 2, 1, 0])) throw new Error('r²s 应是沿水平轴翻折');
  // 例 1 各元素的阶
  const order = (g: Perm) => cyclicSubgroup(g).size;
  const orders = named.map(([, g]) => order(g)).join(',');
  if (orders !== '1,4,2,4,2,2,2,2') throw new Error(`D4 各元素的阶：${orders}`);
  // V = {e, r², s, r²s} 是子群、不是循环群；D4 不是循环群；⟨r⟩∩⟨s⟩ = {e}
  const V = new Set([e, r2, s, compose(r2, s)].map(pk));
  for (const a of V) for (const b of V) {
    const A = a.split(',').map(Number);
    const B = b.split(',').map(Number);
    const binv: Perm = [0, 0, 0, 0];
    B.forEach((q, p) => (binv[q] = p));
    if (!V.has(pk(compose(A, binv)))) throw new Error('V 不是子群');
  }
  if ([...V].some((g) => cyclicSubgroup(g.split(',').map(Number)).size === 4)) throw new Error('V 不应是循环群');
  if (named.some(([, g]) => order(g) === 8)) throw new Error('D4 不应是循环群');
  const Rr = cyclicSubgroup(r);
  const Ss = cyclicSubgroup(s);
  if ([...Rr].filter((x) => Ss.has(x)).length !== 1) throw new Error('⟨r⟩∩⟨s⟩ 应只有 e');
  if (generate([r, s], 4).size !== 8) throw new Error('D4 应有 8 个元素');
}

function checkZ12(): void {
  const H = new Set<number>();
  let x = 0;
  do {
    H.add(x);
    x = (x + 8) % 12;
  } while (x !== 0);
  if ([...H].sort((a, b) => a - b).join(',') !== '0,4,8') throw new Error('⟨[8]⟩ 应是 {0,4,8}');
  // 误区 3：{1,5,7,11} 对模 12 乘法封闭、各自是自己的逆
  const U = [1, 5, 7, 11];
  for (const a of U) {
    if ((a * a) % 12 !== 1) throw new Error(`${a}² 不是 1`);
    for (const b of U) if (!U.includes((a * b) % 12)) throw new Error('{1,5,7,11} 不封闭');
  }
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.subgroups',
  notes: {
    p1:
      '用子群判别（非空、ab⁻¹ 在里面）在检验元素上找反例：A 取 1+i、1−i 等，(1+i)(1−i)⁻¹ = i 实部为 0；E 取 1/2，1·(1/2)⁻¹ = 2 模长大于 1。' +
      'B（三次单位根）、C（单位圆）、D（正实数）找不到反例，理由：(ab⁻¹)³ = 1、|ab⁻¹| = 1、正数之商为正。所以 B、C、D。',
    p2: '螺母编号 0–9，从 0 起每次加 4 取模 10，到回 0 为止，走过 0、4、8、2、6，共 5 个。',
    p3:
      'D6 用正六边形顶点 0–5 的置换表示（r: i ↦ i+1，s: i ↦ −i），由 r、s 生成 12 个元素，对每个元素求 ⟨g⟩，数不同的集合：' +
      '旋转给出 ⟨e⟩、⟨r³⟩、⟨r²⟩、⟨r⟩ 共 4 个，6 个翻折各生成一个 2 元子群，共 10 个。',
    p4: '对 k = 1…100 用 BigInt 直接算 (10^k − 1) mod 41，为 0 的有 20 个（k 是 5 的倍数）；另核 10 模 41 的阶是 5。',
  },
  compute() {
    checkD4();
    checkZ12();

    const ru = cubeOrder(['R', 'U']);
    if (ru.order !== 105 || ru.distinct !== 105) throw new Error(`R U 的阶应是 105（一路见到 105 种样子），算得 ${ru.order}、${ru.distinct}`);
    const ur = cubeOrder(['U', 'R']);
    if (ur.order !== 105) throw new Error(`U R 的阶应是 105，算得 ${ur.order}`);
    if (cubeOrder(['R', 'U', "R'", "U'"]).order !== 6) throw new Error('R U R′ U′ 的阶应是 6');
    if (cubeOrder(['R']).order !== 4) throw new Error('R 的阶应是 4');

    if (orderMod(10, 41) !== 5) throw new Error('10 模 41 的阶应是 5');

    const d6 = dihedral(6);
    // 对照：D4 的循环子群是 ⟨e⟩、⟨r²⟩、⟨r⟩ 和 4 个翻折各生成的，共 7 个（手数）
    if (countCyclicSubgroups(dihedral(4)) !== 7) throw new Error('对照：D4 应有 7 个循环子群');

    return {
      p1: { type: 'choice', value: trueOptions(p1Results()) },
      p2: { type: 'number', value: p2Count() },
      p3: { type: 'number', value: countCyclicSubgroups(d6) },
      p4: { type: 'number', value: p4Count() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
