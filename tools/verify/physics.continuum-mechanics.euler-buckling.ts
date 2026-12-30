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

function trees(): number {
  const ratios = [1, 0.25].map((share) => trunk(2, share) / trunk(1, share));
  const [ratio = NaN, other = NaN] = ratios;
  agree(ratio, other, '占极限高度几成不影响', 1e-6);
  return ratio;
}

/** 六根木条：把每根的重量用离散的杆换算成抗弯刚度，不合群的一根是压碎的；再找压弯和压碎一样重的长度。 */
function strips(): number {
  const data: readonly (readonly [number, number])[] = [
    [10, 150],
    [20, 90],
    [30, 40],
    [40, 22.5],
    [50, 14.4],
    [60, 10],
  ];
  const unit = (length: number): Rod => ({ length, stiffness: 1, bottom: 'pin', top: 'pin' });
  const implied = data.map(([length, weight]) => weight / critical(unit(length)));
  const typical = [...implied].sort((a, b) => a - b)[3]!;
  const odd = data.filter((_, i) => Math.abs(implied[i]! / typical - 1) > 1e-6);
  check(odd.length === 1, '只有一根不合群');
  const [length, crush] = odd[0]!;
  check(crush < typical * critical(unit(length)), '不合群的一根比压弯要的轻，是压碎的');
  return edge(1, 60, (l) => typical * critical(unit(l)) > crush);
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
    p2: '同一串短节，顶上不压，只压自重；二分法找高 1 和高 2 的圆杆各要多粗，占极限高度的比例取 1 和 0.25 各算一遍',
    p3: '六根的重量各换算成抗弯刚度，找出不合群的一根，再二分法找压弯和压碎一样重的长度',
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
