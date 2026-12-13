// 独立验算 math.differential-geometry.first-fundamental-form 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.first-fundamental-form.ts
//
// p1 中心差分求 r_x、r_y，再点积得 E、F、G。
// p2 夹角 = arccos(F / √(EG))，换成度。
// p3 不用例 1 的公式：在三维里沿「和经线成 45°」的方向场逐步走（RK4，以余纬 θ 为自变量），
//    先在几个点上用三维向量核对夹角确是 45°，再把三维折线的长度加起来，尾巴（离北极 θ_end 以内）按 aθ/cos45° 补上。
// p4 用经纬度 (φ, λ) 参数化球面（半径取 1，比值和半径无关），中心差分求 r_φ、r_λ，
//    二重积分 ∬|r_φ × r_λ| dφ dλ，两州各算一次再相除。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, dot, integrate2, norm, type Vec } from './math.vector-calculus._vc.ts';

const h = 1e-6;
const du = (r: (u: number, v: number) => Vec, u: number, v: number): Vec =>
  r(u + h, v).map((x, i) => (x - r(u - h, v)[i]) / (2 * h));
const dv = (r: (u: number, v: number) => Vec, u: number, v: number): Vec =>
  r(u, v + h).map((x, i) => (x - r(u, v - h)[i]) / (2 * h));

const deg = Math.PI / 180;

export const verification: Verification = {
  lesson: 'math.differential-geometry.first-fundamental-form',
  notes: {
    p1: 'r = (x, y, xy) 在 (1, 2) 处中心差分，E = r_x·r_x，F = r_x·r_y，G = r_y·r_y，取整。',
    p2: 'cos β = F/√(EG) = 1/2，β = 60°。',
    p3:
      '三维里以 θ 为自变量：dφ/dθ = −tan45°/sin θ 是由「速度和北向经线方向 −r_θ 成 45°」直接解出的方向场，'
      + '在 θ = 80°、45°、10° 处用三维向量核对夹角为 45°（误差 < 1e-9）。RK4 从 θ = 90° 走到 θ = 1e-6，'
      + '每一步累加三维弦长（200 万步），尾巴补 Rθ/cos45°。题面要四位有效数字：14152.80 → 14150，相对偏差 2.0e-4。',
    p4:
      '经纬度参数化单位球，∬|r_φ × r_λ| dφ dλ，φ ∈ [0, 7°]；怀俄明 λ ∈ [41°, 45°]，科罗拉多 λ ∈ [37°, 41°]，'
      + '比 = 0.94108…；保留三位小数填 0.941，相对偏差 8.1e-5。',
  },
  compute() {
    // ---- p1 ----
    const r1 = (x: number, y: number): Vec => [x, y, x * y];
    const rx = du(r1, 1, 2);
    const ry = dv(r1, 1, 2);
    const p1 = [dot(rx, rx), dot(rx, ry), dot(ry, ry)].map((c) => Math.round(c));

    // ---- p2 ----
    // 题目要整数：先确认离整数很近，再取整
    const p2raw = (Math.acos(1 / Math.sqrt(1 * 4)) * 180) / Math.PI;
    if (Math.abs(p2raw - Math.round(p2raw)) > 1e-9) throw new Error(`p2 不是整数：${p2raw}`);
    const p2 = Math.round(p2raw);

    // ---- p3 ----
    const R = 6371;
    const alpha = 45 * deg;
    const sph = (th: number, ph: number): Vec => [
      R * Math.sin(th) * Math.cos(ph),
      R * Math.sin(th) * Math.sin(ph),
      R * Math.cos(th),
    ];
    // 方向场 dφ/dθ：沿 θ 递减（往北）、φ 递增（往东）走
    const slope = (th: number): number => -Math.tan(alpha) / Math.sin(th);
    // 核对：在几个点上，曲线切向量（θ 减小方向）和北向 −r_θ 的夹角
    for (const th of [80 * deg, 45 * deg, 10 * deg]) {
      const rt = du(sph, th, 0.3);
      const rp = dv(sph, th, 0.3);
      const vel = rt.map((c, i) => -(c + slope(th) * rp[i])); // dθ = −1
      const north = rt.map((c) => -c);
      const ang = Math.acos(dot(vel, north) / (norm(vel) * norm(north)));
      if (Math.abs(ang - alpha) > 1e-9) throw new Error(`p3 方向场的夹角不对：${ang / deg}`);
    }
    const thEnd = 1e-6;
    const steps = 2_000_000;
    const dth = (Math.PI / 2 - thEnd) / steps;
    let th = Math.PI / 2;
    let ph = 0;
    let prev = sph(th, ph);
    let len = 0;
    for (let k = 0; k < steps; k++) {
      const k1 = slope(th);
      const k2 = slope(th - dth / 2);
      const k4 = slope(th - dth);
      ph += -dth * (k1 + 4 * k2 + k4) / 6;
      th -= dth;
      const cur = sph(th, ph);
      len += norm(cur.map((c, i) => c - prev[i]));
      prev = cur;
    }
    len += (R * thEnd) / Math.cos(alpha);
    const p3 = len;

    // ---- p4 ----
    const geo = (ph4: number, la: number): Vec => [Math.cos(la) * Math.cos(ph4), Math.cos(la) * Math.sin(ph4), Math.sin(la)];
    const dA = (ph4: number, la: number): number => norm(cross(du(geo, ph4, la), dv(geo, ph4, la)));
    const area = (la0: number, la1: number): number =>
      integrate2((ph4, la) => dA(ph4, la), 0, 7 * deg, () => la0 * deg, () => la1 * deg);
    const p4 = area(41, 45) / area(37, 41);

    return {
      p1: { type: 'tuple', value: p1 },
      p2: { type: 'number', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
