// 独立验算 physics.optics.fabry-perot 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（峰在 2nd = mλ、自由光谱范围 c/(2nd)、T = 1/(1 + F sin²(δ/2))、R 接近 1 时 𝓕 = π√R/(1 − R)）；
// 二是不用这些式子：透射的各束光振幅依次是 (1 − R)(Re^{iδ})^k，直接相加后取模平方（multiBeamT），
// p1 对每个间距扫描 400–700 nm 的透射峰，看哪个间距正好给出题里的三种波长；p2 在频率上找伴线的峰和主线的峰，直接量两者的间隔；
// p3 在可见光的频率上均匀取样，数透射率过半的占多少、求平均；p4 在镜子的位移上二分。
// 单独运行：npx tsx tools/verify/physics.optics.fabry-perot.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, argmax, bisect, check, chosen, multiBeamT } from './physics.optics._op.ts';

const C3 = 3.0e8; // 题面给的光速

export const verification: Verification = {
  lesson: 'physics.optics.fabry-perot',
  notes: {
    p1: '630m = 504(m + 1) 解出 m = 4，d = 4·630/2 nm；和多光束直接相加核对：R = 0.8，间距从 0.3 到 5 μm 逐 nm 试，扫描 400–700 nm 的透射峰，恰好有三个峰、又落在 630、504、420 nm 的间距只有 1260 nm。',
    p2: '自由光谱范围 15、10 GHz，逐个选项看减去 3、8 以后是不是它的整数倍；和多光束直接相加核对：R = 0.95，设伴线比主线高 x，在频率上找两条谱线各自的透射峰（黄金分割），看主线的峰往高频一侧 3 GHz（甲）、8 GHz（乙）处有没有伴线的峰。',
    p3: '1/𝓕 和 (1 − R)/(1 + R)；和多光束直接相加核对：间距 1 mm，在 430–750 THz 上取 20 万个均匀散开的频率（黄金分割数的倍数取小数部分，免得和峰的间隔合拍），数 T > 1/2 的占多少，再求 T 的平均（取样误差约 1%，另在一个周期上细分到 10⁻³ 以内；第一个数是 R 接近 1 的近似，和精确的宽度差约 10⁻⁴）。',
    p4: 'F sin²(2πΔd/λ) = 9 解出 Δd；和多光束直接相加核对：在镜子的位移上二分 T = 0.1。',
  },
  compute() {
    // p1（μm）
    const m1 = 504 / (630 - 504);
    check(Math.abs(m1 - 4) < 1e-12 && Math.abs(420 * (m1 + 2) - 630 * m1) < 1e-9, 'p1 级次是 4、5、6');
    const formula1 = (630 * m1) / 2 / 1000;
    const wanted = [420, 504, 630];
    const hits: number[] = [];
    for (let d = 300; d <= 5000; d++) {
      const T = (l: number) => multiBeamT(0.8, (4 * Math.PI * d) / l, 200);
      const peaks: number[] = [];
      const h = 0.5;
      let a = T(400 - h);
      let b = T(400);
      for (let l = 400; l <= 700 && peaks.length <= 3; l += h) {
        const c = T(l + h);
        if (b > a && b >= c) peaks.push(argmax(T, l - h, l + h));
        a = b;
        b = c;
      }
      if (peaks.length === 3 && peaks.every((p, i) => Math.abs(p - wanted[i]) < 0.3)) hits.push(d);
    }
    check(hits.length === 1, `p1 只有一个间距合适（${hits.join('、')}）`);
    const p1 = agree(hits[0] / 1000, formula1, 'p1 缝宽', 1e-9);

    // p2
    const offsets = [3, 8, 18, -12, 33];
    const isMultiple = (x: number, step: number) => Math.abs(x / step - Math.round(x / step)) < 1e-9;
    const fsr = (d: number) => C3 / (2 * d) / 1e9; // GHz
    const byFsr = offsets.map((x) => isMultiple(x - 3, fsr(0.01)) && isMultiple(x - 8, fsr(0.015)));
    // 直接找峰：先找主线的一个峰，频率是 main。仪器的峰形按频率重复，所以伴线（频率 main + x）的峰出现在读数 r 处，
    // 就是说仪器对频率差 x − r 看不出差别：T(main + x − r) 也在峰顶。
    const seenAt = (d: number, x: number, reading: number) => {
      const T = (nu: number) => multiBeamT(0.95, (4 * Math.PI * d * nu) / C3);
      const f = C3 / (2 * d);
      const m0 = Math.round(5e14 / f);
      const main = argmax(T, (m0 - 0.2) * f, (m0 + 0.2) * f); // 主线的一个峰
      return T(main + (x - reading) * 1e9) > 0.999;
    };
    const direct = offsets.map((x) => seenAt(0.01, x, 3) && seenAt(0.015, x, 8));
    check(byFsr.every((v, i) => v === direct[i]), 'p2 两种办法一致');
    const p2 = chosen(direct);

    // p3（%）
    const R3 = 0.95;
    const half = (100 * (1 - R3)) / (Math.PI * Math.sqrt(R3));
    const total = (100 * (1 - R3)) / (1 + R3);
    const sample = (f: (j: number) => number, n: number) => {
      let over = 0;
      let sum = 0;
      for (let j = 0; j < n; j++) {
        const t = multiBeamT(R3, f(j), 400);
        if (t > 0.5) over++;
        sum += t;
      }
      return [(100 * over) / n, (100 * sum) / n];
    };
    const n3 = 200_000;
    const vis = sample((j) => (4 * Math.PI * 1e-3 * (4.3e14 + 3.2e14 * ((j * 0.6180339887498949) % 1))) / C3, n3);
    agree(vis[0], half, 'p3 可见光里过半的份额', 1e-2);
    agree(vis[1], total, 'p3 可见光的平均', 1e-2);
    const one = sample((j) => (2 * Math.PI * (j + 0.5)) / n3, n3);
    agree(one[0], half, 'p3 一个周期里过半的份额', 1e-3);
    agree(one[1], total, 'p3 一个周期的平均', 1e-6);

    // p4（nm）
    const R4 = 0.99;
    const F4 = (4 * R4) / (1 - R4) ** 2;
    const formula4 = (633 * Math.asin(Math.sqrt(9 / F4))) / (2 * Math.PI);
    const p4 = agree(bisect((x) => multiBeamT(R4, (4 * Math.PI * x) / 633) - 0.1, 0, 100), formula4, 'p4 位移', 1e-7);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'tuple', value: [half, total] },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
