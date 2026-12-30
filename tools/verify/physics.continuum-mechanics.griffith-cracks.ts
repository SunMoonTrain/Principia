// 独立验算 physics.continuum-mechanics.griffith-cracks 的 p1–p4（简单题、中等题）。
// 不套讲解里的 1+2√(a/ρ)、πσ²a/E、4σa/E 和 √(2Eγ/πa)：
// 裂纹切成许多小段，每段张开多少由「裂开的两面上不受力」这一组方程解出来（一段均匀张开的缝在旁边造成的应力是已知的弹性解），
// 放出的能量由张开的面积算，再让裂纹长一点点、比前后两次的能量，得到走一平方米到手多少。
// 椭圆孔尖端的应力由孔边不受力解复势得到。揭胶带看拉着的那一头在平面上走了多远；水和空气一小步一小步地胀。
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

/**
 * 椭圆孔尖端的应力（远处竖着拉，应力 1）。横着的半长 a，尖端曲率半径 rho。
 * 把孔外面的平面映到单位圆外面：z = R(ζ + m/ζ)。两个复势的系数当未知数，由「孔边不受力」解出来，不用现成的倍数公式。
 */
function tipStress(a: number, rho: number): number {
  const b = Math.sqrt(a * rho); // 椭圆尖端的曲率半径是 b²/a
  const m = (a - b) / (a + b); // R 取 1
  const terms = 6;
  const points = 60;
  // φ = ζ/4 + Σ p_n ζ^-n，z'ψ = ζ/2 + q_0 + Σ q_n ζ^-n；孔边：φ·conj(z') + z·conj(φ') + conj(z'ψ) = K·conj(z')
  const count = 2 * terms + 2;
  const rows: number[][] = [];
  const rhs: number[] = [];
  for (let k = 0; k < points; k++) {
    const t = (2 * Math.PI * (k + 0.5)) / points;
    // 单位圆上 ζ^n = cos nt + i sin nt；下面按实部、虚部各列一条
    for (const wave of [Math.cos, Math.sin]) {
      const at = (n: number): number => wave(n * t);
      const row = new Array<number>(count).fill(0);
      for (let n = 1; n <= terms; n++) {
        // p_n ζ^-n · (1 - mζ²) + (ζ + m/ζ) · (-n p_n ζ^{n+1})
        row[n - 1] = at(-n) - m * at(2 - n) - n * (at(n + 2) + m * at(n));
        row[terms + n - 1] = at(n);
      }
      row[2 * terms] = at(0);
      row[2 * terms + 1] = -(at(0) - m * at(2));
      rows.push(row);
      // 已知的部分：ζ/4·(1 - mζ²) + (ζ + m/ζ)/4 + ζ^-1/2
      rhs.push(-((at(1) - m * at(3)) / 4 + (at(1) + m * at(-1)) / 4 + at(-1) / 2));
    }
  }
  const normal = Array.from({ length: count }, (_, i) =>
    Array.from({ length: count }, (_unused, j) => rows.reduce((sum, r) => sum + r[i] * r[j], 0) + (i === j ? 1e-12 : 0)),
  );
  const x = solveLinear(normal, Array.from({ length: count }, (_, i) => rows.reduce((sum, r, k) => sum + r[i] * rhs[k], 0)));
  const residual = Math.max(...rows.map((r, k) => Math.abs(r.reduce((sum, c, i) => sum + c * x[i], 0) - rhs[k])));
  check(residual < 1e-6, '孔边不受力');
  // 孔边沿着边的应力是 4Re(φ'/z')，尖端在 ζ = 1
  const slope = 0.25 - x.slice(0, terms).reduce((sum, p, i) => sum + (i + 1) * p, 0);
  return (4 * slope) / (1 - m);
}

function bell(): number {
  agree(tipStress(1, 1), 3, '圆孔', 1e-6);
  return tipStress(24.5 / 2, 0.5 / 2);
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

/** 泡上全长 0.54 英寸、482 磅每平方英寸，定出要付的数，再算棒（微米）、丝（纳米）里的全长，和棒里那条是细丝直径的几倍。 */
function hidden(): number[] {
  const price = gain(0.54, 482);
  const rod = critical(24900, price, 2e-4);
  const fibre = critical(491000, price, 5e-7);
  return [rod * 25.4e3, fibre * 25.4e6, rod / 0.00013];
}

/** 水、空气从 1.56 个大气压一小步一小步地松回 1 个大气压，把高出来的压强乘每一小步胀出的体积加起来：焦、兆焦。 */
function tank(): number[] {
  const outside = 1.013e5;
  const steps = 200000;
  const drop = (0.56 * outside) / steps;
  let water = 0;
  let air = 0;
  let volume = 100;
  let pressure = 1.56 * outside;
  for (let i = 0; i < steps; i++) {
    const excess = pressure - drop / 2 - outside;
    water += excess * ((100 * drop) / 2.2e9); // 压强掉 drop，水胀出这么多
    const next = (volume * pressure) / (pressure - drop); // 冷热不变，压强乘体积不变
    air += excess * (next - volume);
    volume = next;
    pressure -= drop;
  }
  return [water, air / 1e6];
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.griffith-cracks',
  notes: {
    p1: '椭圆孔外面映到单位圆外面，由孔边不受力解出两个复势的系数，再求尖端的应力；同一套先算圆孔得 3',
    p2: '量拉着的一头在自己拉的方向上走了多远：垂直时走 1，翻过来走 2，付的一样',
    p3: '裂纹切成小段解出张开的样子，由泡的一组数定出要付的数，再用二分法找棒、丝里刚好跑得动的全长',
    p4: '压强分二十万步降下来，每步把高出来的压强乘胀出的体积加起来；水按体积模量，空气按压强乘体积不变',
  },
  compute() {
    return {
      p1: { type: 'number', value: bell() },
      p2: { type: 'number', value: tape() },
      p3: { type: 'tuple', value: hidden() },
      p4: { type: 'tuple', value: tank() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
