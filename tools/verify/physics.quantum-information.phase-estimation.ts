// 独立验算 physics.quantum-information.phase-estimation 的 p1–p4（简单题、中等题）。
// 只按题干算（npm run statements 导出的题面），算完后由 runVerification 读标准答案比对。
// 办法：不套讲解的读数公式和钟的说法。p1 直接在能量上扫，p2、p4 存全部系数逐步做，p3 在细网格上逐点试。
// 单独运行：npx tsx tools/verify/physics.quantum-information.phase-estimation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.electromagnetism._es.ts';

const TAU = 2 * Math.PI;
const mod1 = (x: number): number => x - Math.floor(x);
/** 绕着圈量的距离，单位是圈。 */
const ring = (a: number, b: number): number => {
  const d = mod1(a - b);
  return Math.min(d, 1 - d);
};

/** 一列复数系数，实部、虚部分开存。 */
interface Wave {
  re: Float64Array;
  im: Float64Array;
}
const wave = (n: number, f: (x: number) => readonly [number, number]): Wave => {
  const w: Wave = { re: new Float64Array(n), im: new Float64Array(n) };
  let sum = 0;
  for (let x = 0; x < n; x++) {
    const [a, b] = f(x);
    w.re[x] = a;
    w.im[x] = b;
    sum += a * a + b * b;
  }
  const s = 1 / Math.sqrt(sum);
  for (let x = 0; x < n; x++) {
    w.re[x] = (w.re[x] as number) * s;
    w.im[x] = (w.im[x] as number) * s;
  }
  return w;
};
/** 照定义逐项相加的变换，sign 取 1 是正着做，取 -1 是倒着做。 */
function transform(w: Wave, sign: 1 | -1): Wave {
  const n = w.re.length;
  const cos = Float64Array.from({ length: n }, (_, j) => Math.cos((TAU * j) / n));
  const sin = Float64Array.from({ length: n }, (_, j) => sign * Math.sin((TAU * j) / n));
  const out: Wave = { re: new Float64Array(n), im: new Float64Array(n) };
  for (let y = 0; y < n; y++) {
    let a = 0;
    let b = 0;
    for (let x = 0; x < n; x++) {
      const j = (x * y) % n;
      const c = cos[j] as number;
      const s = sin[j] as number;
      const p = w.re[x] as number;
      const q = w.im[x] as number;
      a += p * c - q * s;
      b += p * s + q * c;
    }
    out.re[y] = a / Math.sqrt(n);
    out.im[y] = b / Math.sqrt(n);
  }
  return out;
}
const chances = (w: Wave): number[] => Array.from(w.re, (a, i) => a * a + (w.im[i] as number) ** 2);
/** STO-3G 的 1s 波函数里，单个氢原子的能量，单位是哈特里。 */
function sto3gHydrogen(): number {
  const terms = [
    [3.425250914, 0.1543289673],
    [0.6239137298, 0.5353281423],
    [0.168855404, 0.4446345422],
  ] as const;
  let norm = 0;
  let energy = 0;
  for (const [a, c] of terms) {
    for (const [b, d] of terms) {
      const w = c * d * ((4 * a * b) / Math.PI ** 2) ** 0.75;
      const overlap = (Math.PI / (a + b)) ** 1.5;
      norm += w * overlap;
      energy += w * (((3 * a * b) / (a + b)) * overlap - (2 * Math.PI) / (a + b));
    }
  }
  return energy / norm;
}

export const verification: Verification = {
  lesson: 'physics.quantum-information.phase-estimation',
  notes: {
    p1: '（1）20 位照二进制换成整数除以 2^20，在 (-2π, 0) 里逐点扫 e^{-iE}，找和 e^{2πiφ} 对得上的 E，只有一个。（2）拿找到的 E 走 4 步长的时间，去掉整圈。（3）分子的能量加上放出的能量。另一条路：由 20 位、键长 1.3886 和论文的 0.20399 细算模型的两个原子，再拿 STO-3G 的三个高斯函数算单个氢原子的能量；真的原子是 -1/2 哈特里一个。',
    p2: '8192 个随手编的实数采样（低音重），照五种办法各改一次，照定义逐项变换，比改前改后每个读数的机会。只有每隔一个变号那种不同，而且正好是编号整体挪了 4096。另在 64 个编号上换五段随机的实数采样再比一遍。',
    p3: '一圈分成 6400 格，逐点看四只表的读数说不说得通（取格子的中点，避开端点），连成段取中点、量长短。丢一只的四种情形全做：丢第一只剩两段，丢第二、第三只还是原来那一段，丢第四只宽到 2 倍。另把第二、第三只一起丢，剩 17/32 和 21/32 两段。',
    p4: '控制线两种、下面两种本征态，四个系数逐步做：备 |+>、受控的 U 做 2^(k-1) 次、照已读的位往回拨、H、测。读完一位以后，或者留着剩下的状态，或者换一份新的。全部读数的机会都列出，核对加起来是 1。另用每一位的机会直接平均、逐位相乘再算一遍。',
  },
  compute() {
    // ---------- p1 ----------
    const digits = '01001011101011100000';
    check(digits.length === 20, 'p1：二十位');
    const phi = Number.parseInt(digits, 2) / 2 ** 20;
    check(Math.abs(phi - 0.295624) < 5e-7, 'p1：题面的十进制小数');
    const found: number[] = [];
    const steps = 2 ** 20;
    for (let i = 1; i < steps; i++) {
      const e = (-TAU * i) / steps;
      if (Math.hypot(Math.cos(-e) - Math.cos(TAU * phi), Math.sin(-e) - Math.sin(TAU * phi)) < 1e-7) found.push(e);
    }
    check(found.length === 1, 'p1（1）：这一圈里只有一个能量');
    const energy = found[0] as number;
    const four = mod1((-energy * 4) / TAU);
    const model = -1.137 + 0.204;
    const real = -1.174 + 0.174;
    agree(-(TAU * phi) + 1 / 1.3886 + 0.20399, model, 'p1（3）：由论文的 20 位和键长细算', 5e-4);
    agree(2 * sto3gHydrogen(), model, 'p1（3）：单个氢原子照同一种波函数算', 5e-4);
    agree(real, 2 * -0.5, 'p1（3）：真的氢原子一个是 -1/2', 1e-12);

    // ---------- p2 ----------
    const edits: ((a: readonly number[]) => number[])[] = [
      (a) => [...a].reverse(),
      (a) => a.map((v, x) => (x % 2 === 0 ? v : -v)),
      (a) => [...a.slice(a.length / 2), ...a.slice(0, a.length / 2)],
      (a) => a.map((v) => -v),
      (a) => a.map((_, x) => a[(x - 300 + 300 * a.length) % a.length] as number),
    ];
    const chart = (a: readonly number[]): number[] => chances(transform(wave(a.length, (x) => [a[x] as number, 0]), 1));
    const tape = Array.from({ length: 8192 }, (_, x) => Math.exp(-(((x - 2500) / 900) ** 2)) * Math.cos((TAU * 210 * x) / 8192) + 0.6 * (x > 5000 ? 1 : 0) * Math.sin((TAU * 377.3 * x) / 8192) + 0.05 * Math.sin(x * x));
    const visible = (a: readonly number[]): boolean[] => {
      const p = chart(a);
      return edits.map((edit) => chart(edit(a)).some((v, y) => Math.abs(v - (p[y] as number)) > 1e-7));
    };
    const good = visible(tape);
    check(good.filter(Boolean).length === 1, 'p2：恰好一种看得出');
    const flipped = chart((edits[1] as (a: readonly number[]) => number[])(tape));
    chart(tape).forEach((v, y) => agree(flipped[(y + 4096) % 8192] as number, v, 'p2 B：编号整体挪了 4096', 1e-9));
    for (let seed = 1; seed <= 5; seed++) {
      const small = Array.from({ length: 64 }, (_, x) => mod1(Math.sin(seed * 91.7 + x * 12.9898) * 43758.5453) - 0.5);
      check(visible(small).every((v, i) => v === good[i]), 'p2：换一段采样，结论一样');
    }

    // ---------- p3 ----------
    const dials = [5 / 8, 3 / 8, 5 / 8, 2 / 8];
    const cells = 6400;
    const pieces = (kept: readonly number[]): { mid: number; width: number }[] => {
      const ok = Array.from({ length: cells }, (_, i) => kept.every((d) => ring(((i + 0.5) / cells) * 2 ** d, dials[d] as number) <= 1 / 8));
      const mids: { mid: number; width: number }[] = [];
      for (let i = 0; i < cells; i++) {
        if (!ok[i] || ok[(i + cells - 1) % cells]) continue;
        let j = i;
        while (ok[(j + 1) % cells]) j++;
        mids.push({ mid: mod1((i + j + 1) / 2 / cells), width: (j - i + 1) / cells });
      }
      return mids;
    };
    const all = pieces([0, 1, 2, 3]);
    check(all.length === 1, 'p3（1）：四只合起来只剩一段');
    const { mid: centre, width } = all[0] as { mid: number; width: number };
    agree(width, 1 / 32, 'p3（1）：误差 1/64 圈', 1e-9);
    for (let t = -1; t <= 1; t += 0.25) check(dials.every((r, d) => ring((centre + t / 64) * 2 ** d, r) <= 1 / 8 + 1e-9), 'p3（1）：正负 1/64 圈以内都说得通');
    const lost = [0, 1, 2, 3].map((gone) => pieces([0, 1, 2, 3].filter((d) => d !== gone)));
    const same = lost.map((m, i) => (m.length === 1 && Math.abs((m[0] as { width: number }).width - width) < 1e-9 ? i + 1 : 0)).filter((i) => i > 0);
    check(same.length === 2, 'p3（2）：恰好两只');
    check((lost[3] as unknown[]).length === 1, 'p3（3）：丢了第四只还是一段');
    const wider = Math.round(((lost[3] as { width: number }[])[0] as { width: number }).width / width * 1e6) / 1e6;
    const first = (lost[0] as { mid: number }[]).map((m) => m.mid).sort((a, b) => a - b);
    check(first.length === 2, 'p3：丢了第一只剩两段');
    agree(first[0] as number, 5 / 32, 'p3：冒出来的另一段', 1e-9);
    const both = pieces([0, 3]).map((m) => m.mid).sort((a, b) => a - b);
    check(both.length === 2, 'p3：中间两只一起丢，剩两段');
    agree(both[0] as number, 17 / 32, 'p3：中间两只一起丢，多出来的一段', 1e-9);

    // ---------- p4 ----------
    /** 下面两个系数是 c，走 power 步、往回拨 back 圈、H、测：给出两种读数的机会和剩下的系数。 */
    const ask = (phases: readonly number[], c: readonly (readonly [number, number])[], power: number, back: number): { p: number; left: [number, number][] }[] =>
      [1, -1].map((sign) => {
        const left = c.map(([a, b], j): [number, number] => {
          const turn = TAU * ((phases[j] as number) * power - back);
          const u = (1 + sign * Math.cos(turn)) / 2;
          const v = (sign * Math.sin(turn)) / 2;
          return [a * u - b * v, a * v + b * u];
        });
        const p = left.reduce((t, [a, b]) => t + a * a + b * b, 0);
        return { p, left: left.map(([a, b]): [number, number] => (p > 1e-15 ? [a / Math.sqrt(p), b / Math.sqrt(p)] : [0, 0])) };
      });
    const fresh: [number, number][] = [
      [Math.SQRT1_2, 0],
      [Math.SQRT1_2, 0],
    ];
    /** 键是读到的整数，末位在个位。 */
    const table = (n: number, marks: readonly [number, number], renew: boolean): number[] => {
      const phases = marks.map((m) => m / 2 ** n);
      let rows: { y: number; p: number; left: readonly (readonly [number, number])[] }[] = [{ y: 0, p: 1, left: fresh }];
      for (let k = n; k >= 1; k--) {
        rows = rows.flatMap((row) =>
          ask(phases, renew ? fresh : row.left, 2 ** (k - 1), row.y / 2 ** (n - k + 1)).map(({ p, left }, bit) => ({ y: row.y + bit * 2 ** (n - k), p: row.p * p, left })),
        );
      }
      const out = Array.from({ length: 2 ** n }, () => 0);
      for (const row of rows) out[row.y] = (out[row.y] as number) + row.p;
      agree(out.reduce((t, x) => t + x, 0), 1, 'p4：机会加起来是 1');
      return out;
    };
    const stray = (n: number, marks: readonly [number, number], renew: boolean): number => {
      const all = table(n, marks, renew);
      return 1 - (all[marks[0]] as number) - (all[marks[1]] as number);
    };
    /** 另一条路：每换一份，读到这一位的机会是两个本征态各自机会的平均，逐位相乘。 */
    const direct = (n: number, marks: readonly [number, number]): number =>
      1 -
      marks.reduce((sum, y) => {
        let chance = 1;
        for (let k = n; k >= 1; k--) {
          const want = (y % 2 ** (n - k + 1)) / 2 ** (n - k + 1);
          chance *= marks.reduce((t, m) => t + Math.cos(Math.PI * ((m / 2 ** n) * 2 ** (k - 1) - want)) ** 2, 0) / 2;
        }
        return sum + chance;
      }, 0);
    const kept = Math.round(stray(2, [1, 2], false) * 1e12) / 1e12;
    const near = stray(3, [3, 4], true);
    agree(near, direct(3, [3, 4]), 'p4（3）：两条路');
    agree(stray(2, [1, 2], true), direct(2, [1, 2]), 'p4（2）：两条路');
    agree(stray(6, [21, 42], true), 0.89, 'p4 解答：六位的 0.010101 和 0.101010', 5e-3);
    agree(stray(3, [0, 1], true), near, 'p4 解答：0.000 和 0.001 一样大');
    check(near > stray(2, [1, 2], true), 'p4（3）：挨得更近，拼错的反而多');
    check(Math.abs(stray(3, [1, 5], true)) < 1e-12 && Math.abs(direct(3, [1, 5])) < 1e-12, 'p4 解答：0.001 和 0.101 不会拼错');
    // 六位的全部各对：机会只看隔多远，隔半圈的是 0。
    const apart = Array.from({ length: 64 }, (_, d) => (d === 0 ? 0 : stray(6, [0, d], true)));
    for (let a = 0; a < 64; a++) {
      for (let b = 0; b < 64; b++) if (a !== b) check(Math.abs(direct(6, [a, b]) - (apart[(b - a + 64) % 64] as number)) < 1e-9, 'p4 解答：只看隔多远');
    }
    check(Math.abs(apart[32] as number) < 1e-12, 'p4 解答：隔半圈不会拼错');

    return {
      p1: { type: 'tuple', value: [energy, four, model, real] },
      p2: { type: 'choice', value: [good.indexOf(true) + 1] },
      p3: { type: 'tuple', value: [centre, same[0] as number, same[1] as number, wider] },
      p4: { type: 'tuple', value: [kept, stray(2, [1, 2], true), near] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
