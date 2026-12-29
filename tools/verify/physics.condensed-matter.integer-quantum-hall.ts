// 独立验算 physics.condensed-matter.integer-quantum-hall 的 p1–p4（简单题、中等题）。
// 不套讲解的「接点规则」结论：把每一圈边写成「谁发出、谁收下」的单向通道，连同导线、焊点一起列电流守恒的方程组，数值解出每个接点的电位。
// 第 3 题另外让每个接点像一只小电容，从零充电，一步步放到不再变，不解方程组；剖成两条再用一整片有电导率张量的网格算一遍，不用「边」这个想法。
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

/** 同一张电路，不解方程组：每个接点当作一只小电容，按流进流出的电流一步步充电，直到不再变。 */
function relaxed(circuit: Circuit, source: string, drain: string, backwards = false): (name: string) => number {
  const v = new Map<string, number>([[source, 0], [drain, 0]]);
  const at = (name: string): number => v.get(name) ?? 0;
  for (let step = 0; step < 40000; step++) {
    const flow = new Map<string, number>([[source, 1]]);
    const put = (name: string, x: number): void => void flow.set(name, (flow.get(name) ?? 0) + x);
    for (const { stops, channels } of circuit.loops) {
      const order = backwards ? [...stops].reverse() : stops;
      order.forEach((name, i) => put(name, channels * (at(order[(i + order.length - 1) % order.length]!) - at(name))));
    }
    for (const [a, b, r] of circuit.wires ?? []) {
      put(a, (at(b) - at(a)) / r);
      put(b, (at(a) - at(b)) / r);
    }
    for (const [name, x] of flow) if (name !== drain) v.set(name, at(name) + 0.005 * x);
  }
  return at;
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
    p1: '（1）电子数除以每一级的个数，4.021，最近的整数 4。（2）平台的电阻乘 4 再乘 2/(μ₀c)，137.0353。忘了乘 4 得 34.26，判错。（3）从 4 级起一点点加大误差，看四舍五入何时翻到 5 或 3，都是 12.5%；填 25（错一整级）判错。题里的个数自己加一成、减一成，数出 4.42、3.62，也认成 4，所以题干末句两种读法结论一样。',
    p2: '因子直接用指数算，再用二分法找因子等于十亿分之一的磁场，空档取题面的 2824、902 开，随磁场的变法由 v√(2eħB) 和 ħeB/m 算，这两个数也从基本常数核过。0.90、22、870、620。漏掉指数里的 2，或把石墨烯也当成正比于 B，都判错。440 特附近两者打平。',
    p3: '每一圈边写成单向通道，连同焊点、串的电阻列方程组解出；另让各接点从零充电，放到稳定，结果相同。A 减半，C 是 0，B、D、E 不变。电子倒着绕时 A、B、D、E 的结论不变，C 改成不变，所以题面写明了磁场朝着我们；C 若改焊到下面的小接点上，则不变，和解答一致。解答说的洞也不变。A 和洞另用网格（不提「边」）算过。所以 B、D、E。',
    p4: '两片六个接点和两根导线一起列方程组，电流从 1 进、6 出。只接一根 38.7（百万分之）；两根都接 0.0015（也是百万分之）。猜「减半」是 19.4，差得很远。两片的电子都倒着走，总电阻一样，所以不怕读者把绕向看反。解答里第三根的 6×10⁻¹⁴ 也由八个接点算出。',
  },
  compute() {
    // ---------- p1 ----------
    const [e_, c, mu0] = [4.136e-15, 299792458, 4 * Math.PI * 1e-7];
    const filling = (1.75e12 * 1e4) / (18 / e_);
    const plateau = Math.round(filling);
    check(Math.abs(filling / 4 - 1) < 0.125 && plateau === 4, `p1（1）：填充 ${filling.toFixed(3)}`);
    const inverseAlpha = (2 / (mu0 * c)) * plateau * 6453.17;
    check(Math.abs(inverseAlpha - 137.0353) < 5e-5, `p1（2）：${inverseAlpha}`);

    // （3）真的是 plateau 级，误差一点点加大，直到四舍五入认错
    const flips = [1, -1].map((sign) => bisectN((x) => (Math.round(plateau * (1 + (sign * x) / 100)) === plateau ? -1 : 1), 0, 50, 60));
    agree(flips[0]!, flips[1]!, 'p1（3）：数多、数少，错到同样多才认错', 1e-9);
    // 题干末句：和真的（4 级）差一成，或者和题里的个数差一成，号码都不变
    check([plateau, filling].every((x) => [0.9, 1.1].every((k) => Math.round(k * x) === plateau)), 'p1：差一成，号码不变');
    check(!accepts(flips[0]!, 25, 0.0002, 1e-6), 'p1（3）：错一整级不算');

    // ---------- p2 ----------
    const [hbar, e, kB] = [1.054571817e-34, 1.602176634e-19, 1.380649e-23];
    const derived = [(B: number) => (1.0e6 * Math.sqrt(2 * e * hbar * B)) / kB, (B: number) => (hbar * e * B) / (0.067 * 9.1093837e-31) / kB];
    agree(derived[0]!(45), 2824, 'p2：题面的 2824 开', 1e-3);
    agree(derived[1]!(45), 902, 'p2：题面的 902 开', 1e-3);
    // 答案照题面的 2824、902 开算，随磁场怎样变取自上面两个式子
    const gaps = derived.map((gap, i) => (B: number) => ([2824, 902][i]! * gap(B)) / gap(45));
    const leak = (gap: number, T: number): number => Math.exp(-gap / (2 * T));
    const atRoom = gaps.map((gap) => 100 * leak(gap(45), 300));
    const needed = gaps.map((gap) => bisectN((B) => Math.log(1e-9 / leak(gap(B), 300)), 1, 5000, 100));
    const tie = bisectN((B) => gaps[1]!(B) - gaps[0]!(B), 45, 5000, 100);
    check(Math.abs(tie - 440) < 5, `p2：打平在 ${tie}`);
    const race = [...atRoom, ...needed];
    check([0.9, 22, 870, 620].every((x, i) => accepts(race[i]!, x, 1e-9, 1.2e-2)), `p2：照两位有效数字填，${race.join('、')}`);
    check(!accepts(race[2]!, 45 * (12434 / 2824), 1e-9, 1.2e-2) && !accepts(race[3]!, race[3]! / 2, 1e-9, 1.2e-2), 'p2：常见错法判错');

    // ---------- p3 ----------
    type Setup = readonly [Circuit, string?, string?];
    const strip = (stops: readonly string[], channels = 2): Circuit => ({ loops: [{ stops, channels }] });
    const good: Setup = [strip(['L', 'T', 'R', 'B'])];
    const setups: Setup[] = [
      [{ loops: [{ stops: ['L', 'T', 'R'], channels: 2 }, { stops: ['L', 'R', 'B'], channels: 2 }] }],
      [strip(['L', 'T', 'far', 'R', 'B', 'old'])], // 下面的小接点挪到右边，原处留一个不通电的探针，两处应当一样
      [strip(['L', 'T', 'B']), 'L', 'T'],
      [strip(['L', 'T', 'X', 'R', 'X', 'B'])],
      [{ loops: [{ stops: ['L', 'T', 'R', 'B'], channels: 2 }], wires: [['+', 'L', 0.02], ['-', 'R', 0.03]] }, '+', '-'],
    ];
    const hall = ([circuit, source = 'L', drain = 'R']: Setup, method: typeof voltages, backwards = false): number => {
      const v = method(circuit, source, drain, backwards);
      return Math.abs(v('T') - v('B'));
    };
    agree(hall(good, voltages), 0.5, 'p3：好的长条', 1e-12);
    const solved = setups.map((s) => hall(s, voltages) / 0.5);
    const settled = setups.map((s) => hall(s, relaxed) / 0.5);
    solved.forEach((x, i) => check(Math.abs(x - settled[i]!) < 1e-6, `p3 ${'ABCDE'[i]}：方程组 ${x}，充电 ${settled[i]}`));
    check(Math.abs(solved[0]! - 0.5) < 1e-9 && Math.abs(solved[2]!) < 1e-9, 'p3：A 减半，C 是 0');
    const keeps = solved.map((x) => Math.abs(x - 1) < 1e-6);
    const turnedOver = setups.map((s) => Math.abs(hall(s, voltages, true) / 0.5 - 1) < 1e-6);
    check(keeps.every((k, i) => i === 2 || k === turnedOver[i]) && turnedOver[2]!, 'p3：绕向反过来，只有 C 换结论');
    agree(hall([strip(['L', 'T', 'B']), 'L', 'B'], voltages), 0.5, 'p3 解答：改焊到下面的小接点上，不变', 1e-12);
    // 不提「边」的一整片：好的、挖洞的、剖到头的（剖开一条很细的缝）
    const [nx, ny, sxx] = [120, 30, 0.2]; // 长条够长、纵向电导不取得太小，网格才稳
    const whole = sheetHall(nx, ny, sxx, () => false);
    const holed = sheetHall(nx, ny, sxx, (x, y) => Math.abs(x - 0.5) < 0.15 && Math.abs(y - 0.5) < 0.3);
    const slit = sheetHall(nx, ny, sxx, (_x, y) => Math.abs(y - 0.5) < 0.6 / ny);
    const ideal = 1 / (1 + sxx ** 2); // 长条中段的霍尔电阻率
    check(
      Math.abs(whole / ideal - 1) < 0.01 && Math.abs(holed / ideal - 1) < 0.01 && Math.abs(slit / ideal - 0.5) < 0.005,
      `p3：网格 ${[whole, holed, slit].map((x) => (x / ideal).toFixed(4)).join('、')}`,
    );

    // ---------- p4 ----------
    // 差只有十亿分之一，浮点数相减不够准：电导都乘成整数，用克拉默法则、整数行列式算
    const [channel, copper] = [10n, 129064n]; // 1/R 和 1/r，R = 12906.4 r
    const total = (wires: number, joined: number, backwards = false): bigint[] => {
      // 每片一个进出口、joined 个中间接点；甲片依次是 0、1…joined，乙片依次是 joined+1…、末一个是电流流出的
      const n = 2 * joined + 2;
      const row = Array.from({ length: joined }, (_, i) => i + 1);
      const chips = [[0, ...row], [...row.map((i) => i + joined), n - 1]];
      const g = Array.from({ length: n }, () => new Array<bigint>(n).fill(0n));
      const add = (row: number, col: number, v: bigint): void => void (g[row]![col]! += v);
      for (const chip of chips) {
        const order = backwards ? [...chip].reverse() : chip;
        order.forEach((from, i) => {
          const to = order[(i + 1) % order.length]!;
          add(to, to, channel);
          add(to, from, -channel);
        });
      }
      for (const [a, b] of row.slice(0, wires).map((i) => [i, i + joined] as const)) {
        add(a, a, copper);
        add(b, b, copper);
        add(a, b, -copper);
        add(b, a, -copper);
      }
      // 末一个接点取作零，单位电流进头一个：V₁ 是两个行列式的比
      const minor = (from: number): bigint[][] => g.slice(from, n - 1).map((line) => line.slice(from, n - 1));
      return [determinant(minor(1)), determinant(minor(0))];
    };
    /** 总电阻比 2R 多出的份额：V₁/(2R) − 1，先在整数里相减。 */
    const excess = (wires: number, joined = 2, backwards = false): number => {
      const [top, bottom] = total(wires, joined, backwards);
      return Number(top! * channel - 2n * bottom!) / Number(2n * bottom!);
    };
    const one = 1e6 * excess(1);
    const two = 1e6 * excess(2);
    const turned = 1e6 * excess(2, 2, true);
    agree(excess(3, 3), 5.81e-14, 'p4 解答：第三根', 1e-2);
    agree(turned, two, 'p4：磁场反过来，两头之间的电阻不变', 1e-9);
    check(accepts(one, 38.7, 0.05) && accepts(two, 0.0015, 1e-9, 1e-2) && !accepts(one, 77.5, 0.05) && !accepts(two, one / 2, 1e-9, 1e-2) && !accepts(two, 1.5, 1e-9, 1e-2), `p4：${one}、${two}`);

    return {
      p1: { type: 'tuple', value: [plateau, inverseAlpha, flips[0]!] },
      p2: { type: 'tuple', value: race },
      p3: { type: 'choice', value: chosen(keeps) },
      p4: { type: 'tuple', value: [one, two] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
