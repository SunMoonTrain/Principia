// 独立验算 physics.condensed-matter.unconventional-superconductors 的 p1–p4（简单题、中等题）。
// 不套讲解的现成式子，各题另走一条路：
// p1 每块晶体的能隙写成 cos 2(χ−α)，由晶界的朝向算出两边的号；再对「每块一个相位 + 环里的磁通量」
//    直接求能量最小，看哪几只环自己带上接近半份。另把任意一块的四瓣全改名，核对结果不变。
//    选项 E 换一条路：设半份只由交会点上的毛病给，按「环圈没圈进那一点」算四只环的读数，看和量到的分不分得开；
// p2 由两张转开的倒格子相减得到大格的倒格矢，再算大格面积，用二分法反解转角；把转角真的挪 0.01 度，看密度变多少；
// p3 由电阻率和尺寸一步步算欧姆定律；升温降温错开不错开，用一块有势垒、一块没有势垒的能量曲线来回扫；
// p4 任取一个质量，把费米波数、速率、碰撞间隔逐个算出来，再乘成路程（质量应当约掉）；第（3）问用二分法找。
// 单独运行：npx tsx tools/verify/physics.condensed-matter.unconventional-superconductors.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { bisect, check } from './physics.newtonian-mechanics._nm.ts';

const deg = Math.PI / 180;

/** 四个瓣的能隙：a 轴朝 alpha，看 chi 方向，都用度。 */
const dWave = (alpha: number) => (chi: number): number => Math.cos(2 * (chi - alpha) * deg);
const sWave = () => (): number => 1;

/** 一只结：连着第 from、to 两块，界面的法线朝 normal 度。 */
interface Junction {
  from: number;
  to: number;
  normal: number;
}

type Gap = (chi: number) => number;

/**
 * 环的能量：磁通量 f（以 h/2e 为单位）付 (2π)² f²/(2β)，每只结付 −s·cos(相位差 + 分到的磁通量)，
 * 单位是一只结的耦合能。对 f 逐点扫，对各块的相位轮流取最省，返回最省处的 |f|。
 */
function fluxOfRing(gaps: Gap[], js: Junction[], beta: number): number {
  const s = js.map((j) => Math.sign(gaps[j.from]!(j.normal) * gaps[j.to]!(j.normal)));
  const n = js.length;
  let best = Infinity;
  let bestF = 0;
  for (let k = -400; k <= 400; k++) {
    const f = k / 400;
    for (let start = 0; start < 6; start++) {
      const th = gaps.map((_, i) => ((start * 2.399 * (i + 1)) % (2 * Math.PI)));
      const phase = (i: number): number => th[js[i]!.to]! - th[js[i]!.from]! + (2 * Math.PI * f) / n;
      const energy = (): number => s.reduce((e, si, i) => e - si * Math.cos(phase(i)), 0);
      let last = energy();
      for (let sweep = 0; sweep < 400; sweep++) {
        for (let g = 1; g < gaps.length; g++) {
          // 只看第 g 块的相位：能量是 −Re(c·e^{iθ})，θ 取 −arg c 最省
          let re = 0;
          let im = 0;
          for (let i = 0; i < n; i++) {
            const j = js[i]!;
            const a = (2 * Math.PI * f) / n;
            if (j.to === g) {
              re += s[i]! * Math.cos(a - th[j.from]!);
              im += s[i]! * Math.sin(a - th[j.from]!);
            } else if (j.from === g) {
              re += s[i]! * Math.cos(-(a + th[j.to]!));
              im += s[i]! * Math.sin(-(a + th[j.to]!));
            }
          }
          th[g] = -Math.atan2(im, re);
        }
        const now = energy();
        if (Math.abs(last - now) < 1e-12) break;
        last = now;
      }
      const total = (2 * Math.PI * f) ** 2 / (2 * beta) + last;
      if (total < best - 1e-10) {
        best = total;
        bestF = f;
      }
    }
  }
  return Math.abs(bestF);
}

/** 两张转开 theta 度的石墨烯，大格的面积（cm²）：倒格矢相减，再由倒格子的面积反过来算。 */
function bigCell(theta: number, a: number): number {
  const g = (4 * Math.PI) / (Math.sqrt(3) * a);
  const diff = (angle: number): [number, number] => [
    g * (Math.cos((angle + theta) * deg) - Math.cos(angle * deg)),
    g * (Math.sin((angle + theta) * deg) - Math.sin(angle * deg)),
  ];
  const [x1, y1] = diff(30);
  const [x2, y2] = diff(90);
  return (2 * Math.PI) ** 2 / Math.abs(x1 * y2 - x2 * y1);
}

/**
 * 能量 F(m) = a m² + b m⁴ + c m⁶，a 随温度升高。m 沿着局部的谷慢慢走，返回升温、降温时跳变的 a 之差。
 * b < 0 是一级相变（有潜热），b > 0 是连续的转变（没有磁场时的超导）。
 */
function hysteresis(b: number): number {
  const slope = (m: number, a: number): number => 2 * a * m + 4 * b * m ** 3 + 6 * m ** 5;
  const settle = (m0: number, a: number): number => {
    let m = m0;
    for (let i = 0; i < 20000; i++) m -= 0.02 * slope(m, a);
    return Math.abs(m);
  };
  const steps = Array.from({ length: 61 }, (_, i) => -0.2 + i * 0.01);
  let m = 1;
  let up = NaN;
  for (const a of steps) {
    m = settle(m + 1e-4, a);
    if (m < 0.15 && Number.isNaN(up)) up = a;
  }
  let down = NaN;
  for (const a of [...steps].reverse()) {
    m = settle(m + 1e-4, a);
    if (m > 0.15 && Number.isNaN(down)) down = a;
  }
  return up - down;
}

const near = (x: number, a: number, rel: number): boolean => Math.abs(x - a) <= rel * Math.abs(a);

export const verification: Verification = {
  lesson: 'physics.condensed-matter.unconventional-superconductors',
  notes: {
    p1: '直接求能量最小（β = 200）：同一侧面 0 份，直角约 0.49 份，下面一块多转 90° 仍约 0.49 份，下面一块只转 5° 是 0 份（三个号全是正）。三晶环原样约 0.49 份，1994 年膜上跨同一条晶界两次的环 0 份。旁边三只不圈交会点，「那一点有毛病」和「能隙换号」给出同样的四个读数，E 不对。',
    p2: '倒格矢相减后反解：1.17 度；转角挪 0.01 度，密度变约 1.7%。按每大格 2 个电子得 1.65 度，忘了平方得 0.86%，判错。',
    p3: '是铜的约 3500 倍；约 0.89 微伏；有潜热的转变升降温错开，没有潜热的不错开，填 2。',
    p4: '0.27 纳米；0.74 纳米；约 0.57 个。任取两种质量，数不变。忘了自旋的两重，得 0.19、0.52、0.28，判错。',
  },
  compute() {
    // ---------- p1 ----------
    const beta = 200;
    const lead = sWave();
    const ybco = dWave(0);
    const tri = (alphas: [number, number, number]): Gap[] => alphas.map(dWave);
    // 三条晶界朝 90、210、330 度，法线各转 90 度
    const triJ: Junction[] = [
      { from: 0, to: 1, normal: 0 },
      { from: 1, to: 2, normal: 120 },
      { from: 2, to: 0, normal: 240 },
    ];
    const rings: number[] = [
      fluxOfRing([ybco, lead], [{ from: 0, to: 1, normal: 0 }, { from: 1, to: 0, normal: 0 }], beta),
      fluxOfRing([ybco, lead], [{ from: 0, to: 1, normal: 0 }, { from: 1, to: 0, normal: 90 }], beta),
      fluxOfRing(tri([0, 30, 60 + 90]), triJ, beta),
      fluxOfRing(tri([0, 30, 5]), triJ, beta),
    ];
    // 旁边的环：跨同一条晶界两次，三条晶界各试一次
    const pairs: [number, number, number][] = [
      [0, 30, 0],
      [30, 60, 120],
      [60, 0, 240],
    ];
    const control = pairs.map(([x, y, n]) =>
      fluxOfRing([dWave(x), dWave(y)], [{ from: 0, to: 1, normal: n }, { from: 1, to: 0, normal: n }], beta),
    );
    check(control.every((f) => f === 0), 'p1：跨同一条晶界两次的环都是 0 份');
    // E：四只环依次是正中、跨两次的两只、不碰晶界的；只有正中圈进交会点
    const measured = [0.5, 0, 0, 0];
    const encloses = [true, false, false, false];
    const pointDefect = encloses.map((inside) => (inside ? 0.5 : 0));
    const excluded = pointDefect.slice(1).some((f, i) => f !== measured[i + 1]);
    check(Math.abs(fluxOfRing(tri([0, 30, 60]), triJ, beta) - 0.49) < 0.01, 'p1：讲解的三晶环约 0.49 份');
    for (let g = 0; g < 3; g++) {
      const gaps = tri([0, 30, 60]).map((d, i): Gap => (i === g ? (chi) => -d(chi) : d));
      check(fluxOfRing(gaps, triJ, beta) > 0.48, `p1：第 ${g + 1} 块的瓣全改名，结果不变`);
    }
    check(rings.every((f) => f === 0 || f > 0.45), `p1：选项 A 到 D 的环依次 ${rings.join('、')} 份`);
    const p1 = [...rings.map((f) => f > 0.45), excluded].flatMap((ok, i) => (ok ? [i + 1] : []));

    // ---------- p2 ----------
    const a = 0.246e-7; // cm
    const theta = bisect((t) => 4 / bigCell(t, a) - 3.16e12, 0.2, 5);
    const density = (t: number): number => 4 / bigCell(t, a);
    // 两边各挪 0.01 度，取平均
    const p2 = [theta, ((density(theta + 0.01) - density(theta - 0.01)) / 2 / density(theta)) * 100];
    check([1.17, 1.7].every((x, k) => near(x, p2[k]!, 1.2e-2)), 'p2：照题面的位数填，判对');
    check(![1.65, 0.83].some((x) => near(x, p2[0]!, 1.2e-2)) && ![0.86, 0.85, 1, 3.4].some((x) => near(x, p2[1]!, 1.2e-2)), 'p2：常见的错答案判错');

    // ---------- p3 ----------
    const copper = 1.7e-6;
    const area = 0.48 * 0.12; // cm²
    const microvolt = ((copper * 1.01) / area) * 30e-3 * 1e6;
    const withLatent = hysteresis(-1);
    const without = hysteresis(1);
    check(withLatent > 0.1 && Math.abs(without) < 0.05, `p3：有潜热的错开 ${withLatent.toFixed(2)}，没有潜热的错开 ${without.toFixed(2)}`);
    const p3 = [0.006 / copper, microvolt, withLatent > 0.1 && Math.abs(without) < 0.05 ? 2 : 1];
    check([3500, 0.89, 2].every((x, k) => near(x, p3[k]!, 1e-2)), 'p3：照两位有效数字填，判对');

    // ---------- p4 ----------
    const hbar = 1.054571817e-34;
    const e = Math.sqrt((2 * Math.PI * hbar) / 25.8e3);
    const cell = 0.38e-9;
    const path = (perCu: number, m: number): number => {
      const n3 = perCu / (cell * cell * 0.66e-9);
      const tau = m / (0.9e-5 * n3 * e * e);
      // 平面里填圆：两种自旋，圆里的格数等于电子数
      const kF = bisect((k) => (2 * Math.PI * k * k) / (2 * Math.PI) ** 2 - perCu / (cell * cell), 1e7, 1e11);
      return ((hbar * kF) / m) * tau * 1e9;
    };
    check(Math.abs(path(1.15, 9.1e-31) / path(1.15, 4e-30) - 1) < 1e-9, 'p4：质量约掉');
    const most = bisect((x) => path(x, 9.1e-31) - cell * 1e9, 0.1, 2);
    check(path(most * 1.1, 9.1e-31) < cell * 1e9, 'p4：再多几个，路程就短于一格');
    const p4 = [path(1.15, 9.1e-31), path(0.15, 9.1e-31), most];
    check([0.27, 0.74, 0.57].every((x, k) => near(x, p4[k]!, 1.2e-2)), 'p4：照两位有效数字填，判对');
    check(![0.19, 0.38].some((x) => near(x, p4[0]!, 3e-2)) && ![0.52, 0.097, 2.05].some((x) => near(x, p4[1]!, 3e-2)) && ![0.28, 0.3].some((x) => near(x, p4[2]!, 3e-2)), 'p4：漏了两种自旋、没有改费米波数都判错');

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'tuple', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
