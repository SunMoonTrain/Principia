// 独立验算 math.linear-algebra.vectors 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.linear-algebra.vectors.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add, fromColumns, norm, rng, rref, scale, sub, type Vec } from './math.linear-algebra._la.ts';

export const verification: Verification = {
  lesson: 'math.linear-algebra.vectors',
  notes: {
    p1: '用正弦、余弦写出 12 支箭头，把 10 支逐支相加，换算成钟点和长度；再用「总和减去擦掉的两支」核对。',
    p2: '任取许多起点，照题意一下一下跳满 20 下，位移都一样；再和 10 · 2(B − A) 核对。',
    p3: '四盏灯逐盏把 (蓝 灯 | 白) 化成简化行阶梯形，看有没有解；再在份数的网格上穷举，看哪一组混得出白光。',
    p4: 'ABCD 依次相连，AB 与 DC 是同一个向量，D = C − (B − A)；再核对两条对角线 AC、BD 的中点重合。',
  },
  compute() {
    // p1
    const hand = (h: number): Vec => [Math.sin((h * Math.PI) / 6), Math.cos((h * Math.PI) / 6)];
    let rest: Vec = [0, 0];
    let all: Vec = [0, 0];
    for (let h = 1; h <= 12; h++) {
      all = add(all, hand(h));
      if (h !== 12 && h !== 4) rest = add(rest, hand(h));
    }
    if (norm(sub(rest, sub(all, add(hand(12), hand(4))))) > 1e-12) throw new Error('p1：两种算法不一致');
    const hour = (((Math.atan2(rest[0], rest[1]) * 6) / Math.PI + 12) % 12) || 12;
    if (Math.abs(hour - Math.round(hour)) > 1e-9) throw new Error('p1：没有正好指向整点');
    if (Math.abs(norm(rest) - Math.round(norm(rest))) > 1e-9) throw new Error('p1：长度不是整数倍');
    const p1 = [Math.round(hour), Math.round(norm(rest))];

    // p2
    const pivotA = [2, 5];
    const pivotB = [5, 1];
    const p2 = scale(20, sub(pivotB, pivotA));
    const random = rng(20261224);
    for (let k = 0; k < 200; k++) {
      const start = [20 * random() - 10, 20 * random() - 10];
      let place = start;
      for (let jump = 1; jump <= 20; jump++) {
        const over = jump % 2 === 1 ? pivotA : pivotB;
        place = [2 * over[0] - place[0], 2 * over[1] - place[1]];
      }
      if (norm(sub(sub(place, start), p2)) > 1e-9) throw new Error('p2：两种算法不一致');
    }

    // p3
    const white = [100, 100, 100];
    const blue = [8, 20, 50];
    const lamps = [
      [14, 3, 0],
      [21, 9, 0],
      [21, 15, 0],
      [12, 20, 0],
    ];
    const solved: number[][] = [];
    const searched: number[][] = [];
    lamps.forEach((lamp, i) => {
      const { R, pivots } = rref(fromColumns([lamp, blue, white]));
      if (pivots.join() === '0,1' && R[0][2] >= 0 && R[1][2] >= 0) solved.push([i + 1, R[0][2], R[1][2]]);
      for (let c = 0; c <= 200; c++)
        for (let b = 0; b <= 200; b++) {
          const mix = add(scale(c / 10, lamp), scale(b / 10, blue));
          if (norm(sub(mix, white)) < 1e-9) searched.push([i + 1, c / 10, b / 10]);
        }
    });
    if (solved.length !== 1 || searched.length !== 1) throw new Error('p3：答案不唯一');
    if (norm(sub(solved[0], searched[0])) > 1e-9) throw new Error('p3：两种算法不一致');
    const p3 = searched[0];

    // p4
    const A = [1, 0, 2];
    const B = [3, 1, 0];
    const C = [4, 3, 1];
    const D = sub(C, sub(B, A));
    if (norm(sub(scale(0.5, add(A, C)), scale(0.5, add(B, D)))) > 1e-12) throw new Error('p4：对角线中点不重合');

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: D },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
