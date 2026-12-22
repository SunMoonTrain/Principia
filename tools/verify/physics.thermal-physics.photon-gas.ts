// 独立验算 physics.thermal-physics.photon-gas 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.thermal-physics.photon-gas.ts
// 不套 T⁴、π⁴/15、F=−aVT⁴/3：每个振子的能量、个数、自由能都由一级一级的玻尔兹曼因子加起来，再对频率数值积分；
// 小孔漏光的 1/4 由朝各个方向的光子数出来，不直接写。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const near = (x: number, y: number, tol = 1e-6): boolean => Math.abs(x / y - 1) < tol;

const H = 6.62607015e-34;
const K = 1.380649e-23;
const C = 2.99792458e8;

/** 一个振子：平均几份、−ln Z。x = hν/k_BT，从最低一级算起，逐级相加。 */
function oscillator(x: number): { n: number; minusLnZ: number } {
  let [num, z] = [0, 1];
  for (let j = 1; j * x < 45; j++) {
    const f = Math.exp(-j * x);
    num += j * f;
    z += f;
  }
  return { n: num / z, minusLnZ: -Math.log(z) };
}

/** 复合辛普森，x 从 0 到 45；x = 0 处三个被积函数都是 0。 */
function simpson(f: (x: number) => number): number {
  const [n, top] = [4500, 45];
  const h = top / n;
  let s = f(top);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(i * h);
  return (s * h) / 3;
}

// 模式数 ∝ ν²；能量、个数、自由能三个无量纲积分只算一次
const I_E = simpson((x) => x ** 3 * oscillator(x).n);
const I_N = simpson((x) => x ** 2 * oscillator(x).n);
const I_F = simpson((x) => x ** 2 * oscillator(x).minusLnZ);

const modes = (V: number, T: number): number => 8 * Math.PI * V * ((K * T) / (H * C)) ** 3;
const energy = (V: number, T: number): number => modes(V, T) * K * T * I_E;
const count = (V: number, T: number): number => modes(V, T) * I_N;
const freeEnergy = (V: number, T: number): number => modes(V, T) * K * T * I_F;
const pressure = (V: number, T: number): number => -(freeEnergy(V * 1.0001, T) - freeEnergy(V * 0.9999, T)) / (V * 2e-4);
const entropy = (V: number, T: number): number => -(freeEnergy(V, T * 1.0001) - freeEnergy(V, T * 0.9999)) / (T * 2e-4);

/** 每秒、每单位面积漏出的能量：方向与法线夹角的余弦在 [−1,1] 上均匀，只有朝外的一半穿过，每个走 c·cosθ。 */
function flux(T: number): number {
  const m = 2000;
  let s = 0;
  for (let i = 0; i < m; i++) {
    const cos = -1 + (2 * (i + 0.5)) / m;
    if (cos > 0) s += cos / m;
  }
  return s * C * energy(1, T);
}

export const verification: Verification = {
  lesson: 'physics.thermal-physics.photon-gas',
  notes: {
    p1: '两个温度各自逐级求和、对频率积分、按方向数漏出的光，再相比。',
    p2:
      '检验的温度 300、1500、6000 K，体积 1 和 0.5。A：定温时个数和体积成正比，个数不守恒，差额只能由腔壁吸收；' +
      'B：数密度取到 1e-30 每立方米，看 n k_BT 还大不大；C 是论证：同温度平衡时净流为零，否则违反第二定律，磨光只让收发一起变小；' +
      'D：分别数个数的倍数、平均每个的能量的倍数；E：熵由自由能对温度作差得到，体积变 8 倍后二分找熵不变的温度。',
    p3:
      '（1）收、发各按漏光算，乘题面的 0.97 和面积；换成题面给的 sigma 再算一遍比对。' +
      '（2）对墙温二分，使净散热等于 100 W，再减 273.15；把求得的墙温代回由谱积分算的净散热，应得 100 W。',
    p4: '总功率 = 4 pi R^2 乘每单位面积发出的能量，对半径二分使功率之比为 1e5；再除以 215。',
  },
  compute() {
    const Ts = [300, 1500, 6000];

    // p1
    const p1 = flux(4000) / flux(5772);

    // p2
    const optA = Ts.every((T) => near(count(0.5, T) / count(1, T), 0.5));
    const optB = Ts.every((T) => [1e25, 1e10, 1e-30].every((n) => n * K * T > pressure(1, T)));
    const optC = false;
    const optD = Ts.every(
      (T) =>
        near(energy(1, 2 * T) / energy(1, T), 16) &&
        near(count(1, 2 * T) / count(1, T), 16) &&
        near(energy(1, 2 * T) / count(1, 2 * T), energy(1, T) / count(1, T)),
    );
    const optE = Ts.every((T) => {
      let [lo, hi] = [0.01 * T, 2 * T];
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (entropy(8, mid) < entropy(1, T)) lo = mid;
        else hi = mid;
      }
      return near(lo / T, 0.5);
    });
    const p2 = [optA, optB, optC, optD, optE].flatMap((t, i) => (t ? [i + 1] : []));

    // p3
    const sigma = 5.67e-8;
    const [Ts3, Tw] = [33 + 273.15, 20 + 273.15];
    const net = (wall: number): number => 0.97 * 1.8 * (sigma * Ts3 * Ts3 * Ts3 * Ts3 - sigma * wall * wall * wall * wall);
    const netByFlux = (wall: number): number => 0.97 * 1.8 * (flux(Ts3) - flux(wall));
    const p3a = net(Tw);
    check(near(netByFlux(Tw), p3a, 1e-4), '由谱积分得到的净散热和题面的 sigma 一致');
    // 墙越热，净散热越少：从绝对零度到皮肤的温度之间二分
    let [cold, warm] = [0, Ts3];
    for (let i = 0; i < 80; i++) {
      const mid = (cold + warm) / 2;
      if (net(mid) > 100) cold = mid;
      else warm = mid;
    }
    check(near(netByFlux(cold), 100, 1e-4), '求得的墙温代回由谱积分算的净散热，得 100 W');
    const p3b = cold - 273.15;

    // p4
    const power = (R: number, T: number): number => 4 * Math.PI * R * R * flux(T);
    let [lo, hi] = [1, 1e5];
    for (let i = 0; i < 80; i++) {
      const mid = (lo + hi) / 2;
      if (power(mid, 3600) < 1e5 * power(1, 5772)) lo = mid;
      else hi = mid;
    }

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [p3a, p3b] },
      p4: { type: 'tuple', value: [lo, lo / 215] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
