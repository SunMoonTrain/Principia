// 独立验算 physics.continuum-mechanics.elastic-waves 的 p1–p4（简单题、中等题）。
// 不套讲解里两种波速的式子：固体写成「应变进去、应力出来」的一张表，沿一个斜的方向放一列平面波，由应力的差求它要多快；
// 水管两头的表用随机的错开、一次一次模拟着敲；单台定向把地面自由反射的四个未知数解出来，八个方位、推和拉都试一遍，留下和记录对得上的。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.elastic-waves.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

type Vec = readonly [number, number, number];

const dot = (a: Vec, b: Vec): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const unit = (a: Vec): Vec => {
  const size = Math.sqrt(dot(a, a));
  return [a[0] / size, a[1] / size, a[2] / size];
};
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** 位移沿 way、朝 to 走的平面波。拉回来的力除以位移，得密度乘波速的平方；力不沿着位移就报错。 */
function stiffness(bulk: number, rigidity: number, to: Vec, way: Vec): number {
  // 位移 way·f(to·r)，f 的斜率取 1：应变是 (to_i way_j + to_j way_i)/2
  const strain = [0, 1, 2].map((i) => [0, 1, 2].map((j) => ((to[i] ?? 0) * (way[j] ?? 0) + (to[j] ?? 0) * (way[i] ?? 0)) / 2));
  const swell = dot(to, way);
  // 胀缩的一份由体积模量管，剩下只变形状的一份由剪切模量管
  const stress = strain.map((row, i) => row.map((e, j) => (i === j ? bulk * swell : 0) + 2 * rigidity * (e - (i === j ? swell / 3 : 0))));
  const pull = stress.map((row) => dot([row[0] ?? 0, row[1] ?? 0, row[2] ?? 0], to));
  const force: Vec = [pull[0] ?? 0, pull[1] ?? 0, pull[2] ?? 0];
  const along = dot(force, way);
  const off = cross(force, way);
  check(Math.sqrt(dot(off, off)) < 1e-6 * Math.max(along, 1), '回来的力沿着位移');
  return along;
}

const heading = unit([1, 2, -0.7]);
const sideways = unit(cross(heading, [0.3, 0, 1]));

/** 顺着走的、横着搓的两种波，每秒多少米。 */
function speeds(bulk: number, rigidity: number, density: number): [number, number] {
  return [Math.sqrt(stiffness(bulk, rigidity, heading, heading) / density), Math.sqrt(stiffness(bulk, rigidity, heading, sideways) / density)];
}

function poissonDelay(): number[] {
  // 两个拉梅常数都取 30 吉帕：体积模量是 λ 加三分之二个 μ
  const [first, second] = speeds(30e9 + 20e9, 30e9, 2700);
  const path = 13.1 * 60 * first;
  const delay = path / second / 60;
  // 反过来：剪切模量固定，两头夹着试另一个拉梅常数，直到两种波走同一条路的时间之比和记录一样
  const ratio = (lame: number): number => {
    const [push, shear] = speeds(lame * 30e9 + 20e9, 30e9, 2700);
    return push / shear;
  };
  let [low, high] = [0, 10];
  check(ratio(low) < 23.6 / 13.1 && ratio(high) > 23.6 / 13.1, '答案夹在中间');
  for (let i = 0; i < 80; i++) {
    const middle = (low + high) / 2;
    if (ratio(middle) < 23.6 / 13.1) low = middle;
    else high = middle;
  }
  return [delay, (low + high) / 2];
}

function liver(): number[] {
  const [soft, hard] = [speeds(2.5e9, 1.7e3, 1060), speeds(2.5e9, 6.8e3, 1060)];
  return [((hard[0] - soft[0]) / soft[0]) * 100, ((hard[1] - soft[1]) / soft[1]) * 100];
}

function biot(): number[] {
  // 两块表错开多少不知道，试许多种「错开、走多久」，找和两个平均读数都对得上的
  let best = { miss: Infinity, travel: NaN, offset: NaN };
  for (let i = 0; i <= 1000; i++)
    for (let j = -3000; j <= 3000; j++) {
      const [travel, offset] = [i / 1000, j / 1000];
      // 乙的表比甲的多 offset 秒。甲表 0 秒敲，乙记到达；乙表 0 秒敲，甲记到达
      const second = travel + offset;
      const first = -offset + travel;
      const miss = Math.abs(second - 1.66) + Math.abs(first + 1.14);
      if (miss < best.miss) best = { miss, travel, offset };
    }
  check(best.miss < 1e-9, '两个读数正好对上');
  const speed = 951 / best.travel;
  return [speed / 1000, (7200 * speed ** 2) / 1e9];
}

/** 解 n 个方程（高斯消去）。 */
function solve(matrix: number[][], right: number[]): number[] {
  const rows = matrix.map((row, i) => [...row, right[i] ?? 0]);
  const n = rows.length;
  for (let c = 0; c < n; c++) {
    let pivot = c;
    for (let r = c; r < n; r++) if (Math.abs(rows[r]?.[c] ?? 0) > Math.abs(rows[pivot]?.[c] ?? 0)) pivot = r;
    [rows[c], rows[pivot]] = [rows[pivot] ?? [], rows[c] ?? []];
    const head = rows[c] ?? [];
    for (let r = 0; r < n; r++) {
      if (r === c) continue;
      const row = rows[r] ?? [];
      const factor = (row[c] ?? 0) / (head[c] ?? NaN);
      for (let k = c; k <= n; k++) row[k] = (row[k] ?? 0) - factor * (head[k] ?? 0);
    }
  }
  return rows.map((row, i) => (row[n] ?? 0) / (row[i] ?? NaN));
}

/** 从下面斜着射到空着的地面，来的是 P 波或在竖直面里晃的 S 波。返回地面往前、往上动多少（来波大小 1，头一下）。 */
function ground(kind: 'P' | 'S', angle: number, poisson: number): [number, number] {
  const mu = 1;
  const lambda = (2 * mu * poisson) / (1 - 2 * poisson);
  const [vp, vs] = [Math.sqrt(lambda + 2 * mu), 1];
  const slow = Math.sin(angle) / (kind === 'P' ? vp : vs);
  const [down, tilt] = [Math.sqrt(1 / vp ** 2 - slow ** 2), Math.sqrt(1 / vs ** 2 - slow ** 2)];
  // 每一列：慢度（往前、往上）、位移（往前、往上），位移 = 方向·f(t − 慢度·r)
  type Ray = { s: [number, number]; d: [number, number] };
  const upP: Ray = { s: [slow, down], d: [slow * vp, down * vp] };
  const upS: Ray = { s: [slow, tilt], d: [tilt * vs, -slow * vs] };
  const downP: Ray = { s: [slow, -down], d: [slow * vp, -down * vp] };
  const downS: Ray = { s: [slow, -tilt], d: [tilt * vs, slow * vs] };
  // 地面上两样力都要是零：竖直的拉压、顺着地面的搓
  const press = (r: Ray): number => lambda * (r.s[0] * r.d[0] + r.s[1] * r.d[1]) + 2 * mu * r.s[1] * r.d[1];
  const rub = (r: Ray): number => mu * (r.s[1] * r.d[0] + r.s[0] * r.d[1]);
  const come = kind === 'P' ? upP : upS;
  const [a = NaN, b = NaN] = solve([[press(downP), press(downS)], [rub(downP), rub(downS)]], [-press(come), -rub(come)]);
  return [come.d[0] + a * downP.d[0] + b * downS.d[0], come.d[1] + a * downP.d[1] + b * downS.d[1]];
}

function golitsyn(): number[] {
  const angles = [5, 15, 25, 35, 45, 60, 75].map((d) => (d * Math.PI) / 180);
  const ratios = [0.2, 0.25, 0.3];
  // 震中的方位 0、45、……、315 度，从正北往东数；波背着震中走
  type Case = { source: number; push: boolean; north: number; east: number; up: number };
  const cases: Case[] = [];
  for (let source = 0; source < 360; source += 45)
    for (const push of [true, false])
      for (const angle of angles)
        for (const nu of ratios) {
          const [forward, up] = ground('P', angle, nu);
          const sign = push ? 1 : -1;
          const travel = ((source + 180) * Math.PI) / 180;
          cases.push({ source, push, north: sign * forward * Math.cos(travel), east: sign * forward * Math.sin(travel), up: sign * up });
        }
  const flat = cases.filter((c) => c.north > 1e-6 && Math.abs(c.north - c.east) < 1e-6);
  const seen = flat.filter((c) => c.up < 0);
  check(seen.length > 0, '有和三路记录都对得上的情形');
  const chosen: number[] = [];
  if (seen.every((c) => c.source === 225)) chosen.push(1);
  if (seen.every((c) => c.source === 45)) chosen.push(2);
  // 断层错动：四周的头一下有推有拉。一对剪切力偶，往 r 方向的头一下和 (r·滑动)(r·法线) 同号
  const signs = new Set<number>();
  for (let i = 0; i < 360; i += 15) {
    const r: Vec = [0.6 * Math.cos((i * Math.PI) / 180), 0.6 * Math.sin((i * Math.PI) / 180), -0.8];
    signs.add(Math.sign(Math.round(1e6 * r[0] * r[1])));
  }
  if (!(signs.has(1) && signs.has(-1))) chosen.push(3);
  // S 波晃的方向只要垂直于射线：在竖直面里晃的一种，地面顺着东北到西南动
  const alongPath = angles.some((angle) => ratios.some((nu) => Math.abs(ground('S', Math.min(angle, 0.5), nu)[0]) > 0.1));
  if (!alongPath) chosen.push(4);
  if (new Set(flat.map((c) => c.source)).size === 2) chosen.push(5);
  return chosen;
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.elastic-waves',
  notes: {
    p1: '体积模量、剪切模量写成应变到应力的表，沿一个斜方向放平面波，由应力的差求两种波各要多快；同一段路，第一种走 13.1 分钟，数第二种；再固定剪切模量，对另一个常数二分，直到时间之比是 23.6 比 13.1',
    p2: '同一张表换两种肝的数，两种波各算一遍，相减再除以原来的波速',
    p3: '「走多久」和「表错开多少」各试一千多个、六千个值，找两个读数都对得上的一对',
    p4: '震中八个方位、推和拉、七种入射角、三种泊松比，解出自由地面的头一下，留下和记录一样的；断层的推拉用一对剪切力偶试一圈台站；S 波取在竖直面里晃的一种，看地面顺不顺着来的方向动；遮掉上下一路，数剩几个方位',
  },
  compute() {
    const [first, second] = speeds(50e9, 30e9, 2700);
    agree(first ** 2 * 2700, 90e9, '两个常数都是 30 吉帕时，顺着走的模量是 90 吉帕', 1e-9);
    agree(second ** 2 * 2700, 30e9, '横着搓的模量', 1e-9);
    return {
      p1: { type: 'tuple', value: poissonDelay() },
      p2: { type: 'tuple', value: liver() },
      p3: { type: 'tuple', value: biot() },
      p4: { type: 'choice', value: golitsyn() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
