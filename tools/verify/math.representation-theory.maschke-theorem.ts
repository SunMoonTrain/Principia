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
// p1：8 个元素的群的 3 维表示，由 7 页的迹定不动向量的维数，再补出第 8 页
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

/** 办法一：枚举全部 3 维表示，返回 [不动向量的维数, 剩下那一页的迹]。 */
function p1ByCharacters(): number[] {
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

function p1(): number[] {
  const [fixed, trace] = p1ByCharacters();
  // 每个不可约分量上，特征标的值等于维数时，那个元素配的是单位矩阵；三份的迹加起来等于 3，三份都是单位矩阵
  assert(trace === 3, 'p1：剩下的一页，迹应是 3');
  // 办法二：真造出这样的册子。Z_2×Z_2×Z_2 配三个 ±1 的对角矩阵，换一组歪的基，直接看剩下的那一页
  const bits = [0, 1].flatMap((a) => [0, 1].flatMap((b) => [0, 1].map((c) => [a, b, c])));
  const q: M = [[1, 2, 0], [1, 1, 1], [0, 1, 3]];
  const inv = transpose([0, 1, 2].map((j) => {
    const { w } = rref(q.map((r, i) => [...r, i === j ? 1 : 0]));
    return w.map((r) => r[3]);
  }));
  let built = 0;
  // 每一份配一个特征标，用三个 0、1 记
  for (const x of bits) for (const y of bits) for (const z of bits) {
    const pages = bits.map((g) => {
      const d = [x, y, z].map((chi) => (-1) ** chi.reduce((s, v, i) => s + v * g[i], 0));
      return mmul(mmul(q, d.map((v, i) => d.map((_v, j) => (i === j ? v : 0)))), inv);
    });
    const traces = pages.map((p) => Math.round(p[0][0] + p[1][1] + p[2][2]));
    const left = [...pages.keys()];
    const matched = [3, 1, 1, 1, 1, -1, -1].every((t) => {
      const i = left.findIndex((k) => traces[k] === t);
      if (i >= 0) left.splice(i, 1);
      return i >= 0;
    });
    if (!matched) continue;
    built++;
    // 不动向量：每一页减去单位矩阵，竖着叠起来求零空间
    const dim = nullspace(pages.flatMap((p) => p.map((r, i) => r.map((v, j) => v - (i === j ? 1 : 0))))).length;
    assert(dim === fixed, 'p1：两种办法的维数不一致');
    const page = pages[left[0]];
    assert(page.every((r, i) => r.every((v, j) => Math.abs(v - (i === j ? 1 : 0)) < 1e-9)), 'p1：剩下的一页应是单位矩阵');
  }
  assert(built > 0, 'p1：应当真有这样的册子');
  return [fixed, 1, 0];
}

// ---------------------------------------------------------------------------
// p2：从单位圆盘里出发走一万步，会不会离开半径 100 的圆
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
    // 办法二：真走一万步。从圆盘出发，第 n 步能到的最远距离是矩阵 Aⁿ 的最大伸缩倍数
    let p: M = [[1, 0], [0, 1]];
    let far = 1;
    for (let n = 0; n < 10000 && far < 1e6; n++) {
      p = mmul(a, p);
      const sq = p.flat().reduce((s, x) => s + x * x, 0);
      const det = p[0][0] * p[1][1] - p[0][1] * p[1][0];
      far = Math.max(far, Math.sqrt((sq + Math.sqrt(Math.max(0, sq * sq - 4 * det * det))) / 2));
    }
    assert(far < 20 || far > 5000, `p2 第 ${index + 1} 项，离 100 太近，要细算`);
    assert(positive === far < 100, `p2 第 ${index + 1} 项，两种办法不一致`);
    if (far < 100) right.push(index + 1);
  });
  return right;
}

// ---------------------------------------------------------------------------
// p3：由两个转动（按三个位移写成整数矩阵）求位移之间的夹角
// ---------------------------------------------------------------------------
function p3(): number {
  // 第 j 列是第 j 个位移的像在三个位移下的坐标
  const s = transpose([[0, 1, 0], [0, 0, 1], [1, 0, 0]]);
  const t = transpose([[0, 0, -1], [1, 1, 1], [0, -1, 0]]);
  // 转动保持长度和夹角，所以位移的两两内积排成的矩阵 G 满足 AᵀGA = G
  const forms = invariantForms([s, t]);
  assert(forms.length === 1, 'p3：不计倍数，内积应当只有一个');
  const g = forms[0];
  const angle = (i: number, j: number): number => (Math.acos(g[i][j] / Math.sqrt(g[i][i] * g[j][j])) * 180) / Math.PI;
  assert(Math.abs(angle(0, 1) - angle(1, 2)) < EPS && Math.abs(angle(0, 1) - angle(0, 2)) < EPS, 'p3：三个夹角相同');
  // 拿体心立方核对：从原子到三个相邻的体心
  const e = [[-1, 1, 1], [1, -1, 1], [1, 1, -1]];
  const dot = (x: number[], y: number[]): number => x.reduce((r, v, i) => r + v * y[i], 0);
  assert(Math.abs((Math.acos(dot(e[0], e[1]) / 3) * 180) / Math.PI - angle(0, 1)) < 1e-7, 'p3：和体心立方对不上');
  // 体心立方的每个点（三个坐标同奇或同偶，以半个棱长为单位）都是这三个位移的整数组合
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
  const [edge, face, body] = ([[1, 0, 0], [1, 1, 0], [1, 1, 1]] as V3[]).map(unitVector);
  const points: V3[] = [edge, face, body];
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
  // 办法一：不超过 4 次的取行最简形，按沿棱、沿面对角线的能量定系数
  const { w, pivots } = rref(table(4));
  assert(pivots.length === 2 && pivots.join() === '0,1', 'p4：不变的函数应当正好由两个方向的值定下来');
  // 主元就在前两个点上，所以第 i 行在第 i 个方向取 1、另一个方向取 0
  const energy = [0, 12.0];
  const value = energy.reduce((s, x, i) => s + x * w[i][2], 0);
  // 办法二：随便取几个不变的 4 次多项式，减去沿棱的值，体对角线和面对角线之比都应相同
  const shape = (v: V3, c: number[]): number =>
    group.reduce((s, g) => {
      const [x, y, z] = g(v);
      return s + c[0] * x ** 4 + c[1] * x ** 3 * y + c[2] * x * x * y * y + c[3] * x * x * y * z + c[4] * x * x + c[5] * z;
    }, 0) / 48;
  for (const c of [[1, 0, 0, 0, 0, 0], [0.3, 2, -1.7, 0.4, 5, 1], [-2, 1, 0.6, -3, 0.2, -4]]) {
    const ratio = (shape(body, c) - shape(edge, c)) / (shape(face, c) - shape(edge, c));
    assert(Math.abs(12.0 * ratio - value) < 1e-9, 'p4：两种办法不一致');
  }
  return [least, value];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.maschke-theorem',
  notes: {
    p1: '列出五个 8 元群的不可约特征标，枚举全部 3 维表示，挑出含这 7 个迹的；都给出同一个不动维数，剩下的迹是 3。再用 Z_2×Z_2×Z_2 在歪的基下真造出全部这样的册子，直接看剩下的一页。',
    p2: '解线性方程组求全部不变的对称矩阵，看有没有正定的；另走一万步，算从单位圆盘出发最远到哪里：B 约 9.9，E 约 11.1，A 约 10000。',
    p3: '以三个位移的两两内积为未知数解方程组，解只差倍数；再和体心立方的三个位移核对。',
    p4: '单项式对 48 个对称求平均，在球面 43 个点上取值，求秩定最低次数；不超过 4 次的由沿棱、沿面对角线的值推出体对角线。另取三个 4 次多项式求平均，比值都相同。',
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
