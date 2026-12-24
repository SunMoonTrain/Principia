// 独立验算 physics.newtonian-mechanics.common-forces 的 p1–p4（简单题、中等题）。
// 两套算法：一是手算的式子（k = 力的变化除以形变的变化、每根弹簧承担多少重力、并联弹簧伸长相同）；
// 二是不用解出来的式子：p1 假定托板的质量，用二分法找一个 k，使 40 个和 5 个盘子时顶上一样高；
// p3 让剪断以后的重物在有阻尼时从原处放开，积分到静止；p4 把力的平衡和力矩平衡列成线性方程组直接解。
// p2 把铜丝切成小段，从下往上把拉力加起来，逐条核对选项。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.common-forces.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, linear, rk4, solveLinear } from './physics.newtonian-mechanics._nm.ts';

const g = 9.8;

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.common-forces',
  notes: {
    p1: 'k = 0.60g/0.012；和二分法核对：托板取 1 kg、7 kg，找 k 使 40 个和 5 个盘子时顶上一样高，再查 0 到 60 个都一样高。',
    p2: '拉力以 1/8 盎司的重力为单位，上限 4801（1 肘铜丝自己的 1 加 50 磅合的 4800）。把铜丝切成小段，从最下端往上一段段加，得到各处的拉力，再二分出刚好拉断的长度：4801 肘（A 对）；截面积加倍，每段的重力和上限都加倍，还是 4801 肘（B 对）；最大的拉力在最上端（C 错）；重力取地球的 1.62/9.8，能垂约 6 倍长（D 错）；2400 肘下面再挂 40 磅（3840 个单位），最大的拉力 6240，超过上限（E 错）。',
    p3: '剪断前每根弹簧受 mg，全长 0.50 m，重物离天花板 1.10 m；剪断后每根受 mg/2，离天花板 1.02 m，升高 8 cm。和积分核对：剪断后从 1.10 m 处放开，两条路的拉力都是 49(y − 0.92)，加一点阻尼，积分到静止；再解一次两条路的平衡方程组。',
    p4: '两根弹簧伸长相同 x = mg/(k₁ + k₂)；和方程组核对：未知数 F₁、F₂、x 和挂点到弹簧 1 的距离，列竖直方向的力平衡、两个胡克定律和对弹簧 1 的力矩平衡（杆长取 1 m）。',
  },
  compute() {
    // p1（cm）
    const formula1 = (0.6 * g) / 0.012;
    // 弹簧压缩 (M + n·0.6)g/k，盘子摞高 0.012n：顶上的高度（差一个常数）
    const top = (k: number, tray: number, n: number) => 0.012 * n - ((tray + 0.6 * n) * g) / k;
    let k1 = 0;
    for (const tray of [1, 7]) {
      k1 = bisect((k) => top(k, tray, 40) - top(k, tray, 5), 10, 1e5);
      for (let n = 0; n <= 60; n++) check(Math.abs(top(k1, tray, n) - top(k1, tray, 0)) < 1e-9, 'p1 每个盘子都停在同样的高度');
      agree(k1, formula1, 'p1 劲度系数', 1e-9);
    }
    const p1 = agree(k1, formula1, 'p1 劲度系数', 1e-9);

    // p2：长 L 肘、截面积 area 倍的铜丝，下端挂 load，重力是地球上的 gr 倍；返回最大的拉力和它离下端多远
    const pounds = (lb: number) => lb * 12 * 8; // 1 磅 = 12 盎司，单位是 1/8 盎司
    const wire = (L: number, area = 1, load = 0, gr = 1) => {
      const n = 4800;
      let T = load * gr;
      let max = T;
      let at = 0;
      for (let i = 1; i <= n; i++) {
        T += (area * gr * L) / n;
        if (T > max) { max = T; at = (i * L) / n; }
      }
      return { max, at };
    };
    const strength = wire(1, 1, pounds(50)).max; // 1 肘长、下面挂 50 磅时刚好拉断
    const longest = (area: number, gr: number) => bisect((L) => wire(L, area, 0, gr).max - area * strength, 1, 1e6);
    agree(longest(1, 1), 4801, 'p2 最长（肘）', 1e-9);
    const optA = Math.abs(longest(1, 1) / 4800 - 1) < 1e-3;
    const optB = Math.abs(longest(2, 1) / longest(1, 1) - 1) < 1e-9;
    const optC = wire(4800).at === 0;
    const optD = Math.abs(longest(1, 1.62 / g) / longest(1, 1) - 1) < 1e-9;
    const optE = wire(2400, 1, pounds(40)).max < strength;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3（cm，升高为正）
    const L0 = 0.3;
    const kk = 49;
    const before = 2 * (L0 + g / kk) + 0.1;
    check(L0 + g / kk + 0.1 < 0.62, 'p3 剪断前保险绳松着');
    const formula3 = 100 * (before - (L0 + g / (2 * kk) + 0.62));
    // 剪断以后：两条路都是一根弹簧加一根 0.62 m 的绳子，松的时候没有拉力
    const pull = (y: number) => kk * Math.max(0, y - L0 - 0.62);
    const s = rk4(linear((_t, y, v) => g - 2 * pull(y) - 4 * v), [before, 0], 0, 40, 40000);
    agree(100 * (before - s[0]), formula3, 'p3 升高（积分）', 1e-8);
    // 平衡方程组：未知数 [T1, T2, x1, x2, y]
    const eq = solveLinear(
      [[1, 0, -kk, 0, 0], [0, 1, 0, -kk, 0], [1, 1, 0, 0, 0], [0, 0, 1, 0, -1], [0, 0, 0, 1, -1]],
      [0, 0, g, -(L0 + 0.62), -(L0 + 0.62)],
    );
    const p3 = agree(100 * (before - eq[4]), formula3, 'p3 升高（方程组）', 1e-9);

    // p4（cm）：未知数 [F1, F2, x, d]，F1 = 100x，F2 = 300x，F1 + F2 = mg，F2·1 = mg·d（对弹簧 1 取力矩）
    const mg = 2 * g;
    // 先解前三个（线性），再由力矩求挂点
    const [F1, F2, x] = solveLinear([[1, 0, -100], [0, 1, -300], [1, 1, 0]], [0, 0, mg]);
    const dHang = F2 / mg;
    const formula4 = (mg / 400) * 100;
    check(F1 > 0 && dHang > 0 && dHang < 1, 'p4 挂点在杆上');
    const p4 = agree(x * 100, formula4, 'p4 伸长', 1e-12);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
