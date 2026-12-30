// 独立验算 physics.continuum-mechanics.elastic-constants 的 p1–p4（简单题、中等题）。
// 不套讲解里 E、ν、K、μ 之间的换算：钢棒、云杉棒各当成一串小重物和弹簧，数一个波走多快，再直接让两根棒赛跑；玻璃管里的水按体积守恒把水面解出来；
// 易拉罐用两根弹簧条「一头拉、旁边缩」的叠加，一个一个地试泊松比；橡皮直接写出形变的能量，让侧面自己找能量最低的鼓法。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.elastic-constants.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

/** 一串小重物用弹簧连成的棒：长波的一个完整起伏来回一次要多久，由此得波速（米每秒）。 */
function chainSpeed(modulus: number, density: number): number {
  // 棒长 1 米、截面 1 平方米，两头固定，切成 n 段；最低的一种抖法，波长 2 米
  const n = 2000;
  const dx = 1 / n;
  const mass = density * dx;
  const spring = modulus / dx;
  const shape = (i: number): number => Math.sin((Math.PI * i) / n);
  const middle = n / 2;
  // 正中间那个重物受的力和它偏出去的距离之比，给出角频率的平方
  const force = spring * (shape(middle + 1) - 2 * shape(middle) + shape(middle - 1));
  const omega = Math.sqrt(-force / (mass * shape(middle)));
  return (omega / (2 * Math.PI)) * 2;
}

/** 赛跑：1 米长的一串重物，一头忽然推一下，一步一步往前算，看远处一点动到推动量的一半要多久（秒）。 */
function raceTime(modulus: number, density: number): number {
  const n = 2000;
  const dx = 1 / n;
  const ratio = modulus / density / dx ** 2;
  // 步长照弹簧和重物自己的快慢取，不用声速的式子
  const dt = 0.5 / Math.sqrt(ratio);
  const u = new Float64Array(n + 1);
  const v = new Float64Array(n + 1);
  u[0] = 1; // 左头推开一格就按住不放，右头还没有动静
  const mark = n / 2;
  let time = 0;
  while ((u[mark] ?? 0) < 0.5 && time < 1) {
    for (let i = 1; i < n; i++) v[i] = (v[i] ?? 0) + dt * ratio * ((u[i + 1] ?? 0) - 2 * (u[i] ?? 0) + (u[i - 1] ?? 0));
    for (let i = 1; i < n; i++) u[i] = (u[i] ?? 0) + dt * (v[i] ?? 0);
    time += dt;
  }
  return time;
}

/** 玻璃管（截面 tube）里有体积 water 的水，一根丝从管底穿出水面。丝被拉长 strain 以后水面多高。 */
function waterLevel(tube: number, water: number, wire: number, strain: number, poisson: number): number {
  const section = wire * (1 - poisson * strain) ** 2;
  let low = 0;
  let high = (2 * water) / (tube - wire);
  for (let i = 0; i < 200; i++) {
    const level = (low + high) / 2;
    if (tube * level - section * level < water) low = level;
    else high = level;
  }
  return (low + high) / 2;
}

function brassWire(): number[] {
  const [tube, wire, water, strain] = [10, 3, 1000, 1e-3];
  const ratios = [0.02, 0.1, 0.2, 0.25, 0.3, 0.35, 0.45, 0.49];
  const before = waterLevel(tube, water, wire, 0, 0.3);
  const moves = ratios.map((nu) => waterLevel(tube, water, wire, strain, nu) - before);
  const volumes = ratios.map((nu) => (1 + strain) * (1 - nu * strain) ** 2 - 1);
  const chosen: number[] = [];
  if (moves.every((m) => m > 0)) chosen.push(1);
  if (moves.every((m) => Math.abs(m) < 1e-9)) chosen.push(2);
  if (ratios.every((nu, i) => nu === 0.25 || (nu < 0.25 ? (moves[i] ?? 0) > 0 : (moves[i] ?? 0) < 0))) chosen.push(3);
  if (moves.every((m) => m < 0)) chosen.push(4);
  // E 的结论对，理由要整根丝的体积变小
  if (moves.every((m) => m < 0) && volumes.every((v) => v < 0)) chosen.push(5);
  check(volumes.every((v) => v > 0), '泊松比小于一半，拉长以后整根丝的体积变大');
  return chosen;
}

/** 两头封住的薄圆筒，里面比外面高 pressure。返回绕着的、顺着的伸长比例。 */
function can(pressure: number, poisson: number, radius: number, wall: number, modulus: number): [number, number] {
  // 沿轴剖成两半：里面的压力推开 2·radius，两道壁拉住；横着切一刀：推的是整个圆面，拉住的是一圈壁
  const around = (pressure * 2 * radius) / (2 * wall);
  const along = (pressure * Math.PI * radius ** 2) / (2 * Math.PI * radius * wall);
  return [(around - poisson * along) / modulus, (along - poisson * around) / modulus];
}

function openCan(): number[] {
  const [radius, wall, modulus] = [0.033, 1e-4, 70e9];
  let low = 0;
  let high = 0.5;
  for (let i = 0; i < 100; i++) {
    const nu = (low + high) / 2;
    const [around, along] = can(1e5, nu, radius, wall, modulus);
    if (along / around > 200 / 1000) low = nu;
    else high = nu;
  }
  const nu = (low + high) / 2;
  const [perBar] = can(1e5, nu, radius, wall, modulus);
  const pressure = 1000e-6 / perBar;
  const [around, along] = can(pressure * 1e5, nu, radius, wall, modulus);
  agree(around, 1e-3, '绕着的一片', 1e-9);
  agree(along, 2e-4, '顺着的一片', 1e-9);
  return [nu, pressure];
}

/** 每立方米的能量：变体积的一份加上变形状的一份。三个方向的伸长比例 x、y、z，直角歪掉 shear。 */
function energy(bulk: number, rigidity: number, x: number, y: number, z: number, shear: number): number {
  const mean = (x + y + z) / 3;
  const off = (x - mean) ** 2 + (y - mean) ** 2 + (z - mean) ** 2;
  return (bulk * (x + y + z) ** 2) / 2 + rigidity * off + (rigidity * shear ** 2) / 2;
}

function rubberPads(): number[] {
  const [bulk, rigidity] = [2000, 0.5]; // 兆帕
  const squeeze = -0.01;
  // 四周随便鼓：找能量最低的鼓法（能量是鼓出量的二次式，三点定出最低处）
  const at = (bulge: number): number => energy(bulk, rigidity, bulge, bulge, squeeze, 0);
  const h = 0.01;
  const curve = (at(h) - 2 * at(0) + at(-h)) / h ** 2;
  const slope = (at(h) - at(-h)) / (2 * h);
  const free = at(-slope / curve);
  const held = at(0);
  check(Math.abs(-slope / curve / 0.005 - 1) < 1e-3, '没有钢板时差不多鼓出一半，体积几乎不变');
  // 力 × 走过的路 ÷ 2 = 能量，压短的比例一样，所以力之比就是能量之比
  // 横着推：没有钢板时让三个方向的长短随便变，一个一个试过去，看能量会不会更低；有钢板时三个方向都不许变
  const skew = 0.01;
  let loose = Infinity;
  for (let i = -20; i <= 20; i++)
    for (let j = -20; j <= 20; j++)
      for (let k = -20; k <= 20; k++) loose = Math.min(loose, energy(bulk, rigidity, i * 1e-4, j * 1e-4, k * 1e-4, skew));
  return [held / free, energy(bulk, rigidity, 0, 0, 0, skew) / loose];
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.elastic-constants',
  notes: {
    p1: '换两种「钢」（密度不同，柱高一样），各当成一串重物和弹簧，数出的波速一样，也和真钢的 200 吉帕、7850 千克每立方米合得上；云杉棒照样数，两个波速相除。另让两根棒赛跑，一头推一下，数推动走到半路的时间，时间之比也一样',
    p2: '管里的水体积不变，泊松比取 0.02 到 0.49 之间八个值，逐个解出水面；另算整根丝的体积是变大还是变小',
    p3: '剖开罐子定两个方向的拉力，泊松比用二分法试到两片读数之比是 5，再定压强',
    p4: '写出能量，让侧面取能量最低的鼓法；横着推时放开三个方向的长短去试，能量也不会更低，所以钢板拦不住什么',
  },
  compute() {
    const height = 853e4 * 0.3048;
    const speeds = [7850, 5000].map((density) => chainSpeed(density * 9.8 * height, density));
    const [speed = NaN, other = NaN] = speeds;
    agree(speed, other, '密度换一个，波速不变', 1e-9);
    agree(speed, Math.sqrt(200e9 / 7850), '真钢的数', 0.01);
    // 两根棒切成一样多段，离散带来的误差一样，相除时抵消
    const spruce = chainSpeed(11e9, 430) / speed;
    const race = raceTime(7850 * 9.8 * height, 7850) / raceTime(11e9, 430);
    agree(spruce, race, '赛跑的时间之比', 2e-3);
    check(race > 0.95 && race < 1.05, '差不多同时到');
    return {
      p1: { type: 'number', value: spruce },
      p2: { type: 'choice', value: brassWire() },
      p3: { type: 'tuple', value: openCan() },
      p4: { type: 'tuple', value: rubberPads() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
