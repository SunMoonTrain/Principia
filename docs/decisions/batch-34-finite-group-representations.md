# 批次 34 · 有限群的表示：决定稿（丙）

2026-12-25 起草，待用户过目。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`。

文中约定：

- 没写领域名的小节是群表示论的；`小节 pN` 指第 N 题，`#锚点` 指锚点，`小节:行号` 指那一节的 `lesson.md`。
- 层级是页面上的「第 N 层」（根是第 1 层），用只读脚本试算（scratchpad `b33/bing/lv.mjs`、`try.mjs`），落盘时以构建为准。
- 「我替你定的」：小事，照推荐写进正文，不同意直接改。
- 带数的答案用 node 算过（`b33/bing/calc.mjs`、`calc2.mjs`，直接造出旋转群、分子的坐标、置换再求和）；写稿、审查照流程独立重算。
- 标 ◆ 的题有真情境，标 ◇ 的题是历史题（历史就是题目本身）；历史题也算有情境。

---

## 批准和补充

2026-12-25 起草、核稿完。用户当天答「都新建」：`molecular-vibrations`、`lorentz-representations` 两节都建，大纲已落盘（第 2 节的标题、goal、前置照稿改完，已写小节层级一节不变，多余前置 0）。「准不准超 130 分钟」没有请用户定：前几波原来担心超的都没有超，照旧守 130，真有哪节写足超了再问。

写代码的会话定的（能撤）：

- `representations` 第 7 题不用哈密顿走过布鲁厄姆桥、也不用他找三元数，换成转动立体图形用的四元数（$i$ 和 $-i$ 是同一个转动）。
- 点群记号挪到 `molecular-vibrations` 开头（用户已同意新建），`character-tables` 里 $A_4$ 只在例题里造。
- 第 9 节「设计上的意见」全部采纳，逐条照改，下面抄一遍要点；写稿时发现行不通的，写明理由另想。

写到后面几节时已经变了的（2026-12-25 记）：

- `molecular-vibrations` 已写完（6494 字、125 分钟）：锚点 `def-point-group`、`def-displacement-representation`、`thm-displacement-character`、`thm-mass-symmetry`、`def-vibration-space`、`thm-vibration-character`、`def-mulliken-symbol`、`thm-frequency-count`、`def-mode-set`、`def-infrared-active`、`thm-infrared-selection`、`def-symmetry-allowed`、`def-raman-active`、`thm-raman-selection`、`thm-mutual-exclusion`。只换一个原子的质量，势能照旧时，五重的那一级最多挪得动 3 维，别说「点群变小，简并就全解开」。用掉了笑气和二氧化碳、臭氧、四氯化碳、四氟化氙、六氟化铀、碳 60 和碳-13、廷德尔和土卫六、苯、左右手分子。
- `young-diagrams` 已写完（5281 字、102 分钟），丙的 12 节写完：锚点 `def-partition`、`def-young-diagram`、`def-word-representation`、`def-place-permutation`、`thm-place-character`、`thm-sn-irreducible-count`、`thm-specht`、`def-young-symmetrizer`、`thm-young-symmetrizer`、`thm-tensor-power-symmetry`、`thm-branching`、`def-standard-tableau`、`thm-dimension-tableaux`、`def-hook-length`、`thm-hook-length`、`def-conjugate-partition`、`thm-transpose`、`thm-symmetric-pairs`。色、八重法、第十个粒子在它第 6、7 题讲过，量子场论 `qed-processes`、`quark-confinement` 讲颜色时回指。用掉了甲烷的核自旋、七颗骰子、唱票、合影、随机对调洗牌、钩长公式的周末、1980 年的选举。
- `tensor-products` 已写完（97 分钟）：锚点 `def-tensor-representation`、`thm-tensor-character`、`thm-tensor-multiplicity`、`thm-hom-tensor`、`thm-trivial-in-product`、`def-symmetric-square`、`thm-square-characters`、`thm-invariant-tensors`、`thm-powers-contain-all`。`thm-tensor-character`、`thm-square-characters`、`def-symmetric-square` 对无限群成立；`thm-tensor-multiplicity`、`thm-hom-tensor`（3）、`thm-trivial-in-product` 只写了有限群。它许诺：三个以上的因子还有别的份，归 `young-diagrams`。用掉了 $D_4$ 连乘 10 次、巴斯德的磁铁、贝特第 3、5、17 组能级、基斯的水晶和电气石、弗罗贝尼乌斯–舒尔的正负号、布劳尔 1964 年的界、居里的 432 类、麦凯的图。
- `projection-operators` 已写完（126 分钟）：锚点 `def-isotypic-component`、`thm-isotypic-decomposition`、`thm-projection-formula`、`thm-isotypic-orthogonal`、`def-symmetry-adapted-basis`、`thm-transfer-operator`、`thm-symmetry-commutes`、`thm-commuting-block`、`thm-forced-degeneracy`、`def-accidental-degeneracy`、`thm-ring-modes`、`thm-ring-pairs`。它把「质量不全相同」许诺给 `molecular-vibrations`；第 8 题已用一整类的和把表示分开，还证了总有一组系数够用，`young-diagrams` 别再问。用掉了正方体八角取平均、费希尔的马铃薯、莫比乌斯环、正四面体六弹簧的 $1:\sqrt2:2$、连五边形中点、编钟和茶杯、正方形架子的第三个 $2k$、陈金全的类算符。
- `irreducible-representations` 的锚点 `thm-shear-not-reducible` 改名 `thm-shear-not-completely-reducible`；标准表示不可约是 `thm-standard-irreducible`，讲解里已证全。
- 它的第 1、2 题都改成填数，字母表里 `irreducible-representations` p1 的 A、D 和 `representations` p4 的 B、D、E 空出来了，后面的节照着凑。
- 它讲解末尾把「有限群会不会也拆不干净」许诺给 `maschke-theorem`；例 1 把一个向量转四次相加、加减相间，是求平均的先声，可以回指。
- `representations` 第 8 题换成时区名的正负号，第 4 题换成凯莱 1854 年的转置和取逆，第 5 题用了凯莱 1858 年的两个反交换矩阵。
- `schur-lemma`、`maschke-theorem` 已写完（2026-12-25）。`schur-lemma` 第 1 题也改成填数，字母表里它的 A、C、E 空出来了。可引：`thm-schur`、`thm-schur-scalar`、`thm-hom-dimension`、`thm-intertwiner-blocks`、`thm-abelian-one-dimensional`、`thm-cyclic-irreducibles`、`thm-bit-irreducibles`、`thm-center-scalar`。
- 已用掉的题材：石英涂蜡、照片滤镜、条纹拍糊、狄利克雷的末位 7、伯努利的两个球、孔多塞的 81 张票、弗罗贝尼乌斯的三种数系和八元数、纳维和泊松与格林的弹性数（`tensor-products` 第 1 题别再从头讲）；虫蛀的册子补缺页、五只虫子、钨的 109.5°、铁单晶的 3:4、马施克的原定理、星期几的平均、赫尔维茨、叠印病毒照片。
- `characters` 第 8 题让读者在 $S_3$ 上由弗罗贝尼乌斯的乘法规矩定出三行特征标，`regular-representation` 第 8 题的草案和它撞了：写那一节时换掉，或者只留「维数从哪里看出来」。它的例 2 已把六个面拆成 3+1+2，`orthogonality-relations` 例 2 直接引，别从头再拆；`orthogonality-relations` 第 2 题的选项 $(2,0,2)$ 也撞了，换掉。
- `orthogonality-relations` 已写完：`regular-representation` 第 2 题草案「100 个元素的群，维数都不超过 9」和它第 2 题的一个选项同一个道理，换掉；它的例 1、例 2 已得出立方体 24 个旋转的平凡、2 维和两个 3 维共四个不可约特征标，`character-tables` 只差一个 1 维的，回指；它第 5 题（4）已由迹求出正十二面体各种轴的根数和 60 个转动，`character-tables` 第 6 题别再问。
- `regular-representation` 已写完：讲解写出了 $S_3$ 的 $3\times3$ 表；立方体第五个不可约表示只说是 1 维；第 1 题用了弗罗贝尼乌斯 1896 年 4 月 26 日那封信里的 $S_5$，`character-tables` 第 6 题的开头别再从那封信讲起，也别再问维数；第 8 题说了 $D_4$、$Q_8$ 的特征标表每一格都相同（没有写出表），`character-tables` 例 2 照样写表，第 8 题（3）和它第 8 题（2）是亲戚，回指。`projection-operators` 第 6 题的循环行列式撞它第 4 题（陶斯基–托德），换掉；`young-diagrams` 第 8 题、`tensor-products` 第 5 题也先读它。
- `character-tables` 已写完：锚点 `def-character-table`、`def-lift`、`thm-lift`、`thm-one-dimensional`、`thm-twist`、`def-sign-representation`、`thm-read-normal`、`thm-real-table` 等。讲解有 $S_4$ 的五行和 $D_4$、$Q_8$ 的表，例 2 写了平方那一行，点明 $s$ 做两次得 $I$、$\mathbf j$ 做两次得 $-I$；$Q_8$ 的 2 维表示写不成实矩阵只说「不证」，留给 `tensor-products` 第 5 题，那边从这里接着问，别当新发现。用掉了 42 个元素的假表、哈密顿的二十面体算法、伯恩赛德两版序言和 16 的倍数、西尔维斯特的六队赛程。
- 术语「旋转群」专指 $\SO(3)$，别的写「立方体的 24 个旋转组成的群」。
- 宏已补：`\Z`、`\Q`、`\T`、`\HT`、`\vb`、`\uv`、`\sgn`、`\im`、`\ord`、`\normal`、`\Sym`、`\SL`、`\dd`、`\dv`、`\pdv`、`\Re`、`\Im`、`\ket` 等。

采纳的设计意见：

- 哈密顿找三元数撞了：批次 33 甲的 rings p5 用的是同一段史实。建议 representations p7 让，换成转动立体图形用的四元数（i 和 -i 是同一个转动，会混），还能给丁的 so3-su2 铺路
- character-tables 太满：建议现在就把点群记号挪到 molecular-vibrations 开头，A_4 只在例题里造；挪后 p8 的 C_3v 要在题面里自己交代
- young-diagrams 的 thm-branching、thm-transpose、thm-tensor-power-symmetry 没写证到哪：建议标「只叙述」，n=3 用特征标核对，第 0 节的「不证」单子补上它们
- representations p3（齿轮）、irreducible-representations p2（圆桌传数）是套壳。后者可换成六人围圈各报左右两人之和，问哪些报法只整体变倍数
- characters p3、p4 都是一步代公式。p4 可并进 p6，空出的一道可问：转角 θ 的矩阵在某组基下全是整数，θ 能取哪几个
- young-diagrams p2 光代钩长公式。可换成唱票：三人得 4、3、1 票，全程甲不落后于乙、乙不落后于丙，有 70 种（占 280 种的四分之一）
- projection-operators p6 标成历史题，可抹掉来历题目照旧，这一节的历史题其实只有两道，要补一道
- schur-lemma p1 可用 1847 年石英片上化蜡成椭圆的实验开头，变成历史题（变分法 multivariable-functionals p3 用过，回指即可）
- 休克尔的模型是全站第三次出现（量子力学 bound-states、observables）。projection-operators p3 可以留，别再从头介绍他；或换成环丁二烯（四元环比两根双键一点不低）
- irreducible-representations p4 题面太长要压；molecular-vibrations p3 的「一条也不重合」先说破了答案，建议只给六个数让读者自己发现

## 0. 一页摘要

- 范围 11 节。我建议从 `projection-operators` **拆出 1 节**「分子的简正模与选择定则」（新 id `molecular-vibrations`，撤不回，等你定），变成 12 节，合计约 1240 分钟，每节 90 到 120 分钟，分 9 波。
- 主线：表示 → 不变子空间 → 求平均（马施克）、舒尔引理 → 特征标 → 正交关系 → 正则表示 → 特征标表 → 投影算符、张量积 → 分子的振动、杨图。
- 前置要改 7 节。最要紧的两处：
  - `tensor-products` 现在挂在 `characters` 后面，可它的 goal 要「分解成不可约表示」，这要正交关系，还要手头有表。改挂 `character-tables`。
  - `characters` 改挂 `maschke-theorem`（$\chi(g^{-1})=\overline{\chi(g)}$ 要靠酉的矩阵），舒尔引理改由 `orthogonality-relations` 直接挂。
  - 层级只动本领域没写的大纲，丁的 8 节一层不变，没有多余前置，没有成环。
- 讲解里证全的（领域是 `sketch`，这些例外）：马施克、舒尔、正交关系本来就是 `full`；另加五条短而要紧的：正则表示的分解、不可约表示的个数等于共轭类数、列正交、投影公式、张量积和两种平方的特征标。理由：每条都不到十行，全是前面定理的直接用法，后面每一节、丁的 `clebsch-gordan` 都靠它们。
- 只叙述、写明「这里不证」的：维数整除群的阶，$S_n$ 的不可约表示和分拆一一对应，钩长公式，群行列式的因子不可约，伯恩赛德的 $p^aq^b$ 定理。
- 全批约定见 4.3：复数域、有限维、作用从左边乘；特征标的内积对**第二个**变量线性（跟 `hermitian-unitary#def-complex-inner-product` 一样）；$D_n$ 有 $2n$ 个元素；「对称群」只指 $S_n$，分子的叫「点群」，用熊夫利记号。
- 正方形和立方体两个例子从头用到尾。历史题每节至少 3 道，合计 46 道。

---

## 1. 这一批写哪几节

### 1.1 次序、层级、分钟

分钟照数学的尺子（讲解加例题的汉字 ÷ 52）。对照：微分几何批次 32 写成的节，每个带锚点的定义、定理摊 6 到 9 分钟（`levi-civita-connection` 14 个、93 分钟，`riemann-curvature` 16 个、124 分钟，`ricci-curvature` 13 个、109 分钟）；锚点少、证明长的 `exterior-derivative` 9 个、104 分钟。这一批每节 8 到 11 个锚点，多半要写开矩阵和表，按每个 10 到 13 分钟估。

| 波 | id | 标题 | 层 | 分钟 | 锚点数 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `representations` | 群表示 | 13 | 100 | 11 | 表示；等价 |
| 2 | `irreducible-representations` | 不变子空间与不可约表示 | 14 | 90 | 9 | 不变子空间；不可约 |
| 3 | `schur-lemma` | 舒尔引理 | 15 | 90 | 8 | 交缠算子 |
| 3 | `maschke-theorem` | 马施克定理 | 16 | 90 | 9 | 不变内积；对群求平均 |
| 4 | `characters` | 特征标 | 17 | 90 | 8 | 特征标；类函数 |
| 5 | `orthogonality-relations` | 特征标的正交关系 | 18 | 105 | 10 | 类函数的内积（主要是定理） |
| 6 | `regular-representation` | 正则表示 | 19 | 110 | 10 | 正则表示 |
| 7 | `character-tables` | 特征标表 | 20 | 120 | 9 | 特征标表；提升 |
| 8 | `projection-operators` | 投影算符与对称性分析 | 21 | 105 | 8 | 同型分量；投影算符 |
| 8 | `tensor-products` | 表示的张量积 | 21 | 110 | 8 | 表示的张量积；对称平方 |
| 9 | `molecular-vibrations`（新） | 分子的简正模与选择定则 | 22 | 115 | 10 | 红外活性；拉曼活性 |
| 9 | `young-diagrams` | 对称群的表示与杨图 | 22 | 115 | 11 | 杨图；标准杨表 |

合计约 1240 分钟。同一波的节互不为前置，别互相引。

### 1.2 和别的稿子的穿插

- 丁（李群）：`matrix-lie-groups`、`lie-algebras`、`so3-su2` 不靠这一批，可以同时写；`su2-representations` 要等第 2 波；`clebsch-gordan` 要等第 8 波的 `tensor-products`。
- 批次 33：这一批只挂抽象代数已写好的 `homomorphisms`、`group-actions`、`class-equation`、`permutation-parity` 四节，不等甲、乙。

---

## 2. 大纲改动清单

### 2.1 新建的 id（用户 2026-12-25 同意，已建）

**`math.representation-theory.molecular-vibrations`「分子的简正模与选择定则」**，挂 `projection-operators`、`tensor-products`、分析力学 `small-oscillations`、电磁学 `polarization`，第 22 层。

- goal：「会由特征标数出对称的分子有几种简正频率、各几重，并判断哪些振动能在红外光谱、拉曼光谱里看到。」
- 从 `projection-operators` 拆出。合起来 18 个带锚点的定义、定理，加两边的例题，估 200 分钟以上。
- 两件事分得开。前一节是数学：怎样把空间按不可约表示拆开、把矩阵化成小块，例子是弹簧和骰子。后一节是物理：真的分子（质量不同、要去掉平移和转动）、偶极矩、极化率。
- 拉曼的规则要用对称平方，只有后一节需要挂 `tensor-products`；前一节不用等 `tensor-products`，这两节可以都在第 8 波。
- 放在本领域、不放到振动与波：主要工具是特征标，读者从这条线走过来；振动与波里没有一节讲群。

`progress/` 照交代没查。是新建，不改已有 id，不用迁移脚本。

### 2.2 标题、goal

标题都不改。goal 改 6 节：

| 节 | 改成 |
| --- | --- |
| `representations` | 会把群表示写成从群到可逆矩阵群的同态，由群作用写出置换表示，并判断两个表示是否等价。 |
| `regular-representation` | 会分解正则表示，推出不可约表示维数的平方和等于群的阶、个数等于共轭类的个数。 |
| `character-tables` | 会构造$S_3$、$D_4$、$Q_8$、$A_4$、$S_4$的特征标表，并从表里读出群的中心、正规子群等信息。 |
| `tensor-products` | 会求两个表示的张量积、对称平方和反对称平方的特征标，并把它们分解成不可约表示。 |
| `projection-operators` | 会用投影算符把表示空间分解成各个不可约分量，并用它把和对称操作交换的矩阵化成小块，求出弹簧系统的简正模。 |
| `young-diagrams` | 会用杨图列出对称群的不可约表示，用钩长公式求出它们的维数，并说明几个同样的东西合在一起时有哪几种对称型。 |

理由：`regular-representation` 是「个数等于共轭类数」最自然的落点（见 3.7）；`character-tables` 的「等小群」写明做到哪几个。$A_5$ 的表放难题。

### 2.3 前置（都撤得回）

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `representations` | `homomorphisms`、`similarity` | `homomorphisms`、`group-actions`、线性代数 `complex-eigenvalues` | 顶点上的 $4\times4$ 矩阵要群作用，$S_n$ 也由它带进来。整个领域在复数上，现在的链上没有复数、特征值、迹、行列式。`similarity` 经 `diagonalization` 仍在链上 |
| `irreducible-representations` | `representations` | 加线性代数 `orthogonal-projection` | goal 要「写成直和」，直和的定义在那里（审目录时 `batch-0.md:97` 就提过落点） |
| `schur-lemma` | `irreducible-representations`、`complex-eigenvalues` | 只留 `irreducible-representations` | 后一个已经由 `representations` 带进来，成了多余前置 |
| `characters` | `schur-lemma`、`class-equation` | `maschke-theorem`、`class-equation` | $\chi(g^{-1})=\overline{\chi(g)}$、$\lvert\chi(g)\rvert\le d$ 都由酉的矩阵一行得到，不要舒尔 |
| `orthogonality-relations` | `characters`、`maschke-theorem` | `characters`、`schur-lemma` | 马施克经 `characters` 在链上，舒尔要直接用 |
| `tensor-products` | `characters`、线性代数 `tensor-product` | `character-tables`、线性代数 `tensor-product` | goal 要分解，没有正交关系、没有表做不了 |
| `young-diagrams` | `character-tables` | `tensor-products` | 几个同样粒子的状态空间是 $V^{\otimes n}$，和 `identical-particles` 接上要它 |
| `projection-operators` | `character-tables`、振动与波 `normal-modes` | 不改 | 够用 |
| `molecular-vibrations`（新） | | 见 2.1 | |

不改的：`maschke-theorem`、`regular-representation`、`character-tables`。讨论过不改的：

- `representations` 不加 `permutation-parity`：一维表示的例子用「转动记 1、翻折记 $-1$」，不必先有置换的符号。符号表示到 `character-tables` 再讲。
- `character-tables` 不加 `isomorphism-theorems`：一维表示和商群的对应，直接验良定义，三行。
- `projection-operators` 不加 `small-oscillations`：那一节只算质量都相同的系统，$K$ 对称、和对称操作交换，用谱定理就够。
- 哪一节都不挂量子力学。量子力学的例子当旁白，或者把要用的一句写进题干。

### 2.4 试算

`node try.mjs`：层级变的有本领域 10 节大纲和 1 个新节，已写的小节一节不变。

- `representations` 12→13，`irreducible-representations` 13→14，`schur-lemma` 14→15，`characters` 15→17，`orthogonality-relations` 17→18，`regular-representation` 18→19，`character-tables` 19→20，`projection-operators` 20→21，`tensor-products` 16→21，`young-diagrams` 20→22，新节 22；`maschke-theorem` 16 不变。
- 丁的 8 节全不变（`su2-representations` 35、`clebsch-gordan` 37 由量子力学那一头定）。多余前置 0→0，没有环。

---

## 3. 每节的内容安排

### 3.0 各节共用

- **先看见，再定义。** 每个概念先在正方形或立方体上用具体的数做一遍，再给一般的说法。讲解里至少出现一次写开的矩阵。
- **条件写全。** 每条定理写明用没用到「有限群」「复数域」「有限维」。三件坏掉的事各有固定的反例，归固定的节，别的节只回指：
  - 无限群不能求平均：$\Z\to\GL(2)$，$n\mapsto\begin{pmatrix}1&n\\0&1\end{pmatrix}$。`irreducible-representations` 引进，`maschke-theorem` 说明平均为什么做不成，`characters` 用它说明「特征标相同就等价」要有限群。
  - 特征 $p$ 整除 $\lvert G\rvert$：$\Z_2$ 作用在两个比特上，$\begin{pmatrix}1&1\\0&1\end{pmatrix}$ 照模 2 算。归 `maschke-theorem`。「域」「特征」不在链上，只说「数换成 $\Z_2$，加减乘照模 2 算」，不用这两个词推理。
  - 实数域：$\Z_4$ 转平面，实数里不可约、复数里可约。归 `irreducible-representations`；舒尔引理在实数上怎样坏归 `schur-lemma`。
- **复数上的线性代数。** `representations` 说一次：基、维数、秩、相似、特征值这些结论，证明只用到加减乘除，换成复数照样成立（`vector-spaces:38`、`complex-eigenvalues` 已经说过），以后直接用。凡是要用内积的，从 `maschke-theorem` 起。
- 证明照第 0 节：点名的几条证全，别的只给思路、完整的放难题。
- 题目草案只写骨架，写稿照 rules.md 补位数、容差、三级提示。

**情境归属**（一个情境只归一节）：

| 节 | 归它的情境 |
| --- | --- |
| `representations` | 方块舞的四个人、克莱因说的「二面体」、凯莱的五个八元群、哈密顿的三元数、夏令时 |
| `irreducible-representations` | 四旋翼和六旋翼、地面不平的方桌、策梅洛的棋手实力分、拉格朗日的预解式、伽利略的船 |
| `schur-lemma` | 食盐和石墨的导热、三相电的对称分量、狄利克雷和末位数字、孔多塞的选票 |
| `maschke-theorem` | 斜着转的椭圆（回指 `complex-eigenvalues`）、六角格子、铁的磁化方向、赫尔维茨换成积分、病毒的电镜照片 |
| `characters` | 二十面骰子、足球转 $72^\circ$ 的黄金比、骰子的三条轴、八重和十二重的准晶、戈登等人的两面鼓、弗罗贝尼乌斯以前的特征标 |
| `orthogonality-relations` | 水手 9 号的编码、蒙莫尔的十三张牌、若尔当的「谁也没留在原位」、阿达马矩阵 |
| `regular-representation` | 戴德金的群行列式、碳 60 的 60 个电子轨道、狄拉克的四个矩阵、贝多芬第九的和弦 |
| `character-tables` | 撕掉名字的表、骰子和甲烷的两张三维表、伯恩赛德的两版书和奇数个元素的群 |
| `projection-operators` | 骰子上的数求平均、苯的六元环、白磷分子、维格纳 1930 年 |
| `tensor-products` | 石英和食盐受压、稀土离子的能级、$D_4$ 与 $Q_8$ 的分辨、麦凯的图 |
| `molecular-vibrations` | 水、四氯化碳、四氟化氙、六氟化硫、碳 60 的红外、一氧化二氮、苯是不是正六边形、廷德尔和温室气体 |
| `young-diagrams` | 维格纳的三个电子、十二人合影、随机对调洗牌、钩长公式的发现、八重法、色荷、美国心理学会 1980 年选举 |

已写小节用过、这里不当主情境的：氨分子的 6 个操作、三氟化硼、碗烯、五氟化溴、甲烷的旋转和二氯甲烷、足球的旋转数 60、魔方、完美洗牌、变换鸣钟、恩尼格玛、床垫、十五数码、MISSISSIPPI（都在抽象代数）；二氧化碳的两种伸缩（`small-oscillations`）；洛书（`solution-sets` p5）；五重对称的平面格点（`subgroups` p7）；铜氧化物的五个 $d$ 状态（量子力学 `symmetries` p3）；狄拉克的二阶矩阵最多凑三个（`hermitian-unitary` p3）。最后两条可以回指，接着往下问。

**选择题正确项的字母**（本领域还没有写过题，丁接着往下均）：

| 节 | 题 | 字母 | 节 | 题 | 字母 | 节 | 题 | 字母 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `representations` | p1 | A B D | `maschke-theorem` | p2 | B C E | `character-tables` | p2 | A C D |
| `representations` | p4 | B D E | `characters` | p2 | B C E | `projection-operators` | p2 | B D E |
| `irreducible-representations` | p1 | A D | `orthogonality-relations` | p2 | B C | `tensor-products` | p2 | A C |
| `schur-lemma` | p1 | A C E | `regular-representation` | p2 | A D | `molecular-vibrations` | p2 | A D E |

合计 A 7、B 6、C 6、D 7、E 6。`young-diagrams` 没有选择题。

**哪个结论归哪一节讲一次**：

- 置换表示、函数上的作用要用 $g^{-1}$：`representations`。
- $\C^n=\mathbf1\oplus$ 标准表示：`irreducible-representations`；它的特征标是不动点数减 1：`characters`；双传递时不可约：`orthogonality-relations`。
- 交换群的不可约表示是一维的：`schur-lemma`；恰好有 $\lvert G\rvert$ 个：`regular-representation`。
- $\rho(g)$ 能对角化、特征值是单位根：`maschke-theorem`。
- $\frac1{\lvert G\rvert}\sum\rho(g)$ 是到不动向量的投影：`maschke-theorem`；它的迹给出重数：`orthogonality-relations`；一般的投影公式：`projection-operators`。
- 个数等于共轭类数、列正交、一类元素之和是数量矩阵：`regular-representation`。
- 和群交换的矩阵，特征值的重数至少是不可约表示的维数：`projection-operators`。`schur-lemma` 只在不可约的情形说「只能是一个数」。
- 「平均的不动点数等于轨道数」：`orthogonality-relations` 由特征标得到。抽象代数 `burnside` 由数数得到，两边不在对方链上，互相当旁白。

---

### 3.1 `representations` 群表示（第 13 层，约 100 分钟）

- **要回答的问题**：四个人站在正方形的四个角上跳方块舞。转一格、左右对调、斜对角对调，一共 8 种换法。一个人用 $4\times4$ 的 0、1 表记「谁去了哪个角」，另一个人在地上画坐标轴，用 $2\times2$ 的矩阵记「每个点去了哪里」。两本册子记的是同一支舞，它们是一回事吗？哪一本记得多？
- **讲解主线**：
  1. 先例子：$r$（逆时针转 $90^\circ$）、$s$（沿竖直轴翻折）各写成 $4\times4$ 和 $2\times2$ 的矩阵，验 $R^4=I$、$S^2=I$、$SRS=R^{-1}$ 两边都成立。为什么要这样做：群里只能乘，矩阵还能加、能求特征值、能解方程组。
  2. `def-representation` 表示（representation）：群同态 $\rho:G\to\GL(V)$，$V$ 是复数上的有限维向量空间，不是零空间；$\dim V$ 叫作维数（也叫次数）。$\rho(g)\vb v$ 简写 $g\vb v$，左乘。群可以是无限的；**有限群的话到用时再写**。选定基就是一族矩阵。
  3. 复数上的线性代数照用（3.0）。
  4. `thm-representation-basic`：$\rho(e)=I$，$\rho(g^{-1})=\rho(g)^{-1}$；$G$ 有限时 $\rho(g)^{\lvert G\rvert}=I$，特征值都是单位根。引 `homomorphisms#thm-hom-basic`、`cosets-lagrange#thm-order-divides`。
  5. `thm-dihedral-criterion`：矩阵满足 $R^n=I$、$S^2=I$、$SRS=R^{-1}$，就恰有一个 $D_n$ 的表示把 $r$、$s$ 送到它们。证明：每个元素唯一写成 $r^ks^j$，乘法只用这三条化简。以后造表示都用它。
  6. `def-one-dimensional-representation` 一维表示，就是到非零复数的同态；`def-trivial-representation` 平凡表示 $\mathbf1$。例：转动记 1、翻折记 $-1$。边界情况：一维表示分不清 $gh$ 和 $hg$，不交换的群靠它总会丢东西。
  7. `def-permutation-representation` 置换表示：$G$ 作用在有限集 $X$ 上（`group-actions#def-group-action`），以 $X$ 的元素为基，$g\,\vb e_x=\vb e_{g\cdot x}$。矩阵每行每列一个 1。
  8. `def-function-representation` 函数上的作用：$(g\cdot f)(x)=f(g^{-1}\cdot x)$。为什么是 $g^{-1}$：写成 $f(g\cdot x)$，次序就反了，$G$ 不交换时不是表示。这一条丁的 `spherical-harmonics-so3` 要用。
  9. `def-quaternion-group` 四元数群 $Q_8=\{\pm1,\pm\mathbf i,\pm\mathbf j,\pm\mathbf k\}$，直接用八个 $2\times2$ 复矩阵给出，$\mathbf i^2=\mathbf j^2=\mathbf k^2=\mathbf{ijk}=-1$。它有一个 2 阶元，$D_4$ 有五个，两者不同构。
  10. `def-faithful` 忠实：核只有 $e$。平凡表示什么也没记住；两本舞谱都忠实。
  11. `def-equivalent-representations` 等价：有可逆的 $P$，对**所有** $g$ 同时有 $\rho'(g)=P^{-1}\rho(g)P$，记作 $V\cong V'$。读法：同一个表示换一组基。`thm-equivalence-invariants`：等价时每个 $\rho(g)$ 的特征多项式都相同（`diagonalization#thm-similar-charpoly`）。反例：$\Z_5$ 每步转 $72^\circ$ 和每步转 $144^\circ$，矩阵的集合一模一样，却不等价。
- **例题**：例 1 把开头的两本舞谱写全（$D_4$ 在顶点上、在平面上），回答：都忠实，维数不同，所以不等价；4 维那本里能不能找出 2 维那本，留给下一节。例 2 $\Z_n$ 每步转 $\theta$：什么时候是表示；$\theta$ 和 $-\theta$ 换一组基（把 $y$ 轴反过来）就互换，所以等价。
- **图**：SVG，正方形四角站着 1 到 4 号，旁边并排 $r$ 的 $4\times4$ 和 $2\times2$ 矩阵；下面一行 $s$ 的。另配 `linear-map-2d`（`steps`：先 $s$ 再 $r$）。
- **术语**：进表 `representation` 表示 representation、`trivial-representation` 平凡表示 trivial representation、`permutation-representation` 置换表示 permutation representation、`quaternion-group` 四元数群 quaternion group、`faithful-representation` 忠实表示 faithful representation、`equivalent-representations` 等价 equivalent。只加锚点：一维表示、函数上的作用。
- **题目草案**：
  - p1 简单（多选，A B D）：把「拨一格」记成矩阵 $A$，拨 $n$ 格记成 $A^n$，要成为 $\Z_6$ 的表示。选项：$\begin{pmatrix}0&-1\\1&1\end{pmatrix}$、$\begin{pmatrix}0&1\\1&0\end{pmatrix}$、$\begin{pmatrix}1&1\\0&1\end{pmatrix}$、$-I$、转 $45^\circ$。直觉以为要正好转 $60^\circ$，其实 $A^6=I$ 就行。
  - p2 简单（exact）：给 $D_4$ 的八个对称各贴一个不为 0 的数，接连做时数就相乘。（要写「不为 0」：全贴 0 也配得上乘法，那样就成了 5 种。）有几种贴法：$4$（$r$、$s$ 各取 $\pm1$；$srs=r^{-1}$ 逼出 $r$ 贴的数平方是 1）。
  - p3 中等 ◆：钟面上 12 格的齿轮，每拨一格，指针转 $30k$ 度，$k=0,\dots,11$。看成平面上的表示，互不等价的有几种：$7$（$k$ 和 $12-k$ 等价）。
  - p4 中等（多选，B D E）：手上有 $D_4$ 的矩阵表示 $\rho$，照下面的办法改每一个矩阵。不管 $\rho$ 是哪一个，改完一定还是表示的有哪些（不写「一定」就读得出另一个答案：一维时五种都行）：转置、逐个取共轭、取逆、乘上自己的行列式、取逆再转置。
  - p5 难 ◇：1854 年和 1859 年，凯莱数清了八个元素的群恰有五种：$\Z_8$，两个数各自模 4、模 2 相加的群，三个数各自模 2 相加的群，$D_4$，$Q_8$。证明其中四种有忠实的 2 维表示，第三种没有，至少要 3 维。（两两交换、平方为 $I$ 的矩阵能同时对角化，对角线上只有 $\pm1$；同时对角化的那一步写进提示。）
  - p6 难 ◇：克莱因 1884 年讲二十面体的书，把正多边形围住的那块平面当作两层，看成一个有两个面、却不包住空间的正多面体，叫它「二面体」。这时翻折不再是照镜子，是在空间里翻个面。写出 $D_n$ 这样作用在 $\R^3$ 上的矩阵，说明它由平面上的那个和一个一维表示拼成，行列式总是 1。
  - p7 思考 ◇：哈密顿从 1830 年代起找「三元数」，要三个数一组也能乘除。1843 年他走过布鲁厄姆桥，才想到要四个。换成矩阵来问：$Q_8$ 能不能用 $3\times3$ 的实矩阵忠实地表示？（不行。$-1$ 不一定送到 $-I$：设它送到 $Z$，$Z^2=I$、$Z\ne I$，只知道 $Z$ 把某些向量反过来。这些向量组成的 $W$ 是留得住的子空间，$W$ 上 $\mathbf i^2=-I$，所以 $\det(A)^2=(-1)^{\dim W}$，$\dim W$ 只能是 2。再说明 $2\times2$ 的实矩阵凑不出 $A^2=B^2=-I$、$AB=-BA$：取 $\vb u$、$A\vb u$ 作基，和 $A$ 反交换的 $B$ 总有 $B^2=(p^2+q^2)I$。）$2\times2$ 的实矩阵呢？$4\times4$ 的实矩阵、$2\times2$ 的复矩阵呢？
  - p8 思考 ◆：入夏把钟拨快一小时，火车照旧。旧时刻 $t$ 的客流是 $f(t)$，新钟上读 $t$ 时的客流是 $f(t+1)$ 还是 $f(t-1)$？再加一种操作：把时刻表倒过来，$t\to-t$。先拨快再倒过来，和次序反过来，差多少？为什么定义里非写 $g^{-1}$ 不可？
- **误区候选**：「两个表示用到的矩阵全一样，就等价」（$\Z_5$ 的例子）；「每个 $g$ 都找得到一个 $P$，就等价」要写成问题留给 `orthogonality-relations` p7，这里不说。
- **留给后面**：4 维那本拆得开；一维表示一共有几个的一般办法归 `character-tables`。
- **史料**：凯莱 1859 年的第三篇（《哲学杂志》第 18 卷 34 到 37 页）列全了 8 个元素的五种群，他后来自己说是在 1854、1859 年的文章里定下的，见 https://rcin.org.pl//Content/125135/PDF/WA35_152756_12807-4_On-the-theory.pdf 、https://goobi.tib.eu/viewer/fulltext/1025201779/109 （只见到搜索摘要里的正文；原来引的 MacTutor 那一页没有提 1859 年和 8 元群）；哈密顿 1843 年 10 月 16 日，见 https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Letters/BroomeBridge.html 。克莱因取名的理由核稿时查到了，在第一章第 1 节，见 https://archive.org/stream/in.ernet.dli.2015.217159/2015.217159.Lectures-On_djvu.txt （1888 年的英译本）。
- **篇幅风险**：中。超了先把 $Q_8$ 挪到 `character-tables`。

### 3.2 `irreducible-representations` 不变子空间与不可约表示（第 14 层，约 90 分钟）

- **要回答的问题**：四旋翼的飞手只有四样东西可调：四个螺旋桨各转多快。可他想的是升降、前后倾、左右倾、原地转向，也是四样。四个转速怎样变成这四样？为什么偏偏拆成 $1+2+1$，不是别的拆法？（相邻的桨转向相反，机身才不自转。）
- **讲解主线**：
  1. 先例子：$D_4$ 换四个桨，就是 $\C^4$ 上的置换表示。三个留得住的子空间：$(1,1,1,1)$；$(1,-1,1,-1)$；$\{(a,b,-a,-b)\}$。第三个里，$r$ 把 $(a,b)$ 变成 $(-b,a)$，正是平面上的 $2\times2$ 表示。
  2. `def-invariant-subspace` 不变子空间：$g\vb w\in W$ 对每个 $g$、每个 $\vb w\in W$。读法：怎么换都跑不出去。边界情况：$\{\vb0\}$ 和 $V$ 总是。`similarity` p6 对一个算子问过，这里要对全体 $g$ 同时成立。`def-subrepresentation` 子表示。
  3. `def-irreducible` 不可约：只有那两个不变子空间；否则叫可约。一维的都不可约。
  4. `thm-invariant-line`：一维的不变子空间，就是所有 $\rho(g)$ 公共的特征向量撑起的直线。推论：2 维表示不可约，当且仅当没有公共的特征向量。
  5. `def-direct-sum-representation` 表示的直和 $V\oplus W$，矩阵是分块对角的；把 `orthogonal-projection#def-direct-sum` 的「两个子空间」推广到 $k$ 个：每个向量唯一写成各份之和。$m$ 份同样的写 $mV$。
  6. `thm-block-form`：有不变子空间，合适的基下全体矩阵同时成块上三角（`similarity` p6）；还有不变的补空间，就同时成块对角。
  7. `def-completely-reducible` 完全可约：能写成不可约表示的直和。`thm-shear-not-reducible` 反例：$\Z$ 的 $n\mapsto\begin{pmatrix}1&n\\0&1\end{pmatrix}$，横轴不变，却没有不变的补空间。有限群会不会这样，留给 `maschke-theorem`。
  8. `thm-standard-representation`：$S_n$ 换坐标，$\C^n=\mathbf1\oplus V_{\mathrm{std}}$，后者是坐标之和为 0 的向量，$n-1$ 维，$n\ge2$ 时不可约。思路：取一个坐标不全相等的向量，减去它对调两个坐标后的样子，得到 $\vb e_i-\vb e_j$ 的倍数。完整见 p5。
  9. 实数和复数：$\Z_4$ 转平面，实数里没有不变的直线；复数里 $(1,\pm i)$ 就是（`complex-eigenvalues`）。$D_4$ 多了翻折，把这两条直线对调，复数里也不可约。
- **例题**：例 1 把开头的 $\C^4$ 拆到底，写出基和三块矩阵；翻译回来：升力、两种倾、转向，各调各的互不影响。例 2 $D_n$（$n\ge3$）在平面上的表示不可约，$\Z_n$ 的可约。
- **图**：SVG，四旋翼俯视四幅，每幅四个桨标 $+$、$-$、$0$：升降、前后倾、左右倾、转向，下面写 $1+2+1$。
- **术语**：进表 `invariant-subspace` 不变子空间 invariant subspace、`subrepresentation` 子表示 subrepresentation、`irreducible-representation` 不可约表示 irreducible representation、`completely-reducible` 完全可约 completely reducible、`standard-representation` 标准表示 standard representation。
- **题目草案**：
  - p1 简单（多选，A D）：三个室友平分账单，$S_3$ 换名字。哪些子空间怎样换都不变：三人付得一样多；第一人的数是后两人之和；第一人和第二人的数相同；三人的数加起来是 0（付出为正，收进为负）；第三人的数是 0。
  - p2 简单（exact）◆：六个人围圆桌，每次把手里的数传给右手边的人，$\Z_6$ 作用在 $\C^6$ 上。一维的不变子空间有几个：$6$。（传球的特征向量是 $(1,\omega,\omega^2,\dots)$。）
  - p3 中等 ◆：方桌四条腿一样长，绕桌一圈，四个脚印处的地面依次高 $2$、$7$、$9$、$1$ 毫米。三条腿着地，第四条悬空多少毫米：$3$。站得住的只有两种，都是 $2$、$9$ 那条对角线着地，另两条腿轮流悬空（别的三条着地，第四条就要插进地里），两种都是 $3$，是 $(1,-1,1,-1)$ 那一份在作怪。（倾斜很小，只算到一阶。静力学 `statics` p8 问过四条腿的桌子为什么晃，没有算过缝有多大。）
  - p4 中等（tuple, exact）◇：1929 年策梅洛想给 1924 年纽约大师赛的 11 位棋手各定一个实力分。两两之间的胜负差一共 $55$ 个数，$s_{ij}=-s_{ji}$，只拿「两人实力分之差」去解释它们（他用的模型更细，这里简化）。解释得了的组成一个不变子空间，几维？剩下多少维，给谁多少分都解释不了？$(10,45)$。甲胜乙、乙胜丙、丙胜甲就藏在剩下的里面。
  - p5 难：证明 $V_{\mathrm{std}}$ 不可约。再说明把 $S_n$ 换成 $\Z_n$ 就不行。
  - p6 难 ◇：1770 年拉格朗日重看三次方程，盯住三个根的组合 $u=x_1+\omega x_2+\omega^2x_3$、$v=x_1+\omega^2x_2+\omega x_3$。证明 $S_3$ 的六种换法下 $u$、$v$ 撑起的空间不变，$u^3$ 只取两个值，所以 $u^3+v^3$、$uv$ 换了根也不变，能由系数算出来。由此解出一般的三次方程。（批次 33 乙若把预解式当主情境，这题换掉。）
  - p7 思考 ◆：六旋翼。六个转速的空间照 $D_6$ 拆成 $1+1+2+2$，飞行只用得上 4 维。多出来的 2 维是什么样子的转速，为什么飞机感觉不到？这点富余有什么用？三旋翼呢，缺了什么？（只谈维数，不断言坏一个桨还能不能飞。）
  - p8 思考 ◇：伽利略 1632 年说，关在匀速前进的船舱里，分不出船动没动。记 $(x,v)$ 为位置和速度，过时间 $t$ 变成 $(x+vt,v)$，这是实数加法群的表示。「静止」是不变的直线；有没有一条不变的直线能叫「只有速度」？这和有限群的例子差在哪里？
- **误区候选**：「可约就是能写成直和」（$\Z$ 的例子可约，却不能）；「实数里不可约，复数里也不可约」。
- **留给后面**：有限群总能拆（`maschke-theorem`）；拆出的份数唯一（`orthogonality-relations`）。
- **史料**：策梅洛 1929 年的文章，见 https://ar5iv.labs.arxiv.org/html/2207.00076 （那里没有提纽约赛）；他拿 1924 年纽约赛作例子，见 https://www.chessprogramming.org/Ernst_Zermelo 、https://www.springerprofessional.de/the-evaluation-of-tournament-outcomes/13883320 （搜索摘要里说到，没有逐页打开）；11 位棋手、两轮循环，见 https://en.wikipedia.org/wiki/New_York_1924_chess_tournament 。
- **篇幅风险**：低。

### 3.3 `schur-lemma` 舒尔引理（第 15 层，约 90 分钟，`full`）

- **要回答的问题**：木头顺纹传热快，横纹慢。食盐的晶体是一个个小立方体，原子沿棱排得最密。热量沿棱走快，还是沿对角线走快？不做实验，只凭「它和立方体一样对称」，能不能断定？
- **讲解主线**：
  1. 先例子：晶体里热流 $\vb q=K\vb h$，$\vb h$ 是温度往低处降的方向和快慢，$K$ 是 $3\times3$ 矩阵。把晶体转 $90^\circ$ 和原来分不出，所以 $RK=KR$。硬算一遍：和绕 $z$ 轴转 $90^\circ$ 交换，剩三个数；再和绕 $x$ 轴的交换，只剩一个数。
  2. `def-intertwiner` 交缠算子（intertwining operator）：线性映射 $T:V\to W$，$T\rho(g)=\sigma(g)T$ 对所有 $g$。全体记作 $\Hom_G(V,W)$，是向量空间。读法：先动再送，和先送再动一样。例：可逆的交缠算子就是等价。边界情况：零映射总是。
  3. `thm-kernel-image-invariant`：核、像都是不变子空间。
  4. `thm-schur` 舒尔引理：$V$、$W$ 不可约，则交缠算子不是零就是可逆。证两行。**不要求群有限，也不要求复数域。**
  5. `thm-schur-scalar`：复数域上 $V$ 不可约、有限维，则 $V$ 到自己的交缠算子是 $\lambda I$。证明：取一个特征值，$T-\lambda I$ 不可逆，只能是零。这里才用到复数和有限维。推论 `thm-hom-dimension`：$\dim\Hom_G(V,W)$ 是 1（等价）或 0。
  6. `thm-abelian-one-dimensional`：交换群的不可约表示都是一维的。证：每个 $\rho(h)$ 都和全体 $\rho(g)$ 交换，都是数。
  7. `thm-cyclic-irreducibles`：$\Z_n$ 恰有 $n$ 个不可约表示 $\chi_k([j])=e^{2\pi ikj/n}$；$n$ 个比特照模 2 相加的群有 $2^n$ 个，都取 $\pm1$。
  8. `thm-center-scalar`：中心里的元素作用成一个数。例：$r^2$ 在平面上是 $-I$，$Q_8$ 的 $-1$ 也是。
  9. 坏掉的情形：实数上 $\Z_4$ 转平面，每个转动都和它交换，不是数；可约时，例如 $\mathbf1\oplus\mathbf1'$，对角线上可以是两个不同的数。
- **例题**：例 1 回答开头：先证立方体的 24 个旋转在 $\C^3$ 上不可约（绕 $z$ 轴转 $90^\circ$ 有三个不同的特征值 $1$、$\pm i$，特征向量是 $\vb e_z$、$\vb e_x\mp i\vb e_y$。不为零的不变子空间里总有它的一个特征向量，也就是这三个之一。含 $\vb e_z$ 的，转一转就有 $\vb e_x$、$\vb e_y$；含 $\vb e_x\mp i\vb e_y$ 的，绕 $x$ 轴转 $180^\circ$ 再相加就有 $\vb e_x$。所以它是整个 $\C^3$。别用「取和平面垂直的直线」：$\C^3$ 的内积在 `hermitian-unitary`，不在这一节的链上），所以 $K=\kappa I$，沿哪个方向都一样快。石墨是六角的，$\C^3=2+1$，层内一个数，垂直于层一个数。例 2 ◇ 对称分量：1918 年福蒂斯丘在一百多页的论文里，把不平衡的三相电压拆成正序、负序、零序三份。照 $\Z_3$ 的三个不可约表示写出换算，说明为什么三份在对称的线路里各走各的。
- **图**：SVG 两幅：立方体晶体里从中心出发的热流，等温面是球；石墨里是压扁的椭球。
- **术语**：进表 `intertwiner` 交缠算子 intertwining operator、`schur-lemma` 舒尔引理 Schur's lemma。
- **题目草案**：
  - p1 简单（多选，A C E）◆：哪些晶体沿各个方向导热一定一样快：食盐（立方）、石墨（六角）、金刚石（立方）、水晶（三角）、铝（立方）。
  - p2 简单（exact）◆：金红石的晶体是四方的，三根轴两两垂直，两根一样，第三根不一样，$D_4$ 转它。不预设 $K$ 对称，$K$ 至多有几个独立的数：$2$。（$\C^3=2+1$，两块不等价。）
  - p3 中等 ◇：接例 2。三相电断了一相：$V_a=1$、$V_b=\omega^2$、$V_c=0$（$\omega=e^{2\pi i/3}$）。正序、负序的大小各是多少：$\bigl(\frac23,\frac13\bigr)$。负序让电动机倒着使劲，三相机断一相就发烫。
  - p4 中等 ◇：1837 年狄利克雷要从素数里只挑出末位是 $7$ 的。末位 $\{1,3,7,9\}$ 照乘法成群，$3$ 是生成元，四个一维表示由 $\chi(3)=1,i,-1,-i$ 定。把「末位是 $7$ 时取 $1$，否则取 $0$」写成 $\sum c_\chi\chi$。$\chi(3)=i$ 那一项的系数是 $a+bi$，填 $(a,b)$：$\bigl(0,\frac14\bigr)$。
  - p5 难：$V$ 不可约，求 $2V$ 的全部交缠算子（$2\times2$ 的数矩阵）和全部不可约的不变子空间（一条复的射影直线那么多）。所以「拆成哪两份」不唯一，「有几份」才有意义。
  - p6 难 ◇：孔多塞 1785 年说明，三个候选人两两比，甲胜乙、乙胜丙、丙胜甲，可以同时成立。把 $6$ 种选票的票数排成 $\C^6$ 的向量，$S_3$ 换候选人的名字。设 $\vb z$ 在甲乙丙、乙丙甲、丙甲乙上取 $1$，另三种上取 $-1$。证明任何计分法（第一名 $a$ 分、第二名 $b$ 分、第三名 $c$ 分，得出三个总分）都把 $\vb z$ 送到 $0$。两两比较却看得见它。
  - p7 思考 ◇：弗罗贝尼乌斯 1878 年证明，实数上能乘能除、乘法又满足结合律的有限维数系只有三种：实数、复数、四元数。（「结合律」不能省，去掉它还有八元数。）对照三个实的表示：$D_3$ 转平面、$\Z_3$ 转平面、$Q_8$ 从左边乘四元数。各自的交缠算子是哪一种数系？为什么实数上舒尔引理的后一半会坏，前一半不会？
  - p8 思考 ◆：铁也是立方晶体，导热各向相同，可拉伸起来，沿对角线比沿棱硬得多。舒尔引理哪里用不上了？已知描述形变的 6 维空间在立方体的旋转下拆成 $1+2+3$ 三个不等价的不可约表示，在一切转动下拆成 $1+5$。由此说出立方晶体、玻璃各要几个弹性常数（$3$、$2$）。（回指 `tensor-product` p1 的 15 与 21。）
- **误区候选**：「和表示里每个矩阵都交换的矩阵，一定是数量矩阵」（漏了不可约、复数）。
- **留给后面**：$1+2+3$ 从哪来归 `tensor-products` 例 2；「只有数量矩阵和它交换，就不可约」要马施克，归 `orthogonality-relations`。
- **史料**：对称分量，1918 年 6 月 28 日在大西洋城宣读，见 https://en.wikipedia.org/wiki/Charles_LeGeyt_Fortescue ；立方晶体的二阶张量各向相同，见 https://dictionary.iucr.org/Neumann's_principle ；计分法看不见符号表示那一份，见 https://ar5iv.labs.arxiv.org/html/0712.2837 ；狄利克雷与特征标，见 https://arxiv.org/pdf/1209.3657 。
- **篇幅风险**：低。$K$ 的硬算只写一次。

### 3.4 `maschke-theorem` 马施克定理（第 16 层，约 90 分钟，`full`）

- **要回答的问题**：[复特征值与旋转](lesson:math.linear-algebra.complex-eigenvalues)开头的规则 $(x,y)\mapsto(x-2y,\ x-y)$，四步回到原处，点却忽远忽近，走的是椭圆。换一把「歪尺子」来量长度，它就是规规矩矩的转 $90^\circ$。这把尺子怎样造出来，不靠凑？
- **讲解主线**：
  1. 先例子：普通的尺子在四步里量出四个平方，取平均。得到的新内积是 $1.5x^2-3xy+3y^2$，用它量，每步长度不变。为什么灵：再走一步，四个数只是换了次序。
  2. `def-invariant-inner-product` 不变内积：$\langle g\vb u,g\vb v\rangle=\langle\vb u,\vb v\rangle$。
  3. `thm-averaging`：有限群的表示总有不变内积，$\langle\vb u,\vb v\rangle'=\frac1{\lvert G\rvert}\sum_g\langle g\vb u,g\vb v\rangle$。证全，指出「换 $h$ 只是重排」和「正数的平均是正数」两步；在 $\Z_2$ 上后一步会坏。
  4. `def-unitary-representation` 酉表示；`thm-unitarizable`：有限群的表示都等价于酉表示（取不变内积下的正交规范基，`hermitian-unitary#def-unitary`）。
  5. `thm-invariant-complement`：不变子空间的正交补（对不变内积）也不变。
  6. `thm-maschke` 马施克定理：有限群在复数上的有限维表示完全可约。对维数归纳。
  7. `thm-finite-order-diagonalizable`：有限群里每个 $\rho(g)$ 能对角化，特征值是单位根。证：取不变内积，$\rho(g)$ 有一个特征向量，和它垂直的那些向量也被 $\rho(g)$ 留住，对维数归纳。（别用「交换群的不可约表示是一维的」，那条在同一波的 `schur-lemma`；`hermitian-unitary` 只证了厄米矩阵能用酉矩阵对角化，酉矩阵的只在它 p7 的解答里叙述过，没有证。）
  8. `thm-averaged-projection` 第二种证法，不用内积：任取到 $W$ 的投影 $P_0$，$P=\frac1{\lvert G\rvert}\sum_g\rho(g)P_0\rho(g)^{-1}$ 和每个 $\rho(h)$ 都交换（「交缠算子」这个词在同一波的 `schur-lemma` 里定义，这里不用），仍是到 $W$ 的投影，核就是不变的补空间。只要 $\lvert G\rvert$ 能除，换别的数也行。
  9. `thm-fixed-vectors`：$\frac1{\lvert G\rvert}\sum_g\rho(g)$ 是到不动向量空间 $V^G$ 的投影，迹是 $\dim V^G$。
  10. 两种坏法。$\Z$：没有「除以个数」，$\begin{pmatrix}1&n\\0&1\end{pmatrix}$ 量出的长度没有上界，也就没有不变的尺子。$\Z_2$ 作用在两个比特上：$1+1=0$，除不了 $2$，四个向量里 $(1,0)$ 不动，另外两条直线互换，没有不变的补空间。
- **例题**：例 1 算出开头的内积，取一组正交规范基，矩阵变成 $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$。例 2 $S_3$ 的 3 维置换表示里，拿 $P_0$（推到 $(1,1,1)$、只看第一个坐标）求平均，得到「三个数都换成平均数」。
- **图**：SVG，同一个椭圆轨道上的四个点，左边是普通的格子，右边是按新尺子画的格子，点落在圆上。
- **术语**：进表 `invariant-inner-product` 不变内积 invariant inner product、`unitary-representation` 酉表示 unitary representation、`maschke-theorem` 马施克定理 Maschke's theorem。只加锚点：不动向量。
- **题目草案**：
  - p1 简单：斜着照的镜子 $S=\begin{pmatrix}1&1\\0&-1\end{pmatrix}$，$S^2=I$。对 $\{I,S\}$ 求平均，新内积下 $\langle\vb e_2,\vb e_2\rangle'$ 是多少：$\frac32$。
  - p2 简单（多选，B C E）：哪些一定能拆成不可约表示的直和：$\Z$ 在 $\C^2$ 上；$S_4$ 在 $\C^{10}$ 上；$\Z_3$ 作用在三个比特上（数照模 2 算）；$\Z_2$ 作用在两个比特上；$D_5$ 在次数不超过 $4$ 的复系数二元多项式上。
  - p3 中等 ◆：晶格取两条棱作基，某个对称操作的矩阵是 $\begin{pmatrix}0&-1\\1&1\end{pmatrix}$，做六次复原。没有给棱长和夹角。求两条棱的夹角：$60$ 度（棱也被逼得一样长）。
  - p4 中等（exact）◇：1926 年本多光太郎和茅诚司把铁做成单晶来量，发现沿立方体的棱磁化最省力，沿体对角线最费力。能量是磁化方向 $(x,y,z)$ 的多项式，要在立方体的 48 个对称（含照镜子）下不变。2 次的只有 $x^2+y^2+z^2$，说不出方向，所以要更高次。线性无关的 6 次不变多项式有几个：$3$。（$r^6$、$r^2(x^4+y^4+z^4)$、$x^2y^2z^2$。）
  - p5 难：把第二种证法写全，并指出每一步用没用到复数、有限。由此说明 p2 里比特的那一项。
  - p6 难 ◆：$p$ 盏灯围一圈，$p$ 是素数，每盏的状态是 $\Z_p$ 里的一个数，$\Z_p$ 转这一圈。证明「全部相同」这条不变的直线没有不变的补空间。（不变的补空间要含一个坐标和不为零的向量，把它转一圈加起来落回那条直线。）所以条件「除得了 $\lvert G\rvert$」去不掉。
  - p7 思考 ◇：1897 年赫尔维茨想对全体转动求平均。转动有无穷多个，他把求和换成了积分。为什么对圆周上的转动行，对整数的平移不行？需要这个群有什么？（丁的李群从这里接，只要说出「总量有限、挪一挪不变」。）
  - p8 思考 ◇：1970 年，克劳瑟等人第一次由电子显微镜的照片算出球形病毒的立体样子，靠的是外壳有二十面体的 60 个转动对称。照片满是噪声，把转过去的 60 份取平均，就清楚多了。噪声大约降到几分之一（各份的噪声互相独立时是 $\frac1{\sqrt{60}}\approx0.13$）？有些病毒（例如疱疹病毒，不是 1970 年那两种）十二个角里只有一个装着放出 DNA 的「门」，平均以后它去哪了？照本节的话说，留下的是哪个子空间，丢掉的是什么？
- **误区候选**：「平均以后的内积和原来的差一个倍数」；「拆法唯一」。
- **留给后面**：重数唯一归 `orthogonality-relations`。`schur-lemma` 同一波，别引。
- **史料**：铁单晶，见 https://arxiv.org/pdf/2302.03808 ；病毒，见 https://pubmed.ncbi.nlm.nih.gov/4314822 、https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4360125/ 。马施克的两篇在 1898、1899 年，见 https://ncatlab.org/nlab/show/Maschke%27s+theorem 。赫尔维茨 1897 年《用积分造不变量》，把有限群的求和换成旋转群上的积分，见 https://ar5iv.arxiv.org/html/2201.11144 、https://eudml.org/doc/58378 。谁最先对有限群平均出不变的厄米形式（常说是洛维、莫尔，1896 年），没查到，正文不写。
- **篇幅风险**：低。

### 3.5 `characters` 特征标（第 17 层，约 90 分钟）

- **要回答的问题**：两本舞谱，各有 8 个 $2\times2$ 的矩阵，数字完全不同。要判断是不是同一个表示，得找一个 $P$ 同时管住 8 个等式。有没有办法只比几个数？化学家的手册干脆不印矩阵，每个操作只印一个数。整个矩阵压成一个数，丢掉的东西怎么就不要紧？
- **讲解主线**：
  1. 先例子：转 $90^\circ$ 的矩阵不管用什么基写，迹都是 0；迹还只看转角，不看绕哪根轴。
  2. `def-character` 特征标（character）：$\chi_V(g)=\tr\rho(g)$。不可约表示的叫不可约特征标。
  3. `thm-character-basic`：$\chi(e)=\dim V$；等价的表示特征标相同（`diagonalization#thm-similar-charpoly`）；$\chi(hgh^{-1})=\chi(g)$；$\chi_{V\oplus W}=\chi_V+\chi_W$；有限群时 $\chi(g^{-1})=\overline{\chi(g)}$。
  4. `def-class-function` 类函数：在每个共轭类上取一个值的函数，全体的维数是共轭类数。接 `class-equation`：手册的表头为什么按类列。
  5. `thm-permutation-character`：置换表示的特征标是不动点的个数；$V_{\mathrm{std}}$ 的是不动点数减 1。
  6. `thm-character-bound`：有限群，$\lvert\chi(g)\rvert\le\dim V$，等号当且仅当 $\rho(g)$ 是数量矩阵；$\chi(g)=\dim V$ 当且仅当 $g$ 在核里。`def-character-kernel`。
  7. `thm-rotation-character`：绕任何轴转 $\theta$，$3\times3$ 的迹是 $1+2\cos\theta$。
  8. `def-dual-representation` 对偶表示：$\rho^*(g)=(\rho(g)^{-1})\T$，特征标是 $\overline\chi$。例：$\Z_3$ 的 $\chi_1$、$\chi_2$ 互为对偶。（用矩阵定义，不引 `dual-space`，它不在链上。）
  9. 反过来行不行：$\Z$ 的 $\begin{pmatrix}1&n\\0&1\end{pmatrix}$ 和两份平凡表示，特征标都是 $2$，不等价。有限群时特征标就够了，证明在 `orthogonality-relations`。
- **例题**：例 1 立方体的 24 个旋转分 5 类（`class-equation` p8），写出它在 8 个顶点、12 条棱、空间 $\C^3$、4 条体对角线上的四行特征标：$(8,0,0,2,0)$、$(12,0,0,0,2)$、$(3,1,-1,0,-1)$、$(4,0,0,1,2)$，列的次序是不转、转 $90^\circ$、绕面心轴转 $180^\circ$、转 $120^\circ$、绕棱中点轴转 $180^\circ$。例 2 四旋翼的 $(4,0,0,2,0)$ 恰好等于三份之和，一眼对上 3.2 的拆法。
- **图**：SVG，左边两组不同的 $2\times2$ 矩阵，箭头各指向同一行数；右边是 5 个共轭类的条带。
- **术语**：进表 `character` 特征标 character、`class-function` 类函数 class function、`dual-representation` 对偶表示 dual representation。
- **题目草案**：
  - p1 简单（tuple, exact）◆：二十面的骰子有 20 个面、12 个顶点、30 条棱。绕过一对顶点的轴转 $72^\circ$，三个置换表示的特征标依次是：$(0,2,0)$。
  - p2 简单（多选，B C E）：$g$ 做两次回到原样，在 5 维表示里 $\chi(g)$ 可能是：$0$、$3$、$-5$、$2$、$1$。
  - p3 中等（tuple, exact）◆：骰子的三对对面，给每对写一个数，三个数之和是 0，这是 2 维的表示。转 $90^\circ$、绕体对角线转 $120^\circ$ 的特征标是：$(0,-1)$。
  - p4 中等 ◆：一只足球绕五边形的中心转 $72^\circ$、转 $144^\circ$，矩阵的迹各是多少（保留四位有效数字）：$1.618$、$-0.6180$。一个是黄金比，一个是它倒数的相反数。解答末尾说：所以怎样选基，这个矩阵都不会全是整数。
  - p5 难：证明等号成立的条件，并证明 $\{g:\lvert\chi(g)\rvert=\chi(e)\}$ 是正规子群。
  - p6 难 ◇：1982 年以后，人们在合金里又找到八重、十重、十二重对称的准晶。晶格里转一下，矩阵全是整数，迹也就是整数。（1）证明做 5 次才第一次复原的整数矩阵至少是 $4\times4$，并写出一个。（2）转 $45^\circ$、转 $30^\circ$ 呢，也就是整数矩阵有特征值 $e^{\pi i/4}$、$e^{\pi i/6}$？（别写「5 阶矩阵」，全站的「$n$ 阶」指 $n$ 行 $n$ 列；也别只说「做 12 次才复原」，那样还能由 3 次的和 4 次的拼出来，特征值里没有 $e^{\pi i/6}$。可以用：$x^4+x^3+x^2+x+1$、$x^4+1$、$x^4-x^2+1$ 的根，不会是次数更低的整系数多项式的根。）所以这几种花样都能看成 4 维晶格的影子。
  - p7 思考 ◇：1992 年戈登、韦布、沃尔珀特造出两面形状不同、音高完全一样的鼓，各由七个同样的三角形拼成。背后有一个简单的模型。三个比特的非零向量有 7 个，叫作点；$\{x:a_1x_1+a_2x_2+a_3x_3=0\}$（$\vb a\ne\vb0$）有 7 个，叫作线；群是可逆的 $3\times3$ 比特矩阵。（1）证明每个矩阵不动的点和不动的线一样多。（2）所以两个置换表示特征标相同。可是固定某一个点的全体矩阵（24 个），没有一条线是它们全都固定的。这说明「作用」和「表示」哪个记得多？（3）鼓的音高只由表示决定，由此说说为什么听不出形状。
  - p8 思考 ◇：1896 年以前，「特征标」只指满足 $\chi(gh)=\chi(g)\chi(h)$ 的函数，用在交换群上（韦伯，1882 年）。弗罗贝尼乌斯把它推广到任意有限群，放弃了这条性质。（1）特征标满足它，当且仅当表示是一维的。（2）守着旧定义，$S_3$ 能看见什么，看不见什么？（3）新定义留住了旧的哪些好处？
- **误区候选**：「特征标是同态」；「$\chi(g)=0$ 说明 $\rho(g)=0$」；「$\chi$ 总是实数」。
- **留给后面**：判断不可约、求重数全归 `orthogonality-relations`，这里只「对上」，不许说「所以就是」。
- **史料**：两面鼓，见 https://arxiv.org/abs/math/9207215 、https://arxiv.org/pdf/1305.1775 ；卡茨的问题热学 `density-of-states` p7 提过，回指；特征标一词的来历，见 https://arxiv.org/pdf/1209.3657 。
- **篇幅风险**：低。

### 3.6 `orthogonality-relations` 特征标的正交关系（第 18 层，约 105 分钟，`full`）

- **要回答的问题**：1971 年，水手 9 号从火星发回照片。信号微弱，比特常常收错。每 32 个比特管一个像素的灰度，就算其中错了 7 个，地面照样还原得出来。它只用 64 个码字，哪两个码字都恰好差一半，或者处处相反。这样整齐的一组码字从哪里来？
- **讲解主线**：
  1. 先例子：5 个比特照模 2 相加的群有 32 个元素，它的 32 个特征标都取 $\pm1$，各是一串 32 位的码。两个不同的特征标相乘，又是一个不平凡的特征标，加起来是 0，所以恰好一半相同。
  2. `thm-nontrivial-sum`：不平凡的不可约特征标，对全群求和是 0（平均投影到不动向量，不可约时没有）。
  3. `def-class-function-inner-product`：$\langle\varphi,\psi\rangle=\frac1{\lvert G\rvert}\sum_g\overline{\varphi(g)}\psi(g)$，对第二个线性；按共轭类合并时每类带上它的元素个数。
  4. `thm-schur-average`：任取线性的 $T:V\to W$，$\widetilde T=\frac1{\lvert G\rvert}\sum_g\sigma(g)^{-1}T\rho(g)$ 是交缠算子；$V$、$W$ 不可约、不等价时是 0，$W=V$ 时是 $\frac{\tr T}{d}I$。
  5. `thm-matrix-orthogonality` 矩阵元的正交：酉矩阵 $\rho^{(i)}$ 的矩阵元，$\frac1{\lvert G\rvert}\sum_g\overline{\rho^{(i)}_{kl}(g)}\,\rho^{(j)}_{mn}(g)=\frac1{d_i}\delta_{ij}\delta_{km}\delta_{ln}$。
  6. `thm-first-orthogonality` 不可约特征标是一组正交规范的类函数。推论：互不等价的不可约表示，个数不超过共轭类数。
  7. `thm-multiplicity`：$V\cong\bigoplus m_iV_i$ 时 $m_i=\langle\chi_i,\chi_V\rangle$。所以份数和拆法无关，特征标相同就等价（`thm-same-character`）。
  8. `thm-irreducibility-criterion`：$\langle\chi,\chi\rangle=\sum m_i^2$，等于 1 当且仅当不可约。补上 `schur-lemma` 的反面：只有数量矩阵和它交换，就不可约。
  9. `thm-fixed-point-average`：置换表示里 $\langle\mathbf1,\chi\rangle$ 是轨道数，$\langle\chi,\chi\rangle$ 是「点对」的轨道数。推论 `thm-two-transitive`：任何两个不同的点能送到任何两个不同的点时，$\chi-1$ 不可约。
- **例题**：例 1 四旋翼的 $\chi=(4,0,0,2,0)$，类的大小 $1,2,1,2,2$，算出 $1,1,2$ 三份，不用再找子空间。例 2 立方体的 6 个面：$\langle\chi,\chi\rangle=3$，拆成 $1+3+2$ 三个不同的不可约表示，和 `characters` 的三维空间、三对对面对上。
- **图**：SVG，$32\times32$ 的黑白方块图（0、1 换成黑、白），标出两行比较时相同和不同的位置各 16。
- **术语**：进表 `orthogonality-relations` 正交关系 orthogonality relations、`multiplicity` 重数 multiplicity（和线性代数的代数重数、几何重数按意思分开）。
- **题目草案**：
  - p1 简单（tuple, exact）：$S_3$ 的一个表示，特征标在恒等、对换、3-轮换上是 $5$、$1$、$-1$。平凡、符号、2 维的不可约表示各出现几次：$(1,0,2)$。
  - p2 简单（多选，B C）：$S_3$ 上的类函数（次序同上），哪些是不可约特征标：$(3,1,0)$、$(1,-1,1)$、$(2,0,-1)$、$(2,0,2)$、$(1,1,-1)$。
  - p3 中等（exact）◇：1708 年蒙莫尔分析一种赌法：洗好 13 张牌，从 A 数到 K，边数边翻，翻到的正是数的那张就算中。平均中几张，和牌数无关，是 $1$。中的张数，立方以后再平均，是多少：$5$。（三元组的轨道有 5 条；直觉以为和 13 有关。）
  - p4 中等（exact）◇：接开头。收到一串 32 位，和每个码字比，相同的位数减去不同的位数当作得分。没有错时，对的码字得 32 分，错的得 0 分或 $-32$ 分。传错了 7 位，错的码字最多能得几分：$14$，对的还有 $18$ 分，所以认得出；错 8 位就可能打平。
  - p5 难 ◆：证明 $n\ge4$ 时，只许偶置换来换 $n$ 个坐标，$V_{\mathrm{std}}$ 仍不可约；$n=3$ 时不行。再用到魔方：只看 8 个角块的位置，任意两块能送到任意两处，说明位置的 7 维标准表示不可约。
  - p6 难 ◇：1872 年若尔当证明，有限群作用在 $n\ge2$ 个点上、只有一条轨道时，总有一个元素把每个点都挪动了。（1）用平均的不动点数证明它。（2）证明这样的元素至少占 $\frac1n$。提示：把 $(\chi(g)-1)(\chi(g)-n)$ 对全群加起来。（这个界 1992 年才由卡梅伦和科恩写出来。）
  - p7 思考：两个表示 $\rho$、$\sigma$，每一个 $g$ 都单独找得到 $P_g$，使 $\sigma(g)=P_g^{-1}\rho(g)P_g$。有没有一个 $P$ 能管所有的 $g$？有限群时呢？换成 $\Z$ 呢？随便两对矩阵 $(A,B)$、$(A',B')$，$A$ 相似于 $A'$、$B$ 相似于 $B'$，能同时换过去吗？差别在哪里？
  - p8 思考 ◇：1893 年阿达马问，$n$ 行 $n$ 列、只填 $\pm1$ 的方阵，什么时候能让各行两两正交。（1）说明比特群的特征标给出 $n=1,2,4,8,16,\dots$ 的例子。（2）证明 $n>2$ 时 $n$ 必须是 4 的倍数。（3）4 的倍数是不是都行，至今没有人知道。$n=668$ 从 2004 年起是最小的一个悬案，2026 年 8 月才有人宣布造了出来。为什么比特群的特征标连 $12$ 都帮不上？（最小的悬案现在是哪个数，写稿时再查：2026 年 10 月的综述说是 $3452$，另一篇引的早一版说是 $2396$，变得很快，题面不写这个数。）
- **误区候选**：「求内积时每个共轭类算一次」（要乘上类的大小）；「重数由正交关系算出来是分数，说明算错」要写成检查办法。
- **留给后面**：个数正好等于共轭类数归 `regular-representation`。投影公式归 `projection-operators`。
- **史料**：水手 9 号用 32 位、64 个码字、能纠 7 个错，见 https://www.wikipedia.org/wiki/Walsh_code 、https://www.johndcook.com/blog/?p=247633 ；若尔当 1872 年和 $\frac1n$，见 https://arxiv.org/pdf/1403.7666 。蒙莫尔 1708 年的简化玩法就是 13 张、从 A 数到 K，见 https://mathshistory.st-andrews.ac.uk/Extras/Montmort_Treize 、https://arxiv.org/pdf/math/0703900 ；668 的来龙去脉，见 https://arxiv.org/html/2610.27175 （综述，还没有同行评审，说自己验过那十二个矩阵）、https://hexagonmath.org/pdf/2611.00637v1 。阿达马 1893 年没有另查，写稿时核。
- **篇幅风险**：中。超了先把矩阵元正交的证明压成三行：在上一条里让 $T$ 只有一个元素是 1。

### 3.7 `regular-representation` 正则表示（第 19 层，约 110 分钟）

- **要回答的问题**：1886 年前后，戴德金摆弄一种行列式。把 $S_3$ 的六个元素各换成一个字母，照乘法表摆成六阶方阵，第 $g$ 行第 $h$ 列填 $x_{gh^{-1}}$。照定义展开是 $720$ 项，合并以后还剩 $146$ 项。他却发现它能分解：两个一次式，乘上一个二次式的**平方**。1896 年他写信把问题交给弗罗贝尼乌斯。为什么偏偏是平方？
- **讲解主线**：
  1. 先例子：$\Z_3$ 的行列式 $a^3+b^3+c^3-3abc$ 分成三个一次式，各对应一个一维表示。
  2. `def-regular-representation` 正则表示：以 $G$ 的元素为基，$g\,\vb e_h=\vb e_{gh}$（`group-actions#def-left-multiplication-action`），$\lvert G\rvert$ 维。
  3. `thm-regular-character`：$\chi_{\mathrm{reg}}(e)=\lvert G\rvert$，别处都是 0（左乘不动任何元素）。
  4. `thm-regular-decomposition`：每个不可约表示 $V_i$ 恰好出现 $d_i$ 次。一行就够：$\langle\chi_i,\chi_{\mathrm{reg}}\rangle=d_i$。**证全。**
  5. `thm-sum-of-squares`：$\sum d_i^2=\lvert G\rvert$。推论：交换群恰有 $\lvert G\rvert$ 个不可约表示；群交换，当且仅当 $d_i$ 全是 1。
  6. `thm-number-of-irreducibles`：互不等价的不可约表示的个数等于共轭类数。**证全**：设类函数 $f$ 和所有 $\chi_i$ 正交，$\sum_g\overline{f(g)}\rho(g)$ 和群交换，在每个 $V_i$ 上是数，迹是 0，所以是零；用在正则表示的 $\vb e_e$ 上，$f=0$。
  7. `thm-column-orthogonality` 列正交：$\sum_i\overline{\chi_i(g)}\chi_i(h)$ 在 $g$、$h$ 共轭时是 $\frac{\lvert G\rvert}{\lvert\operatorname{Cl}(g)\rvert}$，否则是 0。理由：行正交规范的方阵，列也是。**证全。**
  8. `thm-class-sum`：一类元素之和作用在 $V_i$ 上，是数 $\frac{\lvert C\rvert\chi_i(C)}{d_i}$。`young-diagrams` 的洗牌、p8 要用。
  9. `thm-matrix-coefficients-basis`：全部矩阵元 $\rho^{(i)}_{kl}$ 是 $G$ 上函数空间的一组正交基，个数正好是 $\sum d_i^2$。
  10. `thm-group-determinant`：$\Theta(x)=\prod_i\det\bigl(\sum_gx_g\rho_i(g)\bigr)^{d_i}$。证：行列式就是 $\sum x_g\rho_{\mathrm{reg}}(g)$ 的。各因子不可约，这里不证。回答开头：2 维表示在正则表示里出现两次。
  11. `thm-dimension-divides`：$d_i$ 整除 $\lvert G\rvert$。定理，这里不证。
- **例题**：例 1 照戴德金的次序写出 $S_3$ 的三个因子：$u+v$、$u-v$，和 $x_1^2+x_2^2+x_3^2-x_4^2-x_5^2-x_6^2-x_1x_2-x_1x_3-x_2x_3+x_4x_5+x_4x_6+x_5x_6$。例 2 $Q_8$ 有 5 类，$8=1+1+1+1+4$，戴德金做的第二个例子；四个一次式，一个二次式的平方。
- **图**：SVG，六阶群行列式的方阵用六种颜色填，旁边是换基以后的样子：对角线上 $1$、$1$、$2\times2$、$2\times2$ 四块。
- **术语**：进表 `regular-representation` 正则表示 regular representation、`group-determinant` 群行列式 group determinant。只加锚点：矩阵元。
- **题目草案**：
  - p1 简单（tuple, exact）◆：立方体的 24 个旋转分成 5 个共轭类。五个不可约表示的维数，从小到大：$(1,1,2,3,3)$。（只有这一种写法，像猜谜。）
  - p2 简单（多选，A D）：哪些话对：12 个元素的群要是有 3 维的不可约表示，一维的就有 3 个（原来写 15 个元素、6 个，可 15 个元素的群都交换，根本没有 3 维的，前提是空的；12 有 $A_4$，$12-9=3$ 也不用「维数整除阶」就只能是三个 1）；每个群的维数最大的不可约表示只有一个；两个群的维数列表相同就同构；100 个元素的群，不可约表示的维数都不超过 9；共轭类越多，维数的平方和越大。
  - p3 中等（exact）◆：碳 60 的 60 个碳原子，各出一个电子轨道。60 个旋转把任一个碳原子恰好一次地送到每一个碳原子。设能量的矩阵只有旋转对称，没有别的巧合，能级一共有几个不同的值：$16$（$1+3+3+4+5$）。直觉以为接近 60。（核稿时把 60 阶的紧束缚矩阵对角化过：90 根键都一样强时，一个五重的和一个四重的碰巧重合，只有 15 个不同的值；真的碳 60 有长短两种键，两种强度取得不一样，就是 16 个。解答可以拿这件事当「巧合」的例子。）
  - p4 中等（exact）◇：照戴德金的次序，$x_1$ 到 $x_6$ 取 $3,1,0,1,1,0$。求这个六阶行列式的值：$432=6\cdot2\cdot6^2$。
  - p5 难：右乘 $\vb e_h\mapsto\vb e_{hg^{-1}}$ 也是表示。证明和左乘全都交换的矩阵，正好是右乘的线性组合。
  - p6 难 ◇：1928 年狄拉克要四个矩阵 $\gamma_1,\dots,\gamma_4$，平方都是 $I$，两两反交换。（1）它们和 $-I$ 生成 32 个元素的群，求它的共轭类数（17）。（2）证明这样的四个矩阵至少是 $4\times4$ 的，而且不计换基只有一种。（3）他为什么没有别的选择？（`hermitian-unitary` p3 证过二阶的最多凑三个，回指。）
  - p7 思考 ◇：贝多芬第九交响曲第二乐章的第 143 到 176 小节，和弦照 C 大、a 小、F 大、d 小、降 B 大……走，每步只动一个音，连着 19 个。大小三和弦一共 24 个。规定 $R$ 把大三和弦换成下方小三度的小三和弦，$L$ 换成上方大三度的小三和弦，反过来也一样。（1）照这条路走下去，会不会走遍 24 个？（2）移调和倒影也组成 24 个元素的群。证明先移调再做 $R$，和先做 $R$ 再移调一样。（3）对照左乘和右乘，说说两个群的关系。
  - p8 思考 ◇：弗罗贝尼乌斯 1896 年定义特征标时，还没有用矩阵。他数的是：两类里各取一个相乘，落在第三类里几次。（1）对 $S_3$ 数出「对换乘对换」。（2）由一类元素之和是数，推出特征标满足的方程，验证 $S_3$ 的三行都是解。（3）没有矩阵，这些数从哪里看出是「维数」的？
- **误区候选**：「不可约表示和共轭类一一对应」（个数相等，一般没有自然的配对，$S_n$ 是例外）；「正则表示里每个不可约表示出现一次」。
- **留给后面**：完整的表归 `character-tables`。
- **史料**：戴德金的两个例子和分解式、信里的提议、弗罗贝尼乌斯引言里的「今年四月」，见 https://kconrad.math.uconn.edu/articles/groupdet.pdf ；弗罗贝尼乌斯的回信在 1896 年 4 月 12、17、26 日，见 https://www.ams.org/notices/199803/lam.pdf ；第九交响曲的小节数和 19 个和弦，见 https://arxiv.org/pdf/0711.1873 。
- **篇幅风险**：中。矩阵元那一条可以压成一段。

### 3.8 `character-tables` 特征标表（第 20 层，约 120 分钟）

- **要回答的问题**：两个群都有 8 个元素。除了「不动」，正方形的对称里有五个做两次就复原，四元数群里只有一个。它们明明不是一个群，把特征标列成表，却一个数也不差。这张表到底记住了群的什么，忘了什么？
- **讲解主线**：
  1. `def-character-table` 特征标表：行是不可约特征标，列是共轭类，列头写代表元和类的大小。方的（`regular-representation`）。
  2. `thm-table-checks` 四条检查放在一处：行正交（带类的大小），列正交，第一列平方和是 $\lvert G\rvert$，每个数是单位根之和。
  3. `def-lift` 提升：$N$ 正规，$G/N$ 的表示接在自然同态（`normal-subgroups#def-natural-homomorphism`）后面，成了 $G$ 的表示，仍不可约。
  4. `thm-one-dimensional`：设 $G'$ 是全体 $aba^{-1}b^{-1}$ 生成的子群，一维表示正好是 $G/G'$ 的提升，个数是 $[G:G']$。（`normal-subgroups` p8 已问过「让商群交换」。）
  5. `thm-twist`：一维表示乘上不可约表示，仍不可约。
  6. $S_3$：$\mathbf1$、`\sgn`、$V_{\mathrm{std}}$。符号表示引 `permutation-parity#thm-sign-hom`。
  7. $D_4$ 和 $Q_8$ 一起做：都有四个一维的，剩下的 2 维那行由列正交补出 $(2,-2,0,0,0)$。两张表一样。
  8. $A_4$：$V=\{e,(1\ 2)(3\ 4),\dots\}$ 正规，商有 3 个元素，出三个一维的，带 $\omega$；再加 3 维的。边界情况：两类 3-轮换互为逆，表里有虚数。
  9. $S_4$：到 $S_3$ 的同态（四个数配成两对，有三种配法，$S_4$ 换这三种）把 $S_3$ 的表提上来，再加 $V_{\mathrm{std}}$ 和它乘上符号的那个（张量积还没讲，不写 $\otimes$）。`thm-cube-group`：接着用三行证立方体的旋转群同构于 $S_4$：24 个旋转换 4 条体对角线，四条都不动的只有不转，个数又都是 24。以后立方体的表就是这一张。
  10. `thm-read-normal`：从表里读：核是 $\chi(g)=\chi(e)$ 的类之并；正规子群都是若干个核的交；群是单群，当且仅当每个不平凡的 $\chi$ 都只在 $e$ 取到 $\chi(e)$。中心是每行都取到最大模的那些列。
  11. `thm-real-table`：$g$ 和 $g^{-1}$ 总共轭，当且仅当表全是实数。$S_n$ 是这样。
  12. `def-point-group` 点群的熊夫利记号：$C_n$、$C_{nv}$、$D_n$、$D_{nh}$、$T_d$、$O$、$O_h$，说清「化学的 $C_{3v}$ 和 $D_3$ 都同构于这里的 $D_3$」。给 `molecular-vibrations` 用。
- **例题**：例 1 从头造 $S_4$ 的表，每一行说来历，最后用列正交核一遍。例 2 开头的问题：$D_4$、$Q_8$ 的表，和它们差在哪。
- **图**：SVG，$S_4$ 的 $5\times5$ 表，行按来历涂色（提升来的三行、标准表示、乘上符号的）。
- **术语**：进表 `character-table` 特征标表 character table、`sign-representation` 符号表示 sign representation、`lift` 提升 lift、`commutator-subgroup` 换位子群 commutator subgroup（甲稿的 `solvable-groups` 也起名、进抽象代数的表；它不在这里的链上，照「两个领域都讲就各自定义」，两边各有一个 id，`thm-one-dimensional` 那一段自己下定义）、`point-group` 点群 point group。
- **题目草案**：
  - p1 简单（exact）：$x\mapsto ax+b$（$a\ne0$，照模 5 算）组成 20 个元素的群，有 5 个共轭类，四个不可约表示是一维的。第五行在「平移」那一类上的值：$-1$。
  - p2 简单（多选，A C D）：给出一张 $5\times5$ 的表（$D_4$ 的，不说是谁的）。哪些事单凭它就能断定：群有几个元素；群里做两次就复原的元素有几个；中心有几个元素；有没有恰好 4 个元素的正规子群；群能不能由平面上的转动和翻折组成。
  - p3 中等（tuple, exact）◆：一本旧书里撕剩下一张表，群的名字没了：五行，第一列是 $1,1,1,3,3$，三个一维的行里有 $\omega$，两个 3 维的行里有 $\frac{-1\pm i\sqrt7}2$。填：群有几个元素、$G'$ 有几个元素、中心有几个元素：$(21,7,1)$。
  - p4 中等（tuple, exact）◆：$S_4$ 有两个 3 维的不可约表示。一个是骰子的 24 个旋转，一个是甲烷分子的 24 个对称（含照镜子）。对换 $(1\ 2)$ 在两者里的迹各是多少：$(-1,1)$。（骰子里它是翻个面，甲烷里它是照镜子。）
  - p5 难 ◇：伯恩赛德 1900 年的文章里有一条怪事：$\lvert G\rvert$ 是奇数时，元素个数减去共轭类数，总是 16 的倍数。证明它。（1）除 $e$ 以外没有元素和自己的逆共轭，所以除平凡的以外，不可约特征标两个两个互为共轭。（2）用「维数整除 $\lvert G\rvert$」和平方和。拿第 3 题那张撕剩下的表验一遍：$21-5=16$。
  - p6 难 ◇：弗罗贝尼乌斯 1896 年 4 月 26 日写给戴德金的信里，就列出了 $A_4$、$A_5$、$S_4$、$S_5$ 和一个 168 个元素的群的特征标，第二年他才把它们和矩阵连起来。重做其中一张。$A_5$ 的五个共轭类有 $1,15,20,12,12$ 个元素。造出它的表：先由 5 个点得到 4 维的，由平方和猜出 $1,3,3,4,5$，5 维的由「6 条直径」来，两个 3 维的由正交关系解出，里面有黄金比。再从表里读出 $A_5$ 是单群。（足球转 $72^\circ$ 的 $1.618$ 见 `characters` p4。）
  - p7 思考 ◇：1897 年伯恩赛德的《有限阶群论》说，线性变换那种表示连提都不提，因为很难找到一条结论，由它得到是最直接的。1911 年第二版改口说，原先略去它的理由「不再成立」。中间 1904 年，他用特征标证明了：元素个数是 $p^aq^b$ 的群不是单群（除了素数个元素的）。（1）设已知一条事实：某个共轭类的元素个数是大于 $1$ 的素数幂，群就不是单的。（「大于 1」不能省：$\Z_p$ 的每个类都只有 $1=p^0$ 个元素，它却是单的。类里只有一个元素的情形要另说：那个元素在中心里。$a=0$ 或 $b=0$ 也另说。）用类方程和「$G$ 有元素个数为 $p^a$ 的子群」推出他的定理。（2）这里特征标做了哪件数个数做不到的事？
  - p8 思考 ◇：化学家的表右边总多印一栏，写着 $x$、$y$、$z$ 和三个转动各属于哪一行。$C_{3v}$ 和 $D_3$ 的左半边一模一样，右边不同。（1）为什么左边会一样？（2）右边那一栏多说了什么？（3）给 $D_4$、$Q_8$ 的表再添一样东西，每一类平方以后落在哪一类，就分得开它们。为什么？（4）1963 年布劳尔问：表再添上每一类的各次方（不只平方）落在哪一类，是不是总能定下一个群？第二年戴德举出反例。由此说说「把群变成一张表」这件事得失各在哪里。
- **误区候选**：「表相同，群就同构」（开头就是反例，写成误区时换成「维数和个数都相同」）；「表里都是整数」。
- **留给后面**：3 维的平方怎样拆归 `tensor-products`。
- **史料**：两版序言，见 https://mathshistory.st-andrews.ac.uk/Extras/Burnside_groups/ ，1904 年的 $p^aq^b$ 登在《伦敦数学会会刊》第 2 辑第 1 卷 388 到 392 页，见 https://groupprops.subwiki.org/wiki/Burnside%E2%80%99s_theorem ；「模 16 同余」在他 1900 年《奇数阶群的几条性质》里，读过扫描件的文字，见 https://zenodo.org/records/1861774/files/article.pdf ；1896 年 4 月 26 日信里的几张表，见 https://mathshistory.st-andrews.ac.uk/Biographies/Frobenius/ ；布劳尔的问题，见 https://www.wikipedia.com/wiki/Character_value 。
- **篇幅风险**：高，这一批最长。超过 130 时，先把 $A_4$ 挪进题目，再把点群记号挪到 `molecular-vibrations`。

### 3.9 `projection-operators` 投影算符与对称性分析（第 21 层，约 105 分钟）

- **要回答的问题**：在骰子的六个面上随便写六个数。每过一秒，每个面上的数换成四个邻面的平均。过很久会怎样，多快？要是写的正好是 1 到 6，对面之和是 7，一秒以后六个面就全是 $3.5$。为什么偏偏这时候一步到位？
- **讲解主线**：
  1. 先例子：六个数拆成三份：六个数的平均（1 维）；对面之差（3 维）；三对的和各偏离平均多少（2 维）。求平均那一步在三份上各乘 $1$、$0$、$-\frac12$。标准骰子没有第三份，所以一步就平了。
  2. `def-isotypic-component` 同型分量：$V$ 里所有和 $V_i$ 等价的不变子空间加起来，记 $V^{(i)}$。`thm-isotypic-decomposition`：$V=\bigoplus V^{(i)}$，这一层的拆法唯一（对照 `schur-lemma` p5：再往下拆就不唯一了）。
  3. `thm-projection-formula`：$P_i=\frac{d_i}{\lvert G\rvert}\sum_g\overline{\chi_i(g)}\rho(g)$ 是到 $V^{(i)}$ 的投影，$\sum P_i=I$，$P_iP_j=0$（$i\ne j$）。**证全**：$\chi_i$ 是类函数，所以 $P_i$ 和群交换，在每个 $V_j$ 上是一个数（`schur-lemma` 的 `thm-schur-scalar`）；迹由特征标的正交关系算出，这个数是 $\delta_{ij}$。
  4. `thm-transfer-operator`：$P^{(i)}_{kl}=\frac{d_i}{\lvert G\rvert}\sum_g\overline{\rho^{(i)}_{kl}(g)}\rho(g)$ 把第 $l$ 个基向量那一份送到第 $k$ 个。用它在 $V^{(i)}$ 里挑出配套的基，`def-symmetry-adapted-basis` 对称化的基。
  5. `thm-commuting-block`：$K$ 和每个 $\rho(g)$ 交换，在对称化的基下，$K$ 成了块：每个 $V_i$ 给一个 $m_i\times m_i$ 的块，重复 $d_i$ 次。推论：每个特征值的重数至少是某个 $d_i$。
  6. `def-accidental-degeneracy` 偶然简并：重数比对称逼出来的多。例：理想的正方形鼓面上，$1^2+7^2=5^2+5^2$ 三个模同频，$D_4$ 最多只逼出二重（振动与波 `membrane-modes`，旁白）。
  7. 用到振动：质量都相同时 $m\ddot{\vb x}=-K\vb x$（`normal-modes`），对称操作换小球、转位移，和 $K$ 交换。步骤写成四步。
  8. `thm-ring-modes`：$n$ 个一样的小球连成环，$\Z_n$ 的投影就是 $(1,\omega^k,\omega^{2k},\dots)$，$K$ 的特征值一眼读出；再加翻折，$k$ 和 $-k$ 成对简并。
  9. 省在哪里：三个小球的三角形有 6 个坐标，硬解是 6 次方程；拆成 $A_1+A_2+2E$ 以后只剩 $1\times1$ 和一个 $2\times2$，还事先知道有两个零频率来自平移，一个来自转动。
- **例题**：例 1 骰子：写出三个投影，证明长期趋于平均，偏差每秒减半，还来回变号。例 2 三个同样的小球用三根同样的弹簧连成正三角形，在平面里振动。求简正模：呼吸模 $\omega^2=\frac{3k}m$，二重的 $\omega^2=\frac{3k}{2m}$，另有三个零频率。
- **图**：SVG 三幅骰子的展开图，分别填三份各一例；另一张：三角形的呼吸模和二重模的箭头。
- **术语**：进表 `isotypic-component` 同型分量 isotypic component、`projection-operator` 投影算符 projection operator（和线性代数的「投影」、量子力学的投影算符按意思分开）、`accidental-degeneracy` 偶然简并 accidental degeneracy。只加锚点：对称化的基。
- **题目草案**：
  - p1 简单：$x\to-x$ 是两个元素的群，每个函数拆成偶的一份和奇的一份。$\frac1{1+e^x}$ 的偶的一份在 ${x=3}$ 处的值：$0.5$（处处都是）。
  - p2 简单（多选，B D E）：$K$ 是实对称矩阵，和下面的群的作用交换，群不可约表示的最大维数写在括号里。哪些话对：$D_4$（2）时每个特征值都至少二重；$S_4$（3）时特征值可以是单重的；知道了群和表示，就能算出特征值；$D_4$ 下出现三重的特征值，单凭这个对称解释不了；立方体的旋转转空间时，$K$ 只能是一个数。
  - p3 中等 ◇：1931 年休克尔算苯的六元环。六个电子，每个待在 $E_k=-2\cos\frac{2\pi k}6$（以 $\lvert\beta\rvert$ 为单位）的能级上，每级至多两个，从低往高填。换成三根各管各的双键，总能量是 $-6$。环比它低多少：$2$。
  - p4 中等 ◆：白磷分子是四个磷原子，排成正四面体，六根一样的弹簧连着。12 个坐标去掉平移和转动，剩 $A_1+E+T_2$，都只出现一次。用对称化的位移求 $\omega_{A_1}:\omega_E$：$2$。实测约 $599$、$361\,\mathrm{cm^{-1}}$，比是 $1.66$，解答里说模型漏了什么。
  - p5 难：把投影公式证全，并证明 $P_i$ 在不变内积下是正交投影。
  - p6 难 ◇：19 世纪的人喜欢算循环行列式，每行是上一行右移一格。证明它等于 $\prod_kf(\omega^k)$，$f$ 是以第一行为系数的多项式，$\omega=e^{2\pi i/n}$。用它算第一行是 $1,2,3,4$ 的（$-160$），再说说它是哪个群的群行列式。
  - p7 思考 ◇：1930 年维格纳头一个把特征标用到振动上：不解方程，只凭对称说出有几种频率。（1）对称能说出几种、各几重，说不出哪些？（2）有人量出一个分子有三个频率几乎重合，断言它有三维的不可约表示。这个推理有什么毛病？（3）反过来，简并的频率加一点微扰就分开了，说明什么？
  - p8 思考 ◆：在一圈 $n$ 个传感器上测温度，要把读数压缩着传。（1）照 $\Z_n$ 拆开，每一份代表什么样的起伏？（2）为什么管子缓慢均匀地散热时，各份各自衰减，互不掺和？（3）有一个传感器坏了，对称没有了，投影还能做吗，(2) 的好处还在吗？
- **误区候选**：「投影公式里取 $\chi_i(g)$ 就行」（要取共轭，$\Z_3$ 上会投到另一份）；「对称定出了频率」。
- **留给后面**：质量不同的真分子、红外和拉曼，全归 `molecular-vibrations`；本节不提选择定则。
- **史料**：休克尔 1931 年的论文，见 https://en.wikipedia.com/wiki/H%C3%BCckel_method ；白磷的三个频率，见 https://katalog.lib.cas.cz/KNAV/EdsRecord/edb,10719068 。骰子求平均的题常归在基里洛夫名下，没查到出处，正文不提名字。维格纳 1930 年的文章，见 https://eudml.org/doc/59305 、https://ar5iv.labs.arxiv.org/html/2205.14862 。
- **篇幅风险**：中。

### 3.10 `tensor-products` 表示的张量积（第 21 层，约 110 分钟）

- **要回答的问题**：1880 年居里兄弟发现，压一块水晶，两面会冒出电荷。今天的打火机、石英钟都靠它。食盐怎样压都没有电。不看原子，只看晶体的对称，就能说出食盐一定不行，水晶可以。怎么看出来的？
- **讲解主线**：
  1. 先例子：压力记成二次式 $x^2$、$xy$ 这样的 6 个量，电荷往哪边移是 3 个量；食盐有一个对称是把每个方向都反过来，二次式不变，箭头变号。
  2. `def-tensor-representation`：$(\rho\otimes\sigma)(g)(\vb v\otimes\vb w)=\rho(g)\vb v\otimes\sigma(g)\vb w$，张量积的定义引 `tensor-product#def-tensor-product`，线性延拓引 `#thm-universal`。同一个 $g$ 同时动两边。
  3. `thm-tensor-character`：$\chi_{V\otimes W}=\chi_V\chi_W$。**证全。**`character-tables` 的「乘上一维表示」是特例。
  4. `thm-tensor-multiplicity`：$V_i\otimes V_j\cong\bigoplus_kN_{ij}^kV_k$，$N_{ij}^k=\langle\chi_k,\chi_i\chi_j\rangle$。丁的 `clebsch-gordan` 引这一条，换成积分。
  5. `thm-hom-tensor`：$\Hom(V,W)\cong W\otimes V^*$（`tensor-product` p8），交缠算子正是其中的不动向量，$\dim\Hom_G(V,W)=\langle\chi_V,\chi_W\rangle$。推论：$V\otimes W$ 含平凡表示，当且仅当（两者不可约时）$W\cong V^*$，而且只含一次。
  6. `def-symmetric-square` 对称平方 $\Sym^2V$、反对称平方 $\Lambda^2V$：$V\otimes V$ 里对调两个因子不变、变号的张量。$\dim$ 是 $\frac{d(d+1)}2$、$\frac{d(d-1)}2$。
  7. `thm-square-characters`：$\chi_{\Sym^2V}(g)=\frac12\bigl(\chi(g)^2+\chi(g^2)\bigr)$，$\chi_{\Lambda^2V}(g)=\frac12\bigl(\chi(g)^2-\chi(g^2)\bigr)$。**证全**，用特征值。
  8. 和两个同样粒子的状态对上：玻色子的在 $\Sym^2V$，费米子的在 $\Lambda^2V$（量子力学 `identical-particles`，旁白）；三个以上还有别的，归 `young-diagrams`。
  9. `thm-invariant-tensors`：晶体的物理性质是一个张量，在晶体的每个对称下不变（诺伊曼原理，当作物理假设），所以独立的常数个数是不动向量空间的维数。回答开头：有反演时，奇数个指标的张量只能是零。
  10. `thm-powers-contain-all`：$V$ 忠实时，每个不可约表示都出现在某个 $V^{\otimes k}$ 里。思路，完整见 p6。
- **例题**：例 1 $S_3$ 的 $V_{\mathrm{std}}\otimes V_{\mathrm{std}}\cong\mathbf1\oplus\sgn\oplus V_{\mathrm{std}}$，不但数出来，还写出三份的基。例 2 立方体的旋转群，$\Sym^2\C^3\cong1+2+3$。去掉 $x^2+y^2+z^2$，剩下五个正是 $d$ 轨道的样子，所以晶体把五重的能级分成 $2+3$：贝特 1929 年就是这样算的。`schur-lemma` p8 当已知的 $1+2+3$ 在这里还上。
- **图**：SVG，$3\times3$ 的方格表示 $V\otimes V$，对角线连同上三角涂一色（6 格），另一色 3 格；下面画五个 $d$ 函数的平面示意，按 $2+3$ 分组。
- **术语**：进表 `tensor-product-representation` 表示的张量积 tensor product of representations、`symmetric-square` 对称平方 symmetric square、`alternating-square` 反对称平方 alternating square。
- **题目草案**：
  - p1 简单（exact）：$S_4$ 的 $V_{\mathrm{std}}\otimes V_{\mathrm{std}}$ 是 9 维的，拆成几个不可约表示：$4$（$1+2+3+3'$）。
  - p2 简单（多选，A C）：$V$、$W$ 都是有限群的不可约表示。哪些话对：$W$ 是一维的，$V\otimes W$ 就不可约；$V\otimes W$ 一定可约；$V\otimes V^*$ 恰好含一份平凡表示；$V\otimes V$ 一定含平凡表示；$V\otimes W$ 和 $W\otimes V$ 不等价。
  - p3 中等（exact）◇：贝特 1929 年还问：$f$ 轨道的七重能级放进立方晶体，分成几级？给出七个状态在五类旋转上的特征标 $7,-1,-1,1,-1$（次序同立方体的表）：$3$ 级（$1+3+3$）。稀土离子的颜色常和它有关。
  - p4 中等（exact）◆：水晶属于 $D_3$，三重轴，三根横着的二重轴。把压力（$\Sym^2\C^3$）变成电荷移动（$\C^3$）的线性规则，独立的常数有几个：$2$。
  - p5 难 ◇：1906 年弗罗贝尼乌斯和舒尔给出一个分辨 $D_4$、$Q_8$ 的数：$\frac1{\lvert G\rvert}\sum_g\chi(g^2)$。（1）证明 $V$ 不可约时它只能是 $1$、$-1$、$0$，分别对应 $V\otimes V$ 里不动的张量对称、反对称、没有。（2）对两个群的 2 维表示算出来：$1$ 和 $-1$。（3）由此说明 $Q_8$ 的这个表示写不成实矩阵。
  - p6 难 ◇：伯恩赛德的书里证过：$V$ 忠实，每个不可约表示就总会出现在某个 $V^{\otimes k}$ 里，可他没说要乘到第几次。1964 年布劳尔给出了一个界：$\chi_V$ 一共取 $r$ 个不同的值，$k=0,\dots,r-1$ 就够了。证明它：要是都不出现，$\chi_i$ 就和 $\chi_V$ 的每个次数小于 $r$ 的多项式正交；取一个在别的 $r-1$ 个值上是 0、在 $\dim V$ 上是 1 的多项式，全群只剩 $e$ 一项，矛盾。（不用范德蒙行列式，它不在链上。）对 $S_4$ 的 $V_{\mathrm{std}}$ 看看用不用得满（取 $3,1,0,-1$ 四个值，符号表示到 $k=3$ 才第一次出现，正好用满）。
  - p7 思考 ◇：没有反演中心的晶体类有 21 种，能压出电的却只有 20 种。缺的那一种是立方体的 24 个旋转组成的 $O$。（1）用特征标算出 $O$ 的常数个数是 $0$，正四面体的 $T_d$ 是 $1$（砷化镓就是）。（2）$O$ 没有反演，是哪些对称合起来把它堵死的？（3）「没有反演中心就能压出电」错在把什么当成了什么？
  - p8 思考 ◇：1979 年麦凯画了一种图。取定 2 维表示 $W$，每个不可约表示画一个点，$V_i\otimes W$ 含几次 $V_j$，就从 $i$ 到 $j$ 连几条线。（1）画出 $Q_8$、$D_4$、$S_3$ 的。（2）把维数标在点上，每个点的 2 倍等于邻居之和，为什么？（3）从 $\mathbf1$ 出发随便走，走第 $n$ 步时在 $\mathbf1$ 的走法有几条，代表 $W^{\otimes n}$ 的什么？对 $S_3$ 数 $n=6$（$11$）。
- **误区候选**：「两个不可约表示的张量积不可约」；「$V\otimes V$ 只有对称和反对称两份，所以只有两个不可约分量」。
- **留给后面**：$\SU(2)$ 的三角形规则归丁 `clebsch-gordan`；三个以上因子的对称型归 `young-diagrams`；拉曼归 `molecular-vibrations`。
- **史料**：贝特 1929 年《晶体中的谱项分裂》，见 https://link.springer.com/content/pdf/10.1007/1-4020-4496-8_71.pdf 与 https://www.cambridge.org/core/product/identifier/CBO9781139236294A040/type/BOOK_PART ；压电的 21 与 20，见 https://dictionary.iucr.org/Piezoelectricity 、https://it.iucr.org/Da/ch1o1v0001/sec1o1o4o4/ ；弗罗贝尼乌斯和舒尔 1906 年，见 https://en.wikipedia.org/wiki/Frobenius%E2%80%93Schur_indicator ；伯恩赛德的定理和布劳尔 1964 年加的界，见 https://arxiv.org/pdf/1409.7632 、https://www.ams.org/proc/1964-015-01/S0002-9939-1964-0158004-0/ ；麦凯的图在 1979 年圣克鲁兹的会上讲，1980 年印出，见 https://www-users.cse.umn.edu/~reiner/ReadingSeminars/McKaySeminar2016/McKaysOriginalPaper.pdf 。
- **篇幅风险**：中到高。超了先把第 10 条整条挪进 p6。

### 3.11 `molecular-vibrations` 分子的简正模与选择定则（新，第 22 层，约 115 分钟）

- **要回答的问题**：碳 60 有 60 个原子，振动的方式多达 174 种。1990 年，克雷奇默、霍夫曼等人烧石墨棒得到一撮黑灰，照红外光，显眼的只有四条线。他们却正因为**只有四条**，相信里面真有足球形的分子。为什么越少越说明问题？
- **讲解主线**：
  1. 先例子：水分子，三个原子，9 个坐标。$C_{2v}$ 四个操作，数一数各自挪动了谁。
  2. `def-displacement-representation` 位移表示：对称操作换原子、同时转位移，$3N$ 维。`thm-displacement-character`：$\chi(g)=N_g\cdot\tr R_g$，$N_g$ 是没挪地方的原子数，$R_g$ 是 $g$ 的 $3\times3$ 矩阵（转动 $1+2\cos\theta$，照镜子 $1$，反演 $-3$）。
  3. `thm-vibration-character`：减去平移 $\tr R_g$ 和转动 $\det(R_g)\tr R_g$。得到 $3N-6$ 维；原子在一条直线上时是 $3N-5$ 维，要单独处理。为什么转动那份带 $\det$：照镜子，转向反过来。
  4. `thm-frequency-count`：小振动、势能和分子一样对称时，简正坐标可以按不可约表示取，一种不可约表示出现 $m$ 次，就有 $m$ 个频率，各 $d$ 重。质量不同的原子怎么办：对称操作只换同种原子，和 $T$、$V$ 都交换（`small-oscillations#thm-normal-coordinates`）。
  5. `def-mulliken-labels` 化学的记号：$A$、$B$ 一维，$E$ 二维，$T$ 三维，$g$、$u$ 是反演下不变、变号。提醒 $E$ 又指「不动」。
  6. `def-infrared-active` 红外活性：振动时分子的电偶极矩（`electric-dipole#def-electric-dipole`）跟着以同一频率变，一次项不为零。光的电场才推得动它（当已知用，链到介质的色散）。
  7. `thm-infrared-selection`：偶极矩的一次项是从模的空间到 $\C^3$ 的交缠算子，所以只有和 $x$、$y$、$z$ 同类的模才可能有红外活性。说清：同类的「允许」，不保证强。
  8. `def-raman-active` 拉曼活性：外电场拉出的偶极矩是 $\alpha\vb E$，极化率 $\alpha$（`polarization#def-polarizability`，这里推广成对称矩阵）随振动变。`thm-raman-selection`：只有出现在 $\Sym^2\C^3$ 里的才可能。
  9. `thm-mutual-exclusion` 互斥规则：有反演中心的分子，没有一个模既是红外的、又是拉曼的。
  10. 规则的范围：小振动、一次项、孤立的分子。泛频、合频、液体和晶体里的弱线都可能破例。
- **例题**：例 1 水：$\Gamma=2A_1+B_2$，三个频率都既红外又拉曼。例 2 四氯化碳：9 个振动，$A_1+E+2T_2$，四个频率；1928 年 8 月拉曼和克里希南在《自然》的短文里就拿它做例子（不是他们最早的一篇，摘要里只说量到离激发线最近的三条锐线，约合 $220$、$314$、$461\,\mathrm{cm^{-1}}$），完整的拉曼光谱里正是四组线（约 $218$、$314$、$459$、$762$–$790\,\mathrm{cm^{-1}}$），红外只许两条。
- **图**：SVG，水的三个简正模的箭头；下面两条示意光谱，红外和拉曼，四氯化碳的线各在哪（位置照数，高度写明是示意）。
- **术语**：进表 `infrared-active` 红外活性 infrared active、`raman-active` 拉曼活性 Raman active、`mutual-exclusion-rule` 互斥规则 rule of mutual exclusion、`mulliken-symbol` 马利肯记号 Mulliken symbol。只加锚点：位移表示。
- **题目草案**：
  - p1 简单（exact）：四氯化碳绕平分两根键的轴转 $180^\circ$，15 维的位移表示的特征标：$-1$（只有碳没挪，$1\times(-1)$）。
  - p2 简单（多选，A D E）◆：哪些分子适用互斥规则：六氟化硫、四氯化碳、水、苯、乙炔（四个原子一条直线，左右对称）。
  - p3 中等（tuple, exact）◇：1962 年第一次做出氙的化合物，化学家大吃一惊。1963 年量四氟化氙的光谱：红外三条强线（约 $123$、$291$、$586\,\mathrm{cm^{-1}}$），拉曼三条（$235$、$502$、$543$），一条也不重合。它是正四面体还是平面正方形？按平面正方形算，红外、拉曼各允许几个频率：$(3,3)$。（四面体是 $2$ 和 $4$，而且红外的两个在拉曼里都要看得见。解答提一句：拉曼里另有一条弱的 $442$，不是基频。）
  - p4 中等（tuple, exact）◆：六氟化硫是已知最强的温室气体之一，形状是正八面体。15 个振动合成几个不同的频率？红外、拉曼各看见几个：$(6,2,3)$，有一个频率两边都看不见。
  - p5 难 ◇：碳 60。给出 $I_h$ 的 10 个类里没挪动的原子数（恒等 $60$，过两个碳原子和中心的镜面 $4$，其余 $0$）和各类大小。证明红外只有 4 个频率，拉曼有 10 个，一共 46 个不同的频率。
  - p6 难 ◇：1930 年前后，人们争一氧化二氮是 N—N—O 还是 N—O—N。它是直线形的，巴克 1932 年报告，三个基频在红外里全看得见。（1）证明互斥规则。（2）由此判定是哪一种。（3）换成二氧化碳，三个频率里红外看得见几个？
  - p7 思考 ◇：苯要是正六边形，属于 $D_{6h}$；要是单键双键交替，只剩 $D_{3h}$。照两种形状算：正六边形时红外 4 个频率、拉曼 7 个，没有一个相同；交替时红外 8 个、拉曼 14 个，有 7 个两边都有。（1）说说怎样从光谱判断。（2）看不见的线，是「不允许」还是「太弱」，怎么分？（3）1930 年代的人把部分氢换成氘再量一遍，图的是什么？
  - p8 思考 ◇：1859 年廷德尔发现，氧气、氮气几乎不吸收热辐射，水汽、二氧化碳却吸得厉害。有人解释：氧、氮的分子没有极性。可是二氧化碳、甲烷也没有极性。（1）说出正确的条件，解释氮、氧、氩为什么不行。（2）二氧化碳的三种频率里，哪种不行？（3）空气里百分之九十九是不吸收的气体，这和分子的对称有什么关系？
- **误区候选**：「没有电偶极矩的分子不吸收红外」（二氧化碳）；「允许的线一定看得见」；「拉曼看不见的，红外一定看得见」（六氟化硫有一个两边都看不见）。
- **留给后面**：转动光谱、电子跃迁不讲。
- **史料**：碳 60 的四条，见 https://www.nature.com/articles/347354a0.pdf 与 https://webarchive.library.unt.edu/web/20141030104527/http://en.wikipedia.org/wiki/Buckminsterfullerene ，46 个见 https://arxiv.org/pdf/cond-mat/9402033 ；四氟化氙，见 https://www.osti.gov/biblio/4682831 ；一氧化二氮，巴克 1932 年 2 月《自然》，见 https://link.springer.com/article/10.1038/129132b0 （只见到搜索摘要，原文没打开）；四氯化碳，见 https://www.nature.com/articles/122278a0 ；苯的分类和氘代，见 https://www.chem.purdue.edu/gchelp/vibs/c6h6.html 、https://gymarkiv.sdu.dk/MFM/kdvs/mfm%2010-19/mfm-16-6.pdf ；廷德尔，见 https://earthobservatory.nasa.gov/features/Tyndall 。
- **篇幅风险**：中到高。全节是数学领域里的物理节，篇幅仍照数学的算法。

### 3.12 `young-diagrams` 对称群的表示与杨图（第 22 层，约 115 分钟）

- **要回答的问题**：1926 年维格纳用手算清了三个电子的对称型，四个以上就算不动了。冯·诺伊曼叫他去读弗罗贝尼乌斯和舒尔二三十年前的文章。那里的答案简单得出奇：把 $n$ 写成正整数之和，有几种写法，就有几种对称型。为什么分拆和表示会是一回事？
- **讲解主线**：
  1. 先例子：三个两态的东西，$2^3=8$ 维，$S_3$ 换编号。特征标 $(8,4,2)$，拆成 $4\cdot\mathbf1\oplus2V_{\mathrm{std}}$，没有符号表示。这正是 `identical-particles` 说的「剩下的 4 维，对调不同的两个，结果不一样」。
  2. `def-partition` 分拆；`def-young-diagram` 杨图：第 $i$ 行画 $\lambda_i$ 格，靠左对齐，从长到短。和轮换型（`class-equation#thm-sn-conjugacy`）一样多，所以不可约表示的个数对得上。
  3. `def-young-tableau` 杨表、标准杨表：填 1 到 $n$，向右、向下都变大。
  4. `def-young-symmetrizer` 杨对称化子：先把同一列里的反对称地加起来，再把同一行里的对称地加起来。例：$n=2$ 的两个，$n=3$ 的 $(2,1)$。
  5. `thm-specht`（只叙述）：每个杨图 $\lambda$ 给出一个不可约表示 $S^\lambda$，互不等价，一个不漏，都能用整数矩阵写。$(n)$ 是 $\mathbf1$，$(1^n)$ 是 `\sgn`，$(n-1,1)$ 是 $V_{\mathrm{std}}$。这里不证，$n\le4$ 对着 `character-tables` 逐个核对。
  6. `thm-dimension-tableaux`（只叙述）：$\dim S^\lambda$ 是标准杨表的个数。`thm-branching`：限制到 $S_{n-1}$，就是各去掉一个角上的格子再加起来（叙述；和前一条互相推得出，这一步写出来）。
  7. `def-hook-length` 钩长；`thm-hook-length` 钩长公式 $\dim S^\lambda=\dfrac{n!}{\prod h}$。**只叙述**，用它算 $n=4$、$5$ 的维数，验 $\sum(\dim)^2=n!$：$1+16+25+36+25+16+1=120$。两行的情形在 p5 证。
  8. `thm-transpose`：把杨图沿对角线翻过来，表示乘上符号。
  9. `thm-tensor-power-symmetry`：$V$ 是 $d$ 维，$V^{\otimes n}$ 里只出现行数不超过 $d$ 的杨图。$n=3$ 时四份的维数 $\frac{d(d+1)(d+2)}6$、两份 $\frac{d(d^2-1)}3$、$\frac{d(d-1)(d-2)}6$。玻色子只许一行，费米子只许一列。
- **例题**：例 1 $S_4$ 的五个杨图，写出 $(2,2)$ 的两个标准杨表和 $(3,1)$ 的三个，和特征标表的行对上。例 2 开头的 8 维空间：写出 $V_{\mathrm{std}}$ 那两份的基，说明 $4+2+2$，并和三个自旋合成 $\frac32,\frac12,\frac12$ 对上（量子力学 `adding-angular-momenta`，旁白）。
- **图**：SVG，$n=1$ 到 $4$ 的杨图排成一层层，去掉一格就连线，每个图下写维数，维数等于上一层相连的之和。
- **术语**：进表 `partition` 分拆 partition（和逻辑与集合的「划分」英文相同，按意思分开）、`young-diagram` 杨图 Young diagram、`standard-young-tableau` 标准杨表 standard Young tableau、`hook-length` 钩长 hook length。只加锚点：杨对称化子。
- **题目草案**：
  - p1 简单（exact）：$S_7$ 有几个互不等价的不可约表示：$15$。
  - p2 简单（exact）：杨图 $(4,3,1)$ 对应的不可约表示是几维：$70$。
  - p3 中等（exact）◆：12 个人合影，站 3 排，每排 4 人，身高各不相同。要每排从左到右越来越高，每列从前到后越来越高。有几种站法：$462$。（$12!$ 里只剩这么几种；直觉常猜几万。）
  - p4 中等（exact）◇：1981 年迪亚科尼斯和沙赫沙哈尼研究一种最笨的洗法：每步从 52 张里随手指一个位置，再独立地随手指一个（可以相同），把两处的牌对调。原来在顶上的牌，第 $k$ 步以后仍在顶上的机会是 $\frac1{52}+\frac{51}{52}q^k$。用「一类元素之和是数」求 $q$，再求最少几步，使它比 $\frac1{52}$ 多出不到 $0.01$：$q=\frac{25}{26}$，填 $117$。（他们证明整副牌洗匀约要 $\frac12n\ln n$，一百零几步。）
  - p5 难 ◇：钩长公式是 1953 年 5 月的一个周末凑出来的：弗雷姆和来访的鲁滨逊得到它，周六拿去密歇根大学讲，台下的思罗尔当天也刚证出来。鲁滨逊起初不信公式能这么简单。对两行的杨图证明它：设 $f(a,b)$ 是标准杨表的个数，由去掉一格的递推，证明 $f(a,b)=\binom{a+b}b-\binom{a+b}{b-1}$，再和钩长公式对上。
  - p6 难 ◇：1961 年起，盖尔曼把已知的粒子排成八个一组，叫八重法；十个一组的那一族当时还缺一个，1964 年才找到。后来知道是三个夸克合成，每个有三种「味」。（1）用 $S_3$ 在 $\C^3\otimes\C^3\otimes\C^3$ 上的特征标，证明 $27=10+2\cdot8+1$，说明 $10$、$8$、$1$ 各是哪种对称型。（2）两种味时是什么？对照开头的 8 维。
  - p7 思考 ◇：1950 年代初发现的 $\Delta^{++}$ 由三个一样的夸克组成，自旋全朝一个方向，空间状态也是对称的。可夸克是费米子，对调两个必须变号。1964 年格林伯格提出，夸克还有一种看不见的标签。（1）标签要取几个值，三个夸克才有一种、而且只有一种完全反对称的状态？（2）取两个值、四个值各会怎样？（3）这种状态是杨图里的哪一个，为什么「只有一种」很要紧？
  - p8 思考 ◇：1980 年美国心理学会选主席，5 位候选人，$5738$ 人把五个人全排了名次。$120$ 种排法的票数是 $120$ 个数。（1）照 $S_5$ 的正则表示拆开，各块的维数是 $1,16,25,36,25,16,1$，说说头两块记的是什么。（「第 $i$ 人排第 $j$ 名的有几票」是一张 $5\times5$ 的表，各行各列的和都相同，正好多出 $4\times4$ 个自由的数。）（2）只公布每人得第几名的票数，丢掉了几维？举一件从丢掉的部分才看得出的事。（3）计分法只用得上那 $16$ 维里的几维？
- **误区候选**：「杨图的行和轮换型的轮换一一对应，所以 $S^\lambda$ 就是那个共轭类的表示」；「三个费米子还可以用 $(2,1)$」（单看自旋可以，整个状态不行）。
- **留给后面**：$\SU(n)$ 的表示不讲；丁若要用杨图数 $\SU(2)$ 的多重态，回指例 2。
- **史料**：维格纳与冯·诺伊曼，见 https://mathshistory.st-andrews.ac.uk/Biographies/Wigner/ ；钩长公式的周末，见 https://ipfs.ssi.eecc.de/ipns/en.wikipedia-on-ipfs.org/wiki/Hook_length_formula （转述萨根），鲁滨逊起初不信见 https://resolve-he.cambridge.org/core/journals/mathematical-gazette/article/hooklength-formula-and-generalised-catalan-numbers/2C2CE6F8E4BE5E06BA0C1D834597C986 ；杨是乡村牧师，见 https://mathshistory.st-andrews.ac.uk/Biographies/Young_Alfred/ ；随机对调，见 https://link.springer.com/content/pdf/10.1007/BF00535487.pdf ；1980 年选举，见 https://projecteuclid.org/euclid.aos/1176347251 。$\Delta^{++}$ 有的写 1951 年、有的写 1952 年，题面只说「1950 年代初」；格林伯格 1964 年的提议，见 https://ar5iv.arxiv.org/html/0803.0992 （他自己的回忆）、https://physicstoday.aip.org/features/the-origin-of-quark-color ；$\Omega^-$ 1964 年找到，见 https://physicstoday.aip.org/news/omega-minus-theory-and-fact 。
- **篇幅风险**：中。杨对称化子只写 $n\le3$ 的例子。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义

逐个在文件里查过，锚点都在，下面写明说的是什么。

| 用在 | 引的 | 说的是什么、注意什么 |
| --- | --- | --- |
| `representations` | `homomorphisms#def-homomorphism`、`#thm-hom-basic`、`#thm-kernel-injective` | 同态、保单位元和逆、单射看核 |
| `representations` | `groups#def-dihedral-group`、`group-actions#def-group-action`、`#def-left-multiplication-action` | $D_n$ 有 $2n$ 个元素；作用的两条；左乘作用 |
| `representations` | `cosets-lagrange#thm-order-divides` | $g^{\lvert G\rvert}=e$，要有限 |
| `representations` | `similarity#def-similar`、`diagonalization#thm-similar-charpoly` | 写的是实矩阵；3.0 说一次复数照样成立 |
| `representations` 起 | `vector-spaces:38`、`complex-eigenvalues#def-complex-eigenvalue` | 复向量空间；复方阵总有特征值（代数基本定理，那里没证） |
| `irreducible-representations` | `orthogonal-projection#def-direct-sum` | 只定义了两个子空间，多个的在本节推广 |
| `irreducible-representations` | `similarity` p6 | 一个算子的不变子空间，只在题里起过名，没有锚点 |
| `schur-lemma` | `kernel-image#thm-subspaces`、`#thm-isomorphism` | 核、像是子空间；维数相同时单射就是满射 |
| `schur-lemma` | `class-equation#def-center` 不在链上 | `thm-center-scalar` 直接写「和每个元素都交换的元素」，不用「中心」一词推理 |
| `maschke-theorem` | `hermitian-unitary#def-complex-inner-product`、`#def-unitary`，施密特正交化、正交分解在复内积下照样成立（那一节列了） | 内积对第二个变量线性 |
| `characters` | `eigenvalues#def-trace`、`#thm-trace-det`、`class-equation#def-conjugacy-class`、`#thm-class-size` | 迹是特征值之和（连重数，复数里） |
| `regular-representation` | `class-equation#thm-class-size` | $\frac{\lvert G\rvert}{\lvert\operatorname{Cl}(g)\rvert}=\lvert C_G(g)\rvert$ |
| `character-tables` | `permutation-parity#def-sign`、`#thm-sign-hom`、`#def-alternating-group`；`normal-subgroups#def-quotient-group`、`#def-natural-homomorphism`；`class-equation#thm-sn-conjugacy`、p6（$V\normal S_4$） | $S_n$ 的共轭类是轮换型 |
| `projection-operators` | `normal-modes#thm-normal-modes`、`hermitian-unitary#thm-hermitian-spectral` | 那条定理只写了两个物块，一般情形用谱定理补一句，别说「由那条定理」 |
| `tensor-products` | 线性代数 `tensor-product#def-tensor-product`、`#thm-universal`、p8；`dual-space` p5 | 那里的数是实数，换成复数补一句；$\Hom(V,W)\cong W\otimes V^*$ 在 p8 |
| `molecular-vibrations` | `small-oscillations#def-small-oscillations`、`#thm-normal-coordinates`；`electric-dipole#def-electric-dipole`；`polarization#def-polarizability` | 要 $T$ 正定；极化率那里是一个数，这里推广成对称矩阵，写明；对称当已知用 |

### 4.2 已写小节里指向这一批的各处

| 文件:行号 | 说了什么 | 哪一节接 |
| --- | --- | --- |
| 抽象代数 `class-equation:16`、`:176`，p2、p4 | 特征标表的表头按共轭类列，「凭什么这样分」 | `characters` 第 4 条回答；氨、三氟化硼、碗烯、五氟化溴不再当主例子 |
| 抽象代数 `class-equation` p8 提示 | 立方体的旋转群和 $S_4$ 同构，「这里不证」 | 批次 33 甲的 `sylow-applications` p5 当难题证。它不在这里的链上，后面几节又都要用，所以 `character-tables` 第 9 条在讲解里用三行自己证，不出题 |
| 抽象代数 `cosets-lagrange:178` | $A_4$ 没有 6 个元素的子群，「这里不证」 | 归批次 33 甲的 `sylow`。`character-tables` 从 $A_4$ 的表能读出「没有 6 个元素的正规子群」，指数 2 的都正规，可以当旁白说一句 |
| 量子力学 `symmetries:321` | 把对称收在一起、给状态分类「是群表示的事」 | `representations` 讲到为什么要表示时回指；`projection-operators` 第 5 条说「能级的重数至少是不可约表示的维数」，正是那句话的内容 |
| 量子力学 `symmetries` p3、例 2 | 铜氧化物的五个状态分成四级；$\sigma$、$\pi$、$g$、$u$ | `tensor-products` 例 2 回指 p3（那里是沿一根轴拉长的八面体，同一层的四个氧离得近，这里是正的）；`molecular-vibrations` 的 $g$、$u$ 和例 2 同义 |
| 量子力学 `identical-particles:187` | 三个自旋剩下的 4 维，见杨图 | `young-diagrams` 第 1 条、例 2 |
| 量子力学 `adding-angular-momenta:223` | 耦合定理的证明在 `clebsch-gordan` | 丁接；本批 `thm-tensor-multiplicity` 是它的有限群样子 |
| 线性代数 `hermitian-unitary` p3 | 二阶的反交换矩阵最多三个 | `regular-representation` p6 |
| 线性代数 `tensor-product` p1 | 弹性常数 15 还是 21 | `schur-lemma` p8、`tensor-products` 例 2 |
| 热学 `density-of-states` p7 | 听不听得出鼓的形状 | `characters` p7 |
| 常微分方程 `matrix-exponential/problems.yaml:130`、`:250` | 指向 `lie-algebras` | 丁 |
| 量子力学 `three-dimensional-box#def-accidental-degeneracy`、`symmetries:319` | 偶然简并已经在那里起过名（势箱里两组编号能量相等，却不是对调得来的） | `projection-operators` 第 6 条推广它，意思一致；不在链上，自己下定义，旁白回指 |
| 量子力学 `bound-states`（`problems.yaml:182` 起）、`observables` 例 2 | 苯的六个电子沿圈跑、$4n+2$，提到休克尔 1931 年；乙烯双键用的就是休克尔的近似 | `projection-operators` p3 是第三次算休克尔的模型，问的是环比三根双键低多少，和那两处不重；回指，来历不再从头说 |
| 牛顿力学 `statics` p8 | 四条腿的桌子为什么晃，对角的两条腿各多受一点力 | `irreducible-representations` p3 问缝有多大，回指 |
| 变分法 `multivariable-functionals` p3 | 1847 年由石英片上化开的蜡的椭圆，算出两个方向导热差 1.72 倍 | `schur-lemma` 第 1 条、p1 的水晶正好用上这个数，旁白回指 |

### 4.3 记号约定（丙、丁共用）

- 表示 $\rho:G\to\GL(V)$，$V$ 是复数上的有限维空间，不是零空间；作用从左边乘，$g\vb v$ 就是 $\rho(g)\vb v$；乘积先做右边（和抽象代数一致）。第二个表示用 $\sigma$，和置换的 $\sigma$ 同时出现时改用 $\rho'$。
- 函数上 $(g\cdot f)(x)=f(g^{-1}\cdot x)$。
- 等价 $V\cong W$；直和 $V\oplus W$，$m$ 份写 $mV$；张量积 $V\otimes W$、$V^{\otimes n}$；对称平方 $\Sym^2V$、反对称平方 $\Lambda^2V$；对偶 $V^*$；不动向量 $V^G$；交缠算子 $\Hom_G(V,W)$。
- 特征标 $\chi_V$；不可约表示编号 $V_1,\dots,V_r$，维数 $d_i$，特征标 $\chi_i$，$V_1$ 是平凡表示。有名字的：平凡 $\mathbf1$，符号 $\sgn$，标准 $V_{\mathrm{std}}$，$\Z_n$ 的 $\chi_k$，$S_n$ 的 $S^\lambda$（和 $S_n$、球面 $S^2$ 只差上标，每节第一次出现说一句）。
- 内积 $\langle\varphi,\psi\rangle=\frac1{\lvert G\rvert}\sum_g\overline{\varphi(g)}\psi(g)$，对**第二个**变量线性，和 `hermitian-unitary`、量子力学一致；很多表示论的书取共轭在后，提醒一句。
- 群的名字：$\Z_n$ 写加法；$D_n$ 有 $2n$ 个元素，$r$ 逆时针转 $\frac{360^\circ}n$，$s$ 翻折；$Q_8$；$S_n$、$A_n$。「对称群」只指 $S_n$，「正方形的对称组成的群」不叫对称群，「有对称的分子」不叫「对称群分子」。
- 分子和晶体用熊夫利记号（$C_{2v}$、$T_d$、$O$、$O_h$、$I_h$），叫「点群」，从 `character-tables` 起用；化学的 $D_3$（只有转动）和抽象的 $D_3$ 同构，$C_{3v}$ 也是，写明一次。分子的不可约表示用马利肯记号，只在 `molecular-vibrations`、`projection-operators` 例 2 和 p4 用（后两处当场交代）。
- 四元数用粗体 $\mathbf i,\mathbf j,\mathbf k$，和虚数单位 $i$ 分开。特征标表的列头写代表元，下面写类的大小。
- 角标：$\tr$ 用宏；共轭用上划线；共轭转置用 $\HT$（线性代数）。
- 宏：`_domain.yaml` 要加 `\Z`、`\Q`、`\sgn`、`\im`、`\ord`、`\normal`（和抽象代数一字不差），新加 `\Sym`：`\operatorname{Sym}`；`\T`、`\HT` 查过，不是全站可用的，也从线性代数照抄。

### 4.4 术语表总表

进表 42 条（`math.representation-theory.` 后面的部分；中英文名见各节）：

- `representations`：`representation`、`trivial-representation`、`permutation-representation`、`quaternion-group`、`faithful-representation`、`equivalent-representations`
- `irreducible-representations`：`invariant-subspace`、`subrepresentation`、`irreducible-representation`、`completely-reducible`、`standard-representation`
- `schur-lemma`：`intertwiner`、`schur-lemma`；`maschke-theorem`：`invariant-inner-product`、`unitary-representation`、`maschke-theorem`
- `characters`：`character`、`class-function`、`dual-representation`；`orthogonality-relations`：`orthogonality-relations`、`multiplicity`
- `regular-representation`：`regular-representation`、`group-determinant`
- `character-tables`：`character-table`、`sign-representation`、`lift`、`commutator-subgroup`、`point-group`
- `projection-operators`：`isotypic-component`、`projection-operator`、`accidental-degeneracy`
- `tensor-products`：`tensor-product-representation`、`symmetric-square`、`alternating-square`
- `molecular-vibrations`：`infrared-active`、`raman-active`、`mutual-exclusion-rule`、`mulliken-symbol`；`young-diagrams`：`partition`、`young-diagram`、`standard-young-tableau`、`hook-length`

（写稿收尾照 `_domain.yaml` 再数。）

扫补标的排除：分子的「对称」标 `math.abstract-algebra.symmetry`；「重数」和线性代数两种重数；「维数」不另进表，用线性代数的；「投影」和线性代数、量子力学的；「等价」和等价关系；「分拆」和划分；「简并」在量子力学、振动与波各有自己的 id；「选择定则」量子力学已进表，本领域 `molecular-vibrations` 说的是分子振动这一种，另起名「红外活性」「拉曼活性」，不重复进表；微分几何 `ricci-curvature` p6 参考解答的「舒尔引理」是另一条定理，不标。

---

## 5. 收尾要动的已写小节

1. 抽象代数 `class-equation:16` 的「特征标表（character table）」、`:176` 同词：按规矩 C 补标 `math.representation-theory.character-table`，`status` 不动。p2、p4 的「特征标表」是题目文字，可标可不标。
2. 抽象代数 `homomorphisms` p8、`class-equation` p8 的「点群」：题目文字，不为它退回。
3. 量子力学 `symmetries:321` 的链接文字「群表示」和标题一致，不动。`identical-particles:187` 的链接文字「对称群的表示与杨图」和标题一致，不动。
4. 线性代数 `similarity` p6 的「不变子空间」在题目文字里起名，不动；本领域进表以后，全站扫一次「不可约表示」「不变子空间」的旁白。
5. 没有要退回复核的已写小节。

---

## 6. 要用户定的事

**第 1 条　`projection-operators` 拆不拆（新 id，撤不回）**

- 甲（推荐）：拆出 `molecular-vibrations`「分子的简正模与选择定则」，照 2.1。理由：合起来 200 分钟以上；一半是数学，一半是真分子的光谱，两边各有两道例题、各有开头的问题。
- 乙：不拆，只留投影算符和一个弹簧的例子，红外、拉曼不讲。省一节，可「碳 60 只有四条线」这类最说明问题的应用就没有落点。
- 丙：拆，但新节放到振动与波。那边没有一节讲群，读者走到那里会突然要一整串群表示论。
- 撤回：写成 `written` 以后撤不回；还是大纲时能改。

别的都能撤，按推荐写进了正文。其中两件影响后面各节，批的时候留意：`tensor-products` 从 `characters` 后面挪到 `character-tables` 后面（2.3）；钩长公式只叙述、只证两行的情形（3.12）。

---

## 7. 和线索的对照

| 线索 | 落在哪 |
| --- | --- |
| TODO.md:107：挂 `homomorphisms`、`class-equation`、`permutation-parity`、`isomorphism-theorems` 四节 | 照做，另加 `group-actions`。`isomorphism-theorems` 只有丁的 `matrix-lie-groups` 挂 |
| TODO.md:107：$D_4$ 是 8 个元素，「对称群」只指 $S_n$，`projection-operators` 的「对称分子」不叫对称群 | 照做（4.3） |
| TODO.md:107：$S_n$ 里共轭当且仅当轮换型相同；$\sigma(a_1\ \dots\ a_k)\sigma^{-1}$ | 已写，`young-diagrams` 第 2 条、`character-tables` 第 6 到 9 条用 |
| plan.md:2995：氨分子等的表头「为什么按类列」只当情境用过；立方体的旋转群同构于 $S_4$ 归 `burnside` 或 `character-tables` | 前者归 `characters` 第 4 条，后者甲稿定在 `sylow-applications` p5，这里在 `character-tables` 第 9 条的讲解里简短地证，不再出题 |
| plan.md:676：升降算符、克莱布什-戈尔丹系数在量子力学，这里只讲群论的角度 | 照做，丁的事；本批只留 `thm-tensor-multiplicity` |
| plan.md:908、954、1586：`similarity`、`hermitian-unitary`、`complex-eigenvalues`、`tensor-product`、`normal-modes` 是这里的前置 | 都仍在链上，只是有的改成间接 |
| `batch-0.md:97`：直和要有落点 | `orthogonal-projection` 已定义，这里挂上（2.3） |
| `batch-0.md:202`、`:203`、`:299`：构造表要维数平方和；舒尔引理要复特征值；三节写 `full` | 照做 |
| 批次 28 决定稿 2.4：`character-tables` 加 `permutation-parity` | 已落盘，留着 |
| 批次 31 甲 3.6 第 9 步、3.11 第 4 步：不可约表示、第三种对称型归这里 | 照做（4.2） |
| 批次 28 决定稿第 305 行：轮换型从大到小写，`young-diagrams` 要用 | 照做：杨图的行也从长到短，同一列数两边通用（3.12 第 2 条） |
| 批次 28 决定稿第 463 行：左乘作用留了锚点，给 `regular-representation` 用 | 照做（3.7 第 2 条） |
| 批次 33 甲第 777 行：伯恩赛德引理就是「不动点个数的平均」，$A_5$ 的类在 `sylow-applications#thm-a5-simple`，两批互不在链上，别当推理用 | 照做：3.0 末条；`character-tables` p6 把 $A_5$ 各类的大小写在题面里 |
| 批次 0 审查第 194 行：写洛伦兹群时宏要加 `\SL` | 丁的事 |
| `batch-31-…-symmetries.md:241`：第 3 题的 4 个能级、例 2 的 $g$、$u$ 可以当例子 | 当旁白回指，不当主例子（4.2） |
| `batch-12-linear-algebra.md:201`：复内积对第一个变量共轭线性，够用 | 照做（4.3） |
| 交代里点名的：先看见同一个群写成不同的矩阵 | `representations` 开头和例 1 |
| 交代里点名的：水、二氧化碳、氨、甲烷、苯，查谁用过 | 氨用透了，不当主例子；甲烷的旋转数、二氧化碳的两种伸缩用过；水的 4 个操作在 `homomorphisms` 例 1 只列了群；苯没用过。主例子改用水的振动、四氯化碳，题目用四氟化氙、六氟化硫、一氧化二氮、碳 60、苯 |
| 交代里点名的：晶体、分子、洗牌、魔方、投票、密码、音乐 | 都有落点；密码换成编码（水手 9 号），魔方只在 `orthogonality-relations` p5 出现半问 |

---

## 8. 没查到、拿不准的地方

- **史实还没核实的**，写稿时先查，查不到括注（起草时列的大多在核稿时查到了，来源写进了各节「史料」）：
  - 阿达马 1893 年的提法（他问的是行列式最大能有多大，正交是由此来的）。
  - 四氟化氙是不是 1962 年做成的（1963 年的光谱已核）。
  - 弗罗贝尼乌斯的数系定理，通行写 1878 年，有的写 1877 年，见 https://arxiv.org/html/2405.01876v1 。
  - 舒尔 1905 年重建特征标理论、诺特 1929 年的讲法，这次没查到直接来源，正文没有用。要写就先查。
- **孔多塞 1785 年的例子**常见一组 60 票的数（23、17、2、10、8），核稿时又查了一次，仍没有可靠来源；他书的序言里另有一个 60 票的例子，第一名的票是 23、19、18，见 https://old.maa.org/node/2361857 （只见到搜索摘要）。`schur-lemma` p6 不用数。
- **一氧化二氮**的巴克 1932 年短文，网页打不开，只见到搜索摘要；「直线形」「不对称」「三个基频都有光学活性」三句都在摘要里。
- **四氯化碳**的拉曼线，摘要里 $762$ 和 $790$ 是分开的两条（一个三重的频率和合频挤在一起，互相推开），所以例题写「四组」。
- **四旋翼**：说的是十字形或 X 形、四个桨一样、相邻反转的理想模型；倾斜以后重力的分量、转子的惯性都没算。写稿时写明。
- **食盐、石墨、金红石**：只用到晶系；石墨属六角晶系，层内的 2 维不可约要六重或三重轴，成立。
- **碳 60 的 16 个能级**：只用旋转群数出来，没有巧合时就是 16。核稿时算过（3.7 p3 的括注）：所有的键一样强时多一处巧合，剩 15 个；长短键分开时是 16 个。题面写「没有别的巧合」，解答可以提 15。
- 小节里的「域」「特征」「模」「群代数」都不在链上，稿子避开了；写稿时别顺手用。
- 各节的分钟是照锚点数比出来的。`character-tables`、`tensor-products`、`molecular-vibrations` 最容易超。
- **和批次 33 甲的初稿对过**（2026-12-25 的样子）：立方体的旋转群同构于 $S_4$，甲当难题，这里在讲解里带过；换位子群两边各自定义；$x\mapsto ax+b$（模 5）甲的 `solvable-groups` p4 问元素个数和换位子群，这里 `character-tables` p1 问特征标的值；苯，甲的 `burnside` 数取代物，这里算六元环的能级和光谱。这几样都不重问。**哈密顿找三元数两边都用了**：甲的 `rings` p5 从同一段史实出发，证三元数做不成；这里 `representations` p7 也拿它开头。让一边（见 9.2 第 1 条）。拉格朗日 1770 年，甲的 `solvable-groups` 用四次方程的 $ab+cd$，这里 `irreducible-representations` p6 用三次方程的 $x_1+\omega x_2+\omega^2x_3$，不是同一件事。
- 乙和丁还没起草，没法对。可能撞的：拉格朗日的预解式（乙）、狄拉克的矩阵和色荷（丁）。这几处都能换。

---

## 9. 核稿记录

2026-12-25，另一个会话核，没有参与起草。数用自己写的 node 脚本算（scratchpad `b33/check-bing/` 的 `n1` 到 `n4.mjs`：从生成元造出旋转群、$O_h$、$I_h$，造出分子坐标上的位移矩阵，随机取一个和它交换的对称矩阵求特征值再数），链用 `chain.mjs`、`word.mjs`（认新前置和新节）。

### 9.1 改了什么

**会让读者得出错结论的**

1. 3.6 p8：原来说 $n=668$ 是还没有找到的最小一个。已经过时：2026 年 8 月 12 日阿尔珀格等三人宣布造出了 668 在内的十二个阶，10 月的综述验过，现在最小的悬案在 3000 以上，还在变。改成讲这段经过，题面不写最新的数。
2. 3.1 p7：原来的证明要「先说明 $-1$ 得送到 $-I$」，这一步不成立（$-1$ 可以送到 $\operatorname{diag}(-1,-1,1)$，那时 $\det(A)^2=1$，没有矛盾）。改成先取 $-1$ 作用成 $-1$ 的那个子空间，维数只能是 2，再证 $2\times2$ 实矩阵不行。结论不变。
3. 3.8 p7（1）：已知的那条事实原来写「元素个数是素数的幂，群就不是单的」，素数阶的循环群就是反例（$1=p^0$）。加「大于 1」。
4. 3.3 p7：弗罗贝尼乌斯的定理漏了「结合律」，漏了就还有八元数。
5. 3.10 p6：「前 $r$ 个张量幂就够」是布劳尔 1964 年加的，不在伯恩赛德的书里。改了归属。原来要用范德蒙行列式，不在链上，换成取一个多项式的证法。
6. 3.1 p2：没说「不为 0」，全贴 0 也合题意，答案会成 5。
7. 3.7 p2 第一项：15 个元素的群都交换，「要是有 3 维的」前提是空的。换成 12 个元素、3 个。
8. 3.5 p6：「5 阶的整数矩阵」在全站的说法里是 5 行 5 列。改成「做 5 次才第一次复原」。「12 阶」又能由 3 次的和 4 次的拼出来，不必有 $e^{\pi i/6}$ 这个特征值，和给的提示对不上，改成转 $45^\circ$、$30^\circ$。

**链上没有的**

9. 3.4 第 8 条用了「交缠算子」，它在同一波的 `schur-lemma` 里定义。改成「和每个 $\rho(h)$ 都交换」。第 7 条没写证法，最顺手的两条（交换群的不可约表示一维、酉矩阵能对角化）一条在 `schur-lemma`，一条全站没证，补了一个在链上的证法。
10. 3.3 例 1 证不可约时用「和平面垂直的直线」，$\C^3$ 的内积在 `hermitian-unitary`，不在链上。换成用绕 $z$ 轴转 $90^\circ$ 的三个特征向量，一次证完直线和平面。

**说满了、条件不全**

11. 3.6 开头：「错 7 个都不稀奇」没有根据（7 是能纠的个数，不是常出的错），改成「就算错了 7 个」。
12. 3.2 p3：「换哪三条着地都一样」不对。脚本算四种，两种的第四条要插进地里 3 毫米，站得住的只有 $2$、$9$ 那条对角线着地的两种。
13. 3.8 p8（4）：布劳尔问的是各次方，不只平方。
14. 3.4 p8：「病毒只有一个角上装着门」只对一部分病毒成立，1970 年拍的两种没有。
15. 3.5 p7（2）：「一条线也不固定」读起来像说每一个矩阵，改成「没有一条线是它们全都固定的」。3.8 开头「做两次就复原」补「除了不动」。3.1 p4 补「一定」。3.5 开头「九个数」和前一句的 $2\times2$ 对不上，改掉。
16. 3.9 第 3 条：证投影公式引错了定理（`thm-schur-average` 管的是另一种平均），改成 `thm-schur-scalar` 加正交关系。

**史实和来源**

17. 3.8 p5：「16 的倍数」出自伯恩赛德 1900 年的文章（读到了扫描件的文字，原式 $n\equiv r\pmod{16}$），不是「书里」。3.8 p6：$A_4$、$A_5$、$S_4$、$S_5$ 的表在 1896 年 4 月 26 日给戴德金的信里，原来说在文章里。
18. 3.7 开头：「几百项」改成算出来的 720 项、合并后 146 项。3.12 p6：1961 年时十个一组的还缺 $\Omega^-$。3.12 p7：$\Delta^{++}$ 写「1950 年代初」。3.11 例 2：四氯化碳那篇不是拉曼最早的论文。4.2：铜氧化物的八面体是拉长的，不是压扁的。
19. 来源对不上的换了：凯莱 1859 年（原引的页面没提 8 元群）、策梅洛和纽约赛（原引的文章没提这场比赛）。
20. 核实了的写进「史料」：克莱因的「二面体」（第一章第 1 节原文）、赫尔维茨 1897、弗罗贝尼乌斯和舒尔 1906、伯恩赛德 1904、蒙莫尔 1708 的 13 张牌、麦凯 1979 年讲 1980 年印、格林伯格 1964、纽约赛 11 人。
21. 碳 60 的 15 和 16：把 60 阶矩阵对角化过，两个数都对，差在键长短分不分，写进了 3.7 p3 和第 8 节。

**清单和线索**：1.1 里 `projection-operators` 的锚点数 9 改 8（多数了一个别节的），2.1 的 20 改 18，同一波那句说清是哪两节。4.2 补 5 行，第 7 节补 4 行，第 8 节的「都不重问」改掉（见下面第 1 条）。

### 9.2 设计上的意见（没有改，写代码的会话定）

1. **哈密顿的三元数撞了**：甲的 `rings` p5 已经用同一段史实证三元数做不成。建议这里让：`representations` p7 换个来历，例如转动立体图形用的四元数，一个转动存 4 个数而不是 9 个，问能不能只用 $3\times3$ 的实矩阵把 $Q_8$ 记全（$\mathbf i$ 和 $-\mathbf i$ 是同一个转动，一定会混）。这样还正好给丁的 `so3-su2` 铺路。
2. **`character-tables` 装得太满**：建议现在就定，点群记号（`def-point-group`）挪到 `molecular-vibrations` 的开头，$A_4$ 只在例题里造。挪了以后，p8 的 $C_{3v}$ 要在题面里自己交代。
3. **`young-diagrams` 有四条没写证到哪**：`thm-branching`、`thm-transpose`、`thm-tensor-power-symmetry` 一般情形都不证，建议照 `thm-specht` 标「只叙述」，$n=3$ 用特征标算出来当核对；第 0 节那张「这里不证」的单子也补上它们。
4. **平淡的题，建议换**：
   - `representations` p3（齿轮指针）、`irreducible-representations` p2（圆桌传数）是套壳。后者可换成：六个人围一圈，每人每次改报左右两人之和，哪些报法只会整体变大变小、样子不变？再问一共几种不同的倍数（$2,1,-1,-2$，四种，$\pm1$ 各占两维）。
   - `characters` p3、p4 都是一步代公式。p4 可并进 p6；空出来的一道可问：转 $\theta$ 的矩阵在某组基下全是整数，$\theta$ 只能是哪几个（迹 $1+2\cos\theta$ 是整数，五种转角），正是 `subgroups` p7 那条限制的另一个证法。
   - `young-diagrams` p2 光代钩长公式。可换成唱票：三位候选人得 4、3、1 票，唱票全程甲不落后于乙、乙不落后于丙，有几种唱法（$70$，占全部 $280$ 种的四分之一）。数的就是 $(4,3,1)$ 的标准杨表，回指概率论 `random-walks` 的计票问题。
   - `schur-lemma` p1 可用 1847 年石英片上化蜡成椭圆的实验开头（变分法 `multivariable-functionals` p3 用过，回指即可），变成历史题。
   - `projection-operators` p6 标了 ◇，可「19 世纪的人喜欢算」抹掉以后题目照旧，照 swap.md 的检验不算历史题。这一节的历史题就只剩两道，要补一道，或给 p6 找一位真算过它的人。
5. **休克尔的模型**第三次出现（量子力学 `bound-states`、`observables` 各一次）。`projection-operators` p3 可以留，但别再从头介绍他；想避开就换成环丁二烯：四个电子的四元环，同样的办法算出来比两根双键一点也不低。
6. `irreducible-representations` p4 的题面有 $s_{ij}$、不变子空间、维数三层，超过三四句，写稿时压一压。
7. `molecular-vibrations` p3 的题面把红外、拉曼「一条也不重合」先说出来，答案就差不多定了。建议只给六个数，让读者自己发现。

### 9.3 篇幅

估的偏低，但不像前几批那么离谱。批次 32 微分几何 17 节，估 1596 分钟，写成 1880，是 1.18 倍，单节最多 1.5 倍；那时照每个锚点 9.5 分钟估，这一批已经照 10 到 13 分钟。照 1.1 到 1.2 倍算，合计 1360 到 1490 分钟。会过 130 的，依次是 `character-tables`（照 1.18 倍是 142）、`molecular-vibrations` 和 `young-diagrams`（136）；`tensor-products`、`regular-representation`（130）贴着线。前一节照 9.2 第 2 条先卸一块。没有别的节该再拆：`regular-representation` 前七条和群行列式拆开，后一半没有例题；也没有该并的。

拆出 `molecular-vibrations` 同意：goal、开头的问题、例题两边都站得住，要挂的四个前置里有三个只有它用得着。

### 9.4 核过没有问题的

- **数**：第 3 节全部有数的题和例题都重算过，除 9.1 列的以外都对。包括立方体四行特征标、$(1,1,2,3,3)$ 唯一、$432$、17 类、碳 60 的 4、10、46、苯的 4、7、8、14、7（$D_{3h}$ 的竖直镜面要过键的中点，过原子的那一种会得出红外 10）、六氟化硫 $(6,2,3)$、四氟化氙 $(3,3)$、压电 2、0、1、弹性 3、$462$、$117$、$-160$、$3k/m$ 与 $3k/2m$、白磷 2、大师赛 $(10,45)$、$14$ 分。
- **约定**：特征标的内积、$\frac1{\lvert G\rvert}\sum\overline{\rho_{kl}}\rho_{mn}$ 的下标、投影公式的共轭、群行列式的 $x_{gh^{-1}}$ 和左乘，彼此一致，也和 `hermitian-unitary` 一致。
- **层级、波次**：照 2.3 改完，层级和 2.4 逐个相同，丁 8 节不变，没有环，没有多余前置；同一波的节互不在链上。
- **锚点**：4.1 和正文引的锚点逐个打开看过，都在，条件对得上；4.2 的行号都对。
- **字母表**：A 7、B 6、C 6、D 7、E 6，对。历史题 46 道，每节至少 3 道，数对（其中一道的成色见 9.2 第 4 条）。每节有情境的都够 4 道，两道思考题都至少一道接历史或现实。
- **条件**：马施克、舒尔两条的有限群、复数域、有限维各写在该写的地方；三个反例都验过。
- **没能核的**：一氧化二氮、四氯化碳两篇《自然》短文的网页今天打不开（只见到摘要）；1980 年选举的数、苯的 20 个频率由搜索摘要对上；钩长公式的故事和维格纳、冯·诺伊曼那段只看了转述。
