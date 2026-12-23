// 独立验算 physics.quantum-mechanics.aharonov-bohm 的 p1–p4（简单题、中等题）。
// 不套「相位差是 qΦ/ħ」「每份是 h/|q|」「能级是 (n − qΦ/h)² 的倍数」，都从矢势沿路的线积分、波函数绕一圈接得上算起：
// p1 匀强磁场的矢势 (−By/2, Bx/2)，沿两条弯路各自积分得两路的相位，电荷取多大时，磁场变 24.8 mT 干涉项头一次复原；
// p2 细螺线管外的矢势，A–D 沿折线数值积分，算屏上一段条纹的平移；E 去掉矢势以后边界条件变成 ψ(C) = e^{iα}ψ(0)，在波数轴上扫出能级；
// p3 逐个试整数，允许的磁通量由「成对的电子绕一圈相位变 2π 的整数倍」定，取离当时最近的一个，对磁场二分；
// p4 晶须一段一段往前走，每一处把截面分成细环加出磁通量，相位差比起点少 2π 时停下。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.aharonov-bohm.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const h = 6.626e-34;
const e = 1.602e-19;
const hbar = h / (2 * Math.PI);
type P = [number, number];

/** 沿折线积分 A·dl，每一小段用中点。 */
function along(path: (s: number) => P, A: (p: P) => P, n = 4000): number {
  let sum = 0;
  let a = path(0);
  for (let i = 1; i <= n; i++) {
    const b = path(i / n);
    const v = A([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]);
    sum += v[0] * (b[0] - a[0]) + v[1] * (b[1] - a[1]);
    a = b;
  }
  return sum;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.aharonov-bohm',
  notes: {
    p1: '两条弯路圈住 0.50 μm²，磁场变 24.8 mT 时相位差正好变 2π，电荷是 0.3336e。填 0.334、0.333 都判对；把 h 写成 ħ 的 0.0531、倒数 3.00、按成对的电子算的 0.667 都判错。',
    p2: '中子两路的相位都不变（A 错）；磁通量 0.2 h/e 时电子、正电子的条纹各错开 0.2 个间距，方向相反（B 对）；两路从同一侧经过，条纹不动（C 错）；h/2e 和 5h/2e 时屏上的强度处处一样（D 对）；h/2e 时环上最低的能级从 0 变到四分之一个单位（E 错）。',
    p3: '磁场加到 7.790 μT 时，最近的允许值由 0 换成一份。填 7.79 判对；当成要加满一份（15.6）、按单个电子算（15.6）、把直径当半径（1.95）、先满一份再按 h/e 算（31.2）都判错。',
    p4: '一步一步走到 0.6273 μm 时相位差少了 2π。填 0.627 判对；按 h/2e 算（0.314）、漏了面积变化里的 2（1.25）、按 h/4e 算（0.157）、把 h 写成 ħ（0.0998）都判错。',
  },
  compute() {
    // ---------- p1 ----------
    // 源 (0,0) 到会合处 (1,0) μm 的两条半椭圆弧，合起来圈住 0.50 μm²
    const b = 0.5 / (Math.PI * 0.5);
    const arc = (sign: number) => (s: number): P => [0.5 * (1 - Math.cos(Math.PI * s)) * 1e-6, sign * b * Math.sin(Math.PI * s) * 1e-6];
    const uniform = (B: number) => (p: P): P => [(-B * p[1]) / 2, (B * p[0]) / 2];
    // 电荷是 z 个 e 时，磁场变 24.8 mT，两路的相对相位变多少
    const turn = (z: number): number => (z * e * Math.abs(along(arc(-1), uniform(0.0248)) - along(arc(1), uniform(0.0248)))) / hbar;
    const p1 = bisect((z) => turn(z) - 2 * Math.PI, 0.01, 2);
    const ok1 = (x: number): boolean => Math.abs(x - p1) <= 5e-3 * p1;
    check(ok1(0.334) && ok1(0.333), 'p1：填 0.334、0.333 判对');
    check(![p1 / (2 * Math.PI), 1 / p1, 2 * p1, p1 / 2].some(ok1), 'p1：常见的错答案判错');

    // ---------- p2 ----------
    const tube = (Phi: number) => (p: P): P => {
      const r2 = p[0] ** 2 + p[1] ** 2;
      return [(-Phi * p[1]) / (2 * Math.PI * r2), (Phi * p[0]) / (2 * Math.PI * r2)];
    };
    // 源 (−1, 0)，屏上一点 (1, y)，路中间拐在 (0, c)。返回相位
    const route = (c: number, y: number) => (s: number): P => (s < 0.5 ? [-1 + 2 * s, 2 * s * c] : [2 * s - 1, c + (2 * s - 1) * (y - c)]);
    const phase = (q: number, Phi: number, c: number, y: number): number => (q * along(route(c, y), tube(Phi), 2000)) / hbar;
    const ys = Array.from({ length: 21 }, (_, i) => -0.2 + 0.02 * i);
    // 没有磁通量时的相对相位取 2π y/0.1：条纹间距 0.1
    const rel = (q: number, Phi: number, up: number, down: number, y: number): number => (2 * Math.PI * y) / 0.1 + phase(q, Phi, down, y) - phase(q, Phi, up, y);
    const pattern = (q: number, Phi: number, up: number, down: number): number[] => ys.map((y) => (1 + Math.cos(rel(q, Phi, up, down, y))) / 2);
    const same = (u: number[], v: number[]): boolean => u.every((x, i) => Math.abs(x - v[i]!) < 1e-4);
    const unitFlux = h / e;
    const none = pattern(-e, 0, 0.5, -0.5);
    const A = !same(pattern(0, 0.37 * unitFlux, 0.5, -0.5), none);
    const shift = (q: number): number => -(rel(q, 0.2 * unitFlux, 0.5, -0.5, 0.03) - rel(q, 0, 0.5, -0.5, 0.03)) / (2 * Math.PI);
    const B = Math.abs(shift(e) + shift(-e)) < 1e-6 && Math.abs(Math.abs(shift(e)) - 0.2) < 1e-4;
    const C = [0.13, 0.37, 0.5].some((f) => !same(pattern(-e, f * unitFlux, 0.7, 0.4), pattern(-e, 0, 0.7, 0.4)));
    const D = same(pattern(-e, unitFlux / 2, 0.5, -0.5), pattern(-e, 2.5 * unitFlux, 0.5, -0.5));
    check(!same(pattern(-e, unitFlux / 2, 0.5, -0.5), none), 'p2：h/2e 时条纹和没有磁通量时不同');
    // 环周长取 1，矢势去掉以后 ψ'' = −k²ψ，ψ(1) = e^{iα}ψ(0)、ψ' 同样；有非零解的条件是 cos k = cos α。扫 k，取前几个 k²
    const levels = (alpha: number): number[] => {
      const f = (k: number): number => Math.cos(k) - Math.cos(alpha);
      const out: number[] = [];
      const st = 1e-3;
      for (let k = 0; k < 14; k += st) {
        const [l, m, r] = [Math.abs(f(k - st)), Math.abs(f(k)), Math.abs(f(k + st))];
        if (m <= l && m < r && m < 1e-3) out.push(k * k);
      }
      return out;
    };
    const loop = (Phi: number): number => (e * along((s) => [Math.cos(2 * Math.PI * s), Math.sin(2 * Math.PI * s)], tube(Phi))) / hbar;
    const [l0, l1, l2] = [levels(0), levels(loop(unitFlux / 2)), levels(loop(unitFlux))];
    const eq = (u: number[], v: number[]): boolean => u.length === v.length && u.every((x, i) => Math.abs(x - v[i]!) < 0.05);
    const E = eq(l0, l1);
    check(eq(l0, l2), 'p2：h/e 时整套能级复原');
    check(Math.abs(l0[0]!) < 1e-3 && Math.abs(l1[0]! / (2 * Math.PI) ** 2 - 0.25) < 1e-3, 'p2：h/2e 时最低一级是四分之一个单位');

    // ---------- p3 ----------
    const area = Math.PI * 6.5e-6 ** 2;
    const frozen = (B0: number, Q: number): number => {
      let best = 0;
      for (let k = -5; k <= 5; k++) {
        const Phi = (2 * Math.PI * k * hbar) / Q; // 绕一圈相位变 2πk
        if (Math.abs(Phi - B0 * area) < Math.abs((2 * Math.PI * best * hbar) / Q - B0 * area)) best = k;
      }
      return best;
    };
    const first = (Q: number): number => bisect((x) => (frozen(x * 1e-6, Q) === 0 ? -1 : 1), 0, 30);
    const p3 = first(2 * e);
    const ok3 = (x: number): boolean => Math.abs(x - p3) <= 5e-3 * p3;
    check(ok3(7.79) && ![2 * p3, first(e), p3 / 4, 4 * p3, p3 / 2].some(ok3), 'p3：填 7.79 判对，常见的错答案判错');

    // ---------- p4 ----------
    const flux = (r: number): number => {
      let s = 0;
      const n = 200;
      for (let i = 0; i < n; i++) s += 2.1 * 2 * Math.PI * ((i + 0.5) / n) * r * (r / n);
      return s;
    };
    const radius = (z: number): number => 0.5e-6 - 1.0e-9 * z; // z 以 μm 计
    const p4 = bisect((z) => (e * (flux(radius(0)) - flux(radius(z)))) / hbar - 2 * Math.PI, 0, 20);
    const ok4 = (x: number): boolean => Math.abs(x - p4) <= 5e-3 * p4;
    check(ok4(0.627) && ![p4 / 2, p4 / 4, 2 * p4, p4 / (2 * Math.PI)].some(ok4), 'p4：填 0.627 判对，常见的错答案判错');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
