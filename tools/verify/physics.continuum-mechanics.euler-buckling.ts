// 独立验算 physics.continuum-mechanics.euler-buckling 的 p1–p4（简单题、中等题）。
// 不套讲解里 π²EI/L²、四种固定办法的倍数、7.84、a₀/(1−P/Pc) 这些式子：把杆换成一串直的短节，节点上装弹簧，
// 弹性能减去重物降下的势能写成节点偏移的二次型，看它是不是正定；刚要不正定的那个力，就是临界载荷，用二分法找。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.euler-buckling.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

type End = 'pin' | 'clamp' | 'free';

/** 一根杆：长、抗弯刚度、下端和上端怎样固定、中点挡不挡、每米重多少。 */
interface Rod {
  length: number;
  stiffness: number;
  bottom: End;
  top: End;
  ring?: boolean;
  weight?: number;
}

const PARTS = 80;

/** 节点偏移的二次型（两倍能量）。load 是顶上压的力；自重按每一节的中点以上算。 */
function energy(rod: Rod, load: number): number[][] {
  const n = PARTS;
  const h = rod.length / n;
  const form = Array.from({ length: n + 1 }, () => new Array<number>(n + 1).fill(0));
  const add = (nodes: readonly number[], factors: readonly number[], strength: number): void => {
    nodes.forEach((a, i) =>
      nodes.forEach((b, j) => {
        form[a]![b]! += strength * factors[i]! * factors[j]!;
      }),
    );
  };
  const spring = rod.stiffness / h;
  // 节点处相邻两节的夹角，弹簧存能
  for (let i = 1; i < n; i++) add([i - 1, i, i + 1], [1 / h, -2 / h, 1 / h], spring);
  // 夹死的一头：半节长的弹簧，拦着第一节转
  if (rod.bottom === 'clamp') add([0, 1], [-1 / h, 1 / h], 2 * spring);
  if (rod.top === 'clamp') add([n - 1, n], [-1 / h, 1 / h], 2 * spring);
  // 每一节斜了，压在它上面的力降下去一点
  for (let i = 0; i < n; i++) {
    const above = rod.length - (i + 0.5) * h;
    add([i, i + 1], [-1, 1], -(load + (rod.weight ?? 0) * above) / h);
  }
  const fixed = new Set<number>([0]);
  if (rod.top !== 'free') fixed.add(n);
  if (rod.ring === true) fixed.add(n / 2);
  const free = Array.from({ length: n + 1 }, (_, i) => i).filter((i) => !fixed.has(i));
  return free.map((a) => free.map((b) => form[a]![b]!));
}

/** 消元时主元全是正的，二次型就正定：怎样弯都要倒贴能量。 */
function stands(rod: Rod, load: number): boolean {
  const m = energy(rod, load).map((row) => [...row]);
  for (let i = 0; i < m.length; i++) {
    const pivot = m[i]![i]!;
    if (!(pivot > 0)) return false;
    for (let r = i + 1; r < m.length; r++) {
      const factor = m[r]![i]! / pivot;
      if (factor === 0) continue;
      for (let c = i; c < m.length; c++) m[r]![c]! -= factor * m[i]![c]!;
    }
  }
  return true;
}

/** 在 low（成立）和 high（不成立）之间二分。 */
function edge(low: number, high: number, holds: (x: number) => boolean): number {
  for (let i = 0; i < 45; i++) {
    const middle = (low + high) / 2;
    if (holds(middle)) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

function critical(rod: Rod): number {
  const scale = rod.stiffness / rod.length ** 2;
  return edge(0, 100 * scale, (load) => stands(rod, load));
}

/** 直径 d 的圆截面（E 取 1）：把圆切成横条加出截面二次矩。 */
function roundStiffness(d: number): number {
  const n = 2000;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const angle = ((i + 0.5) / n - 0.5) * Math.PI;
    const z = (d / 2) * Math.sin(angle);
    const chord = d * Math.cos(angle);
    sum += z * z * chord * (d / 2) * Math.cos(angle) * (Math.PI / n);
  }
  return sum;
}

function bestTrick(): number {
  const plain: Rod = { length: 1, stiffness: roundStiffness(1), bottom: 'pin', top: 'pin' };
  const base = critical(plain);
  const gains = [
    critical(plain) / base, // 抗压坏的本事不在能量里，杨氏模量没有变
    critical({ ...plain, ring: true }) / base,
    critical({ ...plain, stiffness: roundStiffness(1.2) }) / base,
    critical({ ...plain, bottom: 'clamp' }) / base,
    (2 * critical(plain)) / base, // 两根各弯各的
  ];
  agree(gains[1]!, 4, '中点套环', 3e-3);
  agree(gains[2]!, 1.2 ** 4, '粗两成', 1e-3);
  agree(gains[3]!, 2.0457, '下端夹死', 3e-3);
  const most = Math.max(...gains);
  check(gains.filter((g) => g > 0.9 * most).length === 1, '第一名没有并列');
  return gains.indexOf(most) + 1;
}

/** 高 height 的圆树干，要多粗才正好是极限高度的 share 倍（木头的 E 和重度都取 1）。 */
function trunk(height: number, share: number): number {
  const tall = height / share;
  return edge(1e-3, 1e3, (d) => {
    const area = (Math.PI * d * d) / 4;
    return !stands({ length: tall, stiffness: roundStiffness(d), bottom: 'clamp', top: 'free', weight: area }, 0);
  });
}

/** 高是极限高度四分之一的小树，高和粗乘同一个倍数，放大到几倍站不住：直接二分倍数，不用高和粗的幂次。 */
function trees(): number {
  const factors = [1, 7].map((height) => {
    const d = trunk(height, 0.25);
    return edge(1, 1000, (k) => {
      const weight = (Math.PI * (k * d) ** 2) / 4;
      return stands({ length: k * height, stiffness: roundStiffness(k * d), bottom: 'clamp', top: 'free', weight }, 0);
    });
  });
  const [factor = NaN, other = NaN] = factors;
  agree(factor, other, '小树本来多高不影响', 1e-6);
  // 另一条路：隔两倍量一次极限高度，看它按几次方长，再推到余量用完
  const tallest = (d: number): number => {
    const weight = (Math.PI * d * d) / 4;
    return edge(1e-3, 1e4, (length) =>
      stands({ length, stiffness: roundStiffness(d), bottom: 'clamp', top: 'free', weight }, 0),
    );
  };
  const power = Math.log(tallest(2) / tallest(1)) / Math.log(2);
  agree(4 ** (1 / (1 - power)), factor, '由幂次推', 1e-5);
  return Math.round(factor * 1e6) / 1e6;
}

/** 两人的木条：长的三根用离散的杆各换算成抗弯刚度取平均，再看 20 厘米、两头夹死的那根先弯还是先碎。 */
function strips(): number {
  const crush = [150, 150, 150].reduce((a, b) => a + b) / 3;
  const short = [5, 8, 12];
  const long: readonly (readonly [number, number])[] = [
    [30, 40],
    [45, 17.8],
    [60, 10],
  ];
  const unit = (length: number): Rod => ({ length, stiffness: 1, bottom: 'pin', top: 'pin' });
  const implied = long.map(([length, weight]) => weight / critical(unit(length)));
  for (const value of implied) agree(value, implied[0]!, '三根长木条是同一种料', 2e-3);
  const typical = implied.reduce((a, b) => a + b) / implied.length;
  for (const length of short) check(typical * critical(unit(length)) > crush, `${length} 厘米的先碎`);
  for (const [length, weight] of long) check(weight < crush, `${length} 厘米的先弯`);
  const hinged = typical * critical(unit(20));
  const bends = typical * critical({ ...unit(20), bottom: 'clamp', top: 'clamp' });
  check(hinged < crush, '两头能转的 20 厘米先弯');
  // 另一条路：不管杆，只在对数坐标里给三根长木条拟合一条直线；夹死两头当作短了一半，读 10 厘米处
  const xs = long.map(([length]) => Math.log(length));
  const ys = long.map(([, weight]) => Math.log(weight));
  const mean = (v: readonly number[]): number => v.reduce((a, b) => a + b) / v.length;
  const slope =
    xs.reduce((sum, x, i) => sum + (x - mean(xs)) * (ys[i]! - mean(ys)), 0) /
    xs.reduce((sum, x) => sum + (x - mean(xs)) ** 2, 0);
  agree(slope, -2, '和长的平方成反比', 1e-3);
  const line = (length: number): number => Math.exp(mean(ys) + slope * (Math.log(length) - mean(xs)));
  agree(line(20), hinged, '两头能转的 20 厘米', 3e-3);
  agree(line(10), bends, '夹死两头等于短一半', 5e-3);
  // 解答里的两个分界：15.5 和 31 厘米
  const border = (end: End): number =>
    edge(1, 60, (length) => typical * critical({ ...unit(length), bottom: end, top: end }) > crush);
  agree(border('pin'), 15.5, '能转的分界', 3e-3);
  agree(border('clamp'), 31, '夹死的分界', 5e-3);
  check(Math.min(line(10), crush) === Math.min(bends, crush), '两条路选的是同一种垮法');
  return Math.min(bends, crush);
}

/** 本来歪成半个正弦拱的杆，压力是临界的 share 倍时中间偏出多少（原来歪 1）：解节点的平衡方程。 */
function middle(share: number, limit: number): number {
  const rod: Rod = { length: 1, stiffness: 1, bottom: 'pin', top: 'pin' };
  const start = Array.from({ length: PARTS - 1 }, (_, i) => Math.sin((Math.PI * (i + 1)) / PARTS));
  const unloaded = energy(rod, 0);
  const rows = energy(rod, share * limit).map((row, i) => [
    ...row,
    unloaded[i]!.reduce((sum, value, j) => sum + value * start[j]!, 0), // 弹簧只抵抗后来添上的弯
  ]);
  const n = rows.length;
  for (let i = 0; i < n; i++)
    for (let r = i + 1; r < n; r++) {
      const factor = rows[r]![i]! / rows[i]![i]!;
      if (factor !== 0) for (let c = i; c <= n; c++) rows[r]![c]! -= factor * rows[i]![c]!;
    }
  const y = new Array<number>(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let rest = rows[i]![n]!;
    for (let c = i + 1; c < n; c++) rest -= rows[i]![c]! * y[c]!;
    y[i] = rest / rows[i]![i]!;
  }
  return y[PARTS / 2 - 1]!;
}

function quebec(): number {
  const limit = critical({ length: 1, stiffness: 1, bottom: 'pin', top: 'pin' });
  const growth = (share: number): number => middle(1.05 * share, limit) / middle(share, limit);
  const share = edge(0.01, 0.952, (s) => growth(s) < 2.25 / 0.75);
  check(1.05 * share < 1, '写信那天还没到临界');
  return 100 * share;
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.euler-buckling',
  notes: {
    p1: '杆换成 80 节直的短节加弹簧，能量刚要不正定的力当作临界载荷；中点挡住、下端夹死、直径 1.2 倍、两根各弯各的分别算，取最大的一个',
    p2: '同一串短节，顶上不压，只压自重；先找高是极限四分之一的圆杆多粗，再把高和粗一起放大，二分法找刚站不住的倍数（高 1 和高 7 各算一遍）；另由极限高度随粗细长的幂次推一遍',
    p3: '三根长木条的重量各换算成抗弯刚度，短节模型里把 20 厘米的两头夹死，找压弯要的力，和 150 千克取小的；另在对数坐标里拟合直线，夹死两头当作短了一半，读 10 厘米处，同样取小的；分界 15.5 和 31 厘米也核了',
    p4: '本来歪成正弦拱的一串短节，解节点的平衡方程得中间偏出多少；二分法找压力添 5% 时偏出正好变成 3 倍的那个压力',
  },
  compute() {
    return {
      p1: { type: 'choice', value: [bestTrick()] },
      p2: { type: 'number', value: trees() },
      p3: { type: 'number', value: strips() },
      p4: { type: 'number', value: quebec() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
