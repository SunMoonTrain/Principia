// 独立验算 physics.continuum-mechanics.beam-bending 的 p1–p4（简单题、中等题）。
// 不套讲解里 I、截面模量、πμR⁴/2L、qL⁴/8EI 这些式子：截面一律切成许多小条，中性层用二分法按「净力为零」找，
// 弯矩是各小条的力乘力臂加起来；纸伸出多长，从自由的一头往里一步一步积出垂下的距离，再用二分法找长度。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.beam-bending.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

/** 截面上的一小条：高度 z、面积 area；pulls 说它能不能受拉（没粘住的楔子只能受压）。 */
interface Strip {
  z: number;
  area: number;
  pulls: boolean;
}

/** 弯成单位曲率（上面受压、下面受拉）时，中性层的高度，和最外层应力到 1 时的弯矩。只有能受拉的料才会拉断。 */
function breaking(strips: readonly Strip[]): { neutral: number; moment: number; stiffness: number } {
  const stress = (s: Strip, neutral: number): number => {
    const pull = neutral - s.z; // 中性层以下受拉，为正
    return pull > 0 && !s.pulls ? 0 : pull;
  };
  let low = Math.min(...strips.map((s) => s.z));
  let high = Math.max(...strips.map((s) => s.z));
  for (let i = 0; i < 100; i++) {
    const middle = (low + high) / 2;
    const net = strips.reduce((sum, s) => sum + stress(s, middle) * s.area, 0);
    if (net > 0) high = middle;
    else low = middle;
  }
  const neutral = (low + high) / 2;
  const stiffness = strips.reduce((sum, s) => sum + stress(s, neutral) * (neutral - s.z) * s.area, 0);
  const worst = Math.max(...strips.filter((s) => s.pulls).map((s) => Math.abs(neutral - s.z)));
  return { neutral, moment: stiffness / worst, stiffness };
}

/** 高 1、宽 1 的木条，锯口占掉从 from 到 to 的高度；wedge 说锯口里塞没塞楔子。 */
function sawn(from: number, to: number, wedge: boolean): Strip[] {
  const n = 4000;
  const strips: Strip[] = [];
  for (let i = 0; i < n; i++) {
    const z = (i + 0.5) / n;
    const cut = z > from && z < to;
    if (!cut || wedge) strips.push({ z, area: 1 / n, pulls: !cut });
  }
  return strips;
}

function willow(): number[] {
  // 两头架着、压中间：上半边受压，下半边受拉
  const whole = breaking(sawn(2, 2, false)).moment;
  const above = breaking(sawn(0.5, 1, true)).moment / whole;
  const below = breaking(sawn(0, 0.5, true)).moment / whole;
  const empty = breaking(sawn(0.5, 1, false)).moment / whole;
  agree(above, 1, '锯在上面、塞楔子', 1e-3);
  agree(below, 0.25, '锯在下面、塞楔子', 1e-3);
  agree(empty, 0.25, '锯在上面、不塞', 1e-3);
  const same = Math.abs(above - 1) < 0.05;
  const chosen: number[] = [];
  if (Math.abs(above - 0.5) < 0.05) chosen.push(1);
  if (Math.abs(above - 0.25) < 0.05) chosen.push(2);
  // C、D 都说楔子拉得住，或者上下一样：那么锯在下面也该差不多不变
  if (same && Math.abs(below - 1) < 0.05) chosen.push(3, 4);
  if (same && below < 0.5) chosen.push(5);
  return chosen;
}

/** 圆丝拧过单位角时要的力矩（长 1，剪切模量 1）：一格一格数截面上的小方块。 */
function twist(radius: number): number {
  const n = 1200;
  const step = (2 * radius) / n;
  let sum = 0;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = -radius + (i + 0.5) * step;
      const y = -radius + (j + 0.5) * step;
      const r = Math.hypot(x, y);
      if (r <= radius) sum += r * r * step * step; // 歪掉的角 r，力 r·dA，力臂 r
    }
  return sum;
}

/** 圆杆或圆管切成水平的小条；靠近上下两头切得密一些，管子的空心当成面积为负的小条。 */
function round(outer: number, inner: number): Strip[] {
  const n = 2000;
  const disk = (r: number, sign: number): Strip[] =>
    Array.from({ length: n }, (_, i) => {
      const angle = ((i + 0.5) / n - 0.5) * Math.PI; // 高度 r·sin(angle)，弦长 2r·cos(angle)
      const height = r * Math.cos(angle) * (Math.PI / n);
      return { z: r * Math.sin(angle), area: sign * 2 * r * Math.cos(angle) * height, pulls: true };
    });
  const rod = disk(outer, 1);
  return inner > 0 ? [...rod, ...disk(inner, -1)] : rod;
}

/** 圆杆最外层应力到 1 时的弯矩。小条的中心够不到最外沿，所以最外层的距离直接用半径。 */
function rodBreaks(outer: number, inner: number): number {
  return breaking(round(outer, inner)).stiffness / outer;
}

/** 折成 V 字的纸：沿着两条斜边、又沿着厚度走，把小块的高度记下来。width 是整张纸的宽。 */
function folded(width: number, thick: number, rise: number, across: number): Strip[] {
  const along = 4000;
  const side = width / 2;
  const slope = rise / side; // 斜边的正弦
  const level = Math.sqrt(1 - slope * slope);
  const strips: Strip[] = [];
  for (let i = 0; i < along; i++)
    for (let j = 0; j < across; j++) {
      const s = ((i + 0.5) / along) * side;
      const t = ((j + 0.5) / across - 0.5) * thick;
      // 左右两边一样，合成一条
      strips.push({ z: s * slope + t * level, area: (2 * side * thick) / (along * across), pulls: true });
    }
  return strips;
}

/** 一头夹死、只靠自重，每米重 1，伸出 length，头上垂下多少：从夹死的一头一步步往外走。 */
function sag(stiffness: number, length: number): number {
  const n = 2000;
  const step = length / n;
  let angle = 0;
  let drop = 0;
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * step;
    let moment = 0; // 外面每一截的重量乘力臂
    const rest = length - x;
    const parts = 40;
    for (let k = 0; k < parts; k++) moment += (rest / parts) * ((k + 0.5) / parts) * rest;
    const turn = (moment / stiffness) * step;
    drop += (angle + turn / 2) * step;
    angle += turn;
  }
  return drop;
}

function paper(): number[] {
  const [thick, rise] = [0.1, 20];
  // 纸宽应当约掉，换两个宽试一试
  const ratios = [210, 297].map((width) => {
    const flat = breaking(
      Array.from({ length: 4000 }, (_, i) => ({
        z: ((i + 0.5) / 4000 - 0.5) * thick,
        area: (width * thick) / 4000,
        pulls: true,
      })),
    ).stiffness;
    // 照题面当成没有厚度的斜线；连厚度那一份也算进去，只差几万分之一
    const line = breaking(folded(width, thick, rise, 1)).stiffness / flat;
    agree(breaking(folded(width, thick, rise, 20)).stiffness / flat, line, '算上纸厚', 1e-4);
    return line;
  });
  const [ratio = NaN, other = NaN] = ratios;
  agree(ratio, other, '纸宽约掉', 1e-4);
  const target = sag(1, 1);
  let low = 1;
  let high = 100;
  for (let i = 0; i < 60; i++) {
    const middle = (low + high) / 2;
    if (sag(ratio, middle) < target) low = middle;
    else high = middle;
  }
  return [ratio, (low + high) / 2];
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.beam-bending',
  notes: {
    p1: '木条切成 4000 条，楔子只能受压不能受拉，用二分法找净力为零的中性层；锯在上面塞楔子、锯在下面塞楔子、锯了不塞，各算折断的弯矩，再逐项对选项',
    p2: '由扛一样重定出两根丝的粗细，再把圆截面切成小方块，数拧过单位角的力矩',
    p3: '空心、实心都切成水平小条，最外层应力一样大时的弯矩之比；一样重定内径',
    p4: '沿两条斜边和厚度把纸切成小块，直接加出抗弯刚度，换两种纸宽，也算过连纸厚在内的，都一样；长度由逐步积分的垂下距离用二分法反推',
  },
  compute() {
    const strong = 3;
    const metal = 1;
    const quartz = metal / Math.sqrt(strong); // 截面积和能扛的应力成反比
    const wires = twist(quartz) / twist(metal);

    const inner = Math.sqrt(10 ** 2 - 5 ** 2); // 面积和半径 5 的实心圆一样
    const rods = rodBreaks(10, inner) / rodBreaks(5, 0);
    check(rods > 2, '比伽利略说的大');

    const [stiff = NaN, long = NaN] = paper();
    return {
      p1: { type: 'choice', value: willow() },
      p2: { type: 'number', value: wires },
      p3: { type: 'number', value: rods },
      p4: { type: 'tuple', value: [stiff, long] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
