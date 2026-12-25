// 独立验算 physics.condensed-matter.meissner-effect 的 p1–p4（简单题、中等题）。
// 不套讲解的公式，各题另走一条路：
// p1 两根平行圆柱（直径 3 mm、缝 1.5 mm）放在横磁场里，用一串像偶极子求圆柱外面的磁场，先核对圆柱表面的法向分量，再逐条读数；
// p2 把电流当成贴着表面的一圈细直导线，逐根加出表面外侧的磁场；截面是 100 倍时，对电流二分，直到和 1 mm、150 A 时一样；
// p3 先由密度、摩尔质量核两行的摩尔体积，把差得远的换掉；再由「省下的能量等于磁场的能量」写出两相自由能之差，对温度做数值二阶差分得热容之差，临界磁场曲线换三种弯法都试；
// p4 两条路：让球从静止慢慢转起来，逐步积分感应电场；解长圆柱里电流和磁场的方程，读轴上的磁场。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.meissner-effect.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type P = [number, number];
const mu0 = 4 * Math.PI * 1e-7;

/** 两根半径 1 的圆柱，轴在 (±d, 0)。沿 y 的单位外磁场、里面磁场为 0 时，圆柱在 p 处多出来的磁场（一串像偶极子）。 */
function response(d: number, p: P): P {
  let bx = 0;
  let by = 0;
  for (const side of [-1, 1]) {
    // 像偶极子的位置从自己的轴往对面那根量
    let s = 0;
    let m = -1;
    for (let k = 0; k < 60; k++) {
      const x = p[0] - side * (d - s);
      const y = p[1];
      const r2 = x * x + y * y;
      bx += (m * 2 * x * y) / (r2 * r2);
      by += (m * (y * y - x * x)) / (r2 * r2);
      const far = 2 * d - s; // 这个偶极子到对面那根的轴
      s = 1 / far;
      m /= far * far;
    }
  }
  return [bx, by];
}

/** 外磁场 ext、圆柱里面磁场 inside（都沿 y）时 p 处的磁场大小。 */
function reading(d: number, p: P, ext: number, inside: number): number {
  const [x, y] = response(d, p);
  return Math.hypot((ext - inside) * x, ext + (ext - inside) * y);
}

export const verification: Verification = {
  lesson: 'physics.condensed-matter.meissner-effect',
  notes: {
    p1: '直径 3 mm、缝 1.5 mm：冻住时缝中间前后都是 1；赶走时变成 2.08 倍；缝宽到 6 mm 只剩 1.23 倍；冻住以后撤掉外磁场，缝中间是原来的 1.08 倍、方向相反，不是 0；圆柱正前方的读数降到接近 0。又试了缝 0.5 mm、3 mm、12 mm，各条真假不变。',
    p2: '直径 1 mm、150 A 时表面磁场 600 高斯；截面是 100 倍的线，到同样的磁场是 1500 A。以为电流和截面积成正比会填 15000，判错。',
    p3: '铊的摩尔体积 17.1，和表上的 16.9 差百分之一二；锡是 16.3，表上写 8.37。改对以后是 2.630。照原表的数代，铊得 1.432，和表上的 1.44 只差舍入，锡得 1.350，和表上的 2.29 不合。填 2.63 判对；2.29、2.4、1.35、拿 2.29 按摩尔体积的比例改（4.46）、漏乘温度、漏换成卡、铊的 1.43 判错。',
    p4: '两条路都得 5.72 nT。填 5.7 判对；漏了 2（2.9）、用转速 80 当角速度（0.91）、按 2e 配单个电子的质量（2.9）、当成质量 2m 电荷 e（11）都判错。',
  },
  compute() {
    // ---------- p1 ----------
    const facts = (gap: number): boolean[] => {
      const d = 1 + gap / 2; // 以半径为单位
      // 核对：赶走时圆柱表面没有法向分量
      for (let i = 0; i < 24; i++) {
        const t = (2 * Math.PI * (i + 0.3)) / 24;
        const [x, y] = response(d, [d + Math.cos(t), Math.sin(t)]);
        check(Math.abs(x * Math.cos(t) + (1 + y) * Math.sin(t)) < 1e-6, 'p1：表面法向分量是 0');
      }
      const mid: P = [0, 0];
      const before = 1;
      const A = Math.abs(reading(d, mid, 1, 1) - before) < 1e-12;
      const expelled = reading(d, mid, 1, 0);
      const B = expelled < before;
      const wider = reading(d + 1.5, mid, 1, 0);
      const C = Math.abs(wider - 1) > Math.abs(expelled - 1);
      // 冻住以后撤掉外磁场：里面仍是 1，外面是 0。用叠加核对：它等于「处处是 1」减去「赶走」的样子
      const left = reading(d, mid, 0, 1);
      check(Math.abs(left - Math.abs(1 - expelled)) < 1e-9, 'p1：撤掉外磁场以后的读数，叠加也得同一个');
      const D = left < 0.05;
      const E = reading(d, [d, 1.0001], 1, 0) < before;
      return [A, B, C, D, E];
    };
    const p1 = facts(1);
    for (const gap of [1 / 3, 2, 8]) check(facts(gap).join() === p1.join(), 'p1：换缝宽，真假不变');
    check(Math.abs(reading(1.5, [0, 0], 1, 0) - 2.08) < 0.01, 'p1：缝正中间是 2.08 倍');
    check(Math.abs(reading(1.5, [0, 0], 0, 1) - 1.08) < 0.01, 'p1：冻住再撤掉外磁场，缝正中间还有 1.08 倍');

    // ---------- p2 ----------
    const surface = (I: number, D: number): number => {
      const r = D / 2;
      const n = 20000;
      const at = r * 1.001;
      let b = 0;
      for (let i = 0; i < n; i++) {
        const t = (2 * Math.PI * (i + 0.5)) / n;
        const x = at - r * Math.cos(t);
        const y = -r * Math.sin(t);
        b += ((mu0 * I) / n / (2 * Math.PI)) * (x / (x * x + y * y));
      }
      return b;
    };
    const Bc = surface(150, 1e-3);
    check(Math.abs(Bc - 0.06) < 1e-3, 'p2：150 A、1 mm 的表面磁场约 600 高斯');
    // 截面加到 100 倍的圆线：由面积找直径，再对电流二分
    const thick = bisect((D) => D * D - 100, 1, 100);
    const p2 = bisect((I) => surface(I, thick * 1e-3) - Bc, 100, 20000);

    // ---------- p3 ----------
    const jump = (Tc: number, Vm: number, slope: number, bend: number): number => {
      const B = (T: number): number => slope * 1e-4 * ((Tc - T) + bend * (Tc - T) ** 2);
      const G = (T: number): number => (-Vm * 1e-6 * B(T) ** 2) / (2 * mu0); // 超导减普通
      const st = 1e-3;
      const T = Tc - 2e-3;
      return (-T * (G(T + st) - 2 * G(T) + G(T - st))) / st ** 2 / 4.184 / 1e-3;
    };
    const vTin = 119 / 7.3;
    const vThallium = 204 / 11.9;
    check(Math.abs(vThallium / 16.9 - 1) < 0.03 && vTin / 8.37 > 1.9, 'p3：摩尔体积错的是锡那一行');
    const tin = [0, -1 / (2 * 3.71), 0.1].map((q) => jump(3.71, vTin, 151.2, q));
    const asPrinted = jump(3.71, 8.37, 151.2, 0);
    const thallium = jump(2.36, 16.9, 137.4, 0);
    check(tin.every((x) => Math.abs(x - 2.63) < 0.02), 'p3：曲线怎样弯不影响');
    check(Math.abs(thallium - 1.44) < 0.015 && Math.abs(asPrinted - 1.35) < 0.01, 'p3：照原表的数，铊合得上，锡得 1.35');
    // 差分在 Tc 下面 2 mK 取，用 T/Tc 的比值外推到 Tc
    const p3 = (tin[0]! * 3.71) / (3.71 - 2e-3);

    const ok3 = (x: number): boolean => Math.abs(x - p3) <= 6e-3 * p3;
    check(ok3(2.63) && ![2.29, 2.4, (2.29 * vTin) / 8.37, asPrinted, thallium, p3 / 3.71, p3 * 4.184].some(ok3), 'p3：填 2.63 判对，常见的错答案判错');

    // ---------- p4 ----------
    const m = 9.11e-31;
    const e = 1.6e-19;
    const omega = 2 * Math.PI * 80;
    // 第一条路：半径 r 的一圈电子跟着晶格从 0 加速到 ωr，力只来自感应电场
    const spinUp = (r: number): number => {
      const n = 1000;
      let flux = 0;
      let v = 0;
      for (let i = 1; i <= n; i++) {
        const w = omega * (i / n) ** 2; // 怎样加速都行
        const dv = w * r - v;
        const Edt = (-m * dv) / e; // 电子电荷 −e
        flux -= Edt * 2 * Math.PI * r;
        v += dv;
      }
      return flux / (Math.PI * r * r);
    };
    // 第二条路：长圆柱，长度以钻进的深度为单位，磁场以深处的值为单位。a = A/A0 满足 a'' + a'/x − a/x² = a − x/2，表面磁场为 0
    const axis = (R: number): number => {
      const n = 4000;
      const h = R / n;
      const lo = new Float64Array(n + 1);
      const di = new Float64Array(n + 1);
      const up = new Float64Array(n + 1);
      const q = new Float64Array(n + 1);
      di[0] = 1;
      for (let i = 1; i < n; i++) {
        const x = i * h;
        lo[i] = 1 / h ** 2 - 1 / (2 * x * h);
        up[i] = 1 / h ** 2 + 1 / (2 * x * h);
        di[i] = -2 / h ** 2 - 1 / x ** 2 - 1;
        q[i] = -x / 2;
      }
      lo[n] = -1 / h;
      di[n] = 1 / h + 1 / R;
      for (let i = 1; i <= n; i++) {
        const f = lo[i]! / di[i - 1]!;
        di[i]! -= f * up[i - 1]!;
        q[i]! -= f * q[i - 1]!;
      }
      const a = new Float64Array(n + 1);
      a[n] = q[n]! / di[n]!;
      for (let i = n - 1; i >= 0; i--) a[i] = (q[i]! - up[i]! * a[i + 1]!) / di[i]!;
      return (2 * a[1]!) / h;
    };
    const p4 = spinUp(0.01) * 1e9;
    check(Math.abs(spinUp(0.003) * 1e9 - p4) < 1e-9, 'p4：和半径无关');
    check(Math.abs(axis(30) - 1) < 1e-3, 'p4：深处的磁场就是 v = eA/m 给的那一个');

    const ok4 = (x: number): boolean => Math.abs(x - p4) <= 1.2e-2 * p4;
    check(ok4(5.7) && ![p4 / 2, 2 * p4, p4 / (2 * Math.PI)].some(ok4), 'p4：填 5.7 判对，常见的错答案判错');

    return {
      p1: { type: 'choice', value: chosen(p1) },
      p2: { type: 'number', value: Math.round(p2 * 1e4) / 1e4 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
