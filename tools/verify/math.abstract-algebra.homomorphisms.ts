// 独立验算 math.abstract-algebra.homomorphisms 的 p1–p4（简单题、中等题；p2 是修订后换的题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.homomorphisms.ts
//
// 另外顺带核讲解、例题、图和几道难题、思考题里的事实（不对时直接抛错）：
// - 计算尺：上尺挪 lg2 后，上尺 1–5 的刻度 x 对着下尺的 2x。
// - 涨跌幅的群（groups 例 2，a*b = a+b+ab）：a ↦ 1+a 在一批检验数上保持运算、是 (−1,∞) → (0,∞) 的双射。
// - 例 2 干支纪年：1984 年甲子、2024 年甲辰；Z60 → Z12 良定义（逐对查代表元）、同态、核是 {0,12,24,36,48}、像是整个 Z12；
//   一轮里 5 个子年的天干依次是甲、丙、戊、庚、壬。
// - 例 1：正方形的 4 个旋转有 4 阶元素，长方形的 4 个对称（克莱因四元群）没有，不同构（暴力找同构找不到）。
// - 第 8 题：在 {0,1,2,3} 上穷举满足群公理、0 为单位元的全部运算表，按同构归类，恰好两类（Z4、克莱因四元群）。
// - 误区 1：x ↦ x−1 把 2×2 送到 3，2 的像加两次是 2；误区 3：n ↦ 3n 核是 {0}、像只有 3 的倍数。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

const close = (a: number, b: number) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));

// ---------------------------------------------------------------------------
// p1：在检验元素上逐对查 φ(ab) = φ(a)φ(b)，找反例；找不到的另写理由。
// ---------------------------------------------------------------------------

type Cx = [number, number];
const cmul = (a: Cx, b: Cx): Cx => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cabs = (a: Cx) => Math.hypot(a[0], a[1]);

function isHomOnSample<T, U>(sample: T[], opG: (a: T, b: T) => T, opH: (a: U, b: U) => U, phi: (a: T) => U, eq: (a: U, b: U) => boolean): boolean {
  for (const a of sample) for (const b of sample) if (!eq(phi(opG(a, b)), opH(phi(a), phi(b)))) return false;
  return true;
}

function p1Results(): boolean[] {
  const reals = [-3, -1.5, -1, 0, 0.5, 1, 2, 7.25];
  const nonzero = reals.filter((x) => x !== 0);
  const add = (a: number, b: number) => a + b;
  const mul = (a: number, b: number) => a * b;
  const A = isHomOnSample(reals, add, add, (x: number) => x + 1, close);
  const B = isHomOnSample(reals, add, add, (x: number) => 2 * x, close);
  const cs: Cx[] = [
    [1, 0],
    [0, 1],
    [1, 1],
    [-2, 0.5],
    [0.3, -4],
  ];
  const C = isHomOnSample(cs, cmul, mul, cabs, close) && cs.every((z) => cabs(z) > 0);
  const ints = [-3, -1, 0, 1, 2, 5];
  const D = isHomOnSample(ints, add, add, (n: number) => n * n, (a, b) => a === b);
  const E = isHomOnSample(nonzero, mul, mul, (x: number) => x * x, close) && nonzero.every((x) => x * x !== 0);
  if (A || D) throw new Error('p1：A、D 应找得到反例');
  return [A, B, C, D, E];
}

// ---------------------------------------------------------------------------
// p2（修订后换的题）：一台 60 dB，声强 I1 = I0·10^6；n 台声强相加是 n·I1。
// 从 n = 1 起逐个算 n 台的声强级 10·lg(n·10^6)，找第一个比 60 至少高 9 分贝的 n（不套 n ≥ 10^0.9 的式子）。
// 另核 7 台约高 8.45、8 台约高 9.03。
// ---------------------------------------------------------------------------

function p2(): number {
  const level = (n: number) => 10 * Math.log10(n * 1e6);
  let n = 1;
  while (level(n) - 60 < 9) n++;
  if (Math.abs(level(7) - 60 - 8.451) > 1e-3 || Math.abs(level(8) - 60 - 9.031) > 1e-3) throw new Error('p2：7 台、8 台的声强级不对');
  return n;
}

// ---------------------------------------------------------------------------
// p3：转盘 12 格，刻度盘 18 格。转盘共转过 n 格时刻度盘在 (起点 + n·x) mod 18。
// 「只由转盘停在哪一格决定」= 对所有 n、m，n ≡ m (mod 12) 推出 n·x ≡ m·x (mod 18)。逐个 x 穷举 n, m ∈ [0, 60)。
// ---------------------------------------------------------------------------

function p3(): number {
  let count = 0;
  for (let x = 0; x < 18; x++) {
    let ok = true;
    for (let n = 0; n < 60 && ok; n++)
      for (let m = 0; m < 60 && ok; m++) if ((n - m) % 12 === 0 && (((n - m) * x) % 18 + 18) % 18 !== 0) ok = false;
    if (ok) count++;
  }
  return count;
}

// ---------------------------------------------------------------------------
// 有限群用运算表表示，元素 0..n−1。同构用暴力搜双射（n ≤ 8）判。
// ---------------------------------------------------------------------------

type Table = number[][];

function cyclicTable(n: number): Table {
  return Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i + j) % n));
}

/** Z_n 中与 n 互素的类，乘法；返回运算表（按元素在列表中的下标）。 */
function unitsTable(n: number): { elems: number[]; table: Table } {
  const g = (a: number, b: number): number => (b === 0 ? a : g(b, a % b));
  const elems = Array.from({ length: n }, (_, i) => i).filter((a) => g(a, n) === 1);
  // 先核：每个元素都有乘法逆元、积封闭（这就是题面交代的那句「对乘法也组成群」）
  for (const a of elems) {
    if (!elems.some((b) => (a * b) % n === 1)) throw new Error(`Z_${n} 里 ${a} 没有逆元`);
    for (const b of elems) if (!elems.includes((a * b) % n)) throw new Error(`Z_${n}^× 不封闭`);
  }
  const table = elems.map((a) => elems.map((b) => elems.indexOf((a * b) % n)));
  return { elems, table };
}

/** D_n 用顶点 0..n−1 的置换表示（r: i ↦ i+1，s: i ↦ −i），由 r、s 生成。 */
function dihedralTable(n: number): Table {
  const compose = (a: number[], b: number[]) => b.map((x) => a[x]);
  const key = (p: number[]) => p.join(',');
  const id = Array.from({ length: n }, (_, i) => i);
  const r = id.map((i) => (i + 1) % n);
  const s = id.map((i) => (n - i) % n);
  const all = new Map<string, number[]>([[key(id), id]]);
  let grew = true;
  while (grew) {
    grew = false;
    for (const g of [...all.values()])
      for (const h of [r, s]) {
        const k = compose(h, g);
        if (!all.has(key(k))) {
          all.set(key(k), k);
          grew = true;
        }
      }
  }
  const list = [...all.values()];
  return list.map((a) => list.map((b) => list.findIndex((c) => key(c) === key(compose(a, b)))));
}

/** 长方形（长宽不等）的对称：顶点 0..3 的置换，不动、转 180°、两条轴的翻折。 */
function rectangleTable(): Table {
  // 顶点 0 右上、1 左上、2 左下、3 右下
  const ops = [
    [0, 1, 2, 3], // 不动
    [2, 3, 0, 1], // 转 180°
    [1, 0, 3, 2], // 沿竖直轴翻折
    [3, 2, 1, 0], // 沿水平轴翻折
  ];
  const compose = (a: number[], b: number[]) => b.map((x) => a[x]);
  const key = (p: number[]) => p.join(',');
  return ops.map((a) => ops.map((b) => ops.findIndex((c) => key(c) === key(compose(a, b)))));
}

function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (const p of permutations(n - 1))
    for (let i = 0; i <= p.length; i++) out.push([...p.slice(0, i), n - 1, ...p.slice(i)]);
  return out;
}

function isomorphic(G: Table, H: Table): boolean {
  const n = G.length;
  if (H.length !== n) return false;
  for (const f of permutations(n)) {
    let ok = true;
    for (let a = 0; a < n && ok; a++) for (let b = 0; b < n && ok; b++) if (f[G[a][b]] !== H[f[a]][f[b]]) ok = false;
    if (ok) return true;
  }
  return false;
}

function isGroup(T: Table): boolean {
  const n = T.length;
  for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) for (let c = 0; c < n; c++) if (T[T[a][b]][c] !== T[a][T[b][c]]) return false;
  const e = [...Array(n).keys()].find((x) => [...Array(n).keys()].every((a) => T[x][a] === a && T[a][x] === a));
  if (e === undefined) return false;
  return [...Array(n).keys()].every((a) => [...Array(n).keys()].some((b) => T[a][b] === e && T[b][a] === e));
}

function p4Results(): boolean[] {
  const cubeR = cyclicTable(4); // 拧右层 0、1、2、3 下，接连做就是下数相加取模 4
  const snowRot = cyclicTable(6); // 转 60° 的整数倍
  const d3 = dihedralTable(3);
  for (const T of [cubeR, snowRot, d3]) if (!isGroup(T)) throw new Error('p4：构造的表不是群');
  if (d3.length !== 6) throw new Error('D3 应有 6 个元素');
  const u10 = unitsTable(10).table;
  const u9 = unitsTable(9).table;
  const u7 = unitsTable(7).table;
  const u15 = unitsTable(15).table;
  for (const T of [u10, u9, u7, u15]) if (!isGroup(T)) throw new Error('p4：单位群的表不是群');
  return [
    isomorphic(cubeR, u10),
    isomorphic(snowRot, d3),
    isomorphic(u9, cyclicTable(6)),
    isomorphic(u7, snowRot),
    isomorphic(u15, cyclicTable(8)),
  ];
}

// ---------------------------------------------------------------------------
// 顺带核的事实
// ---------------------------------------------------------------------------

function checkSlideRule(): void {
  const shift = Math.log10(2);
  for (let x = 1; x <= 5; x++) if (!close(Math.log10(x) + shift, Math.log10(2 * x))) throw new Error('计算尺：刻度对不上');
}

function checkRiseFall(): void {
  const star = (a: number, b: number) => a + b + a * b;
  const sample = [-0.9, -0.5, -0.1, 0, 0.1, 0.25, 1, 3];
  for (const a of sample) {
    if (!(1 + a > 0)) throw new Error('涨跌幅：1+a 应为正');
    for (const b of sample) if (!close(1 + star(a, b), (1 + a) * (1 + b))) throw new Error('涨跌幅：a ↦ 1+a 不保持运算');
  }
  // 双射：逆映射 y ↦ y − 1 把 (0,∞) 送回 (−1,∞)
  for (const y of [0.01, 0.5, 1, 2, 100]) if (!(y - 1 > -1) || !close(1 + (y - 1), y)) throw new Error('涨跌幅：不是双射');
}

const STEMS = '甲乙丙丁戊己庚辛壬癸';
const BRANCHES = '子丑寅卯辰巳午未申酉戌亥';

function ganzhi(year: number): string {
  // 公元 4 年是甲子年（1984 = 4 + 33·60）
  const k = (((year - 4) % 60) + 60) % 60;
  return STEMS[k % 10] + BRANCHES[k % 12];
}

function checkGanzhi(): void {
  if (ganzhi(1984) !== '甲子') throw new Error('1984 应是甲子年');
  if (ganzhi(2024) !== '甲辰') throw new Error('2024 应是甲辰年');
  if (ganzhi(2025) !== '乙巳') throw new Error('2025 应是乙巳年');
  if (ganzhi(2020) !== '庚子') throw new Error('2020 应是庚子年');
  // 60 年一轮：干支两两配对恰好 60 种、各不相同
  const seen = new Set<string>();
  for (let k = 0; k < 60; k++) seen.add(STEMS[k % 10] + BRANCHES[k % 12]);
  if (seen.size !== 60) throw new Error('干支一轮应有 60 种');
  // Z60 → Z12，[k] ↦ [k]：良定义（代表元差 60 的倍数，像相同）、同态、核、像
  for (let k = -120; k < 120; k++) for (const t of [-2, -1, 1, 3]) if ((((k + 60 * t) % 12) + 12) % 12 !== (((k % 12) + 12) % 12)) throw new Error('干支：不良定义');
  for (let a = 0; a < 60; a++) for (let b = 0; b < 60; b++) if ((((a + b) % 60) % 12) !== ((a % 12) + (b % 12)) % 12) throw new Error('干支：不是同态');
  const ker = [...Array(60).keys()].filter((k) => k % 12 === 0);
  if (ker.join(',') !== '0,12,24,36,48') throw new Error('干支：核不对');
  const im = new Set([...Array(60).keys()].map((k) => k % 12));
  if (im.size !== 12) throw new Error('干支：像应是整个 Z12');
  const ratYears = ker.map((k) => STEMS[k % 10] + BRANCHES[k % 12]).join('、');
  if (ratYears !== '甲子、丙子、戊子、庚子、壬子') throw new Error(`干支：子年应是甲丙戊庚壬，算得 ${ratYears}`);
}

function checkExample1(): void {
  const squareRot = cyclicTable(4);
  const rect = rectangleTable();
  if (!isGroup(rect)) throw new Error('长方形的对称应成群');
  // 长方形每个非单位元做两次回到原样
  for (let a = 1; a < 4; a++) if (rect[a][a] !== 0) throw new Error('长方形：非单位元的阶应是 2');
  if (isomorphic(squareRot, rect)) throw new Error('例 1：两个群不该同构');
}

/** 第 8 题：{0,1,2,3} 上以 0 为单位元的全部群运算表，按同构归类。 */
function groupsOfOrder4(): number {
  const n = 4;
  const tables: Table[] = [];
  const free: [number, number][] = [];
  for (let a = 1; a < n; a++) for (let b = 1; b < n; b++) free.push([a, b]);
  const total = n ** free.length;
  for (let code = 0; code < total; code++) {
    const T: Table = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === 0 ? j : j === 0 ? i : -1)));
    let c = code;
    for (const [a, b] of free) {
      T[a][b] = c % n;
      c = Math.floor(c / n);
    }
    // 先查拉丁方，快速剪掉
    let latin = true;
    for (let i = 0; i < n && latin; i++) if (new Set(T[i]).size !== n || new Set(T.map((r) => r[i])).size !== n) latin = false;
    if (latin && isGroup(T)) tables.push(T);
  }
  const classes: Table[] = [];
  for (const T of tables) if (!classes.some((C) => isomorphic(C, T))) classes.push(T);
  if (tables.length !== 4) throw new Error(`以 0 为单位元的 4 元群运算表应有 4 张，算得 ${tables.length}`);
  return classes.length;
}

function checkMisconceptions(): void {
  const f = (x: number) => x - 1;
  if (f(1) !== 0 || f(2 * 2) !== 3 || f(2) + f(2) !== 2) throw new Error('误区 1 的数不对');
  const im = new Set([-6, -3, 0, 3, 6].map((n) => 3 * n));
  if ([...im].some((y) => y % 3 !== 0)) throw new Error('误区 3');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.homomorphisms',
  notes: {
    p1:
      '在检验元素上逐对查 φ(ab) = φ(a)φ(b)：A 取 0，0+0 ↦ 1，而 1+1 = 2；D 取 1、1，(1+1)² = 4 ≠ 2。' +
      'B（2x）、C（|zw| = |z||w|，且 |z| > 0）、E（(xy)² = x²y²，且 x² ≠ 0）找不到反例。所以 B、C、E。',
    p2: '60 分贝即 I = 10⁶ I₀；n 台声强 nI。从 n = 1 起逐个算 10·lg(n·10⁶)：7 台 68.45，8 台 69.03，第一个比 60 至少高 9 的是 n = 8。',
    p3:
      '转盘共转 n 格时刻度盘在 起点 + n·x (mod 18)。对 x = 0…17 逐个查：n ≡ m (mod 12) 是否总推出 n·x ≡ m·x (mod 18)（n, m 取 0…59）。' +
      '满足的是 x = 0、3、6、9、12、15，共 6 个。',
    p4:
      '把各群写成运算表（⟨R⟩ 和雪花的旋转是模 4、模 6 的加法，D3 用三角形顶点的置换生成，Z_n 的可逆类取与 n 互素的余数做乘法），' +
      '逐对暴力搜双射找同构：A（Z10 的 {1,3,7,9}，3 的阶是 4）、C（Z9 的 6 个可逆类，2 生成）、D（Z7 的 6 个非零类，3 生成）同构；' +
      'B（D3 不交换）、E（Z15 的 8 个可逆类没有 8 阶元素）不同构。所以 A、C、D。',
  },
  compute() {
    checkSlideRule();
    checkRiseFall();
    checkGanzhi();
    checkExample1();
    if (groupsOfOrder4() !== 2) throw new Error('4 元群应恰有两个同构类');
    checkMisconceptions();

    return {
      p1: { type: 'choice', value: trueOptions(p1Results()) },
      p2: { type: 'number', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'choice', value: trueOptions(p4Results()) },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
