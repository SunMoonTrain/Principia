// 独立验算 math.complex-analysis.conformal-maps 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.complex-analysis.conformal-maps.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { angleBetween, cexp, circleThrough, Complex, csin, cx, extrapolate, I, imageDirection, imageTangent, integrate } from './math.complex-analysis._complex.ts';

const cube = (z: Complex) => z.mul(z).mul(z);

export const verification: Verification = {
  lesson: 'math.complex-analysis.conformal-maps',
  notes: {
    p1: '沿方向 d 的像曲线在 z0 处的切向（imageTangent，差商外推）除以 d：看三个方向给出同一个复数，取它的模和辐角，不用 f′ = 3z²。',
    p2: 'B、C、D 各造一个共形映射的实例（e^z 的面积倍数差 100 倍以上；直线 Re z = 1 在 z³ 下的像在 −8 处重合；z² 把第一象限的横竖线映成不共线的点），造得出就不能断定是假的；A、E 在 5 个共形映射、每个 40 个格点上量横竖线在同一格点处的像的夹角和转向，从不违反。',
    p3: '一是在地图上从离北极 7 厘米处按试的航向一小步一小步走一圈（步长趋于 0 外推），二分航向到终点离北极 2 厘米；二是设三种比例尺，由球极投影的半径定出两处的纬度，在球面上用 2π = tan α ∫dφ/cos φ 求航向。都不用等角螺线的公式。全部一致才取。',
    p4: '两条射线的像在 f(1) 处出发的方向用 imageDirection（f′(1) = 0，差商的方向仍有极限），取夹角的绝对值。',
  },
  compute() {
    const z0 = cx(1, 1);
    const ratios = [cx(1), I, Complex.fromPolar(1, 2.2)].map((d) => imageTangent(cube, z0, d).value.div(d));
    if (!ratios.every((q) => q.isClose(ratios[0], 1e-8))) throw new Error('p1：各方向的切向之比不一致');
    const p1 = [ratios[0].abs(), ratios[0].arg()];

    // p2：能造出实例的选项不算把柄。A、E 在一批共形映射的许多点上量：横竖线的像的夹角、转向从不违反
    const square = (z: Complex) => z.mul(z);
    const samples: ((z: Complex) => Complex)[] = [cexp, square, cube, csin, (z) => cx(1).div(z)];
    let rightAngle = true;
    let sameTurn = true;
    for (const f of samples) {
      for (let k = 0; k < 40; k++) {
        const z = cx(0.3 + 0.025 * k, 0.2 + ((k * 7) % 40) * 0.03);
        const a = angleBetween(imageDirection(f, z, 1).value, imageDirection(f, z, I).value);
        if (Math.abs(Math.abs(a) - Math.PI / 2) > 1e-6) rightAngle = false;
        if (a < 0) sameTurn = false;
      }
    }
    const areaRatio = (imageTangent(cexp, 3, 1).value.abs() / imageTangent(cexp, 0, 1).value.abs()) ** 2;
    const crosses = cube(cx(1, Math.sqrt(3))).isClose(cube(cx(1, -Math.sqrt(3))), 1e-12);
    // D：z² 在第一象限，横线、竖线上取三点，像都不共线
    let allBent = true;
    for (let k = 1; k <= 20; k++) {
      const c = 0.1 * k;
      for (const line of [(t: number) => cx(t, c), (t: number) => cx(c, t)]) {
        if (circleThrough(square(line(1)), square(line(1.5)), square(line(2))) === null) allBent = false;
      }
    }
    const possible = [!rightAngle, areaRatio > 100, crosses, allBent, !sameTurn];
    const p2 = possible.map((ok, i) => (ok ? 0 : i + 1)).filter((i) => i > 0);

    // p3：离北极 7 厘米处出发，绕一圈后离北极 2 厘米，求航向。
    // 一是在地图上按试的航向一小步一小步走一圈，每一步的方向和「朝原点」成 alpha，二分到终点恰好离原点 2 厘米；
    const endsAt = (alpha: number) => {
      const walk = (n: number) => {
        let z = cx(7);
        const dth = (2 * Math.PI) / n;
        // 一步转过 dth：在由原点、起点、终点组成的三角形里用正弦定理
        const q = Math.sin(alpha) / Math.sin(alpha + dth);
        for (let k = 0; k < n; k++) z = z.mul(Complex.fromPolar(q, dth));
        return z.abs();
      };
      const r = extrapolate((h) => walk(Math.round(1 / h)), 1 / 64, 8);
      if (!r.converged) throw new Error('p3：外推没有收敛');
      return r.value;
    };
    // 航向越偏离正北，绕一圈缩得越少
    let lo = (45 * Math.PI) / 180;
    let hi = (89 * Math.PI) / 180;
    for (let k = 0; k < 50; k++) {
      const mid = (lo + hi) / 2;
      if (endsAt(mid) < 2) lo = mid;
      else hi = mid;
    }
    const p3 = (lo * 180) / Math.PI;
    // 二是回到球面：随便设一个比例尺（赤道半径在图上是 scale 厘米），由球极投影的半径 scale·tan(余纬/2) 定出两处的纬度，
    // 再用 2π = tan α ∫dφ / cos φ 求 α。换几个比例尺，结果都该一样
    for (const scale of [8, 20, 300]) {
      const lat = (r: number) => Math.PI / 2 - 2 * Math.atan(r / scale);
      const p3Sphere = (Math.atan((2 * Math.PI) / integrate((t) => 1 / Math.cos(t), lat(7), lat(2))) * 180) / Math.PI;
      if (Math.abs(p3 - p3Sphere) > 1e-6) throw new Error(`p3：两种办法不一致 ${p3} ${p3Sphere}`);
    }

    const f4 = (z: Complex) => z.mul(z).sub(z.scale(2));
    const a4 = Math.abs(angleBetween(imageDirection(f4, 1, 1).value, imageDirection(f4, 1, I).value));
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: a4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
