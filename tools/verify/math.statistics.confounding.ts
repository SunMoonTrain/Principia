// 独立验算 math.statistics.confounding 的 p1–p4（简单题、中等题）。
// 只按题意计算，不读标准答案；比对在 lib.ts 的 runVerification 里做。
// 第 1 题：照份额加权算一遍，再按人头造一群船员、逐个数一遍。第 2 题：把题面里的事写成表，逐条问「轮着收」加这件事挡不挡得住。
// 第 3 题：把两群孩子里父母近视的比例从 0 到 1 全扫一遍，找最大的倍数。第 4 题：按水源分组、照全城人口合起来，再按人头换一种次序算；另把几种常见的错法各算一遍。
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
  /** 产房里的东西在哪一间更重 */
  worseIn?: 1 | 2;
}

export const verification: Verification = {
  lesson: 'math.statistics.confounding',
  notes: {
    p1: '船员男 192/862、女 20/23，照三等舱 510 男、196 女加权，得 40.23%；另按 706 个人逐个加。不调（24）、只把男女对半（55）、照总人数反着加都判错',
    p2: '两间死亡率 9.92%、3.88%，一诊室高。瘴气、生孩子凶险两间一样，解释不了差别；太挤的方向反了；身子弱由日子摊平；只有铃声在一诊室更重，挡不掉。只有 E',
    p3: '父母不近视 225/1625、近视 546/1848；两群里父母近视的比例各从 0 扫到 1，最大的倍数在一群全近视、一群全不近视时取到，2.134 倍。5.5 倍、两组优势比 2.6 倍都判错',
    p4: '低处 92.0、高处 40.2，粗的倍数 2.29；照全城 62.1 万、165.8 万合起来 70.9 对 54.9，得 1.291。照低处人口（1.21）、照高处人口（1.40）、两组对半（1.23）都不该判对',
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
      { from: 'ward', sameInBoth: true }, // 瘴气：紧挨着，一年到头都收人
      { from: 'ward', sameInBoth: false, worseIn: 2 }, // 太挤：二诊室更挤
      { from: 'mother' }, // 产妇自己身子弱
      { from: 'ward', sameInBoth: true }, // 生孩子本来就凶险
      { from: 'ward', sameInBoth: false, worseIn: 1 }, // 铃声：只在一诊室
    ];
    // 轮着收：产妇身上的东西两间一样多。产房里的东西要解释「一诊室高」，就得两间不同，而且一诊室更重
    const survives = (c: Claim): boolean => c.from === 'ward' && c.sameInBoth === false && c.worseIn === 1;
    const left = claims.flatMap((c, i) => (survives(c) ? [i + 1] : []));
    if (left.length !== 1) throw new Error(`p2：剩下 ${left.length} 条`);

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
    const crudeRate = (r: typeof table.low): number => (r.city.pop * r.city.rate + r.other.pop * r.other.rate) / (r.city.pop + r.other.pop);
    const crudeRatio = crudeRate(table.low) / crudeRate(table.high);
    if (crudeRatio.toFixed(1) !== '2.3') throw new Error(`p4：不分水源的倍数是 ${crudeRatio}`);
    const merged = (r: typeof table.low, wCity: number, wOther: number): number => (r.city.rate * wCity + r.other.rate * wOther) / (wCity + wOther);
    const ratio = (wCity: number, wOther: number): number => merged(table.low, wCity, wOther) / merged(table.high, wCity, wOther);
    const wCity = table.low.city.pop + table.high.city.pop;
    const wOther = table.low.other.pop + table.high.other.pop;
    const p4 = ratio(wCity, wOther);
    // 换一种次序：全城的人都住低处、都住高处，各死多少人
    const deaths = (r: typeof table.low): number => wCity * r.city.rate + wOther * r.other.rate;
    if (!near(deaths(table.low) / deaths(table.high), p4)) throw new Error('p4：两种算法不合');
    if (!judgedRight(1.3, p4, 0.05)) throw new Error('p4：照题面取整会判错');
    const wrongs = { 照低处人口: ratio(57.3, 36.3), 照高处人口: ratio(4.8, 129.5), 两组对半: ratio(1, 1), 不分组: crudeRatio };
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
