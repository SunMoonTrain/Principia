// 独立验算 physics.optics.birefringence 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（波片相位差 δ = 2π|nₑ − nₒ|d/λ、波片定理、o 光和 e 光的错开）；
// 二是不用这些式子：两个分量各自穿过晶片，相位各落后 2πn d/λ，在时间域里分别推迟，再用偏振片取投影、时间平均（_op.ts 的「偏振」一段）；
// 选择题用具体例子逐条核对；p4 由折射率椭球数值求出 e 光的走向，把两块晶体里的光束一束一束追下去，数落点。
// 单独运行：npx tsx tools/verify/physics.optics.birefringence.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { add2, agree, analyze, argmax, check, chosen, deg, dirOf, dot2, fieldOf, meanSq, naturalLight, polarizer, scale2, wavePlate, type Field, type V2 } from './physics.optics._op.ts';

/** 光轴平行于表面的晶片：沿光轴（e）和垂直于光轴（o）的分量各自穿过厚度 d，相位各落后 2πn d/λ。axis 是光轴和 x 轴的夹角。 */
function crystal(axis: number, no: number, ne: number, d: number, lambda: number) {
  const phE = (2 * Math.PI * ne * d) / lambda;
  const phO = (2 * Math.PI * no * d) / lambda;
  const e = dirOf(axis);
  const o = dirOf(axis + Math.PI / 2);
  return (E: Field): Field => (t) => add2(scale2(dot2(E(t - phE), e), e), scale2(dot2(E(t - phO), o), o));
}
/** e 光沿和光轴成 psi 的方向传播时的折射率（折射率椭球）。 */
const nE = (psi: number, no: number, ne: number) => 1 / Math.sqrt(Math.cos(psi) ** 2 / no ** 2 + Math.sin(psi) ** 2 / ne ** 2);

export const verification: Verification = {
  lesson: 'physics.optics.birefringence',
  notes: {
    p1: '同时全黑时石英 δ = 2π、另一颗 δ = 8π，折射率差之比是 4；和时间域核对：先找石英最后一次全黑的厚度，再逐个试 |nₑ − nₒ| = 0.0005 到 0.1，在那一刻全黑、以后磨到没有中途正好又全黑三次的只有一个；波长换成 510、550 nm，折射率差换正负号，结果不变。',
    p2: '逐条在时间域里走一遍（快轴沿 x，左、右镜片的透振方向在 +45°、−45°）：A 镜片转过 30°，左旋、右旋仍是一个全透一个全挡（对）；B 光先过偏振片，两种都透过一半（错）；C 线偏振光从波片一侧进来，转镜片光强恒为一半（错）；D 自然光过两个镜片都透过一半（错）；E 光从镜片出去、照镜子、回来再进镜片，同一镜片为零、另一镜片全透（对）。',
    p3: '出射光是长、短半轴沿快轴、慢轴的椭圆，最大、最小比 cot²30° = 3；和时间域核对：转动偏振片粗扫再黄金分割。',
    p4: '讲解里的分解：0°、90°、180° 时每束不再分，45° 时各分两束，落点是 0、a、b、a + b；和逐束追踪核对：三维里由传播方向和光轴定出 o、e 的电场方向，e 光的错开由折射率椭球的法线数值求出，把强度不为零的光束按落点归并计数。',
  },
  compute() {
    // p1（长度以 μm 为单位）：正交偏振片之间，晶片厚 d 时透过的光强，再数全黑的次数
    const green = (no: number, dn: number, d: number, lam: number) =>
      meanSq(polarizer(90 * deg)(crystal(45 * deg, no, no + dn, d, lam)(fieldOf(1, 0, 0))));
    /** 从厚 top 磨到没有，中途（不含两头）全黑的厚度，从厚到薄。 */
    const blackouts = (no: number, dn: number, top: number, lam: number): number[] => {
      const n = 400;
      const v = Array.from({ length: n + 1 }, (_, i) => green(no, dn, (top * i) / n, lam));
      const out: number[] = [];
      for (let i = n - 1; i > 0; i--)
        if (v[i] < 0.02 && v[i] <= v[i - 1] && v[i] < v[i + 1]) out.push(argmax((d) => -green(no, dn, d, lam), (top * (i - 1)) / n, (top * (i + 1)) / n));
      return out;
    };
    const found: number[] = [];
    for (const [lam, no, sign] of [
      [0.55, 1.7, 1],
      [0.51, 1.6, -1],
    ]) {
      const lastQ = blackouts(1.544, 0.009, 200, lam).at(-1) ?? NaN; // 石英最后一次全黑的厚度
      check(blackouts(1.544, 0.009, lastQ * 0.999, lam).length === 0, 'p1 石英以后再没有全黑');
      for (let i = 1; i <= 200; i++) {
        const dn = i * 0.0005;
        if (green(no, sign * dn, lastQ, lam) < 1e-6 && blackouts(no, sign * dn, lastQ * 0.999, lam).length === 3) found.push(dn);
      }
    }
    check(found.length === 2, 'p1 每种波长只有一个折射率差合得上');
    const p1 = agree(agree(found[0], found[1], 'p1 换波长、换正负号', 1e-9), 4 * 0.009, 'p1 另一颗晶体的折射率差', 1e-9);

    // p2：镜片从外往里是波片（快轴在 tilt）、偏振片（透振方向在 tilt ± 45°）
    const Q = Math.PI / 2;
    const lens = (side: 1 | -1, tilt = 0) => (E: Field) => polarizer(tilt + side * 45 * deg)(wavePlate(tilt, Q)(E));
    const flipped = (side: 1 | -1) => (E: Field) => wavePlate(0, Q)(polarizer(side * 45 * deg)(E));
    const L = fieldOf(1, 1, Q); // 左旋，⟨|E|²⟩ = 1
    const R = fieldOf(1, 1, -Q);
    const sep = (g: (s: 1 | -1) => (E: Field) => Field) => {
      const [ll, lr, rl, rr] = [g(1)(L), g(1)(R), g(-1)(L), g(-1)(R)].map((E) => meanSq(E));
      return (ll < 1e-9 && rr < 1e-9 && lr > 0.99 && rl > 0.99) || (lr < 1e-9 && rl < 1e-9 && ll > 0.99 && rr > 0.99);
    };
    check(sep((s) => lens(s)), 'p2 正着戴分得开');
    const optA = sep((s) => lens(s, 30 * deg));
    const optB = sep((s) => flipped(s));
    const phone = Array.from({ length: 72 }, (_, i) => meanSq(lens(1, i * 5 * deg)(fieldOf(1, 0, 0))) / 0.5);
    check(phone.every((v) => Math.abs(v - 0.5) < 1e-9), 'p2 C 恒为一半');
    const optC = Math.min(...phone) < 1e-6;
    const eye = ([1, -1] as const).map((s) => naturalLight(360).reduce((a, E) => a + meanSq(lens(s)(E)), 0));
    check(eye.every((v) => Math.abs(v - 0.5) < 1e-9), 'p2 D 都是一半');
    const optD = Math.abs(eye[0] - eye[1]) > 1e-6;
    // E：出去先过偏振片再过波片；镜子给两个分量同样的变化，在固定的 x、y 方向上不用改；回来再过右镜片
    const seen = (from: 1 | -1) => meanSq(lens(-1)(wavePlate(0, Q)(fieldOf(1, from, 0)))); // 出镜片时沿 from × 45° 线偏振
    const optE = seen(-1) < 1e-9 && seen(1) > 0.99;
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3
    const out3 = wavePlate(0, Math.PI / 2)(fieldOf(Math.cos(30 * deg), Math.sin(30 * deg), 0));
    const r3 = analyze([out3]);
    const formula3 = 1 / Math.tan(30 * deg) ** 2;
    const p3 = agree(r3.max / r3.min, formula3, 'p3 最大、最小之比', 1e-9);

    // p4：两块方解石，光轴和竖直方向成 45°，光沿 −z 看是竖直的；一块厚 1
    const nO = 1.658;
    const nEx = 1.486;
    /** e 光的波法线竖直、光轴在 xz 面内成 45° 时光线横向错开（每单位厚度）：折射率 n(ψ) 的对数导数，数值求导。 */
    const walk = Math.abs((Math.log(nE(45 * deg + 1e-5, nO, nEx)) - Math.log(nE(45 * deg - 1e-5, nO, nEx))) / 2e-5);
    check(Math.abs(Math.atan(walk) / deg - 6.2) < 0.05, 'p4 和例 2 的 6.2° 一致');
    const dots = (phi: number) => {
      interface Beam {
        pos: V2;
        pol: V2;
        w: number;
      }
      const split = (b: Beam, axis: number): Beam[] => {
        const e = dirOf(axis); // e 光的电场在光轴和竖直方向所在的平面里
        const o = dirOf(axis + 90 * deg);
        return [
          { pos: b.pos, pol: o, w: b.w * dot2(b.pol, o) ** 2 },
          { pos: add2(b.pos, scale2(walk, e)), pol: e, w: b.w * dot2(b.pol, e) ** 2 },
        ];
      };
      const spots: { pos: V2; w: number }[] = [];
      for (let i = 0; i < 24; i++) {
        const start: Beam = { pos: [0, 0], pol: dirOf((i * 15 + 7) * deg), w: 1 / 24 };
        for (const b of split(start, 0).flatMap((x) => split(x, phi))) {
          if (b.w < 1e-12) continue;
          const hit = spots.find((s) => Math.hypot(s.pos[0] - b.pos[0], s.pos[1] - b.pos[1]) < 1e-9);
          if (hit) hit.w += b.w;
          else spots.push({ pos: b.pos, w: b.w });
        }
      }
      return spots.length;
    };
    const p4 = [0, 45, 90, 180].map((a) => dots(a * deg));
    // 讲解的办法：按分不分、箭头和是否为零来数
    const byHand = [0, 45, 90, 180].map((a) => {
      const c = Math.cos(a * deg);
      const s = Math.sin(a * deg);
      const ends: V2[] = [];
      if (Math.abs(c) > 1e-9) ends.push([0, 0], [1 + c, s]);
      if (Math.abs(s) > 1e-9) ends.push([1, 0], [c, s]);
      return new Set(ends.map(([x, y]) => x.toFixed(6).replace('-0.000000', '0.000000') + ',' + y.toFixed(6).replace('-0.000000', '0.000000'))).size;
    });
    check(p4.every((v, i) => v === byHand[i]), 'p4 两种数法一致');

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
