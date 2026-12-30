// 独立验算 physics.continuum-mechanics.kelvin-circulation 的 p1–p4（简单题、中等题）。
// 不引讲解的环量定理和现成的公式：水涡芯外的快慢，由「两根小木条钉成的十字平均不转」一层一层往里推；
// 勺子的漩涡，把几种候选的芯子各当成一条线，用毕奥-萨伐尔的积分算出流场，沿小圈量环量，看说不说得通；
// 两只烟圈用细圈的互相带动一步一步算（椭圆积分直接数值求），另用两对直涡旋再算一遍；
// 风暴把一圈空气从外往里一步一步拉，只加地球转动的偏转力，再试出起点的半径。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.kelvin-circulation.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

type Vec = [number, number, number];

/** 达·芬奇的水涡：外面一片走完一圈，里面一片走几圈。 */
function leaves(): number {
  // 十字的横臂跟着 v/r 转，竖臂跟着 dv/dr 转，平均不转就是两样相加为零；从 10 厘米一小层一小层推到 2 厘米
  const steps = 20000;
  const h = (2 - 10) / steps;
  let r = 10;
  let v = 1;
  for (let i = 0; i < steps; i++) {
    const mid = v + (h / 2) * (-v / r);
    v += h * (-mid / (r + h / 2));
    r += h;
  }
  agree(v, 5, '水涡：里面的速度是外面的几倍', 1e-6);
  // 照这两个速度各自一小步一小步地绕，数圈
  const lapsOf = (speed: number, radius: number, time: number): number => {
    let angle = 0;
    const n = 1000;
    for (let i = 0; i < n; i++) angle += ((speed / radius) * time) / n;
    return angle / (2 * Math.PI);
  };
  const time = (2 * Math.PI * 10) / 1;
  agree(lapsOf(1, 10, time), 1, '水涡：外面一片正好一圈', 1e-9);
  return Math.round(lapsOf(v, 2, time) * 1e6) / 1e6;
}

/** 一条折线芯子（强度 1）在 at 处带出的速度，中点法。芯子略微加粗，免得除以零。 */
function induced(line: Vec[], at: Vec): Vec {
  const out: Vec = [0, 0, 0];
  for (let i = 0; i + 1 < line.length; i++) {
    const a = line[i];
    const b = line[i + 1];
    const d: Vec = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const s: Vec = [at[0] - (a[0] + b[0]) / 2, at[1] - (a[1] + b[1]) / 2, at[2] - (a[2] + b[2]) / 2];
    const c = 4 * Math.PI * (s[0] ** 2 + s[1] ** 2 + s[2] ** 2 + 1e-8) ** 1.5;
    out[0] += (d[1] * s[2] - d[2] * s[1]) / c;
    out[1] += (d[2] * s[0] - d[0] * s[2]) / c;
    out[2] += (d[0] * s[1] - d[1] * s[0]) / c;
  }
  return out;
}

/** 沿一个水平小圈（逆时针，从上往下看）量环量。 */
function around(line: Vec[], centre: Vec, radius: number): number {
  const n = 120;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * (i + 0.5)) / n;
    const u = induced(line, [centre[0] + radius * Math.cos(t), centre[1] + radius * Math.sin(t), centre[2]]);
    sum += (-u[0] * Math.sin(t) + u[1] * Math.cos(t)) * ((2 * Math.PI * radius) / n);
  }
  return sum;
}

/** 勺子拖出的两个漩涡。长度以厘米计，水面是 z = 0，水面下为负；平的水面用上下对称的镜像代替。 */
function spoon(): number[] {
  const straight = (x: number, from: number, to: number, n: number): Vec[] =>
    Array.from({ length: n + 1 }, (_, i): Vec => [x, 0, from + ((to - from) * i) / n]);
  // 盘子最深只到 5 厘米。抽出以后，5 厘米以下的水平小圈从来没有被盘子边切过，水原来不动，那里的环量该是零
  const deepIsStill = (line: Vec[][]): boolean =>
    [-8, -30, -90].every((z) => Math.abs(line.reduce((s, l) => s + around(l, [5, 0, z], 1), 0)) < 0.03);
  // 流场说得通：同一高度，绕着芯子的小圈大一点小一点（中间的水不自转），量出来该一样
  const consistent = (line: Vec[][], z: number): boolean => {
    const [a, b] = [0.5, 1.5].map((r) => line.reduce((s, l) => s + around(l, [5, 0, z], r), 0));
    return Math.abs(a - b) < 0.04;
  };
  // 每个候选连同水面上的镜像。A：两根通到池底（底也当成平壁，镜像一直接下去）
  const toBottom = [straight(5, -900, 900, 36000), straight(-5, 900, -900, 36000)];
  const stub = [straight(5, -4, 4, 1600), straight(-5, 4, -4, 1600)];
  const skin = [straight(5, -0.2, 0.2, 400), straight(-5, 0.2, -0.2, 400)];
  const bow = [Array.from({ length: 3001 }, (_, i): Vec => [5 * Math.cos((2 * Math.PI * i) / 3000), 0, 5 * Math.sin((2 * Math.PI * i) / 3000)])];

  const ok = (line: Vec[][], z: number): boolean => consistent(line, z) && deepIsStill(line);
  const choices: number[] = [];
  if (ok(toBottom, -1)) choices.push(1);
  if (ok(stub, -3.5)) choices.push(2);
  if (ok(skin, -0.15)) choices.push(3);
  if (ok(bow, -0.05)) choices.push(4);
  // E 也要池底的水绕着转，和「5 厘米以下的小圈环量是零」相抵
  if (!deepIsStill(bow)) choices.push(5);

  check(consistent(toBottom, -1) && !deepIsStill(toBottom), '勺子：通到池底的芯子只坏在底下的水不该转');
  const right = around(bow[0], [5, 0, 0], 0.5);
  const left = around(bow[0], [-5, 0, 0], 0.5);
  check(Math.abs(right + left) < 1e-6 && Math.abs(Math.abs(right) - 1) < 0.02, '勺子：弯弓的两头转向相反，强度一样');
  return choices;
}

interface Ring {
  z: number;
  r: number;
}

/** 两只一样的细烟圈。芯子的体积不变；圈与圈之间照整圈的积分互相带动。 */
function smokeRings(): number[] {
  const core0 = 0.05;
  // 半径 s.r、强度 1 的圈在 (z, r) 处带出的速度：绕一圈直接加
  const pull = (s: Ring, z: number, r: number): [number, number] => {
    const n = 200;
    let uz = 0;
    let ur = 0;
    for (let i = 0; i < n; i++) {
      const t = (2 * Math.PI * (i + 0.5)) / n;
      const c = (s.r * ((2 * Math.PI) / n)) / (4 * Math.PI * ((z - s.z) ** 2 + r * r + s.r * s.r - 2 * r * s.r * Math.cos(t)) ** 1.5);
      uz += c * (s.r - r * Math.cos(t));
      ur += c * (z - s.z) * Math.cos(t);
    }
    return [uz, ur];
  };
  const own = (r: number): number => (Math.log((8 * r) / (core0 / Math.sqrt(r))) - 0.25) / (4 * Math.PI * r);
  const rate = (p: Ring[]): Ring[] =>
    p.map((me, i) => {
      const [uz, ur] = pull(p[1 - i], me.z, me.r);
      return { z: uz + own(me.r), r: ur };
    });
  const flat = (p: Ring[]): Ring[] => {
    // 竖切一刀：每只圈是上下两根转向相反的直涡旋
    return p.map((me, i) => {
      const o = p[1 - i];
      const dz = me.z - o.z;
      const near = dz * dz + (me.r - o.r) ** 2;
      const far = dz * dz + (me.r + o.r) ** 2;
      const k = 1 / (2 * Math.PI);
      return { z: k / (2 * me.r) + k * ((o.r - me.r) / near + (o.r + me.r) / far), r: k * (dz / near - dz / far) };
    });
  };

  const run = (f: (p: Ring[]) => Ring[]): { passes: number; shrank: boolean; faster: boolean; gapMax: number } => {
    let p: Ring[] = [
      { z: 0, r: 1 },
      { z: 1, r: 1 },
    ];
    const dt = 0.004;
    const add = (a: Ring[], b: Ring[], h: number): Ring[] => a.map((x, i) => ({ z: x.z + h * b[i].z, r: x.r + h * b[i].r }));
    const start = f(p);
    let passes = 0;
    let gapMax = 0;
    let shrank = false;
    let faster = false;
    for (let s = 0; s < 12000 && passes < 4; s++) {
      const k1 = f(p);
      const k2 = f(add(p, k1, dt / 2));
      const next = add(p, k2, dt);
      if ((next[0].z - next[1].z) * (p[0].z - p[1].z) < 0) {
        passes++;
        if (passes === 1) {
          // 后一只（0 号）追上的那一刻：比前一只小，也比出发时快
          shrank = next[0].r < next[1].r && next[0].r < 1;
          faster = k1[0].z > start[0].z && k1[0].z > k1[1].z;
        }
      }
      gapMax = Math.max(gapMax, Math.abs(next[0].z - next[1].z));
      p = next;
    }
    return { passes, shrank, faster, gapMax };
  };

  const thin = run(rate);
  const lines = run(flat);
  const choices: number[] = [];
  const again = (w: typeof thin): boolean => w.passes >= 4 && w.gapMax < 3;
  if ([thin, lines].every((w) => again(w) && w.shrank && w.faster)) choices.push(1);
  if (thin.passes === 1 && !thin.shrank) choices.push(2);
  if (thin.passes === 0 && thin.gapMax < 1.01) choices.push(3);
  if (thin.passes === 0 && thin.gapMax > 3) choices.push(4);
  if (thin.passes === 0 && thin.gapMax <= 3 && thin.gapMax >= 1.01) choices.push(5);
  return choices;
}

/** 风暴「画眉」：一圈空气从半径 start 慢慢拉到 30 公里，风速从零长到多少。单位公里。 */
function vamei(): number {
  const spin = 7.29e-5 * Math.sin((1.4 * Math.PI) / 180);
  const windAt = (start: number): number => {
    // 往里走的速度取每秒 1 米（多快不影响结果）；对数均匀地分步
    const steps = 4000;
    const q = Math.pow(30e3 / start, 1 / steps);
    let r = start;
    let v = 0;
    for (let i = 0; i < steps; i++) {
      const next = r * q;
      const mid = (r + next) / 2;
      const dt = r - next;
      // 偏转力 2·spin·1 推它往逆时针；半径变小还有 v/r·1 的一份
      const half = v + (dt / 2) * (2 * spin + v / r);
      v += dt * (2 * spin + half / mid);
      r = next;
    }
    return v;
  };
  const start = rootsOf((x) => windAt(x) - 30, 31e3, 5e6, 400)[0];
  // 第二种办法：不跟着地球转的人看，每千克空气的角动量不变
  const seen = (r: number, v: number): number => r * (v + spin * r);
  const other = rootsOf((x) => seen(x, 0) - seen(30e3, 30), 31e3, 5e6, 400)[0];
  agree(start, other, '风暴：一步一步拉，和角动量不变', 1e-5);
  // 忘了乘 2、忘了乘纬度的正弦、把原来那圈也当成没有转动，都不该落在两位有效数字里
  check(Math.abs(other * Math.SQRT2 - other) / other > 0.05, '风暴：差一个 2 会被判错');
  // 中心离赤道多远（公里）
  const toEquator = (6371 * 1.4 * Math.PI) / 180;
  check(toEquator > 150 && toEquator < 160 && start / 1000 > 4 * toEquator, '风暴：算出来的圈远远越过赤道');
  return start / 1000;
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.kelvin-circulation',
  notes: {
    p1: '由十字平均不转，从 10 厘米分 20000 层推到 2 厘米，得两处的速度，再各自数圈',
    p2: '五种样子各画成一条芯子，用毕奥-萨伐尔的积分算流场，量小圈的环量：大小圈该一样，5 厘米以下该是零',
    p3: '细圈（芯子取半径的 0.05）隔一个半径，互相带动用整圈的积分，算到穿过四次；另用两对直涡旋再算一遍',
    p4: '一圈空气从外往里分 4000 步拉，只加偏转力，试起点；另用不跟着地球转的角动量',
  },
  compute() {
    return {
      p1: { type: 'number', value: leaves() },
      p2: { type: 'choice', value: spoon() },
      p3: { type: 'choice', value: smokeRings() },
      p4: { type: 'number', value: vamei() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
