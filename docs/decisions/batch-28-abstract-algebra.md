# 批次 28 · 抽象代数群那条线：决定稿（重做）

2026-12-13 重做。原稿（2026-11-25，写代码的会话定、用户全照推荐批了）连同范围稿、写代码的会话的回答都丢了（TODO.md:14–18 说在备份目录 `b28/`，这台机器上没有）。这份稿子按仓库里留下的线索（TODO.md:7–24、:268–295、:318，plan.md:2911 和批次 26 写回的几处）和现在的文件重新调研、重新起草，**待用户过目批准**。没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`。

**勘误和补充**（写稿、审查时发现的，写代码的会话记；正文原话不改，以这里为准）：

- 第 3.4 节把幂的运算律叫「指数律」，和它自己定的「不说指数」矛盾（「指数」留给子群的指数）。`subgroups` 叫「幂的运算律」，后面的节照用。
- 第 3.4 节说元素的阶的证明要链 `direct-proof#thm-remainder-unique`：那条只证余数唯一，这里用到的是带余除法的存在，链 `divisibility` 的带余除法。
- 第 8 节「没验证」的魔方两个数已用 54 个色块模拟核实：「右层、上层各拧一下」重复 105 遍才第一次复原，$R\,U\,R'\,U'$ 的阶是 6。
- 加了宏 `\ord`（`\operatorname{ord}`），元素的阶都写 `\ord(g)`。
- 「平凡子群」只指 $\{e\}$（`subgroups` 定的），这样 `class-equation` 的「中心不平凡」照字面成立。
- 「对称」「有限群」在 `groups` 进了术语表（第 4.4 节的总表里没有）。「消去律」`groups`、`subgroups` 都用了，还没进表，收尾时定。
- 各节的题目草案被写稿员换掉了不少（撞数、和前面小节的题重复、一步代入讲解的公式），理由在各节的审查报告里；后面的节写稿时以已写的正文为准。
- 第 3.7 节（`permutation-parity`）的情境候选说变换鸣钟「行的奇偶交替」，错：一次可以同时对调几对相邻的钟，$(1\ 2)(3\ 4)$ 是偶置换，Plain Bob 的行并不逐行交替。写这一节时改说法或不用这个情境。第 3.6 节第 7 题草案的「每次只许相邻两口钟换位」同样不对，`symmetric-groups` 正文已照实际写（每口钟每次至多挪一格）。
- 第 3.5 节（`cyclic-groups`）第 3 题草案（干支）只是给 $\Z_{60}$ 的元素换名字，没用；正文换成散列表的步长。第 4.1 节的表还让这一节链余数的唯一性，照上面第 2 条，链带余除法。
- 第 3.9 节（`homomorphisms`）第 4 题草案的五对选项里四对在同一节别处判过，第 6 题草案的前一半讲解已经给出；正文都换了。`homomorphisms` 第 7 题（3）已经让读者举出 $z\mapsto\lg|z|$（核是单位圆），`isomorphism-theorems` 的第 5 题草案只差一步套定理，写那一节时回指这道题或换题。
- 加了宏 `\im`（`\operatorname{im}`，和线性代数一字不差），同态的像都写 `\im\varphi`。第五波前加了宏 `\sgn`（`\operatorname{sgn}`，第 4.3 节定的）。
- 第 3.10 节（`normal-subgroups`）第 4 题草案说「魔方公式 $B$ 只对调两个角块」：真魔方上做不到只对调两个角块而别的块都不动（`permutation-parity` 第 5 题证的正是这类事），换成真有的公式（如轮换三个角块）。同一节让共轭「回指 `symmetric-groups` 换标签的式子」：`symmetric-groups` 不在 `normal-subgroups` 的前置链上，只能当旁白，第 4 题要能只靠复合做出来。
- 第 3.10 节把「先做 $A$、做 $B$、再撤回 $A$」写成 $ABA^{-1}$：照全领域「先做右边」应是 $A^{-1}BA$（取 $g=A^{-1}$ 就是共轭 $gBg^{-1}$），`normal-subgroups` 全节照这个写。魔方的预备动作 `symmetric-groups` 第 4 题已经用过，`normal-subgroups` 第 4 题改成两步预备动作、问撤回的次序。
- 第 3.12 节（`group-actions`）第 6 题草案说足球可以用「棱」再数一遍 60：足球的 90 条棱分成两条轨道（60 条的稳定子只有不转，30 条的稳定子有 2 个），不能这样数。正文数的是五边形、顶点、六边形。例 2（MISSISSIPPI）挪进了第 3 题，二十面体骰子没用（会先透露足球那题的答案）。
- 第 3.7 节（`permutation-parity`）：例 2 照退路删了，只留十五数码一道例题；第 4 题改用八数码。定理编了号（定理 1 到 7）。右乘相邻对换 $s_i$ 是对调两行记法下一行第 $i$、$i+1$ 个位置上的数（左乘才是对调值），全节一致。
- 第 3.11 节（`isomorphism-theorems`）第 8 题草案（毕达哥拉斯音差）和 `cyclic-groups` 第 8 题几乎相同，正文换成风向的平均；第 7 题草案（日界线）太接近 `complex-numbers` 第 8 题（3），换成麦哲伦船队少一天；第 3、4 题也换了。$\R/\Z\cong S^1$ 挪进讲解，是带锚点的推论（`thm-r-mod-z`），所以只有一道例题。开头用 A4、A5（440、880 Hz），不用稿里的 C4、C5（261.6 的两倍不是 523.3）。
- 第 3.13 节（`class-equation`）说 $Z(S_n)$ 回指 `composition-inverse` 第 7 题（2）：那一问只管恰有三个元素的情形，该引的是（3），正文引的是对的。第 2 题草案（雪花 $D_6$ 的中心）换成三氟化硼的表头；第 4 题（海星）只是给 $D_5$ 换名字，换成碗烯（$C_{5v}$）的表头；第 6 题换成 $S_4$ 的正规子群；第 7 题换成恩尼格玛（那里的置换轮换总是成对等长，题里用两个 13-轮换）。例 1 的 $D_4$ 套上五氟化溴（$C_{4v}$）。
- 给 `class-equation`：`normal-subgroups` 第 3 题题面、第 1 题提示、第 5 题（2）已经给出草案第 2 题（$D_6$ 的中心）和例 1（$D_4$ 的中心）的一半，写时换题或回指；`group-actions` 没有讲共轭作用，左乘作用有锚点 `def-left-multiplication-action`。
- 同一步几节并行写时撞过两次情境：「52 张牌完美外洗」归 `symmetric-groups`（`cosets-lagrange` 第 3 题改成 40 张一副的牌）；「干支纪年」归 `homomorphisms` 例 2。后面几步并行写之前，先把各节决定稿里的情境分清，交代里写明哪些情境别的节占了。
- 轮换型：每个不动的元素记一个 $1$（`symmetric-groups#def-cycle-type`），$S_n$ 的轮换型就是 $n$ 的一个分拆；`class-equation` 数共轭类时照这个说。
- `homomorphisms`、`symmetric-groups`、`cosets-lagrange` 都写到了 30 分钟的上限（1559、1547、1550 个汉字，上限 1560），以后改这三节要先删字。

约定：

- 行号都是今天（2026-12-13）的行号。TODO.md 里引的 plan.md 行号是 12-08 的，按 TODO.md:3 的换算加过了（例如 TODO 说的 plan.md:2112、2128 现在是 2133、2149）。
- 层级照 plan.md 的口径：根节点第 0 层，层级 = 1 + 前置的最大层级。plan.md 里的 `levels.mjs` 不在仓库里，我在 scratchpad 写了一个同口径的脚本（`C:\Users\sunmo\AppData\Local\Temp\claude\s\587376800599\scratchpad\b28\levels.mjs`，临时目录，会被清掉），对现在的 693+ 节算出的 `homomorphisms`、`symmetric-groups` 第 10 层和 plan.md:2087、2447 记的一致。
- 「我替你定的」：小事，按推荐直接写进正文，不进第 6 节。
- 原稿「要写代码的会话定的」各条的编号（TODO 里提到第 2、3、5、6、13 条甲）对不上这份稿子的编号，对照见第 7 节末尾。

---

## 0. 一页摘要

- 写 13 节（11 个已有大纲 + 2 个新节），都在抽象代数群那条线，按前置顺序：`divisibility` → `groups`、`modular-arithmetic` → `subgroups` → `cyclic-groups`（新）、`symmetric-groups`、`cosets-lagrange`、`homomorphisms` → `permutation-parity`（新）、`normal-subgroups`、`group-actions` → `isomorphism-theorems`、`class-equation`。本批内最长的链 6 节（例如 `divisibility`→`modular-arithmetic`→`subgroups`→`cosets-lagrange`→`normal-subgroups`→`isomorphism-theorems`），合计约 358 分钟。
- 撤不回的大纲改动只有三个新 id：`cyclic-groups`「循环群的子群」、`permutation-parity`「置换的奇偶性」、环那条线的 `integral-domains`「整环与域」。已有的 id 一个不改，所以不要迁移脚本。
- 拆法取「从 `subgroups` 拆出循环群的结构、从 `symmetric-groups` 拆出奇偶性，两个旧节的标题不动」：这样指向这两节的已写链接文字（`equivalence-relations` 第 7 题、`composition-inverse:27`）不用改，已写小节随这一批退回 `written` 的只有 `rational-construction` 一节，和 TODO.md:13 一致。
- 改前置：本领域 `homomorphisms`（`injective-surjective` 换成 `composition-inverse`）、`solvable-groups`、`direct-products`、`polynomial-rings`、`maximal-ideals`；别的领域三条：拓扑 `fundamental-group`（`groups` 换成 `homomorphisms`）、群表示论 `matrix-lie-groups`（`subgroups` 换成 `isomorphism-theorems`）、`character-tables`（加 `permutation-parity`）。全部改完层级只变 4 节（3 个新节和大纲 `polynomial-rings` 10→11），已写 0 节，多余前置 0→0。

---

## 1. 这一批写哪几节

proofPolicy 都是领域的 `full`（`_domain.yaml`），主线定理在讲解里证完。分钟是调研估的区间（照逻辑与集合 `full` 各节的读速估，plan.md:2054–2085 的先例），汉字预算 = 区间上端 × 52（plan.md:48），设计稿可以定得更低、不能更高。

按前置顺序（同一步里按 id 排）：

| 步 | id | 标题 | goal（一句话） | 直接前置 | 层 | 分钟 | 预算 | 新概念 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `divisibility` | 整除与最大公因数 | 会用辗转相除法求最大公因数，并用贝祖定理把它写成两个数的整系数组合。（不改） | `math.logic-sets.induction` | 5 | 26–29 | 1508 | 最大公因数、互素（贝祖定理是定理） |
| 1 | `groups` | 群的定义 | 会验证一个集合和一种运算是否构成群，并从数的运算和图形的对称中举出群的例子。（不改） | `math.logic-sets.functions` | 8 | 26–29 | 1508 | 群（连同二元运算、单位元、逆元）、阿贝尔群 |
| 2 | `modular-arithmetic` | 同余与模 n 的剩余类 | 会做同余运算，把剩余类看成等价类，并求模$n$的乘法逆元。（不改） | `divisibility`、`math.logic-sets.equivalence-relations` | 8 | 27–30 | 1560 | 剩余类与$\Z_n$、乘法逆元（良定义起名、进表；欧拉函数顺带） |
| 3 | `subgroups` | 子群与循环群 | 会判断子群，求元素的阶，并认出$\Z$、$\Z_n$这样的循环群。（改） | `groups`、`modular-arithmetic`（不改） | 9 | 27–30 | 1560 | 子群、元素的阶（循环群、生成元是同一件事的说法） |
| 4 | `cosets-lagrange` | 陪集与拉格朗日定理 | 会写出子群的陪集，用拉格朗日定理推出元素的阶整除群的阶，并证明欧拉定理。（改） | `subgroups`（不改） | 10 | 27–30 | 1560 | 陪集、指数 |
| 4 | `cyclic-groups`（新） | 循环群的子群 | 会写出循环群的全部子群，求生成元的幂的阶，并数出$\Z_n$的生成元。 | `subgroups` | 10 | 22–26 | 1352 | 无新概念，三条定理 |
| 4 | `homomorphisms` | 群同态与同构 | 会判断映射是不是群同态，求它的核与像，并判断两个群是否同构。（不改） | `subgroups`、`math.logic-sets.composition-inverse`（改） | 10 | 27–30 | 1560 | 群同态（核）、同构 |
| 4 | `symmetric-groups` | 置换群 | 会用轮换表示置换，计算置换的乘积和阶，并写出$\sigma(a_1\ \dots\ a_k)\sigma^{-1}$。（改） | `subgroups`、`math.logic-sets.composition-inverse`（不改） | 10 | 27–30 | 1560 | 置换与对称群、轮换（轮换型） |
| 5 | `group-actions` | 群作用、轨道与稳定子 | 会写出群作用的轨道和稳定子，并用轨道-稳定子定理计数。（不改） | `cosets-lagrange`、`symmetric-groups`（不改） | 11 | 26–29 | 1508 | 群作用、轨道与稳定子 |
| 5 | `normal-subgroups` | 正规子群与商群 | 会判断子群是否正规，并在商群里做运算。（不改） | `cosets-lagrange`、`homomorphisms`（不改） | 11 | 27–30 | 1560 | 正规子群（共轭顺带）、商群 |
| 5 | `permutation-parity`（新） | 置换的奇偶性 | 会把置换写成对换的乘积并判断它的奇偶，说明奇偶为什么和写法无关，并认出交错群$A_n$。 | `symmetric-groups`、`homomorphisms` | 11 | 25–28 | 1456 | 对换、奇偶（符号）；交错群顺带 |
| 6 | `class-equation` | 共轭类与类方程 | 会求群的共轭类和中心，并用类方程证明$p$群的中心不平凡。（不改） | `group-actions`、`normal-subgroups`（不改） | 12 | 27–30 | 1560 | 共轭类（中心化子、中心）、$p$群 |
| 6 | `isomorphism-theorems` | 同态基本定理 | 会用同态基本定理识别商群，例如证明$\R/\Z$同构于单位圆上的乘法群。（不改） | `normal-subgroups`、`math.complex-analysis.complex-numbers`（不改） | 12 | 24–27 | 1404 | 同态基本定理（圆周群顺带） |

- 写稿的先后（本批内的 after）：第 1 步 `divisibility`、`groups`；第 2 步 `modular-arithmetic` ← `divisibility`；第 3 步 `subgroups` ← `groups`、`modular-arithmetic`；第 4 步 `cosets-lagrange`、`cyclic-groups`、`homomorphisms`、`symmetric-groups` ← `subgroups`；第 5 步 `group-actions` ← `cosets-lagrange`、`symmetric-groups`，`normal-subgroups` ← `cosets-lagrange`、`homomorphisms`，`permutation-parity` ← `symmetric-groups`、`homomorphisms`；第 6 步 `class-equation` ← `group-actions`、`normal-subgroups`，`isomorphism-theorems` ← `normal-subgroups`。
- 跨领域前置（`induction`、`functions`、`equivalence-relations`、`composition-inverse`、`complex-numbers`）都已 `reviewed`，不用等。
- 13 节合计约 358 分钟（各节区间中点之和）。

---

## 2. 大纲改动清单

一次落盘，单独一个提交（TODO.md:11），连同微分几何的大纲改动。goal 里有反斜杠，用 Read、Edit、Write 改（plan.md:282），改完跑 `npm run content`，看没有多余前置的警告，再核对层级和下面列的一致。

### 2.1 新建的节（撤不回）

| 新 id | 标题 | goal | 前置 | 层 | 理由 | 对下游的影响 |
| --- | --- | --- | --- | --- | --- | --- |
| `math.abstract-algebra.cyclic-groups` | 循环群的子群 | 会写出循环群的全部子群，求生成元的幂的阶，并数出$\Z_n$的生成元。 | `subgroups` | 10 | 原 `subgroups` 的 goal 三件事（判断子群、元素的阶、循环群的全部子群）估 38–42 分钟；后一件是三条带证明的定理，串着拆出来。 | 新加 `direct-products` ← 它（见 2.3）。 |
| `math.abstract-algebra.permutation-parity` | 置换的奇偶性 | 会把置换写成对换的乘积并判断它的奇偶，说明奇偶为什么和写法无关，并认出交错群$A_n$。 | `symmetric-groups`、`homomorphisms` | 11 | 原 `symmetric-groups` 的 goal（轮换、乘积、奇偶）估 40–45 分钟，奇偶性和写法无关要一段完整的证明（`full`）。`homomorphisms` 是为了说「符号是同态、$A_n$ 是它的核」，层级不变（`symmetric-groups`、`homomorphisms` 都在第 10 层）。 | `solvable-groups` 改挂它；群表示论 `character-tables` 加挂它（见 2.3、2.4）。 |
| `math.abstract-algebra.integral-domains` | 整环与域 | 会判断一个环是不是整环或域，并证明有限整环都是域、$\Z_n$是域当且仅当$n$是素数。 | `rings` | 10 | 原 `rings`「环、整环与域」goal 里是环公理、三种例子、整环、域、零因子，估 35–40 分钟；整环、域串着拆出来。这一批不写环那条线，大纲一次落盘（线索）。 | `polynomial-rings` 改挂它、`maximal-ideals` 加挂它；`rational-construction` 第 8 题的链接由这一批收尾改指它（第 5 节）。写环那一批时：整环的条件和 `rational-construction` 第 8 题第 3 级提示（4）一条不差（交换环、$1\ne0$、两个非零元素的积不是零）。 |

`progress/` 照要求没有查；三个都是新 id，已有的 id 一个不改，不涉及迁移脚本。

### 2.2 标题、goal 改动（id 不变）

| 节 | 现在 | 改成 | 理由 | 下游 |
| --- | --- | --- | --- | --- |
| `subgroups` | goal「会判断子群、求元素的阶，并写出循环群的全部子群。」 | 「会判断子群，求元素的阶，并认出$\Z$、$\Z_n$这样的循环群。」标题「子群与循环群」不改 | 后一半挪给 `cyclic-groups`；循环群的定义、生成元仍在本节，标题照样对。 | 标题不改，`equivalence-relations` 第 7 题第 3 级提示的链接文字「子群与循环群」（`content/math/logic-sets/equivalence-relations/problems.yaml:170`）不用动。 |
| `symmetric-groups` | goal「会用轮换表示置换、计算置换的乘积，并判断置换的奇偶性。」 | 「会用轮换表示置换，计算置换的乘积和阶，并写出$\sigma(a_1\ \dots\ a_k)\sigma^{-1}$。」标题「置换群」不改 | 奇偶性挪给 `permutation-parity`；共轭的那条式子是线索要求本节写的。 | 标题不改，`composition-inverse:27` 的链接文字「置换群」不用动。 |
| `cosets-lagrange` | goal「会写出子群的陪集，并用拉格朗日定理推出元素的阶整除群的阶。」 | 「会写出子群的陪集，用拉格朗日定理推出元素的阶整除群的阶，并证明欧拉定理。」 | 欧拉定理在本节起名、证完（线索；计算机 RSA 要用，TODO.md:295）。 | 无。 |
| `rings`（不在这一批写） | 标题「环、整环与域」，goal「会验证环的公理，区分整环、域和有零因子的环，并举出$\Z_n$、多项式环和矩阵环的例子。」 | 标题「环的定义」，goal「会验证环的公理，并在$\Z_n$、多项式环和矩阵环里找出可逆元和零因子。」 | 整环、域拆给 `integral-domains`；标题照「群的定义」的样子。 | 唯一以标题当链接文字指向它的是 `rational-construction` 第 8 题，收尾改指 `integral-domains`（第 5 节）。 |

其余 9 节的标题、goal 都不改（`class-equation` 要写的 $S_n$ 共轭类按安排写进讲解，goal 不加，「我替你定的」）。

### 2.3 前置改动：本领域

| 节 | 现在 | 改成 | 理由 | 层级 | 下游 |
| --- | --- | --- | --- | --- | --- |
| `homomorphisms` | `subgroups`、`math.logic-sets.injective-surjective` | `subgroups`、`math.logic-sets.composition-inverse` | 同构的逆映射也是同态、同态的复合是同态，要逆映射和复合（`composition-inverse#def-inverse`、`#thm-composition-laws`）；单射、双射经它接上（线索）。 | 10 不变 | `normal-subgroups` 起不变。plan.md:2133、2181、2491 说它挂 `injective-surjective` 的，照 TODO.md:12 在批次 28 那一项里写对照，原文不改。 |
| `solvable-groups`（不写） | `isomorphism-theorems`、`symmetric-groups` | `isomorphism-theorems`、`permutation-parity` | 「$S_5$ 不可解」要 $A_5$。 | 13 不变 | `radical-extensions` 起不变。 |
| `direct-products`（不写） | `isomorphism-theorems` | 加 `cyclic-groups` | 「用中国剩余定理把循环群分解成直积」要 $\Z_m\times\Z_n$ 里元素的阶、生成元的判别，正是 `cyclic-groups` 的定理；也让新节有下游。 | 13 不变 | 无。 |
| `polynomial-rings`（不写） | `rings` | `integral-domains` | goal 是「域上的多项式环」。 | 10→11 | `euclidean-domains` 13 不变。 |
| `maximal-ideals`（不写） | `ideals` | 加 `integral-domains` | 「商环是域当且仅当理想极大」「素理想对应整环」。 | 13 不变 | 无。 |

不改的本领域前置（逐个看过）：`groups`、`modular-arithmetic`、`subgroups`、`symmetric-groups`、`cosets-lagrange`、`normal-subgroups`、`isomorphism-theorems`、`group-actions`、`class-equation`、`burnside`、`sylow`、`sylow-applications`、`finite-abelian-groups`、`rings`、`ideals`、`euclidean-domains`、`galois-groups`（看根的置换，`symmetric-groups` 够用）以及伽罗瓦那一串。

### 2.4 前置改动：别的领域指向这里的

| 节 | 现在 | 改成 | 理由 | 层级 |
| --- | --- | --- | --- | --- |
| 拓扑 `fundamental-group` | `homotopy`、`math.abstract-algebra.groups` | `homotopy`、`math.abstract-algebra.homomorphisms` | goal「为什么和基点的选择无关」要同构；`circle-fundamental-group`「基本群是$\Z$」也是同构，经它接上（线索）。批次 29 起它要等这一批审到 `homomorphisms`（TODO.md:24）。 | 15 不变 |
| 群表示论 `matrix-lie-groups` | `math.abstract-algebra.subgroups`、`math.linear-algebra.hermitian-unitary` | `math.abstract-algebra.isomorphism-theorems`、`math.linear-algebra.hermitian-unitary` | $\SO(2)$、$U(1)$ 和圆周群 $S^1\cong\R/\Z$ 是一回事，$\mathrm{GL}/\mathrm{SL}$ 经行列式同构于非零实数，都要同态基本定理；`so3-su2` 的「$\SU(2)$ 是 $\SO(3)$ 的二重覆盖」经它接上。 | 15 不变 |
| 群表示论 `character-tables` | `regular-representation` | 加 `math.abstract-algebra.permutation-parity` | 「构造 $S_3$ 的特征标表」要符号表示（偶置换取 $1$、奇置换取 $-1$）；`young-diagrams` 经它接上。 | 18 不变 |

这样群表示论挂抽象代数的只剩 `homomorphisms`（`representations`）、`class-equation`（`characters`）、`permutation-parity`（`character-tables`）、`isomorphism-theorems`（`matrix-lie-groups`）四节，和 TODO.md:281 一致。别的领域的前置改动正好三条，和 TODO.md:11 的「别的领域的前置三条」对得上（假定微分几何那边没有别的领域的前置改动，见第 8 节）。

### 2.5 讨论过、不改的前置

- `groups` 不加 `modular-arithmetic`：加了 $\Z_n$、$\Z_n^\times$ 能在群的定义一节当例子，可是本批最长的链从 6 节变 8 节，30 节左右的大纲跟着推后一层；钟面式的例子在 `groups` 用正多边形的旋转代替，$\Z_n$ 到 `subgroups` 再出现。
- `groups` 不换成 `composition-inverse`：对称的复合在 `groups` 只要结合律一条，「两边都把点 $x$ 送到 $h(g(f(x)))$」一行当场证（链 `functions#def-map-equality`），复合函数是中学基础词（plan.md:2153）。
- `permutation-parity` 不加线性代数 `determinant`：行列式的符号只当旁白（`determinant:49`「可以证明（这里不证）」的那一半，正是本节的奇偶性定理），不严格化行列式本身。
- `normal-subgroups`、`isomorphism-theorems` 不加 `permutation-parity`：$A_n$ 正规、$S_n/A_n$ 只当题目里的链外例子或不用；正规子群的例子用 $D_n$ 的旋转子群就够。
- `group-actions` 不加 `homomorphisms`：作用等于同态 $G\to S_X$ 只当旁白。
- `cosets-lagrange`、`symmetric-groups`、`homomorphisms` 不挂 `cyclic-groups`：要用的元素的阶、$|\langle g\rangle|=\ord(g)$、「$g^k=e$ 当且仅当阶整除 $k$」都留在 `subgroups`。
- 群表示论 `young-diagrams`、`so3-su2` 不单加：分别经 `character-tables`、`matrix-lie-groups` 接上。
- `euclidean-domains` 不单加 `integral-domains`：经 `polynomial-rings` 接上。

### 2.6 试算

在今天的工作区上，用上面那个脚本：

```text
node levels.mjs content \
  --new cyclic-groups:subgroups \
  --new permutation-parity:symmetric-groups,homomorphisms \
  -homomorphisms/math.logic-sets.injective-surjective +homomorphisms/math.logic-sets.composition-inverse \
  -solvable-groups/symmetric-groups +solvable-groups/permutation-parity \
  +direct-products/cyclic-groups \
  --new integral-domains:rings -polynomial-rings/rings +polynomial-rings/integral-domains \
  +maximal-ideals/integral-domains \
  -math.topology.fundamental-group/groups +math.topology.fundamental-group/homomorphisms \
  -math.representation-theory.matrix-lie-groups/subgroups +math.representation-theory.matrix-lie-groups/isomorphism-theorems \
  +math.representation-theory.character-tables/permutation-parity
```

（不带领域前缀的 id 指抽象代数。）层级变 4 节：新节 `cyclic-groups` ∅→10、`permutation-parity` ∅→11、`integral-domains` ∅→10，大纲 `polynomial-rings` 10→11；已写 0 节；多余前置改前 0、改后 0。逐条单独试算，除了含新节的几条只变新节、`polynomial-rings` 那条多变它自己，其余都是 0 节。`homomorphisms` 10、`symmetric-groups` 10、`fundamental-group` 15、`matrix-lie-groups` 15、`character-tables` 18 都不变。

### 2.7 和原大纲的另一种拆法比（为什么不取）

另一种拆法是 `subgroups` 只留「子群」、循环群整个挪给 `cyclic-groups`「循环群」（挂 `subgroups`、`modular-arithmetic`），`symmetric-groups`、`cosets-lagrange`、`homomorphisms` 都改挂 `cyclic-groups`。它让 `subgroups` 轻一些（约 22–25 分钟），但：`subgroups` 的标题要改成「子群」，`equivalence-relations` 第 7 题第 3 级提示的链接文字跟着改、那一节退回 `written`（TODO.md:13 的四节里没有它）；约 36 节大纲推后一层；本批最长的链变成 7 节；`cyclic-groups` 要同时装循环群的定义和结构，估 32–35 分钟，又得拆。见第 6 节第 1 条乙。

---

## 3. 每节的内容安排

### 3.0 各节共用

- 结构照 plan.md:225–236；证明用 `:::proof`（plan.md:303）；句子和情境照 plan.md:286–301（从批次 28 起照做）。每节「这一节要回答的问题」用一个具体的、反直觉的问题开头。纯数学里找不到合适情境的地方，主例子用具体的数学对象，写稿员在汇报里列出是哪几处（plan.md:301）。
- 「证明见第 N 题」只给旁支结论，放难题；后一节讲解要引的结论本身写进讲解（plan.md:2943）。思考题的主要结论讲解里不先说（plan.md:231）。
- 每节写完先数汉字，超了先压；下面每节写了退路，退路用完还超，先报写代码的会话再拆（plan.md:48）。
- 题目：每节 8 道里至少 4 道有真实情境，两道思考题至少一道接到历史或现实里的真问题（plan.md:297）。下面的草案标了 ★ 的是有情境的。答案的数写稿时再核一遍，并和这一批、链上已写小节的数对一遍（链上用过的数见 plan.md:2472，另有 `maximal-elements` 第 2 题的 $(180,6)$、`equivalence-relations` 第 3 题的 $15$、`composition-inverse` 第 1 题的 $(10,9)$、第 4 题的 $(9,6)$）。
- 难题、思考题对一遍链上已写小节的难题、思考题，别原样再问（plan.md:357）。各节要躲开的写在各节里。
- 「对称群」只指 $S_n$（TODO.md:281）。正多边形的对称组成的群叫二面体群 $D_n$，写「正三角形的对称组成的群」，不写「正三角形的对称群」；分子的对称按化学的说法叫「点群」，只当情境。

### 3.1 `divisibility` 整除与最大公因数

- 这一节要回答的问题（建议）：只有一只 5 升的桶和一只 3 升的桶，能不能量出正好 4 升水？换成 6 升和 9 升的桶，为什么怎样倒都量不出 4 升？
- 讲解主线：
  1. 整除 $a\mid b$（中学基础词，照 `cartesian-product:57` 的说法，本节加锚点 `def-divides`，不进表；$0\mid0$ 照那里也成立）。带余除法的存在是中学学过的，唯一性引 `direct-proof#thm-remainder-unique`（「余数的唯一性」按链上的术语，不标链外标记）。
  2. 例子先行：《几何原本》第七卷的办法，用 $1071\times462$ 的长方形一次次切掉最大的正方形（几何图像），切到最后的正方形边长 $21$ 就是两边共同的「量尺」。再定义公因数、最大公因数（`def-gcd`，$a$、$b$ 不全为 $0$，记 $\gcd(a,b)$）。
  3. 引理：$a=qb+r$ 时，$a,b$ 和 $b,r$ 的公因数完全相同，所以 $\gcd(a,b)=\gcd(b,r)$。定理（辗转相除法）：余数严格减小、都是非负整数，有限步后为 $0$，最后一个非零余数就是最大公因数；证明对较小的数用强归纳法，链 `induction#thm-strong-induction`。
  4. 定理（贝祖定理）：存在整数 $x,y$ 使 $ax+by=\gcd(a,b)$，并且 $a,b$ 的公因数都整除 $\gcd(a,b)$。证明取 $\{ax+by>0\}$ 里最小的数 $d$（良序原理，链 `induction#def-well-ordering`），用带余除法证 $d$ 整除 $a$、$b$。
  5. 互素（`def-coprime`）：$\gcd(a,b)=1$，等价于 $ax+by=1$ 有整数解。欧几里得引理（`thm-euclid-lemma`，只加锚点）：$a\mid bc$、$a$ 与 $b$ 互素时 $a\mid c$，特别地素数 $p\mid bc$ 时 $p\mid b$ 或 $p\mid c$；证明一行（$c=c(ax+by)$），`integral-domains`、`unique-factorization` 以后要引。
  6. 旁白：`maximal-elements:81` 说「公因数都是最大公因数的因数」是小学学过的，这里证了（链过去，不当前置）；《九章算术》的更相减损术是同一个想法用减法做（只一句，细节留给第 7 题）。
- 定理和证明：引理、辗转相除法、贝祖定理、欧几里得引理都在讲解里证完。最小公倍数 $\operatorname{lcm}(a,b)=\frac{ab}{\gcd(a,b)}$（$a,b>0$）是中学词，只加锚点 `def-lcm`，证明见第 4 题的提示或放难题（第 4 题要用，写成一段带锚点的话）。
- 例题：例 1 $\gcd(1071,462)=21$，倒着代回去写成 $21=7\cdot462-3\cdot1071$（情境：两根 1071 mm、462 mm 的木料截成同样长的小段、不剩料，最长多长；再问一正一反拼接能不能量出 21 mm）。例 2 量水：$4=2\cdot5-2\cdot3$ 对应「装满 5 升倒两次、倒掉 3 升两次」，6 升、9 升量不出 4 升因为 $3\nmid4$。
- 几何图像：SVG，$1071\times462$ 的长方形（按比例缩小）依次切出 2 个边长 462、3 个边长 147、7 个边长 21 的正方形，每一层用不同深浅，旁边列出对应的三行带余除法。
- 情境候选：《几何原本》第七卷（约公元前 300 年）的辗转相除；《九章算术》约分术的更相减损术；量水谜题；自行车链轮与飞轮齿数互素让磨损分散（「hunting tooth」，齿轮设计里常见的做法）；拉梅 1844 年证明辗转相除的步数不超过较小数位数的 5 倍。
- 术语：进表 `math.abstract-algebra.gcd` 最大公因数 greatest common divisor（缩写 gcd；简介写「不全为 $0$ 的整数」）、`euclidean-algorithm` 辗转相除法 Euclidean algorithm（别名欧几里得算法）、`bezout-theorem` 贝祖定理 Bézout's identity（简介带上「$a$、$b$ 不全为 $0$」）、`coprime` 互素 coprime。只加锚点：`def-divides` 整除、`def-lcm` 最小公倍数、`thm-euclid-lemma` 欧几里得引理（以后第二节用到时进表）。「最大公因数」还是「最大公约数」见第 6 节第 7 条。
- 8 道题草案：
  - p1 简单 ★：391 cm × 299 cm 的地面铺同样大的正方形地砖、不切砖，砖的边长最大多少厘米（$23$）。
  - p2 简单：选出互素的几对（如 $(35,64)$、$(91,119)$、$(221,323)$、$(1001,1003)$、$(46,69)$）。
  - p3 中等 ★：天平两边都能放砝码，只有 252 g 和 198 g 两种砝码（各有很多个），要称出 18 g 的东西：左盘放几个 252 g、右盘连同东西放几个 198 g，左盘的个数取最小的正整数（$252\cdot4=198\cdot5+18$，填 $(4,5)$；题面写清填法，解答里说这就是 $252x+198y=18$ 取 $x=4$、$y=-5$）。
  - p4 中等 ★：自行车链轮 48 齿、飞轮 18 齿，链轮上某一齿和飞轮上某一齿啮合后，链轮至少转几圈这两个齿才再次啮合（$\operatorname{lcm}=144$，$3$ 圈；数太小就换齿数）。
  - p5 难：由欧几里得引理和 `induction#thm-prime-product` 证明大于 $1$ 的整数分解成素数之积的写法唯一（不计次序）。
  - p6 难：证明 $\gcd(2^m-1,2^n-1)=2^{\gcd(m,n)}-1$（辗转相除在指数上走一遍）。
  - p7 思考 ★（历史）：《九章算术》的更相减损术「以少减多，更相减损，求其等也」为什么也求得出最大公因数；对 $(10^6,1)$ 要减多少次，辗转相除要几步；「可半者半之」先除以 2 为什么不影响结果。（引原文要照原话，拿不准就转述。）
  - p8 思考 ★（历史）：拉梅 1844 年的结论：为什么相邻的斐波那契数是辗转相除最慢的情形；按这个界，几百位的数做辗转相除大约要几步，这对计算机意味着什么。
- 常见误区候选：「$\gcd(a,b)$ 是 $a$、$b$ 公因数里最大的，所以只要比大小就行，不必整除」（公因数都整除它，这比「最大」多说了一层）；「$ax+by=d$ 有解，$d$ 就是最大公因数」（$d$ 只是它的倍数）。
- 篇幅风险：中等偏高。退路：欧几里得引理的证明保留（一行），把「公因数都整除最大公因数」并进贝祖定理的同一段；最小公倍数只留锚点那一句；还超就把更相减损术的旁白删掉。

### 3.2 `groups` 群的定义

- 这一节要回答的问题（建议）：玩魔方时先拧右层再拧上层，和先拧上层再拧右层，结果不一样；可不管拧了多少下，总有办法一步步拧回去。「能拧回去」靠的是什么？哪些「运算」也有这个性质？
- 讲解主线：
  1. 例子先行：正三角形的 6 个对称（3 个旋转、3 个翻折），两个对称接连做还是对称；先转再翻和先翻再转不同（几何图像）。氨分子 $\mathrm{NH_3}$ 的对称操作正好也是这 6 个（情境，只一句）。
  2. 二元运算（`def-binary-operation`）：$G\times G\to G$ 的映射，回指 `functions:95`「加法是 $\Z\times\Z\to\Z$ 的映射」；逻辑与集合没给它起名（plan.md:2152），本节起名。
  3. 群（`def-group`）：结合律、单位元、逆元三条（同一个锚点段起名单位元、逆元）。为什么要这三条：结合律让连续几步不必加括号；单位元是「什么都不做」；逆元是「撤回」。反例：$(\Z,-)$ 不结合，$(\N,+)$ 没有逆元，$(\Z,\times)$ 只有 $\pm1$ 有逆元。对称的结合律当场一行证（两边都把点 $x$ 送到 $h(g(f(x)))$，链 `functions#def-map-equality`）。
  4. 定理：单位元唯一、每个元素的逆元唯一；消去律；$(ab)^{-1}=b^{-1}a^{-1}$（魔方的情境：撤回「先 R 后 U」要先撤 U 再撤 R；`composition-inverse` 的穿袜子穿鞋不在本节链上，只当旁白链过去）。
  5. 阿贝尔群（`def-abelian-group`，也叫交换群）；群的阶 $|G|$（`def-group-order`，只说有限群的元素个数，无限群说「无限阶」）。
  6. 二面体群 $D_n$（`def-dihedral-group`，$n\ge3$，正 $n$ 边形的 $2n$ 个对称：$n$ 个旋转、$n$ 个翻折），$D_3$ 就是开头的例子。群表（凯莱表，`def-cayley-table` 只加锚点）：$D_3$ 的群表，每行每列每个元素恰好出现一次（由消去律，当场一句）。
- 例题：例 1 写出 $D_3$ 的群表，验证它是群、不是阿贝尔群（$r$ 逆时针转 $120^\circ$，$s$ 一条翻折，$rs\ne sr$）。例 2 $\R\setminus\{-1\}$ 上 $a*b=a+b+ab$ 构成阿贝尔群（找单位元 $0$、逆元 $-\frac a{1+a}$，为什么要去掉 $-1$）；它和 $(\R\setminus\{0\},\times)$ 「长得一样」只当一句预告，链 `homomorphisms`。
- 几何图像：SVG，左边正三角形标顶点 1、2、3，画旋转 $r$ 的弧形箭头和翻折 $s$ 的对称轴；中间两行画「先 $s$ 再 $r$」「先 $r$ 再 $s$」的结果，顶点标号不同；右边 $D_3$ 的 $6\times6$ 群表，单位元一格用强调色。
- 情境候选：魔方（1974 年鲁比克发明；拧法不能交换，撤回要倒着撤）；雪花的 12 个对称（$D_6$）；氨分子、水分子的对称操作（化学的点群 $C_{3v}$、$C_{2v}$，只当情境不用这些记号）；伽罗瓦（1832 年去世）最早用「群」这个词；凯莱 1854 年给出抽象的定义。
- 术语：进表 `binary-operation` 二元运算 binary operation、`group` 群 group、`identity-element` 单位元 identity element、`inverse-element` 逆元 inverse element（简介里说明映射组成的群里就是逆映射）、`abelian-group` 阿贝尔群 abelian group（别名交换群）、`group-order` 群的阶 order of a group、`dihedral-group` 二面体群 dihedral group。只加锚点：`def-cayley-table` 群表。群的简介草稿：「带二元运算的集合，运算满足结合律，有单位元，每个元素都有逆元，如$(\Z,+)$。」（43 字左右，写稿时数）。
- 8 道题草案：
  - p1 简单：哪些是群（$(\Z,-)$、$(\Q_{>0},\times)$、$(2\Z,+)$、$(\{1,-1,i,-i\},\times)$、$(\N,+)$、$(\R,\times)$）。
  - p2 简单 ★：雪花（正六边形）有几个对称（$12$）。
  - p3 中等 ★：方形地砖（正方形）先逆时针转 $90^\circ$、再沿某条对角线翻折，等于哪一个对称（选择题，写清对角线是哪一条）。
  - p4 中等 ★：魔方记号里 R U R′ U′ 的逆是哪一串（选择题；答案 U R U′ R′；题面交代 R、U、R′ 的意思）。
  - p5 难：每个元素都满足 $gg=e$ 的群是阿贝尔群（$gg$ 当场写出，幂到 `subgroups` 才定义）。
  - p6 难：有限集上的运算满足结合律，有单位元，群表每行每列每个元素恰好出现一次，证明它是群（只用消去律和「每行恰好出现一次」，不引链外的有限集计数）。
  - p7 思考 ★（现实）：拿一本书，绕竖直轴转 $90^\circ$ 再绕水平轴转 $90^\circ$，和次序倒过来的结果比；群的定义为什么只要结合律、不要交换律，要了会丢掉什么。
  - p8 思考 ★（现实）：数独的每行每列每个数字恰好出现一次，群表也是这样；反过来，每个这样的方阵都是某个群的群表吗？（$5\times5$ 时有不结合的例子；写稿时把例子核出来写进第 3 级提示。）
- 篇幅风险：中等。退路：例 2 挪进题目；$D_n$ 的一般情形只留一句定义，例子都用 $D_3$、$D_4$、$D_6$。

### 3.3 `modular-arithmetic` 同余与模 n 的剩余类

- 这一节要回答的问题（建议）：身份证号最后一位为什么有时是字母 X？抄错一位数字，校验码一定发现得了吗？
- 讲解主线：
  1. 同余（`def-congruence`）：照 `equivalence-relations#def-congruence` 重述一句定义（那里只加了锚点，进表留给本节，plan.md:1897），回指那里证过的「是等价关系、余数相同」（`#thm-congruence-equivalence`）。钟面 $13\equiv1\pmod{12}$ 那一节的问题和误区用过，本节主例子换成星期（今天星期日，再过 $100$ 天星期几）。
  2. 定理：同余可以相加、相乘（$a\equiv a'$、$b\equiv b'$ 推出和、积同余）。证明两行，和 `equivalence-relations` 第 6 题（1）一样，写明「和那道题一样」，不当例题。
  3. 剩余类（`def-residue-class`）：$a$ 所在的等价类 $[a]$（几个模数并用时写 $[a]_n$），$\Z_n=\{[0],[1],\dots,[n-1]\}$ 就是商集 $\Z/{\equiv}$（链 `equivalence-relations#def-quotient-set`）。
  4. 良定义（`def-well-defined`）：本节自己起名、进表 `math.abstract-algebra.well-defined`；旁白一句「逻辑与集合用等价类造整数时起过同一个名字，见[用等价类构造整数](lesson:math.logic-sets.number-constructions#def-well-defined)」，按规矩 C 不标那个 id（本节的标记标自己的）。边界情况换一个新的：$\Z_5$ 上规定「$[a]$ 的奇偶就是 $a$ 的奇偶」不是良定义的（$[1]=[6]$）；$[a]^{[b]}$ 那个反例 `equivalence-relations` 第 6 题（3）做过，只回指。
  5. 定理：$\Z_n$ 上 $[a]+[b]=[a+b]$、$[a][b]=[ab]$ 是良定义的（由第 2 步的定理）。照 `number-constructions:119` 说的「规定哪些看成一样、借代表元规定运算、验证良定义」三步写。
  6. 乘法逆元（`def-multiplicative-inverse`）：$[a][b]=[1]$。定理：$[a]$ 有乘法逆元当且仅当 $\gcd(a,n)=1$，逆元唯一（贝祖定理，链 `divisibility#thm-bezout`）。$n$ 是素数时每个非零类都有逆元。旁白：$\Z_6$ 里 $[2][3]=[0]$，乘法消去律不成立（零因子以后在环那条线起名，这里不起名）。
  7. 欧拉函数（`def-euler-phi`）：$\varphi(n)$ 是 $\Z_n$ 里有乘法逆元的类的个数，即 $1\le a\le n$ 里和 $n$ 互素的个数；$\varphi(p)=p-1$。`subgroups`、`cyclic-groups`、`cosets-lagrange` 要用。
- 例题：例 1 ISBN-10 的校验：权 $10,9,\dots,1$，和要被 $11$ 整除；抄错一位一定查得出（权都和 $11$ 互素，有逆元），校验值是 $10$ 时写 X。例 2 用辗转相除倒推求一个乘法逆元（数自选，别和第 4 题撞），交代这就是秦九韶《数书九章》（1247 年）「大衍求一术」做的事。
- 几何图像：SVG，一个七等分的圆盘当星期轮，每条辐上依次排着 $\dots,-7,0,7,14,\dots$ 这样的一个剩余类，标星期几；旁边画「加 $[3]$」是转三格的弧形箭头。
- 情境候选：星期的推算；ISBN-10、ISBN-13 的校验码；中国居民身份证第 18 位（GB 11643-1999 用模 11，余数对应的校验码里有 X；权、对照表写稿时核）；弃九法验算乘法（模 9）；秦九韶的大衍求一术；高斯 1801 年《算术研究》引入 $\equiv$。
- 术语：进表 `congruence` 同余 congruence（`definedIn` 本节、锚点 `def-congruence`）、`residue-class` 剩余类 residue class（别名同余类）、`well-defined` 良定义 well-defined（简介照逻辑与集合那一条的说法改成剩余类，不超过 60 字）、`multiplicative-inverse` 乘法逆元 multiplicative inverse（简介写「在$\Z_n$里」，免得和群的逆元混）、`euler-phi` 欧拉函数 Euler's totient function。只加锚点：模 $n$ 的加法、乘法的定理段。
- 8 道题草案：
  - p1 简单 ★：今天星期日，再过 1000 天星期几（星期一到星期日填 1 到 7，答案 $6$）。
  - p2 简单：$\Z_{12}$ 里哪些类有乘法逆元（选择题）。
  - p3 中等 ★：一本书的 ISBN-10 有一位看不清，求这一位（数写稿时编，查号码别用真书的）。
  - p4 中等 ★：解 $17x\equiv5\pmod{60}$，填 $0\le x<60$ 的解（情境可用大衍求一术的「求一」；数写稿时定，别和例 2 撞）。
  - p5 难 ★：证明一个整数和它各位数字之和模 9 同余，由此说明弃九法验算乘法为什么管用，为什么查不出把两位数字写颠倒的错。
  - p6 难：证明 $ax\equiv b\pmod n$ 有解当且仅当 $\gcd(a,n)\mid b$，有解时模 $n$ 恰有 $\gcd(a,n)$ 个解。
  - p7 思考 ★（现实）：ISBN-13 的权是 $1,3,1,3,\dots$、模 10。抄错一位总查得出吗？相邻两位写颠倒呢？为什么 ISBN-10 两样都查得出（相差 5 的相邻两位是关键）。
  - p8 思考 ★（现实）：身份证校验为什么用模 11 而不用模 10，代价就是多一个 X；换成模 10 会漏掉哪些错。
- 常见误区候选：「$ac\equiv bc\pmod n$ 就能消去 $c$」（要 $\gcd(c,n)=1$）；「$[a]$ 的逆元就是 $[\frac1a]$」。
- 篇幅风险：偏高。退路：欧拉函数只留定义和 $\varphi(p)$，其余放题目；还超，欧拉函数挪到 `cosets-lagrange`（那一节反正要讲 $\Z_n^\times$），本节只说「有逆元的类」。

### 3.4 `subgroups` 子群与循环群

- 这一节要回答的问题（建议）：魔方只许拧上层和右层，能拧出的状态在拧来拧去中「自成一体」：任意两个接着做、撤回，都还在里面。这样的一部分有什么规律？秒针每次跳 $8$ 秒，要跳几次才第一次回到 $12$ 点？
- 讲解主线：
  1. 子群（`def-subgroup`，记 $H\le G$）：$G$ 的子集在同一个运算下自己成群。为什么这样定义、边界情况：$\{e\}$、$G$ 自己（平凡子群 `def-trivial-subgroup`，`class-equation` 的「中心不平凡」要用，进表）；$(\N,+)$ 不是 $(\Z,+)$ 的子群（没有逆元）。`equivalence-relations` 第 7 题（2）已经找出 $(\R,+)$ 的子群的三条，回指，不再当例子。
  2. 定理（子群判别）：非空、$a,b\in H$ 时 $ab^{-1}\in H$，就是子群；子群的单位元就是 $G$ 的单位元。例子：$n\Z$；$D_n$ 的 $n$ 个旋转；$\Q_{>0}$ 是 $(\Q\setminus\{0\},\times)$ 的子群。
  3. 幂（`def-power`，只加锚点）：$g^0=e$，$g^{k+1}=g^kg$，$g^{-k}=(g^{-1})^k$；加法写 $kg$。指数律 $g^mg^n=g^{m+n}$、$(g^m)^n=g^{mn}$ 写成带锚点的一段，证明见第 5 题（后面各节当已知用）。避免把 $m$、$n$ 叫「指数」（「指数」留给子群的指数），说「幂次」。
  4. 由 $g$ 生成的子群 $\langle g\rangle=\{g^k:k\in\Z\}$（`def-cyclic-subgroup`），定理：它是含 $g$ 的子群。
  5. 元素的阶（`def-element-order`，记 $\ord(g)$）：使 $g^n=e$ 的最小正整数，没有就说无限阶。定理：$\ord(g)=n$ 时，$g^k=e$ 当且仅当 $n\mid k$；$\langle g\rangle=\{e,g,\dots,g^{n-1}\}$ 恰有 $n$ 个元素；无限阶时各个幂两两不同。证明用带余除法（链 `direct-proof#thm-remainder-unique`）。
  6. 循环群、生成元（`def-cyclic-group`）：$G=\langle g\rangle$。$\Z=\langle1\rangle=\langle-1\rangle$，$\Z_n=\langle[1]\rangle$，$D_n$ 的旋转组成的子群 $\langle r\rangle$。循环群都是阿贝尔群（一句）。循环群的子群长什么样留给 [循环群的子群](lesson:math.abstract-algebra.cyclic-groups)。
- 例题：例 1 列出 $D_4$（正方形地砖的 8 个对称）每个元素的阶，找出它的几个子群，指出旋转子群是循环群、整个 $D_4$ 不是。例 2 $\Z_{12}$（钟面上的 12 个小时）里 $[8]$ 的阶和 $\langle[8]\rangle$，逐个列出来算，不用 `cyclic-groups` 的公式。
- 几何图像：SVG，左边正方形的 8 个对称排成两行，旋转的 4 个和 $\{e,\text{一条翻折}\}$ 两个子群用两种底色框出；右边钟面 12 点，从 $0$ 出发每次跳 8 格的箭头，3 步回到 $0$，画出 $\langle[8]\rangle$ 的三个点（这是例 2 的数，不是题目的数）。
- 情境候选：魔方只拧两层能到的状态；钟面、秒针；摩天轮的轿厢；雪花的旋转（$D_6$ 的 6 个旋转）；晶体的旋转对称只有 1、2、3、4、6 阶（晶体学限制），1982 年谢赫特曼发现五重对称的准晶，2011 年获诺贝尔化学奖。
- 术语：进表 `subgroup` 子群 subgroup、`trivial-subgroup` 平凡子群 trivial subgroup、`element-order` 元素的阶 order of an element（简介写「使$g^n=e$的最小正整数$n$；没有就说$g$是无限阶的」）、`cyclic-subgroup` 循环子群 cyclic subgroup（「由$g$生成的子群」同 id）、`cyclic-group` 循环群 cyclic group、`generator` 生成元 generator（锚点和循环群同一段）。只加锚点：`def-power` 幂与指数律、`def-proper-subgroup` 真子群（用到再说）。
- 8 道题草案：
  - p1 简单：$(\C\setminus\{0\},\times)$ 的哪些子集是子群（$\{\pm1,\pm i\}$、单位圆、$\{z:\Re z>0\}$、$\R_{>0}$、$\{1,2,4,8,\dots\}$）。别用偶数、奇数（`equivalence-relations` 第 7 题用过）。
  - p2 简单 ★：摩天轮有 18 个等距的轿厢，每次转 $100^\circ$，转几次第一次回到原位（$18$）。
  - p3 中等 ★：雪花（$D_6$）里阶是 2 的元素有几个（$7$）。
  - p4 中等 ★：时针每次拨 8 小时，拨几次第一次回到原处——数和例 2 撞了，写稿时换成别的跳步或别的钟面（如 24 小时制每次拨 9 小时，答案 $8$；查这一批的撞数）。
  - p5 难：证明指数律 $g^mg^n=g^{m+n}$、$(g^m)^n=g^{mn}$ 对所有整数 $m,n$ 成立（先对非负的 $n$ 归纳，再分正负）。
  - p6 难：有限群的非空子集只要对乘法封闭就是子群（用每个元素的阶有限）。
  - p7 思考 ★（现实、历史）：晶体学限制：周期排列的格点图案的旋转对称为什么只能是 1、2、3、4、6 阶；给出「两个最近的格点转一下得到更近的格点」的思路；1982 年的五重对称为什么让人吃惊。
  - p8 思考：两个子群的并什么时候还是子群（$H\cup K$ 是子群当且仅当一个含于另一个），交呢。
- 常见误区候选：「$g^n=e$，$g$ 的阶就是 $n$」（只说明阶整除 $n$）；「子群判别只查对乘法封闭就够」（无限群里 $\N\subseteq\Z$ 就是反例，有限群才够，见第 6 题）。
- 篇幅风险：高（两个概念加三条定理）。退路：子群判别只证一种写法，「两步判别」放进误区或题目；指数律只写结论、证明在第 5 题（已经这样定）；还超，把「循环群都是阿贝尔群」挪进题目。仍超就报写代码的会话，考虑把循环群的定义挪进 `cyclic-groups`（那就要改本节标题和 `equivalence-relations` 的链接文字，见第 6 节第 1 条乙）。

### 3.5 `cyclic-groups` 循环群的子群（新节）

- 这一节要回答的问题（建议）：钢琴上从 C 起每次往上数 7 个半音（纯五度），走遍 12 个音才回到 C；每次数 3 个半音（小三度），只走 4 个音就回来了。为什么？哪些步长能走遍？
- 讲解主线：
  1. 定理 1：循环群的子群都是循环群。证明取子群里最小的正幂次（良序原理，链 `induction#def-well-ordering`），用带余除法。推论：$\Z$ 的子群恰好是 $n\Z$（$n\ge0$）。
  2. 定理 2：$\ord(g)=n$ 时，$\ord(g^k)=\frac n{\gcd(n,k)}$；$\langle g^k\rangle=\langle g^{\gcd(n,k)}\rangle$。证明用 `subgroups` 的「$g^m=e$ 当且仅当 $n\mid m$」和欧几里得引理（链 `divisibility#thm-euclid-lemma`）。推论：$\Z_n$ 的生成元恰好是 $\gcd(k,n)=1$ 的 $[k]$，共 $\varphi(n)$ 个（链 `modular-arithmetic#def-euler-phi`）。
  3. 定理 3：$n$ 阶循环群对 $n$ 的每个正因数 $d$ 恰有一个 $d$ 阶子群 $\langle g^{n/d}\rangle$，没有别的子群。$\Z_{12}$ 的 6 个子群和 12 的 6 个因数一一对应，含于关系就是整除关系（几何图像）。
  4. 旁白：子群之间的含于关系画成的图就是 `partial-orders` 的哈斯图（不在链上，按规矩 C 标 `math.logic-sets.hasse-diagram`，表里有，锚点 `def-hasse-diagram`）。
- 例题：例 1 十二平均律：12 个半音是 $\Z_{12}$，纯五度 $[7]$ 是生成元，小三度 $[3]$ 生成 4 阶子群（减七和弦的 4 个音），大三度 $[4]$ 生成 3 阶子群（增三和弦），全音 $[2]$ 生成 6 阶子群（全音音阶）。例 2 写出 $\Z_{18}$ 的全部子群和各自的生成元（数自选，别和第 3 题撞）。
- 几何图像：SVG，$2\times3$ 六幅小图，圆周上 12 个点，按步长 $k=1,2,3,4,5,6$ 连线：$k=1,5$ 一笔走完 12 个点（正十二边形、十二角星），$k=2,3,4,6$ 分成 2 个六边形、3 个正方形、4 个三角形、6 条直径；每幅标「$\langle[k]\rangle$ 有 $\frac{12}{\gcd(12,k)}$ 个元素」。另一幅小图是 $\Z_{12}$ 的 6 个子群按含于关系排的图。
- 情境候选：十二平均律、五度圈；星形多边形（每隔 $k$ 个点连一笔）；周期蝉 13 年、17 年的生命周期（一种假说：素数周期少和天敌的周期重合）；天干地支的 60 年一循环（只当 $\Z_{60}$ 的情境，别讲 $\Z_{10}\times\Z_{12}$，那是 `direct-products` 的中国剩余定理）。
- 术语：没有新进表的。只加锚点：`thm-subgroup-cyclic`、`thm-power-order`、`thm-cyclic-subgroups`（三条定理），`thm-generators`（生成元的个数）。
- 8 道题草案：
  - p1 简单：$\Z_{20}$ 有几个生成元（$8$）。
  - p2 简单：$\Z_{48}$ 里 $[14]$ 的阶（$24$）。
  - p3 中等 ★：天干地支 60 年一循环，看成 $\Z_{60}$，它有几个子群（$12$）。
  - p4 中等 ★：十二平均律里 1 到 11 个半音的步长，有几种能从 C 出发走遍 12 个音（$4$，选择题列出来也行，别照搬例 1 判过的 7、3、4、2）。
  - p5 难：证明 $\sum_{d\mid n}\varphi(d)=n$（数 $\Z_n$ 里各阶元素的个数）。
  - p6 难：证明 $n$ 阶循环群的两个子群 $H$、$K$ 满足 $H\subseteq K$ 当且仅当 $|H|$ 整除 $|K|$。
  - p7 思考 ★（现实）：周期蝉每 17 年出一次，天敌种群的周期是 2 到 9 年中的某一个，蝉和天敌同年出现的年份组成什么（$17\Z\cap p\Z$，子群的交）；为什么假说说素数周期有利，换成 12 年会怎样。
  - p8 思考 ★（现实、历史）：把八度分成 19 份而不是 12 份（历史上有人提议过），哪些步长能走遍所有音；为什么 12 份还是赢了（纯五度近似得好），用本节的定理说「能走遍」只是一半的考虑。
- 篇幅风险：低到中等（三条定理，无新概念）。不到 22 分钟也不并回去：`subgroups` 已经满了。

### 3.6 `symmetric-groups` 置换群

- 这一节要回答的问题（建议）：魔术师把 52 张牌完美地对半交错洗（外洗，最上和最下两张不动），洗 8 次牌序就完全复原了。为什么偏偏是 8？
- 讲解主线：
  1. 置换（`def-permutation`）：有限集合到自身的双射（链 `injective-surjective#def-bijective`，经 `composition-inverse` 在链上）；本节起名（plan.md:2911），说一句置换和排列是一件事的两种看法：排列是排成的那一队，置换是「谁换到谁的位置」这个映射。$n$ 元集合的置换有 $n!$ 个，用乘法原理当场一句（排列、乘法原理是中学基础词，不标概率论的 id，plan.md:2911）。
  2. 对称群 $S_n$（`def-symmetric-group`）：$\{1,\dots,n\}$ 的全部置换在复合下成群：封闭、结合、单位元、逆元分别引 `composition-inverse#thm-inverse-composite`、`#thm-composition-laws`、`functions#def-identity-map`、`composition-inverse#thm-inverse-bijective`。乘积 $\sigma\tau$ 指 $\sigma\circ\tau$，先做右边的 $\tau$，提醒有的书相反（接 `composition-inverse:27`）。两行记法。
  3. 轮换（`def-cycle`）：$(a_1\ a_2\ \dots\ a_k)$ 把 $a_1\to a_2\to\dots\to a_k\to a_1$，其余不动；$k$ 叫长度。不相交的轮换可交换（一句证）。定理：每个置换都能写成不相交的轮换的乘积，除了次序和长度为 1 的轮换，写法唯一。证明：从 $x$ 出发沿 $x\to\sigma(x)\to\sigma^2(x)\to\cdots$ 走，有限集合里必定重复，第一次重复的一定是 $x$（$\sigma$ 是单射）。
  4. 轮换型（`def-cycle-type`）：各个轮换的长度（连同长度 1 的），按从大到小写；`class-equation` 和群表示论 `young-diagrams` 要用。
  5. 定理：置换的阶是各个轮换长度的最小公倍数（链 `subgroups` 的阶的定理）。
  6. 定理（换标签）：$\sigma(a_1\ \dots\ a_k)\sigma^{-1}=(\sigma(a_1)\ \dots\ \sigma(a_k))$，不相交的乘积逐个换。证明逐点验证。读法：把轮换里的每个标号换成 $\sigma$ 送它去的标号。「共轭」这个词到 `normal-subgroups` 才起名，本节不起名、只用式子（线索要的式子，群表示论要用）。
- 例题：例 1 8 张牌的完美外洗：位置 $0$ 到 $7$，第 $i$ 张去第 $2i\bmod7$ 个位置（第 7 张不动），写成不相交的轮换，阶 $3$；再说 52 张时位置 $i\mapsto2i\bmod51$、$2^8=256\equiv1\pmod{51}$，所以 8 次复原（用 `modular-arithmetic` 的同余，在链上）。例 2 算两个置换的乘积 $\sigma\tau$ 和 $\tau\sigma$，再用换标签的定理算 $\sigma\tau\sigma^{-1}$（数自选）。
- 几何图像：SVG，8 张牌排成一排，外洗一次每张牌去哪里的箭头；下面画成轮换的箭头图：几个小圈，各自标 $(1\ 2\ 4)$、$(3\ 6\ 5)$ 这样的轮换（按例 1 实际算出的写），$0$ 和 $7$ 画成自己指向自己。
- 情境候选：完美洗牌（外洗、内洗；魔术师常用）；英国教堂的变换鸣钟（17 世纪起，按规则把几口钟的顺序一遍遍换，求敲遍所有次序）；交换礼物抽签（谁送谁连成几个圈）；魔方一步拧动使 4 个角块、4 个棱块各轮换一圈。
- 术语：进表 `permutation` 置换 permutation（英文和概率论的「排列」相同，id 不同）、`symmetric-group` 对称群 symmetric group（简介写明「$\{1,\dots,n\}$ 的全部置换在复合下组成的群 $S_n$」）、`cycle` 轮换 cycle（「$k$-轮换」同 id）、`cycle-type` 轮换型 cycle type。只加锚点：`def-two-line` 两行记法、`thm-cycle-decomposition`、`thm-permutation-order`、`thm-relabel`（换标签的式子）。
- 8 道题草案：
  - p1 简单：给出 $S_4$ 的 $\sigma$、$\tau$，填 $\sigma\tau$ 依次把 $1,2,3,4$ 送到哪里（tuple；次序读反了会填成 $\tau\sigma$ 的）。
  - p2 简单：$(1\ 2\ 3)(4\ 5)(6\ 7\ 8\ 9)$ 的阶（$12$）。
  - p3 中等 ★：10 张牌做完美外洗，几次复原（$6$）。
  - p4 中等：$S_5$ 里阶是 6 的元素有几个（$20$）。
  - p5 难：证明 $S_n$ 里长度为 $k$ 的轮换共有 $\frac{n!}{(n-k)!\,k}$ 个，并说明为什么要除以 $k$。
  - p6 难 ★：证明 $2n$ 张牌完美外洗的阶等于 $2$ 模 $2n-1$ 的阶（即使 $2^m\equiv1\pmod{2n-1}$ 的最小正整数 $m$）。
  - p7 思考 ★（历史）：变换鸣钟每次只许相邻两口钟换位，4 口钟能不能不重复地敲遍 $24$ 种次序再回到开头？试着排一排；为什么每一行都和上一行「差一个相邻对换」很自然（奇偶性的结论留给 `permutation-parity`，这里不问奇偶）。
  - p8 思考：如果约定 $\sigma\tau$ 先做 $\sigma$，换标签的式子、置换的阶、两行记法的乘法各要怎样改；哪些结论根本不受影响。（讲解只说了「有的书相反」，没说后果，不撞。）
- 常见误区候选：「$(1\ 2)(2\ 3)=(1\ 2\ 3)$」（按先做右边的算是 $(1\ 2\ 3)$ 还是 $(1\ 3\ 2)$，写稿时算准再用）；「置换的阶是各轮换长度的乘积」。
- 篇幅风险：偏高。退路：置换的阶那条定理的证明放进难题，讲解留结论（`permutation-parity` 不用它）；例 2 并进讲解的换标签那一段。换标签的式子不能挪走（线索）。

### 3.7 `permutation-parity` 置换的奇偶性（新节）

- 这一节要回答的问题（建议）：十五数码游戏（4×4 的格子里 15 块编了号的滑块、一个空格）里，只把 14 和 15 对调、别的都在原位，为什么无论怎样滑都摆不回去？
- 讲解主线：
  1. 对换（`def-transposition`）：长度为 2 的轮换。定理：每个置换都能写成对换的乘积，$(a_1\ \dots\ a_k)=(a_1\ a_k)(a_1\ a_{k-1})\cdots(a_1\ a_2)$（按先做右边的核对一遍），写法不唯一。
  2. 逆序（`def-inversion`，只加锚点）：$i<j$ 而 $\sigma(i)>\sigma(j)$ 的对。两行记法的下一行每交换相邻两个数，逆序的个数增减 1（几何图像的交叉线）。
  3. 定理（奇偶性与写法无关）：$\sigma$ 写成 $k$ 个对换的乘积时，$k$ 和逆序的个数同奇偶。证明：乘一个相邻对换逆序数变 $\pm1$；任一对换 $(i\ j)$ 是 $2(j-i)-1$ 个相邻对换的乘积；从单位元起归纳。读法：「奇」「偶」是置换自己的性质。
  4. 偶置换、奇置换（`def-parity`），符号 $\sgn\sigma=\pm1$（`def-sign`）。定理：$\sgn(\sigma\tau)=\sgn\sigma\cdot\sgn\tau$，即 $\sgn:S_n\to\{1,-1\}$ 是群同态（链 `homomorphisms`）；长度为 $k$ 的轮换符号是 $(-1)^{k-1}$，所以看轮换型就知道奇偶。
  5. 交错群 $A_n$（`def-alternating-group`）：偶置换全体，是 $\sgn$ 的核，所以是子群；$n\ge2$ 时 $|A_n|=\frac{n!}2$（$\sigma\mapsto\sigma(1\ 2)$ 把偶置换一一对应到奇置换）。
  6. 旁白：线性代数 [行列式：有向面积与体积](lesson:math.linear-algebra.determinant) 证明思路里「交换一次变一次号」「可以证明（这里不证）」要的正是这条定理（`determinant:49`）；行列式是基础词，不标。
- 例题：例 1 十五数码：把空格看成第 16 块，每滑一步是一个对换，空格在棋盘格上换一次颜色；14、15 对调而空格回到原位要偶数步，可那是奇置换，矛盾。例 2 用轮换型判断几个置换的奇偶（数自选）。
- 几何图像：SVG，左图两行 $1,\dots,6$，把上一行的 $i$ 连到下一行的 $\sigma(i)$，交叉点用圆点标出，交叉数就是逆序数；右图十五数码的两个局面（标准局面和 14、15 对调），空格用浅色。
- 情境候选：十五数码（1879—1880 年在美国风靡；约翰逊和斯托里 1879 年在《美国数学杂志》上证明有一半局面摆不出来）；魔方不能只对调两个棱块；排队时相邻两人换位（冒泡排序的交换次数就是逆序数）；变换鸣钟每行和上一行差一个相邻对换，行的奇偶交替。
- 术语：进表 `transposition` 对换 transposition、`even-permutation` 偶置换 even permutation、`odd-permutation` 奇置换 odd permutation（两个 id 同一个锚点 `def-parity`）、`sign` 符号 sign（全称写「置换的符号」；记 $\sgn$，新宏见 4.3）、`alternating-group` 交错群 alternating group。只加锚点：`def-inversion` 逆序。「符号」和光学「符号规则」、日常的「符号」要按意思标，进扫补标的排除表（4.4）。
- 8 道题草案：
  - p1 简单：哪些是偶置换（选择题，用轮换写出的几个置换）。
  - p2 简单 ★：队伍 $5,3,1,4,2$ 每次只许相邻两人换位，排成 $1,2,3,4,5$ 至少换几次（逆序数）。
  - p3 中等：$S_6$ 里阶是 2 的偶置换有几个（$45$）。
  - p4 中等 ★：给出三个十五数码局面，哪些能从标准局面滑出来（选择题）。
  - p5 难 ★：魔方的每一次拧动使角块、棱块各做一个 4-轮换；证明不论怎样拧，都不能只对调两个棱块而别的块都回到原位（不管朝向）。
  - p6 难：证明 $n\ge3$ 时 $A_n$ 的每个元素都是 3-轮换的乘积。
  - p7 思考 ★（历史）：约翰逊和斯托里 1879 年证明了一半局面摆不出来，斯托里还证明了另一半都摆得出来；要证「摆得出来」该怎么做，为什么这一半比那一半难。
  - p8 思考（和别的领域的联系）：行列式的展开式里每一项配的正负号，要是同一个排列既能用奇数次交换、又能用偶数次交换排好，会出什么毛病；`determinant:49` 里「这里不证」的是哪一步。
- 常见误区候选：「长度为 $k$ 的轮换，$k$ 是奇数就是奇置换」（符号是 $(-1)^{k-1}$）；「对换的个数是确定的」（只有奇偶确定）。
- 篇幅风险：中等。退路：例 2 挪进题目；$|A_n|=\frac{n!}2$ 的证明压成一句。

### 3.8 `cosets-lagrange` 陪集与拉格朗日定理

- 这一节要回答的问题（建议）：1640 年费马在信里说，$p$ 是素数、$a$ 不是 $p$ 的倍数时，$a^{p-1}-1$ 一定被 $p$ 整除。为什么 $2^{12}$ 除以 $13$ 一定余 $1$，不用真去算？一个 15 个元素的群，能不能有 4 个元素的子群？
- 讲解主线：
  1. 例子先行：$3\Z$ 在 $\Z$ 里平移出 3 份，正是模 3 的剩余类；$D_3$ 的旋转子群把 6 个对称分成「旋转」「翻折」两份。
  2. 左陪集 $gH$（`def-coset`，加法写 $a+H$）。定理：$a\sim b\iff a^{-1}b\in H$ 是等价关系，$a$ 所在的等价类就是 $aH$，所以左陪集组成 $G$ 的划分（链 `equivalence-relations#thm-partition`）；$h\mapsto gh$ 把 $H$ 一一对应到 $gH$（一一对应是中学基础词），所以每个陪集都有 $|H|$ 个元素。右陪集 $Hg$ 一句加锚点 `def-right-coset`，$D_3$ 里 $\{e,s\}$ 的左右陪集不同（`normal-subgroups` 要用）。
  3. 指数 $[G:H]$（`def-index`）：左陪集的个数。拉格朗日定理（`thm-lagrange`）：$G$ 有限时 $|G|=[G:H]\cdot|H|$。
  4. 推论：$\ord(g)$ 整除 $|G|$（因为 $|\langle g\rangle|=\ord(g)$，链 `subgroups`）；$g^{|G|}=e$；素数阶的群是循环群。反过来不成立：$|G|$ 的因数不一定有那么大的子群，例子 $A_4$ 不在链上，只当旁白一句、链 `permutation-parity`，不展开。
  5. 模 $n$ 的单位群 $\Z_n^\times$（`def-unit-group`）：$\Z_n$ 里有乘法逆元的类在乘法下成群，有 $\varphi(n)$ 个元素（链 `modular-arithmetic#def-euler-phi`）。欧拉定理（`thm-euler`）：$\gcd(a,n)=1$ 时 $a^{\varphi(n)}\equiv1\pmod n$，证明就是把上面的推论用在 $\Z_n^\times$ 上。费马小定理（`thm-fermat`）是 $n=p$ 的情形。
- 例题：例 1 写出 $D_3$ 里 $H=\{e,s\}$ 的全部左陪集和右陪集，比较两种划分（为什么不一样，留给 `normal-subgroups`）。例 2 今天星期日，$2^{100}$ 天后星期几（$2^3\equiv1\pmod7$，用元素的阶整除 6 说明为什么一定有这样的规律）——数和 `modular-arithmetic` 第 1 题不同。
- 几何图像：SVG，两幅：左图 $\Z_{12}$ 的 12 个点，按 $\langle[4]\rangle$ 的 4 个陪集涂 4 种深浅（每份 3 个点，正好是三角形）；右图 $D_3$ 的 6 个元素排成两行，$\{e,s\}$ 的左陪集用实线圈、右陪集用另一种线圈，可见圈法不同（「同一种画法只表示一个意思」，plan.md:232）。
- 情境候选：费马 1640 年给弗雷尼克勒的信；欧拉 18 世纪给出证明并推广；RSA（1977 年）解密靠欧拉定理；素性测试：$561=3\cdot11\cdot17$ 是最小的卡迈克尔数，能骗过费马测试；欧拉 1732 年分解 $2^{32}+1=641\times6700417$；拉格朗日 1770 年前后研究方程的根的置换时得到这条定理的雏形（现在的说法是后人整理的，写稿时措辞要稳）。
- 术语：进表 `coset` 陪集 coset（左陪集、右陪集同 id，简介写左陪集 $gH$、一句右陪集）、`index` 指数 index（「指数」只指子群的指数）、`lagrange-theorem` 拉格朗日定理 Lagrange's theorem（简介带「有限群」；和单变量微积分的「拉格朗日中值定理」是两回事，误区里提一句）、`unit-group` 模$n$的单位群 group of units modulo $n$（记 $\Z_n^\times$）、`euler-theorem` 欧拉定理 Euler's theorem（简介带「$\gcd(a,n)=1$」）、`fermat-little-theorem` 费马小定理 Fermat's little theorem（简介带「$p$ 是素数、$p\nmid a$」）。
- 8 道题草案：
  - p1 简单：24 个元素的群里，8 个元素的子群有几个左陪集（$3$）。
  - p2 简单：20 阶群可能有哪些阶的子群（选择题：3、4、5、6、10 里选）。
  - p3 中等 ★：$3^{2026}$ 除以 $13$ 的余数（$3$；情境：今年的年份）。
  - p4 中等 ★：玩具版 RSA 取 $n=55$，$\varphi(n)$ 是多少（$40$）。
  - p5 难：$H$、$K$ 是有限群的子群，$\gcd(|H|,|K|)=1$，证明 $H\cap K=\{e\}$。
  - p6 难 ★：证明 $\gcd(a,561)=1$ 时 $a^{560}\equiv1\pmod{561}$，所以费马测试会把合数 561 当成素数（分别模 3、11、17 用费马小定理，再用互素的数都整除时乘积也整除，链 `divisibility`）。
  - p7 思考 ★（现实）：玩具 RSA：$n=33$、公钥 $e=3$，求私钥 $d$；用欧拉定理说明解密为什么还原出原文；原文和 $n$ 不互素时还对不对（要多想一步）。
  - p8 思考 ★（历史）：费马猜 $2^{2^k}+1$ 都是素数，欧拉 1732 年找到 $2^{32}+1$ 的因数 641。用本节的定理说明 $2^{32}+1$ 的素因数 $p$ 一定满足 $64\mid p-1$，所以只要试 $129,193,257,\dots,641$ 这样的数。
- 常见误区候选：「$|G|$ 的每个因数 $d$ 都有 $d$ 阶子群」（拉格朗日定理的逆命题不成立）；「左陪集就是右陪集」；「拉格朗日定理就是拉格朗日中值定理」。
- 篇幅风险：高（陪集、指数、定理、三条推论、单位群、欧拉定理）。退路：「素数阶的群是循环群」的证明放进题目，讲解留结论（`homomorphisms` 的分类用得着，结论在讲解里）；费马小定理只写成欧拉定理的一句推论；例 2 删。欧拉定理不能挪走（线索）。

### 3.9 `homomorphisms` 群同态与同构

- 这一节要回答的问题（建议）：计算尺上没有乘法，只是两把刻了对数刻度的尺子滑一滑、把长度加起来，读出来的却是乘积。为什么「加」能代替「乘」？两个都有 4 个元素的群，什么时候算「一样」？
- 讲解主线：
  1. 例子先行：$\log:(\R_{>0},\times)\to(\R,+)$，$\log(xy)=\log x+\log y$；$n\mapsto(-1)^n$ 把 $(\Z,+)$ 送到 $(\{1,-1\},\times)$；$\Z\to\Z_n$，$a\mapsto[a]$。
  2. 群同态（`def-homomorphism`）：$\varphi(ab)=\varphi(a)\varphi(b)$，两边的运算各用各的。定理：$\varphi(e)=e$，$\varphi(a^{-1})=\varphi(a)^{-1}$，$\varphi(g^k)=\varphi(g)^k$。
  3. 核（`def-kernel`，$\ker\varphi$）与像（像集 $\im\varphi=\varphi(G)$，逻辑与集合在链上，不另起名、不标链外标记）。定理：核、像都是子群；$\varphi$ 是单射当且仅当 $\ker\varphi=\{e\}$。回指 `injective-surjective` 第 8 题（那里预告了「以后群同态与同构一节还会这样判断单射」），不再当题目。
  4. 同构（`def-isomorphism`，$G\cong H$）：双射的同态。定理：同构的逆映射也是同构，同态的复合是同态（这就是改挂 `composition-inverse` 的原因：`#def-inverse`、`#thm-inverse-bijective`、`#def-composite`）。所以「同构」可以当「一样」用：自反、对称、传递。
  5. 同构保持的东西：元素的阶、是不是阿贝尔群、各阶元素的个数。
  6. 定理（循环群的分类）：无限循环群同构于 $\Z$，$n$ 阶循环群同构于 $\Z_n$；证明用 $[k]\mapsto g^k$，良定义靠「$g^k=e$ 当且仅当 $n\mid k$」（链 `subgroups`，「良定义」照 `modular-arithmetic` 标本领域的 id）。素数阶的群因此都同构于 $\Z_p$（`cosets-lagrange` 不在链上，这句只当旁白）。
- 例题：例 1 正方形的 4 个旋转和长方形的 4 个对称（水分子的 4 个对称操作也是这样）都是 4 个元素，前者有 4 阶元素，后者每个非单位元的阶都是 2，所以不同构。例 2 求 $\Z_{12}\to\Z_4$、$[a]\mapsto[a]$ 的核与像，先验证它良定义（数自选，别和第 2 题撞）。
- 几何图像：SVG，计算尺：上下两把对数刻度尺，上尺的 1 对准下尺的 2，上尺的 3 对着下尺的 6；标出「长度 $\log2+\log3=\log6$」。
- 情境候选：纳皮尔 1614 年发表对数，天文学家用对数表把乘除变成加减；计算尺；水分子的对称和长方形的对称同构，和正方形的旋转不同构；24 小时制换成 12 小时制、三班倒的轮班（$\Z_{24}\to\Z_8$）。
- 术语：进表 `homomorphism` 群同态 group homomorphism（简称同态）、`kernel` 核 kernel（按意思选 id，和线性代数的 `math.linear-algebra.kernel` 分开）、`isomorphism` 同构 isomorphism（「同构的」「$G\cong H$」同 id；和 `math.linear-algebra.isomorphism` 分开）。只加锚点：`thm-hom-basic`、`thm-kernel-injective`、`thm-iso-inverse`、`thm-cyclic-classification`；自同构 automorphism 不起名（以后伽罗瓦群那一串要用时再说）。
- 8 道题草案：
  - p1 简单：哪些是同态（$(\R,+)$ 上 $x\mapsto2x$、$x\mapsto x+1$；$(\R\setminus\{0\},\times)$ 上 $x\mapsto x^2$；$(\C\setminus\{0\},\times)\to(\R_{>0},\times)$ 的 $z\mapsto|z|$；$(\Z,+)\to(\Z,+)$ 的 $n\mapsto n^2$）。
  - p2 简单 ★：一天 24 小时三班倒，每 8 小时一班，$\Z_{24}\to\Z_8$、$[a]\mapsto[a]$ 的核有几个元素（$3$）。
  - p3 中等：$\Z_{12}$ 到 $\Z_{18}$ 的同态有几个（$6$）。
  - p4 中等 ★：哪几对同构（正方形的旋转和长方形的对称；$\Z_6$ 和 $D_3$；$(\R,+)$ 和 $(\R_{>0},\times)$；$\Z$ 和 $2\Z$；$(\Q,+)$ 和 $(\Q_{>0},\times)$），别照搬例 1。
  - p5 难：证明 $G$ 是阿贝尔群当且仅当 $g\mapsto g^{-1}$ 是同态，当且仅当 $g\mapsto g^2$ 是同态。
  - p6 难：证明 $(\R,+)\cong(\R_{>0},\times)$，而 $(\Q,+)$ 和 $(\Q_{>0},\times)$ 不同构（$2$ 在后者里没有「一半」）。
  - p7 思考 ★（历史）：纳皮尔的对数让「乘」变成「加」；为什么没有从 $(\R\setminus\{0\},\times)$ 到 $(\R,+)$ 的同构（$-1$ 的阶是 2），对数表、计算尺怎样处理负数。
  - p8 思考 ★（现实）：化学家给分子的对称分类时，4 个对称操作的点群有两种（4 重旋转轴的一种，水分子那样的一种）；为什么 4 个元素的群在同构的意义下恰好只有两种。
- 常见误区候选：「同态把单位元送到单位元，所以只要验证 $\varphi(e)=e$ 就够」；「两个群元素个数相同就同构」。
- 篇幅风险：高。退路：例 2 挪进题目；「同构保持的东西」压成一句、细节放第 4 题的解答；循环群的分类不能挪（`isomorphism-theorems`、群表示论要用）。

### 3.10 `normal-subgroups` 正规子群与商群

- 这一节要回答的问题（建议）：单双号限行只看车牌尾号的奇偶，「单号加单号是双号」这种把两类数相加的算法行得通；可把正三角形的 6 个对称按某种方式分成三组，组和组就「乘」不出确定的结果。差别在哪里？
- 讲解主线：
  1. 共轭（`def-conjugate`）：$gxg^{-1}$。情境：魔方玩家的「setup」：先做 $A$ 把要动的块搬到公式管得着的地方，做公式 $B$，再撤回 $A$，$ABA^{-1}$ 就是把 $B$ 搬了个地方；回指 `symmetric-groups` 换标签的式子，那里算的正是共轭。子群的共轭 $gHg^{-1}$。
  2. 正规子群（`def-normal-subgroup`，$N\normal G$，宏已有）：对所有 $g$，$gNg^{-1}=N$。定理：等价于每个左陪集都是右陪集（$gN=Ng$）；判别时只要 $gNg^{-1}\subseteq N$。例子：阿贝尔群的子群都正规；同态的核都正规；$D_n$ 的旋转子群正规（指数 2，证明见第 5 题）；反例 $D_3$ 的 $\{e,s\}$（`cosets-lagrange` 例 1 的两种划分）。
  3. 商群（`def-quotient-group`，$G/N$）：定理：$N$ 正规时，$(aN)(bN)=abN$ 是良定义的（标 `math.abstract-algebra.well-defined`），$G/N$ 在这个运算下成群，$|G/N|=[G:N]$。证明良定义；结合律、单位元 $N$、逆元 $a^{-1}N$ 由 $G$ 的带过来。不正规时良定义会坏，用 $D_3$ 的 $\{e,s\}$ 当边界情况。
  4. 自然同态（`def-natural-homomorphism`）：$q:G\to G/N$，$a\mapsto aN$，核是 $N$；所以正规子群恰好是同态的核。字母用 $q$（拓扑把 $q$ 留给自然映射，plan.md:2911，两边一致）。
  5. $\Z/n\Z$ 的陪集 $a+n\Z$ 正是剩余类，$\Z/n\Z$ 就是 $\Z_n$（一句，和记号约定对上）。
- 例题：例 1 $D_4$ 关于旋转子群 $\langle r\rangle$ 的商群：2 个元素，「旋转」「翻折」两类相乘的表（旋转乘翻折是翻折……）。例 2 硬把 $D_3$ 按 $\{e,s\}$ 的左陪集相乘：同一对陪集换代表元，乘出不同的陪集。
- 几何图像：SVG，$D_3$ 的 $6\times6$ 群表画两次：左边行列按旋转子群的两个陪集排，表分成 $2\times2$ 块，每块里只出现同一个陪集的元素，块涂成两种深浅；右边行列按 $\{e,s\}$ 的左陪集排，$3\times3$ 块里的元素颜色混杂。图注说明左图「块对块」的乘法就是商群的乘法。
- 情境候选：北京 2008 年奥运会期间的单双号限行（$\Z/2\Z$）；北京的尾号限行把尾号 1 和 6、2 和 7……配成一组（$\Z_{10}$ 关于 $\{[0],[5]\}$ 的商群，写稿时核配法）；24 小时制和 12 小时制（$\Z_{24}/\langle[12]\rangle$）；魔方的 setup（共轭）；魔方「只看块的位置、不看朝向」是一个同态，朝向的变化是它的核（只当思考题的情境）。
- 术语：进表 `conjugate` 共轭 conjugate（元素和子群同 id；和复分析「共轭复数」、变分法「共轭点」分开，按意思选 id）、`normal-subgroup` 正规子群 normal subgroup、`quotient-group` 商群 quotient group、`natural-homomorphism` 自然同态 natural homomorphism。只加锚点：`thm-normal-criterion`、`thm-quotient-group`。
- 8 道题草案：
  - p1 简单 ★：正方形地砖的 8 个对称里，哪些子群正规（选择题：$\langle r\rangle$、$\{e,r^2\}$、$\{e,s\}$、$\{e,r^2,s,r^2s\}$ 等）。
  - p2 简单：$|D_6/\langle r^2\rangle|$（$4$；$\langle r^2\rangle$ 正规写进题干或让读者用指数 2 之外的理由判断，写稿时定）。
  - p3 中等 ★：24 小时制看成 $\Z_{24}$，商掉 $\langle[12]\rangle$ 得到 12 小时制；$[7]+\langle[12]\rangle$ 在商群里的阶（$12$）。
  - p4 中等 ★：魔方公式 $B$ 只对调两个角块，$ABA^{-1}$ 对调的是哪两个（选择题，用 $A$ 送块的方式描述，不用画魔方）。
  - p5 难：证明指数为 2 的子群都正规，由此 $D_n$ 的旋转子群正规。
  - p6 难：$N$ 正规、$H$ 是子群，证明 $NH=\{nh\}$ 是子群，$N\cap H$ 是 $H$ 的正规子群。
  - p7 思考 ★（现实）：尾号限行把 1 和 6、2 和 7、3 和 8、4 和 9、5 和 0 配成一组：哪些配法能让「组加组」良定义（只能是商掉一个子群），配成 1 和 2、3 和 4……为什么不行。
  - p8 思考：$G/N$ 是阿贝尔群而 $G$ 不是的例子；要让 $G/N$ 交换，$N$ 至少得包含哪些元素（$aba^{-1}b^{-1}$），这和「把不交换的部分抹掉」的直观怎样对上。
- 常见误区候选：「正规就是每个元素和 $N$ 里的每个元素交换」（只要整体 $gN=Ng$）；「$aN=bN$ 推出 $a=b$」。
- 篇幅风险：高。退路：指数 2 的例子只一句、证明在第 5 题；例 2 并进商群定理后的边界情况；「正规子群恰好是同态的核」压成一句。

### 3.11 `isomorphism-theorems` 同态基本定理

- 这一节要回答的问题（建议）：钢琴上的 C4（约 261.6 Hz）和 C5（约 523.3 Hz）差一个八度，听起来却是「同一个音」。把频率按「差 2 的整数次幂就算一样」粘起来，得到的是什么样的东西？时钟的指针把实数轴上的时间卷成了什么？
- 讲解主线：
  1. 例子先行：$t\mapsto e^{2\pi it}$ 把 $(\R,+)$ 送到单位圆上（链 `complex-numbers#def-exponential-form`、`#thm-multiplication`），核是 $\Z$；`equivalence-relations` 第 7 题（3）已经说过每个类里恰有一个 $[0,1)$ 中的数，回指。
  2. 同态基本定理（`thm-first-isomorphism`）：$\varphi:G\to H$ 是同态，则 $G/\ker\varphi\cong\im\varphi$，同构是 $a\ker\varphi\mapsto\varphi(a)$。证明四步：良定义、同态、单射、满到像集。
  3. 圆周群（`def-circle-group`）：$S^1=\{z\in\C:|z|=1\}$ 在复数乘法下成群（线索：第一次写出集合；拓扑的 $S^1$ 写在 $\R^2$ 里，`continuous-maps:67`、`connectedness:116`，一句说明 $z=x+iy$ 时是同一个圆）。推论：$\R/\Z\cong S^1$。
  4. 更多例子：$\Z_n\cong\{e^{2\pi ik/n}\}$（$n$ 次单位根，链外，按规矩 C 标 `math.complex-analysis.root-of-unity` 当旁白；推理只用 $e^{i\theta}$ 的乘法）；$\C\setminus\{0\}$ 商掉 $S^1$ 同构于 $(\R_{>0},\times)$；音高：$(\R_{>0},\times)$ 商掉 $\{2^k\}$ 同构于 $S^1$（例题）。
  5. 旁白：拓扑里把 $[0,1]$ 的两端粘起来得到和圆周同胚的空间（按规矩 C 标 `math.topology.homeomorphism`），群这边粘的是运算；同构写 $\cong$，同胚不用这个记号（拓扑的约定）。
- 例题：例 1 证明 $\R/\Z\cong S^1$（goal）。例 2 音级：$f\mapsto e^{2\pi i\log_2f}$ 是 $(\R_{>0},\times)\to S^1$ 的同态，核是 $\{2^k:k\in\Z\}$，所以「八度当一样」以后的音高就是一个圆周；顺带说十二平均律的 12 个音是 $S^1$ 里的 12 阶子群。
- 几何图像：function-plot（照 `complex-roots` 的写法画单位圆，`sqrt(max(0, 1-x^2)) + 0*sqrt(1.01-abs(x))`），一个滑块 $t$（$-2$ 到 $2$），圆点 $(\cos2\pi t,\sin2\pi t)$；配一张 SVG：实数轴绕成螺旋压到圆上，$0,1,2$ 落在同一点、$\frac14,\frac54$ 落在同一点。滑块别停在题目要算的值上。
- 情境候选：钟表指针；经度（$0^\circ$ 到 $360^\circ$ 首尾相接）、日界线；交流电的相位；音高和八度；24 小时制到 12 小时制（$\Z_{24}/\{[0],[12]\}\cong\Z_{12}$）；毕达哥拉斯音差：12 个纯五度不等于 7 个八度。
- 术语：进表 `first-isomorphism-theorem` 同态基本定理 fundamental homomorphism theorem（别名第一同构定理，first isomorphism theorem）、`circle-group` 圆周群 circle group（$S^1$；群表示论 `matrix-lie-groups` 以后会用）。只加锚点：例 1 的结论 $\R/\Z\cong S^1$ 写成讲解里带锚点的一段 `thm-r-mod-z`（群表示论、拓扑 `circle-fundamental-group` 可能引）。
- 8 道题草案：
  - p1 简单：哪些商群同构于哪个（选择题：$\Z_{24}/\langle[8]\rangle$、$\Z/6\Z$、$\R/2\pi\Z$ 等）。
  - p2 简单：$\Z_{36}\to\Z_{36}$、$[a]\mapsto[8a]$ 的像有几个元素（$9$）。
  - p3 中等 ★：时针在 $\R/\Z$（一圈记作 1）里，$\frac38$ 圈的阶（$8$）。
  - p4 中等 ★：哪些频率和 440 Hz 是同一个音级（选择题：220、880、660、1760、330 Hz）。
  - p5 难：证明 $(\C\setminus\{0\})/S^1\cong(\R_{>0},\times)$，$(\C\setminus\{0\})/\R_{>0}\cong S^1$。
  - p6 难：证明从 $\Z_m$ 到 $\Z_n$ 的满同态存在当且仅当 $n\mid m$。
  - p7 思考 ★（现实）：一天里的时刻住在 $\R/24\Z$ 里，日期却不是一个圆；经度首尾相接，日期为什么非得在某处「剪一刀」（日界线），这一刀为什么剪不掉。
  - p8 思考 ★（历史）：毕达哥拉斯学派用纯五度（频率比 $\frac32$）定音：为什么 12 个纯五度回不到起点（$\left(\frac32\right)^{12}\ne2^7$，差的就是毕达哥拉斯音差）；在音级的圆周群里，纯五度生成的子群是有限的还是无限的。
- 常见误区候选：「$G/\ker\varphi$ 同构于 $H$」（同构于像集，$\varphi$ 不满时不是 $H$）；「$\R/\Z$ 就是 $[0,1)$」（$[0,1)$ 只是一组代表元，加法要绕回去）。
- 篇幅风险：中等。退路：例 2 挪进第 4 题之外的思考题或删；$\C\setminus\{0\}$ 的例子只留在第 5 题。

### 3.12 `group-actions` 群作用、轨道与稳定子

- 这一节要回答的问题（建议）：一颗骰子放在桌上，朝上的一面有 6 种可能，朝上的面定了还能转 4 个方向，所以有 24 种摆法。为什么能这样「乘」？足球（12 块五边形、20 块六边形）有多少种转法能和原来重合？
- 讲解主线：
  1. 例子先行：立方体的旋转把 6 个面换来换去；$D_n$ 把正 $n$ 边形的顶点换来换去；$S_n$ 换 $\{1,\dots,n\}$。
  2. 群作用（`def-group-action`）：$G\times X\to X$，$(g,x)\mapsto g\cdot x$，$e\cdot x=x$，$g\cdot(h\cdot x)=(gh)\cdot x$。为什么要两条；边界情况：平凡作用；$G$ 用左乘作用在自己上。
  3. 轨道 $G\cdot x$（`def-orbit`）：$x\sim y\iff$ 有 $g$ 使 $y=g\cdot x$ 是等价关系，轨道是等价类，所以轨道组成 $X$ 的划分。稳定子 $G_x$（`def-stabilizer`）是子群。
  4. 轨道-稳定子定理（`thm-orbit-stabilizer`）：$|G\cdot x|=[G:G_x]$，$G$ 有限时 $|G|=|G\cdot x|\cdot|G_x|$。证明：$gG_x\mapsto g\cdot x$ 良定义、单射、满射（陪集链 `cosets-lagrange`）。
  5. 计数：立方体的旋转 $6\times4=24$，用顶点（$8\times3$）、棱（$12\times2$）再数一遍对得上；足球 $12\times5=60$。旁白：作用等于一个保持乘法的映射 $G\to S_X$（同态不在链上，不用这个词）；「$g$ 的不动点」只当旁白，照线索标 `math.topology.fixed-point`。
- 例题：例 1 立方体（骰子）的旋转有 24 种，三种数法对一遍。例 2 MISSISSIPPI 的 11 个字母有多少种不同的排法：$S_{11}$ 作用在字母的排法上，稳定子是同字母之间的置换，$\frac{11!}{4!\,4!\,2!}=34650$（排列、阶乘是中学基础词）。
- 几何图像：SVG，立方体的透视图，画三条旋转轴：过对面中心（转 90°）、过对顶点（转 120°）、过对棱中点（转 180°），每条轴旁标阶；再画一个面的轨道（6 个面涂同一色系）。
- 情境候选：骰子；足球（截角二十面体）；二十面体骰子（D20）；甲烷分子的 12 个旋转；化学：二氯甲烷 $\mathrm{CH_2Cl_2}$ 只有一种（四面体结构下两个氯的位置只有一条轨道），平面结构则会有两种；范特霍夫 1874 年提出碳的四面体结构（异构体个数在当时的论证里起的作用写稿时核，拿不准就不说）。
- 术语：进表 `group-action` 群作用 group action、`orbit` 轨道 orbit（和分析力学「相轨道」分开）、`stabilizer` 稳定子 stabilizer、`orbit-stabilizer-theorem` 轨道-稳定子定理 orbit-stabilizer theorem（简介带「$G$ 有限」）。只加锚点：`def-left-multiplication-action`（左乘作用，`class-equation` 和群表示论 `regular-representation` 可能用）。
- 8 道题草案：
  - p1 简单 ★：甲烷分子（正四面体）有几种旋转能和原来重合（$12$）。
  - p2 简单 ★：二十面体骰子（20 个面），固定一个面的旋转有几种（$3$）。
  - p3 中等 ★：STATISTICS 的 10 个字母有多少种不同的排法（$50400$）。
  - p4 中等 ★：在骰子的 6 个面上写 1 到 6，转一转能重合的算同一种，一共有几种本质不同的骰子（$30$）。
  - p5 难：证明 Cayley 定理的内容：$G$ 用左乘作用在自己上，$g\mapsto(x\mapsto gx)$ 是 $G$ 到 $S_G$ 的保持乘法的单射（不用「同态」一词，或者题目文字链 `homomorphisms`）。
  - p6 难 ★：足球的旋转：用五边形、六边形、棱三种轨道各数一遍 60，并由此算出六边形有 20 块。
  - p7 思考 ★（现实）：正规骰子相对两面之和是 7，满足这条的骰子在旋转意义下只有两种，互为镜像；为什么旋转变不过去，镜子却行（问题里不说哪一种是哪国的习惯，见第 8 节）。
  - p8 思考 ★（历史）：二氯甲烷只有一种，用轨道说明它和碳的四面体结构对得上、和「平面正方形」结构对不上；这类数异构体的论证在 19 世纪确定分子形状时有用（史实拿不准就只说道理）。
- 常见误区候选：「轨道的大小就是 $|G|$」；「稳定子是 $X$ 的子集」。
- 篇幅风险：中等偏高。退路：例 2 挪进题目（第 3 题已换成别的词，例 2 一挪就要换第 3 题）；三种数法压成一句。

### 3.13 `class-equation` 共轭类与类方程

- 这一节要回答的问题（建议）：化学家把氨分子的 6 个对称操作分成三类写在表头：恒等、两个转动、三个反射。转 $120^\circ$ 和转 $240^\circ$ 明明方向相反，为什么算「同一类」？
- 讲解主线：
  1. 共轭作用 $g\cdot x=gxg^{-1}$（`normal-subgroups` 起名的「共轭」，在链上）；共轭类 $\operatorname{Cl}(x)$（`def-conjugacy-class`）是它的轨道；中心化子 $C_G(x)$（`def-centralizer`）是稳定子，所以 $|\operatorname{Cl}(x)|=[G:C_G(x)]$（链 `group-actions#thm-orbit-stabilizer`）。
  2. 中心 $Z(G)$（`def-center`）：和每个元素都交换的元素，正好是自己单独成一类的元素；它是正规子群（一句证）。`composition-inverse` 第 7 题（2）已经得出元素不少于三个时和每个双射都交换的映射只有恒等映射，回指，$Z(S_n)$ 不再当题目。
  3. 类方程（`thm-class-equation`）：$|G|=|Z(G)|+\sum[G:C_G(x_i)]$，$x_i$ 取不在中心里的每个共轭类的一个代表。
  4. $p$ 群（`def-p-group`）与定理（`thm-p-group-center`）：$|G|=p^k$（$k\ge1$）时中心不平凡（goal）。证明：右边每个指数都是 $p$ 的倍数。
  5. $S_n$ 的共轭类（`thm-sn-conjugacy`，线索要写的）：两个置换共轭当且仅当轮换型相同。证明「⇒」用 `symmetric-groups` 换标签的式子（`#thm-relabel`），「⇐」把轮换型相同的两个置换上下对齐写出 $\sigma$。$S_3$：$1+3+2$。
- 例题：例 1 $D_4$（正方形）的共轭类和类方程 $8=1+1+2+2+2$，中心 $\{e,r^2\}$。例 2 $S_4$ 按轮换型分成 5 类，$1+6+3+8+6=24$。阶是 $p^2$ 的群是阿贝尔群放第 5 题（退路先用上，讲解里一句预告、不写结论以外的理由）。
- 几何图像：SVG，正方形的 8 个对称排成一行，按 5 个共轭类分组框出（中心两个单独成框，两条对角线翻折一框，两条中线翻折一框，两个 $90^\circ$ 转动一框），每框标大小；下面一行写出类方程。
- 情境候选：化学的特征标表把对称操作按类列（$C_{3v}$ 的 $E$、$2C_3$、$3\sigma_v$，只当情境；以后群表示论 `characters` 讲为什么按类）；绕不同的轴转同样的角是「同一种」转动（共轭）；海星的五重对称（$D_5$）；魔方同一个公式在不同位置用（共轭）。
- 术语：进表 `conjugacy-class` 共轭类 conjugacy class、`centralizer` 中心化子 centralizer、`center` 中心 center of a group（全称写「群的中心」；和常微分方程的平衡点「中心」`math.ode.center` 按意思分开）、`class-equation` 类方程 class equation、`p-group` $p$群 $p$-group。只加锚点：`thm-p-group-center`、`thm-sn-conjugacy`。
- 8 道题草案：
  - p1 简单：$S_5$ 有几个共轭类（$7$）。
  - p2 简单 ★：雪花的对称组成的 $D_6$，中心有几个元素（$2$）。
  - p3 中等：$S_6$ 里 $(1\ 2\ 3)(4\ 5)$ 的共轭类有几个元素（$120$）。
  - p4 中等 ★：海星的对称（$D_5$）分成几个共轭类（$4$）。
  - p5 难：证明 $p^2$ 阶群是阿贝尔群（中心不平凡；$G/Z(G)$ 是循环群时 $G$ 交换）。
  - p6 难：证明 $S_n$ 里 $n$-轮换 $\sigma$ 的中心化子就是 $\langle\sigma\rangle$（由共轭类的大小 $(n-1)!$）。
  - p7 思考 ★（现实）：化学家为什么把氨分子的两个转动算一类、三个反射算一类；如果只有转动、没有反射（只保留 $\{e,r,r^2\}$），两个转动还算不算一类。
  - p8 思考 ★（现实）：绕 $x$ 轴转 $90^\circ$ 和绕 $z$ 轴转 $90^\circ$ 在立方体的旋转群里共轭吗？找出把一个变成另一个的旋转；转 $90^\circ$ 和转 $270^\circ$ 呢（立方体的旋转群在链上，`group-actions` 例 1）。
- 常见误区候选：「共轭类都一样大」；「$p$ 群一定是阿贝尔群」（$D_4$ 是 $2^3$ 阶的反例）。
- 篇幅风险：高（三个概念、两条定理、$S_n$ 的分类）。退路：$p^2$ 阶群那条已放第 5 题；例 2 并进 $S_n$ 定理后的一段；还超，$S_3$ 的例子删掉。$S_n$ 那条定理不能挪（线索、群表示论要用）。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义（小节 id 和锚点）

| 用在 | 引的 | 锚点 |
| --- | --- | --- |
| `divisibility` | 强归纳法、良序原理、素数之积 | `math.logic-sets.induction#thm-strong-induction`、`#def-well-ordering`、`#thm-prime-product` |
| `divisibility`、`subgroups`、`cyclic-groups` | 余数的唯一性（带余除法的存在是中学学过的，`direct-proof:89`） | `math.logic-sets.direct-proof#thm-remainder-unique` |
| `divisibility`（旁白） | 公因数都是最大公因数的因数（小学说法） | `math.logic-sets.maximal-elements`（`:81`，没有锚点，链整节） |
| `groups` | 映射、映射相等、加法是 $\Z\times\Z\to\Z$ 的映射 | `math.logic-sets.functions#def-map`、`#def-map-equality`（`functions:95` 没有锚点） |
| `modular-arithmetic` | 同余的定义、同余是等价关系 | `math.logic-sets.equivalence-relations#def-congruence`、`#thm-congruence-equivalence` |
| `modular-arithmetic`、`cosets-lagrange`、`group-actions` | 等价类、代表元、商集、划分 | `equivalence-relations#def-equivalence-class`、`#thm-class-lemma`、`#def-representative`、`#def-quotient-set`、`#thm-partition` |
| `modular-arithmetic`（旁白） | 良定义（逻辑与集合起的名） | `math.logic-sets.number-constructions#def-well-defined` |
| `symmetric-groups` | 双射、复合与结合律、恒等映射、逆映射、双射的复合与逆 | `injective-surjective#def-bijective`、`composition-inverse#def-composite`、`#thm-composition-laws`、`functions#def-identity-map`、`composition-inverse#def-inverse`、`#thm-inverse-bijective`、`#thm-inverse-composite` |
| `homomorphisms` | 单射、满射、逆映射、复合 | `injective-surjective#def-injective`、`#def-surjective`，`composition-inverse#def-inverse`、`#thm-inverse-bijective`、`#def-composite` |
| `isomorphism-theorems` | 指数形式、乘法是转角相加 | `math.complex-analysis.complex-numbers#def-exponential-form`、`#thm-multiplication` |
| `isomorphism-theorems`（旁白，规矩 C） | 单位根；同胚 | `math.complex-analysis.root-of-unity`（`complex-roots#def-root-of-unity`）；`math.topology.homeomorphism` |
| `group-actions`（旁白，规矩 C） | 不动点 | `math.topology.fixed-point` |
| `permutation-parity`（旁白） | 行列式由三条性质确定 | `math.linear-algebra.determinant#thm-det-unique`（`determinant:49`） |
| `symmetric-groups`、`group-actions` | 乘法原理、排列、阶乘：中学基础词，不标概率论的 id（plan.md:2911） | 不链 |

本领域内后面的节按名字引前面的锚点，各节「讲解主线」里已经写出。

### 4.2 已写小节里指向这一批的各处

| 文件:行号 | 说了什么 | 哪一节接住、怎样接 |
| --- | --- | --- |
| `content/math/logic-sets/composition-inverse/lesson.md:27` | 「以后抽象代数的[置换群]里，两个置换（permutation）的乘积$\sigma\tau$指$\sigma\circ\tau$，有的书次序相反。」 | `symmetric-groups`：照这个约定写，提醒有的书相反；标题「置换群」不改，链接文字不动。 |
| `content/math/logic-sets/composition-inverse/lesson.md:97` | 穿袜子穿鞋：$(g\circ f)^{-1}=f^{-1}\circ g^{-1}$ | `groups` 的 $(ab)^{-1}=b^{-1}a^{-1}$ 只当旁白链过去（不在链上）；`symmetric-groups` 在链上，可以直接引 `#thm-inverse-composite`。 |
| `content/math/logic-sets/composition-inverse/problems.yaml:168` 起（第 7 题）、`:198`（第 3 级提示（3）） | 和每个双射都交换的映射；「对称群在元素不少于三个时中心只有单位元」 | `class-equation`：回指，不再把 $Z(S_n)$ 当题目；`symmetric-groups` 第 8 题之类的思考题别问它。 |
| `content/math/logic-sets/injective-surjective/problems.yaml:223`（第 8 题第 3 级提示（4））、`:231`（参考解答） | 「以后[群同态与同构]一节还会这样判断单射。」「同态（homomorphism）的核与像」 | `homomorphisms`：写「单射当且仅当核只有单位元」的定理，回指第 8 题；第 8 题（2）（3）的加法映射不再当题目。 |
| `content/math/logic-sets/equivalence-relations/lesson.md:16`、`:136` | 钟面 13 点和 1 点；$13\equiv1\pmod{12}$ | `modular-arithmetic`：主例子换成星期，不再用这一对。 |
| `content/math/logic-sets/equivalence-relations/lesson.md:36`–`:42` | 同余的定义段（只加锚点）、同余是等价关系 | `modular-arithmetic`：重述定义、加自己的锚点 `def-congruence`、进表；`equivalence-relations` 是自己起名的，不补标（plan.md:250）。 |
| `content/math/logic-sets/equivalence-relations/problems.yaml:122`–`:148`（第 6 题） | 模 $n$ 加法、乘法与代表元无关；$[a]^{[b]}$ 的反例 | `modular-arithmetic`：定理的证明写明「和第 6 题（1）一样」，反例只回指；不当例题、不当选项。 |
| `content/math/logic-sets/equivalence-relations/problems.yaml:170`（第 7 题第 3 级提示（2）） | 「满足这三条的$H$，以后在[子群与循环群]里叫作$\R$对加法的子群（subgroup）；例 2 的$\Q$、（1）的全体偶数都是。」 | `subgroups`：子群的定义要让这句成立；标题不改；回指这道题，不再拿 $(\R,+)$ 的三条当例子。 |
| `content/math/logic-sets/equivalence-relations/problems.yaml:172`–`:174`（第 7 题（3）） | $\R$ 关于差是整数的每个类恰有一个 $[0,1)$ 中的数 | `isomorphism-theorems`：$\R/\Z\cong S^1$ 时回指。 |
| `content/math/logic-sets/number-constructions/lesson.md:56`、`:119` | 「第 6 题验证过，模$n$的加法、乘法是良定义的」；「抽象代数的[剩余类]（residue class）……走的都是它」 | `modular-arithmetic`：照「规定看成一样、借代表元规定运算、验证良定义」三步写，英文用 residue class；`:119` 的补标见第 5 节第 3 条。 |
| `content/math/logic-sets/rational-construction/problems.yaml:250`（第 8 题第 3 级提示（4）） | 「这样的数系再加上有不等于$0$的$1$，以后在[环、整环与域]里叫作整环（integral domain）。」 | 收尾改指 `integral-domains`（第 5 节第 1 条）；写环那一批时 `integral-domains` 的定义和这里的条件一条不差。 |
| `content/math/logic-sets/maximal-elements/lesson.md:81`、`problems.yaml:35`–`:39` | 公因数都是最大公因数的因数（小学说法）；12、18、30 的上下确界 $(180,6)$ | `divisibility`：可以回指 `:81`（证了它）；题目别用 12、18、30 和 180、6。 |
| `content/math/logic-sets/direct-proof/lesson.md:89` | 「能这样写是中学学过的带余除法，这里只证唯一。」 | `divisibility`：存在照旧当中学事实，不重证（「我替你定的」：良序原理留给贝祖定理用）。 |
| `content/math/linear-algebra/determinant/lesson.md:49`、`problems.yaml:101` | 「每交换一次变一次号……可以证明（这里不证）」；「排列经偶数次交换……取正」 | `permutation-parity`：旁白说明这正是奇偶性定理，第 8 题问「不证的是哪一步」。 |
| `content/math/topology/continuous-maps/lesson.md:67`、`connectedness/lesson.md:116` | $S^1=\{(x,y)\in\R^2:x^2+y^2=1\}$ | `isomorphism-theorems`：第一次写出 $S^1=\{z\in\C:|z|=1\}$，一句说明是同一个圆。 |
| `docs/cs-plan.md:317` | 模运算在 `modular-arithmetic`，RSA 以它为前置 | 欧拉定理在 `cosets-lagrange`（TODO.md:295）。 |
| 大纲：拓扑 `fundamental-group`，群表示论 `representations`、`characters`、`matrix-lie-groups` | 前置挂抽象代数 | 见 2.4。 |

查过、和这一批无关的：`content/math/linear-algebra/vector-spaces/lesson.md:25` 链 `field-extensions`；`dual-space` 第 5 题的「同构」是线性同构。

### 4.3 记号约定

- 群的运算：一般的群写乘法 $ab$，单位元 $e$，逆元 $a^{-1}$，幂 $a^k$；数的加法群写 $+$、$0$、$-a$、$ka$。映射组成的群（$D_n$、$S_n$）里乘积就是复合，常省掉 $\circ$。不说「指数」指幂次（「指数」专指子群的指数）。
- 阶：群的阶 $|G|$；元素的阶 $\ord(g)$，新宏 `\ord`：`\operatorname{ord}`（全站没有同名宏）。不用 $|g|$：$(\Z,+)$ 里 $|-3|$ 会和绝对值混。
- 子群 $H\le G$；正规子群 $N\normal G$（领域已有宏 `\normal`）；生成的子群 $\langle g\rangle$；指数 $[G:H]$；陪集 $gH$、$Hg$、$a+H$。
- 同余 $a\equiv b\pmod n$（照 `equivalence-relations`，$\equiv$ 一律带 $\pmod n$）；剩余类 $[a]$，几个模数并用时 $[a]_n$；**$\Z_n=\{[0],\dots,[n-1]\}$**，单位群 $\Z_n^\times$；`normal-subgroups` 说一句 $\Z/n\Z$ 就是 $\Z_n$（大纲 `rings` 的 goal 本来就写 $\Z_n$）。「我替你定的」。
- 最大公因数 $\gcd(a,b)$（KaTeX 自带）；最小公倍数 $\operatorname{lcm}(a,b)$（照 `maximal-elements:81` 直接写，不设宏）；欧拉函数 $\varphi(n)$，总带自变量；同态也用 $\varphi$、$\psi$，同一节里两样都出现时同态换用 $f$（`cosets-lagrange` 不讲同态，实际不会撞）。
- 同态的核 $\ker\varphi$（KaTeX 自带），像 $\im\varphi$（照抄线性代数的宏 `\im`：`\operatorname{im}`）；同构 $G\cong H$（拓扑的同胚不用 $\cong$，两边不撞）；商群 $G/N$；自然同态 $q:G\to G/N$（拓扑把 $q$ 留给自然映射，一致）。
- 置换：两行记法 $\begin{pmatrix}1&2&3\\2&3&1\end{pmatrix}$；轮换 $(1\ 2\ 3)$，数之间用 `\ ` 隔开；$\sigma\tau=\sigma\circ\tau$，先做右边（和 `composition-inverse:27`、线性代数 `linear-maps#thm-composition` 一致）；恒等置换在群里写 $e$，说一句它就是 $\mathrm{id}$。符号 $\sgn\sigma$，新宏 `\sgn`：`\operatorname{sgn}`。$S_n$、$A_n$。
- 二面体群 $D_n$ 有 $2n$ 个元素（TODO.md:281「$D_4$ 是 8 个元素」），$r$ 是逆时针转 $\frac{360^\circ}n$，$s$ 是一条翻折。
- 群作用 $g\cdot x$；轨道 $G\cdot x$；稳定子 $G_x$；共轭类 $\operatorname{Cl}(x)$（直接写，不设宏）；中心化子 $C_G(x)$；中心 $Z(G)$（和 $\Z$ 一个是斜体、一个是黑板粗体，正文第一次出现时说一句）。
- 圆周群 $S^1=\{z\in\C:|z|=1\}$，第一次写出集合（线索）。
- 线性代数说「排列」（`determinant:46`，plan.md:2121 定的「置换」不在那里起名），抽象代数说「置换」，`symmetric-groups` 交代两种看法；概率论的排列 `math.probability.permutation` 和本领域的置换 `math.abstract-algebra.permutation` 英文同、id 不同。

### 4.4 术语表总表（这一批进表 55 条）与扫补标的排除表

进表（`math.abstract-algebra.` 后面的部分，定义节）：

- `divisibility`：`gcd`、`euclidean-algorithm`、`bezout-theorem`、`coprime`
- `groups`：`binary-operation`、`group`、`identity-element`、`inverse-element`、`abelian-group`、`group-order`、`dihedral-group`
- `modular-arithmetic`：`congruence`、`residue-class`、`well-defined`、`multiplicative-inverse`、`euler-phi`
- `subgroups`：`subgroup`、`trivial-subgroup`、`element-order`、`cyclic-subgroup`、`cyclic-group`、`generator`
- `symmetric-groups`：`permutation`、`symmetric-group`、`cycle`、`cycle-type`
- `permutation-parity`：`transposition`、`even-permutation`、`odd-permutation`、`sign`、`alternating-group`
- `cosets-lagrange`：`coset`、`index`、`lagrange-theorem`、`unit-group`、`euler-theorem`、`fermat-little-theorem`
- `homomorphisms`：`homomorphism`、`kernel`、`isomorphism`
- `normal-subgroups`：`conjugate`、`normal-subgroup`、`quotient-group`、`natural-homomorphism`
- `isomorphism-theorems`：`first-isomorphism-theorem`、`circle-group`
- `group-actions`：`group-action`、`orbit`、`stabilizer`、`orbit-stabilizer-theorem`
- `class-equation`：`conjugacy-class`、`centralizer`、`center`、`class-equation`、`p-group`

（共 55 个 id；写稿收尾按实际 `_domain.yaml` 再数。）只加锚点、不进表的：整除、最小公倍数、欧几里得引理、群表、幂与指数律、真子群、两行记法、逆序、右陪集（同 `coset`）、各定理段。写完按实际用法再数一遍，第二节用到的进表（plan.md:248）。

扫补标的排除表（长词里含短术语、意思不同的）：「对称群」不是「对称性」（`math.logic-sets.symmetric`）；「交错群」不是线性代数的「交错」；「共轭复数」「共轭点」「共轭转置」「共轭调和函数」不是「共轭」；「拉格朗日中值定理」「拉格朗日余项」不是「拉格朗日定理」；「欧拉公式」「欧拉法」「欧拉方程」「欧拉角」不是「欧拉定理」「欧拉函数」；「相轨道」不是「轨道」；「指数阶」「指数形式」「矩阵指数」「李雅普诺夫指数」不是子群的「指数」；常微分方程的「中心」（平衡点）不是群的「中心」；「生成函数」、线性代数的「生成」（span）不是「生成元」；「$k$阶无穷小」「二阶导数」等的「阶」不是「群的阶」「元素的阶」；「符号规则」、日常的「符号」不是置换的「符号」；「核」只在说同态时标本领域的 id，说线性映射时按线性代数的 id。

---

## 5. 收尾要动的已写小节

1. `content/math/logic-sets/rational-construction/problems.yaml:250`（第 8 题第 3 级提示（4））：把 `[环、整环与域](lesson:math.abstract-algebra.rings)` 改成 `[整环与域](lesson:math.abstract-algebra.integral-domains)`，其余原话不动（「叫作整环（integral domain）」照旧）；`:260` 的参考解答不显示，不改。`rational-construction` 的 `status` 退回 `written`，随这一批复核，复核过改回 `reviewed`（线索；TODO.md:13、:288）。用 Edit 改（plan.md:282）。
2. `content/math/abstract-algebra/_domain.yaml`：加宏 `\ord`（`\operatorname{ord}`）、`\sgn`（`\operatorname{sgn}`）、`\im`（`\operatorname{im}`，和线性代数一字不差）；术语表从空列表补上 4.4 的条目。由写稿员随各节写，收尾核一遍。
3. 跨领域补标（批次 11 的规矩，写代码的会话每批顺带扫）：逻辑与集合正文里链外用到这一批新进表的词，意思相同的按规矩 C 补标——`number-constructions:119` 的「剩余类」（链接文字当名词用，照 plan.md:248 在链接前写出这个词再标 `math.abstract-algebra.residue-class`）、`composition-inverse:27` 的「置换（permutation）」（标 `math.abstract-algebra.permutation`）。照 plan.md:1233 的先例只补标记、`status` 不动；要不要退回由写代码的会话定（见第 8 节）。题目文字（`equivalence-relations` 第 7 题的「子群」、`injective-surjective` 第 8 题参考解答的「同态」、`composition-inverse` 第 7 题的「对称群」「中心」）可标可不标，不为它退回。`equivalence-relations` 的同余是自己起名的，不补标。
4. 不用动的（核过）：`equivalence-relations/problems.yaml:170` 的链接文字「子群与循环群」（标题不改）；`composition-inverse:27` 的链接文字「置换群」（标题不改）；`injective-surjective/problems.yaml:223` 的「群同态与同构」（标题不改）；`number-constructions:119` 链 `modular-arithmetic`（id、标题都不改）。
5. 写代码的会话写回 plan.md「- 批次 28：」一项时，照 TODO.md:12：plan.md:2135、2446、2503 说拓扑 4 节等 `groups` 的，对照成等到 `homomorphisms`；plan.md:2133、2181、2491 说 `homomorphisms` 挂 `injective-surjective` 的，对照成挂 `composition-inverse`；plan.md:2149 留的良定义两种办法取「自己定义」。原文都不改。

---

## 6. 要用户定的事

撤不回的排前面。原稿第 2、3、5、6、13 条甲（TODO 里记的，用户批过）在这里的编号见第 7 节末尾。

**第 1 条　群那条线怎样拆（新 id，撤不回）**

- 甲（推荐）：从 `subgroups` 拆出新节 `cyclic-groups`「循环群的子群」（挂 `subgroups`），从 `symmetric-groups` 拆出新节 `permutation-parity`「置换的奇偶性」（挂 `symmetric-groups`、`homomorphisms`）；两个旧节标题、前置都不改，只改 goal。理由：层级只变两个新节，已写的链接文字都不用动，退回 `written` 的已写小节只有线索里那一节；`subgroups` 留下子群和元素的阶（Gallian 第 3、4 章就这样分），`cyclic-groups` 专讲结构定理。
- 乙：`subgroups` 只留「子群」，新节 `cyclic-groups`「循环群」挂 `subgroups`、`modular-arithmetic`，`symmetric-groups`、`cosets-lagrange`、`homomorphisms` 改挂它。`subgroups` 轻一些，可标题要改、`equivalence-relations` 退回、约 36 节大纲推后一层、新节估 32–35 分钟还得再拆。
- 丙：不拆，13 节变 11 节。`subgroups`、`symmetric-groups` 估 38–45 分钟，违反 30 分钟的硬杠。
- 撤回：新 id 一写成就撤不回；还是大纲时能改，但线索里的群表示论、拓扑都按 `permutation-parity` 这个 id 记了。

**第 2 条　环那条线新建 `integral-domains`「整环与域」（新 id，撤不回）**

- 甲（推荐）：新建，挂 `rings`；`rings` 标题改「环的定义」、goal 改成只讲环公理、可逆元和零因子；`polynomial-rings` 改挂它，`maximal-ideals` 加挂它。理由：原 `rings` 估 35–40 分钟；`rational-construction` 第 8 题指向的「整环」有了专门的一节，链接改过去就稳定了。
- 乙：先不拆，等写环那一批再定。`rational-construction` 那一处链接要等到那时才改，这一批的大纲提交也不完整（线索说一次落盘）。
- 撤回：新 id 撤不回。

**第 3 条　群表示论挂抽象代数的哪几节（可撤）**

- 甲（推荐）：`matrix-lie-groups` 的 `subgroups` 换成 `isomorphism-theorems`，`character-tables` 加 `permutation-parity`，随这一批的大纲一起落盘。理由：$S_3$ 的特征标表要符号表示，$\SO(2)\cong S^1\cong\R/\Z$、$\mathrm{GL}/\mathrm{SL}$ 要同态基本定理；改完挂的四节正是线索列的四节，层级都不变。
- 乙：群表示论的前置等排那一批时再改。省一次跨领域改动，可线索说「这一批审完就能写」，到时候还得再改一次大纲。
- 撤回：能撤，都是大纲的前置。

**第 4 条　良定义怎样处理（可撤，原稿已批）**

- 甲（推荐，原稿第 6 条甲）：`modular-arithmetic` 自己起名、进表 `math.abstract-algebra.well-defined`，旁白链 `number-constructions#def-well-defined`。理由：链上没有 `number-constructions`，规矩 C 的标记只能给旁白，本领域 `normal-subgroups`、`group-actions` 推理里都要用。
- 乙：`modular-arithmetic` 加前置 `number-constructions`，直接用逻辑与集合的词。层级 8→11，整条群线推后三层。
- 撤回：能撤，术语表条目和标记可以改。

**第 5 条　`rational-construction` 第 8 题的链接（可撤，原稿已批）**

- 甲（推荐，原稿第 5 条甲）：这一批收尾改指 `integral-domains`，那一节退回 `written` 随这一批复核。
- 乙：等写环那一批再改，期间链接指着标题已变的 `rings`，链接文字和目标标题对不上（plan.md:240）。
- 撤回：能撤。

**第 6 条　拓扑 `fundamental-group` 的前置（可撤，原稿已批）**

- 甲（推荐，原稿第 13 条甲）：`groups` 换成 `homomorphisms`，层级 15 不变；批次 29 起要等这一批审到 `homomorphisms`。
- 乙：保持 `groups`，基点无关的同构在拓扑当场说。拓扑那一节就得自己讲同构，和抽象代数重复。
- 撤回：能撤。

**第 7 条　「最大公因数」还是「最大公约数」（可撤，TODO.md:318 待定）**

- 甲（推荐）：「最大公因数」，正文第一次出现提一句「也叫最大公约数」；画廊 `packages/sim/src/GalleryDemo.tsx:33`、`:43` 由写代码的会话改成「最大公因数」。理由：现行小学教材用「最大公因数」，大纲和 `maximal-elements` 已经这样写。
- 乙：「最大公约数」，大纲标题、`maximal-elements` 的正文和题目跟着改，那一节退回 `written`。
- 撤回：能撤，但要在写 `divisibility` 之前定。

**第 8 条　`homomorphisms` 的前置（可撤，线索已定）**

- 甲（推荐）：`injective-surjective` 换成 `composition-inverse`，`subgroups` 不动。理由：要逆映射、复合；层级 10 不变。
- 乙：两个都挂。`injective-surjective` 能由 `composition-inverse` 推出，构建会报多余前置。
- 撤回：能撤。

---

## 7. 和线索的对照

| 线索 | 结果 |
| --- | --- |
| 这一批是群那条线 13 节；大纲改动有新节 `cyclic-groups`、`permutation-parity`；环那条线新建 `integral-domains`「整环与域」（整环原归 `rings`），这一批不写环那条线、大纲一次落盘 | 一致（2.1、6 第 1、2 条）。 |
| 13 节「大概是」`divisibility`、`modular-arithmetic`、`groups`、`subgroups`、`cyclic-groups`、`symmetric-groups`、`permutation-parity`、`cosets-lagrange`、`homomorphisms`、`normal-subgroups`、`isomorphism-theorems`、`group-actions`、`class-equation` | 一致：正是这 13 节。核过粒度（各节 22–30 分钟，有退路）、前置（只多余 0 条）。`burnside`、`sylow` 等没写到的节里，`solvable-groups`、`direct-products`、`polynomial-rings`、`maximal-ideals` 跟着改前置（2.3）。 |
| `homomorphisms` 的前置由 `injective-surjective` 改挂 `composition-inverse` | 一致（`subgroups` 保留）。 |
| 拓扑 `fundamental-group` 起 4 节的前置由 `groups` 换成 `homomorphisms` | 一致（只改 `fundamental-group` 一节，其余 3 节经它接上）。 |
| 群表示论 14 节等这一批审完就能写，挂 `homomorphisms`、`class-equation`、`permutation-parity`、`isomorphism-theorems` | 一致，具体改法（`matrix-lie-groups`、`character-tables`）是我重建的，原稿怎样改的不知道（第 8 节）。14 节的其余前置都已 `reviewed`，核过。 |
| `class-equation` 写「$S_n$ 里共轭当且仅当轮换型相同」，`symmetric-groups` 写 $\sigma(a_1\ \dots\ a_k)\sigma^{-1}$ | 一致（3.13 第 5 步、3.6 第 6 步）。 |
| `modular-arithmetic`：同余进表；良定义自己起名、进表 `math.abstract-algebra.well-defined`，旁白链 `number-constructions#def-well-defined` | 一致（3.3、6 第 4 条）。 |
| `symmetric-groups`：用 `composition-inverse`，$\sigma\tau$ 指 $\sigma\circ\tau$、提醒有的书相反；置换由抽象代数起名；$|S_n|=n!$ 用乘法原理当场一句 | 一致（3.6 第 1、2 步）。 |
| `divisibility`：链 `induction#thm-strong-induction`、`#def-well-ordering` | 一致（辗转相除用前者，贝祖定理用后者）。 |
| 欧拉定理在 `cosets-lagrange` 起名、证完 | 一致；`cosets-lagrange` 的 goal 跟着加了欧拉定理（2.2）。 |
| `rational-construction` 第 8 题第 3 级提示的链接，收尾改指 `integral-domains`，那一节退回 `written` 复核 | 一致（第 5 节第 1 条）。 |
| 用到拓扑的同胚、不动点时当旁白标拓扑的术语；圆周 $S^1$ 第一次写出集合 | 一致（`isomorphism-theorems`、`group-actions` 的旁白；$S^1$ 在 `isomorphism-theorems` 写出集合）。 |
| TODO.md:11「别的领域的前置三条」 | 一致：`fundamental-group`、`matrix-lie-groups`、`character-tables` 三条（前提是微分几何那份稿子没有别的领域的前置改动，第 8 节）。 |
| TODO.md:13 收尾退回 `written` 的已写小节四节，抽象代数这边只有 `rational-construction` | 一致：拆法不改旧节标题，别的已写小节都不退回。跨领域补标（第 5 节第 3 条）照先例 `status` 不动；要是写代码的会话定要退回，就和这一条不一致了。 |
| TODO.md:281「$D_4$ 是 8 个元素」「对称群只指 $S_n$」 | 一致（4.3、3.0）。 |
| TODO.md:290 拓扑的子空间、不动点、拓扑基、邻域按意思选 id；同胚不用 $\cong$，$q$ 留给自然映射 | 一致：群这条线只用到不动点、同胚（旁白）；同构用 $\cong$，自然同态也用 $q$。 |
| TODO.md:318 最大公因数/最大公约数待定 | 列为第 6 节第 7 条。 |

不一致的：没有找到和线索直接冲突的地方。两处是「线索没说、我补的」，用户批的时候留意：

- `subgroups`、`symmetric-groups` 的标题不改、只改 goal：线索没说标题；不改才和「退回四节」对得上，我推断原稿也没改。
- 本领域另外几条前置改动（`solvable-groups`、`direct-products`、`polynomial-rings`、`maximal-ideals`）和 `rings` 的标题、goal：线索没提，是拆节以后按 goal 推出来的。

原稿条号和这份稿子的对照：原第 2 条甲（新建 `integral-domains`）→ 本稿第 2 条；原第 3 条甲（群表示论挂哪几节）→ 第 3 条；原第 5 条甲（`rational-construction` 的链接）→ 第 5 条；原第 6 条甲（良定义）→ 第 4 条；原第 13 条甲（`fundamental-group`）→ 第 6 条。原稿还有 8 条左右不知道内容，可能是这份稿子里写成「我替你定的」的事（记号、拆法、各节退路等）。

---

## 8. 没查到、拿不准的地方

- 原稿、范围稿、`outline-partial/` 补丁都不在这台机器上（TODO.md:14–18 的备份目录是另一台电脑的路径）。上面的重建只对得上留下的线索，原稿每节具体讲什么、题目怎样出，没法核。
- 群表示论具体改哪两节的前置（`matrix-lie-groups`、`character-tables`）是我按「挂的四节」和「别的领域三条」反推的；原稿也可能是改 `young-diagrams`、`so3-su2`，或者把群表示论的改动留到它那一批。
- 「别的领域的前置三条」是否包括微分几何那份稿子的改动，没法查；我假定微分几何没有改别的领域的前置。
- 跨领域补标（`number-constructions:119`、`composition-inverse:27`）要不要把那两节退回 `written`：plan.md:1233 的先例是 `status` 不动，plan.md:250 只说题目文字不为补标退回，正文没说死；由写代码的会话定。
- `progress/` 照要求没查；这一批不改已有 id，即使有记录也不用迁移脚本。
- 各节的分钟是凭逻辑与集合 `full` 各节的读速估的，没有原稿的调研数可比；`subgroups`、`modular-arithmetic`、`cosets-lagrange`、`homomorphisms`、`normal-subgroups`、`class-equation` 六节估到 30，写稿时最容易超。
- 史实里拿得准的（写进了正文）：《几何原本》第七卷的辗转相除；《九章算术》更相减损术；秦九韶《数书九章》1247 年大衍求一术；高斯 1801 年《算术研究》；拉梅 1844 年；费马 1640 年的信；欧拉 1732 年分解 $2^{32}+1$；RSA 1977 年；561 是最小的卡迈克尔数；伽罗瓦 1832 年去世、用过「群」；凯莱 1854 年；纳皮尔 1614 年发表对数；约翰逊和斯托里 1879 年在《美国数学杂志》讨论十五数码；鲁比克 1974 年发明魔方、魔方状态数 43 252 003 274 489 856 000；谢赫特曼 1982 年发现准晶、2011 年诺贝尔化学奖；范特霍夫 1874 年提出碳的四面体结构；北京 2008 年奥运会期间单双号限行。
- 史实拿不准、写稿时要核或改稳妥说法的：拉格朗日 1770—1771 年的工作和「拉格朗日定理」的关系（只说「雏形」）；欧拉证明费马小定理和推广到欧拉函数的年份（只说 18 世纪）；英国变换鸣钟的具体人和年份（斯特德曼 1668 年《Tintinnalogia》，拿不准就只说 17 世纪）；十五数码的发明人和悬赏（不写）；身份证校验码的权和对照表（GB 11643-1999，写稿时核）；北京尾号限行的配法（1 和 6、2 和 7……，写稿时核）；西方和中日骰子的旋向是否相反（题目里不说哪国）；异构体计数在 19 世纪确定碳的结构时起的作用；完美外洗 52 张 8 次复原（$2^8\equiv1\pmod{51}$ 算得出，作为事实拿得准，但「魔术师常用」只当泛泛的说法）；周期蝉素数周期的天敌假说（写「一种假说」）；用 19 等分八度的历史提议（不写人名）。
- 魔方「R U 的阶是 105」「R U R′ U′ 的阶是 6」这类说法广为流传，没有在这里验证，正文要用就让写稿员用小脚本模拟一遍再写。
- 草案里的题目答案都是手算的，写稿时用脚本再验，并查这一批、链上已写小节的撞数；`subgroups` 第 4 题的数已知和例 2 撞，必须换。
