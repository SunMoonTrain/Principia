# 查史料：sw009（线性代数六节、电磁学五节）

2026-12-24。不换题，只做两件事：把点名的题里关于历史和现实的说法联网核一遍，把藏在解答里的来历提到题面上。题号、难度档、选项次序没有动，讲解没有动。

## 改了什么

### 提了来历的

| 题 | 题面上添了什么 | 答案 |
|---|---|---|
| `linear-systems` p3 | 豪斯菲尔德 1971 年的 CT，照一层要从 180 个方向各取 160 个读数。接着「先看只照两个方向会怎样」 | 不变 |
| `linear-systems` p4 | 普特南 2008 年的游戏，2008 行 2008 列的空表，缩成 2 行 2 列。没有说原题谁赢 | 不变 |
| `linear-systems` p1 | 2018 年在网上传开的题。数换回原题的 170、130（原来是自编的 95、55），桌子由 75 厘米变成 150 厘米。原题只问桌子，这一句放在解答里，免得漏答案 | 选项不变 |
| `dot-product` p1 | 莫泽想出、没有发表，加德纳写进书里 | 不变 |
| `electric-field` p7 | 斯莱皮恩 1949 年的电磁飞船谜题。他自己的答案（平均推力是零）放在解答里 | 不变 |
| `electric-potential` p7（4） | 「做成 10 倍大」换成范德格拉夫 1933 年的真机器，半径 2.3 米，是 15 倍 | 330 J 变成约 1100 J，结论不变 |
| `gauss-law` p1 | 「晴天约 100 N/C」换成汤姆孙 1859 年 9 月 14 日在阿伯丁量到的 137 N/C | 2.1 块变成 2.9 块，答案、提示、解答、脚本一起改了 |

### 只改了数或解答的

- `rank-nullity` p6：空气密度 1.2 换成泰勒用的 1.25，1 吨 TNT 由 4.2×10⁹ 换成他用的 4.25×10⁹。${E}$ 由 7.1×10¹³ 变成 7.4×10¹³，仍是约 1.7 万吨。（4）的 0.0031 变成 0.0030，判断不变。「两万吨出头」写成后来核定的 2.1 万吨和 2021 年重测的约 2.5 万吨。末尾添了巴彻勒说的一句。
- `coulomb-law` p8：去掉「（暂找不到来源）」。参考解答补上库仑自己报的漏电快慢，照它算两分钟里斥力少 5% 上下。第 3 级提示补上「库仑自己也写道，只差半度」，和 1992、2006 两次重做。
- `vectors` p3：解答补了牛顿的回信。
- `cross-product` p4：解答补了 1971 年的实验。

### 没有动的

- `vectors` p1、p2，`cross-product` p1、p2，`electric-field` p1、p2，`continuous-charge` p1、p2，`dot-product` p3、p4，`matrices` p1、p2、p7，`electric-potential` p1：谜题、游戏、找错和估算，没有历史说法要核，现实里的数是常识或写明是设的。没有硬添历史。
- `cross-product` p3：来历本来就在题面上，核过是对的。

## 史料

打不开的网页（403、断线）没有当作看过，下面写明是从搜索结果里的摘录核的。

- **`vectors` p3**，1673 年惠更斯写信说两种颜色也许就够：https://eclass-b.uoa.gr/modules/document/file.php/PHS666/Newton%20vs.%20Huygens.pdf 。转录《哲学汇刊》1673 年的信，说黄和蓝也许就足够合成白，值得一试。同一处有牛顿的回信，说那样的白光和太阳的白光性质会不同。
- **`cross-product` p3**，Cook 和 Wood 2004 年的短文，费曼在饭桌上被难住：https://arxiv.org/pdf/1112.4813 （第 4 节，说此事出自该文，三角形因此得名）；https://en.wikipedia.org/wiki/One-seventh_area_triangle 。原文要付费，没有看到，题面照旧写「据……说」。
- **`cross-product` p4**，香芹酮两种分子的气味，1971 年用化学互变证明：https://www.ncbi.nlm.nih.gov/pubmed/5573954/ （搜索结果里的摘要：留兰香、葛缕子，由互变、独立合成和拆分坐实）；https://en.wikipedia.org/wiki/Carvone 。
- **`rank-nullity` p6**，照片 1947 年解密，泰勒取的密度 1.25、每吨 4.25×10¹⁶ 尔格，得 16800 吨，不含辐射出去的部分：https://jmahaffy.sdsu.edu/courses/f09/math636/lectures/allometric_dim/taylor.blast.wave.II.pdf （原文）。
  - 0.025 秒配 130.0 米：https://www.phys.uconn.edu/~rozman/Courses/P2200_25F/downloads/trinity-test.data （照泰勒表 1 录的数据；原文扫描件里这张表认不出字）。
  - 泰勒写文章时当量仍然保密，巴彻勒说军方轻轻责备过他：https://www.parabola.unsw.edu.au/sites/default/files/2024-04/vol47_no2_2.pdf （Deakin 2011）。
  - 战后重算是 21 千吨，2021 年约 24.8 千吨：https://www.lanl.gov/media/publications/national-security-science/0721-trinity-revisited 。
- **`coulomb-law` p8**，三次的读数，「只差半度」，1992 年 Heering 的怀疑，2006 年的重做（36° 起，拧到 567° 停在 8.5°）：http://www.scienzadellecostruzioni.co.uk/Documenti/Replication%20of%20Coulomb%E2%80%99s%20Torsion%20Balance.pdf （Martínez 2006，译了库仑的原文）。那一次中间停在 19.5°，不是 18°。文中算出的指数是 1.981 和 1.842，和参考解答合。
  - 两分钟、漏电可以不计，30° 时三分钟靠近 1°：https://skullsinthestars.com/2026/03/19/coulombs-remarkable-experiment-in-electricity-1785/ （引库仑的译文）。
  - 「5% 上下」是我们照库仑的数算的，不是库仑说的：斥力和电荷的平方成正比，三分钟少约 8%，两分钟少约 5%。
- **`electric-field` p7**，斯莱皮恩 1949 年的谜题：https://manuscript.isc.ac/Inventory/49/1496766.htm （《Electrical Engineering》68 卷 2 期 145–146 页，题目和摘要，没有写作者）；https://www.altsci.net/the-slepian-drive-james-corums-propellantless-propulsion-proposal/ （写明作者、线圈和电容器、245 页的答案：平均推力是零）；https://wiki.naturalphilosophy.org/index.php?title=Electromagnetic_Space_Ship%3A_An_Electrical_Essay 。原文没有看到，所以没有写他当年的原话。
  - 靠电荷之间的时间差造发动机，真有人算过：https://arxiv.org/abs/2105.05681 。没有写进题里。
- **`electric-potential` p7**，球直径 15 英尺，1933 年 11 月公开演示，两球之间 510 万伏：https://en.wikipedia.org/wiki/Round_Hill_generator ；直径另见《科学新闻》1933 年 1 月 14 日（搜索结果里的摘录）https://www.sciencenews.org/article/january-14-1933-issue 。
  - 除颤器第一次 120 到 200 焦：https://www.merckmanuals.com/professional/cardiovascular-disorders/arrhythmias-and-conduction-disorders/direct-current-dc-cardioversion-defibrillation （搜索结果里的摘录）。
  - 0.1 A 经过心脏几秒能致命：https://pmc.ncbi.nlm.nih.gov/articles/PMC2763825 （搜索结果里的摘录，100 毫安是心室颤动的门槛）。
- **`gauss-law` p1**，日期、地点、离地 3 英尺、115 个丹聂耳电池、人躺在地上，合 137 V/m，地负空气正：https://arxiv.org/pdf/1305.5347 （Aplin 和 Harrison 2013，引汤姆孙原文）。晴天约 100 V/m 也是对的，换成 137 是为了用当年的数。
- **`dot-product` p1**，莫泽想出、没有发表，加德纳写进《Mathematical Circus》：https://bobson.ludost.net/copycrime/mgardner/gardner08.pdf 和 http://bit-player.org/2011/the-n-ball-game/ （两页都打不开，用的是搜索结果里的摘录）；复核时打开了加德纳《The Colossal Book of Mathematics》的全文 https://archive.org/stream/martingardnerthecolossalbookofmathematics/Martin%20Gardner%20-%20The%20Colossal%20Book%20Of%20Mathematics_djvu.txt （超球面那一章写明是莫泽发现、没有发表的悖论）；https://theplantnews.com/2026/10/19/math-now-thinking-outside-the-box/ （打开看过，同样的说法）。
- **`linear-systems` p1**，原题是 170 和 130，桌子 150 厘米，据说出给中国小学生：https://mel.fm/novosti/2456930-golovolomka-dlya-kitayskikh-shkolnikov-privela-v-zameshatelstvo-polzovateley-seti （2018 年 10 月 1 日）；https://mathematicsart.com/?p=3223 。
- **`linear-systems` p3**，180 个方向、每个 160 个读数、28800 个、80×80 格：https://scispace.com/pdf/computerized-transverse-axial-scanning-tomography-part-i-13qymylxxq.pdf （豪斯菲尔德 1973 年的原文，搜索结果里的摘录）；https://en.wikipedia.org/wiki/History_of_computed_tomography 。第一位病人在 1971 年 10 月 1 日。
  - 出入：https://physicstoday.aip.org/features/computed-tomography-turns-50 说每个方向 80 个读数，一共 14400 个。照原文写。原文复核时也打不开，另有 https://www.wikidoc.org/index.php/Computed_tomography （打开看过）说 1971 年的样机在 180 个方向各取 160 个平行的读数。
- **`linear-systems` p4**，普特南 2008 年 A2，后填的 Barbara 赢：https://kskedlaya.org/putnam-archive/2008s.pdf 。她的两种办法之一就是跟着填同样的数。

没有查不到、要加括注的说法。

## 验算

另写 node 算式重算：泰勒的数得 17473 吨、0.00296；地球 6.19×10⁵ C，2.86 块；大球 ${15^3}$ 倍约 1130 J，照直径 15 英尺细算约 1180 J；漏电两分钟少 5.2% 到 5.7%。`linear-systems`、`gauss-law` 的脚本随数改了。

## 检查

- `npm run content`：0 个错误，0 个警告。
- 改过的九节 `npm run check` 没有 ✗，验算脚本都一致。`continuous-charge`、`matrices` 没有动，没有重跑。
- `npm run build` 以后，九节 `npm run check:page` 都没有毛病。
- `git status --short progress/` 是空的。没有提交。

## 复核

2026-12-24，没有参加查史料的新会话。PDF 都抽出文字读了原句。

### 改了

- `coulomb-law` p8 第 3 级提示：原来只写 2006 年的重做「最后也停在 8.5°」，没有写中间那次停在 19.5°，读起来像是全对上了。补上 19.5° 和差了 1.5°。照这组数算，前两次的指数是 2.26（文中 2.263），后两次是 1.65。
- `coulomb-law` p8 参考解答：「那天两球相距 30° 时」去掉「那天」，引的译文里没有看到这个说法。
- `linear-systems` p1 解答：「原题只问桌子有多高，就是看中了这一点」是替出题的人猜心思，没有来源，改成「问的正是定得下来的那个量」。
- `linear-systems` p4 题面：来历那段和下一段都从「两人轮流……填数」说起，重复，压短了来历那段。
- `electric-potential` p7（4）参考解答：题面给了 2.3 m，直接用它算得约 1200 J，和「15 倍」算出的约 1100 J 不同，写明也对。

### 核过，站得住

- 打开原文或引原文的页面核的：惠更斯和牛顿的信；汤姆孙的日期、地点、3 英尺、115 个电池、人躺在地上（137 V/m 是后人照每个电池 1.08 V 折算的，题面写「照他的读数算」，不错）；泰勒的 1.25、4.25×10¹⁶ 尔格、16800 吨、不含辐射出去的部分；130.0 米；巴彻勒的话；21 和 24.8 千吨；库仑的三次读数、只差半度、两分钟；普特南 A2；莫泽的悖论（加德纳的书）。
- 打开转述的页面核的：斯莱皮恩的谜题和答案；1933 年的起电机（同一页还说每个球约 350 万伏，和这里估的 300 万伏接近）；猫和乌龟的题（另有 https://www.lada.kz/another_news/63410-polzovateli-slomali-mozg-pytayas-reshit-zadachku-dlya-kitayskih-shkolnikov.html ，同一天，数相同）；CT 的 180 和 160；费曼的饭桌（只有维基转述短文）。
- 只看到搜索结果里的摘录：1971 年香芹酮的论文；除颤器双相首次 120 到 200 焦（默克手册）。0.1 A 经过心脏那条另查了一次，没有查到新的来源，仍只靠前面那条摘录。

### 只看题面重做

`linear-systems` p1 得 B、E，p3 得 1 和 9，p4 得 B；`dot-product` p1 得 10；`gauss-law` p1 得 2.86，填 2.9 在 2% 的容差以内；`electric-field` p7、`electric-potential` p7、`rank-nullity` p6 和参考解答合。没有第二种读法，来历都没有说漏答案。

### 检查

- `npm run content` 0 个错误、0 个警告。十一节 `npm run check` 没有 ✗，验算脚本都一致。
- `npm run build` 通过，改过的九节 `npm run check:page` 都没有毛病。`continuous-charge`、`matrices` 没有改动，没有跑页面检查。
- `git status --short progress/` 是空的。`status` 仍是 `reviewed`。没有提交。
