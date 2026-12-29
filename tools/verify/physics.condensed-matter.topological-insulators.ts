// 独立验算 physics.condensed-matter.topological-insulators 的 p1–p4（简单题、中等题）。
// 不套讲解的「相邻两只接点之间一只电阻」：p1 把样品画在格子上，沿边界走一圈找出每条路从哪只接点到哪只接点，两个方向各放一条单行道，再数电子；
// p2 把每样东西最低的几个状态摆出来，加随机的、守时间反演的势，看最低一级劈不劈得开；p3 用尺子一格一格试（温度从低往上扫、逐个 Z 连乘四次），再和一步算出的比；p4 逐个试藏几只接点。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.topological-insulators.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, solveLinear } from './physics.newtonian-mechanics._nm.ts';

/** 答案 a 在绝对容差 abs、相对容差 rel 之内才算对。 */
const accepts = (a: number, x: number, rel: number, abs = 1e-9): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));
const KLITZING = 25.8; // 千欧，照题面

// ---------- 单行道和接点 ----------
/** 一条单行道：从哪只接点出来，走进哪只接点。 */
type Lane = readonly [string, string];
/** 一去一回的边：同一段路上两条方向相反的单行道。 */
const both = (path: readonly string[]): Lane[] => path.slice(1).flatMap((b, i): Lane[] => [[path[i]!, b], [b, path[i]!]]);

/** 源的电势是 1，漏是 0，别的接点进多少出多少。返回各接点的电势和从源流进样品的电流（以 e²/h 为单位）。 */
function solve(lanes: readonly Lane[], source: string, drain: string): { v: Map<string, number>; current: number } {
  const names = [...new Set([source, drain, ...lanes.flat()])];
  const rows = names.map((n) => {
    if (n === source || n === drain) return names.map((m) => (m === n ? 1 : 0));
    return names.map((m) => lanes.reduce((s, [from, to]) => s + (from === n && m === n ? 1 : 0) - (to === n && from === m ? 1 : 0), 0));
  });
  const x = solveLinear(rows, names.map((n) => (n === source ? 1 : 0)));
  const v = new Map(names.map((n, i) => [n, x[i]!]));
  const net = (n: string): number => lanes.reduce((s, [from, to]) => s + (from === n ? v.get(n)! : 0) - (to === n ? v.get(from)! : 0), 0);
  agree(net(source), -net(drain), '两头电流相等', 1e-9);
  return { v, current: net(source) };
}

// ---------- p1 ----------
/** 样品画在格子上：# 是材料，. 是空的，L、R 是接点。材料在右手，沿边界一步步走，返回每一段从哪只接点到哪只接点；自己绕成一圈的记作空。 */
function edges(map: readonly string[]): { open: Lane[]; closed: number } {
  const at = (r: number, c: number): string => map[r]?.[c] ?? '.';
  const next = new Map<string, string>();
  const touching = new Map<string, string>();
  const key = (r: number, c: number): string => `${r},${c}`;
  map.forEach((row, r) =>
    [...row].forEach((cell, c) => {
      if (cell !== '#') return;
      // 四条边，顺时针走，格子在右手（行号往下长）
      const sides = [
        [at(r - 1, c), key(r, c), key(r, c + 1)],
        [at(r, c + 1), key(r, c + 1), key(r + 1, c + 1)],
        [at(r + 1, c), key(r + 1, c + 1), key(r + 1, c)],
        [at(r, c - 1), key(r + 1, c), key(r, c)],
      ] as const;
      for (const [other, from, to] of sides) {
        if (other === '.') next.set(from, to);
        else if (other !== '#') for (const p of [from, to]) touching.set(p, other);
      }
    }),
  );
  const ends = new Set(next.values());
  const open: Lane[] = [];
  const used = new Set<string>();
  for (const start of next.keys()) {
    if (ends.has(start)) continue;
    let p = start;
    while (next.has(p)) {
      used.add(p);
      p = next.get(p)!;
    }
    open.push([touching.get(start)!, touching.get(p)!]);
  }
  let closed = 0;
  for (const start of next.keys()) {
    if (used.has(start)) continue;
    closed++;
    for (let p = start; !used.has(p); p = next.get(p)!) used.add(p);
  }
  return { open, closed };
}
const resistance = (map: readonly string[]): number => {
  const lanes = edges(map).open.flatMap(([a, b]) => both([a, b]));
  return KLITZING / solve(lanes, 'L', 'R').current;
};
/** 挖通 n 条缝。 */
const slit = (n: number): string[] => Array.from({ length: 2 * n + 1 }, (_, r) => (r % 2 === 0 ? 'L########R' : 'L........R'));

// ---------- p2 ----------
type Complex = readonly [number, number];
type Matrix = Complex[][];
let seed = 20260101;
const random = (): number => {
  seed = (seed * 48271) % 2147483647;
  return (seed / 2147483647) * 2 - 1;
};
/** 实对称矩阵的本征值（雅可比转动），从小到大。 */
function eigenvalues(matrix: number[][]): number[] {
  const a = matrix.map((r) => [...r]);
  const n = a.length;
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const apq = a[p]![q]!;
        off += apq * apq;
        if (Math.abs(apq) < 1e-14) continue;
        const theta = (a[q]![q]! - a[p]![p]!) / (2 * apq);
        const t = (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.hypot(theta, 1));
        const c = 1 / Math.hypot(t, 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[k]![p]!, a[k]![q]!];
          a[k]![p] = c * x - s * y;
          a[k]![q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [a[p]![k]!, a[q]![k]!];
          a[p]![k] = c * x - s * y;
          a[q]![k] = s * x + c * y;
        }
      }
    if (off < 1e-24) break;
  }
  return a.map((r, i) => r[i]!).sort((x, y) => x - y);
}
/** 倒放：第 i 个状态变成第 to[i] 个，乘 sign[i]，系数取共轭。 */
interface Reversal {
  readonly to: number[];
  readonly sign: number[];
}
/** 总角动量是 twoJ/2 的一组：|m⟩ 变成 (−1)^{j−m}|−m⟩。 */
const multiplet = (twoJ: number): Reversal => {
  const index = Array.from({ length: twoJ + 1 }, (_, i) => i); // j − m = i
  return { to: index.map((i) => twoJ - i), sign: index.map((i) => (i % 2 === 0 ? 1 : -1)) };
};
/** 只有轨道、两种绕向互换（一氧化氮里那个落单的电子绕轴转的两种转向）。 */
const swirl: Reversal = { to: [1, 0], sign: [1, 1] };
const joint = (a: Reversal, b: Reversal): Reversal => ({
  to: a.to.flatMap((x) => b.to.map((y) => x * b.to.length + y)),
  sign: a.sign.flatMap((x) => b.sign.map((y) => x * y)),
});
/** 倒放两遍，每个状态乘多少；应当全一样。 */
const twice = ({ to, sign }: Reversal): number => {
  const all = to.map((j, i) => sign[i]! * sign[j]!);
  check(all.every((x) => x === all[0]) && to.every((j, i) => to[j] === i), 'p2：倒放两遍回到自己');
  return all[0]!;
};
/** 随机的厄米矩阵，和它的倒放平均一下，就守时间反演。返回最低一级有几重。 */
function lowest(rev: Reversal): number {
  const n = rev.to.length;
  const h: Matrix = Array.from({ length: n }, () => Array.from({ length: n }, (): Complex => [0, 0]));
  for (let i = 0; i < n; i++)
    for (let j = i; j < n; j++) {
      const z: Complex = [random(), i === j ? 0 : random()];
      h[i]![j] = z;
      h[j]![i] = [z[0], -z[1]];
    }
  // Θ H Θ⁻¹ 在 (to i, to j) 处是 sign i · sign j · H(i,j) 的共轭
  const g: Matrix = h.map((row) => row.map((z): Complex => [z[0], z[1]]));
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const [a, b] = [rev.to[i]!, rev.to[j]!];
      const s = rev.sign[i]! * rev.sign[j]!;
      g[a]![b] = [g[a]![b]![0] + s * h[i]![j]![0], g[a]![b]![1] - s * h[i]![j]![1]];
    }
  // 写成两倍大的实矩阵，每个能量出现两次
  const real = Array.from({ length: 2 * n }, (_, r) =>
    Array.from({ length: 2 * n }, (__, c) => {
      const z = g[r % n]![c % n]!;
      return r < n === c < n ? z[0] : r < n ? -z[1] : z[1];
    }),
  );
  const e = eigenvalues(real);
  return e.filter((x) => x - e[0]! < 1e-7).length / 2;
}
const half = multiplet(1);
const THINGS: { name: string; electrons: number; states: Reversal }[] = [
  { name: 'A 一氧化氮：转向两种，自旋二分之一', electrons: 7 + 8, states: joint(swirl, half) },
  { name: 'B 氧分子：自旋是 1', electrons: 8 + 8, states: multiplet(2) },
  { name: 'C 两个二价铜：两个自旋二分之一', electrons: 2 * (29 - 2), states: joint(half, half) },
  { name: 'D 三价铽：总角动量 6', electrons: 65 - 3, states: multiplet(12) },
  { name: 'E 三价铈：总角动量 5/2', electrons: 58 - 3, states: multiplet(5) },
];

// ---------- p4 ----------
/** 两头 L、R，上边藏 up 只，下边藏 down 只；填 null 是这条边弄断了。 */
const hidden = (up: number | null, down: number | null): Lane[] => {
  const side = (n: number | null, tag: string): Lane[] => (n === null ? [] : both(['L', ...Array.from({ length: n }, (_, i) => `${tag}${i}`), 'R']));
  return [...side(up, 'u'), ...side(down, 'd')];
};
const twoEnd = (up: number | null, down: number | null): number => KLITZING / solve(hidden(up, down), 'L', 'R').current;

export const verification: Verification = {
  lesson: 'physics.condensed-matter.topological-insulators',
  notes: {
    p1: '样品画在格子上，沿边界走出每条路：没挖通的缝自己绕成一圈，碰不到接点；挖通 n 条得 2n+2 条路。每条路放两条方向相反的单行道，数电子得 12.9、6.45；第 12 条缝挖通才到 0.992 千欧，11 条是 1.075。',
    p2: '数电子：15、16、54、62、55。再把最低的一组状态摆出来，加 40 组随机的、守时间反演的势：A、E 的最低一级每次都是两重，B、C、D 每次都是单独一个。',
    p3: '同一把尺子（热能不超过能隙的十分之一）：2.4 开的一条给 0.24，合题面；量到的给 0.04896 开。两个估计差 4.90 倍和 42.2 倍。四次方：硅 1.25、锗 34、锡 204、铅 1472 meV，300 开的门槛 258.6 meV，锡只有 7.9 倍，轻的里头一个够的是铅。铋 83 号给 1.545 电子伏，是量到的 0.8 的 1.93 倍。',
    p4: '上下各藏 0 到 60 只逐个试，四舍五入到 36.9 的只有 1 和 4 只，一共 5 只（10/7 份）。断一条，剩下的是 2 段 51.6 或 5 段 129。（3）沿边 N 段、各走一半电流，读数是 N/2，N=20/3，每段 3.0 微米。',
  },
  compute() {
    // ---------- p1 ----------
    const plain = ['L########R', 'L########R', 'L########R'];
    const hole = ['L########R', 'L##....##R', 'L########R'];
    const ring = edges(hole);
    check(edges(plain).open.length === 2 && ring.open.length === 2 && ring.closed === 1 && edges(slit(1)).open.length === 4, 'p1：数边');
    agree(resistance(plain), KLITZING / 2, 'p1：没有缝时合题面', 1e-12);
    const cuts = Array.from({ length: 40 }, (_, n) => n).find((n) => resistance(slit(n)) < 1)!;
    const p1 = [resistance(hole), resistance(slit(1)), cuts];
    check(resistance(slit(cuts - 1)) > 1, `p1：${cuts - 1} 条缝还不够`);

    // ---------- p2 ----------
    const flags = THINGS.map(({ name, electrons, states }) => {
      check(twice(states) === (electrons % 2 === 0 ? 1 : -1), `p2：${name} 倒放两遍的正负号和电子的奇偶合得上`);
      const found = new Set(Array.from({ length: 40 }, () => lowest(states)));
      check(found.size === 1, `p2：${name} 最低一级 ${[...found]}`);
      return found.has(2);
    });

    // ---------- p3 ----------
    const kB = 8.62e-5;
    const gap = 42.2e-6;
    const kelvin = gap / kB;
    const ratio = (a: number, b: number): number => Math.max(a / b, b / a);
    const misses = [ratio(2.4, kelvin), ratio(1e-6, gap)];
    const family = [6, 14, 32, 50, 82];
    const enough = family.filter((z) => gap * (z / 6) ** 4 >= 10 * kB * 300);
    // 尺子：最高能用到几开。一边直接除，一边从低往上扫，扫到热能超过十分之一为止
    const warmest = (g: number): number => {
      let step = 0;
      while (10 * kB * (step + 1) * 1e-6 <= g) step++;
      return step * 1e-6;
    };
    agree(warmest(2.4 * kB), 0.24, 'p3：凯恩和梅莱的 0.24 开', 1e-4);
    agree(warmest(gap), kelvin / 10, 'p3：尺子', 1e-4);
    // 四次方：从 6 号起一号一号往上乘 (Z+1)⁴/Z⁴
    let climbed = gap;
    for (let z = 6; z < 83; z++) climbed *= ((z + 1) / z) ** 4;
    const p3 = [kelvin / 10, Math.min(...misses), enough[0]!, gap * (83 / 6) ** 4];
    agree(climbed, p3[3]!, 'p3：铋', 1e-9);

    // ---------- p4 ----------
    const fits: [number, number][] = [];
    for (let up = 0; up <= 60; up++) for (let down = up; down <= 60; down++) if (Math.abs(twoEnd(up, down) - 36.9) <= 0.05 + 1e-9) fits.push([up, down]);
    check(fits.length === 1, `p4：合得上的摆法 ${JSON.stringify(fits)}`);
    const [up, down] = fits[0]!;
    const broken = [twoEnd(up, null), twoEnd(null, down)].sort((x, y) => x - y);
    // 沿边 N 段，电流两边平分：读数和 N 成正比
    const along = (n: number): number => {
      const names = ['L', ...Array.from({ length: n + 1 }, (_, i) => `x${i}`), 'R'];
      const mirror = names.map((x) => (x.startsWith('x') ? `y${x}` : x));
      const { v, current } = solve([...both(names), ...both(mirror)], 'L', 'R');
      return (v.get('x0')! - v.get(`x${n}`)!) / current;
    };
    [1, 5, 6, 7, 12].forEach((n) => agree(along(n), n / 2, 'p4：读数和段数成正比', 1e-9));
    const segments = 1 / 0.3 / along(1);
    const p4 = [up + down, ...broken, 20 / segments];

    // 照题面的位数填，判对；常见的错法判错
    const TOL = 6e-3;
    check([12.9, 6.45, 12].every((x, i) => accepts(p1[i]!, x, TOL)) && ![11, 13].some((x) => accepts(p1[2]!, x, TOL)), 'p1：判题');
    check([0.049, 4.9, 82, 1.5].every((x, i) => accepts(p3[i]!, x, 3e-2)) && !accepts(p3[0]!, 0.49, 3e-2) && !accepts(p3[1]!, 42, 3e-2) && !accepts(p3[2]!, 50, 3e-2) && !accepts(p3[3]!, 0.8, 3e-2), 'p3：判题');
    check([5, 51.6, 129, 3.0].every((x, i) => accepts(p4[i]!, x, TOL)) && ![7, 4].some((x) => accepts(p4[0]!, x, TOL)) && ![6, 1.5, 3.3].some((x) => accepts(p4[3]!, x, TOL)), 'p4：判题');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: chosen(flags) },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
