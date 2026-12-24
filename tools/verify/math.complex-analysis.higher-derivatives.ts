// 独立验算 math.complex-analysis.higher-derivatives 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.higher-derivatives.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cexp, circle, circleIntegral, Complex, complexDifferentiableAt, contourIntegral, csin, cx, derivativeC } from './math.complex-analysis._complex.ts';

const twoPiI = cx(0, 2 * Math.PI);

function onCircle(g: (z: Complex) => Complex, c: number, r: number): Complex {
  const a = contourIntegral(g, circle(c, r)).value;
  const b = circleIntegral(g, c, r);
  if (!a.isClose(b, 1e-8)) throw new Error('两种算法的复积分不一致');
  return a;
}

export const verification: Verification = {
  lesson: 'math.complex-analysis.higher-derivatives',
  notes: {
    p1: '两种办法：m 从 1 试到 30，按定义求 ∮ f(z)/z¹¹ dz、∮ f(z)/z¹³ dz（折线和外推，圆周梯形公式核对），除以 2πi，挑出等于 3、1 的；把 36 种搭配逐一列出，数点数之和是 10、12 的。两种办法都只剩一个 m，而且相同。补上这一面以后，再和普通骰子比 11 种和的办法数。',
    p2: '每个函数在 0、1 和 6 个一般点上，用 12 个方向的差商看是否复可导（complexDifferentiableAt），处处可导的算整函数。',
    p3: '按定义积，再除以 2πi，被积函数 e^z/(z²(z − 1))。',
    p4: '在半径 0.1、0.05 的小圆上用柯西积分算二阶导数（derivativeC，圆上不碰到 0 这一点），不用 sin z/z 的级数。',
  },
  compute() {
    const dieA = [1, 2, 2, 3, 3, 4];
    const clear = [1, 3, 4, 5, 6];
    const pw = (z: Complex, n: number): Complex => (n === 0 ? cx(1) : z.mul(pw(z, n - 1)));
    const gen = (faces: number[], z: Complex) => faces.reduce((s, n) => s.add(pw(z, n)), cx(0));
    const coef = (m: number, power: number) => onCircle((z) => gen(dieA, z).mul(gen([...clear, m], z)).div(pw(z, power)), 0, 1).div(twoPiI);
    const ways = (a: number[], b: number[], s: number) => a.flatMap((x) => b.map((y) => x + y)).filter((t) => t === s).length;
    const ms = Array.from({ length: 30 }, (_, i) => i + 1);
    const byIntegral = ms.filter((m) => coef(m, 11).isClose(cx(3), 1e-6) && coef(m, 13).isClose(cx(1), 1e-6));
    const byCount = ms.filter((m) => ways(dieA, [...clear, m], 10) === 3 && ways(dieA, [...clear, m], 12) === 1);
    if (byIntegral.length !== 1 || byCount.join() !== byIntegral.join()) throw new Error(`p1：两种办法不一致或不唯一（${byIntegral}；${byCount}）`);
    const p1 = byIntegral[0];
    const plain = [1, 2, 3, 4, 5, 6];
    for (let s = 2; s <= 12; s++) if (ways(dieA, [...clear, p1], s) !== ways(plain, plain, s)) throw new Error('p1：和普通骰子的办法数不同');
    const fs: ((z: Complex) => Complex)[] = [
      (z) => (z.abs() === 0 ? cx(1) : cexp(z).sub(1).div(z)),
      (z) => z.conj(),
      (z) => (z.abs() === 0 ? cx(0) : cx(1).div(z)),
      (z) => (z.sub(1).abs() === 0 ? cx(2) : z.mul(z).sub(1).div(z.sub(1))),
    ];
    const pts = [cx(0), cx(1), cx(0.4, -0.7), cx(-1.3, 0.2), cx(2.1, 1.5), cx(0, 3), cx(-0.9, -2.2), cx(3.3, 0)];
    const p2 = fs.map((f, i) => (pts.every((p) => complexDifferentiableAt(f, p).differentiable) ? i + 1 : 0)).filter((i) => i > 0);
    const p3 = onCircle((z) => cexp(z).div(z.mul(z).mul(z.sub(1))), 0, 2).div(twoPiI);
    const sinc = (z: Complex) => (z.abs() === 0 ? cx(1) : csin(z).div(z));
    const p4 = derivativeC(sinc, 0, 2);
    if (Math.abs(p3.im) > 1e-10 || Math.abs(p4.im) > 1e-10) throw new Error('p3、p4 的结果应是实数');
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3.re },
      p4: { type: 'number', value: p4.re },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
