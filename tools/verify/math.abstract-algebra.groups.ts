// 独立验算 math.abstract-algebra.groups 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.groups.ts
//
// 另外顺带核讲解：D3 的群表（第 a 行第 b 列是 ab，先做 b 再做 a）逐格核对，
// 以及 rs、sr 对调的是哪两个顶点、sr = r²s。不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为真的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p1：在每个集合里取一批检验元素，逐条查群的公理（封闭、结合律、单位元、逆元）
// ---------------------------------------------------------------------------

/** 精确的有理数（分子、分母都是小整数，够用）。 */
type Frac = [number, number];
function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
}
function fr(n: number, d = 1): Frac {
  if (d < 0) [n, d] = [-n, -d];
  const g = gcd(n, d) || 1;
  return [n / g, d / g];
}
const fadd = (a: Frac, b: Frac): Frac => fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const fmul = (a: Frac, b: Frac): Frac => fr(a[0] * b[0], a[1] * b[1]);
const fkey = (a: Frac): string => `${a[0]}/${a[1]}`;

/** 复数 a + bi，分量是整数。 */
type Cx = [number, number];
const cmul = (a: Cx, b: Cx): Cx => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];

interface Structure<T> {
  /** 集合里的检验元素（有限集取全部）。 */
  sample: T[];
  /** 找单位元、逆元时搜索的范围（集合的一批元素，包含检验元素）。 */
  pool: T[];
  inSet: (x: T) => boolean;
  op: (a: T, b: T) => T;
  key: (x: T) => string;
}

/** 返回 null 表示检验元素上四条都满足；否则返回第一条不满足的公理和反例。 */
function groupFailure<T>(s: Structure<T>): string | null {
  const eq = (a: T, b: T) => s.key(a) === s.key(b);
  for (const a of s.sample)
    for (const b of s.sample) if (!s.inSet(s.op(a, b))) return `不封闭：${s.key(a)} 和 ${s.key(b)}`;
  for (const a of s.sample)
    for (const b of s.sample)
      for (const c of s.sample)
        if (!eq(s.op(s.op(a, b), c), s.op(a, s.op(b, c))))
          return `不结合：${s.key(a)}, ${s.key(b)}, ${s.key(c)}`;
  const e = s.pool.find((x) => s.sample.every((a) => eq(s.op(x, a), a) && eq(s.op(a, x), a)));
  if (e === undefined) return '检验范围里没有单位元';
  for (const a of s.sample)
    if (!s.pool.some((b) => eq(s.op(a, b), e) && eq(s.op(b, a), e))) return `${s.key(a)} 没有逆元`;
  return null;
}

function p1Results(): { results: boolean[]; reasons: (string | null)[] } {
  // A：Q 中的正数，乘法。检验元素 p/q（1 ≤ p, q ≤ 6），搜索范围 1 ≤ p, q ≤ 12。
  const posQ = (m: number): Frac[] => {
    const out: Frac[] = [];
    const seen = new Set<string>();
    for (let p = 1; p <= m; p++)
      for (let q = 1; q <= m; q++) {
        const f = fr(p, q);
        if (!seen.has(fkey(f))) {
          seen.add(fkey(f));
          out.push(f);
        }
      }
    return out;
  };
  const A: Structure<Frac> = {
    sample: posQ(6),
    pool: posQ(12),
    inSet: (x) => x[0] > 0 && x[1] > 0,
    op: fmul,
    key: fkey,
  };
  // B：R，a*b = (a+b)/2。用有理数检验元素精确算；结合律在 (0,0,1) 上就坏：1/2 ≠ 1/4。
  const someQ: Frac[] = [fr(-2), fr(-1), fr(0), fr(1), fr(2), fr(1, 2), fr(-3, 2)];
  const B: Structure<Frac> = {
    sample: someQ,
    pool: someQ,
    inSet: () => true,
    op: (a, b) => fmul(fadd(a, b), fr(1, 2)),
    key: fkey,
  };
  // C：{1, −1, i, −i}，复数乘法，有限集取全部。
  const units: Cx[] = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const C: Structure<Cx> = {
    sample: units,
    pool: units,
    inSet: (x) => units.some((u) => u[0] === x[0] && u[1] === x[1]),
    op: cmul,
    key: (x) => `${x[0]}+${x[1]}i`,
  };
  // D：全体奇数，加法。1 + 1 = 2 不是奇数，不封闭。
  const odds = [-5, -3, -1, 1, 3, 5];
  const D: Structure<number> = {
    sample: odds,
    pool: odds,
    inSet: (x) => Math.abs(x % 2) === 1,
    op: (a, b) => a + b,
    key: String,
  };
  // E：{0}，加法。
  const E: Structure<number> = { sample: [0], pool: [0], inSet: (x) => x === 0, op: (a, b) => a + b, key: String };

  const reasons = [groupFailure(A), groupFailure(B), groupFailure(C), groupFailure(D), groupFailure(E)];
  return { results: reasons.map((r) => r === null), reasons };
}

// ---------------------------------------------------------------------------
// p2：纸风车。照讲解的定义（保持任意两点距离、像集是图形本身的映射）在一个有限点集模型上枚举。
// 每片叶子取两点：根部 (半径 1, 角 90°k)，叶尖 (半径 2, 角 90°k + 30°)——叶尖都往逆时针方向偏，
// 这就是「朝同一个方向弯」。对 8 个点的全部 8! 个排列逐个查是否保持全部两两距离。
// 对照：叶尖不偏（角 90°k，图形左右对称）时应得 8 个，偏了只剩转动。
// ---------------------------------------------------------------------------

function pinwheelPoints(tipOffsetDeg: number): [number, number][] {
  const pts: [number, number][] = [];
  for (let k = 0; k < 4; k++) {
    const a = (Math.PI / 2) * k;
    const t = a + (tipOffsetDeg * Math.PI) / 180;
    pts.push([Math.cos(a), Math.sin(a)]);
    pts.push([2 * Math.cos(t), 2 * Math.sin(t)]);
  }
  return pts;
}

function countIsometries(pts: [number, number][]): number {
  const n = pts.length;
  const d = (i: number, j: number) => Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
  let count = 0;
  const perm: number[] = [];
  const used = new Array<boolean>(n).fill(false);
  const rec = (i: number): void => {
    if (i === n) {
      count++;
      return;
    }
    for (let v = 0; v < n; v++) {
      if (used[v]) continue;
      let ok = true;
      for (let j = 0; j < i && ok; j++) if (Math.abs(d(i, j) - d(v, perm[j])) > 1e-9) ok = false;
      if (!ok) continue;
      used[v] = true;
      perm[i] = v;
      rec(i + 1);
      used[v] = false;
    }
  };
  rec(0);
  return count;
}

// ---------------------------------------------------------------------------
// p3：床垫。x 轴是头到脚，y 轴是左右，z 轴竖直；长 2、宽 1.5、厚 0.3，8 个角各贴一个记号。
// 转 = 绕 z 轴转半圈 (x,y,z) ↦ (−x,−y,z)；长翻 = 绕 x 轴转半圈 (x,−y,−z)；短翻 = 绕 y 轴转半圈 (−x,y,−z)。
// 「先 a 再 b」是 b∘a。做法用它把 8 个角送到哪里来表示，比较时比这张对照表。
// ---------------------------------------------------------------------------

type V3 = [number, number, number];
type Op3 = (p: V3) => V3;
const corners: V3[] = [];
for (const x of [-1, 1]) for (const y of [-0.75, 0.75]) for (const z of [-0.15, 0.15]) corners.push([x, y, z]);
const sig = (f: Op3) => corners.map((p) => f(p).join(',')).join(';');
const idOp: Op3 = (p) => [p[0], p[1], p[2]];
const turn: Op3 = (p) => [-p[0], -p[1], p[2]];
const longFlip: Op3 = (p) => [p[0], -p[1], -p[2]];
const shortFlip: Op3 = (p) => [-p[0], p[1], -p[2]];
const then = (a: Op3, b: Op3): Op3 => (p) => b(a(p)); // 先 a 再 b

function p3Results(): boolean[] {
  const four = [idOp, turn, longFlip, shortFlip];
  const sigs = new Set(four.map(sig));
  // 题干说四种做法组成群：先核封闭（任两种接连做还在这四种里）
  for (const a of four) for (const b of four) if (!sigs.has(sig(then(a, b)))) throw new Error('p3：四种做法不封闭');
  if (sigs.size !== 4) throw new Error('p3：四种做法应互不相同');

  // A：先长翻、再短翻，等于转？
  const A = sig(then(longFlip, shortFlip)) === sig(turn);
  // B：长翻、短翻接连做几次，生成的做法有几种（闭包）
  const gen = new Map<string, Op3>([[sig(idOp), idOp]]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const g of [...gen.values()])
      for (const h of [longFlip, shortFlip]) {
        const k = then(g, h);
        if (!gen.has(sig(k))) {
          gen.set(sig(k), k);
          grew = true;
        }
      }
  }
  const B = gen.size === 4;
  // C：先转、再长翻，等于长翻？
  const C = sig(then(turn, longFlip)) === sig(longFlip);
  // D：每季度都做同一种非恒等的做法，四个季度后出现过的摆法个数（含开始的摆法）是否为 4
  const D = [turn, longFlip, shortFlip].every((g) => {
    const seen = new Set<string>();
    let cur = idOp;
    for (let q = 0; q <= 4; q++) {
      seen.add(sig(cur));
      cur = then(cur, g);
    }
    return seen.size === 4;
  });
  // E：长翻的逆元是短翻？（先长翻再短翻、先短翻再长翻都要是不动）
  const E = sig(then(longFlip, shortFlip)) === sig(idOp) && sig(then(shortFlip, longFlip)) === sig(idOp);
  return [A, B, C, D, E];
}

// ---------------------------------------------------------------------------
// p4：魔方。54 个色块用（所在小块的中心坐标，朝外的法向）表示，颜色记为开始时的法向。
// x 向右、y 向上、z 向前。R：x = 1 的一层，对着右面看顺时针，即绕 +x 轴转 −90°；
// U：y = 1 的一层，对着上面看顺时针，即绕 +y 轴转 −90°。R′、U′ 是反方向。
// 一串记号从左往右依次做。逐个选项接在 R U R′ U′ 后面做，看是否回到开始的状态。
// ---------------------------------------------------------------------------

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
    for (const a of [-1, 0, 1])
      for (const b of [-1, 0, 1]) {
        const others = [0, 1, 2].filter((i) => i !== axis);
        const p: V3 = [0, 0, 0];
        p[axis] = n[axis];
        p[others[0]] = a;
        p[others[1]] = b;
        out.push({ p, n: [...n] as V3, color: n.join(',') });
      }
  }
  return out;
}
/** 绕坐标轴 axis（0 = x，1 = y）转 quarter 个 90°（正为右手方向）。 */
function rotate(v: V3, axis: 0 | 1, quarter: number): V3 {
  let r: V3 = [...v] as V3;
  const q = ((quarter % 4) + 4) % 4;
  for (let k = 0; k < q; k++) {
    if (axis === 0) r = [r[0], -r[2], r[1]]; // 绕 x 转 +90°：(y,z) ↦ (−z, y)
    else r = [r[2], r[1], -r[0]]; // 绕 y 转 +90°：(z,x) ↦ (−x, z)，即 x ↦ z、z ↦ −x
  }
  return r;
}
function applyMove(cube: Sticker[], move: string): Sticker[] {
  const prime = move.endsWith("'");
  const face = move[0];
  const axis: 0 | 1 = face === 'R' ? 0 : 1;
  const quarter = prime ? 1 : -1;
  return cube.map((s) =>
    s.p[axis] === 1 ? { p: rotate(s.p, axis, quarter), n: rotate(s.n, axis, quarter), color: s.color } : s,
  );
}
const cubeKey = (cube: Sticker[]) =>
  cube
    .map((s) => `${s.p.join(',')}|${s.n.join(',')}=${s.color}`)
    .sort()
    .join(' ');
function run(seq: string[], start = solvedCube()): Sticker[] {
  return seq.reduce(applyMove, start);
}
const SEXY = ['R', 'U', "R'", "U'"];
const P4_OPTIONS = [
  ["R'", "U'", 'R', 'U'],
  ["U'", "R'", 'U', 'R'],
  ['R', 'U', "R'", "U'"],
  ['U', 'R', "U'", "R'"],
  ['U', "R'", "U'", 'R'],
];
function orderOf(seq: string[]): number {
  const solved = cubeKey(solvedCube());
  let cube = solvedCube();
  for (let k = 1; k <= 2000; k++) {
    cube = run(seq, cube);
    if (cubeKey(cube) === solved) return k;
  }
  return -1;
}

// ---------------------------------------------------------------------------
// 讲解的 D3：顶点位置 上 T、左下 L、右下 R（顶点 1、2、3 依次在这里）。
// r 逆时针转 120°：T→L→R→T；s 沿竖直轴翻折：T 不动，L↔R。乘积 ab = a∘b，先做 b。
// ---------------------------------------------------------------------------

type Perm = Record<'T' | 'L' | 'R', 'T' | 'L' | 'R'>;
const comp = (a: Perm, b: Perm): Perm => ({ T: a[b.T], L: a[b.L], R: a[b.R] });
const pkey = (p: Perm) => `${p.T}${p.L}${p.R}`;
function checkD3(): void {
  const e: Perm = { T: 'T', L: 'L', R: 'R' };
  const r: Perm = { T: 'L', L: 'R', R: 'T' };
  const s: Perm = { T: 'T', L: 'R', R: 'L' };
  const r2 = comp(r, r);
  const rs = comp(r, s);
  const r2s = comp(r2, s);
  const names: [string, Perm][] = [
    ['e', e],
    ['r', r],
    ['r2', r2],
    ['s', s],
    ['rs', rs],
    ['r2s', r2s],
  ];
  const nameOf = (p: Perm) => names.find(([, q]) => pkey(q) === pkey(p))?.[0] ?? '?';
  // d3-symmetries.svg 里的表（行头 a，列头 b，格里是 ab）
  const svgTable = [
    ['e', 'r', 'r2', 's', 'rs', 'r2s'],
    ['r', 'r2', 'e', 'rs', 'r2s', 's'],
    ['r2', 'e', 'r', 'r2s', 's', 'rs'],
    ['s', 'r2s', 'rs', 'e', 'r2', 'r'],
    ['rs', 's', 'r2s', 'r', 'e', 'r2'],
    ['r2s', 'rs', 's', 'r2', 'r', 'e'],
  ];
  names.forEach(([, a], i) =>
    names.forEach(([, b], j) => {
      const got = nameOf(comp(a, b));
      if (got !== svgTable[i][j]) throw new Error(`D3 群表第 ${i + 1} 行第 ${j + 1} 列：算得 ${got}，图上 ${svgTable[i][j]}`);
    }),
  );
  // rs 对调顶点 1、2（位置 T、L），sr 对调顶点 1、3（位置 T、R），sr = r²s
  if (pkey(rs) !== 'LTR') throw new Error('rs 应对调 T、L');
  const sr = comp(s, r);
  if (pkey(sr) !== 'RLT') throw new Error('sr 应对调 T、R');
  if (pkey(sr) !== pkey(r2s)) throw new Error('sr 应等于 r²s');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.groups',
  notes: {
    p1:
      '每项取一批检验元素逐条查封闭、结合律、单位元、逆元（有理数、复数都精确算）。A 取 p/q（1 ≤ p, q ≤ 6），在 p, q ≤ 12 的正有理数里找单位元 1 和逆元；' +
      'B 在 −2, −1, 0, 1, 2, 1/2, −3/2 上查，(0*0)*1 = 1/2 而 0*(0*1) = 1/4，不结合；C 是有限集，全部查过；D 的 1 + 1 = 2 不是奇数，不封闭；E 的 {0} 平凡地是群。所以 A、C、E。',
    p2:
      '照讲解的定义在一个有限点集模型上枚举：每片叶子取根部（半径 1，角 90°k）和叶尖（半径 2，角 90°k + 30°，都往逆时针偏）共 8 个点，' +
      '对 8! 个排列逐个查是否保持全部两两距离，得 4 个（转 0°、90°、180°、270°）。对照：叶尖不偏时同样枚举得 8 个，翻折只在叶子不弯时才是对称。',
    p3:
      '床垫的 8 个角放在 (±1, ±0.75, ±0.15)，转、长翻、短翻分别是绕竖直轴、头脚方向的轴、左右方向的轴转半圈，用 8 个角的去向比较做法，「先 a 再 b」取 b∘a。' +
      'A：先长翻再短翻得 (x,y,z) ↦ (−x,−y,z)，是转；B：长翻、短翻生成的闭包有 4 种；C：先转再长翻是短翻；D：每种非恒等做法做两次就回原样，一年只轮到 2 种摆法；E：长翻接短翻是转，不是不动。所以 A、B。',
    p4:
      '54 个色块的魔方模拟：R、U 分别绕 +x、+y 轴把那一层转 −90°（对着那一面看顺时针），撇号反向，从左往右依次做。' +
      '逐个选项接在 R U R′ U′ 后面做，只有 D（U R U′ R′）回到开始的状态；另核得 R U R′ U′ 本身的阶是 6，C 接上去不回原样。',
  },
  compute() {
    checkD3();

    const { results: r1, reasons } = p1Results();
    if (!reasons[1]?.startsWith('不结合')) throw new Error(`p1 B 应因不结合而不是群：${reasons[1]}`);
    if (!reasons[3]?.startsWith('不封闭')) throw new Error(`p1 D 应因不封闭而不是群：${reasons[3]}`);

    const p2 = countIsometries(pinwheelPoints(30));
    if (countIsometries(pinwheelPoints(0)) !== 8) throw new Error('p2 对照：叶子不弯时应有 8 个对称');

    const p3 = trueOptions(p3Results());

    const solved = cubeKey(solvedCube());
    const p4ok = P4_OPTIONS.map((opt) => cubeKey(run([...SEXY, ...opt])) === solved);
    if (orderOf(SEXY) !== 6) throw new Error(`R U R′ U′ 的阶应为 6，算得 ${orderOf(SEXY)}`);
    if (cubeKey(run(['R'])) === solved || orderOf(['R']) !== 4) throw new Error('魔方模拟：R 的阶应为 4');

    return {
      p1: { type: 'choice', value: trueOptions(r1) },
      p2: { type: 'number', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'choice', value: trueOptions(p4ok) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
