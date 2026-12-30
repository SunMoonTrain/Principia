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
  // 水的密度取 1，球的密度 ball。受力对加速度是一次式，取两点定出根：重力减浮力，减去水顶它的力，等于球自己的惯性
  const ratioWith = (carried: number, ball: number): number => {
    const left = (x: number): number => ball - 1 - carried * x - ball * x;
    const real = left(0) / (left(0) - left(1));
    return (ball - 1) / ball / real;
  };
  // 带动多少水，由球面压强和由水的动能各得一份
  const byForce = (ball: number): number => ratioWith(dragged, ball);
  const byEnergy = (ball: number): number => ratioWith((2 * energy(unit)) / BALL, ball);
  const balls = [1.001, 1.01, 20 / 17, 1.9, 7.8, 19.3];
  balls.slice(1).forEach((b, i) => check(byForce(b) < byForce(balls[i]), '沉得下去的球：越重，错得越少'));
  agree(byForce(20 / 17), 1.425, '象牙球是 1.425 倍', 1e-6);
  // 球只比水重一点点：两个密度往 1 外推
  const top = 2 * byForce(1.0001) - byForce(1.0002);
  agree(2 * byEnergy(1.0001) - byEnergy(1.0002), top, '上限：由动能算和由压强算一致', 2e-3);
  check(balls.every((b) => byForce(b) < top), '到不了上限');
  check(byForce(1.2 / 1000) > 400, '浮得起来的球没有这个上限');
  return top;
}

/** 球沿轴从 0 走到 far（先加速后减速），一瞬间停住，再用另一种快慢退回来。跟着一小块水走，给出 [球在远端时, 退回以后] 的位置。 */
function thereAndBack(s0: number, z0: number): [number, number][] {
  const far = 4;
  let [s, z] = [s0, z0];
  const leg = (from: number, to: number, seconds: number, shape: (u: number) => number, slope: (u: number) => number, steps: number): void => {
    const h = seconds / steps;
    const rate = (t: number, a: number, b: number): [number, number] => {
      const u = t / seconds;
      const speed = ((to - from) * slope(u)) / seconds;
      const [us, uz] = unit.vel(a, b - (from + (to - from) * shape(u)));
      return [speed * us, speed * uz];
    };
    for (let i = 0; i < steps; i++) {
      const t = i * h;
      const a = rate(t, s, z);
      const b = rate(t + h / 2, s + (h / 2) * a[0], z + (h / 2) * a[1]);
      const c = rate(t + h / 2, s + (h / 2) * b[0], z + (h / 2) * b[1]);
      const d = rate(t + h, s + h * c[0], z + h * c[1]);
      s += (h / 6) * (a[0] + 2 * b[0] + 2 * c[0] + d[0]);
      z += (h / 6) * (a[1] + 2 * b[1] + 2 * c[1] + d[1]);
    }
  };
  // 去：从静止越走越快，到头时还有速度，一瞬间停住
  leg(0, far, 1, (u) => u * u, (u) => 2 * u, 300);
  const out: [number, number] = [s, z];
  // 回：匀速，慢二十倍
  leg(far, 0, 20, (u) => u, () => 1, 250);
  return [out, [s, z]];
}

function stopped(): number[] {
  const choices: number[] = [];
  const still = around(0);
  const rest = [1, 1.5, 3, 10].every((r) => [0.2, 1, 2].every((t) => Math.hypot(...still.vel(r * Math.sin(t), r * Math.cos(t))) < 1e-9));
  if (rest) choices.push(1);
  if (!rest) choices.push(2);
  // C：一瞬间掉头，水的动能不变；球面压强给水的冲量，等于附加质量乘速度的变化。看要不要为水多给
  const reversed = around(-1);
  const swap = overSphere((t) => -(reversed.phi(Math.sin(t), Math.cos(t)) - unit.phi(Math.sin(t), Math.cos(t))) * Math.cos(t)) / BALL;
  agree(energy(reversed), energy(unit), '掉头：水的动能不变', 1e-6);
  agree(Math.abs(swap), 2 * dragged, '掉头：要给两份', 1e-6);
  if (Math.abs(swap) < 1e-3) choices.push(3);
  // D：几小块水跟着走完来回
  const back = [[1.3, 1], [0.8, 2.5], [1.05, 0.2], [2, 3]].every(([s, z]) => {
    const [out, home] = thereAndBack(s, z);
    check(Math.hypot(out[0] - s, out[1] - z) > 0.01, '来回：去的时候水确实挪了');
    return Math.hypot(home[0] - s, home[1] - z) < 1e-4;
  });
  if (back) choices.push(4);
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
  // 空气多密、带动多少都不知道：每猜一个空气密度，就由相差 41.2 秒定出 k，再把黄铜球放进真空
  const gain = (air: number, day: (ball: number, air: number, k: number) => number, scale = 1): [number, number] => {
    const late = (k: number): number => (day(8400, air, k) - day(1900, air, k)) / scale;
    let [a, b] = [0, 2];
    let [fa, fb] = [late(a) - 41.2, late(b) - 41.2];
    for (let i = 0; i < 5 && Math.abs(fb) > 1e-7; i++) {
      const c = b - (fb * (b - a)) / (fb - fa);
      [a, fa, b, fb] = [b, fb, c, late(c) - 41.2];
    }
    return [(day(8400, 0, 0) - day(8400, air, b)) / scale, b];
  };
  // 一种办法照运动方程积分，一种直接用题面给的正比式，都不作近似
  const direct = (ball: number, air: number, k: number): number => 86400 * Math.sqrt((ball - air) / (ball + k * air));
  const [slow, k] = gain(1.2, dayOf);
  agree(slow, gain(1.2, direct)[0], '摆：一步步积分和正比式一致', 1e-4);
  check(Math.round(k * 100) === 95, '摆：空气取 1.2，倒推 k 约 0.95');
  for (const air of [0.6, 1, 1.3]) agree(gain(air, direct)[0], (41.2 * 1900) / 6500, '摆：空气多密都约掉', 1e-3);
  check(Math.abs(dayOf(8400, 0, 0) - dayOf(8400, 1.2, 0) - 6.17) < 0.02, '摆：只扣浮力是 6.2 秒');
  // 标准答案是空气很稀时的极限：空气密度和秒数一起缩小
  return gain(1.2e-4, direct, 1e-4)[0];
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
    p1: '球里埋二十圈源定出流场，带动的水由球面压强和由水的动能各算一次；试了几种密度的球，再往「只比水重一点点」外推',
    p2: '同一个数值流场：看水停没停；掉头前后由球面上的速度势算冲量；跟着四小块水走完一个来回（去和回的快慢不同）；刹车冲量和真空里比',
    p3: '两颗球的摆各用四阶龙格-库塔积出周期，由相差的秒数定带动的空气，再放进真空；另由题面的正比式不作近似解一次（12.05）；换几个空气密度，相差不到千分之一；填的是空气很稀时的极限值',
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
