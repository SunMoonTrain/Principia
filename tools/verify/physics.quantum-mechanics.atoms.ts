// 独立验算 physics.quantum-mechanics.atoms 的 p1–p4（简单题、中等题）。
// 先只读题干写成，写的时候没有看 problems.yaml、讲解的算式和决定稿的答案。
// p1 把 (n,l) 各格照「n+l 小的先，一样时 n 小的先」排序，逐个电子往里放，再数 l=1 的；
// p2 A 逐个列出 n=4 的四个量子数来数；B 在碳的一个中心势里（1s 云加外层云，由高斯定律得）
//    用射靶法解径向方程，比较 2s、2p 两级和「半径以内的 1s 电子数」的平均；C 由实测的第一电离能反推；
//    D 从锌的组态里先拿 n 最大的；E 把 2p⁵ 的占法全列出来，按 (M_L, M_S) 拆成 (L, S) 各组，看有没有 S=5/2；
// p3 直接由类氢的能级差算两条线的能量之比，不先化成 32/27；
// p4 用二分法反解有效核电荷，不用 √I 的等差式。另外核一遍答案和 13.6、和 n 无关。
// 单独运行：npx tsx tools/verify/physics.quantum-mechanics.atoms.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { check, chosen } from './physics.newtonian-mechanics._nm.ts';

type Shell = { n: number; l: number; count: number };

/** 照马德隆规则往里放 Z 个电子。 */
function fill(Z: number): Shell[] {
  const order: { n: number; l: number }[] = [];
  for (let n = 1; n <= 8; n++) for (let l = 0; l < n; l++) order.push({ n, l });
  order.sort((a, b) => a.n + a.l - (b.n + b.l) || a.n - b.n);
  const out: Shell[] = [];
  let left = Z;
  for (const s of order) {
    if (left === 0) break;
    const count = Math.min(left, 2 * (2 * s.l + 1));
    out.push({ ...s, count });
    left -= count;
  }
  return out;
}

/** 拿走 k 个电子：每次从 n 最大的里拿，n 一样时拿 l 大的。 */
function ionize(shells: Shell[], k: number): Shell[] {
  const s = shells.map((x) => ({ ...x }));
  for (let i = 0; i < k; i++) {
    const last = s.filter((x) => x.count > 0).reduce((a, b) => (b.n > a.n || (b.n === a.n && b.l > a.l) ? b : a));
    last.count--;
  }
  return s;
}

/** 支壳层 l 里放 k 个电子：列出全部占法，按 (M_L, M_S) 计数，从最大的一组起一组一组地扣掉。 */
function terms(l: number, k: number): { L: number; S: number }[] {
  const slots: [number, number][] = [];
  for (let m = -l; m <= l; m++) slots.push([m, 1], [m, -1]);
  const count = new Map<string, number>();
  for (let bits = 0; bits < 1 << slots.length; bits++) {
    const taken = slots.filter((_, i) => (bits >> i) & 1);
    if (taken.length !== k) continue;
    const key = `${taken.reduce((a, x) => a + x[0], 0)},${taken.reduce((a, x) => a + x[1], 0)}`;
    count.set(key, (count.get(key) ?? 0) + 1);
  }
  const out: { L: number; S: number }[] = [];
  for (let twoS = k; twoS >= 0; twoS--)
    for (let L = l * k; L >= 0; L--)
      while ((count.get(`${L},${twoS}`) ?? 0) > 0) {
        out.push({ L, S: twoS / 2 });
        for (let M = -L; M <= L; M++)
          for (let s = -twoS; s <= twoS; s += 2) count.set(`${M},${s}`, count.get(`${M},${s}`)! - 1);
      }
  check([...count.values()].every((n) => n === 0), '占法正好扣完');
  return out;
}

/** e^{-2ζr} 形的一个电子的云，半径 r 以内的份额；外层用 r²e^{-2ζr}（n=2 的样子）。原子单位。 */
const inside1s = (z: number, r: number): number => 1 - Math.exp(-2 * z * r) * (1 + 2 * z * r + 2 * z * z * r * r);
const inside2 = (z: number, r: number): number => {
  const x = 2 * z * r;
  return 1 - Math.exp(-x) * (1 + x + x ** 2 / 2 + x ** 3 / 6 + x ** 4 / 24);
};
/** e^{-2ζr} 的云、n=2 的云在 r 以外部分产生的势（单位电荷）。 */
const outside1s = (z: number, r: number): number => Math.exp(-2 * z * r) * z * (1 + 2 * z * r);
const outside2 = (z: number, r: number): number => {
  const x = 2 * z * r;
  return (Math.exp(-x) * (z / 2) * (6 + 6 * x + 3 * x ** 2 + x ** 3)) / 6;
};

/** 射靶法：势 V(r) 里取定 l、径向节点数 nodes 的能级（原子单位），连同 u(r)。 */
function level(V: (r: number) => number, l: number, nodes: number): { E: number; u: number[]; h: number } {
  const h = 0.002;
  const N = 12000;
  const g = (i: number, E: number): number => 2 * (V(i * h) + (l * (l + 1)) / (2 * (i * h) ** 2) - E);
  const shoot = (E: number): { crossings: number; u: number[] } => {
    const u = new Array<number>(N + 1).fill(0);
    u[1] = h ** (l + 1);
    u[2] = (2 * h) ** (l + 1) * (l === 0 ? 1 - 6 * h : 1);
    let crossings = 0;
    for (let i = 2; i < N; i++) {
      u[i + 1] = 2 * u[i]! - u[i - 1]! + h * h * g(i, E) * u[i]!;
      if (u[i + 1]! * u[i]! < 0) crossings++;
      if (Math.abs(u[i + 1]!) > 1e150) {
        for (let k = i + 2; k <= N; k++) u[k] = 0;
        break;
      }
    }
    return { crossings, u };
  };
  let [lo, hi] = [-30, -1e-4];
  for (let k = 0; k < 60; k++) {
    const mid = (lo + hi) / 2;
    if (shoot(mid).crossings > nodes) hi = mid;
    else lo = mid;
  }
  const u = shoot(lo).u;
  // 尾巴上数值解会翻上去，从最后一个极小处截断
  let cut = N;
  let best = Infinity;
  for (let i = 1000; i <= N; i++) if (Math.abs(u[i]!) > 0 && Math.abs(u[i]!) < best) [best, cut] = [Math.abs(u[i]!), i];
  for (let i = cut; i <= N; i++) u[i] = 0;
  const s = Math.sqrt(u.reduce((a, x) => a + x * x, 0) * h);
  return { E: lo, u: u.map((x) => x / s), h };
}

const zeff = (I: number, n: number, ry: number): number => {
  let [lo, hi] = [0, 200];
  for (let k = 0; k < 200; k++) {
    const mid = (lo + hi) / 2;
    if ((ry * mid * mid) / (n * n) < I) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
};

export const verification: Verification = {
  lesson: 'physics.quantum-mechanics.atoms',
  notes: {
    p1: '逐个电子往格子里放：1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p³，p 电子 6+6+3=15。只数最外层的 3、漏 2p 的 9、把 3d 当 p 的都判错。',
    p2: 'A 数出 32；B 碳的模型势里 2s 在 1s 云以内的份额更大、能级更低，2p 看到的 1s 电子数更接近 2；C 由 4.34、7.73 eV 得 2.26、3.02；D 剩 10 个；E 数 2p⁵ 的 6 种占法，只拆得出 L=1、S=1/2 一组，没有 S=5/2。同一个数法对 2p² 给出 9、5、1 三组，对 2p³ 最大的 S 是 3/2。',
    p3: '由类氢能级差得 1.1852、0.05695。填 1.19、0.0570 判对。比值倒过来的 0.844、0.0800，用 1/9 比 1/4 的 0.444、2.25，都判错。',
    p4: '二分法反解得 82.95（四舍五入是 82.9），中间量取三位的人会得 83.0，也判对。把两个电离能当等差的 73.0、当等比的 104 都判错。答案和 13.6、和 n 都无关。',
  },
  compute() {
    // ---------- p1 ----------
    const as = fill(33);
    check(as.map((s) => `${s.n}${'spdf'[s.l]}${s.count}`).join(' ') === '1s2 2s2 2p6 3s2 3p6 4s2 3d10 4p3', 'p1：组态');
    const p1 = as.filter((s) => s.l === 1).reduce((a, s) => a + s.count, 0);

    // ---------- p2 ----------
    let states = 0;
    for (let l = 0; l < 4; l++) for (let m = -l; m <= l; m++) for (const _ms of [-0.5, 0.5]) states++;
    const A = states === 32;
    // B：一个 2s（或 2p）电子看到的势：核 +6、两个 1s（ζ=5.7）、另外三个 n=2 的电子（ζ=1.6）
    const V = (r: number): number =>
      -(6 - 2 * inside1s(5.7, r) - 3 * inside2(1.6, r)) / r + 2 * outside1s(5.7, r) + 3 * outside2(1.6, r);
    check(Math.abs(V(20) * 20 + 1) < 1e-6, 'p2 B：远处像 −1/r');
    const s2 = level(V, 0, 1);
    const p2 = level(V, 1, 0);
    const coreSeen = (st: { u: number[]; h: number }): number =>
      st.u.reduce((a, x, i) => a + (i ? x * x * 2 * inside1s(5.7, i * st.h) : 0), 0) * st.h;
    const [cs, cp] = [coreSeen(s2), coreSeen(p2)];
    check(s2.E < p2.E && p2.E < 0 && cp > 1.8 && cp < 2, 'p2 B：2s 更低，2p 看到的 1s 电子数接近 2');
    const B = cs < cp;
    const [zK, zCu] = [zeff(4.341, 4, 13.606), zeff(7.726, 4, 13.606)];
    const C = Math.abs(zK - zCu) < 0.05;
    const zn = ionize(fill(30), 2).find((s) => s.n === 3 && s.l === 2)!.count;
    const D = zn === 8;
    // E：2p⁵ 的占法拆成 (L, S) 各组。先拿 2p²、2p³ 试这个数法
    check(terms(1, 2).map((x) => `${x.L},${x.S}`).sort().join(' ') === '0,0 1,1 2,0', 'p2 E：2p² 拆成 ³P、¹D、¹S');
    check(Math.max(...terms(1, 3).map((x) => x.S)) === 1.5, 'p2 E：2p³ 最大的 S 是 3/2');
    const p5 = terms(1, 5);
    check(p5.length === 1 && p5[0]!.L === 1 && p5[0]!.S === 0.5, 'p2 E：2p⁵ 只有 L=1、S=1/2 一组');
    const E = Math.max(...p5.map((x) => x.S)) === 2.5;

    // ---------- p3 ----------
    const Z = 43;
    const photon = (from: number, sigma: number): number => 13.6 * (Z - sigma) ** 2 * (1 - 1 / from ** 2);
    const ratio = photon(3, 1) / photon(2, 1);
    const lam = (0.0675 * photon(2, 1)) / photon(3, 1);
    // 由 13.6 eV 直接算 2p→1s 的波长，看题面的实测数合不合得上
    const lamDirect = 1239.84 / photon(2, 1);
    check(Math.abs(lamDirect / 0.0675 - 1) < 0.03, 'p3：莫塞莱公式给的 Kα 和 0.0675 nm 差不到 3%');

    // ---------- p4 ----------
    const answer = (ry: number, n: number): number => {
      const [a, b] = [zeff(21.6, n, ry), zeff(47.3, n, ry)];
      return (ry * (2 * b - a) ** 2) / (n * n);
    };
    const mg = answer(13.6, 2);
    check(Math.abs(answer(10, 2) - mg) < 1e-9 && Math.abs(answer(13.6, 3) - mg) < 1e-9, 'p4：答案和 13.6、和 n 无关');
    check(Math.abs(mg / 80.14 - 1) < 0.04, 'p4：和实测的 80.1 eV 差不到 4%');

    // 题面的位数填进去判对，常见错法判错（容差先照这一批的共同要求取，后来和 problems.yaml 对过，相同）
    const ok = (x: number, v: number, abs = 1e-9, rel = 1e-3): boolean => Math.abs(x - v) <= Math.max(abs, rel * Math.abs(v));
    check(Number(ratio.toPrecision(3)) === 1.19 && Number(lam.toPrecision(3)) === 0.057 && Number(mg.toPrecision(3)) === 82.9, '三位有效数字');
    check(TOL3 > 0 && ok(1.19, ratio, 1e-9, TOL3) && ok(0.057, lam, 1e-9, TOL3), 'p3：照三位填判对');
    check(![27 / 32, 4 / 9, 9 / 4, 3 / 2].some((x) => ok(x, ratio, 1e-9, TOL3)) && ![0.08, 0.0675, 0.03].some((x) => ok(x, lam, 1e-9, TOL3)), 'p3：常见的错判错');
    check([82.9, 83].every((x) => ok(x, mg, 1e-9, TOL4)) && ![73, 47.3 ** 2 / 21.6, 80.1].some((x) => ok(x, mg, 1e-9, TOL4)), 'p4：照三位填判对，常见的错判错');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: chosen([A, B, C, D, E]) },
      p3: { type: 'tuple', value: [ratio, lam] },
      p4: { type: 'number', value: mg },
    };
  },
};

// 相对容差，和 problems.yaml 一致
const TOL3 = 5e-3;
const TOL4 = 5e-3;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
