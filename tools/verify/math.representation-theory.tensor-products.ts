// 独立验算 math.representation-theory.tensor-products 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 讲解用特征标求平均。这里以解线性方程、数本征值为主；特征标的平均只当第二种办法来核对（p2、p3）。
// 单独运行：npx tsx tools/verify/math.representation-theory.tensor-products.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

// ---------------------------------------------------------------------------
// 矩阵、矩阵群、线性方程组
// ---------------------------------------------------------------------------
type Mat = readonly (readonly number[])[];

const mul = (a: Mat, b: Mat): Mat => a.map((r) => b[0].map((_c, j) => r.reduce((s, x, k) => s + x * b[k][j], 0)));
const eye = (n: number): Mat => Array.from({ length: n }, (_r, i) => Array.from({ length: n }, (_c, j) => (i === j ? 1 : 0)));
const kron = (a: Mat, b: Mat): Mat => a.flatMap((r) => b.map((q) => r.flatMap((x) => q.map((y) => x * y))));
const scale = (c: number, a: Mat): Mat => a.map((r) => r.map((x) => c * x));
const close = (a: Mat, b: Mat): boolean => a.every((r, i) => r.every((x, j) => Math.abs(x - b[i][j]) < 1e-9));
const det3 = (m: Mat): number => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
  - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);

/** 由几个矩阵生成的群。 */
function closure(gens: readonly Mat[], limit: number): Mat[] {
  const list: Mat[] = [eye(gens[0].length)];
  for (let i = 0; i < list.length; i++) for (const g of gens) {
    const next = mul(g, list[i]);
    if (list.some((x) => close(x, next))) continue;
    assert(list.length < limit, '矩阵群比预想的大');
    list.push(next);
  }
  return list;
}

/** 齐次线性方程组的一组基础解。 */
function nullspace(rows: readonly (readonly number[])[], n: number): number[][] {
  const m = rows.map((r) => [...r]);
  const pivots: number[] = [];
  let top = 0;
  for (let c = 0; c < n && top < m.length; c++) {
    let best = top;
    for (let i = top; i < m.length; i++) if (Math.abs(m[i][c]) > Math.abs(m[best][c])) best = i;
    if (Math.abs(m[best][c]) < 1e-9) continue;
    [m[top], m[best]] = [m[best], m[top]];
    const p = m[top][c];
    m[top] = m[top].map((x) => x / p);
    for (let i = 0; i < m.length; i++) {
      const f = m[i][c];
      if (i !== top && f !== 0) m[i] = m[i].map((x, j) => x - f * m[top][j]);
    }
    pivots.push(c);
    top++;
  }
  const free = Array.from({ length: n }, (_, j) => j).filter((j) => !pivots.includes(j));
  return free.map((f) => {
    const v: number[] = Array.from({ length: n }, (_, j) => (j === f ? 1 : 0));
    pivots.forEach((c, i) => { v[c] = -m[i][f]; });
    return v;
  });
}

const rank = (rows: readonly (readonly number[])[], n: number): number => n - nullspace(rows, n).length;

/** 满足 M_i v = c_i v（逐个生成元）的 v 有几维。 */
const commonEigen = (conds: readonly { m: Mat; c: number }[]): number[][] => {
  const n = conds[0].m.length;
  return nullspace(conds.flatMap(({ m, c }) => m.map((r, i) => r.map((x, j) => x - (i === j ? c : 0)))), n);
};

// ---------------------------------------------------------------------------
// p1：正方形的 8 个对称，V 的 n 次张量积里有几份 V
// ---------------------------------------------------------------------------
function p1(): number[] {
  const r: Mat = [[0, -1], [1, 0]];
  const s: Mat = [[1, 0], [0, -1]];
  assert(closure([r, s], 8).length === 8, 'p1：正方形有 8 个对称');
  const half = mul(r, r); // 转 180°，等于 −1
  assert(close(half, scale(-1, eye(2))), 'p1：转 180° 就是 −1');
  // 转 180° 是换位子，所以在每个 1 维表示里都是 1；在 V 里是 −1；在 n 个因子的张量积里是 (−1)^n。
  assert(close(mul(mul(r, s), mul(mul(mul(r, r), r), s)), half), 'p1：r s r⁻¹ s⁻¹ 是转 180°');
  const byParity = (n: number): number => (n % 2 === 0 ? 0 : 2 ** n / 2);
  // 因子少的时候直接解方程 T·r = R·T、T·s = S·T，数独立的 T，核对上面的推理。
  let rn: Mat = [[1]];
  let sn: Mat = [[1]];
  for (let n = 1; n <= 5; n++) {
    rn = kron(rn, r);
    sn = kron(sn, s);
    // T 摊平成向量：R T r⁻¹ = T，r 是正交阵，所以是 (R ⊗ r) t = t
    const copies = commonEigen([{ m: kron(rn, r), c: 1 }, { m: kron(sn, s), c: 1 }]).length;
    assert(copies === byParity(n), `p1：${n} 个因子时两种算法不一致`);
  }
  return [byParity(10), byParity(11)];
}

// ---------------------------------------------------------------------------
// p2：立方体的 48 个对称，张量积里有几个独立的向量照 det 变
// ---------------------------------------------------------------------------
const quarterZ: Mat = [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
const cycle: Mat = [[0, 0, 1], [1, 0, 0], [0, 1, 0]];
const flip: Mat = scale(-1, eye(3));

function p2(): number[] {
  const gens = [quarterZ, cycle, flip];
  assert(closure(gens, 48).length === 48, 'p2：立方体有 48 个对称');
  const electric = (g: Mat): Mat => g;
  const magnetic = (g: Mat): Mat => scale(det3(g), g);
  const group = closure(gens, 48);
  const count = (...reps: readonly ((g: Mat) => Mat)[]): number => {
    const rep = (g: Mat): Mat => reps.map((f) => f(g)).reduce(kron);
    const copies = commonEigen(gens.map((g) => ({ m: rep(g), c: det3(g) }))).length;
    // 第二种办法：48 个矩阵的迹乘以 det，求平均
    const mean = group.reduce((t, g) => t + det3(g) * rep(g).reduce((u, row, i) => u + row[i], 0), 0) / group.length;
    assert(Math.abs(mean - copies) < 1e-9, 'p2：解方程和求平均不一致');
    return copies;
  };
  assert(count(electric) === 0 && count(magnetic) === 0, 'p2：只取一个场配不出');
  return [count(electric, electric), count(magnetic, magnetic, magnetic), count(electric, electric, electric), count(electric, magnetic)];
}

// ---------------------------------------------------------------------------
// p3：照字面数能级。取一个一般的、照立方体对称的算符，数它有几个不同的本征值
// ---------------------------------------------------------------------------
/** 对称矩阵的本征值（雅可比转动）。 */
function eigenvalues(input: Mat): number[] {
  const a = input.map((r) => [...r]);
  const n = a.length;
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      off += a[p][q] ** 2;
      if (Math.abs(a[p][q]) < 1e-15) continue;
      const t0 = (a[q][q] - a[p][p]) / (2 * a[p][q]);
      const t = (t0 >= 0 ? 1 : -1) / (Math.abs(t0) + Math.sqrt(t0 * t0 + 1));
      const c = 1 / Math.sqrt(t * t + 1);
      const s = t * c;
      for (let k = 0; k < n; k++) {
        const [x, y] = [a[k][p], a[k][q]];
        a[k][p] = c * x - s * y;
        a[k][q] = s * x + c * y;
      }
      for (let k = 0; k < n; k++) {
        const [x, y] = [a[p][k], a[q][k]];
        a[p][k] = c * x - s * y;
        a[q][k] = s * x + c * y;
      }
    }
    if (off < 1e-24) break;
  }
  return a.map((r, i) => r[i]).sort((x, y) => x - y);
}

/** l 次齐次多项式的空间里，一般的对称算符有几个不同的本征值。底用 x^a y^b z^c / √(a! b! c!)，群照正交阵作用。 */
function levelsOfPolynomials(l: number, group: readonly Mat[]): number {
  const exps: number[][] = [];
  for (let a = l; a >= 0; a--) for (let b = l - a; b >= 0; b--) exps.push([a, b, l - a - b]);
  const n = exps.length;
  // 每个 g 把三根轴换来换去、有的反个方向，所以把单项式变成 ± 另一个单项式
  const acts = group.map((g) => exps.map((e) => {
    const image = [0, 0, 0];
    let sign = 1;
    e.forEach((power, axis) => {
      const to = g.findIndex((row) => row[axis] !== 0);
      image[to] += power;
      if (g[to][axis] < 0 && power % 2 === 1) sign = -sign;
    });
    return { to: exps.findIndex((f) => f.join() === image.join()), sign };
  }));
  let seed = 20261225 + l;
  const random = (): number => { seed = (seed * 48271) % 2147483647; return seed / 2147483647 - 0.5; };
  const h = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { h[i][j] = random(); h[j][i] = h[i][j]; }
  const avg = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
  for (const act of acts) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) avg[act[i].to][act[j].to] += (act[i].sign * act[j].sign * h[i][j]) / acts.length;
  const values = eigenvalues(avg);
  return values.filter((x, i) => i === 0 || x - values[i - 1] > 1e-7).length;
}

function p3(): number[] {
  const rotations = closure([quarterZ, cycle], 24);
  assert(rotations.length === 24, 'p3：24 个旋转');
  // l 次齐次多项式 = 第 l 组的 2l+1 个，加上 r² 乘 l−2 次的那些；r² 不受转动影响，所以相减就是第 l 组的级数
  const levels = (group: readonly Mat[]) => (l: number): number => levelsOfPolynomials(l, group) - (l >= 2 ? levelsOfPolynomials(l - 2, group) : 0);
  const byRotations = [0, 1, 2, 3, 4, 5].map(levels(rotations));
  assert(byRotations.slice(0, 3).join() === '1,1,2', 'p3：头三组应是 1、1、2（第 2 组题面写了）');
  // 把照镜子的也算进去，立方体的 48 个对称，级数不变
  assert([0, 1, 2, 3, 4, 5].map(levels(closure([quarterZ, cycle, flip], 48))).join() === byRotations.join(), 'p3：加上照镜子的，级数不变');
  const seventeen = levels(rotations)(17);
  // 第二种办法：转 θ 的迹直接写成 Σ cos mθ（m 从 −l 到 l），和五种不可约表示的迹求内积，份数加起来
  const classes: readonly (readonly [number, number])[] = [[1, 0], [6, 90], [3, 180], [8, 120], [6, 180]]; // 个数、转角
  const irreducibles: Mat = [[1, 1, 1, 1, 1], [1, -1, 1, 1, -1], [2, 0, 2, -1, 0], [3, 1, -1, 0, -1], [3, -1, -1, 0, 1]];
  const bySum = (l: number): number => irreducibles.reduce((total, row) => total + classes.reduce((t, [size, degrees], i) => {
    let trace = 0;
    for (let m = -l; m <= l; m++) trace += Math.cos((m * degrees * Math.PI) / 180);
    return t + size * row[i] * trace;
  }, 0) / 24, 0);
  [...byRotations, seventeen].forEach((n, i) => assert(Math.abs(bySum(i === 6 ? 17 : i) - n) < 1e-9, 'p3：两种办法数的级数不一致'));
  return [byRotations[3], byRotations[5], seventeen];
}

// ---------------------------------------------------------------------------
// p4：压电系数 d_ijk，j、k 对调不变。每个对称操作给一批线性方程，数剩下几个自由的数
// ---------------------------------------------------------------------------
function p4(): number[] {
  const c = -1 / 2;
  const s = Math.sqrt(3) / 2;
  const third: Mat = [[c, -s, 0], [s, c, 0], [0, 0, 1]];
  const halfTurnX: Mat = [[1, 0, 0], [0, -1, 0], [0, 0, -1]]; // 水晶：绕一根垂直的轴转 180°
  const mirrorX: Mat = [[-1, 0, 0], [0, 1, 0], [0, 0, 1]]; // 电气石：过主轴的镜面
  const at = (i: number, j: number, k: number): number => 9 * i + 3 * j + k;
  const count = (gens: readonly Mat[]): [number, number] => {
    assert(closure(gens, 6).length === 6, 'p4：两个群都有 6 个元素');
    const rows: number[][] = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) for (let k = 0; k < j; k++) {
      const row = Array.from({ length: 27 }, () => 0);
      row[at(i, j, k)] = 1;
      row[at(i, k, j)] = -1;
      rows.push(row);
    }
    for (const g of gens) rows.push(...kron(g, kron(g, g)).map((r, i) => r.map((x, j) => x - (i === j ? 1 : 0))));
    const allowed = nullspace(rows, 27);
    // 四面八方一样大的压力：压法是 I，只剩 Σ_j d_ijj 这三个数。许可的张量里它们张成几维
    const hydro = allowed.map((d) => [0, 1, 2].map((i) => [0, 1, 2].reduce((t, j) => t + d[at(i, j, j)], 0)));
    return [allowed.length, rank(hydro, 3)];
  };
  const quartz = count([third, halfTurnX]);
  const tourmaline = count([third, mirrorX]);
  return [quartz[0], tourmaline[0], quartz[1], tourmaline[1]];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.tensor-products',
  notes: {
    p1: '转 180° 是换位子，在每个 1 维表示里都是 1，在 V 里是 −1，所以只看因子个数的奇偶就定出份数。1 到 5 个因子时另把「和群交换的线性映射」当线性方程组解出来数维数，一致。',
    p2: '造出 48 个矩阵，对三个生成元列出「照 det 变」的线性方程，直接数解空间的维数。另对 48 个矩阵求迹乘 det 的平均，一致。',
    p3: '在 l 次齐次多项式上造一个随机的、照立方体对称的对称矩阵，数它有几个不同的本征值，减去 l−2 次的，就是第 l 组的级数，l = 17 也这样直接数。l 不超过 5 时用 24 个旋转和 48 个对称各算一遍。另由 Σ cos mθ 和五种不可约表示求内积，份数加起来一致。',
    p4: '27 个系数 d_ijk 上列出 j、k 对调和各对称操作的线性方程，数自由的数；再把解代进压法 I，数还剩几维。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'tuple', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
