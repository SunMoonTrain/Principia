// 独立验算 physics.condensed-matter.mott-insulators 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：几格的模型把全部状态列出来，矩阵数值对角化或照薛定谔方程走。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.mott-insulators.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Matrix = number[][];

/** 实对称矩阵的全部本征值和本征矢（雅可比法），从低到高排。vectors[k] 是第 k 个。 */
function eigen(m: Matrix): { values: number[]; vectors: Matrix } {
  const n = m.length;
  const a = m.map((row) => [...row]);
  const v: Matrix = a.map((_row, i) => a.map((_r, j) => (i === j ? 1 : 0)));
  for (let sweep = 0; sweep < 100; sweep++) {
    let off = 0;
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) off += a[i][j] ** 2;
    if (off < 1e-26) break;
    for (let p = 0; p < n; p++)
      for (let q = p + 1; q < n; q++) {
        if (Math.abs(a[p][q]) < 1e-300) continue;
        const theta = (a[q][q] - a[p][p]) / (2 * a[p][q]);
        const t = (theta >= 0 ? 1 : -1) / (Math.abs(theta) + Math.hypot(theta, 1));
        const c = 1 / Math.hypot(t, 1);
        const s = t * c;
        for (let k = 0; k < n; k++) [a[k][p], a[k][q]] = [c * a[k][p] - s * a[k][q], s * a[k][p] + c * a[k][q]];
        for (let k = 0; k < n; k++) [a[p][k], a[q][k]] = [c * a[p][k] - s * a[q][k], s * a[p][k] + c * a[q][k]];
        for (let k = 0; k < n; k++) [v[k][p], v[k][q]] = [c * v[k][p] - s * v[k][q], s * v[k][p] + c * v[k][q]];
      }
  }
  const order = a.map((_row, i) => i).sort((i, j) => a[i][i] - a[j][j]);
  return { values: order.map((i) => a[i][i]), vectors: order.map((i) => v.map((row) => row[i])) };
}

// ---------- 一排格子上的玻色子（p1） ----------

const SITES = 5;
/** 5 格 5 个玻色子的全部摆法。 */
const FILLINGS: number[][] = [];
(function fill(head: number[], left: number) {
  if (head.length === SITES - 1) FILLINGS.push([...head, left]);
  else for (let n = 0; n <= left; n++) fill([...head, n], left - n);
})([], SITES);
const PLACE = new Map(FILLINGS.map((f, i) => [f.join(), i]));

/** 一个原子从 b 格到 a 格：[到达的摆法, 出发的摆法, √n√(n+1)]。 */
function moves(a: number, b: number): [number, number, number][] {
  return FILLINGS.flatMap((f, i): [number, number, number][] => {
    if (f[b] === 0) return [];
    if (a === b) return [[i, i, f[b]]];
    const g = [...f];
    g[b]--;
    g[a]++;
    return [[PLACE.get(g.join()) ?? -1, i, Math.sqrt(f[b] * g[a])]];
  });
}
const NEXT = Array.from({ length: SITES - 1 }, (_x, i) => [...moves(i, i + 1), ...moves(i + 1, i)]).flat();
const ANY = Array.from({ length: SITES }, (_x, a) => Array.from({ length: SITES }, (_y, b) => moves(a, b))).flat(2);
const REPEL = FILLINGS.map((f) => f.reduce((s, n) => s + (n * (n - 1)) / 2, 0));
const SLOPE = FILLINGS.map((f) => f.reduce((s, n, i) => s + n * i, 0));

type Wave = { re: number[]; im: number[] };

/** 照 iψ' = Hψ 走，跳动、排斥、斜坡都可以随时间变（四阶龙格库塔，ħ = 1）。 */
function evolve(w: Wave, time: number, hop: (s: number) => number, repel: (s: number) => number, tilt = 0): Wave {
  const steps = Math.ceil(time * (tilt ? 60 : 30));
  const dt = time / steps;
  const rate = (x: Wave, s: number): Wave => {
    const apply = (v: number[]) => {
      const out = v.map((y, i) => (repel(s) * REPEL[i] + tilt * SLOPE[i]) * y);
      for (const [to, from, c] of NEXT) out[to] -= hop(s) * c * v[from];
      return out;
    };
    return { re: apply(x.im), im: apply(x.re).map((y) => -y) };
  };
  const add = (x: Wave, y: Wave, c: number): Wave => ({ re: x.re.map((v, i) => v + c * y.re[i]), im: x.im.map((v, i) => v + c * y.im[i]) });
  let x = w;
  for (let k = 0; k < steps; k++) {
    const s = k / steps;
    const h = 1 / steps;
    const k1 = rate(x, s);
    const k2 = rate(add(x, k1, dt / 2), s + h / 2);
    const k3 = rate(add(x, k2, dt / 2), s + h / 2);
    const k4 = rate(add(x, k3, dt), s + h);
    x = add(add(add(add(x, k1, dt / 6), k2, dt / 3), k3, dt / 3), k4, dt / 6);
  }
  return x;
}
/** 正中那个亮斑的亮度：各格的波同相加起来，除以原子数。全对不上时是 1，全对得上时是 5。 */
const spot = (w: Wave) => ANY.reduce((s, [to, from, c]) => s + c * (w.re[to] * w.re[from] + w.im[to] * w.im[from]), 0) / SITES;
const ground = (hop: number, repel: number): Wave => {
  const h: Matrix = FILLINGS.map((_f, i) => FILLINGS.map((_g, j) => (i === j ? repel * REPEL[i] : 0)));
  for (const [to, from, c] of NEXT) h[to][from] -= hop * c;
  return { re: eigen(h).vectors[0], im: FILLINGS.map(() => 0) };
};

// ---------- 两格两个电子（p2、p3） ----------

/** 四个位子依次是左上、左下、右上、右下；两个电子占两个位子，共 6 种。交换带来的正负号照位子的次序数。 */
function twoSites(t: number, U: number): Matrix {
  const states: number[] = [];
  for (let s = 0; s < 16; s++) if ([0, 1, 2, 3].filter((i) => s & (1 << i)).length === 2) states.push(s);
  const sign = (s: number, i: number) => ([0, 1, 2, 3].filter((j) => j < i && s & (1 << j)).length % 2 ? -1 : 1);
  const h: Matrix = states.map((s, i) => states.map((_x, j) => (i === j ? U * (((s & 3) === 3 ? 1 : 0) + ((s & 12) === 12 ? 1 : 0)) : 0)));
  states.forEach((s, j) => {
    for (const [a, b] of [[0, 2], [2, 0], [1, 3], [3, 1]]) {
      if (!(s & (1 << b)) || s & (1 << a)) continue;
      const mid = s & ~(1 << b);
      h[states.indexOf(mid | (1 << a))][j] -= t * sign(s, b) * sign(mid, a);
    }
  });
  return h;
}
/** 能量最低的状态里，两个电子在同一格的机会。 */
function together(t: number, U: number): number {
  const h = twoSites(t, U);
  const v = eigen(h).vectors[0];
  return v.reduce((s, c, i) => s + (h[i][i] === U ? c * c : 0), 0);
}
function solve(f: (x: number) => number, lo: number, hi: number): number {
  let [a, b] = [lo, hi];
  for (let k = 0; k < 100; k++) {
    const m = (a + b) / 2;
    if (f(m) < 0) a = m;
    else b = m;
  }
  return (a + b) / 2;
}

/** 照题面的位数四舍五入后填进去，在容差里；常见的错不在。 */
const accepts = (x: number, a: number, rel: number, abs: number) => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

export const verification: Verification = {
  lesson: 'physics.condensed-matter.mott-insulators',
  notes: {
    p1: '5 格 5 个玻色子的一排，126 种摆法全列。慢慢加深再放浅，正中亮斑的亮度由 4.7 降到 0.9 又回到 4.7；加深以前先把各格的相位打乱，加深再放浅，只到 1.4，回不来，所以 A 对不上。深格子里加斜坡，相邻两格的高低差等于 U 时才搅得动，0.25、0.75、1.25、1.5 倍处都不到它的十分之一，所以 E 对不上。B、D 只说格子的性质；C 说打乱的那一团加深后模糊、放浅也不回来，正是质疑预言的样子，都不冲突。',
    p2: '两格的矩阵求出不平行和平行差多少，t 按 r 的 -n 次方变，逐个 n 试，只有 n = 5 给出体积的 -10/3 次方。每条边压短多少，拿两格的矩阵二分，让差变成 293/118 倍，得 8.69%；直接解体积的幂律也是它。填 8.7。答成体积的 23.9、只算 r 的 -5 次方得 16.6、按一次近似得 14.8、用对数近似得 9.1，都判错。远一成，跳动由矩阵的差开平方，62.1%，填 62.1；答成 J 的 38.6 判错。',
    p3: '两格两个电子的 6 种摆法全列，对角化后数同一格的机会，再二分求 t。0.971、0.433、12.5。漏掉两条路的 2 倍（把 16 写成 4）得 0.248、0.866、25，都判错。',
    p4: '一个原子的能量把 k 逐点扫，两个相加，最高 12、4；相隔 r 的方程在 r 从 -60 到 60 上对角化，最高的一个是 5，波越远越小。5 > 4，散不了。直线上的门槛：格子取到相隔 2000，U 取 3、1、0.5、0.2、0.1，最高的一个都高过 4；U = 0 时不高过。把 E² 对 U² 外推到 E = 4，落在 U = 0。所以门槛是 0。只算一个原子得 6、2，猜门槛是 4，都判错。解答里两个原子在同一格的机会，由本征矢和能量随 U 的变化两头算，U = 3 时 0.6，U = 1 时 0.2425，都合 U/E。',
  },
  compute() {
    // ---------- p1 ----------
    // 浅：跳动 1、排斥 0.5；深：跳动 0.05、排斥 4
    const [hopA, hopB, repA, repB] = [1, 0.05, 0.5, 4];
    const start = ground(hopA, repA);
    const deepen = (s: number) => hopA * (hopB / hopA) ** s;
    const press = (s: number) => repA * (repB / repA) ** s;
    const deep = evolve(start, 20, deepen, press);
    const back = evolve(deep, 20, (s) => deepen(1 - s), (s) => press(1 - s));
    // 弄乱：每格乘一个乱的相位，取几次平均
    let [mixedDeep, mixedBack] = [0, 0];
    const tries = 6;
    for (let k = 0; k < tries; k++) {
      const angle = Array.from({ length: SITES }, (_x, i) => 2 * Math.PI * (((k * SITES + i + 1) * 0.6180339887498949 * (i + 2)) % 1));
      const phase = FILLINGS.map((f) => f.reduce((s, n, i) => s + n * angle[i], 0));
      const shallow: Wave = { re: start.re.map((v, i) => v * Math.cos(phase[i])), im: start.re.map((v, i) => v * Math.sin(phase[i])) };
      const d = evolve(shallow, 20, deepen, press);
      mixedDeep += spot(d) / tries;
      mixedBack += spot(evolve(d, 20, (s) => deepen(1 - s), (s) => press(1 - s))) / tries;
    }
    console.log(`    p1 亮斑：浅 ${spot(start).toFixed(2)}，深 ${spot(deep).toFixed(2)}，放浅 ${spot(back).toFixed(2)}；打乱后深 ${mixedDeep.toFixed(2)}，放浅 ${mixedBack.toFixed(2)}`);
    const returns = spot(back) > 0.95 * spot(start) && spot(deep) < 0.4 * spot(start);
    // 斜坡：从深格子的最低态出发，走一段时间，看排斥能加了多少份 U
    const rest = ground(hopB, repB);
    const stirred = (ratio: number) => {
      let most = 0;
      let w = rest;
      for (let k = 0; k < 12; k++) {
        w = evolve(w, 2, () => hopB, () => repB, ratio * repB);
        most = Math.max(most, REPEL.reduce((s, n, i) => s + n * (w.re[i] ** 2 + w.im[i] ** 2), 0));
      }
      return most;
    };
    const response = [0.25, 0.75, 1, 1.25, 1.5].map(stirred);
    console.log(`    p1 斜坡取 U 的 0.25、0.75、1、1.25、1.5 倍，搅动 ${response.map((x) => x.toFixed(3)).join('、')}`);
    const picky = response.every((x, i) => i === 2 || x < 0.1 * response[2]);
    // C 只在打乱的那一团没有模糊，或者放浅又亮回来时，才和质疑冲突
    const p1 = chosen([returns, false, mixedDeep > 0.6 * spot(start) || mixedBack > 0.6 * spot(start), false, picky]);

    // ---------- p2 ----------
    const split = (r: number, n: number) => {
      const e = eigen(twoSites(1e-3 * r ** -n, 1)).values;
      return e[1] - e[0];
    };
    const powers = Array.from({ length: 12 }, (_x, i) => i + 1).filter((n) => Math.abs(Math.log(split(0.99, n) / split(1.01, n)) / Math.log((0.99 / 1.01) ** 3) + 10 / 3) < 1e-3);
    check(powers.length === 1, 'p2：只有一个整数 n 合得上');
    // 边长乘 x，差要变成 293/118 倍：矩阵二分，和体积的幂律直接解
    const shorter = solve((x) => split(1, powers[0]) - (118 / 293) * split(x, powers[0]), 0.5, 1);
    const squeeze = 100 * (1 - Math.cbrt((293 / 118) ** (-3 / 10)));
    agree(100 * (1 - shorter), squeeze, 'p2：两种算法一致', 1e-4);
    const farther = 100 * 1.1 ** -powers[0];
    agree(100 * Math.sqrt(split(1.1, powers[0]) / split(1, powers[0])), farther, 'p2：远一成，跳动剩几成', 1e-4);
    check(accepts(8.7, squeeze, 1e-3, 0.05) && accepts(62.1, farther, 1e-3, 0.05), 'p2：照题面的位数填');
    check([23.9, 16.6, 14.8, 9.1].every((x) => !accepts(x, squeeze, 1e-3, 0.05)) && !accepts(38.6, farther, 1e-3, 0.05), 'p2：常见的错判错');

    // ---------- p3 ----------
    const quarter = solve((t) => together(t, 1) - 0.25, 0.01, 5);
    const nearly = solve((t) => together(t, 1) - 0.49, 0.01, 100);
    const rare = 100 * together(1 / 20, 1);
    check([[0.971, rare], [0.433, quarter], [12.5, nearly]].every(([x, a]) => accepts(x, a, 5e-3, 0)), 'p3：照三位填');

    // ---------- p4 ----------
    let top = -Infinity;
    for (let k = -Math.PI; k <= Math.PI + 1e-9; k += Math.PI / 200) top = Math.max(top, -2 * Math.cos(k));
    const R = 60;
    const pair: Matrix = Array.from({ length: 2 * R + 1 }, (_x, i) => Array.from({ length: 2 * R + 1 }, (_y, j) => (i === j ? (i === R ? 3 : 0) : Math.abs(i - j) === 1 ? -2 : 0)));
    const { values, vectors } = eigen(pair);
    const last = values.length - 1;
    const wave = vectors[last].map(Math.abs);
    check(values[last - 1] < 2 * top && wave[R] > wave[R + 1] && wave[R + 1] > wave[R + 5], 'p4：只有一个状态在散开的能量之上，离得越远越小');

    // 门槛：U 越来越小，拆不开的状态一直都在。铺开的长度约 4/U 格，格子要取得比它长得多
    const highest = (U: number, L: number) => {
      // 相隔 r 和 -r 一样，只留 r ≥ 0，对角化三对角矩阵：数本征值个数再二分
      const above = (E: number) => {
        let count = 0;
        let d = 1;
        for (let r = L; r >= 0; r--) {
          const off = r === L ? 0 : r === 0 ? 8 : 4;
          d = (r === 0 ? U : 0) - E - off / d;
          if (d > 0) count++;
        }
        return count;
      };
      return solve((E) => (above(E) > 0 ? -1 : 1), 0, 20);
    };
    const small = [3, 1, 0.5, 0.2, 0.1];
    const energies = small.map((U) => highest(U, 2000));
    console.log(`    p4 直线上 U 取 ${small.join('、')}，最高的能量 ${energies.map((e) => e.toFixed(5)).join('、')}；U 取 0 时 ${highest(0, 2000).toFixed(5)}`);
    check(energies.every((e, i) => e > 2 * top && Math.abs(e - Math.hypot(small[i], 4)) < 1e-6) && highest(0, 2000) <= 2 * top, 'p4：直线上只要 U > 0 就有拆不开的状态');
    // 门槛：拿最小的两个 U 作 E² 对 U² 的直线，外推到 E = 4，看 U² 落在哪里
    const [u, v] = [small[4] ** 2, small[3] ** 2];
    const [p, q] = [energies[4] ** 2 - 16, energies[3] ** 2 - 16];
    const crossing = u - (p * (v - u)) / (q - p);
    check(Math.abs(crossing) < 1e-5, 'p4：外推的门槛是 0');
    const threshold = Math.round(Math.sqrt(Math.abs(crossing)) * 100) / 100;
    // 解答里的机会 U/E：一头读本征矢正中那一份的平方，一头看能量随 U 变得多快（正是同一格的机会）
    const inside = (U: number) => (highest(U + 1e-3, 2000) - highest(U - 1e-3, 2000)) / 2e-3;
    console.log(`    p4 同一格的机会：U 取 3 时 ${(wave[R] ** 2).toFixed(4)}、${inside(3).toFixed(4)}，U 取 1 时 ${inside(1).toFixed(4)}`);
    check(Math.abs(wave[R] ** 2 - 0.6) < 1e-6 && Math.abs(inside(3) - 0.6) < 1e-4 && Math.abs(inside(1) - 1 / energies[1]) < 1e-4, 'p4：落在粘着的状态里的机会是 U/E');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: [squeeze, powers[0], farther] },
      p3: { type: 'tuple', value: [rare, quarter, nearly] },
      p4: { type: 'tuple', value: [3 * 2 * top, 2 * top, values[last], threshold] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
