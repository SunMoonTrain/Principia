// 独立验算 math.topology.continuous-maps 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.continuous-maps.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

// ---- 有限集合 {1,…,n} 的子集写成 n 位二进制掩码（元素 k 是第 k−1 位） ----

type Mask = number;

/** 元素列表（从 1 起编号）→ 掩码。 */
function sub(...xs: number[]): Mask {
  return xs.reduce((m, x) => m | (1 << (x - 1)), 0);
}

/** 有限族是不是拓扑：含 ∅ 和全集，两两的并、交都在族里（有限族由此归纳得任意并、有限交）。 */
function isTopology(fam: Mask[], n: number): boolean {
  const full = (1 << n) - 1;
  const has = new Set(fam);
  if (!has.has(0) || !has.has(full)) return false;
  for (const a of fam) for (const b of fam) if (!has.has(a | b) || !has.has(a & b)) return false;
  return true;
}

/** 映射写成数组：f[i] 是元素 i+1 的像的编号减 1。B 在 f 下的原像。 */
function preimage(f: number[], B: Mask): Mask {
  let m = 0;
  f.forEach((y, i) => {
    if ((B >> y) & 1) m |= 1 << i;
  });
  return m;
}

/** A 在 f 下的像。 */
function image(f: number[], A: Mask): Mask {
  let m = 0;
  f.forEach((y, i) => {
    if ((A >> i) & 1) m |= 1 << y;
  });
  return m;
}

/** 照定义判连续：Y 的每个开集的原像都是 X 的开集。 */
function isContinuous(f: number[], TX: Mask[], TY: Mask[]): boolean {
  const open = new Set(TX);
  return TY.every((V) => open.has(preimage(f, V)));
}

/** {0,…,m−1} 到 {0,…,k−1} 的全部映射。 */
function allMaps(m: number, k: number): number[][] {
  const out: number[][] = [];
  for (let code = 0; code < k ** m; code++) {
    const f: number[] = [];
    for (let i = 0, c = code; i < m; i++, c = Math.floor(c / k)) f.push(c % k);
    out.push(f);
  }
  return out;
}

/** {0,…,n−1} 的全部排列。 */
function permutations(n: number): number[][] {
  if (n === 0) return [[]];
  const out: number[][] = [];
  for (const p of permutations(n - 1))
    for (let pos = 0; pos <= p.length; pos++) out.push([...p.slice(0, pos), n - 1, ...p.slice(pos)]);
  return out;
}

/** 排列的逆。 */
function inverse(p: number[]): number[] {
  const q = new Array<number>(p.length);
  p.forEach((y, i) => {
    q[y] = i;
  });
  return q;
}

// ---- p1 ----

const P1_N = 4;
const P1_TX: Mask[] = [0, sub(1), sub(1, 2), sub(1, 2, 3), sub(1, 2, 3, 4)];
// Y = {a, b}：a 记作元素 1，b 记作元素 2
const P1_TY: Mask[] = [0, sub(1), sub(1, 2)];

// ---- p4 ----

const P4_N = 6;
const P4_BLOCKS: Mask[] = [sub(1, 2), sub(3, 4), sub(5, 6)];
/** 若干块的并（一个也不取时是 ∅），共 2^3 个。 */
const P4_T: Mask[] = (() => {
  const out: Mask[] = [];
  for (let s = 0; s < 1 << P4_BLOCKS.length; s++) {
    let u = 0;
    P4_BLOCKS.forEach((b, i) => {
      if ((s >> i) & 1) u |= b;
    });
    out.push(u);
  }
  return out;
})();

// ---- p2、p3：ℝ、ℝ² 的子集写成谓词，在检验点上核对见证 ----

type RSet = (x: number) => boolean;

/** 一批有限集，查余有限拓扑用。 */
const FINITE_SAMPLES: number[][] = [[], [0], [1, -1], [0, 0.5, 2, Math.PI], [-3, -2, -1, 0, 1, 2, 3], [1e-6, 7, 1e6]];
/** 检验点：分母为 8 的有理数加几个无理数平移。 */
const GRID: number[] = (() => {
  const xs: number[] = [];
  for (let k = -80; k <= 80; k++) xs.push(k / 8);
  for (const r of [Math.SQRT2 - 1, Math.PI - 3, Math.E - 2]) for (let j = -10; j <= 9; j++) xs.push(r + j);
  return xs;
})();

/** 整数 −N…N 都不在 S 里：S 的补集至少有 2N+1 个点（N 取 1000），连同证明里的「全部整数」说明补集无限。 */
function complementHasAllIntegers(S: RSet, N = 1000): boolean {
  for (let k = -N; k <= N; k++) if (S(k)) return false;
  return true;
}

export const verification: Verification = {
  lesson: 'math.topology.continuous-maps',
  notes: {
    p1:
      'X 的五个开集、Y 的三个开集写成掩码，先核对两族都是拓扑（∅、全集、两两的并和交）。' +
      '枚举 X 到 Y 的全部 2^4 = 16 个映射，照定义逐个查 Y 的每个开集的原像是不是 X 的开集，数连续的。' +
      '另按结构核对：∅、Y 的原像总是 ∅、X，映射由 f⁻¹({a}) 决定且一一对应 X 的子集，所以连续映射正好和 X 的开集一样多；两种数法一致。',
    p2:
      '无限空间用见证判。A：(0,1) 是标准拓扑的开集，原像还是 (0,1)，它非空而补集含 −1000…1000 的全部整数（实际含全部整数），补集无限，不是余有限拓扑的开集，不连续。' +
      'B：{0} 的原像 (−∞,0]∪[1,+∞) 在标准拓扑里不开：0 在里面，对 r = 1, 10^−1, …, 10^−12 都找到 B(0,r) 里的点 min(r/2, 1/2) 落在 (0,1)，不连续。' +
      'C：余有限拓扑的开集是 ∅ 和 ℝ∖F（F 有限），原像是它自己；对六个样本 F（含空集、7 个整数、含 π 的）和检验点 x ∉ F 取 r = x 到 F 的最小距离，r > 0，B(x,r) 里的检验点都不在 F 里，所以标准拓扑里开，连续。' +
      'D：余有限拓扑的闭集是有限集和 ℝ；有限集 F 的原像是 ∪_{c∈F}{x : x² = c}，c > 0 两个点、c = 0 一个、c < 0 没有，至多 2|F| 个点，仍是闭集；在样本 F 上逐个算出原像、核对平方回到 F、个数不超过 2|F|，连续。' +
      'E：闭集 {0} 的原像 {kπ : k ∈ ℤ} 含 0, π, 2π, …, 1000π 这些互不相同的点，又不含 π/2，既不有限也不是 ℝ，不是闭集，不连续。',
    p3:
      'A：ℕ（含 0）、ℤ 作 ℝ 的子空间，检验 −1000…2000 里每个整数 n 的 B(n,1/2) 只含整数 n，单点集都开，两边都是离散的，任何双射都是同胚；' +
      '取 φ(0) = 0、φ(2k−1) = k、φ(2k) = −k 和它的逆 ψ(m) = 2m−1（m > 0）、−2m（m ≤ 0），在 0…2000 上核对 φ 恰好一一打到 −1000…1000、ψ∘φ、φ∘ψ 是恒等映射，同胚。' +
      'B：f(x,y) = x，g(x) = (x,1/x)；检验点上核对 g(x) 在 xy = 1 上、f∘g、g∘f 是恒等映射；|f(p)−f(q)| ≤ d₂(p,q)，g 取 δ = min(|x|/2, ε/(1+2/x²))，在 x ∈ {±0.01, ±0.5, ±1, ±3, ±100}、ε ∈ {1, 10^−3, 10^−6} 上核对 |x′−x| < δ 时 d₂(g(x),g(x′)) < ε，同胚。' +
      'C：「有两个不相交的非空开集」在同胚下保持（同胚把开集一一对应到开集，保持交和非空）；标准拓扑有 (0,1)、(2,3)；余有限拓扑里两个非空开集 ℝ∖F₁、ℝ∖F₂ 总相交，对样本 F₁、F₂ 都找到 max(F₁∪F₂)+1 在两者里，不同胚。' +
      'D：h(x) = x（0 < x < 1）、x−1（2 < x < 3），逆 y（0 < y < 1）、y+1（1 < y < 2）；检验点上核对互逆、像在对方集合里；取 δ(x) = x 到所在那一段端点的距离，B(x,δ) 里的点都在同一段、h 在那里保距（逆映射同样），两边各取 1998 个检验点、每点再取 B(x,δ) 里 4 个邻点核对，同胚。' +
      'E：平凡拓扑恰有 ∅、ℕ 两个开集；余有限拓扑的开集里 ℕ∖{k}（k = 0…100）两两不同，开集多于两个；同胚给出开集之间的一一对应，不同胚。',
    p4:
      '开集是 {1,2}、{3,4}、{5,6} 若干块的并，共 8 个，先核对是拓扑。枚举 6 个点的全部 720 个排列，照定义查 f 和 f⁻¹ 都连续（每个开集的原像是开集），数出同胚的个数。' +
      '另两种数法核对：连续的双射逐个数（有限空间里连续双射把拓扑一一映到拓扑，应和同胚一样多）；按结构是把三块排一排（3! 种）、每块内两个点怎么对上（2³ 种），逐个同胚核对确实整块映到整块，三种数法一致。',
  },
  compute() {
    // ---------- p1 ----------
    if (!isTopology(P1_TX, P1_N)) throw new Error('p1：X 的族应是拓扑');
    if (!isTopology(P1_TY, 2)) throw new Error('p1：Y 的族应是拓扑');
    const p1Maps = allMaps(P1_N, 2);
    if (p1Maps.length !== 16) throw new Error('p1：映射个数不对');
    const p1Count = p1Maps.filter((f) => isContinuous(f, P1_TX, P1_TY)).length;
    // 结构核对：f⁻¹({a}) 跑遍 X 的子集，连续 ⇔ 它是开集
    const viaPreimage = p1Maps.filter((f) => P1_TX.includes(preimage(f, sub(1)))).length;
    if (viaPreimage !== p1Count || p1Count !== P1_TX.length) throw new Error('p1：两种数法不一致');

    // ---------- p2 ----------
    // A：恒等映射，余有限 → 标准；见证 V = (0,1)
    const V01: RSet = (x) => x > 0 && x < 1;
    const p2A = !(V01(0.5) && complementHasAllIntegers(V01));
    // B：指示函数，标准 → 离散 {0,1}；{0} 的原像在 0 处不开
    const pre0: RSet = (x) => !(x > 0 && x < 1);
    let p2BWitness = pre0(0);
    for (let k = 0; k <= 12; k++) {
      const r = 10 ** -k;
      const y = Math.min(r / 2, 1 / 2);
      if (!(Math.abs(y - 0) < r && !pre0(y))) p2BWitness = false;
    }
    const p2B = !p2BWitness;
    // C：恒等映射，标准 → 余有限；ℝ∖F 在标准拓扑里开
    let p2C = true;
    for (const F of FINITE_SAMPLES)
      for (const x of GRID) {
        if (F.includes(x)) continue;
        const r = F.length === 0 ? 1 : Math.min(...F.map((p) => Math.abs(x - p)));
        if (!(r > 0)) p2C = false;
        for (const y of GRID) if (Math.abs(y - x) < r && F.includes(y)) p2C = false;
      }
    // D：x ↦ x²，余有限 → 余有限；有限集的原像有限
    let p2D = true;
    const roots = (c: number): number[] => (c > 0 ? [Math.sqrt(c), -Math.sqrt(c)] : c === 0 ? [0] : []);
    for (const F of [...FINITE_SAMPLES, [-1, -4, 9, 2]]) {
      const pre = F.flatMap(roots);
      if (pre.length > 2 * F.length) p2D = false;
      for (const x of pre) if (!F.some((c) => Math.abs(x * x - c) <= 1e-9 * Math.max(1, Math.abs(c)))) p2D = false;
      // 检验点里平方落在 F 的，都在算出的原像里
      for (const x of GRID) if (F.includes(x * x) && !pre.some((p) => Math.abs(p - x) < 1e-12)) p2D = false;
    }
    // E：sin，余有限 → 余有限；{0} 的原像 {kπ} 无限且不是 ℝ
    const zerosOfSin = Array.from({ length: 1001 }, (_, k) => k * Math.PI);
    const distinct = new Set(zerosOfSin).size === zerosOfSin.length;
    const allNearZero = zerosOfSin.every((x) => Math.abs(Math.sin(x)) < 1e-9 * Math.max(1, x));
    const notAll = Math.sin(Math.PI / 2) !== 0;
    const p2E = !(distinct && allNearZero && notAll);
    const p2 = trueOptions([p2A, p2B, p2C, p2D, p2E]);

    // ---------- p3 ----------
    // A：ℕ 与 ℤ
    let discreteOk = true;
    for (let n = -1000; n <= 2000; n++) {
      // B(n, 1/2) 里的整数只有 n：检验 n−1、n+1 离 n 的距离是 1 ≥ 1/2
      for (const m of [n - 1, n, n + 1]) if (Math.abs(m - n) < 0.5 && m !== n) discreteOk = false;
    }
    const phi = (n: number): number => (n === 0 ? 0 : n % 2 === 1 ? (n + 1) / 2 : -n / 2);
    const psi = (m: number): number => (m > 0 ? 2 * m - 1 : -2 * m);
    const hit = new Set<number>();
    let bijOk = true;
    for (let n = 0; n <= 2000; n++) {
      const m = phi(n);
      if (m < -1000 || m > 1000 || hit.has(m) || psi(m) !== n) bijOk = false;
      hit.add(m);
    }
    for (let m = -1000; m <= 1000; m++) if (phi(psi(m)) !== m) bijOk = false;
    if (hit.size !== 2001) bijOk = false;
    const p3A = discreteOk && bijOk;
    // B：双曲线与 ℝ∖{0}
    const d2 = (p: [number, number], q: [number, number]): number => Math.hypot(p[0] - q[0], p[1] - q[1]);
    const g = (x: number): [number, number] => [x, 1 / x];
    let p3B = true;
    for (const x of GRID) {
      if (x === 0) continue;
      const [gx, gy] = g(x);
      if (Math.abs(gx * gy - 1) > 1e-12) p3B = false;
      if (g(x)[0] !== x) p3B = false; // f∘g = id
    }
    for (const x of GRID) {
      if (x === 0) continue;
      const p: [number, number] = [x, 1 / x];
      const back = g(p[0]);
      if (back[0] !== p[0] || back[1] !== p[1]) p3B = false; // g∘f = id
    }
    for (const x of [0.01, 0.5, 1, 3, 100].flatMap((t) => [t, -t]))
      for (const eps of [1, 1e-3, 1e-6]) {
        const delta = Math.min(Math.abs(x) / 2, eps / (1 + 2 / (x * x)));
        for (let j = 1; j <= 200; j++) {
          const xp = x + delta * (j / 201) * (j % 2 ? 1 : -1);
          if (!(d2(g(x), g(xp)) < eps)) p3B = false;
          // f 的一侧：|f(p) − f(q)| ≤ d₂(p,q)
          if (Math.abs(x - xp) > d2(g(x), g(xp)) + 1e-15) p3B = false;
        }
      }
    // C：余有限 ℝ 与标准 ℝ
    const stdHasDisjoint = [0.5].some((x) => V01(x)) && [2.5].some((x) => x > 2 && x < 3) && !GRID.some((x) => V01(x) && x > 2 && x < 3);
    let cofiniteAlwaysMeet = true;
    for (const F1 of FINITE_SAMPLES)
      for (const F2 of FINITE_SAMPLES) {
        const w = Math.max(0, ...F1, ...F2) + 1;
        if (F1.includes(w) || F2.includes(w)) cofiniteAlwaysMeet = false;
      }
    const p3C = !(stdHasDisjoint && cofiniteAlwaysMeet);
    // D：(0,1)∪(2,3) 与 (0,1)∪(1,2)
    const inX: RSet = (x) => (x > 0 && x < 1) || (x > 2 && x < 3);
    const inY: RSet = (y) => (y > 0 && y < 1) || (y > 1 && y < 2);
    const h = (x: number): number => (x < 1 ? x : x - 1);
    const hInv = (y: number): number => (y < 1 ? y : y + 1);
    const pieceX = (x: number): [number, number] => (x < 1 ? [0, 1] : [2, 3]);
    const pieceY = (y: number): [number, number] => (y < 1 ? [0, 1] : [1, 2]);
    let p3D = true;
    const samplesX: number[] = [];
    const samplesY: number[] = [];
    for (let k = 1; k < 1000; k++) {
      samplesX.push(k / 1000, 2 + k / 1000);
      samplesY.push(k / 1000, 1 + k / 1000);
    }
    for (const x of samplesX) if (!inY(h(x)) || Math.abs(hInv(h(x)) - x) > 1e-12) p3D = false;
    for (const y of samplesY) if (!inX(hInv(y)) || Math.abs(h(hInv(y)) - y) > 1e-12) p3D = false;
    const localIsometry = (pts: number[], inS: RSet, piece: (t: number) => [number, number], map: (t: number) => number): boolean => {
      for (const x of pts) {
        const [a, b] = piece(x);
        const delta = Math.min(x - a, b - x);
        for (let j = 1; j <= 2; j++) {
          for (const y of [x + (delta * j) / 3, x - (delta * j) / 3]) {
            if (!inS(y)) continue;
            const [c, d] = piece(y);
            if (c !== a || d !== b) return false;
            if (Math.abs(Math.abs(map(x) - map(y)) - Math.abs(x - y)) > 1e-12) return false;
          }
        }
      }
      return true;
    };
    if (!localIsometry(samplesX, inX, pieceX, h) || !localIsometry(samplesY, inY, pieceY, hInv)) p3D = false;
    // E：平凡 ℕ 与余有限 ℕ
    const trivialOpenCount = 2;
    const cofiniteOpens = Array.from({ length: 101 }, (_, k) => (n: number) => n !== k);
    let pairwiseDistinct = true;
    for (let j = 0; j < cofiniteOpens.length; j++)
      for (let k = j + 1; k < cofiniteOpens.length; k++) if (cofiniteOpens[j](k) === cofiniteOpens[k](k)) pairwiseDistinct = false;
    const p3E = !(pairwiseDistinct && cofiniteOpens.length > trivialOpenCount);
    const p3 = trueOptions([p3A, p3B, p3C, p3D, p3E]);

    // ---------- p4 ----------
    if (!isTopology(P4_T, P4_N)) throw new Error('p4：题给的族应是拓扑');
    if (new Set(P4_T).size !== 8) throw new Error('p4：开集应有 8 个');
    const perms = permutations(P4_N);
    if (perms.length !== 720) throw new Error('p4：排列个数不对');
    const homeos = perms.filter((f) => isContinuous(f, P4_T, P4_T) && isContinuous(inverse(f), P4_T, P4_T));
    const contBij = perms.filter((f) => isContinuous(f, P4_T, P4_T)).length;
    if (contBij !== homeos.length) throw new Error('p4：连续双射和同胚个数应相同');
    for (const f of homeos) {
      for (const B of P4_BLOCKS) if (!P4_BLOCKS.includes(image(f, B))) throw new Error('p4：同胚应整块映到整块');
    }
    const structural = 3 * 2 * 1 * 2 ** 3;
    if (structural !== homeos.length) throw new Error('p4：和 3!·2³ 对不上');
    const p4 = homeos.length;

    return {
      p1: { type: 'number', value: p1Count },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
