// 独立验算 math.representation-theory.lorentz-group 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 陀螺主要不靠「两个推进相乘、拆出一个转动」来算（p2、p3 另用它对照），改为沿着飞船在时空里的路线搬运：
// 四维速度 u 随固有时改变，陀螺 S 始终和 u 正交、自己不另外转，满足 dS/dτ = (S·a)u（a = du/dτ，c = 1，
// 空间分量取正号的度规）。发动机朝哪边喷，用一起搬运的三根轴定；直着刹住时方向按地面定。
// 单独运行：npx tsx tools/verify/math.representation-theory.lorentz-group.ts

import { fileURLToPath } from 'node:url';
import { det, identity, matMul, type Mat, type Vec } from './math.linear-algebra._la.ts';
import { rootsOf, runVerification, type Verification } from './lib.ts';

const degree = Math.PI / 180;
/** 度规：时间分量取负号，空间分量取正号。分量次序 (t, 东, 北, 上)。 */
const inner = (a: Vec, b: Vec): number => -a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
const plus = (a: Vec, b: Vec, k: number): Vec => a.map((x, i) => x + k * b[i]);
const near = (x: number, y: number, tol: number, what: string): void => {
  if (!(Math.abs(x - y) <= tol)) throw new Error(`${what}：${x} 和 ${y} 对不上`);
};
/** 把角折到 (−180, 180] 度。 */
const fold = (a: number): number => a - 360 * Math.ceil((a - 180) / 360);

/** 飞船的状态：四维速度，和三根跟着走、自己不转的轴（东、北、上，出发时和地面的重合）。 */
interface Ship {
  u: Vec;
  axes: Vec[];
}
const atRest = (): Ship => ({ u: [1, 0, 0, 0], axes: [[0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]] });

/** 四阶龙格–库塔走固有时 tau；push 由当时的状态给出四维加速度。 */
function travel(ship: Ship, tau: number, steps: number, push: (s: Ship, t: number) => Vec): Ship {
  const slope = (s: Ship, t: number): Ship => {
    const a = push(s, t);
    return { u: a, axes: s.axes.map((e) => s.u.map((x) => x * inner(e, a))) };
  };
  const move = (s: Ship, d: Ship, k: number): Ship => ({ u: plus(s.u, d.u, k), axes: s.axes.map((e, i) => plus(e, d.axes[i], k)) });
  const h = tau / steps;
  let s = ship;
  for (let k = 0; k < steps; k++) {
    const t = k * h;
    const k1 = slope(s, t);
    const k2 = slope(move(s, k1, h / 2), t + h / 2);
    const k3 = slope(move(s, k2, h / 2), t + h / 2);
    const k4 = slope(move(s, k3, h), t + h);
    s = move(move(move(move(s, k1, h / 6), k2, h / 3), k3, h / 3), k4, h / 6);
  }
  near(inner(s.u, s.u), -1, 1e-6, '四维速度的长度');
  return s;
}

/** 发动机朝船上的方位角 angle（从东往北量）推，加速度取 1，直到快度增加 atanh(speed)。 */
const burn = (ship: Ship, speed: number, angle: number): Ship =>
  travel(ship, Math.atanh(speed), 400 * Math.max(1, Math.ceil(Math.atanh(speed) - 1)), (s) => plus(s.axes[0].map((x) => x * Math.cos(angle)), s.axes[1], Math.sin(angle)));

/** 直着刹住：地面看速度的方向不变，速率一直减到 0。 */
function stop(ship: Ship): Ship {
  const p = Math.hypot(ship.u[1], ship.u[2], ship.u[3]);
  const n = ship.u.slice(1).map((x) => x / p);
  const steps = 800 * Math.max(1, Math.ceil(Math.asinh(p) / 3)); // 越快，刹得越久，步数跟着加
  const done = travel(ship, Math.asinh(p), steps, (s) => {
    const q = Math.hypot(s.u[1], s.u[2], s.u[3]);
    return [-q, ...n.map((x) => -x * s.u[0])];
  });
  near(done.u[0], 1, 1e-7, '刹住以后的四维速度');
  return done;
}

/** 刹住以后，指北的陀螺偏了多少度，偏东为正。 */
function tilt(ship: Ship): number {
  const north = stop(ship).axes[1];
  near(north[0], 0, 1e-6, '刹住以后陀螺的时间分量');
  return Math.atan2(north[1], north[2]) / degree;
}
/** 地面看飞船往哪边飞；飞船照自己的轴看地面往哪边退，再反过来。都从东往北量，单位度。 */
const groundSays = (s: Ship): number => Math.atan2(s.u[2], s.u[1]) / degree;
const shipSays = (s: Ship): number => {
  const ground: Vec = [1, 0, 0, 0];
  return Math.atan2(-inner(ground, s.axes[1]), -inner(ground, s.axes[0])) / degree;
};

// ---------------------------------------------------------------------------
// p1：把每种改法作用在四个基本事件上，得到新录像的坐标 = M·旧坐标。反过来问：有没有一个观察者
// 照实拍到它。他的钟的走向、三根轴，是旧坐标里的四个矢量（M 的逆的四列）。要求：钟的走向类时、指向将来；
// 换到随他静止以后，三根轴的混合积是 +1（右手系）。换到静止系用四维矢量投影来做，不看 M 的行列式。
// ---------------------------------------------------------------------------

function p1Options(): number[] {
  const diag = (...d: number[]): Mat => identity(4).map((r, i) => r.map((x) => x * d[i]));
  const back = diag(-1, 1, 1, 1);
  const leftRight = diag(1, -1, 1, 1);
  const upDown = diag(1, 1, 1, -1);
  const swap: Mat = [[1, 0, 0, 0], [0, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 1]];
  const ship: Mat = [[1.25, -0.75, 0, 0], [-0.75, 1.25, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]]; // 0.6c：γ = 1.25
  const options: Mat[][] = [[back, leftRight], [leftRight, upDown], [back, ship, back], [swap, upDown], [leftRight, ship]];
  return options.flatMap((moves, i) => {
    const M = moves.reduce((acc, m) => matMul(m, acc), identity(4));
    // 逆用度规写出：M 的逆 = G Mᵀ G。
    const g = [-1, 1, 1, 1];
    const frame = [0, 1, 2, 3].map((j) => [0, 1, 2, 3].map((k) => g[k] * M[j][k] * g[j]));
    const [clock, ...axes] = frame;
    near(inner(clock, clock), -1, 1e-12, 'p1 钟的走向');
    axes.forEach((e, a) => axes.forEach((f, b) => near(inner(e, f), a === b ? 1 : 0, 1e-12, 'p1 轴')));
    if (clock[0] < 0) return [];
    // 沿直路把他的速度减到 0，三根轴跟着搬回来，再量混合积。
    const p = Math.hypot(...clock.slice(1));
    const home = p < 1e-12 ? axes : axes.map((e) => plus(e, plus(clock, [1, 0, 0, 0], 1), inner(e, [1, 0, 0, 0]) / (1 + clock[0])));
    home.forEach((e) => near(e[0], 0, 1e-12, 'p1 搬回来的轴'));
    return det(home.map((e) => e.slice(1))) > 0 ? [i + 1] : [];
  });
}

// ---------------------------------------------------------------------------
// p2：电子匀速绕圈，速率 1/274。沿圆轨道的世界线搬运三根轴，走满一圈，速度回到原样，
// 量轴歪了多少圈，乘 1.6 ns 里绕的圈数。另用推进矩阵一小步一小步乘出来对照。
// 再用 0.3 倍光速查：直接搬运两圈的歪角是一圈的两倍，两种算法也一致。
// ---------------------------------------------------------------------------

function lapTilt(speed: number, laps: number): number {
  const g = 1 / Math.sqrt(1 - speed * speed);
  // 半径取 1：地面角速度 speed，固有时角速度 g·speed。
  const w = g * speed;
  const start: Ship = { u: [g, 0, g * speed, 0], axes: [[0, 1, 0, 0], [g * speed, 0, g, 0], [0, 0, 0, 1]] };
  const end = travel(start, (2 * Math.PI * laps) / w, 4000 * laps, (_s, t) => [0, -g * speed * w * Math.cos(w * t), -g * speed * w * Math.sin(w * t), 0]);
  // 电子逆时针绕；角从第一根轴往第二根轴量，结果按圈计。
  return Math.atan2(inner(end.axes[0], start.axes[1]), inner(end.axes[0], start.axes[0])) / (2 * Math.PI);
}

/** 另一种算法：速度的端点沿圆上一圈 n 边形走，每一步乘一个推进矩阵，把每步多出的转角加起来（圈）。 */
function lapTiltByBoosts(speed: number, n: number): number {
  const boost = (x: number, y: number): Mat => {
    const g = 1 / Math.sqrt(1 - x * x - y * y);
    const k = (g * g) / (1 + g);
    return [[g, -g * x, -g * y], [-g * x, 1 + k * x * x, k * x * y], [-g * y, k * x * y, 1 + k * y * y]];
  };
  // 从速度 v0 的惯性系（轴和地面平行）走到 v1 的惯性系（也和地面平行）：B(v1)·B(−v0) = 转动·推进。
  const step = (2 * Math.PI) / n;
  const M = matMul(boost(speed * Math.cos(step), speed * Math.sin(step)), boost(-speed, 0));
  const small = [-M[0][1] / M[0][0], -M[0][2] / M[0][0]];
  const R = matMul(M, boost(-small[0], -small[1]));
  near(R[0][1], 0, 1e-9, 'p2 拆出的转动');
  return (n * Math.atan2(R[2][1], R[1][1])) / (2 * Math.PI);
}

function p2Turns(): number {
  near(lapTilt(0.3, 2), 2 * lapTilt(0.3, 1), 1e-9, 'p2 两圈');
  near(Math.abs(lapTiltByBoosts(0.3, 4000)), Math.abs(lapTilt(0.3, 1)), 1e-6, 'p2 两种算法，0.3 倍光速');
  const oneLap = lapTilt(1 / 274, 1);
  if (oneLap >= 0) throw new Error('p2：轴应当和绕圈的方向相反');
  const laps = 8.22e14 * 1.6e-9;
  near(Math.abs(lapTiltByBoosts(1 / 274, 1000)) * laps, Math.abs(oneLap) * laps, 1e-3, 'p2 两种算法');
  return Math.abs(oneLap) * laps;
}

// ---------------------------------------------------------------------------
// p3：先往东、再照船上看往正北，两次加到同样的速率，直着刹住，量陀螺偏了多少；二分出偏东 45 度的速率，
// 再把速率一路推近光速，外推歪角的极限。
// 对照：两次 0.6c 时偏东约 12.68 度，合速率约 0.768c。
// ---------------------------------------------------------------------------

const twoBurns = (speed: number, turn = Math.PI / 2, first = 0): Ship => burn(burn(atRest(), speed, first), speed, first + turn);

function p3Speed(): number {
  const six = twoBurns(0.6);
  near(tilt(six), 12.68, 0.005, 'p3 0.6c 的歪角');
  near(Math.sqrt(1 - 1 / six.u[0] ** 2), Math.sqrt(0.5904), 1e-8, 'p3 0.6c 的合速率');
  const found = rootsOf((v) => tilt(twoBurns(v)) - 45, 0.05, 0.96, 40);
  if (found.length !== 1) throw new Error(`p3：有 ${found.length} 个根`);
  near(tiltByMatrices(found[0]), 45, 1e-5, 'p3 两种算法');
  return found[0];
}

/** 另一种算法：两个推进矩阵相乘，照合速度直着推回去，剩下的转动读出角（度）。 */
function tiltByMatrices(v: number): number {
  const g = 1 / Math.sqrt(1 - v * v);
  const east: Mat = [[g, -g * v, 0], [-g * v, g, 0], [0, 0, 1]];
  const north: Mat = [[g, 0, -g * v], [0, 1, 0], [-g * v, 0, g]];
  const M = matMul(north, east);
  const [x, y] = [-M[0][1] / M[0][0], -M[0][2] / M[0][0]];
  const G = M[0][0];
  const k = (G * G) / (1 + G);
  const back: Mat = [[G, G * x, G * y], [G * x, 1 + k * x * x, k * x * y], [G * y, k * x * y, 1 + k * y * y]];
  const R = matMul(M, back);
  return Math.atan2(R[2][1], R[2][2]) / degree;
}

/** 越推越狠时的极限：把速率一路推近光速，歪角一直变大、一直不到极限，离极限的差随 1/γ 变小，外推出极限。 */
function p3Limit(): number {
  const samples = [1.5, 2.5, 3.5].map((rapidity) => {
    const v = Math.tanh(rapidity);
    const angle = tilt(twoBurns(v));
    near(angle, tiltByMatrices(v), 1e-3, 'p3 快速时两种算法');
    return angle;
  });
  // 离极限的差照快度的 e 的负一次、负三次……展开。先消去第一项，再消去第二项。再快，舍入误差就大了。
  const first = (i: number): number => (Math.E * samples[i + 1] - samples[i]) / (Math.E - 1);
  const cube = Math.E ** 3;
  const limit = (cube * first(1) - first(0)) / (cube - 1);
  if (limit - samples[2] > 10) throw new Error(`p3：外推太远 ${limit - samples[2]}`);
  samples.forEach((a, i) => {
    if (a >= limit || (i > 0 && a <= samples[i - 1])) throw new Error('p3：歪角应当一直变大、又不到极限');
  });
  near(limit, Math.round(limit), 0.05, 'p3 极限是整数');
  return Math.round(limit);
}

// ---------------------------------------------------------------------------
// p4：真的造出几趟航行，使两份电报正好是题面那两个方向，再直着刹住、量陀螺。
// 第一种：两次推进，夹角取几个值，速率二分到两边报的方向差 22 度，再把整趟航行转到地面看东偏北 40 度。
// 第二种：开头多一次随便的推进。几趟航行的速率、次数都不一样，偏角应当一样。
// ---------------------------------------------------------------------------

function p4Tilt(): number {
  const [ground, ship] = [40, 62];
  const results: number[] = [];
  const trips: ((v: number, first: number) => Ship)[] = [
    (v, first) => twoBurns(v, 90 * degree, first),
    (v, first) => twoBurns(v, 120 * degree, first),
    (v, first) => burn(twoBurns(v, 70 * degree, first), 0.5, first + 2.5),
  ];
  for (const trip of trips) {
    const gap = (v: number): number => fold(shipSays(trip(v, 0)) - groundSays(trip(v, 0)));
    for (const v of rootsOf((x) => gap(x) - (ship - ground), 0.1, 0.96, 40)) {
      const flight = trip(v, (ground - groundSays(trip(v, 0))) * degree);
      near(fold(groundSays(flight) - ground), 0, 1e-6, 'p4 地球的电报');
      near(fold(shipSays(flight) - ship), 0, 1e-6, 'p4 飞船的电报');
      results.push(tilt(flight));
    }
  }
  if (results.length < 3) throw new Error(`p4：只造出 ${results.length} 趟`);
  results.forEach((r) => near(r, results[0], 1e-5, 'p4 各趟的偏角'));
  return results[0];
}

export const verification: Verification = {
  lesson: 'math.representation-theory.lorentz-group',
  notes: {
    p1: '由改法反求拍摄者的钟和三根轴：钟要指向将来，把他沿直路减速到静止以后，三根轴的混合积要是 +1。',
    p2: '沿 1/274 倍光速的圆轨道数值搬运不自转的轴，走满一圈量歪了多少圈，乘 1.6 ns 里的圈数；另把一圈切成一千步，用推进矩阵相乘再算一遍；都不用低速近似。',
    p3: '沿飞船的路线数值搬运陀螺（两次推进、直着刹住），二分出偏东 45 度的速率；快度取 1.5 到 3.5 时歪角一直变大，外推出极限 90 度。两处都用矩阵相乘再算一遍。0.6c 时偏 12.68 度、合速率 0.768c。',
    p4: '造出三趟推进次数、速率都不同的航行，两份电报都正好是题面的方向，数值搬运陀螺、刹住再量，偏角都一样。',
  },
  compute() {
    return {
      p1: { type: 'choice', value: p1Options() },
      p2: { type: 'number', value: p2Turns() },
      p3: { type: 'tuple', value: [p3Speed(), p3Limit()] },
      p4: { type: 'number', value: Math.round(p4Tilt() * 1e4) / 1e4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
