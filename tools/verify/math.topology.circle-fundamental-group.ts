// 独立验算 math.topology.circle-fundamental-group 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.topology.circle-fundamental-group.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

type Pt = [number, number];

/** 选项序号（从 1 开始）里判为「是」的那些。 */
function trueOptions(results: boolean[]): number[] {
  return results.flatMap((t, i) => (t ? [i + 1] : []));
}

/**
 * 平面里不经过原点的点列，逐段展开方向角（相邻两点的转角取 (−π, π] 里的那一个），
 * 返回累计的圈数。相邻两点的转角远小于 π 时，这就是方向那条环路的提升的终点减起点。
 */
function unwrapTurns(pts: Pt[]): number {
  let t = 0;
  let maxStep = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    if (Math.hypot(x1, y1) < 1e-12) throw new Error('经过原点');
    const d = Math.atan2(x0 * y1 - y0 * x1, x0 * x1 + y0 * y1);
    maxStep = Math.max(maxStep, Math.abs(d));
    t += d / (2 * Math.PI);
  }
  if (maxStep > 0.5) throw new Error(`相邻两点转角 ${maxStep} 太大，展开不可靠`);
  return t;
}

/** 环路 γ:[0,1]→ℝ²∖{0}（或圆周上的点），取 n+1 个点算绕原点的圈数，四舍五入前先核接近整数。 */
function winding(g: (s: number) => Pt, n = 200_000): number {
  const pts: Pt[] = [];
  for (let i = 0; i <= n; i++) pts.push(g(i / n));
  const [a, b] = [pts[0], pts[n]];
  if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-9) throw new Error('不是环路');
  const w = unwrapTurns(pts);
  if (Math.abs(w - Math.round(w)) > 1e-6) throw new Error(`圈数 ${w} 不接近整数`);
  return Math.round(w);
}

/** 正方形 [1,3]² 的边，从左下角出发逆时针匀速走一圈（周长 8，每边 2）。 */
function squareLoop(s: number): Pt {
  const u = (s * 8) % 8;
  if (u <= 2) return [1 + u, 1];
  if (u <= 4) return [3, 1 + (u - 2)];
  if (u <= 6) return [3 - (u - 4), 3];
  return [1, 3 - (u - 6)];
}

/** 简单的可复现伪随机数（线性同余），给 p3 造走不准的钟。 */
function makeRng(seed: number) {
  let x = seed >>> 0;
  return () => {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return x / 2 ** 32;
  };
}

/**
 * p3 的一只钟：时针、分针「累计转过的圈数」（顺时针为正）在 [0,1]（代表 0 点到 12 点）上的连续函数，
 * 两头分别是 0→1、0→12。在线性的走法上叠加两头为 0 的随机扰动（若干个 sin(kπt) 的和），
 * 扰动可以大到让指针倒着走。返回 N+1 个格点上的两针读数。
 */
function randomClock(rng: () => number, amp: number, N: number): { h: number[]; m: number[] } {
  const terms = (K: number) =>
    Array.from({ length: K }, (_, j) => ({ k: j + 1, c: (rng() * 2 - 1) * amp / (j + 1) }));
  const th = terms(8);
  const tm = terms(8);
  const h: number[] = [];
  const m: number[] = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    let a = t;
    let b = 12 * t;
    for (const { k, c } of th) a += c * Math.sin(k * Math.PI * t);
    for (const { k, c } of tm) b += c * Math.sin(k * Math.PI * t);
    h.push(a);
    m.push(b);
  }
  return { h, m };
}

/**
 * 两针重合的次数：重合就是两针累计圈数之差 d 是整数。
 * 在格点上数 d 穿过（或碰到）每个整数 k 的次数：相邻格点 d−k 异号，或某个格点正好 d=k（连续停在 k 上的一串格点只算一次）。
 * 0 点那次（t=0，d=0）算，12 点那次（最后一个格点）不算。
 */
function countMeetings(h: number[], m: number[]): number {
  const d = m.map((v, i) => v - h[i]);
  const N = d.length - 1;
  let count = 0;
  const lo = Math.floor(Math.min(...d)) - 1;
  const hi = Math.ceil(Math.max(...d)) + 1;
  for (let k = lo; k <= hi; k++) {
    let onK = false;
    for (let i = 0; i < N; i++) {
      // 只看 [t_i, t_{i+1}) 里的重合，最后的 t_N 不算
      const a = d[i] - k;
      const b = d[i + 1] - k;
      if (Math.abs(a) < 1e-12) {
        if (!onK) count++;
        onK = true;
        continue;
      }
      onK = false;
      if (a * b < 0) count++;
    }
  }
  return count;
}

export const verification: Verification = {
  lesson: 'math.topology.circle-fundamental-group',
  notes: {
    p1:
      '不认「f 本身就是提升」：按题面的式子在 [0,1] 上取 2×10⁵ 个点，逐段展开方向角（相邻两点转角取 (−π,π] 里的，' +
      '最大一步远小于 π），累计圈数，核接近整数后取整。常见错答：只看 f 的最大值附近（2 sin πs 先往前）或把 −3 记成 3。',
    p2:
      '五条环路各按式子取 2×10⁵ 个点逐段展开、累计绕原点的圈数：A 乘积 ω₂·ω̄₁（照乘积的定义按 2s、2s−1 分两半写出，不用「绕数相加」）、' +
      'C 半径在 [1,3] 里变的径向、D 反着走的单位圆、' +
      'B 第一象限里的正方形边（分段匀速）、E 横坐标 ≥ 1 的 8 字形；另核 B、E 的点都在右半平面或第一象限（方向落在不含 (−1,0) 的开弧里）。',
    p3:
      '把 0 点到 12 点记成 t∈[0,1]，两针累计圈数（顺时针为正）分别从 0 到 1、从 0 到 12；重合 ⇔ 差 d=m−h 是整数。' +
      '造 2000 只走不准的钟：在匀速走法上叠加两头为 0 的随机扰动（8 个 sin(kπt) 项，幅度 0、0.05、0.5、3 圈，大的会让指针倒走），' +
      '每只取 2×10⁴ 个格点，数 d 穿过或碰到各整数的次数（0 点算、12 点不算），取最小值；匀速的钟（扰动幅度 0）也在里面，正好取到这个最小值。' +
      '再核：每只钟的次数都不少于 [0,11) 里的整数个数（介值定理给的下界），说明「至少」的数是下界、又取得到。' +
      '常见错答 12（把 12 点也算上，或以为分针 12 圈就重合 12 次）、10（0 点不算）。',
    p4:
      '不先换成 (−x, y)：直接在单位圆上取 2×10⁵ 个点，算 v = (−sin x, sin y) 的方向逐段展开、累计圈数，并核 |v| 在圆上处处大于 0.1。' +
      '另把单位圆换成半径 0.5、2 的圆各算一次（半径 2 时 sin x、sin y 在 [−2,2] 里仍只在 0 处为零，结果应不变；不作答案用）。常见错答 1（以为梯度方向跟着逆时针转）。',
  },
  compute() {
    // ---------------- p1 ----------------
    const f1 = (s: number) => 2 * Math.sin(Math.PI * s) - 3 * s;
    const p1 = winding((s) => [Math.cos(2 * Math.PI * f1(s)), Math.sin(2 * Math.PI * f1(s))]);

    // ---------------- p2 ----------------
    // A：乘积 ω₂·ω̄₁，前一半 ω₂(2s) = p(4s)，后一半 ω̄₁(2s−1) = ω₁(1−(2s−1)) = p(2−2s)
    const pt = (u: number): Pt => [Math.cos(2 * Math.PI * u), Math.sin(2 * Math.PI * u)];
    const opts: ((s: number) => Pt)[] = [
      (s) => (s <= 0.5 ? pt(4 * s) : pt(2 - 2 * s)),
      squareLoop,
      (s) => {
        const r = 2 + Math.cos(6 * Math.PI * s);
        return [r * Math.cos(2 * Math.PI * s), r * Math.sin(2 * Math.PI * s)];
      },
      (s) => [Math.cos(2 * Math.PI * s), -Math.sin(2 * Math.PI * s)],
      (s) => [2 + Math.cos(2 * Math.PI * s), Math.sin(4 * Math.PI * s)],
    ];
    const w2 = opts.map((g) => winding(g));
    // B、E 的点落在右半平面（B 还在第一象限）
    for (let i = 0; i <= 1000; i++) {
      const s = i / 1000;
      const b = squareLoop(s);
      const e = opts[4](s);
      if (!(b[0] > 0 && b[1] > 0) || !(e[0] > 0)) throw new Error('p2：B 或 E 不在预期的半平面里');
    }
    if (w2.join(',') !== '1,0,1,-1,0') throw new Error(`p2：各项绕数 ${w2.join(',')} 和逐项手算的 1,0,1,−1,0 不一致`);
    const p2 = trueOptions(w2.map((w) => w === 0));

    // ---------------- p3 ----------------
    const rng = makeRng(20261221);
    const N3 = 20_000;
    let p3 = Infinity;
    let uniformCount = NaN;
    for (const amp of [0, 0.05, 0.5, 3]) {
      for (let r = 0; r < (amp === 0 ? 1 : 666); r++) {
        const { h, m } = randomClock(rng, amp, N3);
        if (Math.abs(h[N3] - 1) > 1e-9 || Math.abs(m[N3] - 12) > 1e-9 || h[0] !== 0 || m[0] !== 0)
          throw new Error('p3：钟的两头不对');
        const c = countMeetings(h, m);
        if (c < 11) throw new Error(`p3：有一只钟只重合 ${c} 次，少于介值定理给的下界`);
        if (amp === 0) uniformCount = c;
        p3 = Math.min(p3, c);
      }
    }
    if (uniformCount !== p3) throw new Error('p3：最小值不是匀速的钟取到的');

    // ---------------- p4 ----------------
    const v = (x: number, y: number): Pt => [-Math.sin(x), Math.sin(y)];
    const onCircle = (R: number) => (s: number): Pt => {
      const x = R * Math.cos(2 * Math.PI * s);
      const y = R * Math.sin(2 * Math.PI * s);
      const w = v(x, y);
      if (Math.hypot(w[0], w[1]) < 0.1) throw new Error('p4：梯度在圆上太小');
      return w;
    };
    const p4 = winding(onCircle(1));
    if (winding(onCircle(0.5)) !== p4 || winding(onCircle(2)) !== p4) throw new Error('p4：换半径结果变了');
    if (p4 === 1) throw new Error('p4：和常见错答 1 撞了');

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
