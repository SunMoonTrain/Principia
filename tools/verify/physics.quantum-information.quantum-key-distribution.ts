// 独立验算 physics.quantum-information.quantum-key-distribution 的 p1–p4（简单题、中等题）。
// 只按题干算（npm run statements 导出的题面），算完后由 runVerification 读标准答案比对。
// 选择题不套讲解的 1 − h(Qz) − h(Qx)：把她手里的密度算符写出来求本征值，再扫遍两组错误率相同的全部状态，取最坏的一种。
// 单独运行：npx tsx tools/verify/physics.quantum-information.quantum-key-distribution.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen } from './physics.electromagnetism._es.ts';

type Matrix = number[][];

const at = (m: Matrix, i: number, j: number): number => (m[i] as number[])[j] as number;

/** 实对称矩阵的本征值（雅可比转动）。 */
function eigenvalues(input: Matrix): number[] {
  const n = input.length;
  let a = input.map((row) => [...row]);
  for (let sweep = 0; sweep < 60; sweep++) {
    let off = 0;
    for (let p = 0; p < n; p++) {
      for (let q = p + 1; q < n; q++) {
        const x = at(a, p, q);
        off += x * x;
        if (Math.abs(x) < 1e-18) continue;
        const angle = 0.5 * Math.atan2(2 * x, at(a, q, q) - at(a, p, p));
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        const turned = a.map((row) => {
          const r = [...row];
          r[p] = c * (row[p] as number) - s * (row[q] as number);
          r[q] = s * (row[p] as number) + c * (row[q] as number);
          return r;
        });
        a = turned.map((row, i) => row.map((v, j) => {
          if (i === p) return c * v - s * at(turned, q, j);
          if (i === q) return s * at(turned, p, j) + c * v;
          return v;
        }));
      }
    }
    if (off < 1e-26) break;
  }
  return a.map((_, i) => at(a, i, i));
}
/** 一组不小于 0 的数的熵，以比特为单位；总和不必是 1。 */
const entropy = (ps: number[]): number => ps.reduce((t, p) => (p > 1e-14 ? t - p * Math.log2(p) : t), 0);

const r2 = Math.SQRT1_2;
/** 四种贝尔态在 |00>、|01>、|10>、|11> 上的振幅。 */
const bell: Matrix = [[r2, 0, 0, r2], [r2, 0, 0, -r2], [0, r2, r2, 0], [0, r2, -r2, 0]];

/** 直组：甲的位，给定她的系统时还剩的不确定，减去给定乙的读数时还剩的不确定。各配一个正交记号的纯态。 */
function kept(lambda: number[]): { rate: number; qz: number; qx: number } {
  const amp = (a: number, b: number, e: number): number => Math.sqrt(lambda[e] as number) * at(bell, e, 2 * a + b);
  const hers = (a: number): Matrix =>
    [0, 1, 2, 3].map((e) => [0, 1, 2, 3].map((f) => amp(a, 0, e) * amp(a, 0, f) + amp(a, 1, e) * amp(a, 1, f)));
  const [r0, r1] = [hers(0), hers(1)];
  const both = r0.map((row, i) => row.map((v, j) => v + at(r1, i, j)));
  const hidden = entropy(eigenvalues(r0)) + entropy(eigenvalues(r1)) - entropy(eigenvalues(both));
  const p = (a: number, b: number): number => [0, 1, 2, 3].reduce((t, e) => t + amp(a, b, e) ** 2, 0);
  const joint = [p(0, 0), p(0, 1), p(1, 0), p(1, 1)];
  const bob = [p(0, 0) + p(1, 0), p(0, 1) + p(1, 1)];
  // 斜组相反：甲读 +、乙读 − 和倒过来
  const cross = (s: number, t: number): number =>
    [0, 1, 2, 3].reduce((sum, e) => sum + ((amp(0, 0, e) + t * amp(0, 1, e) + s * amp(1, 0, e) + s * t * amp(1, 1, e)) / 2) ** 2, 0);
  return { rate: hidden - (entropy(joint) - entropy(bob)), qz: p(0, 1) + p(1, 0), qx: cross(1, -1) + cross(-1, 1) };
}
/** 两组错误率取定，扫两组都错的那一种占几成，取留下最少的。 */
function worst(qz: number, qx: number, steps = 4000): number {
  const lo = Math.max(0, qz + qx - 1);
  const hi = Math.min(qz, qx);
  let least = Infinity;
  for (let k = 0; k <= steps; k++) {
    const both = lo + ((hi - lo) * k) / steps;
    const r = kept([1 - qz - qx + both, qx - both, qz - both, both].map((v) => Math.max(0, v)));
    check(Math.abs(r.qz - qz) < 1e-9 && Math.abs(r.qx - qx) < 1e-9, 'p2：两组错误率和题面一致');
    least = Math.min(least, r.rate);
  }
  return least;
}

const num = (w: string): number[] => [...w].map((c) => c.charCodeAt(0) - 65);
const word = (v: number[]): string => v.map((x) => String.fromCharCode(65 + (((x % 26) + 26) % 26))).join('');
const minus = (a: string, b: string): string => {
  const y = num(b);
  return word(num(a).map((x, i) => x - (y[i] as number)));
};
/** 欧洲各国首都的英文名（含常见的另一种拼法和已经不用的），去掉空格，长度不限。 */
const capitals = `AMSTERDAM ANDORRALAVELLA ANKARA ASTANA ATHENS BAKU BELGRADE BERLIN BERN BERNE BONN BRATISLAVA BRUSSELS BUCHAREST
BUDAPEST CHISINAU COPENHAGEN DUBLIN HELSINKI KIEV KYIV LISBON LJUBLJANA LONDON LUXEMBOURG MADRID MINSK MONACO MOSCOW NICOSIA
OSLO PARIS PODGORICA PRAGUE PRISTINA REYKJAVIK RIGA ROME SANMARINO SARAJEVO SKOPJE SOFIA STOCKHOLM TALLINN TBILISI TIRANA
VADUZ VALLETTA VATICAN VIENNA VILNIUS WARSAW YEREVAN ZAGREB`.split(/\s+/);

export const verification: Verification = {
  lesson: 'physics.quantum-information.quantum-key-distribution',
  notes: {
    p1: '（1）十段一百公里逐段乘百分之一，每个到得了的机会 1e-20，平均要放 1e20 个，除以每秒 1e10 个、再除以一年的秒数，得 316.9 年。（2）每个只走 500 公里，机会 1e-10，每秒 1e10 个，平均等 1 秒。照题面三位有效数字填进去判对。',
    p2: '不套讲解的式子：对四种贝尔态的混合写出她手里的密度算符，雅可比法求本征值，算甲的位对她还剩的不确定减去改错的花费；两组错误率取定后，扫「两组都错」占的份额 4001 个值，取最小。四天依次 0.515、0、0.205、−0.021，平均都过 11%、都作废，丢错的是第一、第三天。E：平均不过 11% 的成绩单，用同一个办法粗扫一遍，再直接用两项熵细扫一遍，最少的在两组都是 11% 处，还剩 0.00017，没有一张是一位也不剩的。选 A、C。',
    p3: '两封密文相减，密钥消掉，剩下两个首都名字逐个字母的差。把欧洲各国首都六个字母的英文名两两相减全试，只有 MOSCOW、LONDON 对得上，次序也定下。反推密钥 QXJZLB，第三封是 REPEAT。',
    p4: '（1）一夜 2.7e6 位，占整场 1.6e10 位的几分之几，乘 4500 秒，0.759 秒。（2）42720 位，一秒一秒攒，4.75 秒。（3）每秒的视频位数除以 128，27778 位，即 2.78 万位。',
  },
  compute() {
    // ---------- p1 ----------
    let reach = 1;
    for (let k = 0; k < 10; k++) reach /= 100;
    const years = 1 / reach / 1e10 / 3.156e7;
    let half = 1;
    for (let k = 0; k < 5; k++) half /= 100;
    const seconds = 1 / half / 1e10;

    // ---------- p2 ----------
    const days: [number, number][] = [[0.96, 0.96], [0, 0.5], [0, 0.24], [0.09, 0.14]];
    const left = days.map(([qz, qx]) => worst(qz, qx));
    check(Math.abs(left[1] as number) < 1e-9, 'p2：第二天恰好一点不剩');
    // 两组对调，结论不变
    days.forEach(([qz, qx], i) => agree(worst(qx, qz), left[i] as number, 'p2：两组对调'));
    // 乙的规矩：平均过 11% 就作废
    const dropped = days.map(([qz, qx]) => (qz + qx) / 2 > 0.11);
    const wronglyDropped = left.map((r, i) => dropped[i] === true && r > 1e-9);
    // E：规矩留下来的成绩单里，有没有一位也不剩的。先用密度算符粗扫，再用两项熵细扫
    let leastKept = Infinity;
    for (let a = 0; a <= 22; a++) for (let b = 0; a + b <= 22; b++) leastKept = Math.min(leastKept, worst(a / 100, b / 100, 100));
    let leastFine = Infinity;
    for (let a = 0; a <= 2200; a++) {
      for (let b = 0; a + b <= 2200; b++) {
        const [x, y] = [a / 10000, b / 10000];
        leastFine = Math.min(leastFine, 1 - entropy([x, 1 - x]) - entropy([y, 1 - y]));
      }
    }
    agree(leastKept, leastFine, 'p2：两种扫法最少的一样');
    const keepsEmpty = leastKept <= 0;

    // ---------- p3 ----------
    const [first, second, third] = ['CLBBZX', 'BLWCZO', 'HBYDLU'] as [string, string, string];
    const six = capitals.filter((c) => c.length === 6);
    const fits = six.flatMap((a) => six.filter((b) => minus(a, b) === minus(first, second)).map((b) => [a, b] as [string, string]));
    check(fits.length === 1, 'p3：只有一对首都对得上');
    const [a, b] = fits[0] as [string, string];
    const key = minus(first, a);
    check(key === minus(second, b), 'p3：两封反推出同一页密钥');

    // ---------- p4 ----------
    const videoBits = 2e9 * 8;
    const night = 300 * 9000;
    let gathered = 0;
    let wait = 0;
    while (gathered + 9000 <= 5340 * 8) {
      gathered += 9000;
      wait += 1;
    }
    wait += (5340 * 8 - gathered) / 9000;

    return {
      p1: { type: 'tuple', value: [years, seconds] },
      p2: { type: 'choice', value: chosen([...wronglyDropped, keepsEmpty]) },
      p3: { type: 'sequence', value: [...minus(third, key)] },
      p4: { type: 'tuple', value: [(night / videoBits) * 75 * 60, wait, videoBits / (75 * 60) / 128 / 1e4] },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
