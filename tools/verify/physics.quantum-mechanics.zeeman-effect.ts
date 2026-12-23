// 独立验算 physics.quantum-mechanics.zeeman-effect 的 p1–p4（简单题、中等题）。
// 不套朗德的式子，也不套波长之差的近似式：
// p1、p2 在 |m_l, m_s⟩ 里写出 ζL·S + μ_B B(L_z + 2S_z) 的矩阵，数值对角化，
//    弱磁场（μ_B B 是 ζ 的 1e-4）里直接量分出几级、隔多宽、自旋朝上的概率；
//    p2 D 逐对列出跃迁数不同的能量差，E 由准确的波长数；
// p3 逐个 (m 下, m 上) 列出跃迁，沿磁场看时只留垂直于磁场振动的，再对准确的波长差二分出 B；
// p4 对两条波长解出 B 和共同的上移，另用正推核对。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.zeeman-effect.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Vec = { E: number; v: number[] };

/** 实对称矩阵的本征值和本征矢（雅可比转动），由低到高排。 */
function eigen(A0: number[][]): Vec[] {
  const n = A0.length;
  const A = A0.map((r) => [...r]);
  const V: number[][] = A.map((_, i) => A.map((__, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 60; sweep++) {
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(A[p]![q]!) < 1e-18) continue;
        const t0 = (A[q]![q]! - A[p]![p]!) / (2 * A[p]![q]!);
        const t = (t0 >= 0 ? 1 : -1) / (Math.abs(t0) + Math.sqrt(t0 * t0 + 1));
        const c = 1 / Math.sqrt(t * t + 1);
        const s = t * c;
        for (let k = 0; k < n; k++) {
          const [x, y] = [A[k]![p]!, A[k]![q]!];
          A[k]![p] = c * x - s * y;
          A[k]![q] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [A[p]![k]!, A[q]![k]!];
          A[p]![k] = c * x - s * y;
          A[q]![k] = s * x + c * y;
        }
        for (let k = 0; k < n; k++) {
          const [x, y] = [V[k]![p]!, V[k]![q]!];
          V[k]![p] = c * x - s * y;
          V[k]![q] = s * x + c * y;
        }
      }
    }
  }
  return A.map((r, i) => ({ E: r[i]!, v: V.map((row) => row[i]!) })).sort((a, b) => a.E - b.E);
}

/** |m_l, m_s⟩ 的一组基。 */
const basis = (l: number): { ml: number; ms: number }[] => {
  const out: { ml: number; ms: number }[] = [];
  for (let ml = l; ml >= -l; ml--) for (const ms of [0.5, -0.5]) out.push({ ml, ms });
  return out;
};
/** L·S + b(L_z + 2S_z)，以 ζ 为单位，b = μ_B B/ζ。 */
function hamiltonian(l: number, b: number): number[][] {
  const B = basis(l);
  return B.map((r) =>
    B.map((c) => {
      if (r.ml === c.ml && r.ms === c.ms) return r.ml * r.ms + b * (r.ml + 2 * r.ms);
      if (r.ml + r.ms !== c.ml + c.ms || Math.abs(r.ml - c.ml) !== 1) return 0;
      const lo = Math.min(r.ml, c.ml);
      return 0.5 * Math.sqrt(l * (l + 1) - lo * (lo + 1)); // ½(L₊S₋ + L₋S₊)
    }),
  );
}
/** 弱磁场里分成的各组：按零场能量归组，返回每组的级数、相邻间隔（以 μ_B B 为单位）。 */
function weak(l: number, b = 1e-5): { zero: number; levels: Vec[]; gaps: number[] }[] {
  const all = eigen(hamiltonian(l, b));
  const zeros = l === 0 ? [0] : [l / 2, -(l + 1) / 2];
  return zeros.map((zero) => {
    const levels = all.filter((s) => Math.abs(s.E - zero) < 0.1);
    return { zero, levels, gaps: levels.slice(1).map((s, i) => (s.E - levels[i]!.E) / b) };
  });
}

/** 从 (j 下, g 下) 到 (j 上, g 上) 看得见的各条：能量差的挪动（以 μ_B B 为单位）和 m 的变化。 */
function lines(jd: number, gd: number, ju: number, gu: number): { x: number; dm: number }[] {
  const out: { x: number; dm: number }[] = [];
  for (let a = -jd; a <= jd; a++)
    for (let c = -ju; c <= ju; c++) {
      const dm = c - a;
      if (Math.abs(dm) > 1 || (jd === ju && a === 0 && c === 0)) continue;
      out.push({ x: gu * c - gd * a, dm });
    }
  return out;
}
const distinct = (xs: number[]): number => new Set(xs.map((x) => x.toFixed(9))).size;
const within = (x: number[], a: number[], rel: number): boolean => x.every((v, i) => Math.abs(v - a[i]!) <= rel * Math.abs(a[i]!));

const HC = 1239.84;
const MUB = 5.788e-5;

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.zeeman-effect',
  notes: {
    p1: '矩阵对角化：l 从 0 到 6，弱磁场里分成 4 级的只有 l=1 的上面一组（间隔 4/3）和 l=2 的下面一组（间隔 4/5）。题面 112/140 = 0.8，l=2。',
    p2: 'A：l=1 到 6 逐个比，间隔 1+1/(2l+1) 对 1−1/(2l+1)。B：读到朝上的概率 1/3。C：矩阵在每个磁场下都不把不同的 m_l+m_s 连起来。D：逐对列出只有 3 种能量差。E：由准确的波长数，间隔之比 4.00。',
    p3: '沿磁场看只剩 Δm=±1，2 条；由准确的波长差二分得 0.25022 T，填 0.250 判对。以为外面两条相距 g·μ_B B（0.500）、用 g=1（0.626）、多算一倍（0.125）都判错。',
    p4: '两条波长解出 830.970 T、共同上移 3.96046 meV，正推回去合得上；上移折成 ⟨x²+y²⟩ 之差约 93 a₀²，对 n=3、2 是合理的大小。照三位填 831、3.96 判对。拿波长取平均（2.74）、只看中间一条（2.02）都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const target = 112e6 / (14.0e9 * 0.01);
    const hits: number[] = [];
    const four: string[] = [];
    for (let l = 0; l <= 6; l++)
      for (const g of weak(l)) {
        if (g.levels.length !== 4) continue;
        four.push(`l=${l}：${g.gaps[0]!.toFixed(4)}`);
        check(Math.max(...g.gaps) - Math.min(...g.gaps) < 1e-3, `p1：l=${l} 的 4 级间隔相等`);
        if (Math.abs(g.gaps[0]! - target) < 0.02) hits.push(l);
      }
    check(hits.length === 1, `p1：分成 4 级的有 ${four.join('；')}，合题面 ${target.toFixed(3)} 的只有 l=${hits.join()}`);

    // ---------- p2 ----------
    let A = true;
    for (let l = 1; l <= 6; l++) {
      const [up, dn] = weak(l) as [ReturnType<typeof weak>[0], ReturnType<typeof weak>[0]];
      check(up.levels.length === 2 * l + 2 && dn.levels.length === 2 * l, `p2 A：l=${l} 两组各 ${up.levels.length}、${dn.levels.length} 级，间隔 ${up.gaps[0]!.toFixed(4)}、${dn.gaps[0]!.toFixed(4)}`);
      A &&= up.gaps[0]! > dn.gaps[0]!;
    }
    const p12 = weak(1)[1]!.levels[1]!; // g>0，高的一级是 m_j=+1/2
    const up = basis(1).reduce((s, q, i) => s + (q.ms > 0 ? p12.v[i]! ** 2 : 0), 0);
    const mj = basis(1).reduce((s, q, i) => s + (q.ml + q.ms) * p12.v[i]! ** 2, 0);
    check(Math.abs(mj - 0.5) < 1e-9 && Math.abs(up - 1 / 3) < 1e-3, `p2 B：m_j=${mj.toFixed(3)}，读到朝上的概率 ${up.toFixed(4)}`);
    const B = up > 0.5;
    // C：任意磁场下，每个本征态的 m_l+m_s 都只有一个值
    const spread = [1e-3, 0.3, 1.7, 40].map((b) =>
      Math.max(...eigen(hamiltonian(2, b)).map((s) => {
        const m1 = basis(2).reduce((t, q, i) => t + (q.ml + q.ms) * s.v[i]! ** 2, 0);
        const m2 = basis(2).reduce((t, q, i) => t + (q.ml + q.ms) ** 2 * s.v[i]! ** 2, 0);
        return Math.abs(m2 - m1 * m1);
      })),
    );
    check(spread.every((x) => x < 1e-9), 'p2 C：弱、中间、强磁场里 m_j 的方差都是 0');
    const C = spread.some((x) => x > 1e-9);
    const nD = distinct([...lines(1, 1.5, 2, 1.5), ...lines(2, 1.5, 1, 1.5)].map((q) => q.x));
    check(nD === 3, `p2 D：不同的能量差 ${nD} 种`);
    const D = nD > 3;
    const gap = (lam: number): number => HC / (HC / lam - 1e-6) - lam;
    const E = Math.abs(gap(1000) / gap(500) - 4) < 0.05;

    // ---------- p3 ----------
    const seen = lines(1, 2.5, 0, 0);
    check(distinct(seen.map((q) => q.x)) === 3, 'p3：从旁边看是 3 条');
    const along = seen.filter((q) => q.dm !== 0);
    const n3 = distinct(along.map((q) => q.x));
    const sep = (b: number): number => {
      const lam = along.map((q) => HC / (HC / 630.25 + q.x * MUB * b));
      return Math.max(...lam) - Math.min(...lam);
    };
    let [lo, hi] = [0, 10];
    for (let k = 0; k < 200; k++) {
      const m = (lo + hi) / 2;
      if (sep(m) < 0.0232) lo = m;
      else hi = m;
    }
    const p3 = [n3, lo];
    check(within([2, 0.25], p3, 5e-3) && ![[3, 0.25], [2, 0.5], [2, 0.626], [2, 0.125]].some((x) => within(x, p3, 5e-3)), `p3：${n3} 条，${lo.toFixed(5)} T；填 0.250 判对，常见的错答案判错`);

    // ---------- p4 ----------
    const [e1, e0, e3] = [HC / 638.7, HC / 656.3, HC / 672.0];
    // 二分 B，使「外面两条的能量差」合题面；再二分共同的上移
    let [bl, bh] = [0, 1e4];
    for (let k = 0; k < 200; k++) {
      const m = (bl + bh) / 2;
      if (2 * MUB * m < e1 - e3) bl = m;
      else bh = m;
    }
    const shift = (e1 - MUB * bl - e0) * 1e3;
    check(Math.abs(HC / (e0 + shift / 1e3 + MUB * bl) - 638.7) < 1e-9 && Math.abs(HC / (e0 + shift / 1e3 - MUB * bl) - 672) < 1e-9, `p4：B=${bl.toFixed(3)} T，上移 ${shift.toFixed(4)} meV，正推回两条波长`);
    const mid = (HC / 655.6 - e0) * 1e3;
    // 量级：⟨x²+y²⟩ 要多大才有这么多
    const coef = (1.602176634e-19 * bl) ** 2 / (8 * 9.1093837e-31) / 1.602176634e-19; // eV/m²
    const spread4 = shift / 1e3 / coef / 0.529177e-10 ** 2;
    check(spread4 > 50 && spread4 < 150, 'p4：外面两条的上移折成 ⟨x²+y²⟩ 之差，大小合乎 n=3、n=2 的氢原子');
    const p4 = [bl, shift];
    // 末位四舍五入：按 1% 和 0.5% 都试
    check([5e-3, 1e-2].every((r) => within([Number(bl.toPrecision(3)), Number(shift.toPrecision(3))], p4, r)), 'p4：照三位填判对');
    const wrong: [string, number][] = [
      ['拿波长平均', (HC / ((638.7 + 672) / 2) - e0) * 1e3],
      ['中间一条', mid],
    ];
    for (const [name, w] of wrong) check(Math.abs(w - shift) > 1e-2 * Math.abs(shift), `p4：${name} ${w.toFixed(3)} 判错`);

    return {
      p1: { type: 'number', value: hits[0]! },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
