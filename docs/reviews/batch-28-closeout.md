# 批次 28 收尾改动的复核报告

审内容 agent · 2026-12-13。和做收尾改动的写稿会话是两个独立会话，没有看它的会话记录，它的汇报只当待核的清单。工作树 `.worktrees/b28-closeout`，改动都没提交，`git diff` 就是这次收尾的全部改动（24 个内容文件，`git diff --stat`：86 行加、53 行删）。开审时把整份 diff 存进 scratchpad 的 `review-b28-closeout/closeout.diff` 当快照。

读过的规矩：plan.md「术语规范」（:244–:251）、「句子和情境」、「题目与判题」的四档定义和「情境和精度」、「每批的流程」第 3、4、6 条、批次 28 一项和它的「写下来以后」；决定稿 `batch-28-differential-geometry.md` 开头的勘误和第 5 节、`batch-28-abstract-algebra.md` 开头的勘误和第 4.4、5 节。

## 结论

**重要 0 条，小问题 4 条。13 节都通过，`status` 都改回了 `reviewed`。**

小问题：

1. `content/math/calculus/hyperbolic-functions/problems.yaml:159`（第 8 题第 3 级提示（2））：链接带的锚点 `#def-curvature` 落在曲率的定义卡片上，可这句话要支撑的「悬链线越往两边越陡，曲率反而越小」是 `curvature` 例 1（和那一节的误区 1）算出来的，例题没有锚点。读者点过去看到的是定义，还得往下翻到例 1。建议照决定稿 5.3 的原样链整节，写成「见[曲线的曲率](lesson:math.differential-geometry.curvature)例 1」。另外新加的那句 47 字（照「字数规则」数），超过 40 字；可以在冒号处断开：「这里说的是斜率变化得快，不是弯曲得厉害。悬链线越往两边越陡，曲率（curvature）反而越小，见……例 1。」这一段原有的第一句 88 字，是旧稿（批次 18）的句子加上决定稿给的原话，不回头改。
2. `content/math/abstract-algebra/cyclic-groups/problems.yaml:11`（新第 1 题第 1 级提示）第一句 42 字，`:19`（解答）第二句有 6 个行内公式。这一节题目文字原来 237 句里超 40 字的 0 句、超 3 个公式的 0 句，这两句都是新题带进来的（占比 0.4%，没过 5% 的尺子）。建议：提示 1 在「此外没有别的子群」前断句；解答第二句拆成「${288=2^5\times3^2}$。偶数正因数是$2^a3^b$，${1\le a\le5}$，${0\le b\le2}$。共${5\times3=15}$个，填$15$。」
3. `content/math/differential-geometry/_domain.yaml:131`（「恒向线」的简介）：「航向不变地航行」对，比原来的「照罗盘」好（罗盘有磁偏角）。可 `geodesics:152` 的误区特意写的是「按真北量的航向不变」，简介不说从哪儿量，照字面也能读成按磁北量。建议改成「按真北量的航向不变……」（多 5 个字，现在 59 字，会超 60 字，要同时删几个字，例如把「航向不变地航行，走的就是它，」改成「按真北量的航向不变地航行就走它，」之类；也可以不改，「航向」在航海里默认按真北）。连带：`first-fundamental-form:16`、`:73` 的正文仍说「照罗盘（上一个斜的方向）开船」，不在这次收尾的范围、那一节也没退回，只记下来，由写代码的会话定改不改。
4. `content/math/logic-sets/number-constructions/lesson.md:119`：补「剩余类」的标记照 plan.md:250（词写出来、标记、链接放括注里）做得对，汉字多了 9 个（1235→1244，上限 1248，`minutes` 24 不变）。只是这一句原来就有 67 字，现在 76 字。这一节是批次 26 写的，句长的尺子不回头管，记一笔，不要求改。

下面逐项写核对的结果。

## 一、点名的改动逐项核

### 1. 变分法 `holonomic-constraints`：「测地线」进表、5 处补标

- `_domain.yaml` 新条目：id、zh、en、`definedIn`、`anchor` 都和决定稿 5.1 一致，锚点 `def-geodesic` 在 `:46`，紧跟的就是起名的那一段。简介一字不差照决定稿的草稿（46 字，60 字以内）。
- 简介照字面核：`:47` 的定义是 $\mathbf r''=\lambda\nabla G$，$\nabla G$ 是法向，所以「加速度处处沿曲面法向」就是定义（$\lambda=0$ 时 $\mathbf r''=\mathbf 0$，零向量算沿法向，不是反例）；「两点间最短的光滑曲线都是它，反过来不一定」和 `:49`、`:78` 一致。没有用链外的概念（光滑曲线在链上的向量微积分）。单独读得懂。
- 5 处补标的位置和决定稿一致：`:47`（定义段被起名的词，英文括注在这里，是全节正文第一次出现；`:38` 是三级标题，不算）、`:55`（几何图像块）、`:63`（例 1 块，「测地线方程」里的「测地线」意思就是这个术语，照复合词标对）、`:69`（例 2 块，`:67` 是标题）、`:78`（误区块）。每处都是那一块第一次出现，后面的不再标；id 都是变分法的，没有混用微分几何的。`:49` 末尾链到微分几何 `geodesics` 的「[测地线]」是只当节名的链接，不算。
- 页面上点了几何图像块的标记，浮窗显示简介和「在《约束在曲面上的变分问题》中定义」。

### 2. 牛顿力学 `earth-rotation`：「傅科摆」进表、3 处补标；`covariant-derivative` 按规矩 C 标

- 新条目的 id、`definedIn`、锚点 `def-foucault-pendulum`（`:42`）都对。
- 简介没照决定稿的草稿，写成 $\omega|\sin\lambda|$、交代 $\omega$ 是地球自转的角速度：理由站得住。`earth-rotation:33` 约定南半球 $\lambda<0$，`:46` 的定理本身就写 $\omega|\sin\lambda|$，草稿的 $\omega\sin\lambda$ 在南半球照字面是负的。照字面核三处：
  - 南半球：$\lambda<0$，$\omega|\sin\lambda|>0$，转得一样快，只是方向相反（逆时针），简介只说快慢、没说方向，不错。
  - 赤道：$\sin0=0$，不转，和定理一致。
  - 两极：$|\sin(\pm90^\circ)|=1$，相对地面一天（恒星日）转一圈，和 `:50` 一致。
  - 「相对地面」写了，「$\omega$ 是地球自转的角速度」写了，在微分几何里弹出时也读得懂（页面上核过，见第四节）。55 字。
- 补标 `:43`（定义段，英文括注原有）、`:74`（例 2 块）、`:84`（误区块），每块第一次出现；`:48` 和 `:43` 同一块，没标，对。
- `covariant-derivative:87`：`earth-rotation` 不在这一节的链上（链是 `christoffel-symbols` 往上的微分几何、线性代数、多变量微积分），按规矩 C 标牛顿力学的 id，对；这一句只当旁白（「有关，见第 7 题」），没拿它推理；英文括注原有。第 7 题题干 `:225` 也标了（题目文字可标可不标），一处标记，没有和链接叠在一个词上。
- `covariant-derivative` 第 8 题参考解答拆成三段：只是按（1）（2）（3）分段，文字一字没动，对（原来一段 5 句，是第五波复核留下的小问题）。

### 3. 单变量微积分 `hyperbolic-functions` 第 8 题第 3 级提示（2）

- 前一句的改法和决定稿 5.3 一字不差；后一句照决定稿，加了「曲率（curvature）」的括注、链接带了锚点。
- 物理和数学都对：链条单位水平距离上的重量正比于 $\sqrt{1+y'^2}$，水平张力不变，所以 $T_0y''=\lambda g\sqrt{1+y'^2}$，越陡 $y''$ 越大；$y=\cosh x$ 时 $y''=\cosh x$ 在 $x>0$ 递增，曲率 $\frac{y''}{(1+y'^2)^{3/2}}=\frac1{\cosh^2x}$ 递减。「斜率涨得越快（$y''$ 越大）」「曲率反而越小」都成立，和 `curvature` 例 1、误区 1 一致。
- 括注：「曲率」在这一节（讲解和 8 道题）只在这里出现，英文括注在全节第一次出现处，对。它是微分几何的术语、不在这一节的链上，但写在题目文字里，可标可不标，不标不算问题。
- 链接的锚点见小问题 1。页面上 768 像素宽展开 3 级提示，没有溢出。

### 4. 逻辑与集合 `rational-construction` 第 8 题第 3 级提示（4）

- 只把链接换成 `[整环与域](lesson:math.abstract-algebra.integral-domains)`，其余原话不动，和决定稿 4.5 节第 1 条一致；链接文字就是那一节的标题。`integral-domains` 现在是大纲，链过去显示「待写」，这是决定稿定的。`:260` 的参考解答没动，对。

### 5. 「消去律」进抽象代数的表；`groups` 标 2 处，`subgroups`、`cosets-lagrange`、`homomorphisms` 各 1 处链接改成标记

- 新条目：id `math.abstract-algebra.cancellation-law`，和逻辑与集合的 `math.logic-sets.cancellation-law` 分开了（plan.md「写下来以后」那一条要求的）；`definedIn` `groups`、锚点 `thm-cancellation`（`groups:80`），对；放在 `groups` 那几条后面。
- 简介照字面核：左右两条都写了（$ab=ac\Rightarrow b=c$，$ba=ca\Rightarrow b=c$），条件「$G$ 是群」写了，和 `groups:81` 的定理一字不差；白话「同一边乘的同一个元素可以约掉」对（在非交换群里 $ab=ca$ 推不出 $b=c$，简介说的是「同一边」，没有这个反例）。
- `groups:81`：标在定理名的标签里（「**定理（消去律，cancellation law）**」），照「定理名写在括号里」那条，对；这是「基本性质」块第一次出现，也是全节第一次，英文在这里。`groups:146`：「二面体群与群表」块第一次出现，对。
- 另三节去掉链接、只留标记：照规范行。
  - 理由：标记的浮窗里就有「在《群的定义》中定义」，链到 `groups#thm-cancellation`，和原来的链接是同一个地方（页面上在 `homomorphisms` 核过）；`groups` 在这三节的链上，同领域的术语照常标记，不涉及规矩 C。
  - plan.md「术语只出现在链接文字里、这一块又要标时，在链接前面把这个词写出来再标」说的是链接文字不是这个词、或者链接要保留的情形，没要求两样都留；同领域别处引前面节的有名定理也有只标不链的（如 `cyclic-groups:57` 的贝祖定理）。标记和链接没有叠在一个词上。
  - 三处各是那一节全节（讲解和题目文字）里「消去律」唯一的出现，英文括注留在这里，对。
- `homomorphisms` 的篇幅：讲解加例题重数是 1559 个汉字（「消去律」三个字原来在链接文字里，也数），上限 1560，没变，`minutes` 30 对。
- 抽象代数全领域里还有「消去律」的地方：`group-actions` 第 5 题第 2、3 级提示和解答（题目文字，可标可不标，原来链到 `#thm-cancellation`）；`modular-arithmetic:188` 的「就能消去 $c$」是动词，不是这个术语。

### 6. `cyclic-groups` 第 1 题换题

- 题面「$\Z_{288}$ 的子群里，元素个数是偶数的有几个？$\Z_{288}$ 本身也算一个。」清楚：只有一种读法，补的那句排除了「真子群」的读法；$\{[0]\}$ 是 1 个元素，算不算都不影响。
- 独立验算：没有用定理 1、3。$\Z_{288}$ 的子集太多，不能逐个试，脚本从 $\{0\}$ 出发、每次往找到的子群里添一个元素、取加减封闭的集合，直到找不到新的（每个子群都能这样逐个元素添出来，所以找全了）；这个找法先在 $n\le16$ 上和逐个子集试的结果对过。共 18 个子群，元素个数是偶数的 **15** 个，和标准答案一致；奇数个元素的 3 个是 1、3、9（解答末句），2 个元素的只有 $\{[0],[144]\}$（第 3 级提示末句）。
- 三级提示和解答逐句核过：提示 1 指到定理 3，提示 2 分解 $288=2^5\times3^2$、偶数就是 $a\ge1$，提示 3 数出 $5\times3=15$，解答和提示 3 一致，都对。「288 的正因数都写成 $2^a3^b$」用的是唯一分解（`divisibility` 第 5 题证过、中学也学过），不算链外。
- 难度：用本节定理 3 这一个结论，再数偶数正因数，两步，合「简单」的定义（一两步、检验看懂了没有）。它不是一步套定理：要先想到「子群」和「正因数」一一对应，再把「元素个数是偶数」翻成「$a\ge1$」。原来第五波报告留的「简单题、中等题里 3 道都在数与 $n$ 互素的数，定理 3 没有简单题、中等题考」，这次补上了。
- 撞数：本节讲解、例题、另外 7 道题和链上 `subgroups` 等节的题都没有 288、没有答 15 的；抽象代数全领域 `value: 15` 只这一处。子群总数 18 碰巧等于第 2 题的答案，但题目文字里没写出 18，不算撞。
- 情境：这道题没有情境，和原来的第 1 题一样；全节 8 道里仍有 4 道有情境（第 3、4、7、8 题），够。
- 讲解 `:118` 冒号改句号：后面隔一段才是表，原来的冒号悬着，改得对；字数没变（1351，`minutes` 26）。
- 验算脚本 `tools/verify/math.abstract-algebra.cyclic-groups.ts` 的 p1 已照新题改写，文件头和 `notes` 记了换题；`npm run verify` 全部一致。
- 句长见小问题 2。页面上 768 像素宽展开 3 级提示、放弃看解答，没有溢出。

### 7. `cosets-lagrange:178` 的「交错群」

- `permutation-parity` 不在这一节的链上（第 5 步写的，`cosets-lagrange` 是第 4 步），这里只是「这里不证，交错群见……」的提前提到，照「本领域后面小节的术语可以提前提到（加标记、括注英文）」标，对；推理没用到它。标记落在第一个「交错群」上，链接文字是节名「置换的奇偶性」，没叠在一起；英文括注原有。浮窗显示「这是第 12 层才讲的」，页面核过。

### 8. 别的领域补标

- `number-constructions:119`：照决定稿 4.5 节第 3 条，把词写出来、标 `math.abstract-algebra.residue-class`、链接挪进括注，对；`modular-arithmetic` 不在这一节的链上，按规矩 C 标；意思相同（剩余类也是等价类构造）。`status` 没动，照决定稿和 plan.md:250。汉字和句长见小问题 4。
- `composition-inverse:27`：「置换（permutation）」标 `math.abstract-algebra.permutation`，对；前面的「[置换群](…)」是节名链接，决定稿说不动。`status` 没动。浮窗页面核过（剩余类）。

### 9. 顺带补的本节漏标

- `groups:133`：「二面体群与群表」块里第一次出现的「逆元」，原来没标，补得对。
- `subgroups:153`：这一块第一次出现的「生成的子群」，就是循环子群（$\langle g\rangle$），按简称标 `cyclic-subgroup`，对。
- `geodesics:131`：例 1 块第一次出现的「测地线」（「测地线方程」），标微分几何的 id，对（变分法 `holonomic-constraints` 在这一节的链上，同一个概念微分几何自己有 id）。
- `regular-surfaces:140–141`：误区块里「局部参数化」第一次出现在第 2 条，标记从第 3 条挪到第 2 条，对；第 3 条照旧不标。

### 10. 写代码的会话另改的

- 「对换」的简介补「$e$ 算 $0$ 个对换之积」：和 `permutation-parity:32` 的定理 1 一致；补了以后只有一个元素的集合（没有对换）也不是反例。
- 「恒向线」的简介：见小问题 3。
- 「主曲率」的简介：$\vb n$ 反向时 $W_p$ 变号，特征值变成 $-\kappa_1$、$-\kappa_2$，按「小的在前」重排就是 $-\kappa_2\le-\kappa_1$；原来的「都变号」照字面会读成新的 $\kappa_1$ 是 $-\kappa_1$，改得对，和 `principal-curvatures:92` 一致。
- `theorema-egregium` 第 8 题：第 2 级提示（1）、第 3 级提示（1）、参考解答里绕轴转的角都改成 $\varphi$，前后一致：$\mathrm I=\dd u^2+\rho^2\,\dd\varphi^2$，$\rho=cb\sin\frac ub$ 时把 $c\varphi$ 当新的经度，$\mathrm I=\dd u^2+b^2\sin^2\frac ub\,\dd(c\varphi)^2$，正是半径 $b$ 的球面以余纬 $\frac ub$、经度 $c\varphi$ 写的第一基本形式。参考解答的 $\tilde\varphi=c\varphi$ 和提示的说法对得上。全题没有漏改的 $\theta$（`problems.yaml` 里剩下的 $\theta$ 在第 2 题环面、第 4 题球面余纬，和这道题无关）。原来的第 2 级提示（1）拆成了两句，每句不超过 2 个公式。

### 汇报里没提、diff 里有的

逐个文件对过 diff，没有汇报以外的改动（13 节文件头的 `status` 退回 `written`、上面 10 项，就是全部）。

## 二、补标重扫

脚本 `review-b28-closeout/scan-terms.mjs`（scratchpad 里）：读两个领域现在的 `_domain.yaml`（抽象代数 58 条、微分几何 33 条），加上变分法「测地线」、牛顿力学「傅科摆」，再补简称和别名（最大公约数、辗转相除、阶、生成的子群、单位群、同态、中心、斜航线、平行向量场、主法向、副法向、绝妙定理、等距等）。对 `content/` 下全部 `lesson.md` 的正文按二级、三级标题分块，去掉公式、图的替代文字、锚点行，找每块里没标记的第一次出现，报「这一块没标」和「标记前有裸出现」两类，链接文字里的单独注明。

结果：

- 本领域（抽象代数、微分几何 25 节）：报出 107 处，逐处看过，没有要补的，和写稿会话的结论一致。分几类：
  - 链接文字是节名、只起「见某节」作用的（「[陪集与拉格朗日定理](…)」「[第二基本形式与法曲率](…)」等），约 70 处。
  - 意思不同或是更长的词：群表（`groups:155`、`:161`，`homomorphisms:88`，`normal-subgroups:139`、`:149`）、全音音阶、半音阶、对称轴、指数形式、骰子和图形的「中心」、「等距的竖线」、「轮换一下」（动词）、共轭作用（`class-equation:47` 起名的那一段，`:56`、`:84`）、子群判别（定理名，后面照样标了）、有向曲率、曲率中心。
  - 定义段里的别名：`subgroups:70`（由 $g$ 生成的子群）、`covariant-derivative:57`（平行向量场），照 plan.md:250 不标。
  - 简称：`modular-arithmetic:91`、`:163`、`:189` 的「逆元」是同一块里已标的「乘法逆元」的简称。
- 别的领域：报出 34 处，没有要补的。
  - 别的领域自己起名的：逻辑与集合的「同余」（`equivalence-relations` 4 处）、「良定义」（`number-constructions`、`rational-construction` 7 处，那里自己起名、有 `def-well-defined`）、「消去律」（`natural-arithmetic:136`、`number-constructions:39`，是逻辑与集合自己的 `math.logic-sets.cancellation-law`，块里已标或是同一块后文）。
  - 中学基础词：「互素」（`complex-logarithm:73`）、「最大公因数」（`maximal-elements:81`）。
  - 意思不同：「轮换」都是下标、混合积的轮换（`cross-product`、`curl-divergence`、`curvilinear-coordinates`、`euler-equations`、`inertia-tensor`、`ampere-law`、`faraday-law`、`field-tensor`），「生成元」是诺特定理里变换的生成元（`noether-theorem` 6 处），`linear-first-order:16` 的「这类方程」不是类方程。
- 只统计、抽查的常用词（别的领域的块数）：阶 378、对称 236、中心 145、指数 101、符号 99、轨道 85、核 81、共轭 43、群 22、等距 8、曲率 2、同构 1、置换 1。每个词抽 5 到 6 处看，都是意思不同：
  - 阶：$n$ 阶导数、高阶、台阶函数、阶乘；
  - 对称：关于直线对称、对称差商、对称矩阵、内积的对称性；
  - 中心：区间、圆、薯片的中心，常微分方程平衡点的中心；
  - 指数：指数函数、指数法则、矩阵指数；
  - 符号：$f$ 的符号、带符号的面积、行列式的符号；
  - 轨道：卫星和电子的轨道、相轨道；
  - 核：「核对」，`kernel-image` 是线性映射的核（线性代数自己的 id）；
  - 共轭：共轭根式、共轭点、共轭线性、共轭的动量；
  - 群：种群、鱼群、群速度、「成群」；
  - 等距：等间距；
  - 曲率：`conductors:45`、`thin-film-interference:73`，物理里说曲面的弯曲，照决定稿 5.5 不标；
  - 同构：`kernel-image:73` 是线性代数里向量空间的同构；
  - 置换：`composition-inverse:27` 的「置换群」节名链接（后面的「置换」已标）。
- 另外查了 `测地线`、`傅科摆`、`曲率半径`、`密切圆`、主曲率等在别的领域的正文：只在 `holonomic-constraints`、`earth-rotation`、广义相对论两节的文件头（标题、goal）里出现，正文没有。

## 三、风格

- 汉字数和 `minutes`（脚本 `review-b28-closeout/count.mjs`，数学数讲解加例题、物理数全节）：

  | 小节 | 汉字 | `minutes` | 改动带来的变化 |
  | --- | --- | --- | --- |
  | `groups` | 1552 | 30 | 只加标记，0 |
  | `subgroups` | 1554 | 30 | 0 |
  | `cyclic-groups` | 1351 | 26 | 0 |
  | `cosets-lagrange` | 1550 | 30 | 0 |
  | `homomorphisms` | 1559 | 30 | 0 |
  | `covariant-derivative` | 1451 | 28 | 0 |
  | `geodesics` | 1552 | 30 | 0 |
  | `regular-surfaces` | 1473 | 29 | 0 |
  | `theorema-egregium` | 1551 | 30 | 0（只改了题目文字） |
  | `rational-construction` | 1142 | 22 | 0 |
  | `number-constructions` | 1244 | 24 | +9（小问题 4） |
  | `composition-inverse` | 1247 | 24 | 0 |

  `holonomic-constraints`（946 字、30 分钟）、`earth-rotation`（1184 字、30 分钟）、`hyperbolic-functions`（731 字、26 分钟）是批次 18 以前用旧尺子估的，这次只加标记或只改题目文字，字数没变，不回头改。
- 新写、改过的句子逐句数过（脚本 `review-b28-closeout/sentences.mjs`、`probstats.mjs`）：超 40 字的只有小问题 1、2、4 说的那几句；超 3 个行内公式的只有小问题 2 的解答那一句。三条新简介、三条改过的简介都在 60 字以内（测地线 46、傅科摆 55、消去律 35、对换 49、恒向线 59、主曲率 52 字），构建也核了。
- 每段不超过 4 句：改动涉及的段落最多 4 句（`theorema-egregium` 第 2、3 级提示的（1））。

## 四、命令和页面

- `npm run content`：0 个错误，0 个警告（改 `status` 前后各跑一遍）。
- `npm run verify`：改完 `cyclic-groups` 的验算脚本以后，全部一致（534 个小节）。
- `npm run typecheck`：通过（退出码 0）。
- `npm test`：61 个文件、642 个测试全部通过。
- 页面：`npm run build` 后在 3161 端口起服务，进度写 scratchpad 的 `review-b28-closeout/progress-tmp`，自己开的标签页，768 像素宽：
  - 浮窗：`homomorphisms` 的「消去律」（链到 `groups#thm-cancellation`，标「第 9 层」）、`covariant-derivative` 的「傅科摆」（简介里的 $\omega|\sin\lambda|$ 排得好，标「第 17 层」）、`holonomic-constraints` 的「测地线」、`cosets-lagrange` 的「交错群」（标「第 12 层」）、`number-constructions` 的「剩余类」都弹得出、内容对。
  - 提示全展开：`cyclic-groups` 第 1 题（3 级提示加放弃看解答）、`hyperbolic-functions` 第 8 题、`covariant-derivative` 第 7 题、`theorema-egregium` 第 8 题，公式排版正常，页面宽 753 像素、不左右滚动。
  - 看完停了服务、关了标签页、视口改回；`git status progress/` 为空。

## 五、13 节的结论

| 小节 | 结论 |
| --- | --- |
| 变分法 `holonomic-constraints` | 通过，改回 `reviewed` |
| 牛顿力学 `earth-rotation` | 通过，改回 `reviewed` |
| 单变量微积分 `hyperbolic-functions` | 通过（小问题 1），改回 `reviewed` |
| 逻辑与集合 `rational-construction` | 通过，改回 `reviewed` |
| 微分几何 `covariant-derivative` | 通过，改回 `reviewed` |
| 微分几何 `geodesics` | 通过，改回 `reviewed` |
| 微分几何 `regular-surfaces` | 通过，改回 `reviewed` |
| 微分几何 `theorema-egregium` | 通过，改回 `reviewed` |
| 抽象代数 `groups` | 通过，改回 `reviewed` |
| 抽象代数 `subgroups` | 通过，改回 `reviewed` |
| 抽象代数 `cyclic-groups` | 通过（小问题 2），改回 `reviewed` |
| 抽象代数 `cosets-lagrange` | 通过，改回 `reviewed` |
| 抽象代数 `homomorphisms` | 通过，改回 `reviewed` |

小问题 3 只动 `_domain.yaml`（照批次 27 补改简介的先例，定义它的 `first-fundamental-form` 不用退回）；小问题 1、2 各只动一处题目文字，改的话是一两句的事，由写代码的会话定要不要再过一次审查会话。

## 修订说明

（写内容的 agent 按上面的小问题修订时填写。）

## 复核

（复核时填写。）

### 复核之后的处理（并回批次分支的会话，2026-12-13）

- 小问题 1 改了：`hyperbolic-functions` 第 8 题第 3 级提示（2）的链接改成整节链接加「例 1」，47 字的那句在冒号处断成两句。
- 小问题 2 改了：`cyclic-groups` 第 1 题第 1 级提示的首句拆成三句，解答里 6 个行内公式的那句拆成三句。答案、题面不变。
- 小问题 3 不改：「航向」本来就是和真北的夹角，补「按真北量」会超 60 字。`first-fundamental-form:16`、`:73` 正文里「照罗盘」开船是那一节开头的情境，磁偏角的事不在那里展开，留着。
- 小问题 4 不改：`number-constructions:119` 是批次 26 的旧节，句长的尺子不回头管。
- 上面两处改动没有再过审查会话，改完跑了 `npm run content`。
