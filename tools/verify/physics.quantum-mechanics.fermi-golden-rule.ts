// 独立验算 physics.quantum-mechanics.fermi-golden-rule 的 p1–p4（简单题、中等题）。
// 不套黄金规则的式子，也不套 Γ = ħ/τ：
// p1 让振幅的平方按寿命衰减，数值求它的频谱（傅里叶积分），二分出让谱的半高全宽等于 37.3 meV 的寿命，再数这段时间里光振动几次；
// p2 一个初态连着几百个等间隔的末态，让整组振幅照薛定谔方程一小步一小步走（ħ = 1），量出还剩多少，逐条检验；E 用只有三个末态、都偏开的情形，扫很长的时间；
// p3 把电子、中微子的动量空间切成小格子，直接数末端那一段占多少，再用数值积分定到 1e-9；
// p4 数大盒子里的自由粒子状态，两条出路各数各的，二分出第二条占四分之一的地方；另外真数格点看一眼。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.fermi-golden-rule.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

/** 辛普森积分。 */
function simpson(f: (x: number) => number, a: number, b: number, n: number): number {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let k = 1; k < n; k++) s += (k % 2 ? 4 : 2) * f(a + k * h);
  return (s * h) / 3;
}

/** 二分：f 在 [a, b] 上单调，找 f = 0。 */
function bisect(f: (x: number) => number, a: number, b: number): number {
  let [lo, hi] = [a, b];
  const up = f(hi) > f(lo);
  for (let k = 0; k < 100; k++) {
    const m = (lo + hi) / 2;
    if (f(m) > 0 === up) hi = m;
    else lo = m;
  }
  return (lo + hi) / 2;
}

/** 一个初态（能量 0）连着末态（能量 e[n]、实矩阵元 w[n]），ħ = 1。返回每隔 every 步还在初态的概率。 */
function leak(e: number[], w: number[], T: number, n: number, every: number): number[] {
  const N = e.length;
  const dt = T / n;
  // 每一步先让末态自己转半步，再让初态和「亮的」组合转一下（严格可解），再转半步：幺正的分裂步法
  const W = Math.sqrt(w.reduce((s, x) => s + x * x, 0));
  const u = w.map((x) => x / W);
  const [ch, sh] = [e.map((x) => Math.cos((x * dt) / 2)), e.map((x) => -Math.sin((x * dt) / 2))];
  const [C, S] = [Math.cos(W * dt), Math.sin(W * dt)];
  let [ar, ai] = [1, 0];
  const br = new Array<number>(N).fill(0);
  const bi = new Array<number>(N).fill(0);
  const turn = (): void => {
    for (let k = 0; k < N; k++) {
      const x = br[k]! * ch[k]! - bi[k]! * sh[k]!;
      bi[k] = br[k]! * sh[k]! + bi[k]! * ch[k]!;
      br[k] = x;
    }
  };
  const out = [1];
  for (let s = 1; s <= n; s++) {
    turn();
    let [dr, di] = [0, 0];
    for (let k = 0; k < N; k++) {
      dr += u[k]! * br[k]!;
      di += u[k]! * bi[k]!;
    }
    // e^{-iWσx dt}
    const [nr, ni] = [C * ar + S * di, C * ai - S * dr];
    const [mr, mi] = [C * dr + S * ai - dr, C * di - S * ar - di];
    [ar, ai] = [nr, ni];
    for (let k = 0; k < N; k++) {
      br[k] = br[k]! + u[k]! * mr;
      bi[k] = bi[k]! + u[k]! * mi;
    }
    turn();
    if (s % every === 0) out.push(ar * ar + ai * ai);
  }
  return out;
}
/** 等间隔的一排末态，从 −B 到 B。 */
const ladder = (gap: number, B: number): number[] => {
  const m = Math.round(B / gap);
  return Array.from({ length: 2 * m + 1 }, (_, k) => (k - m) * gap);
};

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.fermi-golden-rule',
  notes: {
    p1: '谱的半高全宽 37.3 meV 对应寿命 17.646 fs，光振动 256.4 次。照题面填 17.6、256 判对；由舍入后的 17.6 往下算是 255.8，也判对。用 h/Γ（111 fs）、ħ/2Γ（8.82）、半衰期（12.2）、忘了 2π 的次数（1611）都判错。',
    p2: 'A：矩阵元减半，量出的寿命变为 4 倍。B：单开 3、6 的两条一起开，量出 2。C：间隔减半、矩阵元不变，寿命减半。D：同一时刻甲剩的是乙剩的平方，只在乙正好剩一半的那一刻才是一半。E：三个偏开的末态，扫到一阶周期的上千倍，概率不超过一个定数。',
    p3: '两个积分直接相比，占 3.39877e-10，每秒 33.988 个（末段的根号没有当作常数；当作常数是 3.39945e-10，差万分之二）。照题面填 3.40、34.0 判对。只数电子状态的（少了平方）、以为和长度成正比的（5.4e-4）、和长度平方成正比的都判错。',
    p4: '两条出路各数各的状态，第二条占 1/4 在 55.2375 meV。填 55.2 判对。把「占四分之一」当成「是第一条的四分之一」（52.4）、当成速率和能量成正比（73.7）、从第二道门槛量起（6.14）都判错。',
  },
  compute() {
    // ---------- p1 ----------（时间用 fs，能量用 eV）
    const hbar = 0.6582; // eV·fs
    const spec = (tau: number, dE: number): number => {
      // 振幅 e^{-t/2τ} 在偏开 dE 处的傅里叶积分
      const T = 60 * tau;
      const re = simpson((t) => Math.exp(-t / (2 * tau)) * Math.cos((dE * t) / hbar), 0, T, 6000);
      const im = simpson((t) => Math.exp(-t / (2 * tau)) * Math.sin((dE * t) / hbar), 0, T, 6000);
      return re * re + im * im;
    };
    const tau = bisect((x) => spec(x, 0.0373 / 2) / spec(x, 0) - 0.5, 2, 200);
    const mean = simpson((t) => Math.exp(-t / tau), 0, 60 * tau, 6000); // 平均活多久
    const turns = (60.1 / (2 * Math.PI * hbar)) * mean;
    const p1 = [mean, turns];
    const ok1 = (x: number[]): boolean => x.every((v, i) => Math.abs(v - p1[i]!) <= 5e-3 * p1[i]!);
    check(ok1([17.6, 256]) && ![[111, 256], [8.82, 128], [12.2, 178], [17.6, 1611]].some(ok1), 'p1：填 17.6、256 判对，常见的错答案判错');

    // ---------- p2 ----------（ħ = 1）
    const life = (e: number[], w: number[]): number => {
      const P = leak(e, w, 12, 2400, 1);
      // 由两个时刻剩下的比，定出寿命（取 4 和 12，避开最开头）
      return 8 / Math.log(P[800]! / P[2400]!);
    };
    const [B, gap] = [16, 0.05];
    const E0 = ladder(gap, B);
    const w0 = 0.04;
    const t1 = life(E0, E0.map(() => w0));
    const tA = life(E0, E0.map(() => w0 / 2));
    const near = (x: number, y: number, r = 0.03): boolean => Math.abs(x / y - 1) < r;
    const a = near(tA / t1, 2);
    check(near(tA / t1, 4), `p2 A：矩阵元减半，寿命变为 ${(tA / t1).toFixed(3)} 倍`);
    // B：两条出路，寿命 3 和 6（时间以 t1 量的比例调矩阵元）
    const wOf = (T: number): number => w0 * Math.sqrt(t1 / T);
    const [l1, l2] = [life(E0, E0.map(() => wOf(3))), life(E0, E0.map(() => wOf(6)))];
    const both = life([...E0, ...E0], [...E0.map(() => wOf(3)), ...E0.map(() => wOf(6))]);
    check(near(l1, 3) && near(l2, 6) && near(both, 2), `p2 B：${l1.toFixed(3)}、${l2.toFixed(3)}，一起开 ${both.toFixed(3)}`);
    const b = near(both, 4.5);
    const half = ladder(gap / 2, B);
    const tC = life(half, half.map(() => w0));
    const c = near(tC / t1, 0.5);
    // D：宽度是 2 倍的（寿命短一半）在同一时刻剩多少
    const P1 = leak(E0, E0.map(() => w0), 12, 2400, 400);
    const P2 = leak(half, half.map(() => w0), 12, 2400, 400);
    const d = P1.slice(1).every((x, k) => near(P2[k + 1]! / x, 0.5, 0.05));
    // E：一阶公式，三个偏开的末态，直接把一阶振幅的积分写出来
    const lv = [0.7, -1.3, 2.9];
    const first = (t: number): number =>
      lv.reduce((s, x) => s + ((0.01 * Math.sin((x * t) / 2)) / (x / 2)) ** 2, 0);
    let [m1, m2] = [0, 0];
    for (let k = 1; k <= 400000; k++) {
      const v = first(k * 0.05);
      if (k <= 40000) m1 = Math.max(m1, v);
      m2 = Math.max(m2, v);
    }
    const e = m2 < 1.02 * m1; // 再等十倍的时间，也不再往上长

    // ---------- p3 ----------（能量用 keV）
    const Q = 18.6;
    // 换元 E = Q s²，去掉开头的根号
    const g = (s: number): number => 2 * s * s * (1 - s * s) ** 2;
    const whole = simpson(g, 0, 1, 20000);
    const cut = 1 - 0.01 / Q;
    // 末端换成离端点的距离积，免得相减丢位
    const tail = simpson((y) => Math.sqrt(1 - y) * y * y, 0, 1 - cut, 200);
    const share = tail / whole;
    // 数状态：电子 p² 、中微子 p²，能量守恒那一条带上的格子（粗一些的末端，看比例对不对）
    const count = (d0: number): number => {
      const n = 200000;
      let [all, end] = [0, 0];
      for (let i = 0; i < n; i++) {
        const p = (i + 0.5) / n; // 电子动量，以最大的为单位
        const q = 1 - p * p; // 中微子动量 ∝ 剩下的能量
        const v = p * p * q * q;
        all += v;
        if (q < d0) end += v;
      }
      return end / all;
    };
    const rough = simpson((y) => Math.sqrt(1 - y) * y * y, 0, 0.1, 2000) / whole;
    check(near(count(0.1), rough, 0.01), `p3：动量空间数格子，末端一成占 ${count(0.1).toExponential(3)}，积分 ${rough.toExponential(3)}`);
    const p3 = [share * 1e10, share * 1e11];
    const ok3 = (x: number[]): boolean => x.every((v, i) => Math.abs(v - p3[i]!) <= 5e-3 * p3[i]!);
    check(ok3([3.4, 34]) && ![[5.38e6, 5.38e7], [10.2, 102], [1.55, 15.5]].some(ok3), 'p3：填 3.40、34.0 判对，常见的错答案判错');

    // ---------- p4 ----------（能量用 meV）
    const gap4 = 49.1;
    const ball = (E: number): number => (E > 0 ? E ** 1.5 : 0); // 能量不超过 E 的状态个数 ∝ 动量球的体积
    const dens = (E: number): number => (E > 0 ? (ball(E * (1 + 1e-5)) - ball(E * (1 - 1e-5))) / (2e-5 * E) : 0);
    const part = (E: number): number => dens(E - gap4) / (dens(E) + dens(E - gap4));
    const p4 = bisect((x) => part(x) - 0.25, gap4 + 1e-6, 71);
    // 真数格点：盒子大到第一条出路的球半径是 240 格
    const R2 = 240 ** 2;
    const shell = (r2: number, w: number): number => {
      let s = 0;
      const M = Math.ceil(Math.sqrt(r2 + w));
      for (let i = 1; i <= M; i++)
        for (let j = 1; j <= M; j++) {
          const rest = r2 + w - i * i - j * j;
          if (rest < 1) continue;
          s += Math.floor(Math.sqrt(rest)) - Math.floor(Math.sqrt(Math.max(0, r2 - w - 1e-9 - i * i - j * j)));
        }
      return s;
    };
    const [n1, n2] = [shell(R2, 600.5), shell((R2 * (p4 - gap4)) / p4, 600.5)];
    check(near(n2 / (n1 + n2), 0.25, 0.03), `p4：真数格点，第二条占 ${(n2 / (n1 + n2)).toFixed(4)}`);
    const ok4 = (x: number): boolean => Math.abs(x - p4) <= 5e-3 * p4;
    check(ok4(55.2) && ![52.4, 73.7, 6.14, 65.5].some(ok4), 'p4：填 55.2 判对，常见的错答案判错');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: chosen([a, b, c, d, e]) },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
