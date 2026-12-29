// 独立验算 physics.condensed-matter.pn-junction 的 p1–p4（简单题、中等题）。
// 不套讲解的式子：光照的结把少数载流子的扩散方程离散成三对角方程组来解，开路电压二分到净电流为零；
// 混掺的一层由电荷平衡二分；二极管测温当成两个未知数的方程组；芯片的发热一只管子一只管子地数；漏电按能量逐层加。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.pn-junction.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen, integrate, solveLinear } from './physics.newtonian-mechanics._nm.ts';

/** 答案 a 在绝对容差 abs、相对容差 rel 之内才算对。 */
const accepts = (a: number, x: number, abs: number, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

const VT = 0.025852; // 300 K 时的 k_B T/e，伏
const NI = 1e10; // 每立方厘米

/** 电荷平衡：净多 net 个施主（负数是受主）时，每立方厘米有多少电子。按 ln n 二分。 */
const electrons = (net: number): number => Math.exp(bisectN((y) => 2 * NI * Math.sinh(y) - net, -60, 60, 200)) * NI;

/** 三对角方程组，a 下、b 主、c 上。 */
function tridiagonal(a: number[], b: number[], c: number[], d: number[]): number[] {
  const n = b.length;
  const cc = [...c];
  const dd = [...d];
  cc[0] = c[0]! / b[0]!;
  dd[0] = d[0]! / b[0]!;
  for (let i = 1; i < n; i++) {
    const m = b[i]! - a[i]! * cc[i - 1]!;
    cc[i] = c[i]! / m;
    dd[i] = (d[i]! - a[i]! * dd[i - 1]!) / m;
  }
  for (let i = n - 2; i >= 0; i--) dd[i] = dd[i]! - cc[i]! * dd[i + 1]!;
  return dd;
}

/**
 * 结的一侧：少数载流子扩散、复合。平衡时每立方厘米 rest 个，坡边上是 edge 个，离坡边 spot（厘米）处每秒每平方厘米添 light 个。
 * 返回流进结里的（每秒每平方厘米），往里灌时是负的。样品长 length，远端没有流。
 */
function intoJunction(D: number, tau: number, rest: number, edge: number, spot: number, light: number, length: number): number {
  const N = 6000;
  const h = length / N;
  const at = Math.max(1, Math.round(spot / h));
  const a: number[] = [];
  const b: number[] = [];
  const c: number[] = [];
  const d: number[] = [];
  for (let i = 1; i <= N; i++) {
    const last = i === N;
    a.push(i === 1 ? 0 : D / h);
    c.push(last ? 0 : D / h);
    b.push(-(last ? D / h : (2 * D) / h) - h / tau);
    d.push(-(i === at ? light : 0) - (i === 1 ? (D / h) * (edge - rest) : 0));
  }
  const extra = tridiagonal(a, b, c, d);
  return (D / h) * (extra[0]! - (edge - rest));
}

type Rod = { NA: number; ND: number; tau: number; length: number };

/** 上头 p、下头 n 的棒，两头之间的电压是 V（上头减下头）时，由上头流向下头（经过棒里）的净电流，单位是 e。光照在上头一侧、离结 spot 处。 */
function current(rod: Rod, V: number, spot: number, light: number): number {
  const npRest = electrons(-rod.NA);
  const pnRest = NI ** 2 / electrons(rod.ND);
  // 坡低了 V，坡边上的少数载流子变成 e^{V/VT} 倍
  const fromP = intoJunction(30, rod.tau, npRest, npRest * Math.exp(V / VT), spot, light, rod.length); // 电子由 p 进 n：电流由 n 到 p
  const fromN = intoJunction(12, rod.tau, pnRest, pnRest * Math.exp(V / VT), spot, 0, rod.length);
  return -(fromP + fromN);
}

const openCircuit = (rod: Rod, spot: number, light: number): number => bisectN((V) => current(rod, V, spot, light), -0.3, 1.2, 100);

/** 翻过坝顶的：坝顶比源的费米能级高 top（伏），能量逐层加，用准确的费米-狄拉克分布。 */
const overDam = (top: number): number => integrate((e) => (1 / (Math.exp((top + e) / VT) + 1)) / VT, 0, 60 * VT, 60, 16);

/** 一毫米见方的芯片每秒发多少热。边长 L、绝缘层厚 d、电压 V、主频 f，都以原来的为单位；原来每毫米排 1000 只。 */
function heat(L: number, d: number, V: number, f: number): number {
  const perSide = Math.round(1000 / L);
  const charge = (V / d) * L * L; // 电场乘面积
  return perSide * perSide * charge * V * f;
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.pn-junction',
  notes: {
    p1: '上头 p、下头 n，各 10¹⁶。少数载流子的扩散、复合离散成 6000 格，二分出净电流为零的电压。寿命取 1、10、100 微秒。A：开路时上头电势高。B：不照光、两头接起来（电压 0），净电流是 0，三种寿命都查过；也可以由热平衡直接说。C：把光一级一级加强，直到多出来的等于多数的十分之一，电压仍低于 0.71。D：掺得一样的两半，两边电子一样多，电势差是 0。E：寿命取 10 微秒和 1 毫秒，光挪开 3 厘米，开路电压都掉了一成以上。所以 A、C。',
    p2: '由电荷平衡二分出电子的个数；另外照“能跑的电子和空穴一对一对地复合”逐步减，减到乘积等于 n_i²。两种办法都得 2.0×10³ 和 1.0×10¹⁰。常见的错：（1）拿 1.0×10²⁰ 除以 7.0×10¹⁶ 得 1.4×10³，答 5×10¹⁶（那是空穴）；（2）答 2×10¹⁶、4×10¹⁶、0、5.0×10³（只算受主），都判错。',
    p3: '两个未知数的线性方程组，330 开、60 欧。忽略电阻、直接拿第一行算得 353 开，拿第二行算得 517 开，都判错。',
    p4: '一平方毫米里的管子逐只数；第三问翻坝的电子按能量逐层加。1、4、2290。（1）答二分之一、（2）答 2 或 8 判错。坝顶离费米能级 0.30 伏以上时，准确的费米-狄拉克分布和指数差不到十万分之一。',
  },
  compute() {
    // ---------- p1 ----------
    const rods: Rod[] = [1e-6, 1e-5, 1e-4].map((tau) => ({ NA: 1e16, ND: 1e16, tau, length: 5 * Math.sqrt(30 * tau) }));
    const built = VT * Math.log(electrons(1e16) / electrons(-1e16));
    agree(built, 0.7143, 'p1：题面给的 0.71 伏', 1e-3);
    const topHigher = rods.every((rod) => openCircuit(rod, 1e-3, 1e15) > 0.3);
    // B：短路而不照光
    const flows = rods.some((rod) => Math.abs(current(rod, 0, 1e-3, 0)) > 1e-6 * Math.abs(current(rod, 0.1, 1e-3, 0)));
    // C：光逐次加强，在坡边多出来的少于多数的十分之一以前，电压到不了内建电势差
    const never = rods.every((rod) => {
      let below = true;
      for (let k = 10; k <= 24; k++) {
        const V = openCircuit(rod, 1e-3, 10 ** k);
        const minority = electrons(-rod.NA) * Math.exp(V / VT);
        if (minority < 0.1 * rod.NA) below &&= V < built;
      }
      return below;
    });
    // D：两半掺得一样
    const uniform = Math.abs(VT * Math.log(electrons(1e16) / electrons(1e16))) > 0.1;
    // E：结在一头，光在 3 厘米外。寿命取到 1 毫秒（扩散长度 1.7 毫米）
    const far = [1e-5, 1e-3].some((tau) => {
      const rod: Rod = { NA: 1e16, ND: 1e16, tau, length: 4 };
      return Math.abs(openCircuit(rod, 3, 1e17) / openCircuit(rod, 1e-3, 1e17) - 1) < 0.1;
    });
    const p1 = chosen([topHigher, flows, never, uniform, far]);

    // ---------- p2 ----------
    const p2 = electrons(2.0e16 - 7.0e16);
    const even = electrons(2.0e16 - 2.0e16);
    check(Math.abs(p2 / 2000 - 1) < 1e-6 && Math.abs(even / 1e10 - 1) < 1e-6, 'p2：2.0×10³、1.0×10¹⁰');
    // 另一种办法：先让施主的电子、受主的空穴全放出来，再一对一对地复合，直到乘积是 n_i²（按剩下的电子数的对数二分）
    const left = (nd: number, na: number): number => Math.exp(bisectN((y) => Math.exp(y) * (na - nd + Math.exp(y)) - NI ** 2, 0, Math.log(nd), 200));
    agree(left(2.0e16, 7.0e16), p2, 'p2（1）：逐对复合', 1e-6);
    agree(left(2.0e16, 2.0e16), even, 'p2（2）：逐对复合', 1e-6);
    check(accepts(p2, 2.0e3, 0, 0.02) && !accepts(p2, 1.4e3, 0, 0.02) && !accepts(p2, 5e16, 0, 0.02), 'p2（1）：照两位有效数字填；忘了减施主判错');
    check(accepts(even, 1.0e10, 0, 0.02) && [2e16, 4e16, 0, 5e3].every((x) => !accepts(even, x, 0, 0.02)), 'p2（2）：猜 2×10¹⁶、4×10¹⁶ 判错');

    // ---------- p3 ----------
    // 未知数：每伏的热电压 u、电阻 R（欧）；电流用安
    const [u, R] = solveLinear(
      [
        [Math.log(8), 70e-6],
        [Math.log(8), 560e-6],
      ],
      [63.3e-3, 92.7e-3],
    ) as [number, number];
    const T = u / 8.617e-5;
    check(Math.round(T) === 330 && Math.abs(R - 60) < 1e-6, `p3：${T.toFixed(2)} 开，${R.toFixed(3)} 欧`);

    // ---------- p4 ----------
    const old = heat(1, 1, 1, 1);
    const obey = heat(0.5, 0.5, 0.5, 2) / old;
    const stubborn = heat(0.5, 0.5, 1, 2) / old;
    // 栅压是 0 时，坝顶比刚打开时高出门限那么多；刚打开时坝顶取在费米能级上面 0.12 伏
    const leak = overDam(0.12 + 0.2) / overDam(0.12 + 0.4);
    agree(leak, Math.exp(0.2 / VT), 'p4：逐层加和指数对得上', 1e-4);

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [p2, even] },
      p3: { type: 'tuple', value: [T, R] },
      p4: { type: 'tuple', value: [obey, stubborn, Math.exp(0.2 / VT)] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
