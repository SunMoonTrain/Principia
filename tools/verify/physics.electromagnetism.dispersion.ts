// 独立验算 physics.electromagnetism.dispersion 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（柯西公式 n = A + B/λ²，等离子体频率 ω_p = √(ne²/(ε₀m))）；
// 二是不用这些式子：p1 对波长二分，找两条折射率曲线的交点；
// p3 由 k(ω) = ω√ε_r/c 数值求 dk/dω，得到不作近似的到达时间；p4 对电子密度二分，使 ε_r = 0（k² 由正变负的地方）。
// 选择题用振子模型的 ε_r(ω) 和具体的数值核对。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.dispersion.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.electromagnetism._es.ts';

const E_GIVEN = 1.602e-19;
const ME_GIVEN = 9.109e-31;
const EPS0_GIVEN = 8.854e-12;
const C_GIVEN = 3.0e8;

/** 自由电子气的相对介电常量。 */
const epsFree = (n: number, w: number) => 1 - (n * E_GIVEN * E_GIVEN) / (EPS0_GIVEN * ME_GIVEN * w * w);

export const verification: Verification = {
  lesson: 'physics.electromagnetism.dispersion',
  notes: {
    p1: 'λ = √((B液 − B玻)/(A玻 − A液))，两个温度各一次；和数值核对：在 300 到 900 nm 之间对波长二分，使两个折射率相等。',
    p2: '逐条用例子（振子模型，γ = 0）：A 在紫外共振之外加一个 ω₀ = 0.1 的强共振，可见光（ω = 0.4 到 0.7）的 n 变小（错）；B 单个共振从 3 移到 2.5，n(0.7) − n(0.4) 变大（错）；C 频率低于 ω_p 时穿透深度 1/√(ω_p² − ω²) 随频率降低而变短（错）；D ω 取各共振的 100 倍以上时 n < 1，让平行光线逐面折射穿过中间薄、边上厚的双凹透镜，出来朝光轴拐，中间厚的背着光轴拐（对）；E 自由电子气的 20° 棱镜，光线逐面折射，偏折的大小随频率减小（对）。',
    p3: '到达时间之差用一阶近似 L f_p²/(2c)·(1/f₁² − 1/f₂²)；和数值核对：t = L·dk/dω，k = ω√ε_r/c，用解析的 dk/dω − 1/c（不作 f_p ≪ f 的近似，写成不相消的形式），对 L 二分使时间差是 0.20 s。',
    p4: '自由电子的密度 (2πc/λ)²ε₀m/e² 除以原子的密度；和数值核对：对电子密度二分，使 ε_r(2πc/λ) = 0。',
  },
  compute() {
    // p1
    const glass = (lam: number) => 1.5045 + 4.22e3 / lam ** 2;
    const cross = (drop: number) => bisect((lam) => 1.4943 - drop + 8.5e3 / lam ** 2 - glass(lam), 300, 900);
    const p1a = agree(cross(0), Math.sqrt((8.5e3 - 4.22e3) / (1.5045 - 1.4943)), 'p1 18 ℃', 1e-9);
    const p1b = agree(cross(0.01), Math.sqrt((8.5e3 - 4.22e3) / (1.5045 - 1.4843)), 'p1 40 ℃', 1e-9);

    // p2
    /** 几个共振 [ω₀, 强度] 相加，不计阻尼的折射率。 */
    const nOf = (w: number, res: [number, number][]) => Math.sqrt(1 + res.reduce((s, [w0, f]) => s + f / (w0 * w0 - w * w), 0));
    const vis = [0.4, 0.5, 0.6, 0.7];
    const uv: [number, number] = [3, 10];
    const A = vis.some((w) => nOf(w, [uv, [0.1, 0.05]]) > nOf(w, [uv]));
    const spread = (w0: number) => nOf(0.7, [[w0, 10]]) - nOf(0.4, [[w0, 10]]);
    const B = [2.9, 2.5, 2, 1.5].some((w0) => spread(w0) < spread(3));
    const nFree = (x: number) => Math.sqrt(1 - 1 / (x * x)); // x = ω/ω_p
    /** 频率低于 ω_p 时场的穿透深度（以 c/ω_p 为单位）。C：频率调低，穿透得更深吗？ */
    const depth = (x: number) => 1 / Math.sqrt(1 - x * x);
    const C = [0.8, 0.5, 0.2, 0.05].some((x) => depth(x) > depth(0.95));
    /** 矢量形式的折射定律：d 是单位方向，nv 是迎着光的单位法线，返回折射后的单位方向。 */
    const refract = (d: [number, number], nv: [number, number], n1: number, n2: number): [number, number] => {
      const r = n1 / n2;
      const cosI = -(d[0] * nv[0] + d[1] * nv[1]);
      const k = r * cosI - Math.sqrt(1 - r * r * (1 - cosI * cosI));
      return [r * d[0] + k * nv[0], r * d[1] + k * nv[1]];
    };
    /**
     * 楔形的一小块：两面各倾斜 a，光沿 z 射入，返回出来的方向角（弧度），正的是偏向 +x。
     * a > 0 时越往 +x 越厚：放在光轴上方就是中间薄、边上厚的透镜的上半边。
     */
    const wedge = (n: number, a: number) => {
      const inside = refract([0, 1], [-Math.sin(a), -Math.cos(a)], 1, n);
      const out = refract(inside, [Math.sin(a), -Math.cos(a)], n, 1);
      return Math.atan2(out[0], out[1]);
    };
    const nX = nOf(300, [uv, [0.1, 0.05]]);
    check(wedge(1.5, 0.1) > 0 && wedge(1.5, -0.1) < 0, 'p2 可见光：中间薄的发散，中间厚的会聚');
    const D = nX < 1 && wedge(nX, 0.1) < 0 && wedge(nX, -0.1) > 0;
    const dev = (x: number) => Math.abs(wedge(nFree(x), Math.PI / 18));
    const E = [1.3, 1.6, 2, 5].every((x) => dev(x) > dev(x * 1.75));
    check(!A && !B && !C && D && E, 'p2');
    const p2 = chosen([A, B, C, D, E]);

    // p3
    const N3 = 2.0e5;
    const [f1, f2] = [80.5e6, 81.5e6];
    /** 单位距离的到达时间比光多出的部分：dk/dω − 1/c = (1/√ε_r − 1)/c，写成 (1 − ε_r)/(√ε_r(1 + √ε_r))/c。 */
    const extra = (f: number) => {
      const w = 2 * Math.PI * f;
      const x = (N3 * E_GIVEN * E_GIVEN) / (EPS0_GIVEN * ME_GIVEN * w * w);
      const n = Math.sqrt(1 - x);
      return x / (n * (1 + n)) / C_GIVEN;
    };
    // 用电离层那样密的电子核对 dk/dω 的式子（中心差分）
    {
      const nd = 1e12;
      const kk = (w: number) => (w * Math.sqrt(epsFree(nd, w))) / C_GIVEN;
      const w = 2 * Math.PI * 20e6;
      const dk = (kk(w * (1 + 1e-5)) - kk(w * (1 - 1e-5))) / (2e-5 * w);
      check(Math.abs(dk * C_GIVEN * Math.sqrt(epsFree(nd, w)) - 1) < 1e-6, 'p3 群速度是 cn');
    }
    const L3 = bisect((L) => L * (extra(f1) - extra(f2)) - 0.2, 1e15, 1e21);
    const fp2 = (N3 * E_GIVEN * E_GIVEN) / (4 * Math.PI ** 2 * ME_GIVEN * EPS0_GIVEN);
    const p3 = agree(L3 / 9.46e15, (2 * C_GIVEN * 0.2) / (fp2 * (1 / f1 ** 2 - 1 / f2 ** 2)) / 9.46e15, 'p3', 1e-6);

    // p4
    const perAtom = (lam: number, rho: number, M: number, what: string) => {
      const w = (2 * Math.PI * C_GIVEN) / lam;
      const atoms = (rho / M) * 6.022e23;
      return agree(bisect((n) => epsFree(n, w), 1e26, 1e31) / atoms, (w * w * EPS0_GIVEN * ME_GIVEN) / (E_GIVEN * E_GIVEN) / atoms, what, 1e-8);
    };
    const na = perAtom(210e-9, 970, 22.99e-3, 'p4 钠');
    const li = perAtom(205e-9, 534, 6.94e-3, 'p4 锂');

    return {
      p1: { type: 'tuple', value: [p1a, p1b] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [na, li] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
