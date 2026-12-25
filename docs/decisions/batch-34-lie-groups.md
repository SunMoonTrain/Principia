# 批次 34 · 李群、李代数和物理里的表示：决定稿（丁）

2026-12-25 起草，待用户过目。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`。

文中约定：

- 和丙稿（`batch-34-finite-group-representations.md`）合起来算一批。表示的约定、锚点名、记号、字母表以丙稿为准，这里只写新添的。丙稿还没写成内容，引它的锚点用的是它定的名字，写稿时照落盘的正文核。
- 没写领域名的小节是群表示论的；`小节 pN` 指第 N 题，`#锚点` 指锚点，`小节:行号` 指那一节的 `lesson.md`。
- 层级是页面上的「第 N 层」（根是第 1 层），用只读脚本试算（scratchpad `b33/ding/try.mjs`），落盘时以构建为准。
- 「我替你定的」：小事，照推荐写进正文，不同意直接改。
- 带数的答案用 node 算过（`b33/ding/calc.mjs`、`c2.mjs`，直接乘出矩阵、对旋转群求和）；写稿、审查照流程独立重算。
- 标 ◆ 的题有真情境，标 ◇ 的题是历史题；历史题也算有情境。

---

## 批准和补充

2026-12-25 起草、核稿完。用户当天答「都新建」：`molecular-vibrations`、`lorentz-representations` 两节都建，大纲已落盘（第 2 节的标题、goal、前置照稿改完，已写小节层级一节不变，多余前置 0）。「准不准超 130 分钟」没有请用户定：前几波原来担心超的都没有超，照旧守 130，真有哪节写足超了再问。

写代码的会话定的（能撤）：

- 哈密顿走过布鲁厄姆桥归 `so3-su2`。赫尔维茨求平均在丙稿 `maschke-theorem` 第 7 题问过，`su2-representations` 第 7 题（1）不再问。贝特 1929 年两边问的不同，都留着，题面别从头介绍他。
- `wigner-eckart` 挂 `radiative-transitions`，`matrix-lie-groups` 挂 `heine-borel`、`path-connectedness`，`so3-su2` 挂 `covering-spaces`：照推荐。
- 第 9 节「设计上的意见」全部采纳，逐条照改，下面抄一遍要点；写稿时发现行不通的，写明理由另想。

写到后面几节时已经变了的（2026-12-25 记）：

- `wigner-eckart` 已写完（4443 字、86 分钟）：锚点 `def-tensor-operator`、`def-spherical-components`、`thm-tensor-operator-commutators`、`thm-wigner-eckart`、`def-reduced-matrix-element`、`thm-tensor-selection-rules`、`thm-projection`、`def-charge-quadrupole`、`thm-multipole-bound`。用掉了抄串行的核数据表、铯的 1536 个矩阵元、光抽运、洪德的稀土磁矩、1924 年的谱线强度规则、霍伊尔态、中子的电偶极矩、氮-14 和氮-15。
- `lorentz-representations` 已写完（5316 字、103 分钟），丁的 9 节写完：锚点 `def-riemann-silberstein`、`def-complexification`、`thm-lorentz-algebra-splits`、`def-weyl-spinor`、`def-ab-representation`、`thm-ab-irreducible`、`thm-ab-classification`、`thm-restrict-to-rotations`、`thm-four-vector`、`thm-field-tensor-representation`、`thm-parity-swaps`、`def-dirac-spinor`、`thm-no-finite-unitary`。约定：左手 $(\frac12,0)$ 乘 $(A\HT)^{-1}$，右手 $(0,\frac12)$ 乘 $A$，$\psi=(\psi_L,\psi_R)$；矩阵换的是坐标，沿 $+z$ 推进坐标是 $e^{-\zeta\sigma_z/2}$，让粒子朝 $+z$ 飞起来是 $e^{+\zeta\sigma_z/2}$。
- `clebsch-gordan` 已写完（87 分钟）：锚点 `thm-tensor-derivative`、`thm-clebsch-gordan`、`thm-coupling-complete`、`thm-highest-weight-polynomial`、`thm-invariant-pairing`、`thm-symmetric-square-su2`、`thm-spin-half-power`、`def-isospin`（编号写 $T$，质子为 $+\frac12$）。例 2 已用过「编号不同的两份之间是零，编号相同的只剩一个数」，`wigner-eckart` 从这里接，例 2 的 $9:2:1$ 和第 4 题的四个反应不要再出。行列式 $z_1w_2-z_2w_1$ 在行列式为 1 的复矩阵下也不变，第 6 题第（1）问证过，`lorentz-representations` 可引。用掉了钙的 d、p 电子、岸边打转的叶子（九个数拆成 1、3、5）、铋的核自旋、萘和蒽、检验同位旋的反应、双中子、乱指的箭头。
- `clebsch-gordan` 要还 `tensor-products` 第 3 题「第 1 组和第 $l$ 组怎样拆」（那里当已知）；引 `thm-tensor-multiplicity`、`thm-hom-tensor`（3）时要自己说一句把平均换成积分。$V_1$ 的平方拆成 $1+3+5$ 在 `tensor-products` 里对立方体拆过，回指。
- `matrix-lie-groups` 已证 $\SU(2)$ 就是 $S^3$（`thm-su2-sphere`），例 2 推出欧拉的四平方恒等式、离 $I$ 最远的是 $-I$。
- `lie-algebras` 已写出 $L_x,L_y,L_z$ 的矩阵和三条对易关系（没有加锚点，`def-so3-generators` 仍归 `so3-su2`）、$\SO(n)$ 的指数映射满射、`thm-unitary-diagonalizable`；许诺「李代数同态未必有群的同态和它对应」由 `su2-representations` 兑现。
- `representations` 第 7 题证过 $Q_8$ 没有忠实的 3 阶实表示，用到 $\mathbf i$ 和 $-\mathbf i$ 是同一个转动；`so3-su2` 别再问。
- `so3-su2` 已写完：第 2 题正确选项变成 B、D，字母表里 E 少一个；已用掉盘子和 SU(2) 证人、皮带、两根轴掰到 67.5°、施莱夫利的六个数、手机翻面、阿尔特曼、狄拉克的绳子、亚当斯的专利。
- `su2-representations` 已写完：锚点 `def-spin-j-representation`、`thm-derived-representation`、`thm-su2-classification`、`thm-su2-character`、`thm-weights-determine`、`thm-su2-completely-reducible` 等。权的方向：最高一级是 $z_2^{2j}$。用掉了碳-14 的账、斯莱特的 120 个状态和对角线之和、随机翻滚的皮球 $126.5^\circ$、贝特的稀土离子、马约拉纳的星、拉卡用大群分开两个 $^2$D。
- `lorentz-group` 已写完：锚点 `def-boost`、`def-lorentz-group`、`def-proper-orthochronous`、`thm-boost-rotation`、`thm-four-components`、`thm-lorentz-noncompact`、`thm-wigner-rotation`、`thm-lorentz-algebra`、`thm-thomas-rate`、`thm-sl2c-cover`（没有 `thm-lorentz-dimension`）。推进是 $e^{-\zeta K_x}$，对应 $e^{-\zeta\sigma_x/2}$，覆盖映射记作 $\Psi$。它说「不紧会带来什么」留给 `lorentz-representations`。
- `spherical-harmonics-so3` 已写完：锚点 `def-sphere-representation`、`thm-hl-irreducible`、`thm-sphere-decomposition`、`def-rotation-matrix-elements`、`thm-d00-legendre`、`thm-rotational-invariants`、`thm-commuting-operators-on-sphere`。用掉了高斯和罗斯的磁极、魔角和转子套转子、昂加尔的怪定理、迪特金的 32 个点、福克的四维球面、三维碗和立方盒子的能级重合、微波背景的四极。
- `lie-algebras` 第 6 题讲过玻恩和约旦、外尔 1927 年；第 7 题讲过恩格尔 1892 年；第 8 题讲过 1958 年的陀螺仪。

采纳的设计意见：

- lie-algebras 的开头和例 1 撞了已写的微分几何 vector-fields-flows p6：同样是手机、四步、各 10°，得数也同是 1.745° 和 1.741°。建议开头换成手臂游戏：平举、摆到右侧、放下，手腕没扭，拇指却转了 90°（矩阵核过）。例 1 接着把这一圈缩小。
- lie-algebras p3 是讲解的 ε^2 乘 600，一步代入。建议换成：卫星只剩绕 x、y 的两只飞轮，要绕 z 轴净转 1°，四步每步至少多少度，约 7.57°。背景可用 2001 年的 FUSE，但它实际靠磁力棒补第三根轴，不能写成用了这一招。
- 和丙撞三处。哈密顿走过布鲁厄姆桥：建议丙让。赫尔维茨求平均：丙的 maschke-theorem p7 已在链上问过，su2-representations p7（1）别再问。贝特 1929 年：两边问的不同，留着，题面别从头介绍他。
- lorentz-group p3 也是一步代入。建议倒过来问：两次加到同样的速率，陀螺歪 45°，每次加到光速的几倍，答 0.910。
- lorentz-group p7（4）没有答案。建议换成：庞加莱 1905 年的原文已写出两个推进的括号是一个转动，却说只相当于换坐标轴；为什么没人觉得陀螺会歪，直到 1926 年托马斯才用上。
- 平淡的题：lie-algebras p1、p2，lorentz-representations p1，clebsch-gordan p1 都是定义代数。lie-algebras p1 可并进 p2，空出来放飞轮那道。
- 历史题 29 道，数目对，但 matrix-lie-groups p6、lie-algebras p5 和 p6、spherical-harmonics-so3 p6 只是给证明题署名，照 swap.md 的检验偏弱。lie-algebras 最要紧，p6 可改问：玻恩和约旦的式子拿 100 行 100 列的矩阵去试，为什么一定失败。
- 3.0 的证明清单把「酉矩阵能对角化」加进「证全」；带四小问的思考题写稿时压短题面。

## 0. 一页摘要

- 范围 8 节。我建议把 `lorentz-group` **拆成 2 节**，新 id `lorentz-representations`「洛伦兹群的有限维表示」（撤不回，2026-12-25 已同意），变成 9 节，合计约 1015 分钟，每节 95 到 125 分钟。
- 和丙合起来 21 节、10 波，约 2255 分钟。全批的波次表在 1.2。
- 主线：矩阵李群（数维数、紧、连通）→ 李代数（切向量、对易子、指数映射）→ SU(2) 盖住 SO(3) 两层 → SU(2) 的全部不可约表示 → 球谐函数、克莱布什-戈尔丹、维格纳-埃卡特；另一条线是洛伦兹群。
- 几个关键的做法：
  - 不讲流形。维数先用「约束的个数」数，由凯莱的参数式坐实，到 `lie-algebras` 再定义成李代数的维数。
  - SU(2) 就是三维球面，左乘是四维空间里的转动。所以「对群求平均」就是在球面上求平均，**不用哈尔测度的一般理论**。
  - 每个自旋 $j$ 的表示直接写成两个变量的 $2j$ 次齐次多项式。存在性一眼看见，**不靠**「单连通时群和李代数的表示一一对应」。那条定理只叙述，不证。
  - 欠着的一条在这里还：量子力学 `adding-angular-momenta#thm-angular-momentum-addition`「这里不证」，由 `clebsch-gordan` 证全。`spin-orbit-coupling:90` 的托马斯那一半「这里不证」，由 `lorentz-group` 算出来。
- 前置改 6 节，最要紧的两处：
  - `so3-su2` 挂拓扑 `covering-spaces`。goal 就是「二重覆盖」，照前置的规矩该在链上，层级不变。这推翻了批次 29 拓扑稿「只按规矩 C 标」的老安排，那份稿子原话是「写那一批时再看」。
  - `su2-representations` 改挂 `orthogonality-relations`。要用的平均、舒尔引理、特征标都在里面。
- 拆出来以后，`lorentz-group` 从第 36 层降到第 22 层，不必等量子力学。
- 历史题每节至少 3 道，合计 29 道。选择题字母和丙合起来 A、B、C、D、E 各 11 个。

---

## 1. 这一批写哪几节

### 1.1 次序、层级、分钟

分钟照数学的尺子（讲解加例题的汉字 ÷ 52）。对照和丙稿一样：微分几何批次 32 写成的节，每个带锚点的定义、定理摊 6 到 9 分钟；这里多半要写开矩阵，按 9 到 11 分钟估。

| 节 | 标题 | 层 | 分钟 | 锚点数 | 新概念 |
| --- | --- | --- | --- | --- | --- |
| `matrix-lie-groups` | 矩阵李群 | 16 | 110 | 10 | 矩阵李群；维数 |
| `lie-algebras` | 李代数与指数映射 | 20 | 125 | 14 | 李代数；指数映射 |
| `so3-su2` | SO(3) 与 SU(2) | 21 | 125 | 12 | 二重覆盖（主要是定理）；单位四元数 |
| `lorentz-group` | 洛伦兹群（改标题） | 22 | 115 | 10 | 四块；维格纳转动 |
| `su2-representations` | SU(2) 的不可约表示 | 35 | 125 | 14 | 李代数的表示；自旋 $j$ 的表示 |
| `spherical-harmonics-so3` | SO(3) 的表示与球谐函数 | 36 | 95 | 7 | 转动的矩阵元 |
| `clebsch-gordan` | 克莱布什-戈尔丹分解 | 37 | 100 | 8 | （主要是定理） |
| `wigner-eckart` | 维格纳-埃卡特定理 | 38 | 105 | 8 | 张量算符；约化矩阵元 |
| `lorentz-representations`（新） | 洛伦兹群的有限维表示 | 38 | 115 | 10 | $(a,b)$ 表示；左手、右手旋量 |

（锚点数照第 3 节里真的起了名字的重新数过。）

合计约 1015 分钟。

### 1.2 全批的波次表（丙 12 节、丁 9 节）

同一波的节互不为前置，别互相引。

| 波 | 丙 | 丁 | 这一波分钟 |
| --- | --- | --- | --- |
| 1 | `representations` 100 | `matrix-lie-groups` 110 | 210 |
| 2 | `irreducible-representations` 90 | `lie-algebras` 125 | 215 |
| 3 | `schur-lemma` 90、`maschke-theorem` 90 | `so3-su2` 125 | 305 |
| 4 | `characters` 90 | `lorentz-group` 115 | 205 |
| 5 | `orthogonality-relations` 105 | — | 105 |
| 6 | `regular-representation` 110 | `su2-representations` 125 | 235 |
| 7 | `character-tables` 120 | `spherical-harmonics-so3` 95 | 215 |
| 8 | `projection-operators` 105、`tensor-products` 110 | — | 215 |
| 9 | `molecular-vibrations`（丙的新节）115、`young-diagrams` 115 | `clebsch-gordan` 100 | 330 |
| 10 | — | `wigner-eckart` 105、`lorentz-representations`（新）115 | 220 |

不拆 `lorentz-group` 时，它约 215 分钟，要等 `clebsch-gordan`，整个排进第 10 波。

---

## 2. 大纲改动清单

### 2.1 新建的 id（用户 2026-12-25 同意，已建）

**`math.representation-theory.lorentz-representations`「洛伦兹群的有限维表示」**，挂 `lorentz-group`、`clebsch-gordan`、狭义相对论 `field-tensor`，第 38 层。

- goal：「会用两个 $\su(2)$ 表示标记洛伦兹群的有限维不可约表示，认出旋量、四维矢量和电磁场各是哪一个，并说明为什么除了平凡的，它们都不是酉的。」
- 从 `lorentz-group` 拆出。合起来 20 个锚点，估 215 分钟以上。
- 两件事分得开。前一节是群自己：有几块、几维、紧不紧、对易关系、推进合起来多出转动，读者只要 `so3-su2` 和四维矢量。后一节是表示：要复化、要 SU(2) 的表示和张量积分解，还要电磁场张量。
- 两边都有自己的开头、两道例题、8 道题。原来 goal 的两半正好各归一节。
- `progress/` 照交代没查。是新建，不改已有 id，不用迁移脚本。

### 2.2 标题、goal

标题只改 1 节：`lorentz-group`「洛伦兹群及其表示」改成「洛伦兹群」（跟着拆分走）。goal 改 5 节：

| 节 | 改成 |
| --- | --- |
| `matrix-lie-groups` | 会识别$\GL(n)$、$\SO(n)$、$\SU(n)$等矩阵李群，说出它们的维数，并判断它们紧不紧、连不连通。 |
| `so3-su2` | 会写出$\so(3)$和$\su(2)$的生成元和对易关系，说明$\SU(2)$是$\SO(3)$的二重覆盖，并用单位四元数合成转动。 |
| `su2-representations` | 会把角动量的升降算符构造看成$\su(2)$不可约表示的分类，写出它们的特征标，并说明为什么$\SU(2)$有半整数自旋而$\SO(3)$没有。 |
| `wigner-eckart` | 会识别张量算符，用维格纳-埃卡特定理把矩阵元拆成几何部分和约化矩阵元，并由它读出选择定则。 |
| `lorentz-group` | 会写出洛伦兹群的四块和李代数，说明两次推进合起来为什么会多出一个转动，并说明$\mathrm{SL}(2,\C)$是它的单位元那一块的二重覆盖。 |

`lie-algebras`、`spherical-harmonics-so3`、`clebsch-gordan` 的标题、goal 和要讲的对得上，不改。

### 2.3 前置（都撤得回）

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `matrix-lie-groups` | `hermitian-unitary`、`isomorphism-theorems` | 加拓扑 `heine-borel`、`path-connectedness` | 「紧」「连通」是正文要推理的概念，不能当旁白。两节都在第 14 层，本节层级不变 |
| `so3-su2` | `lie-algebras` | 加拓扑 `covering-spaces`、线性代数 `cross-product` | goal 说二重覆盖；转轴 $\uv n$ 的生成元作用在 $\vb v$ 上是 $\uv n\times\vb v$，叉积现在不在链上 |
| `su2-representations` | `so3-su2`、`irreducible-representations`、量子力学 `angular-momentum` | `so3-su2`、`orthogonality-relations`、`angular-momentum` | 完全可约要求平均（`maschke-theorem`），特征标在 `characters`，舒尔引理后面几节也要 |
| `spherical-harmonics-so3` | `su2-representations` | 加量子力学 `symmetries` | 换个办法重讲「角动量生成转动」，照规矩把讲过它的节列为前置（`#def-rotation-operator`、`#thm-angular-momentum-generates`） |
| `wigner-eckart` | `clebsch-gordan` | 加 `spherical-harmonics-so3`、量子力学 `radiative-transitions` | $r^kY_k^q$ 是张量算符要前者；选择定则接后者 |
| `lorentz-group` | `su2-representations`、`lorentz-transformation` | `so3-su2`、狭义相对论 `four-vectors`、`velocity-transformation` | 条件 ${\Lambda\T\eta\Lambda=\eta}$ 是 `four-vectors#thm-metric-preserved`，$\eta$ 现在不在链上。快度在 `velocity-transformation#def-rapidity` 已经定义、进了表，`four-vectors` 不带它，也不带双曲函数（第 18 层，本节层级不变，只多这一节）。表示的一半拆走以后，不要 `su2-representations` |
| `lorentz-representations`（新） | | 见 2.1 | |

不改的：`lie-algebras`、`clebsch-gordan`（`su2-representations`、`tensor-products`、`adding-angular-momenta`）。讨论过不改的：

- `so3-su2` 不挂分析力学 `rigid-body-kinematics`。要用的「每个转动都有轴」三行就证完，挂上会带进一串力学。欧拉角、万向节锁只作旁白回指。
- `so3-su2` 不挂 `fundamental-group`、`circle-fundamental-group`。「转一圈缩不掉」自己证（3.3 第 9 条），不用「基本群」一词推理，只按规矩 C 提一句。
- `wigner-eckart` 不挂 `zeeman-effect`（第 39 层，会把本节推到第 40 层）。朗德因子的一般式子那里第 5 题已用手推过，这里只说「一行就出来」，链过去。
- 微分几何 `manifolds`、`vector-fields-flows` 不在链上，也不挂。「李群」「李括号」按规矩 C 提一句。
- `matrix-lie-groups` 不挂任何分析力学、计算机的节。

### 2.4 试算

`node try.mjs`（丙、丁的改动一起加）：

- 丁的 8 节里只有 `lorentz-group` 变，36→22，新节 38。别的 7 节层级都不变。已写的小节一节不变。
- 多余前置 0→0，没有环。
- 代价是链变长：`matrix-lie-groups` 的全部前置从 67 节变 92 节（拓扑的开头 13 节和它们带来的分析），`so3-su2` 92→120，`su2-representations` 244→264，`wigner-eckart` 263→364（多出来的里头，`radiative-transitions` 一处带进 82 节：热学 25、电磁学 23、概率论 11）。`lorentz-group` 250→134。（箭头左边是丙的改动已经加上、丁的还没加时的数。）

---

## 3. 每节的内容安排

### 3.0 各节共用

- **先看见，再定义**，和丙稿一样。每节至少一次写开的矩阵。
- **条件写全。** 「紧」「连通」「单连通」「有限维」「复数上」各在哪里用到，定理里逐条写明。三个反例各归一节，别处回指：
  - 指数映射不是满射：$\mathrm{SL}(2,\R)$，归 `lie-algebras`。
  - 李代数的表示积不成群的表示：半整数自旋对 $\SO(3)$，归 `su2-representations`。
  - 不紧就没有酉的有限维表示：归 `lorentz-representations`。
- **证明写到多深**（领域是 `sketch`）。讲解里证全的：李代数对对易子封闭、$\SU(2)\to\SO(3)$ 的同态和核、转一圈缩不掉、$V_j$ 不可约、分类、特征标、三角形规则、维格纳-埃卡特、洛伦兹代数拆成两份、没有酉的有限维表示。理由：每条都不长，又是后一节的地基。只叙述、写明「这里不证」的：BCH 的一般项，紧而连通时指数映射满射，单连通时表示一一对应，洛伦兹群的有限维表示完全可约。
- **数学家的 $X$ 和物理学家的 $J$。** 全领域一张对照表，放在 `so3-su2` 第 4 条，以后只回指：

| | 数学家（本领域正文用） | 物理学家（量子力学用） |
| --- | --- | --- |
| 生成元 | $X_x,X_y,X_z$，反厄米（实的就是反对称） | $\hat J_x,\hat J_y,\hat J_z$，厄米，能当测量的量 |
| 关系 | ${X_a=-\frac i\hbar\hat J_a}$ | ${\hat J_a=i\hbar X_a}$ |
| 对易子 | ${[X_x,X_y]=X_z}$，没有 $i$ | ${[\hat J_x,\hat J_y]=i\hbar\hat J_z}$ |
| 绕 $\uv n$ 转 $\theta$ | ${e^{\theta\,\uv n\cdot\vb X}}$ | ${e^{-i\theta\,\uv n\cdot\hat{\vb J}/\hbar}}$ |
| 自旋 $\frac12$ | ${X_a=-\frac i2\sigma_a}$ | ${\hat J_a=\frac\hbar2\sigma_a}$ |
| 为什么这样取 | 群的元素对参数求导，直接得到它；实的群不必引进 $i$ | 厄米算符的本征值是实数，就是读数；带上 $\hbar$ 才有角动量的单位 |

  已写的 `matrix-exponential`、`rigid-body-kinematics` 用左边一列，量子力学全部用右边一列。

- **和量子力学的分工。** 升降算符的构造、${j(j+1)}$、升降系数全部引 `angular-momentum`，不重推。这里只问：为什么没有漏、群上做不做得成、拆开有几份。

- **链外的节怎样引**（照 2.3 改完以后逐个查过）。下面这些不在链上，只能当旁白，或者把要用的一句写进题干、注明出处，不能拿来推理：
  - `lie-algebras` 的 `symmetries`；`so3-su2` 的量子力学 `spin`、`geodesics-on-manifolds`、`rigid-body-kinematics`。
  - `su2-representations`、`spherical-harmonics-so3`：量子力学 `spin`；氢原子的 $n^2$（写成当已知）；丙从第 6 波起的各节。
  - `clebsch-gordan` 的 `identical-particles`、`young-diagrams`（两个一样的粒子对调要变号，p7 写成当已知）；`wigner-eckart` 的 `zeeman-effect`、电磁学 `multipole-expansion`（开头、例 1、p1、p8 都用电四极矩，这个词不在链上：第 9 条以前自己给一句定义，电荷分布乘上 $r^2Y_2^q$ 再积分）。
  - `lorentz-group` 的 `spin-orbit-coupling`（例 2、p4 要用的圆轨道速率和「差一倍」写进题面）、复分析的分式线性变换（p6 已写成当已知）；`lorentz-representations` 的 `covariant-maxwell`、`spin-precession`。应力-能量张量在它的链上，可以直接用。

**情境归属**（一个情境只归一节）：

| 节 | 归它的情境 |
| --- | --- |
| `matrix-lie-groups` | 四维世界的转动、手机扫描文件要点四个角、一百张照片拼出古迹、六进六出的光学芯片、欧拉寄给拉格朗日的方阵（回指 `orthogonal-matrices` p2）、只会两种转法的机器、克莱因的埃尔朗根纲领 |
| `lie-algebras` | 手机的陀螺仪、惯性导航 1958 年的那篇论文、SL(2) 里不是指数的那几个矩阵 |
| `so3-su2` | 没有旋转接头的血液分离机、皮带戏法和狄拉克的剪刀、哈密顿的桥、两台星敏感器、24 个顶点的四维立体、歪装的云台 |
| `lorentz-group` | 先往东再往北加速的飞船、氢原子里的电子（回指 `spin-orbit-coupling`）、庞加莱给它起名、高速飞过的球 |
| `su2-representations` | 钠-23 和氘核的核自旋、随手一扔的骰子盒、贝特的稀土离子、马约拉纳的星、「群瘟」 |
| `spherical-harmonics-so3` | 宇宙微波背景的四极、地球重力场模型、转着量的核磁共振样品、液体里的二十面体小团、氢原子的 $n^2$ |
| `clebsch-gordan` | 费米的 π 介子、六个电子配对、氘核为什么没有孪生兄弟、不变量论的两个名字 |
| `wigner-eckart` | 氘核的四极矩、磁铁里的镝、碳的霍伊尔态、中子的电偶极矩、氮-14 和氮-15 的谱线、质子和中子的磁矩之比 |
| `lorentz-representations` | 电和磁的六个数、β 衰变的电子、外尔方程和泡利、维格纳 1939 年 |

已写小节用过、这里不当主情境的：转书两次（`symmetries`、`rigid-body-kinematics` p7）；1975 年的中子（`spin-precession`）；四元数插值、走远路还是近路（`geodesics-on-manifolds` p8）；手机的两组角、九个数六条约束（微分几何 `manifolds` p7）；侧方停车（`vector-fields-flows` 例 2）；手机前后左右各歪 $10^\circ$ 走一圈（`vector-fields-flows` p6）；一级一级放飞船、快度相加（`velocity-transformation` p6）；把 $l=2$ 的花样从 $z$ 轴换到 $x$ 轴（`associated-legendre` p8）；望远镜靠飞轮转身（`linear-independence`）；望远镜的电缆（`covering-spaces`）；朗德因子和钠黄线（`zeeman-effect`）；氮-14 的统计（`identical-particles` p7）；三个自旋的受阻挫（`adding-angular-momenta` p6）；白球的九个数（`spherical-harmonics`）；激光腔留不留得住光（`ray-transfer-matrices`、`lasers`）；用 180° 转动做脉冲（`spin-precession`）。

**选择题正确项的字母**（接着丙稿的表往下均）：

| 节 | 题 | 字母 | 节 | 题 | 字母 | 节 | 题 | 字母 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `matrix-lie-groups` | p1 | B C E | `lorentz-group` | p1 | A D | `clebsch-gordan` | p2 | A B |
| `lie-algebras` | p4 | A C D | `su2-representations` | p1 | A B E | `wigner-eckart` | p1 | C E |
| `so3-su2` | p2 | B D E | `spherical-harmonics-so3` | p2 | C D | `lorentz-representations` | p2 | B C E |

丁 A 4、B 5、C 5、D 4、E 5；丙 A 7、B 6、C 6、D 7、E 6；全领域各 11。

**哪个结论归哪一节讲一次**：

- $\det e^{tA}=e^{t\tr A}$：常微分方程 `matrix-exponential` p5 已证，只引。
- 群的维数：`matrix-lie-groups` 数出来；「等于李代数的维数」：`lie-algebras`。
- $\SU(2)$ 是三维球面：`matrix-lie-groups`；用它求平均：`su2-representations`。
- 转 $\theta$ 对应半角：`so3-su2`；特征标 $\frac{\sin((2j+1)\theta/2)}{\sin(\theta/2)}$：`su2-representations`。
- 转一圈缩不掉、转两圈缩得掉：`so3-su2` 只此一处。
- $-I$ 作用成 $(-1)^{2j}$：`su2-representations`。
- 推进合起来多出转动：`lorentz-group`；旋量在推进下怎样变：`lorentz-representations`。

---

### 3.1 `matrix-lie-groups` 矩阵李群（第 16 层，约 110 分钟）

- **要回答的问题**：平面上的一次转动，用一个数就说得清。空间里要三个数。设想一个四维的世界，那里的一次转动要几个数？多数人顺着猜四个。
- **讲解主线**：
  1. 先例子：满足 ${R\T R=I}$ 的 $n\times n$ 实矩阵。左边是对称矩阵，所以是 $\frac{n(n+1)}2$ 个条件。$n=2,3,4$ 时，剩下 $1$、$3$、$6$ 个自由的数。白话：转动是在一个平面里转，四根轴两两配对有 6 个平面。三维恰好 3 个平面对 3 根轴，才让人以为转动总有「轴」。
  2. `def-matrix-lie-group` 矩阵李群：$\GL(n,\C)$ 的子群 $G$，并且 $G$ 里的一列矩阵逐个元素收敛到可逆矩阵 $A$ 时，${A\in G}$。读法：凑得到任意近的，也在里面。反例：转角是有理数度的平面转动，是群，却漏掉 $\sqrt2$ 度。为什么要这一条：没有它，后面的「切向量」会丢东西。
  3. `def-classical-groups`：$\GL(n,\R)$、$\GL(n,\C)$、$\mathrm{SL}(n)$、$\mathrm O(n)$、$\SO(n)$、$\mathrm U(n)$、$\SU(n)$，一张表写条件和意思。都由多项式等式写成，等式在极限下保持。
  4. `thm-count-dimension`：$\mathrm O(n)$、$\SO(n)$ 是 $\frac{n(n-1)}2$，$\mathrm U(n)$ 是 $n^2$，$\SU(n)$ 是 $n^2-1$，$\mathrm{SL}(n,\R)$ 是 $n^2-1$。先说清「维数」这里的意思：把靠近 $I$ 的元素说清要几个实数。${\det=1}$ 对 $\mathrm O(n)$ 不减维数，对 $\mathrm U(n)$ 减一维。
  5. `thm-cayley-parametrization`：$S$ 反对称时 ${(I-S)(I+S)^{-1}}$ 是转动，不以 $-1$ 为特征值的转动都这样恰好来一次。这就坐实了第 4 条里 $\mathrm O(n)$、$\SO(n)$ 的那两个数。把反对称换成反厄米，$\mathrm U(n)$ 照样。$\SU(n)$、$\mathrm{SL}(n)$ 这个参数式管不到（行列式不一定是 1），留到 `lie-algebras`。思路，完整见 p6。
  6. `thm-circle-and-determinant`：${\SO(2)\cong\mathrm U(1)=S^1\cong\R/\Z}$，${\GL(n,\R)/\mathrm{SL}(n,\R)}$ 同构于非零实数，${\mathrm U(n)/\SU(n)\cong\mathrm U(1)}$，都由 `isomorphism-theorems#thm-first-isomorphism`。
  7. `thm-su2-sphere`：$\SU(2)$ 的元素恰好是 $\begin{pmatrix}a&-\bar b\\b&\bar a\end{pmatrix}$，${|a|^2+|b|^2=1}$。写成实数是四维空间里的单位球面 $S^3$。
  8. `def-compact-group` 紧：把 $n\times n$ 的矩阵看成 $\R^{n^2}$ 或 $\R^{2n^2}$ 的点，用 `heine-borel#thm-heine-borel`。$\mathrm O(n)$、$\mathrm U(n)$ 紧（每列长度是 1）；$\mathrm{SL}(2,\R)$ 不紧（$\operatorname{diag}(t,\frac1t)$）。一句话留给后面：紧的群上能求平均。
  9. `def-identity-component` 单位元所在的那一块：能沿 $G$ 里的道路走到 $I$ 的元素；它是正规子群。
  10. `thm-connected-classical`：$\SO(n)$、$\mathrm U(n)$、$\SU(n)$、$\GL(n,\C)$ 连通；$\mathrm O(n)$、$\GL(n,\R)$ 恰有两块，按行列式的符号分。证 $\SO(n)$：先在一个平面里慢慢转，把第一列转到 $\vb e_1$，剩下是低一维的，对 $n$ 归纳。
  11. `def-euclidean-group` 刚体运动写成 ${\begin{pmatrix}R&\vb d\\0&1\end{pmatrix}}$，也是矩阵李群，维数 $\frac{n(n+1)}2$。空间里是 6：所以机器人的手要在一片范围里到任意位置、摆任意朝向，至少六个关节（每个关节只有一个可调的量）。
- **例题**：例 1 ◆ 手机扫描文件：桌上斜着拍的一页纸，点四个角就拉正了。平面到平面的投影变换是 $\GL(3,\R)$ 商掉数乘，${9-1=8}$ 维，每个角给两个条件，正好四个角。五个角多了，三个角不够。例 2 验 $\SU(2)$ 对乘法封闭，写出它和单位球面的对应，求离 $I$ 最远的点是 $-I$。
- **图**：SVG 两幅：左边 $\mathrm O(2)$ 的两个圆，一个标转动，一个标翻折，中间断开；右边三维的 3 个坐标平面和四维的 6 个（四个点两两连线，6 条线）。
- **术语**：进表 `matrix-lie-group` 矩阵李群 matrix Lie group、`orthogonal-group` 正交群 orthogonal group、`unitary-group` 酉群 unitary group、`special-linear-group` 特殊线性群 special linear group、`compact-group` 紧群 compact group、`identity-component` 单位元分支 identity component。只加锚点：刚体运动群。规矩 C：流形 `math.differential-geometry.manifold`。
- **题目草案**：
  - p1 简单（多选，B C E）：哪些是矩阵李群：元素全是有理数的可逆 $2\times2$ 矩阵；行列式为正的 $2\times2$ 实矩阵；可逆的上三角 $3\times3$ 实矩阵；转角是有理数度的平面转动；行列式是 $\pm1$ 的 $3\times3$ 实矩阵。
  - p2 简单（exact）◆：软件由一座古迹的 100 张照片，算出每张是在哪里、朝哪边拍的，连同石头的立体样子。只有照片，没有尺子和指南针，整座模型平移、转动、放大都看不出来。单说相机，能定下来的数有几个：$593$（${6\times100-7}$）。
  - p3 中等（exact）◆：2015 年布里斯托尔的光学芯片，6 路光进、6 路光出，能照任意一个 $6\times6$ 的酉矩阵把光混起来。芯片由一样的小单元搭成，每个单元有两个可调的量。每一路末尾的相位不在乎，从总数里去掉。至少要几个单元：$15$。
  - p4 中等（exact）◇：1770 年欧拉寄给拉格朗日的四阶方阵，四行两两垂直、长短相同（不管两条对角线）。这样的可逆矩阵有几个自由的数：$7$。欧拉的公式里用了八个字母，解答说多出的一个是哪来的（八个字母分两组，一组放大、另一组缩小，乘积不变）。
  - p5 难：证明 $\GL(n,\R)$ 恰有两块。（格拉姆-施密特把矩阵写成正交的乘上三角的，上三角的对角元为正，慢慢变成 $I$。）
  - p6 难 ◇：1846 年凯莱用反对称矩阵写出全部转动，只差几个。证明 ${(I-S)(I+S)^{-1}}$ 是转动，反过来写出 $S$。漏掉的是哪些转动？空间里漏掉的正是转 $180^\circ$ 的。
  - p7 思考 ◇：1872 年克莱因 23 岁，说一种几何就是一个变换群，研究在这个群下不变的东西。平面上，全等、相似、仿射、投影四种变换各是几维（$3,4,6,8$）？群越大，留得下的性质越少。长度、角度、平行、共线各在哪一层丢掉？「圆」和「椭圆」在哪一层分不开？
  - p8 思考 ◆：一台机器只有两种动作：绕 $x$ 轴转一个取定的角，绕 $z$ 轴转一个取定的角，可以反复做。（1）角都是 $90^\circ$，能到几种朝向？（2）角是 $\arccos\frac35$，它转不满整圈，可以无限转下去。能到的朝向组成群，是不是矩阵李群？（3）「到不了每一个，却能凑到任意近」和定义的第二条是什么关系？（4）量子计算机只装几种基本操作就说「什么都能算」，说的是哪一种「能」？
- **误区候选**：「四维转动绕一根轴」；「行列式等于 1 总是少掉一维」（$\mathrm O(n)$ 不少）；「紧就是连通」（$\mathrm O(2)$）。
- **留给后面**：切向量、「维数」的正式定义归 `lie-algebras`；洛伦兹的 $\mathrm O(1,3)$ 归 `lorentz-group`，这里不提。
- **史料**：光学芯片 15 个干涉仪、30 个移相器，见 https://arxiv.org/abs/1505.01182 ；欧拉的方阵见 `orthogonal-matrices` p2 已核；凯莱的文章写于 1846 年 2 月，登在《克雷尔杂志》第 32 卷 119 到 123 页，见 https://zenodo.org/records/1448846/files/article.pdf ；克莱因 1849 年 4 月生，1872 年秋天 23 岁，写稿时补来源。
- **篇幅风险**：中。超了先把刚体运动群挪进例 1 旁边一段。

### 3.2 `lie-algebras` 李代数与指数映射（第 20 层，约 125 分钟）

- **要回答的问题**：手机里的陀螺仪每时每刻报三个数，是绕三根轴转的快慢。把手机前倾 $10^\circ$、右倾 $10^\circ$、后仰 $10^\circ$、左倾 $10^\circ$。三个数各自累加，全都归零。可是手机没有回到原来的朝向，屏幕多转了约 $1.7^\circ$。这 $1.7^\circ$ 从哪里来？
- **讲解主线**：
  1. 先例子：${R_x(\varepsilon)R_y(\varepsilon)R_x(-\varepsilon)R_y(-\varepsilon)}$ 展开到 $\varepsilon^2$，得 ${I+\varepsilon^2(XY-YX)+\cdots}$，正是绕 $z$ 轴转 $\varepsilon^2$。${\varepsilon=10^\circ}$ 时是 $1.745^\circ$，实际 $1.741^\circ$。转轴不是正好 $z$ 轴，偏开约 $7^\circ$（更高次的项）。`symmetries` p5 验过两种次序之差。**走一圈剩下的也有人算过**：微分几何 `vector-fields-flows` p6 就是手机、四步、各 $10^\circ$，也得 $1.745^\circ$ 和 $1.741^\circ$，一模一样（它不在这里的链上）。开头要换，见第 9 节设计意见第 1 条。
  2. `def-lie-algebra-of-group`：${\mathfrak g=\{X:e^{tX}\in G,\ \text{对每个实数}\ t\}}$。`thm-velocity`：它正好是 $G$ 里过 $I$ 的可导曲线在 $I$ 处的速度。证：${\gamma(\frac tk)^k\to e^{tX}}$，用到 $G$ 对极限封闭。读法：从 $I$ 出发能往哪些方向走。
  3. `thm-lie-algebra-closed`：$\mathfrak g$ 对加法、实数倍、${X\mapsto AXA^{-1}}$ 和 ${[X,Y]=XY-YX}$ 封闭。**证全**：对 ${e^{tX}Ye^{-tX}}$ 求导。边界情况：复矩阵的群，$\mathfrak g$ 未必能乘 $i$，$\su(2)$ 就不能。
  4. `thm-classical-lie-algebras`：$\mathfrak{gl}(n)$ 全部矩阵；$\mathfrak{sl}(n)$ 迹为 0（`matrix-exponential` p5）；$\so(n)$ 反对称；$\mathfrak u(n)$ 反厄米；$\su(n)$ 反厄米且迹为 0。维数和 `matrix-lie-groups` 数的逐个对上。
  5. `def-lie-group-dimension`：$\dim G=\dim\mathfrak g$（实的）。补上前一节欠的定义。
  6. `def-lie-algebra` 抽象的李代数：双线性、反对称、雅可比恒等式。例：$\R^3$ 配叉积；反例：矩阵乘法本身。为什么要雅可比：它说的是「对 $Y$ 作用一次」守乘积的求导法则。
  7. `def-exponential-map`、`thm-exponential-local`：$0$ 附近的 $X$ 和 $I$ 附近的 $G$ 的元素一一对应，来回都连续。思路用对数的级数。
  8. `thm-exponential-surjective`：$\SO(n)$、$\mathrm U(n)$、$\SU(n)$ 上指数映射是满射。$\mathrm U(n)$、$\SU(n)$ 由对角化证，$\SO(3)$ 归 `so3-su2`。要用的「酉矩阵能用酉矩阵对角化」链上没有证过（`hermitian-unitary#thm-hermitian-spectral` 只管厄米的，它的 p7 提示里说「是定理，这里不证」），这里单给一条带锚点的 `thm-unitary-diagonalizable`，三行：复数上总有一个特征向量，和它垂直的那些向量也被 $U$ 留住，降一维。`lorentz-representations` 第 9 条还要用。$\SU(n)$ 的几个角之和是 $2\pi$ 的整数倍，挪动其中一个使和为 0。「紧而连通就行」是定理，这里不证。反例 `thm-sl2-not-exponential`：$\operatorname{diag}(-2,-\frac12)$ 不是任何实的迹零矩阵的指数，因为 $e^X$ 的迹是 $2\cosh\lambda$ 或 $2\cos\lambda$，不小于 $-2$。
  9. `thm-generated-by-exponentials`：$G$ 连通时，每个元素都是有限个指数之积。
  10. `thm-bch`（只叙述）：$X$、$Y$ 都小时，${e^Xe^Y=e^{X+Y+\frac12[X,Y]+\cdots}}$，后面的每一项都由对易子套着对易子写成。所以乘法怎样乘，在 $I$ 附近全由对易子决定。
  11. `thm-derived-homomorphism`：连续的同态 ${\Phi:G\to H}$ 给出线性的 ${\varphi:\mathfrak g\to\mathfrak h}$，${\Phi(e^X)=e^{\varphi(X)}}$，${\varphi([X,Y])=[\varphi(X),\varphi(Y)]}$；$G$ 连通时，$\Phi$ 由 $\varphi$ 定死。证明用 p5 当引理。
- **例题**：例 1 开头的手机：写出四个矩阵，算到 $\varepsilon^2$，再用数值核对 $1.741^\circ$ 和转轴（离 $z$ 轴约 $7^\circ$）。例 2 $\mathrm{SL}(2,\R)$：写出它的李代数的三个基，算对易子，判断 $\operatorname{diag}(2,\frac12)$、转动、$\operatorname{diag}(-2,-\frac12)$ 谁是指数；后者仍是两个指数之积。
- **图**：SVG，圆当作 $G$，$I$ 处的切线当作 $\mathfrak g$，$X$ 沿切线走、$e^X$ 沿圆走；另一幅画四步走不闭合的小方块，缺口标 $\varepsilon^2[X,Y]$。
- **术语**：进表 `lie-algebra` 李代数 Lie algebra、`exponential-map` 指数映射 exponential map、`lie-algebra-homomorphism` 李代数同态 Lie algebra homomorphism、`one-parameter-subgroup` 单参数子群 one-parameter subgroup、`bch-formula` 贝克-坎贝尔-豪斯多夫公式 Baker–Campbell–Hausdorff formula。只加锚点：群的维数。`commutator` 用量子力学的 id 按规矩 C 标；分析力学的「雅可比恒等式」按规矩 C 标；微分几何的「李括号」同样。
- **题目草案**：
  - p1 简单（exact）◆：设一台测量仪器只认 ${x^2+y^2-z^2}$，凡是不改变它的线性变换都看不出来。这些变换组成一个群，几维：$3$。（条件写成 ${X\T D+DX=0}$，$D=\operatorname{diag}(1,1,-1)$。直觉以为换了正负号就少几个。）
  - p2 简单（tuple, exact）：$X=\begin{pmatrix}0&1\\0&0\end{pmatrix}$、$Y=\begin{pmatrix}0&0\\1&0\end{pmatrix}$ 生成的不是一个二维的李代数。$[X,Y]$ 的第一行是 $(1,0)$；加进它以后是几维，$3$。填 $(1,0,3)$。
  - p3 中等 ◆：把手机照开头的四步晃，每步只有 $1^\circ$，每秒晃 10 遍。一分钟以后，屏幕多转了多少度？照 $\varepsilon^2$ 估，保留三位有效数字：$10.5$。（三个读数一直在零附近，手也没觉得转。）
  - p4 中等（多选，A C D）：哪些是某个实的迹零矩阵的指数：$\operatorname{diag}(2,\frac12)$；$\operatorname{diag}(-3,-\frac13)$；$-I$；$\begin{pmatrix}0&-1\\1&-1\end{pmatrix}$；$\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$。
  - p5 难 ◇：1821 年柯西证明，连续的函数满足 ${f(s+t)=f(s)f(t)}$、不恒为零，就只能是指数函数。换成矩阵：连续的 ${F:\R\to\GL(n,\C)}$ 满足同一条，证明 ${F(t)=e^{tX}}$。（对 $t$ 积一小段，先证可导。`symmetries` p5 假定了可导，这里不假定。）
  - p6 难 ◇：1925 年海森伯、玻恩、约旦写下 ${xp-px=i\hbar}$，外尔把它换成指数的样子来用。（1）用迹证明，有限阶的矩阵做不到这一条。（2）设 $[X,Y]$ 和 $X$、$Y$ 都交换，证明 ${e^Xe^Y=e^{X+Y+\frac12[X,Y]}}$。（3）三阶的上三角矩阵里找一个例子。
  - p7 思考 ◇：李起初相信，一个连续的群里每个变换都由一个「无穷小变换」生成。1892 年施图迪、恩格尔头一次认真去查，${\mathrm{SL}(2,\C)}$ 里就有例外（年份和「头一次」有来源，例外由谁先写出的写稿时核）。（1）证明 $\begin{pmatrix}-1&1\\0&-1\end{pmatrix}$ 是例外。（2）离 $I$ 很近的元素里有没有例外？（3）李代数忘掉了群的什么？拿 $\R$ 和 $S^1$、$\mathrm O(3)$ 和 $\SO(3)$ 来说。
  - p8 思考 ◆：1958 年有人发表论文提醒：装在运载器上的陀螺仪，被转着绕一圈回到原来的朝向，它自己轴上累计的转角却不是零。（1）用本节的话解释。（2）陀螺每隔 $h$ 秒报一次，报的是这 $h$ 秒里三根轴各自累计转过的角。导航计算机把这一小段当作绕固定轴转。每一步的误差大约和 $h$ 的几次方成正比，一小时累计呢？（3）把采样加快十倍，误差变成几分之一？不加快采样，只把相邻两次的读数 $\boldsymbol\theta_1$、$\boldsymbol\theta_2$ 合成 ${\boldsymbol\theta_1+\boldsymbol\theta_2+\frac12\boldsymbol\theta_1\times\boldsymbol\theta_2}$ 再用，和直接相加比，误差变成几分之一？（每步 $h^3$，累计 $h^2$；$\frac1{100}$；约 $\frac14$，和按一半的间隔一步一步算一样好。参考解答提一句：系数换成 $\frac23$，累计误差就成了 $h^4$，这是工程上真用的。四个数都用锥形的摆动算过。）
- **误区候选**：「$e^Xe^Y=e^{X+Y}$，差的只是高阶小量，可以不管」；「李代数相同，群就相同」（留到 p7，误区写另一句：「李代数里的元素也在群里」）；「对易子封闭，所以乘法也封闭」。
- **留给后面**：$\SU(2)$ 和 $\SO(3)$ 李代数相同，归 `so3-su2`，这里不说。
- **史料**：1958 年古德曼、鲁滨逊的论文和「回到原朝向仍有剩余读数」，见 https://scilit.com/publications/30cf01009a493b62ba0f66a38fc10c1f ；「李代数」的名字是外尔 1934 年前后提的，见 https://encyclopediaofmath.org/wiki/Lie_algebra ；李 1870 年在枫丹白露被当成间谍，数学笔记被当成密码，见 https://mathshistory.st-andrews.ac.uk/Biographies/Lie/ （可作一句旁白）。施图迪、恩格尔 1892 年头一次研究古典群的指数映射，证明 $\mathrm{SL}(n,\C)$ 商掉中心以后（$\mathrm{PSL}$）是满射，恩格尔对别的几族的「证明」后来发现是错的，见 https://www.sciencedirect.com/science/article/pii/S0315086002923578 （维斯特纳 2002 年的史料文章，核稿时只见到摘要；它没有说 $\mathrm{SL}(2,\C)$ 的例外是谁写的）。
- **篇幅风险**：高。超过 130 时，先把 BCH 压成一段，再把抽象的李代数只留定义和一个例子。

### 3.3 `so3-su2` SO(3) 与 SU(2)（第 21 层，约 125 分钟）

- **要回答的问题**：给病人分离血小板的离心机，转盘一刻不停地转。一束软管一头接着人，一头接着转盘，中间没有任何旋转接头。软管为什么不会越拧越紧，绞断？望远镜的电缆明明会一圈圈缠起来（[覆叠空间与道路提升](lesson:math.topology.covering-spaces)）。
- **讲解主线**：
  1. `def-so3-generators`：$L_x$、$L_y$、$L_z$ 写成 $3\times3$ 矩阵，${[L_x,L_y]=L_z}$ 轮换；${(\uv n\cdot\vb L)\vb v=\uv n\times\vb v}$。
  2. `thm-axis-angle`：每个转动都是 ${e^{\theta\,\uv n\cdot\vb L}}$，${0\le\theta\le\pi}$。证：${\det(R-I)=0}$，垂直的平面里用 `orthogonal-matrices#thm-2d-orthogonal`。罗德里格斯公式 ${I+\sin\theta\,N+(1-\cos\theta)N^2}$，${\tr R=1+2\cos\theta}$。
  3. `def-su2-generators`：泡利矩阵当场给出（出处链到量子力学 `spin#def-pauli-matrices`，不在链上），${s_a=-\frac i2\sigma_a}$，${[s_x,s_y]=s_z}$。`thm-same-lie-algebra`：$\su(2)\cong\so(3)$。
  4. 对照表：3.0 的那一张，`def-physicist-generators`。
  5. `thm-su2-to-so3`：把 $\vb x$ 写成 ${\vb x\cdot\boldsymbol\sigma}$，行列式是 $-|\vb x|^2$；${U(\vb x\cdot\boldsymbol\sigma)U\HT=(\Phi(U)\vb x)\cdot\boldsymbol\sigma}$。$\Phi$ 是连续的同态，核正好是 $\{I,-I\}$，满射，${e^{\theta\,\uv n\cdot\vb s}\mapsto e^{\theta\,\uv n\cdot\vb L}}$。所以 ${\SU(2)/\{\pm I\}\cong\SO(3)}$。**证全。**
  6. `thm-su2-explicit`：${e^{\theta\,\uv n\cdot\vb s}=\cos\frac\theta2\,I-i\sin\frac\theta2\,\uv n\cdot\boldsymbol\sigma}$。半角的来历：两边各乘一次。转 $360^\circ$ 得 $-I$。
  7. `thm-double-cover`：$\Phi$ 是二重覆叠（`covering-spaces#def-n-sheeted`）。$R$ 附近的转动写成 $R$ 乘上一个很小的转动，很小的那个取迹为正的 $U$，这样挑就连续，上方正好两片。称呼：「二重覆盖」就是那里的「二重覆叠」，写明一次，术语标 `math.topology.covering-map`。
  8. `thm-not-isomorphic`：$\SU(2)$ 和 $\SO(3)$ 不同构：和每个元素都交换的，前者有两个，后者只有一个。
  9. `thm-full-turn-loop`：$\SO(3)$ 里转一整圈的环路缩不成一点，转两整圈的缩得成。**证全**：相邻两个转动差不到 $180^\circ$ 时，它们之差在 $\SU(2)$ 里取迹为正的那个，一路乘起来，终点是 $I$ 或 $-I$，环路连续变动时它不变；转一圈得 $-I$，不动得 $I$。缩两圈的直接写出来：${Q(s,t)=R_z(t)R_x(s)R_z(t)R_x(-s)}$，$0\le t\le2\pi$，${s=0}$ 是转两圈，${s=\pi}$ 是不动。
  10. 皮带戏法讲准：皮带上每一点的朝向是 $\SO(3)$ 里的一个点，整条皮带是一条道路，两头不许转。「把皮带绕过去」就是连续变动这条道路。所以拧两圈解得开，拧一圈解不开。强调：它说的是普通转动的性质，不是电子的模型。
  11. `def-unit-quaternion` 单位四元数：$\mathbf i,\mathbf j,\mathbf k$ 对应 $-i\sigma_x,-i\sigma_y,-i\sigma_z$，单位四元数的群就是 $\SU(2)$。${\vb v\mapsto q\vb vq^{-1}}$，${q=\cos\frac\theta2+\sin\frac\theta2\,\uv n}$。`thm-quaternion-composition` 合成的公式。好处：四个数、没有万向节锁、乘法不带三角函数；插值见 `geodesics-on-manifolds` p8（旁白）。
- **例题**：例 1 ◆ 回答开头：软管绕成一个环，环以角速度 $\omega$ 转，转盘以 $2\omega$ 转。沿软管写出朝向 $Q(s,t)$，一头恒为 $I$，一头是 $R_z(2\omega t)$，中间处处连续。所以软管每转一轮就回到原样。望远镜的电缆只许绕竖直轴转，用不上 $R_x(s)$，才会越缠越多。例 2 ◆ 卫星上两台相机各认一次星星，报来两个四元数 ${(0.71,0,0,0.70)}$ 和 ${(-0.70,0,0,-0.71)}$。取平均几乎是零，是不是有一台坏了？（没有：$q$ 和 $-q$ 是同一个朝向，先对齐正负号，再平均、除以长度。）
- **图**：SVG 三幅：$\SO(3)$ 画成半径 $\pi$ 的球，对面的边界点是同一点，一圈是一条直径；两圈的环路在球里挪开、缩掉的三步；离心机的转盘、软管环和 $\omega$、$2\omega$。
- **术语**：进表 `rotation-group` 旋转群 rotation group、`double-cover` 二重覆盖 double cover（简介写明就是拓扑的二重覆叠）、`unit-quaternion` 单位四元数 unit quaternion。只加锚点：物理学家的生成元、两组生成元。`pauli-matrices` 用量子力学的 id，按规矩 C 标。
- **题目草案**：
  - p1 简单：把「骰子绕体对角线转一下」存成 $\SU(2)$ 的矩阵，迹是 $1$。转了多少度：$120$。（照 ${1+2\cos\theta}$ 去算会得 $90^\circ$，那是 $3\times3$ 的式子。）
  - p2 简单（多选，B D E）◆：一头钉住的皮带，另一头照下面转，之后不许再转，只许把皮带绕来绕去。哪些解得开：绕竖直轴转一圈；绕竖直轴转一圈，再绕水平轴转一圈；绕竖直轴转三圈；绕竖直轴转四圈；转 $100^\circ$ 再照原路转回。
  - p3 中等 ◆：云台的两根轴本该垂直，装歪了，两根轴的正方向夹 $60^\circ$。绕第一根照右手转 $90^\circ$，再绕第二根照右手转 $90^\circ$。合起来是绕一根轴转多少度，保留四位有效数字：$151.0$。（垂直时是 $120^\circ$。题面一定要写「正方向」和「照右手」：只说两根轴夹 $60^\circ$，正方向夹 $120^\circ$ 也合题意，那时是 $82.82^\circ$。）
  - p4 中等（tuple, exact）◇：1850 年代施莱夫利找全了四维的正立体，比三维多一个，24 个顶点，三维里没有对应的。把顶点写成单位四元数，是 $\pm1,\pm\mathbf i,\pm\mathbf j,\pm\mathbf k$ 和 $\frac12(\pm1\pm\mathbf i\pm\mathbf j\pm\mathbf k)$。它们对应几个不同的转动，其中转 $180^\circ$ 的有几个：$(12,3)$。解答说：正是正四面体的转动，它藏在四维里。
  - p5 难：证明每个转动都是两次 $180^\circ$ 翻转之积。再证明单位四元数都是两个纯的（实部为 0 的）单位四元数之积。两根翻转轴的夹角和转角是什么关系？
  - p6 难 ◇：1843 年 10 月 16 日，哈密顿走过都柏林的布鲁厄姆桥，把 ${\mathbf i^2=\mathbf j^2=\mathbf k^2=\mathbf{ijk}=-1}$ 刻在石头上。他原想让 ${\vb v\mapsto q\vb v}$ 就是转动。（1）$\vb v$ 垂直于轴时它确实转 $\theta$，${q=\cos\theta+\sin\theta\,\uv n}$。（2）$\vb v$ 不垂直时，结果跑出了三维空间，跑到哪里？（3）证明 ${q\vb vq^{-1}}$ 总在三维里，转角却成了两倍。所以 $\mathbf i$ 说的是转 $90^\circ$ 还是 $180^\circ$？
  - p7 思考 ◇：狄拉克讲课时用剪刀和绳子演示这件事，1942 年纽曼为它写了一篇论文，证明别的解法都不行。（1）有人说「拧一圈解不开，是因为没找到窍门」。照本节的证明，怎样回答？（2）绳子换成三根、五根，结论变不变？（3）在平面里画同样的事，转几圈都解不开。差别在哪一步？（4）看完戏法的人说「所以这就证明电子转两圈才复原」。错在哪里？
  - p8 思考 ◆：1971 年，一个叫亚当斯的人为例 1 的装置拿到专利，后来的血液分离机用上了它。（1）坐在软管环上看，转盘和墙各怎样转？为什么速度比一定是 $2$，不能是 $3$？（2）软管没有净的扭转，为什么仍会疲劳断裂？（3）旋转木马上的灯为什么仍用滑环，不用这个办法？
- **误区候选**：「皮带戏法只有拧两圈才能做」（偶数圈都行）；「$U$ 和 $-U$ 是两个不同的转动」；「四元数的四个数里有一个是转角」。
- **留给后面**：转一圈变号的东西有哪些，归 `su2-representations`。
- **史料**：亚当斯 1971 年 6 月 22 日的专利 US 3586413 和 2∶1，见 https://en.wikipedia.org/wiki/Anti-twister_mechanism ；血液分离机的转速核过了：1976 年 2 月申请的 US 4425112 正文写明架子转 $\omega$、转盘转 $2\omega$、软管自转 $-\omega$，不要旋转接头，引的先例里有亚当斯那一件，见 https://patents.google.com/patent/US4425112A/en ；这一类血浆分离用的无密封离心机引它作先例，见 https://uspto.report/patent/grant/4425112 与 https://uspto.report/patent/grant/4113173 ；纽曼 1942 年，见 https://physicsoverflow.org/42030 （二手）；哈密顿，见丙稿 3.1 的来源；罗德里格斯 1840、凯莱 1845，见 https://rotations.berkeley.edu/?p=2701 。施莱夫利的手稿写于 1850 到 1852 年，1901 年才印出全文，见 https://archive.org/stream/theorie-der-vielfachen-kontinuitat/Theorie_der_vielfachen_Kontinuit%C3%A4t_djvu.txt （编者的话；24 个顶点的那一个在书里哪一节，没有翻到）。
- **篇幅风险**：高。超过 130 时，先把第 8 条挪进题目，再把四元数的好处压成一句。

### 3.4 `su2-representations` SU(2) 的不可约表示（第 35 层，约 125 分钟）

- **要回答的问题**：食盐里的钠原子核，状态要四个数来记。重水里的氘核，要三个数。把它们整个转一圈。氘核的三个数原样回来，钠核的四个数却全变了号。有没有一种东西，要四个数来记、拆不开，转一圈又原样回来？
- **讲解主线**：
  1. `def-lie-algebra-representation` 李代数的表示：保持对易子的线性映射。`thm-derived-representation`：群的连续表示 $\rho$ 求导得 $\rho_*$（`lie-algebras#thm-derived-homomorphism`）；$G$ 连通时，不变子空间、不可约、等价两边相同。（记作 $\rho_*$，免得和 `characters` 的对偶、量子力学的撇混。）
  2. 转成物理的样子：${\hat J_a=i\hbar\rho_*(s_a)}$。$\rho$ 是酉表示时它们是厄米的，正是 `angular-momentum#def-general-angular-momentum` 的一组。所以那一节推出的全部能用。`def-weight` 权：$\frac1\hbar\hat J_z$ 的本征值 $m$，每个 $m$ 的重数。
  3. `def-spin-j-representation`：$V_j$ 是两个变量的 $2j$ 次齐次多项式，$2j+1$ 维，${(U\cdot p)(\vb z)=p(U^{-1}\vb z)}$（`representations#def-function-representation`）。**权的方向当场说清**：变量用 $U^{-1}$ 换，所以 $z_2$ 对应 $\ket\uparrow$、$-z_1$ 对应 $\ket\downarrow$，$z_1^az_2^b$ 的权是 ${m=\frac{b-a}2}$，最高一级是 $z_2^{2j}$，不是 $z_1^{2j}$。例：$j=0,\frac12,1$ 写开；$V_{1/2}$ 和 $\C^2$ 等价，$V_1$ 和 $\C^3$ 上的转动等价。
  4. `thm-spin-j-irreducible`：权是 $-j,\dots,j$ 各一次，不可约。**证全**：不变子空间里取一个向量，反复升到只剩最高的一项，再降回来。
  5. `def-average-over-su2`：$\SU(2)$ 是 $S^3$，左乘、右乘都是 $\R^4$ 的转动，所以在球面上按面积取平均，和左右乘无关。面积就用单位球里的四重积分除以体积（三重积分的直接推广）。把丙的「$\frac1{|G|}\sum$」换成它。交代一句：一般的紧群也有这样唯一的平均，叫哈尔测度，这里不证，也不用。
  6. `thm-su2-completely-reducible`：$\SU(2)$ 连续的有限维表示都等价于酉表示，都完全可约。照 `maschke-theorem#thm-averaging` 逐字搬，指出换掉的只有求和。
  7. `thm-su2-classification`：每个连续的有限维不可约表示恰好等价于一个 $V_j$。**证全**：化成酉的，有限维就有本征向量，用 `angular-momentum#thm-angular-spectrum`、`#thm-angular-ladder-coefficients` 得到一架梯子，它是不变的，就是全部。
  8. `thm-simply-connected-lift`（只叙述）：$G$ 单连通时，李代数的每个有限维表示都来自群的表示。这里不证，也用不着：$V_j$ 已经直接写在群上了。「单连通」不在链上，按规矩 C 标，不拿来推理。
  9. `thm-half-integer-not-so3`：$-I$ 在 $V_j$ 上是 $(-1)^{2j}$。所以 $V_j$ 能当 $\SO(3)$ 的表示，当且仅当 $j$ 是整数。回答开头：四维的拆不开的只有 $V_{3/2}$，一定变号。旁白：量子状态差一个相位不要紧，所以自然界用得上半整数。
  10. `thm-su2-character`：转 $\theta$ 的特征标 ${\chi_j(\theta)=\sum_me^{-im\theta}=\frac{\sin((2j+1)\frac\theta2)}{\sin\frac\theta2}}$。**证全**，几何级数。$\theta\to0$ 时是 $2j+1$。
  11. `thm-weyl-integral`：只看转角的函数，在 $\SU(2)$ 上的平均是 ${\frac1\pi\int_0^{2\pi}f(\theta)\sin^2\frac\theta2\,\dd\theta}$。理由：$S^3$ 上离 $I$ 同样远的点是一个球面，半径 $\sin\frac\theta2$。由它，$\chi_j$ 两两正交、长度是 1，就是正弦函数的正交。对照丙的 `thm-first-orthogonality`。
  12. `thm-weights-determine`：两个表示等价，当且仅当各个 $m$ 的重数相同；$V_j$ 的份数等于 ${m=j}$ 的重数减去 ${m=j+1}$ 的重数。
- **例题**：例 1 写出 $V_{3/2}$ 上绕 $z$ 轴、绕 $y$ 轴转 $180^\circ$ 的 $4\times4$ 矩阵，验平方是 $-I$。例 2 ◆ 一张没有名字的谱：在磁场里数出 $m$ 的重数 ${1,2,3,3,2,1}$（$m=\frac52,\dots,-\frac52$），拆成 $V_{5/2}$、$V_{3/2}$、$V_{1/2}$ 各一份。
- **图**：SVG，$S^3$ 的示意：竖直方向是转角，$I$ 在顶上，$-I$ 在底下，各层圆圈大小按 $\sin\frac\theta2$；右边是 $j=\frac12,1,\frac32$ 的 $\chi_j$ 曲线（可用 `function-plot`，横轴 $0$ 到 $4\pi$）。
- **术语**：进表 `lie-algebra-representation` 李代数的表示 representation of a Lie algebra、`weight` 权 weight、`spin-j-representation` 自旋$j$的表示 spin-$j$ representation、`haar-measure` 哈尔测度 Haar measure。只加锚点：外尔积分公式、$\SU(2)$ 上的平均。
- **题目草案**：
  - p1 简单（多选，A B E）：$\SU(2)$ 的哪些表示能当成 $\SO(3)$ 的表示：7 维的不可约表示；$V_1\oplus V_2$；4 维的不可约表示；$V_{1/2}\oplus V_{3/2}$；平凡表示。
  - p2 简单（exact）：一个表示里，${m=0}$ 出现 5 次，${m=1}$ 出现 4 次，${m=\frac12}$ 出现 3 次，别的没有告诉你。它拆成几个不可约表示：$8$。（线索看着不够，其实够：每架整数的梯子恰好占一个 ${m=0}$。）
  - p3 中等 ◆：骰子盒在太空里翻滚，朝向完全随机，各种转动机会均等。它离出发时的朝向，平均差多少度（只算 $0$ 到 $180$ 的那个角），保留四位有效数字：$126.5$。（直觉说 $90^\circ$。转得少的转动，本来就少。不超过 $90^\circ$ 的只有 $18\%$，写在解答里。）
  - p4 中等（tuple, exact）◇：1929 年贝特算晶体里的离子，遇到电子数是奇数的，转一圈变号，24 个旋转不够用。他把「转一圈」当成一个新元素加进去。稀土离子的 ${J=\frac52}$、$\frac72$ 两级放进立方晶体，各分成几级：$(2,3)$。（用 $\frac1{24}\sum|\chi|^2$ 得 $2$、$3$；再说明每一份只出现一次。给出立方体五类旋转的个数和转角。）
  - p5 难：证明 $V_j$ 的特征标两两正交、长度是 1，再证明特征标相同的两个表示等价。只许用外尔积分公式和完全可约。
  - p6 难 ◇：1932 年马约拉纳想出一种画法：自旋 $j$ 的状态，画成球面上的 $2j$ 颗星。（1）$2j$ 次的齐次多项式总能分解成 $2j$ 个一次式；每个一次式对应自旋 $\frac12$ 的一个方向。（2）证明状态转一下，全部的星跟着一起转。（3）${j=1}$ 时，沿 $z$ 轴读到 0 的状态是哪两颗星？钠核有没有一种状态，三颗星摆成正三角形？转 $120^\circ$ 以后它变成什么？（方向和一次式的对应在题干里写明，链到 `spin#thm-spin-direction` 注明出处。）
  - p7 思考 ◇：1897 年赫尔维茨对转动求平均，1924 年舒尔用它推出完全可约，1925 年外尔推广到不紧的群。$\mathrm{SL}(2,\R)$ 不紧，没有总量有限的平均。（1）整数加法群上，完全可约真的坏掉（回指 `irreducible-representations`）。$\mathrm{SL}(2,\R)$ 却没有坏。（2）设已知它的每个有限维表示都能写到李代数上，再乘上复数。复的迹零矩阵里也藏着 $\su(2)$。顺着说下去，外尔的「酉技巧」是怎样绕过去的？（3）这用到了哪条没有证的定理？
  - p8 思考 ◇：1920 年代末，许多物理学家不肯学群论，管它叫「群瘟」。1929 年斯莱特用行列式重算了原子光谱，不提群，大家松了一口气。（1）`angular-momentum` 的升降算符没有提群，它推出了什么，没有推出什么？（2）本节多说的三件事（没有别的表示；都拆得开；半整数当不了 $\SO(3)$ 的表示），哪一件非有群不可？（3）你会站在哪一边？
- **误区候选**：「李代数的表示都是群的表示」；「自旋 $j$ 的不可约表示不止一种，相位可以不同」（等价就算同一个）；「半整数自旋违反对称性」。
- **留给后面**：球面上的函数归 `spherical-harmonics-so3`；两个 $V_j$ 相乘归 `clebsch-gordan`，这里不提。
- **史料**：赫尔维茨 1897、舒尔 1924、外尔的酉技巧、卡西米尔和范德瓦尔登 1935，见 https://en.wikipedia.org/wiki/Unitarian_trick 、https://msp.org/pjm/2012/260-2/pjm-v260-n2-p14-s.pdf ；外尔 1925 年三篇，见 https://ar5iv.labs.arxiv.org/html/math/0409571 ；「群瘟」是谁先说的说法不一（薛定谔、埃伦费斯特都有人提），见 https://ncatlab.org/nlab/show/Gruppenpest ，没查到出自泡利，正文不写名字；维格纳的书 1931 年德文、1959 年英文，见 https://link.springer.com/chapter/10.1007/978-3-662-02781-3_2 ；马约拉纳的画法在《在变化的磁场里取向的原子》里（《新实验》第 9 卷 43 到 50 页，1932 年），他只用几行带过，见 https://link.springer.com/chapter/10.1007/978-3-030-23509-3_8 与 https://arxiv.org/pdf/2601.20922 （见到的是搜索摘要）。
- **篇幅风险**：高，最可能超 130。先把第 8 条压成两句，再把外尔积分公式的推导挪进 p5。

### 3.5 `spherical-harmonics-so3` SO(3) 的表示与球谐函数（第 36 层，约 95 分钟）

- **要回答的问题**：天空里有大爆炸留下的微波，各个方向的温度差十万分之几。把最粗的花样拆出来，是五个数。两个小组用同一份数据，只是北极取得不同，五个数一个也对不上。怎样看出他们量的是同一片天？
- **讲解主线**：
  1. 先例子：$Y_1^m$ 就是 $x,y,z$ 的组合，换轴时像箭头的三个分量那样混。
  2. `def-sphere-representation`：${(R\cdot f)(\uv n)=f(R^{-1}\uv n)}$，和 `symmetries#def-rotation-operator` 是同一个。
  3. `thm-hl-invariant`：$H_l$ 是 $l$ 次齐次调和多项式在球面上的值（`spherical-harmonics#thm-harmonic-polynomials`）。转动不改次数，也和 $\Delta$ 交换，所以 $H_l$ 不变。
  4. `thm-hl-irreducible`：$H_l$ 上 ${\hat L_a=i\hbar\rho_*(L_a)}$（`symmetries#thm-angular-momentum-generates`），由 `angular-momentum#thm-orbital-angular-momentum` 它是 $V_l$，$Y_l^m$ 正是权为 $m$ 的那组基。
  5. `thm-sphere-decomposition`：球面上次数不超过 $N$ 的多项式，正好是 ${H_0\oplus H_1\oplus\dots\oplus H_N}$，每个整数自旋恰好一次。（拆得开是链上 `spherical-harmonics` p5（3）证过的，只引；这里新说的是「各一次」。）足够光滑的函数照 `spherical-harmonics#thm-sh-expansion` 展开。
  6. 为什么只有整数：转一圈，点回到原处，函数的值也回来，$-I$ 只能是 1。整数一个不缺，半整数一个没有。对照 `angular-momentum` p6：那里只排除了 ${l=\frac12}$，这里一次说完。措辞照那一节的审查提醒：不说「半整数的不是一组角动量算符」。
  7. `def-rotation-matrix-elements` 转动的矩阵元：${U\ket{j,m}=\sum_{m'}D^j_{m'm}(U)\ket{j,m'}}$（维格纳 $D$ 矩阵）。绕 $z$ 轴是对角的；${D^l_{00}=P_l(\cos\beta)}$，$\beta$ 是新旧轴的夹角。
  8. `thm-rotational-invariants`：${\sum_m|a_{lm}|^2}$ 和轴无关。回答开头：比这一个数。
  9. `thm-commuting-operators-on-sphere`：和一切转动交换的线性算符，在每个 $H_l$ 上只是乘一个数（舒尔引理）。例：$\Delta_S$ 是 $-l(l+1)$；用圆形的光圈把花样抹匀，每个 $l$ 各乘一个数。注意：换到有几份同样 $V_l$ 的空间（带径向部分）就只是块。
- **例题**：例 1 ◆ 天空的四极花样是 ${2z^2-x^2-y^2}$，只有 $a_{20}$ 不为零，取作 1。改用和 $z$ 轴夹 $45^\circ$ 的轴作北极，写出新的五个数，验平方和不变：大小依次是 $0.3062$、$0.6124$、$0.2500$、$0.6124$、$0.3062$，平方和是 1（正负号看新的 $x$ 轴往哪边取）。（不用转到 $x$ 轴：那是链上 `associated-legendre` p8（1）。）例 2 ◇ 1980 年代初，斯坦哈特、纳尔逊、龙凯蒂问：液体急冷时，每个原子四周是不是悄悄排成了二十面体？拿什么去量？用 60 个旋转的特征标数出 $H_l$ 里不动的函数：$l=1$ 到 $5$ 都没有，${l=6}$ 恰好一个。所以要量 ${l=6}$。
- **图**：SVG，两行 ${l=2}$ 的球：上行以 $z$ 为轴的五个，下行同一个花样分别用两根轴拆开的系数条形图，条形不同，平方和的条一样高。
- **术语**：进表 `wigner-d-matrix` 维格纳$D$矩阵 Wigner D-matrix、`angular-power-spectrum` 角功率谱 angular power spectrum（$C_l=\frac1{2l+1}\sum|a_{lm}|^2$）。只加锚点：球面函数上的表示。
- **题目草案**：
  - p1 简单（tuple, exact）◆：地球重力场模型 EGM2008 把起伏按球谐函数展开，$l$ 从 $0$ 到 $2159$ 全都用上。一共几个系数？把坐标轴换一换，一个 ${l=2159}$ 的新系数最多要用几个旧系数去算：$(4665600,\,4319)$。
  - p2 简单（多选，C D）：换轴以后：每个 $|a_{lm}|$ 都不变；${l=2}$ 的五个标准函数两两能靠转动互相变成；${l=2}$ 的新系数只和旧的 ${l=2}$ 的五个有关；和一切转动交换的线性算符，在 ${l=2}$ 的五维空间里只能是乘一个数；${l=2}$ 里有一个不为零的函数怎样转都不变。
  - p3 中等 ◇：1958 年安德鲁等人量固体的核磁共振，谱线糊成一片。糊的原因是一项正比于 ${3\cos^2\beta-1}$ 的作用。他们让样品绕一根斜轴飞快地转，谱线就清楚了。斜轴和磁场夹多少度，保留四位有效数字：$54.74$。（用 $D^2_{00}$ 说明为什么一个角就够。）
  - p4 中等（exact）：立方体的 24 个旋转下，$H_1$、$H_2$、$H_3$ 里都没有不动的函数，$H_4$ 里有一个，就是丙稿 `maschke-theorem` 铁的那一种。$H_{12}$ 里线性无关的不动函数有几个：$2$。给出五类旋转的转角和个数。
  - p5 难：球面上的抹匀：${(Bf)(\uv n)=\int K(\uv n\cdot\uv n')f(\uv n')\,\dd a'}$。证明它和转动交换，在 $H_l$ 上乘的数是 ${2\pi\int_{-1}^1K(t)P_l(t)\,\dd t}$。取 $K$ 是半球的平均，看哪些 $l$ 完全看不见。（回指 `spherical-harmonics` p7，那里是大圆，这里是一般的核。）
  - p6 难 ◇：1929 年嘉当不用解微分方程，由转动群直接得到球函数。照他的路：设 $W$ 是球面上函数的一个有限维不变子空间，不为零。证明 $W$ 里总有绕 $z$ 轴转不变、在北极不为零的函数；$W$ 不可约时，这样的函数不计倍数只有一个。由此说明 $H_l$ 不可约，没有用升降算符。（「只有一个」不能一句带过，写稿时照这条路：$f$ 在 $W$ 里、绕 $z$ 轴转不变，把它转到以 $\uv n$ 为轴，记作 $f_{\uv n}$；${T_fg(\uv n)=\langle f_{\uv n},g\rangle}$ 把 $W$ 送进 $W$ 的共轭，和转动交换，$f\ne0$ 时不是零。由舒尔引理，这样的映射至多差一个倍数，所以 $f$ 也是。最后一问只要前一半，加上 $H_l$ 里绕 $z$ 轴不变的只有 $P_l$ 的倍数。）
  - p7 思考 ◇：氢原子第 $n$ 级有 $n^2$ 个状态，转动只解释得了一个 $l$ 的 $2l+1$ 个。1935 年福克发现，背后是四维空间的转动。（1）验 ${1+3+\dots+(2n-1)=n^2}$。（2）四维转动的李代数是两份 $\su(2)$（当已知）。$V_j$ 和 $V_j$ 配在一起是几维，$n$ 和 $j$ 是什么关系？（3）「对称的只有转动」这个判断错在把什么当成了全部？换成别的吸引力，$n^2$ 还在不在？
  - p8 思考 ◆：天空的四极起伏实测只有理论的约五分之一（核过，史料里 2311.06196 的摘要就这样说）。宇宙学家没有因此扔掉理论。（1）理论给的是每个 $a_{2m}$ 的平均平方。我们手里只有几个 $a_{2m}$？估出的平均平方，相对误差约 $\sqrt{\frac25}$，也就是六成（正态的，当已知）。（2）为什么 $l$ 大的就准？（3）造更好的望远镜有没有用？（4）换一组坐标轴，能不能多凑几个数？
- **误区候选**：「换了轴，$m$ 只是换了编号」；「和转动交换的算符，在带径向的空间里也只是一个数」。
- **留给后面**：一份配一份合起来怎样拆，归 `clebsch-gordan`；球谐函数当算符用，归 `wigner-eckart`。
- **史料**：魔角 $54^\circ44'$，见 https://www.nature.com/articles/1831802a0.pdf 与 https://en.wikipedia.org/wiki/Magic_angle_spinning ；二十面体在 ${l=6}$ 才出现，见 https://nelson.hsites.harvard.edu/publications/icosahedral-bond-orientational-order-supercooled-liquids 与 https://arxiv.org/pdf/cond-mat/0602239 ；四极偏低，见 https://arxiv.org/pdf/2311.06196 。福克 1935 年在《物理学杂志》第 98 卷 145 页，见 https://arxiv.org/pdf/2305.18229 ；EGM2008 完整到 2159 次，另有一部分到 2190 次（所以 p1 要写「只算 2159 次以内、全部用上的」），见 https://topex.ucsd.edu/pub/sandwell/NGA_proposal/EGM2008-pip.pdf 。嘉当 1929 写稿时核，核稿时没有搜到。
- **篇幅风险**：低。

### 3.6 `clebsch-gordan` 克莱布什-戈尔丹分解（第 37 层，约 100 分钟）

- **要回答的问题**：1952 年，芝加哥的费米小组让 π 介子去撞质子。带正电的 π 被质子散射的机会，差不多是带负电的三倍。那时谁也不懂核力，算不出一个散射有多强。可是「三倍」却有人事先料到。不懂力，怎么算得出比？
- **讲解主线**：
  1. 先例子：两个自旋 $\frac12$，特征标 ${(2\cos\frac\theta2)^2=1+(1+2\cos\theta)}$，一眼看出一份 ${j=0}$、一份 ${j=1}$。`adding-angular-momenta` 花一节写出的单态、三重态。
  2. `thm-tensor-derivative`：$\rho\otimes\rho'$ 求导是 ${\rho_*(X)\otimes I+I\otimes\rho'_*(X)}$。所以「总角动量是两份相加」不是另外的假设，是同一个转动同时动两边。
  3. `thm-clebsch-gordan`：${V_{j_1}\otimes V_{j_2}\cong\bigoplus_jV_j}$，$j$ 从 $|j_1-j_2|$ 到 $j_1+j_2$ 隔 1，各一次。**一行证**：设 ${j_1\ge j_2}$，$\chi_{j_1}\chi_{j_2}$ 把 $\chi_{j_2}$ 写成 $\sum_me^{-im\theta}$ 乘进 $\chi_{j_1}$ 的分子，正弦两两收成 ${\sin((2j+1)\frac\theta2)}$。再由 `thm-weights-determine`。
  4. `thm-coupling-complete` 还账：由第 3 条推出 `adding-angular-momenta#thm-angular-momentum-addition` 的每一句：$\hat J^2$ 的本征值、每个 $j$ 一架梯子、$\ket{j,m}$ 不计相位唯一、合起来是正交规范基。逐句对。
  5. `thm-highest-weight-polynomial`：写成多项式，$V_j$ 的最高一级是 ${z_2^{2j_1-k}w_2^{2j_2-k}(z_1w_2-z_2w_1)^k}$，${j=j_1+j_2-k}$。（照 3.4 第 3 条的作用，$z_2$ 的权是 $+\frac12$、$z_1$ 是 $-\frac12$；写成 $z_1$、$w_1$ 的那一个是最低一级。）${z_1w_2-z_2w_1}$ 在 $\SU(2)$ 下不变。系数由展开读出，相位照那一节的约定。白话：每配掉一对，$j$ 少 1。
  6. `thm-invariant-pairing`：${V_{j_1}\otimes V_{j_2}}$ 含不变量，当且仅当 ${j_1=j_2}$，而且只有一个。对调两份，$j$ 是整数时不变号，半整数时变号。所以总自旋为 0 的两个自旋 $\frac12$ 是反对称的。
  7. `thm-symmetric-square-su2`：$\Sym^2V_j$ 是 ${2j,2j-2,\dots}$，$\Lambda^2V_j$ 是 ${2j-1,2j-3,\dots}$（`tensor-products#thm-square-characters`）。用在两个一样的粒子上（旁白，回指 `identical-particles`）。
  8. `thm-spin-half-power`：$n$ 个自旋 $\frac12$ 合成 $j$，有 ${\binom n{n/2-j}-\binom n{n/2-j-1}}$ 份。图是「不许走到零以下的走法」。
  9. 边界情况：一份换成 $\SO(3)$ 的整数自旋，结论照旧；一整一半，出来的都是半整数。系数本身要查表，这里不多算。
- **例题**：例 1 两支箭头相乘：${V_1\otimes V_1=V_0\oplus V_1\oplus V_2}$，九个乘积 $a_ib_j$ 拆成点积（1）、叉积（3）、对称而迹为 0 的（5）。量子力学之外的同一件事：转动惯量、应力都拆成 ${1+5}$。例 2 ◇ 回答开头。海森伯 1932 年把质子、中子看成同一种粒子的两个状态，也用 $\SU(2)$ 来管，叫同位旋。质子、中子是 $V_{1/2}$，三种 π 是 $V_1$。力不分电荷，就是和这个 $\SU(2)$ 交换。设那个能量上只有总同位旋 $\frac32$ 管事，算出 ${\pi^+\mathrm p}$、${\pi^-\mathrm p}$ 弹开、${\pi^-\mathrm p}$ 换电荷的比 ${9:1:2}$，合起来 ${9:3}$。
- **图**：SVG，平面格点：横轴 $m_1$，纵轴 $m_2$，${j_1=2}$、${j_2=1}$ 的 15 个点，斜线标 $m$，三层「钩形」各对应 ${j=3,2,1}$。
- **术语**：进表 `clebsch-gordan-decomposition` 克莱布什-戈尔丹分解 Clebsch–Gordan decomposition、`isospin` 同位旋 isospin。`clebsch-gordan-coefficient` 是量子力学的 id，链上学过，不标，只括注。
- **题目草案**：
  - p1 简单（tuple, exact）◆：原子的外层有一个 d 电子（${l=2}$）、一个 f 电子（${l=3}$）。不计自旋，总的轨道角动量 $L$ 有几种，一共几个状态：$(5,35)$。
  - p2 简单（多选，A B）：$j_1$、$j_2$ 任取：$V_{j}\otimes V_{j}$ 总含一份不变量；两份都是半整数时，分出来的都是整数；三个自旋 $\frac12$ 合成 $\frac12$ 只有一份；${j_1\ne j_2}$ 时也可能含不变量；分出来的份数总是 $2j_1+1$。
  - p3 中等（exact）◇：1932 年，鲁默、特勒、外尔给化学家一条画法：电子围成一圈，两两连线配成自旋为 0 的对，线不许交叉，画出来的就正好够用。六个电子（苯）是 5 种，两种凯库勒的、三种杜瓦的。八个电子围一圈，有几种：$14$。（既可以数线，也可以用第 8 条。）
  - p4 中等 ◇：1950 年代检验同位旋的一个实验：质子撞氘核，有时得到氚核和 $\pi^+$，有时得到氦-3 核和 $\pi^0$。氘核的同位旋是 0，氚核和氦-3 核合成 $V_{1/2}$。不管力的细节，前一种的机会是后一种的几倍：$2$。（2000 年的精密实验得 $2.11\pm0.08$。）
  - p5 难：证明第 8 条的式子。（一种办法用特征标 ${(2\cos\frac\theta2)^n}$，一种办法用走法的反射。）
  - p6 难 ◇：克莱布什、戈尔丹 1860 年代没有量子力学，他们问的是：二次式 ${ax^2+2bxy+cy^2}$ 作行列式为 1 的线性换元时，哪些由系数凑成的量不变？（「行列式为 1」不能省，不然 ${b^2-ac}$ 要乘上行列式的平方。）（1）证明 ${b^2-ac}$ 不变，它就是 $\Sym^2V_1$ 里那一份 $V_0$。（2）两个二次式还有一个共同的不变量，用第 6 条写出来。（3）它等于 0 时，两对根有什么特别的关系？（四个根的交比是 $-1$，答到「一对根把另一对调和分开」或写出式子即可。）
  - p7 思考 ◇：氘核由一个质子、一个中子粘成，自旋是 1。两个中子、两个质子却粘不住。1932 年以后的人用同位旋把三件事说成一件事。（1）把核子看成一种粒子，对调两个，自旋、同位旋、空间合起来必须变号。空间部分对称、自旋是 1，同位旋只能是几？（2）两个中子的同位旋是几，自旋就只能是几？（3）所以「两个中子粘不住」和「质子中子自旋相反时粘不住」是什么关系？（4）质子、中子质量差千分之一，带的电也不同，这种「对称」还算数吗？
  - p8 思考 ◆：两支长短不同的箭头随便乱指。经典地看，总和的长度取哪些值机会大？（1）由 $V_j$ 的维数，${j}$ 出现的机会正比于 $2j+1$。（2）$j_1$、$j_2$ 很大时，证明「总和长度的平方」在最小和最大之间均匀分布。（3）直接用两支箭头的夹角再证一次。（4）为什么两边对得上，不是巧合？
- **误区候选**：「最大是相加，最小是 0」；「同位旋是一种自旋，和角动量能相加」；「不变量只有点积这一种」。
- **留给后面**：算符也有这样的下标，归 `wigner-eckart`；三个以上粒子的对称型归丙的 `young-diagrams`（同一波，不引）。
- **史料**：芝加哥的实验、布吕克纳 1952 年的解释，见 https://arxiv.org/pdf/2503.07866 ；正 π 约是负 π 的三倍、${\pi^-\mathrm p}$ 含三分之一的 $\frac32$，见 https://d.lib.msu.edu/etd/27569/OBJ/download ；鲁默图，见 https://arxiv.org/pdf/1808.04366 ；$2.11\pm0.08$，见 https://arxiv.org/abs/nucl-ex/0011019 ；戈尔丹 1868 年和两人的合作，见 https://mathshistory.st-andrews.ac.uk/Biographies/Gordan/ 。鲁默、特勒、外尔 1932 年在《格丁根通报》第 499 页，见 https://physicstoday.aip.org/letters/georg-rumer-a-microbiography ；p4 的实验 1957 年做过一次，太粗，比值落在 $2.0$ 到 $2.6$ 之间的机会是一半，见 https://scilit.com/publications/0e4f9ff8bdcb687c4b7fbee921a99c5c ；海森伯 1932 年写稿时核；费米小组的原始毫巴数没打开，正文只写「约三倍」。
- **篇幅风险**：低。

### 3.7 `wigner-eckart` 维格纳-埃卡特定理（第 38 层，约 105 分钟）

- **要回答的问题**：氘核有三个自旋状态。它的电荷不是圆的，要说清形状，照公式得算五个量、每个在三个状态之间各有九个数，一共 45 个。1939 年拉比小组的论文却只报了一个数，就说量完了。另外 44 个去了哪里？质子为什么一个也不用报？
- **讲解主线**：
  1. 先例子：氢的 2p 到 1s，$x$、$y$、$z$ 配三个 $m$，九个积分，`radiative-transitions` 例 1 只算了一个。另外八个全由转动定出来。
  2. `def-tensor-operator` $k$ 阶张量算符：$2k+1$ 个算符 $\hat T^k_q$，转动下像 $V_k$ 的基那样变，${U\hat T^k_qU^{-1}=\sum_{q'}D^k_{q'q}(U)\hat T^k_{q'}}$。`thm-tensor-operator-commutators`：等价于 ${[\hat J_z,\hat T^k_q]=\hbar q\hat T^k_q}$ 和升降的那两条。
  3. 例子和反例：${k=0}$ 是和转动交换的算符，例如能量；${k=1}$ 是矢量，`def-spherical-components` ${\hat V_0=\hat V_z}$、${\hat V_{\pm1}=\mp\frac1{\sqrt2}(\hat V_x\pm i\hat V_y)}$；$r^kY_k^q$ 当乘法算符是 $k$ 阶的。反例：${\hat x\hat y}$ 单独一个不是。
  4. `thm-wigner-eckart`：${\mel{\alpha'j'm'}{\hat T^k_q}{\alpha jm}=\braket{jm;kq}{j'm'}\,\langle\alpha'j'\|\hat T^k\|\alpha j\rangle}$。`def-reduced-matrix-element` 约化矩阵元：和 $m,m',q$ 都无关的那个数。**证全**：${\vb e_q\otimes\ket{jm}\mapsto\hat T^k_q\ket{jm}}$ 是交缠算子，投到 $V_{j'}$ 上；$V_{j'}$ 在 ${V_k\otimes V_j}$ 里至多一份，由舒尔引理只剩一个数。写明约定：有的书另除 $\sqrt{2j'+1}$，查表先看它用哪一种。系数里 $j$ 在前、$k$ 在后，次序对调会多出 ${(-1)^{j+k-j'}}$，全节只用这一种次序。
  5. 读法：前一个因子是几何，后一个是物理。不用算就知道的，和非算不可的，在这里分家。
  6. `thm-tensor-selection-rules`：矩阵元不为零，就有 ${|j-k|\le j'\le j+k}$、${m'=m+q}$。边界情况：不说「满足就不为零」。
  7. 接 `radiative-transitions#thm-dipole-selection`：${k=1}$ 只推出 ${\Delta l=0,\pm1}$，而且 0 到 0 不行；去掉 ${\Delta l=0}$ 还要宇称。那里用球谐函数的恒等式一次证完，这里看清两条各来自哪种对称。原子有许多电子、带上自旋时，换成 $J$ 照样成立。
  8. `thm-projection`：同一个 $j$ 之内，任何矢量算符都是 $\hat{\vb J}$ 的倍数，倍数是 ${\frac{\expval{\hat{\vb V}\cdot\hat{\vb J}}}{\hbar^2j(j+1)}}$。朗德因子一行就出来（`zeeman-effect` p5 用手推过，链过去，不重做）。
  9. `thm-multipole-bound`：自旋 $j$ 的东西，没有 ${k>2j}$ 的静止的多极矩。自旋 $\frac12$ 没有四极矩，自旋 0 连偶极矩也没有。
  10. 用不上的时候：磁场强到把不同的 $j$ 混起来；转动对称被晶体破坏（改用点群，丙的 `tensor-products`）。
- **例题**：例 1 ◇ 氘核：${j=1}$、${k=2}$，对角的矩阵元正比于 ${3m^2-j(j+1)}$，是 $1,-2,1$。写出全部 45 个怎样由一个数定下。说清「氘核的四极矩是 $0.286\,\mathrm{fm^2}$」指 ${m=1}$ 时的那个（数写稿时核）。例 2 ◇ 质子由两个 u、一个 d 夸克合成自旋 $\frac12$，两个 u 的自旋合成 1。用投影定理求磁矩：${\mu_{\mathrm p}=\frac43\mu_u-\frac13\mu_d}$，中子对调。取 ${\mu_u=-2\mu_d}$，比是 $-\frac23$，实测 $-0.685$。
- **图**：SVG，${j=1}$、${j'=2}$ 的两排横线（3 级、5 级），连线分三种方向（$q=-1,0,1$），粗细按系数平方；旁边写「乘同一个数」。
- **术语**：进表 `tensor-operator` 张量算符 tensor operator、`reduced-matrix-element` 约化矩阵元 reduced matrix element、`wigner-eckart-theorem` 维格纳-埃卡特定理 Wigner–Eckart theorem、`projection-theorem` 投影定理 projection theorem。只加锚点：球分量。
- **题目草案**：
  - p1 简单（多选，C E）：孤立的原子或原子核，说的都是初末态里 $j$ 的变化或静止的矩：电偶极辐射从 ${j=0}$ 到 ${j=0}$；电偶极辐射从 ${j=\frac12}$ 到 ${j=\frac52}$；电偶极辐射从 ${j=1}$ 到 ${j=1}$，宇称相反；自旋 $\frac12$ 的核有电四极矩；自旋 1 的核有电四极矩。哪些没有被转动对称禁止。
  - p2 简单（tuple, exact）◆：${j=2}$ 的一级落到 ${j'=3}$ 的一级，宇称相反，电偶极辐射。$m$、$q$、$m'$ 全配起来有几个矩阵元？其中 ${m'=m+q}$ 的几个？要知道全部，至少得算几个：$(105,15,1)$。
  - p3 中等 ◆：钠原子被激光送到 $3\mathrm p_{3/2}$、${m=\frac12}$，落回 $3\mathrm s_{1/2}$。落到 ${m=\frac12}$ 的机会是多少，保留三位有效数字：$0.667$。（放出的光沿 $z$ 振动。给出两个自旋的系数表，或由最高一级降一次。）
  - p4 中等 ◇：最强的磁铁里常掺镝。镝离子的外层 9 个 f 电子合成 ${L=5}$、${S=\frac52}$、${J=\frac{15}2}$，自旋的 g 因子取 2。1925 年洪德照这个办法算出整排稀土离子的磁矩 ${g_J\sqrt{J(J+1)}}$，以玻尔磁子为单位。镝的是多少，保留四位有效数字：$10.65$。（量到约 $10.6$，核过。朗德因子的一般式子在 `zeeman-effect`，不在链上：题面给出磁矩算符正比于 ${\hat{\vb L}+2\hat{\vb S}}$，$g_J$ 说明是它在 $\hat{\vb J}$ 上的倍数，由投影定理自己算，得 $\frac43$。）
  - p5 难：证明定义里的两种说法等价：一头对 $U$ 求导，另一头用 $\SU(2)$ 的元素都是指数。再证明两个张量算符用克莱布什-戈尔丹系数合起来，仍是张量算符。
  - p6 难 ◇：1953 年，霍伊尔断定碳-12 有一个激发态，不然恒星造不出碳。后来在 $7.65\,\mathrm{MeV}$ 处找到了它，自旋 0、宇称偶，和基态一样。（1）放出一个光子的作用，不管电的、磁的，都是 ${k\ge1}$ 的张量算符（当已知）。证明它不能放一个光子直接落到基态。（2）$4.44\,\mathrm{MeV}$ 处有一个自旋 2、宇称偶的态。它怎样落得下来？（3）另有一条路是放出一个电子和一个正电子，为什么那不受（1）管？
  - p7 思考 ◇：1950 年，珀塞尔和拉姆齐问：中子有没有电偶极矩？大家都说当然没有，宇称不许。他们说，这话没有人验过。（1）中子自旋 $\frac12$。由投影定理，它要是有电偶极矩，只能朝哪里？（2）对着原点翻转、把运动倒着放，$\hat{\vb J}$ 和电偶极矩各变不变号？（3）水分子明明有电偶极矩，为什么不算反例？（4）他们 1957 年发表的上限是 $5\times10^{-20}\,e\cdot\mathrm{cm}$，今天的上限 $1.8\times10^{-26}\,e\cdot\mathrm{cm}$（2020 年）约是它的三百万分之一，量到的仍是零。量一个零，为什么有人一量七十年？
  - p8 思考 ◆：核磁共振里，氮-14 的谱线常常宽得看不见，氮-15 的又细又尖。氮-14 占天然氮的 $99.6\%$，做蛋白质的人却肯花大价钱换成氮-15。两种核的自旋是 1 和 $\frac12$。（1）电场不均匀时，谁会被扯动？（2）为什么溶液里分子翻滚得越快，氮-14 的线反而越细？（只要求说出「平均掉」的方向。）（3）同一个道理，为什么常用氢-1、碳-13、磷-31？
- **误区候选**：「选择定则满足，跃迁就一定发生」；「约化矩阵元是矩阵元的平均」；「原子核的电荷总是圆的」。
- **留给后面**：无。
- **史料**：氘核四极矩 1939 年 2 月，见 https://www.nature.com/articles/144476a0 与 https://journals.aps.org/pr/issues/55/3 ；霍伊尔态 $0^+$、$7.654\,\mathrm{MeV}$ 和经 $4.44\,\mathrm{MeV}$ 的级联、正负电子对，见 https://arxiv.org/pdf/2401.18026 ；珀塞尔、拉姆齐 1950 年和 1957 年的上限，见 https://inspirehep.net/files/00a7a90375230502d2160d72dca33a3b 与 https://physics.umd.edu/~beise/public/TomLangford/TomPaper-EJBedits-29Nov.pdf ；$-\frac23$ 与 $-0.685$，见 https://arxiv.org/pdf/hep-ph/9301246 。氘核四极矩的今值 $0.285699(24)\,\mathrm{fm^2}$（2020 年），四舍五入是 $0.286$，见 https://arxiv.org/abs/2010.06888 ；中子的上限 2020 年是 $1.8\times10^{-26}$，见 https://en.wikipedia.org/wiki/Neutron_electric_dipole_moment （只见到搜索摘要，写稿时打开核）；三价镝离子算得 $10.63$ 到 $10.65$、量得 $10.6$，见 https://www2.physics.siu.edu/~dmazumdar/575_Magnetism/Week1/Magnetic%20Moment_of_Ions.pdf 。维格纳 1927 年前后、埃卡特 1930 年，洪德 1925 年，写稿时核。
- **篇幅风险**：中。

### 3.8 `lorentz-group` 洛伦兹群（第 22 层，约 115 分钟）

- **要回答的问题**：飞船里有一只陀螺，不受力矩，指着哪边就一直指着哪边。船先往东加速到 $0.6c$，再照船上的人看，往正北加速到 $0.6c$，始终没有打过转。可是和地球上的坐标轴一比，陀螺歪了约 $13^\circ$。谁转了它？
- **讲解主线**：
  1. `def-lorentz-group`：满足 ${\Lambda\T\eta\Lambda=\eta}$ 的 $4\times4$ 实矩阵全体，记作 $\mathrm O(1,3)$。是群见 `four-vectors` p5，对极限封闭因为是多项式等式。和 $\mathrm O(4)$ 对照：只差三个负号。
  2. `thm-lorentz-dimension`：${16-10=6}$，三个转动、三个推进。
  3. `thm-four-components`：$\det\Lambda=\pm1$，${\Lambda^0{}_0\ge1}$ 或 ${\le-1}$，一共四块；${\det=1}$、${\Lambda^0{}_0\ge1}$ 的一块记作 $\SO^+(1,3)$，是正规子群，连通。四块各有一个代表：$I$、空间翻转、时间倒转、两者都做。`four-vectors#def-lorentz-general` 的边界情况说过后几种不是换惯性系，这里说清为什么：走不到。
  4. 快度引 `velocity-transformation#def-rapidity`，不重新定义（那边写 $\varphi$，这里 $\varphi$ 让给方位角，写 $\zeta$，说一句；0.6 倍光速的快度是 $\ln2$、同向相加，那边都讲过）。`thm-boost-hyperbolic`：${\beta=\tanh\zeta}$，推进是 ${\begin{pmatrix}\cosh\zeta&-\sinh\zeta\\-\sinh\zeta&\cosh\zeta\end{pmatrix}}$，同一方向快度相加。`thm-lorentz-noncompact`：$\zeta$ 没有上界，矩阵元也没有，所以不紧。白话：越推越接近光速，却没有尽头。
  5. `thm-boost-rotation`：$\SO^+(1,3)$ 的元素恰好以一种办法写成先推进、再转动。思路：推进由 $\Lambda$ 的第 0 行读出。
  6. `thm-lorentz-algebra`：${X\T\eta+\eta X=0}$；基 $L_a$、$K_a$；${[L_x,L_y]=L_z}$，${[L_x,K_y]=K_z}$，${[K_x,K_y]=-L_z}$，都轮换。写明 $K_x$ 的样子和 ${\Lambda=e^{-\zeta K_x}}$ 的负号来自「换坐标系」。物理书的 $\hat K$ 另带 $i$，回指对照表。
  7. 读法：两个推进先后一换，差的是一个转动。所以推进自己不成群。那个负号就是相对论：把它换成 0，就是伽利略。
  8. `thm-wigner-rotation`：先沿 $x$ 推进 $\beta_1$，再沿 $y$ 推进 $\beta_2$，多出的转动绕 $z$ 轴，${\cos\alpha=\frac{\gamma_1+\gamma_2}{1+\gamma_1\gamma_2}}$。
  9. `thm-thomas-rate`：速率低时，托马斯进动的角速度大小是 ${\frac{va}{2c^2}}$（$v\perp a$），匀速转圈每圈多转 ${2\pi(\gamma-1)}$。由 $[K_x,K_y]$ 一步得到。还上 `spin-orbit-coupling:90` 的「这里不证」。
  10. `thm-sl2c-cover`：${X=ct\,I+\vb x\cdot\boldsymbol\sigma}$，${\det X=c^2t^2-|\vb x|^2}$；${X\mapsto AXA\HT}$，$\det A=1$，给出 ${\mathrm{SL}(2,\C)\to\SO^+(1,3)}$，核 $\{\pm I\}$，满射，二重覆盖。限制在 $\SU(2)$ 上就是 `so3-su2` 的 $\Phi$。推进对应 ${e^{-\zeta\sigma_x/2}}$，又是一半。
- **例题**：例 1 回答开头：乘出两个矩阵，拆成推进和转动，得 $12.68^\circ$，往东偏：船上的正北，在和地球平行的坐标轴里是 ${(0.2195,0.9756)}$（东、北），俯视是顺时针，和航向拐弯的方向（由东往北，逆时针）相反；速度 $0.768c$，两种次序速度的大小相同、方向不同，差的正是这个转动。例 2 ◆ 氢原子里的电子：用第 9 条重得 `spin-orbit-coupling` 里那「一半」，说明 1926 年以前算出来的分裂为什么恰好大一倍。
- **图**：SVG 两幅：左边是四块的示意（四个分开的区域，箭头标翻转、倒转）；右边俯视飞船先东后北，两种次序的终点速度箭头和船上坐标轴的朝向，夹角标 $12.7^\circ$。
- **术语**：进表 `lorentz-group` 洛伦兹群 Lorentz group、`proper-orthochronous-lorentz-group` 正规正时洛伦兹群 proper orthochronous Lorentz group、`wigner-rotation` 维格纳转动 Wigner rotation。「快度」用狭义相对论的 `physics.special-relativity.rapidity`，不重复进表。`thomas-precession` 是量子力学的 id，不在链上，按规矩 C 标。只加锚点：推进和转动的生成元。
- **题目草案**：
  - p1 简单（多选，A D）：哪些在 $\SO^+(1,3)$ 里：沿 $y$ 轴以 $0.9c$ 推进；只把时间变号；四个坐标全变号；先绕 $z$ 轴转 $180^\circ$ 再沿 $x$ 轴推进；只把 $x$ 变号。
  - p2 简单：一张纸上写着换惯性系用的 $4\times4$ 矩阵，十六个数被墨水盖住了十五个，只剩左上角的 $\frac{13}5$。两个惯性系的相对速率是光速的几倍：$\frac{12}{13}$。（不知道往哪个方向推、坐标轴怎样转过，照样够。用第 5 条：再转动不改第 0 行。原来的「多级火箭每级 $0.6c$，几级超过 $0.999c$」是 `velocity-transformation` p6 代数，$0.6c$ 的快度是 $\ln2$ 那一节讲解里也算过，换掉了。）
  - p3 中等 ◆：开头的飞船改成两次都加到 $0.8c$。陀螺歪多少度，保留四位有效数字：$28.07$。
  - p4 中等 ◇：1926 年托马斯算的是氢原子里的电子。照玻尔最里面的圆轨道，速率是光速的 $\frac1{137}$。电子的「不打转的坐标轴」转满一整圈，它自己要绕核多少圈，保留三位有效数字：$3.75\times10^4$，填以 $10^4$ 为单位的数。（这么一点点，正好修掉了一倍的差错。）
  - p5 难：证明 $\SO^+(1,3)$ 连通、恰好四块。（第 0 行读出推进，剩下是 $\SO(3)$。先证 ${\Lambda^0{}_0\ge1}$ 的乘起来仍是，用柯西不等式。）
  - p6 难 ◇：1959 年彭罗斯证明，高速飞过的球，轮廓看上去永远是圆的，不会压扁。（1）射来的光的方向写成 ${\vb z\vb z\HT}$，$\vb z$ 是 $\C^2$ 里的非零向量。证明 $A$ 作用以后，方向由比 $\frac{z_1}{z_2}$ 照 ${w\mapsto\frac{aw+b}{cw+d}}$ 变。（2）已知这样的变换把圆或直线变成圆或直线，也已知球面上的圆对应平面上的圆或直线。由此得到结论。（3）轮廓是圆，和「长度收缩」矛盾吗？（回指 `length-contraction:140`。）
  - p7 思考 ◇：1905 年庞加莱指出这些变换成一个群，并用洛伦兹的名字称呼它。（1）「成群」在物理上说了什么：换两次参考系等于换一次。（2）让 $c$ 变成无穷大，三种对易关系各变成什么？伽利略的推进彼此交换吗？（3）所以「陀螺歪了」能不能当作 $c$ 有限的证据？（4）1905 年以前，有没有什么现象已经露出过这个负号？
  - p8 思考 ◆：有人想造一种「绕时间轴转」的转动：把 $\eta$ 的负号去掉，用 $\mathrm O(4)$ 当时空的群。（1）那样的「推进」是转角，转 $90^\circ$ 会发生什么，转 $180^\circ$ 呢？（2）那个群紧，这个不紧，在物理上差在哪里？（3）有的书把时间写成 $ict$，两者的李代数怎样只差几个 $i$？（回指 `four-vectors` p7、p8，只问群。）
- **误区候选**：「两次推进合起来还是推进」；「维格纳转动是看上去的，陀螺没有真的歪」（和始终平行于自己的惯性系的坐标轴比，是真的）；「$\det\Lambda=1$ 就能由静止慢慢加速得到」。
- **留给后面**：表示、旋量、「不紧所以没有酉的」归 `lorentz-representations`，这里只说一句不紧。
- **史料**：托马斯 1926、1927 年和差一倍，见 https://www1.columbia.edu/cu/physics/pdf-files/LHThomas.pdf 与 https://en.wikipedia.org/wiki/Thomas_precession ；彭罗斯、特雷尔 1959 年，见 https://math.ucr.edu/home/baez/physics/Relativity/SR/penrose.html 与 https://arxiv.org/abs/2511.09355 。庞加莱核过了：1905 年 7 月写的长文第 4 节题目就是「洛伦兹群」（当年 12 月印，1906 年刊出），同一节还写出两个推进的括号 $[T_1,T_2]$ 正是绕 $z$ 轴的转动，说它只相当于换一换坐标轴，见 https://fr.wikisource.org/wiki/Sur_la_dynamique_de_l%27%C3%A9lectron_(juillet) 。
- **篇幅风险**：中到高。超了先把第 5 条并进 p5。

### 3.9 `lorentz-representations` 洛伦兹群的有限维表示（新，第 38 层，约 115 分钟）

- **要回答的问题**：电场三个数，磁场三个数。换一个惯性系，六个数搅在一起，电的里头有磁，磁的里头有电。能不能把六个数重新分成两组，每组三个，换到哪个惯性系都各管各的？
- **讲解主线**：
  1. 先例子：${\vb E+ic\vb B}$。照 `field-tensor#thm-field-boost`，沿 $x$ 推进时 ${F_y'=\cosh\zeta\,F_y+i\sinh\zeta\,F_z}$，正是把 $\vb F$ 绕 $x$ 轴转一个虚的角。${\vb E-ic\vb B}$ 自成一组。
  2. `def-complexification` 复化：系数许可取复数。`thm-lorentz-algebra-splits`：${A_a=\frac12(L_a+iK_a)}$，${B_a=\frac12(L_a-iK_a)}$，各自满足 $\su(2)$ 的对易关系，彼此交换。**证全**，六行。交代：群本身没有拆成两份，拆的是复化以后的李代数。
  3. `def-ab-representation`：$V_{(a,b)}$ 是 ${V_a\otimes V_b}$，前一份听 $A$ 的，后一份听 $B$ 的，${(2a+1)(2b+1)}$ 维。`thm-ab-classification`：$\mathrm{SL}(2,\C)$ 连续的有限维不可约表示恰好是这些。存在直接写出来（见第 4、5 条），唯一性给思路，用两份 $\su(2)$ 交换加 `su2-representations#thm-su2-classification`。
  4. `def-weyl-spinors`：$(\frac12,0)$ 左手旋量，${\psi\mapsto(A\HT)^{-1}\psi}$；$(0,\frac12)$ 右手旋量，${\psi\mapsto A\psi}$。转动时两者一样，推进时一个乘 $e^{-\zeta/2}$ 一个乘 $e^{\zeta/2}$，所以不等价。写明：左右、$(a,b)$ 的次序都是约定，有的书对调。
  5. `thm-four-vector-half-half`：四维矢量是 $(\frac12,\frac12)$，就是 ${X\mapsto AXA\HT}$。限制在转动上是 $V_0\oplus V_1$：时间和空间。
  6. `thm-restrict-to-rotations`：$V_{(a,b)}$ 只看转动，是 ${V_a\otimes V_b}$，由 `clebsch-gordan` 拆。$a+b$ 是整数时，才是 $\SO^+(1,3)$ 的表示。
  7. `thm-field-tensor-representation`：电磁场张量是 ${(1,0)\oplus(0,1)}$，${\vb E-ic\vb B}$ 和 ${\vb E+ic\vb B}$ 各是一份。两个不变量合成一个：${(\vb E+ic\vb B)^2=E^2-c^2B^2+2ic\,\vb E\cdot\vb B}$。
  8. `thm-parity-swaps`：空间翻转不动 $L$、反 $K$，把 $(a,b)$ 换成 $(b,a)$。所以要一个翻转以后还在里面的旋量，只能两份一起要：${(\frac12,0)\oplus(0,\frac12)}$，狄拉克旋量，四个数。只指方向：质量把两份连起来，方程不讲。
  9. `thm-no-finite-unitary`：$\mathrm{SL}(2,\C)$ 除平凡以外没有有限维的酉表示。**证全**：${N_s=\begin{pmatrix}1&s\\0&1\end{pmatrix}}$，${s>0}$ 的彼此共轭，特征值相同，又 ${N_{2s}=N_s^2}$；酉的能对角化（`lie-algebras#thm-unitary-diagonalizable`），$s\to0$ 时特征值都趋于 1，所以全是 1，$N_s$ 就是 $I$。这样的元素和它们的共轭生成整个群。关键在推进能把 $s$ 拉大拉小，紧的群里做不到。
  10. 那怎么办：场的分量不必酉，$\psi\HT\psi$ 不是洛伦兹标量，不要紧；粒子的状态空间是无穷维的，把动量也算进去就有酉的（维格纳 1939 年，旁白）。
- **例题**：例 1 ◆ 某处 ${\vb E=(1,2,0)}$、${c\vb B=(2,0,2)}$（同一单位）。有没有一个惯性系，那里电场和磁场平行？各多大？${(\vb E+ic\vb B)^2=-3+4i=(1+2i)^2}$，所以是 $1$ 和 $2$。说清虚的转动能把复矢量转到一根轴上，除非平方是 0（光）。例 2 静止的电子左手、右手两份一样多。沿自旋的方向推进到 ${\beta=0.6}$，两份的平方比是 ${e^{2\zeta}=4}$。速度越大，左右越分明；趋于光速时只剩一份。
- **图**：SVG，以 $a$ 为横轴、$b$ 为纵轴的格点图，标出 $(0,0)$ 标量、两个旋量、四维矢量、电磁场的两份，沿对角线对称的虚线标「照镜子」；实心点表示 $\SO^+(1,3)$ 也有的。
- **术语**：进表 `complexification` 复化 complexification、`weyl-spinor` 外尔旋量 Weyl spinor、`dirac-spinor` 狄拉克旋量 Dirac spinor、`riemann-silberstein-vector` 黎曼-西尔伯斯坦矢量 Riemann–Silberstein vector。只加锚点：$(a,b)$ 表示。
- **题目草案**：
  - p1 简单（tuple, exact）：$(1,1)$ 表示有几维？只看转动时拆成几份，最大的自旋是几：$(9,3,2)$。解答说：九个数正是应力-能量张量里去掉迹的那一部分。
  - p2 简单（多选，B C E）：$(\frac12,0)$ 能当作 $\SO^+(1,3)$ 的表示；$(\frac12,\frac12)$ 能；${(1,0)\oplus(0,1)}$ 只看转动时是两份自旋 1；$(\frac12,0)$ 和 $(0,\frac12)$ 作为 $\mathrm{SL}(2,\C)$ 的表示等价；它们只看 $\SU(2)$ 时等价。
  - p3 中等 ◆：β 衰变放出的电子，产生时只有左手的那一份。飞出来的电子速率是 $0.8c$。沿运动方向量自旋，读到「和运动同向」的机会是多少，保留三位有效数字：$0.100$。（不用 $0.6c$：例 2 在 $0.6c$ 算出比是 4，$\frac15$ 就露出来了。）（慢的各半，光速时是 0。）
  - p4 中等（tuple）◆：某处 ${\vb E=(5,0,0)}$、${c\vb B=(k,4,0)}$，${k>0}$，单位相同。有一个惯性系，看到那里的电场和 $c\vb B$ 平行，而且一样大。$k$ 是多少，那时电场多大，后一个保留四位有效数字：$(3,\ 3.873)$。（${(\vb E+ic\vb B)^2}$ 得是纯虚数，$30i$，所以电场是 $\sqrt{15}$。原来的惯性系里两者大小也相等，都是 5，只是夹着角。）
  - p5 难：证明第 2 条的两组对易关系，再证明 ${A^2=A_x^2+A_y^2+A_z^2}$、$B^2$ 和全部六个生成元交换，在 $V_{(a,b)}$ 上各是什么数。
  - p6 难 ◇：1907 年西尔伯斯坦把 ${\vb F=\vb E+ic\vb B}$ 写进麦克斯韦方程，发现四条并成两条（他说黎曼的讲义里早有）。（1）写出真空里的两条。（2）证明 ${\vb F\mapsto e^{i\phi}\vb F}$ 仍是解：电和磁能互相转过去。（3）这个变换和推进有什么不同，保持什么、改变什么？（回指 `covariant-maxwell` p5，那里只做 $90^\circ$。）
  - p7 思考 ◇：1929 年外尔写下只有两个分量的方程。1933 年泡利在手册里说，它在镜子里变了样，不合实际。1957 年发现弱作用真的分左右，外尔的方程成了中微子的方程。（1）用 $(a,b)$ 说明为什么两个分量的方程照镜子就坏。（2）没有质量时两份为什么可以不相干，有质量时为什么一定要连起来？（用推进想：能不能追上它。）（3）后来知道中微子有一点点质量，这幅图要怎样改？（4）泡利当年的理由，哪一半站得住？
  - p8 思考 ◇：1939 年维格纳要找洛伦兹群的酉表示，因为换惯性系时概率不能变。（1）本节说有限维的没有。电子的自旋却只有两个状态，矛盾吗？（2）他把平移也算进来，状态要连动量一起记。为什么这样就成了无穷维？（3）跟着粒子走的参考系里，剩下哪些变换不改变动量？所以有质量的粒子归哪个群管？（4）追不上的粒子，这一招为什么使不出来？
- **误区候选**：「洛伦兹群就是两个 $\SU(2)$ 相乘」；「旋量是四维矢量的平方根，所以有两个分量的都是旋量」；「表示不酉，概率就不守恒」。
- **留给后面**：狄拉克方程、规范场不讲。
- **史料**：西尔伯斯坦 1907 年和黎曼的讲义，见 https://arxiv.org/pdf/1211.2655 ；外尔 1929、泡利 1933、1957 年以后，见 https://arxiv.org/pdf/hep-ph/0402153 与 https://arxiv.org/pdf/0802.4341 ；范德瓦尔登 1929 年应埃伦费斯特之问写《旋量分析》，嘉当 1913 年已有，见 https://ar5iv.arxiv.org/html/1703.09761 与 https://arxiv.org/pdf/1906.10765 ；维格纳 1939 年，见 https://www.math.toronto.edu/mgualt/courses/25-QM/docs/Wigner-1939.pdf 。
- **篇幅风险**：中到高。超了先把第 10 条压成两句。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义

已写小节的锚点逐个在文件里查过，都在；下面写明说的是什么。

| 用在 | 引的 | 说的是什么、注意什么 |
| --- | --- | --- |
| `matrix-lie-groups` | `hermitian-unitary#def-unitary`、`orthogonal-matrices#def-orthogonal-matrix`、`#thm-det-orthogonal` | 定义；正交矩阵行列式 $\pm1$ |
| `matrix-lie-groups` | `isomorphism-theorems#def-circle-group`、`#thm-first-isomorphism`、`#thm-r-mod-z` | 圆周群；同态基本定理；$\R/\Z\cong S^1$ |
| `matrix-lie-groups` | 拓扑 `heine-borel#thm-heine-borel`、`path-connectedness#def-path-connected`、`#thm-path-equivalence` | $\R^n$ 里紧等于有界又闭；道路连通 |
| `lie-algebras` | `matrix-exponential#def-matrix-exponential`、`#thm-matrix-exponential`、p5、p7 | 复矩阵也算；${e^{A+B}=e^Ae^B}$ 要交换；$\det e^{tA}$ 在 p5，没有锚点 |
| `lie-algebras` | `hermitian-unitary#thm-hermitian-spectral`、p7 | 只证了厄米矩阵的；酉矩阵的要在 `lie-algebras` 自己补（3.2 第 8 条） |
| `so3-su2` | `orthogonal-matrices#thm-2d-orthogonal`、`cross-product#def-cross-product` | 平面里只有转和翻 |
| `so3-su2` | `covering-spaces#def-covering-map`、`#def-n-sheeted`、`#thm-path-lifting` | 二重覆叠；道路从起点上方每一点恰有一个提升。同伦提升只对圆周证过（`circle-fundamental-group#thm-homotopy-lifting`），**不能**拿来用，所以第 9 条自己证 |
| `su2-representations` | `angular-momentum#def-general-angular-momentum`、`#thm-angular-spectrum`、`#thm-angular-ladder-coefficients` | 要求厄米；要先有一个共同的本征态；有限维时三个条件都满足，写明 |
| `su2-representations` | 丙的 `maschke-theorem#thm-averaging`、`#thm-invariant-complement`，`schur-lemma#thm-schur-scalar`，`characters#def-character`，`orthogonality-relations#thm-first-orthogonality` | 前三条里「有限群」换成「能求平均」；最后一条只作对照，不引来证 |
| `spherical-harmonics-so3` | `spherical-harmonics#def-spherical-harmonic`、`#thm-harmonic-polynomials`、`#thm-sh-orthonormal`、`#thm-sh-expansion` | 展开那条要二阶偏导数连续 |
| `spherical-harmonics-so3` | `symmetries#def-rotation-operator`、`#thm-angular-momentum-generates`；`angular-momentum#thm-orbital-angular-momentum` | 转动算符就是 ${f(R^{-1}\vb r)}$ |
| `clebsch-gordan` | `adding-angular-momenta#thm-angular-momentum-addition`、`#def-clebsch-gordan`、`#def-total-angular-momentum` | 前一条没有证，这里还；系数的相位约定照那里 |
| `clebsch-gordan` | 丙的 `tensor-products#thm-tensor-character`、`#thm-square-characters` | 对任意群都对，不限有限群；丙写稿时把条件写成这样 |
| `wigner-eckart` | `radiative-transitions#thm-dipole-selection`、`#def-selection-rule` | 只管一个粒子、中心势、不计自旋；这里推广 |
| `lorentz-group` | `velocity-transformation#def-rapidity`、p6 | 快度的定义、同向相加；p6 证过第 $n$ 艘的速度是 ${c\tanh(n\varphi_0)}$ |
| `lorentz-group` | `four-vectors#def-minkowski-metric`、`#thm-metric-preserved`、`#def-lorentz-general`、p5 | 号差 $(+,-,-,-)$；p5 证过成群 |
| `lorentz-representations` | `field-tensor#def-field-tensor`、`#thm-field-boost`、`#thm-field-invariant`、p5 | $E^2-c^2B^2$ 是定理，$\vb E\cdot\vb B$ 在 p5 |

### 4.2 已写小节里指向这一批的各处

| 文件:行号 | 说了什么 | 哪一节接 |
| --- | --- | --- |
| 常微分方程 `matrix-exponential/problems.yaml:130` | 迹为零时行列式总是 1，以后学李代数还有用 | `lie-algebras` 第 4 条 |
| 常微分方程 `matrix-exponential/problems.yaml:250` | $e^{tA}$ 按时间相加复合，$A$ 是导数，是李代数的出发点 | `lie-algebras` 第 2 条 |
| 量子力学 `adding-angular-momenta:223` | 耦合定理「这里不证」，见克莱布什-戈尔丹分解 | `clebsch-gordan` 第 3、4 条 |
| 量子力学 `symmetries:321` | 按对称给状态分类是群表示的事 | 丙的 `representations`；丁 `spherical-harmonics-so3` 第 4 条回指 |
| 量子力学 `spin-orbit-coupling:90` | 托马斯的一半「这是相对论的结论，这里不证」，没有链接 | `lorentz-group` 第 9 条；收尾可以补链接 |
| 量子力学 `spin-precession` p5、参考解答 | 罗德里格斯、四元数是同一套代数 | `so3-su2` 第 11 条，只引结论 |
| 分析力学 `rigid-body-kinematics` p8 | 四元数的好处 | `so3-su2` 第 11 条 |
| 线性代数 `orthogonal-matrices` | 空间里的转动是行列式为 1 的三阶正交矩阵 | `so3-su2` 第 2 条 |

### 4.3 记号约定（接丙稿 4.3，只写新添的）

- 群：$\GL(n,\R)$、$\mathrm{SL}(n)$、$\mathrm O(n)$、$\SO(n)$、$\mathrm U(n)$、$\SU(n)$；李代数用小写的哥特体 $\mathfrak{gl},\mathfrak{sl},\so,\mathfrak u,\su$。一般的写 $G$、$\mathfrak g$。
- 对易子 ${[X,Y]=XY-YX}$，算符的和量子力学一致用 `\comm`。注意方括号还表示道路类、模 $n$ 的类，同节出现时说一句。
- 转动的生成元 $L_a$（$3\times3$，反对称），$\SU(2)$ 的 ${s_a=-\frac i2\sigma_a}$，一般表示里 $\rho_*(\,\cdot\,)$。带帽的 $\hat J_a$、$\hat L_a$ 一律是物理学家的，厄米、带 $\hbar$。$L_a$ 和 $\hat L_a$ 只差 $-\frac i\hbar$，每节第一次一起出现时写明。
- 转角 $\theta$，转轴 $\uv n$。`spherical-harmonics-so3` 里 $\theta$、$\varphi$ 让给球坐标，转角改写 $\alpha$，两轴夹角 $\beta$。`lorentz-*` 里 $\beta=\frac vc$，多出的转角写 $\alpha$，快度 $\zeta$。
- 不可约表示 $V_j$，特征标 $\chi_j$；和丙的编号 $V_i$ 撞，写明「下标是自旋」。权用 $m$。平凡表示 ${\mathbf1=V_0}$。
- $\C^2$ 的变量 $z_1,z_2$，第二份用 $w_1,w_2$。作用是 ${p(U^{-1}\vb z)}$，所以 $z_2$、$w_2$ 的权是 $+\frac12$，$z_1$、$w_1$ 是 $-\frac12$（3.4 第 3 条）。马约拉纳的星、克莱布什-戈尔丹的系数都照这个对。
- 第二个表示写 $\rho'$，不写 $\sigma$：丙稿平常用 $\sigma$，丁的各节泡利矩阵 $\sigma_a$ 总在场。
- 四元数粗体 $\mathbf i,\mathbf j,\mathbf k$（丙稿已定）。
- 洛伦兹照狭义相对论：$\eta=\mathrm{diag}(1,-1,-1,-1)$，坐标 $(ct,x,y,z)$，矩阵是换坐标系的那一个。推进的生成元 $K_a$ 是实的对称矩阵。
- $\SO^+(1,3)$ 只指单位元那一块。
- $S^3$ 是四维空间里的单位球面，和 $S_n$、丙的 $S^\lambda$ 只差上标下标，说一句。
- 宏：丙稿那几个以外，新加 `\SL`：`\mathrm{SL}`；从量子力学照抄 `\ket`、`\bra`、`\braket`、`\mel`、`\expval`、`\comm`（一字不差）；`\vb`、`\uv`、`\dd`、`\dv`、`\pdv` 若不是全站可用，也照抄。$\mathrm O(n)$、$\mathrm U(n)$ 不设宏。

### 4.4 术语表总表

进表 33 条（`math.representation-theory.` 后面的部分；中英文名见各节）：

- `matrix-lie-groups`：`matrix-lie-group`、`orthogonal-group`、`unitary-group`、`special-linear-group`、`compact-group`、`identity-component`
- `lie-algebras`：`lie-algebra`、`exponential-map`、`lie-algebra-homomorphism`、`one-parameter-subgroup`、`bch-formula`
- `so3-su2`：`rotation-group`、`double-cover`、`unit-quaternion`
- `lorentz-group`：`lorentz-group`、`proper-orthochronous-lorentz-group`、`wigner-rotation`
- `su2-representations`：`lie-algebra-representation`、`weight`、`spin-j-representation`、`haar-measure`
- `spherical-harmonics-so3`：`wigner-d-matrix`、`angular-power-spectrum`
- `clebsch-gordan`：`clebsch-gordan-decomposition`、`isospin`
- `wigner-eckart`：`tensor-operator`、`reduced-matrix-element`、`wigner-eckart-theorem`、`projection-theorem`
- `lorentz-representations`：`complexification`、`weyl-spinor`、`dirac-spinor`、`riemann-silberstein-vector`

扫补标时按意思分开的：「生成元」在抽象代数（群的）、量子力学（对称的）各有 id，本领域不另进表；「权」和「权重」；「快度」狭义相对论已进表，这里不进；「指数映射」微分几何 `geodesics-on-manifolds` 已有一个同名的 id（`math.differential-geometry.exponential-map`，沿测地线走），和这里的不是一回事，分开标，两处各写一句；`weight` 和牛顿力学的「重力」id 尾巴相同，不相干；「二重覆盖」和拓扑「覆叠映射」；「投影定理」和线性代数的「投影」、丙的「投影算符」；「表示」和普通说法的「表示」；「紧」和拓扑的「紧致」；「单位元分支」不写成「连通分支」（拓扑没有给它起名）。

---

## 5. 收尾要动的已写小节

1. 量子力学 `spin-orbit-coupling:90`「这是相对论的结论，这里不证」后面补「推导见[洛伦兹群](lesson:math.representation-theory.lorentz-group)」。动的是正文，退回 `written`，随这一批复核。
2. 量子力学 `adding-angular-momenta:223` 的链接文字「克莱布什-戈尔丹分解」和标题一致，写成以后只核一遍说法，不动。
3. 分析力学 `rigid-body-kinematics` p8、微分几何 `manifolds` p7、`geodesics-on-manifolds` p8 的「单位四元数」：都是题目文字，已括注英文，按规矩 C 补标 `math.representation-theory.unit-quaternion`，可标可不标，`status` 不动。
4. 微分几何 `lie-derivative`、`vector-fields-flows` 的「李括号」不动。全站扫一次旁白里的「李代数」「旋量」「二重覆盖」「洛伦兹群」。
5. 层级变的只有还没写的 `lorentz-group`，没有已写小节要重排。

---

## 6. 要用户定的事

**第 1 条　`lorentz-group` 拆不拆（新 id，撤不回）**

- 甲（推荐）：拆出 `lorentz-representations`「洛伦兹群的有限维表示」，照 2.1。理由：合起来约 215 分钟；群自己的事和表示的事，要的前置差很多；拆了以后前一节在第 22 层，学完狭义相对论就能读，不必先读完量子力学。
- 乙：不拆，表示那一半只写对易关系拆成两份和一张 $(a,b)$ 的表，旋量、电磁场、「没有酉的」各一句。能压到 130 分钟上下，可是原来 goal 的后半只剩结论。
- 丙：拆，但前一节放到狭义相对论。那边的读者没有李代数，反而要多挂一串。
- 撤回：写成 `written` 以后撤不回；还是大纲时能改。

别的都能撤，按推荐写进了正文。其中两件影响读者走的路，批的时候留意：`matrix-lie-groups`、`so3-su2` 挂上拓扑（多 25 节前置，层级不变，2.4）；`wigner-eckart` 挂上 `radiative-transitions`（它一处多 82 节前置，热学 25、电磁学 23、概率论 11 为多，层级不变）。后一条要是嫌长，可以改成只按规矩 C 引，正文第 1、7 条自己重写一遍矩阵元。

---

## 7. 和线索的对照

| 线索 | 落在哪 |
| --- | --- |
| TODO.md:106、plan.md:2710：`so3-su2` 的「二重覆盖」用拓扑的「覆叠」 | 3.3 第 7 条。原来定只按规矩 C 标，改成挂 `covering-spaces`：goal 的主题就是它，照前置的规矩该在链上；`batch-29-topology.md:103` 说过「写那一批时再看」 |
| `batch-29-topology.md:657`：说法照 `covering-spaces` 第 3 条，整词标 `math.topology.covering-map` | 照做 |
| TODO.md:107：挂 `isomorphism-theorems` | `matrix-lie-groups` 已挂，留着 |
| plan.md:2996：圆周群已进表 | 3.1 第 6 条用，不重复进表 |
| `batch-28-abstract-algebra.md:117`：$\SO(2)$、$\mathrm U(1)$、$S^1$、$\R/\Z$ 是一回事，$\GL/\mathrm{SL}$ 经行列式 | 3.1 第 6 条 |
| `batch-0.md:196`、`:197`：和量子力学重复，照做法 (a) 只讲群论的角度 | 3.4、3.6 照做；升降算符、系数全部引用 |
| `batch-0.md:201`：`lorentz-group` 要用 SU(2) 的表示论 | 归拆出来的 `lorentz-representations` |
| `batch-31-…-angular-momentum.md:151`、`:245`：引谱定理照抄条件；别写「半整数的不是一组角动量算符」，写「没有 ${l=\frac12}$ 的一组状态」 | 3.4 第 7 条、3.5 第 6 条 |
| `batch-31-…-adding-angular-momenta.md:151`：耦合定理这里还，相位约定是 ${m_1=j_1}$ 的系数取正 | 3.6 第 4、5 条 |
| `batch-31-spin-many-body.md:1012`：群论这边证 | 照做 |
| `batch-12-linear-algebra.md:201`：酉矩阵、正交矩阵的群性质在哪 | 4.1 |
| 丙稿 1.2：丁哪几节等哪一波 | `su2-representations` 由「等第 2 波」改成等第 5 波，因为改挂 `orthogonality-relations` |
| 丙稿 3.1 第 8 条、3.4 p7、3.10 第 4 条：函数上的作用、积分代替求和、重数公式留给丁 | 3.5 第 2 条、3.4 第 5 条、3.6 第 3 条 |
| 交代：相机、机器人关节、欧拉角、陀螺仪 | 相机在 3.1 例 1、p2，关节在 3.1 第 11 条，陀螺仪在 3.2 开头；欧拉角只回指，已写透了 |
| 交代：两个转动先后换一下 | 3.2 第 1 条；`symmetries` p5 比过两种次序之差，`vector-fields-flows` p6 算过走一圈剩下的，两样都不能原样再做 |
| `batch-0.md:194`：写洛伦兹群时宏要加 `\SL` | 照做（4.3） |
| 交代：$\mathrm{SL}(2,\R)$ 的反例、BCH 只叙述 | 3.2 第 8、10 条 |
| 交代：皮带、盘子讲准 | 3.3 第 9、10 条、例 1；盘子舞只当一句旁白，欧拉方程 p3 的「盘子」是另一件事 |
| 交代：四元数、哈密顿、游戏引擎的插值 | 前两样在 3.3 第 11 条、p6；插值 `geodesics-on-manifolds` p8 已写完，只回指，换成星敏感器的正负号 |
| 交代：单连通证不证、外尔积分公式用不用、哈尔测度怎样交代 | 不证，也绕开了；用，几何地推；三维球面上的平均顶替 |
| 交代：朗德因子 | 3.7 第 8 条，`zeeman-effect` p5 推过，只说一行出来，题目换成镝 |
| 交代：泡利抱怨「群瘟」 | 没查到出自泡利，说法不一，正文不写是谁（3.4 史料） |

---

## 8. 没查到、拿不准的地方

- **史实还没核实的**，写稿时先查，查不到括注（起草时列的一多半核稿时查到了，来源写进了各节「史料」）：
  - 「群瘟」谁先说的：有薛定谔（维格纳 1981 年回忆）、埃伦费斯特 1928 年两种说法。
  - $\mathrm{SL}(2,\C)$ 的例外是谁先写出来的：1892 年施图迪、恩格尔研究过这件事有来源，那个例外没有。
  - 柯西 1821 年；克莱因 1872 年 23 岁；四维正立体里 24 个顶点的那一个在施莱夫利书里哪一节。
  - 洪德 1925 年的稀土磁矩；嘉当 1929 年球函数的文章；埃卡特 1930 年；海森伯 1932 年的同位旋。
  - 同位旋检验最早是哪一年：1957 年的一次有来源，是不是最早的不知道。
  - 费米小组的截面：1952 年两篇的数在国际原子能机构的 EXFOR 库里有（编号 C2608、C2609），核稿时网页打不开；打开的都是二手材料，只写「约三倍」。
- **血液分离机**：核过了，$\omega$、$2\omega$ 写在 US 4425112 的正文里（3.3 史料）。例 1 写明是理想的软管。
- **飞船的陀螺**：「往北」是船上的人看的北。题面要写清和谁的坐标轴比：先东再北的那个惯性系，用一次不带转动的推进换回地球，再比两边的轴。转向核过了：往东偏，俯视顺时针（3.8 例 1）。
- **第 3.9 节的约定**：${A_a=\frac12(L_a+iK_a)}$ 下，推进取主动的写法，左手旋量 ${\psi\mapsto e^{-\zeta\sigma/2}\psi}$ 是 $(\frac12,0)$，${\vb E-ic\vb B}$ 是 $(1,0)$。这几条和三组对易关系都用数值矩阵核过（`b33/ding/chk.mjs`）。写稿时换一种写法就要重核，正负号最容易错。
- **β 衰变的电子**：p3 把「产生时只有左手的一份」当已知，忽略了衰变里别的因素；$\frac{1-\beta}2$ 是标准结果。题面写明当已知。
- **氮-14 的谱线**：翻滚越快线越细，只在翻滚已经很快的溶液里成立；题面限定「水一样稀的溶液」。
- **第 3.4 节例 2 的谱**是设的数。钠-23 的核自旋 $\frac32$、氘核 1 是标准值。
- 3.7 例 2 的夸克模型要先承认两个 u 夸克的自旋合成 1（色、对称的理由归丙的 `young-diagrams`），当已知。
- 各节的分钟是照锚点数比出来的。`lie-algebras`、`so3-su2`、`su2-representations` 最容易超过 130。
- 拓扑的「单连通」「同伦」「基本群」都不在链上（`covering-spaces` 不带它们）。3.3 第 9 条、3.4 第 8 条避开了；写稿时别顺手用。
- 和丙稿的情境对过：碳 60、足球、苯的能级和光谱、水晶、骰子归丙。`clebsch-gordan` p3 提到苯的五种配对，只当已知的例子，算的是八个电子。丙的 `regular-representation` p6（狄拉克的四个矩阵）和 3.9 第 8 条的狄拉克旋量不重问。还有三处两边都碰到，见 9.2 第 3 条。

---

## 9. 核稿记录

2026-12-25，另一个会话核，没有参与起草。数用自己写的 node 脚本算（scratchpad `b33/check-ding/`：`n1`、`n2` 直接乘矩阵和取指数，`n3` 对 24、48、120 个元素求和、随机取转动、由升降一级一级造耦合系数，`n4` 模拟锥形摆动，`n5` 把升降算符作用在多项式上，`n6` 是换轴的五个数）。链用 `chain.mjs`（认新前置和新节），锚点用 `anchors.mjs` 逐个打开目标段落看。

### 9.1 改了什么

**会让读者得出错结论的**

1. 3.6 第 5 条：最高一级原来写 ${z_1^{2j_1-k}w_1^{2j_2-k}(z_1w_2-z_2w_1)^k}$。照稿子自己定的作用 ${p(U^{-1}\vb z)}$，这是**最低**一级：绕 $z$ 轴转 $\theta$，$z_1$ 乘上 $e^{i\theta/2}$，权是 $-\frac12$。把 $\hat J_+$ 作用上去也不是零。改成 $z_2$、$w_2$ 的那一个，验过 $\hat J_+$ 把它变成零、权是 $j$。3.4 第 3 条、4.3 各补一句权的方向，马约拉纳的星（3.4 p6）、系数的相位都靠它。
2. 3.3 p3：只说两根轴夹 $60^\circ$，有两个答案：正方向夹 $60^\circ$ 是 $151.0^\circ$，夹 $120^\circ$ 是 $82.82^\circ$。补「正方向」「照右手」。
3. 3.2 p8：没说陀螺报的是什么，读成「每隔 $h$ 秒读一次此刻的快慢」，误差的次数就变了；「添上半个对易子值多少」也读不出答案。写明报的是累计的转角，两问给出式子。模拟的结果：累计误差正比于 $h^2$；添上半个叉积只减到 $\frac14$，和间隔减半一样；系数用 $\frac23$ 才降到 $h^4$。
4. 3.6 p6：换变量要写「行列式为 1」，不然 ${b^2-ac}$ 要变。
5. 3.1 第 5 条：凯莱的参数式只坐实 $\mathrm O(n)$、$\SO(n)$ 的维数，原来说坐实了整条。
6. 3.2 第 1 条、例 1：转轴「几乎就是 $z$ 轴」，实际偏开 $7.05^\circ$。
7. 3.7 p7：中子的上限「小了好几百万倍」，$5\times10^{-20}$ 到 $1.8\times10^{-26}$ 是约三百万分之一。

**链上没有的，或者链上已经讲过的**

8. 「酉矩阵能用酉矩阵对角化」，3.2 第 8 条和 3.9 第 9 条都靠它，全站没有证过（`hermitian-unitary` 只证了厄米的，p7 提示说「这里不证」）。在 `lie-algebras` 补 `thm-unitary-diagonalizable`，三行。
9. 快度：狭义相对论 `velocity-transformation#def-rapidity` 已经定义、进了表，原稿当新概念重新定义，还要再进一次表。`lorentz-group` 加挂 `velocity-transformation`（第 18 层，本节仍是第 22 层，链 133→134，没有多余前置），术语总数 34 改 33。
10. 3.8 p2 多级火箭：`velocity-transformation` p6 已经证过一般的式子，$0.6c$ 的快度是 $\ln2$ 也在那一节讲解里，换成「十六个数只剩一个」。这道没有 ◆ 了，这一节有情境的还有 5 道。
11. 3.5 例 1 转到 $x$ 轴，就是链上 `associated-legendre` p8（1）。改成转 $45^\circ$，五个数算好了。3.5 第 5 条的拆法链上 `spherical-harmonics` p5（3）证过，改成引。
12. 3.7 用的电四极矩（`multipole-expansion`）、p4 的朗德因子（`zeeman-effect`）都不在链上，写明要当场交代什么。
13. 3.9 p3 用 $0.6c$，和例 2 同一个速率，例 2 的比是 4，答案 $\frac15$ 就露了。改成 $0.8c$，$0.100$。

**记号、数目、线索**

14. 第二个表示原来写 $\sigma$，和泡利矩阵撞，丁的各节改 $\rho'$。3.7 第 4 条补耦合系数的次序。3.3 p5 补「单位」。3.7 p2 补「宇称相反」。3.5 p6「只有一个」补了一条走得通的证法。
15. 1.1 的锚点数重数：$10,14,12,10,14,7,8,8,10$（原来写 $11,12,12,11,12,9,9,10,11$），2.1 的 22 改 20。2.4 补上箭头左边是哪种状态，`radiative-transitions` 一处带进 82 节。氮-14 是 `identical-particles` p7，不是 p8。
16. 第 7 节「已写小节比的是两种次序之差，这里换成走一圈剩下的」不对，`vector-fields-flows` p6 已经算过走一圈剩下的（见 9.2 第 1 条）。补 `batch-0.md:194` 的 `\SL` 一行。4.4 补「指数映射」和微分几何同名。
17. 飞船的陀螺往哪边歪，用矩阵定了：往东，俯视顺时针。

**史实**（来源写进各节「史料」）：核实了血液分离机的 $\omega$ 和 $2\omega$（US 4425112 正文）、庞加莱 1905 年「洛伦兹群」（原文第 4 节的题目）、氘核四极矩今值、鲁默等人 1932 年、马约拉纳 1932 年、福克 1935 年、EGM2008、凯莱 1846 年、施莱夫利 1850 到 1852 年、镝的 $10.6$、四极偏低、$2.11\pm0.08$。施图迪、恩格尔只核实了一半（1892 年研究过，例外是谁写的不知道）。

### 9.2 设计上的意见（没有改，写代码的会话定）

1. **`lie-algebras` 的开头和例 1 撞了已写的题。** 微分几何 `vector-fields-flows` p6 就是手机、四步、各 $10^\circ$，估 $1.745^\circ$，精确 $1.741^\circ$。它不在这里的链上，可读过的人会看见一模一样的题。建议开头换成自己能碰到的：右臂垂在身边，拇指朝前。手臂向前平举，水平摆到右侧，再放下，手腕一次也没有扭。拇指却指向右边了，整整转了 $90^\circ$（矩阵核过）。例 1 接着问把这一圈缩小：来回四步各 $\varepsilon$，多出来的扭转是 $\varepsilon^2$。
2. **同一节 p3 也要换**：它是讲解的 $\varepsilon^2$ 乘 600，一步代入。建议倒过来问：卫星的三只飞轮坏了绕 $z$ 轴的一只，只剩绕 $x$、绕 $y$ 的。要机身绕 $z$ 轴净转 $1^\circ$，照四步走，每步至少转多少度？$7.57^\circ$（照 $\varepsilon^2$ 估）。直觉说少一根轴就转不过去。远紫外望远镜 FUSE 2001 年真的只剩两只飞轮能用（见 https://archive.stsci.edu/fuse/reports/RW_FAQ.html ；它是靠磁力棒补上第三根轴的，别写成用了这一招）。`linear-independence` 有一道三只飞轮，可以回指。
3. **和丙撞的三处**：（1）哈密顿 1843 年走过布鲁厄姆桥，丙的 `representations` p7 和这里的 `so3-su2` p6 都从这里起，甲的 `rings` p5 也用了。丙的核稿已经建议它让，照办就只剩这里一处。（2）赫尔维茨 1897 年求平均，丙的 `maschke-theorem` p7 已经问过「为什么对圆周行、对整数不行、群要有什么」，它在 `su2-representations` 的链上，p7（1）别再问，一句当已知，从外尔的办法问起。（3）贝特 1929 年，丙的 `tensor-products` 例 2、p3 用整数的，这里 p4 用半整数的，问的不同，留着，题面别从头介绍他。
4. **`lorentz-group` p3 是一步代入**：讲解给了 $\cos\alpha$ 的式子，换成 $0.8c$ 就出来。建议倒过来问：两次加到同样的速率，陀螺歪了 $45^\circ$，每次加到光速的几倍？$0.910$（$\gamma=1+\sqrt2$）。
5. **`lorentz-group` p7（4）没有答案**：「1905 年以前有没有现象露出过这个负号」，稿子没说答什么，我也想不出站得住的。有更好的：庞加莱 1905 年的原文里已经写出，两个推进的括号正是一个转动，他说这只相当于换一换坐标轴。二十一年以后托马斯才用上它，修好了一倍的差错。问：负号当年就写在纸上，为什么没有人觉得陀螺会歪？
6. **平淡的题**：`lie-algebras` p1、p2，`lorentz-representations` p1，`clebsch-gordan` p1 都是定义代数。前一道可以并进 p2，空出来放第 2 条的飞轮。
7. **历史题的成色**：29 道数对，每节至少 3 道。照 swap.md「抹掉来历就少了一大半」的检验，`matrix-lie-groups` p6、`lie-algebras` p5 和 p6、`spherical-harmonics-so3` p6 只是给证明题署了名。`lie-algebras` 一节两道都弱，最要紧。p6 可以改成：1925 年玻恩和约旦写下 ${pq-qp=\frac h{2\pi i}I}$ 时，矩阵是无穷大的。有人想先拿 100 行 100 列的试算，为什么一定失败？对角线上错在哪里？
8. 3.0 的证明清单把「酉矩阵能对角化」加进「证全」。3.4 p7 之类有四小问的，题面压到三四句。

### 9.3 篇幅

估低了，和丙差不多的比例。批次 32 微分几何写成的是估的 1.18 倍，照这个比例：`lie-algebras`、`so3-su2`、`su2-representations` 约 148 分钟，`lorentz-group`、`lorentz-representations` 约 136，`matrix-lie-groups` 约 130，`wigner-eckart` 124，`clebsch-gordan` 118，`spherical-harmonics-so3` 112，合计约 1200。锚点数重数以后，`lie-algebras` 和 `su2-representations` 各 14 个，更坐实这两节。稿子写的几条退路（压 BCH、压第 8 条）各省 5 到 10 分钟，前三节都不够。照现在的口径，这三节动笔以前最好先问用户，见下。

- 拆出 `lorentz-representations` 同意：两边的前置差一百七十多节，goal、开头、例题都立得住，前一节学完狭义相对论就能读。
- 前三节不建议拆。`so3-su2` 里四元数（第 11 条、例 2、p4、p5、p6）是能分出去的一块，可分出去以后只有一个概念、两条带锚点的，太短，后面也没有别的节靠它。没有别的节该并。

### 9.4 第 6 节和另外要用户定的

- 第 1 条：同意甲。
- 另外建议问一句（撤得回）：`lie-algebras`、`so3-su2`、`su2-representations` 三节写足大约 140 到 150 分钟，准不准超过 130。推荐准，不拆；不准的话，`so3-su2` 把四元数分成一节是唯一像样的切法，要多一个撤不回的 id。
- `wigner-eckart` 挂 `radiative-transitions`：同意挂。正文第 1、7 条是把那一节的结论换个办法重讲，照规矩该列。多 82 节听着多，可量子力学往下学本来就要过，层级也不变。

### 9.5 核过没有问题的

- **数**：第 3 节有数的题和例题都重算过，除 9.1 列的以外都对。包括 $593$、$15$、$7$、$3,4,6,8$、24 种朝向、$1.745$ 和 $1.741$、$10.5$、$(12,3)$、$126.5^\circ$ 和 $18\%$、$(2,3)$、$8$、${l=6}$、$H_{12}$ 的 2、$54.74$、$14$、$9:1:2$、$2$、$1,-2,1$、$-\frac23$、$0.667$、$10.65$、$(105,15,1)$、$12.68^\circ$、$0.768c$、$28.07^\circ$、$3.75\times10^4$、$(3,\sqrt{15})$、$1$ 和 $2$。
- **式子和正负号**：$\Phi$ 把 $e^{\theta\,\uv n\cdot\vb s}$ 送到 $e^{\theta\,\uv n\cdot\vb L}$；两圈的环路 $Q(s,t)$ 的四条边；外尔积分的 $\frac1\pi$；${[K_x,K_y]=-L_z}$；$\Lambda=e^{-\zeta K_x}$ 对应 $A=e^{-\zeta\sigma_x/2}$；${A_a=\frac12(L_a+iK_a)}$ 下左手旋量是 $(\frac12,0)$、$\vb E-ic\vb B$ 是 $(1,0)$；场推进的式子。对照表六行都对。
- **层级、波次**：照 2.3 改完，层级和 1.1 逐个相同，已写小节一节不变，没有环，没有多余前置；波次表两份合得上，分钟的和 1015、2255 都对。
- **锚点**：4.1 和正文引的已写小节的锚点都在，打开看过，条件对得上；引丙的锚点丙稿里都有；4.2 的行号都对。
- **字母表**：丁 A 4、B 5、C 5、D 4、E 5，和丙合起来各 11。每节有情境的都够 4 道，两道思考题里都有接历史或现实的。
- **没能核的**：费米小组的原始数（EXFOR 的网页要付费才给，没有绕）；维斯特纳 2002 年文章的全文（网页拒绝访问，只见到摘要）。各节「史料」里起草时列的来源只对了要紧的几条，没有逐条打开。
