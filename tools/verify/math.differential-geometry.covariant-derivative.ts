// 独立验算 math.differential-geometry.covariant-derivative 的 p1–p4（简单题、中等题），顺带核例 1、例 2、开头的球面三角形和第 6 题的数。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 单独运行：npx tsx tools/verify/math.differential-geometry.covariant-derivative.ts
//
// 不套讲解的坐标式和例题的结论：平行移动一律在环境空间里按定义解——
//   Dw/dt = w' − (w'·n) n = 0，而 w·n ≡ 0 给出 w'·n = −w·n'，所以 w' = −(w·n') n。
//   沿曲线 c(t) 取单位法向量 n(t)（由曲面的参数式用中心差分求 r_u × r_v，或直接写出），n' 用中心差分，
//   对 w 用四阶龙格-库塔法积分（步数 4000–20000），末了核 w 仍和 n 垂直、长度不变。
// p1 逐项在具体的曲线和向量场上按定义算 w'（中心差分）在切平面上的投影：
//    A 单位球面赤道上往东走、指向东北的单位向量（复核时题面改成这个）；B 单位圆的切向量；
//    C 取经线 φ = 0 上的平行场 (0, 1, 0) 乘 t² + 1，在 t = 1 处；
//    D 圆柱面母线 (1, 0, t) 上的 (0, 1, 0)；E 沿北纬 30° 平行移动两个不同的初值，和的协变导数。
// p2 三段大圆路径：从北极沿 φ = 0 到赤道、沿赤道经度加 60°、沿 φ = 60° 回北极；初值取「左手边」n × v。
// p3 平面 n = (0, 0, 1)，沿圆 ρ = 2 从 ψ = 0 积到 π/3，再把终点的向量在 (r_ρ, r_ψ, n) 下解 3×3 方程组；
//    另用坐标式（Γ^ρ_ψψ = −ρ、Γ^ψ_ρψ = 1/ρ）积一遍旁证。
// p4 直接用题面三个数造圆台：上口半径 10、下口半径 20、斜高 15，沿下口积一圈，量始末夹角。
// 例 1 圆锥面（半顶角 α = 20°、30°）、例 2 余纬 30° 的纬线、第 6 题的相切圆锥，都只在 notes 里报数，不进比对。

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { cross, dot, norm, solve, type Vec } from './math.vector-calculus._vc.ts';

const deg = Math.PI / 180;
const scale = (a: Vec, c: number): Vec => a.map((x) => x * c);
const add = (...vs: Vec[]): Vec => vs[0].map((_, i) => vs.reduce((s, v) => s + v[i], 0));
const sub = (a: Vec, b: Vec): Vec => a.map((x, i) => x - b[i]);
const unit = (a: Vec): Vec => scale(a, 1 / norm(a));
const angleDeg = (a: Vec, b: Vec): number => Math.acos(Math.max(-1, Math.min(1, dot(a, b) / (norm(a) * norm(b))))) / deg;
/** 从 a 转到 b 的有向角（弧度，−π 到 π），绕单位法向量 n 逆时针为正。 */
const signedAngle = (a: Vec, b: Vec, n: Vec): number => Math.atan2(dot(n, cross(a, b)), dot(a, b));

/** 在环境空间里解平行移动 w' = −(w·n') n，t 从 t0 到 t1。n(t) 是沿曲线的单位法向量。 */
function transport(n: (t: number) => Vec, w0: Vec, t0: number, t1: number, steps = 8000): Vec {
  const h = 1e-4;
  const F = (t: number, w: Vec): Vec => {
    const dn = scale(sub(n(t + h), n(t - h)), 1 / (2 * h));
    return scale(n(t), -dot(w, dn));
  };
  const dt = (t1 - t0) / steps;
  let w = w0.slice();
  let t = t0;
  for (let k = 0; k < steps; k++) {
    const k1 = F(t, w);
    const k2 = F(t + dt / 2, add(w, scale(k1, dt / 2)));
    const k3 = F(t + dt / 2, add(w, scale(k2, dt / 2)));
    const k4 = F(t + dt, add(w, scale(k3, dt)));
    w = add(w, scale(add(k1, scale(k2, 2), scale(k3, 2), k4), dt / 6));
    t += dt;
  }
  if (Math.abs(dot(w, n(t1))) > 1e-7 || Math.abs(norm(w) - norm(w0)) > 1e-7) {
    throw new Error(`平行移动的数值解离开了切平面或长度变了：w·n = ${dot(w, n(t1))}，|w| = ${norm(w)}`);
  }
  return w;
}

/** 按定义求协变导数：w' 用中心差分，再去掉法向部分。 */
function covariant(w: (t: number) => Vec, n: (t: number) => Vec, t: number, h = 1e-5): Vec {
  const dw = scale(sub(w(t + h), w(t - h)), 1 / (2 * h));
  const nn = n(t);
  return sub(dw, scale(nn, dot(dw, nn)));
}

type Param = (u: number, v: number) => Vec;
/** 参数曲面上的单位法向量 r_u × r_v / |…|（中心差分）。 */
const normalOf = (r: Param, u: number, v: number, h = 1e-5): Vec => {
  const ru = scale(sub(r(u + h, v), r(u - h, v)), 1 / (2 * h));
  const rv = scale(sub(r(u, v + h), r(u, v - h)), 1 / (2 * h));
  return unit(cross(ru, rv));
};
const partials = (r: Param, u: number, v: number, h = 1e-6): [Vec, Vec] => [
  scale(sub(r(u + h, v), r(u - h, v)), 1 / (2 * h)),
  scale(sub(r(u, v + h), r(u, v - h)), 1 / (2 * h)),
];

const sphere: Param = (th, ph) => [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)];

// ---- 例 1、例 2、第 6 题、开头三角形的数（只报，不比对；不对就抛错）----
const extras: string[] = [];
{
  // 开头：北极 → 经线 φ = 0 → 赤道 → 往东 90° → 经线 φ = 90° 回北极，箭起初指向第一段的前进方向
  let w: Vec = [1, 0, 0];
  w = transport((t) => sphere(t, 0), w, 0, Math.PI / 2);
  w = transport((t) => sphere(Math.PI / 2, t), w, 0, Math.PI / 2);
  w = transport((t) => sphere(Math.PI / 2 - t, Math.PI / 2), w, 0, Math.PI / 2);
  const turn = signedAngle([1, 0, 0], w, [0, 0, 1]) / deg;
  if (Math.abs(turn - 90) > 1e-5) throw new Error(`开头的三角形转角不是 90°：${turn}`);
  extras.push(`开头三角形：从上方看逆时针转 ${turn.toFixed(6)}°，终点箭头 ≈ (${w.map((x) => x.toFixed(6)).join(', ')})，指向第三段的经线`);

  // 例 1：圆锥面，尖朝上，r(s, φ) = s (sin α cos φ, sin α sin φ, −cos α)，尖在原点；法向取朝外（朝上偏外）
  for (const a of [20, 30]) {
    const alpha = a * deg;
    const cone: Param = (s, ph) => [s * Math.sin(alpha) * Math.cos(ph), s * Math.sin(alpha) * Math.sin(ph), -s * Math.cos(alpha)];
    // r_s × r_φ 朝里还是朝外？取朝外（和位置的水平分量同向）的那一个
    const nOut = (t: number): Vec => {
      const nn = normalOf(cone, 1, t);
      const p = cone(1, t);
      return dot(nn, [p[0], p[1], 0]) > 0 ? nn : scale(nn, -1);
    };
    const [rs] = partials(cone, 1, 0);
    const w0 = unit(rs);
    const w1 = transport(nOut, w0, 0, 2 * Math.PI, 20000);
    const turn1 = signedAngle(w0, w1, nOut(0)); // 绕朝外的法向，逆时针为正 ≈ 从帽尖上方看逆时针
    const expect = 2 * Math.PI * (1 - Math.sin(alpha));
    const diff = Math.abs(((turn1 - expect + 3 * Math.PI) % (2 * Math.PI)) - Math.PI);
    if (diff > 1e-5) throw new Error(`例 1 α = ${a}° 的转角不对：${turn1}，应为 ${expect} 模 2π`);
    extras.push(`例 1 α = ${a}°：逆时针绕一圈，箭（模 2π）逆时针转 ${(turn1 / deg).toFixed(4)}°，2π(1 − sin α) = ${(expect / deg).toFixed(4)}°`);
  }

  // 例 2：余纬 θ0 = 30° 的纬线，φ = t 往东；量箭相对（正南 e_θ，正东 e_φ）的有向角，从球外看逆时针为正
  const th0 = 30 * deg;
  const nLat = (t: number): Vec => sphere(th0, t);
  const south = (t: number): Vec => [Math.cos(th0) * Math.cos(t), Math.cos(th0) * Math.sin(t), -Math.sin(th0)];
  const w0 = south(0);
  const rel = (t: number): number => {
    const w = transport(nLat, w0, 0, t, 8000);
    return signedAngle(south(t), w, nLat(t));
  };
  const r1 = rel(1); // 经度走 1 弧度
  if (Math.abs(r1 + Math.cos(th0)) > 1e-6) throw new Error(`例 2 每弧度转角不是 −cos θ0：${r1}`);
  const r1deg = rel(1 * deg) / deg;
  extras.push(`例 2 余纬 30°：经度每走 1 弧度，箭相对正南转 ${r1.toFixed(6)} 弧度（负号 = 从球外看顺时针）；走 1° 时转 ${r1deg.toFixed(4)}°`);
  // 一整圈：相对正南的转角 −2π cos θ0（连续地累计），回到起点时相对出发的箭（模 2π）
  const wFull = transport(nLat, w0, 0, 2 * Math.PI, 20000);
  const net = signedAngle(w0, wFull, nLat(0));
  const capN = 2 * Math.PI * (1 - Math.cos(th0));
  const capS = 2 * Math.PI * (1 + Math.cos(th0));
  if (Math.abs(net - capN) > 1e-6) throw new Error(`第 6 题：一圈的转角 ${net} 不是北边球冠面积 ${capN}`);
  // 绕南边球冠看，这一圈是顺时针，转角记作 −capS；和 capN 差 capN + capS = 4π，模 2π 相同
  if (Math.abs(capN + capS - 4 * Math.PI) > 1e-12) throw new Error('第 6 题：两块球冠面积之和不是 4π');
  extras.push(
    `第 6 题（余纬 30°）：一圈后箭从球外看逆时针转 ${(net / deg).toFixed(4)}°；北边球冠面积/a² = ${(capN / deg).toFixed(4)}°，`
      + `南边 ${(capS / deg).toFixed(4)}°；绕南边球冠是顺时针，−${(capS / deg).toFixed(4)}° 和 ${(capN / deg).toFixed(4)}° 差 720°，模 360° 相同`,
  );
  // 相切圆锥：沿这条纬线和球面相切的圆锥面，在环境空间里同样积一圈
  const sinTh = Math.sin(th0);
  const cosTh = Math.cos(th0);
  // 母线沿球面在纬线上的经线切向 e_θ；锥面 r(s, φ) = P(φ) + s e_θ(φ)
  const tcone: Param = (s, ph) => add(sphere(th0, ph), scale([cosTh * Math.cos(ph), cosTh * Math.sin(ph), -sinTh], s));
  const nT = (t: number): Vec => {
    const nn = normalOf(tcone, 0, t);
    return dot(nn, sphere(th0, t)) > 0 ? nn : scale(nn, -1);
  };
  const wT = transport(nT, w0, 0, 2 * Math.PI, 20000);
  const netT = signedAngle(w0, wT, nT(0));
  if (Math.abs(netT - net) > 1e-6) throw new Error(`相切圆锥的转角 ${netT} 和球面的 ${net} 不同`);
  extras.push(`第 6 题：相切圆锥上同一圈的转角 ${(netT / deg).toFixed(4)}°，和球面相同；它的半顶角 = 90° − θ0 = 60°`);
}

export const verification: Verification = {
  lesson: 'math.differential-geometry.covariant-derivative',
  notes: {
    p1:
      '逐项按定义（w′ 中心差分、去掉法向部分）：A 赤道上的东北单位向量协变导数 0（4 个点），并和平行移动一圈的数值解一致；B 单位圆切向量的为 (−cos t, −sin t, 0)，|·| = 1；'
      + 'C 乘 t²+1 后在 t = 1 处为 2w ≠ 0；D 圆柱母线上的 (0,1,0) 为 0；E 北纬 30° 上两个平行场之和 < 1e-6。选 A、D、E。',
    p2: '环境空间里逐段积：经线 → 赤道（经度 +60°）→ 经线；初值 n × v = (0,1,0)。回北极时和出发时夹 60°。',
    p3:
      '平面上 w 不变，终点在 (r_ρ, r_ψ) 下是 (1/2, −√3/4) ≈ (0.5000, −0.4330)；坐标式积分旁证一致。'
      + '四位小数 −0.4330 相对偏 2.9e-5。',
    p4:
      '题面的圆台直接建模（下口半径 20、上口 10、斜高 15），沿下口积一圈，始末夹角 120°；'
      + '补成圆锥 sin α = (20−10)/15 = 2/3，展开角 240°。',
  },
  compute() {
    // ---- p1 ----
    const tol = 1e-6;
    // A（复核时题面改了）：赤道 c(t) = (cos t, sin t, 0)，n = c；w = 东北 = (正东 + 正北)/√2，
    //    正东 = (−sin t, cos t, 0)，正北 = (0, 0, 1)；在几个 t 上按定义求，再和平行移动的数值解比一次
    const nEq = (t: number): Vec => sphere(Math.PI / 2, t);
    const ne = (t: number): Vec => scale([-Math.sin(t), Math.cos(t), 1], Math.SQRT1_2);
    const A = [0.3, 1.1, 2.5, 4].map((t) => covariant(ne, nEq, t)).reduce((m, v) => (norm(v) > norm(m) ? v : m));
    if (norm(sub(transport(nEq, ne(0), 0, 2 * Math.PI, 8000), ne(2 * Math.PI))) > 1e-6) {
      throw new Error('p1 A：东北向量沿赤道平行移动一圈和场的值不一致');
    }
    const nMer = (t: number): Vec => sphere(t, 0); // C 用：经线 φ = 0 上的平行场 (0, 1, 0)
    // B：平面单位圆，切向量
    const B = covariant((t) => [-Math.sin(t), Math.cos(t), 0], () => [0, 0, 1], 0.7);
    // C：A 的平行场乘 t² + 1
    const C = covariant((t) => [0, t * t + 1, 0], nMer, 1);
    // D：圆柱面 x² + y² = 1 的母线 (1, 0, t)，n = (1, 0, 0)；w = (0, 1, 0)
    const D = covariant(() => [0, 1, 0], () => [1, 0, 0], 0.3);
    // E：北纬 30° 上两个不同初值的平行场之和；用数值解当函数
    const th = 60 * deg;
    const nL = (t: number): Vec => sphere(th, t);
    const e1: Vec = [Math.cos(th), 0, -Math.sin(th)]; // t = 0 处的正南
    const e2: Vec = [0, 1, 0]; // t = 0 处的正东
    const wSum = (t: number): Vec => add(transport(nL, e1, 0, t, 4000), transport(nL, add(e1, e2), 0, t, 4000));
    const E = covariant(wSum, nL, 0.8, 1e-4);
    // 两个场各自确实平行（再核一个）
    const E1 = covariant((t) => transport(nL, e2, 0, t, 4000), nL, 0.8, 1e-4);
    if (norm(E1) > 1e-5) throw new Error(`p1 E：数值解的平行场协变导数不为 0：${norm(E1)}`);
    if (norm(B) < 0.5 || norm(C) < 0.5) throw new Error('p1 B、C 的协变导数应明显不为 0');
    const p1 = [norm(A) < tol, norm(B) < tol, norm(C) < tol, norm(D) < tol, norm(E) < 1e-5].flatMap((ok, i) => (ok ? [i + 1] : []));

    // ---- p2 ----
    const v0: Vec = [1, 0, 0]; // 从北极沿 φ = 0 往南的方向
    const w0 = cross([0, 0, 1], v0); // 左手边
    let w = transport((t) => sphere(t, 0), w0, 0, Math.PI / 2);
    w = transport((t) => sphere(Math.PI / 2, t), w, 0, 60 * deg);
    w = transport((t) => sphere(Math.PI / 2 - t, 60 * deg), w, 0, Math.PI / 2);
    const p2 = angleDeg(w0, w);

    // ---- p3 ----
    const polar: Param = (rho, psi) => [rho * Math.cos(psi), rho * Math.sin(psi), 0];
    const [rr0] = partials(polar, 2, 0);
    const wEnd = transport(() => [0, 0, 1], rr0, 0, Math.PI / 3);
    const [rr, rp] = partials(polar, 2, Math.PI / 3);
    const A3 = [0, 1, 2].map((row) => [rr[row], rp[row], [0, 0, 1][row]]);
    const sol = solve(A3, wEnd);
    if (Math.abs(sol[2]) > 1e-9) throw new Error('p3 终点的向量有法向分量');
    // 旁证：坐标式 (w^ρ)' + Γ^ρ_ψψ w^ψ = 0，(w^ψ)' + Γ^ψ_ψρ w^ρ = 0，ρ = 2
    {
      let a = 1;
      let b = 0;
      const n = 20000;
      const dt = Math.PI / 3 / n;
      const f = (x: number, y: number): [number, number] => [2 * y, -x / 2];
      for (let k = 0; k < n; k++) {
        const [k1a, k1b] = f(a, b);
        const [k2a, k2b] = f(a + (dt / 2) * k1a, b + (dt / 2) * k1b);
        const [k3a, k3b] = f(a + (dt / 2) * k2a, b + (dt / 2) * k2b);
        const [k4a, k4b] = f(a + dt * k3a, b + dt * k3b);
        a += (dt / 6) * (k1a + 2 * k2a + 2 * k3a + k4a);
        b += (dt / 6) * (k1b + 2 * k2b + 2 * k3b + k4b);
      }
      if (Math.abs(a - sol[0]) > 1e-6 || Math.abs(b - sol[1]) > 1e-6) {
        throw new Error(`p3 坐标式和环境空间的结果不一致：(${a}, ${b}) 对 (${sol[0]}, ${sol[1]})`);
      }
    }
    const p3 = [sol[0], sol[1]];

    // ---- p4 ----
    const R0 = 20;
    const R1 = 10;
    const slant = 15;
    const height = Math.sqrt(slant * slant - (R0 - R1) ** 2);
    const frustum: Param = (s, ph) => {
      const R = R0 - ((R0 - R1) * s) / slant;
      return [R * Math.cos(ph), R * Math.sin(ph), (height * s) / slant];
    };
    const nF = (t: number): Vec => normalOf(frustum, 0, t);
    const [fs] = partials(frustum, 0, 0);
    const w4 = unit(fs);
    const w4end = transport(nF, w4, 0, 2 * Math.PI, 20000);
    const p4 = angleDeg(w4, w4end);

    for (const line of extras) console.log(`    旁核：${line}`);
    const toInt = (x: number, name: string): number => {
      if (Math.abs(x - Math.round(x)) > 1e-5) throw new Error(`${name} 不是整数度：${x}`);
      return Math.round(x);
    };

    return {
      p1: { type: 'choice', value: p1 },
      p2: { type: 'number', value: toInt(p2, 'p2') },
      p3: { type: 'tuple', value: p3 },
      p4: { type: 'number', value: toInt(p4, 'p4') },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
