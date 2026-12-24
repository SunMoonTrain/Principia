// 独立验算 physics.optics.jones-calculus 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的琼斯矩阵（复数矩阵连乘：P(θ)、W = diag(1, e^{−iδ})、R(θ)MR(−θ)）；
// 二是不用矩阵：把琼斯矢量 (Ẽx, Ẽy) 按 E = Re(Ẽ e^{it}) 换回时间域的电场，偏振片取瞬时投影，波片让慢轴分量在时间上推迟 δ（_op.ts 的「偏振」一段）。
// 两个偏振态是否相同，用归一化的斯托克斯参量比较。选择题用具体例子逐条核对。
// 单独运行：npx tsx tools/verify/physics.optics.jones-calculus.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, analyze, check, chosen, deg, meanSq, naturalLight, polarizer, spin, stokes, wavePlate, type Field } from './physics.optics._op.ts';

type C = [number, number];
const cmul = (a: C, b: C): C => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];
const cadd = (a: C, b: C): C => [a[0] + b[0], a[1] + b[1]];
const cexp = (ph: number): C => [Math.cos(ph), Math.sin(ph)];
const re = (x: number): C => [x, 0];
type M = [[C, C], [C, C]];
type J = [C, C];
const apply = (m: M, v: J): J => [cadd(cmul(m[0][0], v[0]), cmul(m[0][1], v[1])), cadd(cmul(m[1][0], v[0]), cmul(m[1][1], v[1]))];
const mmul = (a: M, b: M): M => [
  [cadd(cmul(a[0][0], b[0][0]), cmul(a[0][1], b[1][0])), cadd(cmul(a[0][0], b[0][1]), cmul(a[0][1], b[1][1]))],
  [cadd(cmul(a[1][0], b[0][0]), cmul(a[1][1], b[1][0])), cadd(cmul(a[1][0], b[0][1]), cmul(a[1][1], b[1][1]))],
];
const rot = (th: number): M => [[re(Math.cos(th)), re(-Math.sin(th))], [re(Math.sin(th)), re(Math.cos(th))]];
const Pol = (th: number): M => [[re(Math.cos(th) ** 2), re(Math.sin(th) * Math.cos(th))], [re(Math.sin(th) * Math.cos(th)), re(Math.sin(th) ** 2)]];
const Wav = (th: number, dl: number): M => mmul(mmul(rot(th), [[re(1), re(0)], [re(0), cexp(-dl)]]), rot(-th));
const norm2 = (v: J) => v[0][0] ** 2 + v[0][1] ** 2 + v[1][0] ** 2 + v[1][1] ** 2;
/** 琼斯矢量换成时间域的电场：E = Re(Ẽ e^{it})。 */
const toField = (v: J): Field => (t) => [v[0][0] * Math.cos(t) - v[0][1] * Math.sin(t), v[1][0] * Math.cos(t) - v[1][1] * Math.sin(t)];
const sameState = (a: Field, b: Field) => stokes(a).every((x, i) => Math.abs(x - stokes(b)[i]) < 1e-9);

export const verification: Verification = {
  lesson: 'physics.optics.jones-calculus',
  notes: {
    p1: '|Ẽx|²/(|Ẽx|² + |Ẽy|²) = 9/25；和时间域核对：Ex = 3cos t、Ey = −4sin t 投影到 x 轴上，时间平均。',
    p2: '光在两面镜子之间一层层追：镜子把光拆成左旋、右旋两份，只反其中一份。时间域（圆偏振分量用推迟四分之一周期的电场相加取出，波片推迟慢轴分量）和琼斯矩阵（投影矩阵、二分之一波片矩阵）各算一遍，波片的快轴取几个方向。A 快轴朝哪边都变成左旋（错）；B、C 右旋光反回 1、仍是右旋，去掉下面的镜子反回 0（B 错，C 对）；D 自然光拆成 720 束线偏振光，反回 1（对）；E 下面换成只反右旋的，右旋光反回 0（错）。',
    p3: '固定坐标里旋转矩阵连乘，再取 y 分量：sin²60°、sin²12°；和三维转动核对：玻璃里电场总绕磁场方向转 +12°，松节油里总绕光的传播方向转 +12°，光每反射一次传播方向反号。',
    p4: '过四分之一波片后琼斯矢量 (2, 1) 是实的，沿 arctan½ 线偏振，透振方向和它垂直时为零：26.57° + 90°；和时间域核对：转动偏振片粗扫再黄金分割找光强最小的方向。',
  },
  compute() {
    // p1
    const J1: J = [re(3), [0, 4]];
    const formula1 = norm2(apply(Pol(0), J1)) / norm2(J1);
    const f1 = toField(J1);
    const p1 = agree(meanSq(polarizer(0)(f1)) / meanSq(f1), formula1, 'p1 透过的比例', 1e-9);

    // p2：上面的镜子只反 up 那一种圆偏振光，下面的只反 down 那一种（null 表示没有下面的镜子），中间是快轴成 th 的二分之一波片。
    // 光总在它自己的坐标里记（迎着光看），往回走时 x 轴反号，快轴的角变成 π − th。被反的一份全反，旋向不变，另一份全透过。
    const right = toField([re(1), [0, 1]]);
    const left = toField([re(1), [0, -1]]);
    check(spin(right) < 0 && spin(left) > 0, 'p2：(1, i) 右旋，(1, −i) 左旋');
    type Hand = 'L' | 'R';
    /** 时间域：取出左旋或右旋的一份，E(t) 和推迟、提前四分之一周期的电场相加。 */
    const part = (h: Hand) => (E: Field): Field => (t) => {
      const e = E(t);
      const q = E(t + Math.PI / 2);
      const k = h === 'L' ? 1 : -1;
      return [(e[0] + k * q[1]) / 2, (e[1] - k * q[0]) / 2];
    };
    const other = (h: Hand): Hand => (h === 'L' ? 'R' : 'L');
    const beetle = (up: Hand, down: Hand | null, th: number) => (E: Field) => {
      const top = part(up)(E);
      const below = wavePlate(th, Math.PI)(part(other(up))(E));
      if (!down) return { back: meanSq(top), out: top, again: 0 };
      const rising = wavePlate(Math.PI - th, Math.PI)(part(down)(below));
      const out = part(other(up))(rising);
      return { back: meanSq(top) + meanSq(out), out, again: meanSq(part(up)(rising)) };
    };
    /** 琼斯矩阵：左旋、右旋的投影矩阵，二分之一波片矩阵。返回反回来的光强。 */
    const proj = (h: Hand): M => {
      const k = h === 'L' ? 0.5 : -0.5;
      return [[re(0.5), [0, k]], [[0, -k], re(0.5)]];
    };
    const beetleJ = (up: Hand, down: Hand | null, th: number, v: J) => {
      const top = norm2(apply(proj(up), v));
      if (!down) return top;
      const path = [proj(other(up)), Wav(th, Math.PI), proj(down), Wav(Math.PI - th, Math.PI), proj(other(up))];
      return top + norm2(path.reduce((w, m) => apply(m, w), v));
    };
    const JR: J = [re(Math.SQRT1_2), [0, Math.SQRT1_2]];
    const JL: J = [re(Math.SQRT1_2), [0, -Math.SQRT1_2]];
    const axes = [0, 20, 45, 77, 130].map((x) => x * deg);
    const share = (up: Hand, down: Hand | null, th: number, h: Hand) => {
      const E = h === 'L' ? left : right;
      const r = beetle(up, down, th)(E);
      check(r.again / meanSq(E) < 1e-9, 'p2：没有第二个来回');
      const [byTime, byJones] = [r.back / meanSq(E), beetleJ(up, down, th, h === 'L' ? JL : JR)];
      check(Math.abs(byTime - byJones) < 1e-9, 'p2：反回来的比例，两种算法一致');
      return byJones;
    };
    const all = (v: number) => Math.abs(v - 1) < 1e-9;
    const spins = axes.map((th) => sameState(wavePlate(th, Math.PI)(right), left));
    const optA = spins.some((x) => x) && spins.some((x) => !x);
    check(spins.every((x) => x), 'A：快轴朝哪边都变成左旋');
    const optB = axes.every((th) => Math.abs(share('L', 'L', th, 'R') - share('L', null, th, 'R')) < 1e-9);
    const optC = axes.every((th) => all(share('L', 'L', th, 'R')) && sameState(beetle('L', 'L', th)(right).out, right));
    const optD = axes.every((th) => all(naturalLight(90).reduce((s, E) => s + beetle('L', 'L', th)(E).back, 0)));
    const optE = axes.every((th) => all(share('L', 'R', th, 'L')) && all(share('L', 'R', th, 'R')));
    check(axes.every((th) => share('L', 'R', th, 'R') < 1e-9), 'E：右旋光全漏走');
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：β = 12°，去、回、去、回、去
    const b3 = 12 * deg;
    const through = (back: number) => {
      let v: J = [re(1), re(0)];
      for (let k = 0; k < 5; k++) v = apply(rot(k % 2 === 0 ? b3 : back), v);
      return norm2(apply(Pol(90 * deg), v));
    };
    /** 三维转动：把垂直于 z 的矢量绕轴 (0, 0, ±1) 按右手转过 b3。 */
    const spinAbout = (e: number[], az: number) => [
      e[0] * Math.cos(b3) - az * e[1] * Math.sin(b3),
      e[1] * Math.cos(b3) + az * e[0] * Math.sin(b3),
    ];
    const through3d = (followsLight: boolean) => {
      let e = [1, 0];
      let k = 1; // 传播方向沿 z 的符号
      for (let n = 0; n < 5; n++) {
        e = spinAbout(e, followsLight ? k : 1);
        k = -k;
      }
      return e[1] ** 2;
    };
    const p3 = [
      agree(through3d(false), through(b3), 'p3 玻璃', 1e-9),
      agree(through3d(true), through(-b3), 'p3 松节油', 1e-9),
    ];

    // p5 里的式子（难题不判，只核对）：三片合起来和 R(−δ/2) 作用在任意偏振态上，偏振态相同
    for (const dl of [0.4, 1.9, 4.4]) {
      const M3 = mmul(Wav(90 * deg, Math.PI / 2), mmul(Wav(45 * deg, dl), Wav(0, Math.PI / 2)));
      for (const v of [[re(1), re(0)], [re(0.3), [0.4, -0.8]], [re(1), re(2)]] as J[]) {
        check(sameState(toField(apply(M3, v)), toField(apply(rot(-dl / 2), v))), `p5（2）δ = ${dl}`);
      }
    }

    // p4（度，0 到 180）
    const J4: J = [re(2), [0, 1]];
    const out4 = apply(Wav(0, Math.PI / 2), J4);
    check(Math.abs(out4[0][1]) < 1e-12 && Math.abs(out4[1][1]) < 1e-12, 'p4 过波片后是实矢量');
    const formula4 = Math.atan2(out4[1][0], out4[0][0]) / deg + 90;
    const r4 = analyze([wavePlate(0, Math.PI / 2)(toField(J4))]);
    check(r4.min < 1e-12, 'p4 能完全挡住');
    const p4 = agree(r4.thMin / deg, formula4, 'p4 透过为零时的透振方向', 1e-7);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
