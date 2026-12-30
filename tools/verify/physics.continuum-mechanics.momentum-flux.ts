// 独立验算 physics.continuum-mechanics.momentum-flux 的 p1–p4（简单题、中等题）。
// 不引讲解的弯曲流线、动量账、风车上限的式子：斜风里的球由三个力平不平、空气往哪边拨来判；
// 泥流横着切成窄条，一条一条地加水面抬高多少，再试流速，然后让一团泥沿坡一步一步往上滑，看停在多高；关阀门的管子当成一串用弹簧连着的小水块，撞上阀门后一步一步地算；
// 直升机由「每秒推下去多少动量」「每秒给空气多少动能」两件事试出面积。p2、p3、p4 各用第二种办法再算一遍。
// 单独运行：npx tsx tools/verify/physics.continuum-mechanics.momentum-flux.ts

import { fileURLToPath } from 'node:url';
import { rootsOf, runVerification, type Verification } from './lib.ts';
import { agree, check } from './physics.newtonian-mechanics._nm.ts';

const G = 9.8;

/** 斜风里的乒乓球。风与水平方向成 tilt 角往右上吹，球重取 1。 */
function ball(): number[] {
  const choices: number[] = [];
  const tilts = [30, 50, 70, 85].map((deg) => (deg * Math.PI) / 180);

  // A：一条宽 4 厘米的气带，弯成半径 R 的弧，横着一层一层加「质量乘向心加速度」，得两侧压强差。
  // 把 R 一路放大到几乎是直的，压强差应当照比例缩到零，和风多快无关（不计空气的重量）
  const acrossBand = (speed: number, radius: number): number => {
    let p = 0;
    const strips = 1000;
    for (let i = 0; i < strips; i++) p += ((1.2 * speed ** 2) / (radius + (0.04 * (i + 0.5)) / strips)) * (0.04 / strips);
    return p;
  };
  const straightSame = [5, 15, 40].every((u) => acrossBand(u, 1e6) < 1e-4 && acrossBand(u, 1e6) < 1e-4 * acrossBand(u, 1));
  if (straightSame) choices.push(1);

  // B：「风里快，压强就一定比屋里低」。A 成立时，风里的压强和屋里一样，B 就错
  if (!straightSame) choices.push(2);

  // C、D：球停着，风给球的力必须正好是竖直向上的 1。把它分成顺风、横风两份
  const parts = tilts.map((a) => ({ along: Math.sin(a), across: Math.cos(a) })); // 横风的一份朝左上方
  const residual = tilts.map((a) => {
    // 只许有顺风的一份，大小随便挑，剩下的合力最小能到多少
    let least = Infinity;
    for (let f = 0; f <= 5; f += 1e-3) least = Math.min(least, Math.hypot(f * Math.cos(a), f * Math.sin(a) - 1));
    return least;
  });
  // 空气受的是反过来的力，横着的一份朝右下方：风被拨得往下偏
  if (parts.every((p) => p.across > 0)) choices.push(3);
  if (residual.every((r) => r < 1e-2)) choices.push(4);

  // E：每个倾角下，在顺风、横风两份的格子里找让球停住的一组，再合成一个力，看几个倾角的合力是不是同一个
  const holding = tilts.map((a) => {
    let best = { miss: Infinity, x: 0, y: 0 };
    for (let i = 0; i <= 1000; i++) {
      for (let j = 0; j <= 1000; j++) {
        const x = (i * Math.cos(a) - j * Math.sin(a)) / 1000;
        const y = (i * Math.sin(a) + j * Math.cos(a)) / 1000;
        const miss = Math.hypot(x, y - 1);
        if (miss < best.miss) best = { miss, x, y };
      }
    }
    return best;
  });
  if (holding.every((h) => h.miss < 2e-3 && Math.hypot(h.x - holding[0].x, h.y - holding[0].y) < 4e-3)) choices.push(5);
  return choices;
}

/** 泥流过弯：横着谷切成窄条，每条水面的坡度，等于「往弯里拉的加速度」比 g；抬高的总数正好是 12 米。再求迎面冲坡爬多高（米）。 */
function mudflow(): number {
  const rise = (v: number, radiusAt: (y: number) => number): number => {
    const strips = 4000;
    const dy = 40 / strips;
    let h = 0;
    for (let i = 0; i < strips; i++) {
      const r = radiusAt(180 + (i + 0.5) * dy);
      // 角速度 v/r，向心加速度 ω²r
      const omega = v / r;
      h += ((omega * omega * r) / G) * dy;
    }
    return h;
  };
  const v = rootsOf((u) => rise(u, () => 200) - 12, 1, 100)[0];
  // 第二种办法：贴着谷底的一块水平泥柱，两头的静压差乘面积，等于质量乘向心加速度
  const rho = 1800;
  const push = rho * G * 12;
  const mass = rho * 40;
  agree(v, rootsOf((u) => push - (mass * u * u) / 200, 1, 100)[0], '泥流：横着一根泥柱的牛顿第二定律', 1e-6);
  // 半径不当成处处 200 米，差别应当很小
  const varying = rootsOf((u) => rise(u, (r) => r) - 12, 1, 100)[0];
  check(Math.abs(varying - v) / v < 0.005, '泥流：半径取常数的误差不到千分之五');
  // 冲坡：一团泥以 v 滑上没有摩擦的斜坡，一小步一小步地算，坡陡坡缓、g 大 g 小都试
  const climb = (g: number, slope: number): number => {
    // 弯道上的坡度也用同一个 g：每条水面抬高 v²/(rg) 乘宽
    let speed = rootsOf((u) => ((u * u) / 200 / g) * 40 - 12, 0.01, 200)[0];
    const dt = 1e-4;
    let height = 0;
    while (speed > 0) {
      const next = speed - g * Math.sin(slope) * dt;
      height += ((speed + next) / 2) * Math.sin(slope) * dt;
      speed = next;
    }
    return height;
  };
  const heights = [climb(G, 0.3), climb(G, 1), climb(1.62, 0.6)];
  // 第二种办法：每千克泥的动能全换成重力势能
  const top = (0.5 * v * v) / G;
  for (const h of heights) agree(h, top, '泥流：沿坡一步一步滑，和动能换高度', 1e-3);
  check(top > 25, '泥流：高过 25 米，那户人家躲不过');
  return top;
}

/** 水锤：一串小水块用硬弹簧连着，以每秒 1 米一起往阀门撞。弹簧的硬度由「消息每秒走 1280 米」定，量阀门受的力。单位：大气压。 */
function hammer(): number {
  const rho = 1000;
  const c = 1280;
  const v = 1;
  const atm = 1.01e5;
  const cells = 1200;
  const dx = 1;
  const m = rho * dx; // 每平方米截面上一块的质量
  const k = (rho * c * c) / dx;
  const u = new Float64Array(cells);
  const w = new Float64Array(cells).fill(v);
  const dt = (0.2 * dx) / c;
  const total = (0.8 * cells * dx) / c;
  const steps = Math.round(total / dt);
  let impulse = 0;
  let counted = 0;
  for (let s = 0; s < steps; s++) {
    // 块 0 挨着阀门；u 是往阀门方向走了多少。弹簧被压短多少，就推多大的力
    for (let i = 0; i < cells; i++) {
      const towardValve = k * (i === 0 ? u[0] : u[i] - u[i - 1]);
      const behind = i === cells - 1 ? 0 : k * (u[i + 1] - u[i]);
      w[i] += ((behind - towardValve) / m) * dt;
    }
    for (let i = 0; i < cells; i++) u[i] += w[i] * dt;
    if (s > steps / 10) {
      impulse += k * u[0] * dt;
      counted += dt;
    }
  }
  const chain = impulse / counted / atm;
  // 第二种办法：一秒钟里停下来的水，丢掉的动量全由阀门多出来的压强给
  const ledger = (rho * c * v) / atm;
  agree(chain, ledger, '水锤：弹簧串和动量账', 5e-3);
  // 消息迎着水流跑，每秒扫过的水比 1280 米多出 1 米；算进去也不改两位有效数字
  check(((rho * (c + v) * v) / atm).toPrecision(2) === ledger.toPrecision(2), '水锤：1280 米从管子上量还是从水里量，都不改答案');
  return ledger;
}

/** 直升机：给定面积，试出下方气流的速度 w，使推力正好等于重量；再看每秒要给空气多少动能。单位平方米。 */
function helicopter(): number {
  const rho = 1.2;
  const weight = 128 * G;
  const power = (area: number): number => {
    // 盘处风速 u 先随便设：每秒压下去 rho·area·u 公斤，动量账定出远处的 w，能量账要求 推力 × u = 每秒多出来的动能
    const wake = (u: number): number => weight / (rho * area * u);
    const u = rootsOf((x) => weight * x - 0.5 * rho * area * x * wake(x) ** 2, 0.01, 50, 20000)[0];
    return weight * u;
  };
  const area = rootsOf((a) => power(a) - 750, 10, 5000)[0];
  // 第二种办法：盘面两侧压强差。上方：静止空气到盘前；下方：盘后到远处，两段各用一次伯努利
  const u = 750 / weight; // 推力 × 盘处风速 = 功率
  const far = 2 * u;
  const jump = 0.5 * rho * far * far;
  agree(area, weight / jump, '直升机：盘两面的压强差乘面积等于重量', 1e-6);
  check(power(area * 1.1) < 750 && power(area * 0.9) > 750, '直升机：面积越大越省力');
  check(Math.abs(power(1280) - 800) < 5, '直升机：1280 平方米要约 800 瓦');
  return area;
}

export const verification: Verification = {
  lesson: 'physics.continuum-mechanics.momentum-flux',
  notes: {
    p1: 'A、B 看直的气带横着有没有压强差；C、D 在风斜 30、50、70、85 度时看球的力平不平；E 在每个倾角下找出让球停住的两份力，看合力是不是同一个',
    p2: '谷切成 4000 条，一条一条加水面抬高，试流速，另用一根横着的泥柱核；再让泥沿没有摩擦的坡一步一步滑到停，坡度、g 各换几个，另用动能换高度',
    p3: '1200 块小水块用弹簧连着撞阀门，量阀门受的平均力；另数一秒钟停下来多少水',
    p4: '给定面积试气流速度，再试面积让功率正好 750 瓦；另用盘两面的压强差',
  },
  compute() {
    return {
      p1: { type: 'choice', value: ball() },
      p2: { type: 'number', value: mudflow() },
      p3: { type: 'number', value: hammer() },
      p4: { type: 'number', value: helicopter() },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
