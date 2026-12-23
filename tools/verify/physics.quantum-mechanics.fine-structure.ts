// 独立验算 physics.quantum-mechanics.fine-structure 的 p1–p4（简单题、中等题）。
// 不套讲解的 (n/(j+1/2) − 3/4)：三项修正各自数值求。动能的修正拿波函数做数值积分 −(α²/2)⟨(E − V)²⟩；
// 自旋-轨道耦合用数值积分的 ⟨(1/r) dV/dr⟩ 乘 L̂·Ŝ 矩阵的本征值；达尔文项用数值归一化后的 |ψ(0)|²。
// 最后和狄拉克方程的准确能级对一遍（只差 α⁴ 量级），选择定则按 l、j 逐对枚举。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.fine-structure.ts（加 --show 打印中间量）

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

const simpson = (f: (x: number) => number, a: number, b: number, n: number): number => {
  const h = (b - a) / n;
  let s = f(a) + f(b);
  for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h);
  return (s * h) / 3;
};

/** Z = 1 的径向函数 R(r)（没有归一化）：r^l e^{−r/n} 乘多项式，系数由径向方程的递推定，长度以玻尔半径为单位。 */
function radial(n: number, l: number): (r: number) => number {
  const c = [1];
  for (let k = 0; k < n - l - 1; k++) c.push((c[k]! * 2 * ((k + l + 1) / n - 1)) / ((k + 1) * (k + 2 * l + 2)));
  return (r) => r ** l * Math.exp(-r / n) * c.reduceRight((s, a) => s * r + a, 0);
}

/** L̂·Ŝ/ħ² 在 m_j 取定的 2×2 块里的较大、较小本征值（基底 |m_j−1/2,↑⟩、|m_j+1/2,↓⟩）。 */
function LS(l: number): { high: number; low: number } {
  const mj = 0.5;
  const [a, d] = [(mj - 0.5) / 2, -(mj + 0.5) / 2];
  const b = Math.sqrt(l * (l + 1) - (mj - 0.5) * (mj + 0.5)) / 2;
  const root = Math.sqrt(((a - d) / 2) ** 2 + b * b);
  return { high: (a + d) / 2 + root, low: (a + d) / 2 - root };
}

interface Parts { rel: number; so: number; dar: number; total: number; gross: number }
const memo = new Map<string, Parts>();

/** 核电荷 Z 的状态 n, l, j 的三项移动，单位 α² × 哈特里（27.2 eV）。 */
function parts(n: number, l: number, j: number, Z = 1): Parts {
  const key = [n, l, j, Z].join();
  const old = memo.get(key);
  if (old) return old;
  const R = radial(n, l);
  const w = (r: number) => R(Z * r);
  const top = (40 * n) / Z;
  const N = simpson((r) => (w(r) * r) ** 2, 0, top, 40000);
  // 能量由局部能量求，顺便核 w 真是径向方程的解
  const local = (r: number) => {
    const h = 2e-3 / Z;
    const u = (x: number) => x * w(x);
    const d2 = (-u(r + 2 * h) + 16 * u(r + h) - 30 * u(r) + 16 * u(r - h) - u(r - 2 * h)) / (12 * h * h);
    return -d2 / (2 * u(r)) + (l * (l + 1)) / (2 * r * r) - Z / r;
  };
  const E = local(1.3 / Z);
  for (const x of [0.45, 3.1, 7.7]) agree(local(x / Z), E, `${n},${l} 是径向方程的解`, 1e-6);
  const rel = (-0.5 * simpson((r) => (w(r) * (E * r + Z)) ** 2, 0, top, 40000)) / N;
  // (1/2)⟨(1/r) dV/dr⟩ L̂·Ŝ，V = −Z/r；l = 0 时照截平的约定取 0
  const cube = l === 0 ? 0 : simpson((r) => (r === 0 ? 0 : (w(r) ** 2 * Z) / r), 0, top, 40000) / N;
  const so = l === 0 ? 0 : (cube / 2) * (j > l ? LS(l).high : LS(l).low);
  // 达尔文项 (1/8)∇²V = (π/2) Z δ³(r)，|ψ(0)|² = R(0)²/(4πN)
  const dar = ((Math.PI / 2) * Z * w(0) ** 2) / (4 * Math.PI * N);
  const got = { rel, so, dar, total: rel + so + dar, gross: E };
  memo.set(key, got);
  return got;
}

const jOf = (l: number) => (l === 0 ? [0.5] : [l - 0.5, l + 0.5]);
const statesOf = (n: number) => Array.from({ length: n }, (_, l) => jOf(l).map((j) => ({ n, l, j }))).flat();

/** 狄拉克方程的准确能级减去玻尔能级，单位 α² × 哈特里。 */
function dirac(n: number, j: number, Z: number, a: number): number {
  const k = j + 0.5;
  const g = n - k + Math.sqrt(k * k - (Z * a) ** 2);
  return ((1 / Math.sqrt(1 + ((Z * a) / g) ** 2) - 1) / a ** 2 + Z ** 2 / (2 * n ** 2)) / a ** 2;
}

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.fine-structure',
  notes: {
    p1: '1s、2s 的三项移动各自数值积分，再相减。得 30.13，填 30.1。漏达尔文项、把 2s 的移动算成向上、只算 1s 的移动，都在容差以外。',
    p2: 'A、C、E 直接比数值求出的移动；B 对 Z = 1、2 各算一次比例；D 按 2j+1 加权求 8 个状态的平均。',
    p3: '间隔 10.969 GHz，对 α 二分。得 136.92，填 136.9。只用 9.911（漏兰姆移位）得 144.0，判错。',
    p4: '按 Δl = ±1、|Δj| ≤ 1 枚举所有跃迁，频率去重计数。得 8 种、73.85，填 73.8 和 73.9 都判对。',
  },
  compute() {
    const nu1 = 3.29e15 / 1e9; // |E₁|/h，GHz
    const hartree = 2 * nu1;
    const a = 1 / 137.0;

    // 三项之和和狄拉克方程的准确能级对一遍，n ≤ 4 全部状态；同 n 同 j 能量相同
    for (const n of [1, 2, 3, 4]) for (const s of statesOf(n)) {
      agree(parts(n, s.l, s.j).total, dirac(n, s.j, 1, 0.01), `${n},${s.l},${s.j} 和狄拉克能级`, 2e-4);
      check(parts(n, s.l, s.j).total < 0, '能级都降低');
    }

    // ---------- p1 ----------
    const move = (n: number, l: number, j: number, Z = 1, al = a) => parts(n, l, j, Z).total * al ** 2 * hartree;
    const p1 = move(2, 0, 0.5) - move(1, 0, 0.5);

    // ---------- p2 ----------
    const same = (x: number, y: number) => Math.abs(x / y - 1) < 1e-6;
    const A = same(move(3, 1, 1.5), move(3, 2, 2.5));
    const frac = (Z: number) => parts(2, 1, 1.5, Z).total / parts(2, 1, 1.5, Z).gross;
    const B = Math.abs(frac(2) / frac(1) - 4) < 1e-6;
    const C = same(move(4, 2, 2.5), move(4, 3, 2.5));
    const mean = statesOf(2).reduce((s, x) => s + (2 * x.j + 1) * move(2, x.l, x.j), 0) / 8;
    const D = Math.abs(mean) < 1e-6;
    const noSO = (l: number, j: number) => parts(2, l, j).rel + parts(2, l, j).dar;
    const E = same(noSO(0, 0.5), noSO(1, 0.5));
    const p2 = chosen([A, B, C, D, E]);

    // ---------- p3 ----------
    const gap = (inv: number) => move(2, 1, 1.5, 1, 1 / inv) - move(2, 1, 0.5, 1, 1 / inv);
    const p3 = bisect((x) => gap(x) - (9.911 + 1.058), 50, 300);
    const wrong3 = bisect((x) => gap(x) - 9.911, 50, 300);

    // ---------- p4 ----------
    const lines: { from: string; to: string; f: number }[] = [];
    for (const u of statesOf(4)) for (const d of statesOf(3)) {
      if (Math.abs(u.l - d.l) !== 1 || Math.abs(u.j - d.j) > 1) continue;
      lines.push({ from: `4,${u.l},${u.j}`, to: `3,${d.l},${d.j}`, f: move(4, u.l, u.j, 2) - move(3, d.l, d.j, 2) });
    }
    const sorted = lines.map((x) => x.f).sort((x, y) => x - y);
    const kinds = sorted.filter((f, i) => i === 0 || f - sorted[i - 1]! > 1e-3);
    const width = sorted[sorted.length - 1]! - sorted[0]!;
    const nm = 299792458 / (((parts(4, 0, 0.5, 2).gross - parts(3, 0, 0.5, 2).gross) * hartree) * 1e9) * 1e9;
    agree(nm, 468.6, 'p4：波长', 1e-3);

    if (process.argv.includes('--show')) {
      console.log({ p1, abcde: [A, B, C, D, E], mean, p3, wrong3, width, kinds, nm });
      console.log(lines);
      for (const n of [1, 2, 3]) for (const s of statesOf(n)) console.log(n, s.l, s.j, parts(n, s.l, s.j));
    }
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [kinds.length, width] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
