// 独立验算 math.linear-algebra.change-of-basis 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.change-of-basis.ts
// 坐标一律按定义（解 Σ c_i b_i = v）求，基变换矩阵逐列求出，不用 P_C⁻¹ P_B 这类公式；多项式用在几个点上取值的办法。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add, fromColumns, matVec, rng, scale, solve, type Vec } from './math.linear-algebra._la.ts';

const evalPoly = (p: number[], x: number): number => p.reduce((s, a, i) => s + a * x ** i, 0);

export const verification: Verification = {
  lesson: 'math.linear-algebra.change-of-basis',
  notes: {
    p1: '按定义解 a(1, 0) + b(1, 2) = (3, 1)。',
    p2: '在真的六角格上走：每步朝六个方向之一走 1 个单位长，用直角坐标一圈一圈往外搜，看到目标格要几步。再在坐标上算：把 (a, b) 拆成 x·b1 + y·b2 + z·(b1 − b2)，枚举 z，取 |x| + |y| + |z| 最小的，核对相同。',
    p3: '逐列求：第 j 列是 b_j 在 C 下的坐标（解 c·c1 + d·c2 = b_j）。再随机取 20 个向量核对 [v]_C = P [v]_B。',
    p4: '在 x = 0、1、2 三点取值，解出 p = a + bx + c·x(x + 1)/2。再照机器的规则真的摇：b、c 各取 −50 到 50 的整数，看哪一组摇 0 到 30 圈都读出 p(x)，核对只有一组、和前面相同。',
  },
  compute() {
    // p1
    const p1 = solve(
      fromColumns([
        [1, 0],
        [1, 2],
      ]),
      [3, 1],
    );

    // p2
    const b1: Vec = [1, 0];
    const b2: Vec = [Math.cos(Math.PI / 3), Math.sin(Math.PI / 3)];
    const key = (v: Vec): string => v.map((x) => Math.round(x * 1000)).join(',').replace(/-0(?=,|$)/g, '0');
    const stepsByWalking = (a: number, b: number): number => {
      const target = key(add(scale(a, b1), scale(b, b2)));
      let ring: Vec[] = [[0, 0]];
      const seen = new Set([key([0, 0])]);
      for (let steps = 0; steps < 20; steps++) {
        if (ring.some((v) => key(v) === target)) return steps;
        const next: Vec[] = [];
        for (const v of ring) {
          for (let d = 0; d < 6; d++) {
            const w = add(v, [Math.cos((d * Math.PI) / 3), Math.sin((d * Math.PI) / 3)]);
            if (!seen.has(key(w))) {
              seen.add(key(w));
              next.push(w);
            }
          }
        }
        ring = next;
      }
      throw new Error('p2：走不到');
    };
    const stepsByCoordinates = (a: number, b: number): number =>
      Math.min(...Array.from({ length: 41 }, (_, i) => i - 20).map((z) => Math.abs(a - z) + Math.abs(b + z) + Math.abs(z)));
    const p2 = [stepsByWalking(5, 3), stepsByWalking(5, -3)];
    if (p2[0] !== stepsByCoordinates(5, 3) || p2[1] !== stepsByCoordinates(5, -3)) throw new Error('p2：两种算法不一致');

    // p3
    const B = [
      [1, 0],
      [1, 1],
    ];
    const C = [
      [2, 1],
      [1, 1],
    ];
    const coordC = (v: number[]): number[] => solve(fromColumns(C), v);
    const coordB = (v: number[]): number[] => solve(fromColumns(B), v);
    const P = fromColumns(B.map(coordC));
    const rand = rng(40);
    for (let trial = 0; trial < 20; trial++) {
      const v = [rand() * 6 - 3, rand() * 6 - 3];
      if (matVec(P, coordB(v)).some((x, i) => Math.abs(x - coordC(v)[i]) > 1e-9)) throw new Error('p3：P 换不对坐标');
    }

    // p4
    const basis = [[1], [0, 1], [0, 1 / 2, 1 / 2]];
    const target = [41, 1, 1];
    const xs = [0, 1, 2];
    const p4 = solve(
      xs.map((x) => basis.map((q) => evalPoly(q, x))),
      xs.map((x) => evalPoly(target, x)),
    ).map((x) => (Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) + 0 : x));
    const readsOff = (a: number, b: number, c: number): boolean => {
      for (let x = 0; x <= 30; x++) {
        if (a !== evalPoly(target, x)) return false;
        b += c;
        a += b;
      }
      return true;
    };
    const dials: number[][] = [];
    for (let b = -50; b <= 50; b++) for (let c = -50; c <= 50; c++) if (readsOff(41, b, c)) dials.push([41, b, c]);
    if (dials.length !== 1 || dials[0].some((x, i) => x !== p4[i])) throw new Error('p4：两种算法不一致');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: P.flat() },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
