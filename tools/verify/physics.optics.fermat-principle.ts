// 独立验算 physics.optics.fermat-principle 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（光程 Σ n_i l_i、由费马原理得到的折射定律 sinθ₁/v₁ = sinθ₂/v₂、物像之间光程相等）；
// 二是不用这些式子：p1 给光纤加长，按两种长度各算信号到达的时刻，二分加长的米数使它晚 60 纳秒；p3 直接在分界面上挪动下去的点使绕路用时最短，再二分深度使两路同时到；
// p4 取一块具体的薄透镜（厚度差和边缘高度定下焦距），按实际几何算两条光线在空气里的路程，边缘高度外推到零。
// 选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.fermat-principle.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, angleBetween, argmax, bisect, check, chosen, paraxialLimit, refract, type V2 } from './physics.optics._op.ts';

const C_LIGHT = 3e8; // 题面给的值

/** 从 A 出发、在 y = 0 上过 (x, 0)、再到 B，两段速度为 v1、v2：用时。 */
const travelTime = (A: V2, B: V2, x: number, v1: number, v2: number) => Math.hypot(x - A[0], A[1]) / v1 + Math.hypot(B[0] - x, B[1]) / v2;

export const verification: Verification = {
  lesson: 'physics.optics.fermat-principle',
  notes: {
    p1: '60 ns 对应的光程 18 m 除以 1.468；和用时核对：原长 8300 m，多接以后 8300 + s，信号以 c/1.468 走，二分 s 使晚到 60 ns；再核对 73 ns 相当于 14.9 m，12.3 m 不到全长的千分之二。',
    p2: '逐条用例子：A 手电筒高 2、硬币深处固定，水面从 1 升到 1.3，黄金分割求最短用时，变长（对）；B 水面上用时最短的通过点不在硬币正上方（错）；C 厚玻璃板两侧，两个通过点都放开求最短，折点不在直线上（错）；D 抽走玻璃早到 (n − 1)s/c，不是 ns/c（错）；E 设 v 水 = 1.33 v 空气，求最短，水里的角比空气里大（对）。',
    p3: 'h = (300/2)√((v₂ − v₁)/(v₂ + v₁))；和直接求最短时间核对：给定深度 h，对下去、上来两点对称地离震中、台站多远做黄金分割，求绕路的最短用时，再二分 h 使它等于直走的 300/v₁。',
    p4: '光程相等：空气里多走 n × (4.0 − 1.0)；和具体透镜核对：边缘高 h、中心比边缘厚 Δt = 0.03h²（mm），由厚度差得 1/f = 2(n − 1)Δt/h²，f = 33.3，物距 100、像距 50；按实际几何算边缘光线在空气里的路程 √(s² + h²) + √(s′² + h²) − (边缘厚) 和中心光线的 s + s′ − (中心厚) 之差，除以 Δt，h 取 1、0.5 外推到 0，得 n，再乘 3.0 mm。',
  },
  compute() {
    // p1
    const p1Formula = (C_LIGHT * 60e-9) / 1.468;
    const delayNs = (length: number) => (length / (C_LIGHT / 1.468)) * 1e9;
    const extra = (ns: number) => bisect((s) => delayNs(8300 + s) - delayNs(8300) - ns, 0, 100);
    const p1 = agree(extra(60), p1Formula, 'p1 多出来的光纤', 1e-6);
    check(Math.abs(extra(73) - 14.9) < 0.05, 'p1 晚 73 纳秒相当于长出 14.9 米');
    check(p1 / 8300 < 0.002, 'p1 不到全长的千分之二');

    // p2（最短用时都用黄金分割直接求）
    const best = (A: V2, B: V2, v1: number, v2: number): [number, number] => {
      const x = argmax((t) => -travelTime(A, B, t, v1, v2), A[0], B[0]);
      return [x, travelTime(A, B, x, v1, v2)];
    };
    const nW = 1.33;
    // A：手电筒在 (0, 2)，硬币在 (2, 0)，水面高 w
    const tWater = (w: number) => best([0, 2 - w], [2, -w], 1, 1 / nW)[1];
    const optA = [1.05, 1.3, 1.6, 1.9].every((w) => tWater(w) > tWater(1));
    const [xB] = best([0, 1], [2, -1], 1, 1 / nW);
    const optB = Math.abs(xB - 2) < 1e-3;
    // C：灯 (0, 1)，玻璃厚 1（y 从 0 到 −1），眼睛 (3, −2)；对称，两段空气的横移相等，设为 x
    const tSlab = (x: number) => 2 * Math.hypot(x, 1) + 1.5 * Math.hypot(3 - 2 * x, 1);
    const xC = argmax((x) => -tSlab(x), 0, 1.5);
    check(xC > 1.05, 'C：在空气里斜得多、玻璃里陡');
    const optC = Math.abs(xC - 1) < 1e-3;
    const optD = Math.abs((1.5 - 1) - 1.5) < 1e-9;
    // E：假如水里快 1.33 倍
    const [xE] = best([0, 1], [2, -1], 1, 1.33);
    const optE = Math.atan(2 - xE) > Math.atan(xE);
    // 向量形式的折射定律核对 B 里的通过点
    const dOut = refract([Math.sin(Math.atan(xB)), -Math.cos(Math.atan(xB))], [0, 1], 1, nW)!;
    check(angleBetween(dOut, [2 - xB, -1]) < 1e-6, 'B：用时最短的通过点满足折射定律');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const [v1, v2, X] = [5.68, 7.75, 300];
    const hFormula = (X / 2) * Math.sqrt((v2 - v1) / (v2 + v1));
    const tHead = (h: number) => {
      const f = (a: number) => (2 * Math.hypot(a, h)) / v1 + (X - 2 * a) / v2;
      return f(argmax((a) => -f(a), 0, X / 2));
    };
    const hNum = bisect((h) => tHead(h) - X / v1, 10, 100);
    check(tHead(hNum) < X / v1 + 1e-6 && (X + 50) / v1 > tHead(hNum) + 50 / v2, 'p3 更远处绕路的先到');
    const p3 = agree(hNum, hFormula, 'p3 分界面的深度', 1e-6);

    // p4
    const n = 1.5;
    const p4Formula = n * (4.0 - 1.0);
    const ratio = paraxialLimit((h) => {
      const dt = 0.03 * h * h; // 中心比边缘厚：1/f = 2(n − 1)Δt/h² = 0.03，f = 33.3
      const invF = (2 * (n - 1) * dt) / (h * h);
      const s = 100;
      const sp = 1 / (invF - 1 / s);
      const te = 1.0; // 边缘厚（随便取，抵消掉）
      const tc = te + dt;
      const edgeAir = Math.hypot(s, h) + Math.hypot(sp, h) - te;
      const centerAir = s + sp - tc;
      return (edgeAir - centerAir) / dt;
    }, 1);
    const p4 = agree(ratio * 3.0, p4Formula, 'p4 空气里多走的路程', 1e-6);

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
