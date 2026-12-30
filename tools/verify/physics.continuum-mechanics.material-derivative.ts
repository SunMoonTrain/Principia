// 独立验算 physics.continuum-mechanics.material-derivative 的 p1–p4（简单题、中等题）。
// 不引讲解的物质导数、流线和迹线的式子：血一下一下地跳着加；风暴、气球、站着的人各自一小步一小步地挪，
// 看谁在什么时候在雨里；气温场由各站的读数和气球的读数倒着试出来，再让车在里面骑一小时；灰由源头顺着走，再倒推。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.material-derivative.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

type P2 = [number, number];

/** 一天里一下一下地跳，每跳加一次。单位公斤。 */
function bloodPerDay(gramsPerBeat: number, beatsPerHalfHour: number): number {
  let grams = 0;
  for (let half = 0; half < 48; half++) for (let beat = 0; beat < beatsPerHalfHour; beat++) grams += gramsPerBeat;
  return grams / 1000;
}

const MILES = 430;
const WIND = -50; // 沿「西南 → 东北」的直线量，费城在 0，波士顿在 430；东北风往负方向吹

/** 暴风雨前沿 7 点到费城、11 点到波士顿，宽 width；某人从 start 起以 speed 走，前沿碰上他以后，他在雨里待几小时。 */
function hoursInStorm(width: number, start: number, speed: number): number {
  const dt = 1e-4;
  const storm = MILES / 4;
  let inside = 0;
  for (let i = 0; i * dt < 40; i++) {
    const t = i * dt;
    const front = storm * t;
    const x = start + speed * t;
    if (x <= front && x >= front - width) inside += dt;
  }
  return inside;
}

function storm(): number[] {
  const choices: number[] = [];
  // A：设的风和雨区的走法里，费城 7 点、波士顿 11 点见到前沿，同时处处是东北风，两份记录并存，所以 A 错
  const bostonAt = rootsOf((t) => (MILES / 4) * t - MILES, 0, 10)[0];
  agree(bostonAt, 4, '前沿 11 点到波士顿', 1e-9);
  const together = bostonAt > 0 && WIND < 0;
  if (!together) choices.push(1);
  // B：气球 4 小时后的位置
  let balloon = 0;
  for (let i = 0; i < 4000; i++) balloon += WIND * 0.001;
  if (Math.abs(balloon + 200) < 1 && Math.abs(balloon - MILES) > MILES) choices.push(2);
  // C：7 点在费城的空气 11 点在不在波士顿
  if (Math.abs(balloon - MILES) < 1) choices.push(3);
  // D：几种宽度的雨区，气球都比站着的人先出来
  const shorter = [100, 300, 800].map((w) => {
    const still = hoursInStorm(w, 0, 0);
    const adrift = hoursInStorm(w, 0, WIND);
    agree(still, w / 107.5, `宽 ${w} 公里的雨区扫过站着的人`, 2e-3);
    return adrift < still;
  });
  if (shorter.every(Boolean)) choices.push(4);
  // E：雨区的样子只能跟着风走吗？上面的走法里雨区每小时 107.5 公里，和风反向，四小时就到
  if (bostonAt > 8) choices.push(5);
  return choices;
}

/** 气温场 T = t + g·x（每小时、每公里），试出让气球读数不变的 g，再让车在里面骑。 */
function bicycle(): number {
  const T = (g: number, x: number, t: number): number => t + g * x;
  const ride = (g: number, from: number, speed: number, t0: number): number => {
    let x = from;
    const steps = 10000;
    for (let i = 0; i < steps; i++) x += speed / steps;
    return T(g, x, t0 + 1) - T(g, from, t0);
  };
  const g = rootsOf((k) => ride(k, 0, 20, 0), -1, 1)[0];
  check(g < 0, '气球前方更冷');
  const early = ride(g, 20, -15, 1);
  agree(early, ride(g, 12, -15, 5), '什么时候出发、从哪里出发都一样', 1e-9);
  return early;
}

/** 从原点放灰，照三段风走 60 小时；再从落点按最后的风直着倒推 60 小时，量离原点多远。单位公里。 */
function fallout(): number {
  const winds: P2[] = [
    [-6, 3],
    [-2, 5],
    [1, 5],
  ];
  const minute = 60;
  let at: P2 = [0, 0];
  for (const w of winds) for (let i = 0; i < 20 * 60; i++) at = [at[0] + w[0] * minute, at[1] + w[1] * minute];
  const last = winds[2];
  for (let i = 0; i < 60 * 60; i++) at = [at[0] - last[0] * minute, at[1] - last[1] * minute];
  return Math.hypot(at[0], at[1]) / 1000;
}

const verification: Verification = {
  lesson: 'physics.continuum-mechanics.material-derivative',
  notes: {
    p1: '48 个半小时，每个半小时 1000 下，一下一下加 3.9 克',
    p2: '雨区、气球、站着的人沿一条直线一小步一小步挪；D 用宽 100、300、800 公里的雨区各试一次',
    p3: '气温写成 t + g·x，试出让气球读数不变的 g，再让车逆风骑一小时，读两头的差；换出发的时刻、地点再试',
    p4: '从源头顺着三段风走到落点，再按最后一段风直着倒推 60 小时，量离源头多远',
  },
  compute() {
    return {
      p1: { type: 'number', value: bloodPerDay(3.9, 1000) },
      p2: { type: 'choice', value: storm() },
      p3: { type: 'number', value: bicycle() },
      p4: { type: 'number', value: fallout() },
    };
  },
};

export default verification;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
