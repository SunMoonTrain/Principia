# 批次 33 · 抽象代数：群剩下的 6 节、环 8 节（决定稿甲）

2026-12-25 起草，**待用户过目批准**。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码，没有碰 `progress/`。伽罗瓦那条线 9 节在稿子乙 `batch-33-fields-galois.md`，这里只留接口（第 4.4 节）。

文中约定：

- `小节:行号` 指那一节的 `lesson.md`；`小节 pN` 指第 N 题；`#锚点` 指锚点。没写领域名的小节都是抽象代数的。
- 层级照仓库的算法（没有前置的是第 0 层）。层级、前置链、多余前置用只读脚本试算过，落盘以构建为准。
- 「我替你定的」：小事，照推荐写进正文，不同意直接改。
- 有数的答案都用 node 脚本算过。写稿、审查照流程独立重算。
- 史料后面写网址。写「没查到」的，写稿时在那一句末尾括注「（暂找不到来源）」，或再查一次。
- 题目后面的「史」是历史题，「境」是照严口径算有情境的题，历史题都算有情境。

---

## 批准和补充

2026-12-25 起草、核稿完。用户当天答「都新建」（`molecular-vibrations`、`lorentz-representations`），见批次 34 的两份决定稿。「准不准超 130 分钟」没有请用户定，照旧守 130，真有哪节写足超了再问。

写代码的会话定的（能撤）：

- 环都要有 1、`finite-abelian-groups` 保持 `sketch`：照稿子定。
- `integral-domains` 里把分式域写成带锚点的一段 `def-fraction-field`，造它的推导写全（乙稿要引）。
- `maximal-ideals` 里把「从域出发、像的环 1≠0 的环同态是单射」单独立成定理，给锚点（乙稿要引）。
- 哈密顿找三元数的史实归 `rings` 第 5 题；丙稿的 `representations` 第 7 题让出来。
- `unique-factorization` 篇幅超过 130 分钟怎么办，照用户对篇幅的回答办；不为它新建小节。
- 第 9 节「设计上的意见」全部采纳，逐条照改，下面抄一遍要点；写稿时发现行不通的，写明理由另想。

写到后面几节时已经变了的（2026-12-25 记）：

- 两平方和：`sylow` 第 5 题用察吉尔的办法证过存在，`integral-domains` 第 4 题用 1000009 的两种平方和分解它，`euclidean-domains` 例 1 由两种平方和拆开 $2^{32}+1$。`unique-factorization` 走高斯整数，证存在和唯一，数字别重。
- `euclidean-domains` 第 7 题讲过旺策尔 1847 年 3 月 15 日和库默尔的 23，第 6 题讲过 $\{a+b\sqrt{-3}\}$ 里没有最大公因数，第 8 题讲过莫茨金；`maximal-ideals` 第 7 题讲过戴德金和 $\{a+b\sqrt{-3}\}$ 里拆不开的 $(2)$。
- `maximal-ideals` 的锚点：`thm-polynomial-quotient`、`thm-prime-quotient`、`thm-maximal-quotient`、`thm-maximal-prime`、`thm-field-hom-injective`、`thm-contained-in-maximal`；它许诺「哪些 $f$ 使 $F[x]/(f)$ 是域」由 `irreducibility` 回答。
- 选择题的 A、C、E 组合在本领域已有 4 道，别再用。
- `unique-factorization` 已写完：锚点 `def-irreducible-element`、`def-prime-element`、`thm-pid-irreducible`、`def-ufd`、`thm-pid-ufd`、`thm-polynomial-ufd`、`thm-gaussian-primes` 等；它说「$\Z[x]$ 不是主理想整环，分解却照样唯一」留给 `irreducibility`。用掉了莱默的素数表、梅钦的公式、策梅洛的证明、戴德金的十五个数、$\cos^2x$ 的两种分解。
- `irreducibility` 开头的 $x^4+4$ 在复分析 `liouville` 例 2 分解过，它的题还用过兰德里和奥里弗耶的 $2^{58}+1$，回指，别从头讲。

采纳的设计意见：

- solvable-groups p2：选项 A 到 D 讲解和例 1 都判过。稿子 9.2 节给了一组新选项，正确的仍是 B、C、E。
- maximal-ideals p1：B、C、E 讲解判过。给了一组新选项，正确的仍是 A、C、D。
- sylow-applications p3：168 的答案 48 和讲解、例 2 里 56 的算法、数字都一样。建议换成霍尔德 1892 年查 200 以内时遇到的 132：假如有单群，阶是 11 的元素 120 个，其余元素（连同 e）只剩 12 个位子。
- integral-domains p5：讲解已证 (a+b)^p=a^p+b^p，这道难题只剩归纳一步。建议加上「中间的二项式系数全是 n 的倍数，当且仅当 n 是素数」，接到 2002 年的素性判别法。
- finite-abelian-groups p1：只是例 1 换数。建议改问 1 到 30 里有几个 n 使阿贝尔群只有一种，答案 19。
- direct-products p7：第一问（甲丑年）讲解已经说掉，重点该放在一般的模数和秦九韶。
- sylow-applications p4：足球在链上的 group-actions p6 用过。建议换二十面体骰子或病毒外壳，或者写明接着那道题问。
- ideals 例 2 和 finite-abelian-groups p8 都用 n=55。建议 ideals 换成 n=77、e=7、d=43，密文 8 还原成 50。
- 照严口径，finite-abelian-groups p3、solvable-groups p4、sylow-applications p3、ideals p3、unique-factorization p3 都不算有情境。这样只有 3 道的节从 3 节变成 7 节；sylow-applications p3 不换，历史题只有 2 道。
- 不太想做的第 2 题有 burnside、integral-domains、ideals、polynomial-rings、sylow-applications 五节；9.2 节给了其中三节的点子。
- solvable-groups p7「去掉有限的一串」读法不唯一，要写死，或者删掉这一问。
- 建议在 maximal-ideals 里把「从域出发、像的环 1≠0 的环同态是单射」单独立成定理，乙要用。
- integral-domains p6：rational-construction 不在链上，造分式域的推导要自己写全。

## 0. 一页摘要

- 范围 14 节，**不拆、不合、不新建 id**，合计约 **1395 分钟**，每节 75 到 125 分钟。没有一节估过 130 分钟。
- 分 6 波：
  1. `burnside`、`direct-products`、`solvable-groups`、`sylow`、`rings`
  2. `finite-abelian-groups`、`sylow-applications`、`integral-domains`、`ideals`
  3. `polynomial-rings`
  4. `maximal-ideals`、`euclidean-domains`
  5. `unique-factorization`
  6. `irreducibility`
- 前置改 6 节，层级一节不变，多余前置改前 0、改后 0（第 2.2 节）。最要紧的是两处：`maximal-ideals` 改挂 `polynomial-rings`，`unique-factorization` 加挂 `maximal-ideals`。这样商环 $F[x]/(f)$ 有地方讲，「不可约元生成极大理想」也有地方证。
- 全领域的约定（第 4.3 节）：**环都有单位元 $1$，不一定交换；只有一个元素的零环也算环；整环要交换、$1\ne0$、非零元素之积非零；同态把 $1$ 送到 $1$。** 整环的条件和 `rational-construction` p8（4）逐条对过，一致。
- 几件事归谁：
  - $A_4$ 没有 6 个元素的子群：`sylow`。$A_5$ 是单群：`sylow-applications`。$S_n$（$n\ge5$）不可解：`solvable-groups`，直接用 3-轮换证，**不靠 $A_5$ 是单群**，所以两节可以同一波写。
  - 中国剩余定理讲两次：剩余类的在 `direct-products`，一般理想的在 `ideals`。
  - 威尔逊定理归 `integral-domains`，`unique-factorization` 证两个平方数之和要用。
  - $F[x]$ 是唯一分解整环归 `unique-factorization`，$\Z[x]$ 是唯一分解整环归 `irreducibility`。
- 「每个理想含在极大理想里」要用佐恩引理，`axiom-of-choice` 不在链上。只当旁白说一句，任何推理都不用它，后面的节也不需要它。
- 已写小节许诺过的四件事都接住了（第 4.2 节）。其中「$\Z_p$ 的非零类是循环群」归稿子乙的 `finite-fields`，这里给它备好两条要用的定理。
- 没有非得用户拍板的事（第 6 节）。

---

## 1. 这一批写哪几节

`proofPolicy` 照领域的 `full`：主线定理在讲解里证完，只被引用结论的旁支放难题。例外是 `finite-abelian-groups`，文件头写着 `sketch`，不改（理由在 3.6 节）。

| 波 | id | 层 | 分钟 | 新概念 |
| --- | --- | --- | --- | --- |
| 1 | `burnside` | 12 | 75 | 不动点集；按轨道数方案 |
| 1 | `direct-products` | 13 | 95 | 直积；内直积 |
| 1 | `solvable-groups` | 13 | 95 | 换位子群；可解群 |
| 1 | `sylow` | 13 | 110 | 西罗子群；正规化子 |
| 1 | `rings` | 9 | 90 | 环；可逆元、零因子 |
| 2 | `finite-abelian-groups` | 14 | 85 | 初等因子、不变因子 |
| 2 | `sylow-applications` | 14 | 105 | 单群 |
| 2 | `integral-domains` | 10 | 95 | 整环、域；特征 |
| 2 | `ideals` | 12 | 115 | 理想、商环；环同态 |
| 3 | `polynomial-rings` | 11 | 105 | 多项式环、次数；最大公因式 |
| 4 | `maximal-ideals` | 13 | 90 | 素理想、极大理想 |
| 4 | `euclidean-domains` | 13 | 95 | 欧几里得整环、主理想整环 |
| 5 | `unique-factorization` | 14 | 125 | 不可约元、素元；唯一分解整环 |
| 6 | `irreducibility` | 15 | 115 | 本原多项式；不可约判别 |

估法：每个带锚点的定义、定理按 10 到 11 分钟，证明长的加，结论一句话的减，两道例题另加 10 到 15 分钟。对照的是批次 32 写成的微分几何：`tangent-spaces` 95、`differential-forms` 104、`tensor-fields` 120。那边是 `sketch`，这里证明写全，但每条证明短。抽象代数已写的 13 节是按 30 分钟压着写的，没有拿来比。

- 同一波里的节互相不在链上，别互相引，要提只当旁白。
- 第 1、2 波可以和批次 34 的群表示论同时写，两边互不等。稿子乙的 `field-extensions` 要等第 6 波，`radical-extensions` 另要第 1 波的 `solvable-groups`。

---

## 2. 大纲改动清单

### 2.1 新建的 id、改的 id

没有。14 节都估在 130 分钟以内，每节讲的是一件事。

### 2.2 前置

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `sylow` | `class-equation` | 加 `permutation-parity` | 开头就问 $A_4$ 为什么没有 6 个元素的子群，讲解要证；交错群不在原来的链上 |
| `sylow-applications` | `sylow` | 加 `direct-products` | 西罗子群都正规时群是它们的直积；$A_5$ 经 `sylow` 接上 |
| `maximal-ideals` | `ideals`、`integral-domains` | `ideals`、`polynomial-rings` | 最要紧的例子是 $F[x]/(f)$，要带余除法；`integral-domains` 经 `polynomial-rings` 接上 |
| `euclidean-domains` | `ideals`、`polynomial-rings` | 加 `math.complex-analysis.complex-numbers` | $\Z[i]$ 是第三个主例子，要复数的模 |
| `unique-factorization` | `euclidean-domains`、`complex-numbers` | `euclidean-domains`、`maximal-ideals` | 复数经前者接上；「主理想整环里不可约元生成极大理想」要后者 |
| `field-extensions`（乙） | `maximal-ideals`、`irreducibility`、`vector-spaces` | 去掉 `maximal-ideals` | 经 `irreducibility` 接上，留着构建会报多余 |

- 试算：六处全改以后，14 节和伽罗瓦那条线的层级都不变，没有成环，多余前置 0。
- 建议稿子乙考虑给 `finite-fields` 加 `cyclic-groups`，用来证有限域的非零元素成循环群（第 4.4 节）。由乙定。
- 讨论过不改的：
  - `burnside` 不加 `homomorphisms`：数方案用不到。「立方体的旋转群就是 $S_4$」挪去 `sylow-applications`，那里同态在链上。
  - `solvable-groups` 不加 `class-equation`：$S_4$ 的那一串子群用换标签的式子就验得了；$p$ 群可解这里不讲。
  - `ideals` 不加 `integral-domains`：两节同一波，商环是不是整环、是不是域都归 `maximal-ideals`。
  - `rings` 不加 `homomorphisms`：环同态归 `ideals` 起名。
  - `maximal-ideals` 不加 `axiom-of-choice`：见 3.11 节。
- 别的领域指向这 14 节的前置：没有。计算机那边以后要挂 `polynomial-rings`、`finite-fields`、`cosets-lagrange`（`docs/cs-plan.md:317`）。

### 2.3 标题、goal

标题都不改。goal 改 10 节，另外四节（`burnside`、`finite-abelian-groups`、`rings`、`sylow-applications`）不改：

| 节 | goal 改成 |
| --- | --- |
| `direct-products` | 会判断群能否分解成直积，用中国剩余定理把循环群分解成直积，并解一次同余方程组。 |
| `sylow` | 会用群作用证明柯西定理和西罗的三个定理，并求西罗子群的可能个数。 |
| `solvable-groups` | 会用换位子群或一串子群判断一个群是否可解，并证明$n\ge5$时$S_n$不可解。 |
| `integral-domains` | 会判断一个环是不是整环或域，证明有限整环都是域、$\Z_n$是域当且仅当$n$是素数，并求整环的特征。 |
| `ideals` | 会判断子集是不是理想，在商环里做运算，用环同态的核认出商环，并用中国剩余定理拆开商环。 |
| `polynomial-rings` | 会在域上的多项式环里做带余除法、求最大公因式，由根找出一次因式，并说明根的个数不超过次数。 |
| `maximal-ideals` | 会判断理想是不是素理想或极大理想，知道商环是域当且仅当理想极大，并由此造出新的域。 |
| `euclidean-domains` | 会证明$\Z$、域上的多项式环和$\Z[i]$是欧几里得整环，并证明欧几里得整环都是主理想整环。 |
| `unique-factorization` | 会区分不可约元和素元，证明主理想整环是唯一分解整环，并用$\Z[i]$说明哪些素数是两个平方数之和。 |
| `irreducibility` | 会用高斯引理、艾森斯坦判别法和模素数降次判断多项式在$\Q$上不可约，并由不可约多项式造出域。 |

---

## 3. 每节的内容安排

### 3.0 各节共用

**哪个结论归哪一节讲一次**（别的节只引，或者一句旁白加链接）：

| 结论 | 归哪节 | 谁要用 |
| --- | --- | --- |
| $\varphi(mn)=\varphi(m)\varphi(n)$（互素） | `direct-products` | 计算机的 RSA |
| 有限阿贝尔群里有一个元素，它的阶是每个元素的阶的倍数 | `finite-abelian-groups` | 乙 `finite-fields` 可用 |
| 柯西定理 | `sylow` | `sylow-applications` |
| $A_4$ 没有 6 个元素的子群 | `sylow` | 接 `cosets-lagrange` 的误区 |
| 单群、$A_5$ 是单群 | `sylow-applications` | 只当旁白用 |
| 3-轮换是换位子，$S_n$（$n\ge5$）不可解 | `solvable-groups` | 乙 `quintic` |
| 特征、$(a+b)^p=a^p+b^p$ | `integral-domains` | 乙 `finite-fields` |
| 威尔逊定理 | `integral-domains` | `unique-factorization` |
| 环同态、环的同态基本定理 | `ideals` | `maximal-ideals`、乙 |
| 根的个数不超过次数 | `polynomial-rings` | 乙 |
| $F[x]/(f)$ 的元素是次数小于 $\deg f$ 的余式 | `maximal-ideals` | 乙 `field-extensions` |
| $F[x]$ 是主理想整环 | `euclidean-domains` | 乙 |
| 不可约元生成极大理想（主理想整环） | `unique-factorization` | `irreducibility` |
| $f$ 不可约时 $F[x]/(f)$ 是域，逆元怎样求 | `irreducibility` | 乙 |

**留给稿子乙，这里不讲**：扩张的次数、极小多项式、分裂域、形式导数和重根、$\mathbb F_4$ 和 $\mathbb F_8$ 的构造、有限域的非零元素成循环群、三等分角的三次方程 $8x^3-6x-1=0$、$x^5-4x+2$ 这类伽罗瓦群是 $S_5$ 的多项式。

**情境归属**（归别的节的不用，一句话的例子也不用）：

| 节 | 情境 |
| --- | --- |
| `burnside` | 涂色的立方体、和弦的种类、苯的取代物、数独的种类、项链 |
| `direct-products` | 《孙子算经》物不知数、玛雅历、《数书九章》的偷米、斯卡利杰的儒略周期、甲丑年 |
| `solvable-groups` | 拉格朗日 1770 年的四元函数、鲁菲尼 1799 年、伽罗瓦的一次变换群、巴林顿的五人传令 |
| `sylow` | 西罗在哈尔登教中学、杯赛对阵表、麦凯和维兰特 1959 年的证明 |
| `sylow-applications` | 伽罗瓦的绝笔信、足球（`group-actions` p6 已经用过，见第 9 节）、克莱因的 168、1024 阶群的普查 |
| `rings` | 弗伦克尔 1914 年的公理、哈密顿的三元数、布尔、希尔密码、程序里的整数溢出 |
| `finite-abelian-groups` | 341 的假证人、凯莱数错的 6 元群、RSA 标准里的最小公倍数 |
| `integral-domains` | 找相同图案的卡牌、三十六军官、沃林说记号不够、欧拉 1736 年的证明 |
| `ideals` | 库默尔的理想数、戴德金、柯西 1847 年、平方后末三位不变的数、不进位的计算机、RSA 解密的快法（和 `finite-abelian-groups` 的 RSA 不能用同一个 $n$） |
| `polynomial-rings` | 分享秘密、循环冗余校验、里德和所罗门、斯蒂文 |
| `maximal-ideals` | 自动求导、由函数环找回点（斯通、盖尔范德）、戴德金的素理想 |
| `euclidean-domains` | 高斯 1832 年、铺格点、莫茨金 1949 年、旺策尔 1847 年、塞翁的数对 |
| `unique-factorization` | 费马 1640 年的圣诞信、欧拉《代数学》、拉梅 1847 年的讲演、$4k+1$ 的世界 |
| `irreducibility` | 舍内曼和艾森斯坦、克罗内克的有限步判定 |

- 已经被用掉、别再用的：两颗钉子挂画（拓扑 `circle-fundamental-group` 的题）、隔着电话打牌（线性代数 `matrix-inverse` p1）、莱布尼茨的 $x^4+a^4$（有理函数的积分 p7）、163（二次型）、生肖和 60 年一轮（`homomorphisms`）、雷耶夫斯基、RSA 的玩具版（`cosets-lagrange` p7）、$561$（同节 p6）、负负得正（`number-constructions`）、二氯甲烷（`group-actions` p8）。
- 「甲丑年」只借干支的配法问哪些配不出，不重讲生肖。这是批次 28 决定稿第 3.5 节特意留给 `direct-products` 的。

**选择题的字母**：已写的 17 道里 A 7、B 8、C 8、D 10、E 7。这 14 节各题照下表放，合起来 A、B、C、D、E 各 15。换题时照着凑，稿子乙接着数。

| 题 | 字母 | 题 | 字母 |
| --- | --- | --- | --- |
| `direct-products` p2 | A、C、E | `integral-domains` p1 | A、C、E |
| `finite-abelian-groups` p2 | B、E | `ideals` p1 | B、C、E |
| `sylow` p1 | A、D | `maximal-ideals` p1 | A、C、D |
| `sylow-applications` p1 | A、B、E | `euclidean-domains` p1 | A、B |
| `solvable-groups` p2 | B、C、E | `unique-factorization` p1 | C、D、E |
| `rings` p1 | A、C | `irreducibility` p1 | A、B、D |
| `rings` p3 | B、D、E | | |

**写法**：
- 每节照五个固定的二级标题；每个定义配「为什么这样定义」、边界情况、读法。
- 有情境的题每节至少 4 道。`maximal-ideals`、`euclidean-domains`、`irreducibility` 只有 3 道，照 rules.md 2.6 的纯数学退路，思考题都有一道接到历史。
- 证明不逐点挑选（rules.md 2.11）。唯一的例外是 `unique-factorization` 里主理想整环的分解存在，写明用到一次次选下去。
- 商环、环同态、带余除法三处，都先并排列出群里或整数里的对应说法，再指出哪一步是新的。

### 3.1 `burnside` 伯恩赛德引理与计数

**问题**：立方体的六个面各涂红色或白色，转一转能重合的算一种。写在固定位置上有 $2^6=64$ 种涂法，旋转有 24 个。$64\div24$ 不是整数，到底有几种？

**讲解主线**：
1. 例子先行：$64$ 不能整除，是因为各条轨道不一样大。全红的一种转不出别的，一面白的能转出 6 种。轨道和稳定子引 `group-actions#def-orbit`、`#def-stabilizer`。
2. 定义（`def-fixed-set`）：$X^g=\{x\in X:g\cdot x=x\}$，$g$ 的不动点集。边界情况：$X^e=X$。和稳定子并排说：一个固定 $x$ 找 $g$，一个固定 $g$ 找 $x$。
3. 定理（`thm-burnside`）：$G$ 有限、$X$ 有限，则轨道的个数等于 $\frac1{|G|}\sum_{g\in G}|X^g|$。读法：平均每个动作留住几个方案，就有几种。证明：把满足 $g\cdot x=x$ 的 $(g,x)$ 数两遍。按 $x$ 数，一条轨道上的 $|G_x|$ 加起来恰好是 $|G|$（`group-actions#thm-orbit-stabilizer`）。
4. 定理（`thm-same-fixed`）：$|X^{hgh^{-1}}|=|X^g|$，对应是 $x\mapsto h\cdot x$。所以同一种转法只算一次。「共轭」不在链上，只写式子，旁白链 `class-equation`。
5. 定理（`thm-coloring-count`）：$g$ 把 $n$ 个位置转成 $c(g)$ 个圈（不动的位置也算一圈），用 $k$ 种颜色涂位置，$g$ 留住的涂法有 $k^{c(g)}$ 种。证明用轮换分解（`symmetric-groups#thm-cycle-decomposition`）。条件写明：$g$ 只挪位置，不改颜色。第 4 题专门破这个条件。
6. 名字的来历写三句：柯西 1845 年、弗罗贝尼乌斯 1887 年先有，伯恩赛德 1897 年的书里写了它，后人就叫成了他的名字。诺伊曼 1979 年的文章题目就叫《一条不是伯恩赛德的引理》。伯恩赛德的书注没注明出处，两种说法都有，正文只说「先有」。

**例题**：
- 例 1（涂色的立方体）：按 `group-actions` 例 1 的四种转轴分类，$24$ 个旋转留住的涂法加起来，得 $\frac{k^6+3k^4+12k^3+8k^2}{24}$。$k=2$ 是 10，$k=3$ 是 57。
- 例 2（苯的取代物，史）：苯的 6 个氢换掉 2 个或 3 个，正六边形的模型各给 3 种。科尔纳 1874 年就是靠数异构体来定取代的位置。正六边形可以在空间里翻面，所以用 $D_6$。

**图**：SVG，立方体按四种转轴画四幅小图，把同一个圈里的面涂同一种花纹，下面写 $2^{c(g)}$ 和这种旋转的个数。不要画出第 1、2 题的数。

**题目**：
- p1（境）：一枚方章分成 $2\times2$ 四格，每格刻或不刻，盖的时候可以随便转。能刻出几种不同的章？$6$。
- p2：6 颗珠子串成一圈，珠子有黑、白两种，可以转也可以翻过来。几种？$13$。
- p3（史）：音乐理论家福特 1973 年把和弦按音级集合分类。12 个音名里任取一些音，取几个都行（一个不取、全取也算），整体移调算同一类。有几类？连倒影（$[a]\mapsto[-a]$ 再移调）也算同一类呢？$(352,224)$。来源没查到，数是算出来的；写「福特」要括注。
- p4：立方体的每个面画一条对角线，每面有两种画法。转一转能重合的算一种，有几种？$8$。陷阱：绕面心转 $90^\circ$ 会把那个面的对角线换成另一条，不能套 $2^{c(g)}$。
- p5（难，史）：戈洛姆 1956 年用项链证费马小定理。$p$ 颗珠子、$a$ 种颜色，只许转。求项链的种数，推出 $p\mid a^p-a$；$p$ 换成 4 时哪一步坏了？
- p6（难，史）：若尔当 1872 年的定理：$G$ 有限，作用在至少两个点的有限集上只有一条轨道，那么有一个 $g$ 不留住任何点。由平均数是 1、而 $e$ 留住了好几个点得出。再问去掉「只有一条轨道」。
- p7（思考，境）：数独填好的终盘有 $6\,670\,903\,752\,021\,072\,936\,960$ 个。换数字有 $9!$ 种，调换行列、转置合起来有 $3\,359\,232$ 种。直接相除约是 $5\,472\,447\,994$，真正不同的终盘却有 $5\,472\,730\,538$ 种。为什么除出来的总是偏少？多出来的二十八万多说明了什么？
- p8（思考，史）：拉登堡 1869 年说苯是三棱柱。把镜像算作一种，三棱柱换 1、2、3 个氢各有几种，和六边形对得上吗？按科尔纳的办法，二取代的三种再换一个氢，各能得到几种？（两种模型都是 1、2、3 种。）那么还能靠什么把它们分开？提示用镜像分得开的异构体（三棱柱的二取代物分镜像时有 4 种）。

- **误区**：「种数就是总数除以 $|G|$」；「不动点集是一条轨道」。
- **留给别的节**：立方体的旋转群同构于 $S_4$ 归 `sylow-applications`；波利亚的带权计数不讲，一句旁白。
- **术语**：进表 `burnside-lemma` 伯恩赛德引理 Burnside's lemma。只加锚点：不动点集（`sylow` 另起一段自己定义，两节互不在链上）。
- **史料**：名字的来历 https://en.wikipedia.org/wiki/Burnside%27s_lemma 、https://encyclopediaofmath.org/wiki/Burnside_Lemma （说第二版删去了出处）。数独 https://pi.math.cornell.edu/~mec/Summer2009/Mahmood/Symmetry.html 。若尔当 https://www.doi.org/10.1090/S0273-0979-03-00992-3 。戈洛姆 https://fermatslibrary.com/s/combinatorial-proof-of-fermats-little-theorem 。三棱柱 https://en.wikipedia.org/wiki/Prismane 、https://oyc.yale.edu/node/847 。「镜像异构体是当年压垮三棱柱的理由」没查到，不这样写。
- **篇幅**：低。

### 3.2 `direct-products` 群的直积与中国剩余定理

**问题**：《孙子算经》：「今有物不知其数，三三数之剩二，五五数之剩三，七七数之剩二，问物几何？」三个余数怎样挑，都找得到这样的数。干支把十干和十二支配在一起，却永远配不出「甲丑年」。差在哪里？

**讲解主线**：
1. 定义（`def-direct-product`）：$G\times H$ 逐个分量相乘；验证成群；多个因子照样。边界情况：$G\times\{e\}\cong G$。`groups` p5（2）的四个元素的群就是 $\{1,-1\}\times\{1,-1\}$。
2. 定理（`thm-product-order`）：$g$、$h$ 的阶有限时，$\ord((g,h))=\operatorname{lcm}(\ord(g),\ord(h))$；有一个是无限阶，就是无限阶。用 `subgroups#thm-order` 和最小公倍数（`divisibility#def-lcm`）。
3. 定理（`thm-cyclic-product`）：$\Z_m\times\Z_n$ 是循环群当且仅当 $m$、$n$ 互素。所以 $\Z_{10}\times\Z_{12}$ 有 120 个元素，从甲子起一年走一步只走到 60 个。
4. 定理（`thm-crt`，中国剩余定理）：$n_1,\dots,n_k$ 两两互素，$N$ 是它们的积。则 $[a]_N\mapsto([a]_{n_1},\dots,[a]_{n_k})$ 是 $\Z_N\to\Z_{n_1}\times\dots\times\Z_{n_k}$ 的同构，**并且保持乘法**。用同余的话说：各个余数任意给，模 $N$ 恰有一个解。证明：良定义、单射（两两互素的数都整除，积也整除，由欧几里得引理归纳），两边元素一样多。
5. 怎样求解（`thm-crt-solution`）：找 $e_i$，模 $n_i$ 余 1、模别的余 0。$e_i$ 是其余各数之积乘它的乘法逆元，孙子的 70、21、15 就是它们。
6. 定理（`thm-phi-multiplicative`）：$m$、$n$ 互素时 $\Z_{mn}^\times\cong\Z_m^\times\times\Z_n^\times$，$\varphi(mn)=\varphi(m)\varphi(n)$；$\varphi(p^k)=p^k-p^{k-1}$。证明只要说明类可逆当且仅当各分量可逆。
7. 内直积（`def-internal-product`、`thm-internal-product`）：$H$、$K$ 都是 $G$ 的正规子群，$H\cap K=\{e\}$，$G$ 的每个元素都写得成 $hk$，则 $(h,k)\mapsto hk$ 是 $H\times K\to G$ 的同构。反过来直积里的两个因子也满足这三条。证明的关键是 $hkh^{-1}k^{-1}$ 既在 $H$ 又在 $K$。多个因子的条件写成：每个都正规，乘起来是 $G$，每个和前面几个之积只交于 $e$（`thm-internal-product-many`）。
8. 三条缺一不可：$D_3=\langle r\rangle\langle s\rangle$、交是 $\{e\}$，可 $\langle s\rangle$ 不正规，$D_3$ 不是阿贝尔群，而 $\Z_3\times\Z_2$ 是。
9. 兑现 `homomorphisms` p7：$\R\setminus\{0\}\cong\{1,-1\}\times\R_{>0}$，正负号和绝对值合起来不丢信息，说的就是这件事。复数的极坐标同理：$\C\setminus\{0\}\cong\R_{>0}\times S^1$（`isomorphism-theorems` p5（3）的射线和圆）。

**例题**：
- 例 1（物不知数）：照孙子的办法，$70\times2+21\times3+15\times2=233$，减去两个 105 得 23。再说清 70、21、15 从哪里来。
- 例 2（六边形雪花）：$D_6\cong D_3\times\Z_2$，两个因子是「每隔一个顶点取出的正三角形的对称」和 $\{e,r^3\}$。$D_4$ 拆不开：两个非平凡因子的阶只能是 2 和 4，都是阿贝尔群，积也是。

**图**：SVG，左边 $3\times5$ 的格子环面摊平，从 $(0,0)$ 起每步向右上走一格，15 步走遍；右边 $4\times6$ 的格子，走 12 步就回到起点，空着一半。

**题目**：
- p1（史）：玛雅人的两种历同时走，一种 260 天一轮，一种 365 天一轮。今天的这一对日子，要过多少个 365 天才第一次重现？$52$。
- p2：下面哪些是循环群？A $\Z_4\times\Z_9$；B $\Z_6\times\Z_{10}$；C $\Z_7\times\Z_{16}$；D $\Z_5\times\Z_5$；E $\Z_3\times\Z_4\times\Z_5$。
- p3（史）：《数书九章》「余米推数」：三箩米一样多，都被偷。三个贼各用自己的家什舀，一次 19 合、17 合、12 合，最后箩里各剩 1 合、14 合、1 合。每箩原有多少合？已知少于 3876 合。$3193$。核过：左箩用马杓（一升九合）舀，剩一合；中箩用木履（一升七合），剩一升四合；右箩用漆碗（一升二合），剩一合；答案三石一斗九升三合。
- p4（史）：斯卡利杰 1583 年定儒略周期，把 28 年、19 年、15 年三个轮回合在一起。公元 1 年在三个轮回里依次是第 10、第 2、第 4 年。它是大周期的第几年？$4714$。解答说：往回数，第 1 年是公元前 4713 年，历史上没有公元 0 年。三个余数在旧版《大英百科全书》里查到了，一致。
- p5（难）：证明 $\Z$、$\Q$（加法）、$\Z_{p^k}$ 都不是两个非平凡子群的内直积。办法是找出任意两个非平凡子群的公共元素。
- p6（难，史）：高斯《算术研究》问哪些 $n$ 使 $\Z_n^\times$ 是循环群。证明：$n=ab$，$a$、$b$ 互素且都大于 2 时不是。再证 $n$ 是 $k$ 个不同奇素数之积时，$x^2\equiv1\pmod n$ 恰有 $2^k$ 个解。
- p7（思考，史）：有人拿出一张落款「甲丑年」的地契。为什么一看就假？一般地，$x\equiv a\pmod m$、$x\equiv b\pmod n$ 什么时候有解，有解时有几个？秦九韶 1247 年处理的模数就常常不互素，他得先做什么？
- p8（思考，境）：桌上的卡片可以平移也可以绕一点转。每个动作都能写成「先转后平移」。平移全体、绕原点的转动全体各是子群，交只有不动，合起来是全部。这是内直积吗？「先走一步再转弯」和「先转弯再走一步」差在哪里？

- **误区**：「元素个数等于 $|H||K|$、交平凡，就是直积」；「模数不互素，方程组就无解」。
- **留给别的节**：一般理想的中国剩余定理归 `ideals`；有限阿贝尔群都拆成循环群归 `finite-abelian-groups`。
- **术语**：进表 `direct-product` 直积 direct product、`internal-direct-product` 内直积 internal direct product、`chinese-remainder-theorem` 中国剩余定理 Chinese remainder theorem（简介带「两两互素」）。
- **史料**：物不知数 https://www.ee.cityu.edu.hk/~gchen/pdf/ChineseRemainderTheorem.pdf ；余米推数（卷二第九问，器具、剩数、答案都在，是转述不是影印） https://www.diancang.xyz/guoxuezhishi/289/ ；儒略周期 https://tondering.dk/claus/cal/julperiod.php ，公元 1 年是 10、2、4 https://chestofbooks.com/reference/Encyclopedia-Britannica-2/Julian-Period.html ；玛雅历 https://maya.nmai.si.edu/calendar/calendar-system ；秦九韶用辗转相除解同余 https://mathshistory.st-andrews.ac.uk/Biographies/Qin_Jiushao/ 。
- **篇幅**：中。退路没有必要；`thm-internal-product-many` 的证明是归纳一步，不要省。

### 3.3 `solvable-groups` 可解群

**问题**：四个数 $a,b,c,d$ 随便换位置，$ab+cd$ 只取得到 3 个不同的值，拉格朗日 1770 年由此看出四次方程为什么能化成三次方程。换成五个数，能不能也造出一个只取 3 个或 4 个值的式子？鲁菲尼 1799 年说不能。为什么五个就不行？

**讲解主线**：
1. 例子先行：$S_4$ 可以一层层拆开，$\{e\}\subset V\subset A_4\subset S_4$，每一层的商群都能交换。$V$ 是三个「两两对调」连同 $e$，它在 $S_4$ 里正规，由 `symmetric-groups#thm-relabel` 直接看出。
2. 定义（`def-solvable-group`）：有有限的一串子群 $\{e\}=G_0\le G_1\le\dots\le G_n=G$，每个 $G_i$ 是 $G_{i+1}$ 的正规子群，商群 $G_{i+1}/G_i$ 是阿贝尔群。用正规列来定义，因为伽罗瓦对应给出的就是一串子群。只要求在后一个里正规，不要求在 $G$ 里正规。名字从解方程来，一句旁白。
3. 定义（`def-commutator`、`def-derived-subgroup`）：换位子 $[a,b]=aba^{-1}b^{-1}$；换位子群 $G'$ 是由全体换位子生成的子群。写明换位子之积不一定还是换位子，所以要「生成」。边界情况：$G$ 是阿贝尔群当且仅当 $G'=\{e\}$。方括号和剩余类、指数撞，换位子只在这一节这样记，每次写明。
4. 定理（`thm-derived-subgroup`）：$G'$ 正规；$N$ 正规时，$G/N$ 是阿贝尔群当且仅当 $G'\subseteq N$。`normal-subgroups` p8（1）证过一半，这里连 $G'$ 一起写全。
5. 定理（`thm-solvable-derived`）：令 $G^{(0)}=G$、$G^{(k+1)}=(G^{(k)})'$。$G$ 可解当且仅当某个 $G^{(k)}=\{e\}$。证明：由上一条对层数归纳，$G^{(k)}\subseteq G_{n-k}$；反过来换位子群的那一串就是一条。读法：可解就是反复取换位子群能取到底。
6. 定理（`thm-solvable-sub-quotient`）：可解群的子群、商群都可解。定理（`thm-solvable-extension`）：$N$ 正规，$N$ 和 $G/N$ 都可解，则 $G$ 可解。后一条用原像拼接两串，同构引 `isomorphism-theorems#thm-first-isomorphism`。两条都证全，稿子乙要用。
7. 关键的一步（`thm-three-cycle-commutator`）：$n\ge5$，$a,b,c,d,e$ 互不相同，则 $(a\ b\ c)=[(a\ b\ d),(a\ c\ e)]$。照先做右边的约定，脚本用 $1,2,3,4,5$ 验过。读法：要造一个 3-轮换，得有两个帮手 $d$、$e$，四个元素不够。
8. 定理（`thm-sn-not-solvable`）：$n\ge5$ 时，$S_n$、$A_n$ 都不可解。证明：每一层换位子群都含全部 3-轮换，永远到不了 $\{e\}$。旁白：$A_5$ 没有非平凡的正规子群，见 `sylow-applications`，这里不需要。

**例题**：
- 例 1：$D_n$ 可解；求 $D_n'$。$n$ 奇时是 $\langle r\rangle$，$n$ 偶时是 $\langle r^2\rangle$。
- 例 2（鲁菲尼，史）：五个变元的式子不能恰好取 3 个或 4 个值。$S_5$ 把这几个值换来换去，给出 $S_5\to S_3$ 或 $S_4$ 的同态（`group-actions` 不在链上，「换变元、换值、先后两次等于一次换完」当场验一句）。$A_5$ 的像既等于自己的换位子群，又可解，只能是 $\{e\}$。所以偶置换一个值也不动，值至多 2 个。这里要先说 $A_5'=A_5$：由第 7 条，$A_5'$ 含全部 3-轮换，而 $A_n$ 的元素都是 3-轮换之积（`permutation-parity` p6（1），讲解里照抄那几行证明）。

**图**：SVG，两座阶梯并排：$S_4\to A_4\to V\to\{e\}$，每级写商群的元素个数 $2,3,4$；$S_5\to A_5\to A_5\to\cdots$，第二级以后原地打转。

**题目**：
- p1：正十边形的对称组成 $D_{10}$，$D_{10}'$ 有几个元素？$5$。
- p2：下面哪些群可解？A $A_5$；B $D_{50}$；C $S_4$；D $S_6$；E $\Z_7\times S_3$。
- p3（史）：拉格朗日数过四个变元的式子取几个值。$(a+b)(c+d)$ 取几个？$(a-b)(c-d)$ 呢？四个变元看成互不相关。$(3,6)$。
- p4（史）：伽罗瓦研究素数次方程时，用到 $\Z_p$ 上形如 $x\mapsto ax+b$（$a\ne0$）的变换。$p=5$ 时这样的变换有几个？它们组成的群的换位子群有几个元素？$(20,5)$。
- p5（难）：证明有限的可解群有一串子群，相邻的商群都是素数阶循环群。
- p6（难，史）：巴林顿 1986 年证明，五个杯子换来换去就能算出一大类逻辑式。找两个 5-轮换，使换位子还是 5-轮换。由此给出一串只看 $x$、$y$ 的换法，$x$、$y$ 都真时换出一个 5-轮换，否则换回原样。再推广到 $n$ 个输入。
- p7（思考）：定义里只要求 $G_i$ 在 $G_{i+1}$ 里正规。改成在 $G$ 里正规，可解群会变少吗？去掉「正规」呢？去掉「有限的一串」呢？
- p8（思考，史）：鲁菲尼排除了 3 个和 4 个，$S_5$ 却有 20 个元素的子群（第 4 题的那种）。由它造一个只取 6 个值的式子。凯莱后来正用这样的六次方程判断五次方程解不解得出。为什么「只取 3 个值」能帮上四次方程，「取 6 个值」却帮不上一般的五次方程？

- **误区**：「阿贝尔群才可解」；「换位子的全体就是换位子群」（写成「不一定」）；「可解群的商群都能交换」。
- **留给别的节**：五次方程为什么没有求根公式归乙；单群归 `sylow-applications`。
- **术语**：进表 `solvable-group` 可解群 solvable group、`commutator` 换位子 commutator、`commutator-subgroup` 换位子群 commutator subgroup（也叫导群）。物理的对易子 `\comm` 是两回事，扫补标时排除。
- **史料**：鲁菲尼证过 $S_5$ 没有指数 3、4、8 的子群 https://m.mathnet.ru/eng/cheb1236 ；拉格朗日的三个值 https://courses.maths.ox.ac.uk/mod/resource/view.php?id=46765 ；凯莱的六次预解式 https://en.wikipedia.org/wiki/Resolvent_(Galois_theory) ；巴林顿 https://people.cs.umass.edu/~immerman/cs601/BarringtonThmLect.pdf 。
- **篇幅**：中。

### 3.4 `sylow` 西罗定理

**问题**：拉格朗日定理说，子群的元素个数整除群的元素个数。反过来却不行：$A_4$ 有 12 个元素，$6$ 整除 $12$，它偏偏没有 6 个元素的子群。哪些因数是保证取得到的？

**讲解主线**（证明路线：一条不动点的同余式贯穿到底，全用群作用）：
1. 定理（`thm-a4-no-six`）：$A_4$ 没有 6 个元素的子群。证明：指数为 2 的子群正规（`normal-subgroups` p5（1），讲解写过结论），商群只有两个元素，所以每个元素的平方都在里面。3-轮换都是平方，有 8 个，装不下。同一个理由顺带补上 `class-equation` p6 第 3 级提示末尾没证的一句：$S_4$ 的 12 个元素的子群含全部 3-轮换，由 `permutation-parity` p6（2），它就是 $A_4$。
2. 定义（`def-fixed-points`）：$P$ 作用在 $X$ 上，$X^P$ 是每个 $g\in P$ 都不挪动的点。定理（`thm-fixed-point-congruence`）：$|P|=p^k$、$X$ 有限，则 $|X|\equiv|X^P|\pmod p$。证明：大于 1 的轨道，元素个数都是 $p$ 的倍数。回看 `class-equation#thm-p-group-center`，那条定理就是共轭作用的情形。$k=0$ 也成立；`class-equation#def-p-group` 不把 $\{e\}$ 算作 $p$ 群，所以条件写「$|P|=p^k$，$k\ge0$」。
3. 定理（`thm-cauchy`，柯西定理）：素数 $p$ 整除 $|G|$，则 $G$ 有阶为 $p$ 的元素。证明照麦凯 1959 年：看乘起来是 $e$ 的 $p$ 元组，$\Z_p$ 转圈作用，总数是 $|G|^{p-1}$，不动的恰是 $(g,\dots,g)$、$g^p=e$。
4. 定义（`def-normalizer`）：$N_G(H)=\{g:gHg^{-1}=H\}$，$H$ 在它里面正规。定理（`thm-coset-fixed-points`）：$|H|=p^i$ 左乘作用在 $H$ 的左陪集上，不动的陪集恰好是 $N_G(H)/H$ 的元素，所以 $[G:H]\equiv[N_G(H):H]\pmod p$（$G$ 有限）。「左乘作用在陪集上」「用共轭作用在全体子群上」两种作用 `group-actions`、`class-equation` 都没讲过，第一次用到时各验一句是群作用。
5. 定义（`def-sylow-subgroup`）：$|G|=p^am$，$p\nmid m$，$p^a$ 个元素的子群叫西罗 $p$ 子群。$a=0$ 时就是 $\{e\}$，允许。
6. 定理（`thm-sylow-existence`，第一定理）：$p^i\mid|G|$ 就有 $p^i$ 个元素的子群；$i<a$ 时，每个 $p^i$ 个元素的子群都含在一个 $p^{i+1}$ 个元素的子群里，并在其中正规。证明：$p$ 整除 $[N_G(H):H]$，对商群用柯西定理，取原像。原像是子群、元素个数相乘，当场证两行。
7. 定理（`thm-sylow-conjugacy`，第二定理）：每个 $p^i$ 个元素的子群都含在给定的西罗 $p$ 子群的某个共轭里；西罗 $p$ 子群两两共轭。证明：让它作用在 $G/P$ 上，$[G:P]$ 不是 $p$ 的倍数，所以有不动的陪集。
8. 定理（`thm-sylow-count`，第三定理）：个数 $n_p=[G:N_G(P)]$ 整除 $m$，并且 $n_p\equiv1\pmod p$。证明：$P$ 用共轭作用在全体西罗子群上，不动的只有 $P$。推论（`thm-sylow-normal`）：$P$ 正规当且仅当 $n_p=1$。
9. 回到开头：保证取得到的是素数幂。旁白：可解群还能保证更多，霍尔 1928 年，不展开。

**例题**：
- 例 1：$S_4$ 的西罗子群。8 个元素的有 3 个，每个都是给正方形的顶点标上 1 到 4 以后的 $D_4$（「对称群」只指 $S_n$，别混）；3 个元素的有 4 个。逐个核对第三定理。
- 例 2：$S_5$ 的西罗 5 子群有 6 个，$S_5$ 用共轭把它们换来换去。

**图**：SVG，$S_4$ 的三个 8 元子群画成三个花瓣，公共部分是 $V$ 的 4 个元素；旁边三个标了 1 到 4 的正方形，说明每个是哪一个正方形的对称。

**题目**：
- p1：$|G|=72$。只凭第三定理，西罗 3 子群的个数可能是下面哪些？A $1$；B $2$；C $3$；D $4$；E $8$。
- p2：$S_7$ 有几个西罗 7 子群？$120$。解答顺带说：第三定理说 $120\equiv1\pmod7$，一般的素数 $p$ 给出 $(p-2)!\equiv1\pmod p$。
- p3：$60$ 个元素的群，西罗 5 子群不止一个。阶是 5 的元素有几个？$24$。
- p4（境）：8 支球队打淘汰赛，对阵表上每一处的上下两半对调都算同一张表。不同的对阵表有几张？$315$。这些对调组成 $S_8$ 的一个 $2^7$ 个元素的子群，正是西罗 2 子群，所以张数一定是奇数。
- p5（难）：证明 $N_G(N_G(P))=N_G(P)$。再证：含 $N_G(P)$ 的子群 $H$ 都满足 $N_G(H)=H$。
- p6（难，史）：维兰特 1959 年的证明。$G$ 左乘作用在它的全部 $p^a$ 元子集上。证明子集的个数不是 $p$ 的倍数，由此找到一个稳定子，恰有 $p^a$ 个元素。
- p7（思考，史）：西罗 1862 年讲课时就问：柯西的定理能不能从 $p$ 推到 $p$ 的幂？把讲解的证明照搬到 $6$ 上，第几步第一次说不通？要是有个 12 个元素的群恰好有 6 个元素的子群，定理有没有解释它？
- p8（思考，史）：把麦凯的 $p$ 元组换成 $n$ 元组，$n$ 整除 $|G|$ 但不是素数。推理在哪里坏了？用 $S_3$ 验算 $x^2=e$、$x^3=e$、$x^6=e$ 的解数，能看出什么规律？（弗罗贝尼乌斯证过解数是 $n$ 的倍数，这里不证。）

- **误区**：「西罗 $p$ 子群只有一个」；「$n_p$ 的条件算出好几个数，就都取得到」；「$p$ 群的子群才叫西罗子群」。
- **留给别的节**：判断单群、给群分类归 `sylow-applications`。
- **术语**：进表 `cauchy-theorem` 柯西定理 Cauchy's theorem（复分析的柯西定理另有 id，按意思选）、`normalizer` 正规化子 normalizer、`sylow-subgroup` 西罗子群 Sylow subgroup、`sylow-theorems` 西罗定理 Sylow theorems。
- **史料**：西罗 1858 到 1898 年在弗雷德里克斯哈尔德（今哈尔登）教中学，1862 年讲课时提出问题，1870 年已证出，1872 年发表 https://mathshistory.st-andrews.ac.uk/Biographies/Sylow/ ；麦凯 https://www.maths.tcd.ie/~bnick/McKay.pdf ；维兰特 https://notes.math.ca/en/?p=15905 。
- **篇幅**：高，约 110。第 6 到 8 条不能拆开。真超了先问，备选是把柯西定理和 $A_4$ 单独成节，但那半节没有自己的例题，不推荐。

### 3.5 `rings` 环的定义

**问题**：中学公式 $(a+b)^2=a^2+2ab+b^2$，换成矩阵就不对。钟面上 $3\times4$ 等于 0。整数、多项式、矩阵、剩余类都能加、能乘，哪些规矩是大家都有的，哪些得一样样查？

**讲解主线**：
1. 定义（`def-ring`）：集合 $R$ 上有加法、乘法：对加法是阿贝尔群；乘法满足结合律；有 $1$ 使 $1a=a1=a$；两边的分配律。为什么要两边：乘法不一定交换。
2. 约定写成一段（`def-ring-conventions`）：本领域的环都有 $1$，不要求交换，$1=0$ 也允许。有的书不要求 $1$，那样偶数全体也是环；读别的书先看这一条。弗伦克尔 1914 年第一次给抽象的环下公理就要求有 $1$，诺特 1921 年不要求，两种传统都从那时起。
3. 定理（`thm-ring-basic`）：$0a=a0=0$，$(-a)b=a(-b)=-(ab)$，$(-a)(-b)=ab$。推论：$1=0$ 当且仅当环只有一个元素，叫零环（`def-zero-ring`）。
4. 四个例子：$\Z$；$\Z_n$（`modular-arithmetic#thm-zn-operations`）；实系数多项式 $\R[x]$；$2\times2$ 矩阵 $M_2(\R)$（`matrices#thm-product-laws`，那里只对实数证）。例 2 和第 4 题的矩阵取自 $\Z_{26}$、$\Z_2$，要补一句：证明只用了系数的运算律，系数在任何交换环里都照样成立，记作 $M_2(R)$。交换环（`def-commutative-ring`）。$n=1$ 时 $\Z_1$ 是零环。
5. 子环（`def-subring`）：含 $R$ 的 $1$，对减法、乘法封闭。反例：$\{[0],[3]\}$ 在 $\Z_6$ 里自己成环，单位元是 $[3]$，不是子环。
6. 可逆元（`def-unit`）：有 $b$ 使 $ab=ba=1$，也叫单位；全体记作 $R^\times$。定理（`thm-units-group`）：$R^\times$ 对乘法成群。接上 `cosets-lagrange#def-unit-group`，那里的单位群就是 $R=\Z_n$ 的情形。「单位」和「单位元 $1$」不是一回事，全领域正文用「可逆元」。
7. 零因子（`def-zero-divisor`）：$a\ne0$，有 $b\ne0$ 使 $ab=0$ 或 $ba=0$。$0$ 不算零因子（有的书算）。定理（`thm-unit-not-zero-divisor`）：可逆元不是零因子。
8. 定理（`thm-zn-units-zero-divisors`）：$\Z_n$（$n\ge2$）的每个非零类，不是可逆元就是零因子。证明用 $\gcd$。反例：$\Z$ 里的 $2$ 两样都不是。
9. 环的直积（`def-product-ring`）：$R\times S$ 逐分量运算；$(1,0)(0,1)=(0,0)$。

**例题**：
- 例 1：$\Z_{12}$ 的 11 个非零类逐个分成可逆元和零因子；和 $\Z$、$\R[x]$ 比，后两者的可逆元分别是 $\pm1$、非零常数。
- 例 2（希尔密码，史）：希尔 1929 年把两个字母一组写成列，左乘一个模 26 的矩阵来加密。$\begin{pmatrix}3&3\\2&5\end{pmatrix}$ 能不能当密钥？求解密的矩阵 $\begin{pmatrix}15&17\\20&9\end{pmatrix}$。二阶矩阵可逆当且仅当 $ad-bc$ 在 $\Z_{26}$ 里可逆，直接用伴随的式子乘出来证，不引行列式（不在链上）。

**图**：SVG，$\Z_{12}$ 的乘法表涂色：结果是 $[0]$ 的格用强调色，结果是 $[1]$ 的格用另一种花纹；可逆元的行里每个元素各出现一次，零因子的行里有重复。

**题目**：
- p1：下面哪些是 $\R$ 的子环？A $\{a+b\sqrt2:a,b\in\Z\}$；B 全体偶数；C 分母（化到最简）是奇数的全体有理数；D $\{a+b\sqrt[3]2:a,b\in\Z\}$；E 全体非负实数。
- p2：$\Z_8\times\Z_9$ 有几个可逆元？$24$。
- p3（史）：弗伦克尔 1914 年第一次给环列公理时，比今天多要两条，都是管「不是零因子的非零元素」的。其中一条是：这样的元素都要可逆。只看这一条，下面哪些满足？（别写「照他的规矩哪些还算环」：另一条没核到原文，他的文章又只研究有零因子的环，$M_2(\R)$、$\Q$ 在他那里算不算说不准。）A $\Z$；B $\Z_{12}$；C $\R[x]$；D $M_2(\R)$；E $\Q$。答案 B、D、E，最普通的整数反而不满足。$M_2(\R)$ 用伴随的式子判：$ad-bc=0$ 而矩阵不是零时，它乘伴随矩阵得零，是零因子。
- p4：二阶矩阵的四个数都取自 $\Z_2$，共 16 个。可逆的有几个，零因子有几个？$(6,9)$。
- p5（难，史）：1843 年 10 月初，哈密顿每天下楼吃早饭，孩子都问他会不会乘三元数，他只能摇头。设 $1,i,j$ 之外没有别的方向，$i^2=j^2=-1$，乘法满足结合律、分配律，实数和谁都交换。把 $ij$ 写成 $a+bi+cj$，左乘 $i$，推出矛盾。加第四个方向 $k=ij$ 为什么就躲开了？
- p6（难，史）：布尔 1854 年在《思维规律》里用 $x\cdot x=x$ 刻画「选出一类东西」。证明：每个元素都满足 $x^2=x$ 的环里 $x+x=0$，并且乘法交换。再验证：一个集合的全部子集，加法取「恰在一个里面」、乘法取交，就是这样的环。
- p7（思考）：不要求 $1$ 会丢掉什么？拿全体偶数说：哪些定理照样成立，哪些连话都说不出来？怎样给没有 $1$ 的环添一个 $1$？
- p8（思考，境）：程序里 64 位的整数按 $\Z_{2^{64}}$ 运算。两个不是 0 的数相乘会不会得 0？什么样的数乘上去还能还原？为什么有的散列函数专挑奇数当乘数？

- **误区**：「环里非零元素都能约掉」；「子环就是对加、减、乘封闭的子集」（漏了 $1$）；「可逆元就是单位元」。
- **留给别的节**：没有零因子的环叫什么、为什么能约，归 `integral-domains`；环同态归 `ideals`。
- **术语**：进表 `ring` 环 ring、`commutative-ring` 交换环、`subring` 子环、`unit` 可逆元 unit、`zero-divisor` 零因子 zero divisor、`zero-ring` 零环。「环」字常见于「环路」「环面」「循环」，扫补标要排除。
- **史料**：弗伦克尔的那条公理、诺特不要求 $1$ https://ar5iv.arxiv.org/html/1404.0135 ；弗伦克尔多要的是两条、只管有零因子的环 https://ems.press/content/serial-article-files/45056 （克莱纳《从数到环》第 33 页）；希尔密码 https://en.wikipedia.org/wiki/Hill_cipher ；哈密顿的信 https://www.maths.tcd.ie/pub/HistMath/People/Hamilton/Letters/BroomeBridge.html ；布尔 1847 年写 $x^n=x$、1854 年改用 $x^2=x$ https://plato.stanford.edu/entries/boole/ （布尔的加法只管不相交的类，题里说明这里的加法是后人改的）。
- **篇幅**：中。

### 3.6 `finite-abelian-groups` 有限阿贝尔群的结构

**问题**：有 $1\,000\,000$ 个元素的阿贝尔群，不同构的一共只有 121 种。一张群表有一万亿格，怎么可能只有这么几种？

`proofPolicy` 保留文件头的 `sketch`（我替你定的）：按素数拆开、写法唯一这两条在讲解里证全，存在性里最长的一步放第 5 题，讲解写清思路。

**讲解主线**（群写加法）：
1. 定理（`thm-primary-decomposition`）：$|A|=p_1^{a_1}\cdots p_r^{a_r}$。记 $A(p)$ 为阶是 $p$ 的幂的元素全体，则 $A$ 是 $A(p_1),\dots,A(p_r)$ 的内直积。证明：由贝祖定理把 $1$ 写成各个 $\frac{|A|}{p_i^{a_i}}$ 的整系数组合，乘到 $x$ 上就拆开了。
2. 定理（`thm-cyclic-summand`）：每个元素的阶都是 $p$ 的幂的有限阿贝尔群里，取阶最大的 $a$，则有子群 $K$ 使整个群是 $\langle a\rangle$ 和 $K$ 的内直积。思路：商掉一个 $p$ 阶的小子群，归纳。证明见第 5 题。边界情况：取阶不是最大的 $a$ 就可能不行，$\Z_2\times\Z_4$ 里的 $([0],[2])$。
3. 定理（`thm-finite-abelian`）：每个有限阿贝尔群都同构于 $\Z_{q_1}\times\dots\times\Z_{q_s}$，各 $q_i$ 是素数的幂，不计次序由群定死。这些 $q_i$ 叫初等因子（`def-elementary-divisors`）。
4. 唯一性在讲解里证全（`thm-count-torsion`）：$\Z_{p^{e_1}}\times\dots\times\Z_{p^{e_s}}$ 里满足 $p^kx=0$ 的元素有 $p^{\min(e_1,k)+\dots+\min(e_s,k)}$ 个。数各层的个数，就倒推出全部 $e_i$。读法：群把自己的拆法写在各阶元素的个数里。
5. 不变因子（`def-invariant-factors`）：也可以写成 $\Z_{d_1}\times\dots\times\Z_{d_t}$，$d_1\mid d_2\mid\dots\mid d_t$，$d_1>1$，写法唯一。怎样从初等因子拼出来：各素数各挑最大的，拼成 $d_t$，再挑次大的。
6. 推论（`thm-exponent`）：最大的 $d_t$ 是某个元素的阶，每个元素的阶都整除它。乙的 `finite-fields` 可以拿它证非零元素成循环群。
7. 推论（`thm-abelian-converse-lagrange`）：阿贝尔群里拉格朗日定理倒过来也对，每个因数都有那么多元素的子群。

**例题**：
- 例 1：列出 72 个元素的阿贝尔群，6 种，两种写法各写一遍。
- 例 2：$\Z_{16}^\times$ 是哪一种？8 个元素，$[3]$ 的阶是 4，$[-1]$ 不在 $\langle[3]\rangle$ 里，所以是 $\Z_4\times\Z_2$。

**图**：SVG，$n=4$ 的 5 种拆法画成方格图，每种对应一个 $p^4$ 个元素的群；一行的格数是一个 $e_i$，前 $k$ 列的格数就是「$p^kx=0$ 的元素个数」的幂次。

**题目**：
- p1：$2^5\cdot3^2\cdot7$ 个元素的阿贝尔群有几种？$14$。
- p2：下面哪些和 $\Z_{12}\times\Z_{18}$ 同构？A $\Z_{216}$；B $\Z_6\times\Z_{36}$；C $\Z_3\times\Z_{72}$；D $\Z_2\times\Z_{108}$；E $\Z_4\times\Z_9\times\Z_6$。
- p3（境）：一个 64 个元素的阿贝尔群只留下一份点名册：满足 $2x=0$ 的有 8 个，$4x=0$ 的有 32 个。把它写成循环群的直积，从大到小填各个的元素个数。$(8,4,2)$。
- p4（史）：萨吕斯 1819 年发现，$2^{340}$ 除以 341 余 1，可 $341=11\times31$ 不是素数。与 341 互素的 300 个类里，像 2 这样满足 $a^{340}\equiv1$、替 341 作假证的有几个？已知 $\Z_{11}^\times\cong\Z_{10}$、$\Z_{31}^\times\cong\Z_{30}$。$100$，正好三分之一。
- p5（难，史）：克罗内克 1870 年给出第一个令人满意的证明，那时还没有通行的「群」的说法。补上讲解略去的第 2 条。给出提示：取阶最小的 $b\notin\langle a\rangle$，说明 $pb\in\langle a\rangle$，改出一个 $p$ 阶的 $c$，使 $\langle c\rangle$ 和 $\langle a\rangle$ 只交于 $0$，再商掉它归纳。
- p6（难）：$A$、$B$、$C$ 是有限阿贝尔群，$A\times C\cong B\times C$，证明 $A\cong B$。再给一个无限的反例：$C$ 是整数列全体，$A=\Z$，$B=\{0\}$。
- p7（思考，史）：凯莱是最早写下抽象群定义的人，1878 年却说 6 个元素的群有三种，把 $\Z_6$ 和 $\Z_2\times\Z_3$ 当成了两种。他错在哪里？同样的毛病会让 8 个、12 个、30 个元素的阿贝尔群各多数出几种？（把元素个数拆成大于 1 的因数之积，每种拆法算一种，依次多出 0、2、4 种。）两种标准写法各靠什么条件避免重复？
- p8（思考，境）：RSA 的技术标准里，解密用的数模的是 $\operatorname{lcm}(p-1,q-1)$，教科书常写 $(p-1)(q-1)$。用 $\Z_{55}^\times$ 说明两种都对；$e=3$ 时两种各给出哪个最小的 $d$（$7$ 和 $27$）？短一些有什么好处？

- **误区**：「阶相同的阿贝尔群同构」；「不变因子和初等因子的个数一样」；「任取一个循环子群，都能当一个直积因子」。
- **留给别的节**：无限的有限生成阿贝尔群不讲，一句旁白。
- **术语**：进表 `elementary-divisor` 初等因子 elementary divisor、`invariant-factor` 不变因子 invariant factor。若尔当标准形不用这两个词，查过没有撞。
- **史料**：克罗内克 1870（证明的转述见斯蒂尔韦尔的书） https://en.wikipedia.org/wiki/Finitely_generated_abelian_group ；凯莱 1878 年的错 https://kconrad.math.uconn.edu/blurbs/grouptheory/groupsorder4and6.pdf ；萨吕斯 https://oeis.org/wiki/Sarrus_numbers ；RSA 标准 https://datatracker.ietf.org/doc/html/rfc8017 （$\lambda(n)=\operatorname{LCM}$ 的写法在它前一版 RFC 3447 里核到，写稿时在 8017 的正文再看一眼）。
- **篇幅**：中。

### 3.7 `sylow-applications` 用西罗定理分析有限群

**问题**：1832 年 5 月 29 日，决斗前夜，伽罗瓦在给舍瓦利耶的信里写道：拆不开的群里，除了素数个元素的，最小的有 60 个元素。他没有写理由。凭元素个数，怎么能断定 60 以下的群都拆得开？

**讲解主线**：
1. 定义（`def-simple-group`）：不只有 $e$、并且除 $\{e\}$ 和自己以外没有正规子群的群叫单群。为什么起名：没有更小的商可取，像素数。边界情况：阿贝尔的单群恰好是素数阶循环群（`thm-abelian-simple`，当场证）。$p$ 群只有 $p$ 个元素时才单，因为中心正规（`class-equation#thm-p-group-center`）。
2. 工具一，算个数：$n_p\equiv1$、$n_p\mid m$ 只剩 1 时，西罗 $p$ 子群正规（`sylow#thm-sylow-normal`）。
3. 定理（`thm-order-pq`）：$p<q$ 是素数，$|G|=pq$。西罗 $q$ 子群正规，所以 $G$ 不是单群；$p\nmid q-1$ 时 $G\cong\Z_{pq}$。用 `direct-products#thm-internal-product` 和 `#thm-cyclic-product`。
4. 工具二，数元素：$q$ 阶子群两两只交于 $e$（`cosets-lagrange` p5），个数一多就把元素占满。用在 30（$20+24>30$）、56（$48+8$）。条件写明：只对恰有 $q$ 个元素的西罗子群这样数。
5. 工具三，去作用（`thm-index-embedding`）：单群 $G$ 有指数 $k>1$ 的子群，则 $|G|$ 整除 $k!$。左乘作用在陪集上给出 $G\to S_k$ 的同态（「一个作用给出一个到置换群的同态」链上没有哪一节讲过，当场证两行，第 5 题也要用），核正规，只能是 $\{e\}$。用在 12、24、36、48。
6. 定理（`thm-under-sixty`）：元素少于 60 个、又不是素数阶的群都不是单群。用三样工具列一张表：素数幂、$n_p$ 只能是 1、30 和 56、12、24、36、48。脚本核过，60 以下只剩这六个数要另想办法。
7. 定理（`thm-a5-simple`）：$A_5$ 是单群。证明：先求 $A_5$ 的共轭类，元素个数是 $1,12,12,15,20$；正规子群是含 $e$ 的几个类之并（`class-equation` p6（1），讲解重写一句理由），元素个数又整除 60，凑不出别的数。各类的大小用 `class-equation#thm-class-size` 算：$S_5$ 里的中心化子有没有奇置换，决定这一类在 $A_5$ 里分不分成两半。
8. 定理（`thm-all-sylow-normal`）：每个西罗子群都正规的有限群，是它们的直积。
9. 旁白：60 是第一个，下一个是 168，霍尔德 1892 年查到 200。

**例题**：
- 例 1：15 个元素的群只有 $\Z_{15}$ 一种；21 个元素的却还有不能交换的一种，用 $\Z_7$ 上的 $x\mapsto ax+b$（$a=1,2,4$）造出来。
- 例 2：56 个元素的群不是单群，完整数一遍。

**图**：SVG，足球（截角二十面体）画三根轴：过五边形中心、过六边形中心、过棱的中点，各写转角。旁边一行写 $A_5$ 的类 $1,12,12,15,20$。不写每种旋转有几个、每种轴有几根，那是第 4 题要数的。

**题目**：
- p1：下面哪些元素个数的群只有循环群一种？A $15$；B $33$；C $21$；D $39$；E $35$。
- p2：21 个元素、不是循环群的群里，阶是 3 的元素有几个？$14$。
- p3（史）：克莱因 1879 年研究一条曲线时遇到 168 个元素的单群。只凭 168 和「单」，它有几个阶是 7 的元素？$48$。
- p4（境）：足球的旋转群有 60 个元素。它的西罗 2 子群、西罗 3 子群、西罗 5 子群各有几个？从转轴数。$(5,10,6)$。
- p5（难）：骰子的 24 个旋转挪动 4 条体对角线。证明这给出立方体的旋转群到 $S_4$ 的同构。`class-equation` p8 只说了「这不是巧合」，这里补上。
- p6（难）：证明 $p^2q$ 个元素的群（$p$、$q$ 是不同的素数）都不是单群。
- p7（思考，史）：伽罗瓦写下「60」时，还没有西罗定理。今天证「60 以下没有」和证「60 确实有一个」，用的办法为什么完全不同？信里只写了结论，要相信它，你最想先核哪一步？
- p8（思考，史）：1021 是素数，1021 个元素的群只有一种。1024 个元素的群却有 $49\,487\,367\,289$ 种；2021 年才查出以前公布的数少了 1867 种。为什么 2 的高次幂会有这么多？从「中心不平凡」「处处能商掉一个 2 阶子群」说说，这时西罗定理为什么一点忙也帮不上？

- **误区**：「$n_p$ 可以大于 1，就说明不正规」；「不是单群就是直积」（$S_3$）；「$A_n$ 都是单群」（$A_4$ 有 $V$）。
- **留给别的节**：$S_5$ 不可解在 `solvable-groups`，同一波，只当旁白；一般的 $A_n$（$n\ge5$）是单群只说结论，写明这里不证。
- **术语**：进表 `simple-group` 单群 simple group。
- **史料**：伽罗瓦的信 https://wrap.warwick.ac.uk/id/eprint/181131 （斯图尔特专门写文章补了一个伽罗瓦可能的证明；他没有证 $A_n$ 是单群 https://ems.press/content/book-chapter-files/20739 ）；霍尔德、科尔查到 660 https://www.ams.org/bull/1893-03-03/S0002-9904-1893-00178-X/S0002-9904-1893-00178-X.pdf ；1024 https://www.tandfonline.com/doi/full/10.1080/00927872.2021.2006680 （旧数 49 487 365 422，差 1867）。克莱因 1879 年没有单独核。
- **篇幅**：中偏高。第 6 条的表写成表格，不逐个写段落。

### 3.8 `integral-domains` 整环与域

**问题**：解 $x^2+2x-3=0$，中学的办法是分解成 $(x-1)(x+3)=0$，于是 $x=1$ 或 $x=-3$。在 $\Z_{35}$ 里照做，会漏掉一半的解。「两个数相乘得 0，必有一个是 0」凭什么成立？

**讲解主线**：
1. 定义（`def-integral-domain`）：交换环，$1\ne0$，两个非零元素之积不是 0。和 `rational-construction` p8（4）逐条对上，写一句：那里问的「要照样造得出分数，数系得满足什么」，答案就是它。边界情况：零环不是整环；$\R\times\R$ 不是。有的书不要求交换或 $1\ne0$。
2. 定理（`thm-domain-cancellation`）：整环里 $ab=ac$、$a\ne0$ 推出 $b=c$。
3. 定义（`def-field`）：交换环，$1\ne0$，每个非零元素都可逆。例子：$\Q$、$\R$、$\C$、$\{a+b\sqrt2:a,b\in\Q\}$。（复分析的 `complex-numbers` 不在这一节的链上：$\C$ 只当旁例并链过去；第 7 题要用的「$i^2=-1$」写进题干。）定理（`thm-field-is-domain`）：域都是整环；反过来 $\Z$ 不行。
4. 定理（`thm-finite-domain-field`）：有限整环都是域。证明：$a\ne0$ 时 $x\mapsto ax$ 把不同的元素送到不同的元素，元素只有有限个，所以取遍，其中有 1。
5. 定理（`thm-zn-field`）：$\Z_n$ 是整环，当且仅当是域，当且仅当 $n$ 是素数。$n=1$ 是零环，不算。
6. 和线性代数接上：[线性代数](lesson:math.linear-algebra.vector-spaces)只对实数、复数说过话。消元、基、维数的证明只用四则运算和「非零数可除」，所以系数换成任何域都成立。这里只说明，不立定理；正式用在 `field-extensions`。已写的小节没有「数域」一词，别引进。
7. 定义（`def-characteristic`）：$n$ 个 $1$ 相加得 0 的最小正整数 $n$；没有就是 $0$。定理（`thm-characteristic`）：整环的特征是 0 或素数。例子：$\Z_n$ 的特征是 $n$。
8. 定理（`thm-freshman-dream`）：特征是素数 $p$ 的交换环里 $(a+b)^p=a^p+b^p$。证明：$1\le k\le p-1$ 时 $p$ 整除 $\binom pk$，用欧几里得引理。
9. 定理（`thm-wilson`，威尔逊定理）：$p$ 是素数，$(p-1)!\equiv-1\pmod p$。证明：$\Z_p$ 是整环，$x^2=1$ 只有 $\pm1$，其余的元素和逆元两两配对。
10. 旁白两句：每个整环都能照 `rational-construction` 的办法造出分数，得到一个域，叫分式域，证明见第 6 题；四元数去掉了交换，非零元素仍都可逆，不算域。

**例题**：
- 例 1：$\{a+b\sqrt2:a,b\in\Q\}$ 是域，求 $3+\sqrt2$ 的逆。中学的「分母有理化」就是在这里求逆元。
- 例 2（找相同图案的卡牌，境）：一副游戏牌，任意两张恰好有一个相同的图案。用 $\Z_7$ 造：平面有 49 个点，直线 $y=ax+b$ 有 49 条，竖线 7 条。再给 8 个方向各添一个点，这 8 个点合成最后一条线。得 57 张、每张 8 个图案。两条不平行的线恰好交于一点，靠的是 $a-a'$ 可逆。市面上的 Dobble 用了 55 张。

**图**：SVG，左边 $\Z_5$ 的 $5\times5$ 格点画两条直线，恰有一个公共点；右边 $\Z_6$ 的格点画 $y=3x$ 和 $y=0$，有 3 个公共点。

**题目**：
- p1：下面哪些是整环？A $\Z_{97}$；B $\Z_{91}$；C $\{a+b\sqrt2:a,b\in\Z\}$；D $\R\times\R$；E $\R[x]$。
- p2：$\Z_4\times\Z_6$ 的特征是多少？$12$。
- p3（史）：沃林 1770 年公布威尔逊定理时说，证明一定很难，因为没有表示素数的记号。用这条「难」定理求 $98!$ 除以 101 的余数。$50$。
- p4：求开头的方程 $x^2+2x-3=0$ 在 $\Z_{35}$ 里的全部解，从小到大填代表元（0 到 34）。$(1,11,22,32)$。讲解不写出这四个数。
- p5（难，史）：欧拉 1736 年第一次公开证明费马小定理，没有用群。照他的路子，由 $(a+1)^p$ 证 $a^p\equiv a\pmod p$。再说明 $p$ 换成 4、6 各坏在哪一步。
- p6（难）：设 $D$ 是整环。在 $D\times(D\setminus\{0\})$ 上照有理数的样子造出一个域，并说明 $D$ 是它的子环。写全传递性、运算良定义两处哪里用到整环。
- p7（思考，史）：能不能给 $\Z_p$ 排个大小，使「两个正数相加、相乘仍是正数，每个非零数恰好是正数或它的相反数是正数」？$\C$ 呢？施泰尼茨 1910 年把特征 0 和特征 $p$ 分开讲，这道题怎样说明两边不是一个世界？
- p8（思考，史）：欧拉 1782 年问，36 名军官来自 6 个团、6 种军衔，能不能排成 $6\times6$ 的方阵，使每行每列团和军衔都不重复？塔里 1900 年靠穷举证明不能。$n$ 是奇素数时用 $\Z_n$ 怎样排得出？（$n=2$ 排不出，$\Z_2$ 只有一个非零元素，凑不出两个不同的斜率。）$\Z_6$ 不是域，这算不算证明了 6 不行？$n=4$ 排得出，可 $\Z_4$ 也不是域。

- **误区**：「整环里非零元素都可逆」；「特征是 $p$ 的环就是 $\Z_p$」；「$\Z_4$ 不是域，所以没有 4 个元素的域」（只说有，见 `finite-fields`）。
- **留给别的节**：$-1$ 是不是平方归 `unique-factorization`；有限域有多少个元素归乙。
- **术语**：进表 `integral-domain` 整环 integral domain、`field` 域 field、`characteristic` 特征 characteristic（线性代数的「特征值」「特征多项式」是别的意思，排除）、`wilson-theorem` 威尔逊定理 Wilson's theorem、`fraction-field` 分式域 field of fractions。物理的「场」英文也是 field，中文不撞。
- **史料**：沃林和高斯的话 https://arxiv.org/pdf/0711.3879 ；欧拉 1736 https://scholarlycommons.pacific.edu/euler-works/54/ ；三十六军官 https://old.maa.org/node/116661 ；Dobble https://en.wikipedia.org/wiki/Dobble ；施泰尼茨 1910 https://mathshistory.st-andrews.ac.uk/Biographies/Steinitz/ 。
- **篇幅**：中。

### 3.9 `ideals` 理想与商环

**问题**：弃九法把 9 的倍数统统看成 0，加法、乘法照算不误。要是把「小于 100 的数」统统看成 0 呢？马上就乱了。把哪些数看成 0，算术才不会出毛病？

**讲解主线**：
1. 先并排：群里要陪集能相乘，$N$ 得正规；环里加法是阿贝尔群，陪集 $a+I$ 总能相加，难处全在乘法。换代表元，$(a+x)(b+y)=ab+ay+xb+xy$，要 $ay$、$xb$ 都落在 $I$ 里。
2. 定义（`def-ideal`）：$I$ 是 $R$ 的加法子群，并且 $r\in R$、$x\in I$ 时 $rx$、$xr$ 都在 $I$ 里。边界情况：$\{0\}$ 和 $R$ 总是理想；含 1（或任何可逆元）的理想就是 $R$，所以理想一般不是子环。不交换的环里只管一边的叫左理想，一句，不用。
3. 来历：库默尔 1844 到 1847 年发现有的数系分解不唯一，就设想出一些「理想的数」来补救，自己打比方说像化学里分离不出来的基。戴德金 1871 年把一个数换成它的全体倍数：集合总是有的，数未必有。名字由此而来。$\Z[\sqrt{-5}]$ 的例子留给 `unique-factorization`。
4. 定义（`def-principal-ideal`）：交换环里 $(a)=\{ra:r\in R\}$ 是主理想；$(a,b)=\{ra+sb\}$ 是由 $a$、$b$ 生成的理想（`def-generated-ideal`）。定理（`thm-ideals-of-z`）：$\Z$ 的理想都是 $(n)$，$n\ge0$ 时只有一种写法；$a$、$b$ 不全为 0 时 $(a,b)=(\gcd(a,b))$。证明和贝祖定理一样，取最小正数。
5. 理想的和、交、积（`def-ideal-operations`）。积是有限个 $xy$ 之和，不只是 $xy$。
6. 定理（`thm-quotient-ring`）和定义（`def-quotient-ring`）：$I$ 是加法子群时，$(a+I)(b+I)=ab+I$ 良定义，当且仅当 $I$ 是理想；这时 $R/I$ 是环。$\Z/(n)$ 就是 $\Z_n$。后面配一张表：正规子群和理想、商群和商环、各查什么。
7. 定义（`def-ring-homomorphism`）：保持加法、乘法，把 1 送到 1。最后一条不能省：$x\mapsto(x,0)$ 是 $\Z\to\Z\times\Z$ 的反例。核仍叫核（`def-ring-kernel`），是理想（`thm-ring-kernel`）。环同构。
8. 定理（`thm-ring-first-isomorphism`）：$\varphi:R\to S$ 是环同态，则 $R/\ker\varphi\cong\im\varphi$。证明引 `homomorphisms`、`normal-subgroups` 已有的步子：加法那一半照群的写，只新验乘法。`isomorphism-theorems` 不在链上，只当旁白说「和群的那条同一个模子」。
9. 定理（`thm-crt-ideals`，环的中国剩余定理）：$R$ 交换，$I+J=R$，则 $I\cap J=IJ$，$R/(I\cap J)\cong R/I\times R/J$。证明：由 $u+v=1$ 造出要的元素。多个两两互素的理想归纳。推论（`thm-crt-zn-ring`）：$m$、$n$ 互素时 $\Z_{mn}\cong\Z_m\times\Z_n$ 是环同构。`direct-products` 也不在链上，旁白链过去。

**例题**：
- 例 1（末三位）：$376^2=141376$，末三位不变。$\Z_{1000}\cong\Z_8\times\Z_{125}$，$x^2=x$ 在 $\Z_8$、$\Z_{125}$ 里各只有 0、1 两个解，所以一共四个：$0,1,376,625$。
- 例 2（RSA 解密的快法，境）：模 $n=pq$ 的解密，拆成模 $p$、模 $q$ 各做一次再拼回去，是标准里写明的做法。用 $n=55$ 走一遍，说清每一步是这条同构的哪个方向。

**图**：SVG，$\Z$ 的理想按包含画：$(1)$ 在最上，$(2),(3),(5)$，再 $(4),(6),(9),(10)$，$(12)$；线条往下是「更小的理想、更大的数」。

**题目**：
- p1：下面都是 $\Z[x]$（整系数多项式环）的子集，哪些是理想？A 全体常数；B 常数项为 0 的；C 常数项是偶数的；D 最高次项系数是偶数的，连同 0；E 在 $1$、$2$ 处的值都是 0 的。
- p2：$\Z$ 里 $I=(12)$、$J=(18)$。$I+J$、$I\cap J$、$IJ$ 各由哪个正整数生成？$(6,36,216)$。
- p3（境）：$24^3=13824$，末两位还是 24。00 到 99 里，立方以后末两位不变的有几个？$9$（$0,1,24,25,49,51,75,76,99$）。陷阱：模 4 时 2 不行，不是每个素数幂都给出三个解这么现成。
- p4（史）：1955 年，捷克的瓦拉赫和斯沃博达设想一种计算机，数只存除以几个互素的数的余数，乘法各算各的，不用进位。取 99、100、101。两个数存成 $(24,23,22)$ 和 $(13,67,22)$，已知积小于 999900，求积。$561741$。
- p5（难）：证明 $R/I$ 的理想和 $R$ 中含 $I$ 的理想一一对应。用它数出 $\Z_{360}$ 有几个理想（24 个）。
- p6（难）：证明 $M_2(\R)$ 的理想只有 $\{0\}$ 和自己。它有零因子，非零元素也不都可逆，说说「理想少」和「能除」为什么不是一回事。
- p7（思考，史）：戴德金用「全体倍数」代替一个数。在 $\Z$ 里，$a$ 整除 $b$ 变成了哪两个集合的哪种关系？最大公因数、最小公倍数、互素各变成什么？为什么 $a$ 和 $-a$ 分不开了反而是好事？
- p8（思考，史）：柯西 1847 年想把虚数赶出去：不提 $\sqrt{-1}$，只说「实系数多项式，相差 $x^2+1$ 的倍数就算一样」。证明每一类恰有一个 $a+bx$，写出乘法。他把虚数赶走了吗？换成 $x^2-1$ 也照做，得到的数系里 $(x-1)(x+1)$ 是什么？

- **误区**：「理想就是子环」；「$I$ 对乘法封闭就行」（要吸收整个 $R$）；「环同态自动把 1 送到 1」。
- **留给别的节**：商环什么时候是整环、是域，域只有两个理想，都归 `maximal-ideals`；$F[x]/(f)$ 的一般说法也归那里。第 8 题只用实系数多项式的次数，不提带余除法的定理。
- **术语**：进表 `ideal` 理想 ideal、`principal-ideal` 主理想 principal ideal、`quotient-ring` 商环 quotient ring、`ring-homomorphism` 环同态 ring homomorphism、`ring-isomorphism` 环同构。「理想」在物理里到处是形容词（理想气体、理想情形），扫补标只认名词用法。
- **史料**：库默尔、戴德金 https://mathshistory.st-andrews.ac.uk/HistTopics/Ring_theory/ ；化学基的比方、「不只是为了费马大定理」https://arxiv.org/pdf/1108.6066 ；柯西 1847 https://arxiv.org/pdf/1904.05927 、https://halshs.archives-ouvertes.fr/halshs-01351691v1/file/Boucard_2013_Cauchy_Formes_quadratiques.pdf ；余数计算机 https://drum.lib.umd.edu/bitstream/1903/28283/1/1484631.pdf ；RSA 的拼法 https://datatracker.ietf.org/doc/html/rfc8017 。
- **篇幅**：高，约 115。真超了，第 5 条并进第 4 条，积的例子放第 2 题。

### 3.10 `polynomial-rings` 多项式环与带余除法

**问题**：银行金库的密码分给 5 位经理，要求任意 3 人凑在一起就能打开，任意 2 人凑在一起却一点线索也没有。不给锁配几十把钥匙，只发 5 个数，办得到吗？

**讲解主线**：
1. 定义（`def-polynomial-ring`）：$R$ 是交换环，$R[x]$ 的元素是形式的 $a_0+a_1x+\dots+a_nx^n$，系数逐项相等才算相等；加法、乘法照中学。为什么强调「形式」：$\Z_2$ 上 $x^2+x$ 在两个点上都取 0，却不是零多项式。代入 $a$ 得 $f(a)$，$(f+g)(a)$、$(fg)(a)$ 照样算（`thm-substitution`；它是环同态，名字留给 `ideals`）。
2. 次数（`def-degree`）：最高次的非零系数在第几次；**零多项式没有次数**。首项系数，首一。
3. 定理（`thm-degree-product`）：$R$ 是整环，$f,g\ne0$，则 $\deg(fg)=\deg f+\deg g$。推论（`thm-polynomial-domain`）：$R[x]$ 也是整环，可逆元就是 $R$ 的可逆元。反例：$\Z_4$ 上 $(1+2x)^2=1$。
4. 定理（`thm-polynomial-division`，带余除法）：$F$ 是域，$g\ne0$，则有唯一的 $q$、$r$ 使 $f=qg+r$，$r=0$ 或 $\deg r<\deg g$。和整数并排列表：大小换成次数，哪一步要除以首项系数。补一句：$R$ 是任意交换环、$g$ 首一时照样成立，证明一字不改，给 $\Z[x]$ 用。
5. 定理（`thm-root-factor`）：$f(a)=0$ 当且仅当 $x-a$ 整除 $f$；余式就是 $f(a)$。$R$ 是任意交换环都对。
6. 定理（`thm-root-count`）：整环上 $n$ 次多项式至多 $n$ 个不同的根。$\Z_8$ 里 $x^2-1$ 有四个根，不是整环。推论（`thm-polynomial-identity`）：次数都不超过 $n$，在 $n+1$ 个不同点取值相同，就是同一个多项式。
7. 定理（`thm-interpolation`，拉格朗日插值）：$F$ 是域，$n+1$ 个不同的点上任意指定值，恰有一个次数不超过 $n$ 的多项式（或零多项式）取到。线性代数 `kernel-image` p7、`dual-space:212` 对实数讲过，不在链上，旁白链过去。
8. 最大公因式（`def-polynomial-gcd`）：首一。定理（`thm-polynomial-bezout`）：辗转相除求得出，并且是 $uf+vg$ 的样子。照整数的证明走，重数一遍为什么会停。

**例题**：
- 例 1（分享秘密，史）：沙米尔 1979 年的办法。取 $\Z_{17}$ 上的二次多项式 $13+10x+2x^2$，常数项是秘密，发出 $f(1),\dots,f(5)=8,7,10,0,11$。用前三个还原秘密。再说明只有两个数时，17 种秘密各配得出一个多项式，一点也没有泄露。
- 例 2：在 $\Q[x]$ 里求 $f=x^4+x^3+2x^2+x+1$ 和 $g=x^4-1$ 的最大公因式，并写成组合。$f=g+(x^3+2x^2+x+2)$，再除一次得 $g=(x-2)(x^3+2x^2+x+2)+3(x^2+1)$，$3(x^2+1)$ 整除 $x^3+2x^2+x+2$。所以最大公因式是 $x^2+1$，$3(x^2+1)=-(x-2)f+(x-1)g$，两边除以 3。最后要除以 3，正好说明为什么规定首一、为什么要在域上做。

**图**：function-plot，实数上过三个定点的抛物线，和只过前两个点的一族抛物线（滑块换第三个点的高度），常数项跟着滑块取遍各值。图注写明实际用的是 $\Z_p$，这里用实数画样子。

**题目**：
- p1：$\Z_5[x]$ 里，$x^{2026}+x+1$ 除以 $x-3$ 的余式是几（0 到 4）？$3$。
- p2：$x^2+x$ 在 $\Z_6$ 里有几个根？$4$。
- p3（史）：彼得森和布朗 1961 年给出循环冗余校验。把 $110101$ 看成 $\Z_2$ 上的多项式 $x^5+x^4+x^2+1$，乘 $x^3$ 后除以 $x^3+x+1$，余式的三个系数从高到低就是校验位。填三位数。$(1,1,1)$。
- p4（史）：里德和所罗门 1960 年用多项式的值来防错。$\Z_{11}$ 上一个一次多项式 $f$，常数项是口令。五个人报出 $f(1),\dots,f(5)$ 是 $0,4,2,1,5$，其中恰有一个人报错。是第几个，口令是几？$(3,7)$。
- p5（难，史）：拉格朗日的办法证威尔逊定理。已知 $\Z_p$ 里每个 $a$ 都有 $a^p=a$。证明 $x^{p-1}-1=(x-1)(x-2)\cdots(x-(p-1))$，比较常数项。再比较 $x^{p-2}$ 的系数，$p\ge3$ 时得到什么？
- p6（难）：证明域 $F$ 有无穷多个元素时，多项式由它的值定死；$F$ 有 $q$ 个元素时，任意一个 $F\to F$ 的映射都是多项式给出的，两个多项式给出同一个映射当且仅当相差 $\prod_{a\in F}(x-a)$ 的倍数。
- p7（思考，境）：校验用的除式常常含因式 $x+1$。说明这时凡是错了奇数个比特都查得出。除式是 $n$ 次、常数项不为 0，连着一段长不超过 $n$ 的错为什么也都查得出？什么样的错会漏网？
- p8（思考，史）：斯蒂文 1585 年发现，多项式也能照欧几里得的办法求公因式。整数的办法靠「余数越来越小」，多项式靠什么？搬到 $\Z[x]$ 上，$x^2+1$ 除以 $2x$ 卡在哪里？改成只许除首一的，又丢掉什么？

- **误区**：「值处处相同就是同一个多项式」；「没有根就分解不了」（$(x^2+1)^2$）；「$n$ 次多项式有 $n$ 个根」。
- **留给别的节**：$F[x]$ 的理想都是主理想归 `euclidean-domains`；不可约归 `irreducibility`；形式导数、重根归乙。校验码、纠错码怎样实现归计算机 `information-theory`。
- **术语**：进表 `polynomial-ring` 多项式环 polynomial ring、`polynomial-degree` 多项式的次数 degree、`polynomial-gcd` 最大公因式 greatest common divisor of polynomials、`lagrange-interpolation` 拉格朗日插值。
- **史料**：沙米尔 https://en.wikipedia.org/wiki/Shamir%27s_secret_sharing ；里德和所罗门 https://sites.math.rutgers.edu/~zeilberg/akherim/reed.pdf ；彼得森 https://en.wikipedia.org/wiki/W._Wesley_Peterson ；拉格朗日证威尔逊定理 https://old.maa.org/sites/default/files/images/upload_library/46/Barnett_TRIUMPHS_MiniPSPs/MiniPSP_LagrangeAlternateProofOfWilsons_2023_10_18.pdf 。斯蒂文 1585 年的《算术》用反复相除求两个多项式的公因式，只查到一句转述 https://wikiwand.com/en/quotes/Simon_Stevin ，写稿时再查。
- **篇幅**：中偏高。

### 3.11 `maximal-ideals` 素理想、极大理想与域

**问题**：给实数添一个平方等于 $-1$ 的新数，得到的数系能做除法。添一个平方等于 $1$（又不是 $\pm1$）的，或者平方等于 $0$（又不是 $0$）的，就不能。规定一条就多出一个数系，凭什么有的是域，有的不是？

**讲解主线**：
1. 三种规定就是三个商环：$\R[x]$ 模 $(x^2+1)$、$(x^2-1)$、$(x^2)$。
2. 定理（`thm-polynomial-quotient`）：$F$ 是域，$f\in F[x]$，$\deg f=n\ge1$。$F[x]/(f)$ 的每个类恰有一个次数小于 $n$ 的代表元（或 0）；$F$ 的元素各自成类、互不相同，所以 $F$ 看成它的子环；记 $\alpha=x+(f)$，则 $f(\alpha)=0$。用 `polynomial-rings#thm-polynomial-division`。读法：$F[x]/(f)$ 就是在 $F$ 里添一个满足 $f(\alpha)=0$ 的数。
3. $\R[x]/(x^2+1)$ 的乘法就是复数的乘法，所以同构于 $\C$（`thm-complex-as-quotient`）。复分析不在链上，这里只拿「$a+bi$ 按 $i^2=-1$ 相乘」当复数的定义。
4. 定义（`def-prime-ideal`）：以下环都交换。$P\ne R$，$ab\in P$ 推出 $a\in P$ 或 $b\in P$。定理（`thm-prime-quotient`）：$R/P$ 是整环当且仅当 $P$ 是素理想。边界情况：$(0)$ 是素理想当且仅当 $R$ 是整环；$R$ 自己不算素理想，正对应整环要 $1\ne0$。
5. 定义（`def-maximal-ideal`）：$M\ne R$，没有理想严格夹在 $M$ 和 $R$ 之间。
6. 定理（`thm-field-two-ideals`）：交换环 $R$、$1\ne0$，则 $R$ 是域当且仅当它的理想只有 $\{0\}$ 和 $R$。
7. 定理（`thm-maximal-quotient`）：$R$ 是交换环，$M$ 是理想。$R/M$ 是域当且仅当 $M$ 是极大理想。证明直接写：$a\notin M$ 时 $M$ 和 $a$ 生成整个 $R$，所以 $ra+m=1$。推论（`thm-maximal-prime`）：极大理想都是素理想。
8. $\Z$ 里：$(0)$ 是素理想、不极大；$(p)$ 极大；别的都不是素理想。$\Z[x]$ 里 $(x)$ 素而不极大，商是 $\Z$；$(2,x)$ 极大，商是 $\Z_2$。
9. 存在性只当旁白：不是零环的交换环里，每个不等于 $R$ 的理想都含在一个极大理想里。这是定理，一般要用佐恩引理（按规矩 C 标 `math.logic-sets.zorn-lemma`，链 `axiom-of-choice#thm-zorn`），这里不证，后面也不用它。$\Z$ 里直接看得出：$(n)$ 含在 $(p)$ 里，$p$ 是 $n$ 的素因数。

**例题**：
- 例 1：开头三种规定逐个判（$x^2+1$、$x^2-1$ 的乘法在 `ideals` p8 写过，回指，只问是不是域、理想极不极大）。$(x^2-1)$ 里 $(\alpha-1)(\alpha+1)=0$；$(x^2)$ 里 $\alpha^2=0$，$(\alpha)$ 是唯一的极大理想；$(x^2+1)$ 里 $a+b\alpha$ 的逆元写得出来，所以是域，理想极大。
- 例 2：$\Q[x]/(x^2-2)$ 和 $\{a+b\sqrt2\}$ 同构：用代入 $\sqrt2$ 的环同态和 `ideals#thm-ring-first-isomorphism`。核恰好是 $(x^2-2)$，要用 $\sqrt2$ 不是有理数。

**图**：SVG，左边 $\Z_{12}$ 的理想含于关系图，两个极大理想用强调色；右边 $\R[x]$ 模三个二次式，各画成「过原点一条线再添一个方向」的平面，标出零因子落在哪几条线上（$x^2-1$ 两条，$x^2$ 一条，$x^2+1$ 没有）。

**题目**：
- p1：下面哪些是括号里那个环的极大理想？A $(7)$（$\Z$）；B $(0)$（$\Z$）；C $(x^2+1)$（$\R[x]$）；D $(x-3)$（$\Q[x]$）；E $(x)$（$\Z[x]$）。
- p2：$\Z_{360}$ 有几个素理想？$3$。
- p3：$c$ 取遍 $\Z_7$，$\Z_7[x]/(x^2-c)$ 有几次是域？$3$。
- p4（史）：克利福德 1873 年用过平方为 0 的新数 $\varepsilon$；1964 年起，计算机靠它自动求导。在 $\R[x]/(x^2)$ 里算 $f(2+\varepsilon)$，$f(t)=t^3(1+t)^2$，写成 $a+b\varepsilon$。填 $a$、$b$。$(72,156)$。解答点明 $b$ 就是 $f'(2)$，全程没有取极限。
- p5（难，史）：$X$ 是有限集，$R$ 是 $X$ 上全体实函数组成的环。证明每个极大理想都是「在某一点取 0 的函数全体」，点和极大理想一一对应。所以只看函数怎样加、怎样乘，就能把点找回来。20 世纪 30 年代起，斯通、盖尔范德把这件事做到了无限的空间上。
- p6（难）：（1）证明有限交换环的素理想都是极大理想。（2）证明每个元素都满足 $x^2=x$ 的交换环也这样，商环总是两个元素的域。
- p7（思考，史）：戴德金要一个「素数」的替身，摆在面前的有两种说法：「拆不开」和「整除乘积就整除一个因子」。他取了后一种。拿 $\Z$ 和 $\Z_{12}$ 说说，素理想的定义用的是哪一种，为什么商环偏偏喜欢这一种？
- p8（思考）：$\Z[x]$ 里 $(x)$ 素而不极大。把它放大成极大理想，有多少种放法？对应的商域各是什么？能不能放大成商域是 $\Q$ 的？

- **误区**：「素理想就是由素数生成的理想」；「极大理想是最大的那个理想」（可以有很多个）；「$F[x]/(f)$ 的元素是余式，所以乘完不用再化」。
- **留给别的节**：$f$ 不可约时 $F[x]/(f)$ 是域，归 `unique-factorization` 和 `irreducibility`；这里每次都把逆元写出来或用同构认出来。$\mathbb F_4$、$\mathbb F_8$ 归乙，例子别用 $\Z_2[x]/(x^2+x+1)$。
- **术语**：进表 `prime-ideal` 素理想 prime ideal、`maximal-ideal` 极大理想 maximal ideal。「极大」和 `math.logic-sets.maximal-element` 是一个意思，正文说一句。
- **史料**：对偶数和自动求导 https://en.wikipedia.org/wiki/Dual_number 、https://arxiv.org/pdf/1411.0583 （「克利福德 1873 年」通行，但有人指出原文不好对上，写「一般归在克利福德 1873 年名下」）。斯通、盖尔范德没单独核。
- **篇幅**：中。

### 3.12 `euclidean-domains` 欧几里得整环与主理想整环

**问题**：整数能做辗转相除，靠余数比除数小。复数没有大小，高斯 1832 年却在 $a+bi$（$a,b$ 是整数）里照样做。「小」该怎样说？换成 $a+b\sqrt{-3}$，为什么就差那么一点点做不成？

**讲解主线**：
1. $\Z[i]$（`def-gaussian-integers`）和范数 $N(a+bi)=a^2+b^2$（`def-gaussian-norm`）。$N(zw)=N(z)N(w)$（`thm-norm-multiplicative`）。可逆元是 $\pm1,\pm i$。和线性代数的范数差一个平方，写一句。
2. 定理（`thm-gaussian-division`）：$b\ne0$ 时有 $q$、$r$ 使 $a=qb+r$，$N(r)\le\frac12N(b)$。证明：商 $\frac ab$ 落在哪个格子里，离最近的格点不超过 $\frac{\sqrt2}2$。商不唯一，和整数不同。
3. 定义（`def-euclidean-domain`）：整环 $D$，有映射 $\delta:D\setminus\{0\}\to\N$，使 $b\ne0$ 时每个 $a$ 都写得成 $qb+r$，$r=0$ 或 $\delta(r)<\delta(b)$。三个例子：$\Z$ 用 $|a|$，$F[x]$ 用次数，$\Z[i]$ 用范数。有的书还要求 $\delta(a)\le\delta(ab)$，这里不要。边界情况：域是欧几里得整环，余数总取 0。
4. 定义（`def-pid`）：整环，每个理想都是主理想，叫主理想整环。定理（`thm-euclidean-pid`）：欧几里得整环都是。证明取理想里 $\delta$ 最小的非零元素。推论（`thm-polynomial-pid`）：域上的 $F[x]$ 是主理想整环，非零理想恰由一个首一多项式生成。
5. 定理（`thm-pid-gcd`）：主理想整环里，$a$、$b$ 不全为 0 时 $(a,b)=(d)$，$d$ 是最大公因数，写得成 $ax+by$；差一个可逆元。相伴（`def-associate`）：$a=ub$，$u$ 可逆；等价于 $(a)=(b)$。
6. 定理（`thm-zx-not-pid`）：$\Z[x]$ 不是主理想整环，$(2,x)$ 不是主理想。所以它也不是欧几里得整环。
7. 定理（`thm-pid-chain`）：主理想整环里一串越来越大的理想 $(a_1)\subseteq(a_2)\subseteq\cdots$ 总会停。取并集，它是理想，由一个元素生成。
8. 旁白：反过来不对。莫茨金 1949 年证明 $\{a+b\frac{1+\sqrt{-19}}2\}$ 是主理想整环，却配不出任何 $\delta$。

**例题**：
- 例 1：在 $\Z[i]$ 里对 $11+3i$ 和 $1+8i$ 做辗转相除，得最大公因数 $-1+2i$（或它乘 $\pm1,\pm i$），再写成组合。
- 例 2：$\{a+b\sqrt{-3}\}$ 为什么不行：$\frac{1+\sqrt{-3}}2$ 离四个格点都恰好是 1，余数的范数不会变小。再给硬证据：$(2,1+\sqrt{-3})$ 不是主理想。

**图**：SVG，$\Z[i]$ 的格点，每个格点画半径 1 的圆，圆的内部盖满平面；旁边 $\{a+b\sqrt{-3}\}$ 的格点画同样的圆，每个格子中心剩一个点没被盖进圆内。

**题目**：
- p1：在 $\Z[i]$ 里用 $7+11i$ 除以 $4+7i$。取下面哪些商，余数的范数小于 $N(4+7i)=65$？A $1$；B $2$；C $1+i$；D $1-i$；E $2-i$。（E 的余数范数恰好是 65。）
- p2：$\Z[i]$ 里范数是 25 的数有几个？$12$。
- p3：求 $85$ 和 $1+13i$ 在 $\Z[i]$ 里的最大公因数的范数。$85$，最大公因数是 $6-7i$。
- p4：把平面上的数取到最近的格点。格点是 $\{a+b\sqrt{-2}\}$ 时，最远差多少（填距离的平方）？格点是边长为 1 的正三角形格 $\{a+b\omega\}$，$\omega=\frac{-1+\sqrt{-3}}2$ 时呢？$(\frac34,\frac13)$。解答点明：两个都小于 1，所以都做得成带余除法。
- p5（难，史）：古希腊的塞翁列过一串数对（边，对角线）$(1,1),(2,3),(5,7),\dots$，每对 $(p,q)$ 都有 $q^2-2p^2=\pm1$。用 $\Z[\sqrt2]$ 说明 $q+p\sqrt2$ 都是 $(1+\sqrt2)^n$，并证明 $\Z[\sqrt2]$ 的可逆元恰好是 $\pm(1+\sqrt2)^n$（$n\in\Z$）。和 $\Z[i]$ 只有四个比一比。
- p6（难）：证明 $\{a+b\omega\}$ 是欧几里得整环，求它的可逆元（6 个）。它包含 $\{a+b\sqrt{-3}\}$，为什么大一点的反而好？
- p7（思考，史）：1847 年 3 月 15 日，旺策尔在巴黎说他证出了 $n$ 次单位根生成的整数环里分解唯一：$n=2,3,4$ 时对，$n>4$ 时「容易看出」同样的推理也行。柯西也试过给它证一条带余除法。（拉梅的讲演归 `unique-factorization`，这里不提。）照讲解的办法，他们要证的是哪句关于格点的话？$n=3$、$4$ 时对。维数一高，为什么「最近的格点」不够近？
- p8（思考，史）：莫茨金的办法：不管 $\delta$ 怎样取，欧几里得整环（不是域）里总有一个不可逆的 $u$，使每个数除以 $u$ 的余数都可以取 0 或可逆元。证明它。再说明 $\{a+b\frac{1+\sqrt{-19}}2\}$ 里没有这样的 $u$。

- **误区**：「商和余数唯一」；「范数小的一个就能整除」；「某个 $\delta$ 不行，就不是欧几里得整环」。
- **留给别的节**：分解成不可约元归 `unique-factorization`。
- **术语**：进表 `gaussian-integer` 高斯整数 Gaussian integer、`gaussian-norm` 高斯整数的范数 norm（和 `math.linear-algebra.norm` 分开）、`euclidean-domain` 欧几里得整环、`principal-ideal-domain` 主理想整环 principal ideal domain（PID）、`associate` 相伴 associate。
- **史料**：高斯 1832 https://www.kurims.kyoto-u.ac.jp/~kyodo/kokyuroku/contents/pdf/1625-06.pdf ；莫茨金 https://www.doi.org/10.1090/S0002-9904-1949-09344-8 （$-19$ 不能用通常的范数，戴德金 1894 年已指出）；旺策尔 1847 年 3 月 15 日的话 https://mathshistory.st-andrews.ac.uk/HistTopics/Fermat%27s_last_theorem/ 。塞翁的数对线性代数 `eigenvalues` p2 用过、核过（来源在 `docs/reviews/swap-sw408.md:94`：https://arxiv.org/pdf/2011.07335 ），数对的次序照那里，先边后对角线。
- **篇幅**：中。

### 3.13 `unique-factorization` 唯一分解整环

**问题**：1640 年 12 月 25 日，费马写信告诉梅森：除以 4 余 1 的素数，都恰好用一种方式写成两个平方数之和，如 $13=4+9$、$29=4+25$；余 3 的一个也写不成。素数和平方数有什么相干？

**讲解主线**：
1. 定义（`def-irreducible-element`）：整环里，不是 0、不可逆，写成 $ab$ 时必有一个可逆，叫不可约元。定义（`def-prime-element`）：不是 0、不可逆，$p\mid ab$ 推出 $p\mid a$ 或 $p\mid b$，叫素元。整数里两件事一样，`divisibility#thm-euclid-lemma` 证的正是这个。
2. 定理（`thm-prime-irreducible`）：素元都是不可约元。反过来不一定。
3. 反例写成一段定理（`thm-sqrt-minus-five`）：$\{a+b\sqrt{-5}\}$ 里 $6=2\times3=(1+\sqrt{-5})(1-\sqrt{-5})$，四个因子都不可约，互不相伴。2 不可约却不是素元。用范数 $a^2+5b^2$ 取不到 2、3。
4. 定理（`thm-pid-irreducible`）：主理想整环里，$p\ne0$ 不可逆，下面三条等价：$p$ 不可约；$p$ 是素元；$(p)$ 是极大理想。所以这时 $D/(p)$ 是域。用 `maximal-ideals#thm-maximal-quotient`。
5. 定义（`def-ufd`）：整环，每个非零、不可逆的元素都是有限个不可约元之积，写法不计次序、不计相伴只有一种。
6. 定理（`thm-pid-ufd`）：主理想整环都是唯一分解整环。存在：拆不完就得到一串越来越大的理想，和 `euclidean-domains#thm-pid-chain` 矛盾；写明这里要一次次选下去，$\Z[i]$、$F[x]$ 可以改用范数、次数归纳，不用选。唯一：照 `divisibility` p5（1）的证明，把「素数」换成「素元」。
7. 推论（`thm-polynomial-ufd`）：域上的 $F[x]$ 是唯一分解整环。旁白：$\Z[x]$ 不是主理想整环，却也是唯一分解整环，见 `irreducibility`。所以反过来不对。
8. 引理（`thm-minus-one-square`）：$p\equiv1\pmod4$ 是素数时，有 $x$ 使 $x^2\equiv-1\pmod p$，可取 $x=\left(\frac{p-1}2\right)!$。用 `integral-domains#thm-wilson`。
9. 定理（`thm-two-squares`）：奇素数 $p$ 是两个平方数之和，当且仅当 $p\equiv1\pmod4$；写法不计次序、正负只有一种。证明：$p\mid(x+i)(x-i)$，可 $p$ 不整除任一个，所以 $p$ 不是素元，也就可约，$p=N(\pi)$。
10. 定理（`thm-gaussian-primes`）：$\Z[i]$ 的不可约元不计相伴恰是三种：$1+i$；$p\equiv1\pmod4$ 时的 $\pi$ 和它的共轭；$p\equiv3\pmod4$ 的素数 $p$。

**例题**：
- 例 1：在 $\Z[i]$ 里分解 $7+i$。范数是 $50=2\times5\times5$，所以要找一个范数是 2 的、两个范数是 5 的，试出 $7+i=-i(1+i)(2+i)^2$。
- 例 2：怎样把 29 写成平方和：$12^2+1=145=5\times29$，求 $\gcd(29,12+i)=5-2i$，所以 $29=25+4$。大素数也照做，不用试。

**图**：SVG，复平面上高斯整数里的不可约元，范数到 60 左右，画成小方格图案。$2+i$ 这样的连自己有 8 个对称的位置（四个相伴，共轭又四个）；$1+i$ 和 $3$、$7$ 这样的只有 4 个，因为共轭就是相伴。用它解释「不计相伴」和共轭。

**题目**：
- p1：下面哪些是 $\Z[i]$ 的不可约元？A $5$；B $1+3i$；C $7$；D $4+i$；E $3i$。
- p2：已知 $27^2+1=730=73\times10$。把 73 写成 $a^2+b^2$，$a<b$。$(3,8)$。
- p3（史）：费马在同一封信里还数了 $p$ 的各次幂有几种写法（核过；信里有没有数几个素数之积，没查到，别说成信里的例子）。$1105=5\times13\times17$ 写成两个平方数之和，不计次序有几种？$4$（$4^2+33^2$、$9^2+32^2$、$12^2+31^2$、$23^2+24^2$）。
- p4：$2+16i$ 有几个因数？相伴的算一个。$12$。
- p5（难，史）：费马说，夹在一个平方数和一个立方数之间的整数只有 26。欧拉 1770 年的《代数学》用 $a+b\sqrt{-2}$ 证 $x^2+2=y^3$ 只有 $25+2=27$，但默认了一件没证的事。补上它，并把证明写全（只管正整数）。
- p6（难）：证明正整数 $n$ 是两个平方数之和（允许 0），当且仅当除以 4 余 3 的素因数在 $n$ 里都出现偶数次。
- p7（思考，史）：1847 年 3 月 1 日，拉梅在巴黎宣布证出费马大定理，刘维尔当场问：你怎么知道这些复数的分解唯一？后来收到库默尔的信，三年前就已经查出不唯一。在 $\{a+b\sqrt{-5}\}$ 里，设 $P=(2,1+\sqrt{-5})$。验证 $P^2=(2)$，$P$ 不是主理想。找出 $(3)$ 和 $(1\pm\sqrt{-5})$ 的拆法，说明 6 的两种分解其实是同一种。
- p8（思考，史）：希尔伯特给学生举过一个小世界：只有 $1,5,9,13,\dots$ 这些除以 4 余 1 的数，只许乘。这里的「素数」有哪些？$693$ 有哪两种分解？欧几里得引理在这里坏在哪一步？缺的是哪几个数？

- **误区**：「不可约元就是素元」；「素数在 $\Z[i]$ 里还是素元」；「能分解成不可约元就唯一」。
- **留给别的节**：怎样判断多项式不可约归 `irreducibility`；理想的唯一分解只在第 7 题看一个例子。
- **术语**：进表 `irreducible-element` 不可约元 irreducible element、`prime-element` 素元 prime element、`unique-factorization-domain` 唯一分解整环 unique factorization domain（UFD）。
- **史料**：费马的信 https://en.wikipedia.org/wiki/Fermat%27s_theorem_on_sums_of_two_squares ；欧拉 1749 年给出证明 https://ar5iv.arxiv.org/html/1310.6605 ；欧拉的漏洞 https://math.gordon.edu/ntic/ntic/section-mordell-curves.html （书的年份那里写 1765，通行的是 1770，写稿时核）；拉梅、刘维尔、库默尔 https://mathshistory.st-andrews.ac.uk/HistTopics/Fermat%27s_last_theorem/ ；$4k+1$ 的世界 https://mathworld.wolfram.com/HilbertNumber.html （「给学生举过」没查到出处，括注或改成「有个以希尔伯特命名的例子」）。
- **篇幅**：最高，约 125。超过 130 时先把第 10 条的证明改成从第 9 条推出的几句，再不行，$\{a+b\sqrt{-5}\}$ 的不相伴验证放进第 7 题。不拆：前一半的定义和定理没有 $\Z[i]$ 就没有像样的例题。

### 3.14 `irreducibility` 不可约多项式

**问题**：$x^4+4$ 看着拆不开，其实等于 $(x^2+2x+2)(x^2-2x+2)$。$x^4+1$ 模任何素数都拆得开，在有理数里却偏偏拆不开。怎样才能说准一个多项式拆不拆得开？

**讲解主线**：
1. 定义（`def-irreducible-polynomial`）：$F$ 是域，$F[x]$ 里次数不小于 1、不能写成两个次数更低的多项式之积的，叫作在 $F$ 上不可约。就是 $F[x]$ 的不可约元。说「不可约」必须说在哪个域上：$x^2-2$ 在 $\Q$、在 $\R$。旁白接上微积分 `partial-fractions:42` 的「不可约的二次因式」：在 $\R$ 上不可约的只有一次式和判别式小于 0 的二次式，来自代数基本定理（复分析的术语，不在链上，这里不证）。
2. 定理（`thm-low-degree`）：2 次、3 次多项式在 $F$ 上不可约，当且仅当在 $F$ 里没有根。4 次就不行：$x^4+4$ 没有有理根。
3. 定理（`thm-rational-root`）：整系数多项式的有理根 $\frac pq$（最简），$p$ 整除常数项，$q$ 整除首项系数。
4. 定义（`def-primitive-polynomial`）：非零的整系数多项式，各系数的最大公因数是 1，叫本原多项式。引理（`thm-gauss-lemma`，高斯引理）：本原多项式之积本原。证明：不然有素数 $p$ 整除积的全部系数，把系数都换成模 $p$ 的类，$\Z_p[x]$ 是整环，矛盾。先说清逐个系数取模 $p$ 的类是环同态 $\Z[x]\to\Z_p[x]$（`def-reduction-mod-p`）。
5. 定理（`thm-gauss-factor`）：整系数多项式若在 $\Q[x]$ 里能写成两个次数更低的多项式之积，就能在 $\Z[x]$ 里写成同样次数的两个之积。所以在 $\Q$ 上拆不拆得开，只要在整数里找。
6. 定理（`thm-eisenstein`，艾森斯坦判别法）：$f=a_nx^n+\dots+a_0$ 整系数，$n\ge1$，素数 $p\nmid a_n$，$p\mid a_i$（$i<n$），$p^2\nmid a_0$，则 $f$ 在 $\Q$ 上不可约。证明用模 $p$：$\bar f=\bar a_nx^n$，由 $\Z_p[x]$ 唯一分解，两个因子的常数项都是 $p$ 的倍数。
7. 推论（`thm-prime-cyclotomic`）：$p$ 是素数，$x^{p-1}+\dots+x+1$ 在 $\Q$ 上不可约。换成 $x+1$ 再用判别法。乙的 `constructibility`、`galois-groups` 可能要用。
8. 定理（`thm-reduction-mod-p`）：$p\nmid a_n$，$\bar f$ 在 $\Z_p$ 上不可约，则 $f$ 在 $\Q$ 上不可约。两边的条件都不能少：首项被 $p$ 整除时次数会掉；反过来不成立，$x^4+1$ 就是（第 5 题）。几个素数合起来看次数，也能断定。
9. 定理（`thm-irreducible-quotient-field`）：$F$ 是域，$f\in F[x]$，$\deg f\ge1$。$F[x]/(f)$ 是域当且仅当 $f$ 在 $F$ 上不可约。由 `unique-factorization#thm-pid-irreducible`。求逆元用 `polynomial-rings#thm-polynomial-bezout`。
10. 定理（`thm-zx-ufd`）：$\Z[x]$ 是唯一分解整环，不可约元是素数（连同相反数）和次数不小于 1、在 $\Q$ 上不可约的本原多项式。证明见第 6 题。

**例题**：
- 例 1：四个多项式各用一种办法：$x^3-3x+1$ 没有有理根；$x^5-6x+3$ 用 3；$x^4+x^3+x^2+x+1$ 换元后用 5；$x^4+3x+1$ 模 2 不可约（脚本核过）。
- 例 2：$x^5-x-1$：模 2 拆成 2 次乘 3 次，模 3 不可约，所以在 $\Q$ 上不可约。单看模 2 只知道什么？数和这一条留给乙的，见 4.4 节的提醒。

**图**：SVG，一张表：行是 $x^4+1$、$x^4+x+1$、$x^4+x^3+x^2+x+1$，列是 $p=2,3,5,7,11,13$，格里用长短不一的条画出模 $p$ 拆成的次数。$x^4+1$ 那一行没有一格是整条的。脚本数据：$x^4+1$ 是 $1111$、$22$、$22$、$22$、$22$、$22$；$x^4+x+1$ 是 $4$、$13$、$13$、$4$、$13$、$4$；第三个是 $4$、$4$、$1111$、$4$、$1111$、$4$。

**题目**：
- p1：下面哪些能直接用艾森斯坦判别法（不换元）？A $x^5-10x+5$；B $2x^4+15x^2+10$；C $x^3+4x+4$；D $x^7-12$；E $x^4+3x+9$。A 用 5，B 用 5，D 用 3；C、E 取 2、3 都差最后一条。
- p2：求 $2x^3+3x^2-11x-6$ 的全部有理根。$\{2,-3,-\frac12\}$。
- p3：$x^{12}-1$ 在 $\Q$ 上拆到不能再拆，有几个因式？$6$。
- p4：$\alpha$ 满足 $\alpha^3=2$。把 $\frac1{2+\alpha}$ 写成 $a+b\alpha+c\alpha^2$，$a,b,c$ 是有理数。$(\frac25,-\frac15,\frac1{10})$。
- p5（难，史）：希尔伯特注意到的例子。证明 $x^4+1$ 在 $\Q$ 上不可约，但对每个素数 $p$，在 $\Z_p$ 上都可约。关键：$-1$、$2$、$-2$ 里总有一个是 $\Z_p$ 的平方，由 `cosets-lagrange` 的指数来证。
- p6（难）：证明第 10 条。
- p7（思考，史）：舍内曼 1846 年先发表了这条判别法，艾森斯坦 1850 年又发表一次，后来只剩了艾森斯坦的名字。两人都马上拿它证 $x^{p-1}+\dots+1$ 不可约，高斯 1801 年为这一件事写了好几页。换元 $x\to x+1$ 妙在哪里？$p$ 换成 4 时为什么不灵，$x^3+x^2+x+1$ 到底拆不拆得开？
- p8（思考，史）：舒伯特 1793 年、克罗内克 1882 年都给出过一个有限步的办法，能判断任何整系数多项式拆不拆得开。提示：$f=gh$ 时，$g(0),g(1),g(2),\dots$ 分别整除 $f(0),f(1),f(2),\dots$。把办法补全，说明为什么只要试有限次。拿 $x^4+x+1$ 估一估要试多少个 $g$。今天的软件为什么改用模素数的办法？

- **误区**：「没有有理根就不可约」；「模某个素数可约，就可约」；「判别法用不上，就是可约」。
- **留给别的节**：域扩张的次数、极小多项式归乙；分圆多项式的一般情形只说有，不证。
- **术语**：进表 `irreducible-polynomial` 不可约多项式 irreducible polynomial、`primitive-polynomial` 本原多项式 primitive polynomial、`gauss-lemma` 高斯引理 Gauss's lemma、`eisenstein-criterion` 艾森斯坦判别法 Eisenstein's criterion。
- **史料**：判别法的先后 https://dacox.people.amherst.edu/normat.pdf ；舒伯特、克罗内克 https://www.numdam.org/item/RHM_2001__7_1_67_0 （年份有 1793、1794 两说）。希尔伯特和 $x^4+1$ 没单独核。
- **篇幅**：高，约 115。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义

锚点都用脚本核过存在。抽象代数的几节通读过，条件照原文；线性代数、复分析的两条只读了那一段。

| 用在 | 引的 | 条件、注意 |
| --- | --- | --- |
| `burnside`、`sylow` | `group-actions#thm-orbit-stabilizer`、`#thm-orbit-partition` | 乘积的式子要 $G$ 有限 |
| `burnside` | `symmetric-groups#thm-cycle-decomposition` | 有限集合；不动的元素另算 |
| `direct-products` | `subgroups#thm-order`、`cyclic-groups#thm-cyclic-subgroups`、`modular-arithmetic#thm-inverse`、`divisibility#thm-euclid-lemma`、`#def-lcm` | 最小公倍数的公式在 `divisibility` p5 证 |
| `solvable-groups` | `symmetric-groups#thm-relabel`、`normal-subgroups#thm-normal-criterion`、`isomorphism-theorems#thm-first-isomorphism`、`permutation-parity#thm-sign-hom` | 乘积先做右边 |
| `sylow` | `class-equation#def-p-group` | 那里的 $p$ 群不含 $\{e\}$，条件自己写成 $p^k$、$k\ge0$ |
| `sylow` | `normal-subgroups#thm-quotient-group` | 商群要正规；$H$ 在 $N_G(H)$ 里正规 |
| `sylow-applications` | `class-equation#thm-class-size`、`#thm-sn-conjugacy` | 后者只管 $S_n$，不管 $A_n$ |
| `rings` | `modular-arithmetic#thm-zn-operations`、`matrices#thm-product-laws`、`cosets-lagrange#def-unit-group`（旁白，不在链上） | |
| `integral-domains` | `modular-arithmetic#thm-inverse`、`divisibility#thm-euclid-lemma` | |
| `ideals` | `normal-subgroups#thm-quotient-group`、`homomorphisms#thm-kernel-image`、`#thm-kernel-injective` | 加法群都是阿贝尔群，子群都正规 |
| `polynomial-rings` | `divisibility#thm-euclidean-algorithm`、`#thm-bezout` | 只比照着写，不能直接套 |
| `euclidean-domains` | `complex-numbers#def-complex-plane` | 模的平方才是范数 |
| `irreducibility` | `cosets-lagrange#def-index`、`#thm-lagrange` | 第 5 题 |

### 4.2 已写小节里许诺过、指向这一批的

| 在哪里 | 说了什么 | 怎样接 |
| --- | --- | --- |
| `homomorphisms` p7 参考解答 | $\R\setminus\{0\}\cong\{\pm1\}\times\R_{>0}$，「直积以后再讲」 | `direct-products` 主线第 9 条 |
| `cyclic-groups` p7 题干 | $\Z_p$ 的非零类是 $p-1$ 阶循环群，「这里不证」 | 归乙 `finite-fields`；这里备好 `polynomial-rings#thm-root-count` 和 `finite-abelian-groups#thm-exponent` |
| `cosets-lagrange` 误区第 1 条 | $A_4$ 没有 6 个元素的子群，「这里不证」 | `sylow#thm-a4-no-six` |
| `class-equation` p8 第 3 级提示 | 立方体的旋转群同构于 $S_4$，「这里不证」 | `sylow-applications` p5 |
| `class-equation` p6 | $S_4$ 的正规子群、$V$ 正规 | `solvable-groups` 的链上没有它，用换标签的式子自己验 |
| `class-equation` p6 第 3 级提示末尾（`problems.yaml:213`） | $S_4$ 的 12 个元素的正规子群就是 $A_4$，「这里不证」 | `sylow` 主线第 1 条顺带一句。plan.md:2995 把这一处记成「$A_4$ 没有 6 个元素的子群」，记错了 |
| `modular-arithmetic:184` | 秦九韶的大衍求一术 | `direct-products` 主线第 5 条回指：求 $e_i$ 时的逆元就是它 |
| 拓扑 `fundamental-group` p5 | 按分量相乘的元素对「可以直接承认它是群」；批次 29 拓扑稿写明等直积写好 | `direct-products#def-direct-product`，收尾加链接（第 5 节） |
| 线性代数 `kernel-image` p7、`dual-space:212` | 拉格朗日插值存在唯一；$n$ 次多项式最多 $n$ 个根直接用了 | `polynomial-rings#thm-interpolation`、`#thm-root-count`，不在链上，只当旁白 |
| 微积分 `partial-fractions:42` | 实系数多项式拆成一次和不可约的二次因式，「这里不证」 | `irreducibility` 主线第 1 条旁白一句，不证 |
| `normal-subgroups` p8（1） | $G/N$ 交换当且仅当换位子都在 $N$ 里 | `solvable-groups#thm-derived-subgroup` 起名并写全 |
| `permutation-parity` p6 | $A_n$ 由 3-轮换生成 | `solvable-groups` 例 2 重写那几行 |
| `rational-construction` p8 第 3 级提示（4） | 有不等于 0 的 1、非零元素之积非零，「叫作整环」 | `integral-domains#def-integral-domain`，条件一条不差；链接已在批次 28 改好 |
| `modular-arithmetic` | $\Z_6$ 里 $[2][3]=[0]$，没有起名 | `rings#def-zero-divisor` |
| `vector-spaces` | 以后在「域扩张与代数元」里还会这样看待别的数系 | 归乙；`integral-domains` 先说一句 |
| `docs/cs-plan.md:317` | CRC、RSA 以抽象代数为前置 | 见 4.4 节末尾 |

### 4.3 记号和约定

- 环用 $R$、$S$，整环用 $D$，域用 $F$、$K$；理想用 $I$、$J$，素理想 $P$，极大理想 $M$。实数集总写 $\R$。`sylow` 里 $P$ 是子群，不和素理想在同一节出现。
- **环**：有 1，不一定交换，零环算。**子环**含同一个 1。**环同态**把 1 送到 1。**理想**在一般的环里两边都吸收；从 `maximal-ideals` 起环都交换，节首写明。
- **整环**：交换、$1\ne0$、非零元素之积非零。**域**：交换、$1\ne0$、非零元素都可逆。零因子不含 0。
- 可逆元全体 $R^\times$，和 $\Z_n^\times$ 一致。正文说「可逆元」，不说「单位」。
- 理想的记号 $(a)$、$(a,b)$ 和有序对、最大公因数撞：每次写「理想 $(a,b)$」；最大公因数总写 $\gcd$。
- 多项式环 $F[x]$，次数 $\deg f$，零多项式没有次数，凡是写 $\deg$ 都先说非零。
- 特征写 $\operatorname{char}R$，不设宏。$\Z_p$ 在这一半一直写 $\Z_p$；$\mathbb F_q$ 由乙引进，说一句 $\mathbb F_p=\Z_p$。
- 换位子 $[a,b]$ 只在 `solvable-groups` 用；剩余类 $[a]$、指数 $[G:H]$ 照旧。换位子群 $G'$ 和导数的撇不会同时出现。
- 正规化子 $N_G(H)$，范数 $N(z)$，都带自变量。西罗子群的个数 $n_p$。
- 不添宏。

### 4.4 给稿子乙和别的线的接口

| 乙要用的 | 锚点 | 条件 |
| --- | --- | --- |
| 域的定义 | `integral-domains#def-field` | 交换、$1\ne0$ |
| 特征是 0 或素数 | `integral-domains#thm-characteristic` | 整环 |
| $(a+b)^p=a^p+b^p$ | `integral-domains#thm-freshman-dream` | 交换环，特征是素数 $p$ |
| 环同态、核、同态基本定理 | `ideals#def-ring-homomorphism`、`#thm-ring-first-isomorphism` | 把 1 送到 1 |
| 域出发的环同态是单射 | 没有单独立定理 | 由 `maximal-ideals#thm-field-two-ideals` 一句推出，像的环要 $1\ne0$ |
| 带余除法、最大公因式 | `polynomial-rings#thm-polynomial-division`、`#thm-polynomial-bezout` | 系数在域里 |
| 根的个数 | `polynomial-rings#thm-root-count` | 系数在整环里 |
| $F[x]/(f)$ 的元素 | `maximal-ideals#thm-polynomial-quotient` | $\deg f\ge1$，不要求不可约 |
| 商环是域 | `maximal-ideals#thm-maximal-quotient` | $R$ 交换 |
| $F[x]$ 是主理想整环 | `euclidean-domains#thm-polynomial-pid` | $F$ 是域 |
| 分解成不可约多项式，唯一 | `unique-factorization#thm-polynomial-ufd` | $F$ 是域；存在可由次数归纳 |
| $F[x]/(f)$ 是域 | `irreducibility#thm-irreducible-quotient-field` | 当且仅当 $f$ 在 $F$ 上不可约 |
| 不可约的判别 | `irreducibility#thm-eisenstein`、`#thm-reduction-mod-p`、`#thm-low-degree`、`#thm-rational-root` | 都说的是 $\Q$ 上，低次那条管任何域 |
| $x^{p-1}+\dots+1$ 不可约 | `irreducibility#thm-prime-cyclotomic` | $p$ 是素数 |
| 可解群 | `solvable-groups#def-solvable-group`、`#thm-solvable-sub-quotient`、`#thm-solvable-extension` | 子群串只要求在后一个里正规 |
| $S_n$ 不可解 | `solvable-groups#thm-sn-not-solvable` | $n\ge5$ |
| 商群取成素数阶 | `solvable-groups` p5 | 有限群；乙若在讲解里要用，得自己证或叫甲提进讲解 |

提醒乙：

- **线性代数只定义了实数、复数上的向量空间。** `field-extensions` 要自己把「域 $F$ 上的向量空间」重述一遍，并说明写法唯一、个数的上限、基的存在各用到哪几步。
- 有限域的非零元素成循环群：建议归 `finite-fields`。用根的个数加「最大的阶是每个阶的倍数」，或加前置 `cyclic-groups` 用 $\sum_{d\mid n}\varphi(d)=n$（那里 p5）。
- `irreducibility` 的例 2 用了 $x^5-x-1$。乙的 `quintic` 要是想用它当主例子，告诉甲换掉。乙常用的 $x^5-4x+2$ 用判别法取 2，这里没有占。另一个常用的主例子 $x^5-6x+3$ 被 `irreducibility` 例 1 占了，乙要用它也得说一声。
- 二次扩张、尺规、$8x^3-6x-1$、$\mathbb F_4$、$\mathbb F_8$ 的例子都留着没用。

给计算机那条线：RSA 用 `cosets-lagrange#thm-euler`、`direct-products#thm-crt`、`#thm-phi-multiplicative`；循环冗余校验用 `polynomial-rings#thm-polynomial-division`（$\Z_2$ 上）；里德-所罗门码用 `polynomial-rings#thm-polynomial-identity`、`#thm-interpolation`。校验码怎样实现、CRC-32 的除式都没有写，留给那边。

给群表示论：`burnside#thm-burnside` 就是「不动点个数的平均」，丙可以当旁白；$A_5$ 的类在 `sylow-applications#thm-a5-simple`。两批互不在链上，别当推理用。

### 4.5 术语表

各节「术语」一项合计进表 48 条。另外：

- 已有的 `math.abstract-algebra.unit-group`（模 $n$ 的单位群）不动。新条目 `unit` 的简介写「环里有乘法逆元的元素，也叫单位」。
- `math.abstract-algebra.kernel` 的简介只说群同态。`ideals` 写好后补半句「环同态的核同理」，或在正文自己下定义、标同一个 id。推荐后一种，不动旧条目。
- 扫补标的排除：理想气体、理想流体、理想约束、理想情形；环路、环面、循环、光环；特征值、特征线、特征标；定义域、值域、陪域、邻域、频域；次方里的「次」；单位矩阵、单位圆、单位向量；物理的对易子。

---

## 5. 收尾要动的已写小节

都是可做可不做的链接，做了就退回 `written` 随这一批复核：

1. `cosets-lagrange` 误区第 1 条：「这里不证」改成「证明见[西罗定理](lesson:math.abstract-algebra.sylow#thm-a4-no-six)」。
2. `class-equation` p8 第 3 级提示末尾：「这里不证」改成「证明见[用西罗定理分析有限群](lesson:math.abstract-algebra.sylow-applications)第 5 题」。
3. `cyclic-groups` p7 题干：等乙的 `finite-fields` 写成，「这里不证」后面加链接。
4. `rational-construction` p8 不用动，写完 `integral-domains` 后把条件再对一遍。
5. 跨领域补标：「域」「环」「理想」在别的领域几乎都是别的意思，逐处看，不批量加。拓扑 `quotient-spaces` 没有要补的。
6. 拓扑 `fundamental-group` p5 题干「可以直接承认它是群（group）」后面加一句「这就是两个群的[直积](lesson:math.abstract-algebra.direct-products#def-direct-product)」，那一节 `status` 照第 1 到 3 条办。
7. `class-equation` p6 第 3 级提示末尾「$A_4$，这里不证」改成「证明见[西罗定理](lesson:math.abstract-algebra.sylow)」。

推荐做第 1、2、3、6、7 条：读者点得过去，每条只动一句。

---

## 6. 要用户定的事

没有撤不回的事：不建新 id，不改 id。

下面三件我照推荐写进了正文，都撤得回，不同意说一声就改：

1. **环要不要有 1。** 取「要有」。理由：同态基本定理、理想、多项式环的叙述都短一截，伽罗瓦那条线全都有 1；讲解写明有的书不同，`rings` p7 专门追问。换掉要连带改 8 节的条件，所以最好在第 1 波动笔前说。
2. **`finite-abelian-groups` 保持 `sketch`。** 只有「能拆出一个循环因子」那一步放难题，别的在讲解里证全。
3. **历史题多，个别来源没查到的括注。** 清单在第 8 节。

---

## 7. 和线索的对照

| 线索 | 落在哪里 |
| --- | --- |
| 批次 28 稿 2.1：`integral-domains` 的条件和 `rational-construction` 一条不差 | 3.8 第 1 条，照做 |
| 批次 28 稿 2.2：`rings` 标题「环的定义」，只讲公理、可逆元、零因子 | 照做，另加子环、环的直积 |
| 批次 28 稿 2.3：`maximal-ideals` 加挂 `integral-domains` | 改成挂 `polynomial-rings`，经它接上，理由在 2.2 节 |
| 批次 28 稿 2.3：`solvable-groups` 挂 `permutation-parity` 是因为要 $A_5$ | 照挂；用的是 3-轮换，不用 $A_5$ 的单性 |
| 批次 28 稿 2.5：`euclidean-domains` 不单加 `integral-domains` | 照做 |
| 批次 28 稿 3.5：$\Z_{10}\times\Z_{12}$ 留给 `direct-products` | 3.2 开头和 p7 |
| `docs/reviews/batch-0.md:471`：$\Z[i]$ 当欧几里得整环的例子时，把 `complex-numbers` 从 `unique-factorization` 挪到 `euclidean-domains` | 2.2 节，照做 |
| 批次 29 拓扑稿（`:345`、`:546`）：`fundamental-group` p5 等直积写好 | 第 5 节第 6 条 |
| plan.md:1419：实系数多项式的分解「这里不证」，指着抽象代数 | 3.14 第 1 条旁白；要代数基本定理，抽象代数这边也不证 |
| plan.md 批次 28「交给以后的批次」：`direct-products` 接 `homomorphisms` p7 | 3.2 第 9 条 |
| 同上：`finite-fields` 接 `cyclic-groups` p7 | 归乙，4.4 节 |
| 同上：`sylow` 接 $A_4$ | 3.4 第 1 条 |
| 同上：立方体的旋转群同构于 $S_4$ 给 `burnside` 或 `character-tables` | 改给 `sylow-applications` p5：`burnside` 链上没有同态 |
| 同上：特征标表为什么按类列 | 归批次 34 |
| TODO.md「抽象代数」：`modular-arithmetic`、`symmetric-groups` 两条 | 批次 28 已做完 |
| TODO.md「抽象代数」：`integral-domains` | 3.8 |
| TODO.md：CRC 要 `polynomial-rings`、`finite-fields`，RSA 要欧拉定理 | 4.4 节末尾 |
| 交代：伯恩赛德引理的来历 | 3.1 第 6 条 |
| 交代：西罗三条的路线，和 `class-equation`、`group-actions` 接上 | 3.4：全用群作用，类方程那条定理成了特例 |
| 交代：可解群用哪种定义 | 3.3：用一串子群定义，换位子群当判别 |
| 交代：$A_5$ 的单性谁证 | `sylow-applications` |
| 交代：$F[x]$、$\Z[x]$ 是不是唯一分解整环谁讲 | 3.13 第 7 条、3.14 第 10 条 |
| 交代：极大理想要不要佐恩引理 | 3.11 第 9 条：要，只当旁白 |
| 交代：领域是 `full` | `finite-abelian-groups` 的文件头其实是 `sketch`，照文件头 |
| 审查报告「给后面的节」：汉字卡在线上的几节改字要先删 | 上限已放宽到 130 分钟，不再有这个问题；第 5 节改动后重数 `minutes` |
| 批次 28 审查：图形像某物不算情境；两节都想用的情境先分好 | 3.0 节的归属表 |

---

## 8. 没查到、拿不准的地方

史料没查到或只查到一半的（写稿时再查，仍没有就括注）：

- （核稿时查到了，不用再查：《数书九章》「余米推数」的器具、剩数和 3193；公元 1 年是第 10、2、4 年；旺策尔 1847 年的话；费马那封信里数过 $p$ 的幂的写法；塞翁的数对。来源在各节。）
- 弗伦克尔多要的第二条公理的原文。
- 福特按音级集合给和弦分类的年份和口径；352、224 是算出来的。
- 三棱柱模型当年败在哪里。科学博物馆只说它解释不了某些二取代物。
- 斯蒂文算的是哪两个多项式；克莱因 1879；斯通、盖尔范德的年份；希尔伯特与 $x^4+1$、与 $4k+1$ 的例子。
- 欧拉《代数学》的年份：德文版 1770 年，也有写 1765 的。
- 伯恩赛德 1897 年的书有没有注明弗罗贝尼乌斯，两种说法。

数学上写稿时要多看一眼的：

- `burnside` p4：$24$ 个旋转留住的画法是 $64$（1 个）、$0$（6 个）、$4$（8 个）、$16$（3 个）、$8$（6 个），平均 8。脚本按立方体顶点真转过。
- `burnside` p8：三棱柱算不算镜像，数不一样（二取代 3 或 4 种，三取代也是 3 或 4 种）。题面要写死哪一种。
- `sylow-applications` 第 6 条的表：60 以下只剩 12、24、30、36、48、56 要另想办法，脚本穷举了 $n_p$ 的可能值。
- `solvable-groups` p6 要给出一对具体的 5-轮换。$(1\ 2\ 3\ 4\ 5)$ 和 $(1\ 2\ 4\ 5\ 3)$ 的换位子是 $(1\ 5\ 2\ 4\ 3)$，照先做右边算的。还要会把结果的 5-轮换共轭成想要的那一个。
- `euclidean-domains` p7：高维格点「最近的不够近」只要说出趋势，别写成定理。
- `unique-factorization` p5 只求正整数解；换成 $x^2+4=y^3$ 就有两组解，别把结论说宽。

篇幅：最可能超的是 `unique-factorization`（125）、`ideals`（115）、`irreducibility`（115）、`sylow`（110）。照上一批「写成的是估的 1.6 倍」的教训，这次是按写成的节倒过来估的，但环的几节没有同类的先例。

---

## 9. 核稿记录

2026-12-25，另开的会话核。数全部自己写脚本重算，前置链按新前置自己沿链查，史料联网核了要紧的。只改了这份稿子。

### 9.1 改了什么

| 在哪里 | 原来 | 改成 | 怎样查出来的 |
| --- | --- | --- | --- |
| `integral-domains` p8 | $n$ 是素数时用 $\Z_n$ 排军官 | 奇素数 | $n=2$ 是反例，穷举 $2\times2$ 排不出 |
| `rings` p3 | 弗伦克尔多要一条，「照他的规矩哪些还算环」 | 多要两条，只就「不是零因子的非零元素要可逆」这一条问；答案仍是 B、D、E | 克莱纳的文章说有两条多出来的公理，而且他只研究有零因子的环，$\Q$ 在他那里可能不算 |
| `unique-factorization` 图 | 每个不可约元都有 8 个对称的伙伴 | $1+i$ 和 $3$、$7$ 只有 4 个 | 逐个数过 |
| `ideals` 第 4 条 | $(a,b)=(\gcd(a,b))$ | 补「$a$、$b$ 不全为 0」和 $n\ge0$ | `divisibility#def-gcd` 要求不全为 0 |
| `sylow` 第 4 条、`sylow-applications` 第 5 条、`solvable-groups` 例 2 | 直接用「陪集上的作用」「子群上的共轭作用」「作用给出到置换群的同态」 | 写明链上没有讲过，当场验 | 在 `group-actions`、`class-equation` 里搜过，都没有 |
| `integral-domains` 第 3 条、第 7 题 | 用 $\C$ | 写明不在链上，$i^2=-1$ 写进题干 | 沿链查 |
| `euclidean-domains` p7 | 开头用拉梅，和归属表撞 | 换成旺策尔 3 月 15 日的话 | 归属表把拉梅给了 `unique-factorization` |
| `euclidean-domains` p5 | $(1,1),(3,2),(7,5)$ | $(1,1),(2,3),(5,7)$，式子跟着改 | `eigenvalues` p2 已用这个次序，也核过史料 |
| `polynomial-rings` 例 2 | 没有定数 | 定了两个多项式，组合验过 | 自己乘开 |
| `direct-products` p3、p4，`unique-factorization` p3 | 写稿时再核 | 核到了，来源写上 | 联网 |
| 3.0 归属表 | 漏了克莱因、RSA 解密、塞翁、斯通和盖尔范德 | 补上 | 逐题对 |
| 4.2、第 5、7 节 | 漏 5 处 | 补：`class-equation` p6 末句、拓扑 `fundamental-group` p5、`modular-arithmetic:184`、`kernel-image` p7 和 `dual-space:212`、`partial-fractions:42`；第 7 节另补 `batch-0.md:471` | 在内容和几份文档里搜 |
| 4.4 节 | | 提醒乙：$x^5-6x+3$ 也被占了 | |

### 9.2 设计上的意见（没有改，写代码的会话定）

讲解或例题已经说掉答案的，要换：

1. `solvable-groups` p2：$A_5$、$S_4$、$D_{50}$、$S_6$ 讲解和例 1 都判过。可换成：A $S_6$ 里不动 6 的全体置换；B 模为 1 的复数对乘法；C $S_5$ 里把 $\{1,2\}$ 仍送到 $\{1,2\}$ 的置换；D $A_7$ 里不动 6、7 的全体；E 实数上全体 $x\mapsto ax+b$（$a\ne0$）。仍选 B、C、E。
2. `maximal-ideals` p1：B、C、E 讲解第 8 条和例 1 都判过。可换成：A $(x-3)$（$\Q[x]$）；B $(x^2-2)$（$\R[x]$）；C $(x^2+2)$（$\R[x]$）；D $([5])$（$\Z_{20}$）；E $(x^2+1)$（$\Z[x]$，商是 $\Z[i]$，不是域）。仍选 A、C、D。
3. `sylow-applications` p3：讲解第 4 条和例 2 对 56 已经算出「8 个西罗 7 子群、48 个元素」，168 又是 8 和 48。去掉克莱因题目也照样成立。可换成：霍尔德 1892 年逐个查 200 以内的元素个数。轮到 132，假如有单群，阶是 11 的元素有几个，留给其余元素（连同 $e$）的位子还剩几个？答案 $(120,12)$。解答接着说：阶是 3 的至少再占 8 个，只剩 4 个位子，西罗 2 子群就只有一个，矛盾。
4. `integral-domains` p5：讲解第 8 条已证 $(a+b)^p=a^p+b^p$，这道难题只剩归纳一步。可换成：先由它证费马小定理，再证 $n\ge2$ 时「$\binom n1,\dots,\binom n{n-1}$ 都是 $n$ 的倍数」当且仅当 $n$ 是素数，并说明 2002 年印度三人的素性判别法从这里起步（年份写稿时核）。`polynomial-rings` p5 要引的 $a^p=a$ 还留着。
5. `finite-abelian-groups` p1：例 1 换个数。可换成：1 到 30 里，有几个 $n$ 使 $n$ 个元素的阿贝尔群只有一种？$19$。
6. `direct-products` p7 第一问开头和第 3 条说掉了，写稿时把重点放在一般的 $m$、$n$ 和秦九韶。

情境撞的、不够严的：

7. `sylow-applications` p4 的足球在 `group-actions` p6 用过，那一节在链上，五边形、六边形两种轴的转角也在那里证了。可换成二十面体的骰子或病毒外壳，或者明写接着那道题往下问。
8. `ideals` 例 2 和 `finite-abelian-groups` p8 都用 $n=55$。`ideals` 可换 $n=77$、$e=7$、$d=43$：密文 8，模 7 得 1，模 11 得 $8^3\equiv6$，拼成 50。
9. 照严口径，`finite-abelian-groups` p3、`solvable-groups` p4、`sylow-applications` p3、`ideals` p3、`unique-factorization` p3 去掉故事都照样成立，不该算有情境。这样 `solvable-groups`、`sylow-applications`、`ideals`、`unique-factorization` 也只有 3 道，连同稿子自己认的三节一共 7 节走纯数学的退路。`sylow-applications` 不照第 3 条换，历史题就只剩 2 道。「历史题都算有情境」这句别当尺子。
10. 不太想做的第 2 题：`burnside` p2、`integral-domains` p2、`ideals` p2、`polynomial-rings` p2、`sylow-applications` p2。点子：`polynomial-rings` p2 改问「二次式 $x^2-x$ 在 $\Z_n$ 里恰有 8 个根，$n$ 最小是几」（$30$）；`burnside` p2 改成「64 种串法，除以 12 约 5.3，猜几种」，先猜后算；`integral-domains` p2 改成给出 $1$ 连加的表、倒推是哪一个环。

别的：

11. `solvable-groups` p7 的「去掉有限的一串」没有说清去掉以后定义是什么，两个人会读成两种。写死成「允许换位子群一直取下去、只要求全部的交是 $\{e\}$」，或者删掉这一问。去掉「正规」时商群没有意义，也要在题里点明。
12. 乙要用「从域出发、像的环 $1\ne0$ 的环同态是单射」，建议在 `maximal-ideals` 第 6 条后面单独立一条定理（如 `thm-field-hom-injective`），别留给乙自己推。
13. `integral-domains` p6 造分式域时，`rational-construction` 不在链上，推导要自己写全，只能链过去比照。
14. `unique-factorization` 讲的其实是两件事：唯一分解，高斯整数和两个平方数之和。见 9.4 节。

### 9.3 核过没问题的

- 14 节全部数值答案、例题和图里的数。拿不准的几处：$24$ 个旋转留住的画法（64、0、4、16、8）、三棱柱 3 种（分镜像 4 种）、换位子两条、60 以下剩 12、24、30、36、48、56、模素数拆成的次数那张表，都对。
- 前置：新前置试算，层级不变、无环、多余前置 0；波次对。链外的引用除 9.1 节所列，都只是旁白或「留给别的节」。
- 锚点：第 3、4 节引的都存在；第 4.1、4.4 节的条件逐条对过。`rational-construction` p8（4）和整环的定义一致。
- 选择题字母：已写 17 道是 A 7、B 8、C 8、D 10、E 7，加上这批各 15，对。术语 48 条，对。

### 9.4 篇幅

- 批次 32 写成的微分几何，7 到 9 个锚点的写成 90 到 96（`exterior-derivative` 到 104），11 到 16 个的多在 93 到 124，只有 `stokes-on-manifolds` 到 136。照这个比，`rings`（12 个锚点估 90）、`euclidean-domains`（12 个估 95）偏低，各加 10 到 15。
- 可能超过 130 的：`unique-factorization`（最可能）、`ideals`、`irreducibility`、`sylow`。
- 建议请用户先答应一件事：`unique-factorization` 写出来超过 130，就把主线第 8 到 10 条、两道例题和 p2 到 p4、p6 拆成新节 `two-squares`「两个平方数之和」，挂在它后面。新 id 撤不回，所以要先问。没超就不拆。
