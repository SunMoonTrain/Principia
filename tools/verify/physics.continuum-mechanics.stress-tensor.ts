// 独立验算 physics.continuum-mechanics.stress-tensor 的 p1–p4（简单题、中等题）。
// 不套讲解的「应力矢量等于张量乘法向量」和莫尔圆：选择题逐项算一块东西上的力；斜接的胶缝按两截胶合板的平衡，直接数胶缝有多大一片；
// 粮仓一薄层一薄层地加；库仑的砖柱把斜面的角度一个一个试过去，看谁最先撑不住。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.stress-tensor.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

const deg = Math.PI / 180;

/** 一根方柱，竖直的面上压 pv，左右的面上压 ph（都以压为正）。沿和水平面成 angle 的斜面切下一角，由这一角的平衡量出斜面上的压力和错开的力（每单位面积）。 */
function wedge(pv: number, ph: number, angle: number): { press: number; slip: number } {
  // 斜面取一个单位长，一角的水平边长 cos，竖直边长 sin；斜面给这一角的力必须和另外两条边上的力抵消
  const down = pv * Math.cos(angle);
  const side = ph * Math.sin(angle);
  return {
    press: down * Math.cos(angle) + side * Math.sin(angle),
    slip: Math.abs(down * Math.sin(angle) - side * Math.cos(angle)),
  };
}

function largestSlip(pv: number, ph: number): number {
  let best = 0;
  for (let a = 0; a <= 90; a += 0.1) best = Math.max(best, wedge(pv, ph, a * deg).slip);
  return best;
}

function deepSea(): number[] {
  const chosen: number[] = [];
  const rho = 1030;
  const g = 9.8;
  const p = 1.1e8;
  // A：杯壁里外都是同样的水，半个杯子的平衡给出沿壁的压力也是 p，哪个斜面上都没有错开的力，三个方向就一样地缩。
  // 对照：杯子要是封着口、里面留一个大气压，壁里就错得很厉害，样子保不住
  const cupWall = (pIn: number): number => (p * 0.04 ** 2 - pIn * 0.037 ** 2) / (0.04 ** 2 - 0.037 ** 2);
  const soaked = largestSlip(cupWall(p), p);
  const sealed = largestSlip(cupWall(1e5), 1e5);
  check(sealed > p, '里面留着空气的杯子，壁里错开的力超过一千个大气压');
  if (soaked < 1e-6 * p) chosen.push(1);
  // B：靠一层硬皮顶住：半径 10 厘米、皮厚 1 厘米，皮要受的力由半个球的平衡定；最强的皮革、骨头也就 1e8 帕上下
  const hoop = (p * Math.PI * 0.1 ** 2) / (Math.PI * (0.1 ** 2 - 0.09 ** 2));
  check(hoop > 5e8, '硬皮要受的力远超过骨头的强度');
  if (hoop < 1e8) chosen.push(2);
  // C：潜水器的圆壳，外面压 p，里面一个大气压。半个壳的平衡给出沿壳面的压力，和垂直壳面的比
  const [outer, inside] = [1.09, 0.97];
  const along = (p * outer ** 2 - 1e5 * inside ** 2) / (outer ** 2 - inside ** 2);
  if (largestSlip(along, 1e5) < 1e-3 * p) chosen.push(3);
  // D：里外一样大时，半个身子的平衡要皮出多大的力？是零，用不着里面多顶一把；里面大出百分之一，皮反而要去兜住
  const skin = (excess: number): number => (excess * Math.PI * 0.05 ** 2) / (2 * Math.PI * 0.05 * 0.001);
  const needsExcess = Math.abs(skin(0)) > 1;
  check(skin(0.01 * p) > 2e7, '里面大出百分之一，1 毫米厚的皮要受几十兆帕的拉');
  if (needsExcess) chosen.push(4);
  // E：漂在海底时，压强随深度的增加正好托住自己的重量，处处四面一样压；平放在甲板上，底面受自重，侧面没有东西顶着
  const height = 0.05;
  const onDeck = largestSlip(rho * g * height, 0);
  const afloat = largestSlip(p + rho * g * height, p + rho * g * height);
  if (onDeck > 100 && onDeck > 10 * afloat) chosen.push(5);
  return chosen;
}

/** 斜接的胶缝：板厚 1、宽 1，斜口顺着板伸出 run。拉力在这一片胶缝上分成正对着扯和沿缝错两份。 */
function scarf(sigma: number, run: number): number[] {
  const pull = sigma * 1; // 横截面积 1×1
  const area = Math.hypot(run, 1);
  // 胶缝的方向 (run, 1)/area，垂直它的方向 (1, −run)/area；拉力沿 (1, 0)
  const alongJoint = pull * (run / area);
  const acrossJoint = pull * (1 / area);
  agree(Math.hypot(alongJoint, acrossJoint), pull, '两份合起来是原来的拉力', 1e-12);
  return [acrossJoint / area, alongJoint / area];
}

/** 斜口由陡到平一点一点放长，找最后一个撑不住的地方，再二分。holds 说这个长度撑不撑得住。 */
function shortestSafe(holds: (run: number) => boolean): number {
  let bad = 0;
  for (let run = 0; run <= 40; run += 0.01) if (!holds(run)) bad = run;
  let good = bad + 0.01;
  for (let i = 0; i < 60; i++) {
    const mid = (bad + good) / 2;
    if (holds(mid)) good = mid;
    else bad = mid;
  }
  return good;
}

/** 一薄层一薄层地往上加麦子。返回底上的压强，长度以米、压强以「麦子一米高的重」作单位。 */
function silo(side: number, height: number, ratio: number): number {
  const n = 200000;
  const dz = height / n;
  let p = 0;
  for (let i = 0; i < n; i++) {
    // 这一层：上面压下来 p，自重 dz，四面墙托住 ratio·（这层中间的压强）·4·side·dz，除以底面积
    const mid = p + (dz - ((ratio * p * 4) / side) * dz) / 2;
    p += dz - ((ratio * mid * 4) / side) * dz;
  }
  return p;
}

/** 斜面和水平面成 angle 时，竖直的压力要加到多大（以 c 为单位）才错得开；错不开给无穷大。 */
function crushing(angle: number, friction: number): number {
  const { press, slip } = wedge(1, 0, angle);
  const spare = slip - friction * press;
  return spare > 0 ? 1 / spare : Infinity;
}

function weakest(friction: number): { angle: number; load: number } {
  let best = { angle: 0, load: Infinity };
  for (let i = 1; i < 90000; i++) {
    const angle = i / 1000;
    const load = crushing(angle * deg, friction);
    if (load < best.load) best = { angle, load };
  }
  return best;
}

const verification: Verification = {
  lesson: 'physics.continuum-mechanics.stress-tensor',
  notes: {
    p1: 'A、D 切下一角看斜面上有没有错开的力；B、C 用半个球的平衡算皮、壳要受多大的力；E 比较甲板上（侧面没有东西顶着）和漂着时错开的力',
    p2: '数胶缝有多大一片，把拉力沿缝、垂直缝分开，各除以这一片的面积；斜口一点一点放长，看从哪里起一直撑得住，再和解二次不等式的根比',
    p3: '一薄层一薄层地加麦子；小木箱 40 公斤、192 公斤时和扬森量到的 30、60 公斤比，再和手解的式子比',
    p4: '斜面的角度每 0.001 度试一个，找最先错开的；有摩擦、没有摩擦各找一次',
  },
  compute() {
    const noPeel = shortestSafe((run) => scarf(60, run)[0] <= 5);
    const both = shortestSafe((run) => scarf(60, run)[0] <= 5 && scarf(60, run)[1] <= 10);
    agree(noPeel, Math.sqrt(60 / 5 - 1), '只防扯开：1 + x² = 12', 1e-9);
    agree(both, (6 + Math.sqrt(36 - 4)) / 2, '两样都防：x² − 6x + 1 = 0 的大根', 1e-9);
    // 只防错开时，很陡的斜口也行，可是扯开防不住
    check(scarf(60, 0.1)[1] < 10 && scarf(60, 0.1)[0] > 5, '很陡的斜口不错开，却会扯开');

    // 小木箱：麦子一立方米 800 公斤，看秤上的数对不对得上
    const box = (mass: number): number => silo(0.4, mass / (800 * 0.16), 0.2) * 800 * 0.16;
    agree(box(192), 64 * (1 - Math.exp(-3)), '小木箱 192 公斤和手解的式子', 1e-8);
    agree(box(40), 30, '小木箱 40 公斤', 0.03);
    agree(box(192), 60, '小木箱 192 公斤', 0.03);
    const [half, full] = [silo(4, 12.5, 0.2), silo(4, 25, 0.2)];
    agree(full, 5 * (1 - Math.exp(-5)), '粮仓的底压和手解的式子', 1e-8);

    const brick = weakest(0.75);
    const smooth = weakest(0);
    agree(smooth.angle, 45, '没有摩擦时沿 45 度错开', 1e-6);
    agree(Math.tan(brick.angle * deg), 2, '有摩擦时斜面的正切', 1e-3);

    return {
      p1: { type: 'choice', value: deepSea() },
      p2: { type: 'tuple', value: [noPeel, both] },
      p3: { type: 'tuple', value: [box(192), (full / half - 1) * 100, (full / 25) * 100] },
      p4: { type: 'tuple', value: [Math.atan(2) / deg, smooth.load > 0 ? brick.load / smooth.load : NaN] },
    };
  },
};

export default verification;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
