// 独立验算 physics.analytical-mechanics.virtual-work 的 p1–p4（简单题、中等题）。
// 广义力按定义 Q_j = Σ F_i·∂r_i/∂q_j 数值求导；平衡和加速度另用牛顿定律（杆是二力杆、滑轮两边拉力）列方程组解一遍，两者核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.virtual-work.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { accelerations, agree, bisect, chosen, derivative, solve, type Vec } from './physics.analytical-mechanics._mech.ts';

const g = 9.8;

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.virtual-work',
  notes: {
    p1: '最低点的踏板在地面上的位置写成车前进距离 x 的函数，数值求导得 Q_x = F·∂r/∂x；再按牛顿定律算：曲柄受的力矩经链条传到后轮，地面给车轮往前的静摩擦力，和拉力相加得整车受的水平力，两者一样。',
    p2: '取 4 颗、2 颗、垂着 8 颗的球圈，下垂部分按静力学解出左右对称的折线。办法一：全部球顺着绳子挪 δs，数值求总势能的导数。办法二：每段斜面上的球串列牛顿方程，下垂部分两头的拉力由静力学算出，解沿绳的加速度。整圈、剪掉以后各算一次。',
    p3: '以 θ = ∠BAC 为广义坐标，数值求 Q_θ(F) = 0 解出 F；再把两根杆当二力杆，对 B、C 两点列受力平衡解一遍。',
    p4: '广义坐标取 m1 的位置和 m2 在动滑轮下的位置，由三个物块的位置按达朗贝尔原理数值解 ÿ1；再用五个未知量（三个加速度、两段绳的拉力）的牛顿方程组解一遍。',
  },
  compute() {
    // p1：往后拉最低点的踏板。x 往前为正，曲柄转角 2πx/5
    const [pull, develop, crank] = [40, 5, 0.17];
    const pedal = (x: number): Vec => {
      const a = (2 * Math.PI * x) / develop; // 从最低点起，往前骑时踏板先朝后
      return [x - crank * Math.sin(a), -crank * Math.cos(a)];
    };
    const qx = -pull * derivative((x) => pedal(x)[0], 0);
    // 牛顿：后轮半径随便取，曲柄转一圈后轮转 develop/(2πr) 圈，轻质零件上力矩按转速反比传过去
    const wheelR = 0.34;
    const wheelTorque = (pull * crank) / (develop / (2 * Math.PI * wheelR));
    const net = -pull + wheelTorque / wheelR;
    const p1 = agree(agree(qx, net, 'p1 广义力与牛顿定律'), -40 * (1 - (2 * Math.PI * 0.17) / 5), 'p1 Q_x');

    // p2：斯蒂文的球圈。木楔高 1，左斜面长 4、右斜面长 2，球重 1、间隔 1；s 是整圈往左滑过的距离
    const [hWedge, longSide, shortSide] = [1, 4, 2];
    const [sinL, sinR] = [hWedge / longSide, hWedge / shortSide];
    const base = longSide * Math.sqrt(1 - sinL * sinL) + shortSide * Math.sqrt(1 - sinR * sinR);
    // 垂着的 8 颗：两头挂在底边的两角，第 k 段绳的竖直拉力依次是 4、3、…、−4，水平拉力 H 处处一样。
    // 两角到最近的球各半个间隔，中间 7 段各一个间隔；二分 H 让总跨度等于底边长
    const segments = [0.5, 1, 1, 1, 1, 1, 1, 1, 0.5].map((len, k) => ({ len, v: 4 - k }));
    const span = (H: number): number => segments.reduce((sum, { len, v }) => sum + (len * H) / Math.hypot(H, v), 0);
    const H = bisect((x) => span(x) - base, 1e-6, 1e4);
    const corners: Vec[] = [[0, 0]];
    for (const { len, v } of segments) {
      const [x, y] = corners[corners.length - 1];
      corners.push([x + (len * H) / Math.hypot(H, v), y - (len * v) / Math.hypot(H, v)]);
    }
    agree(corners[9][1], 0, 'p2 右角和左角一样高');
    /** 顺着折线从左角走 d 以后的高度。 */
    const hangingHeight = (d: number): number => {
      let rest = d;
      for (let k = 0; k < segments.length; k++) {
        const { len, v } = segments[k];
        if (rest <= len || k === segments.length - 1) return corners[k][1] - (rest * v) / Math.hypot(H, v);
        rest -= len;
      }
      throw new Error('走出了折线');
    };
    // 球正好在折线的拐角上，取两侧斜率的平均（中心差分就是这样）
    const potential = (s: number, ring: boolean): number => {
      let V = 0;
      for (let i = 0; i < 4; i++) V += hWedge - (i + 0.5 + s) * sinL; // 左斜面，离顶点 i + 0.5
      for (let i = 0; i < 2; i++) V += hWedge - (i + 0.5 - s) * sinR;
      if (ring) for (let i = 0; i < 8; i++) V += hangingHeight(i + 0.5 + s);
      return V;
    };
    // 牛顿：未知量 [a, T顶]，两头拉力 E1、E2 往下拽。左串 4a = 4 sinL + E1 − T，右串 2a = T − 2 sinR − E2
    const tension = Math.hypot(H, 4);
    const newtonSlide = (E1: number, E2: number): number =>
      solve(
        [
          [4, 1],
          [2, -1],
        ],
        [4 * sinL + E1, -2 * sinR - E2],
      )![0];
    const direction = (x: number): number => (Math.abs(x) < 1e-7 ? 0 : Math.sign(x));
    const moves = [true, false].map((ring) => {
      const byWork = direction(-derivative((s) => potential(s, ring), 0));
      const byNewton = direction(newtonSlide(ring ? tension : 0, ring ? Math.hypot(H, -4) : 0));
      if (byWork !== byNewton) throw new Error(`p2 两种办法不一致：${byWork} / ${byNewton}`);
      return byWork; // 1 往左，−1 往右，0 不滑
    });
    // 选项依次是（整圈，剪掉以后）
    const outcomes = [
      [1, 1],
      [1, 0],
      [0, 1],
      [0, 0],
      [0, -1],
    ];
    const p2 = chosen(outcomes.map((o) => o.join() === moves.join()));

    // p3：两杆铰接，B 处挂重物，C 端水平力 F 指向 A，∠BAC = π/6；取 l = 1、mg = 1
    const theta = Math.PI / 6;
    const B = (th: number): Vec => [Math.cos(th), Math.sin(th)];
    const C = (th: number): Vec => [2 * Math.cos(th), 0];
    // 虚功：Q_θ = (0, −mg)·∂B/∂θ + (−F, 0)·∂C/∂θ = 0，对 F 是一次的
    const dBy = derivative((th) => B(th)[1], theta);
    const dCx = derivative((th) => C(th)[0], theta);
    const fVirtual = (-1 * dBy) / dCx; // −mg·dB_y + (−F)·dC_x = 0
    // 牛顿：杆 AB、BC 的拉力 T1、T2（受压为负），B 点受力平衡；C 点水平方向 F = T2·(B − C)_x / l
    const uAB = B(theta);
    const uCB = [B(theta)[0] - C(theta)[0], B(theta)[1] - C(theta)[1]];
    const [, T2] = solve(
      [
        [-uAB[0], -uCB[0]],
        [-uAB[1], -uCB[1]],
      ],
      [0, 1],
    )!; // −T1 uAB − T2 uCB + (0, −mg) = 0
    const fNewton = T2 * uCB[0];
    const p3 = agree(agree(fVirtual, fNewton, 'p3 虚功与牛顿定律'), Math.sqrt(3) / 2, 'p3 F/(mg)');

    // p4：双阿特伍德机，m1 = 4、m2 = 1、m3 = 3（单位 m），向下为正
    const [m1, m2, m3] = [4, 1, 3];
    const atwood = {
      masses: [m1, m2, m3],
      // q = [y1, u]：动滑轮在 5 − y1，m2 在动滑轮下 u 处，m3 在动滑轮下 3 − u 处
      positions: ([y1, u]: Vec): Vec[] => [[y1], [5 - y1 + u], [5 - y1 + 3 - u]],
      potential: ([y1, u]: Vec): number => -g * (m1 * y1 + m2 * (5 - y1 + u) + m3 * (8 - y1 - u)),
    };
    const aDalembert = accelerations(atwood, [1, 1], [0, 0], 0)[0] / g;
    // 牛顿：未知量 [a1, a2, a3, T1, T2]
    const newton = solve(
      [
        [m1, 0, 0, 1, 0],
        [0, m2, 0, 0, 1],
        [0, 0, m3, 0, 1],
        [0, 0, 0, 1, -2],
        [2, 1, 1, 0, 0],
      ],
      [m1 * g, m2 * g, m3 * g, 0, 0],
    )!;
    const p4 = agree(agree(aDalembert, newton[0] / g, 'p4 达朗贝尔与牛顿'), 1 / 7, 'p4 a1/g');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
