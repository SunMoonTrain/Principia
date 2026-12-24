// 独立验算 math.vector-calculus.legendre-transform 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.vector-calculus.legendre-transform.ts
// p1 求全部折痕在 x = 6 处的最高点，另按折纸的几何直接找曲线上的点；p2 按产量的范围判断有没有说得通的账，另看两次多赚的钱。
// p3、p4 不解 f'(x) = p：用 f*(p) = max_x (px − f(x)) 这个刻画，在 x 的范围里用黄金分割法求最大值；再核对最大值点处 f' = p。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { argMin, derivative } from './math.vector-calculus._vc.ts';

/** f*(p) = max_x (px − f(x))，x 在 [a, b] 里；并核对最大值点不在区间端点、那里 f' = p。 */
function legendre(f: (x: number) => number, p: number, a: number, b: number): number {
  const x = argMin((s) => -(p * s - f(s)), a, b);
  if (Math.abs(x - a) < 1e-6 || Math.abs(x - b) < 1e-6) throw new Error('最大值点在区间端点上');
  if (Math.abs(derivative(f, x) - p) > 1e-5) throw new Error("最大值点处 f' ≠ p");
  return p * x - f(x);
}

/** 两种办法的结果要对得上。 */
function agree(name: string, a: number, b: number, tol = 1e-6): number {
  if (Math.abs(a - b) > tol) throw new Error(`${name}：两种办法不一致，${a} 和 ${b}`);
  return a;
}

export const verification: Verification = {
  lesson: 'math.vector-calculus.legendre-transform',
  notes: {
    p1: '曲线在每条切线的上方，求 6p − p² 对 p 的最大值；另由折纸：先核对 (t, −1) 折到 (0, 1) 的折痕就是 y = px − p²，再求相邻两道折痕的交点，找出横坐标是 6 的那个切点。',
    p2: '设单价 3 元时产量是 x，扫描 x，看「照旧做 x 个」在 2 元、4 元时会不会不低于表上的最大利润；另比较两次多赚的钱。',
    p3: '在 (0, 100] 上求 8x − x⁴/4 的最大值。',
    p4: '在 (0, 100] 上求 −x/2 + ln x 的最大值。',
  },
  compute() {
    // p1
    const best = argMin((p) => -(6 * p - p * p), -100, 100);
    // 折痕是 (t, −1) 和 (0, 1) 的垂直平分线：过中点 (t/2, 0)，斜率 t/2
    const crease = (t: number) => (x: number): number => (t / 2) * (x - t / 2);
    for (const t of [-3, 1, 4]) for (const x of [-2, 0, 5]) {
      const y = crease(t)(x);
      agree('p1 折痕', Math.hypot(x, y - 1), Math.hypot(x - t, y + 1));
      agree('p1 方程', y, (t / 2) * x - (t / 2) ** 2);
    }
    const meet = (t: number, e = 1e-4): number => {
      const [a, b] = [crease(t - e), crease(t + e)];
      return (b(0) - a(0)) / (a(1) - a(0) - (b(1) - b(0)));
    };
    let lo = 0;
    let hi = 50;
    for (let i = 0; i < 100; i++) {
      const m = (lo + hi) / 2;
      if (meet(m) < 6) lo = m;
      else hi = m;
    }
    const p1 = agree('p1', 6 * best - best * best, crease((lo + hi) / 2)(6), 1e-4);

    // p2
    const tables = [[100, 160, 230], [100, 260, 400], [100, 240, 400], [100, 220, 340]];
    const p2 = tables.flatMap(([a, b, c], i) => {
      // 3 元时做 x 个最赚；2 元、4 元时照旧做 x 个，利润 b − x、b + x 必须都低于表上的最大利润
      let possible = false;
      for (let x = 0.25; x < 1000; x += 0.25) if (b - x < a - 1e-9 && b + x < c - 1e-9) possible = true;
      const growing = c - b > b - a;
      if (possible !== growing) throw new Error('p2：两种办法不一致');
      return possible ? [] : [i + 1];
    });
    const p3 = legendre((x) => x ** 4 / 4, 8, 1e-9, 100);
    const p4 = legendre((x) => -Math.log(x), -0.5, 1e-9, 100);
    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
