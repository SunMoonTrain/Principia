// 独立验算 physics.astrophysics.jeans-instability 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/physics.astrophysics.jeans-instability.ts
// 不套讲解的式子：临界波长由数值得到：把正弦起伏切成薄片，引力由各片的面密度一片一片加出来，压强的推由相邻两片的密度差算出，
// 对波长二分，求推和拉正好打平的那一个；塌缩的时间由最外一层的运动方程积分得到；散热的门槛对温度、对发光的份额二分。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

function check(cond: boolean, what: string): void {
  if (!cond) throw new Error(`检查不通过：${what}`);
}

const G = 6.674e-11;
const KB = 1.381e-23;
const MBAR = 2.33 * 1.661e-27;
const M_SUN = 1.989e30;
const M_JUP = 1.898e27;
const YEAR = 3.156e7;
const SIGMA = 5.670374e-8;

/** 对单调的函数 f 二分求零点；lo、hi 两端异号，按对数取中点。 */
function solve(f: (x: number) => number, lo: number, hi: number): number {
  let [a, b] = [lo, hi];
  const sign = Math.sign(f(a));
  check(sign * f(b) < 0, '二分的两端异号');
  for (let i = 0; i < 200; i++) {
    const m = Math.sqrt(a * b);
    if (Math.sign(f(m)) === sign) a = m;
    else b = m;
  }
  return Math.sqrt(a * b);
}

/**
 * 密度 rho、声速 c、波长 length 的正弦起伏，在四分之一波长处压强的推和引力的拉之比（只算起伏自己的引力）。
 * 一个波长切成 n 片；x 处的引力等于右边各片减左边各片面密度的 2πG 倍，再减去一个波长里的平均（周期的起伏没有整体的引力）。
 */
function pushOverPull(rho: number, c: number, length: number, n = 4000): number {
  const h = length / n;
  const eps = 1e-6;
  const extra = Array.from({ length: n }, (_, i) => rho * eps * Math.cos((2 * Math.PI * (i + 0.5)) / n));
  const field: number[] = [];
  let left = 0;
  for (const e of extra) {
    left += e * h;
    field.push(-4 * Math.PI * G * left);
  }
  const mean = field.reduce((a, b) => a + b, 0) / n;
  const q = n / 4;
  const pull = -(field[q - 1] - mean);
  const push = (-(c ** 2) * (extra[q] - extra[q - 1])) / h / rho;
  return push / pull;
}

/** 推、拉打平的波长。 */
function critical(rho: number, c: number): number {
  const f = (length: number): number => pushOverPull(rho, c, length) - 1;
  const guess = c / Math.sqrt(G * rho);
  return solve(f, guess / 10, guess * 10);
}

const ballVolume = (radius: number): number => (4 / 3) * Math.PI * radius ** 3;

/** 压强不计，均匀球从静止塌到中心要多久：最外一层 r'' = −GM/r²；用 r = R sin²(s) 换掉时间，避开两端的奇点。 */
function collapse(mass: number, radius: number): number {
  // v = sqrt(2GM(1/r − 1/R))，dt = −dr/v；n 段中点求积
  const n = 4000;
  let t = 0;
  for (let i = 0; i < n; i++) {
    const s = ((i + 0.5) / n) * (Math.PI / 2);
    const r = radius * Math.sin(s) ** 2;
    const dr = radius * 2 * Math.sin(s) * Math.cos(s) * (Math.PI / 2 / n);
    t += dr / Math.sqrt(2 * G * mass * (1 / r - 1 / radius));
  }
  return t;
}

/** 等温声速 */
const cold = (temp: number): number => Math.sqrt((KB * temp) / MBAR);

/** 直径等于临界波长、质量 mass、温度 temp 的球的半径。 */
function edge(mass: number, temp: number): number {
  const c = cold(temp);
  return solve((r) => 2 * r - UNIT * c * Math.sqrt(ballVolume(r) / (G * mass)), 1e6, 1e20);
}

/** 临界波长以 c/√(Gρ) 为单位的倍数，数值得到。 */
const UNIT = critical(1.2, 343) / (343 / Math.sqrt(G * 1.2));

/** 每秒要散的热除以至多散得掉的热：一个塌缩时间里放出均匀球的引力势能，表面照黑体发光。 */
function load(mass: number, temp: number, share: number): number {
  const r = edge(mass, temp);
  const heat = (0.6 * G * mass ** 2) / r / collapse(mass, r);
  return heat / (share * 4 * Math.PI * r ** 2 * SIGMA * temp ** 4);
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.jeans-instability',
  notes: {
    p1: '推、拉由切成 4000 片的正弦起伏数值加出来，对波长二分；球的质量由体积直接算。',
    p2: '五个选项各改密度、温度、大小，重算临界波长，和新的大小比；B 照单原子气体绝热压缩。γ 取 7/5 时 B 仍不塌。',
    p3: '对温度二分，求 2003 年量到的质量、半径正好在门槛上；塌缩时间由最外一层的运动积分。',
    p4: '每秒要散的热由均匀球的引力势能除以数值积分的塌缩时间得到。题面给的 2.1 个木星重当作 10 K、发光不打折时的门槛，对温度和发光的份额各二分一次。不用 2.1、从常量一路算的结果见 JI_DEBUG。',
  },
  compute() {
    check(Math.abs(UNIT / Math.sqrt(Math.PI) - 1) < 1e-5, '临界波长是 c·√(π/(Gρ))');

    // p1
    const air = critical(1.2, 343);
    const p1 = [air / 1e7, ((1.2 * ballVolume(air / 2)) / 5.972e24) * 100];
    check(air / 1e7 > 1.27 && p1[1] < 100, 'p1 比地球宽，比地球轻');

    // p2：一开始密度 1、温度 1、大小等于临界波长
    const start = critical(1, 1);
    const collapses = (rho: number, temp: number, size: number): boolean => size * start > critical(rho, Math.sqrt(temp)) * (1 + 1e-6);
    const hot = (gamma: number): number => 8 ** (gamma - 1);
    check(!collapses(8, hot(7 / 5), 0.5), 'p2 B 换成双原子气体也不塌');
    const options = [
      collapses(8, 1, 0.5),
      collapses(8, hot(5 / 3), 0.5),
      collapses(1 / 8, 1, 2),
      collapses(1 / 2, 1, 1),
      collapses(1, 2, 1),
    ];
    const p2 = options.flatMap((v, i) => (v ? [i + 1] : []));

    // p3
    const mass = 1.6 * M_SUN;
    const radius = 1.5e15;
    const rho = mass / ballVolume(radius);
    const p3 = [solve((t) => critical(rho, cold(t)) - 2 * radius, 1, 1000), collapse(mass, radius) / YEAR / 1e4];

    // p4
    const small = 2.1 * M_JUP;
    const big = 7 * M_JUP;
    const base = load(small, 10, 1);
    check(Math.abs(base - 1) < 0.1, 'p4 10 K 时 2.1 个木星重大致就在门槛上');
    const p4 = [solve((t) => load(big, t, 1) - base, 1, 1e5), solve((e) => load(big, 10, e) - base, 1e-6, 1) * 100];

    if (process.env.JI_DEBUG) {
      const direct = {
        smallest: solve((m) => load(m * M_JUP, 10, 1) - 1, 1e-3, 1e3),
        temp: solve((t) => load(big, t, 1) - 1, 1, 1e5),
        share: solve((e) => load(big, 10, e) - 1, 1e-6, 1) * 100,
      };
      console.log({ UNIT, p1, p2, p3, p4, base, direct });
    }
    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'tuple', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(verification.compute()));
  process.exitCode = runVerification(verification) ? 0 : 1;
}
