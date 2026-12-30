// 独立验算 physics.continuum-mechanics.potential-flow 的 p1–p4（简单题、中等题）。
// 不引讲解里现成的速度势、附加质量的一半、球面流速的 3/2：
// 球里面埋二十圈强度待定的源，要求球面上每一点水的法向流速等于球面的法向流速，解线性方程组定出流场，
// 再在球面上直接把压强、动能加起来。球面另取没有用来定方程的点，核边界条件真的满足。
// 摆的快慢不用近似式：两颗球各自按运动方程一步步积分出周期，再反过来试出系数。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.potential-flow.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { agree, check, solveLinear } from './physics.newtonian-mechanics._nm.ts';

interface Flow {
  /** 速度势，(s, z) 是到轴的距离和沿轴的坐标 */
  phi: (s: number, z: number) => number;
  /** 流速的两个分量 [离轴, 沿轴] */
  vel: (s: number, z: number) => [number, number];
}

const RINGS = 20;
const DEEP = 0.45;

/** 强度 1 的一圈源（半径 a、高 h），在 (s, z) 处的速度势和流速：绕一圈加起来。 */
function ring(a: number, h: number, s: number, z: number): [number, number, number] {
  const n = 96;
  let p = 0;
  let us = 0;
  let uz = 0;
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * (i + 0.5)) / n;
    const dx = s - a * Math.cos(t);
    const dy = -a * Math.sin(t);
    const d = Math.hypot(dx, dy, z - h);
    p -= 1 / (4 * Math.PI * d * n);
    us += dx / (4 * Math.PI * d ** 3 * n);
    uz += (z - h) / (4 * Math.PI * d ** 3 * n);
  }
  return [p, us, uz];
}

/** 半径 1 的球以速度 speed 沿 z 轴走，四周的水此刻怎样流。 */
function around(speed: number): Flow {
  const at = (i: number): number => (Math.PI * (i + 0.5)) / RINGS;
  const seat = Array.from({ length: RINGS }, (_, j) => [DEEP * Math.sin(at(j)), DEEP * Math.cos(at(j))]);
  const rows = Array.from({ length: RINGS }, (_, i) => {
    const [s, z] = [Math.sin(at(i)), Math.cos(at(i))];
    return seat.map(([a, h]) => {
      const [, us, uz] = ring(a, h, s, z);
      return us * s + uz * z;
    });
  });
  const q = solveLinear(rows, Array.from({ length: RINGS }, (_, i) => speed * Math.cos(at(i))));
  const sum = (s: number, z: number, k: number): number => seat.reduce((acc, [a, h], j) => acc + q[j] * ring(a, h, s, z)[k], 0);
  const flow: Flow = { phi: (s, z) => sum(s, z, 0), vel: (s, z) => [sum(s, z, 1), sum(s, z, 2)] };
  for (const t of [0.05, 0.7, 1.3, 2.2, 3.1]) {
    const [us, uz] = flow.vel(Math.sin(t), Math.cos(t));
    check(Math.abs(us * Math.sin(t) + uz * Math.cos(t) - speed * Math.cos(t)) < 1e-6 * (1 + Math.abs(speed)), '球：没用来定方程的点也贴着球面');
  }
  return flow;
}

/** 沿球面加：f(θ) 乘面积，θ 从正前方量起。 */
function overSphere(f: (t: number) => number, n = 4000): number {
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const t = (Math.PI * (i + 0.5)) / n;
    sum += f(t) * 2 * Math.PI * Math.sin(t) * (Math.PI / n);
  }
  return sum;
}

const BALL = (4 * Math.PI) / 3;

/** 水的动能（密度取 1）：把球外的空间切成壳，逐格加流速的平方的一半；32 倍半径以外照反比于距离六次方补上。 */
function energy(flow: Flow): number {
  let sum = 0;
  const n = 160;
  const far = Math.log(32);
  for (let i = 0; i < n; i++) {
    const r = Math.exp((far * (i + 0.5)) / n);
    const shell = overSphere((t) => {
      const [us, uz] = flow.vel(r * Math.sin(t), r * Math.cos(t));
      return (us * us + uz * uz) / 2;
    }, 60);
    sum += shell * r * r * r * (far / n);
  }
  return sum;
}

/** 球走得匀速时，球面上一点的压强减去远处的压强（密度取 1）。跟着球看，流动不随时间变。 */
function pressure(flow: Flow, speed: number, t: number): number {
  const [us, uz] = flow.vel(Math.sin(t), Math.cos(t));
  return (speed * speed - us * us - (uz - speed) ** 2) / 2;
}

const unit = around(1);
/** 球加速 1 时水顶它的力（密度取 1），以自己排开的水的质量为单位。 */
const dragged = -overSphere((t) => unit.phi(Math.sin(t), Math.cos(t)) * Math.cos(t)) / BALL;
agree((2 * energy(unit)) / BALL, dragged, '球：由水的动能算和由球面压强算一致', 2e-3);

function ivory(): number {
  // 球重 20，同体积的水重 17，g 取 1。试加速度：重力减浮力减去水顶它的力，正好等于球自己的惯性
  const a = rootsOf((x) => 20 - 17 - 17 * dragged * x - 20 * x, 0, 1, 50)[0];
  // 只扣浮力、把带动的水当成一整份，都要和它分得开
  check(Math.abs(a - 0.15) > 0.01 && Math.abs(a - 3 / 37) > 0.01, '象牙球：常见错答分得开');
  return a;
}

function stopped(): number[] {
  const choices: number[] = [];
  const still = around(0);
  const rest = [1, 1.5, 3, 10].every((r) => [0.2, 1, 2].every((t) => Math.hypot(...still.vel(r * Math.sin(t), r * Math.cos(t))) < 1e-9));
  if (rest) choices.push(1);
  if (!rest) choices.push(2);
  // C：匀速时把球面压强沿前进方向加起来；前半边和后半边也各看一眼
  const push = overSphere((t) => -pressure(unit, 1, t) * Math.cos(t));
  const lopsided = [0.1, 0.5, 1].some((t) => Math.abs(pressure(unit, 1, t) - pressure(unit, 1, Math.PI - t)) > 1e-3);
  if (Math.abs(push) > 1e-3 || lopsided) choices.push(3);
  const ratio = energy(around(2)) / energy(unit);
  if (Math.abs(ratio - 2) < 0.01) choices.push(4);
  // E：停住时水给球面的冲量，和球自己的动量加起来；球和水一样密
  if ((1 + dragged) / 1 > 1.01) choices.push(5);
  return choices;
}

/** 秒摆一天走几秒：吊着密度 ball 的球，带动 k 倍的空气。照运动方程积分出周期，空气密度 air。 */
function dayOf(ball: number, air: number, k: number): number {
  const g = 9.81;
  const length = g / Math.PI ** 2;
  const pull = ((ball - air) * g) / ((ball + k * air) * length);
  const acc = (x: number): number => -pull * Math.sin(x);
  const h = 1e-4;
  let x = 0.001;
  let v = 0;
  let t = 0;
  // 从最高处放手，走到最低处是四分之一周期
  for (;;) {
    const x2 = x + (h / 2) * v;
    const v2 = v + (h / 2) * acc(x);
    const x3 = x + (h / 2) * v2;
    const v3 = v + (h / 2) * acc(x2);
    const x4 = x + h * v3;
    const v4 = v + h * acc(x3);
    const nx = x + (h / 6) * (v + 2 * v2 + 2 * v3 + v4);
    const nv = v + (h / 6) * (acc(x) + 2 * acc(x2) + 2 * acc(x3) + acc(x4));
    if (nx <= 0) {
      t += (h * x) / (x - nx);
      break;
    }
    [x, v, t] = [nx, nv, t + h];
  }
  return (86400 * 0.5) / t;
}

function bessel(): number {
  const late = (k: number): number => dayOf(8400, 1.2, k) - dayOf(1900, 1.2, k);
  // 相差的秒数对 k 几乎是一条直线：先割线，再核
  let [a, b] = [0, 2];
  let [fa, fb] = [late(a) - 41.2, late(b) - 41.2];
  for (let i = 0; i < 4 && Math.abs(fb) > 1e-7; i++) {
    const c = b - (fb * (b - a)) / (fb - fa);
    [a, fa, b, fb] = [b, fb, c, late(c) - 41.2];
  }
  // 第二种办法：直接用题面给的正比式，不做近似
  const slow = (ball: number, k: number): number => 86400 * Math.sqrt((ball - 1.2) / (ball + k * 1.2));
  const direct = rootsOf((k) => slow(8400, k) - slow(1900, k) - 41.2, 0, 3, 60)[0];
  agree(b, direct, '摆：一步步积分和正比式一致', 1e-4);
  check(Math.round(direct * 100) === 95, '摆：不作近似，两位有效数字也是 0.95');
  // 标准答案用的是空气很稀时的近似：空气密度和秒数一起缩小一万倍，看 k 趋于多少
  const thin = 1e-4;
  const lag = (ball: number, k: number): number => 86400 * Math.sqrt((ball - 1.2 * thin) / (ball + k * 1.2 * thin));
  const limit = rootsOf((k) => (lag(8400, k) - lag(1900, k)) / thin - 41.2, 0, 3, 60)[0];
  check(Math.abs(late(0) - 41.2) > 15, '摆：只扣浮力解释不了');
  return limit;
}

function eye(): number {
  const spots = rootsOf((t) => pressure(unit, 1, t), 0.01, Math.PI / 2, 300);
  check(spots.length === 1, '鱼眼：前半边只有一处');
  const angle = (spots[0] * 180) / Math.PI;
  // 快一倍再找一次，位置不变
  const quick = around(2);
  agree((rootsOf((t) => pressure(quick, 2, t), 0.01, Math.PI / 2, 300)[0] * 180) / Math.PI, angle, '鱼眼：和快慢无关', 1e-6);
  // 站在岸上看、忘了流动随时间变，只用 −v²/2，前半边没有零点；流速当成 sinθ（没有 3/2）则落在 90 度
  check(angle > 41 && angle < 43, '鱼眼：范围');
  return angle;
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.potential-flow',
  notes: {
    p1: '球里埋二十圈源，按球面上的法向流速定强度，球面压强加起来得带动的水；另由球外水的动能核。再由受力试出加速度',
    p2: '同一个数值流场：球速取 0、1、2，看水停没停、压强前后对不对称、动能几倍、刹车冲量是真空里的几倍',
    p3: '两颗球的摆各用四阶龙格-库塔积出周期，割线法试 k；另由题面的正比式不作近似解一次（0.9521）；填的是空气很稀时的极限值',
    p4: '同一个数值流场，跟着球看，沿球面找压强等于远处压强的角度；球速加倍再找一次',
  },
  compute() {
    return {
      p1: { type: 'number', value: ivory() },
      p2: { type: 'choice', value: stopped() },
      p3: { type: 'number', value: bessel() },
      p4: { type: 'number', value: eye() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
