// 独立验算 physics.condensed-matter.tight-binding 的 p1–p4（简单题、中等题）。
// 不套讲解的能带公式和狄拉克点的位置：格子的点排出来，邻居按距离找，斜率、能隙、最挤的间隔都数值地量。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.tight-binding.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type P = [number, number];

const S3 = Math.sqrt(3);
/** 相邻的点相距 1 时，从实心点到三个空心邻居的矢量。 */
const TO_NEAR: P[] = [
  [-S3 / 2, -0.5],
  [S3 / 2, -0.5],
  [0, 1],
];
/** 三个邻居的相位之和的大小。两带的间隔是它的 2t 倍。 */
const size = (kx: number, ky: number): number => {
  let re = 0;
  let im = 0;
  for (const [x, y] of TO_NEAR) {
    re += Math.cos(kx * x + ky * y);
    im += Math.sin(kx * x + ky * y);
  }
  return Math.hypot(re, im);
};

/** 从 (x, y) 出发，逐步缩小步长，把 g 往小里走。 */
function descend(g: (x: number, y: number) => number, x: number, y: number): P {
  let at: P = [x, y];
  for (let step = 0.1; step > 1e-13; ) {
    let moved = false;
    for (let i = 0; i < 12; i++) {
      const next: P = [at[0] + step * Math.cos((i * Math.PI) / 6), at[1] + step * Math.sin((i * Math.PI) / 6)];
      if (g(...next) < g(...at)) {
        at = next;
        moved = true;
      }
    }
    if (!moved) step /= 2;
  }
  return at;
}

const near = (p: P, q: P, d: number) => Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1]) - d) < 1e-6;

/** 一片格子上，每个点只和相距 1 的点相连，照 iħψ' = Hψ 走一段时间（每个点的能量取 0），返回留在 inside 里的概率。 */
function stay(points: P[], start: number[], t: number, time: number): number {
  const links = points.map((p) => points.flatMap((q, j) => (near(p, q, 1) ? [j] : [])));
  let re = [...start];
  let im = start.map(() => 0);
  const h = (v: number[]) => links.map((js) => -t * js.reduce((s, j) => s + v[j], 0));
  const steps = 400;
  const dt = time / steps;
  for (let s = 0; s < steps; s++) {
    // 泰勒展开到四阶：ψ → Σ (−iH dt)^n ψ / n!
    let [a, b] = [re, im];
    const [nr, ni] = [[...re], [...im]];
    for (let n = 1; n <= 4; n++) {
      const [ha, hb] = [h(a), h(b)];
      a = hb.map((v) => (v * dt) / n);
      b = ha.map((v) => (-v * dt) / n);
      a.forEach((v, i) => (nr[i] += v));
      b.forEach((v, i) => (ni[i] += v));
    }
    [re, im] = [nr, ni];
  }
  const total = start.reduce((s, v) => s + v * v, 0);
  return start.reduce((s, v, i) => s + (v !== 0 ? re[i] ** 2 + im[i] ** 2 : 0), 0) / total;
}

/** 数值找出的几个相碰处，和那里圆锥的斜率。 */
const ZEROS: P[] = [];
for (let i = 0; i < 24; i++) {
  const p = descend(size, 3 * Math.cos((i * Math.PI) / 12), 3 * Math.sin((i * Math.PI) / 12));
  if (size(...p) < 1e-9 && !ZEROS.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-6)) ZEROS.push(p);
}
const SLOPE = size(ZEROS[0][0] + 1e-6, ZEROS[0][1]) / 1e-6;

/**
 * 碳管 (n, m)（格矢夹角 60°，长 √3，相邻的碳相距 1）：绕一圈相位是 2π 整数倍的那些 k 里，|f| 最小是多少。
 * line 照圆锥算；scan 为真时，full 照没有近似的 |f| 逐点扫。
 */
function tube(n: number, m: number, scan = true): { around: number; full: number; line: number } {
  const c: P = [S3 * n + (S3 / 2) * m, 1.5 * m];
  const around = Math.hypot(...c);
  const [ux, uy] = [c[0] / around, c[1] / around];
  let full = Infinity;
  // 直线能带：到最近一个相碰处的距离，乘上圆锥的斜率
  let off = Infinity;
  for (let j = -n - m; j <= n + m; j++) {
    const along = (2 * Math.PI * j) / around;
    if (scan) for (let s = -4; s <= 4; s += 0.002) full = Math.min(full, size(along * ux - s * uy, along * uy + s * ux));
    for (const [x, y] of ZEROS) off = Math.min(off, Math.abs(x * ux + y * uy - along));
  }
  return { around, full, line: off * SLOPE };
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.tight-binding',
  notes: {
    p1: '三角格子的一格里撒点往离分子最远处走，停在两个不同的点上，相距是分子间隔的 1/√3，各有三个邻居，是蜂窝。两张蜂窝形状一样，速度正比于跳动的能量乘间隔，得 0.2602，填 0.26。常见的错：第一空填 1、3；把 1.92 nm 当成相邻落脚点的间隔得 0.45；都判错。',
    p2: '排一片笼目，照薛定谔方程逐步走。交替时留在六个角上的概率一直是 1，能量 E0 + 2t，t 加倍也一样；同号时 3ħ/t 以后只剩 3%；方格子的小方格只剩 1%。所以 B、C。',
    p3: '绕一圈相位是 2π 整数倍的 k 里逐点扫。(13,7) 能隙是 0，(12,8)、(15,4) 不是。由能隙求 t：两根有能隙的管子各算出「t 取 1 时能隙乘直径」，照圆锥算是同一个数，照没有近似的能带扫差不到 2%，量到的 0.60 × 1.4 除以它得 2.958，填 3.0、2.96 都判对。常见的错：少算一半 5.9，判错。机会：n、m 从 1 到 30 的 900 根逐根看相碰处在不在允许的线上，300 根是金属；n、m 不超过 8 的再逐点扫一遍，判得一样。',
    p4: '倒格子的一格里均匀取 900 万个 k，间隔在 2t 的一小格里最多（不是最大的 6t）；再精确找到梯度为 0 的那一点，间隔正好 2t，得 2.8506，填 2.85。常见的错：当成 t 得 5.70，当成 6t 得 0.95，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    // 分子排成三角格子（边长 1），一格里撒点往离分子最远处走，数出几个不同的落脚点，再量最近两个相距多少
    const molecules: P[] = [];
    for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) molecules.push([i + j / 2, (S3 / 2) * j]);
    const crowd = (x: number, y: number) => -Math.min(...molecules.map(([a, b]) => Math.hypot(x - a, y - b)));
    const spots: P[] = [];
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < 6; j++) {
        const [u, v] = [(i + 0.5) / 6, (j + 0.5) / 6];
        const p = descend(crowd, u + v / 2, (S3 / 2) * v);
        // 折回一格里
        const b = ((p[1] / (S3 / 2)) % 1 + 1) % 1;
        const a = ((p[0] - p[1] / S3) % 1 + 1) % 1;
        const q: P = [a + b / 2, (S3 / 2) * b];
        if (Math.abs(crowd(...p) + 1 / S3) < 1e-6 && !spots.some((r) => Math.hypot(r[0] - q[0], r[1] - q[1]) < 1e-4)) spots.push(q);
      }
    const step = Math.hypot(spots[0][0] - spots[1][0], spots[0][1] - spots[1][1]);
    // 落脚点最近的邻居各有三个，才是蜂窝
    const all = spots.flatMap(([x, y]) => molecules.map(([a, b]): P => [x + a, y + b]));
    check(all.filter((q) => Math.abs(Math.hypot(q[0] - spots[0][0], q[1] - spots[0][1]) - step) < 1e-4).length === 3, 'p1：落脚点各有三个邻居');
    const ratio = (0.09 * 1.92 * step) / (2.7 * 0.142);

    // ---------- p2 ----------
    // 笼目：边长 1 的三角形、六边形；以一个六边形的中心为原点
    const kagome: P[] = [];
    for (let i = -8; i <= 8; i++)
      for (let j = -8; j <= 8; j++)
        for (const [u, v] of [
          [1, 0],
          [0, 1],
          [1, 1],
        ]) {
          const [a, b] = [2 * i + u, 2 * j + v];
          const p: P = [a + b / 2, (S3 / 2) * b];
          if (Math.hypot(...p) < 9) kagome.push(p);
        }
    check(kagome.filter((q) => near(q, [1, 0], 1)).length === 4, 'p2：笼目每个点四个邻居');
    const ring = (sign: (i: number) => number) => {
      const v = kagome.map(() => 0);
      for (let i = 0; i < 6; i++) {
        const at: P = [Math.cos((i * Math.PI) / 3), Math.sin((i * Math.PI) / 3)];
        const j = kagome.findIndex((p) => near(p, at, 0));
        check(j >= 0, 'p2：六边形的角在格子上');
        v[j] = sign(i);
      }
      return v;
    };
    const alternate = ring((i) => (i % 2 ? -1 : 1));
    const square: P[] = [];
    for (let i = -7; i <= 8; i++) for (let j = -7; j <= 8; j++) square.push([i, j]);
    const plaquette = square.map(([x, y]) => ((x === 0 || x === 1) && (y === 0 || y === 1) ? ((x + y) % 2 ? -1 : 1) : 0));
    // 交替时能量：任一个角上 (Hψ)/ψ，t = 1
    const corner = alternate.findIndex((v) => v === 1);
    const energy = -kagome.reduce((s, q, j) => s + (near(kagome[corner], q, 1) ? alternate[j] : 0), 0);
    const kept = stay(kagome, alternate, 1, 3);
    const p2 = chosen([
      kept < 0.999,
      kept > 0.999 && Math.abs(energy - 2) < 1e-12,
      stay(kagome, alternate, 2, 3) > 0.999,
      stay(kagome, ring(() => 1), 1, 3) > 0.999,
      stay(square, plaquette, 1, 3) > 0.999,
    ]);

    // ---------- p3 ----------
    const tubes = [[13, 7], [12, 8], [15, 4]].map(([n, m]) => ({ n, ...tube(n, m) }));
    // 直径（nm）：题面说三根都约 1.37
    check(tubes.every((s) => Math.abs((s.around * 0.142) / Math.PI - 1.37) < 0.015), 'p3：三根的直径都约 1.37 nm');
    const metal = tubes.filter((s) => s.line < 1e-6);
    check(metal.length === 1 && metal[0].full < 0.01, 'p3：正好一根是金属');
    // t 取 1 eV 时，能隙乘直径（eV·nm）；量到的 0.60 eV × 1.4 nm 除以它就是 t
    const each = tubes.filter((s) => s.line >= 1e-6).map((s) => ({ line: (2 * s.line * s.around * 0.142) / Math.PI, full: (2 * s.full * s.around * 0.142) / Math.PI }));
    check(each.every((g) => Math.abs(g.full / g.line - 1) < 0.02), 'p3：直线能带和没有近似的能带差不到 2%');
    agree(each[0].line, each[1].line, 'p3：有能隙的管子，能隙乘直径是同一个数', 1e-9);
    const hop = (0.6 * 1.4) / each[0].line;
    // 随便取 n、m：逐根数金属管
    let metals = 0;
    for (let n = 1; n <= 30; n++)
      for (let m = 1; m <= 30; m++) {
        const zero = tube(n, m, false).line < 1e-6;
        if (zero) metals++;
        if (n <= 8 && m <= 8) check(tube(n, m).full < 0.01 === zero, 'p3：逐点扫和看线判得一样');
      }

    // ---------- p4 ----------
    // 两带的间隔（以 t 为单位）分成小格，数哪一格里的 k 最多；k 均匀铺满倒格子的一格
    const N = 3000;
    const bins = new Array<number>(301).fill(0);
    for (let i = 0; i < N; i++)
      for (let j = 0; j < N; j++) {
        const [p, q] = [(2 * Math.PI * (i + 0.37)) / N, (2 * Math.PI * (j + 0.61)) / N];
        bins[Math.floor((2 * Math.hypot(1 + Math.cos(p) + Math.cos(q), Math.sin(p) + Math.sin(q))) / 0.02)]++;
      }
    const fullest = (bins.indexOf(Math.max(...bins)) + 0.5) * 0.02;
    // 小格只定得到 ±0.01；最挤处在 |f| 的梯度为 0、又不是最大最小的地方，精确地找一遍
    const slope2 = (x: number, y: number) => {
      const e = 1e-5;
      return ((size(x + e, y) - size(x - e, y)) / (2 * e)) ** 2 + ((size(x, y + e) - size(x, y - e)) / (2 * e)) ** 2;
    };
    const flat = descend(slope2, 0.1, 2);
    const gap = 2 * size(...flat);
    agree(gap, fullest, 'p4：梯度为 0 处的间隔就是数出来最挤的间隔', 0.011);
    const p4 = 1240 / 217.5 / gap;

    return {
      p1: { type: 'tuple', value: [spots.length, ratio] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [metal[0].n, hop, metals / 900] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
