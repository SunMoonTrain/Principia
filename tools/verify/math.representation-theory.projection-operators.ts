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
// p2：108 个产量，编号是（品种 v、第几块地 q、哪种肥 h）。
// 办法一：数「两行的关系」有几种轨道，取一个和全部调换都能换先后的 108 阶矩阵求特征值，重数是各份的维数。
// 办法二：直接造求平均的投影，迹是各份的维数。
// ---------------------------------------------------------------------------
function p2(): number[] {
  const V = 12;
  const Q = 3;
  const H = 3;
  const N = V * Q * H;
  const rows = Array.from({ length: N }, (_, i) => [Math.floor(i / (Q * H)), Math.floor(i / H) % Q, i % H]);
  const at = (v: number, q: number, h: number): number => (v * Q + q) * H + h;
  const swap = (x: number, k: number): number => (x === k ? k + 1 : x === k + 1 ? k : x);
  const gens: number[][] = [];
  for (let k = 0; k + 1 < V; k++) gens.push(rows.map(([v, q, h]) => at(swap(v, k), q, h)));
  for (let k = 0; k + 1 < H; k++) gens.push(rows.map(([v, q, h]) => at(v, q, swap(h, k))));
  // 每个品种的 3 块地各自随便调换
  for (let w = 0; w < V; w++) for (let k = 0; k + 1 < Q; k++) gens.push(rows.map(([v, q, h]) => at(v, v === w ? swap(q, k) : q, h)));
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
  assert(orbits === 6, 'p2：两行之间的关系有六种，所以拆成六份两两不等价的');
  const weight = [0.3, 1.1, 2.7, -0.9, 0.47, 1.93];
  const m = rows.map((_x, i) => rows.map((_y, j) => weight[orbit[i * N + j]]));
  const { values, vectors } = symmetricEigen(m);
  const parts = groups(values);
  assert(parts.length === 6, 'p2：六个不同的特征值');
  // 认出每一份：它的向量只随哪些编号变
  const dims = new Map<string, number>();
  for (const part of parts) {
    const depends = [0, 1, 2].map((axis) => part.some((k) => rows.some((r, i) => {
      const other = [...r];
      other[axis] = (r[axis] + 1) % [V, Q, H][axis];
      return Math.abs(vectors[k][i] - vectors[k][at(other[0], other[1], other[2])]) > 1e-6;
    })));
    dims.set(depends.map((x, i) => (x ? 'vqh'[i] : '')).join(''), part.length);
  }
  // 办法二：把「对某些编号求平均」写成矩阵，投影是它们的加减，迹就是维数
  const mean = (same: (i: number, j: number) => boolean): number[][] =>
    rows.map((_x, i) => {
      const line = rows.map((_y, j) => (same(i, j) ? 1 : 0));
      const n = line.reduce((s: number, x) => s + x, 0);
      return line.map((x) => x / n);
    });
  const trace = (x: number[][]): number => x.reduce((s, r, i) => s + r[i], 0);
  const all = trace(mean(() => true));
  const byV = trace(mean((i, j) => rows[i][0] === rows[j][0]));
  const byH = trace(mean((i, j) => rows[i][2] === rows[j][2]));
  const byVH = trace(mean((i, j) => rows[i][0] === rows[j][0] && rows[i][2] === rows[j][2]));
  const byPatch = trace(mean((i, j) => rows[i][0] === rows[j][0] && rows[i][1] === rows[j][1]));
  const variety = byV - all;
  const manure = byH - all;
  const mixed = byVH - byV - byH + all;
  const luck = N - byPatch - byVH + byV;
  assert(near(variety, dims.get('v') ?? 0) && near(manure, dims.get('h') ?? 0), 'p2：两种办法的维数一样');
  assert(near(mixed, dims.get('vh') ?? 0) && near(luck, dims.get('vqh') ?? 0), 'p2：两种办法的维数一样');
  assert(near(luck, 48), 'p2：题干说运气那一份 48 维');
  // 题面的四个平方和，由费希尔书里印的几个数加减得来：71.699、61.078、43.638、.3495，和 48 维上每维 .1683
  const luckSquares = 0.1683 * 48;
  const mixedSquares = 71.699 - 61.078 - 0.3495 - luckSquares;
  assert(near(luckSquares, 8.08, 0.005) && near(mixedSquares, 2.19, 0.005), 'p2：题面的平方和');
  // 书里比较这两份用的是 z = 0.2623，也就是两个每维平均之比取对数的一半
  assert(near(Math.log(luckSquares / 48 / (mixedSquares / 22)) / 2, 0.2623, 0.001), 'p2：和书里的 z 对得上');
  return [variety, manure, mixed].map((x) => Math.round(x)).concat((2.19 / Math.round(mixed)) / (8.08 / Math.round(luck)));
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
  // 另一种办法：只看六根弹簧的伸长，两根有公共的球时夹角 60 度
  const pairs = [0, 1, 2, 3].flatMap((a) => [0, 1, 2, 3].filter((b) => b > a).map((b) => [a, b]));
  const springs = pairs.map((x, i) => pairs.map((y, j) => (i === j ? 2 : x.some((c) => y.includes(c)) ? 0.5 : 0)));
  const six = symmetricEigen(springs).values;
  assert(near(six[2] / six[0], ratio(squares[1]) ** 2, 1e-9) && near(six[5] / six[0], ratio(squares[2]) ** 2, 1e-9), 'p4：两种办法的比一样');
  // 频率的比换成八度、半音
  const semitones = (r: number): number => 12 * Math.log2(r);
  const octaves = semitones(ratio(squares[2])) / 12;
  const middle = semitones(ratio(squares[1]));
  assert(near(octaves, Math.round(octaves)) && near(middle, Math.round(middle)), 'p4：应当是整数');
  return [Math.round(octaves), Math.round(middle)];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.projection-operators',
  notes: {
    p1: '合规矩的写法有 1152 种，全部列出来，每一种照题意走 100 步、101 步，换过以后看原来写 1 的角。',
    p2: '用题面说的调换数「两行的关系」有六种；取一个和全部调换都能换先后的 108 阶矩阵，数值求特征值，重数是各份的维数。再用求平均的矩阵的迹算一遍维数。题面的平方和由费希尔书里印的数加减核过，并和他的 z 值对上。',
    p3: '四阶矩阵（接头填 -1 或 1）用雅可比转动求特征值，从低到高每级放两个，减去 -n。先用六个原子核对题干里的 2。',
    p4: '弹性能对十二个坐标做两次差分得十二阶矩阵，数值求特征值：六个零，2 重、3 重、1 重。再用六根弹簧的六阶矩阵核一遍，频率的比换成八度和半音。',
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
