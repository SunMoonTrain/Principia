// 独立验算 math.complex-analysis.liouville 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.liouville.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { ccos, cexp, circle, Complex, cx, I, maxModulusOnPath, polyRoots } from './math.complex-analysis._complex.ts';

export const verification: Verification = {
  lesson: 'math.complex-analysis.liouville',
  notes: {
    p1: '办法一：在圆周 |z| = 1、3、7 上数值求 |e^z| 的最大值，核对等于 e^r；再在 0 < r ≤ 1000 上用三分法求 100·lg r − r·lg e 的最大值，取整数部分加 1 得位数。办法二：用大整数算 100^100/e^100（e 用级数算到 60 位有理数），数它整数部分的位数。另算出 100! 有 158 位，确实不少于它。',
    p2: '办法一：四条直线上 |t| ≤ 3 各取 12001 个点，直接算 |f|，看是不是都不超过 1 + 10⁻⁹。办法二：不取点，把方向和系数的辐角都记成 π/4 的整数倍，由 z^n 的辐角 nk（模 8）判：e^{cz^n} 要 Re(cz^n) ≤ 0，cos(z^n) 要 z^n 是实数。两种办法都核对五个函数在两条轴上过关（题面说都骗到过章），再各自挑出四条直线都过关的，两者要相同。另在 |z| = 2 的圆周上核对五个函数的最大模都超过 1（和无界一致）。',
    p3: '办法一：把 2^58 + 1 彻底分解（质因数除 5 以外都是 116k + 1 的样子，因为 2 的阶是 116；逐个试除），列出全部因数对，挑两个都是九位数的，恰好一对。办法二：数值求 z⁴ + 4 的四个根，共轭的配成一对，代 z = 2^15，两个二次因式各除以 2。',
    p4: '由条件定出 f = az²：f(1) = 1 给 a = 1，核对 |z²| ≤ 2|z|² 在模从 10⁻⁶ 到 6×10³ 的 200 个点上成立；再看 z² + εz^k（k = 0、1、3、4，ε = 10⁻³）都在某个点违反 |f| ≤ 2|z|²（k < 2 在原点附近，k > 2 在远处），所以别的低次项加不进来；最后算 f(2i)。',
  },
  compute() {
    // ---- p1 ----
    for (const r of [1, 3, 7]) if (Math.abs(maxModulusOnPath(cexp, circle(0, r)).value / Math.exp(r) - 1) > 1e-9) throw new Error('p1：|e^z| 在圆周上的最大值不是 e^r');
    const h1 = (r: number) => 100 * Math.log10(r) - r * Math.LOG10E;
    let lo = 1e-3;
    let hi = 1000;
    for (let k = 0; k < 200; k++) {
      const m1 = lo + (hi - lo) / 3;
      const m2 = hi - (hi - lo) / 3;
      if (h1(m1) < h1(m2)) lo = m1;
      else hi = m2;
    }
    const digitsA = Math.floor(h1((lo + hi) / 2)) + 1;
    const scale = 10n ** 60n;
    let eBig = 0n;
    for (let k = 0n, t = scale; t > 0n; k++, t /= k) eBig += t;
    // 100^100 / (eBig/scale)^100
    const digitsB = ((100n ** 100n * scale ** 100n) / eBig ** 100n).toString().length;
    let fact = 1n;
    for (let k = 2n; k <= 100n; k++) fact *= k;
    if (digitsA !== digitsB || fact.toString().length < digitsA) throw new Error(`p1：位数 ${digitsA}、${digitsB}`);

    // ---- p2 ----
    const fs: ((z: Complex) => Complex)[] = [
      (z) => cexp(powC(z, 4).neg()),
      (z) => cexp(powC(z, 4).mul(I)),
      (z) => ccos(powC(z, 2)),
      (z) => cexp(powC(z, 2).mul(I)),
      (z) => cexp(powC(z, 8).neg()),
    ];
    const ts = Array.from({ length: 12001 }, (_, k) => -3 + k / 2000);
    // 方向 k 指 z = te^{ikπ/4}，t 取正负：k = 0 实轴，2 虚轴，1、3 两条对角线
    const pass = (f: (z: Complex) => Complex, k: number) => {
      const dir = [cx(1), cx(Math.SQRT1_2, Math.SQRT1_2), I, cx(-Math.SQRT1_2, Math.SQRT1_2)][k];
      return ts.every((t) => f(dir.scale(t)).abs() <= 1 + 1e-9);
    };
    if (!fs.every((f) => pass(f, 0) && pass(f, 2))) throw new Error('p2：有函数在两条轴上就没过关，和题面不符');
    const p2 = fs.map((f, i) => (pass(f, 1) && pass(f, 3) ? i + 1 : 0)).filter((i) => i > 0);
    // 办法二：arg 是系数 c 的辐角（单位 π/4），cos 没有系数。一条直线是 k 和 k + 4 两个方向
    const forms = [{ n: 4, arg: 4 }, { n: 4, arg: 2 }, { n: 2, arg: null }, { n: 2, arg: 2 }, { n: 8, arg: 4 }];
    const byArg = ({ n, arg }: { n: number; arg: number | null }, k: number) =>
      [k, k + 4].every((d) => (arg === null ? (n * d) % 4 === 0 : [2, 3, 4, 5, 6].includes((n * d + arg) % 8)));
    if (!forms.every((g) => byArg(g, 0) && byArg(g, 2))) throw new Error('p2：按辐角算，有函数在两条轴上没过关');
    const p2b = forms.map((g, i) => (byArg(g, 1) && byArg(g, 3) ? i + 1 : 0)).filter((i) => i > 0);
    if (p2.join() !== p2b.join()) throw new Error(`p2：两种办法不一致 ${p2} ${p2b}`);
    if (!fs.every((f) => maxModulusOnPath(f, circle(0, 2), 4000).value > 1.01)) throw new Error('p2：有函数在 |z| = 2 上没有超过 1');

    // ---- p3 ----
    const N = 2n ** 58n + 1n;
    const primes: bigint[] = [];
    let rest = N;
    const strip = (q: bigint) => {
      while (rest % q === 0n) {
        primes.push(q);
        rest /= q;
      }
    };
    strip(5n);
    for (let q = 117n; q * q <= rest; q += 116n) strip(q);
    if (rest > 1n) primes.push(rest);
    const divisors = new Set<bigint>([1n]);
    for (const q of primes) for (const d of [...divisors]) divisors.add(d * q);
    const nine = (x: bigint) => x.toString().length === 9;
    const pairs = [...divisors].filter((d) => d <= N / d && nine(d) && nine(N / d));
    if (pairs.length !== 1) throw new Error(`p3：两个九位数的拆法有 ${pairs.length} 种`);
    const p3 = [Number(pairs[0]), Number(N / pairs[0])];
    const upper = polyRoots([1, 0, 0, 0, 4]).filter((z) => z.im > 0);
    const byRoots = upper.map((z) => Math.round((2 ** 30 - 2 * z.re * 2 ** 15 + z.abs() ** 2) / 2)).sort((x, y) => x - y);
    if (byRoots.join() !== p3.join()) throw new Error(`p3：两种办法不一致 ${byRoots} ${p3}`);

    const a = 1; // f(1) = a·1² = 1
    const f4 = (z: Complex) => z.mul(z).scale(a);
    const pts = Array.from({ length: 200 }, (_, k) => Complex.fromPolar(1e-6 * 1.12 ** k, 0.7 * k)); // 模从 10⁻⁶ 到约 6×10³
    if (!pts.every((z) => f4(z).abs() <= 2 * z.abs() ** 2 + 1e-15)) throw new Error('p4：z² 不满足条件');
    for (const k of [0, 1, 3, 4]) {
      const g = (z: Complex) => f4(z).add(powC(z, k).scale(1e-3));
      if (pts.every((z) => g(z).abs() <= 2 * z.abs() ** 2)) throw new Error(`p4：加上 z^${k} 也满足条件`);
    }
    const p4 = f4(cx(0, 2));
    if (Math.abs(p4.im) > 1e-14) throw new Error('p4 应是实数');
    return {
      p1: { type: 'number', value: digitsA },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'set', value: p3 },
      p4: { type: 'number', value: p4.re },
    };
  },
};

function powC(z: Complex, n: number): Complex {
  let s = cx(1);
  for (let k = 0; k < n; k++) s = s.mul(z);
  return s;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
