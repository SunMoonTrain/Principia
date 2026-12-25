// 独立验算 physics.condensed-matter.crystal-diffraction 的 p1–p4（简单题、中等题）。
// 不套讲解的倒格子、消光和 sin²θ 的式子：把一块有限的晶体（屏幕）里每个原子（像素）发的波逐个加起来，
// 看哪里亮；层间距、最近距离从排出来的点里直接量。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.crystal-diffraction.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisectN, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Vec = [number, number, number];
type Atom = { at: Vec; f: number };

/** 一组原子在 q 处的光强，除以每个原子都同相时的光强。 */
function brightness(atoms: Atom[], q: Vec): number {
  let re = 0;
  let im = 0;
  let top = 0;
  for (const { at, f } of atoms) {
    const phase = q[0] * at[0] + q[1] * at[1] + q[2] * at[2];
    re += f * Math.cos(phase);
    im -= f * Math.sin(phase);
    top += Math.abs(f);
  }
  return (re * re + im * im) / (top * top);
}

/** 边长 1 的立方体排成 cells³ 块，每块里放 basis。 */
function block(basis: Atom[], cells: number): Atom[] {
  const atoms: Atom[] = [];
  for (let x = 0; x < cells; x++)
    for (let y = 0; y < cells; y++)
      for (let z = 0; z < cells; z++) for (const { at, f } of basis) atoms.push({ at: [at[0] + x, at[1] + y, at[2] + z], f });
  return atoms;
}

/** 立体的棋盘：边长 1 的立方体里 8 个小格，两种离子交错。 */
function chessboard(f1: number, f2: number): Atom[] {
  const basis: Atom[] = [];
  for (let x = 0; x < 2; x++)
    for (let y = 0; y < 2; y++) for (let z = 0; z < 2; z++) basis.push({ at: [x / 2, y / 2, z / 2], f: (x + y + z) % 2 === 0 ? f1 : f2 });
  return basis;
}

/** 屏幕上 size × size 个像素，间隔 1；shade 给出第 (x, y) 个像素反射的振幅。 */
const screen = (size: number, shade: (x: number, y: number) => number): Atom[] =>
  Array.from({ length: size * size }, (_, i): Atom => ({ at: [i % size, Math.floor(i / size), 0], f: shade(i % size, Math.floor(i / size)) }));

export const verification: Verification = {
  lesson: 'physics.condensed-matter.crystal-diffraction',
  notes: {
    p1: '像素的间隔由墙上的距离反求：55.1 μm，460.7，填 460（四舍五入到两位）。第二空：一个亮方格里逐点扫，只有正中心多一个亮点的排法，2×2 以内试遍 0/1 之外的一般明暗，只有棋盘，重复的一块最少 2 个像素。常见的错：把 1.93 cm 当成到淡点的距离得 326 或 651；第二空填 4、5；都判错。',
    p2: '4×4×4 个立方体的棋盘，逐个离子加，(111) 和 (200) 的光强相比：中子氯化钾 0.199、中子氟化锂 4.05、中子溴化铷 0.00044、X 射线氟化钠 0、X 射线氟化锂 0.444。再用一格两个离子的式子算一遍，一致。D 另查：X 射线下氟化钠看得见的反射，和边长减半的简单立方完全一样，氯化钾也这样。所以 A、B、D。',
    p3: '三种点阵各自逐点加出哪些圈亮，再用一个边长去对七个角。体心最多差 0.05°，简单立方、面心对不上（差 1° 以上）。最近的距离 0.248。常见的错：当成简单立方 0.203，把边长当答案 0.287，把 2θ 当 θ 得 0.126，都判错。',
    p4: '把黏度逐步加大，重算 e、阿伏伽德罗常量、层间距、波长，到 0.15406 为止：0.417，填 0.42。常见的错：不开立方根 0.14，忘了 2/3 次方 0.63，直接答 0.21，都判错。',
  },
  compute() {
    // ---------- p1 ----------
    // 墙上 x 处，相邻两个像素的路程差严格是 p·x/√(x²+L²)，角度很小时是 p·x/L，等于一个波长。两种算法只差十万分之五
    const L = 2;
    const x = 0.0193;
    const perInchFrom = (far: number) => 0.0254 / bisectN((p) => (p * x) / far - 532e-9, 1e-6, 1e-3);
    const perInch = perInchFrom(L);
    agree(perInchFrom(Math.hypot(x, L)), perInch, 'p1：小角近似不影响两位有效数字', 1e-4);

    // 一个亮方格里扫 q，找亮点；明暗按 (w, h) 重复的一块取一般的数
    const shades = [1, 0.83, 0.71, 0.94];
    const spots = (shade: (a: number, b: number) => number) => {
      const atoms = screen(24, shade);
      const found: string[] = [];
      for (let i = 0; i < 24; i++)
        for (let j = 0; j < 24; j++) if (brightness(atoms, [(2 * Math.PI * i) / 24, (2 * Math.PI * j) / 24, 0]) > 1e-6) found.push(`${i},${j}`);
      return found.join(' ');
    };
    const wanted = '0,0 12,12';
    check(spots(() => 1) === '0,0', 'p1：像素全一样时，中间没有淡的亮点');
    check(spots((a) => shades[a % 2]) !== wanted, 'p1：一列一列交替时，淡的亮点不在中心');
    check(spots((a, b) => shades[(a % 2) + 2 * (b % 2)]) !== wanted, 'p1：2×2 里四个都不同时，淡的亮点不止中心一个');
    check(spots((a, b) => shades[(a + b) % 2]) === wanted, 'p1：棋盘给出中心的淡亮点');
    // 重复的一块有几个像素：棋盘挪哪些整数步能重合，数最小的平行四边形
    const same = (a: number, b: number) => (a + b) % 2 === 0;
    let cell = Infinity;
    for (let a = 0; a <= 3; a++)
      for (let b = 0; b <= 3; b++)
        for (let c = -3; c <= 3; c++)
          for (let d = 0; d <= 3; d++) {
            const area = Math.abs(a * d - b * c);
            if (area > 0 && same(a, b) && same(Math.abs(c), d)) cell = Math.min(cell, area);
          }

    // ---------- p2 ----------
    // (111) 和 (200) 的光强之比：逐个离子加一遍，再用 ((f1 − f2)/(f1 + f2))² 算一遍
    const at = (h: number, k: number, l: number): Vec => [2 * Math.PI * h, 2 * Math.PI * k, 2 * Math.PI * l];
    const ratio = (f1: number, f2: number, what: string) => {
      const salt = block(chessboard(f1, f2), 4);
      const summed = brightness(salt, at(1, 1, 1)) / brightness(salt, at(2, 0, 0));
      check(Math.abs(summed - ((f1 - f2) / (f1 + f2)) ** 2) < 1e-9, `p2：${what}，两种算法一致`);
      return summed;
    };
    const lost = 0.01;
    // 看上去像边长减半的简单立方：看得见的反射正好是三个数全为偶数的
    const looksSimple = (f1: number, f2: number) => {
      const salt = block(chessboard(f1, f2), 2);
      for (let h = 0; h <= 4; h++)
        for (let k = 0; k <= 4; k++)
          for (let l = 0; l <= 4; l++)
            if (brightness(salt, at(h, k, l)) > 1e-6 !== (h % 2 === 0 && k % 2 === 0 && l % 2 === 0)) return false;
      return true;
    };
    check(ratio(18, 18, 'X 射线、氯化钾') < lost && looksSimple(18, 18), 'p2 题干：X 射线下氯化钾没有 (111)，像简单立方');
    check(ratio(10, 18, 'X 射线、氯化钠') > lost && !looksSimple(10, 18), 'p2 题干：食盐有 (111)');
    const p2 = chosen([
      ratio(3.67, 9.58, '中子、氯化钾') > lost,
      ratio(-1.9, 5.65, '中子、氟化锂') > 1,
      ratio(36, 36, 'X 射线、溴化铷') < lost && ratio(7.09, 6.8, '中子、溴化铷') > lost,
      looksSimple(10, 10),
      ratio(2, 10, 'X 射线、氟化锂') < lost,
    ]);

    // ---------- p3 ----------
    const bases: Record<string, Atom[]> = {
      sc: [{ at: [0, 0, 0], f: 1 }],
      bcc: [{ at: [0, 0, 0], f: 1 }, { at: [0.5, 0.5, 0.5], f: 1 }],
      fcc: [{ at: [0, 0, 0], f: 1 }, { at: [0.5, 0.5, 0], f: 1 }, { at: [0.5, 0, 0.5], f: 1 }, { at: [0, 0.5, 0.5], f: 1 }],
    };
    const rings = [20.2, 28.7, 35.4, 41.1, 46.2, 50.9, 55.3];
    const wave = 0.07107;
    const fits = Object.entries(bases).map(([name, basis]) => {
      const atoms = block(basis, 2);
      const lengths = new Set<number>();
      for (let h = 0; h <= 5; h++)
        for (let k = 0; k <= h; k++)
          for (let l = 0; l <= k; l++)
            if (h > 0 && brightness(atoms, [2 * Math.PI * h, 2 * Math.PI * k, 2 * Math.PI * l]) > 1e-9) lengths.add(h * h + k * k + l * l);
      const first = [...lengths].sort((u, v) => u - v).slice(0, rings.length);
      const angle = (edge: number, n: number) => (2 * Math.asin(Math.min(1, (wave * Math.sqrt(n)) / (2 * edge))) * 180) / Math.PI;
      const worst = (edge: number) => Math.max(...first.map((n, i) => Math.abs(angle(edge, n) - rings[i])));
      let edge = 0.1;
      for (let e = 0.1; e < 0.8; e += 0.00001) if (worst(e) < worst(edge)) edge = e;
      const near = Math.min(...block(basis, 2).filter(({ at }) => at.some((c) => c > 0)).map(({ at }) => Math.hypot(...at)));
      return { name, edge, miss: worst(edge), nearest: near * edge };
    });
    const best = fits.reduce((u, v) => (v.miss < u.miss ? v : u));
    check(best.name === 'bcc' && best.miss < 0.06, 'p3：体心立方对得上');
    check(fits.every((f) => f === best || f.miss > 0.6), 'p3：另外两种对不上');
    // 题面说「照今天的铁重算」。今天的边长 0.28665 nm 算出的七个角，取到 0.1° 正是题面的数；由题面的角拟合的边长和它差不到千分之一
    const iron = 0.28665;
    [2, 4, 6, 8, 10, 12, 14].forEach((n, i) => {
      const angle = (2 * Math.asin((wave * Math.sqrt(n)) / (2 * iron)) * 180) / Math.PI;
      check(Math.abs(angle - rings[i]) < 0.051, `p3：第 ${i + 1} 圈 ${angle.toFixed(3)}°`);
    });
    agree(best.edge, iron, 'p3：由题面的角拟合的边长', 1e-3);

    // ---------- p4 ----------
    // 晶体量出的波长：黏度改成原来的 s 倍，重算 e → N_A → 层间距 → 波长（按比例，其余的量取 1）
    const measured = (s: number) => {
      const e = s ** 1.5;
      const avogadro = 1 / e;
      const spacing = bisectN((d) => d * d * d * avogadro - 1, 0.5, 2);
      return 0.15374 * spacing;
    };
    const p4 = (bisectN((s) => measured(s) - 0.15406, 1, 1.1) - 1) * 100;

    return {
      p1: { type: 'tuple', value: [perInch, cell] },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: (best.nearest / best.edge) * iron },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
