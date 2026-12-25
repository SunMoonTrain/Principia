// 独立验算 math.representation-theory.projection-operators 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.projection-operators.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) <= eps;

// ---------------------------------------------------------------------------
// 实对称矩阵的特征值、特征向量：雅可比转动。向量放在返回的 vectors 的各行
// ---------------------------------------------------------------------------
function symmetricEigen(input: readonly (readonly number[])[]): { values: number[]; vectors: number[][] } {
  const n = input.length;
  const a = input.map((r) => [...r]);
  const v: number[][] = a.map((_r, i) => a.map((_q, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) off += a[p][q] ** 2;
    if (off < 1e-24) break;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      if (Math.abs(a[p][q]) < 1e-16) continue;
      const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
      const t = (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.sqrt(theta * theta + 1));
      const c = 1 / Math.sqrt(t * t + 1);
      const s = t * c;
      for (let k = 0; k < n; k++) {
        const x = a[k][p];
        const y = a[k][q];
        a[k][p] = c * x - s * y;
        a[k][q] = s * x + c * y;
      }
      for (let k = 0; k < n; k++) {
        const x = a[p][k];
        const y = a[q][k];
        a[p][k] = c * x - s * y;
        a[q][k] = s * x + c * y;
        const u = v[p][k];
        const w = v[q][k];
        v[p][k] = c * u - s * w;
        v[q][k] = s * u + c * w;
      }
    }
  }
  const order = a.map((_r, i) => i).sort((i, j) => a[i][i] - a[j][j]);
  return { values: order.map((i) => a[i][i]), vectors: order.map((i) => v[i]) };
}

/** 从小到大排好的一串数，差得很近的归成一组。 */
function groups(values: readonly number[], eps = 1e-7): number[][] {
  const out: number[][] = [];
  values.forEach((x, i) => {
    if (i > 0 && Math.abs(x - values[i - 1]) < eps) out[out.length - 1].push(i);
    else out.push([i]);
  });
  return out;
}

// ---------------------------------------------------------------------------
// p1：八个角。合规矩的写法全部列出来，每一种都老老实实走 101 步
// ---------------------------------------------------------------------------
function p1(): number[] {
  const neighbours = Array.from({ length: 8 }, (_, i) => [i ^ 1, i ^ 2, i ^ 4]);
  const step = (f: readonly number[]): number[] => neighbours.map((ns) => ns.reduce((s, j) => s + f[j], 0) / 3);
  let count = 0;
  let answer: number[] = [];
  const fill = (head: number[]): void => {
    if (head.length === 8) {
      count++;
      const corner = head.indexOf(1);
      let f = [...head];
      for (let t = 0; t < 100; t++) f = step(f);
      const got = [f[corner], step(f)[corner]];
      assert(answer.length === 0 || got.every((x, i) => near(x, answer[i])), 'p1：答案不该依赖怎样写');
      answer = got;
      return;
    }
    const i = head.length;
    for (let x = 1; x <= 8; x++) {
      if (head.includes(x)) continue;
      if (neighbours[i].some((j) => j < i && head[j] <= 4 === x <= 4)) continue;
      fill([...head, x]);
    }
  };
  fill([]);
  assert(count === 2 * 24 * 24, 'p1：合规矩的写法有 1152 种');
  return answer;
}

// ---------------------------------------------------------------------------
// p2：72 格的表。和全部行列调换都能换先后的矩阵，由「两格的关系」的四个轨道张成；
// 取一个一般的组合求特征值，重数就是各份的维数，再把一张具体的表投到各份上
// ---------------------------------------------------------------------------
function p2(): number[] {
  const R = 12;
  const C = 6;
  const cells = Array.from({ length: R * C }, (_, i) => [Math.floor(i / C), i % C]);
  // 相邻两行、相邻两列对换生成全部调换；数它们在「格的有序对」上的轨道
  const gens: number[][] = [];
  const swap = (x: number, k: number): number => (x === k ? k + 1 : x === k + 1 ? k : x);
  for (let k = 0; k + 1 < R; k++) gens.push(cells.map(([r, c]) => swap(r, k) * C + c));
  for (let k = 0; k + 1 < C; k++) gens.push(cells.map(([r, c]) => r * C + swap(c, k)));
  const N = R * C;
  const orbit = new Int32Array(N * N).fill(-1);
  let orbits = 0;
  for (let s = 0; s < N * N; s++) {
    if (orbit[s] >= 0) continue;
    const queue = [s];
    orbit[s] = orbits;
    for (let q = 0; q < queue.length; q++) for (const g of gens) {
      const next = g[Math.floor(queue[q] / N)] * N + g[queue[q] % N];
      if (orbit[next] < 0) { orbit[next] = orbits; queue.push(next); }
    }
    orbits++;
  }
  assert(orbits === 4, 'p2：两格之间的关系有四种，所以拆成四份两两不等价的');
  const weight = [0.3, 1.1, 2.7, -0.9];
  const m = cells.map((_x, i) => cells.map((_y, j) => weight[orbit[i * N + j]]));
  const { values, vectors } = symmetricEigen(m);
  const parts = groups(values);
  assert(parts.length === 4, 'p2：四个不同的特征值');

  // 造一张表：第 1 行平均 27，第 1 列平均 29，全表平均 26，左上角 31，别处随手填
  const t = cells.map(([r, c]) => 26 + ((r * 7 + c * 5 + r * c) % 11) - 5);
  const at = (r: number, c: number): number => r * C + c;
  t[at(0, 0)] = 31;
  const sum = (f: (r: number, c: number) => boolean): number => cells.reduce((s, [r, c], i) => s + (f(r, c) ? t[i] : 0), 0);
  t[at(0, 1)] += 27 * C - sum((r) => r === 0);
  t[at(1, 0)] += 29 * R - sum((_r, c) => c === 0);
  t[at(1, 1)] += 26 * N - sum(() => true);
  const project = (part: readonly number[]): number[] => {
    const out = cells.map(() => 0);
    for (const k of part) {
      const dot = vectors[k].reduce((s, x, i) => s + x * t[i], 0);
      vectors[k].forEach((x, i) => { out[i] += dot * x; });
    }
    return out;
  };
  const same = (x: readonly number[], f: (i: number) => number): boolean => x.every((y, i) => near(y, x[f(i)], 1e-7));
  let grand = 0;
  let row = 0;
  let column = 0;
  let mixed = 0;
  let cell = Number.NaN;
  for (const part of parts) {
    const x = project(part);
    const byRow = same(x, (i) => at(cells[i][0], 0)); // 每一行里处处相同：只看品种
    const byColumn = same(x, (i) => at(0, cells[i][1])); // 每一列里处处相同：只看肥料
    if (byRow && byColumn) { grand = part.length; assert(near(x[0], 26, 1e-7), 'p2：总平均'); }
    else if (byRow) row = part.length;
    else if (byColumn) column = part.length;
    else { mixed = part.length; cell = x[0]; }
  }
  assert(grand === 1 && grand + row + column + mixed === N, 'p2：四份的维数加起来是 72');
  assert(near(cell, Math.round(cell), 1e-7), 'p2：应当是整数');
  return [row, column, mixed, Math.round(cell)];
}

// ---------------------------------------------------------------------------
// p3：四阶矩阵直接求特征值，从低到高放电子
// ---------------------------------------------------------------------------
function p3(): number[] {
  const below = (n: number, joint: number): number => {
    const m = Array.from({ length: n }, () => Array.from({ length: n }, () => 0));
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      m[i][j] = m[j][i] = j === 0 ? joint : -1;
    }
    let left = n;
    let energy = 0;
    for (const e of symmetricEigen(m).values) {
      const put = Math.min(2, left);
      energy += put * e;
      left -= put;
    }
    return -n - energy;
  };
  assert(near(below(6, -1), 2), 'p3：题干里说苯低 2');
  // 改符号的位置不要紧：四根棱里改哪一根，特征值都一样（转一转就是同一个矩阵），这里只核接头
  return [below(4, -1), below(4, 1)].map((x) => (near(x, 0) ? 0 : x));
}

// ---------------------------------------------------------------------------
// p4：四个球十二个坐标。弹性能对位置求两次差分得到十二阶矩阵，再求特征值
// ---------------------------------------------------------------------------
function p4(): number[] {
  const corners = [1, 1, 1, 1, -1, -1, -1, 1, -1, -1, -1, 1];
  const natural = Math.sqrt(8);
  const energy = (x: readonly number[]): number => {
    let s = 0;
    for (let a = 0; a < 4; a++) for (let b = a + 1; b < 4; b++) {
      const d = Math.hypot(...[0, 1, 2].map((k) => x[3 * a + k] - x[3 * b + k]));
      s += (d - natural) ** 2 / 2;
    }
    return s;
  };
  const h = 1e-3;
  const shifted = (i: number, di: number, j: number, dj: number): number => {
    const x = [...corners];
    x[i] += di;
    x[j] += dj;
    return energy(x);
  };
  const stiffness = corners.map((_p, i) => corners.map((_q, j) =>
    (shifted(i, h, j, h) - shifted(i, h, j, -h) - shifted(i, -h, j, h) + shifted(i, -h, j, -h)) / (4 * h * h)));
  const symmetric = stiffness.map((r, i) => r.map((x, j) => (x + stiffness[j][i]) / 2));
  const { values } = symmetricEigen(symmetric);
  const parts = groups(values, 1e-3);
  assert(parts.map((p) => p.length).join() === '6,2,3,1', 'p4：六个零（平移、转动），再是 2 重、3 重、1 重');
  assert(Math.abs(values[0]) < 1e-3, 'p4：头一组是零');
  const squares = parts.slice(1).map((p) => p.reduce((s, i) => s + values[i], 0) / p.length);
  const ratio = (x: number): number => {
    const r = x / squares[0];
    assert(near(r, Math.round(r), 1e-4), 'p4：频率平方的比应当很接近整数');
    return Math.sqrt(Math.round(r));
  };
  return [ratio(squares[1]), ratio(squares[2])];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.projection-operators',
  notes: {
    p1: '合规矩的写法有 1152 种，全部列出来，每一种照题意走 100 步、101 步，看原来写 1 的角。',
    p2: '用相邻行、列的对换数「两格的关系」有四种；取一个和全部调换都能换先后的 72 阶矩阵，数值求特征值，重数是各份的维数。再造一张满足题面四个平均的表，投到特征子空间上读那一格。',
    p3: '四阶矩阵（接头填 -1 或 1）用雅可比转动求特征值，从低到高每级放两个，减去 -n。先用六个原子核对题干里的 2。',
    p4: '弹性能对十二个坐标做两次差分得十二阶矩阵，数值求特征值：六个零，2 重、3 重、1 重，取频率的比。',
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
