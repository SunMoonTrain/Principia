// 独立验算 physics.continuum-mechanics.griffith-cracks 的 p1–p4（简单题、中等题）。
// 不套讲解里的 πσ²a/E、4σa/E 和 √(2Eγ/πa)：
// 裂纹切成许多小段，每段张开多少由「裂开的两面上不受力」这一组方程解出来（一段均匀张开的缝在旁边造成的应力是已知的弹性解），
// 放出的能量由张开的面积算，再让裂纹长一点点、比前后两次的能量，得到走一平方米到手多少。
// 揭胶带看拉着的那一头在平面上走了多远；水和空气一小步一小步地胀。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.griffith-cracks.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, solveLinear } from './physics.newtonian-mechanics._nm.ts';

/** 每段一样长的 n 段，全长 length、模量 1、远处拉应力 1 的薄板：各段张开多少。 */
function opening(length: number, n: number): number[] {
  const half = length / n / 2;
  const centre = (i: number): number => (2 * i + 1) * half - length / 2;
  const rows = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_unused, j) => {
      const x = centre(i) - centre(j);
      return (1 / (x + half) - 1 / (x - half)) / (4 * Math.PI);
    }),
  );
  return solveLinear(rows, new Array<number>(n).fill(1));
}

/** 薄板每米厚放出的能量（模量 1、拉应力 1）：合拢时力从零加到 1，平均一半，乘张开的面积。两种粗细外推到无穷细。 */
function released(length: number): number {
  const energy = (n: number): number => (opening(length, n).reduce((s, d) => s + d, 0) * (length / n)) / 2;
  return 2 * energy(160) - energy(80);
}

/** 裂纹从 length 再走一平方米到手多少（模量 1、拉应力 stress）。 */
function gain(length: number, stress: number): number {
  const step = length * 0.01;
  return ((released(length + step) - released(length - step)) / (2 * step)) * stress ** 2;
}

/** 拉应力 stress 下，走一平方米要付 price 时，刚好跑得动的全长。 */
function critical(stress: number, price: number, guess: number): number {
  const logged = bisectN((s) => gain(Math.exp(s), stress) - price, Math.log(guess / 50), Math.log(guess * 50), 40);
  return Math.exp(logged);
}

/** 裂纹正前方离尖头 distance 处的应力（全长 1，远处 1）。 */
function ahead(distance: number): number {
  const n = 400;
  const half = 1 / n / 2;
  return opening(1, n).reduce((sum, d, j) => {
    const x = 0.5 + distance - ((2 * j + 1) * half - 0.5);
    return sum - (d * (1 / (x + half) - 1 / (x - half))) / (4 * Math.PI);
  }, 1);
}

function bell(): number[] {
  const price = gain(1, 1); // 全长 1、应力 1 正好跑得动
  const chosen: number[] = [];

  // A：长不变、尖头照旧。缝宽没有进这笔账（多挖掉一点料，板只会更软），要的拉力不会变大
  const needed = bisectN((s) => gain(1, s) - price, 0.5, 2, 40);
  if (needed > 1.02) chosen.push(1);

  // B：尖头前面越近应力越大，没有上限；圆孔边上是有限的数（扁孔两头的圆越大越小，取半径是半长的 1%、10%）
  const near = [0.04, 0.01].map(ahead);
  check(near[1] > 1.6 * near[0], '离尖头越近越大');
  const edge = (radius: number): number => 1 + 2 * Math.sqrt(0.5 / radius);
  if (edge(0.005) > edge(0.05) && Number.isFinite(edge(0.005))) chosen.push(2);

  // C：从前没事只说明从前不够付。取从前是八成的裂纹，长一倍就够了
  const before = gain(0.8, 1) < price;
  const after = gain(1.6, 1) < price;
  if (!before || after) chosen.push(3);

  // D：应力减半，容得下的全长变成几倍
  const longer = critical(0.5, price, 2);
  agree(longer, 4, '应力减半', 2e-3);
  if (Math.abs(longer - 4) < 0.05) chosen.push(4);

  // E：壁厚 t，到手和要付的都乘 t
  const thick = (t: number): number =>
    bisectN((s) => gain(Math.exp(s), 1) * t - price * t, Math.log(0.3), Math.log(5), 40);
  if (Math.abs(Math.exp(thick(2)) / Math.exp(thick(1)) - 2) < 0.05) chosen.push(5);
  return chosen;
}

/** 裂口从 0 走到 1，胶带揭开的一头被拉着往 angle 方向走，手沿自己的方向走了多远。 */
function handTravel(angle: number): number {
  // 粘着的一段从裂口往 +x 伸。揭开的一段长 free，从裂口起沿 angle 方向（从 +x 量起）绷直
  const end = (front: number): [number, number] => {
    const free = 5 + front;
    return [front + free * Math.cos(angle), free * Math.sin(angle)];
  };
  const [from, to] = [end(0), end(1)];
  return (to[0] - from[0]) * Math.cos(angle) + (to[1] - from[1]) * Math.sin(angle);
}

function tape(): number {
  // 一头垂直往上：手走 1；翻过来往前（+x，粘着的那一边）：手走 2
  const paid = 3 * handTravel(Math.PI / 2);
  return paid / handTravel(0);
}

/** 泡上全长 0.54 英寸、482 磅每平方英寸，定出要付的数，再算棒（微米）、丝（纳米）里的全长。 */
function hidden(): number[] {
  const price = gain(0.54, 482);
  const rod = critical(24900, price, 2e-4);
  const fibre = critical(491000, price, 5e-7);
  return [rod * 25.4e3, fibre * 25.4e6];
}

/** 水一小步一小步地降压，胀出多少升；空气一小步一小步地胀，剩百分之几。 */
function tank(): number[] {
  const atmosphere = 1.013e5;
  const steps = 200000;
  let water = 100;
  // 体积模量照定义用原来的体积；按每一步当时的体积算只差十万分之一
  for (let i = 0; i < steps; i++) water += (100 * ((0.56 * atmosphere) / steps)) / 2.2e9;

  let pressure = 1.56;
  for (let i = 0; i < steps; i++) {
    const volume = 100 + (i + 0.5) / steps;
    pressure -= (pressure / volume) * (1 / steps); // 冷热不变，压强乘体积不变
  }
  return [(water - 100) * 1000, ((pressure - 1) / 0.56) * 100];
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.griffith-cracks',
  notes: {
    p1: '裂纹切成 80、160 小段解张开的样子，由前后两次的能量得到手的数，逐项判：缝宽、应力减半、长一倍、厚一倍；B 另比尖头前越近越大的应力和扁孔边有限的应力',
    p2: '量拉着的一头在自己拉的方向上走了多远：垂直时走 1，翻过来走 2，付的一样',
    p3: '用同一套小段解法，由泡的一组数定出要付的数，再用二分法找棒、丝里刚好跑得动的全长',
    p4: '水按体积模量分二十万步降压；空气按压强乘体积不变分二十万步胀开',
  },
  compute() {
    return {
      p1: { type: 'choice', value: bell() },
      p2: { type: 'number', value: tape() },
      p3: { type: 'tuple', value: hidden() },
      p4: { type: 'tuple', value: tank() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
