// 独立验算 physics.condensed-matter.chern-insulators 的 p1–p4（简单题、中等题）。
// 不套讲解的「整数大的在右手」：p1 直接解电阻率的方程组求电流；p2 造一条真的格子长条，数每条缝上的状态往哪边走；
// p3 把五种晶体的原子和磁矩摆出来，逐个动作去试，再造一个 B 的模型数出陈数；p4 让电子一个个沿边走，在缝里混匀，由到达各接点的份额解电势。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.chern-insulators.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 答案 a 在绝对容差 abs、相对容差 rel 之内才算对。 */
const accepts = (a: number, x: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));
const TAU = 2 * Math.PI;
type Complex = readonly [number, number];
type Point = readonly [number, number];

// ---------- p1 ----------
/** 解 E = ρJ：电场只沿 x，求沿 x、y 的电流。以 h/e²、e²/h 为单位。 */
function currents(rxx: number, ryx: number): Point {
  // E_x = rxx Jx − ryx Jy = 1，E_y = ryx Jx + rxx Jy = 0；高斯消去
  const f = ryx / rxx;
  const jy = -f / (rxx + f * ryx);
  return [(1 + ryx * jy) / rxx, jy];
}
/** 反过来：J = σE，电流只沿 x，求沿 x、y 的电场，也就是 ρxx 和 ρyx 的大小。 */
function fields(sxx: number, sxy: number): Point {
  // Jx = sxx Ex + sxy Ey = 1，Jy = −sxy Ex + sxx Ey = 0；高斯消去
  const f = -sxy / sxx;
  const ey = -f / (sxx - f * sxy);
  return [(1 - sxy * ey) / sxx, ey];
}

// ---------- p2 ----------
/** 实对称矩阵的本征值、本征矢（雅可比转动）。 */
function eigen(matrix: number[][]): { value: number; vector: number[] }[] {
  const n = matrix.length;
  const a = matrix.map((r) => [...r]);
  const v: number[][] = a.map((_, i) => a.map((__, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 40; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        const apq = a[p]![q]!;
        off += apq * apq;
        if (Math.abs(apq) < 1e-13) continue;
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
        for (let k = 0; k < n; k++) {
          const [x, y] = [v[k]![p]!, v[k]![q]!];
          v[k]![p] = c * x - s * y;
          v[k]![q] = s * x + c * y;
        }
      }
    if (off < 1e-18) break;
  }
  return a.map((r, i) => ({ value: r[i]!, vector: v.map((row) => row[i]!) }));
}

interface Region {
  /** 实心点升、空心点降多少，以及第二近的跳动的虚部（逆时针跳为正），都以 t 为单位。 */
  readonly stagger: number;
  readonly twist: number;
}

const [A1, A2]: Point[] = [[1, 0], [0.5, Math.sqrt(3) / 2]];
/** 同一格里的空心点，在实心点的左下方。 */
const HOME: Point = [-0.5, -0.5 / Math.sqrt(3)];
/** 实心点的三个邻居（空心点）。 */
const BONDS: Point[] = [0, 1, 2].map((i) => [Math.cos((90 + 120 * i) * (Math.PI / 180)) / Math.sqrt(3), Math.sin((90 + 120 * i) * (Math.PI / 180)) / Math.sqrt(3)]);
const NEXT: Point[] = [0, 1, 2, 3, 4, 5].map((i) => [Math.cos((i * Math.PI) / 3), Math.sin((i * Math.PI) / 3)]);
/** 跳到第二近的，中间经过哪个邻居：两段折线往左拐是逆时针。solid 说起点是不是实心点。 */
function turn(d: Point, solid: boolean): number {
  for (const b of BONDS) {
    const first: Point = solid ? b : [-b[0], -b[1]];
    const second: Point = [d[0] - first[0], d[1] - first[1]];
    if (Math.abs(Math.hypot(...second) - 1 / Math.sqrt(3)) < 1e-9) return Math.sign(first[0] * second[1] - first[1] * second[0]);
  }
  throw new Error('不是第二近的');
}

/** 单独一种材料，下面一带的陈数：在布里渊区里打小方格，逐格乘状态之间的内积。曲率照 Ω = ∇×i⟨u|∇u⟩。 */
function chern({ stagger, twist }: Region, n = 60): number {
  const lower = (i: number, j: number): [Complex, Complex] => {
    // k·a1 = 2πi/n，k·a2 = 2πj/n，换成直角坐标
    const [p, q] = [(TAU * i) / n, (TAU * j) / n];
    const k: Point = [p, (q - p / 2) / (Math.sqrt(3) / 2)];
    const phase = (d: Point): number => k[0] * d[0] + k[1] * d[1];
    // 右上角：电子从空心点跳到实心点；照「格子」记相位，把 HOME 那根键取作同一格
    let [fr, fi] = [0, 0];
    for (const b of BONDS) {
      const c = phase([b[0] - HOME[0], b[1] - HOME[1]]);
      fr -= Math.cos(c);
      fi -= Math.sin(c);
    }
    // 对角的差：从 R+d 跳到 R，走的是 −d
    let dz = stagger;
    for (const d of NEXT) {
      const back: Point = [-d[0], -d[1]];
      dz += 0.5 * twist * (turn(back, true) - turn(back, false)) * Math.sin(phase(d));
    }
    const e = Math.hypot(fr, fi, dz);
    // 本征值 −e 的本征矢：两种写法里挑大的一种
    return dz > 0 ? [[-fr, -fi], [dz + e, 0]] : [[dz - e, 0], [fr, -fi]];
  };
  const link = (a: [Complex, Complex], b: [Complex, Complex]): Complex => {
    let [r, i] = [0, 0];
    for (let s = 0; s < 2; s++) {
      r += a[s]![0] * b[s]![0] + a[s]![1] * b[s]![1];
      i += a[s]![0] * b[s]![1] - a[s]![1] * b[s]![0];
    }
    return [r, i];
  };
  const mul = (a: Complex, b: Complex): Complex => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
  let total = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const c = [lower(i, j), lower(i + 1, j), lower(i + 1, j + 1), lower(i, j + 1)] as const;
      const z = mul(mul(link(c[0], c[1]), link(c[1], c[2])), mul(link(c[2], c[3]), link(c[3], c[0])));
      total -= Math.atan2(z[1], z[0]); // 一小圈的贝里相位是 −arg 乘积；(k1,k2) 到 (kx,ky) 不翻面
    }
  return total / TAU;
}

/**
 * 沿 a1 首尾相接的长条，rows 行；regionAt 说每一行是什么材料。
 * 对每个 k 求能量，数能量升着、降着穿过 level 的状态，按它守在哪一段高度归类。返回每一段「往右减往左」。
 */
function lanes(rows: number, regionAt: (row: number) => Region, cuts: readonly number[], level: number, steps = 60): number[] {
  const sites = Array.from({ length: rows }, (_, r) => [
    { r, solid: true, x: r * A2![0], y: r * A2![1] },
    { r, solid: false, x: r * A2![0] + HOME[0], y: r * A2![1] + HOME[1] },
  ]).flat();
  const hops: { to: number; from: number; d: Point; amp: Complex }[] = [];
  sites.forEach((from, i) =>
    sites.forEach((to, j) => {
      for (let cell = -3 - rows; cell <= 3 + rows; cell++) {
        const d: Point = [to.x + cell * A1![0] - from.x, to.y - from.y];
        const length = Math.hypot(...d);
        if (from.solid !== to.solid && Math.abs(length - 1 / Math.sqrt(3)) < 1e-6) hops.push({ to: j, from: i, d, amp: [-1, 0] });
        else if (from.solid === to.solid && Math.abs(length - 1) < 1e-6)
          hops.push({ to: j, from: i, d, amp: [0, (-turn(d, from.solid) * (regionAt(from.r).twist + regionAt(to.r).twist)) / 2] });
      }
    }),
  );
  const m = sites.length;
  const states = (k: number): { value: number; y: number }[] => {
    const h = Array.from({ length: 2 * m }, () => new Array<number>(2 * m).fill(0));
    sites.forEach((s, i) => {
      const e = regionAt(s.r).stagger * (s.solid ? 1 : -1);
      h[i]![i]! += e;
      h[i + m]![i + m]! += e;
    });
    for (const { to, from, d, amp } of hops) {
      // 状态带 e^{ikx}：从 from 收到的，带着 from 的相位，也就是 e^{−ik d}
      const [c, s] = [Math.cos(k * d[0]), -Math.sin(k * d[0])];
      const [re, im] = [amp[0] * c - amp[1] * s, amp[0] * s + amp[1] * c];
      h[to]![from]! += re;
      h[to + m]![from + m]! += re;
      h[to]![from + m]! -= im;
      h[to + m]![from]! += im;
    }
    return eigen(h)
      .map(({ value, vector }) => ({ value, y: vector.reduce((s, x, i) => s + x * x * sites[i % m]!.r, 0) }))
      .sort((p, q) => p.value - q.value);
  };
  const count = new Array<number>(cuts.length + 1).fill(0);
  let last = states(0.0123);
  for (let i = 1; i <= steps; i++) {
    const now = states(0.0123 + (TAU * i) / steps);
    for (let b = 0; b < now.length; b++) {
      const [p, q] = [last[b]!, now[b]!];
      const sign = p.value < level && q.value >= level ? 1 : p.value >= level && q.value < level ? -1 : 0;
      if (sign !== 0) count[cuts.filter((c) => (p.y + q.y) / 2 > c).length]! += sign / 2; // 每个状态在实矩阵里出现两次
    }
    last = now;
  }
  return count;
}

// ---------- p3 ----------
interface Atom {
  readonly kind: string;
  /** 以格矢 a、b 为单位的位置，和高度。 */
  readonly at: Point;
  readonly z: number;
  readonly m: readonly [number, number, number];
}
interface Crystal {
  readonly a: Point;
  readonly b: Point;
  readonly atoms: readonly Atom[];
}

/** 列出能让晶体连同磁矩和原来重合的动作，返回它们各把陈数乘上 1 还是 −1。 */
function signs({ a, b, atoms }: Crystal, only?: { mirror: number; reversal: number }): number[] {
  const area = a[0] * b[1] - a[1] * b[0];
  const cell = (p: Point): Point => [(p[0] * b[1] - p[1] * b[0]) / area, (a[0] * p[1] - a[1] * p[0]) / area];
  const wrap = (x: number): number => Math.abs(x - Math.round(x));
  const place = (p: Point): Point => [p[0] * a[0] + p[1] * b[0], p[0] * a[1] + p[1] * b[1]];
  const found: number[] = [];
  for (let i = 0; i < 24; i++)
    for (const mirror of [1, -1])
      for (const flip of [1, -1])
        for (const reversal of [1, -1]) {
          if (only !== undefined && (only.mirror !== mirror || only.reversal !== reversal)) continue;
          const [c, s] = [Math.cos((i * Math.PI) / 12), Math.sin((i * Math.PI) / 12)];
          const move = ([x, y]: Point): Point => [c * x - s * mirror * y, s * x + c * mirror * y];
          // 格矢要变成格矢
          if ([a, b].some((v) => cell(move(v)).some((x) => wrap(x) > 1e-6))) continue;
          const image = atoms.map((atom) => {
            const [x, y] = move(place(atom.at));
            const [mx, my] = move([atom.m[0], atom.m[1]]);
            const axial = mirror * flip * reversal; // 磁矩是小电流圈：照镜子多一个 −1，倒放再反一次
            return { kind: atom.kind, at: cell([x, y]), z: flip * atom.z, m: [axial * mx, axial * my, axial * flip * atom.m[2]] };
          });
          // 还可以整个挪一下：拿第一个原子去对每一个
          const fits = atoms.some((target) => {
            const shift: Point = [target.at[0] - image[0]!.at[0], target.at[1] - image[0]!.at[1]];
            return image.every((p) =>
              atoms.some((q) => q.kind === p.kind && Math.abs(q.z - p.z) < 1e-6 && wrap(p.at[0] + shift[0] - q.at[0]) < 1e-6 && wrap(p.at[1] + shift[1] - q.at[1]) < 1e-6 && q.m.every((x, k) => Math.abs(x - p.m[k]!) < 1e-6)),
            );
          });
          // 照镜子、倒放，各把平面里的绕向反一次；上下翻不改绕向
          if (fits) found.push(mirror * reversal);
        }
  return found;
}

const hexagonal = { a: [1, 0] as Point, b: [0.5, Math.sqrt(3) / 2] as Point };
const third: Point = [1 / 3, 1 / 3];
const crooked = (z: number): Crystal => ({
  a: [1, 0],
  b: [0.23, 1.37],
  atoms: [
    { kind: '甲', at: [0, 0], z: 0, m: [1, 0, 0] },
    { kind: '甲', at: [0.31, 0.22], z: 0.4 * z, m: [1, 0, 0] },
    { kind: '乙', at: [0.57, 0.71], z: 0.9 * z, m: [1, 0, 0] },
  ],
});
const CRYSTALS: Crystal[] = [
  { ...hexagonal, atoms: [{ kind: '硼', at: [0, 0], z: 0, m: [0, 0, 0] }, { kind: '氮', at: third, z: 0, m: [0, 0, 0] }] },
  { ...hexagonal, atoms: [{ kind: '甲', at: [0, 0], z: 0, m: [0, 0, 1] }, { kind: '乙', at: third, z: 0, m: [0, 0, -1] }] },
  crooked(1),
  { a: [1, 0], b: [0, 2.6], atoms: [{ kind: '甲', at: [0, 0], z: 0, m: [0, 0, 1] }, { kind: '甲', at: [0, 0.5], z: 0, m: [0, 0, -1] }] },
  {
    a: [1, 0],
    b: [0, 1.4],
    atoms: [
      { kind: '甲', at: [0.2, 0.1], z: 0, m: [1, 0, 0] },
      { kind: '甲', at: [-0.2, 0.1], z: 0, m: [1, 0, 0] },
      { kind: '乙', at: [0, 0.43], z: 0.5, m: [1, 0, 0] },
    ],
  },
];

// ---------- p4 ----------
/**
 * 每条单行道：从哪个接点出来，依次走到哪里。缝上混匀，出来各有一半机会往两边。
 * 先求每个接点发出的电子落进各接点的份额，再由「小接点不进不出」解电势。
 */
function halves(flipped: boolean): { seam: number; top: number; bottom: number; ends: number } {
  // 左半边 C = 1：样品在右手，顺时针；右半边反过来。磁矩都翻过来时，上下对调
  const [into, out] = flipped ? ['下', '上'] : ['上', '下'];
  const share = new Map<string, readonly (readonly [string, number])[]>([
    ['左头', [[`左${into}`, 1]]],
    [`左${into}`, [[`左${out}`, 0.5], [`右${out}`, 0.5]]], // 进缝，混匀，再分到两边
    [`左${out}`, [['左头', 1]]],
    ['右头', [[`右${into}`, 1]]],
    [`右${into}`, [[`左${out}`, 0.5], [`右${out}`, 0.5]]],
    [`右${out}`, [['右头', 1]]],
  ]);
  const names = [...share.keys()];
  // 左头 1、右头 0，小接点反复取成走进来的平均
  const v = new Map<string, number>(names.map((n) => [n, n === '左头' ? 1 : 0]));
  const arriving = (name: string): number => {
    let [sum, weight] = [0, 0];
    for (const [from, list] of share) for (const [to, w] of list) if (to === name) [sum, weight] = [sum + w * v.get(from)!, weight + w];
    check(Math.abs(weight - 1) < 1e-12, 'p4：每个接点正好走进来一条');
    return sum;
  };
  for (let step = 0; step < 100; step++) for (const n of names) if (!n.endsWith('头')) v.set(n, arriving(n));
  const current = v.get('左头')! - arriving('左头');
  agree(current, arriving('右头') - v.get('右头')!, 'p4：两头电流相等', 1e-12);
  const read = (a: string, b: string): number => Math.abs((v.get(a)! - v.get(b)!) / current);
  return { seam: v.get(`左${out}`)!, top: read('左上', '右上'), bottom: read('左下', '右下'), ends: read('左头', '右头') };
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.chern-insulators',
  notes: {
    p1: '由 E = ρJ 解电流：差千分之 9.51，σxx 是 0.0971。（3）由 J = σE 反解电场，ρyx = 1.00368，再代回去核。容差千分之 7：9.5、0.097、3.7 判对，把 σxx 当成 0.098、把差当成一成、把（3）的正负号弄反或者填 −3.5 都判错。',
    p2: '霍尔丹的格子长条，几种材料叠着放，数能量 0.05t 处各条缝上往右减往左。从上往下看圈的上半边，顺时针就是往右。先这样量出每一种相邻的两块之间有几条、往哪边，再把五块的 243 种填法逐个试，只有两种合得上，头三块都是 1、−1、0，总和 −1 或 1。',
    p3: '把五种晶体的原子、高低、磁矩摆出来，逐个试转动、镜子、上下翻、倒放和它们的搭配。A、D、E 都有一个动作逼着陈数反号，B、C 没有。B 另造一个模型（两种自旋各一份霍尔丹模型，质量是 Δ±h），陈数之和是 −1。C 若所有原子严格在一个平面里，上下翻再倒放就会把它逼成 0，题面写明原子高高低低，把它排除了。',
    p4: '缝上混匀后各有一半机会往两边，由份额解电势。原来的摆法：缝出口 1/2，上边 2，下边 0，两头 2。磁矩都翻过来：上边 0，下边 2。',
  },
  compute() {
    // ---------- p1 ----------
    const now = currents(0.098, 1);
    const gap = 1000 * (1 - Math.abs(now[1]));
    const back = fields(0.096, 0.987);
    const excess = 1000 * (Math.abs(back[1]) - 1);
    const again = currents(back[0], Math.abs(back[1]));
    check(Math.abs(again[0] - 0.096) < 1e-12 && Math.abs(Math.abs(again[1]) - 0.987) < 1e-12, `p1（3）：代回去 ${again}`);
    const tol = 7e-3;
    const want = [gap, now[0], excess];
    check([9.5, 0.097, 3.7].every((x, i) => accepts(want[i]!, x, 1e-9, tol)), `p1：照两位有效数字填，判对 ${want}`);
    check(!accepts(gap, 98, 1e-9, tol) && !accepts(now[0], 0.098, 1e-9, tol) && ![-3.7, -3.5, 3.5, 13].some((x) => accepts(excess, x, 1e-9, tol)), 'p1：常见错法判错');

    // ---------- p2 ----------
    const plus: Region = { stagger: 0, twist: 0.2 };
    const minus: Region = { stagger: 0, twist: -0.2 };
    const plain: Region = { stagger: 1.5, twist: 0 };
    [plus, minus, plain].forEach((r, i) => check(Math.abs(chern(r) - [1, -1, 0][i]!) < 1e-6, `p2：材料的陈数 ${chern(r)}`));
    // 每条长条从下往上三段，再往上是真空。看的是每一圈的上半边：下面一段是圈里，上面一段是圈外
    const stuff = new Map<number, Region>([[1, plus], [0, plain], [-1, minus]]);
    const ring = new Map<string, number>();
    const learn = (inner: number | string, outer: number | string, n: number): void => {
      const key = `${inner}|${outer}`;
      check(ring.get(key) === undefined || ring.get(key) === n, `p2：${key} 两次数得不一样`);
      ring.set(key, n);
    };
    for (const order of [[0, -1, 1], [0, 1, -1], [1, 0, -1], [-1, 0, 1]] as const) {
      const found = lanes(24, (r) => stuff.get(order[r < 7 ? 0 : r < 16 ? 1 : 2])!, [3, 11, 20], 0.05);
      if (order[0] === 0) learn(0, '外', -found[0]!);
      learn(order[0], order[1], found[1]!);
      learn(order[1], order[2], found[2]!);
      learn(order[2], '外', found[3]!);
    }
    const seen = [1, 2, 1, 1, 2];
    const three = [1, 0, -1];
    const fits: { blocks: number[]; sum: number }[] = [];
    for (let code = 0; code < 3 ** 5; code++) {
      const blocks = seen.map((_, i) => three[Math.floor(code / 3 ** i) % 3]!);
      // 隔着缝整数一样，净数是 0，和看见的不符
      const turns = blocks.map((x, i) => (i > 0 && x === blocks[i - 1] ? 0 : ring.get(`${x}|${i === 0 ? '外' : blocks[i - 1]}`)!));
      if (turns[0] === 1 && turns.every((n, i) => Math.abs(n) === seen[i])) fits.push({ blocks, sum: turns.reduce((x, y) => x + y, 0) });
    }
    const heads = new Set(fits.map(({ blocks }) => blocks.slice(0, 3).join()));
    check(heads.size === 1, `p2：头三块定得死 ${[...heads].join('；')}`);
    const sums = [...new Set(fits.map(({ sum }) => sum))].sort((x, y) => x - y);
    check(sums.length === 2, `p2：总数 ${sums}`);
    const rings = [...fits[0]!.blocks.slice(0, 3), fits.length, ...sums];

    // ---------- p3 ----------
    const free = CRYSTALS.map((c) => signs(c).every((s) => s === 1));
    check(!signs(crooked(0)).every((s) => s === 1), 'p3：C 若全在一个平面里，上下翻加倒放逼成 0');
    check(signs({ ...CRYSTALS[1]!, atoms: CRYSTALS[1]!.atoms.map((x) => ({ ...x, kind: '甲' })) }).some((s) => s === -1), 'p3：B 若两种原子一样，就被逼成 0');
    // B 倒放以后再照一次竖镜子能复原，变号两次，逼不出 0；E 单照镜子就复原，单倒放不行
    check(signs(CRYSTALS[1]!, { mirror: -1, reversal: -1 }).length > 0 && signs(CRYSTALS[4]!, { mirror: 1, reversal: -1 }).length === 0, 'p3：判据要分清倒放和照镜子');
    // B 的模型：两种位置差 Δ，磁矩使两种自旋的质量成 Δ±h，自旋和绕行牵连，两种自旋的转向相反
    const [delta, h, so] = [0.5, 0.5, 0.1];
    const both = [chern({ stagger: delta + h, twist: so }), chern({ stagger: delta - h, twist: -so })];
    check(Math.abs(both[0]!) < 1e-6 && Math.abs(both[1]! + 1) < 1e-6, `p3：B 的模型 ${both}`);

    // ---------- p4 ----------
    const [before, after] = [halves(false), halves(true)];
    check(Math.abs(before.top - 2) < 1e-9 && Math.abs(before.bottom) < 1e-9, `p4：上边 2、下边 0，和题面量到的合 ${before.top}、${before.bottom}`);

    return {
      p1: { type: 'tuple', value: want },
      p2: { type: 'tuple', value: rings },
      p3: { type: 'choice', value: chosen(free) },
      p4: { type: 'tuple', value: [before.seam, before.ends, after.top, after.bottom] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
