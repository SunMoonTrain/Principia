// 独立验算 math.calculus.polar-area 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.calculus.polar-area.ts
import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, integrate, sweptArea } from './math.calculus._calc.ts';

function done(r: { value: number; converged: boolean }, what: string): number {
  if (!r.converged) throw new Error(`${what}：外推没有收敛`);
  return r.value;
}

export const verification: Verification = {
  lesson: 'math.calculus.polar-area',
  notes: {
    p1: '方位角 β 直接用 x = r sin β、y = r cos β（东、北）换成坐标，读出偏东的里数。真实方向在 52.5° 到 67.5° 之间每 0.01° 取一个，量它和画出来的点的距离，取最大。再用勾股定理（偏北是半径的一半）和余弦定理各核对一个数。',
    p2: '向径沿螺线 (θ cos θ, θ sin θ) 扫第一圈、第二圈，三角形求和外推（sweptArea）；第二圈减去第一圈，再除以第一圈。再用网格数点核对：离原点 r、极角 θ 的点，r < θ 在第一圈里，θ ≤ r < θ + 2π 在添上的一圈里。',
    p3: '每种刀数取许多组偏心距和第一刀的方向，直接积每一块的 ½r²（r 由 P 到圆周的距离解二次方程得），看轮流拿的两份是不是总相等。再对几组参数用网格数点核对。题干里的弦长式子也逐点验。',
    p4: '二分法求两曲线交点 θ = ±π/2 附近（1 = 1 − cos θ），在 (−π/2, π/2) 上单位圆扫过的面积减去心形线扫过的面积（sweptArea）；再用 2000×2000 的网格数点粗核（差小于 10⁻²）。',
  },
  compute() {
    const deg = Math.PI / 180;
    const place = (r: number, bearing: number) => [r * Math.sin(bearing * deg), r * Math.cos(bearing * deg)];
    const [ax, ay] = place(200, 60);
    let farthest = 0;
    for (let k = -750; k <= 750; k++) {
      const [bx, by] = place(200, 60 + k / 100);
      farthest = Math.max(farthest, Math.hypot(ax - bx, ay - by));
    }
    const p1 = [ax, farthest];
    const byCosines = Math.sqrt(2 * 200 ** 2 - 2 * 200 ** 2 * Math.cos(7.5 * deg));
    if (Math.abs(ax - Math.sqrt(200 ** 2 - 100 ** 2)) > 1e-9 || Math.abs(farthest - byCosines) > 1e-9) throw new Error('p1：坐标和勾股定理、余弦定理不一致');

    const spiral = (from: number, to: number) => done(sweptArea((t) => t * Math.cos(t), (t) => t * Math.sin(t), from, to), 'p2');
    const turn = 2 * Math.PI;
    const first = spiral(0, turn);
    const p2 = Math.round(((spiral(turn, 2 * turn) - first) / first) * 1e6) / 1e6;
    const M = 1500;
    let inFirst = 0;
    let inRing = 0;
    for (let i = 0; i < M; i++) {
      for (let j = 0; j < M; j++) {
        const x = 2 * turn * (-1 + (2 * (i + 0.5)) / M);
        const y = 2 * turn * (-1 + (2 * (j + 0.5)) / M);
        const r = Math.hypot(x, y);
        const t = (Math.atan2(y, x) + turn) % turn;
        if (r < t) inFirst++;
        else if (r < t + turn) inRing++;
      }
    }
    if (Math.abs(inRing / inFirst - p2) > 0.03) throw new Error(`p2：网格数点得 ${inRing / inFirst}，扫过面积得 ${p2}`);

    // p3：饼的半径取 1，圆心在原点右边 p 处，P 是原点
    const reach = (p: number, t: number) => p * Math.cos(t) + Math.sqrt(1 - (p * Math.sin(t)) ** 2);
    const share = (cuts: number, p: number, start: number) => {
      const w = Math.PI / cuts;
      let mine = 0;
      for (let k = 0; k < 2 * cuts; k += 2) mine += integrate((t) => 0.5 * reach(p, t) ** 2, start + k * w, start + (k + 1) * w);
      return mine / Math.PI;
    };
    const params: [number, number][] = [];
    for (const p of [0.2, 0.55, 0.9]) for (const s of [0.13, 0.7, 1.9, -0.4]) params.push([p, s]);
    for (const [p, s] of params) {
      const chord = reach(p, s) ** 2 + reach(p, s + Math.PI) ** 2;
      if (Math.abs(chord - 2 - 2 * p * p * Math.cos(2 * s)) > 1e-12) throw new Error('p3：题干的弦长式子不成立');
    }
    const p3 = [2, 3, 4, 5, 6].map((cuts, i) => (params.every(([p, s]) => Math.abs(share(cuts, p, s) - 0.5) < 1e-8) ? i + 1 : 0)).filter((i) => i > 0);
    for (const cuts of [2, 3, 4, 5, 6]) {
      const [p, s] = [0.9, 0.7];
      const G = 1200;
      let mine = 0;
      let all = 0;
      for (let i = 0; i < G; i++) {
        for (let j = 0; j < G; j++) {
          const x = p - 1 + (2 * (i + 0.5)) / G;
          const y = -1 + (2 * (j + 0.5)) / G;
          if (Math.hypot(x - p, y) >= 1) continue;
          all++;
          const t = (((Math.atan2(y, x) - s) % turn) + turn) % turn;
          if (Math.floor(t / (Math.PI / cuts)) % 2 === 0) mine++;
        }
      }
      if (Math.abs(mine / all - share(cuts, p, s)) > 1e-3) throw new Error(`p3：${cuts} 刀时网格数点和积分不一致`);
    }

    const a = bisect((t) => 1 - (1 - Math.cos(t)), 1, 2);
    const circle = done(sweptArea(Math.cos, Math.sin, -a, a), 'p4 圆');
    const card = (t: number) => 1 - Math.cos(t);
    const cardioid = done(sweptArea((t) => card(t) * Math.cos(t), (t) => card(t) * Math.sin(t), -a, a), 'p4 心形线');
    const p4 = circle - cardioid;
    // 粗核：数单位圆里、心形线外（r > 1 − cos θ）的网格点
    const N = 2000;
    let inside = 0;
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < N; j++) {
        const x = -1 + (2 * (i + 0.5)) / N;
        const y = -1 + (2 * (j + 0.5)) / N;
        const r = Math.hypot(x, y);
        if (r < 1 && r > 1 - x / r) inside++;
      }
    }
    const grid = (inside * 4) / (N * N);
    if (Math.abs(grid - p4) > 1e-2) throw new Error(`p4：网格数点 ${grid} 和扫过面积之差 ${p4} 相差太大`);
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
