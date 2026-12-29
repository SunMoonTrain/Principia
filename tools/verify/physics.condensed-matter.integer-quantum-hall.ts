// 独立验算 physics.condensed-matter.integer-quantum-hall 的 p1–p4（简单题、中等题）。
// 不套讲解的「接点规则」结论：把每一圈边写成「谁发出、谁收下」的单向通道，连同导线、焊点一起列电流守恒的方程组，数值解出每个接点的电位。
// 电子往哪边绕，正反两种都算一遍；大洞、剖成两条另用一整片有电导率张量的网格解一遍，不用「边」这个想法。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.integer-quantum-hall.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 答案 a 在绝对容差 abs、相对容差 rel 之内才算对。 */
const accepts = (a: number, x: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

/** 列主元消去法。 */
function solve(matrix: readonly (readonly number[])[], right: readonly number[]): number[] {
  const n = right.length;
  const a = matrix.map((row, i) => [...row, right[i]!]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(a[r]![c]!) > Math.abs(a[p]![c]!)) p = r;
    [a[c], a[p]] = [a[p]!, a[c]!];
    for (let r = c + 1; r < n; r++) {
      const f = a[r]![c]! / a[c]![c]!;
      if (f !== 0) for (let k = c; k <= n; k++) a[r]![k]! -= f * a[c]![k]!;
    }
  }
  const x = new Array<number>(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = a[r]![n]!;
    for (let k = r + 1; k < n; k++) s -= a[r]![k]! * x[k]!;
    x[r] = s / a[r]![r]!;
  }
  return x;
}

interface Circuit {
  /** 每一圈边：电子依次走过的接点，和这一圈有几条通道。 */
  readonly loops: readonly { readonly stops: readonly string[]; readonly channels: number }[];
  /** 普通导线：两头和电阻（以 h/e² 为单位）。 */
  readonly wires?: readonly (readonly [string, string, number])[];
}

/**
 * 电子数守恒：接点发出的通道带着自己的电位，收下的带着上一站的电位。
 * 单位电流从 source 流进、从 drain 流出，返回各接点的电位（drain 为 0，电阻以 h/e² 为单位）。
 */
function voltages(circuit: Circuit, source: string, drain: string, backwards = false): (name: string) => number {
  const names = [...new Set([...circuit.loops.flatMap((l) => l.stops), ...(circuit.wires ?? []).flatMap(([a, b]) => [a, b])])];
  const at = (name: string): number => names.indexOf(name);
  const g = names.map(() => names.map(() => 0));
  for (const { stops, channels } of circuit.loops) {
    const order = backwards ? [...stops].reverse() : stops;
    order.forEach((from, i) => {
      const to = order[(i + 1) % order.length]!;
      // 这一段边把 from 的电位带到 to：to 收下的，要由它自己发出同样多的通道来抵
      g[at(to)]![at(to)]! += channels;
      g[at(to)]![at(from)]! -= channels;
    });
  }
  for (const [a, b, r] of circuit.wires ?? []) {
    g[at(a)]![at(a)]! += 1 / r;
    g[at(b)]![at(b)]! += 1 / r;
    g[at(a)]![at(b)]! -= 1 / r;
    g[at(b)]![at(a)]! -= 1 / r;
  }
  const rows = g.map((row, i) => (i === at(drain) ? row.map((_, j) => (j === i ? 1 : 0)) : row));
  const v = solve(rows, names.map((name) => (name === source ? 1 : 0)));
  return (name) => v[at(name)]!;
}

/**
 * 不提「边」：一整片 nx×ny 的格子，电流 = 电导率张量 × 电场，纵向电导很小，霍尔电导为 1。
 * 每个三角形里电位是线性的（有限元），洞是挖掉的格子。左右两列各是一个等电位的大接点。
 * 返回两个小接点（上下边的正中）之间的电压除以总电流。
 */
function sheetHall(nx: number, ny: number, sxx: number, removed: (x: number, y: number) => boolean): number {
  const id = (i: number, j: number): number => i * (ny + 1) + j;
  const n = (nx + 1) * (ny + 1);
  const band = ny + 3;
  const rows: Map<number, number>[] = Array.from({ length: n }, () => new Map<number, number>());
  const add = (r: number, c: number, v: number): void => void rows[r]!.set(c, (rows[r]!.get(c) ?? 0) + v);
  const sigma = [[sxx, 1], [-1, sxx]] as const;
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < ny; j++) {
      if (removed((i + 0.5) / nx, (j + 0.5) / ny)) continue;
      const triangles = [
        { nodes: [id(i, j), id(i + 1, j), id(i + 1, j + 1)], grad: [[-1, 0], [1, -1], [0, 1]] },
        { nodes: [id(i, j), id(i + 1, j + 1), id(i, j + 1)], grad: [[0, -1], [1, 0], [-1, 1]] },
      ] as const;
      for (const { nodes, grad } of triangles)
        nodes.forEach((r, a) =>
          nodes.forEach((c, b) => {
            const [p, q] = [grad[a]!, grad[b]!];
            add(r, c, 0.5 * (p[0]! * (sigma[0][0] * q[0]! + sigma[0][1] * q[1]!) + p[1]! * (sigma[1][0] * q[0]! + sigma[1][1] * q[1]!)));
          }),
        );
    }
  const original = rows.map((r) => new Map(r));
  const right = new Array<number>(n).fill(0);
  for (let j = 0; j <= ny; j++) {
    rows[id(0, j)] = new Map([[id(0, j), 1]]);
    rows[id(nx, j)] = new Map([[id(nx, j), 1]]);
    right[id(0, j)] = 1;
  }
  rows.forEach((r, k) => {
    if (r.size === 0 || [...r.values()].every((v) => v === 0)) rows[k] = new Map([[k, 1]]); // 挖掉的格点
  });
  // 带状矩阵，列主元
  const width = 3 * band + 1;
  const a = rows.map((r, k) => {
    const line = new Array<number>(width + 1).fill(0); // 第 c 列存在 c - k + band
    for (const [c, v] of r) line[c - k + band] = v;
    return line;
  });
  const first = rows.map((_, k) => k - band); // 每一行第一格对应的列
  const get = (r: number, c: number): number => (c < first[r]! ? 0 : (a[r]![c - first[r]!] ?? 0));
  for (let c = 0; c < n; c++) {
    let p = c;
    const last = Math.min(n - 1, c + band);
    for (let r = c + 1; r <= last; r++) if (Math.abs(get(r, c)) > Math.abs(get(p, c))) p = r;
    if (p !== c) {
      [a[c], a[p]] = [a[p]!, a[c]!];
      [first[c], first[p]] = [first[p]!, first[c]!];
      [right[c], right[p]] = [right[p]!, right[c]!];
    }
    for (let r = c + 1; r <= last; r++) {
      const f = get(r, c) / get(c, c);
      if (f === 0) continue;
      for (let k = c; k <= Math.min(n - 1, c + 2 * band); k++) a[r]![k - first[r]!] = get(r, k) - f * get(c, k);
      right[r]! -= f * right[c]!;
    }
  }
  const v = new Array<number>(n).fill(0);
  for (let r = n - 1; r >= 0; r--) {
    let s = right[r]!;
    for (let k = r + 1; k <= Math.min(n - 1, r + 2 * band); k++) s -= get(r, k) * v[k]!;
    v[r] = s / get(r, r);
  }
  let current = 0;
  for (let j = 0; j <= ny; j++) for (const [c, g] of original[id(0, j)]!) current += g * v[c]!;
  return Math.abs((v[id(nx / 2, ny)]! - v[id(nx / 2, 0)]!) / current);
}

/** 整数矩阵的行列式（巴雷斯消去，每一步都整除）。 */
function determinant(matrix: readonly (readonly bigint[])[]): bigint {
  const a = matrix.map((row) => [...row]);
  let previous = 1n;
  let sign = 1n;
  for (let k = 0; k < a.length - 1; k++) {
    const p = a.findIndex((row, i) => i >= k && row[k] !== 0n);
    if (p < 0) return 0n;
    if (p !== k) {
      [a[k], a[p]] = [a[p]!, a[k]!];
      sign = -sign;
    }
    for (let i = k + 1; i < a.length; i++)
      for (let j = k + 1; j < a.length; j++) a[i]![j] = (a[i]![j]! * a[k]![k]! - a[i]![k]! * a[k]![j]!) / previous;
    previous = a[k]![k]!;
  }
  return sign * a[a.length - 1]![a.length - 1]!;
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.integer-quantum-hall',
  notes: {
    p1: '（1）电子数除以每一级的个数，4.136，最近的整数 4；密度错上下 5% 仍是 4。（2）平台的电阻乘 4 再乘 2/(μ₀c)，137.0353。忘了乘 4 得 34.26，判错。',
    p2: '每一圈边写成单向通道，连同焊点、串的电阻列方程组解出；电子正着绕、倒着绕各算一遍，结论一样。A 剖开以后两条并联，霍尔电压减半；C 减半；B、D、E 不变。另取一片有霍尔电导、纵向电导很小的网格（不提「边」），挖大洞不变，剖到头减半。所以 B、D、E。',
    p3: '两边都写出真正的因子，用二分法找相等的温度：96 开，68 开。拿 902/3 当答案（301），或漏掉指数里的 2（第二问得 136 开），都判错。',
    p4: '两片六个接点和两根导线一起列方程组，电流从 1 进、6 出。只接一根 38.7（百万分之）；两根都接 1.5（十亿分之）。猜「减半」是 19.4 个百万分之一，差得很远。两片的电子都倒着走，总电阻一样，所以不怕读者把绕向看反。',
  },
  compute() {
    // ---------- p1 ----------
    const [e_, c, mu0] = [4.136e-15, 299792458, 4 * Math.PI * 1e-7];
    const filling = (1.8e12 * 1e4) / (18 / e_);
    const plateau = Math.round(filling);
    check([0.95, 1.05].every((k) => Math.round(filling * k) === plateau), `p1（1）：填充 ${filling.toFixed(3)}`);
    const inverseAlpha = (2 / (mu0 * c)) * plateau * 6453.17;
    check(Math.abs(inverseAlpha - 137.0353) < 5e-5, `p1（2）：${inverseAlpha}`);

    // ---------- p2 ----------
    const keeps = [false, true].map((backwards) => {
      const hall = (circuit: Circuit, source = 'L', drain = 'R'): number => {
        const v = voltages(circuit, source, drain, backwards);
        return Math.abs(v('T') - v('B'));
      };
      const good = hall({ loops: [{ stops: ['L', 'B', 'R', 'T'], channels: 2 }] });
      agree(good, 0.5, 'p2：好的长条', 1e-12);
      const options = [
        hall({ loops: [{ stops: ['L', 'R', 'T'], channels: 2 }, { stops: ['L', 'B', 'R'], channels: 2 }] }),
        hall({ loops: [{ stops: ['L', 'B', 'R', 'T'], channels: 2 }, { stops: ['H'], channels: 2 }], wires: [['H', 'R', 1e9]] }), // 洞边上放一个不通电的探针
        hall({ loops: [{ stops: ['L', 'B', 'R', 'T'], channels: 4 }] }),
        hall({ loops: [{ stops: ['L', 'B', 'X', 'R', 'X', 'T'], channels: 2 }] }),
        hall({ loops: [{ stops: ['L', 'B', 'R', 'T'], channels: 2 }], wires: [['+', 'L', 0.02], ['-', 'R', 0.03]] }, '+', '-'),
      ];
      agree(options[0]!, 0.25, 'p2 A：减半', 1e-12);
      return options.map((x) => Math.abs(x / good - 1) < 1e-6);
    });
    check(keeps[0]!.every((k, i) => k === keeps[1]![i]), 'p2：电子往哪边绕，结论一样');
    // 不提「边」的一整片：好的、挖洞的、剖到头的（剖开一条很细的缝）
    const [nx, ny, sxx] = [120, 30, 0.2]; // 长条够长、纵向电导不取得太小，网格才稳
    const whole = sheetHall(nx, ny, sxx, () => false);
    const holed = sheetHall(nx, ny, sxx, (x, y) => Math.abs(x - 0.5) < 0.15 && Math.abs(y - 0.5) < 0.3);
    const slit = sheetHall(nx, ny, sxx, (_x, y) => Math.abs(y - 0.5) < 0.6 / ny);
    const ideal = 1 / (1 + sxx ** 2); // 长条中段的霍尔电阻率
    check(
      Math.abs(whole / ideal - 1) < 0.01 && Math.abs(holed / ideal - 1) < 0.01 && Math.abs(slit / ideal - 0.5) < 0.005,
      `p2：网格 ${[whole, holed, slit].map((x) => (x / ideal).toFixed(4)).join('、')}`,
    );

    // ---------- p3 ----------
    const [hbar, e, kB, B] = [1.055e-34, 1.602e-19, 1.381e-23, 45];
    const graphene = 1.0e6 * Math.sqrt(2 * e * hbar * B);
    const arsenide = 902 * kB;
    agree((hbar * e * B) / (0.067 * 9.109e-31), arsenide, 'p3：题面的 902 开', 1e-3);
    const leak = (gap: number, T: number): number => Math.exp(-gap / (2 * kB * T));
    const cold = bisectN((T) => Math.log(leak(arsenide, T) / leak(graphene, 300)), 1, 1000, 100);
    const standard = bisectN((T) => Math.log(leak(graphene, T) / 1e-9), 1, 1000, 100);
    check(accepts(cold, 96, 0.5) && accepts(standard, 68, 0.5) && !accepts(cold, 301, 0.5) && !accepts(standard, 136, 0.5), 'p3：照两位有效数字填');

    // ---------- p4 ----------
    // 差只有十亿分之一，浮点数相减不够准：电导都乘成整数，用克拉默法则、整数行列式算
    const chips = [['1', '2', '3'], ['4', '5', '6']];
    const [channel, copper] = [10n, 129064n]; // 1/R 和 1/r，R = 12906.4 r
    const total = (wires: readonly (readonly [string, string])[], backwards = false): bigint[] => {
      const at = (name: string): number => Number(name) - 1;
      const g = Array.from({ length: 6 }, () => new Array<bigint>(6).fill(0n));
      const add = (row: number, col: number, v: bigint): void => void (g[row]![col]! += v);
      for (const chip of chips) {
        const order = backwards ? [...chip].reverse() : chip;
        order.forEach((from, i) => {
          const to = at(order[(i + 1) % 3]!);
          add(to, to, channel);
          add(to, at(from), -channel);
        });
      }
      for (const [a, b] of wires.map(([p, q]) => [at(p), at(q)] as const)) {
        add(a, a, copper);
        add(b, b, copper);
        add(a, b, -copper);
        add(b, a, -copper);
      }
      // 接点 6 取作零，单位电流进接点 1：V₁ 是两个行列式的比
      const minor = (from: number): bigint[][] => g.slice(from, 5).map((row) => row.slice(from, 5));
      return [determinant(minor(1)), determinant(minor(0))];
    };
    /** 总电阻比 2R 多出的份额：V₁/(2R) − 1，先在整数里相减。 */
    const excess = (wires: readonly (readonly [string, string])[], backwards = false): number => {
      const [top, bottom] = total(wires, backwards);
      return Number(top! * channel - 2n * bottom!) / Number(2n * bottom!);
    };
    const one = 1e6 * excess([['2', '4']]);
    const two = 1e9 * excess([['2', '4'], ['3', '5']]);
    const turned = 1e6 * excess([['2', '4'], ['3', '5']], true);
    agree(turned * 1e3, two, 'p4：磁场反过来，两头之间的电阻不变', 1e-9);
    check(accepts(one, 38.7, 0.05) && accepts(two, 1.5, 0.05) && !accepts(one, 77.5, 0.05) && !accepts(two, 19000, 0.05), `p4：${one}、${two}`);

    return {
      p1: { type: 'tuple', value: [plateau, inverseAlpha] },
      p2: { type: 'choice', value: chosen(keeps[0]!) },
      p3: { type: 'tuple', value: [cold, standard] },
      p4: { type: 'tuple', value: [one, two] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
