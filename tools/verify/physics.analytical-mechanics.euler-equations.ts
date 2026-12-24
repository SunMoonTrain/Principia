// 独立验算 physics.analytical-mechanics.euler-equations 的 p1–p4（简单题、中等题）。
// 不用欧拉方程：自由刚体在空间里 L 不变，按 ė'_k = ω × e'_k 积分取向，ω 由 L = R I′ Rᵀ ω 解出（见 _rigid.ts），
// 角速度的体分量是 ω′ = Rᵀω；变化率、稳定性、振动频率、进动角速度都从积分出的运动里读出，再和手推的结果核对。
// 单独运行：npx tsx tools/verify/physics.analytical-mechanics.euler-equations.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, chosen, derivative, dot, integrateTo, type Vec } from './physics.analytical-mechanics._mech.ts';
import {
  bodyOmegaOf,
  column,
  cross,
  diag,
  norm,
  rigidDerivative,
  rigidState,
  stateR,
} from './physics.analytical-mechanics._rigid.ts';

const identity = diag([1, 1, 1]);

/** 主转动惯量 I、体分量 ω′₀ 出发（t = 0 时体坐标轴和空间坐标轴重合）的自由刚体。 */
function freeBody(I: Vec, w0: Vec): { f: ReturnType<typeof rigidDerivative>; y0: Vec } {
  return { f: rigidDerivative(diag(I)), y0: rigidState(identity, I.map((Ik, k) => Ik * w0[k])) };
}

export const verification: Verification = {
  lesson: 'physics.analytical-mechanics.euler-equations',
  notes: {
    p1: '细杆取 I = (10⁻³, 1, 1)，ω′ = (−π, 0, −6°)，按 L 守恒积分取向，在 t = ±10⁻³ 附近读出 ω′₂(t) 数值求导；另外直接算：没有力矩时细杆横向的角速度在空间里不动，体坐标轴以 ω₁ 绕杆转，读它在 2 轴上的投影的变化率；都和 ω₁ω₃ 核对。',
    p2: '书的三个转动惯量加上重物的（按每块质点的坐标求和）。一是看宽方向的那个是不是最大或最小；二是绕这根轴以 ω = 1 转、另外两个分量各加 10⁻⁴，按 L 守恒积分到 t = 100，看偏离停在小量还是长到和 1 同一量级。两种结论相同才算。',
    p3: '薄圆盘 I = (1, 1, 2)，ω₃ = 8π，横向分量 10⁻³，按 L 守恒积分。（1）记对称轴在垂直于 L 的平面里的方位角，展开后算每秒几圈；（2）记 (ω′₁, ω′₂) 的方位角，展开后算每秒几圈；另外由体坐标轴转过的总角检验校徽每秒 4 圈。和定理的 |L|/I₁、Ω_b 核对。',
    p4: '从 ω′ = (1.5, 0, 2) 出发积分到 t = 20，对称轴（R 的第三列）在垂直于 L 的平面里的投影每 0.01 记一次方位角，展开后除以时间；和 |L|/I₁ 核对。',
  },
  compute() {
    // p1：细杆，1 轴沿杆
    const w1 = [-Math.PI, 0, (-6 * Math.PI) / 180];
    const rodI = [1e-3, 1, 1]; // I₁ 不能真取 0，结果只差千分之一
    const b1 = freeBody(rodI, w1);
    const pitch = (s: number): number => bodyOmegaOf(diag(rodI), integrateTo(b1.f, b1.y0, 0, s, Math.abs(s) / 10))[1];
    // 横向的角速度 (0, 0, ω₃) 在空间里不动；2 轴绕杆转了 ω₁s 以后是 (0, cos ω₁s, sin ω₁s)
    const projected = derivative((s) => w1[2] * Math.sin(w1[0] * s), 0);
    const pitchRate = agree(agree(derivative(pitch, 0), projected, 'p1 两种算法', 1e-3), w1[0] * w1[2], 'p1 角加速度');
    const p1 = agree((pitchRate * 180) / Math.PI, 6 * Math.PI, 'p1 换成度', 1e-6);

    // p2：1、2、3 轴平行于长、宽、厚；质量以书为单位，长度以厘米为单位
    const book = [17 ** 2 + 2 ** 2, 24 ** 2 + 2 ** 2, 24 ** 2 + 17 ** 2].map((x) => x / 12);
    const places: Vec[][] = [
      [[12, 0, 0], [-12, 0, 0]],
      [[0, 8.5, 0], [0, -8.5, 0]],
      [[12, 8.5, 0], [12, -8.5, 0], [-12, 8.5, 0], [-12, -8.5, 0]],
      [[0, 0, 1], [0, 0, -1]],
      [[0, 0, 11], [0, 0, -11]],
    ];
    const p2 = chosen(
      places.map((ps) => {
        const I = book.map((Ik, k) => (Ik + ps.reduce((s, r) => s + (0.5 / ps.length) * (dot(r, r) - r[k] ** 2), 0)) / 30);
        const extreme = (I[1] < I[0] && I[1] < I[2]) || (I[1] > I[0] && I[1] > I[2]);
        const b = freeBody(I, [1e-4, 1, 1e-4]);
        let y: Float64Array = Float64Array.from(b.y0);
        let worst = 0;
        for (let i = 0; i < 1000; i++) {
          y = integrateTo(b.f, Array.from(y), i * 0.1, (i + 1) * 0.1, 5e-3);
          const w = bodyOmegaOf(diag(I), y);
          worst = Math.max(worst, Math.abs(w[0]), Math.abs(w[2]));
        }
        if (worst > 1e-3 && worst < 0.1) throw new Error(`p2 偏离 ${worst}，分不清稳不稳`);
        if (worst < 1e-3 !== extreme) throw new Error('p2 两种算法不一致');
        return extreme;
      }),
    );

    // p3：薄圆盘，晃得很轻
    const I3 = [1, 1, 2];
    const spin = 8 * Math.PI;
    const b3 = freeBody(I3, [1e-3, 0, spin]);
    const L3 = [1e-3, 0, 2 * spin].map((x) => x / Math.hypot(1e-3, 2 * spin));
    const p = cross([0, 1, 0], L3).map((x) => x / norm(cross([0, 1, 0], L3)));
    const q = cross(L3, p);
    const read = (y: ArrayLike<number>): Vec => {
      const R = stateR(y);
      const axis = column(R, 2);
      const w = bodyOmegaOf(diag(I3), y);
      return [Math.atan2(dot(axis, q), dot(axis, p)), Math.atan2(w[1], w[0]), Math.atan2(R[1][0], R[0][0])];
    };
    let y3: Float64Array = Float64Array.from(b3.y0);
    let prev = read(y3);
    const sum = [0, 0, 0];
    for (let i = 0; i < 2000; i++) {
      y3 = integrateTo(b3.f, Array.from(y3), i * 1e-3, (i + 1) * 1e-3, 2.5e-4);
      const now = read(y3);
      now.forEach((a, k) => (sum[k] += ((a - prev[k] + 3 * Math.PI) % (2 * Math.PI)) - Math.PI));
      prev = now;
    }
    const perSecond = sum.map((s) => s / (2 * Math.PI) / 2); // 积分了 2 秒
    agree(perSecond[2], 4, 'p3 校徽的转速', 1e-5);
    const p3 = [agree(perSecond[0], 8, 'p3 晃动', 1e-5), agree(perSecond[1], 4, 'p3 蚂蚁看到的', 1e-5)];

    // p4
    const I4 = [2, 2, 3];
    const b4 = freeBody(I4, [1.5, 0, 2]);
    const L = I4.map((Ik, k) => Ik * [1.5, 0, 2][k]);
    const Lhat = L.map((x) => x / norm(L));
    // 垂直于 L 的平面里取一组正交基 u、v
    const u = cross(Lhat, [0, 1, 0]).map((x) => x / norm(cross(Lhat, [0, 1, 0])));
    const v = cross(Lhat, u);
    const azimuth = (y: ArrayLike<number>): number => {
      const axis = column(stateR(y), 2);
      return Math.atan2(dot(axis, v), dot(axis, u));
    };
    let y4: Float64Array = Float64Array.from(b4.y0);
    let total = 0;
    let last = azimuth(y4);
    for (let i = 0; i < 2000; i++) {
      y4 = integrateTo(b4.f, Array.from(y4), i * 0.01, (i + 1) * 0.01, 1e-3);
      const a = azimuth(y4);
      total += ((a - last + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
      last = a;
    }
    const p4 = agree(total / 20, norm(L) / I4[0], 'p4 进动角速度', 1e-6);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
