// 独立验算 physics.electromagnetism.field-momentum 的 p1–p4（简单题、中等题）。
// 两套算法：一是讲解里的式子（带着能量 U 的光带着动量 U/c，F = P/c）；
// 二是不用这些式子：把光当作平面波，电场、磁场能量密度在一个周期里数值平均得 ⟨u⟩，
// 麦克斯韦应力张量的 T_zz = −u，所以每秒穿过面积 A 送走的动量是 ⟨u⟩A。p1 对功率二分；
// p2 把每一面受的力逐处相加，再和「离开船的动量减去进来的动量」核对；
// p3 把一束光线逐条照在球面上，照反射定律算每条光线的动量改变，再相加；
// p4 把尘埃的截面圆数值积分，在两个不同的距离各算一次推力和引力，比值相同。
// 单独运行：npx tsx tools/verify/physics.electromagnetism.field-momentum.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, integrate, integrate2 } from './physics.electromagnetism._es.ts';

const C_GIVEN = 3.0e8;
const EPS0_ANY = 8.854e-12; // 只用来造平面波，结果和它无关

/** 强度为 I 的平面波，能量密度在一个周期里的数值平均。 */
function meanUfromI(I: number): number {
  const mu0 = 1 / (EPS0_ANY * C_GIVEN * C_GIVEN);
  const E0 = Math.sqrt((2 * I) / (C_GIVEN * EPS0_ANY));
  const T = 2 * Math.PI;
  return integrate((t) => (EPS0_ANY / 2) * (E0 * Math.cos(t)) ** 2 + ((E0 / C_GIVEN) * Math.cos(t)) ** 2 / (2 * mu0), 0, T, 8, 16) / T;
}

export const verification: Verification = {
  lesson: 'physics.electromagnetism.field-momentum',
  notes: {
    p1: 'P = mac + 8 W；和应力张量核对：热背着太阳、8 W 电波朝着太阳，各当作截面 A 上的平面波，每秒带走的动量是 ⟨u⟩A，对热的功率二分，使飞船受的合力等于 ma、朝着太阳。',
    p2: '取灯的功率 P = 1，以 P/c 为单位，朝前为正，把每一处受的力逐个相加，再和进出船的动量核对。A 前壁 +2、后壁 −1 −1、灯 0，合力 0（错）；B 灯 −1、黑帆 +1，合力 0（错）；C 两面镜子各受一千次撞、方向相反，净推力仍是 1（错）；D 灯 −1、镜子 +2，合力 +1（对）；E 灯 +1、船尾吸收 +1，合力 2 > 1（对）。',
    p3: 'a = IπR²/(cm)；和逐条光线核对：平行光照在球面上，由反射定律求每条光线反射后的方向，动量改变加起来（顺带核对反射光的总动量是零）。',
    p4: '比值 3L/(16πcGMsρ)，和距离无关；和数值核对：在 1 AU、3 AU 各算一次，推力 = (L/(4πr²))·(截面积数值积分)/c，引力 = GMm/r²。',
  },
  compute() {
    // p1：以朝着太阳为正；朝 dir 射出去的光每秒带走动量 dir·⟨u⟩A，飞船受的力反向
    const m1 = 241;
    const a1 = 7.84e-10;
    const radio = 8;
    const area = 0.7;
    const recoil = (P: number, dir: 1 | -1) => -dir * meanUfromI(P / area) * area;
    const P1 = bisect((P) => recoil(P, -1) + recoil(radio, +1) - m1 * a1, 1, 1000);
    const p1 = agree(P1, m1 * a1 * C_GIVEN + radio, 'p1', 1e-9);

    // p2：力以 P/c 为单位，朝前为正；net 逐处相加，ledger 是「进来的动量 − 离开的动量」
    const thrust = (forces: number[], inMinusOut: number, what: string): number => {
      const net = forces.reduce((x, y) => x + y, 0);
      check(Math.abs(net - inMinusOut) < 1e-9, `p2 ${what} 两种算法一致`);
      return net;
    };
    // A：灯前后各一束（反冲 −1、+1），前壁镜子把朝前的一束反射（+2），后壁吸收直接来的和反射来的（−1、−1）
    const fA = thrust([-1, +1, +2, -1, -1], 0, 'A');
    // B：灯朝前照（−1），黑帆吸收（+1），没有光进出
    const fB = thrust([-1, +1], 0, 'B');
    // C：灯朝前照（−1），前镜反射（+2），后镜反射（−2）……来回一千趟，最后一次从前镜反射后朝后飞走
    const bounces = [-1];
    for (let i = 0; i < 1000; i++) bounces.push(+2, ...(i < 999 ? [-2] : []));
    const fC = thrust(bounces, 0 - -1, 'C');
    // D：灯朝前照（−1），前镜反射（+2），朝后飞走
    const fD = thrust([-1, +2], 0 - -1, 'D');
    // E：灯朝后照（+1），外面送回来一束朝前的光（带着 +1）被船尾吸收（+1）
    const fE = thrust([+1, +1], +1 - -1, 'E');
    const plain = 1; // 灯直接朝后照
    const p2 = chosen([fA > 0, fB > 0, fC === 1000 * plain, fD > 0, fE > plain]);

    // p3
    const I3 = 1361;
    const R3 = 30.5 / 2;
    const m3 = 76;
    const u3 = meanUfromI(I3);
    // 光沿 +z 射来，离轴 b 处照到球面，法线 n 和 −z 夹角 α，sin α = b/R；反射方向 k' = k − 2(k·n)n，k'_z = 1 − 2cos²α
    const kzOut = (b: number) => 1 - 2 * (1 - (b / R3) ** 2);
    const F3 = 2 * Math.PI * u3 * integrate((b) => (1 - kzOut(b)) * b, 0, R3, 16, 16);
    const pOut = 2 * Math.PI * u3 * integrate((b) => kzOut(b) * b, 0, R3, 16, 16);
    check(Math.abs(pOut) < 1e-9 * F3, 'p3 反射光的总动量是零');
    const p3 = agree((F3 / m3) * 1e6, ((I3 * Math.PI * R3 * R3) / (C_GIVEN * m3)) * 1e6, 'p3', 1e-9);

    // p4
    const L = 3.83e26;
    const M = 1.99e30;
    const G = 6.67e-11;
    const s = 1.0e-6;
    const rho = 1.0e3;
    const disk = integrate2((r) => r, 0, s, 0, 2 * Math.PI, 8, 8); // ∫∫ r dr dθ = πs²
    const m = (4 / 3) * Math.PI * s ** 3 * rho;
    const ratioAt = (r: number) => ((L / (4 * Math.PI * r * r)) * disk) / C_GIVEN / ((G * M * m) / (r * r));
    const AU = 1.496e11;
    check(Math.abs(ratioAt(AU) / ratioAt(3 * AU) - 1) < 1e-12, 'p4 比值和距离无关');
    const p4 = agree(ratioAt(AU), (3 * L) / (16 * Math.PI * C_GIVEN * G * M * s * rho), 'p4', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] === fileURLToPath(import.meta.url)) runVerification(verification);
