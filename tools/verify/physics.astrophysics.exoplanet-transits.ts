// 独立验算 physics.astrophysics.exoplanet-transits 的 p1–p4（简单题、中等题）。
// 不套讲解的公式：密度之比倒着求，由两个球的大小数被遮住的份额；朝向随机的两道题在球面上均匀撒点，直接看投影碰没碰上圆面；第七颗的周期把 1 到 3 的
// 整数对全部列出来，逐段对那张旧观测的表。
// 单独运行：npx tsx tools/verify/physics.astrophysics.exoplanet-transits.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, check, chosen, type V3 } from './physics.newtonian-mechanics._nm.ts';

const deg = Math.PI / 180;

/** 球面上均匀分布的 n 个方向（黄金角螺线）。 */
function* sphere(n: number): Generator<V3> {
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let k = 0; k < n; k++) {
    const z = 1 - (2 * k + 1) / n;
    const s = Math.sqrt(1 - z * z);
    yield [s * Math.cos(golden * k), s * Math.sin(golden * k), z];
  }
}

/**
 * 从方向 u 看过来，圆轨道（法向 n、半径 a，以恒星半径为单位）的行星中心走到恒星前面时，
 * 离圆面中心最近多远。沿轨道走一圈取最小值，不用现成的 a·cos i。
 */
function closest(u: V3, tilt: number, a: number, steps: number): number {
  let best = Infinity;
  for (let k = 0; k < steps; k++) {
    const f = (2 * Math.PI * k) / steps;
    const p: V3 = [a * Math.cos(f), a * Math.sin(f) * Math.cos(tilt), a * Math.sin(f) * Math.sin(tilt)];
    const along = p[0] * u[0] + p[1] * u[1] + p[2] * u[2];
    if (along <= 0) continue;
    best = Math.min(best, Math.sqrt(Math.max(0, a * a - along * along)));
  }
  return best;
}

export const verification: Verification = {
  lesson: 'physics.astrophysics.exoplanet-transits',
  notes: {
    p1: '一边用比值直接算。另一边倒着来：设行星的密度是恒星的 x 倍，由两个质量各自求出球的半径，把圆面切成六千条数被遮住的份额，对 x 二分到份额正好 1.08%。两边都约 0.96，一位小数是 1.0。论文自己的半径比 0.1039 也给 0.96。',
    p2: '球面上均匀取 4 万个方向，逐个让行星沿轨道走一圈，数中心压上圆面的份额，和 R/a = 1/10.4 对；再乘 34000 × 1/100 × 1/2，约 16.3。忘了认得出的一半会得 33，判错。',
    p3: '球面上均匀取 2000 万个方向，直接数看得见地球凌星的人里也看得见木星凌星的份额，约 0.025，即四十分之一；五个选项里只有 C 在两成以内。',
    p4: '1 到 3 的整数对全部列出，第七颗有六个可能的周期；逐段查旧观测，五个的某个整数倍落在盯着的时间里，剩下 (1,1) 的 18.77 天。前四组也用穷举认出，次序是 (2,3)、(1,2)、(2,3)、(1,2)。',
  },
  compute() {
    // p1
    const mPlanet = 1.39; // 以木星的质量为单位
    const mStar = 1.23 * 1047;
    const p1 = mPlanet / mStar / Math.sqrt(0.0108) ** 3;
    // 倒着来：给定密度之比，由质量求两个球的半径，再把圆面切成细条，数被遮住的份额
    const radius = (m: number, density: number): number => ((3 * m) / (4 * Math.PI * density)) ** (1 / 3);
    const covered = (x: number): number => {
      const r = radius(mPlanet, x) / radius(mStar, 1);
      const n = 6000;
      let star = 0;
      let dark = 0;
      for (let i = 0; i < n; i++) {
        const y = (2 * i + 1) / n - 1;
        // 每一条的半长
        star += Math.sqrt(1 - y * y);
        if (Math.abs(y) < r) dark += Math.sqrt(r * r - y * y);
      }
      return dark / star;
    };
    let low = 0.2;
    let high = 5;
    for (let k = 0; k < 50; k++) {
      const mid = (low + high) / 2;
      if (covered(mid) > 0.0108) low = mid;
      else high = mid;
    }
    agree(low, p1, 'p1 倒着求密度之比', 1e-3);
    check(p1.toFixed(1) === '1.0', 'p1 一位小数是 1.0');
    check(Math.abs(1.39 / 1047 / 1.228 / 0.1039 ** 3 - p1) < 0.01, 'p1 用论文的半径比');

    // p2
    const a2 = 10.4;
    let hit = 0;
    const n2 = 40_000;
    for (const u of sphere(n2)) if (closest(u, 0, a2, 720) < 1) hit++;
    check(Math.abs(hit / n2 - 1 / a2) < 1e-3, `p2 撒点得到的机会 ${hit / n2}`);
    const p2 = (34000 * 0.01) / a2 / 2;
    check(Math.abs(34000 * 0.01 * 0.5 * (hit / n2) - p2) < 0.2, 'p2 用撒点的机会再算');
    check(p2.toPrecision(2) === '16', 'p2 两位有效数字是 16');

    // p3：方向 u 看得见凌星，等于 u 和轨道平面的夹角的正弦小于 R/a
    const tilt = 1.3 * deg;
    let earth = 0;
    let both = 0;
    for (const u of sphere(20_000_000)) {
      if (Math.abs(u[2]) >= 0.00465) continue;
      earth++;
      if (Math.abs(u[2] * Math.cos(tilt) - u[1] * Math.sin(tilt)) < 0.00089) both++;
    }
    const share = both / earth;
    // 用逐点走轨道的办法抽查判据本身
    for (const s of [0.5, 0.98, 1.02, 2]) {
      const lat = Math.asin(s * 0.00465);
      const seen = closest([Math.cos(lat), 0, Math.sin(lat)], 0, 1 / 0.00465, 72_000) < 1;
      check(seen === s < 1, `p3 判据 ${s}`);
    }
    const p3 = chosen([1, 1 / 5, 1 / 40, 1 / 1100, 0].map((v) => Math.abs(share - v) < 0.2 * v));

    // p4
    const P = [1.5109, 2.4218, 4.0496, 6.0996, 9.2067, 12.3529];
    const pairs: [number, number][] = [];
    for (let p = 1; p <= 3; p++) for (let q = 1; q <= 3; q++) if (p !== q || p === 1) pairs.push([p, q]);
    const found = [0, 1, 2, 3].map((i) =>
      pairs.filter(([p, q]) => Math.abs(p / P[i] - (p + q) / P[i + 1] + q / P[i + 2]) < 1e-3).map((x) => x.join(',')).join(';'),
    );
    check(found.join(' ') === '2,3 1,2 2,3 1,2', `p4 前四组 ${found.join(' ')}`);
    const candidates = pairs
      .map(([p, q]) => q / ((p + q) / P[5] - p / P[4]))
      .filter((x) => x > P[5])
      .sort((x, y) => x - y);
    check(candidates.length === 6, 'p4 六个候选');
    const watched: [number, number][] = [[27.5, 28.3], [44.3, 45.1], [47.6, 48.4], [50.3, 51.0], [56.6, 58.0], [77.6, 78.5]];
    const left = candidates.filter((c) => !watched.some(([lo, hi]) => Math.floor(hi / c) * c >= lo));
    check(left.length === 1, `p4 剩下 ${left.join('、')}`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'choice', value: p3 },
      p4: { type: 'number', value: left[0] },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
