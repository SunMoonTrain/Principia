// 独立验算 physics.general-relativity.kerr-black-holes 的 p1–p4（简单题、中等题）。
// 只从克尔度规的分量出发，不套讲解里 r_+、视界转速、视界面积、能取出多少的式子：
// 先用数值差分核它在能层外、能层里都满足真空场方程，再由远处 −g_{tφ}/g_{φφ} 的样子把参数 a 和角动量 J 对上，
// 视界取「t、φ 两个方向张不出类时方向」的地方（二分），能层取 g_tt = 0 的地方，
// 视界转速取那里唯一的类光方向，面积按线元数值积分。
// 单独运行：npx tsx tools/verify/physics.general-relativity.kerr-black-holes.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen } from './physics.newtonian-mechanics._nm.ts';

type V = number[];
type M = number[][];
const N = [0, 1, 2, 3];
const T = 0;
const R = 1;
const F = 3;

/** 坐标 (ct, r, θ, φ)，长度以 GM/c² 为单位，号差 (+, −, −, −) */
function metric(x: V, a: number): M {
  const [, r, q] = x;
  const s2 = Math.sin(q) ** 2;
  const S = r * r + (a * Math.cos(q)) ** 2;
  const g = N.map(() => [0, 0, 0, 0]);
  g[T][T] = 1 - (2 * r) / S;
  g[T][F] = g[F][T] = (2 * r * a * s2) / S;
  g[R][R] = -S / (r * r - 2 * r + a * a);
  g[2][2] = -S;
  g[F][F] = -(r * r + a * a + (2 * r * a * a * s2) / S) * s2;
  return g;
}

function inverse(m: M): M {
  const w = m.map((row, i) => [...row, ...N.map((j) => (i === j ? 1 : 0))]);
  for (const c of N) {
    let p = c;
    for (let r = c + 1; r < 4; r++) if (Math.abs(w[r][c]) > Math.abs(w[p][c])) p = r;
    [w[c], w[p]] = [w[p], w[c]];
    const d = w[c][c];
    w[c] = w[c].map((x) => x / d);
    for (const r of N) {
      if (r === c) continue;
      const f = w[r][c];
      w[r] = w[r].map((x, k) => x - f * w[c][k]);
    }
  }
  return w.map((r) => r.slice(4));
}

const five = (at: (e: number) => number, h: number) => (8 * (at(h) - at(-h)) - at(2 * h) + at(-2 * h)) / (12 * h);
const moved = (x: V, i: number, e: number) => x.map((v, k) => (k === i ? v + e : v));

/** Γ^m_{ik} */
function gamma(x: V, a: number, h: number): number[][][] {
  const inv = inverse(metric(x, a));
  const dg = N.map((i) => N.map((p) => N.map((q) => five((e) => metric(moved(x, i, e), a)[p][q], h))));
  return N.map((m) => N.map((i) => N.map((k) =>
    N.reduce((s, l) => s + (inv[m][l] * (dg[i][k][l] + dg[k][i][l] - dg[l][i][k])) / 2, 0))));
}

/** 里奇张量 ∂_mΓ^m_{jk} − ∂_jΓ^m_{mk} + ΓΓ − ΓΓ */
function ricci(x: V, a: number, h: number): M {
  const C = gamma(x, a, h);
  const dC = N.map((d) => {
    const [p1, m1, p2, m2] = [h, -h, 2 * h, -2 * h].map((e) => gamma(moved(x, d, e), a, h));
    return N.map((m) => N.map((i) => N.map((k) => (8 * (p1[m][i][k] - m1[m][i][k]) - p2[m][i][k] + m2[m][i][k]) / (12 * h))));
  });
  return N.map((k) => N.map((j) => {
    let s = 0;
    for (const m of N) {
      s += dC[m][m][j][k] - dC[j][m][m][k];
      for (const p of N) s += C[m][m][p] * C[p][j][k] - C[m][j][p] * C[p][m][k];
    }
    return s;
  }));
}

/** t、φ 张成的面里还有没有类时方向：判别式 g_tφ² − g_tt g_φφ */
const room = (r: number, q: number, a: number) => {
  const g = metric([0, r, q, 0], a);
  return g[T][F] ** 2 - g[T][T] * g[F][F];
};
/** 从外往里，第一个张不出类时方向的 r（赤道面上找，再在别的纬度核） */
function horizon(a: number): number {
  const r = bisect((x) => room(x, Math.PI / 2, a), 1, 50);
  for (const q of [0.3, 0.9, 1.4]) check(Math.abs(room(r, q, a)) < 1e-9 && room(r + 0.01, q, a) > 0, '同一个 r 上处处如此');
  return r;
}
/** 视界上 dr = dθ = 0 的类光方向的 dφ/d(ct)；各纬度应当一样 */
function spin(a: number): number {
  const r = horizon(a);
  const w = [0.4, 1, Math.PI / 2].map((q) => {
    const g = metric([0, r, q, 0], a);
    return -g[T][F] / g[F][F];
  });
  agree(w[0], w[2], '视界各处转得一样快', 1e-8);
  agree(w[1], w[2], '视界各处转得一样快', 1e-8);
  return w[2];
}
/** 视界面积，单位 (GM/c²)²；辛普森 */
function area(a: number): number {
  const r = horizon(a);
  const n = 400;
  let s = 0;
  for (let i = 0; i <= n; i++) {
    const q = (Math.PI * i) / n;
    const g = metric([0, r, q, 0], a);
    s += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * Math.sqrt(Math.max(0, g[2][2] * g[F][F]));
  }
  return (2 * Math.PI * s * Math.PI) / (3 * n);
}

/**
 * 赤道面上自由下落的石头：守恒能量是静能的 1 倍（和从极远处几乎静止地来的一样），每千克角动量是 l，
 * 从 r0 处朝里走，积测地线方程到视界外 0.05。返回沿途各步的 (r, dφ/dt, g_tt)，和到底时的 ℓ = −g_{φν}u^ν、u·u。
 */
function fall(a: number, l: number, r0: number): { path: { r: number; w: number; gtt: number }[]; l: number; norm: number } {
  const g0 = metric([0, r0, Math.PI / 2, 0], a);
  const det = g0[T][T] * g0[F][F] - g0[T][F] ** 2;
  const ut = (g0[F][F] + g0[T][F] * l) / det; // 解 u_t = 1、u_φ = −l
  const uf = (-g0[T][F] - g0[T][T] * l) / det;
  const flat = g0[T][T] * ut * ut + 2 * g0[T][F] * ut * uf + g0[F][F] * uf * uf;
  let y = [0, r0, Math.PI / 2, 0, ut, -Math.sqrt((1 - flat) / g0[R][R]), 0, uf];
  const top = horizon(a);
  const path: { r: number; w: number; gtt: number }[] = [];
  const rate = (z: V): V => {
    const C = gamma(z.slice(0, 4), a, 1e-3);
    const u = z.slice(4);
    return [...u, ...N.map((m) => {
      let s = 0;
      for (const i of N) for (const k of N) s -= C[m][i][k] * u[i] * u[k];
      return s;
    })];
  };
  for (let n = 0; n < 4000 && y[1] > top + 0.05; n++) {
    path.push({ r: y[1], w: y[7] / y[4], gtt: metric(y.slice(0, 4), a)[T][T] });
    const h = 0.01 * (y[1] - top);
    const add = (k: V, e: number) => y.map((v, i) => v + e * k[i]);
    const k1 = rate(y);
    const k2 = rate(add(k1, h / 2));
    const k3 = rate(add(k2, h / 2));
    const k4 = rate(add(k3, h));
    y = y.map((v, i) => v + (h * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])) / 6);
  }
  check(y[1] <= top + 0.05, '石头掉到了视界近旁');
  const g = metric(y.slice(0, 4), a);
  const u = y.slice(4);
  return {
    path,
    l: -(g[F][T] * y[4] + g[F][F] * y[7]),
    norm: N.reduce((s, i) => s + N.reduce((t, k) => t + g[i][k] * u[i] * u[k], 0), 0),
  };
}

export const verification: Verification = {
  lesson: 'physics.general-relativity.kerr-black-holes',
  notes: {
    p1: '对 a 二分，使视界（t、φ 张不出类时方向的地方）在 1.5；能层外缘由赤道面上 g_tt = 0 二分。',
    p2:
      'A 沿转轴从 r = 50 到视界外 1e-6，g_tt 处处为正。B 面积数值积分，a* = 0.1、0.5、0.9、0.99 一路变小。' +
      'C 转速带单位正比于 1/M。D 取 a* = 0.6、0.9，ℓ = −0.5 到 −4.5 共五块掉得进去的石头，在赤道面上从 r = 60 积测地线方程到视界外 0.05：' +
      '起初 dφ/dt 都是负的，在能层里处处是正的，ℓ 一路不变；没有一块始终逆着转。' +
      'E 停在 r = 3、10 处的 ℓ 不是零。',
    p3: '不用面积的式子：每取一点点角动量 dJ，最多取出 Ω_H dJ 的能量，一步步减下去到 a* = 0.5；再核面积（带上 M²）没有变。',
    p4: '按题面的牛顿式算 J；转速由度规在视界处的类光方向读出，换回秒。',
  },
  compute() {
    for (const a of [0.3, 0.9]) {
      const near = a === 0.9 ? 1.8 : 2.5; // a = 0.9 时这一点在能层里
      for (const [r, q] of [[near, 1.4], [3.5, 0.7], [8, 1.2]]) {
        check(ricci([0, r, q, 0], a, 4e-3).flat().every((z) => Math.abs(z) < 2e-6), `真空 a = ${a}, r = ${r}`);
      }
      // 远处：dφ/d(ct) → 2J/r³（长度单位下 J = a·M），和 linearized-gravity 的转动弱场源同一个 J
      const far = [400, 800].map((r) => {
        const g = metric([0, r, 1.1, 0], a);
        return (-g[T][F] / g[F][F]) * r ** 3;
      });
      agree(2 * far[1] - far[0], 2 * a, '参数 a 就是 cJ/(GM²)', 1e-3);
    }

    // p1
    const a1 = bisect((a) => horizon(a) - 1.5, 0.01, 0.9999);
    const edge = bisect((r) => metric([0, r, Math.PI / 2, 0], a1)[T][T], 1.5, 10);
    const p1 = [a1, edge - 1.5];

    // p2
    const spins = [0.1, 0.5, 0.9, 0.99];
    const optA = spins.some((a) => {
      const top = horizon(a);
      for (let i = 0; i <= 4000; i++) if (metric([0, top + 1e-6 + (i / 4000) ** 2 * 50, 0, 0], a)[T][T] <= 0) return true;
      return false;
    });
    const areas = spins.map(area);
    const optB = areas.every((v, i) => i === 0 || v < areas[i - 1]);
    const optC = spins.some((a) => spin(a) / 10 > spin(a) / 1); // 角速度 = spin·c/(GM/c²)
    // 起初逆着转、掉得进去的石头：在视界外面一路都逆着转吗？只要有一块是，D 就对
    const optD = [[0.6, -1], [0.6, -4], [0.9, -0.5], [0.9, -2], [0.9, -4.5]].some(([a, l]) => {
      const s = fall(a, l, 60);
      agree(s.l, l, '角动量一路不变', 1e-4);
      agree(s.norm, 1, '四维速度的长度不变', 1e-4);
      check(s.path[0].w < 0, '起初逆着黑洞转');
      const inside = s.path.filter((p) => p.gtt < 0);
      check(inside.length > 0, '进视界以前穿过能层');
      check(inside.every((p) => p.w > 0), '能层里 dφ/dt 是正的');
      return s.path.every((p) => p.w < 0);
    });
    const optE = [3, 10].every((r) => {
      const g = metric([0, r, Math.PI / 2, 0], 0.5);
      return Math.abs(-g[F][T] / Math.sqrt(g[T][T])) > 1e-3;
    });
    const p2 = chosen([optA, optB, optC, optD, optE]);

    // p3：M 从 1 起，J = a M²（G = c = 1），dM = Ω_H dJ
    let m = 1;
    let j = 0.9;
    const slope = (jj: number, mm: number) => spin(jj / mm ** 2) / mm;
    const h = -2e-4;
    const next = (dj: number) => {
      const k1 = slope(j, m);
      const k2 = slope(j + dj / 2, m + (dj / 2) * k1);
      const k3 = slope(j + dj / 2, m + (dj / 2) * k2);
      const k4 = slope(j + dj, m + dj * k3);
      return m + (dj * (k1 + 2 * k2 + 2 * k3 + k4)) / 6;
    };
    for (;;) {
      const mm = next(h);
      if ((j + h) / mm ** 2 < 0.5) break;
      m = mm;
      j += h;
    }
    const last = bisect((e) => (j - e) / next(-e) ** 2 - 0.5, 0, -h);
    m = next(-last);
    agree(area(0.5) * m * m, area(0.9), '一路上面积不变', 1e-7);
    const c = 2.998e8;
    const years = ((1 - m) * 6.5e9 * 1.989e30 * c * c) / 1e37 / 3.156e7 / 1e11;
    const p3 = [(1 - m) * 100, years];

    // p4
    const GM = 6.674e-11 * 1.4 * 1.989e30;
    const jOverM = 0.4 * 12000 ** 2 * 2 * Math.PI * 716;
    const a4 = (c * jOverM) / GM;
    const p4 = [a4, (spin(a4) * c ** 3) / GM / (2 * Math.PI)];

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
