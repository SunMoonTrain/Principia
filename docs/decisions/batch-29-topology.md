# 批次 29 · 拓扑第二批（写完这个领域）：决定稿

2026-12-13 起草，**待用户过目批准**。原来的拓扑决定稿（`b27/decisions-topology.md`，批次 27 时起草的第二批 3 节）和批次 28 的范围稿都在旧电脑的备份目录里，丢了；这份按仓库里留下的线索（plan.md「- 批次 27：」一项的拓扑各条、「- 批次 28：」一项的收尾、TODO.md「批次 29 的起草」「拓扑、群表示论」「待定的决定」各条、`docs/decisions/batch-28-abstract-algebra.md`、`batch-28-differential-geometry.md`）和现在的文件重新调研、重新起草。没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`，没有跑构建。

**批准和补充**（写代码的会话记；正文原话不改，以这里为准）：

- 2026-12-14 用户批了：第 6 节各条全照推荐，都取甲。第 1 条不拆节；第 2 条两条定理一条放 `heine-borel`、一条放 `quotient-topology`；第 3 条 `covering-spaces` 改挂 `path-connectedness`；第 4 条 `quotient-spaces` 的前置换成 `number-constructions`；第 5 条叫「莫比乌斯带」；第 6 条 `surfaces` 改成 `sketch`；第 7 条 goal 改「绕数」、拓扑自己进表 `math.topology.winding-number`；第 8 条收尾给 `isomorphism-theorems` 那句旁白加链接、那一节退回复核。大纲改动（前置 8 处、goal 2 处、`surfaces` 文件头加 `proofPolicy: sketch`）已落盘，构建 0 个警告，分波和稿里算的一致（4、3、3、2、1 节）。
- 史实（用户 2026-12-14 定的，改了 plan.md「句子和情境」那一条）：拿不准、核不了来源的史实可以写，在那一句末尾括注「（暂找不到来源）」。稿里第 8 节列的「正文不写或改成稳妥说法」的各处（海涅、博雷尔、勒贝格各自的贡献，希伍德 1890，欧拉多面体公式的年份，布劳威尔的年份，纳什用不动点定理等），要用就照这个办；有把握是错的仍然不写。
- 篇幅（用户 2026-12-14 读了第一波以后定的，从第二波起；plan.md「一级台阶 = 一个小节」里「篇幅放宽」那一条）：20 到 30 分钟是目标，不是上限，内容需要时可以写到 60 分钟（3120 个汉字），不为压篇幅省略内容。这份稿子里各节的分钟数和字数预算只当参考；为守 30 分钟写的退路（删例 2、把主线定理的证明挪进题目、旁白压成一句、估到上限就提拆节）都不必用，该有的例题、边界情况、白话读法、证明里的步子写足。也不要注水，一节只引入一两个新概念这一条不变。
- 写下来以后查出的稿子的毛病，接着记在这里。
- 第五波查出的：第 3.13 节（`brouwer-fixed-point`）例 1 的 $h(x)=\frac{\|x\|_\infty}{|x|}x$ 方向写反，它把正方形送到圆盘；估 26 到 28 分钟，实写 60。第 3 题「登山的僧人」链上 `closed-interval-properties` 例 2 已经讲过，换了；第 6 题不提矩阵（线性代数不在链上）。拓扑到这里写完。
- 第四波查出的：第 3.12 节（`euler-characteristic`）估的篇幅差得远，引入五个新概念，补全要约 65 分钟，用户 2026-12-21 定了拆成两节：`euler-characteristic`「欧拉示性数」（标题、goal 改了；多面体公式、剖分、χ、四种曲面）和新建的 `math.topology.surface-classification`「连通和与曲面分类」（连通和、亏格、分类定理），后一节挂前一节；第 6 节第 1 条原来定的是不拆。这一批拓扑变成 15 节。3.12 里引 `surfaces` 的锚点现在在 `orientability`；微分几何 `gauss-bonnet` 仍挂 `euler-characteristic`，亏格和 2 − 2g 在后一节，只能当旁白链过去。第 3.11 节（`circle-fundamental-group`）例 1 后半和 `covering-spaces` 第 8 题（1）同一个论证，换成「绕两圈挪不成一圈」；平面里绕数不变的定理，证明里要先由限制定理把同伦看成到去掉一点的平面的映射，这一步原来没写；用户 2026-12-21 定了不拆、留 61 分钟（新概念只有绕数一个）。
- 第三波查出的：第 3.10 节（`surfaces`）把闭曲面定义成「紧致、连通的曲面」，可它的链上没有 `connectedness`，补了前置；估的 27 到 30 分钟差得远，写足要约 76 分钟，用户 2026-12-21 定了拆成两节：`surfaces` 和新建的 `orientability`「可定向性与剪开再粘」，这一节的第 4、5 步、例 1 和有关的题归后者，`euler-characteristic` 改挂后者（第 3.12 节里引 `surfaces#def-orientable` 等处，锚点现在在 `orientability`）；这一批从 13 节变成 14 节；第 5 题草案「横着剪两刀」剪出的是两个圆柱面，照读字的约定要竖着剪；第 8 题（1）和 `quotient-topology` 第 7 题是同一问。第 3.9 节（`covering-spaces`）第 6 题说映射连续用 `product-topology`，它不在链上；第 7 题草案（3）被讲解主线先说掉；群表示论「二重覆盖就是它」那句旁白不对（SU(2)→SO(3) 是二重覆叠，但不是角度乘 2 那个），删了。第 3.8 节（`fundamental-group`）第 3 题草案选项 5「用来回走说即可」证不出两个类不同；单连通的定义没说空集算不算（正文：对某一点，空集不算）。
- 第二波查出的：第 3.5 节（`homotopy`）第 4、6 步用的等价关系、等价类不在链上，正文写成三条性质；第 2 步「撕开」的说法和反例对不上，删了；第 3 题和 `path-connectedness` 第 3 题太像、第 7 题（1）被误区先答掉还用了链外的紧致，都换了。第 3.6 节（`quotient-topology`）第 2 题的选项照搬讲解判过的例子，换了；第 7 题说「严格的区分见欧拉示性数那一节」许诺多了，改成「这里不证」；第 7 题（2）和第 3.10 节第 8 题（1）是同一问，写 `surfaces` 时换掉或回指。第 3.7 节（`sequential-compactness`）第 3 题「信号看直线距离」推不出该取弦长，正文直接规定取弦长、去掉了环线的壳子；第 2 题和 `subsequences` 的例子几乎一样，换了；勒贝格数另立锚点 `def-lebesgue-number`。
- 第 3.11 节（`circle-fundamental-group`）在去掉原点的平面里用直线同伦时，单引 `homotopy#thm-straight-line-path` 不够：先在整个平面里用，验出不过原点，再由限制定理缩回去。第 3.13 节第 4 题选项 B 想借的「圆周上 $x\mapsto-x$ 与恒等映射同伦」，`homotopy` 里没有留。
- 情境标得松：第一波 4 节初审都被数出有情境的题不够 4 道（光伏板、细杆的影子、钟面、地铁换乘去掉故事题目照样成立）。口径是「去掉故事题目照样成立的不算」，稿里标 ★ 的不算数；后面各节写稿时照这个口径自己数。纯拓扑的节找不到真情境时用具体的数学对象，不硬编，可以不凑满 4 道（两道思考题至少一道接现实或历史的真问题照旧要满足）。
- 第 3.1 节（`product-topology`）第 4 条和第 4.1 节的表把 `metric-convergence#thm-coordinatewise` 当成这一节的上游，它不在链上；正文证 $\R\times\R$ 的积拓扑就是标准拓扑时直接拆 $d_2$ 的平方。第 3.6 节（`quotient-topology`）第 8 题草案问「为什么上边要整条粘成一点」，`product-topology` 第 7 题（4）的提示已经答了：写 `quotient-topology` 时把这一点写进题干当已知，只问全部的粘法和同胚的证明。
- 第 3.2 节（`quotient-spaces`）：图的安排里「标着 $q$ 的箭头」应为 $p$；第 7 题草案举的两个例子里「开集的像」都构成拓扑，看不出有限交失败，正文换成 $\R$ 里只粘 0、1；第 8 题草案引了 `continuous-maps:71` 的剪口、第 6 题草案又问半开区间的角，叠在一起成了三道题一个结论，正文只在第 2 题的一个选项里留「接缝处跳」。第 4 题和 `product-topology` 第 8 题都拿色相当圆周：HSV 留给 `product-topology`，这一节第 4 题改成纯数学题（$[0,3]$ 里把 $[1,2]$ 捏成一点）。「粘合」留给 `quotient-topology` 起名，这一节只说「粘起来」。给 `surfaces`：三维里筷子的朝向只回指 `quotient-spaces` 第 6 题（1）（2）的同胚。
- 第 3.3 节（`heine-borel`）第 7 题（3）的草案和讲解主线第 5 条撞了，正文换了；第 4 题草案末句只说了 0° 和 360° 要粘起来，漏了仰角 90° 时各方位角是同一个朝向，正文补全。给收尾：`compactness:65` 的「这里不证」改成链到 `heine-borel#thm-compact-closed`。
- 第 3.4 节（`path-connectedness`）第 4 条说「是等价关系」，可等价关系不在这一节和 `homotopy` 的链上：正文写成三条性质（`thm-path-equivalence`），「等价关系」只按规矩 C 标；`homotopy`、`fundamental-group` 说道路类时照这个办。粘接引理正文只写了两个闭集的情形，`covering-spaces` 要用有限个闭集的粘接时当场说一句。`path-connectedness` 第 2 题的解答已经写出回程就是去程倒着走，`fundamental-group` 第 3 题草案的选项 1 只问道路类就太容易了，写那一节时换。第 8 题草案本来设计成「照第 5 题」，两题成了一个论证，正文把第 8 题第 2 问换了。

约定：

- 行号都是今天（2026-12-13，`8a399f9`）的行号。TODO.md 里引的 plan.md 行号是 12-08 的，按 TODO.md:3 的换算加过了（例如 TODO 说的 plan.md:2688、2898 现在是 2709、2919）。已写小节的行号照今天的文件逐个打开核过（例如 plan.md 说的 `connectedness:82`「道路连通」现在是 `:94`，`compactness:59`「这里不证」现在是 `:65`）。
- 层级照 plan.md 的口径：根节点第 0 层，层级 = 1 + 前置的最大层级；页面上显示第「层级 + 1」层。试算用 scratchpad 里的 `levels.mjs`（`C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\levels.mjs`，同口径，输出的是页面层数）和 `b29-topology\anc.mjs`（列一节的整条前置链），临时目录，会被清掉。
- 题目草案里的数都用脚本算过（`b29-topology\calc.mjs`、`words.mjs`、`prod.mjs`、`quot.mjs`）。
- 「我替你定的」：小事，按推荐直接写进正文，不进第 6 节。

---

## 0. 一页摘要

- 写 13 节，都是已有的大纲，写完拓扑 25 节就全了。分 5 波：(1) `product-topology`、`quotient-spaces`、`heine-borel`、`path-connectedness`；(2) `homotopy`、`quotient-topology`、`sequential-compactness`；(3) `fundamental-group`、`covering-spaces`、`surfaces`；(4) `circle-fundamental-group`、`euler-characteristic`；(5) `brouwer-fixed-point`。本批内最长的链 5 节，合计约 362 分钟。
- **不新建 id，不改标题**，所以没有撤不回的改动、不要迁移脚本。四节证明重的（基本群、覆叠、圆周的基本群、布劳威尔）逐节估了字数：把「道路同伦、换参数」放进 `homotopy`，「同伦提升」放进 `circle-fundamental-group`，「诱导同态」放进 `brouwer-fixed-point`，四节都在 27–30 分钟，不用拆；`fundamental-group`、`circle-fundamental-group` 估到 30，退路写具体了（第 3 节），真压不下来的拆法列在第 6 节第 1 条（不推荐）。
- 大纲改动（都能撤）：前置 8 处——`heine-borel` 加 `hausdorff`；`sequential-compactness` 的 `compactness` 换成 `heine-borel`；`path-connectedness` 加 `closure-interior`；`quotient-spaces` 的 `equivalence-relations` 换成 `math.logic-sets.number-constructions`；`quotient-topology` 加 `heine-borel`；`surfaces` 去掉 `compactness`；`covering-spaces` 的 `fundamental-group` 换成 `path-connectedness`；`circle-fundamental-group` 加 `fundamental-group`。goal 改 2 节（`circle-fundamental-group` 的「环绕数」改「绕数」；`quotient-topology` 的「默比乌斯带」看第 6 节第 5 条）。`surfaces` 文件头加 `proofPolicy: sketch`（第 6 节第 6 条）。全部改完层级变 7 节（都是大纲：`quotient-topology`、`sequential-compactness`、`surfaces`、`euler-characteristic` 各 +1，`covering-spaces`、`circle-fundamental-group`、`brouwer-fixed-point` 各 −1），已写 0 节，全站多余前置 0→0，微分几何 `gauss-bonnet` 第 21 层不变。
- 两条还没有落点的定理（TODO.md:316）：「豪斯多夫空间里紧致集是闭集」放 `heine-borel`（证 $\R^n$ 里紧致推出闭要它），「紧致空间到豪斯多夫空间的连续双射是同胚」放 `quotient-topology`（证粘出来的空间和圆周、圆柱面、环面同胚要它）；收尾在 `compactness:65`、`continuous-maps` 第 7 题第 3 级提示加链接，两节退回 `written`。
- 抽象代数：`fundamental-group` 的链上只有 `divisibility`、`groups`、`modular-arithmetic`、`subgroups`、`homomorphisms` 五节；`isomorphism-theorems#thm-r-mod-z`、商群、共轭都在链外，只当旁白。`covering-spaces` 改挂以后链上一节抽象代数也没有。
- 术语表 35 条 → 84 条（新进 49 条，批次 27 定下的 9 条都在里面，id 照旧）。收尾要补标别的领域的：莫比乌斯带（多变量微积分 `surface-integrals:32`、`:75`，微分几何 `gauss-map:43`）、克莱因瓶（`regular-surfaces:28`）、环面（`principal-curvatures:106`、`:140`），`status` 不动。

---

## 1. 这一批写哪几节

proofPolicy：12 节是领域的 `full`，主线定理在讲解里证完；`euler-characteristic` 文件头本来就是 `sketch`；`surfaces` 推荐也改成 `sketch`（第 6 节第 6 条）。分钟是调研估的区间（照拓扑批次 27 已审 12 节的读速：讲解加例题的汉字 ÷ 52，plan.md:2891 定稿 1247–1547 字、24–30 分钟），汉字预算 = 区间上端 × 52（plan.md:48），设计稿可以定得更低、不能更高。层是改完前置以后的（0 起算）。

| 波 | id | 标题 | goal | 直接前置（改完） | 层 | 分钟 | 预算 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `product-topology` | 积拓扑 | 会写出两个空间的积拓扑，并证明映到积空间的映射连续当且仅当它的各个分量连续。（不改） | `bases-subspaces`、`continuous-maps`（不改） | 12 | 26–28 | 1456 | 积拓扑（积空间） |
| 1 | `quotient-spaces` | 商空间 | 会由等价关系写出商拓扑，并用自然映射判断从商空间出发的映射是否连续。（不改） | `continuous-maps`、`math.logic-sets.number-constructions`（改） | 12 | 26–28 | 1456 | 自然映射、商拓扑（商空间） |
| 1 | `heine-borel` | 海涅-博雷尔定理 | 会证明$\R^n$中的有界闭集是紧致的，并用它判断具体的集合是否紧致。（不改） | `compactness`、`hausdorff`（加） | 13 | 27–29 | 1508 | 有界集（海涅-博雷尔定理是定理） |
| 1 | `path-connectedness` | 道路连通 | 会判断空间是否道路连通，并用拓扑学家的正弦曲线区分连通与道路连通。（不改） | `connectedness`、`closure-interior`（加） | 13 | 28–30 | 1560 | 道路、道路连通（粘接引理、道路的乘积是工具） |
| 2 | `homotopy` | 同伦 | 会构造两个映射之间的同伦，并判断空间是否可缩。（不改） | `path-connectedness`、`product-topology`（不改） | 14 | 27–29 | 1508 | 同伦、可缩（凸集、道路同伦顺带） |
| 2 | `quotient-topology` | 商拓扑与粘合 | 会用商拓扑把正方形粘成圆柱面、环面和莫比乌斯带。（「默比乌斯带」改不改看第 6 节第 5 条） | `quotient-spaces`、`product-topology`、`heine-borel`（加） | 14 | 28–30 | 1560 | 粘合、环面、莫比乌斯带 |
| 2 | `sequential-compactness` | 列紧性 | 会证明勒贝格数引理，并用它证明在度量空间中紧致等价于每个点列都有收敛的子列。（不改） | `heine-borel`（换） | 14 | 27–29 | 1508 | 列紧、勒贝格数 |
| 3 | `fundamental-group` | 基本群 | 会定义道路类的乘法，并说明基本群为什么构成群、为什么和基点的选择无关。（不改） | `homotopy`、`math.abstract-algebra.homomorphisms`（不改） | 15 | 28–30 | 1560 | 环路与基点、基本群（单连通顺带） |
| 3 | `covering-spaces` | 覆叠空间与道路提升 | 会识别覆叠映射，并用道路提升性质在覆叠空间里跟踪道路。（不改） | `path-connectedness`、`sequential-compactness`（换） | 15 | 27–29 | 1508 | 覆叠映射（均匀覆叠）、提升 |
| 3 | `surfaces` | 曲面与多边形粘合 | 会用多边形各边的粘合方式描述球面、环面、射影平面和克莱因瓶，并判断曲面是否可定向。（不改） | `quotient-topology`（去掉 `compactness`） | 15 | 25–28 | 1456 | 曲面（闭曲面）、多边形表示、可定向（射影平面、克莱因瓶是例子） |
| 4 | `circle-fundamental-group` | 圆周的基本群 | 会用道路提升证明圆周的基本群是$\Z$，并用绕数描述闭曲线绕一点转了几圈。（改） | `covering-spaces`、`fundamental-group`（加） | 16 | 28–30 | 1560 | 绕数（同伦提升是工具） |
| 4 | `euler-characteristic` | 欧拉示性数与曲面分类 | 会计算曲面的欧拉示性数，并用它和可定向性区分闭曲面。（不改，`sketch`） | `surfaces`（不改） | 16 | 25–28 | 1456 | 剖分、欧拉示性数（连通和、亏格顺带） |
| 5 | `brouwer-fixed-point` | 布劳威尔不动点定理 | 会用圆周的基本群证明二维的布劳威尔不动点定理，并说出它的直观含义。（不改） | `circle-fundamental-group`、`contraction-mapping`（不改） | 17 | 26–28 | 1456 | 诱导同态、收缩（布劳威尔不动点定理是定理） |

- 写稿的先后（本批内的 after）：第 1 波 4 节只挂已写的节；第 2 波 `homotopy` ← `path-connectedness`、`product-topology`，`quotient-topology` ← `quotient-spaces`、`product-topology`、`heine-borel`，`sequential-compactness` ← `heine-borel`；第 3 波 `fundamental-group` ← `homotopy`，`covering-spaces` ← `path-connectedness`、`sequential-compactness`，`surfaces` ← `quotient-topology`；第 4 波 `circle-fundamental-group` ← `covering-spaces`、`fundamental-group`，`euler-characteristic` ← `surfaces`；第 5 波 `brouwer-fixed-point` ← `circle-fundamental-group`。同一波的节互不在对方链上，正文里也别互相引。
- 跨领域前置都已 `reviewed`：`math.logic-sets.number-constructions`（批次 26）、`math.abstract-algebra.homomorphisms`（批次 28，`fad7efc` 收尾以后），不用等。
- 13 节合计约 362 分钟（各节区间中点之和）。`path-connectedness`、`quotient-topology`、`fundamental-group`、`circle-fundamental-group` 四节估到 30，写稿时最容易超；退路在第 3 节各节末尾。

---

## 2. 大纲改动清单

一次落盘，单独一个提交。goal、文件头里有反斜杠，用 Read、Edit、Write 改（plan.md:282），改完跑 `npm run content`，看没有多余前置的警告，再核对层级和下面列的一致。

### 2.1 新建的节（撤不回）

没有。13 节都是已有的大纲 id，标题都不改。指向它们的已写链接文字（`compactness:76`、`:78`，`connectedness:94`，`compactness` 第 4 题第 3 级提示和参考解答，`contraction-mapping` 第 8 题第 3 级提示，数学分析 `extreme-value` 第 7 题、`subsequences` 第 7 题第 3 级提示，逻辑与集合 `equivalence-relations` 第 8 题第 3 级提示）都和现在的标题一致，不用动。

### 2.2 标题、goal、文件头改动（id 不变）

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `circle-fundamental-group` | goal「会用道路提升证明圆周的基本群是$\Z$，并用环绕数描述闭曲线。」 | 「会用道路提升证明圆周的基本群是$\Z$，并用绕数描述闭曲线绕一点转了几圈。」 | 「环绕数」在电磁学 `ampere-law` 第 7 题已经指 linking number（两条闭曲线互相套了几圈），plan.md:1747 要求「拓扑以后用『环绕数』指 winding number 时和电磁学这一处分开」（TODO.md:270）；复分析 `argument-principle#def-winding-number` 叫「绕数」（winding number），拓扑也叫「绕数」，两边英文一致。见第 6 节第 7 条。 |
| `quotient-topology` | goal 里写「默比乌斯带」 | 第 6 节第 5 条选甲就改成「莫比乌斯带」，选乙不改 | 已写的 5 处（`surface-integrals:32`、`:75`、`gauss-map:43` 和两节的第 7 题）和多变量微积分术语表都写「莫比乌斯带」。 |
| `surfaces` | 没有 `proofPolicy`（取领域的 `full`） | 文件头加 `proofPolicy: sketch` | 「多边形粘出来的是闭曲面」在顶点处的证明、「各对边都反向粘就可定向」的证明，都不是这一层能写全的；`euler-characteristic` 本来就是 `sketch`。见第 6 节第 6 条。 |

其余 11 节的标题、goal 都不改（核过：goal 和下面第 3 节安排要讲的都对得上；`heine-borel` 另证的「豪斯多夫空间里紧致集是闭集」是推出「$\R^n$ 的紧致集是闭集」的一步，不另写进 goal，「我替你定的」）。

### 2.3 前置改动：本领域

| 节 | 现在 | 改成 | 理由 | 层级 | 下游 |
| --- | --- | --- | --- | --- | --- |
| `heine-borel` | `compactness` | 加 `hausdorff` | 「$\R^n$ 的紧致集一定是闭集」照 TODO.md:316 落在这一节，证的是一般的「豪斯多夫空间里紧致集是闭集」，要豪斯多夫空间、度量空间都是豪斯多夫空间（`hausdorff#thm-metric-hausdorff`）。`metric-convergence` 经它接上（开头的反例回指 `metric-convergence` 例 2）。 | 13 不变 | 无变化。 |
| `sequential-compactness` | `compactness` | 换成 `heine-borel` | 要点列收敛（`metric-convergence`，经 `hausdorff` 在链上）；「$\R^n$ 的有界闭集列紧」由海涅-博雷尔定理加本节定理一步得到，不用再证一遍闭长方体；下游 `covering-spaces`、`circle-fundamental-group` 要 $[0,1]$、$[0,1]^2$ 紧致，经它接上。plan.md:2709 说「要有界集就改挂 `heine-borel`、去掉 `compactness`」，照办；单加 `metric-convergence` 会被 `heine-borel` 推出（试算报多余），不加。 | 13→14 | `covering-spaces` 见下。 |
| `path-connectedness` | `connectedness` | 加 `closure-interior` | 拓扑学家的正弦曲线连通，要「连通集和它闭包之间的集合连通」，用 `closure-interior#thm-closure-neighborhood`（plan.md:2709、TODO.md:191）。 | 13 不变 | 无变化。 |
| `quotient-spaces` | `continuous-maps`、`math.logic-sets.equivalence-relations` | `equivalence-relations` 换成 `math.logic-sets.number-constructions` | 从商空间出发的映射要「良定义」，起名在 `number-constructions#def-well-defined`（`:51`），原来的前置链上没有，规矩 C 的标记只给旁白（TODO.md:275）。`number-constructions` 挂 `equivalence-relations`，等价类、商集照样在链上。见第 6 节第 4 条。 | 12 不变 | 无变化。 |
| `quotient-topology` | `quotient-spaces`、`product-topology` | 加 `heine-borel` | 「紧致空间到豪斯多夫空间的连续双射是同胚」放这一节（证粘出来的空间同胚于圆周、圆柱面、环面），证明要 `heine-borel#thm-compact-closed` 和 $[0,1]^2$ 紧致；紧致性、豪斯多夫空间经它接上。见第 6 节第 2 条。 | 13→14 | `surfaces` 13+1→15，`euler-characteristic`→16；`gauss-bonnet` 21 不变。 |
| `surfaces` | `quotient-topology`、`compactness` | 去掉 `compactness` | `quotient-topology` 改挂 `heine-borel` 以后，`compactness` 能由它推出，构建会报多余前置。plan.md:2709 说的「挂 `hausdorff`、`heine-borel`」也都经 `quotient-topology` 在链上了，不单加。 | 15 | `euler-characteristic` 16。 |
| `covering-spaces` | `fundamental-group`、`sequential-compactness` | `fundamental-group` 换成 `path-connectedness` | 安排里这一节只讲覆叠映射、提升、道路提升（同伦提升放 `circle-fundamental-group`，见第 3.11 节），一处也用不到基本群；要的是道路、粘接引理（`path-connectedness`）和勒贝格数（`sequential-compactness`）。换了以后它能和 `fundamental-group` 同一波写，后面三节各早一层。见第 6 节第 3 条。 | 16→15 | `circle-fundamental-group` 17→16，`brouwer-fixed-point` 18→17。 |
| `circle-fundamental-group` | `covering-spaces` | 加 `fundamental-group` | 证 $\pi_1(S^1)\cong\Z$ 要基本群、道路类的乘法；原来经 `covering-spaces` 接上，`covering-spaces` 不挂它以后单列。 | 16 | 同上。 |

不改的本领域前置（逐个看过）：`product-topology`、`homotopy`、`fundamental-group`、`euler-characteristic`、`brouwer-fixed-point`（`contraction-mapping` 是「不动点」的起名处，plan.md:2588 定的，保留；不在别的前置的链上，不多余）。

### 2.4 前置改动：别的领域指向这里的

没有。核过：拓扑以外以这 13 节为前置的只有微分几何 `gauss-bonnet`（挂 `euler-characteristic`，不改）。群表示论 `so3-su2` 的「二重覆盖」照 plan.md:2710、TODO.md:280 只按规矩 C 标「覆叠」，不挂 `covering-spaces`（层级是它自己那条线定的，写那一批时再看）。微分几何 `manifolds` 挂 `hausdorff`、`continuous-maps`，和这一批无关。

### 2.5 讨论过、不改的前置

- `circle-fundamental-group` 不加 `math.abstract-algebra.isomorphism-theorems`：$\R/\Z\cong S^1$（`#thm-r-mod-z`）只是旁白，证 $\pi_1(S^1)\cong\Z$ 用不着；要 $p(s)=p(t)$ 当且仅当 $s-t\in\Z$，当场一句（余弦、正弦的周期）。
- `fundamental-group` 不加 `math.abstract-algebra.normal-subgroups`：换基点的两条道路差一个共轭，只放难题（第 6 题），题里写出 $ghg^{-1}$ 的式子，「共轭」按规矩 C 标。
- `homotopy` 不加 `quotient-spaces`：圆柱、环面上的同伦这一节用不到。
- `heine-borel` 不加 `metric-convergence`、`math.analysis.subsequences`：前者经 `hausdorff`、后者经 `compactness`→`extreme-value` 已在链上（多余）；闭长方体紧致用闭区间套证，不用致密性定理。
- `quotient-spaces` 不加 `bases-subspaces`：例子里的 $[0,1]$、$S^1$、$[0,+\infty)$ 都是度量子空间（`metric-spaces#def-subspace`），够用。
- `covering-spaces` 不加 `homotopy`：同伦提升不在这一节。
- `quotient-topology` 不单加 `compactness`、`hausdorff`：经 `heine-borel` 接上。
- 群表示论 `so3-su2` 不加 `covering-spaces`（见 2.4）。

### 2.6 试算

今天的工作区（709 节），`levels.mjs` 带上面 8 处改动（`b29-topology\mods-all.json`）：层级变 7 节，都是大纲（页面层：`quotient-topology` 14→15、`sequential-compactness` 14→15、`surfaces` 15→16、`euler-characteristic` 16→17、`covering-spaces` 17→16、`circle-fundamental-group` 18→17、`brouwer-fixed-point` 19→18）；已写 0 节；全站多余前置改前 0、改后 0；`gauss-bonnet` 页面第 22 层不变。

逐条单独试算（页面层）：`heine-borel`、`path-connectedness`、`quotient-spaces`、`surfaces` 各只改前置、层级 0 节变；`sequential-compactness` 只变它自己 14→15；`quotient-topology` 单加 `heine-borel` 变 3 节（它和 `surfaces`、`euler-characteristic`），同时报 `surfaces`→`compactness` 多余，所以要和 `surfaces` 那条一起改；`covering-spaces` 单换变 3 节（它和后面两节各 −1）；`circle-fundamental-group` 单加 `fundamental-group` 层级不变、报多余（原来经 `covering-spaces` 已在链上），所以要和 `covering-spaces` 那条一起改。

---
## 3. 每节的内容安排

### 3.0 各节共用

- 结构照 plan.md:225–236；证明用 `:::proof`（plan.md:303）；句子和情境照 plan.md:286–301。每节「这一节要回答的问题」用一个具体的、反直觉的问题开头。拓扑找不到真情境的地方，主例子用具体的数学对象（正弦曲线、正方形的粘法、多面体这类），写稿员在汇报里列出是哪几处（plan.md:301）。
- `full` 的节：主线定理在讲解里证完；「证明见第 N 题」只给不标定理、后文只引结论的旁支；后一节讲解要引的结论写进讲解（plan.md:3010）。下面每节写明哪些是主线定理。
- **链上没有逻辑与集合 `axiom-of-choice`**（13 节都没有）：证明、提示、解答不逐点挑选，写成「把满足条件的全部并起来」（plan.md:3010）；主线定理本来要的可数选择（`sequential-compactness` 的勒贝格数引理、「列紧推出紧致」里一个接一个取点）照 `metric-convergence:76` 的先例写，在那一句注明「一个接一个地取」；有限次的挑选不算。
- 每节写完先数汉字，超了先压；下面每节写了退路，退路用完还超，先报写代码的会话（plan.md:48）。
- 题目：8 道里至少 4 道有情境（★），两道思考题至少一道接到历史或现实里的真问题（plan.md:297）。草案的答案用脚本算过，写稿时再算一遍，并和链上已写小节「用过的数」对一遍（plan.md:2899 拓扑那张单子：13、21、25、15、9、7、5、48、34 和各题的选项）；小整数撞上题型不同的不算撞数。选择题的正确字母写稿后由写代码的会话合起来数，全领域各字母相差不超过 2（plan.md:367）。
- 难题、思考题对一遍链上已写小节的难题、思考题，别原样再问（plan.md:357）。各节要躲开的写在各节里。
- 图：SVG 画布宽 580–680；虚线只画开集、开球不取的边，空心圈只表示「不取」（plan.md:2894）；同伦、提升里「中间的道路」用浅色细实线，不用虚线。图上别画出简单题、中等题要算的那组数。
- 同一波的情境分好了（每节「情境」一条），写稿交代里照抄「哪些情境归别的节」：第 1 波——机械臂、绘图仪、影子、经纬度、HSV 颜色归 `product-topology`；一天中的时刻、色相环、平面上的筷子、单摆的角归 `quotient-spaces`；金属板、广场（出租车距离）、光伏板、卡尺、参数搜索归 `heine-borel`；地图上的区域、换乘、旋转与翻折（$O(2)$）、手套归 `path-connectedness`。第 2 波——房间形状、机器人绕柱子归 `homotopy`；电子游戏屏幕、世界地图、纸条、布袋归 `quotient-topology`；基站、环线信号、琴弦泛音归 `sequential-compactness`。第 3 波——公交接驳、邮差、庞加莱归 `fundamental-group`；望远镜方位角的电缆、滑环归 `covering-spaces`；三维的筷子（射影平面）、宇宙的形状、游戏屏幕的几种接法归 `surfaces`。第 4 波——绳圈绕柱子、钟表、气压场、代数基本定理、相位展开归 `circle-fundamental-group`；多面体、足球式拼法、六角格、地图着色归 `euler-characteristic`。第 5 波——咖啡、登山的僧人、网页排名、头发归 `brouwer-fixed-point`。
- 已写小节用过、这一批不再当主情境的（逐道看过链上 12 节和相关别的领域的 8 道题）：双摆的位形空间是环面（分析力学 `constraints:70`–`:76`、`action-angle-variables` 第 4 题提示，只回指）；地图揉皱、橡皮地图（`contraction-mapping` 第 8 题）；遛狗（复分析 `rouche-theorem` 的 `dog-walk.svg`）；传送带做成莫比乌斯带（`gauss-map` 第 7 题）；玻璃克莱因瓶（`regular-surfaces:28`、第 7 题）；动画里线性插值经过零矩阵（线性代数 `orthogonal-matrices` 第 6 题）；足球的旋转、60 个顶点、20 块六边形（抽象代数 `group-actions` 第 6 题）；台风的旋向（牛顿力学 `earth-rotation`）；字母形状（`connectedness` 第 3 题）；单摆的等值集（`connectedness` 第 8 题）。

### 3.1 `product-topology` 积拓扑

- 这一节要回答的问题（建议）：平面上的开圆盘不是「一个开区间乘一个开区间」，可它是 $\R^2$ 的开集。两个空间 $X$、$Y$，怎样给 $X\times Y$ 规定开集，才能让「$(x(t),y(t))$ 连续」恰好等于「$x(t)$、$y(t)$ 各自连续」？
- 讲解主线：
  1. 例子先行：开圆盘里每一点都有一个小开矩形 $(a,b)\times(c,d)$ 含它、又含于圆盘；圆盘是这些开矩形的并，自己不是矩形。
  2. 定义（`def-product-topology`）：$\mathcal B=\{U\times V\}$（$U$、$V$ 分别取遍 $X$、$Y$ 的开集）是 $X\times Y$ 上的拓扑基（照 `bases-subspaces#def-basis` 的两条验，$(U_1\times V_1)\cap(U_2\times V_2)=(U_1\cap U_2)\times(V_1\cap V_2)$），它生成的拓扑叫积拓扑（product topology），$X\times Y$ 配上它叫积空间（product space）。为什么：要两个投影都连续，$U\times Y=\mathrm{pr}_1^{-1}(U)$ 得是开集，交起来 $U\times V$ 也得是；有了这些就够，积拓扑是使两个投影都连续的拓扑里开集最少的（一句，不另证）。反例：只取 $U\times V$ 本身不是拓扑，两个开矩形的并一般不是矩形。边界：$Y$ 只有一点时 $X\times Y$ 与 $X$ 同胚；两个离散空间的积离散。
  3. 定理（`thm-product-maps`）：投影 $\mathrm{pr}_1$、$\mathrm{pr}_2$ 连续；$f:Z\to X\times Y$ 连续，当且仅当 $\mathrm{pr}_1\circ f$、$\mathrm{pr}_2\circ f$ 都连续。证明：投影的原像就是 $U\times Y$；⇒ 用复合（`continuous-maps#thm-composition`）；⇐ $f^{-1}(U\times V)=f_1^{-1}(U)\cap f_2^{-1}(V)$，开集是基元素的并，原像保持并（`image-preimage#thm-preimage-operations`，链上，照 plan.md:2484 只括注）。
  4. 定理（`thm-euclidean-product`）：$\R^m\times\R^n$（各取标准拓扑）的积拓扑，就是 $\R^{m+n}$ 的标准拓扑。证明：开球里每一点有开长方体含于开球，开长方体里每一点有开球含于长方体（$|x_i-a_i|\le d_2(x,a)$，照 `metric-convergence#thm-coordinatewise` 的不等式），用 `bases-subspaces#thm-basis-criterion` 两个方向。读法：$\R^n$ 就是 $n$ 个 $\R$ 的积，以后不再区分。
  5. 定理（`thm-arithmetic`）：$u,v:Z\to\R$ 连续，则 $u+v$、$uv$ 连续，$v$ 处处不为 $0$ 时 $\frac uv$ 连续。证明：$z\mapsto(u(z),v(z))$ 连续（第 3 条）；$\R^2\to\R$ 的加法、乘法连续（$\varepsilon$-$\delta$，`continuous-maps#thm-epsilon-delta`，$|xy-ab|\le|x||y-b|+|b||x-a|$ 两行）；$\frac1v$ 是 $t\mapsto\frac1t$ 和 $v$ 的复合（单变量的连续在链上）。读法：后面的同伦 $(1-t)f+tg$、径向投影 $\frac x{|x|}$、布劳威尔那一节的 $r(x)$ 都靠这一条。这条必须写进讲解（`homotopy`、`brouwer-fixed-point` 的讲解要引）。
  6. 定理（`thm-restriction`）：$A\subseteq X$ 取子空间拓扑，包含映射（inclusion map）$A\to X$ 连续（原像是 $U\cap A$）；所以连续映射 $f$ 在 $A$ 上的限制（$f$ 和包含映射的复合）连续。兑现 `continuous-maps:40` 只就度量子空间说的包含映射（plan.md:2569、2689 留给本节）和 TODO.md:277「连续映射限制到子空间仍连续」。「限制」照 plan.md:2152 不起名、不写 $f|_A$。
  7. 定理（`thm-product-subspace`）：$A\subseteq X$、$B\subseteq Y$，$A\times B$ 作为 $X\times Y$ 的子空间，拓扑就是 $A$、$B$（各取子空间拓扑）的积拓扑（$(U\times V)\cap(A\times B)=(U\cap A)\times(V\cap B)$）。所以圆柱面 $S^1\times[0,1]$ 当作 $\R^3=\R^2\times\R$ 的子空间、$S^1\times S^1$ 当作 $\R^4$ 的子空间，都就是积空间；按名字引 `bases-subspaces#thm-subspace-transitive`（子空间的子空间，plan.md:2920）。`quotient-topology` 的圆柱面、环面要引这一条。
- 定理和证明：第 3–7 条都在讲解里证完。不讲无穷多个空间的积（`metric-convergence` 第 6 题参考解答提了一句，网页不显示，不回指）。
- 例题：例 1 ★ 两个关节都能转整圈的平面机械臂（肩到肘长 $2$、肘到手长 $1$）：位形是 $(\theta_1,\theta_2)$ 各取一个圆周上的点，即 $S^1\times S^1$，它就是 $\R^4$ 里的 $\{x_1^2+x_2^2=1,\ x_3^2+x_4^2=1\}$（第 7 条）；手的位置 $\bigl(2\cos\theta_1+\cos(\theta_1+\theta_2),\ 2\sin\theta_1+\sin(\theta_1+\theta_2)\bigr)$ 是位形的连续函数（第 3、5 条加初等函数的连续）。旁白：双摆的位形空间也是它（分析力学 `constraints:70`，「位形空间」按规矩 C 标 `physics.analytical-mechanics.configuration-space`）。只一道例题。
- 几何图像：SVG，左图是开圆盘（虚线边界），盘里一点 $p$ 和含 $p$ 的小开矩形 $U\times V$（虚线边），横轴上用强调色画出 $U$，纵轴上画出 $V$；右图是两个开矩形的并（L 形，虚线边），标「开集，但不是 $U\times V$」。画布宽 640。
- 情境：例 1 机械臂 ★；第 2 题绘图仪 ★；第 6 题影子 ★；第 7 题经纬度 ★；第 8 题 HSV 颜色 ★（都归本节）。双摆只回指。
- 术语：进表 `math.topology.product-topology` 积拓扑 product topology、`math.topology.product-space` 积空间 product space（共用锚点 `def-product-topology`；简介写「$X\times Y$ 上以全体 $U\times V$ 为基生成的拓扑」，不写投影）。投影是基础词（plan.md:2785），不进表。链上的包含映射（`math.logic-sets.inclusion-map`）只括注 inclusion map。
- 8 道题草案：
  - p1 简单：下面哪些既是 $\R^2$ 的开集、又能写成 $U\times V$（$U$、$V$ 是 $\R$ 的开集）：$(0,1)\times(2,3)$；开圆盘 $\{x^2+y^2<1\}$；$\{(x,y):x>0\}$；$(0,1)\times\{0\}$；$\R^2\setminus\{(0,0)\}$。答案：第 1、3 项。
  - p2 简单 ★：绘图仪的笔尖横坐标、纵坐标由两个电机分别控制，$t\mapsto(x(t),y(t))$。下面哪几组画出的轨迹是 $\R\to\R^2$ 的连续映射：$(\sin t,e^t)$；$(t,\lfloor t\rfloor)$；$(|t|,t^3)$；$t\ne0$ 时 $(t,\frac1t)$、$t=0$ 时 $(0,0)$；$(\cos t,\sqrt{|t|})$。答案：第 1、3、5 项。
  - p3 中等：$X=\{1,2\}$ 取拓扑 $\{\varnothing,\{1\},X\}$，$Y=\{a,b,c\}$ 取拓扑 $\{\varnothing,\{a\},\{a,b\},Y\}$。$X\times Y$ 的积拓扑有多少个开集？答案 $10$（`prod.mjs`；$16$ 是 `connectedness` 第 2 题的答案，换掉了离散的 $Y$）。
  - p4 中等：$\R\times\R$，第一个因子取标准拓扑，第二个取离散拓扑。下面哪些对：$(0,1)\times\{5\}$ 是开集；$\{0\}\times\R$ 是开集；$t\mapsto(t,0)$ 连续；$t\mapsto(0,t)$ 连续；开圆盘 $\{x^2+y^2<1\}$ 是开集。答案：第 1、3、5 项（开圆盘是一些横着的开线段的并）。别用 `hausdorff` 第 1 题选项 E 的「$U\times\R$」。
  - p5 难：$X$、$Y$ 非空。证明 $X\times Y$ 是豪斯多夫空间，当且仅当 $X$、$Y$ 都是（plan.md:2576 留给本节的题）。「豪斯多夫空间」不在链上，题干写出定义、按规矩 C 标 `math.topology.hausdorff-space`。
  - p6 难 ★：正午太阳直射，空间里一根弯成双曲线 $xy=1$（$x>0$）一支的细杆（看成 $\R^2$ 的子集）在 $x$ 轴上的影子就是 $\mathrm{pr}_1$ 的像。（1）证明 $\mathrm{pr}_1$ 把开集送成开集；（2）$\{xy=1\}$ 是闭集（`metric-convergence` 例 1 证过，链外，加链接），它的影子是不是闭集？（3）由此说「连续」「把开集送成开集」「把闭集送成闭集」三件事互不推出。答案要点：影子是 $\R\setminus\{0\}$，不闭。「开映射」不起名。
  - p7 思考 ★（现实）：经纬度把 $S^1\times[-\frac\pi2,\frac\pi2]$ 连续地映满地球表面（单位球面）。这个映射哪里不是单射？球面和 $S^1\times[-1,1]$ 是不是同一个空间（只要求说出差在两极、为什么地图在两极要特别处理；不同胚的严格证明不要求）？
  - p8 思考 ★（现实）：电脑里常用的 HSV 颜色，色相是圆周上的角，饱和度、明度在 $[0,1]$ 里，看上去颜色空间是 $S^1\times[0,1]\times[0,1]$。可明度为 $0$ 时不论色相、饱和度都是黑色。这说明实际的颜色空间和这个积空间差在哪里？要把哪些点看成一样（提前提到[商空间]，加链接、括注 quotient space）？
- 常见误区候选：「积空间的开集都是 $U\times V$。」（开圆盘就不是）；「对每个变量分别连续，就是连续。」（反例用多变量微积分的例子，链外，旁白加链接；本节不当题目）。
- 篇幅风险：中等。退路：第 6 条只留定理和一行证明；例 1 的手的位置只写式子、不展开连续性的理由。

### 3.2 `quotient-spaces` 商空间

- 这一节要回答的问题（建议）：把实数轴上相差整数的点都看成同一个点，直觉上得到一个圆周。把相差有理数的点看成同一个点，又得到什么？逻辑与集合里的商集只是一个集合，怎样给它规定开集，才说得清「粘起来以后长什么样」？
- 讲解主线：
  1. 回顾商集 $X/{\sim}$、等价类 $[x]$（`equivalence-relations#def-quotient-set`、`#def-equivalence-class`，链上，只括注）。定义（`def-natural-map`）：$q:X\to X/{\sim}$，$q(x)=[x]$，叫自然映射（natural map）。为什么起名：这个映射以前只在 `number-constructions:117` 的图注里说过，没起名（plan.md:2489、2152）；它总是满射。「商映射」不当别名（plan.md:2783）。
  2. 定义（`def-quotient-topology`）：$U\subseteq X/{\sim}$ 叫开集，当且仅当 $q^{-1}(U)$ 是 $X$ 的开集；这是 $X/{\sim}$ 上的拓扑（原像保持并、交），叫商拓扑（quotient topology），$X/{\sim}$ 配上它叫商空间（quotient space）。为什么：粘起来以后一个集合开，就是把它摊回原空间（一些整个等价类的并）是开集；这样 $q$ 连续，并且是使 $q$ 连续的拓扑里开集最多的（一句）。边界：等价关系就是相等时，商空间与 $X$ 同胚；全体一类时只有一点。
  3. 定理（`thm-quotient-continuity`）：$g:X/{\sim}\to Z$ 连续，当且仅当 $g\circ q$ 连续。证明一行：$(g\circ q)^{-1}(W)=q^{-1}(g^{-1}(W))$。读法：从商空间出去的映射，拉回原空间查。不起名「泛性质」（「我替你定的」，plan.md:2709 说要是说「由泛性质」就进表，这里不说）。
  4. 定理（`thm-induced-map`）：$f:X\to Z$ 连续、在每个等价类上取同一个值，则 $\bar f([x])=f(x)$ 是良定义（well-defined，`number-constructions#def-well-defined` 在链上，只括注）的连续映射，$\bar f\circ q=f$。
  5. 例子放进讲解（主线）：$s\sim t$ 当且仅当 $s-t\in\Z$，$\R/{\sim}$ 与 $S^1$ 同胚。$p(t)=(\cos2\pi t,\sin2\pi t)$（记号同 `continuous-maps:67`）在每一类上取同一个值，由第 4 条诱导连续的双射 $\bar p$（$p(s)=p(t)$ 当且仅当 $s-t\in\Z$，当场一句）。$\bar p^{-1}$ 连续：$\R/{\sim}$ 的开集 $U$，$q^{-1}(U)$ 是长度小于 $1$ 的开区间的并；中点 $m$、长 $\ell<1$ 的开区间被 $p$ 送成一段开弧，它正是 $S^1$ 和开圆盘 $B\bigl(p(m),2\sin\frac{\pi\ell}2\bigr)$ 的交（弦长随圆心角增大），是 $S^1$ 的开集；所以 $\bar p(U)=p(q^{-1}(U))$ 开。旁白：抽象代数证的是群同构 $\R/\Z\cong S^1$（`isomorphism-theorems#thm-r-mod-z`，链外，加链接，「圆周群」按规矩 C 标 `math.abstract-algebra.circle-group`），这里是同胚，管的是哪些点挨得近。
  6. 反例（主线）：$s\sim t$ 当且仅当 $s-t\in\Q$（`equivalence-relations` 例 2 的关系，回指不重做），商拓扑是平凡拓扑：非空开集 $U$ 的 $q^{-1}(U)$ 含一个开区间 $(a,b)$，每一类 $x+\Q$ 都有点落在 $(a,b)$ 里（取 $(a-x,b-x)$ 里的有理数，阿基米德性质一行：$n>\frac1{b-a}$ 时 $\frac{\lfloor n(a-x)\rfloor+1}n$），所以 $q^{-1}(U)$ 含每一类的点，又是整类的并，只能是 $\R$。读法：商空间可以「坏」到两点都分不开（「豪斯多夫空间」链外，按规矩 C 标本领域的 id）。
- 例题：例 1 平面上到原点距离相同的点（`equivalence-relations` 例 1 的关系，那里求了商集，这里问拓扑）：商空间与 $[0,+\infty)$ 同胚，$\bar f([x])=|x|$，逆映射是 $r\mapsto q((r,0))$，两个都连续（第 3、4 条）。例 2 把 $[0,1]$ 里的 $[0,\frac12]$ 缩成一点：商空间与 $[\frac12,1]$ 同胚（$f(x)=\max\{x,\frac12\}$ 诱导；逆是 $y\mapsto q(y)$）——「把一块缩成一点」以后粘合、曲面常用。
- 几何图像：SVG，上图：数轴上 $t$、$t+1$、$t+2$ 三点同一种颜色，标着 $q$ 的箭头指到右边圆周上的一点；数轴上一段开区间（两端空心圈）和圆周上它的像（一段开弧），以弧的中点为心画一个虚线小圆，截出的正是这段弧。下图：一段开区间 $(a,b)$ 里，三种颜色各画几点，标「每一类都有点落在这里」（$\R/\Q$）。画布宽 640。
- 情境：第 2 题一天中的时刻 ★；第 4 题色相环 ★；第 6 题平面上的筷子 ★；第 8 题单摆的角 ★（都归本节；`surfaces` 的三维筷子回指第 6 题）。
- 术语：进表 `math.topology.natural-map` 自然映射 natural map（`def-natural-map`）、`math.topology.quotient-topology` 商拓扑 quotient topology、`math.topology.quotient-space` 商空间 quotient space（共用 `def-quotient-topology`）。不起名：泛性质、开映射、饱和集、商映射。
- 8 道题草案：
  - p1 简单：$X=\{1,2,3,4\}$，开集是 $\varnothing,\{1\},\{1,2\},\{3,4\},\{1,3,4\},X$；把 $1$、$2$ 看成同一点。商空间有几个开集？答案 $4$（`quot.mjs`）。
  - p2 简单 ★：时间 $t$ 以天计，只看一天中的时刻，即 $t\sim t+1$。下面哪些规定在商空间上良定义并且连续：$[t]\mapsto\cos2\pi t$；$[t]\mapsto t^2$；$[t]\mapsto\sin\pi t$；$[t]\mapsto\sin^2\pi t$；$[t]\mapsto t-\lfloor t\rfloor$。答案：第 1、4 项（第 5 项良定义但不连续，第 3 项不良定义）。
  - p3 中等：$[0,1]$ 里把开区间 $(\frac13,\frac23)$ 缩成一点 $*$。商空间里有几个点不能和 $*$ 用不相交的开集分开？答案 $2$（$[\frac13]$、$[\frac23]$）。
  - p4 中等 ★：色相 $h\in[0,360]$（度），$0$ 和 $360$ 看成同一个色相。下面哪些 $f(h)$ 诱导色相环上的连续函数：$\cos h^\circ$；$\frac h{360}$；$|h-180|$；$\sin\frac{h^\circ}2$；$\sqrt h$。答案：第 1、3、4 项（第 4 项两端都是 $0$）。
  - p5 难：（1）证明 $q:\R\to\R/\Z$ 把开集送成开集；（2）不借 $S^1$，直接证 $\R/\Z$ 是豪斯多夫空间；（3）$[0,1]$ 里把闭集 $A$ 缩成一点，证明这一点在商空间里是闭集。
  - p6 难 ★：平面上一根筷子的朝向不分两头，可以看成 $S^1$ 上把 $x$ 和 $-x$ 看成一样。证明这个商空间与 $S^1$ 同胚：用 $(x,y)\mapsto(x^2-y^2,2xy)$ 诱导，逆的连续照讲解第 5 条「开弧送成开弧」的办法。
  - p7 思考：有人提议把商集的开集规定成「$X$ 的开集在 $q$ 下的像」。这样规定，开集全体还满足拓扑的三条吗？用例 2 的 $[0,1]$ 缩 $[0,\frac12]$、和 $\R/\Z$ 各看一看，和讲解的规定差在哪里。
  - p8 思考 ★（现实）：单摆的位置由角 $\theta$ 定，$\theta$ 和 $\theta+2\pi$ 是同一个位置（分析力学 `constraints:70`，`continuous-maps:71` 说过 $[0,2\pi)$ 有一道剪口）。物理里写运动方程时用 $\R$ 上的 $\theta$，说位置时用商空间 $\R/2\pi\Z$，两者各管什么？为什么不直接用子空间 $[0,2\pi)$？
- 常见误区候选：「商空间的开集，就是原空间开集的像。」（反例：例 2 里 $q([0,\frac14))=\{*\}$，它的原像 $[0,\frac12]$ 不是开集）；「商空间总是豪斯多夫的。」（讲解第 6 条；只说结论，不再当题目）。
- 篇幅风险：中等。退路：例 2 删掉，「缩成一点」并进第 3 题的题干；第 6 条只留一段。

### 3.3 `heine-borel` 海涅-博雷尔定理

- 这一节要回答的问题（建议）：平面上的闭圆盘紧致。所有有界数列组成的空间里（上确界度量），单位闭球同样有界、同样是闭集，可里面的 $e_1,e_2,e_3,\dots$ 两两相距 $1$（见[度量空间中的收敛](lesson:math.topology.metric-convergence)例 2）。它紧致吗？「有界、闭」到底是不是「紧致」？
- 讲解主线：
  1. 定义（`def-bounded-set`）：$(X,d)$ 的子集 $A$ 叫有界集（bounded set），指有 $M$ 使 $A$ 中任意两点 $d(x,y)\le M$（plan.md:2709 的写法）。为什么：只用距离，不用坐标；$\R$ 里就是既有上界又有下界（一句）。边界：$\varnothing$ 有界。反例：有界不是拓扑性质，$\R$ 不有界、$(-1,1)$ 有界，两者同胚（`continuous-maps` 例 1）。
  2. 定理（`thm-cube-compact`）：$\R^n$ 里的闭长方体 $Q=[a_1,b_1]\times\dots\times[a_n,b_n]$ 紧致。证明：假如一族开集盖住 $Q$、有限个盖不住；把每条边对半分，$Q$ 分成 $2^n$ 块，按事先排好的次序取第一块有限个盖不住的（不逐点挑选），一直分下去，得到一串一个套一个的闭长方体，每个坐标是闭区间套（`math.analysis.nested-intervals#thm-nested-intervals`，链上），收于一点 $p$；$p$ 在某个开集 $U$ 里，$B(p,\varepsilon)\subseteq U$，第 $k$ 块的对角线长是 $Q$ 的 $2^{-k}$ 倍，$k$ 大了这一块整个在 $B(p,\varepsilon)$ 里，一个 $U$ 就盖住了，矛盾。
  3. 定理（`thm-compact-closed`）：豪斯多夫空间里，紧致集都是闭集。证明（不逐点挑选）：取 $x\notin K$。所有「和 $x$ 的某个开邻域不相交」的开集，由豪斯多夫性盖住 $K$；有限个 $U_1,\dots,U_m$ 就盖住，它们各有一个和自己不相交的含 $x$ 的开集 $V_i$；$V_1\cap\dots\cap V_m$ 含 $x$、和 $K$ 不交。所以 $X\setminus K$ 是它每一点的邻域，是开集（`closure-interior#thm-open-neighborhood`，链上，按名字引，plan.md:2920）。**这就是 `compactness:65`「这里不证」的那一条**，收尾在那里加链接（第 5 节）。
  4. 定理（`thm-heine-borel`，海涅-博雷尔定理，Heine–Borel theorem）：$\R^n$ 的子集 $K$ 紧致，当且仅当 $K$ 有界并且是闭集。证明：⇐ $K$ 有界，就含于某个闭长方体 $Q$；$K$ 是 $Q$ 的闭集（`bases-subspaces#thm-subspace-topology`），由 `compactness#thm-closed-compact` 是 $Q$ 的紧致集，由 `bases-subspaces#thm-subspace-transitive` 也是 $\R^n$ 的紧致集。⇒ 闭：度量空间是豪斯多夫空间（`hausdorff#thm-metric-hausdorff`），用上一条；有界：开球 $B(0,k)$（$k\in\N^+$）一个套一个、盖住 $K$，有限个里最大的那个就盖住，任意两点距离不超过 $2k$。
  5. 回答开头：有界数列空间的单位闭球不紧致——所有半径 $\frac12$ 的开球盖住它，每个开球里至多一个 $e_k$（两个 $e_k$ 相距 $1$，三角不等式），有限个盖不住全部 $e_k$。$\R^n$ 能成立，靠的是坐标只有有限个（呼应 `metric-convergence` 例 2 末句）。
  6. 旁白：多变量微积分 `multivariable-limits:51`「这里不证」的最值定理，由 `compactness#thm-extreme-value` 加本定理补完（`compactness:76` 已经这样说了，这里一句回指；「最值定理」按规矩 C 标 `math.vector-calculus.extreme-value-theorem`）。「有限个紧致集的并紧致」（`compactness` 第 3 题 B）本节用不到；要用就当场一行证完（TODO.md:271）。
- 例题：例 1 ★ 一块金属板的形状是 $K=\{(x,y):x^2+xy+y^2\le3\}$（单位：分米），板上的温度连续分布。证明板上一定有最热的点：$K$ 是 $g(x,y)=x^2+xy+y^2$ 下 $(-\infty,3]$ 的原像，是闭集（`continuous-maps#thm-closed-preimage`）；$g$ 的连续当场用 $\varepsilon$-$\delta$ 一行估出来（`product-topology` 的四则运算定理和第 1 波同时写，不在本节链上；链上的 `math.calculus.continuity`、`math.analysis.continuity` 都是一元的）。由 $x^2+xy+y^2\ge\frac12(x^2+y^2)$，$K$ 在 $x^2+y^2\le6$ 里，有界。再用 `compactness#thm-extreme-value`。只一道例题。
- 几何图像：SVG，一个正方形对半分成 4 块，其中一块涂色（「有限个盖不住」），再分、再涂，一共画 4 层，收向一点 $p$；以 $p$ 为心画虚线圆（$B(p,\varepsilon)$），最小的那一块整个在圆里。画布宽 620。
- 情境：例 1 金属板 ★；第 2 题广场与出租车距离 ★；第 4 题光伏板的朝向 ★；第 6 题卡尺 ★；第 8 题参数搜索 ★（都归本节）。
- 术语：进表 `math.topology.bounded-set` 有界集 bounded set（`def-bounded-set`；「有界的」按同一个 id 标，照 plan.md:247 的形容词规矩；别的领域的「有界数列」「有界函数」「有界闭区域」不标，见 4.4 排除表）、`math.topology.heine-borel-theorem` 海涅-博雷尔定理 Heine–Borel theorem（`thm-heine-borel`；`compactness:76`、第 4 题第 3 级提示以节名链过来，`sequential-compactness`、`quotient-topology` 要当名词用）。只加锚点：`thm-cube-compact`、`thm-compact-closed`。「直径」照 TODO.md:305 不起名，写「对角线长」「任意两点的距离」。
- 8 道题草案：
  - p1 简单：下面哪些是 $\R^2$ 的紧致集：$\{x^2+y^2=1\}\cup\{(2,0)\}$；$\{|x|+|y|<1\}$；$\{(x,x^2):-1\le x\le1\}$；$\{(x,y):y\ge x^2\}$；$\{(x,y)\in\Q^2:0\le x,y\le1\}$。答案：第 1、3 项。避开 `compactness` 第 1、4 题和 `connectedness` 第 1 题的集合。
  - p2 简单 ★：一座椭圆形广场 $\{\frac{x^2}4+y^2\le1\}$（单位：百米），城里只能横平竖直地走，两点的路程是 $d_1$。广场里两点的路程最远是多少（即最小的 $M$）？答案 $2\sqrt5\approx4.472$（`calc.mjs`；题面写保留三位小数并配 `tolerance`）。
  - p3 中等：下面哪些是 $\R^2$ 的紧致集：$\{x^4+y^4\le1\}$；$\{e^x+e^y\le3\}$；$\{x^2-y^2\le1,\ x^2+y^2\le9\}$；$\{x^2y^2\le1,\ |x|\le5\}$；$\{x^2+y^2<1\}\cup\{x^2+y^2=1,\ y\ge0\}$。答案：第 1、3 项（第 2 项 $x$ 可以趋于 $-\infty$；第 4 项 $x=0$ 时 $y$ 任意）。写稿时和第 1 题调开字母。
  - p4 中等 ★：光伏板的朝向用方位角 $\alpha$、仰角 $\beta$（度）表示。下面哪些可调范围（看成 $\R^2$ 的子集）是紧致集：$[0,360]\times[0,90]$；$[0,360)\times[0,90]$；$[0,360]\times(0,90]$；$\{(\alpha,\beta):0\le\alpha\le360,\ 0\le\beta\le90-\frac\alpha8\}$；$\{(\alpha,\beta):\alpha\ge0,\ \beta\ge0,\ \alpha+\beta\le90\}$。答案：第 1、4、5 项。解答末句：第 2 项和第 1 项代表的朝向一样，却不紧致——该用的空间是把 $0^\circ$、$360^\circ$ 看成一样的（提前提到[商空间]，第 1 波 `quotient-spaces` 不在本节链上，只加链接）。
  - p5 难：康托尔集（Cantor set，名字照数学分析 `integrable-functions` 第 7 题，括注英文）$C=\bigcap_nC_n$，$C_n$ 是 $2^n$ 个长 $3^{-n}$ 的闭区间的并。（1）证明 $C$ 紧致、不空；（2）证明 $C$ 不含任何开区间；（3）$C$ 当作 $\R$ 的子空间，它的每一点都不是孤立的：任何含它的开区间里还有 $C$ 的别的点。避开 `uncountable-sets` 第 8 题（不可数）和 `integrable-functions` 第 7 题（零测）的结论。
  - p6 难 ★：游标卡尺量一个零件的「最大宽度」。证明：$\R^n$ 的非空紧致集 $K$ 里有两点 $a,b$，使 $d_2(a,b)\ge d_2(x,y)$ 对 $K$ 中任意两点成立。提示：先说明 $x\mapsto\max_{y\in K}d_2(x,y)$ 取得到、并且满足 $|g(x)-g(x')|\le d_2(x,x')$。（`compactness` 第 8 题（3）问的是两个紧致集之间的最短距离，不同。）
  - p7 思考：（1）$\R$ 配度量 $d(x,y)=\min\{|x-y|,1\}$（`metric-spaces` 第 5 题的同类，回指），整个 $\R$ 有界、是闭集，紧致吗？（2）海涅-博雷尔定理在 $\R^n$ 里还用到了什么，换成「对每个 $\varepsilon>0$，有限个半径 $\varepsilon$ 的开球就盖得住」以后呢？（3）开头的单位闭球缺的是哪一条？（「完全有界」不起名，参考解答可括注 totally bounded。）
  - p8 思考 ★（现实）：工程上调参数时，常把每个参数限在一个闭区间里，连续的「误差」函数就一定有最小值。要是把学习率限在开区间 $(0,1)$ 里，举一个连续函数取不到最小值的例子；再说说实际里为什么人们仍然能用开区间（计算机上的数是有限多个）。
- 常见误区候选：「有界闭集都紧致。」（只在 $\R^n$ 里，开头的反例）；「$\R^n$ 里紧致只要有界。」（$(0,1)$）。
- 篇幅风险：中等。退路：第 5 条压成两句，把「每个开球至多一个 $e_k$」放进第 7 题（3）的提示；例 1 的有界性只写不等式。

### 3.4 `path-connectedness` 道路连通

- 这一节要回答的问题（建议）：$y=\sin\frac1x$（$0<x\le1$）的图像，加上 $y$ 轴上 $-1\le y\le1$ 的一段，叫拓扑学家的正弦曲线（topologist's sine curve）。它连成一片；可从 $(0,0)$ 出发，沿着这个集合走，怎样也走不到 $(1,\sin1)$。「连成一片」和「走得过去」为什么不是一回事？
- 讲解主线：
  1. 定义（`def-path`）：拓扑空间 $X$ 里的道路（path）是连续映射 $\gamma:[0,1]\to X$，从 $\gamma(0)$ 到 $\gamma(1)$。为什么用 $[0,1]$：时间从开始到结束，长短可以伸缩（一句）。边界：常值道路；道路是映射不是像集，同一条曲线可以走几遍、可以停下（误区）。
  2. 定义（`def-path-connected`）：$X$ 的任意两点都能用道路连起来，叫道路连通（path-connected）；子集按子空间说。例：$\R^n$（线段），开球。
  3. 定理（`thm-pasting-lemma`，粘接引理，pasting lemma）：$X=A\cup B$，$A$、$B$ 都是闭集，$f:X\to Y$ 在 $A$、$B$ 上的限制都连续，则 $f$ 连续。证明：$f^{-1}(F)=(f^{-1}(F)\cap A)\cup(f^{-1}(F)\cap B)$，两块分别是 $A$、$B$ 的闭集，由 `bases-subspaces#thm-subspace-topology` 是 $X$ 的闭集（$A$、$B$ 闭），再用 `continuous-maps#thm-closed-preimage`。反例：$A$、$B$ 不闭就不行（$[0,1)$ 上取 $0$、$[1,2]$ 上取 $1$）。（「限制」在这一节的链上没有 `product-topology` 的定理，这里只用到「限制」这个说法本身，不用它连续。）
  4. 定义（`def-path-product`）：$\gamma(1)=\delta(0)$ 时，道路的乘积（product of paths）$\gamma\cdot\delta$：$s\le\frac12$ 时取 $\gamma(2s)$，$s\ge\frac12$ 时取 $\delta(2s-1)$，由粘接引理连续；逆道路（reverse path）$\bar\gamma(s)=\gamma(1-s)$。定理（`thm-path-equivalence`）：「能用道路连起来」是等价关系（常值道路、逆道路、乘积）。读法：等价类不起名（「道路连通分支」照 TODO.md:305 不起名）。
  5. 定理（`thm-path-connected-connected`）：道路连通推出连通。证明：假如有分离 $U$、$V$，取 $a\in U$、$b\in V$ 和连接它们的道路；道路的像是 $[0,1]$ 的连续像，连通（`connectedness#thm-interval-connected`、`#thm-connected-image`），整个落在一边（`connectedness#thm-connected-one-side`），可它含 $a$、$b$，矛盾。旁白：$\R^n$ 的连通开集道路连通，`connectedness` 第 6 题（2）证了折线连得起来，折线就是道路（回指，不再问）。
  6. 定理（`thm-closure-connected`）：$A$ 连通，$A\subseteq B\subseteq\overline A$，则 $B$ 连通。证明：$B$ 的分离里 $A$ 落在一边 $U$；另一边 $V$ 里一点 $b$ 的一个开邻域和 $B$ 的交含于 $V$，由 `closure-interior#thm-closure-neighborhood` 它和 $A$ 相交，矛盾。
  7. 定理（`thm-sine-curve`，正弦曲线这个名字在这里加锚点 `def-sine-curve` 或并进定理段）：拓扑学家的正弦曲线 $S=G\cup I$ 连通，不道路连通。连通：$G$ 是 $(0,1]$ 在 $x\mapsto(x,\sin\frac1x)$ 下的连续像；$I$ 上的点 $(0,y)$ 附近总有 $G$ 的点 $\bigl(\frac1{\theta+2k\pi},y\bigr)$（$\sin\theta=y$），所以 $G\subseteq S\subseteq\overline G$，用第 6 条。不道路连通：设 $\gamma=(x(t),y(t))$ 从 $(0,0)$ 到 $(1,\sin1)$；$\gamma^{-1}(I)$ 是闭集、含 $0$，有最大元 $t_0<1$；$t>t_0$ 时 $x(t)>0$，$y(t)=\sin\frac1{x(t)}$。任取 $\delta>0$，$x$ 在 $[t_0,t_0+\delta]$ 上从 $0$ 连续地变到正数，由介值定理（`connectedness#thm-intermediate-value`）取到每个很小的 $\frac1{\frac\pi2+2k\pi}$、$\frac1{\frac{3\pi}2+2k\pi}$，$y$ 就在这一小段里取到 $1$ 和 $-1$，在 $t_0$ 处不连续，矛盾。
- 定理和证明：第 3–7 条都是主线，讲解里证完。「道路连通空间的连续像道路连通」不进讲解，放第 4 题选项。
- 例题：例 1 $\R^2$ 去掉所有坐标都是有理数的点（$\Q^2$），剩下的道路连通：不在 $\Q^2$ 里的点至少一个坐标是无理数，沿那条竖线或横线走到 $y=\sqrt2$ 或 $x=\sqrt2$ 这两条线上，两条线相交，线上没有 $\Q^2$ 的点。为什么想到：去掉的点「处处都有」，可每一条坐标是无理数的直线都躲开了它们。只一道例题。
- 几何图像：SVG，画拓扑学家的正弦曲线（$x$ 从 $0.02$ 到 $1$ 密集取点，靠近 $y$ 轴处用竖直的细线段填满表示越来越密），$y$ 轴上的一段用强调色；从 $(1,\sin1)$ 往左画一小段强调色的道路，越往左振荡越快，旁边写「走不到 $y$ 轴」。点的坐标用脚本生成。画布宽 640。
- 情境：第 1 题地图上的区域 ★；第 2 题换乘 ★；第 5 题旋转与翻折 ★；第 8 题手套 ★（都归本节）。拓扑学家的正弦曲线、例 1 是具体的数学对象（写进汇报）。
- 术语：进表 `math.topology.path` 道路 path（`def-path`；别的领域的「路径」「曲线」不标）、`math.topology.path-connected` 道路连通 path-connected（`def-path-connected`）、`math.topology.pasting-lemma` 粘接引理 pasting lemma（`thm-pasting-lemma`；`homotopy`、`fundamental-group`、`circle-fundamental-group` 的证明要按名字引）、`math.topology.path-product` 道路的乘积 product of paths、`math.topology.reverse-path` 逆道路 reverse path（共用 `def-path-product`）。只加锚点：拓扑学家的正弦曲线（`def-sine-curve`）。不起名：弧、道路连通分支、局部道路连通（第 6 题里写出条件，不起名）。
- 8 道题草案：
  - p1 简单 ★：下面哪些地图上的区域（看成 $\R^2$ 的子空间）道路连通：两个不相交的闭圆盘加一条连接它们的线段（桥）；两个相切的开圆盘（不含切点）；闭圆盘挖去中间一个开圆盘（湖）；两个相切的闭圆盘；$\R^2$ 去掉一条直线。答案：第 1、3、4 项。
  - p2 简单 ★：一趟行程先坐 $\gamma$ 再坐 $\delta$，压进单位时间、两段各一半：$\gamma(s)=(s,s^2)$，$\delta(s)=(1+s,1-s)$。求 $(\gamma\cdot\delta)(\frac34)$。答案 $(1.5,0.5)$。
  - p3 中等：$X$ 是 $y=\sin\frac1x$（$x\ne0$，两侧都要）的图像加上 $y$ 轴上 $-1\le y\le1$ 的一段。$X$ 分成几块，块内两点能用道路连起来、块间不能？答案 $3$（照讲解第 7 条，左右两支各自走不到 $y$ 轴）。
  - p4 中等：下面哪些对：道路连通空间的连续像道路连通；道路连通集的闭包道路连通；$X$ 道路连通、$f:X\to\R$ 连续时 $f(X)$ 是区间；两个道路连通集的交道路连通；$\R^2$ 的连通开集道路连通。答案：第 1、3、5 项（第 2 项反例是讲解第 7 条，第 4 项反例：圆周的上半、下半两段闭弧交于两点）。
  - p5 难 ★：平面上的转动和翻折：$O(2)$ 是全体 $2\times2$ 实矩阵 $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ 里满足 $a^2+c^2=b^2+d^2=1$、$ab+cd=0$ 的，看成 $\R^4$ 的子空间（题干写明，线性代数的正交矩阵不在链上）。（1）转动 $\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$ 全体道路连通；（2）用 $ad-bc$ 只取 $\pm1$（题干给出），证明 $O(2)$ 不连通：转动连续地变不成翻折；（3）翻折全体也道路连通。
  - p6 难：设 $X$ 连通，每一点都有一个道路连通的开邻域。证明 $X$ 道路连通（推广 `connectedness` 第 6 题（2），提示回指那里的办法）。
  - p7 思考：道路允许停下、允许自己相交。要是只许用单射的道路（不自交），「道路连通」会不会变？（1）圆周、「8」字形里看看；（2）说说为什么定义里不要求单射省事（拼接、反向以后可能自交）。结论「豪斯多夫空间里两种说法一样」只当参考解答里的一句，这里不证。
  - p8 思考 ★（现实）：左手手套能不能在空间里连续地转动（不翻面、不变形）变成右手手套？照第 5 题，三维的转动是行列式为 $1$ 的那一块，镜像是 $-1$。（1）为什么转不过去；（2）有人说「到四维空间里就转得过去」：把 $\R^3$ 放进 $\R^4$，写一个从恒等到「第一个坐标反号」的连续转动（在第一、第四个坐标的平面里转 $180^\circ$），说明它在 $\R^3$ 里看就是镜像。
- 常见误区候选：「连通就是道路连通。」（正弦曲线）；「道路的像是一条不自交的曲线。」（道路可以停、可以来回；旁白一句：甚至有填满正方形的道路，这里不证）。
- 篇幅风险：高（估 30 分钟）。退路：例 1 压成三句或进第 4 题；第 4 条的等价关系只写一段；第 5 条的旁白删掉；第 7 条连通的一半只写式子和引用。还超，把「道路连通推出连通」的证明改成两句（它很短，主要压措辞）。

### 3.5 `homotopy` 同伦

- 这一节要回答的问题（建议）：能不能在一个单位的时间里，把整个平面连续地缩成一个点——每一时刻都是平面到自己的连续映射，开始时每一点都不动，结束时所有点都在原点？平面无边无际，这听上去办不到。
- 讲解主线：
  1. 例子先行：$H(x,t)=(1-t)x$。$t=0$ 是恒等映射，$t=1$ 把一切送到原点，$H$ 在 $\R^2\times[0,1]$ 上连续（`product-topology#thm-product-maps`、`#thm-arithmetic`）。回答开头：办得到，平面「可以缩成一点」。
  2. 定义（`def-homotopy`）：$f,g:X\to Y$ 连续。连续映射 $H:X\times[0,1]\to Y$（积拓扑）满足 $H(x,0)=f(x)$、$H(x,1)=g(x)$，叫从 $f$ 到 $g$ 的同伦（homotopy），说 $f$ 与 $g$ 同伦，记 $f\simeq g$。为什么在积空间上要连续：只要求每个时刻连续、每一点随时间连续，整个变形可以在某一刻「撕开」（一句，不举式子）。边界：$Y$ 道路连通时，任意两个常值映射同伦。
  3. 定义（`def-convex-set`）：$\R^n$ 的子集里任意两点连成的线段都在里面，叫凸集（convex set）。定理（`thm-straight-line`）：$Y\subseteq\R^n$ 是凸集，则任意两个连续映射 $f,g:X\to Y$ 同伦，$H(x,t)=(1-t)f(x)+tg(x)$ 叫直线同伦（straight-line homotopy）。证明：每个分量是连续函数的和与积（`product-topology#thm-arithmetic`），凸保证 $H$ 落在 $Y$ 里。反例：$Y$ 不凸时这个式子可以跑出 $Y$（例 1 里看）。
  4. 定理（`thm-homotopy-equivalence`）：$\simeq$ 是 $X$ 到 $Y$ 的连续映射之间的等价关系。证明：自反（不随 $t$ 变）、对称（$H(x,1-t)$）、传递（前半段用 $H(x,2t)$、后半段用 $K(x,2t-1)$，$X\times[0,\frac12]$、$X\times[\frac12,1]$ 是 $X\times[0,1]$ 的闭集（`pr_2` 下闭区间的原像），用 `path-connectedness#thm-pasting-lemma`）。
  5. 定义（`def-contractible`）：恒等映射 $\mathrm{id}_X$ 与某个常值映射同伦，叫 $X$ 可缩（contractible）。例：凸集、一点、平面。定理（`thm-contractible-path`）：可缩空间道路连通（$t\mapsto H(x,t)$ 是从 $x$ 到那个点的道路）。反例要等以后：圆周不可缩，见[圆周的基本群]（只提前提到，不当推理）。
  6. 定义（`def-path-homotopy`）：两条道路 $\gamma_0$、$\gamma_1$ 起点、终点都相同，同伦 $H(s,t)$ 又使每个时刻起点、终点都不动，叫道路同伦（path homotopy），记 $\gamma_0\simeq_p\gamma_1$；$\gamma$ 所在的等价类 $[\gamma]$ 叫它的道路类（path class）。为什么固定端点：不固定时，道路连通空间里任何两条道路都同伦（沿道路自己缩回起点，再滑过去），说不出东西。$\simeq_p$ 也是等价关系，证明同第 4 条。
  7. 定理（`thm-reparametrization`）：$\varphi:[0,1]\to[0,1]$ 连续，$\varphi(0)=0$，$\varphi(1)=1$，则 $\gamma\circ\varphi\simeq_p\gamma$。证明：$H(s,t)=\gamma\bigl((1-t)\varphi(s)+ts\bigr)$（$[0,1]$ 凸）。读法：同一条路走快走慢，不改变道路类。`fundamental-group` 证结合律、单位元靠它，必须写进讲解。
- 例题：例 1 $\R^2\setminus\{0\}$ 上，恒等映射与 $x\mapsto\frac x{|x|}$（把每一点沿半径推到单位圆上）同伦：$H(x,t)=(1-t)x+t\frac x{|x|}=\bigl((1-t)+\frac t{|x|}\bigr)x$，系数总是正数，不经过原点；对照：把 $x$ 直线同伦到 $-x$ 就会经过原点，所以第 3 条的式子在不凸的集合里不一定能用（能不能用别的同伦，留给[圆周的基本群]）。`circle-fundamental-group` 定义 $\R^2\setminus\{0\}$ 里环路的绕数要用这个例题的映射，题号、例号别挪。只一道例题。
- 几何图像：SVG，左图：一条闭曲线（例如不规则的花瓣形，别画圆，免得和例 1 混）在 $t=0,\frac13,\frac23$ 时按 $(1-t)x$ 缩小，后两条用浅色细实线，$t=1$ 时是原点的一个圆点，标 $t$ 的值；右图：从 $a$ 到 $b$ 的两条道路（粗实线）和中间的几条道路（浅色细实线），$a$、$b$ 两个端点画实心圆点、标「端点不动」。不用虚线。画布宽 640。
- 情境：开头整个平面缩成一点（具体的数学对象）；第 1 题房间形状 ★；第 2 题机器人绕柱子 ★；第 5 题灯照得到的展厅（星形）★；第 8 题机器人路线规划 ★（都归本节）。动画插值（线性代数 `orthogonal-matrices` 第 6 题）不用。
- 术语：进表 `math.topology.homotopy` 同伦 homotopy（`def-homotopy`；「同伦的」按同一个 id）、`math.topology.convex-set` 凸集 convex set（`def-convex-set`）、`math.topology.straight-line-homotopy` 直线同伦 straight-line homotopy（`thm-straight-line`；`fundamental-group`、`circle-fundamental-group`、`brouwer-fixed-point` 都用）、`math.topology.contractible` 可缩 contractible（`def-contractible`）、`math.topology.path-homotopy` 道路同伦 path homotopy、`math.topology.path-class` 道路类 path class（共用 `def-path-homotopy`）。多变量微积分 `potentials#def-star-shaped` 的「星形区域」只在第 5 题当旁白、加链接。不起名：同伦等价（第 7 题题干写出条件，括注 homotopy equivalence，不起名）、形变收缩。
- 8 道题草案：
  - p1 简单 ★：下面哪些房间的平面图是凸集：长方形；L 形；圆形；中间有一根圆柱的方形房间（柱子不算房间）；正六边形。答案：第 1、3、5 项。
  - p2 简单 ★：机器人从 $(1,0)$ 到 $(-1,0)$，原点有一根半径 $0.5$ 的柱子。路线甲 $\gamma_0(s)=(\cos\pi s,\sin\pi s)$，路线乙 $\gamma_1(s)=(\cos\pi s,-2\sin\pi s)$。用直线同伦 $H(s,t)=(1-t)\gamma_0(s)+t\gamma_1(s)$ 从甲渐变到乙，$t$ 在哪个范围里时，路线的中点 $H(\frac12,t)$ 落在柱子里？答案 $\bigl(\frac16,\frac12\bigr)$（`calc.mjs`，填两个端点）。
  - p3 中等：$X=\{a,b\}$ 取离散拓扑，$Y=[0,1]\cup\{2\}$。$X$ 到 $Y$ 的连续映射按同伦分类，一共几类？答案 $4$（两个映射同伦当且仅当每一点的像落在 $Y$ 的同一块里，$t\mapsto H(x,t)$ 是道路）。
  - p4 中等：下面哪些对：$\R^n$ 里起点、终点相同的两条道路一定道路同伦；$Y$ 可缩时，任意两个连续映射 $X\to Y$ 同伦；$X$ 可缩时，任意两个连续映射 $X\to Y$ 同伦；可缩空间连通；同伦的两个映射像集相同。答案：第 1、2、4 项（第 3 项反例：$X$ 是一点、$Y$ 是两点）。
  - p5 难 ★：展厅里有一盏灯，灯光照得到展厅的每一点（从灯到每一点的线段都在展厅里，多变量微积分叫星形区域，链外，加链接）。（1）证明这样的展厅可缩；（2）五角星形的展厅是这样的，却不凸；（3）证明展厅里任意两个连续映射 $X\to$ 展厅同伦。
  - p6 难：证明不是满射的连续映射 $f:S^1\to S^1$ 与常值映射同伦：$S^1$ 去掉一点与一个开区间同胚（用角度），开区间凸。`circle-fundamental-group` 第 2 题的提示可以引它。
  - p7 思考：有连续映射 $f:X\to Y$、$g:Y\to X$，使 $g\circ f\simeq\mathrm{id}_X$、$f\circ g\simeq\mathrm{id}_Y$ 时，说 $X$、$Y$ 同伦等价（homotopy equivalence，只在本题这样说）。（1）闭圆盘和一点同伦等价，却不同胚；（2）紧致、连通、道路连通，哪些在同伦等价下保持？（3）由此说说同伦看的是空间的什么。
  - p8 思考 ★（现实）：机器人规划路线时，绕过一根柱子的「左边走」和「右边走」，能不能一边走一边把路线连续地改成另一条（始终不碰柱子，起点、终点不动）？（1）凭直觉回答，并说明第 2 题的直线同伦为什么不行；（2）严格的回答要用[圆周的基本群]（提前提到，加链接）；（3）柱子换成地上画的一个圆圈（机器人可以压过去）呢？
- 常见误区候选：「同伦就是同胚。」（平面和一点同伦等价、不同胚——只在误区里说「平面可缩，可它和一点显然不同胚」，不用同伦等价这个词）；「直线同伦总能用。」（例 1 的对照）。
- 篇幅风险：中等。退路：第 5 条的定理放进第 4 题选项（它不是后文要引的主线——核过：`fundamental-group`、`brouwer-fixed-point` 都不引）；例 1 的对照只写一句。

### 3.6 `quotient-topology` 商拓扑与粘合

- 这一节要回答的问题（建议）：有的老式电子游戏里，飞船从屏幕右边飞出去，从左边飞回来；从上边飞出去，从下边飞回来。飞船其实是在什么样的曲面上飞？
- 讲解主线：
  1. 定义（`def-gluing`）：给出要粘在一起的点对，取包含它们的最小的等价关系，得到的商空间叫把这些点粘合（gluing）以后的空间。为什么取最小的：只粘写出来的那些，别的点照旧分开；传递性会把顶点并到一起（`equivalence-relations` 第 8 题（2）做过，回指不重做）。例：$[0,1]$ 粘合 $0$ 和 $1$。
  2. 定理（`thm-compact-hausdorff`）：$K$ 紧致，$Y$ 是豪斯多夫空间，$f:K\to Y$ 是连续的双射，则 $f$ 是同胚。证明：$K$ 的闭集 $F$ 紧致（`compactness#thm-closed-compact`），$f(F)$ 紧致（`compactness#thm-compact-image`），在 $Y$ 里是闭集（`heine-borel#thm-compact-closed`）；$f(F)$ 正是 $F$ 在 $f^{-1}$ 下的原像，由 `continuous-maps#thm-closed-preimage` $f^{-1}$ 连续。推论：连续的单射是它到像的同胚（像取子空间拓扑）。**这就是 `continuous-maps` 第 7 题第 3 级提示（2）说的「以后的定理」**，收尾在那里加链接（第 5 节）。反例：$[0,1)\to S^1$（`continuous-maps:67`）不是同胚，$[0,1)$ 不紧致。
  3. 圆周（主线）：$[0,1]$ 粘合 $0$、$1$ 与 $S^1$ 同胚。$p(t)=(\cos2\pi t,\sin2\pi t)$ 诱导连续的双射（`quotient-spaces#thm-induced-map`）；商空间是 $[0,1]$（紧致，海涅-博雷尔定理）在 $q$ 下的连续像，紧致；$S^1$ 是度量空间，豪斯多夫。兑现抽象代数 `isomorphism-theorems:103` 的旁白（收尾加链接，见第 6 节第 8 条）。
  4. 圆柱面（主线，情境 ★ 世界地图）：墨卡托一类的世界地图，左右两条边是同一条经线。正方形 $[0,1]^2$ 粘合每个 $(0,y)$、$(1,y)$，与圆柱面 $S^1\times[0,1]$ 同胚：$(x,y)\mapsto(\cos2\pi x,\sin2\pi x,y)$；$[0,1]^2$ 紧致（有界闭），$S^1\times[0,1]$ 就是 $\R^3$ 里那个圆柱面（`product-topology#thm-product-subspace`）。地图的上下两边（两极）这里不管，见第 8 题。
  5. 定义（`def-torus`）：$S^1\times S^1$ 叫环面（torus）。（例 1 证明它就是正方形四边两两粘合。）
  6. 定义（`def-mobius-strip`）：正方形粘合每个 $(0,y)$ 和 $(1,1-y)$，叫莫比乌斯带（Möbius strip）。为什么起名：粘之前把一端扭半圈，纸条就做得出来；它只有一个面（多变量微积分 `surface-integrals:32` 说过，「有向曲面」链外按规矩 C 标）。反例：粘的方向不同，就是圆柱面（误区）。
- 定理和证明：第 2、3、4 条和例 1 在讲解、例题里证完；莫比乌斯带只下定义，嵌进 $\R^3$ 的式子在例 2 验证。环面嵌进 $\R^3$（甜甜圈）放第 5 题。
- 例题：例 1 ★ 游戏屏幕 $[0,1]^2$ 左右、上下都粘合，与环面 $S^1\times S^1$ 同胚：$(x,y)\mapsto(p(x),p(y))$ 诱导连续的双射，正方形紧致，$S^1\times S^1\subseteq\R^4$ 豪斯多夫；粘合以后四个顶点是同一点（回指 `equivalence-relations` 第 8 题）。例 2 把纸条一端扭半圈粘起来：$F(x,y)=\bigl((1+(y-\frac12)\cos\pi x)\cos2\pi x,\ (1+(y-\frac12)\cos\pi x)\sin2\pi x,\ (y-\frac12)\sin\pi x\bigr)$ 在 $(0,y)$ 和 $(1,1-y)$ 处取同一个值（已核：$x=1$ 时第一个分量是 $1-(y-\frac12)$，和 $x=0$、$y'=1-y$ 时的 $1+(y'-\frac12)$ 相同，后两个分量都是 $0$），只在这些点对上取同一个值（单射的验证写一段），所以莫比乌斯带与它的像同胚。
- 几何图像：SVG，三个正方形并排，边上画箭头表示粘法：左边左右两边单箭头同向（圆柱面），中间再加上下两边双箭头同向（环面），右边左右两边单箭头反向（莫比乌斯带）；每个正方形下面一行字写粘出来的是什么。不画三维的曲面（画不准、量不了）。画布宽 660。
- 情境：开头和例 1 电子游戏屏幕 ★；第 4 条世界地图 ★；例 2 纸条；第 3 题剪纸条 ★；第 4 题飞船斜着飞 ★；第 6 题布袋 ★；第 7 题翻转着飞回来 ★；第 8 题地图的两极 ★（都归本节）。游戏只说「有的老式电子游戏」，不点名（第 8 节）。双摆的位形空间（分析力学 `constraints:76`）、`action-angle-variables` 第 4 题只回指。
- 术语：进表 `math.topology.gluing` 粘合 gluing（`def-gluing`；动词「粘」「粘起来」不标）、`math.topology.torus` 环面 torus（`def-torus`）、`math.topology.mobius-strip` 莫比乌斯带 Möbius strip（`def-mobius-strip`，中文名见第 6 节第 5 条；另一个写法当别名）。只加锚点：`thm-compact-hausdorff`（定理不起名；第 5 节两处链接指它）。圆柱面是基础词（plan.md:2785）。
- 8 道题草案：
  - p1 简单：莫比乌斯带的粘法里，和 $(0,0.3)$ 粘在一起的是哪一点？答案 $(1,0.7)$。
  - p2 简单：正方形 $[0,1]^2$ 的下面哪些粘法得到圆柱面（与 $S^1\times[0,1]$ 同胚）：$(0,y)\sim(1,y)$；$(x,0)\sim(x,1)$；$(0,y)\sim(1,1-y)$；同时 $(0,y)\sim(1,y)$、$(x,0)\sim(x,1)$；$(x,0)\sim(1-x,1)$。答案：第 1、2 项。
  - p3 中等 ★：把莫比乌斯带纸条沿离一条边 $\frac13$ 宽的线剪开（正方形里是 $y=\frac13$ 和 $y=\frac23$ 两条线，粘合以后接成一条），得到几条纸带？答案 $2$（中间 $\frac13<y<\frac23$ 一条，两侧接成一条）。解答说明哪一条还是莫比乌斯带。
  - p4 中等 ★：屏幕左右、上下都接通的游戏里，飞船从左下角沿斜率 $\frac35$ 的方向直飞。它从右边飞出去几次以后第一次回到出发点？答案 $5$。
  - p5 难：证明 $G(x,y)=\bigl((2+\cos2\pi y)\cos2\pi x,\ (2+\cos2\pi y)\sin2\pi x,\ \sin2\pi y\bigr)$ 诱导正方形四边两两粘合以后的空间到 $\R^3$ 里甜甜圈面的同胚（单射在粘合以后的点上成立，用讲解第 2 条）。微分几何 `principal-curvatures` 例 2 用的是同一个曲面（链外，加链接，参数名照本题）。
  - p6 难 ★：一块圆形的布，边缘收拢成一点，像一个布袋。证明闭圆盘把整个圆周粘成一点，与球面 $S^2$ 同胚：$x\mapsto\bigl(\sin(\pi|x|)\frac x{|x|},\ \cos(\pi|x|)\bigr)$（$x=0$ 时取 $(0,0,1)$），说明它在 $0$ 处连续、诱导双射。
  - p7 思考 ★：游戏改一下规则：从右边飞出去，从左边上下颠倒地飞回来，上下照旧接通。（1）写出正方形的粘法；（2）飞船在里面绕一圈回来，左右会不会对调；（3）这个曲面叫[克莱因瓶]（提前提到，加链接、括注 Klein bottle），它和环面一样吗（只要求直观的回答，严格的区分见[欧拉示性数与曲面分类]）。
  - p8 思考 ★（现实）：经纬度画成的矩形世界地图 $[-180,180]\times[-90,90]$，左右两边粘成圆柱面以后，上边、下边各该怎样粘，才是地球表面？写出全部的粘法，说明为什么上边要整条粘成一点，再用讲解第 2 条说明粘出来的空间与球面同胚。
- 常见误区候选：「粘合只把写出来的点对粘在一起。」（传递性；回指那道题）；「正方形左右两边粘起来，方向无所谓。」（同向是圆柱面、反向是莫比乌斯带）。
- 篇幅风险：高（估 30 分钟）。退路：例 2 只写式子和在粘合点上一致的验证，单射放进第 5 题同类的难题（例 2 不是后文要引的结论——核过：`surfaces` 只用莫比乌斯带的定义）；第 4 条圆柱面压成两句。

### 3.7 `sequential-compactness` 列紧性

- 这一节要回答的问题（建议）：一条公路被几座基站的信号盖住（每座基站的范围是开的）。是不是总有一个长度 $\delta$，使公路上任何一段长不到 $2\delta$、以某点为中心的路，都整个落在某一座基站的范围里？数学分析的致密性定理讲点列，紧致讲开覆盖，它们和这个问题有什么关系？
- 讲解主线：
  1. 定义（`def-sequentially-compact`）：度量空间 $X$ 里每个点列都有收敛于 $X$ 中某点的子列，叫列紧（sequentially compact）。子列照数学分析 `subsequences#def-subsequence`（链上，只括注）。为什么：「存在最好的那一个」常常靠先挑一个收敛的子列（数学分析 `subsequences` 第 7 题第 3 级提示的说法，回指）。例：$[a,b]$（致密性定理，`subsequences#thm-bolzano-weierstrass`，链上，括注 Bolzano–Weierstrass theorem）；反例：$(0,1]$ 里的 $\frac1n$。
  2. 引理（写在定理证明里，不另立锚点）：$x$ 是某个子列的极限，当且仅当每个 $B(x,r)$ 都装着点列的无穷多项。（⇐ 取 $n_k$ 为 $B(x,\frac1k)$ 里下标大于 $n_{k-1}$ 的最小的那一项，不用挑选。）
  3. 定理（`thm-compact-sequential`）：紧致的度量空间列紧。证明：假如 $\{x_n\}$ 没有收敛的子列，由引理，每一点都有一个只装有限多项的开球；所有这样的开球盖住 $X$（全部并起来，不逐点挑选），有限个就盖住，合起来只装有限多项，矛盾。
  4. 定理（`thm-lebesgue-number`，勒贝格数引理，Lebesgue number lemma）：$X$ 列紧，$\{U_i\}$ 是开覆盖，则有 $\delta>0$，使每个开球 $B(x,\delta)$ 都含于某个 $U_i$；这样的 $\delta$ 叫勒贝格数（Lebesgue number）。证明：假如没有，对每个 $n$ 取（一个接一个地取，注明）$x_n$ 使 $B(x_n,\frac1n)$ 不含于任何 $U_i$；子列收敛于 $x$，$x\in U_j\supseteq B(x,\varepsilon)$；$n$ 大时 $d(x_n,x)<\frac\varepsilon2$、$\frac1n<\frac\varepsilon2$ 的那一项，$B(x_n,\frac1n)\subseteq B(x,\varepsilon)$，矛盾。读法：开头的问题，城市（公路）紧致时答案是肯定的。
  5. 定理（`thm-sequential-compact`）：列紧的度量空间紧致。证明：取开覆盖的勒贝格数 $\delta$。有限个 $B(x,\delta)$ 就盖住 $X$：否则一个接一个取点，每个都不在前面各点的 $B(\cdot,\delta)$ 里，两两相距至少 $\delta$，没有收敛的子列（收敛子列靠后的项两两相距不到 $\delta$）。每个 $B(x,\delta)$ 含于一个 $U_i$，有限个 $U_i$ 就盖住了。
  6. 合起来（写成第 5 条之后的一句）：度量空间里紧致当且仅当列紧（兑现 `compactness:78` 的旁白）。推论：$\R^n$ 的有界闭集列紧（`heine-borel#thm-heine-borel` 加第 3 条）——数学分析 `subsequences` 第 7 题第 3 级提示只说了 $\R$ 里的有界闭区间（参考解答提了平面），到这里一般化了。旁白：不是度量空间时两者可以不同（这里不证、不举例）。
- 例题：例 1 ★ 一段 $10\,\mathrm{km}$ 的公路 $[0,10]$，基站甲盖住 $[0,6)$、乙盖住 $(5,10]$（都是子空间 $[0,10]$ 的开集）。求最大的勒贝格数：$0.5\,\mathrm{km}$（重叠段 $(5,6)$ 长度的一半；$x\le5.5$ 时 $B(x,0.5)$ 在甲里，$x\ge5.5$ 时在乙里，再大 $x=5.5$ 就两边都装不下）。白话：车每走不到 $1\,\mathrm{km}$ 的一段，总有一座基站从头到尾都管得着。例 2 开区间 $(0,1)$ 被 $\{(\frac1n,1)\}$ 盖住，没有勒贝格数：$B(\frac\delta2,\delta)$ 伸到了 $0$ 的左边……（只在 $(0,1)$ 里看：它含 $(0,\frac{3\delta}2)$，不含于任何 $(\frac1n,1)$）。
- 几何图像：SVG，一条线段 $[0,10]$，上方两条带子画甲 $[0,6)$、乙 $(5,10]$（开的一端空心圈），重叠段涂浅色；下方画三个长 $2\delta=1$ 的小窗口（$x=2$、$x=5.5$、$x=8$），中间那个正好卡在重叠段上，标「再长一点，两座基站都装不下」。用例 1 的数，不画第 3 题的环线。画布宽 640。
- 情境：开头和例 1 基站与公路 ★；第 1 题场地 ★；第 3 题环线的信号 ★；第 7 题移动通信的切换 ★；第 8 题琴弦的泛音 ★（都归本节）。
- 术语：进表 `math.topology.sequentially-compact` 列紧 sequentially compact（`def-sequentially-compact`；「列紧的」「列紧性」同 id；plan.md:2693「致密」不当别名）、`math.topology.lebesgue-number-lemma` 勒贝格数引理 Lebesgue number lemma、`math.topology.lebesgue-number` 勒贝格数 Lebesgue number（共用 `thm-lebesgue-number`；`covering-spaces`、`circle-fundamental-group` 的证明要当名词用）。致密性定理、子列在链上，只括注。不起名：完全有界、聚点（TODO.md:305）、直径。
- 8 道题草案：
  - p1 简单 ★：下面哪些场地（看成 $\R^2$ 的子空间）列紧：一块闭的圆形场地；同一块场地去掉中心的旗杆点；一条无限长的直路（$\R\times\{0\}$）；一圈环形跑道（圆周）；半开的一段路 $(0,1]\times\{0\}$。答案：第 1、4 项。
  - p2 简单：点列 $x_n=(-1)^n+\frac1n$ 的收敛子列，极限可能是哪些数？答案 $\{-1,1\}$（`set`，填两个数；题卡会显示「填 2 个数」，漏解陷阱不在这里，可以用 `set`）。
  - p3 中等 ★：一条圆形环线看成单位圆周 $S^1$，信号的覆盖按直线距离算（弦长，$S^1$ 取 $\R^2$ 的子空间度量）。两座塔分别盖住 $\{y>-\frac12\}$、$\{y<\frac12\}$ 落在圆周上的部分。最大的勒贝格数是多少？答案 $2\sin\frac\pi{12}=\frac{\sqrt6-\sqrt2}2\approx0.5176$（`calc.mjs` 数值核过，网格误差约 $0.002$；最坏的点是 $(\pm1,0)$，那里的开球要整个落在 $|y|<\frac12$ 的一边，圆心角不超过 $\frac\pi6$）。题面写保留四位小数并配 `tolerance`。
  - p4 中等：下面哪些度量空间（都取 $\R$ 的子空间度量）里，每个开覆盖都有勒贝格数：$[0,1]\cup[2,3]$；$\N$；$(0,1]$；$\R$；$\{\frac1n:n\in\N^+\}$。答案：第 1、2 项（$\N$ 取 $\delta=\frac12$；$\R$ 的反例 $U_k=\{x:k-1<x^2<k+1\}$，$x$ 大时 $B(x,\delta)$ 里 $x^2$ 的变化超过 $2$）。解答末句：勒贝格数引理反过来不对，$\N$ 不紧致。
  - p5 难：一致连续（uniform continuity，题干写出度量空间里的定义；数学分析 `uniform-continuity` 不在链上，按规矩 C 标 `math.analysis.uniform-continuity`）：用勒贝格数引理证明紧致度量空间到度量空间的连续映射一致连续（数学分析的海涅-康托尔定理的推广，规矩 C 标 `math.analysis.heine-cantor-theorem`）。
  - p6 难：$X$ 是非空紧致度量空间，$f:X\to X$ 对任意 $x\ne y$ 有 $d(f(x),f(y))<d(x,y)$。证明 $f$ 恰有一个不动点（看 $x\mapsto d(x,f(x))$ 的最小值）。`contraction-mapping` 讲过 $[1,+\infty)$ 上的 $x+\frac1x$ 只满足这个不等式、没有不动点（链外，回指），这里差的就是紧致。
  - p7 思考 ★（现实）：手机沿公路走，要在信号覆盖之间切换基站。（1）勒贝格数在这里是什么意思？（2）公路换成没有尽头的路、基站的范围越来越窄时，会出什么事？（3）工程上为什么要求相邻基站的覆盖有一段重叠，重叠段长和勒贝格数是什么关系（只在一维、两两重叠的情形说）？
  - p8 思考 ★（现实）：两端固定的琴弦，振幅都是 $1$ 的形状 $f_k(x)=\sin(2^k\pi x)$（$0\le x\le1$），取上确界度量。（1）证明 $j<k$ 时 $d_\infty(f_j,f_k)\ge1$（看 $x=2^{-j-1}$），所以 $\{f_k\}$ 没有收敛的子列；（2）这些形状都在「振幅不超过 $1$」的有界闭集里，和海涅-博雷尔定理对比，函数空间里还缺什么？（只要求说出「抖得越来越快」，名字 Arzelà–Ascoli 只在参考解答里提。）
- 常见误区候选：「有勒贝格数，空间就紧致。」（第 4 题的 $\N$；只作误区时不写成题里的同一个例子——写稿时二选一）；「列紧就是有界。」（$\Q\cap[0,1]$）。
- 篇幅风险：中等。退路：例 2 删掉，第 6 条的推论只写一句。

### 3.8 `fundamental-group` 基本群

- 这一节要回答的问题（建议）：从家出发又回到家的两条环路，「先走 $a$ 再走 $b$」能不能当成乘法？乘法要结合律，可「先走 $a$、$b$ 再走 $c$」和「先走 $a$ 再走 $b$、$c$」，各段分到的时间不一样，根本不是同一条路线。怎样让它们算作一样，又不至于把所有环路都算成一样？
- 讲解主线：
  1. 定义（`def-loop`）：起点、终点都是 $x_0$ 的道路叫以 $x_0$ 为基点（base point）的环路（loop）。两条环路的乘积 $\gamma\cdot\delta$ 照 `path-connectedness#def-path-product`，还是以 $x_0$ 为基点的环路。例子先行：开头的两种走法，写出 $((\alpha\cdot\beta)\cdot\gamma)(s)$ 和 $(\alpha\cdot(\beta\cdot\gamma))(s)$ 在 $s=\frac12$ 处的值不同（具体的三条道路，只算这一点）。
  2. 定理（`thm-product-well-defined`）：$\gamma\simeq_p\gamma'$、$\delta\simeq_p\delta'$（$\gamma(1)=\delta(0)$），则 $\gamma\cdot\delta\simeq_p\gamma'\cdot\delta'$。证明：两个道路同伦并排接起来，用 `path-connectedness#thm-pasting-lemma`（正方形的左右两半是闭集）。于是道路类的乘法 $[\gamma][\delta]=[\gamma\cdot\delta]$ 不随代表而变（良定义——这一节的链上有 `number-constructions` 吗？没有：`fundamental-group` 的链经 `homomorphisms`→`subgroups`→`modular-arithmetic`→`equivalence-relations`，不经 `number-constructions`；抽象代数 `modular-arithmetic` 起名的 `math.abstract-algebra.well-defined` 在链上，照它只括注 well-defined）。
  3. 定理（`thm-groupoid`）：对首尾相接的道路，$([\alpha][\beta])[\gamma]=[\alpha]([\beta][\gamma])$；$[c_x][\alpha]=[\alpha]=[\alpha][c_y]$（$c_x$ 是 $x$ 处的常值道路，$\alpha$ 从 $x$ 到 $y$）；$[\alpha][\bar\alpha]=[c_x]$。证明：结合律、单位元都是换参数（`homotopy#thm-reparametrization`，写出分段线性的 $\varphi$：结合律的 $\varphi$ 把 $0,\frac14,\frac12,1$ 送到 $0,\frac12,\frac34,1$）；逆：$H(s,t)$ 在 $s\le\frac12$ 时取 $\alpha\bigl(2s(1-t)\bigr)$、$s\ge\frac12$ 时取 $\alpha\bigl((2-2s)(1-t)\bigr)$（两半在 $s=\frac12$ 处都是 $\alpha(1-t)$，$s=0,1$ 处都是 $x$）。读法：走过去再原路走回来，可以连续地收成「站着不动」。
  4. 定义（`def-fundamental-group`）：以 $x_0$ 为基点的环路的道路类，配上第 2 条的乘法，组成一个群（`math.abstract-algebra.groups#def-group` 的三条由第 3 条给出，链上，括注 group），叫 $X$ 以 $x_0$ 为基点的基本群（fundamental group），记 $\pi_1(X,x_0)$。为什么：环路本身的乘法连结合律都没有，换成道路类才成群；又因为道路同伦固定端点，「绕了一圈」这样的信息不会被同伦抹掉（只一句，例子留给[圆周的基本群]）。边界：一点、凸集的基本群只有单位元（直线同伦 `homotopy#thm-straight-line`，端点不动）。
  5. 定理（`thm-base-point`）：$h$ 是从 $x_0$ 到 $x_1$ 的道路，$\beta_h([\gamma])=[\bar h\cdot\gamma\cdot h]$ 是 $\pi_1(X,x_0)\to\pi_1(X,x_1)$ 的同构（`homomorphisms#def-isomorphism`，链上，括注 isomorphism）。证明：良定义由第 2 条；保持乘法：$[\bar h\gamma h][\bar h\delta h]=[\bar h\gamma(h\bar h)\delta h]=[\bar h\gamma\delta h]$（第 3 条）；$\beta_{\bar h}$ 是它的逆映射（`homomorphisms#thm-iso-inverse` 或直接验两个复合）。读法：道路连通的空间，基本群和基点无关（同构意义下），可以只写 $\pi_1(X)$。边界：不道路连通时，各块的基本群可以不同（旁白一句，不举例）。
  6. 定义（`def-simply-connected`）：道路连通、基本群只有单位元的空间叫单连通（simply connected）。例：凸集（第 4 条）。旁白：多变量微积分的「单连通区域」（`conservative-fields#def-simply-connected`，链外，按规矩 C 标 `math.vector-calculus.simply-connected-region`）说的就是平面、空间里的这个性质；那里例 2 的场说明去掉原点的平面不单连通，这里要等[圆周的基本群]才严格证（提前提到）。
- 定理和证明：第 2、3、5 条在讲解里证完。诱导同态不在本节（放 `brouwer-fixed-point`，见第 3.13 节；本节篇幅不够）。
- 例题：例 1 ★（复分析的旁白）去掉负实轴的平面 $X=\R^2\setminus\{(x,0):x\le0\}$ 单连通：它对 $(1,0)$ 是星形的（从 $(1,0)$ 到每一点的线段都在 $X$ 里），以 $(1,0)$ 为基点的环路用 $H(s,t)=(1-t)\gamma(s)+t(1,0)$ 收成常值（端点 $(1,0)$ 不动）；换基点用第 5 条。旁白：复分析里对数的主值就定义在这个区域上（`complex-logarithm#def-principal-log`，按规矩 C 标 `math.complex-analysis.principal-logarithm`）。只一道例题。
- 几何图像：SVG，上下两根时间轴 $[0,1]$：上面一根按 $\frac14,\frac14,\frac12$ 分成 $\alpha,\beta,\gamma$ 三段（$(\alpha\cdot\beta)\cdot\gamma$），下面一根按 $\frac12,\frac14,\frac14$ 分（$\alpha\cdot(\beta\cdot\gamma)$），对应的分点用细线连起来，旁边一个小坐标图画出分段线性的 $\varphi$（过 $(0,0)$、$(\frac14,\frac12)$、$(\frac12,\frac34)$、$(1,1)$）。只画三段的，第 4 题问的是四段，图上读不出答案。画布宽 640。
- 情境：第 1 题公交接驳 ★；第 2 题邮差的路线 ★；第 7 题按实际时间接起来 ★；第 8 题庞加莱 ★（历史；都归本节）。开头和讲解是具体的数学对象（汇报里说明）。
- 术语：进表 `math.topology.loop` 环路 loop、`math.topology.base-point` 基点 base point（共用 `def-loop`）、`math.topology.fundamental-group` 基本群 fundamental group（`def-fundamental-group`）、`math.topology.simply-connected` 单连通 simply connected（`def-simply-connected`；本领域自己的词，和多变量微积分的「单连通区域」各讲各的，见 4.4）。群、同构、同态、逆元、单位元在链上，只括注英文。
- 8 道题草案：
  - p1 简单 ★：三段公交线路 $\alpha(s)=(s,0)$、$\beta(s)=(1,s)$、$\gamma(s)=(1-s,1)$ 接成一趟、压进单位时间，按 $(\alpha\cdot\beta)\cdot\gamma$ 的分法，$s=\frac38$ 时人在哪里？答案 $(1,0.5)$。
  - p2 简单 ★：邮差的路线 $\alpha$ 从邮局 $p$ 到 $q$，$\beta$ 从 $q$ 到 $r$，$\gamma$ 从 $r$ 回到 $p$，$\delta$ 是从 $p$ 出发又回到 $p$ 的一圈。下面哪些乘积有意义、并且是以 $p$ 为基点的环路：$\alpha\cdot\beta\cdot\gamma$（任一种加括号）；$\gamma\cdot\alpha\cdot\beta$；$\delta\cdot\alpha\cdot\beta\cdot\gamma$；$\bar\alpha\cdot\delta\cdot\alpha$；$\alpha\cdot\bar\alpha$。答案：第 1、3、5 项。
  - p3 中等：下面哪些对任何首尾相接的道路都成立：$[\overline{\alpha\cdot\beta}]=[\bar\beta\cdot\bar\alpha]$；$[\alpha\cdot\bar\alpha\cdot\alpha]=[\alpha]$；$\alpha\cdot(\beta\cdot\gamma)=(\alpha\cdot\beta)\cdot\gamma$（作为道路）；$c_x\cdot c_x=c_x$（作为道路）；$[\alpha\cdot\beta]$ 只取决于 $\alpha$、$\beta$ 的像集。答案：第 1、2、4 项（第 5 项：同一个像集可以来回走，类可以不同——用「来回走」说即可，不引圆周）。
  - p4 中等：四条首尾相接的道路，$((\alpha\cdot\beta)\cdot\gamma)\cdot\delta$ 和 $\alpha\cdot(\beta\cdot(\gamma\cdot\delta))$ 之间换参数的分段线性 $\varphi$（使前者等于后者复合 $\varphi$）在 $s=\frac38$ 处的值是多少？答案 $\frac{13}{16}$（分点 $0,\frac18,\frac14,\frac12,1$ 送到 $0,\frac12,\frac34,\frac78,1$；讲解只写三段的 $\varphi$，不是一步代入）。
  - p5 难：证明 $\pi_1(X\times Y,(x_0,y_0))$ 与 $\pi_1(X,x_0)$、$\pi_1(Y,y_0)$ 的元素对 $(a,b)$ 组成的群（按分量相乘，题干写明）同构（`product-topology#thm-product-maps` 在链上）。抽象代数的直积还没写（`direct-products` 是大纲），题里不起名。
  - p6 难：（1）$\beta_h$ 只取决于 $h$ 的道路类；（2）$h$ 是以 $x_0$ 为基点的环路时，$\beta_h([\gamma])=[h]^{-1}[\gamma][h]$，是一个共轭（「共轭」按规矩 C 标 `math.abstract-algebra.conjugate`，题干写出式子）；（3）由此：基本群是阿贝尔群时，$\beta_h$ 和 $h$ 的选法无关。
  - p7 思考 ★：要是按实际花的时间接起来：道路允许定义在任意 $[0,\ell]$ 上，乘积就是接在后面、时间相加。（1）结合律是不是作为道路就成立了？（2）单位元、逆呢？（3）由此说说：讲解里为什么一定要过渡到道路类。
  - p8 思考 ★（历史）：庞加莱在 1895 年的《位置分析》里引入了基本群（第 8 节核）。只记「每条环路能不能缩成一点」（单连通与否），和记下整个基本群，差在哪里？想一想：两个空间都不单连通，基本群能怎样把它们分开（只要求定性，例子可以提前提到[圆周的基本群]）。
- 常见误区候选：「环路的乘法本来就满足结合律。」（开头算的那一点）；「基本群和基点无关，所以 $\pi_1(X,x_0)$ 和 $\pi_1(X,x_1)$ 是同一个群。」（只是同构；不道路连通时连同构都不一定）。
- 篇幅风险：高（估 30 分钟）。退路：例 1 压成三句（星形的验证只写一句）；第 6 条的旁白删到半句；第 3 条的单位元只写 $\varphi$。还超，第 1 条开头的具体计算改成文字说。不推荐的拆法见第 6 节第 1 条。

### 3.9 `covering-spaces` 覆叠空间与道路提升

- 这一节要回答的问题（建议）：射电望远镜绕竖直轴转，朝向只看方位角，也就是圆周上的一点；可连着它的电缆会一圈圈缠起来，缠了几圈记得清清楚楚。圆周上的一条路，怎样「提升」成直线上的一条路？提升出来的又是不是唯一的？
- 讲解主线：
  1. 例子先行：$p:\R\to S^1$，$p(t)=(\cos2\pi t,\sin2\pi t)$（同 `continuous-maps:67`）。圆周上去掉 $(-1,0)$ 的那段开弧 $U$，原像是 $(k-\frac12,k+\frac12)$（$k\in\Z$）这些互不相交的开区间，$p$ 把每一个都同胚地送到 $U$ 上：逆映射写得出来，$(x,y)\mapsto k+\frac1\pi\arctan\frac y{1+x}$（半角公式；反三角函数连续在单变量微积分 `continuity` 的初等函数定理里，链上）；别的开弧转一个角度同理。
  2. 定义（`def-covering-map`）：$p:E\to B$ 连续、满射。$B$ 的开集 $U$ 叫被均匀覆叠（evenly covered），指 $p^{-1}(U)$ 是一些互不相交的开集的并，$p$ 把其中每一个都同胚地送到 $U$ 上（这些开集叫叶，sheet）；$B$ 的每一点都有被均匀覆叠的开邻域时，$p$ 叫覆叠映射（covering map），$E$ 叫覆叠空间（covering space）。为什么：局部看像一叠一模一样的复印件；每一叶上能倒回去，提升才唯一。反例：$p$ 限制到 $(0,\frac32)$ 上仍是连续的满射，每一点附近都能倒回去，可 $(1,0)$ 附近的原像里有一块 $(0,\varepsilon)$ 只盖住了半边，不是覆叠映射。
  3. 例：$S^1\to S^1$，$(\cos\theta,\sin\theta)\mapsto(\cos n\theta,\sin n\theta)$ 是覆叠映射，每一点上方有 $n$ 叶（$n$ 叶覆叠；$n=2$ 叫二重覆叠，群表示论以后的「二重覆盖」就是它，见 4.4）。
  4. 定义（`def-lift`）：$f:Z\to B$，连续的 $\tilde f:Z\to E$ 满足 $p\circ\tilde f=f$，叫 $f$ 的提升（lift）。
  5. 定理（`thm-lift-unique`）：$Z$ 连通，$\tilde f$、$\tilde g$ 都是 $f$ 的提升、在某一点相等，则处处相等。证明：相等的点组成的集合和不相等的点组成的集合都是开集（取 $f(z)$ 的被均匀覆叠的开邻域，看 $\tilde f(z)$、$\tilde g(z)$ 在不在同一叶），由 `connectedness#thm-clopen`。必须对一般的连通空间 $Z$ 写（`circle-fundamental-group` 的同伦提升要用在正方形的边上）。
  6. 定理（`thm-path-lifting`，道路提升，path lifting）：$\gamma$ 是 $B$ 里的道路，$e_0$ 在 $\gamma(0)$ 上方，则 $\gamma$ 恰有一个从 $e_0$ 出发的提升。证明：唯一由第 5 条；存在：所有 $\gamma^{-1}(U)$（$U$ 被均匀覆叠）盖住 $[0,1]$，$[0,1]$ 紧致（海涅-博雷尔定理）、列紧（`sequential-compactness`），取勒贝格数 $\delta$（`sequential-compactness#thm-lebesgue-number`），把 $[0,1]$ 分成长度小于 $\delta$ 的有限段，每段的像落在一个被均匀覆叠的 $U_i$ 里；从 $e_0$ 起一段段地提，每段取含上一段终点的那一叶，用那一叶上的逆映射；有限段接起来由粘接引理连续。
  7. 读法：电缆缠的圈数就是提升的终点减起点。
- 定理和证明：第 5、6 条在讲解里证完；第 1、3 条的验证写清，第 3 条的逆映射同第 1 条只写一句。同伦提升不在本节（`circle-fundamental-group`）。本节链上没有基本群、没有抽象代数，叶之间的置换、甲板变换都不提。
- 例题：例 1 ★ 望远镜方位角按 $\gamma(s)=(\cos4\pi s,\sin4\pi s)$ 转（逆时针两圈），从 $0$ 出发的提升是 $\tilde\gamma(s)=2s$，终点 $2$：电缆净缠两圈，回到原来的朝向，提升却回不到原点。例 2 二重覆叠 $\theta\mapsto2\theta$ 下，绕一圈的环路从 $(1,0)$ 出发的提升终点是 $(-1,0)$：底下闭合，上面不闭合。
- 几何图像：SVG，下方一个椭圆画圆周 $S^1$（透视），上方一条绕着同一根竖轴的螺旋线画 $\R$，中间一个竖直的实线箭头标 $p$（虚线只留给开集的边）；圆周上一段开弧（强调色，两端空心圈）和它在螺旋线上的三段原像（同一强调色，各自两端空心圈），标「叶」；再用另一种颜色画圆周上的一段道路和螺旋线上它的提升。点的位置用脚本生成，检查文字不压线。画布宽 640。
- 情境：开头和例 1 望远镜电缆 ★；第 2 题方位角 ★；第 4 题天线来回转 ★；第 7 题滑环 ★；第 8 题一直转下去 ★（都归本节；`circle-fundamental-group` 的相位展开是另一件事，见那一节）。
- 术语：进表 `math.topology.evenly-covered` 均匀覆叠 evenly covered、`math.topology.covering-map` 覆叠映射 covering map、`math.topology.covering-space` 覆叠空间 covering space（三条共用 `def-covering-map`；「被均匀覆叠的」按同一个 id；「$n$ 叶覆叠」「二重覆叠」整词标 `covering-map`）、`math.topology.lift` 提升 lift（`def-lift`）、`math.topology.path-lifting` 道路提升 path lifting（`thm-path-lifting`）。只加锚点：叶（并在 `def-covering-map` 那一段里）。「覆叠」和开覆盖的「覆盖」两个字不同，误区里点一句。
- 8 道题草案：
  - p1 简单：下面哪些是覆叠映射：$p:\R\to S^1$；$p$ 限制到 $(0,2)$ 上，$(0,2)\to S^1$；$S^1\to S^1$，角度乘 $3$；$\R\to\R$，$x\mapsto x^3$；$\R\to[0,+\infty)$，$x\mapsto x^2$。答案：第 1、3、4 项。
  - p2 简单 ★：望远镜的方位角（以圈计）在一次观测中是 $\theta(s)=3s-5s^2$（$0\le s\le1$），朝向是 $p(\theta(s))$。从 $0$ 出发的提升终点是多少，电缆净缠了几圈、往哪个方向？答案 $-2$（顺时针两圈）。
  - p3 中等：$S^1\to S^1$ 角度乘 $3$ 的覆叠下，底下逆时针绕一圈的环路 $s\mapsto(\cos2\pi s,\sin2\pi s)$ 从 $(1,0)$ 出发的提升，终点是哪一点？答案 $\bigl(-\frac12,\frac{\sqrt3}2\bigr)$。
  - p4 中等 ★：天线从正东方向先逆时针转 $90^\circ$，再顺时针转 $180^\circ$。电缆计数器（提升，以圈计）开始时读 $5$，结束时读多少？答案 $4.75$。
  - p5 难：证明：$B$ 连通时，覆叠映射 $p:E\to B$ 每一点上方的叶数（原像的元素个数）都一样（「各点的叶数」看成 $B$ 上的函数，它在每个被均匀覆叠的开集上不变，再用 `connectedness` 第 6 题（1）的道理，链上，回指）。
  - p6 难：证明 $(x,y)\mapsto e^x(\cos y,\sin y)$ 是 $\R^2\to\R^2\setminus\{0\}$ 的覆叠映射；一条道路的提升，就是沿道路连续地取的「对数」（复分析 `complex-logarithm` 第 7 题、`argument-principle#def-continuous-arg` 的连续辐角，链外，旁白加链接）。
  - p7 思考 ★（现实）：望远镜、雷达的方位轴常设有转动的限位；改用滑环（slip ring）传电信号，就可以一直朝一个方向转。（1）有限位时，控制系统要记住的是朝向，还是提升？（2）用了滑环以后呢？（3）为什么只记朝向会出错（同一个朝向对应好几个提升）？
  - p8 思考 ★：天线一直转下去，方位角是 $[0,+\infty)$ 上的道路。（1）道路提升能不能推广到 $[0,+\infty)$ 上（每个 $[0,n]$ 上提，提出来的互相吻合）？（2）环路 $S^1\to S^1$（把整个圆周当参数）能不能提升到 $\R$？什么时候能？（只要求从例 1 看出：提升的终点和起点相差整数，等于 $0$ 时才闭合。）
- 常见误区候选：「每一点附近都能倒回去的连续满射就是覆叠映射。」（讲解第 2 条的反例）；「提升回到起点，底下的道路就是回到起点；反过来也对。」（例 1）。
- 篇幅风险：中等。退路：第 3 条并进例 2；第 1 条的逆映射只写式子。

### 3.10 `surfaces` 曲面与多边形粘合（推荐 `proofPolicy: sketch`）

- 这一节要回答的问题（建议）：一个正方形的四条边，两两粘起来，可以先选哪两条配对，再选每对粘的方向，一共有好多种粘法。粘出来的会有多少种不同的曲面？
- 讲解主线（`sketch`：定理给出证明思路，完整证明能写的写，写不全的标「证明思路」）：
  1. 定义（`def-surface`）：豪斯多夫空间（`hausdorff#def-hausdorff-space`，链上）里每一点都有一个开邻域与开圆盘同胚，叫曲面（surface）；紧致、连通的曲面叫闭曲面（closed surface）。为什么每一条：局部像平面；要豪斯多夫，否则平面上一点可以「复制成两个」（照 `hausdorff` 例 2 的直线，旁白一句）；「闭」不是闭集的闭，说的是没有边、整个有限。边界：开圆盘、平面是曲面不是闭曲面；圆柱面 $S^1\times[0,1]$ 边上的点没有和开圆盘同胚的邻域，不是曲面（只说结论，这里不证）。和别的领域的「曲面」「闭曲面」不是一个词（见 4.4）。
  2. 定义（`def-polygonal-presentation`）：偶数条边的多边形，边两两配对、各标一个字母和箭头，沿边读一圈写成一个字（如 $aba^{-1}b^{-1}$），照这个粘合，叫多边形表示（polygonal presentation）。定理（证明思路，`thm-polygon-surface`）：粘出来的是闭曲面——内部的点、边上的点（两个半圆盘拼成圆盘）写清，顶点处（几个角拼成一个圆盘）只说思路。
  3. 例：球面 $aa^{-1}$（或正方形 $aa^{-1}bb^{-1}$），环面 $aba^{-1}b^{-1}$（和 `quotient-topology` 例 1 一致），射影平面（`def-projective-plane`，projective plane）$aa$：圆盘边界上每一对相对的点粘在一起；也等于三维空间里过原点的直线全体（球面上对径点粘在一起，旁白，情境在第 4 题）。克莱因瓶（`def-klein-bottle`，Klein bottle）$abab^{-1}$。
  4. 定义（`def-orientable`）：曲面里没有和莫比乌斯带同胚的子空间，叫可定向（orientable），有就叫不可定向。为什么：莫比乌斯带上沿中线走一圈，左右对调（多变量微积分 `surface-integrals:32` 的法向量反向是嵌在空间里的说法，旁白）。定理（`thm-same-direction`，完整证明）：多边形表示里有一对边同向（$\dots a\dots a\dots$），粘出来的曲面不可定向——沿这一对边取一条窄带，就是莫比乌斯带。反过来（每对都反向就可定向）只给证明思路、注明这里不证。所以射影平面、克莱因瓶不可定向，球面、环面可定向（后者「这里不证」）。
  5. 剪开再粘（证明思路）：例 1。回答开头：正方形两两粘，得到的只有球面、射影平面、环面、克莱因瓶四种（这里只认出每种是哪一个；四种互不同胚要等[欧拉示性数与曲面分类]）。
- 例题：例 1 $aabb$ 是克莱因瓶：沿对角线剪开，把一块翻过来、沿 $a$ 粘回去，得到 $abab^{-1}$ 的样子（画出三步）。例 2 射影平面 $abab$（正方形）：先认出它就是 $aa$（两个顶点类，`words.mjs`：$V=2$），再在里面指出莫比乌斯带。（写稿时注意：第 2 题问 $abab$ 的顶点粘成几个点，例 2 就不能写出 $V=2$——二选一：例 2 改用 $abab$ 只指出莫比乌斯带、不数顶点。）
- 几何图像：SVG，四个正方形排一行，边上标字母和箭头：$aba^{-1}b^{-1}$（环面）、$abab^{-1}$（克莱因瓶）、$abab$（射影平面）、$aa^{-1}bb^{-1}$（球面）；在 $abab$ 那个正方形里，用强调色画一条横跨一对 $a$ 边的窄带，标「莫比乌斯带」。画布宽 680，四格各约 150。
- 情境：开头正方形的粘法（数学对象）；第 1 题游戏屏幕的几种接法 ★（`quotient-topology` 的游戏是第 2 波，这里只换接法、回指）；第 4 题三维的筷子 ★（回指 `quotient-spaces` 第 6 题的平面版）；第 5 题两条纸带 ★；第 8 题宇宙的形状 ★（都归本节）。玻璃克莱因瓶（`regular-surfaces`）只回指。
- 术语：进表 `math.topology.surface` 曲面 surface、`math.topology.closed-surface` 闭曲面 closed surface（共用 `def-surface`）、`math.topology.polygonal-presentation` 多边形表示 polygonal presentation、`math.topology.projective-plane` 射影平面 projective plane、`math.topology.klein-bottle` 克莱因瓶 Klein bottle、`math.topology.orientable` 可定向 orientable（「不可定向」按同一个 id，照「不连通」只标「连通」的先例，plan.md:2783）。只加锚点：`thm-polygon-surface`、`thm-same-direction`。
- 8 道题草案：
  - p1 简单 ★：一个游戏屏幕有几种「穿墙」规则，写成正方形的字（从左下角逆时针读）。下面哪些粘出来是环面：$aba^{-1}b^{-1}$；$ba^{-1}b^{-1}a$；$abab^{-1}$；$a^{-1}b^{-1}ab$；$abab$。答案：第 1、2、4 项（轮换、整体倒读不改变粘法）。
  - p2 简单：正方形按 $abab$ 粘合，四个顶点粘成几个点？答案 $2$（`words.mjs`）。例 2 别数这个。
  - p3 中等：下面哪些多边形表示粘出可定向的曲面：$abcabc$；$abca^{-1}b^{-1}c^{-1}$；$aabb$；$abab^{-1}$；$aba^{-1}b^{-1}cdc^{-1}d^{-1}$。答案：第 2、5 项（「每对都反向就可定向」讲解注明这里不证，题目用它；解答写明）。
  - p4 中等 ★：空中一根筷子的朝向不分两头，看成球面上对径点粘在一起。下面哪些点对表示同一个朝向：$(0.6,0,0.8)$ 与 $(-0.6,0,-0.8)$；$(0,0,1)$ 与 $(0,0,-1)$；$(0.6,0.8,0)$ 与 $(0.8,0.6,0)$；$(0.6,0,0.8)$ 与 $(0.6,0,-0.8)$；$(1,0,0)$ 与 $(-1,0,0)$。答案：第 1、2、5 项。解答末句：朝向全体就是射影平面（讲解第 3 条的旁白）。
  - p5 难 ★：两条莫比乌斯纸带，沿各自唯一的一条边粘在一起，得到克莱因瓶。（1）在 $abab^{-1}$ 的正方形里横着剪两刀，说明它分成两条莫比乌斯带；（2）为什么在三维空间里用纸做不出来（只要求说出会和自己相交，严格的「不能嵌入」照 `regular-surfaces` 第 7 题，链外，加链接）。
  - p6 难：射影平面 = 莫比乌斯带 + 一个圆盘：在 $aa$ 的圆盘表示里，挖掉中间一个小圆盘，剩下的部分粘出来是莫比乌斯带。
  - p7 思考：多变量微积分用「能不能处处选一个连续变化的单位法向量」说一张曲面分不分得出正反面（有向曲面，链外，规矩 C）；这里用「含不含莫比乌斯带」。（1）为什么这里不能用法向量？（2）在三维空间里，两种说法对同一张曲面给的答案会不会不同（只要求举球面、环面、莫比乌斯带核对）？
  - p8 思考 ★（现实）：有人设想宇宙在大尺度上像一个三维的「环面」：一直朝一个方向飞会回到出发点（第 8 节：只写「有人设想」，不写观测结论）。降一维想：一个住在曲面上的二维生物，（1）住在环面上和住在克莱因瓶上，绕一圈回来有什么不同（左右对调）；（2）它能不能只在自己的曲面上走走，就判断出曲面可不可定向？
- 常见误区候选：「闭曲面就是闭集。」（平面是闭集，不是闭曲面）；「字不同，粘出来的曲面就不同。」（$aabb$ 和 $abab^{-1}$）。
- 篇幅风险：中等（`sketch` 读得快一些）。退路：例 2 删掉；第 5 条压成一句。`full` 不改成 `sketch`（第 6 节第 6 条选乙）时，第 2 条顶点处、第 4 条反方向要写完整证明，估 34–38 分钟，那就得拆（见第 6 节第 6 条）。

### 3.11 `circle-fundamental-group` 圆周的基本群

- 这一节要回答的问题（建议）：一根橡皮筋在柱子上绕了两圈。不剪断、不碰柱子，能不能把它挪成只绕一圈？直觉说不能，可「直觉」怎样变成证明？
- 讲解主线：
  1. 回顾：$p:\R\to S^1$ 是覆叠映射，道路有唯一的提升（`covering-spaces#thm-path-lifting`），提升唯一对连通的定义域都成立（`#thm-lift-unique`）。基点 $x_0=(1,0)$，$p^{-1}(x_0)=\Z$。
  2. 定理（`thm-homotopy-lifting`，同伦提升，只加锚点）：$H:[0,1]\times[0,1]\to S^1$ 连续，$\tilde e$ 在 $H(0,0)$ 上方，则 $H$ 恰有一个提升 $\tilde H$ 满足 $\tilde H(0,0)=\tilde e$。证明：$[0,1]^2$ 有界闭、紧致（海涅-博雷尔定理），取所有 $H^{-1}(U)$（$U$ 被均匀覆叠）的勒贝格数（`sequential-compactness#thm-lebesgue-number`），把正方形分成边长小于它的 $m\times m$ 个小正方形，每个的像落在一个被均匀覆叠的开弧里；按行一格一格地提：每一格取含「已经提好的那一角」的那一叶；相邻两格在公共边上的提升，都是公共边（连通）上同一个映射的、在一点相等的提升，由 `#thm-lift-unique` 相同；有限块闭集拼起来由粘接引理（`path-connectedness#thm-pasting-lemma`，反复用）连续。唯一同第 1 条。写这一段时，和 `covering-spaces` 的道路提升存在性对照着写，「每一格选哪一叶」「为什么在公共边上吻合」两步必须写出来（plan.md:3010 照搬前一节想法的那一句）。
  3. 推论（`thm-same-endpoint`）：$S^1$ 里两条道路道路同伦，从同一点出发的提升终点相同。证明：提升道路同伦；$\tilde H(1,t)$ 是常值道路的提升，由唯一性不动。
  4. 定义（`def-winding-number`）：$S^1$ 里的环路 $\gamma$（基点不限），任取一个提升 $\tilde\gamma$，$\tilde\gamma(1)-\tilde\gamma(0)$ 是整数，并且和提升的取法无关（两个提升差一个整数的平移，由唯一性），叫 $\gamma$ 的绕数（winding number），记 $w(\gamma)$。为什么：提升把转过的角度一路累计下来，回到原处时累计了几个整圈。由第 3 条，绕数只取决于道路类。边界：常值环路绕数 $0$。不是满射的环路绕数也是 $0$，这一句不写进讲解（`homotopy` 第 6 题给了同伦的说法，本节第 2 题的提示引它；讲解写了，第 2 题和例 1 就成了照搬）。
  5. 定理（`thm-circle-pi1`）：$[\gamma]\mapsto w(\gamma)$ 是 $\pi_1(S^1,x_0)\to\Z$ 的同构，所以 $\pi_1(S^1)$ 是无限循环群（`subgroups#def-cyclic-group`，链上，括注 infinite cyclic group 的说法照 `homomorphisms#thm-cyclic-classification`），由 $\omega_1(s)=p(s)$ 的类生成。证明：保持乘法——$\gamma\cdot\delta$ 的提升是 $\tilde\gamma$ 接上 $\tilde\delta+w(\gamma)$（$t\mapsto t+n$ 和 $p$ 可交换）；满射——$\omega_n(s)=p(ns)$ 的绕数是 $n$；单射——绕数为 $0$ 时提升是 $\R$ 里的环路，$\R$ 凸，直线同伦（`homotopy#thm-straight-line`，端点不动）把它收成常值，再用 $p$ 送下来。读法：开头的橡皮筋，绕两圈的 $\omega_2$ 和绕一圈的 $\omega_1$ 不同伦。旁白：$p(s)=p(t)\iff s-t\in\Z$ 正是抽象代数证过的 $\R/\Z\cong S^1$ 的另一面（`isomorphism-theorems#thm-r-mod-z`，链外，加链接）。
  6. 平面里的闭曲线（绕数描述闭曲线）：$\R^2\setminus\{0\}$ 里的环路 $\gamma$，绕原点的绕数规定为 $w\bigl(\frac\gamma{|\gamma|}\bigr)$（`homotopy` 例 1 的径向映射，连续由 `product-topology#thm-arithmetic`）。两条环路之间有同伦、每一时刻都是环路（基点可以跟着动）时，绕数相同：径向映射把它送成 $S^1$ 里的同伦，用第 2 条提升整个同伦，$\tilde H(1,t)-\tilde H(0,t)$ 随 $t$ 连续地变、又总是整数，只能不变（介值定理）。所以 $\R^2\setminus\{0\}$ 不单连通（单位圆绕数 $1$），回答 `fundamental-group` 留下的问题；多变量微积分 `conservative-fields` 例 2 的场沿闭曲线的环量是 $2\pi$ 乘绕数（旁白，链外，加链接），复分析里的「绕数」是同一个数用积分算（`argument-principle#def-winding-number`，按规矩 C 标 `math.complex-analysis.winding-number`，各讲各的）。
- 定理和证明：第 2、3、5 条在讲解里证完；第 6 条的「同伦的环路绕数相同」一行证完。由它一句推出 $S^1$ 不可缩（$\mathrm{id}_{S^1}\simeq$ 常值映射时，$H(\omega_1(s),t)$ 把绕数 $1$ 的环路变成绕数 $0$ 的），兑现 `homotopy` 讲解第 5 条「反例要等以后」。
- 例题：例 1 圆心 $(a,0)$、半径 $1$ 的圆（从 $(a+1,0)$ 出发逆时针一圈）绕原点的绕数，取 $a=\frac13$ 和 $a=4$：前者是 $1$（把圆心沿 $x$ 轴平移到原点，途中的圆都不经过原点，由第 6 条和单位圆的绕数相同），后者是 $0$（整个圆在右半平面里，径向投影落在不含 $(-1,0)$ 的开弧里，提升落在长度小于 $1$ 的开区间里，终点减起点只能是 $0$）。为什么想到：只看径向投影转过的角度。只一道例题。第 2 题的选项因此不再用圆心在 $x$ 轴上的圆。
- 几何图像：SVG，左图：下面一个圆周、上面一条直线（不画螺旋，免得和 `covering-spaces` 的图重复），$\omega_2$ 的提升从 $0$ 画到 $2$，箭头标「绕两圈」；右图：正方形 $[0,1]^2$ 分成 $4\times4$ 的小格，提升的次序用浅色的数字 $1,2,\dots,16$ 标在格子里（逐行），标「一格一格地提」。不画第 1、2 题的环路。画布宽 640。
- 情境：开头和讲解的橡皮筋绕柱子 ★（具体对象）；第 3 题钟表 ★；第 4 题气压场 ★；第 6 题代数基本定理 ★（历史）；第 8 题相位展开 ★（都归本节；遛狗不用，复分析 `rouche-theorem` 用过；台风的旋向不当主情境）。
- 术语：进表 `math.topology.winding-number` 绕数 winding number（`def-winding-number`；见第 6 节第 7 条；简介写「以基点出发的环路在 $\R$ 里的提升的终点」一类、不写积分，和复分析那条分开）。只加锚点：`thm-homotopy-lifting`（同伦提升）、`thm-same-endpoint`、`thm-circle-pi1`。复分析的连续辐角（`math.complex-analysis.continuous-argument`）只在旁白里按规矩 C 标。
- 8 道题草案：
  - p1 简单：环路 $s\mapsto(\cos6\pi s,-\sin6\pi s)$ 的绕数是多少？答案 $-3$。
  - p2 简单：下面哪些 $\R^2\setminus\{0\}$ 里的闭曲线（都逆时针走一圈或照式子走）绕原点的绕数是 $0$：顶点为 $(1,1)$、$(3,1)$、$(3,3)$、$(1,3)$ 的正方形边界；椭圆 $\frac{x^2}4+y^2=1$；$s\mapsto(2+\cos6\pi s)(\cos2\pi s,\sin2\pi s)$；$s\mapsto(2+\cos2\pi s,\sin4\pi s)$；$s\mapsto(\cos4\pi s,\sin4\pi s)$。答案：第 1、4 项（都不是满射到某条射线方向上——提示引 `homotopy` 第 6 题）。
  - p3 中等 ★：钟表的时针 12 小时转一圈，分针 1 小时转一圈。把「分针方向相对时针方向转过的角」看成圆周上的环路（从 $0$ 点到 $12$ 点），它的绕数是多少？由此 12 小时里两针重合几次（$0$ 点那次算开头，不算结尾）？答案 $11$。
  - p4 中等 ★：天气图上两高两低之间的鞍形气压场，附近的风向近似 $v(x,y)=(x,-y)$。绕原点的单位圆逆时针走一圈，风向 $\frac v{|v|}$ 组成的环路绕数是多少？答案 $-1$（`calc.mjs`）。只说「理想化的模型」，第 8 节。
  - p5 难：两条环路 $\gamma_0$、$\gamma_1$（$\R^2\setminus\{0\}$ 里，同一基点）处处满足 $|\gamma_1(s)-\gamma_0(s)|<|\gamma_0(s)|$，证明绕数相同（直线同伦不经过原点）。旁白：复分析的儒歇定理用的是同一个想法（链外，加链接，不提遛狗）。
  - p6 难 ★（历史）：代数基本定理。设 $f(z)=z^n+a_{n-1}z^{n-1}+\dots+a_0$（$n\ge1$，复数的乘法照中学的模相乘、辐角相加），假如 $f$ 在 $\C$ 上没有零点。（1）$R$ 很大时，圆 $|z|=R$ 在 $f$ 下的像绕原点 $n$ 圈（用第 5 题和 $z^n$ 比）；（2）$r\to0$ 时圆 $|z|=r$ 的像绕数 $0$；（3）半径从 $0$ 连续变到 $R$ 给出同伦，矛盾。题干写「高斯在 1799 年的博士论文里给出过一个证明」，第 8 节核；复分析 `liouville` 用刘维尔定理证过（链外，加链接），这里换一条路，不算原样再问。
  - p7 思考：平面去掉两点 $P$、$Q$。（1）一条环路分别绕 $P$、$Q$ 几圈，各有一个绕数；（2）先绕 $P$ 一圈、再绕 $Q$ 一圈、再反着绕 $P$、再反着绕 $Q$，两个绕数都是 $0$，它能不能缩成一点？直觉回答，严格的结论（不能）注明这里不证；（3）由此说说：基本群为什么不一定是交换的，绕数为什么不够。
  - p8 思考 ★（现实）：测量、信号处理里只量得到相位在 $(-\pi,\pi]$ 里的值，要恢复连续变化的真相位，叫相位展开（phase unwrapping）。（1）它就是提升，为什么？（2）每隔一段时间采样一次，相邻两次的真相位差超过 $\pi$ 时，展开会出什么错？（3）和勒贝格数比一比：要采样多密才稳妥？
- 常见误区候选：「绕数就是曲线和某条射线的交点个数。」（来回穿过要抵消，按方向计）；「$\pi_1(S^1)\cong\Z$ 说明 $S^1$ 上的环路只有『绕几圈』这一个信息，所以两条绕数相同的环路是同一条。」（是同伦，不是相等）。
- 篇幅风险：高（估 30 分钟）。退路：第 6 条（平面里的绕数）挪到 `brouwer-fixed-point`（那里有余量，goal 的「描述闭曲线」由圆周上的环路照样满足）；例 1 压成一段；旁白删到只剩复分析一句。不推荐的拆法见第 6 节第 1 条。

### 3.12 `euler-characteristic` 欧拉示性数与曲面分类（`sketch`）

- 这一节要回答的问题（建议）：立方体有 8 个顶点、12 条棱、6 个面，$8-12+6=2$；四面体 $4-6+4=2$；随便画一个凸多面体，这个数总是 $2$。可一个中间有洞的多面体（像一个相框），算出来却是 $0$。这个数到底在数什么？
- 讲解主线（`sketch`）：
  1. 定义（`def-subdivision`）：把闭曲面看成有限个多边形（每个和闭圆盘同胚）沿边拼起来，叫剖分（subdivision）；都是三角形、任两个至多共一条边或一个顶点时叫三角剖分（triangulation）。定义（`def-euler-characteristic`）：顶点数、边数、面数为 $V$、$E$、$F$，$\chi=V-E+F$ 叫欧拉示性数（Euler characteristic）。多边形表示（`surfaces#def-polygonal-presentation`）是只有一个面的剖分。
  2. 定理（证明思路，`thm-chi-invariant`）：同一个闭曲面（同胚的闭曲面）的任何两个剖分，$\chi$ 相同。思路：在一条边上加一个顶点（$V$、$E$ 各 $+1$），在一个面里连一条对角线（$E$、$F$ 各 $+1$），$\chi$ 都不变；任何两个剖分有公共的加细（这里不证）。读法：$\chi$ 是拓扑性质。
  3. 算：球面 $2$（立方体；欧拉的多面体公式是它的特例，加锚点 `thm-euler-polyhedron`，不起名进表）；环面 $aba^{-1}b^{-1}$：$V=1$、$E=2$、$F=1$，$\chi=0$；射影平面 $aa$：$1$；克莱因瓶 $abab^{-1}$：$0$（`words.mjs` 核过）。
  4. 定义（`def-connected-sum`）：两个闭曲面各挖去一个小圆盘、沿边粘起来，叫连通和（connected sum），记 $M\#N$。定理（证明思路，写全也很短）：$\chi(M\#N)=\chi(M)+\chi(N)-2$（各去掉一个三角形面，$F$ 少 $2$；边上的 $3$ 个顶点、$3$ 条边两两粘合，$V$、$E$ 各少 $3$）。
  5. 定义（`def-genus`）：$g$ 个环面的连通和，$g$ 叫亏格（genus），$\chi=2-2g$；$k$ 个射影平面的连通和 $\chi=2-k$。
  6. 定理（`thm-classification`，曲面分类定理，classification theorem of surfaces，证明思路）：每个闭曲面同胚于球面、若干个环面的连通和、若干个射影平面的连通和之一；两个闭曲面同胚，当且仅当可定向性相同、$\chi$ 相同。思路：先三角剖分（这里不证），再剪开重粘成标准的字（`surfaces` 例 1 那样）。回答 `surfaces` 开头：正方形粘出的四种曲面两两不同胚（$\chi$ 是 $2,1,0,0$，后两个一个可定向、一个不可定向）。
  7. 给 `gauss-bonnet`（微分几何，大纲）：那一节要把总曲率和 $\chi$ 连起来，用到的是三角剖分、$\chi(S^2)=2$、亏格 $g$ 的 $\chi=2-2g$、$\chi$ 和剖分无关；这几条都写进讲解，锚点照上面。旁白一句「以后[高斯-博内定理]会说 $\chi$ 还管着曲面整体弯了多少」（提前提到，加链接、括注 Gauss–Bonnet theorem，`gauss-bonnet` 是大纲，标记照规矩 C 不标——没有术语条目）。
- 例题：例 1 相框形的多面体（四个梯形截面的棱柱首尾相接围成方框）：$V=16$、$E=32$、$F=16$，$\chi=0$（已核：上下两层各 8 个顶点；上面 4 个梯形、下面 4 个、外侧 4 个、内侧 4 个面；上下各 12 条棱、竖直 8 条）。它的表面同胚于环面，回答开头。例 2 环面和克莱因瓶 $\chi$ 都是 $0$，靠可定向性分开；射影平面 $\chi=1$。
- 几何图像：SVG，左图：立方体线框标 $V=8$、$E=12$、$F=6$；右图：相框形多面体（斜二测画法的方框）标 $V=16$、$E=32$、$F=16$；下方一行字「$8-12+6=2$，$16-32+16=0$」。画布宽 640。
- 情境：开头和例 1 多面体 ★；第 3 题足球式的拼法 ★；第 4 题六角格棋盘 ★；第 7 题只用六边形 ★；第 8 题地图着色 ★（历史；都归本节）。足球的旋转、$60$ 个顶点、$20$ 块六边形（`group-actions` 第 6 题）不用；第 3 题只推出五边形是 $12$ 块，不算顶点数。
- 术语：进表 `math.topology.subdivision` 剖分 subdivision、`math.topology.triangulation` 三角剖分 triangulation（共用 `def-subdivision`；`gauss-bonnet` 要用）、`math.topology.euler-characteristic` 欧拉示性数 Euler characteristic（`def-euler-characteristic`）、`math.topology.connected-sum` 连通和 connected sum（`def-connected-sum`）、`math.topology.genus` 亏格 genus（`def-genus`）、`math.topology.classification-theorem` 曲面分类定理 classification theorem of surfaces（`thm-classification`）。只加锚点：`thm-chi-invariant`、`thm-euler-polyhedron`（欧拉多面体公式，复分析的「欧拉公式」不是它）。
- 8 道题草案：
  - p1 简单：正六边形按 $abcabc$ 粘合，$\chi$ 是多少？它是哪种曲面？答案 $\chi=1$（$V=3$），射影平面（`words.mjs`）。只让填 $\chi$（数值），曲面名放解答。
  - p2 简单：三个环面的连通和，$\chi$ 是多少？答案 $-4$。
  - p3 中等 ★：一个凸多面体只由正五边形和正六边形拼成，每个顶点恰有三个面。五边形一定有几块？答案 $12$（$p+h-\frac{5p+6h}6=2$）。旁白：富勒烯 $\mathrm C_{60}$、网格穹顶都是这样（第 8 节核）。
  - p4 中等 ★：有的六角格棋盘把相对的边接通：正六边形按 $abca^{-1}b^{-1}c^{-1}$ 粘合。下面哪些对：$\chi=0$；可定向；和环面同胚；顶点粘成 $1$ 个点；和克莱因瓶同胚。答案：第 1、2、3 项（$V=2$，`words.mjs`）。
  - p5 难：证明环面的任何三角剖分至少有 $7$ 个顶点（$3F=2E$，$E\le\binom V2$，$\chi=0$ 推出 $E=3V$，于是 $V\ge7$）。旁白：$7$ 个顶点的确做得到（不要求构造）。
  - p6 难：（1）莫比乌斯带（带边）按 `quotient-topology` 的正方形剖分算 $V-E+F$；（2）射影平面 = 莫比乌斯带 + 圆盘（`surfaces` 第 6 题，链上，回指）验证 $\chi$ 对得上；（3）由此说明：闭曲面挖去一个圆盘，$\chi$ 减 $1$。
  - p7 思考 ★（现实）：只用六边形、每个顶点三个面，能不能拼出一个闭曲面？（1）照第 3 题的算法，$\chi$ 只能是多少；（2）所以球不行（足球要五边形），环面行——写出一个环面上的六角格；（3）克莱因瓶呢？
  - p8 思考 ★（历史）：平面（球面）上的地图四种颜色就够，是 1976 年用计算机证的；环面上的地图，7 种颜色总够、有时也必须（希伍德 1890 年给出这类界，第 8 节核）。（1）用 $\chi=0$ 说明：环面上的地图总有一个国家，邻国不超过 $6$ 个（三角剖分的平均度数）；（2）由此用归纳说明 $7$ 种颜色够；（3）为什么同样的论证在球面上只给出 $6$ 种，四色定理难在哪里。
- 常见误区候选：「$V-E+F$ 对一切多面体都是 $2$。」（例 1）；「$\chi$ 相同的闭曲面同胚。」（环面、克莱因瓶）。
- 篇幅风险：中等（`sketch`）。退路：第 5 条并进第 4 条；例 2 删掉，第 6 条末句代替。

### 3.13 `brouwer-fixed-point` 布劳威尔不动点定理

- 这一节要回答的问题（建议）：轻轻搅一杯咖啡，等它静下来。液面上是不是总有一点，恰好回到了搅之前的位置？
- 讲解主线：
  1. 一维先行：$f:[0,1]\to[0,1]$ 连续，$f(x)-x$ 在两端一个 $\ge0$、一个 $\le0$，由介值定理（`connectedness#thm-intermediate-value`）有不动点（`contraction-mapping#def-fixed-point`，链上）。
  2. 定义（`def-induced-homomorphism`）：连续映射 $f:X\to Y$，$f(x_0)=y_0$，$f_*([\gamma])=[f\circ\gamma]$ 是 $\pi_1(X,x_0)\to\pi_1(Y,y_0)$ 的同态，叫诱导同态（induced homomorphism）。定理（`thm-functorial`）：$(g\circ f)_*=g_*\circ f_*$，$(\mathrm{id}_X)_*$ 是恒等映射。证明：良定义（道路同伦复合 $f$ 还是道路同伦）、同态（$f\circ(\gamma\cdot\delta)=(f\circ\gamma)\cdot(f\circ\delta)$）、复合，各一行。
  3. 定义（`def-retraction`）：$A\subseteq X$，连续映射 $r:X\to A$ 在 $A$ 上是恒等映射，叫 $X$ 到 $A$ 的收缩（retraction）。和压缩映射（`contraction-mapping`）、可缩（`homotopy`）都不是一回事，点一句。定理（`thm-no-retraction`）：闭圆盘 $D^2=\{x\in\R^2:|x|\le1\}$ 到圆周 $S^1$ 没有收缩。证明：包含映射 $i:S^1\to D^2$（`product-topology#thm-restriction`），$r\circ i=\mathrm{id}_{S^1}$，取诱导同态：$r_*\circ i_*$ 是 $\pi_1(S^1)\cong\Z$（`circle-fundamental-group#thm-circle-pi1`）上的恒等映射；可 $D^2$ 凸、单连通，$\pi_1(D^2)$ 只有单位元（`fundamental-group#def-simply-connected` 的例子），$i_*$ 把一切送到单位元，矛盾。读法：鼓皮不撕破，就不能全推到鼓圈上、鼓圈上的点又不动。
  4. 定理（`thm-brouwer`，布劳威尔不动点定理，Brouwer fixed-point theorem）：连续映射 $f:D^2\to D^2$ 有不动点。证明：假如没有，从 $f(x)$ 到 $x$ 的射线交圆周于 $r(x)=x+t(x)u$，$u=x-f(x)\ne0$，$t(x)=\frac{-x\cdot u+\sqrt{(x\cdot u)^2+|u|^2(1-|x|^2)}}{|u|^2}\ge0$（点积在 `metric-spaces` 的链上，`math.linear-algebra.dot-product`）；$r$ 连续（`product-topology#thm-arithmetic` 加单变量的 $\sqrt{\ }$）；$|x|=1$ 时 $x\cdot u=1-x\cdot f(x)\ge0$，$t(x)=0$，$r(x)=x$。于是 $r$ 是收缩，和第 3 条矛盾。
  5. 和压缩映射原理比（旁白，回指 `contraction-mapping#thm-contraction-mapping`）：那里给唯一的不动点和求法，要压缩；这里只要连续，只给存在。`contraction-mapping` 第 8 题（3）的橡皮地图（把地图画的整块长方形当空间）正是例 1 的情形，回指那道题（TODO.md:278、plan.md:2922）。
  6. 旁白：$n$ 维的闭球也对（这里不证）；球面上的连续切向量场总有一个零点（毛球定理，这里不证）放第 7 题；经济学的均衡存在性（第 8 节核，写稿时没把握就不写）。
- 例题：例 1 闭正方形 $[-1,1]^2$ 到自己的连续映射有不动点：$h(x)=\frac{\|x\|_\infty}{|x|}x$（$x\ne0$，$h(0)=0$，$\|x\|_\infty=\max\{|x_1|,|x_2|\}$）是 $D^2\to[-1,1]^2$ 的同胚（在 $0$ 处连续：$|h(x)|\le|x|$ 一类的估计；逆映射同理），把 $f$ 换成 $h^{-1}\circ f\circ h$。白话：形状像圆盘的东西都有这个性质。例 2 条件少不了：开圆盘上 $f(x)=\frac12(x+(1,0))$ 没有不动点（唯一的候选 $(1,0)$ 不在开圆盘里）；圆环、圆周上的转动没有不动点。
- 几何图像：SVG，一个闭圆盘，盘内一点 $x$、另一点 $f(x)$，从 $f(x)$ 经过 $x$ 的射线（实线，箭头）交圆周于 $r(x)$（强调色圆点），标「$r(x)$」；圆周上另一点 $y$ 旁边写「$r(y)=y$」。画布宽 600。
- 情境：开头咖啡 ★（写明理想化：把液面看成闭圆盘，搅动前后的位置对应是连续映射，没有分子交换、没有翻起来的浪）；第 3 题登山的僧人 ★；第 6 题网页排名一类的「平稳」向量 ★；第 7 题头发 ★；第 8 题咖啡模型的前提 ★（都归本节）。地图揉皱、橡皮地图只回指 `contraction-mapping` 第 8 题。
- 术语：进表 `math.topology.induced-homomorphism` 诱导同态 induced homomorphism（`def-induced-homomorphism`）、`math.topology.retraction` 收缩 retraction（`def-retraction`；「收缩映射」不当别名——plan.md:2783 定了压缩映射不叫收缩映射，这里也不叫，免得混）、`math.topology.brouwer-fixed-point-theorem` 布劳威尔不动点定理 Brouwer fixed-point theorem（`thm-brouwer`；`contraction-mapping` 第 8 题第 3 级提示已经以节名链过来）。只加锚点：`thm-functorial`、`thm-no-retraction`。同态、同构在链上，只括注。
- 8 道题草案：
  - p1 简单：下面哪些空间到自己的每个连续映射都有不动点：$[0,1]$；$S^1$；闭正方形；$\R^2$；闭圆盘挖去圆心。答案：第 1、3 项。
  - p2 简单：$f$ 是常值映射，处处取 $(0,\frac12)$。在 $x=(0,0)$ 处按讲解的式子算 $r(x)$。答案 $(0,-1)$（`calc.mjs`）。
  - p3 中等 ★：一位僧人早上 6 点从山脚出发，沿山路上山，到山脚的路程（以全程为 $1$）是 $\bigl(\frac t{12}\bigr)^2$（$t$ 是出发后的小时数），傍晚 6 点到山顶；第二天早上 6 点沿原路下山，路程是 $1-\frac t{12}$。两天在同一时刻经过同一地点，是出发后第几小时？保留两位小数。答案 $6(\sqrt5-1)\approx7.42$（约 13:25；`calc.mjs`）。解答末句：一般的上山、下山方式都有这样的时刻，就是讲解第 1 条（中间值的道理）。
  - p4 中等：下面哪些对：有 $D^2$ 到 $S^1$ 的连续满射；有 $D^2$ 到 $S^1$ 的连续映射，在 $S^1$ 上是 $x\mapsto-x$；闭圆盘到自己的连续映射 $f$ 若在圆周上没有不动点，则在圆盘内部有不动点；闭三角形到自己的连续映射有不动点；每个 $D^2\to D^2$ 的连续映射恰有一个不动点。答案：第 1、3、4 项（第 2 项再和 $x\mapsto-x$ 复合就是收缩）。
  - p5 难：$f:D^2\to\R^2$ 连续，在 $S^1$ 上 $f(x)=x$。证明 $f(D^2)\supseteq D^2$（假如漏了一点 $a$，$|a|<1$，从 $a$ 往外的径向投影复合 $f$ 给出收缩）。
  - p6 难 ★：$A$ 是各元素都是正数的 $3\times3$ 矩阵。证明有各分量都 $\ge0$、和为 $1$ 的向量 $v$ 与正数 $\lambda$ 使 $Av=\lambda v$：在三角形 $\{v\ge0,\ v_1+v_2+v_3=1\}$ 上，$v\mapsto\frac{Av}{\text{各分量之和}}$ 连续，三角形与闭圆盘同胚（同例 1 的办法，题里只要求承认）。旁白：网页排名的一种算法、马尔可夫链的平稳分布找的是这样的向量（概率论 `markov-chains` 是大纲，只提前提到；第 8 节）。
  - p7 思考 ★（现实）：「风吹不平头发」：球面上处处不为零的连续切向量场不存在（毛球定理，这里不证）。（1）它和布劳威尔定理哪里像：都是「做不到连续地……」；（2）甜甜圈表面（环面）上的「头发」能不能处处梳平？写出一个处处不为零的切向量场；（3）地球上任何时刻都有风速为零的地方吗（只按理想化的球面说）？
  - p8 思考 ★（现实）：开头的咖啡。（1）讲解用到了搅动的哪几条理想化（液面是闭圆盘、前后位置一一对应且连续）？（2）真实的咖啡里哪一条不成立（分子扩散、湍流、液面翻起）？（3）要是只问「有没有一点离原来的位置不超过 $1$ 毫米」，哪些理想化可以放宽？
- 常见误区候选：「布劳威尔定理说不动点只有一个。」（恒等映射）；「布劳威尔定理对圆环、开圆盘也成立。」（例 2）。
- 篇幅风险：低（估 26–28 分钟，有余量）。`circle-fundamental-group` 用退路时，平面里的绕数挪进来（约 200 字），仍在 30 以内。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义（小节 id 和锚点，逐个打开核过存在）

本领域（拓扑，已写 12 节）：

| 用在 | 引的 | 锚点 |
| --- | --- | --- |
| `product-topology` | 拓扑基、由基生成、判断是不是基、子空间拓扑、子空间的子空间 | `bases-subspaces#def-basis`、`#thm-basis-topology`、`#thm-basis-criterion`、`#def-subspace-topology`、`#thm-subspace-transitive` |
| `product-topology`、`quotient-spaces`、`quotient-topology` | 连续映射、$\varepsilon$-$\delta$、闭集的原像、复合、同胚 | `continuous-maps#def-continuous-map`、`#thm-epsilon-delta`、`#thm-closed-preimage`、`#thm-composition`、`#def-homeomorphism` |
| `product-topology` | 按坐标收敛的不等式 | `metric-convergence#thm-coordinatewise` |
| `heine-borel` | 紧致、子集紧致的说法、闭子集紧致、最值定理 | `compactness#def-compact`、`#thm-compact-subset`、`#thm-closed-compact`、`#thm-extreme-value` |
| `heine-borel` | 度量空间豪斯多夫；开集是每一点的邻域 | `hausdorff#thm-metric-hausdorff`、`#def-hausdorff-space`；`closure-interior#thm-open-neighborhood` |
| `heine-borel`（开头） | 有界数列里的 $e_k$ 不收敛 | `metric-convergence` 例 2（`:110` 起，没有锚点，以节名和例号引） |
| `quotient-topology` | 紧致集的连续像、闭子集；豪斯多夫里紧致集闭（本批） | `compactness#thm-compact-image`、`#thm-closed-compact`；`heine-borel#thm-compact-closed` |
| `path-connectedness` | 分离、连通、既开又闭、落在一边、区间连通、连续像、介值定理；闭包的邻域刻画 | `connectedness#def-separation`、`#def-connected`、`#thm-clopen`、`#thm-connected-one-side`、`#thm-interval-connected`、`#thm-connected-image`、`#thm-intermediate-value`；`closure-interior#thm-closure-neighborhood` |
| `path-connectedness`（旁白） | $\R^n$ 的连通开集折线连通 | `connectedness` 第 6 题（2） |
| `sequential-compactness`、`covering-spaces`、`circle-fundamental-group` | 点列的极限、开球刻画 | `metric-convergence#def-sequence-limit`、`#thm-limit-balls` |
| `brouwer-fixed-point` | 不动点；压缩映射原理（对照）；橡皮地图 | `contraction-mapping#def-fixed-point`、`#thm-contraction-mapping`；第 8 题（3） |
| 本批各节之间 | 见第 3 节各条（锚点名在那里定死，写稿员不改名） | — |

别的领域：

| 用在 | 引的 | 锚点 | 链上？ |
| --- | --- | --- | --- |
| `quotient-spaces` | 等价类、代表元、商集、划分；良定义 | `math.logic-sets.equivalence-relations#def-equivalence-class`、`#def-representative`、`#def-quotient-set`、`#thm-partition`；`math.logic-sets.number-constructions#def-well-defined` | 是（换前置以后） |
| `quotient-spaces`、`quotient-topology` | 例 1、例 2 的两个等价关系；正方形对边粘合的传递性 | `equivalence-relations` 例 1（`:112`）、例 2（`:122`）、第 8 题 | 是 |
| `product-topology`、`quotient-spaces` | 原像保持并、交、补；包含映射 | `math.logic-sets.image-preimage#thm-preimage-operations`；`math.logic-sets.functions#def-constant-inclusion` | 是 |
| `heine-borel` | 闭区间套 | `math.analysis.nested-intervals#thm-nested-intervals` | 是 |
| `sequential-compactness` | 子列、致密性定理 | `math.analysis.subsequences#def-subsequence`、`#thm-bolzano-weierstrass` | 是 |
| `covering-spaces` | 反三角函数连续（初等函数） | `math.calculus.continuity`（定理 3，`:56`，没有锚点，链整节） | 是 |
| `brouwer-fixed-point` | 点积 | `math.linear-algebra.dot-product`（经 `metric-spaces` 在链上） | 是 |
| `fundamental-group`、`circle-fundamental-group`、`brouwer-fixed-point` | 群、单位元、逆元；同态、同构、逆同构；循环群；良定义 | 见下面 4.1.1 | 是 |
| `heine-borel`（旁白） | 多元函数的最值定理 | `math.vector-calculus.extreme-value-theorem`（`multivariable-limits:51`） | 否，规矩 C |
| `quotient-spaces`、`circle-fundamental-group`（旁白） | 圆周群、$\R/\Z\cong S^1$ | `math.abstract-algebra.circle-group`；`isomorphism-theorems#thm-r-mod-z` | 否，规矩 C |
| `fundamental-group`（旁白） | 单连通区域；对数主值 | `math.vector-calculus.simply-connected-region`（`conservative-fields#def-simply-connected`）；`math.complex-analysis.principal-logarithm` | 否，规矩 C |
| `circle-fundamental-group`（旁白） | 复分析的绕数、连续辐角；涡旋场的环量 | `math.complex-analysis.winding-number`、`continuous-argument`；`conservative-fields` 例 2 | 否，规矩 C / 链接 |
| `homotopy` 第 5 题、`surfaces` 第 7 题（题目文字） | 星形区域；有向曲面 | `math.vector-calculus.potentials#def-star-shaped`（没进表，只链接）；`math.vector-calculus.oriented-surface` | 否 |
| `product-topology` 例 1（旁白） | 位形空间 | `physics.analytical-mechanics.configuration-space` | 否，规矩 C |
| `sequential-compactness` 第 5 题 | 一致连续、海涅-康托尔定理 | `math.analysis.uniform-continuity`、`math.analysis.heine-cantor-theorem` | 否，规矩 C |
| `fundamental-group` 第 6 题 | 共轭 | `math.abstract-algebra.conjugate` | 否，规矩 C |

#### 4.1.1 抽象代数的概念：在哪一节起名、锚点、在不在链上

`fundamental-group`、`circle-fundamental-group`、`brouwer-fixed-point` 三节链上的抽象代数正好是 `divisibility`、`groups`、`modular-arithmetic`、`subgroups`、`homomorphisms` 五节（`anc.mjs` 核过）；`covering-spaces` 照第 2.3 节改挂以后，链上一节抽象代数也没有；别的 9 节也都没有。

| 概念 | 起名的节 | 锚点 / 术语 id | 在这三节的链上？ |
| --- | --- | --- | --- |
| 群、单位元、逆元 | `groups` | `#def-group`；`math.abstract-algebra.group`、`identity-element`、`inverse-element` | 是，只括注 |
| 阿贝尔群 | `groups` | `#def-abelian-group` | 是 |
| 子群、平凡子群 | `subgroups` | `#def-subgroup`、`#def-trivial-subgroup` | 是 |
| 循环群、生成元 | `subgroups` | `#def-cyclic-group` | 是 |
| 元素的阶 | `subgroups` | `#def-element-order` | 是 |
| 良定义（抽象代数自己的那条） | `modular-arithmetic` | `#def-well-defined`；`math.abstract-algebra.well-defined` | 是（`fundamental-group` 用这条；`quotient-spaces` 换前置以后用逻辑与集合那条） |
| 同态、核、像 | `homomorphisms` | `#def-homomorphism`、`#thm-hom-basic`、`#def-kernel` | 是 |
| 同构、逆同构、同构保持阶 | `homomorphisms` | `#def-isomorphism`、`#thm-iso-inverse`、`#thm-iso-invariants` | 是 |
| 循环群的分类（$\cong\Z$ 或 $\Z_n$） | `homomorphisms` | `#thm-cyclic-classification` | 是（`circle-fundamental-group` 第 5 条读法用） |
| 共轭、正规子群、商群、自然同态 | `normal-subgroups` | `#def-conjugate`、`#def-normal-subgroup`、`#def-quotient-group`、`#def-natural-homomorphism` | 否，只当旁白、按规矩 C 标 |
| 同态基本定理、圆周群、$\R/\Z\cong S^1$ | `isomorphism-theorems` | `#thm-first-isomorphism`、`#def-circle-group`、`#thm-r-mod-z` | 否，只当旁白 |
| 直积 | （大纲 `direct-products`） | — | 否，`fundamental-group` 第 5 题不起名 |

### 4.2 已写小节里指向这一批的各处

| 文件:行号 | 说了什么 | 哪一节接住、怎样接 |
| --- | --- | --- |
| `content/math/topology/compactness/lesson.md:65` | 豪斯多夫空间里紧致集都是闭集，「这里不证」 | `heine-borel#thm-compact-closed` 证；收尾在这里加链接（第 5 节第 1 条）。 |
| `compactness/lesson.md:76` | 「$\R^n$ 里有界的闭集都紧致……见[海涅-博雷尔定理]」；多变量微积分的最值定理「才算证完」 | `heine-borel` 主线第 4 条、旁白第 6 条；链接文字和标题一致，不改。 |
| `compactness/lesson.md:78` | 度量空间里紧致等价于每个点列都有收敛的子列，「见[列紧性]（sequential compactness）」 | `sequential-compactness` 第 6 条；「列紧」在那里起名。不改。 |
| `compactness/problems.yaml:61`（第 3 题 B） | 两个紧致集的并紧致（中等题） | 本批用不到；要用就当场一行证完，不补进讲解（TODO.md:271）。 |
| `compactness/problems.yaml:108`、`:120`（第 4 题第 3 级提示、参考解答） | $[0,1]$ 紧致见[海涅-博雷尔定理] | 由 `heine-borel` 兑现，不改。 |
| `continuous-maps/problems.yaml:193`（第 7 题第 3 级提示（2）） | 紧致空间到豪斯多夫空间的连续双射是同胚，「以后的定理，这里不证」 | `quotient-topology#thm-compact-hausdorff` 证；收尾加链接（第 5 节第 2 条）。同一题 `:203`（参考解答）的「用环绕数证」说的是链环数（linking number），和本批的绕数无关，不动。 |
| `connectedness/lesson.md:94` | 「任意两点之间有一条连续的路」更强，见[道路连通]（path connectedness） | `path-connectedness`；只是节名，不改。 |
| `connectedness/problems.yaml:135` 起（第 6 题） | $\R^n$ 的连通开集折线连通；局部常值函数 | `path-connectedness` 第 5 条旁白、第 6 题回指，不再问。第 5 题（连通集的并、$\R$ 与 $\R^2$ 不同胚）、第 7 题（确界原理）、第 8 题（单摆等值集）不再问（plan.md:2920）。 |
| `contraction-mapping/problems.yaml:227`（第 8 题第 3 级提示（3））、`:235`（参考解答） | 由以后的[布劳威尔不动点定理]，长方形（连边界）到自己的连续映射有不动点 | `brouwer-fixed-point` 例 1（正方形与圆盘同胚）、第 5 条回指；链接文字和标题一致，不改。 |
| `metric-convergence/problems.yaml:182`（第 6 题参考解答） | 「乘积拓扑在可数个 $\R$ 上的度量化」 | 网页不显示；`product-topology` 不讲无穷积，不回指（plan.md:2920）。 |
| `math/analysis/extreme-value/problems.yaml:137`（第 7 题第 3 级提示）、`:139` | 有界闭集上连续函数取最值，「见[列紧性]和[紧致性]」 | `sequential-compactness` 第 6 条、`heine-borel`；不改。 |
| `math/analysis/subsequences/problems.yaml:141`（第 7 题第 3 级提示）、`:143` | 「每个点列都有收敛的子列」叫作列紧；「平面中成立：先对横坐标、再对纵坐标」 | `sequential-compactness` 第 1、6 条回指；第 3 级提示里的「列紧」是题目文字，可标可不标，不补。 |
| `math/logic-sets/equivalence-relations/problems.yaml:204`（第 8 题第 3 级提示（3））、`:210` | 正方形左右粘是圆柱面、再上下粘是环面，「以后在[商拓扑与粘合]里讲」；参考解答「默比乌斯带」 | `quotient-topology` 第 4、5、6 条和例 1；顶点并成一块回指第 8 题（2）。参考解答不显示，不改。 |
| `math/logic-sets/number-constructions/lesson.md:117` | 图注「把$(a,b)$送到它的等价类」（自然映射没起名） | `quotient-spaces` 起名 `natural-map`，可以回指（plan.md:2489）。 |
| `math/abstract-algebra/isomorphism-theorems/lesson.md:103` | 「拓扑里，把$[0,1]$的两端粘在一起，得到和圆周同胚的空间」 | `quotient-topology` 第 3 条证；收尾加不加链接见第 6 节第 8 条。`:41` 说拓扑写 $S^1=\{(x,y):x^2+y^2=1\}$，本批照写。 |
| `math/vector-calculus/multivariable-limits/lesson.md:51` | 有界闭区域上的最值定理「这里不证」 | `heine-borel` 旁白回指（`compactness:76` 已链过去）。 |
| `math/vector-calculus/surface-integrals/lesson.md:32`、`:75`；`math/differential-geometry/gauss-map/lesson.md:43` | 莫比乌斯带只括注英文 | `quotient-topology` 让 `mobius-strip` 进表，收尾补标（第 5 节第 3 条）。两节的第 7 题（题目文字）可标可不标，不补。 |
| `math/differential-geometry/regular-surfaces/lesson.md:28`、`problems.yaml:211`、`:232`–`:240` | 玻璃克莱因瓶、「克莱因瓶不能嵌入三维空间」 | `surfaces` 让 `klein-bottle` 进表，补标 `:28`（第 5 节第 3 条）；第 7 题回指，不再问。 |
| `math/differential-geometry/principal-curvatures/lesson.md:106`、`:140` | 环面（甜甜圈形的曲面） | `quotient-topology` 让 `torus` 进表，补标（第 5 节第 3 条）；`quotient-topology` 第 5 题回指它的例 2。 |
| `math/differential-geometry/gauss-bonnet/lesson.md`（大纲） | goal「用整体形式把曲率和欧拉示性数联系起来」 | `euler-characteristic` 讲解第 7 条交给它的（第 5 节第 5 条）。 |
| `physics/analytical-mechanics/constraints/lesson.md:70`–`:76`、`action-angle-variables/problems.yaml:115` | 单摆的 $\theta$ 与 $\theta+2\pi$；双摆的位形空间是正方形对边粘起来的环面 | `product-topology` 例 1、`quotient-spaces` 第 8 题、`quotient-topology` 只回指。 |
| `physics/electromagnetism/ampere-law/problems.yaml:133`、`:137` | 「环绕数（linking number）」 | 不是本批的绕数；排除表（4.4），goal 因此改「绕数」（2.2）。 |
| `math/complex-analysis/argument-principle/lesson.md:77`（`#def-winding-number`） | 复分析的绕数（积分算的） | `circle-fundamental-group` 旁白；各讲各的 id。plan.md:1702 说复分析那边「拓扑的『环绕数』只当旁白、链到那一节」，那边写下来没有链过来（grep 过），不用动。 |
| `math/topology/topological-spaces/problems.yaml:246`（第 8 题参考解答） | $\R$ 上既开又闭的只有 $\varnothing$、$\R$（「连通性，以后讲」） | 不归本批（TODO.md:91，下次改 `connectedness` 时定）。 |

查过、和这一批无关的：`math/analysis/integrable-functions/problems.yaml:139`、`logic-sets/uncountable-sets/problems.yaml:146` 的康托尔集（`heine-borel` 第 5 题问的是紧致，不撞）；电磁学 `ampere-law` 的「螺旋楼梯」；物理里大量的「收缩」「环面」（长度收缩、圆环面积）。

### 4.3 记号约定（「我替你定的」，全批照用）

- 道路 $\gamma,\delta,\alpha,\beta$，参数 $s\in[0,1]$；同伦的时间参数 $t$，写 $H(x,t)$、$H(s,t)$（空间变量在前、时间在后）。区间一律写 $[0,1]$，不设 $I$。
- 道路的乘积 $\gamma\cdot\delta$（先走 $\gamma$）；逆道路 $\bar\gamma$（短横 `\bar`；集合的闭包仍是长横 `\overline{A}`，`path-connectedness` 第一次出现时说一句两者不同）；$x$ 处的常值道路 $c_x$；道路类 $[\gamma]$，乘积 $[\gamma][\delta]$；道路同伦 $\simeq_p$，同伦 $\simeq$。
- 基本群 $\pi_1(X,x_0)$，道路连通时写 $\pi_1(X)$；换基点 $\beta_h$；诱导同态 $f_*$。
- 积空间 $X\times Y$，投影 $\mathrm{pr}_1$、$\mathrm{pr}_2$（不用 $p$：$p$ 留给覆叠映射；不用 $\pi$：$\pi_1$ 是基本群）。
- 商空间 $X/{\sim}$（照 `equivalence-relations:75` 加花括号），等价类 $[x]$（和道路类同一个记号，两节不同时出现；`fundamental-group` 里方括号只给道路类），自然映射 $q$（plan.md:2789 留的），诱导的映射 $\bar f$。
- 覆叠映射 $p:E\to B$；标准的 $p:\R\to S^1$，$p(t)=(\cos2\pi t,\sin2\pi t)$（同 `continuous-maps:67`）；提升 $\tilde\gamma$、$\tilde H$；基点 $x_0=(1,0)$。$\omega_n(s)=p(ns)$。
- 绕数 $w(\gamma)$（拓扑这边不写复分析的 $\operatorname{Ind}$，也不写 $\deg$）。
- 闭圆盘 $D^2=\{x\in\R^2:|x|\le1\}$，第一次写出集合；圆周 $S^1$ 照 plan.md:2911 第一次写出集合；球面 $S^2$（同微分几何）；环面 $S^1\times S^1$ 或文字「环面」，不设 $T^2$（$T$ 在拓扑里是拓扑 $\mathcal T$ 的字母，免得混）；射影平面、克莱因瓶、莫比乌斯带用文字，不设字母（$K$ 是紧致集，$M$ 留给连通和里的一般曲面）。
- 多边形表示的字：$aba^{-1}b^{-1}$，从某个顶点起逆时针读；字母右上角 $-1$ 表示箭头和读的方向相反。
- 欧拉示性数 $\chi$，顶点、边、面数 $V$、$E$、$F$（`covering-spaces` 的 $E$ 是覆叠空间，两节不同时出现）。连通和 $M\#N$。
- 勒贝格数 $\delta$；有界集的界 $M$。
- 同胚仍不用 $\cong$（plan.md:2911）；$\cong$ 只给群同构（$\pi_1(S^1)\cong\Z$）。
- 不加新宏（`\Int`、`\Pow`、`\C`、`\dd` 照旧；`\|x\|_\infty` 直接写）。

### 4.4 术语表总表（这一批进表 49 条，35 → 84）与扫补标的排除表

进表（`math.topology.` 后面的部分，定义节，锚点）：

- `product-topology`：`product-topology`、`product-space`（`def-product-topology`）
- `quotient-spaces`：`natural-map`（`def-natural-map`）；`quotient-topology`、`quotient-space`（`def-quotient-topology`）
- `heine-borel`：`bounded-set`（`def-bounded-set`）；`heine-borel-theorem`（`thm-heine-borel`）
- `path-connectedness`：`path`（`def-path`）；`path-connected`（`def-path-connected`）；`pasting-lemma`（`thm-pasting-lemma`）；`path-product`、`reverse-path`（`def-path-product`）
- `homotopy`：`homotopy`（`def-homotopy`）；`convex-set`（`def-convex-set`）；`straight-line-homotopy`（`thm-straight-line`）；`contractible`（`def-contractible`）；`path-homotopy`、`path-class`（`def-path-homotopy`）
- `sequential-compactness`：`sequentially-compact`（`def-sequentially-compact`）；`lebesgue-number-lemma`、`lebesgue-number`（`thm-lebesgue-number`）
- `quotient-topology`：`gluing`（`def-gluing`）；`torus`（`def-torus`）；`mobius-strip`（`def-mobius-strip`）
- `fundamental-group`：`loop`、`base-point`（`def-loop`）；`fundamental-group`（`def-fundamental-group`）；`simply-connected`（`def-simply-connected`）
- `covering-spaces`：`evenly-covered`、`covering-map`、`covering-space`（`def-covering-map`）；`lift`（`def-lift`）；`path-lifting`（`thm-path-lifting`）
- `circle-fundamental-group`：`winding-number`（`def-winding-number`）
- `brouwer-fixed-point`：`induced-homomorphism`（`def-induced-homomorphism`）；`retraction`（`def-retraction`）；`brouwer-fixed-point-theorem`（`thm-brouwer`）
- `surfaces`：`surface`、`closed-surface`（`def-surface`）；`polygonal-presentation`（`def-polygonal-presentation`）；`projective-plane`（`def-projective-plane`）；`klein-bottle`（`def-klein-bottle`）；`orientable`（`def-orientable`）
- `euler-characteristic`：`subdivision`、`triangulation`（`def-subdivision`）；`euler-characteristic`（`def-euler-characteristic`）；`connected-sum`（`def-connected-sum`）；`genus`（`def-genus`）；`classification-theorem`（`thm-classification`）

批次 27 定下的 9 条（plan.md:2783）都在：`bounded-set`、`product-topology`、`product-space`、`quotient-topology`、`quotient-space`、`natural-map`、`gluing`、`torus`、`mobius-strip`。plan.md:2709 的 `universal-property` 不进（不说「泛性质」）。简介都只用定义节链上的概念、照字面没有反例（plan.md:251）；写稿员自己起草，收尾按 4.4 再数一遍实际用法，第二节用到的进表（plan.md:248）。

只加锚点、不进表的：`thm-cube-compact`、`thm-compact-closed`（定理不起名）、`def-sine-curve`（拓扑学家的正弦曲线）、`thm-compact-hausdorff`、`thm-homotopy-lifting`（同伦提升）、`thm-polygon-surface`、`thm-same-direction`、`thm-chi-invariant`、`thm-euler-polyhedron`、`thm-no-retraction`、`thm-functorial`，以及各节其余的 `thm-` 段。叶（sheet）、$n$ 叶覆叠、二重覆叠并在 `def-covering-map` 那一段里，标 `covering-map`。不起名：泛性质、开映射、饱和集、商映射、道路连通分支、局部道路连通、弧、完全有界、同伦等价、形变收缩、甲板变换、聚点、直径（TODO.md:305 列的照旧不起名）。

基础词（别的领域借用不补标）：圆柱面、球面、圆周、投影、多面体、顶点、棱、面（照 plan.md:2785 的单子加上多面体那几个）。

和别的领域同名、各讲各的：

- 「绕数」：复分析 `math.complex-analysis.winding-number`（积分定义）与本领域 `math.topology.winding-number`（提升定义）。各节按链选：复分析的节标复分析的，拓扑的节标拓扑的；互相当旁白时按规矩 C。
- 「单连通」：多变量微积分 `math.vector-calculus.simply-connected-region`「单连通区域」与本领域 `simply-connected`「单连通」。多变量微积分正文里形容词「单连通的」（`potentials:25`、`stokes-theorem:60` 等）是它自己的概念，不补标拓扑的 id。
- 「闭曲面」：多变量微积分 `math.vector-calculus.closed-surface`（包住一块空间的曲面）与本领域 `closed-surface`（紧致连通的曲面），意思不同，别的领域的不补标。
- 「曲面」：本领域 `surface` 只在拓扑里标；多变量微积分、微分几何、变分法里的「曲面」都是嵌在空间里的光滑曲面（正则曲面、参数曲面、极小曲面），不补标（微分几何决定稿第 7 节 `batch-28-differential-geometry.md:559` 说单说的「曲面」留给拓扑起名，`regular-surface` 照旧）。

扫补标的排除表（整词判断）：

- 积空间——内积空间（线性代数 `inner-product-spaces` 等多节）、「乘积空间」以外的「积」；积拓扑——无。
- 道路——日常意思的「道路」（牛顿力学 `friction` 的题目文字、微分几何 `regular-curves` 第 8 题题干的「海岸、道路」）；「路径」「曲线」不按 `path` 标。
- 提升——「提升效率」「提升高度」（单变量微积分 `physical-applications`）。
- 收缩——长度收缩（狭义相对论）、「收缩成一点」的动词说法（复分析 `cauchy-theorem`、多变量微积分 `potentials`、`stokes-theorem`）、肌肉、相空间体积的收缩（分析力学）。
- 叶——傅里叶（数学分析多节）、树叶。
- 有界集——有界数列、有界函数、有界闭区域、有界闭集里的「有界」作别的领域的词时（数学分析、常微分方程 `_domain.yaml` 的简介等）。
- 环面——不变环面（分析力学 `physics.analytical-mechanics.invariant-torus`，整词）、圆环面积（物理里求面积的「圆环面」）；单变量微积分 `volumes:70` 是标题，不标。
- 凸集——凸函数、凸透镜、凸面镜。
- 同伦、基本群、覆叠、粘合、射影平面、克莱因瓶、欧拉示性数、亏格、三角剖分、连通和——全站别处没有，补标前再 grep 一遍。
- 海涅-博雷尔定理——数学分析的海涅定理（`math.analysis.heine-theorem`）、海涅-康托尔定理。
- 绕数——「环绕数」（电磁学 `ampere-law` 第 7 题，linking number）、复分析自己的「绕数」。
- 欧拉示性数——欧拉公式、欧拉法、欧拉方程、欧拉角、欧拉定理、欧拉函数。
- 诱导同态——电磁学的「诱导」（感应）不是这个词；抽象代数的「自然同态」不是「自然映射」。
- 列紧——「致密性定理」不当别名（plan.md:2693）。

---

## 5. 收尾要动的已写小节

1. `content/math/topology/compactness/lesson.md:65`：「在豪斯多夫空间……紧致集都是闭集，……这里不证。」把「这里不证」换成指向 `heine-borel#thm-compact-closed` 的链接（例如「证明见[海涅-博雷尔定理](lesson:math.topology.heine-borel#thm-compact-closed)」）。`compactness` 定稿 1547 字、离 30 分钟上限只余 13 字（plan.md:2892）；改完重数，多出的字从同一句里压掉，`minutes` 不能超过 30。`status` 退回 `written`，随这一批复核。用 Edit 改（plan.md:282）。
2. `content/math/topology/continuous-maps/problems.yaml:193`（第 7 题第 3 级提示（2））：「这要用一条以后的定理……这里不证」改成链到 `quotient-topology#thm-compact-hausdorff`；`:203` 参考解答不改（不显示）。`continuous-maps` 退回 `written`，随这一批复核（题目文字不算 `minutes`）。
3. 跨领域补标（批次 11 的规矩，`status` 不动；写代码的会话每批顺带扫，下面是这次已知要补的）：
   - 莫比乌斯带 → `math.topology.mobius-strip`：多变量微积分 `surface-integrals:32`（讲解「有向曲面」一块）、`:75`（常见误区一块），微分几何 `gauss-map:43`（讲解「高斯映射」一块）；英文原来都括注了（`:75` 没括注的话，误区块是另一块、全节第一次在 `:32`，照规矩只标、不补括注）。两节的第 7 题题目文字可标可不标，不补（plan.md:2989、TODO.md:276）。
   - 克莱因瓶 → `math.topology.klein-bottle`：微分几何 `regular-surfaces:28`。
   - 环面 → `math.topology.torus`：微分几何 `principal-curvatures:106`（几何图像一块，图片替代文字不标）、`:140`（例 2）。分析力学 `hamiltonian-chaos:37` 的「环面」说的是不变环面，不标；`constraints:74` 是替代文字，不标；`action-angle-variables`、`theorema-egregium`、`parametric-surfaces` 的是题目文字，不补。
   - 其余新词按 4.4 的排除表扫全站，结果写进汇报。
4. 同领域补标：本领域已写 12 节里第一次出现、意思相同的新词——预计 `connectedness:94` 的「道路连通」只是链接文字（节名），不算；`continuous-maps` 第 7 题题目文字里的「紧致」「豪斯多夫空间」照旧只括注；`contraction-mapping` 第 8 题第 3 级提示的「布劳威尔不动点定理」是链接文字（节名）后面跟括注，题目文字可标可不标。收尾用脚本扫一遍、逐处看。
5. 交给下游（写进 plan.md 的批次 29 记录，写代码的会话做）：
   - 微分几何 `gauss-bonnet`：引 `euler-characteristic` 的 `def-subdivision`（三角剖分）、`def-euler-characteristic`、`thm-chi-invariant`（这里只给了证明思路，`gauss-bonnet` 的整体公式反过来也说明 $\chi$ 和剖分无关）、`def-genus`（$\chi=2-2g$），球面 $\chi=2$、环面 $0$；「三角剖分」要求「任两个三角形至多共一条边或一个顶点」，那边用曲面上的测地三角形时说清是不是同一种。可定向（`orientable`）的拓扑定义和那边「有向曲面」的关系，在 `surfaces` 第 7 题；那边要当已知用就当场说一句。
   - 群表示论 `so3-su2`：「二重覆盖」按规矩 C 标 `math.topology.covering-map`（整词「二重覆叠」），说法照 `covering-spaces` 第 3 条；不挂 `covering-spaces`。
   - 概率论 `markov-chains`、`stationary-distributions`：`brouwer-fixed-point` 第 6 题提前提到平稳分布，写那几节时可以回指（不改那边的前置）。
   - 以后要讲高维球面、高维布劳威尔、毛球定理的节：本批都注明「这里不证」。
6. 不用动的（核过）：上表 4.2 里注明「不改」的各处；链接文字和目标标题都一致（「海涅-博雷尔定理」「列紧性」「道路连通」「布劳威尔不动点定理」「商拓扑与粘合」）。

---

## 6. 要用户定的事

撤不回的排前面（只有第 1 条的乙、丙涉及新 id）。

**第 1 条　证明重的四节要不要拆（新 id 撤不回）**

- 甲（推荐）：不拆。道路同伦、换参数放 `homotopy`，同伦提升放 `circle-fundamental-group`，诱导同态放 `brouwer-fixed-point`；`fundamental-group`、`circle-fundamental-group` 估 28–30 分钟，各有两三步退路（第 3.8、3.11 节），`circle-fundamental-group` 还能把「平面里的绕数」挪给有余量的 `brouwer-fixed-point`。理由：不动 id、不用迁移、星图不多一层；Munkres 第 51–55 节也是这样分。
- 乙：从 `fundamental-group` 前面拆出新节 `path-products`「道路的乘法」（道路同伦、换参数、乘积的良定义、结合律与逆，挂 `homotopy`），`fundamental-group` 只留基本群、换基点、单连通。两节都宽松（约 22、24 分钟），可多一个 id，后面三节各晚一层。
- 丙：从 `circle-fundamental-group` 拆出 `homotopy-lifting`「同伦提升」。同样多一个 id、晚一层。
- 撤回：甲随时能改成乙、丙（写稿员压不下来时再报）；乙、丙一写成就撤不回。

**第 2 条　两条没有落点的定理放哪里（能撤）**

- 甲（推荐）：「豪斯多夫空间里紧致集是闭集」放 `heine-borel`（加前置 `hausdorff`），「紧致空间到豪斯多夫空间的连续双射是同胚」放 `quotient-topology`（加前置 `heine-borel`）。理由：各放在第一次要用它的节；`heine-borel` 本来就要证「紧致推出闭」，`quotient-topology` 证粘出来的圆周、圆柱面、环面都靠后一条。代价：`quotient-topology`、`surfaces`、`euler-characteristic` 各晚一层（`gauss-bonnet` 不变）。
- 乙：两条都放 `heine-borel`。`quotient-topology` 照样要挂 `heine-borel`（层级同甲），`heine-borel` 估 31–33 分钟，得拆。
- 丙：两条都放 `quotient-topology`（加前置 `compactness`、`hausdorff`，层级同甲）。`heine-borel` 的「$\R^n$ 的紧致集是闭集」就只能用度量空间的说法另证一遍，`quotient-topology` 估 32 分钟以上。
- 撤回：能撤，都是大纲的前置和收尾的两处链接。

**第 3 条　`covering-spaces` 改挂 `path-connectedness`（能撤）**

- 甲（推荐）：`covering-spaces` 的 `fundamental-group` 换成 `path-connectedness`，`circle-fundamental-group` 加挂 `fundamental-group`。理由：`covering-spaces` 照安排一处也不用基本群；改了能和 `fundamental-group` 同一波写，后面三节各早一层。
- 乙：照旧挂 `fundamental-group`。`covering-spaces` 可以顺带讲 $p_*$ 单射一类的结论（得再加同伦提升，篇幅不够）；本批多一波（6 波）。
- 撤回：能撤。

**第 4 条　`quotient-spaces` 的「良定义」（能撤）**

- 甲（推荐）：前置 `math.logic-sets.equivalence-relations` 换成 `math.logic-sets.number-constructions`（层级不变，等价类、商集照样在链上），直接用逻辑与集合起名的良定义，只括注。理由：TODO.md:275 列的两种办法里不多造一条同义的术语；抽象代数是因为加前置要推后三层才自己起名，这里没有这个代价。
- 乙：本节自己起名、进表 `math.topology.well-defined`，旁白链逻辑与集合那条。全站就有三条「良定义」。
- 丙：不用这个词，写「不随代表而变」。照样成立，可读者在逻辑与集合、抽象代数都学过这个词，避开反而别扭。
- 撤回：能撤。

**第 5 条　Möbius strip 的中文名（能撤，已写的要补标）**

- 甲（推荐）：「莫比乌斯带」，别名「默比乌斯带」；`quotient-topology` 的 goal 跟着改。理由：已写的 5 处（多变量微积分、微分几何的讲解和题目）和多变量微积分术语表「有向曲面」的简介都写「莫比乌斯带」，补标时汉字不用动；复分析「莫比乌斯变换」也以这个写法为主名。
- 乙：照 plan.md:2783 原定的「默比乌斯带」（审定名词的写法），别名「莫比乌斯带」；goal 不改，已写的 5 处照别名标。
- 撤回：能撤（只是术语表条目的 `zh` 和一句 goal）。

**第 6 条　`surfaces` 的证明深度（能撤）**

- 甲（推荐）：文件头加 `proofPolicy: sketch`。「多边形粘出来是闭曲面」在顶点处、「每对边都反向就可定向」都只给证明思路；能写全的（有一对同向边就含莫比乌斯带）照样写全。理由：完整证明要用到这一层还没有的工具；`euler-characteristic` 也是 `sketch`。
- 乙：照领域的 `full`。那两条得写完整证明，估 34–38 分钟，要拆成两节（新 id）。
- 撤回：能撤（文件头一个字段）。

**第 7 条　`circle-fundamental-group` 的「环绕数」和绕数的术语（能撤）**

- 甲（推荐）：goal 改「绕数」；本领域进表 `math.topology.winding-number`「绕数」（提升定义），和复分析那条各讲各的。理由：「环绕数」在电磁学已经指链环数，plan.md:1747 要求分开；拓扑的定义（连续的环路、提升）比复分析的积分定义宽，是这一节的主线，不能只借规矩 C 的旁白标记。
- 乙：goal 不改，本节标复分析的 `math.complex-analysis.winding-number`。可复分析不在本节链上，主线概念用链外的 id 不合规矩 C。
- 撤回：能撤。

**第 8 条　抽象代数 `isomorphism-theorems:103` 加不加链接（能撤）**

- 甲（推荐）：收尾在那句旁白后面加「见[商拓扑与粘合](lesson:math.topology.quotient-topology)」，`isomorphism-theorems` 退回 `written` 随这一批复核（那一节 25 分钟，余量够）。理由：线索说那句「等拓扑兑现」，兑现了就指过去。
- 乙：不动。旁白照旧成立，少退回一节。
- 撤回：能撤。

---

## 7. 和线索的对照

| 线索 | 结果 |
| --- | --- |
| 这一批写拓扑剩下的 13 节，写完这个领域（任务、TODO.md:189–190） | 一致（第 1 节）。 |
| `product-topology`、`quotient-spaces`、`quotient-topology` 是原定的拓扑第二批，进 8 条术语（`bounded-set` 归 `heine-borel`）（TODO.md:189，plan.md:2783） | 一致；9 条 id 照旧（4.4）。原决定稿丢了，讲什么、退路是重做的（第 8 节）。 |
| `quotient-topology` 串着拆出 `quotient-spaces`，自然映射在 `quotient-spaces` 起名，「商映射」不当别名（plan.md:2563、2783、2489） | 一致（3.2）。 |
| `heine-borel` 起名有界集、不挂回 `nested-intervals`（plan.md:2709，TODO.md:191） | 一致：有界集在 3.3 起名；`nested-intervals` 在链上（经 `compactness`→`extreme-value`），不加。另加 `hausdorff`（第 2 条甲）。 |
| `sequential-compactness` 挂 `metric-convergence`，要有界集就改挂 `heine-borel`、去掉 `compactness`（plan.md:2709） | 改了一半：挂 `heine-borel`、去掉 `compactness`；`metric-convergence` 经 `hausdorff`→`heine-borel` 已在链上，单加会报多余，不加（2.3）。 |
| `path-connectedness` 挂 `closure-interior`（plan.md:2709） | 一致。 |
| `surfaces` 挂 `hausdorff`、`heine-borel`、去掉 `compactness`（plan.md:2709） | 改了：只挂 `quotient-topology`，去掉 `compactness`；`hausdorff`、`heine-borel` 经 `quotient-topology` 在链上（单加多余）。效果一样（2.3）。 |
| 「紧致集在豪斯多夫空间里是闭集」「紧致空间到豪斯多夫空间的连续双射是同胚」找一节，在 `compactness:59`（今 `:65`）、`continuous-maps` 第 7 题提示加链接（plan.md:2709、2921，TODO.md:316） | 一致：分别放 `heine-borel`、`quotient-topology`（第 6 节第 2 条）；第 5 节第 1、2 条。 |
| `quotient-topology` 说「由泛性质」就进表 `universal-property`（plan.md:2709，TODO.md:191） | 不说「泛性质」，不进表（3.2，「我替你定的」）。 |
| `heine-borel`：「有限个紧致集的并紧致」要用就当场一行证完；「有界闭推出紧致」在 `compactness:68`（今 `:76`）只是旁白（plan.md:2919，TODO.md:271） | 一致：本批用不到前者；后者由主线第 4 条兑现。 |
| `sequential-compactness`：`compactness:70`（今 `:78`）的旁白，「列紧」在这里起名、回指（plan.md:2919，TODO.md:272） | 一致（3.7）。 |
| `path-connectedness`：回指 `connectedness` 第 6–8 题、别再问；`closure-interior#thm-open-neighborhood` 可以按名字引（plan.md:2920，TODO.md:273） | 一致；`thm-open-neighborhood` 实际用在 `heine-borel`（第 3 条），`path-connectedness` 用的是 `#thm-closure-neighborhood`。 |
| `product-topology`：按名字引 `#thm-subspace-transitive`；包含映射的连续留给它；`metric-convergence` 第 6 题参考解答提到乘积拓扑（plan.md:2920、2569，TODO.md:274） | 一致（3.1 第 6、7 条）；无穷积不讲。 |
| `hausdorff`：积空间的豪斯多夫性留给 `product-topology` 的题（plan.md:2576） | 一致（3.1 第 5 题）。 |
| 「连续映射限制到子空间仍连续」后面的节要用就当场证（plan.md:2921，TODO.md:277） | 一致：`product-topology#thm-restriction` 证，后面引它。 |
| `quotient-spaces`：良定义的两种办法起草时定（TODO.md:275） | 列为第 6 节第 4 条（推荐换前置）。 |
| `quotient-topology` 让莫比乌斯带进表后补标 `surface-integrals:32`、`:75`，连同微分几何的（plan.md:2922、2989，TODO.md:276） | 一致（第 5 节第 3 条，加了 `gauss-map:43`）。中文名见第 6 节第 5 条。 |
| `brouwer-fixed-point` 回指 `contraction-mapping` 第 8 题（3）的橡皮地图（plan.md:2922，TODO.md:278） | 一致（3.13 第 5 条、例 1）。 |
| `fundamental-group` 起 4 节等抽象代数，前置由 `groups` 换成 `homomorphisms`，批次 28 已审（plan.md:2932、2994，TODO.md:24） | 一致：`homomorphisms` 已 `reviewed`；`fundamental-group` 前置不再改。 |
| `isomorphism-theorems#thm-r-mod-z` 可以按名字引（plan.md:2994） | 只能当旁白：它不在 `circle-fundamental-group` 的链上（4.1.1）。按名字链过去、规矩 C 标「圆周群」。 |
| `isomorphism-theorems` 的旁白「$[0,1]$ 两端粘起来和圆周同胚」等拓扑兑现（plan.md:2994） | 一致：`quotient-topology` 第 3 条证；加不加链接见第 6 节第 8 条。 |
| 抽象代数的群、子群、同态、同构、商群、循环群在哪一节起名、锚点；链上有哪些（任务） | 4.1.1。 |
| 微分几何 `gauss-bonnet` 卡在 `euler-characteristic`（plan.md:2934、2135） | `euler-characteristic` 交给它的写在 3.12 第 7 条、第 5 节第 5 条。 |
| 「曲面」起名时和微分几何的正则曲面分开（TODO.md:279） | 一致（3.10、4.4）。 |
| 群表示论 `so3-su2` 的「二重覆盖」用这一批的「覆叠」（plan.md:2710，TODO.md:280） | 一致（3.9 第 3 条、第 5 节第 5 条）。 |
| 拓扑用「环绕数」指 winding number 时和电磁学分开（plan.md:1747，TODO.md:270） | goal 改成「绕数」（2.2、第 6 节第 7 条）。 |
| 复分析 `argument-principle` 不挂 `circle-fundamental-group`，拓扑的「环绕数」只当旁白链到那一节（plan.md:1702、1792） | 那边没有链过来（grep 过），本批不用改那边；本批旁白链复分析。 |
| `covering-spaces` 经 `continuous-maps` 接上 `composition-inverse`、`quotient-topology` 经它接上 `injective-surjective`（plan.md:2095、2116） | 仍成立（链上）。 |
| 拓扑只加锚点、没进表的词（闭球、内部、稠密、直径、聚点、连通分支等），第二节用到时进表（TODO.md:305，plan.md:2784） | 本批都不用：「直径」改说对角线长、任意两点的距离；「聚点」改说子列的极限；道路连通分支不起名（4.4）。 |
| 记号：$S^1$ 第一次写出集合，同胚不用 $\cong$，$q$ 留给自然映射，压缩常数 $\alpha$（plan.md:2789、2911） | 一致（4.3）。 |
| 拓扑 `connectedness:64` 的「$\R$ 上既开又闭的只有 $\varnothing$、$\R$」旁白（TODO.md:91） | 不归本批，不动。 |
| 批次 28 的做法：发写稿任务前逐题列已写小节的情境、同一波分情境（plan.md:2959、2967、2975） | 3.0 已分好；4.2 列了链上和相关领域已用的情境。 |

不一致、要用户留意的：没有和线索直接冲突的。「线索没说、我补的」有：`covering-spaces` 改挂（第 6 节第 3 条）、`circle-fundamental-group` 加挂 `fundamental-group`、`quotient-topology` 加挂 `heine-borel`、`surfaces` 改 `sketch`、莫比乌斯带的写法、`isomorphism-theorems:103` 的链接。

---

## 8. 没查到、拿不准的地方

- 原来的拓扑决定稿（第二批 3 节）、批次 28 的范围稿都不在这台机器上（TODO.md:23 的备份目录是另一台电脑的路径）。3.1、3.2、3.6 是按 plan.md 的残留（2563、2569、2576、2709、2783、2789）重做的，原稿每节怎样安排、题目怎样出，没法核。
- 各节分钟是照批次 27 拓扑 12 节的读速估的；`path-connectedness`、`quotient-topology`、`fundamental-group`、`circle-fundamental-group` 估到 30，写稿时最容易超。
- 史实：
  - 有把握、可以写的：庞加莱 1895 年的《位置分析》（Analysis Situs）引入基本群；高斯 1799 年的博士论文给出代数基本定理的一个证明（只说「给出过一个证明」，不评论严不严格）；四色定理 1976 年由阿佩尔、哈肯借助计算机证明；$\mathrm C_{60}$ 在 1985 年发现，1996 年诺贝尔化学奖（只在第 3 题旁白里用，没把握就删）。
  - 拿不准、写稿时要核或改稳妥说法的：海涅、博雷尔、勒贝格各自对海涅-博雷尔定理的贡献和年份（正文不写史实）；希伍德 1890 年给出曲面地图着色的界、环面 7 色（只说「19 世纪末」）；欧拉多面体公式的年份（1750 年代的信件）、笛卡儿更早的等价结论、有洞多面体的反例最早谁指出（都不写）；莫比乌斯、利斯廷各自发现莫比乌斯带的年份（不写）；克莱因瓶的提出年份（不写）；布劳威尔证明不动点定理的年份（1910 年前后，不写具体年份）；纳什用不动点定理证明均衡存在（第 3.13 节第 6 条，拿不准就不写）；拉多证明曲面可以三角剖分的年份（不写）；致密性定理的波尔查诺、魏尔斯特拉斯年份（不写）。
- 现实说法：
  - 老式电子游戏屏幕上下、左右都接通（例如雅达利 1979 年的《爆破彗星》），印象如此，正文只说「有的老式电子游戏」，不点名。
  - 射电望远镜、雷达的方位轴有转动限位（「电缆缠绕」），常见的限位范围（如 $\pm270^\circ$）拿不准，不写数；滑环可以让天线连续转，有把握。
  - 鞍形气压场是天气图上的说法，风向近似 $(x,-y)$ 是理想化模型，写明理想化。
  - 网页排名的一种算法找的是正矩阵（马尔可夫链）的平稳向量，佩龙-弗罗贝尼乌斯定理；不写人名、公司名。
  - 「有人设想宇宙在大尺度上像三维环面」：确有这类模型和观测上的检验，正文只写「有人设想」，不写观测结论。
  - 咖啡、登山的僧人都是常见的数学谜题式说法，写明理想化；僧人谜题的出处不写。
- 数学上要写稿员再核的：
  - `sequential-compactness` 第 3 题的勒贝格数 $\frac{\sqrt6-\sqrt2}2$：数值脚本在 0.1° 的网格上得 $0.5193$，和解析值差 $0.0017$，是网格误差（解析推导在 3.7）；写稿时用更细的网格或直接按圆心角再核一遍。
  - `sequential-compactness` 第 4 题 $\R$ 没有勒贝格数的开覆盖 $\{x:k-1<x^2<k+1\}$：$k=0$ 时是 $\{x^2<1\}$，要把它写进题解；$x$ 大时 $B(x,\delta)$ 里 $x^2$ 的变化约 $4x\delta$，超过 $2$ 就不在任何一个里。
  - `quotient-topology` 例 2、第 5 题的嵌入式子单射的验证，写稿时逐步写出来再核。
  - `surfaces` 第 3 题要用「每对边都反向就可定向」，讲解只给证明思路；选 `full`（第 6 节第 6 条乙）时这道题要换。
- `progress/` 照要求没查；这一批不改已有 id，即使有记录也不用迁移脚本。
- 字母分布：本批 25 道选择题（草案里每节 1–3 道）的正确选项是草案的位置，写稿后由写代码的会话合起来数（plan.md:367）。

