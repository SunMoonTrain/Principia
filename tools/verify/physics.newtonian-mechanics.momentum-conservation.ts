// 独立验算 physics.newtonian-mechanics.momentum-conservation 的 p1–p4（简单题、中等题）。
// 两套算法：一是质心的定义、动量守恒的式子；二是不用守恒式：p1 把躯干和两条手臂当作三个质点，让举手的力（内力）
// 按一个光滑的程序变化，用四阶龙格-库塔法积分整个跳跃，读出躯干的最高位置；p3、p4 把爆炸、发射时一对等大反向的
// 内力随时间的变化交给四阶龙格-库塔法积分，从模拟里读出另一块的速度。选择题逐条算碰撞前后带方向的总动量，
// 再对每一条问「有没有一对等大反向的冲量能让两球这样变」。
// 单独运行：npx tsx tools/verify/physics.newtonian-mechanics.momentum-conservation.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';
import { agree, bisect, check, chosen, rk4, rk4Until, solveLinear } from './physics.newtonian-mechanics._nm.ts';

/** 两块碎片：一对等大反向的内力 (Ax, Ay)·sin(πt/τ)，积分后返回两块的速度 [vx1, vy1, vx2, vy2]。 */
function explode(m1: number, m2: number, v0: [number, number], Ax: number, Ay: number): number[] {
  const tau = 1e-3;
  const rhs = (t: number, _s: number[]): number[] => {
    const f = Math.sin((Math.PI * t) / tau);
    return [(Ax * f) / m1, (Ay * f) / m1, (-Ax * f) / m2, (-Ay * f) / m2];
  };
  return rk4(rhs, [v0[0], v0[1], v0[0], v0[1]], 0, tau, 2000);
}

export const verification: Verification = {
  lesson: 'physics.newtonian-mechanics.momentum-conservation',
  notes: {
    p1: '一条手臂 5%、质心升高 60 cm：整个人的质心相对躯干多升 0.05 × 60 cm，躯干就低这么多；和模拟核对：躯干和手臂都受重力，举手的一对内力由 h(t) 的加速度定出，两种跳法各积分一次，在躯干升到最高时比较。',
    p2: '取甲球原来的方向为正，比较带方向的动量之和：A 6 与 6、B 6 与 2、C 9 与 9、D 10 与 4、E 19 与 19，所以编的是 B、D；和冲量核对：甲、乙的动量改变 A −14 与 +14、B −16 与 +12、C −7 与 +7、D −13 与 +7、E −9 与 +9，不等大反向的就是编的。',
    p3: '另一块的速度 = (3.0 × (4, 0) − 1.0 × (0, 6))/2.0 = (6, −3)，速率 √45；和模拟核对：一对内力 (Ax, Ay)·sin(πt/τ)，解出让 1 kg 那块变成 (0, 6) 的 Ax、Ay，读出 2 kg 那块的速度。',
    p4: '水平方向动量守恒：2000v = 10 × 600 cos60°；和模拟核对：水平方向一对内力，二分出让炮弹的水平速度达到 300 m/s 的力，读出炮车的速度。',
  },
  compute() {
    // p1（cm）
    const frac = 0.05;
    const lift = 60;
    const p1 = agree(peakTrunk(1, frac, lift) - peakTrunk(2, frac, lift), frac * (2 * lift - lift), 'p1 指尖的高度差', 1e-6);

    // p2：[甲前, 乙前, 甲后, 乙后]，甲球原来的方向为正
    const records = [
      [12, -6, -2, 8],
      [10, -4, -6, 8],
      [9, 0, 2, 7],
      [10, 0, -3, 7],
      [14, 5, 5, 14],
    ];
    const bySum = records.map(([a, b, c, d]) => a + b !== c + d);
    const byImpulse = records.map(([a, b, c, d]) => c - a !== -(d - b));
    check(bySum.every((x, i) => x === byImpulse[i]), 'p2 两种判法一致');
    // 编的两条，不管方向相加时前后相等，正是错误直觉会放过的
    check(records.every(([a, b, c, d], i) => !bySum[i] || Math.abs(a) + Math.abs(b) === Math.abs(c) + Math.abs(d)), 'p2 编的两条份数直接相加前后相等');
    const p2 = chosen(byImpulse);

    // p3（m/s）
    const ex = explode(1, 2, [4, 0], 1, 0);
    const ey = explode(1, 2, [4, 0], 0, 1);
    // 1 kg 那块的末速度对 (Ax, Ay) 是线性的：解出让它变成 (0, 6) 的力
    const [Ax, Ay] = solveLinear(
      [
        [ex[0] - 4, ey[0] - 4],
        [ex[1], ey[1]],
      ],
      [0 - 4, 6],
    );
    const e3 = explode(1, 2, [4, 0], Ax, Ay);
    check(Math.abs(e3[0]) < 1e-9 && Math.abs(e3[1] - 6) < 1e-9, 'p3 1 kg 那块是 (0, 6)');
    const formula3 = Math.hypot((3 * 4 - 0) / 2, (0 - 6) / 2);
    const p3 = agree(Math.hypot(e3[2], e3[3]), formula3, 'p3 另一块的速率', 1e-9);

    // p4（m/s）
    const mShell = 10;
    const mGun = 2000;
    const vx = (A: number) => explodeX(mShell, mGun, A);
    const A4 = bisect((a) => vx(a)[0] - 600 * Math.cos(Math.PI / 3), 0, 1e7);
    const formula4 = (mShell * 600 * Math.cos(Math.PI / 3)) / mGun;
    const p4 = agree(-vx(A4)[1], formula4, 'p4 炮车后退的速度', 1e-9);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: p2 },
      p3: { type: 'number', value: p3 },
      p4: { type: 'number', value: p4 },
    };
  },
};

/**
 * 跳起摸高：躯干和两条手臂是三个质点（质量占体重 1 − 2f、f、f），都受重力。离地后举起 n 条手臂，举着的手臂相对
 * 躯干的高度按 h(t) = L·(1 − cos(πt/T))/2 从 0 升到 L，内力由相对加速度定出。返回躯干在举完以后的最高位置（cm）。
 * 离地时全身的速度相同，h′(0) = 0。不用「质心的运动不变」这句话。
 */
function peakTrunk(n: number, f: number, L: number): number {
  const g = 980;
  const v0 = 300;
  const T = 0.25; // 举手用的时间，比升到最高的时间 v0/g 短
  const hdd = (t: number) => ((L / 2) * (Math.PI / T) ** 2) * Math.cos((Math.PI * t) / T);
  // 每条举着的手臂受力 N − f g = f (a + h″)，其余部分（质量 1 − n f）受重力和 −nN，消去 N
  const mBody = 1 - n * f;
  const rising = (t: number) => {
    // a 是躯干的加速度：mBody·a = −mBody·g − n·f·(a + h″ + g)
    return -(mBody * g + n * f * (hdd(t) + g)) / (mBody + n * f);
  };
  const s = rk4((t, y) => [y[1], rising(t)], [0, v0], 0, T, 4000);
  const top = rk4Until((_t, y) => [y[1], -g], s, T, 1e-3, 1e7, (_t, y) => -y[1]);
  return top.y[0];
}

/** 一维：一对等大反向的内力 A·sin(πt/τ)，两者原来静止，返回 [炮弹的速度, 炮车的速度]。 */
function explodeX(m1: number, m2: number, A: number): number[] {
  const tau = 1e-2;
  return rk4((t) => {
    const f = A * Math.sin((Math.PI * t) / tau);
    return [f / m1, -f / m2];
  }, [0, 0], 0, tau, 2000);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
