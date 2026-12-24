// 独立验算 math.analysis.function-series 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.analysis.function-series.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { grid, supAbs } from './math.analysis._numeric.ts';

export const verification: Verification = {
  lesson: 'math.analysis.function-series',
  notes: {
    p1: 'S₄ 逐项相加，S 用题目给的 1/(1 − x)；在 [−1/3, 1/3] 上取样并细找 |S − S₄| 的上确界。',
    p2:
      '魏尔斯特拉斯判别法能用 ⟺ Mₙ = sup_ℝ|uₙ| 有限且 ΣMₙ 收敛（Mₙ 是能取的最小的界）。Mₙ 在 [−20, 20] 上取样（4×10⁴ 等分）并细找；' +
      '每段第一个 n 再在 [−200, 200] 上算一次，大了 5 倍以上就算 Mₙ 无穷。ΣMₙ 的收敛看 n ∈ [m, 2m] 上 Mₙ 的和（m = 10、100、1000）：一路变小、最后小于 10⁻² 算收敛。',
    p3:
      '余下部分 R_N(x) = Σ_{n>N} sin((n+1)! x)/n! 的上确界夹在两个数之间。上界是 Σ_{n>N} 1/n!；下界取 x = π/(2(N+2)!)，用整数的分子分母算出每个 sin 的角（对 2π 取余，不丢精度），得到一个具体的 |R_N(x)|。' +
      '下界超过一个像素的 N 不行，上界不到一个像素的 N 行，两种情形之间没有缝。另外用上界的递推 1/(N+1)! ± 余下的，再判一遍。',
    p4:
      '两种办法。一：时刻写成分数，9ⁿt 用整数对周期取余，加 50 项得 t = 1/4 时的位置；走到 (1, 0) 的时刻用九等分逐层筛（8 层），只留下前几项可能全是 1、全是 0 的小段，剩下的挤在一处，取中点。' +
      '二：把坐标的二进制数字一个隔一个排起来，当成三进制小数拼出时刻，和办法一对照。另外抽四个点核对拼出来的时刻真的走到那里。',
  },
  compute() {
    // p1
    const S4 = (x: number): number => {
      let s = 0;
      for (let k = 0; k <= 4; k++) s += x ** k;
      return s;
    };
    const d1 = supAbs((x) => 1 / (1 - x) - S4(x), grid(-1 / 3, 1 / 3, 20_000));

    // p2：哪些能用魏尔斯特拉斯判别法证明在 ℝ 上一致收敛
    const series = [
      (n: number, x: number) => Math.cos(n * x) / (n * n + 1),
      (n: number, x: number) => Math.cos(n * x) / n,
      (n: number, x: number) => 1 / (n * n + x * x),
      (n: number, x: number) => x / n ** 2,
    ];
    const near = grid(-20, 20, 40_000);
    const far = grid(-200, 200, 40_000);
    const p2: number[] = [];
    series.forEach((u, i) => {
      let finite = true;
      const blocks = [10, 100, 1000].map((m) => {
        if (supAbs((x) => u(m, x), far) > 5 * supAbs((x) => u(m, x), near)) finite = false;
        let t = 0;
        for (let n = m; n <= 2 * m; n++) t += supAbs((x) => u(n, x), near);
        return t;
      });
      const summable = blocks.every((v, k) => k === 0 || v < blocks[k - 1]) && blocks[blocks.length - 1] < 1e-2;
      if (finite && summable) p2.push(i + 1);
    });

    // p3：D(x) = Σ_{n≥1} sin((n+1)! x)/n!，像素高 4/2160
    const pixel = 4 / 2160;
    const factorial = (n: number): number => (n <= 1 ? 1 : n * factorial(n - 1));
    const bigFactorial = (n: number): bigint => (n <= 1 ? 1n : BigInt(n) * bigFactorial(n - 1));
    const upper = (N: number): number => {
      let s = 0;
      for (let n = N + 25; n > N; n--) s += 1 / factorial(n);
      return s;
    };
    const witness3 = (N: number): number => {
      // x = π/(2(N+2)!)：(n+1)! x = π·(n+1)!/(2(N+2)!)，n > N 时 (n+1)!/(N+2)! 是整数 q，角是 qπ/2，只看 q 除以 4 的余数
      let s = 0;
      for (let n = N + 1; n <= N + 25; n++) {
        const q = Number((bigFactorial(n + 1) / bigFactorial(N + 2)) % 4n);
        s += [0, 1, 0, -1][q] / factorial(n);
      }
      return Math.abs(s);
    };
    let N3 = 1;
    while (!(upper(N3) < pixel)) {
      if (!(witness3(N3) >= pixel)) throw new Error(`p3：N = ${N3} 时判不出来`);
      if (!(2 / factorial(N3 + 1) - upper(N3) >= pixel)) throw new Error(`p3：N = ${N3} 时粗估的下界不够`);
      N3++;
    }

    // p4：x(t) = Σ φ(9ⁿt)/2ⁿ⁺¹，y(t) = Σ φ(3·9ⁿt)/2ⁿ⁺¹。时刻写成分数 p/q，不丢精度
    const phi = (p: bigint, q: bigint): number => {
      let r = p % (2n * q);
      if (r > q) r = 2n * q - r;
      if (3n * r <= q) return 0;
      if (3n * r >= 2n * q) return 1;
      return 3 * (Number(r) / Number(q)) - 1;
    };
    const place = (p: bigint, q: bigint): [number, number] => {
      let x = 0;
      let y = 0;
      for (let n = 0; n < 50; n++) {
        x += phi(9n ** BigInt(n) * p, q) / 2 ** (n + 1);
        y += phi(3n * 9n ** BigInt(n) * p, q) / 2 ** (n + 1);
      }
      return [x, y];
    };
    const corner = place(1n, 4n);
    // 找走到 (1, 0) 的时刻：[0, 1] 一层层九等分，只留下「横坐标前 d 项都可能是 1、纵坐标前 d 项都可能是 0」的小段
    const depth = 8;
    /** u 走过 [a/q, b/q]（不超过一个周期）时，φ(u) 能不能取到 1（target = 1）或 0（target = 0）。 */
    const reaches = (a: bigint, b: bigint, q: bigint, target: 0 | 1): boolean => {
      const lo = a % (2n * q);
      const hi = lo + (b - a);
      // φ = 1 的段是 [2/3, 4/3] + 2k，φ = 0 的段是 [5/3, 7/3] + 2k 和 [−1/3, 1/3]
      const bands = target === 1 ? [[2n, 4n], [8n, 10n]] : [[-1n, 1n], [5n, 7n]];
      return bands.some(([from, to]) => 3n * hi >= from * q && 3n * lo <= to * q);
    };
    let cells = [0n];
    for (let d = 1; d <= depth; d++) {
      const q = 9n ** BigInt(d);
      cells = cells
        .flatMap((c) => Array.from({ length: 9 }, (_, i) => 9n * c + BigInt(i)))
        .filter((c) => {
          for (let n = 0; n < d; n++) {
            const k = 9n ** BigInt(n);
            if (!reaches(k * c, k * (c + 1n), q, 1) || !reaches(3n * k * c, 3n * k * (c + 1n), q, 0)) return false;
          }
          return true;
        });
    }
    const times = cells.map((c) => (Number(c) + 0.5) / 9 ** depth);
    if (times.length === 0 || Math.max(...times) - Math.min(...times) > 3 / 9 ** depth) throw new Error(`p4：走到 (1, 0) 的时刻不止一处：${times}`);
    const when = times.reduce((a, b) => a + b, 0) / times.length;
    // 办法二：由坐标的二进制数字拼出时刻（一个隔一个，横坐标在前，数字乘 2 当三进制小数），应当拼出 1/4 和同一个时刻
    const timeOf = (xDigit: number, yDigit: number): number => {
      let t = 0;
      for (let k = 39; k >= 0; k--) t = (t + 2 * (k % 2 === 0 ? xDigit : yDigit)) / 3;
      return t;
    };
    if (Math.abs(timeOf(corner[0] > 0.5 ? 1 : 0, corner[1] > 0.5 ? 1 : 0) - 1 / 4) > 1e-12 || Math.abs(timeOf(1, 0) - when) > 1e-7) throw new Error('p4：两种办法不一致');
    // 拼出来的一般时刻也真的走到那一点（解答里「每一点都走得到」）：坐标取 10 位二进制小数
    for (const [a, b] of [[0, 0], [1023, 1], [341, 682], [700, 123]]) {
      let p = 0n;
      for (let k = 0; k < 20; k++) {
        const digit = ((k % 2 === 0 ? a : b) >> (9 - Math.floor(k / 2))) & 1;
        p = 3n * p + 2n * BigInt(digit);
      }
      const [x, y] = place(p, 3n ** 20n);
      if (Math.abs(x - a / 1024) > 1e-12 || Math.abs(y - b / 1024) > 1e-12) throw new Error(`p4：(${a}/1024, ${b}/1024) 没有走到`);
    }

    return {
      p1: { type: 'number', value: d1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: N3 },
      p4: { type: 'tuple', value: [...corner, when] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
