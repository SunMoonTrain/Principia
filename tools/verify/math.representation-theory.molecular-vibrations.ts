// 独立验算 math.representation-theory.molecular-vibrations 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.representation-theory.molecular-vibrations.ts
//
// 办法：不用特征标。由原子的位置枚举对称操作，随便取一个势能的矩阵 K、一个电偶极矩的矩阵、一个极化率的矩阵，
// 对全体操作求平均，得到合对称、别的都不特殊的一套。直接解小振动，数频率，再看每个频率的花样推不推得动两样东西。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function assert(ok: boolean, what: string): void {
  if (!ok) throw new Error(`自检没过：${what}`);
}

type Matrix = number[][];
type Vector = number[];
interface Atom { kind: string; mass: number; at: Vector }
interface Line { square: number; fold: number; infrared: boolean; raman: boolean }

const range = (n: number): number[] => Array.from({ length: n }, (_, i) => i);
const dot = (a: readonly number[], b: readonly number[]): number => a.reduce((s, x, i) => s + x * b[i], 0);
const times = (a: Matrix, b: Matrix): Matrix => a.map((r) => b[0].map((_x, j) => r.reduce((s, x, k) => s + x * b[k][j], 0)));
const transpose = (a: Matrix): Matrix => a[0].map((_x, j) => a.map((r) => r[j]));
const apply = (a: Matrix, v: Vector): Vector => a.map((r) => dot(r, v));
const cross = (a: Vector, b: Vector): Vector => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const det3 = (m: Matrix): number => dot(m[0], cross(m[1], m[2]));

/** 固定种子的随机数，每次跑出来一样。 */
let seed = 20261225;
const random = (): number => {
  seed = (seed * 48271) % 2147483647;
  return seed / 2147483647 - 0.5;
};

/** 实对称矩阵的特征值、特征向量（雅可比转动），向量放在 vectors 的各行，特征值从小到大。 */
function symmetricEigen(input: Matrix): { values: number[]; vectors: Matrix } {
  const n = input.length;
  const a = input.map((r) => [...r]);
  const v = a.map((_r, i) => a.map((_q, j): number => (i === j ? 1 : 0)));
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
      for (let k = 0; k < n; k++) [a[k][p], a[k][q]] = [c * a[k][p] - s * a[k][q], s * a[k][p] + c * a[k][q]];
      for (let k = 0; k < n; k++) {
        [a[p][k], a[q][k]] = [c * a[p][k] - s * a[q][k], s * a[p][k] + c * a[q][k]];
        [v[p][k], v[q][k]] = [c * v[p][k] - s * v[q][k], s * v[p][k] + c * v[q][k]];
      }
    }
  }
  const order = range(n).sort((i, j) => a[i][i] - a[j][j]);
  return { values: order.map((i) => a[i][i]), vectors: order.map((i) => v[i]) };
}

const inverse3 = (m: Matrix): Matrix => {
  const d = det3(m);
  return transpose([cross(m[1], m[2]), cross(m[2], m[0]), cross(m[0], m[1])]).map((r) => r.map((x) => x / d));
};

/** 换到哪个原子上；不是同种原子换同种原子时返回 null。 */
function shuffle(atoms: readonly Atom[], r: Matrix): number[] | null {
  const to = atoms.map((a) => {
    const p = apply(r, a.at);
    return atoms.findIndex((b) => b.kind === a.kind && b.mass === a.mass && Math.hypot(...p.map((x, k) => x - b.at[k])) < 1e-9);
  });
  return to.includes(-1) ? null : to;
}

/** 质心搬到原点。 */
function centred(atoms: readonly Atom[]): Atom[] {
  const total = atoms.reduce((s, a) => s + a.mass, 0);
  const c = [0, 1, 2].map((k) => atoms.reduce((s, a) => s + a.mass * a.at[k], 0) / total);
  return atoms.map((a) => ({ ...a, at: a.at.map((x, k) => x - c[k]) }));
}

const isLinear = (atoms: readonly Atom[]): boolean =>
  atoms.every((a) => atoms.every((b) => Math.hypot(...cross(a.at, b.at)) < 1e-9));

/** 全体对称操作。一条直线上的分子（放在 z 轴上）取绕轴每 1/12 圈一格的有限子群，对这里用到的几样东西已经够细。 */
function operations(atoms: readonly Atom[]): Matrix[] {
  const out: Matrix[] = [];
  if (isLinear(atoms)) {
    for (const k of range(12)) for (const mirror of [1, -1]) for (const flip of [1, -1]) {
      const c = Math.cos((k * Math.PI) / 6);
      const s = Math.sin((k * Math.PI) / 6);
      const r = [[c, -s * mirror, 0], [s, c * mirror, 0], [0, 0, flip]];
      if (shuffle(atoms, r)) out.push(r);
    }
    return out;
  }
  const [i, j] = range(atoms.length).flatMap((x) => range(atoms.length).map((y) => [x, y]))
    .find(([x, y]) => Math.hypot(...cross(atoms[x].at, atoms[y].at)) > 1e-6) ?? [0, 1];
  const [a, b] = [atoms[i].at, atoms[j].at];
  const from = inverse3(transpose([a, b, cross(a, b)]));
  for (const p of atoms) for (const q of atoms) for (const sign of [1, -1]) {
    if (Math.hypot(...cross(p.at, q.at)) < 1e-6) continue;
    const r = times(transpose([p.at, q.at, cross(p.at, q.at).map((x) => sign * x)]), from);
    const square = times(transpose(r), r);
    if (square.some((row, x) => row.some((y, z) => Math.abs(y - (x === z ? 1 : 0)) > 1e-9))) continue;
    if (shuffle(atoms, r)) out.push(r);
  }
  return out;
}

/** 合对称的一套：K（3N 阶对称）、电偶极矩的 3 行、极化率的 6 行（对称矩阵的六格）。 */
interface Molecule { atoms: Atom[]; ops: Matrix[]; stiffness: Matrix; dipole: Matrix; polar: Matrix }

function generic(input: readonly Atom[]): Molecule {
  const atoms = centred(input);
  const ops = operations(atoms);
  const n = 3 * atoms.length;
  const big = ops.map((r) => {
    const to = shuffle(atoms, r) ?? [];
    const m = range(n).map(() => range(n).map(() => 0));
    to.forEach((t, j) => r.forEach((row, x) => row.forEach((y, z) => { m[3 * t + x][3 * j + z] = y; })));
    return m;
  });
  const average = (f: (g: number) => Matrix): Matrix => {
    const parts = range(ops.length).map(f);
    return parts[0].map((row, i) => row.map((_x, j) => parts.reduce((s, p) => s + p[i][j], 0) / parts.length));
  };
  const root = range(n).map(() => range(n).map(random));
  const start = times(transpose(root), root);
  const stiffness = average((g) => times(times(big[g], start), transpose(big[g])));
  const d0 = range(3).map(() => range(n).map(random));
  const dipole = average((g) => times(times(ops[g], d0), transpose(big[g])));
  const pairs = [[0, 0], [1, 1], [2, 2], [0, 1], [0, 2], [1, 2]];
  const p0 = pairs.map(() => range(n).map(random));
  const onPairs = (r: Matrix): Matrix => pairs.map(([k, l]) =>
    pairs.map(([a, b]) => (a === b ? r[k][a] * r[l][a] : r[k][a] * r[l][b] + r[k][b] * r[l][a])));
  const polar = average((g) => times(times(onPairs(ops[g]), p0), transpose(big[g])));
  return { atoms, ops, stiffness, dipole, polar };
}

/** 在质量加权的坐标里去掉整体的平移、转动，剩下的上面求特征值，同频的归成一组。 */
function spectrum(m: Molecule): Line[] {
  const n = 3 * m.atoms.length;
  const root = m.atoms.flatMap((a) => [1, 1, 1].map(() => Math.sqrt(a.mass)));
  const rigid: Matrix = [];
  for (const k of range(3)) {
    const axis = range(3).map((x) => (x === k ? 1 : 0));
    for (const v of [m.atoms.flatMap(() => axis), m.atoms.flatMap((a) => cross(axis, a.at))]) {
      const y = v.map((x, i) => x * root[i]);
      for (const u of rigid) { const c = dot(u, y); u.forEach((x, i) => { y[i] -= c * x; }); }
      const len = Math.hypot(...y);
      if (len > 1e-6) rigid.push(y.map((x) => x / len));
    }
  }
  assert(rigid.length === (isLinear(m.atoms) ? 5 : 6), '平移、转动应当是 6 维，直线分子 5 维');
  const project = range(n).map((i) => range(n).map((j) => (i === j ? 1 : 0) - rigid.reduce((s, u) => s + u[i] * u[j], 0)));
  const h = m.stiffness.map((row, i) => row.map((x, j) => x / (root[i] * root[j])));
  const { values, vectors } = symmetricEigen(times(times(project, h), project));
  const kept = range(n).filter((i) => values[i] > 1e-8);
  assert(kept.length === n - rigid.length, '振动的维数');
  const out: Line[] = [];
  for (const i of kept) {
    const x = vectors[i].map((y, k) => y / root[k]);
    const seen = (rows: Matrix): boolean => Math.hypot(...apply(rows, x)) > 1e-6;
    const last = out[out.length - 1];
    if (last && Math.abs(values[i] - last.square) < 1e-7) {
      last.fold++;
      last.infrared ||= seen(m.dipole);
      last.raman ||= seen(m.polar);
    } else out.push({ square: values[i], fold: 1, infrared: seen(m.dipole), raman: seen(m.polar) });
  }
  return out;
}

const atom = (kind: string, mass: number, x: number, y: number, z: number): Atom => ({ kind, mass, at: [x, y, z] });
const ring = (n: number, r: number, kind: string, mass: number): Atom[] =>
  range(n).map((k) => atom(kind, mass, r * Math.cos((2 * Math.PI * k) / n), r * Math.sin((2 * Math.PI * k) / n), 0));
const six = (r: number): Atom[] => [0, 1, 2].flatMap((k) => [r, -r].map((s): Atom =>
  ({ kind: 'F', mass: 19, at: [0, 1, 2].map((x) => (x === k ? s : 0)) })));

const infrared = (s: readonly Line[]): number => s.filter((l) => l.infrared).length;
const raman = (s: readonly Line[]): number => s.filter((l) => l.raman).length;
const folds = (s: readonly Line[]): string => s.map((l) => l.fold).sort().join();

// 几个常见的分子，p2 拿来逐条试
const library: Record<string, Atom[]> = {
  水: [atom('O', 16, 0, 0, 0), atom('H', 1, 0, 0.76, -0.59), atom('H', 1, 0, -0.76, -0.59)],
  二氧化碳: [atom('C', 12, 0, 0, 0), atom('O', 16, 0, 0, 1.16), atom('O', 16, 0, 0, -1.16)],
  氮气: [atom('N', 14, 0, 0, 0.55), atom('N', 14, 0, 0, -0.55)],
  一氧化碳: [atom('C', 12, 0, 0, 0), atom('O', 16, 0, 0, 1.13)],
  四氯化碳: [atom('C', 12, 0, 0, 0), ...[[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map(([x, y, z]) => atom('Cl', 35.5, x, y, z))],
  六氟化硫: [atom('S', 32, 0, 0, 0), ...six(1.56)],
  苯: [...ring(6, 1.4, 'C', 12), ...ring(6, 2.48, 'H', 1)],
  正三角形: ring(3, 1, 'X', 16),
  正方形: ring(4, 1, 'X', 16),
  正五边形: ring(5, 1, 'X', 16),
  没有对称: [atom('A', 1, 0.1, 0.2, 0.3), atom('B', 2, 1.3, -0.4, 0.2), atom('C', 3, -0.5, 1.1, 0.7), atom('D', 4, 0.4, 0.3, -1.2)],
};

// ---------------------------------------------------------------------------
// p1：N—O—N 一条直线
// ---------------------------------------------------------------------------
function p1(): number[] {
  const s = spectrum(generic([atom('O', 16, 0, 0, 0), atom('N', 14, 0, 0, 1.2), atom('N', 14, 0, 0, -1.2)]));
  assert(folds(s) === '1,1,2', 'p1：题干说三个频率，弯曲是二重的');
  const real = spectrum(generic([atom('N', 14, 0, 0, 0), atom('N', 14, 0, 0, 1.13), atom('O', 16, 0, 0, 2.32)]));
  assert(infrared(real) === 3 && raman(real) === 3, 'p1：排成 N—N—O 时三个都许');
  return [infrared(s), raman(s)];
}

// ---------------------------------------------------------------------------
// p2：五句话拿一批分子试。找得到反例的是错的；没有反例的两句另有证明，写在 notes 里。
// ---------------------------------------------------------------------------
function p2(): number[] {
  const seen = Object.values(library).map((atoms) => {
    const m = generic(atoms);
    const lines = spectrum(m);
    const centre = m.ops.some((r) => r.every((row, i) => row.every((x, j) => Math.abs(x + (i === j ? 1 : 0)) < 1e-9)));
    return { lines, centre, order: m.ops.length };
  });
  const both = (s: readonly Line[]): boolean => s.some((l) => l.infrared && l.raman);
  const holds = [
    seen.every((m) => !both(m.lines) || !m.centre),
    seen.every((m) => both(m.lines) || m.centre),
    seen.every((m) => raman(m.lines) >= 1),
    seen.every((m) => !m.lines.every((l) => l.infrared && l.raman) || m.order === 1),
    seen.every((m) => infrared(m.lines) <= raman(m.lines)),
  ];
  return holds.flatMap((ok, i) => (ok ? [i + 1] : []));
}

// ---------------------------------------------------------------------------
// p3：平面正方形，氙在正中
// ---------------------------------------------------------------------------
function p3(): number[] {
  const m = generic([atom('Xe', 131, 0, 0, 0), ...ring(4, 1.95, 'F', 19)]);
  assert(m.ops.length === 16, 'p3：16 个操作');
  const s = spectrum(m);
  const tetra = spectrum(generic([atom('Xe', 131, 0, 0, 0), ...library['四氯化碳'].slice(1)]));
  assert(infrared(tetra) === 2 && raman(tetra) === 4, 'p3：正四面体是 2 和 4，和六个数对不上');
  return [infrared(s), raman(s), s.filter((l) => !l.infrared && !l.raman).length];
}

// ---------------------------------------------------------------------------
// p4：同一个 K，只换正中那个原子的质量
// ---------------------------------------------------------------------------
function p4(): number[] {
  const heavy = generic([atom('U', 238, 0, 0, 0), ...six(2)]);
  assert(heavy.ops.length === 48, 'p4：48 个操作');
  const light: Molecule = { ...heavy, atoms: heavy.atoms.map((a) => (a.kind === 'U' ? { ...a, mass: 235 } : a)) };
  const [before, after] = [spectrum(heavy), spectrum(light)];
  assert(before.length === after.length, 'p4：换了铀，频率的个数不变');
  assert(before.reduce((s, l) => s + l.fold, 0) === 15, 'p4：题干说 15 维');
  const moved = before.filter((l) => !after.some((k) => Math.abs(k.square - l.square) < 1e-7));
  return [before.length, moved.length, moved.filter((l) => l.raman).length];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.molecular-vibrations',
  notes: {
    p1: '三个原子放在 z 轴上，绕轴每 1/12 圈一格取有限子群，随机取合对称的势能、电偶极矩、极化率，解小振动，数哪些频率推得动。同一办法算 N—N—O，三个都许。',
    p2: '拿十一个分子逐条试。B 的反例是正五边形，D 的反例是水，E 的反例是二氧化碳。A、C 没有反例，另有证明：有反演时，电偶极矩变号、极化率不变号，一组花样不能两样都推动；全体原子照比例朝外挪总是不变的花样，极化率里也总有不变的一份。',
    p3: '同一办法，平面正方形，16 个操作。正四面体得 2 和 4，和题面的六个数对不上。',
    p4: '同一个随机的 K，铀的质量由 238 换成 235，各解一遍小振动，数挪了位置的频率。',
  },
  compute() {
    return {
      p1: { type: 'tuple', value: p1() },
      p2: { type: 'choice', value: p2() },
      p3: { type: 'tuple', value: p3() },
      p4: { type: 'tuple', value: p4() },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
