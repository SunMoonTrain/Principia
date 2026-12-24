// 独立验算 math.abstract-algebra.euclidean-domains 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.abstract-algebra.euclidean-domains.ts
//
// p1 五种大小，对 |b| ≤ 120 的每个除数、每个余数类找合用的余数，找不到就是反例；没有反例的 A、B 另有证明：
//   A：|b| 有 k 位，则 |b| ≥ 2^(k-1)，取 |r| ≤ |b|/2 < 2^(k-1)，r 不到 k 位。
//   B：取 |r| < |b|，r 有正、负两种取法（差一个 |b|）；万一取到 5，换成 5 − |b|，它的绝对值小于 |b|，也不是 5。
//      b = 5 时除数的大小是 1000，更不成问题。
// p2 两种办法：一是把 r ≤ 60 的点数逐个数出来，看除以 4 的余数只有哪几种，再筛末位；
//    二是照「一个点也不许数」，把格点按绕原点转 90° 分成轨道，看轨道有多长，由此推出余数。表里六个真数另外逐个数过。
// p3 从出发的格子做广度优先搜索（只许题里的八种跳法），在搜索范围中间的一块里数到得了的格子占多少。
// p4 在一个基本平行四边形里取细网格，量到最近格点的距离，找最大；另用精确的分数核对最远点。
//    行得通的 m 也有两种数法：网格上最远小于 1 的，和分数 (m+1)²/(16m) 小于 1 的，数到 m = 59。
//
// 另外核讲解、例题（checkLesson）和难题、思考题（checkHardProblems）里的数，不对时直接抛错。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

const check = (ok: boolean, what: string): void => {
  if (!ok) throw new Error(what);
};
const mod = (a: number, n: number): number => ((a % n) + n) % n;

// ---------------------------------------------------------------------------
// p1
// ---------------------------------------------------------------------------

type Size = (n: number) => number;

const sizes: Size[] = [
  (n) => Math.abs(n).toString(2).length,
  (n) => (n === 5 ? 1000 : Math.abs(n)),
  (n) => Math.abs(n).toString(10).length,
  (n) => (Math.abs(n) === 5 ? 1000 : Math.abs(n)),
  (n) => Math.abs(n).toString(3).length,
];

/** 找一对 (a, b)，除不成就返回它。余数在 |r| ≤ 4000 里找，除数只取 |b| ≤ 120。 */
function counterexample(size: Size, reach: number): [number, number] | null {
  for (let m = 1; m <= 120; m++)
    for (const b of [m, -m])
      for (let a = 1; a < m; a++) {
        let good = false;
        for (let r = a - m * Math.ceil(reach / m); r <= reach && !good; r += m) good = r !== 0 && size(r) < size(b);
        if (!good) return [a, b];
      }
  return null;
}

// ---------------------------------------------------------------------------
// p2
// ---------------------------------------------------------------------------

function latticeCount(r: number): number {
  let c = 0;
  for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) if (x * x + y * y <= r * r) c++;
  return c;
}

/** 半径 r 的圆里，格点绕原点转 90° 分成轨道，返回出现过的轨道长度（去掉只有一个点的原点）。 */
function orbitSizes(r: number): Set<number> {
  const out = new Set<number>();
  for (let x = -r; x <= r; x++)
    for (let y = -r; y <= r; y++) {
      if (x * x + y * y > r * r || (x === 0 && y === 0)) continue;
      const orbit = new Set<string>();
      let [u, v] = [x, y];
      for (let k = 0; k < 4; k++) {
        check(u * u + v * v <= r * r, 'p2：转出了圆');
        orbit.add(`${u},${v}`);
        [u, v] = [0 - v, u];
      }
      out.add(orbit.size);
    }
  return out;
}

// ---------------------------------------------------------------------------
// p3
// ---------------------------------------------------------------------------

/** 八种跳法：四个当前方，两种跳法。往左是当前方向逆时针转 90°。 */
function jumps(): [number, number][] {
  const out: [number, number][] = [];
  for (const [fx, fy] of [[1, 0], [0, 1], [-1, 0], [0, -1]] as [number, number][])
    for (const [forward, left] of [[7, 6], [11, 7]] as [number, number][])
      out.push([forward * fx - left * fy, forward * fy + left * fx]);
  return out;
}

function reachableShare(half: number, inner: number): number {
  const width = 2 * half + 1;
  const seen = new Uint8Array(width * width);
  const at = (x: number, y: number): number => (x + half) * width + (y + half);
  const queue: [number, number][] = [[0, 0]];
  seen[at(0, 0)] = 1;
  const steps = jumps();
  for (let k = 0; k < queue.length; k++) {
    const [x, y] = queue[k] as [number, number];
    for (const [dx, dy] of steps) {
      const u = x + dx;
      const v = y + dy;
      if (Math.abs(u) > half || Math.abs(v) > half || seen[at(u, v)]) continue;
      seen[at(u, v)] = 1;
      queue.push([u, v]);
    }
  }
  let hit = 0;
  for (let x = 0; x < inner; x++) for (let y = 0; y < inner; y++) hit += seen[at(x, y)] as number;
  return (inner * inner) / hit;
}

// ---------------------------------------------------------------------------
// p4
// ---------------------------------------------------------------------------

/** 基本平行四边形里取 grid × grid 个点，到最近格点距离的平方最大是多少。 */
function farthest(m: number, grid: number): number {
  const h = Math.sqrt(m) / 2;
  let worst = 0;
  for (let i = 0; i < grid; i++)
    for (let j = 0; j < grid; j++) {
      const s = i / grid;
      const t = j / grid;
      const x = s + t / 2;
      const y = t * h;
      let near = Infinity;
      for (let b = -1; b <= 2; b++)
        for (let a = -2; a <= 3; a++) near = Math.min(near, (x - a - b / 2) ** 2 + (y - b * h) ** 2);
      worst = Math.max(worst, near);
    }
  return worst;
}

// ---------------------------------------------------------------------------
// 讲解、例题
// ---------------------------------------------------------------------------

type G = [bigint, bigint];
const mul = ([a, b]: G, [c, d]: G): G => [a * c - b * d, a * d + b * c];
const sub = ([a, b]: G, [c, d]: G): G => [a - c, b - d];
const norm = ([a, b]: G): bigint => a * a + b * b;

function checkLesson(): void {
  // 9+5i 除以 2+3i 的两个商
  for (const [q, r] of [[[3n, -1n], [0n, -2n]], [[2n, -1n], [2n, 1n]]] as [G, G][]) {
    const left = sub([9n, 5n], mul(q, [2n, 3n]));
    check(left[0] === r[0] && left[1] === r[1] && norm(left) < 13n, '讲解：9+5i 除以 2+3i');
  }
  // 7+i 和 5：7+i = 1·5 + (2+i)，5 = (2−i)(2+i)，7+i = (2+i)(3−i)
  check(String(mul([2n, 1n], [2n, -1n])) === '5,0' && String(mul([2n, 1n], [3n, -1n])) === '7,1', '讲解：7+i 和 5');
  check(String(mul([0n, 1n], [2n, 1n])) === '-1,2', '讲解：2+i 的伙伴');
  // R = {a+b√−3}：1+√−3 除以 2，余数的范数最小是 4
  let best = Infinity;
  for (let a = -20; a <= 20; a++) for (let b = -20; b <= 20; b++) best = Math.min(best, (1 - 2 * a) ** 2 + 3 * (1 - 2 * b) ** 2);
  check(best === 4, '讲解：√−3 的余数');
  // (2, 1+√−3) 里的数 a、b 同奇偶，所以不含 1
  const inIdeal = new Set<string>();
  for (let a = -4; a <= 4; a++)
    for (let b = -4; b <= 4; b++)
      for (let c = -4; c <= 4; c++)
        for (let d = -4; d <= 4; d++) inIdeal.add(`${2 * a + c - 3 * d},${2 * b + c + d}`);
  for (const key of inIdeal) {
    const [x, y] = key.split(',').map(Number) as [number, number];
    check(mod(x - y, 2) === 0, '讲解：理想 (2, 1+√−3)');
  }
  check(!inIdeal.has('1,0'), '讲解：1 不在理想里');

  // 例 1
  const n = 2n ** 32n + 1n;
  const z: G = [65536n, 1n];
  const w: G = [62264n, 20449n];
  check(norm(z) === n && norm(w) === n, '例 1：两种平方和');
  const quotients: G[] = [[1n, 0n], [0n, 3n], [-2n, 0n], [1n, 2n], [-2n, 0n]];
  const remainders: G[] = [[3272n, -20448n], [920n, 10633n], [5112n, 818n], [-2556n, -409n], [0n, 0n]];
  let [a, b]: [G, G] = [z, w];
  quotients.forEach((q, k) => {
    const r = sub(a, mul(q, b));
    const want = remainders[k] as G;
    check(r[0] === want[0] && r[1] === want[1], `例 1：第 ${k + 1} 步`);
    // 最近的格点：余数的实部、虚部换到以 b 为单位，都不超过一半
    const [u, v] = mul(r, [b[0], -b[1]]);
    const nb = norm(b);
    check(2n * (u < 0n ? -u : u) <= nb && 2n * (v < 0n ? -v : v) <= nb, `例 1：第 ${k + 1} 步的商不是最近的`);
    [a, b] = [b, r];
  });
  check(norm(a) === 6700417n && 6700417n * 641n === n, '例 1：因数');

  // 例 2：系数从低到高
  const times = (p: number[], q: number[]): number[] => {
    const out = Array.from({ length: p.length + q.length - 1 }, () => 0);
    p.forEach((c, i) => q.forEach((d, j) => (out[i + j] = (out[i + j] as number) + c * d)));
    return out;
  };
  const h = [-2, -1, 1];
  check(String(times([-1, 1], h)) === String([2, -1, -2, 1]), '例 2：f');
  check(String(times([1, 0, 1], h)) === String([-2, -1, -1, -1, 1]), '例 2：g');
  check(String(times([1, 1], h)) === String([-2, -3, 0, 1]), '例 2：丙');
  const s = [1, 1, 3, 5, 11, 21];
  for (let k = 0; k + 2 < s.length; k++) check(s[k + 2] === (s[k + 1] as number) + 2 * (s[k] as number), '例 2：数列');
}

// ---------------------------------------------------------------------------
// 难题、思考题里的数
// ---------------------------------------------------------------------------

type Pair = [number, number];

/** 环 {a + bθ}，θ² = tθ − n。范数是 a² + tab + nb²，共轭把 θ 换成 t − θ。 */
class QuadraticRing {
  constructor(readonly t: number, readonly n: number) {}
  norm([a, b]: Pair): number {
    return a * a + this.t * a * b + this.n * b * b;
  }
  /** u 整除 z：z 乘 u 的共轭，两个系数都是 N(u) 的倍数。 */
  divides(u: Pair, z: Pair): boolean {
    const [c, d]: Pair = [u[0] + this.t * u[1], -u[1]];
    const p = z[0] * c - this.n * z[1] * d;
    const q = z[0] * d + z[1] * c + this.t * z[1] * d;
    const size = this.norm(u);
    return p % size === 0 && q % size === 0;
  }
  box(r: number): Pair[] {
    const out: Pair[] = [];
    for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) out.push([a, b]);
    return out;
  }
  /** 每个元素都和 pool 里某个数差 u 的倍数（只要看 0 ≤ a, b < N(u)）。 */
  covered(u: Pair, pool: Pair[]): boolean {
    const size = this.norm(u);
    for (let a = 0; a < size; a++)
      for (let b = 0; b < size; b++) if (!pool.some(([c, d]) => this.divides(u, [a - c, b - d]))) return false;
    return true;
  }
  units(r: number): Pair[] {
    return this.box(r).filter((z) => this.norm(z) === 1);
  }
  /** 第 1 层里系数绝对值不超过 r 的元素。pool 有 k 个数，所以 N(u) ≤ k，r 取 3 就够全。 */
  firstLayer(r: number): Pair[] {
    const pool: Pair[] = [[0, 0], ...this.units(r)];
    return this.box(r).filter((u) => this.norm(u) > 1 && this.norm(u) <= pool.length && this.covered(u, pool));
  }
}

function checkHardProblems(): void {
  // p5：(408, 577) 是第 8 对；p < 3000 里 q² − 2p² = ±1 的正整数对正好是这一串
  const chain: Pair[] = [[1, 1]];
  while ((chain.at(-1) as Pair)[0] < 3000) {
    const [p, q] = chain.at(-1) as Pair;
    chain.push([p + q, 2 * p + q]);
  }
  check(String(chain[7]) === '408,577', 'p5：第 8 对');
  const all: Pair[] = [];
  for (let p = 1; p < 3000; p++)
    for (const s of [1, -1]) {
      const q = Math.round(Math.sqrt(2 * p * p + s));
      if (q > 0 && q * q === 2 * p * p + s) all.push([p, q]);
    }
  check(String(all) === String(chain.filter(([p]) => p < 3000)), 'p5：漏了');

  // p5（3）：Z[√2] 里 (5−3√2)/(3+√2) = 3−2√2 可逆，(3−√2)/(3+√2) 不在环里
  const over = ([a, b]: Pair): Pair => [(3 * a - 2 * b) / 7, (3 * b - a) / 7];
  check(String(over([5, -3])) === '3,-2' && 3 * 3 - 2 * 2 * 2 === 1, 'p5：5−3√2');
  check(!over([3, -1]).every(Number.isInteger), 'p5：3−√2');

  // p6：R 里 4 和 2+2√−3 的公因数有 8 个，没有一个管得住其余的；S 里可逆元 6 个
  const R = new QuadraticRing(0, 3);
  const common = R.box(5).filter((d) => R.norm(d) > 0 && R.divides(d, [4, 0]) && R.divides(d, [2, 2]));
  check(common.length === 8, 'p6：公因数的个数');
  check(!common.some((d) => common.every((c) => R.divides(c, d))), 'p6：不该有最大公因数');
  const S = new QuadraticRing(-1, 1);
  check(S.units(5).length === 6, 'p6：S 的可逆元');
  // 2+2√−3 = 4 + 4ω，4 整除它，它也整除 4
  check(S.divides([4, 0], [4, 4]) && S.divides([4, 4], [4, 0]), 'p6：相伴');

  // p7：θ = 2cos72°；23 次单位根里 2cos(12π/23) 的绝对值小于 1
  const theta = 2 * Math.cos((2 * Math.PI) / 5);
  check(Math.abs(theta * theta + theta - 1) < 1e-12 && Math.abs(2 * Math.cos((12 * Math.PI) / 23)) < 1, 'p7');

  // p8：Z 的第 1、2 层；Z[i] 第 1 层 12 个，没有 2；E 的第 1 层是空的；R 的第 1 层里有 √−3
  const layers: number[][] = [[1]];
  for (let k = 1; k <= 3; k++) {
    const pool = [0, ...layers.flat().flatMap((m) => [m, -m])];
    const next: number[] = [];
    for (let m = 2; m <= 40; m++) {
      if (layers.flat().includes(m)) continue;
      if (Array.from({ length: m }, (_, a) => a).every((a) => pool.some((r) => mod(a - r, m) === 0))) next.push(m);
    }
    layers.push(next);
  }
  check(String(layers[1]) === '2,3' && String(layers[2]) === '4,5,6,7' && (layers[3] as number[]).length === 8, 'p8：Z 的分层');
  // 第 k 层就是二进制有 k + 1 位的数
  layers.forEach((layer, k) => check(layer.every((m) => m.toString(2).length === k + 1), 'p8：层数和二进制位数'));
  const gauss = new QuadraticRing(0, 1).firstLayer(4).map(String);
  check(gauss.length === 12 && gauss.includes('2,1') && !gauss.includes('2,0'), 'p8：Z[i] 的第 1 层');
  const E = new QuadraticRing(1, 5);
  check(E.units(4).length === 2 && E.firstLayer(4).length === 0, 'p8：E 的第 1 层');
  check(R.units(4).length === 2 && R.firstLayer(4).map(String).includes('0,1'), 'p8：R 的第 1 层');
}

export const verification: Verification = {
  lesson: 'math.abstract-algebra.euclidean-domains',
  notes: {
    p1: '|b| ≤ 120 逐类找合用的余数，余数找到 |r| ≤ 4000；C、D、E 有反例，A、B 没有，另有证明（见文件开头）',
    p2: 'r ≤ 60 的点数逐个数出来，除以 4 都余 1；另按转 90° 分轨道，每条 4 个点；两种办法筛出的末位相同',
    p3: '在 ±300 的棋盘上照八种跳法广度优先搜索，数中间 170×170 一块里到得了的格子',
    p4: '平面上取细网格量到最近格点的距离；最远点另用分数 (m+1)²/(16m) 核对；行得通的 m 数到 59',
  },
  compute() {
    checkLesson();
    checkHardProblems();

    const p1 = sizes.flatMap((size, k) => (counterexample(size, 4000) === null ? [k + 1] : []));

    // p2：表里六个点数都是真的；r = 30 时「改正」的 2827 不对
    const table: [number, number][] = [[10, 317], [20, 1257], [30, 2821], [100, 31417], [200, 125629], [300, 282697]];
    check(table.every(([r, c]) => latticeCount(r) === c), 'p2：表里的点数');
    check(table.map(([r, c]) => (c / r / r).toFixed(4)).join() === '3.1700,3.1425,3.1344,3.1417,3.1407,3.1411', 'p2：比值');
    const residues = new Set<number>();
    for (let r = 1; r <= 60; r++) residues.add(latticeCount(r) % 4);
    const digits = [1, 3, 5, 7, 9];
    const pick = (ok: (n: number) => boolean): number[] => digits.flatMap((d, i) => (ok(2820 + d) ? [i + 1] : []));
    const p2 = pick((n) => residues.has(n % 4));
    const orbits = orbitSizes(30);
    check(orbits.size === 1, 'p2：轨道长短不一');
    const [size] = [...orbits] as [number];
    check(String(pick((n) => (n - 1) % size === 0)) === String(p2), 'p2：两种办法不一致');
    // 解答末尾：坐标轴、对角线连同原点 205 个，其余八个一组
    const special = 1 + 4 * 30 + 4 * Math.floor(30 / Math.SQRT2);
    check(special === 205 && (2821 - special) % 8 === 0 && (2825 - special) % 8 !== 0, 'p2：205');

    const p3 = reachableShare(300, 170);

    // p4：网格 240 × 240 不一定正好取到最远点，只看近似，再和分数比
    const exact = (m: number): number => (m + 1) ** 2 / (16 * m);
    let works = 0;
    let worksOnGrid = 0;
    for (let m = 3; m <= 59; m += 4) {
      const seen = farthest(m, 240);
      check(seen <= exact(m) + 1e-9 && seen > exact(m) - 0.08, `p4：m = ${m}`);
      if (seen < 1) worksOnGrid++;
      if (exact(m) < 1) works++;
    }
    check(works === worksOnGrid, 'p4：两种数法不一致');
    // 平行四边形正中间到最近格点，距离的平方是 3/4，不是最远
    check((11 + 1) / 16 === 0.75 && exact(11) > 0.75, 'p4：正中间');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: [exact(11), works] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
