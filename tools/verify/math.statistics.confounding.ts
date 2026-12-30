// 独立验算 math.statistics.confounding 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1 题：照份额加权算一遍，再按人头造一群船员、逐个数一遍。第 2 题：把题面里的事写成表，逐条问「轮着收」加这件事挡不挡得住。
// 第 3 题：把两群孩子里父母近视的比例从 0 到 1 全扫一遍，找最大的倍数。第 4 题：按地势分组、照全城住低处住高处的人口合起来，再把人按原来的格子重新加权算一遍；另把几种常见的错法各算一遍。
// 单独运行：npx tsx tools/verify/math.statistics.confounding.ts

import { fileURLToPath } from 'node:url';
import { runVerification, type Verification } from './lib.ts';

/** 判题的规则：误差不超过 max(abs, rel·|a|)。 */
const judgedRight = (x: number, a: number, abs = 1e-9, rel = 1e-3): boolean => Math.abs(x - a) <= Math.max(abs, rel * Math.abs(a));

const near = (x: number, y: number, eps = 1e-9): boolean => Math.abs(x - y) <= eps;

/** 第 2 题的一条说法：题面给的事，拆成三个问题。 */
interface Claim {
  /** 说的是产妇自己带来的东西，还是产房里的东西 */
  from: 'mother' | 'ward';
  /** 产房里的东西在两间里是不是一样；说的是产妇时不用 */
  sameInBoth?: boolean;
  /** 产房里的东西在哪一间更重；不知道哪一种更害人，写 'unknown' */
  worseIn?: 1 | 2 | 'unknown';
}

export const verification: Verification = {
  lesson: 'math.statistics.confounding',
  notes: {
    p1: '船员男 192/862、女 20/23，照三等舱 510 男、196 女加权，得 40.23%；另按 706 个人逐个加。不调（24）、只把男女对半（55）、照总人数反着加都判错',
    p2: '两间死亡率 9.92%、3.88%，一诊室高。瘴气两间一样，解释不了差别；太挤的方向反了（二诊室常满床）；身子弱由轮着收摊平；姿势、铃声两间不同，又没有数据说哪一样害人，挡不掉。D、E',
    p3: '父母不近视 225/1625、近视 546/1848；两群里父母近视的比例各从 0 扫到 1，最大的倍数在一群全近视、一群全不近视时取到，2.134 倍。5.5 倍、两组优势比 2.6 倍都判错',
    p4: '河水 114.8、别处 41.5，粗的倍数 2.77；照全城低处 93.6 万、高处 134.3 万合起来 106.6 对 44.6，得 2.391。照喝河水的人（2.17）、照喝别处水的人（2.49）的地势份额、两档对半（2.35）、不分组（2.8）、按水源分组的 1.3 取一位小数都判错；题面引的 2.8、2.3、1.3 也各核一遍',
  },
  compute() {
    // ---- p1 ----
    const third = { men: 510, women: 196, menAlive: 88, womenAlive: 90 };
    const crew = { men: 862, women: 23, menAlive: 192, womenAlive: 20 };
    const crude = (g: typeof third): number => (100 * (g.menAlive + g.womenAlive)) / (g.men + g.women);
    if (Math.round(crude(third)) !== 25 || Math.round(crude(crew)) !== 24) throw new Error(`p1：题面的两个比例不对 ${crude(third)}、${crude(crew)}`);
    const rateMen = crew.menAlive / crew.men;
    const rateWomen = crew.womenAlive / crew.women;
    const p1 = (100 * (third.men * rateMen + third.women * rateWomen)) / (third.men + third.women);
    // 逐个人加：706 名船员，男女的多少和三等舱一样
    let expected = 0;
    for (let i = 0; i < third.men + third.women; i++) expected += i < third.men ? rateMen : rateWomen;
    if (!near((100 * expected) / 706, p1, 1e-6)) throw new Error('p1：两种算法不合');
    for (const wrong of [crude(crew), crude(third), 50 * (rateMen + rateWomen)]) if (judgedRight(Math.round(wrong), p1, 0.5)) throw new Error(`p1：错答案 ${wrong} 会判对`);
    if (!judgedRight(Math.round(p1), p1, 0.5)) throw new Error('p1：照题面取整会判错');

    // ---- p2 ----
    const mortality = [1989 / 20042, 691 / 17791];
    if (!(mortality[0] > mortality[1])) throw new Error('p2：一诊室应该更高');
    const claims: Claim[] = [
      { from: 'ward', sameInBoth: true }, // 瘴气：两间紧挨着
      { from: 'ward', sameInBoth: false, worseIn: 2 }, // 太挤：二诊室常常满床
      { from: 'mother' }, // 产妇自己身子弱
      { from: 'ward', sameInBoth: false, worseIn: 'unknown' }, // 姿势：一诊室仰着，二诊室侧着
      { from: 'ward', sameInBoth: false, worseIn: 1 }, // 铃声：只在一诊室
    ];
    // 轮着收：产妇身上的东西两间一样多。产房里的东西要解释「一诊室高」，就得两间不同，而且不是二诊室更重
    const survives = (c: Claim): boolean => c.from === 'ward' && c.sameInBoth === false && c.worseIn !== 2;
    const left = claims.flatMap((c, i) => (survives(c) ? [i + 1] : []));
    if (left.length !== 2) throw new Error(`p2：剩下 ${left.length} 条`);

    // ---- p3 ----
    const none = 225 / 1625;
    const some = 546 / 1848;
    let best = 0;
    const steps = 400;
    for (let i = 0; i <= steps; i++)
      for (let j = 0; j <= steps; j++) {
        const lit = (i / steps) * some + (1 - i / steps) * none;
        const dark = (j / steps) * some + (1 - j / steps) * none;
        best = Math.max(best, lit / dark);
      }
    if (!near(best, some / none)) throw new Error(`p3：扫出的最大值 ${best} 不是 ${some / none}`);
    const oddsRatio = (546 / (1848 - 546)) / (225 / (1625 - 225));
    for (const wrong of [5.5, oddsRatio, some / ((225 + 546) / (1625 + 1848))]) if (judgedRight(wrong, best, 0.05)) throw new Error(`p3：错答案 ${wrong} 会判对`);
    if (!judgedRight(2.1, best, 0.05)) throw new Error('p3：照题面取整会判错');

    // ---- p4 ----
    const table = {
      low: { city: { pop: 57.3, rate: 116 }, other: { pop: 36.3, rate: 54 } },
      high: { city: { pop: 4.8, rate: 100 }, other: { pop: 129.5, rate: 38 } },
    };
    type Water = 'city' | 'other';
    type Level = 'low' | 'high';
    const waters: Water[] = ['city', 'other'];
    const levels: Level[] = ['low', 'high'];
    const sum = (xs: number[]): number => xs.reduce((s, x) => s + x, 0);
    // 题面引的三个倍数：不分地势 2.8，不分水源 2.3，按水源分组以后地势只剩 1.3
    const crudeWater = (w: Water): number => sum(levels.map((l) => table[l][w].pop * table[l][w].rate)) / sum(levels.map((l) => table[l][w].pop));
    const crudeLevel = (l: Level): number => sum(waters.map((w) => table[l][w].pop * table[l][w].rate)) / sum(waters.map((w) => table[l][w].pop));
    const crudeRatio = crudeWater('city') / crudeWater('other');
    if (crudeRatio.toFixed(1) !== '2.8') throw new Error(`p4：不分地势的倍数是 ${crudeRatio}`);
    if ((crudeLevel('low') / crudeLevel('high')).toFixed(1) !== '2.3') throw new Error('p4：不分水源的倍数不是 2.3');
    const popWater = (w: Water): number => sum(levels.map((l) => table[l][w].pop));
    const byWater = (l: Level): number => sum(waters.map((w) => popWater(w) * table[l][w].rate));
    const levelRatio = byWater('low') / byWater('high');
    if (levelRatio.toFixed(1) !== '1.3') throw new Error(`p4：按水源分组以后地势的倍数是 ${levelRatio}`);
    // 按地势分组，照给定的低处、高处份额合起来
    const ratio = (wLow: number, wHigh: number): number =>
      (table.low.city.rate * wLow + table.high.city.rate * wHigh) / (table.low.other.rate * wLow + table.high.other.rate * wHigh);
    const popLevel = (l: Level): number => sum(waters.map((w) => table[l][w].pop));
    const p4 = ratio(popLevel('low'), popLevel('high'));
    // 换一种办法：每一格的人乘上「这一档地势里喝这种水的占几成」的倒数，再直接比两种水的死亡率
    const reweighted = (w: Water): number => {
      const cells = levels.map((l) => ({ weight: table[l][w].pop / (table[l][w].pop / popLevel(l)), rate: table[l][w].rate }));
      return sum(cells.map((c) => c.weight * c.rate)) / sum(cells.map((c) => c.weight));
    };
    if (!near(reweighted('city') / reweighted('other'), p4)) throw new Error('p4：两种算法不合');
    if (!judgedRight(2.4, p4, 0.05)) throw new Error('p4：照题面取整会判错');
    const wrongs = { 照喝河水的人: ratio(57.3, 4.8), 照喝别处水的人: ratio(36.3, 129.5), 两档对半: ratio(1, 1), 不分组: crudeRatio, 按水源分组: levelRatio };
    for (const [name, wrong] of Object.entries(wrongs)) if (judgedRight(Number(wrong.toFixed(1)), p4, 0.05)) throw new Error(`p4：${name} ${wrong} 会判对`);

    return {
      p1: { type: 'number', value: p1 },
      p2: { type: 'choice', value: left },
      p3: { type: 'number', value: best },
      p4: { type: 'number', value: p4 },
    };
  },
};

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  process.exitCode = runVerification(verification) ? 0 : 1;
}
