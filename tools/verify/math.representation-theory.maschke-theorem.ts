// 独立验算 math.representation-theory.maschke-theorem 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.maschke-theorem.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

// ---------------------------------------------------------------------------
// 实矩阵：乘法、消元、解空间
// ---------------------------------------------------------------------------
type M = number[][];
const EPS = 1e-9;
const mmul = (a: M, b: M): M => a.map((r) => b[0].map((_x, j) => r.reduce((s, x, k) => s + x * b[k][j], 0)));
const transpose = (a: M): M => a[0].map((_x, j) => a.map((r) => r[j]));

/** 化成行最简形，返回矩阵和主元所在的列。 */
function rref(a: M): { w: M; pivots: number[] } {
  const w = a.map((r) => [...r]);
  const pivots: number[] = [];
  const cols = w[0]?.length ?? 0;
  for (let j = 0; j < cols && pivots.length < w.length; j++) {
    const r = pivots.length;
    let p = r;
    for (let i = r; i < w.length; i++) if (Math.abs(w[i][j]) > Math.abs(w[p][j])) p = i;
    if (Math.abs(w[p][j]) < EPS) continue;
    [w[r], w[p]] = [w[p], w[r]];
    const lead = w[r][j];
    w[r] = w[r].map((x) => x / lead);
    for (let i = 0; i < w.length; i++) {
      if (i === r) continue;
      const f = w[i][j];
      w[i] = w[i].map((x, k) => x - f * w[r][k]);
    }
    pivots.push(j);
  }
  return { w, pivots };
}
const rank = (a: M): number => rref(a).pivots.length;

/** 齐次方程组 a x = 0 的一组基解。 */
function nullspace(a: M): number[][] {
  const { w, pivots } = rref(a);
  const n = a[0].length;
  const free = Array.from({ length: n }, (_, j) => j).filter((j) => !pivots.includes(j));
  return free.map((f) => {
    const x = Array.from({ length: n }, () => 0);
    x[f] = 1;
    pivots.forEach((p, i) => { x[p] = -w[i][f]; });
    return x;
  });
}

/** 对称矩阵 G 满足 AᵀGA = G（A 取遍 list）的全部解：把 G 的上三角当未知数，列线性方程组。 */
function invariantForms(list: M[]): M[] {
  const n = list[0].length;
  const slots: [number, number][] = [];
  for (let i = 0; i < n; i++) for (let j = i; j < n; j++) slots.push([i, j]);
  const unit = ([i, j]: [number, number]): M =>
    Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_x, s) => ((r === i && s === j) || (r === j && s === i) ? 1 : 0)));
  const columns = slots.map((s) => {
    const g = unit(s);
    return list.flatMap((a) => mmul(mmul(transpose(a), g), a).flatMap((row, r) => row.map((x, k) => x - g[r][k])));
  });
  return nullspace(transpose(columns)).map((x) => {
    const g = unit(slots[0]).map((r) => r.map(() => 0));
    slots.forEach(([i, j], k) => { g[i][j] = x[k]; g[j][i] = x[k]; });
    return g;
  });
}

// ---------------------------------------------------------------------------
// p1：8 个元素的群的 3 维表示，由 7 页的迹定第 8 页的迹和不动向量的维数
// ---------------------------------------------------------------------------
type C = readonly [number, number];
/** 五个 8 元群的不可约特征标，逐个元素列出（不按共轭类合并）；第一行是平凡表示。维数写在 dim。 */
function irreps(): { dim: number; values: C[] }[][] {
  // 交换群 Z_a × Z_b × Z_c 的特征标是单位根之积
  const abelian = (orders: number[]): { dim: number; values: C[] }[] => {
    const all = orders.reduce<number[][]>((acc, n) => acc.flatMap((x) => Array.from({ length: n }, (_, k) => [...x, k])), [[]]);
    return all.map((chi) => ({
      dim: 1,
      values: all.map((g): C => {
        const t = 2 * Math.PI * g.reduce((s, x, i) => s + (x * chi[i]) / orders[i], 0);
        return [Math.cos(t), Math.sin(t)];
      }),
    }));
  };
  const real = (rows: [number, number[]][]): { dim: number; values: C[] }[] =>
    rows.map(([dim, v]) => ({ dim, values: v.map((x): C => [x, 0]) }));
  // D_4 和 Q_8：元素排成 1, z, r, r⁻¹, s, zs, t, zt，两张特征标表相同
  const nonabelian = real([
    [1, [1, 1, 1, 1, 1, 1, 1, 1]],
    [1, [1, 1, 1, 1, -1, -1, -1, -1]],
    [1, [1, 1, -1, -1, 1, 1, -1, -1]],
    [1, [1, 1, -1, -1, -1, -1, 1, 1]],
    [2, [2, -2, 0, 0, 0, 0, 0, 0]],
  ]);
  return [abelian([8]), abelian([4, 2]), abelian([2, 2, 2]), nonabelian];
}

function p1(): number[] {
  const seen = [3, 1, 1, 1, 1, -1, -1];
  const found = new Set<string>();
  for (const table of irreps()) {
    const pick = (from: number, left: number, chosen: number[]): void => {
      if (left === 0) {
        const chi = table[0].values.map((_x, g): C => [
          chosen.reduce((s, k) => s + table[k].values[g][0], 0),
          chosen.reduce((s, k) => s + table[k].values[g][1], 0),
        ]);
        const rest = [...chi];
        for (const t of seen) {
          const i = rest.findIndex(([re, im]) => Math.abs(re - t) < EPS && Math.abs(im) < EPS);
          if (i < 0) return;
          rest.splice(i, 1);
        }
        assert(Math.abs(rest[0][1]) < EPS, 'p1：剩下的一页应是实数');
        found.add(JSON.stringify([chosen.filter((k) => k === 0).length, Math.round(rest[0][0])]));
        return;
      }
      for (let k = from; k < table.length; k++) if (table[k].dim <= left) pick(k, left - table[k].dim, [...chosen, k]);
    };
    pick(0, 3, []);
  }
  assert(found.size === 1, `p1：应当只有一种可能，实得 ${[...found].join(' ')}`);
  return JSON.parse([...found][0]) as number[];
}

// ---------------------------------------------------------------------------
// p2：有没有一个内积，使这一步保持长度
// ---------------------------------------------------------------------------
function p2(): number[] {
  const [c1, s1] = [Math.cos(1), Math.sin(1)];
  const maps: M[] = [
    [[-1, 1], [0, -1]],
    [[4, -7], [3, -5]],
    [[c1, -s1], [s1, c1]],
    [[2, 0], [0, 0.5]],
    [[5, -8], [3, -5]],
  ];
  const right: number[] = [];
  maps.forEach((a, index) => {
    // 办法一：解出全部不变的对称矩阵，在解空间里扫一遍，看有没有正定的
    const forms = invariantForms([a]);
    let positive = false;
    const steps = 60;
    const scan = (coef: number[]): void => {
      if (coef.length === forms.length) {
        const g = [0, 1].map((i) => [0, 1].map((j) => forms.reduce((s, f, k) => s + coef[k] * f[i][j], 0)));
        if (g[0][0] > 1e-6 && g[0][0] * g[1][1] - g[0][1] * g[1][0] > 1e-6) positive = true;
        return;
      }
      for (let k = -steps; k <= steps; k++) scan([...coef, k / 10]);
    };
    if (forms.length > 0) scan([]);
    // 办法二：保持某个内积，来回走多少步都不会越走越长；反过来走 2000 步仍有界
    let p: M = [[1, 0], [0, 1]];
    let big = 0;
    for (let n = 0; n < 2000 && big < 1e6; n++) {
      p = mmul(a, p);
      big = Math.max(big, ...p.flat().map(Math.abs));
    }
    assert(positive === big < 100, `p2 第 ${index + 1} 项，两种办法不一致`);
    if (positive) right.push(index + 1);
  });
  return right;
}

// ---------------------------------------------------------------------------
// p3：由两个转动（按棱写成整数矩阵）求棱与棱的夹角
// ---------------------------------------------------------------------------
function p3(): number {
  // 第 j 列是第 j 条棱的像在三条棱下的坐标
  const s = transpose([[0, 1, 0], [0, 0, 1], [1, 0, 0]]);
  const t = transpose([[0, 0, -1], [1, 1, 1], [0, -1, 0]]);
  // 转动保持长度和夹角，所以棱的两两内积排成的矩阵 G 满足 AᵀGA = G
  const forms = invariantForms([s, t]);
  assert(forms.length === 1, 'p3：不计倍数，内积应当只有一个');
  const g = forms[0];
  const angle = (i: number, j: number): number => (Math.acos(g[i][j] / Math.sqrt(g[i][i] * g[j][j])) * 180) / Math.PI;
  assert(Math.abs(angle(0, 1) - angle(1, 2)) < EPS && Math.abs(angle(0, 1) - angle(0, 2)) < EPS, 'p3：三个夹角相同');
  // 拿体心立方核对：从原子到三个相邻的体心
  const e = [[-1, 1, 1], [1, -1, 1], [1, 1, -1]];
  const dot = (x: number[], y: number[]): number => x.reduce((r, v, i) => r + v * y[i], 0);
  assert(Math.abs((Math.acos(dot(e[0], e[1]) / 3) * 180) / Math.PI - angle(0, 1)) < 1e-7, 'p3：和体心立方对不上');
  // 体心立方的每个点（三个坐标同奇或同偶，以半个棱长为单位）都是这三条棱的整数组合
  for (let x = -4; x <= 4; x++)
    for (let y = -4; y <= 4; y++)
      for (let z = -4; z <= 4; z++) {
        if ((x - y) % 2 !== 0 || (y - z) % 2 !== 0) continue;
        // 由 −a+b+c=x、a−b+c=y、a+b−c=z 解出系数
        assert([(y + z) / 2, (x + z) / 2, (x + y) / 2].every(Number.isInteger), 'p3：有原子不是整数组合');
      }
  return angle(0, 1);
}

// ---------------------------------------------------------------------------
// p4：立方体 48 个对称下不变的多项式，限制在球面上
// ---------------------------------------------------------------------------
type V3 = [number, number, number];
function cube(): ((v: V3) => V3)[] {
  const perms: V3[] = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
  const signs: V3[] = [];
  for (const a of [1, -1]) for (const b of [1, -1]) for (const c of [1, -1]) signs.push([a, b, c]);
  return perms.flatMap((p) => signs.map((s) => (v: V3): V3 => [s[0] * v[p[0]], s[1] * v[p[1]], s[2] * v[p[2]]]));
}
const unitVector = (v: V3): V3 => {
  const r = Math.hypot(...v);
  return [v[0] / r, v[1] / r, v[2] / r];
};

function p4(): number[] {
  const group = cube();
  assert(group.length === 48, 'p4：应有 48 个对称');
  const [edge, face, body, target] = ([[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 2, 2]] as V3[]).map(unitVector);
  const points: V3[] = [edge, face, body, target];
  for (let k = 0; k < 40; k++) points.push(unitVector([Math.cos(k * 1.7), Math.sin(k * 2.3 + 1), Math.cos(k * 0.9 + 2)]));
  // 次数不超过 d 的每个单项式，对 48 个对称求平均，在这些点上取值，一个单项式一行
  const table = (d: number): M => {
    const rows: M = [];
    for (let i = 0; i <= d; i++)
      for (let j = 0; i + j <= d; j++)
        for (let k = 0; i + j + k <= d; k++)
          rows.push(points.map((v) => group.reduce((s, g) => {
            const w = g(v);
            return s + w[0] ** i * w[1] ** j * w[2] ** k;
          }, 0) / 48));
    return rows;
  };
  let least = 0;
  while (rank(table(least)) < 2) least++;
  // 不超过 6 次的：取行最简形里的三行当基，按三个方向的能量定系数
  const { w, pivots } = rref(table(6));
  assert(pivots.length === 3 && pivots.join() === '0,1,2', 'p4：不变的函数应当正好由三个方向的值定下来');
  // 主元就在前三个点上，所以第 i 行在第 i 个方向取 1、另两个方向取 0
  const energy = [0, 12.0, 16.2];
  const value = energy.reduce((s, x, i) => s + x * w[i][3], 0);
  return [least, value];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.maschke-theorem',
  notes: {
    p1: '列出五个 8 元群的不可约特征标，枚举全部 3 维表示，挑出含这 7 个迹的；都给出同一个不动维数和同一个剩下的迹。',
    p2: '解线性方程组求全部不变的对称矩阵，看有没有正定的；另走 2000 步看有没有越走越大。',
    p3: '以三条棱的两两内积为未知数解方程组，解只差倍数；再和体心立方的三条棱核对。',
    p4: '单项式对 48 个对称求平均，在球面 44 个点上取值，求秩定最低次数；不超过 6 次的由三个方向的值插出第四个方向。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'number', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
