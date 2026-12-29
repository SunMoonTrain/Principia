# 批次 33 · 抽象代数：域扩张和伽罗瓦理论 9 节（决定稿乙）

2026-12-25 起草，**待用户过目批准**。只写了这一份稿子，没有改 `content/`、plan.md、TODO.md、代码、别的稿子，没有碰 `progress/`。群剩下的 6 节、环 8 节在稿子甲 `batch-33-groups-rings.md`，下面叫「甲」。两份合起来是一批。

文中约定：

- `小节:行号` 指那一节的 `lesson.md`；`小节 pN` 指第 N 题；`#锚点` 指锚点。没写领域名的小节都是抽象代数的。
- 甲的 14 节和这 9 节都还没写。引到它们的锚点时，指的是两份稿子里定的名字。写完以后以正文为准。
- 层级、前置链、多余前置用只读脚本试算过，脚本里同时放了甲的改动和这里的改动。落盘以构建为准。
- 「我替你定的」：小事，照推荐写进正文，不同意直接改。
- 有数的答案都用 node 脚本算过。写稿、审查照流程独立重算。
- 史料后面写网址。写「没查到」的，写稿时在那一句末尾括注「（暂找不到来源）」，或再查一次。
- 题目后面的「史」是历史题，「境」是照严口径算有情境的题，历史题都算有情境。没有标的是纯数学题。

---

## 批准和补充

2026-12-25 起草、核稿完。用户当天答「都新建」（`molecular-vibrations`、`lorentz-representations`），见批次 34 的两份决定稿。「准不准超 130 分钟」没有请用户定，照旧守 130，真有哪节写足超了再问。

写代码的会话定的（能撤）：

- 特征 p 讲到哪、「群可解推出根式可解」只叙述、`S_5` 的证法不走柯西定理、`galois-correspondence` 加挂 `constructibility`：四件都照推荐。
- 第 9 节「设计上的意见」全部采纳，逐条照改，下面抄一遍要点；写稿时发现行不通的，写明理由另想。

写到这一批时已经变了的（2026-12-25 记）：

- `finite-abelian-groups` 里已经证了「$p$ 是素数时 $\Z_p^\times$ 是循环群」（`thm-prime-units-cyclic`），根的个数当场证。`finite-fields` 只引它，证一般的有限域；推论 `thm-zp-units-cyclic` 不再另立。
- `finite-abelian-groups#thm-exponent`（最大的阶是每个阶的倍数）、`#thm-cyclic-criterion` 可引。
- 「每个类的 $p$ 次方是它自己」写在 `integral-domains#thm-freshman-dream` 后面的正文里，没有单独的锚点。
- `solvable-groups` 第 4、5、7、8 题用过伽罗瓦的 20 种换法、四次方程的 24→12→4→2→1、费拉里 1540 年、凯莱 1861 年的六次方程，伽罗瓦线上的节回指，别重做。
- `orthogonality-relations`（群表示论）第 1 题用过拉格朗日 1770 年前后的 $(x+\omega y+\omega^2z)^3$，问的是符号表示的重数和 $-27$；`radical-extensions` 第 5 题草案问 $t^3$ 在不在域 $F$ 里，不是一问，可以留，回指一句，别从头介绍他。
- `unique-factorization` 用过梅钦、策梅洛、戴德金的十五个数；`maximal-ideals` 第 6 题用过奇波拉的开平方。
- `irreducibility` 已写完：锚点 `thm-low-degree`、`thm-rational-root`、`thm-gauss-factor`、`thm-eisenstein`、`thm-reduction-mod-p`、`thm-prime-cyclotomic`、`thm-irreducible-quotient-field`、`thm-substitution-irreducible`。求逆元用过 $\alpha^3=\alpha+1$ 时的 $\frac1{\alpha^2+1}$ 和 $\frac1{\beta^2-\beta+1}$，这两个数别再用；例 1 是海亚姆的四分之一圆，说直尺圆规作不出来的证明见 `constructibility`，那一节回指；$x^4-7x^2-3x+1$ 模每个素数都拆得开，说要用伽罗瓦群，留给 `galois-groups`。
- **`field-extensions` 第 8 题「到今天没有人知道是哪一个」过时了**：2026 年 12 月 OpenAI 公布了沙努埃尔猜想的 Lean 证明，至少两方独立重跑通过，没有同行评审（查证见批次 35 的来源登记）。由它推出 $e+\pi$、$e\pi$ 都是超越数。题照留（初等的论证只说得出「至少一个」，正是好处），末句照这个地位写。
- `field-extensions` 已写完：锚点 `def-field-extension`、`def-adjoin`、`def-extension-degree`、`thm-tower`、`thm-minimal-polynomial`、`thm-simple-algebraic`、`thm-finite-algebraic`、`thm-algebraic-subfield`、`thm-dimension-over-field` 等（`thm-field-hom-injective` 在 `maximal-ideals`）。用掉了婆什迦罗、拉马努金第 525 题、香克斯、刘维尔、朱载堉的半音；$x^4-10x^2+1$ 是 $\sqrt2+\sqrt3$ 的极小多项式。它许诺了两件：「有的五次方程，根不能只用有理数、四则运算和开方写出来」归 `quintic`；$[E:F]$ 和 $[G:H]$ 写法一样不是巧合，归 `galois-correspondence`。第 4 题的解答证过 $\cos20^\circ$ 的次数是 3，`constructibility` 回指，别重推。
- `splitting-fields` 已写完：锚点 `thm-adjoin-root`、`def-splits`、`def-splitting-field`、`thm-splitting-exists`、`def-transport`、`thm-extend-one-root`（指定把 $\alpha$ 送到 $\beta$，种数是 $\varphi m$ 在 $E'$ 里不同的根的个数）、`thm-isomorphism-extension`、`thm-splitting-unique`、`def-multiple-root`、`def-formal-derivative`、`thm-repeated-root`、`thm-irreducible-char-zero`。例 1 推全了 $x^3-3x+1$ 的另两个根和三个余弦值，后面别重推。第 5 题证过次数整除 $n!$、五次多项式不可约当且仅当次数是 5 的倍数，可回指。它许诺：「不可约却有重根」的例子、「有几种延长等于次数」归 `galois-extensions`。第 2 题用过 $\mathbb Z_5$ 上的 $x^5-3$、$x^5-x-3$，讲解用 $x^2+1$ 造过 9 个元素的域，`finite-fields` 换开；第 8 题用过开普勒「最小的说不出来」，`galois-groups` 第 8 题换角度。全节没有选择题，字母表 B、C、E 空出来了。
- `finite-fields` 已写完（4729 字、91 分钟）：锚点 `def-finite-field`、`thm-finite-field-order`、`def-f4`、`def-f8`、`def-fq`、`thm-field-fermat`、`thm-finite-field-exists`、`thm-finite-field-unique`、`thm-multiplicative-group-cyclic`、`def-primitive-element`、`thm-irreducible-every-degree`、`thm-finite-subfields`、`def-frobenius`、`thm-frobenius`、`thm-one-root-enough`。没有另立 $\Z_p$ 的乘法群那一条，引 `finite-abelian-groups#thm-prime-units-cyclic`。用掉了 RAID 6、AES 的 57×83、二维码、希尔密码添符号、伽罗瓦 1830 年的 343 元域、移位寄存器、高斯数素数和数不可约多项式、高斯日记的最后一条、奥扎南的牌和 16 人高尔夫、佐藤的倒数表。
- `galois-correspondence` 已写完（5037 字、97 分钟）：锚点 `thm-artin`、`def-galois-correspondence`、`thm-galois-correspondence`、`thm-finitely-many-intermediate`、`thm-conjugate-intermediate`、`thm-normal-intermediate`、`thm-abelian-doubling`、`thm-fermat-prime-polygon`。「周期」只在例 2 起名，没有锚点、没有进表，`radical-extensions` 当名词用就要把定义挪进讲解。第 5 题直接用「$x^4-4x+1$ 的群是 $S_4$」，全站还没有哪一节证过，讲四次方程时可以补。用掉了里歇洛的 257 边形、$\Q(\sqrt2,\sqrt3,\sqrt5)$ 的 16 个域、高斯的 19、17 位小数都一样的两个和（贝西科维奇）、伽罗瓦的命题二和三、赫尔梅斯的十年。`radical-extensions` 第 8 题（11 次单位根）可以回指例 2 和它的第 8 题。
- `galois-extensions` 已写完（5081 字、98 分钟）：锚点 `thm-automorphism-bound`、`def-algebraic-extension`、`def-normal-extension`、`thm-normal-splitting`、`thm-inseparable-example`、`def-separable`、`thm-char-zero-separable`、`thm-extension-count`、`def-fixed-field`、`thm-galois-equivalent`、`def-galois-extension`、`thm-images-minimal-polynomial`、`thm-galois-intermediate`。它许诺：$|H|=[E:E^H]$ 和「$K/F$ 什么时候是伽罗瓦扩张」归 `galois-correspondence`；第 5 题末尾说 $x^4-2$ 和 $D_4$ 的对照不是碰巧，也归那一节。$\Q(\sqrt2,\sqrt3)$ 里两个根号同时变号的固定域 $\Q(\sqrt6)$ 已算过，别再当题。用掉了正五边形的边和对角线（$n=3,5,85$）、$x^6-3$ 和 $x^6+3$、「两级都正规」的假证明、伽罗瓦的两条引理和泊松的批注、施泰尼茨的完全域。
- 它的第 8 题用掉了 $x^3-7x+7$、$x^3-4x+2$，并判出群各有 3 个、6 个元素，正好是 `radical-extensions` 第 4 题草案的 B、C 两项：那一节 B 换 $x^3-21x+28$（判别式 $126^2$），C 换 $x^3-6x+3$（判别式 621，不是平方数）。泊松的批注找到了来源，写在引理三旁边。
- `galois-groups` 已写完（4373 字、85 分钟）：锚点 `def-field-automorphism`、`def-galois-group`（对任何域扩张都写 $\Gal(E/F)$）、`thm-roots-to-roots`、`thm-determined-by-generators`、`thm-finite-endomorphism`、`thm-simple-automorphism-count`、`thm-galois-permutation`、`def-galois-group-of-polynomial`、`thm-relations-preserved`、`thm-transitive`（$E$ 是某个 $h$ 的分裂域，$g$ 是另一个不可约多项式也成立）、`def-transitive`、`thm-cyclotomic-prime-group`。「传递」没有进术语表，`quintic` 当名词用就补。它许诺：$\Q(\sqrt[3]2)$ 少掉的两个自同构到哪里去了、什么时候一个也不少，归 `galois-extensions`；那一节例 1 表里几个域的自同构个数这里都算过，回指。$x^4-2$ 的群是 $D_4$ 在例 1，$\sigma$ 由 $\sqrt[4]2$、$i$ 的去处定。「不可约时群的元素个数是 $n$ 的倍数」在第 6 题第（3）问，`quintic` 引。用掉了伽罗瓦的错开一位的表（$n=7$）、$x^4-20x^2+90$、$x^3-2$ 配 $x^3-3$、$x^3-4$、$x^3-3x+1$、海伦和秦九韶的 400、达布和克莱因、$V=a-b$ 的六行表、哪一个是 $i$。`galois-extensions` 第 6 题的 $V$、第 8 题的 $x^3-3x+1$ 要错开角度。
- `constructibility` 已写完：锚点 `def-constructible-number`、`thm-constructible-field`、`thm-one-step`、`thm-constructible-tower`、`thm-power-of-two`、`thm-doubling-cube`、`thm-trisection`、`thm-prime-polygon`、`thm-gauss-wantzel`。第 6 题换成只差一个符号的一对 $x^4-4x-1$（作得出）和 $x^4-4x+1$（作不出，对应的三次方程 $t^3-4t-16$ 不可约，判别式 $-6656$ 不是平方数）。**`galois-correspondence` 第 5 题原来接的 $x^4-4x+2$ 改接 $x^4-4x+1$**。它许诺两件归 `galois-correspondence`：$\cos\frac{2\pi}{17}$ 的式子怎样想到，每个费马素数 $p$ 的正 $p$ 边形为什么都作得出。用掉了提洛斯祭坛、托勒密弦表、高斯的 255、256、257、梅瑟的折纸、1775 年巴黎科学院、格里森的三等分工具。
- `quintic` 已写完（4663 字、90 分钟），抽象代数到此写完。锚点 `def-root-formula`、`def-radical-expression`、`thm-one-root-all-roots`、`thm-transposition-generates`、`thm-two-nonreal-roots`、`thm-quintic-unsolvable`、`thm-no-general-formula`。「传递子群」进了术语表，定义在 `galois-groups#def-transitive`。$x^5-4x+2$ 的小根是 $0.50849\,94846\,57332\ldots$，决定稿写的 $0.50849948$ 没有错，写成十位时末位是 6，别照进位写成 7。用掉了德根 1821 年的方程、内部收益率、范罗门、棣莫弗的两个方程、克罗内克 1856 年、鲁菲尼的漏洞、杰勒德和埃尔米特。
- `radical-extensions` 已写完（5238 字、101 分钟）：锚点 `thm-cardano`、`def-radical-extension`、`def-solvable-by-radicals`（说的是根全部写得出）、`def-cubic-discriminant`、`thm-cubic-discriminant`、`thm-cubic-group`、`def-casus-irreducibilis`、`thm-cyclotomic-abelian`、`thm-kummer-abelian`、`thm-radical-galois-closure`、`thm-solvable-necessary`（特征 0、次数不小于 1）、`thm-galois-criterion`。$x^4-4x+1$ 的群是 $S_4$ 在这里证了。「每个根都是某一种取法的结果，不是每一种取法都给出根」已从第 7 题删掉，`quintic` 要自己说，不能回指。例 2、误区用过 $x^3-3x+1$，讲解说过「$\Q(2\cos40^\circ)$ 不是 $\Q$ 的根式扩张」，第 6 题第（2）问问过它，`quintic` 第 7 题（1）别照样再问。用掉了塔尔塔利亚的诗、《大术》的 20、达科伊的四次方程、切球和马哈尼、正七边形的 $7(2+3\omega)$、旺策尔 1843 年、凯莱 1861 年的 $AB(A+B)$、范德蒙德的 $x^{11}=1$。
- `ideals` 第 8 题用过柯西的 $\R[x]/(x^2+1)$ 和科克尔的 $j$。

采纳的设计意见：

- galois-correspondence p2：第 6 题的提示会写出 2^n-1，等于给了答案。建议改问 Q 和 Q(√2,√3,√5) 之间两头也算一共有几个域，答案 16
- quintic p1 的 A（x^5-7）是讲解的例子。建议换成 x^5+x^4+x^3+x^2+x+1=0，仍选 A
- radical-extensions p4 的 A 讲解判过，E 是例 2 把 x 换成 -x。建议 A 换 x³-6x+2（判别式 756），E 换 x³-13x+13（判别式 4225=65²），仍选 B、D、E
- constructibility p1 的 A、D 是同一个数（√(2+√3)=2cos15°）。建议 D 换 cos36°
- galois-groups p4：√2、√3、√5 是直角三角形，一眼就有面积。建议换成 √2、√3、√7，答案 20
- finite-fields p5 末问 N_n≥1 讲解已经证过。建议改问随手挑一个 n 次首一多项式，不可约的机会约是多少（约 1/n）
- quintic p4 的常数 6 是编的。建议用棣莫弗自己的例子 5y+20y³+16y⁵=4，答案 a=4、b=17；他算的 682 那个例子，根正好是 2，解答可以接着讲
- splitting-fields p1 平，这一节的历史题也偏少（第 8 题去掉施泰尼茨照样成立）。建议 p1 换成吉拉尔 1629 年的 x⁴=4x-3，分裂域次数是 2
- galois-extensions 照严口径只有 3 道有情境。建议 p4 接上拆根号的老办法（来历没查），或者写明走纯数学的退路
- galois-groups p2 和讲解、galois-extensions 例 1 是一件事。建议换成 x⁴-10x²+1 的四个根从小到大编号，一个自同构把 4 送到 3，问 1 去哪里，答案 2
- x³-3x+1 在三节都当例子，后两节写「见分裂域例 1」，别重推；constructibility 和 splitting-fields 同一波，不能互引
- 甲的 integral-domains 要给分式域加锚点 def-fraction-field（稿子 2.4 节第 1 条），甲那边还没有做，要写进那一节的交代

## 0. 一页摘要

- 范围 9 节，**不拆、不合、不新建 id**，合计约 **1045 分钟**，每节 95 到 125 分钟。没有一节估过 130 分钟，最险的三节是 `field-extensions`、`galois-correspondence`、`radical-extensions`，各 125。
- 接着甲的 6 波再排 7 波，全批 23 节共 13 波，总表在第 1 节。
- 前置改 3 节：`field-extensions`、`finite-fields`、`galois-correspondence`。层级一节不变，没有成环，多余前置 0。
- 两件先定下来的事：
  - **特征。** 定义和基本定理对一般的域说，凡是「可分」用得上的地方写进条件。特征 0 时可分自动成立，在 `splitting-fields` 证一次。例子和题目用特征 0 的，只留一个特征 $p$ 的反例 $x^p-t$。`radical-extensions`、`quintic` 只讲特征 0。
  - **「阶等于次数」证在 `galois-extensions`。** 它靠的同构延拓定理证在 `splitting-fields`。`galois-groups` 不许先用，那里的几个群各自当场验。
- 几条关键的论证，都改成了链上够用的版本：
  - 伽罗瓦群是 $S_5$：不用「有 5 阶元素」，因为柯西定理在 `sylow`，不在链上。改用「哪两个根能单独对调」分组，只要传递性和一个对换（3.9 节第 2 条）。
  - 次数是 4 却作不出：`constructibility` 第 6 题用配方直接证 $x^4-4x+2$ 的实根作不出，不等伽罗瓦理论。对称的说法（$S_4$ 和 $S_3$ 之间没有子群）放在 `galois-correspondence` 第 5 题。
  - 正十七边形作得出：归 `galois-correspondence`，所以它要加挂 `constructibility`。
- 「没有求根公式」照字面说准：对每个 $n\ge5$，没有一个只用系数、四则运算和开方写成的式子，能给出每个 $n$ 次方程的全部根。有的五次方程照样解得出，$x^5-4x+2$ 的根连单独写也写不出。
- 每节 3 到 6 道历史题，9 节合起来 37 道。
- 没有非得用户拍板的事（第 6 节）。

---

## 1. 这一批写哪几节

`proofPolicy` 照领域的 `full`，9 节都不另写。只叙述、不证的有四条，都在正文里写明「这是定理，这里不证」：$\pi$ 是超越数；高斯-旺策尔定理里 $n$ 不是素数的部分；伽罗瓦群可解推出根式可解；一般的 $n$ 次方程（系数当变元）的群是 $S_n$。

| 波 | id | 层 | 分钟 | 新概念 |
| --- | --- | --- | --- | --- |
| 7 | `field-extensions` | 16 | 125 | 扩张的次数；极小多项式 |
| 8 | `constructibility` | 17 | 120 | 可作图数 |
| 8 | `splitting-fields` | 17 | 115 | 分裂域；形式导数 |
| 9 | `finite-fields` | 18 | 120 | 有限域；本原元 |
| 9 | `galois-groups` | 18 | 105 | 域的自同构；伽罗瓦群 |
| 10 | `galois-extensions` | 19 | 115 | 正规扩张、可分扩张；固定域 |
| 11 | `galois-correspondence` | 20 | 125 | 伽罗瓦对应 |
| 12 | `radical-extensions` | 21 | 125 | 根式扩张；根式可解 |
| 13 | `quintic` | 22 | 95 | 求根公式的确切意思 |

**全批的波次**（甲、乙合起来，23 节）：

| 波 | 节 | 份 |
| --- | --- | --- |
| 1 | `burnside`、`direct-products`、`solvable-groups`、`sylow`、`rings` | 甲 |
| 2 | `finite-abelian-groups`、`sylow-applications`、`integral-domains`、`ideals` | 甲 |
| 3 | `polynomial-rings` | 甲 |
| 4 | `maximal-ideals`、`euclidean-domains` | 甲 |
| 5 | `unique-factorization` | 甲 |
| 6 | `irreducibility` | 甲 |
| 7 | `field-extensions` | 乙 |
| 8 | `constructibility`、`splitting-fields` | 乙 |
| 9 | `finite-fields`、`galois-groups` | 乙 |
| 10 | `galois-extensions` | 乙 |
| 11 | `galois-correspondence` | 乙 |
| 12 | `radical-extensions` | 乙 |
| 13 | `quintic` | 乙 |

- 从第 3 波起几乎一波一节，是一条长链，拆不开。`sylow`、`burnside`、`finite-abelian-groups`、`sylow-applications` 都不在第 7 到 13 波的链上，写得晚一点也不挡路。
- `finite-fields` 后面没有节等它，第 9 到 13 波哪一波写都行。
- 同一波里的节互相不在链上，别互相引，要提只当旁白。
- 估法同甲：每个带锚点的定义、定理 10 到 11 分钟，证明长的加，两道例题另加 10 到 15 分钟。对照批次 32 写成的 `tangent-spaces` 95、`tensor-fields` 120、`lie-derivative` 122。那边是 `sketch`，这里证明写全，所以往高里估。

---

## 2. 大纲改动清单

### 2.1 新建的 id、改的 id

没有。`radical-extensions` 讲「根式可解推出群可解」，`quintic` 讲「有的五次方程群是 $S_5$」，是两件事，各有例题，不合。`galois-groups`、`galois-extensions` 也不合：前一节只看置换，后一节才数个数。

### 2.2 前置

| 节 | 现在 | 改成 | 理由 |
| --- | --- | --- | --- |
| `field-extensions` | `maximal-ideals`、`irreducibility`、`math.linear-algebra.vector-spaces` | `irreducibility`、`math.linear-algebra.vector-spaces`、`math.complex-analysis.complex-roots` | 前一个经 `irreducibility` 接上，留着是多余前置（甲 2.2 节同一条）。后面八节到处用单位根，`complex-numbers` 里没有，挂一次全线都有 |
| `finite-fields` | `splitting-fields` | 加 `cyclic-groups` | 证非零元素成循环群，要「$d$ 阶循环群恰有 $\varphi(d)$ 个生成元」和 $\sum_{d\mid n}\varphi(d)=n$ |
| `galois-correspondence` | `galois-extensions` | 加 `constructibility`、`isomorphism-theorems` | 正十七边形是第二道例题；中间域的群同构于商群，要同态基本定理 |

- 试算：三处连同甲的六处全改以后，全站 726 节里没有一节变层，没有成环，多余前置 0。`galois-extensions` 起的层级不靠新加的几条，它们都比较浅。
- 挂上 `complex-roots` 以后，单变量微积分的 `closed-interval-properties`（零点定理）也进了链，`quintic` 正好用得上，不必再加前置。
- 讨论过不改的：
  - `quintic` 不加 `sylow`：换了证法，不要柯西定理。
  - `quintic` 不加 `math.analysis.intermediate-value`：只用零点定理一句，引 `closed-interval-properties#thm-zero`，旁白链到严格证明。
  - `galois-groups` 不加 `group-actions`、`permutation-parity`：传递性用大白话说；奇偶到 `radical-extensions` 才用，那时经 `solvable-groups` 接上。
  - `radical-extensions` 不加 `isomorphism-theorems`：经 `galois-correspondence` 接上。
  - `splitting-fields` 不加 `math.calculus.derivative-rules`：形式导数自己定义，不取极限。（它现在经 `complex-roots` 其实也在链上，旁白可以提。）
  - `finite-fields` 不当 `galois-groups` 的前置：伽罗瓦那条线不需要特征 $p$ 的例子。有限域的伽罗瓦群只在 `finite-fields` 里用旁白说一句。
  - 哪一节都不加 `math.complex-analysis.liouville`：代数基本定理不需要。分裂域抽象地造得出来；`quintic` 里最后两个根由实系数二次方程求出，也不用它。
- 别的领域指向这 9 节的前置：没有。

### 2.3 标题、goal

标题都不改。goal 改 9 节：

| 节 | goal 改成 |
| --- | --- |
| `field-extensions` | 会求代数元的极小多项式和扩张的次数，用次数的乘法公式计算，并证明代数数的和、差、积、商仍是代数数。 |
| `constructibility` | 会把尺规作图翻译成一串二次扩张，证明三等分任意角和倍立方不能用尺规完成，并判断一些正多边形作不作得出。 |
| `splitting-fields` | 会构造多项式的分裂域并求它的次数，证明同一个多项式的分裂域都同构，并用形式导数判断有没有重根。 |
| `finite-fields` | 知道有限域的元素个数恰好是素数的幂，会构造$\mathbb{F}_4$、$\mathbb{F}_8$并在其中计算，并证明有限域的非零元素组成循环群。 |
| `galois-groups` | 会把伽罗瓦群的元素写成多项式的根的置换，求出一些多项式的伽罗瓦群，并说明哪些置换做不到。 |
| `galois-extensions` | 会判断扩张是否正规、是否可分，并证明伽罗瓦扩张的伽罗瓦群的阶等于扩张的次数。 |
| `galois-correspondence` | 会写出伽罗瓦扩张的中间域与伽罗瓦群的子群之间的一一对应，并用正规子群认出哪些中间域仍是伽罗瓦扩张。 |
| `radical-extensions` | 会把根式求解写成一串根式扩张，用它看懂三次方程的求根公式，并证明根式可解的多项式的伽罗瓦群可解。 |
| `quintic` | 会证明一些五次多项式的伽罗瓦群是$S_5$，由此说明五次和更高次的方程没有求根公式，并举出仍然解得出的五次方程。 |

`galois-groups` 原来写「简单扩张的伽罗瓦群」。「简单」是「容易」的意思，可「单扩张」是另一个有定义的词（添一个元素得到的扩张），会误读，所以改掉。

### 2.4 请甲补的

都是小事，写甲那几节的会话顺手做：

1. `integral-domains` 主线第 10 条的「分式域」是旁白。`galois-extensions` 的反例要用 $\Z_p$ 上的有理式域，请把那一句写成带锚点的一段（`def-fraction-field`，结论放第 6 题证）。甲已经把 `fraction-field` 列进了术语表，按规矩本来也要锚点。
2. `maximal-ideals` 里「域到非零环的环同态是单射」没有单独立定理。甲的核稿意见（甲 9.2 节第 12 条）建议在那里立一条 `thm-field-hom-injective`。甲立了，`field-extensions` 就只引；没立，`field-extensions` 自己立，名字一样，两行证完。
3. `irreducibility#def-primitive-polynomial` 的「本原多项式」和编码书上的 primitive polynomial 是两回事。`finite-fields` 里一律不说「本原多项式」，改说「根是本原元的不可约多项式」，并提醒一句。甲不用动。
4. 甲核稿时提到，`unique-factorization` 写出来要是超过 130 分钟，就把后一半拆成新节。这里只用它的 `thm-polynomial-ufd`，在前一半，拆不拆都不影响乙，波次也不变。

---

## 3. 每节的内容安排

### 3.0 各节共用

**哪个结论归哪一节讲一次**：

| 结论 | 归哪节 | 谁要用 |
| --- | --- | --- |
| 任何域上的向量空间：基、维数照旧 | `field-extensions` | 后面全部 |
| 方程比未知数少，就有非零解（任何域） | `field-extensions` | `galois-correspondence` 证阿廷定理 |
| 代数数、超越数起名 | `field-extensions` | `constructibility`、`radical-extensions` |
| $\cos\frac{2\pi}p$ 的次数是 $\frac{p-1}2$ | `constructibility` | `galois-correspondence` |
| 费马素数起名、必要条件 | `constructibility` | `galois-correspondence` |
| $p$ 是费马素数时作得出 | `galois-correspondence` | |
| 添一个根（克罗内克）、同构延拓、分裂域唯一 | `splitting-fields` | 后面全部 |
| 形式导数、重根判别；特征 0 时不可约就没有重根 | `splitting-fields` | `finite-fields`、`galois-extensions` |
| $\mathbb F_q$ 的存在唯一、非零元素成循环群 | `finite-fields` | 计算机那条线 |
| 传递性；$\mathrm{Gal}(\Q(\zeta_p)/\Q)\cong\Z_p^\times$ | `galois-groups` | `galois-correspondence`、`quintic` |
| 阶等于次数、四条等价 | `galois-extensions` | `galois-correspondence` |
| 单扩张定理（一个元素生成） | `galois-extensions` p6 | 只当旁白 |
| 三次方程的判别式和 $A_3$ | `radical-extensions` | |
| 根式可解推出群可解 | `radical-extensions` | `quintic` |

**情境归属**（归别的节的不用，一句话的例子也不用）：

| 节 | 情境 |
| --- | --- |
| `field-extensions` | 拉马努金的根式恒等式、刘维尔 1844 年、香克斯 1974 年的「难以置信的恒等式」、$e$ 与 $\pi$（埃尔米特、林德曼） |
| `constructibility` | 提洛斯岛的祭坛、阿基米德的刻度尺、丢勒的正七边形、旺策尔 1837 年、巴黎科学院 1775 年、折纸、高斯列的边数、格里森的三等分角器 |
| `splitting-fields` | 开普勒说正七边形不可知、许德的重根规则、不先分解就添根的软件、施泰尼茨 1910 年（只说分裂域不计同构只有一个，第 8 题） |
| `finite-fields` | 二维码、高级加密标准（AES）、伽罗瓦 1830 年的论文、奥扎南的十六张牌、移位寄存器和金星雷达 |
| `galois-groups` | 海伦的面积公式、伽罗瓦的排列表、实数没有别的自同构、$i$ 和 $-i$ 分不分得开 |
| `galois-extensions` | 施泰尼茨 1910 年（只说「不可约却有重根」的一类；甲的 `integral-domains` p7 用的是他把特征 0 和 $p$ 分开讲，三处别说同一句话）、伽罗瓦的引理和泊松的批注、三个根按圈相乘 |
| `galois-correspondence` | 正十七边形、高斯的十九边形、赫尔梅斯的十年、伽罗瓦论文的命题二和三、贝西科维奇 |
| `radical-extensions` | 菲奥尔和塔尔塔利亚 1535 年的比赛、卡尔达诺的 $x^3+6x=20$、费拉里的四次方程、拉格朗日的预解式、不可约情形、范德蒙德的 11 次单位根 |
| `quintic` | 范罗门 1593 年的 45 次方程、棣莫弗 1707 年、鲁菲尼的漏洞、阿贝尔 1824 年、克罗内克 1856 年、埃尔米特 1858 年、杰勒德 |

- 和甲分着用的：伽罗瓦的绝笔信归甲的 `sylow-applications`，这里引的是 1831 年那篇论文；拉格朗日四个变元的 $ab+cd$ 归甲的 `solvable-groups`，这里只用三个根的预解式；三十六军官归 `integral-domains`，这里用四阶的十六张牌；分享秘密和里德-所罗门码的式子归 `polynomial-rings`，这里只说运算在哪个域里做。
- 已写小节用过、要躲开的：$x^3=15x+4$ 和邦贝利、把 10 分成两份积为 40（`complex-numbers` 开头、p1）；$\cos72^\circ$ 的值（`complex-roots` p6）；代数数可数（`countable-subsets` 的题，康托尔的证法）；折纸把纸边三等分（`nested-intervals` 的题）；高斯批评欧拉、拉格朗日先假定有根（`liouville` p8，那里说的正是「有了分裂域才算数」，所以 `splitting-fields` 不再出这道）；$2^{32}+1$ 的因数 641（`cosets-lagrange` p8）；求 $\pi$ 的无穷乘积（韦达，`special-limits`）。
- 「旺策尔」照甲的译名，交代里写作「万策尔」，全领域统一用「旺策尔」。

**选择题的字母**：甲写完以后五个字母各 15。这 9 节照下表放，合起来 A 20、B 20、C 21、D 21、E 20。

| 题 | 字母 | 题 | 字母 |
| --- | --- | --- | --- |
| `field-extensions` p4 | C、E | `galois-extensions` p1 | A、B、D |
| `constructibility` p1 | A、C、D | `galois-correspondence` p3 | B、C、E |
| `splitting-fields` p2 | B、C、E | `radical-extensions` p1 | A、C、D |
| `finite-fields` p1 | B、D | `radical-extensions` p4 | B、D、E |
| `galois-groups` p1 | A、E | `quintic` p1 | A、C、D |

**写法**：
- 每节照五个固定的二级标题；每个定义配「为什么这样定义」、边界情况、读法。
- 「域扩张 $E/F$」不是商，每节第一次写到时提醒一句。
- 三句最容易说满的话，各有一处专门破它：
  - 「次数是 2 的幂就作得出」：`constructibility` 第 9 条和 p6。
  - 「不可约就没有重根」：`galois-extensions` 第 4 条的 $x^p-t$。
  - 「次数相等就同构」：`field-extensions` 误区，$\Q(\sqrt2)$ 和 $\Q(\sqrt3)$。
- 史实里「谁先证的」都写成「1837 年发表的证明」这种说法，不写「第一个想到」。

### 3.1 `field-extensions` 域扩张与代数元

**问题**：只给你 $\theta=\sqrt2+\sqrt3$ 这一个数，配上全体有理数，只许加减乘除。能不能把 $\sqrt2$ 单独算出来？两个数已经加在一起了，看着分不开。

**讲解主线**：
1. 例子先行：$\theta^3=11\sqrt2+9\sqrt3$，所以 $\sqrt2=\frac{\theta^3-9\theta}2$。分得开。再问：$\theta$ 生成的数系有多大，怎样量？
2. 定义（`def-field-extension`）：$F\subseteq E$ 都是域、运算相同，$E$ 叫 $F$ 的扩张，记作 $E/F$。定义（`def-adjoin`）：$F(\alpha)$ 是 $E$ 里含 $F$ 和 $\alpha$ 的最小子域，就是全体 $\frac{f(\alpha)}{g(\alpha)}$；$F(\alpha,\beta)=F(\alpha)(\beta)$。定理（`thm-field-hom-injective`）：域到非零环的环同态是单射，由 `maximal-ideals#thm-field-two-ideals`。
3. 定义（`def-vector-space-over-field`）：把 [抽象向量空间] 的定义里「实数」换成域 $F$，别的一字不改。那里只对实数、复数说过话，所以要用的三件事在这里重证，每件几行：
   - `thm-underdetermined-system`：任何域上，方程比未知数少的齐次线性方程组有非零解。对方程个数归纳，解出一个未知数代进去。
   - `thm-dimension-over-field`：由 $k$ 个向量生成时，多于 $k$ 个的向量线性相关；所以基的个数一定；能由有限个向量生成的都有基。
   - 写法唯一。证明和 `linear-independence#thm-unique-coefficients` 一字不差，链过去。
4. 定义（`def-extension-degree`）：$[E:F]$ 是 $E$ 当作 $F$ 上向量空间的维数，叫扩张的次数；有限时叫有限扩张。例：$[\C:\R]=2$，接住 `vector-spaces:39` 的许诺。边界情况：$[E:F]=1$ 当且仅当 $E=F$。记号和子群的指数 $[G:H]$ 一样，`galois-correspondence` 会说明不是巧合。
5. 定理（`thm-tower`，次数的乘法公式）：$F\subseteq K\subseteq E$，两层都有限，则 $[E:F]=[E:K][K:F]$。证明：两组基两两相乘。推论：中间域的次数整除总次数。
6. 定义（`def-algebraic-element`）：$\alpha$ 是某个非零 $f\in F[x]$ 的根，叫 $F$ 上的代数元，不然叫超越元。说代数，必须说在哪个域上。
7. 定理和定义（`thm-minimal-polynomial`、`def-minimal-polynomial`）：$\alpha$ 是代数元，则满足 $g(\alpha)=0$ 的 $g\in F[x]$ 恰是某个首一多项式 $m$ 的倍数。$m$ 不可约，叫极小多项式。证明：代入 $\alpha$ 是环同态，核是主理想（`euclidean-domains#thm-polynomial-pid`），$E$ 是整环所以 $m$ 不可约。用法：找到一个首一的不可约多项式以 $\alpha$ 为根，它就是。
8. 定理（`thm-simple-algebraic`）：$\deg m=n$，则 $F(\alpha)\cong F[x]/(m)$，$[F(\alpha):F]=n$，$1,\alpha,\dots,\alpha^{n-1}$ 是一组基。用 `irreducibility#thm-irreducible-quotient-field`、`maximal-ideals#thm-polynomial-quotient`。读法：分母总能去掉，$F(\alpha)$ 的元素都是次数小于 $n$ 的多项式的值。
9. 定理（`thm-finite-algebraic`）：有限扩张的元素都是代数元，次数整除 $[E:F]$。定理（`thm-algebraic-subfield`）：$E$ 里在 $F$ 上代数的元素组成一个域。证明：$\alpha\pm\beta$、$\alpha\beta$、$\frac\alpha\beta$（$\beta\ne0$）都在有限扩张 $F(\alpha,\beta)$ 里。读法：不必真的找出 $\sqrt2+\sqrt[3]5$ 满足的方程，就知道它有。
10. 定义（`def-algebraic-number`、`def-transcendental-number`）：$\Q$ 上代数的复数叫代数数，别的复数叫超越数。提醒：`countable-subsets` 有一道题里的「代数数」只说实数。旁白两句：超越数一定有（那道题数个数证过），$e$（埃尔米特 1873 年）、$\pi$（林德曼 1882 年）是，这是定理，这里不证。

**例题**：
- 例 1：$\sqrt2+\sqrt3$ 的极小多项式是 $x^4-10x^2+1$，$\Q(\sqrt2+\sqrt3)=\Q(\sqrt2,\sqrt3)$，次数 4。先用乘法公式得次数，再找一个四次多项式，不可约就不用另证。
- 例 2：从 $\sqrt[3]2$ 出发，只用四则运算，永远算不出 $\sqrt2$，因为 $2\nmid3$。再求 $[\Q(\sqrt2,\sqrt[3]2):\Q]=6$，由 2 和 3 都整除它、它又不超过 6。

**图**：SVG，两座塔：左边菱形 $\Q$、$\Q(\sqrt2)$、$\Q(\sqrt3)$、$\Q(\sqrt2,\sqrt3)$，每条边写 2；右边 $\Q$、$\Q(\sqrt2)$、$\Q(\sqrt[3]2)$、$\Q(\sqrt2,\sqrt[3]2)$，对边写 2 和 3。

**题目**：
- p1：$[\Q(\sqrt6,\sqrt{10},\sqrt{15}):\Q]$ 是几？$4$。陷阱：$\sqrt6\cdot\sqrt{10}=2\sqrt{15}$，不是 8。
- p2：$1+\sqrt[3]5$ 在 $\Q$ 上的极小多项式写成 $x^3+ax^2+bx+c$，求 $a$、$b$、$c$。$(-3,3,-6)$。
- p3（史）：拉马努金喜欢给根号脱外套。他有一条式子把 $\sqrt[3]{\sqrt[3]2-1}$ 写成 $\frac{a+b\,t+c\,t^2}{\sqrt[3]9}$，$t=\sqrt[3]2$，$a,b,c$ 是整数。求它们。$(1,-1,1)$。办法：$t-1=\frac1{1+t+t^2}$，$(1+t)^3=3(1+t+t^2)$，$(1+t)(1-t+t^2)=3$。
- p4：$\alpha$ 在 $\Q$ 上的次数是 2，$\beta$ 的次数是 3。$\alpha\beta$ 的次数可能是下面哪些？A 1；B 2；C 3；D 5；E 6。答案 C、E。3 取得到：$\alpha=\frac{-1+\sqrt3i}2$，$\beta=\sqrt[3]2$。
- p5（难，史）：刘维尔 1844 年拿出了第一批超越数。（1）$\alpha$ 是次数 $n\ge2$ 的实代数数，证明有 $c>0$，使每个分数 $\frac pq$（$q$ 是正整数）都满足 $\left|\alpha-\frac pq\right|\ge\frac c{q^n}$。（2）由此证明 $0.110001000\dots$（第 $1!,2!,3!,\dots$ 位是 1，别处是 0）是超越数。讲解里没有给过具体的超越数的证明，正好补上。
- p6（难）：（1）$K/F$、$E/K$ 的元素都是代数的，证明 $E/F$ 也是。（2）$[F(\alpha):F]$ 是奇数，证明 $F(\alpha^2)=F(\alpha)$；偶数时举反例。
- p7（思考，史）：香克斯 1974 年登出一条恒等式：$A=\sqrt5+\sqrt{22+2\sqrt5}$，$B=\sqrt{11+2\sqrt{29}}+\sqrt{16-2\sqrt{29}+2\sqrt{55-10\sqrt{29}}}$，两个数都是 $7.381175940895\dots$。他说看上去两边不像住在同一个数系里。（1）证明 $A$ 是 $x^4-54x^2-40x+269$ 的根。（2）已知 $B$ 也是，四个根约是 $-6.42$、$-2.91$、$1.95$、$7.38$。为什么这时只算两位小数就能证明 $A=B$？（3）没有（2）的那个多项式，两边算到一百位都一样，算不算证明？
- p8（思考，史）：$e$ 和 $\pi$ 都是超越数。证明 $e+\pi$ 和 $e\pi$ 里至少有一个是超越数。到今天没有人知道是哪一个。再问：$e+\pi$ 和 $e-\pi$ 会不会都是代数数？这个推理为什么说不出是哪一个？

- **误区**：「次数相等的扩张都同构」（$\Q(\sqrt2)$ 里有平方等于 2 的数，$\Q(\sqrt3)$ 里没有）；「$F(\alpha)$ 的元素都写得成多项式的值」（$\alpha$ 是超越元时不行）；「$E/F$ 是商环」；「两个超越数之和还是超越数」（$\pi$ 和 $-\pi$）。
- **留给别的节**：同一个极小多项式的两个根给出同构的扩张，归 `splitting-fields`；次数能不能帮助判断作图，归 `constructibility`。
- **术语**：进表 `field-extension` 域扩张 field extension、`extension-degree` 扩张的次数 degree of an extension、`algebraic-element` 代数元 algebraic element、`minimal-polynomial` 极小多项式 minimal polynomial、`algebraic-number` 代数数 algebraic number、`transcendental-number` 超越数 transcendental number、`finite-extension` 有限扩张 finite extension（`galois-extensions`、`galois-correspondence` 的定理都拿它当条件，照「两节以上用到就进表」）。只加锚点：超越元。
- **史料**：香克斯的原文 https://www.mathstat.dal.ca/FQ/Scanned/12-3/shanks-a.pdf ，极小多项式 https://oeis.org/A245645 ；刘维尔 https://mathshistory.st-andrews.ac.uk/Biographies/Liouville/ （1844 年用连分数，十进小数的例子到 1851 年才写，题面只说「1844 年拿出第一批」，不说这个小数是那一年的）；拉马努金给根号脱外套 https://en.wikipedia.org/wiki/Nested_radical ，第 3 题那一条是他登在《印度数学会杂志》第 7 卷第 160 页的第 682 题 https://oeis.org/A317969 ，等式用脚本验过。
- **篇幅**：最高，约 125，锚点有 16 个，九节里最容易过 130。真超了照 rules.md 先问，不压证明。

### 3.2 `constructibility` 尺规作图问题

**问题**：把一个角平分，圆规画三段弧就行。三等分呢？两千多年里，只用圆规和直尺的作法一个个都有毛病。1837 年，二十出头的旺策尔发表了一篇短文：不是还没有人想出来，是根本没有。他怎么能替以后所有的人下结论？

**讲解主线**：
1. 先把规矩说死（`def-straightedge-compass`）：开始只有两个点，距离是 1。过两个已有的点画直线；以已有的点为圆心、两个已有的点的距离为半径画圆；线和线、线和圆、圆和圆的交点算新的点。只许有限步，尺上没有刻度。
2. 定义（`def-constructible-number`）：实数 $a$ 叫可作图数，如果 $|a|$ 是某两个作得出的点的距离（$0$ 也算）。点作得出，当且仅当两个坐标都是可作图数。角作得出，当且仅当它的余弦是可作图数。
3. 定理（`thm-constructible-field`）：可作图数组成 $\R$ 的一个子域，并且 $a>0$ 可作图时 $\sqrt a$ 也是。积和商用相似三角形，平方根用半圆。
4. 定理（`thm-one-step`）：已有的点坐标都在 $K$（$K\subseteq\R$）里，画一步得到的新点，坐标在 $K$ 或某个 $K(\sqrt d)$ 里，$d\in K$，$d>0$。两圆相交时相减，化成直线和圆。
5. 定理（`thm-constructible-tower`）：$a$ 可作图，当且仅当有一串 $\Q=K_0\subseteq K_1\subseteq\dots\subseteq K_n\subseteq\R$，每步 $K_{i+1}=K_i(\sqrt{d_i})$，$a\in K_n$。推论（`thm-power-of-two`）：可作图数都是代数数，在 $\Q$ 上的次数是 2 的幂。
6. 定理（`thm-doubling-cube`）：$\sqrt[3]2$ 不可作图。定理（`thm-trisection`）：$60^\circ$ 不能用尺规三等分。$\cos20^\circ$ 满足 $8x^3-6x-1=0$，没有有理根，所以次数是 3。说准：不是哪个角都不行，$90^\circ$、$180^\circ$ 就行；说的是没有一个对每个角都管用的作法。
7. 化圆为方（`thm-squaring-circle`）：要作出 $\sqrt\pi$，那样 $\pi$ 也可作图，是代数数。$\pi$ 是超越数，这是定理（林德曼 1882 年），这里不证。旺策尔 1837 年的办法管不到它。
8. 正多边形：定理（`thm-prime-polygon`）：$p$ 是奇素数，正 $p$ 边形作得出，则 $p=2^{2^m}+1$，叫费马素数（`def-fermat-prime`）。证明：$[\Q(\zeta_p):\Q]=p-1$（`irreducibility#thm-prime-cyclotomic`），$\zeta_p$ 是 $x^2-2\cos\frac{2\pi}p\,x+1$ 的根，所以 $[\Q(\cos\frac{2\pi}p):\Q]=\frac{p-1}2$。它是 2 的幂，于是 $p=2^k+1$。还差一步要写：$k$ 有大于 1 的奇因数 $b$、$k=ab$ 时，$2^a+1$ 整除 $2^k+1$，$p$ 就不是素数，所以 $k$ 自己是 2 的幂（`cosets-lagrange` p8 没有证过这一句）。
   - 高斯 1796 年写出了 $\cos\frac{2\pi}{17}$ 的式子，只有平方根，照第 5 条就作得出。式子写在正文里（脚本验过，两边都是 $0.9324722294$）：$16\cos\frac{2\pi}{17}=-1+\sqrt{17}+\sqrt{34-2\sqrt{17}}+2\sqrt{17+3\sqrt{17}-\sqrt{34-2\sqrt{17}}-2\sqrt{34+2\sqrt{17}}}$。怎样想到的，见 `galois-correspondence`。
   - 高斯-旺策尔定理只叙述：正 $n$ 边形作得出，当且仅当 $n$ 是 2 的幂乘上几个互不相同的费马素数（2 的幂可以是 1，费马素数可以一个也没有）。高斯 1801 年的书说必要性他能证，没有写出来，旺策尔 1837 年写了。
9. **反过来不成立**：次数是 2 的幂还不够，次数是 4 的 $x^4-4x+2$ 的实根就作不出，证明见第 6 题。充分必要的条件要等伽罗瓦理论。
10. 换了工具就不是这个问题。刻度尺（阿基米德）、圆锥曲线（梅内克缪斯作倍立方）、螺线和割圆曲线、折纸（贝洛赫 1936 年指出能解三次方程）都做得到其中几件。证明说的是「只用这两样、只用有限步」。

**例题**：
- 例 1（丢勒，史）：丢勒 1525 年的书拿内接正三角形边长的一半当正七边形的边。$2\cos\frac{2\pi}7$ 满足 $x^3+x^2-2x-1=0$，次数是 3，正七边形作不出，所以不用量就知道他的作法不准。差多少：$\frac{\sqrt3}2=0.8660$，应是 $2\sin\frac\pi7=0.8678$，差千分之二；转完七段还缺 $0.78^\circ$。
- 例 2（阿基米德的刻度尺，史）：《引理集》第 8 条。尺上刻两点，距离等于圆的半径。摆到一头在直径的延长线上、一头在圆上，尺又过角的端点。两个等腰三角形加外角定理，证明它把角三等分。再问：哪一步不许？「摆到正好」不是由交点定出来的。

**图**：SVG 两幅。左：阿基米德的三等分，标出刻度尺和两个等腰三角形。右：从数轴上的 1 起，用半圆作 $\sqrt a$。

**题目**：
- p1：下面哪些是可作图数？A $\sqrt{2+\sqrt3}$；B $\cos40^\circ$；C $\sqrt[4]7$；D $\cos15^\circ$；E $\sqrt[6]2$。
- p2（史）：相传提洛斯岛的人要把正方体祭坛的体积加倍，求教于柏拉图。体积变成原来的 $n$ 倍，$n$ 取 1 到 100 的整数，有几个 $n$ 能只用尺规由旧棱长作出新棱长？$4$。$\sqrt[3]n$ 的次数不是 1 就是 3，只有 $1,8,27,64$ 行。
- p3：$1^\circ,2^\circ,\dots,90^\circ$ 这 90 个角里，用尺规作得出几个？已知 $72^\circ$ 作得出（[复数的 $n$ 次方根] p6 求过它的余弦）。$30$，恰是 3 的倍数。陷阱：$1^\circ$ 作得出，$20^\circ$ 也就作得出了。
- p4（史）：高斯在《算术研究》末尾把 300 以内作得出的边数全列了出来。照高斯-旺策尔定理数一数，边数从 3 到 100 的正多边形里作得出几种？$24$。
- p5（难，史）：梅瑟 1986 年的折纸。正方形的纸先折出两条横线，把高三等分。再折一次，让右下角落在左边上，同时让右边上离它三分之一处的那一点落到上面那条横线上。证明右下角落到的点把左边分成两段，长的比短的恰是 $\sqrt[3]2$。写出折痕的两个条件，消元得 $3y^3-3y^2+3y-1=0$，就是 $2y^3=(1-y)^3$。最后说明哪一步是尺规没有的。
- p6（难）：$\alpha$ 是 $x^4-4x+2$ 的实根（约 $0.518$ 或 $1.363$）。证明它的次数是 4，却不可作图。提示：设它在一串二次扩张里，取第一个使多项式拆得开的 $K_{i+1}$，那时拆成 $(x^2+ux+v)(x^2-ux+w)$，$u^2\in K_i$ 满足 $t^3-8t-16=0$；而这个三次方程在 $\Q$ 上不可约。
- p7（思考，史）：1775 年，巴黎科学院决定不再审查倍立方、三等分角、化圆为方和永动机的来稿。那时离旺策尔还有 62 年，离林德曼还有 107 年。「许多人试过都不行」和「证明了不行」差在哪里？今天收到一份「三等分任意角」的作法，不看步骤凭什么能退回去？作者说他的尺上有两个刻度，还能退吗？
- p8（思考，史）：格里森 1988 年问：要是多给一件能三等分任意角的工具呢？（1）设 $\cos3\varphi=\frac1{2\sqrt7}$，验证 $\frac{2\sqrt7}3\cos\varphi-\frac13$ 是 $x^3+x^2-2x-1$ 的根，说明正七边形作得出了。（2）正十一边形呢？把第 5 条改成新的一串扩张，每步的次数可能是几？（3）每一步都在解有三个实根的三次方程，倍立方的方程有几个实根？说说为什么这件工具恐怕帮不上倍立方。（（3）只要说出疑点，不要求证。）

- **误区**：「次数是 2 的幂就能作」；「三等分角不可能，所以没有一个角能三等分」；「古希腊人做不到」（他们用别的工具做到了）；「作近似的也算」。
- **留给别的节**：正十七边形的式子怎么来、费马素数的充分性，归 `galois-correspondence`。
- **术语**：进表 `constructible-number` 可作图数 constructible number、`fermat-prime` 费马素数 Fermat prime。只加锚点：尺规作图 straightedge-and-compass construction、高斯-旺策尔定理。
- **史料**：旺策尔、百年没人理 https://mathshistory.st-andrews.ac.uk/Biographies/Wantzel/ 、https://en.wikipedia.org/wiki/Pierre_Wantzel ；高斯 1796 年 3 月 30 日的日记 https://en.wikipedia.org/wiki/Gauss%27s_diary （给格尔林的信里说是 29 日）；第 365、366 条 https://ar5iv.labs.arxiv.org/html/2110.01355 ；科学院 1775 年 https://eudml.org/doc/252116 ；丢勒 https://divisbyzero.com/2011/03/22/albrecht-durers-ruler-and-compass-constructions/ 、https://arxiv.org/pdf/1205.0080 ；《引理集》https://www.cut-the-knot.org/pythagoras/archi.shtml ，作者是不是阿基米德有争议 https://en.wikipedia.org/wiki/Book_of_Lemmas ；贝洛赫 https://en.wikipedia.org/wiki/Margherita_Piazzola_Beloch ；梅瑟 https://en.wikipedia.org/wiki/Mathematics_of_paper_folding ；倍立方 https://mathshistory.st-andrews.ac.uk/HistTopics/Doubling_the_cube/ （柏拉图的年代对不上，写「相传」）；格里森 https://celebratio.org/Gleason_AM/article/799 。旺策尔生于 1814 年，1837 年是 22 或 23 岁，写稿时照生日核。
- **篇幅**：高，约 120。

### 3.3 `splitting-fields` 分裂域

**问题**：$x^3-2$ 和 $x^3-3x+1$ 在 $\Q$ 上都不可约。给 $\Q$ 各添一个根。前一个添完，另外两个根还差得远。后一个添完，另外两个根已经自己到手了：$\alpha$ 是根，$\alpha^2-2$ 就也是根。怎样才算把一个多项式的根添齐，要添多少？

**讲解主线**：
1. 定理（`thm-adjoin-root`，克罗内克）：$f\in F[x]$，$\deg f\ge1$，有扩张 $E/F$ 使 $f$ 在 $E$ 里有根，可取 $[E:F]\le\deg f$。取不可约因式 $g$，$E=F[x]/(g)$。读法：不必先知道根「在哪里」，根可以造。
2. 定义（`def-splits`、`def-splitting-field`）：$f$ 在 $E$ 上分解成一次因式之积，就说分裂；$E$ 又恰由 $F$ 和这些根生成，叫 $f$ 在 $F$ 上的分裂域。为什么要「恰由」：$x^2-2$ 在 $\R$ 上也分裂，$\R$ 太大。边界情况：$f$ 的根都在 $F$ 里时，分裂域就是 $F$；说分裂域要说在哪个域上。
3. 定理（`thm-splitting-exists`）：分裂域存在，次数不超过 $n!$。一个根一个根地添。
4. 同构怎样带着多项式走（`def-transport`）：$\varphi:F\to F'$ 是域同构，把 $f$ 的系数逐个换掉得 $\varphi f$，这是 $F[x]\to F'[x]$ 的环同构，不可约的送到不可约的。先拿 $\varphi$ 是恒等映射说一遍，再说一般的。
5. 引理（`thm-extend-one-root`，添一个根时同构怎样延拓）：$m\in F[x]$ 不可约，$\alpha$ 是 $m$ 的根，$\beta$ 是 $\varphi m$ 的根。则恰有一个同构 $F(\alpha)\to F'(\beta)$ 在 $F$ 上等于 $\varphi$，把 $\alpha$ 送到 $\beta$。证明：两边都同构于商环。反过来，延拓只能把 $\alpha$ 送到 $\varphi m$ 的根。**所以延拓有几种，就看 $\varphi m$ 在那边有几个根。** 后面数伽罗瓦群的阶全靠这一句。
   - 例：$\Q(\sqrt[3]2)\cong\Q(\sqrt[3]2\,\omega)$，$\omega=\frac{-1+\sqrt3i}2$。一个全是实数，一个不是，算术上却分不开。
6. 定理（`thm-isomorphism-extension`，同构延拓定理）：$E$ 是 $f$ 在 $F$ 上的分裂域，$E'$ 是 $\varphi f$ 在 $F'$ 上的，则 $\varphi$ 能延拓成同构 $E\to E'$。对 $[E:F]$ 归纳，每次用第 5 条上一级台阶。讲法：画成梯子，左右两边同时往上爬；写清归纳的对象是「所有的 $F$、$F'$、$\varphi$、$f$」，不然递推一步用不上。
7. 推论（`thm-splitting-unique`）：$f$ 在 $F$ 上的分裂域不计同构只有一个，同构可取得不动 $F$。提醒：同构常常不止一个，所以说「一个分裂域」，写 $\C$ 里的那一个时才说「这个」。
8. 形式导数（`def-formal-derivative`）：$f'=\sum ka_kx^{k-1}$，不取极限，任何域上都照这条规则写。`thm-formal-derivative-rules`：和、积的规则照旧，逐项验。
9. 定理（`thm-repeated-root`）：$f\ne0$ 在分裂域里有重根，当且仅当 $f$、$f'$ 有次数不小于 1 的公因式。最大公因式在 $F$ 里就求得出，不用真的求根。推论（`thm-irreducible-char-zero`）：特征 0 的域上，不可约多项式没有重根。为什么要特征 0：特征 $p$ 时 $f'$ 可能是零多项式，例子见 `galois-extensions`。

**例题**：
- 例 1：开头两个三次多项式。$x^3-2$ 的分裂域是 $\Q(\sqrt[3]2,\omega)$，次数 6；$x^3-3x+1$ 的是 $\Q(\alpha)$，次数 3，直接验 $\alpha^2-2$ 是根，三个根是 $2\cos40^\circ,2\cos80^\circ,2\cos160^\circ$。
- 例 2：两个六次多项式：$x^6-1$ 的分裂域次数只有 2，$x^6-2$ 的是 12。次数看的是根之间有多少关系，不只看多项式的次数。后一个用到 $\sqrt3i\notin\Q(\sqrt[6]2)$，因为它不是实数。

**图**：SVG，梯子：左边 $F\subset F(\alpha)\subset\dots\subset E$，右边 $F'\subset F'(\beta)\subset\dots\subset E'$，横档是一次次延拓的同构；每一级旁边写「有几种走法，看右边有几个根」。

**题目**：
- p1：$x^4-8x^2+15$ 在 $\Q$ 上的分裂域，次数是几？$4$。它等于 $(x^2-3)(x^2-5)$。
- p2：下面哪些多项式，给 $\Q$ 添上任意一个根以后就完全分裂？A $x^3-5$；B $x^2+x+1$；C $x^4+x^3+x^2+x+1$；D $x^4-5$；E $x^4+1$。
- p3：$x^5-3$ 在 $\Q$ 上的分裂域，次数是几？$20$。5 和 4 互素，都整除它。
- p4（史）：开普勒 1619 年断言，正七边形的边长不可知，全知的心灵也不能一下子把握它。设 $\alpha=2\cos\frac{2\pi}7$，它满足 $\alpha^3+\alpha^2-2\alpha-1=0$。另外两个根一个是 $\alpha^2-2$，另一个写成 $a\alpha^2+b\alpha+c$，求整数 $a$、$b$、$c$。$(-1,-1,1)$。
- p5（难）：证明 $n$ 次多项式的分裂域，次数不只是不超过 $n!$，还整除 $n!$。分可约、不可约两种情形归纳，用 $\binom nk$ 是整数。
- p6（难，史）：许德 1657 年有一条找重根的规则，那时还没有微积分：把 $f$ 的各项系数依次乘上一个等差数列，重根仍然是新方程的根。（1）证明它。（2）反过来，设 0 不是 $f$ 的根，等差数列取什么样的，单根一定不再是根？（公差不为 0。0 是单根时怎样取它都还是新方程的根，所以要先把 $x$ 约掉。）（3）拿 $x^3-4x^2+5x-2$ 试一次。关键：乘出来的是 $bf+d\,xf'$。
- p7（思考，境）：有的计算机代数软件添根时故意不先分解。它在 $\Q[x]/(f)$ 里照域来算，做到除不下去为止。（1）$f=x^2-1$ 时，哪个元素会除不下去？由此能白捡到 $f$ 的什么？（2）一般地说明：除不下去的那一刻，总能得到 $f$ 的一个真因式。（3）$f$ 有重因式时会怎样？事先用哪个办法去掉？为什么说「不知道不可约」不妨碍开工？
- p8（思考，史）：施泰尼茨 1910 年把「不计同构只有一个」当作域论的中心问题。$\Q(\sqrt[3]2)$ 和 $\Q(\sqrt[3]2\,\omega)$ 同构，可前者里有大小次序，后者里除了有理数，没有一个是实数。（1）同构保持哪些事、不保持哪些事？（2）能不能给 $\Q(\sqrt[3]2\,\omega)$ 排一个和加法、乘法相容的大小？（3）$\Q(\sqrt2)$ 有几种这样的排法？「$\sqrt2>0$」是它自己的性质，还是我们把它放进 $\R$ 的方式？

- **误区**：「$n$ 次多项式的分裂域是 $n$ 次扩张」；「添一个根，别的根就跟着来」；「分裂域都在 $\C$ 里」（$F$ 是有限域时就不是）；「导数一定要取极限」。
- **留给别的节**：把 $F=F'$、$\varphi$ 取恒等映射时的延拓叫什么、有几个，归 `galois-groups`、`galois-extensions`。
- **术语**：进表 `splitting-field` 分裂域 splitting field、`formal-derivative` 形式导数 formal derivative。只加锚点：分裂、同构延拓定理 isomorphism extension theorem。
- **史料**：开普勒《世界的和谐》第一卷命题 45 https://www.ias.edu/ideas/2017/seidel-mirror-symmetry ；许德 https://en.wikipedia.org/wiki/Hudde%27s_rules 、https://old.maa.org/node/645035 （1657 年先登出例子，1659 年的信里写全）；克罗内克 1887 年的归属 https://math.uni.lu/wiese/galois/Geyer.pdf （讲义转述）；不分解就添根（1985 年）https://export.arxiv.org/pdf/2405.01733 ；施泰尼茨 https://mathshistory.st-andrews.ac.uk/Biographies/Steinitz/ ，「中心问题」是我的概括，写稿时改成不带评价的说法。
- **篇幅**：中偏高，约 115。

### 3.4 `finite-fields` 有限域

**问题**：二维码中间常印着商标，盖掉了一块，手机照样扫得出。纠错的算术把每 8 格黑白看成一个数，一共 256 个，加减乘除都要做得成。照钟表那样模 256 算不行，$2\times128$ 就得 0。那么 256 个数，怎样才除得了？换成 100 个数呢？

**讲解主线**：
1. 定理（`thm-finite-field-order`）：有限域的特征是素数 $p$，它包含 $\Z_p$，元素个数是 $p^n$。证明：当作 $\Z_p$ 上的向量空间数坐标。所以 100、6、10 个元素的域都没有。
2. 造一个（`def-f4`、`def-f8`）：$\Z_2[x]/(x^2+x+1)$ 有 4 个元素，写出加法表、乘法表；$\Z_2[x]/(x^3+x+1)$ 有 8 个元素，元素写成三个比特，加法是逐位异或，乘法「逢 $x^3$ 换成 $x+1$」。接住 `integral-domains` 误区里许下的「4 个元素的域有」。
3. 定理（`thm-field-fermat`）：$q$ 个元素的域里每个 $a$ 都满足 $a^q=a$。非零元素成群，用 `cosets-lagrange#thm-order-divides`。费马小定理是 $q=p$ 的情形。
4. 定理（`thm-finite-field-exists`）：对每个素数幂 $q=p^n$，有 $q$ 个元素的域。取 $x^q-x$ 在 $\Z_p$ 上的分裂域。它的导数是 $-1$，所以恰有 $q$ 个不同的根；全体根对加减乘除封闭，加法封闭用 `integral-domains#thm-freshman-dream`。所以分裂域就是这些根。
5. 定理（`thm-finite-field-unique`）：$q$ 个元素的域不计同构只有一个，因为它总是 $x^q-x$ 的分裂域（`splitting-fields#thm-splitting-unique`）。记作 $\mathbb F_q$，也叫伽罗瓦域。$\mathbb F_p=\Z_p$，$\mathbb F_4\ne\Z_4$。
6. 定理（`thm-multiplicative-group-cyclic`）：有限域的非零元素成循环群；更一般地，任何域的乘法群的有限子群都循环。证明：阶是 $d$ 的元素要是有一个，它的 $d$ 个幂就占满了 $x^d=1$ 的全部根，所以恰有 $\varphi(d)$ 个；而 $\sum_{d\mid n}\varphi(d)=n$，一个 $d$ 也不能缺，$d=n$ 也有。用 `polynomial-rings#thm-root-count`、`cyclic-groups#thm-generators`；和式是 `cyclic-groups` p5，讲解里重写一句理由。
   - 推论（`thm-zp-units-cyclic`）：$\Z_p$ 的非零类成 $p-1$ 阶循环群。兑现 `cyclic-groups` p7 的「这里不证」。生成元叫本原元（`def-primitive-element`）。
7. 推论（`thm-irreducible-every-degree`）：对每个 $n$，$\Z_p$ 上有 $n$ 次不可约多项式。取本原元的极小多项式。
8. 定理（`thm-finite-subfields`）：$\mathbb F_{p^n}$ 的子域恰是每个 $d\mid n$ 各一个 $\mathbb F_{p^d}$，就是 $x^{p^d}=x$ 的根。提醒：看的是 $d$ 整除 $n$，不是 $p^d<p^n$，$\mathbb F_4\not\subseteq\mathbb F_8$。
9. $x\mapsto x^p$（`def-frobenius`，弗罗贝尼乌斯映射）：保持加法、乘法，是 $\mathbb F_q$ 到自己的一一对应，连做 $n$ 次回到原样。旁白：它生成 $\mathbb F_q$ 在 $\mathbb F_p$ 上的伽罗瓦群，见 `galois-groups`。

**例题**：
- 例 1：$\mathbb F_8$ 里 $g=x$ 的七个幂依次是 $001,010,100,011,110,111,101$。有了这张表，乘法变成指数相加。算两个积、一个逆元。和对数表是一个道理。
- 例 2（AES，境）：高级加密标准把一个字节看成 $\Z_2[x]/(x^8+x^4+x^3+x+1)$ 的元素。照标准文本里的例子算 $57\times83=c1$（十六进制），再说清为什么最后要除以那个八次多项式。

**图**：SVG 两幅。左：$\mathbb F_8$ 的七个非零元素排成一圈，每个写三个比特，箭头是乘 $g$。右：$\mathbb F_{2^{12}}$ 的子域图，和 12 的因数图一个样。

**题目**：
- p1：下面哪些数是某个域的元素个数？A 91；B 128；C 1000；D 343；E 36。
- p2：27 个元素的域里，满足 $x^9=x$ 的元素有几个？$3$。直觉是 9 个，可 $\mathbb F_9$ 不在 $\mathbb F_{27}$ 里。
- p3（史）：伽罗瓦 18 岁时发表的论文里有个例子。他设想一个新数 $i$，满足 $i^3\equiv2\pmod7$，再取 $\alpha=i-i^2$，说它的幂走遍全部 342 个非零的数。$\alpha$ 满足 $\alpha^3+a\alpha+b=0$，$a$、$b$ 取 0 到 6。求它们。$(6,2)$。脚本核过阶确是 342。
- p4（境）：金星雷达、扩频通信用移位寄存器产生看着杂乱的 0、1。每一位由前四位算出，加法按「逢 2 归 0」。甲用 $s_{n+4}=s_{n+1}+s_n$，乙用 $s_{n+4}=s_{n+3}+s_{n+2}+s_{n+1}+s_n$，都从 $0,0,0,1$ 起。两列数各隔几位开始重复？$(15,5)$。两个式子对应的四次多项式都不可约，差在根是不是本原元。
- p5（难，史）：高斯数过 $\Z_p$ 上的首一不可约多项式。记 $n$ 次的有 $N_n$ 个。证明 $p^n=\sum_{d\mid n}dN_d$，由此求 $p=2$、$n=6$ 时的个数（9 个），再证明 $N_n\ge1$。
- p6（难）：$q$ 是奇素数的幂。（1）证明 $-1$ 在 $\mathbb F_q$ 里是平方，当且仅当 $q$ 除以 4 余 1。（2）证明每个元素都是两个平方之和（允许 0）。数一数 $a^2$ 和 $c-b^2$ 各有多少个。
- p7（思考，史）：奥扎南 1694 年的书里有一道纸牌题：四种花色的 A、K、Q、J 共 16 张，排成 $4\times4$，每行每列里花色、大小都不重样。（1）用 $\mathbb F_4$ 的运算给出一种排法。（2）把 $\mathbb F_4$ 换成 $\Z_4$，同一个式子坏在哪里？（3）$q$ 元域能给出几个两两配得成这样的方阵？没有 10 个元素的域，10 阶却在 1959 年排出来了，这说明「有域」对这件事是什么样的条件？
- p8（思考，境）：二维码用的八次多项式是 $x^8+x^4+x^3+x^2+1$，AES 用的是 $x^8+x^4+x^3+x+1$。256 个元素的域只有一个，标准为什么还得写明用哪个多项式？同样的两个字节相乘，两边得数一样吗（$57\times83$ 在 AES 里是 $c1$，在二维码里是 $31$）？「同构」保证了什么，没保证什么？字节 $02$ 在二维码里是本原元，在 AES 里的阶只有 51，这和「只有一个域」矛盾吗？

- **误区**：「$\mathbb F_4$ 就是 $\Z_4$」；「$\mathbb F_4$ 是 $\mathbb F_8$ 的一半，所以在里面」；「不可约多项式的根都是本原元」（$\Z_3$ 上 $x^2+1$ 的根，阶是 4，不是 8；别拿第 4 题的乙来反驳，那是在报答案）；「特征 $p$ 的域都是有限的」。
- **留给别的节**：纠错怎样纠、加密怎样加，归计算机那条线。
- **术语**：进表 `finite-field` 有限域 finite field（也叫伽罗瓦域 Galois field）、`primitive-element` 本原元 primitive element、`frobenius-map` 弗罗贝尼乌斯映射 Frobenius map。
- **史料**：伽罗瓦 1830 年的例子（$i^3=2$、$i-i^2$、$\alpha^3-\alpha+2=0$ 三处都在原文里）https://fr.wikisource.org/wiki/%C5%92uvres_math%C3%A9matiques/5 ；AES 的例子 https://www.space.commerce.gov/wp-content/uploads/AES-fips-197.pdf 第 4.2 节；二维码的多项式 https://en.wikiversity.org/wiki/Reed%E2%80%93Solomon_codes_for_coders ；奥扎南 https://old.maa.org/node/116660 （1694 年初版，有的书写 1725）；金星雷达 https://writings.stephenwolfram.com/2016/05/solomon-golomb-19322016/ 、https://ntrs.nasa.gov/api/citations/19650018864/downloads/19650018864.pdf （没说用的是四级寄存器，题面写「这一类」）。高斯数不可约多项式的式子在他生前没发表的《算术研究》第八节里 https://dacox.people.amherst.edu/normat.pdf ；10 阶方阵，博斯、什里坎德、帕克 1959 年 https://ProofWiki.org/wiki/Euler%27s_Conjecture_on_Orthogonal_Latin_Squares 。伽罗瓦生于 1811 年 10 月，1830 年 6 月是 18 岁。
- **篇幅**：高，约 120。

### 3.5 `galois-groups` 伽罗瓦群

**问题**：$x^4-2$ 有四个根。把它们随便换位置，有 24 种换法。只许拿有理数和四则运算说话，有的换法一下子就露馅，有的怎么也查不出来。查不出来的恰有 8 种。露馅露在哪里？

**讲解主线**：
1. 例子先行：$\{a+b\sqrt2:a,b\in\Q\}$ 里把 $\sqrt2$ 全换成 $-\sqrt2$，每条加减乘除的等式照样成立。露馅的例子：$\alpha=\sqrt[4]2$，四个根里 $\alpha+(-\alpha)=0$，所以 $\alpha$ 和 $-\alpha$ 换到哪里，都还得互为相反数。
2. 定义（`def-field-automorphism`）：域到自己的环同构叫自同构。定义（`def-galois-group`）：$E/F$ 是扩张，不动 $F$ 每个元素的自同构全体对复合成群，记作 $\Gal(E/F)$，叫伽罗瓦群。约定写明：**对任何有限扩张都这样写**，有的书只给伽罗瓦扩张用，别的写 $\Aut(E/F)$。边界情况：$\Gal(F/F)=\{e\}$。
3. 定理（`thm-roots-to-roots`）：$f\in F[x]$，$\sigma\in\Gal(E/F)$，则 $\sigma$ 把 $f$ 在 $E$ 里的根送到根。定理（`thm-determined-by-generators`）：$E=F(\alpha_1,\dots,\alpha_k)$，$\sigma$ 由各 $\sigma(\alpha_i)$ 定死。
4. 定理（`thm-galois-permutation`）：$E$ 是 $f$ 的分裂域，$f$ 有 $r$ 个不同的根，编上号，则 $\Gal(E/F)\to S_r$ 是单的群同态。这个群叫 $f$ 的伽罗瓦群（`def-galois-group-of-polynomial`），由 `splitting-fields#thm-splitting-unique`，换一个分裂域得到的群同构。乘积照 `symmetric-groups` 先做右边。换一种编号，得到的是 $S_r$ 里共轭的子群。
5. 定理（`thm-simple-automorphism-count`）：$\alpha$ 的极小多项式是 $m$，则 $\Gal(F(\alpha)/F)$ 的元素个数等于 $m$ 在 $F(\alpha)$ 里的不同的根的个数。由 `splitting-fields#thm-extend-one-root`。所以 $\Q(\sqrt2)$ 有 2 个，$\Q(\sqrt[3]2)$ 只有 1 个。为什么少，留给 `galois-extensions`。
6. 定理（`thm-transitive`）：$f$ 在 $F$ 上不可约，$E$ 是分裂域，则任给两个根，总有 $\sigma$ 把一个送到另一个。先用添一个根的延拓，再用 `splitting-fields#thm-isomorphism-extension` 爬到顶。这叫传递（`def-transitive`）。反过来的说法在第 6 题。
7. 三个群逐个验：
   - $x^3-2$：六种置换都做得到，群是 $S_3$。两个根 $\sqrt[3]2$、$\sqrt[3]2\,\omega$ 能换成任意两个。
   - $(x^2-2)(x^2-3)$：四种，$\pm\sqrt2$ 和 $\pm\sqrt3$ 各换各的，不传递，因为它可约。
   - $x^4-2$ 放例 1。
8. 定理（`thm-cyclotomic-prime-group`）：$p$ 是素数，$\Gal(\Q(\zeta_p)/\Q)\cong\Z_p^\times$，$\sigma_a(\zeta_p)=\zeta_p^a$。用 `irreducibility#thm-prime-cyclotomic`：$p-1$ 个根都在里面。

**例题**：
- 例 1：$x^4-2$ 的群。根是 $\alpha,i\alpha,-\alpha,-i\alpha$，在复平面上是正方形的四个角。先由次数 8 说明 $\sigma(\alpha)$ 有 4 种选法、$\sigma(i)=\pm i$ 有 2 种，八种都做得到（对每一级用延拓的引理），再说明它们正是正方形的 8 个对称，$\Gal\cong D_4$。露馅的 16 种，都把一对相反数拆散了。
- 例 2：$x^3-3x+1$ 的群只有 3 个元素：$\alpha\mapsto\alpha^2-2$ 转一圈。同是三次不可约，和 $x^3-2$ 差在一个根能不能算出另外两个。

**图**：SVG，$x^4-2$ 的四个根画成正方形；一支弧形箭头是 $\alpha\mapsto i\alpha$、$i$ 不动，一条水平虚线是复共轭；旁边画一个露馅的换法（只对调相邻两个角），打叉。

**题目**：
- p1：$\zeta=e^{2\pi i/5}$，$x^4+x^3+x^2+x+1$ 的四个根是 $\zeta,\zeta^2,\zeta^3,\zeta^4$，用指数 1、2、3、4 编号。下面哪些置换在它的伽罗瓦群里？A $(1\ 2\ 4\ 3)$；B $(1\ 2\ 3\ 4)$；C $(1\ 4)$；D $(1\ 2)(3\ 4)$；E $(1\ 4)(2\ 3)$。$\zeta$ 去了哪里，别的三个就跟着定了。
- p2：$\Q(\sqrt[4]3)$ 有几个自同构？$2$。四个根里只有 $\pm\sqrt[4]3$ 在里面。
- p3：$\zeta=e^{2\pi i/31}$，$\sigma$ 是 $\Q(\zeta)$ 的自同构，$\sigma(\zeta)=\zeta^2$。$\sigma$ 的阶是几？$5$，因为 $2^5=32$。
- p4（史）：海伦的面积公式可以写成 $16S^2=(a+b+c)(-a+b+c)(a-b+c)(a+b-c)$。边长是 $\sqrt2,\sqrt3,\sqrt5$ 时，四个因子没有一个是有理数。它们的积是多少？$24$。解答先不乘开：把 $\sqrt2$ 换成 $-\sqrt2$，四个因子只是换位置、同时有两个变号，积不动；另两个也一样，所以积在 $\Q$ 里。面积公式里只出现边长的平方，道理就在这里。
- p5（难，史）：达布 1880 年处理过一个问题：实数到实数的映射保持加法和乘法、不全是 0，只能是 $x\mapsto x$。证明它。没有假定连续。关键：非负数就是平方数，所以大小次序也保持。再问：$\C$ 上有没有别的？至少给出一个，并说出上面的证明在哪一步用不了。
- p6（难）：$f\in F[x]$ 在分裂域里没有重根，群传递。证明 $f$ 在 $F$ 上不可约。再证明：$f$ 不可约、次数是 $n$ 时（仍设没有重根，特征 $p$ 时这一条不能省），群的元素个数是 $n$ 的倍数。后一问把每个 $\sigma$ 按 $\sigma(\alpha)$ 分组，组就是陪集。
- p7（思考，史）：伽罗瓦的论文里没有域，也没有自同构。他先找一个数 $V$，使每个根都是 $V$ 的有理式，再把 $V$ 换成它的极小多项式的别的根，每换一次写下一行根的排列。照他的办法做 $(x^2-2)(x^2-3)$：取 $V=\sqrt2+\sqrt3$，把四个根写成 $V$ 的式子，写出四行。这张表和讲解里的群是一回事吗？$V$ 换一个取法，表会变吗，群呢？
- p8（思考，史）：高斯 1831 年说，$+1,-1,\sqrt{-1}$ 要是当初叫作正向、反向和侧向的单位，就没有那么多神秘。（1）假如今晚全世界的书把 $i$ 和 $-i$ 对调，哪一条不含图形的等式会变错？（2）「$i$ 在上面」是数的事，还是画图的人的事？（3）$\sqrt2$ 和 $-\sqrt2$ 也能这样对调吗？在 $\Q(\sqrt2)$ 里和在 $\R$ 里，回答为什么不同？第 5 题管哪一边？

- 历史题是第 4、5、7、8 题。第 8 题去掉高斯也成立一大半，写稿时把他的原意写进题面。别的题用谜题的写法，不硬加人名。
- **误区**：「伽罗瓦群的阶是 $n!$」；「根之间的置换都是自同构」；「扩张是几次，自同构就有几个」（第 5 条的 $\Q(\sqrt[3]2)$）；「$\sigma$ 保持大小」。
- **留给别的节**：个数什么时候等于次数归 `galois-extensions`；子群对应什么归 `galois-correspondence`。
- **术语**：进表 `field-automorphism` 域的自同构 field automorphism、`galois-group` 伽罗瓦群 Galois group。只加锚点：传递 transitive（`quintic` 也当名词用的话进表）。
- **史料**：伽罗瓦的群是排列的表 https://ems.press/content/book-chapter-files/20742 （诺伊曼那本书的导言）、原文 https://fr.wikisource.org/wiki/%C5%92uvres_math%C3%A9matiques/7 （命题一把每行写成 $V$ 的各个共轭的有理式）；高斯的话 https://en.wikipedia.org/wiki/Carl_Friedrich_Gauss （引 1831 年的论文；高斯在同一处还拿左右打比方，没查到原文，别写）；达布 1880 年给克莱因的信，《数学年刊》第 17 卷 55 到 61 页 https://eudml.org/doc/156911 ，说的是射影几何基本定理不必假定连续 https://arxiv.org/pdf/1409.1140 。题面照这个写：「为了射影几何里的一条定理，达布要证……」；信里的式子没有逐行核，别说成是信的原题。
- **篇幅**：中，约 105。

### 3.6 `galois-extensions` 正规扩张与可分扩张

**问题**：$\Q(\sqrt[3]2)$ 是 3 次扩张，却只有一个自同构，就是什么都不动。$\Q(\sqrt2,\sqrt3)$ 是 4 次扩张，自同构不多不少正好 4 个。前一个少掉的两个去哪里了？什么时候一个也不少？

**讲解主线**：
1. 定理（`thm-automorphism-bound`）：$E/F$ 有限，则 $|\Gal(E/F)|\le[E:F]$。更一般地，$\varphi:F\to F'$ 延拓到 $E\to E'$ 的单同态至多 $[E:F]$ 个。一级一级添生成元，每级的走法不超过这一级的次数，用 `splitting-fields#thm-extend-one-root` 的最后一句。
2. 少掉的两种原因，各举一例：根不在里面（$\sqrt[3]2$ 的两个伙伴不是实数）；根重在一起（第 4 条）。
3. 定义（`def-normal-extension`）：代数扩张 $E/F$，$F$ 上每个不可约多项式只要在 $E$ 里有一个根，就在 $E$ 里分裂，叫正规扩张。读法：要么一个也不来，要来就全来。定理（`thm-normal-splitting`）：有限扩张正规，当且仅当它是某个多项式的分裂域。证明「当」：$\beta\in E$、$\gamma$ 是同一个不可约多项式的根，$E(\gamma)$ 是 $F(\gamma)$ 上同一个 $f$ 的分裂域，由同构延拓 $[E(\gamma):F(\gamma)]=[E:F(\beta)]$，所以 $[E(\gamma):F]=[E:F]$，$\gamma\in E$。
4. 定义（`def-separable`）：不可约多项式在分裂域里没有重根，叫可分；$E$ 的每个元素的极小多项式都可分，叫可分扩张。定理（`thm-char-zero-separable`）：特征 0 的域上每个代数扩张都可分，就是 `splitting-fields#thm-irreducible-char-zero`。反例（`thm-inseparable-example`）：$F$ 是 $\Z_p$ 上 $t$ 的有理式域，$x^p-t$ 不可约，可它等于 $(x-\alpha)^p$，只有一个根。不可约这样证，不用 $\Z_p[t]$ 的唯一分解：先比次数，$t$ 不是 $F$ 里的 $p$ 次方（$t=\frac{a^p}{b^p}$ 时 $1+p\deg b=p\deg a$，用 `polynomial-rings#thm-degree-product`），所以 $\alpha\notin F$。分裂域 $E$ 上 $E[x]$ 唯一分解，$x^p-t$ 的首一真因式只能是 $(x-\alpha)^k$，$1\le k\le p-1$；它的 $x^{k-1}$ 系数是 $-k\alpha$，$k$ 在 $F$ 里可逆，所以这个系数不在 $F$ 里。
   - 约定：后面的例子都是特征 0 的，「可分」一条自动满足。
5. 定义（`def-fixed-field`）：$H\le\Gal(E/F)$，$E^H=\{a\in E:\sigma(a)=a,\ \sigma\in H\}$ 是中间域，叫固定域。
6. 定理（`thm-galois-equivalent`）：$E/F$ 有限，$G=\Gal(E/F)$，下面四条等价：(1) $E$ 是 $F$ 上一个多项式的分裂域，它的不可约因式都可分；(2) $E/F$ 正规并且可分；(3) $|G|=[E:F]$；(4) $E^G=F$。这样的扩张叫伽罗瓦扩张（`def-galois-extension`）。
   - 证明走一圈：(1) 推 (3)，延拓时每一级都取满；(3) 推 (4)，$K=E^G$ 时 $G\subseteq\Gal(E/K)$，由第 1 条 $[E:F]=|G|\le[E:K]$；(4) 推 (2)，$\alpha$ 在 $G$ 下的不同的像是 $\alpha_1,\dots,\alpha_k$，$\prod(x-\alpha_j)$ 的系数都不动，所以在 $F[x]$ 里；(2) 推 (1)，取生成元的极小多项式之积。
7. 定理（`thm-galois-intermediate`）：$E/F$ 是伽罗瓦扩张，$K$ 是中间域，则 $E/K$ 也是。$K/F$ 却不一定，$\Q(\sqrt[3]2)$ 就不是。补全一个扩张：$\Q(\sqrt[3]2)$ 添上 $\omega$ 就是。

**例题**：
- 例 1：列一张表：$\Q(\sqrt2)$、$\Q(\sqrt[3]2)$、$\Q(\sqrt[3]2,\omega)$、$\Q(\sqrt[4]2)$、$\Q(\sqrt[4]2,i)$，各填次数、自同构个数、是不是分裂域。看出两列数相等的恰是分裂域。
- 例 2：$\Q(\sqrt{2+\sqrt2})$ 是伽罗瓦扩张，$\Q(\sqrt{1+\sqrt2})$ 不是。都是四次，都是两层根号。前者里 $\sqrt{2-\sqrt2}=\frac{\sqrt2}{\sqrt{2+\sqrt2}}$ 也在；后者的另外两个根不是实数。前一个数就是 $2\cos22.5^\circ$。

**图**：SVG，左边 $\Q(\sqrt[3]2)$：三个根画成正三角形的三个角，只有一个在「实数」这条线上，另两个在圈外；右边 $\Q(\sqrt[3]2,\omega)$ 把三个都圈进来，六个对称都做得成。

**题目**：
- p1：下面哪些是 $\Q$ 的伽罗瓦扩张？A $\Q(\sqrt5+\sqrt7)$；B $\Q(\cos\frac{2\pi}7)$；C $\Q(\sqrt2,\sqrt[3]2)$；D $\Q(e^{2\pi i/7})$；E $\Q(\sqrt[3]5\,\omega)$，$\omega=e^{2\pi i/3}$。C、E 都和例 1 判过的不是一个样子：C 有 2 次的一层却照样缺根，E 不是实数也照样缺根。
- p2：从 $\Q(\sqrt[3]7)$ 到 $\C$ 的映射，保持加法、乘法，把 1 送到 1。这样的映射有几个？$3$。自同构只有 1 个，少掉的两个是走到外面去了。
- p3：$E=\Q(\sqrt[3]2,\omega)$，$\theta=\sqrt[3]2+\omega$。把 $E$ 的六个自同构作用到 $\theta$ 上，六个结果加起来是多少？$-3$。先说清为什么一定是有理数。
- p4：$n$ 取 1 到 100 的整数。使 $\Q(\sqrt{n+\sqrt5})$ 是 $\Q$ 的伽罗瓦扩张的 $n$ 有几个？$3$，是 $3$、$5$、$85$。条件是 $n^2-5$ 等于 $m^2$ 或 $5m^2$；后一种化成 $5k^2-m^2=1$。
- p5（难）：$F\subseteq K\subseteq E$。（1）证明 2 次扩张都正规（不用管特征：二次多项式除掉一个一次因式，剩下的也是一次的）。（2）$E/K$、$K/F$ 都正规，$E/F$ 一定正规吗？（3）$E/F$ 正规时，$E/K$、$K/F$ 各怎样？和正规子群并排说一说：$D_4$ 里 $\{e,s\}$ 在 $\{e,s,r^2,r^2s\}$ 里正规，后者在 $D_4$ 里正规，$\{e,s\}$ 在 $D_4$ 里却不。
- p6（难，史）：伽罗瓦 1831 年的论文有一条引理：把根配上合适的整数加起来，$V=c_1\alpha_1+\dots+c_n\alpha_n$，能使任意调换根以后得到的值各不相同；这时每个根都是 $V$ 的有理式。泊松在稿子边上批：证明不够，不过照拉格朗日的一篇论文，结论是对的。$F$ 的特征是 0，$\alpha_1,\dots,\alpha_n$ 是一个多项式的全部根，互不相同（有相同的根时，调换它们 $V$ 不变，引理就不对）。用这一节的定理证明 $E=F(V)$，再证明这样的整数一定找得到。
- p7（思考，史）：施泰尼茨 1910 年把「不可约却有重根」单独分成一类，那以前几乎没有人碰到过。（1）系数取自 $\Z_p$ 时，也不会碰到：证明 $\Z_p$ 上 $f'=0$ 的多项式一定是另一个多项式的 $p$ 次方。（2）同一段话搬到 $\Z_p$ 上 $t$ 的有理式域，断在哪一步？（3）由此说说，什么样的域「安全」。为什么从方程论出发的人一百年里都不必想这件事？
- p8（思考，史）：三次方程的三个根 $\alpha,\beta,\gamma$，$\alpha+\beta+\gamma$、$\alpha\beta\gamma$ 总能由系数算出来，韦达那一代人就知道。按圈相乘再加的 $\alpha^2\beta+\beta^2\gamma+\gamma^2\alpha$ 呢？$x^3-3x+1$ 的两种转法各得 $6$ 和 $-3$，是有理数；$x^3-2$ 的却得 $6\omega$ 和 $6\omega^2$。为什么一个行、一个不行？这个量最多取几个值？拉格朗日由此看出了什么？

- **误区**：「不可约就没有重根」；「正规是说子群正规」（两件事下一节才接上）；「中间域也是伽罗瓦扩张」；「群的阶总等于次数」。
- **留给别的节**：$K$ 对应哪个子群、$K/F$ 什么时候是伽罗瓦扩张，归 `galois-correspondence`。$|H|=[E:E^H]$ 也留给它。
- **术语**：进表 `normal-extension` 正规扩张 normal extension、`separable-extension` 可分扩张 separable extension（可分多项式记在同一条的简介里）、`galois-extension` 伽罗瓦扩张 Galois extension、`fixed-field` 固定域 fixed field。
- **史料**：施泰尼茨「第一类、第二类」，「可分」是后来的叫法 https://www.mathi.uni-heidelberg.de/~roquette/STEINITZ.pdf ；泊松的批注没有找到能打开的来源：https://ems.press/content/book-chapter-files/20742 是诺伊曼那本书的导言，全文搜过，里面没有这条批注，法文维基文库的论文正文也没有收。只引意思，不加引号，句末括注「（暂找不到来源）」；引理本身在 https://fr.wikisource.org/wiki/%C5%92uvres_math%C3%A9matiques/7 ；拉格朗日 https://www.universalis.fr/encyclopedie/joseph-louis-lagrange/2-la-resolution-algebrique-des-equations/ 。
- **篇幅**：中偏高，约 115。

### 3.7 `galois-correspondence` 伽罗瓦基本定理

**问题**：$\Q$ 和 $\Q(\sqrt[4]2,i)$ 之间夹着多少个域？里面的数无穷无尽，随便挑一个添到 $\Q$ 上就得到一个域。答案却只有 10 个，两头也算在内，而且能一个不漏地列出来。凭什么这么有把握？

**讲解主线**：
1. 例子先行：$\Q(\sqrt2,\sqrt3)$，四元群有 5 个子群，中间域也恰有 5 个，逐个配上。
2. 定理（`thm-artin`，阿廷）：$E/F$ 有限，$H\le\Gal(E/F)$，则 $[E:E^H]=|H|$，$\Gal(E/E^H)=H$。证明：记 $m=|H|$，$K=E^H$。取 $E$ 里 $m+1$ 个元素，列 $m$ 个方程、$m+1$ 个未知数的齐次方程组，由 `field-extensions#thm-underdetermined-system` 有非零解；取非零分量最少的一个，除成有一个分量是 1，用 $H$ 作用后相减，说明分量都在 $K$ 里。所以 $[E:K]\le m$。另一半是 `galois-extensions#thm-automorphism-bound`。
3. 定理（`thm-galois-correspondence`，伽罗瓦基本定理）：$E/F$ 是有限的伽罗瓦扩张，$G=\Gal(E/F)$。$H\mapsto E^H$ 和 $K\mapsto\Gal(E/K)$ 是子群和中间域之间互逆的一一对应。大的子群对应小的域；$[E:K]=|H|$，$[K:F]=[G:H]$。证明：由阿廷定理和 `galois-extensions#thm-galois-intermediate`，几行。
4. 推论（`thm-finitely-many-intermediate`）：有限的伽罗瓦扩张只有有限个中间域。回答开头。
5. 定理（`thm-conjugate-intermediate`）：$K$ 对应 $H$，则 $\sigma(K)$ 对应 $\sigma H\sigma^{-1}$。例：$x^3-2$ 的三个 $\Q(\sqrt[3]2\,\omega^j)$ 对应 $S_3$ 的三个二元子群，互相共轭。
6. 定理（`thm-normal-intermediate`）：$K$ 对应 $H$。$K/F$ 是伽罗瓦扩张，当且仅当 $H$ 是 $G$ 的正规子群；这时 $\Gal(K/F)\cong G/H$。证明：正规时每个 $\sigma$ 把 $K$ 送到 $K$，限制下来是 $G\to\Gal(K/F)$ 的同态，核是 $H$，用 `isomorphism-theorems#thm-first-isomorphism` 和元素个数。「正规」这个词两边对上了，伽罗瓦分出正规子群正是为了这件事。
7. 把 $x^3-2$ 的 6 个子群、6 个中间域并排画出来。
8. 定理（`thm-fermat-prime-polygon`）：$p$ 是费马素数，则正 $p$ 边形作得出。$G=\Gal(\Q(\zeta_p)/\Q)\cong\Z_p^\times$ 是 $2^k$ 个元素的阿贝尔群，含复共轭 $\sigma_{-1}$。阿贝尔群有 $2^m$ 个元素时，总有一串子群，每个是前一个的 2 倍（取一个 2 阶元素，商掉它，归纳）。从 $\{e,\sigma_{-1}\}$ 起往上爬，对应的域都是实数的，每层 2 次，就是 `constructibility#thm-constructible-tower` 要的那一串。

**例题**：
- 例 1：$x^4-2$。$D_4$ 有 10 个子群，列全 10 个中间域，指出每个由什么生成，例如转 $90^\circ$ 的四元子群对应 $\Q(i)$，两个不过顶点的翻折对应 $\Q((1\pm i)\sqrt[4]2)$。怎样求：把 $\sqrt[4]2$ 在 $H$ 下的像加起来，结果总不动；等于 0 时换平方来加。加出来的数总在 $E^H$ 里，却不一定生成整个 $E^H$，要拿次数 $[G:H]$ 核一遍：$H=\{e,r^2\}$ 时平方只给出 $\sqrt2$，次数是 2，不够 4，还要添 $i$；$H=\langle r\rangle$ 时 $\sqrt[4]2$ 的一、二、三次方加出来都是 0，直接看出 $i$ 不动。
- 例 2（正十七边形，史）：$3$ 的幂走遍 $\Z_{17}^\times$。照 $\sigma:\zeta\mapsto\zeta^3$ 把 16 个根排成一圈，隔一个取一个加起来，得 $\frac{-1\pm\sqrt{17}}2$；隔三个取一个，得四个数，是两个二次方程的根；再隔七个取一个，得 $2\cos\frac{2\pi}{17}$ 和 $2\cos\frac{8\pi}{17}$，和是 $2.0495$，积是 $0.3442$，正好是前一层的两个数。三层二次方程，$\cos\frac{2\pi}{17}$ 的式子就出来了。

**图**：SVG，$x^4-2$ 的两张图并排：左边 $D_4$ 的 10 个子群，大的在上；右边 10 个域，上下倒过来画，同一个位置上的互相对应。每条线写次数 2。

**题目**：
- p1：$\zeta=e^{2\pi i/7}$。$\Q$ 和 $\Q(\zeta)$ 之间，两头也算，一共有几个域？$4$。
- p2：$\Q(\sqrt2,\sqrt3,\sqrt5)$ 里有几个域在 $\Q$ 上是 2 次的？$7$。别漏了 $\Q(\sqrt{30})$。
- p3：下面都是 $\Q(\sqrt[4]2,i)$ 的子域，哪些是 $\Q$ 的伽罗瓦扩张？A $\Q(\sqrt[4]2)$；B $\Q(i)$；C $\Q(\sqrt2,i)$；D $\Q((1+i)\sqrt[4]2)$；E $\Q(\sqrt2\,i)$。例 1 列域时不说哪几个是。
- p4（史）：高斯在《算术研究》里拿 19 做例子。2 的幂走遍 $\Z_{19}^\times$。$\zeta=e^{2\pi i/19}$，把 18 个根照 $\zeta,\zeta^2,\zeta^4,\zeta^8,\dots$ 排成一圈，每隔两个取一个，六个一组，加成三个数。它们是哪个三次方程 $x^3+ax^2+bx+c=0$ 的根？$(1,-6,-7)$。
- p5（难）：已知 $x^4-4x+2$ 的伽罗瓦群是 $S_4$，$\alpha$ 是它的一个根。证明 $\Q$ 和 $\Q(\alpha)$ 之间没有别的域。所以 4 次扩张不一定能分成两个 2 次的，接上 `constructibility` 第 6 题。要证的是 $S_3$ 和 $S_4$ 之间没有子群。
- p6（难，史）：$p_1,\dots,p_n$ 是不同的素数。证明 $[\Q(\sqrt{p_1},\dots,\sqrt{p_n}):\Q]=2^n$，所以没有一个 $\sqrt{p_i}$ 能由别的那些用四则运算算出来。贝西科维奇 1940 年证过更广的一条。办法：数 2 次的中间域，归纳假设下恰有 $2^n-1$ 个，全都认得出来。
- p7（思考，史）：伽罗瓦的论文里，命题二说给方程添上一个辅助方程的一个根，群会怎样变小；命题三说要是把辅助方程的根全添上，又会怎样。用这一节的话说出两条的差别。拿 $x^3-2$ 试：先添 $\sqrt[3]2$ 一个根，再换成添 $x^2+x+1$ 的一个根。为什么后一种情形添一个就等于全添？「正规子群」这个概念为什么会在这里被逼出来？
- p8（思考，史）：高斯解 17 边形时没有群，也没有中间域。他把 16 个根照 3 的幂排成一圈再隔着取。（1）照 $1,2,3,\dots$ 的次序排，隔一个取一个加起来，得到的数还是二次方程的根吗？（2）他的「周期」用今天的话说是什么？（3）同一套办法用到 7 和 13，在哪一层开不出平方根？（4）赫尔梅斯花了十年写 65537 边形的作法，手稿两百多页，存在哥廷根。它要几层二次方程？知道了基本定理，还用不用写？

- **误区**：「子群越大，域越大」；「每个子群都对应伽罗瓦扩张」；「中间域有无穷多个」；「任何有限扩张都有这个对应」（$\Q(\sqrt[3]2)/\Q$ 的群只有一个元素，中间域却有两个）。
- **留给别的节**：群可解对应什么归 `radical-extensions`。旁白一句：实系数多项式在复数里有根，也能用这条定理加西罗子群来证，见 `liouville` 的另一种证法。
- **术语**：进表 `galois-correspondence` 伽罗瓦对应 Galois correspondence、`galois-fundamental-theorem` 伽罗瓦基本定理 fundamental theorem of Galois theory。只加锚点：阿廷定理、周期。
- **史料**：高斯第 353、354 条以 19 和 17 为例 https://en.wikisource.org/wiki/Translation:Disquisitiones_Arithmeticae （目录里写明 19 化成两个三次和一个二次方程；三次方程的系数是自己算的，写稿时对一眼第 353 条）；赫尔梅斯 https://en.wikipedia.org/wiki/Johann_Gustav_Hermes ；伽罗瓦的命题二、三（编号对，命题二添的是一个不可约的辅助方程的一个根，群分成几组，由同一个替换从一组走到另一组；命题三添全部根，各组的替换都相同）https://fr.wikisource.org/wiki/%C5%92uvres_math%C3%A9matiques/7 ；贝西科维奇《整数的分数次幂的线性无关性》，《伦敦数学会杂志》第 15 卷（1940）3 到 6 页 https://arxiv.org/pdf/math/0703522 。阿廷 1938、1942 年的讲义 https://mathshistory.st-andrews.ac.uk/Projects/Brunk/chapter-5 。
- **篇幅**：高，约 125。真超了照 rules.md 先问，不把第 8 条的证明缩成只对 16 证。

### 3.8 `radical-extensions` 根式扩张

**问题**：1535 年 2 月，菲奥尔和塔尔塔利亚公开比试，各出三十道题。菲奥尔的第一题：求一个数，加上它的立方根等于 6。他的三十道全是同一种方程，因为他手里只有一条秘密的公式。二次、三次、四次方程后来都有了公式。「用根号写得出来」这句话，怎样变成一件能证明、也能否定的事？

**讲解主线**（全节特征 0，节首写明；「根式」只指加减乘除和开方）：
1. 定义（`def-radical-extension`）：$F=K_0\subseteq K_1\subseteq\dots\subseteq K_r=K$，每步 $K_{i+1}=K_i(a_i)$，$a_i^{n_i}\in K_i$，叫根式扩张。定义（`def-solvable-by-radicals`）：$f\in F[x]$ 的根全在某个根式扩张里，说 $f$ 在 $F$ 上根式可解。为什么不要求 $K$ 就是分裂域：公式中途可以借道外面的数，三次方程就要借。边界情况：开方得到哪一个值都行，所以 1 的 $n$ 次方根也算根式，见第 8 题。
2. 三次方程（`thm-cardano`）：$x^3+px+q=0$，令 $x=u+v$，$3uv=-p$，则 $u^3$、$v^3$ 是 $t^2+qt-\frac{p^3}{27}=0$ 的两个根。写成塔：先添 $\omega$，再添 $\sqrt{\frac{q^2}4+\frac{p^3}{27}}$，再添 $u$。有了 $\omega$ 以后，后两步恰好对应 $S_3\supset A_3\supset\{e\}$ 的两级（没有重根、一般的情形）。
3. 判别式（`def-cubic-discriminant`、`thm-cubic-discriminant`）：$\Delta=\bigl((\alpha-\beta)(\beta-\gamma)(\gamma-\alpha)\bigr)^2=-4p^3-27q^2$。不可约的三次多项式，$\Delta$ 是 $F$ 里的平方时群是 $A_3$，否则是 $S_3$。用奇偶：奇置换把 $\sqrt\Delta$ 变号。
4. 四次方程一段话：先解一个三次方程，再解两个二次方程，对应 $S_4\supset A_4\supset V\supset\cdots$。细节放第 3 题，引 `solvable-groups` 的那一串。
5. 定理（`thm-cyclotomic-abelian`）：$\zeta$ 是 $n$ 次单位根里阶是 $n$ 的一个，$F(\zeta)/F$ 是伽罗瓦扩张，群同构于 $\Z_n^\times$ 的子群，是阿贝尔群。$F$ 的特征是 0 时，$x^n-1$ 在 $F$ 上的分裂域里总有这样的 $\zeta$（不一定在 $F$ 自己里）：$F$ 含 $\Q$，这个分裂域就含 $x^n-1$ 在 $\Q$ 上的分裂域，后者不计同构只有一个，在 $\C$ 里就有 $e^{2\pi i/n}$。
6. 定理（`thm-kummer-abelian`）：$F$ 已含这样的 $\zeta$，$a^n\in F$，则 $F(a)/F$ 是伽罗瓦扩张，群同构于 $\Z_n$ 的子群。$\sigma(a)=\zeta^ka$。没有单位根时不对：$\Q(\sqrt[3]2)/\Q$。**所以要先添单位根。**
7. 定理（`thm-radical-galois-closure`）：根式扩张 $K/F$ 总能放大成一个根式扩张 $L/F$，它是伽罗瓦扩张，并且第一步就是添单位根。把每个 $a_i$ 的全部共轭都照次序添上；$\sigma(a_i)^{n_i}=\sigma(a_i^{n_i})$ 已经在前一层的共轭里。
8. 定理（`thm-solvable-necessary`）：$f$ 在 $F$ 上根式可解，则它的伽罗瓦群可解。证明：取第 7 条的 $L$，每一层都是阿贝尔的伽罗瓦扩张，由 `galois-correspondence#thm-normal-intermediate`，$\Gal(L/F)$ 有一串子群，每个在后一个里正规、商群是阿贝尔群，所以可解。$f$ 的分裂域 $E\subseteq L$，$\Gal(E/F)$ 是它的商群，由 `solvable-groups#thm-solvable-sub-quotient` 可解。
9. 反过来也对（`thm-galois-criterion`）：特征 0 时，伽罗瓦群可解就根式可解。这是定理，这里不证。关键的一步在第 5 题：循环的 3 次扩张由开立方得到。

**例题**：
- 例 1（菲奥尔的第一题，史）：设立方根是 $y$，$y^3+y=6$。公式给出 $y=\sqrt[3]{3+\sqrt{9+\frac1{27}}}+\sqrt[3]{3-\sqrt{9+\frac1{27}}}=1.634$，所求的数是 $4.366$。
- 例 2（三个实根）：$x^3-3x+1=0$，$\Delta=81$，三个根 $2\cos40^\circ,2\cos80^\circ,2\cos160^\circ$ 都是实数。公式却写成 $\sqrt[3]\omega+\sqrt[3]{\omega^2}$，中间非经过复数不可。这叫不可约情形（`def-casus-irreducibilis` 放在讲解第 2 条末尾）。`complex-numbers` 开头的 $x^3=15x+4$ 也是三个实根，不过它有有理根，链过去只说一句。绕不绕得开，见第 6 题。

**图**：SVG，三列并排：域的塔 $\Q\subset\Q(\omega)\subset\dots$，群的一串，公式里的符号，用横线把「开平方」「开立方」「添 $\omega$」和群的每一级连起来。

**题目**：
- p1：下面哪些数落在 $\Q$ 的某个根式扩张里？A $\cos20^\circ$；B $\pi$；C $\sqrt[3]{1+\sqrt2}$；D $\cos\frac{2\pi}7$；E $e$。
- p2（史）：卡尔达诺在《大术》里拿 $x^3+6x=20$ 做示范，公式给出 $\sqrt[3]{\sqrt{108}+10}-\sqrt[3]{\sqrt{108}-10}$。这个数是几？填整数。$2$。
- p3（史）：1540 年，达科伊给卡尔达诺出题：把 10 分成三个数，三个数成等比，前两个的积是 6，并说这题没人解得出。费拉里解出来了，这就是四次方程解法的由来。设中间的数是 $x$，得 $x^4+6x^2+36=60x$。中间的数大于 1 的那一组，三个数依次是多少？（保留三位小数）$(1.936,3.100,4.965)$。解答写费拉里的配方：两边加成完全平方，要解一个三次方程。
- p4：下面的三次多项式在 $\Q$ 上都不可约。哪些的伽罗瓦群只有 3 个元素？A $x^3-2$；B $x^3-7x+7$；C $x^3-4x+2$；D $x^3-9x+9$；E $x^3-3x-1$。判别式依次是 $-108,49,148,729,81$。
- p5（难，史）：拉格朗日 1770 年的预解式。$F$ 含 $\omega$，$E/F$ 是伽罗瓦扩张，群是 $\{e,\sigma,\sigma^2\}$。对 $\alpha\in E$ 作 $t=\alpha+\omega\sigma(\alpha)+\omega^2\sigma^2(\alpha)$ 和 $t'=\alpha+\omega^2\sigma(\alpha)+\omega\sigma^2(\alpha)$。证明 $t^3$、$t'^3$ 都在 $F$ 里；$\alpha\notin F$ 时 $t$、$t'$ 不会都是 0；所以 $E=F(\sqrt[3]d)$，$d$ 是 $t^3$ 或 $t'^3$。注意单看 $t=0$ 推不出 $\alpha\in F$：$\alpha=\sqrt[3]d$、$\sigma(\alpha)=\omega\alpha$ 时 $t=\alpha(1+\omega^2+\omega^4)=0$。
- p6（难，史）：旺策尔 1843 年、赫尔德 1891 年都证过：$\Q$ 上不可约的三次多项式有三个实根时，只用实数的根式写不出它的根。证明它。提示：先添 $\sqrt\Delta$（它是正数的平方根，添完次数至多 2，多项式仍不可约）；把开方都拆成开素数次方；取第一步使多项式有根的实根式扩张，那一步的次数只能是 3；这时另外两个根也进来了，扩张正规，于是 $\sqrt[3]d\,\omega$ 也得在里面。要先证一个小引理：$q$ 是素数，$a\notin K$ 是实数，$a^q\in K$，则 $[K(a):K]=q$。
- p7（思考，史）：卡尔达诺的公式里有两个立方根，各有三种取法，合起来九个数。三次方程只有三个根。（1）哪三种搭配是对的？（2）设 $p\ne0$。另外六个数是谁的根？证明它们是 $x^3+\omega px+q$ 和 $x^3+\omega^2px+q$ 的根。（3）为什么公式分不清这三个方程？它的运算里哪一步把 $\omega$ 弄丢了？
- p8（思考，史）：照定义，$x^{11}=1$ 当然根式可解：根就是 $\sqrt[11]1$。这算解出来了吗？范德蒙德 1771 年不满意，真的把 11 次单位根写成了只含 2 次、5 次根号的式子。（1）说明 $\Gal(\Q(\zeta_{11})/\Q)$ 是哪个群，为什么用得着的开方次数只有 2 和 5。（2）规定「不许拿 $\sqrt[n]1$ 当现成的数」，结论会变吗？（3）那么第 1 条的定义允许 1 的方根，是偷懒还是没有损失？

- **误区**：「根式扩张一定是伽罗瓦扩张」；「三个实根，公式就该全是实数」；「公式里两个立方根随便取」；「群可解，根就好写」（写得出和写得短是两件事）。
- **留给别的节**：不可解的例子、「没有公式」怎么说，归 `quintic`。
- **术语**：进表 `radical-extension` 根式扩张 radical extension、`solvable-by-radicals` 根式可解 solvable by radicals、`cardano-formula` 卡尔达诺公式 Cardano's formula。只加锚点：三次多项式的判别式 discriminant（和二次的「判别式」同名，写全「三次多项式的判别式」）、不可约情形 casus irreducibilis（和「不可约多项式」不是一个意思，提醒一句）、预解式。
- **史料**：比赛、三十道题、第一题 https://cs.uwaterloo.ca/~cbruni/CO480Resources/lectures/CO480MayAug2017/lecture11.pdf 、https://old.maa.org/node/116632 （照威尼斯的历法写的是 1534 年 2 月，今天算 1535 年）；$x^3+6x=20$ https://plus.maths.org/content/comment/5843 ；费拉里那题 https://old.maa.org/node/117425 ；不可约情形 https://en.wikipedia.org/wiki/Casus_irreducibilis 、赫尔德 https://geodesic.mathdoc.fr/item/MAN_1891__38_157548 ；范德蒙德 https://arxiv.org/pdf/1101.1618 （说到 1771 年已解到 11 次；「只含 2 次、5 次根号」由群的结构推出，原式写稿时核）；拉格朗日 https://fr.wikisource.org/wiki/M%C3%A9moires_extraits_des_recueils_de_l%E2%80%99Acad%C3%A9mie_royale_de_Berlin/R%C3%A9flexions_sur_la_r%C3%A9solution_alg%C3%A9brique_des_%C3%A9quations 。达科伊出题的年份，史密斯的数学史写 1540 年 https://libquotes.com/david-eugene-smith/quote/lbm7f8k ，题面写「1540 年」，不必括注。
- **篇幅**：高，约 125。真超了照 rules.md 先问。

### 3.9 `quintic` 五次方程没有求根公式

**问题**：$x^5-4x+2=0$ 有三个实根，其中一个约是 $0.50849948$，想要多少位小数都算得出。可是用加减乘除和开方，不管套多少层，永远写不出它。小数算得出来，怎么敢说写不出？

**讲解主线**：
1. 把话说准。$n$ 次方程的求根公式（`def-root-formula`），指一个只用系数、有理数、四则运算和开方写成的式子，对每个 $n$ 次方程都给出它的**全部**根：开方可以取不同的值，每个根都是某一种取法的结果。（不要求每种取法都是根：三次公式的九种取法里就有六种不是，见 `radical-extensions` p7。）二次、三次、四次都有。要否定它，只要找到**一个**方程，它有根怎样都写不成根式。
2. 定理（`thm-transposition-generates`）：$p$ 是素数，$G\le S_p$ 传递，并且含一个对换，则 $G=S_p$。证明：在 $1,\dots,p$ 上规定 $i\sim j$，当 $i=j$ 或 $(i\ j)\in G$。由 $(i\ k)=(j\ k)(i\ j)(j\ k)$ 是等价关系；由换标签（`symmetric-groups#thm-relabel`）和传递，各类一样大；类的大小整除 $p$ 又大于 1，所以只有一类，全部对换都在 $G$ 里，由 `permutation-parity#thm-transposition-product` 得 $G=S_p$。
   - 旁白：通行的证法取一个阶是 $p$ 的元素，要用柯西定理，见 `sylow`。这里不用它。
   - 素数不能少：$x^4-2$ 的群传递，也含对换（复共轭），却只有 8 个元素。
3. 定理（`thm-two-nonreal-roots`）：$f\in\Q[x]$ 不可约（所以没有重根），次数是素数 $p$，恰有两个根不是实数，则伽罗瓦群是 $S_p$。$E\subseteq\C$，复共轭限制在 $E$ 上就是对调那两个根；传递由 `galois-groups#thm-transitive`。
4. 定理（`thm-quintic-unsolvable`）：$x^5-4x+2$ 在 $\Q$ 上不能根式可解。三步：
   - 不可约：`irreducibility#thm-eisenstein`，取 2。
   - 恰有三个实根：$f(-2)=-22$，$f(0)=2$，$f(1)=-1$，$f(2)=26$，由零点定理至少三个。五个根的平方和是 $0$（$x^4$、$x^3$ 的系数都是 0），所以不全是实数，剩下两个是实系数二次方程的一对共轭虚根。这里不求导，也不用代数基本定理。
   - 群是 $S_5$，由 `solvable-groups#thm-sn-not-solvable` 不可解，再用 `radical-extensions#thm-solvable-necessary`。
   - 更强的一句：它的**每个**根都写不成根式。有一个写得成，由不可约、每个根地位相同，就全写得成。
5. 定理（`thm-no-general-formula`）：$n\ge5$ 时，$n$ 次方程没有求根公式。五次由上一条；$n>5$ 时看 $x^{n-5}(x^5-4x+2)$，它有五个根写不成根式。读法：不是「五次方程无解」，也不是「五次方程都解不出」。
6. 解得出的五次方程很多：$x^5-7$；拆得开的；$x^5-5x^3+5x-3$（例 2）。判断哪个解得出，看它自己的群。
7. 来历：拉格朗日 1770 年看出二、三、四次的公式都靠根的置换，五次就不灵。鲁菲尼 1799 年发表证明，很长，有一处没证（第 7 题）。阿贝尔 1824 年补上，自费印了六页。伽罗瓦 1832 年去世，论文 1831 年被退回，1846 年由刘维尔发表。阿贝尔说的是一般的公式没有；对每一个方程都给出判据的是伽罗瓦。
8. 旁白：把五个系数当成变元，一般的五次方程的群就是 $S_5$，这是定理，这里不证，也用不着。

**例题**：
- 例 1：把第 4 条的办法完整用到 $x^5-16x+2$ 上，和讲解的那个并排写，让读者看清每一步的条件。$f(-3)=-193$，$f(0)=2$，$f(1)=-13$，$f(3)=197$。
- 例 2：$x^5-5x^3+5x-3=0$。令 $x=u+\frac1u$，方程变成 $u^5+u^{-5}=3$，所以 $u^5=\frac{3+\sqrt5}2$，$x=\sqrt[5]{\frac{3+\sqrt5}2}+\sqrt[5]{\frac{3-\sqrt5}2}\approx2.0372$。它也不可约（换成 $x+3$ 以后取 5），却解得出。棣莫弗的名字留给第 4 题。

**图**：function-plot，$y=x^5-4x+2$，$x$ 从 $-2$ 到 $2$，三次穿过横轴；滑块改常数项，常数项变大时右边两个交点合并、消失，实根从三个变成一个。图注：群看不出来，实根的个数看得出来。

**题目**：
- p1：下面哪些方程在 $\Q$ 上根式可解？A $x^5-7=0$；B $x^5-8x+2=0$；C $x^6-9x^3+8=0$；D $x^4+x+1=0$；E $x^5-10x+5=0$。B、E 都不可约、恰有三个实根。
- p2：$x^7+2x^5-376x^3+1408x-2$ 恰有五个实根。它的伽罗瓦群有几个元素？$5040$。不可约取 2。它就是第 5 题的办法造的（$m=22$，$n_i=-4,-2,0,2,4$），脚本数过实根。
- p3（史）：1593 年，范罗门向全世界的数学家挑战一个 45 次方程。韦达一看，左边正是把 $2\sin45\varphi$ 写成 $x=2\sin\varphi$ 的多项式，右边的数是 $2\sin\frac\pi{15}$。他先给出一个根，后来给出全部正根，负的在当时不算数。正根有几个？$23$。45 次解得出，5 次倒解不出，解答点明差在群，不在次数。
- p4（史）：棣莫弗 1707 年登出一类奇数次方程，解法和三次方程的公式一个样。$x^5+5x^3+5x=6$ 的实根写成 $\sqrt[5]{\sqrt b+a}-\sqrt[5]{\sqrt b-a}$，$a$、$b$ 是正整数。求它们。$(3,10)$。令 $x=u-\frac1u$。
- p5（难）：对每个素数 $p\ge5$，造一个伽罗瓦群是 $S_p$ 的 $p$ 次有理系数多项式。提示：$g(x)=(x^2+m)(x-n_1)\cdots(x-n_{p-2})$，$m$ 是正偶数，$n_i$ 是从小到大不同的偶数，看 $g(x)-2$。在相邻的奇数处比符号，再让 $m$ 足够大，使根的平方和是负数。
- p6（难，史）：伽罗瓦的判据：素数次的不可约多项式根式可解，当且仅当随便取两个根，别的根都是它们的有理式（系数在 $\Q$ 里）。把它当已知。（1）证明克罗内克 1856 年的结论：奇素数次的不可约有理系数多项式若根式可解，实根不是一个就是全部。（2）用它一句话解决 $x^5-4x+2$。（3）$x^4-2$ 有两个实根，也解得出，这和（1）矛盾吗？（4）只有一个实根的不可约五次方程，一定解得出吗？只说凭（1）的结论答不答得了。（（1）只管一个方向，答不了；伽罗瓦的判据本身是「当且仅当」，别写成「判据答不了」。）
- p7（思考，史）：鲁菲尼 1799 年的证明说的是一般的方程，默认了一件事：解方程时中途出现的每个根式，都是方程的根的有理式。阿贝尔 1824 年补的就是这一处。（1）拿一个具体的方程试试这句话：$x^3-3x+1$ 的三个根都是实数，`radical-extensions` 第 6 题又说中途一定要经过不是实数的数。这时那些根式是不是根的有理式？（2）为什么「加上足够的单位根」就没事了？（3）我们的证明里，根式扩张也跑到了分裂域外面，是哪一条定理让这不要紧？
- p8（思考，史）：1824 年以后，故事还没有完。杰勒德一直相信自己解出了五次方程；埃尔米特 1858 年用椭圆模函数真的写出了五次方程的根；计算器按一下就有小数。三件事里哪一件和阿贝尔的定理冲突？「没有求根公式」「没有根」「算不出根」「这个方程解不出」四句话，各说的是什么，哪几句是错的？

- **误区**：「五次方程没有根」；「五次方程都解不出」；「没有公式，所以算不准」；「群越大越不可解」（有的可解群比 60 个元素的 $A_5$ 大得多）；「素数次、传递、含对换」漏掉素数。
- **术语**：只加锚点：求根公式 root formula、阿贝尔-鲁菲尼定理 Abel–Ruffini theorem（写在 `thm-no-general-formula` 里）。不进表，后面没有节用。
- **史料**：范罗门、韦达、23 个正根、右边的数 https://mathworld.wolfram.com/vanRoomensEquation.html 、https://arxiv.org/pdf/2203.10955 （韦达 1595 年发表解答；大使嘲笑法国没有数学家的故事只当故事）；棣莫弗 https://gtfp.cs.rhul.ac.uk/pulskamp/Moivre/aequationum%20quarundam.pdf ；鲁菲尼的漏洞、阿贝尔的六页、柯西 1821 年的信 https://cdn.ima.org.uk/wp/wp-content/uploads/2025/02/Abel-Answers-by-A.-Rice.pdf 、https://mathshistory.st-andrews.ac.uk/Biographies/Abel/ ；阿贝尔补的那一条 https://en.wikipedia.org/wiki/Abel%E2%80%93Ruffini_theorem ；泊松 1831 年 7 月 4 日的报告、刘维尔 1846 年 https://en.wikipedia.org/wiki/%C3%89variste_Galois ；克罗内克 1856 年 https://arxiv.org/pdf/1912.07489 ；杰勒德、埃尔米特 https://mathshistory.st-andrews.ac.uk/Biographies/Jerrard/ 。
- **篇幅**：中，约 95。

---

## 4. 和已写小节的衔接

### 4.1 上游按名字引的定理、定义

已写小节的锚点用脚本核过存在，条件照原文读过：

| 用在 | 引的 | 条件、注意 |
| --- | --- | --- |
| `field-extensions` | `math.linear-algebra.vector-spaces#def-vector-space`、`math.linear-algebra.linear-independence#thm-unique-coefficients`、`math.linear-algebra.basis-dimension#thm-exchange` | 只对实数、复数说过，不能直接套到 $F$ 上，照着重证 |
| `field-extensions`、`constructibility` | `math.complex-analysis.complex-roots#def-root-of-unity`、`#thm-nth-roots` | 那里 $\omega=e^{2\pi i/n}$，这里 $\omega$ 只留给三次单位根 |
| `splitting-fields` | `math.complex-analysis.complex-roots#thm-nth-roots` | $a^{1/n}$ 的 $n$ 个根 |
| `finite-fields` | `cosets-lagrange#thm-order-divides`、`cyclic-groups#thm-generators`、`#thm-cyclic-subgroups` | 有限群 |
| `galois-groups` | `symmetric-groups#def-symmetric-group`、`homomorphisms#thm-kernel-injective`、`cosets-lagrange#def-unit-group` | 乘积先做右边 |
| `galois-correspondence` | `isomorphism-theorems#thm-first-isomorphism`、`normal-subgroups#thm-normal-criterion`、`#def-quotient-group`、`cosets-lagrange#thm-lagrange` | |
| `radical-extensions` | `permutation-parity#def-sign`、`#def-alternating-group` | 经 `solvable-groups` 在链上 |
| `quintic` | `math.calculus.closed-interval-properties#thm-zero` | 要连续，多项式满足；严格证明在 `math.analysis.intermediate-value`，不在链上，旁白链过去 |
| `quintic` | `symmetric-groups#thm-relabel`、`permutation-parity#thm-transposition-product` | |

甲的锚点（都在甲的稿子里核过有这个名字）：

| 锚点 | 用在 |
| --- | --- |
| `integral-domains#def-field`、`#thm-characteristic` | 全部、`finite-fields` |
| `integral-domains#thm-freshman-dream` | `finite-fields` 第 4、9 条，`galois-extensions` 第 4 条 |
| `ideals#def-ring-homomorphism`、`#thm-ring-first-isomorphism` | `field-extensions` 第 7、8 条 |
| `polynomial-rings#thm-substitution`、`#thm-polynomial-division`、`#thm-polynomial-bezout`、`#thm-root-factor`、`#thm-root-count` | `field-extensions`、`splitting-fields`、`finite-fields` |
| `polynomial-rings#thm-degree-product` | `galois-extensions` 第 4 条 |
| `maximal-ideals#thm-field-two-ideals`、`#thm-polynomial-quotient` | `field-extensions` 第 2、8 条 |
| `euclidean-domains#thm-polynomial-pid` | `field-extensions` 第 7 条 |
| `unique-factorization#thm-polynomial-ufd` | `splitting-fields` 第 1 条、`galois-extensions` 第 4 条 |
| `irreducibility#thm-irreducible-quotient-field`、`#thm-low-degree`、`#thm-rational-root`、`#thm-eisenstein`、`#thm-prime-cyclotomic` | 多处 |
| `solvable-groups#def-solvable-group`、`#thm-solvable-sub-quotient`、`#thm-sn-not-solvable` | `radical-extensions`、`quintic` |

甲备好、这里没有用的：`finite-abelian-groups#thm-exponent`（循环群的证明改走 $\sum\varphi(d)=n$，不必加深一层）、`solvable-groups#thm-solvable-extension`、`solvable-groups` p5。甲那边不用因此改。

### 4.2 已写小节里指向这一批的

| 在哪里 | 说了什么 | 怎样接 |
| --- | --- | --- |
| `math.linear-algebra.vector-spaces:39` | 以后在「域扩张与代数元」里还会这样看待别的数系，$\C$ 在 $\R$ 上是二维的 | 3.1 第 3、4 条 |
| `cyclic-groups` p7 题干 | $\Z_p$ 的非零类是 $p-1$ 阶循环群，这里不证 | `finite-fields#thm-zp-units-cyclic` |
| `cosets-lagrange` p8 | $2^{2^k}+1$，前五个是素数 | `constructibility` 起名「费马素数」 |
| `cosets-lagrange` 讲解 | 拉格朗日 1770 年前后研究解方程，得到定理的雏形 | `radical-extensions`、`quintic` 只提他的预解式，不重讲 |
| `math.complex-analysis.complex-roots` p6 | $\cos72^\circ$，正五边形可以用尺规作出来 | `constructibility` p3 引它 |
| `math.complex-analysis.complex-numbers` 开头 | $x^3=15x+4$，邦贝利 | `radical-extensions` 例 2 链回去，不重算 |
| `math.complex-analysis.rouche-theorem:18` | 一般的五次方程没有求根公式，这是定理，这里不证 | `quintic#thm-no-general-formula` |
| `math.calculus.closed-interval-properties:132` | 一般的五次方程没有求根公式 | 同上，可以补链接 |
| `math.calculus.implicit-differentiation` p7（3） | $y^5+y=x$ 的 $y$ 不能由 $x$ 经过有限次加减乘除和开方写出来，「这是定理，这里不证」 | **接不住，别改成「证明见 `quintic`」**：那里 $x$ 是变元，系数在有理式域里；取 $x$ 是有理数时 $y^5+y-x$ 只有一个实根，`quintic#thm-two-nonreal-roots` 也用不上。原话不动 |
| `math.calculus.implicit-differentiation:163` | 「得用三次方程的求根公式」 | `radical-extensions#thm-cardano`，可以补链接，不必做 |
| `math.logic-sets.countable-subsets` p6 | 代数数（本题只说实数）、超越数 | `field-extensions` 第 10 条提醒口径不同 |
| `groups` p8 | 拉丁方起名 | `finite-fields` p7 的方阵可以链回去 |
| `math.complex-analysis.liouville` p8 | 先假定有根的证明，高斯说不能算数 | `splitting-fields` 第 1 条是它的答案，旁白一句，不再出题 |
| `docs/cs-plan.md:317` | CRC、RSA、纠错以抽象代数为前置 | 有限域的算术用 `finite-fields` 第 2、6 条和例 1、例 2 |

### 4.3 记号和约定

- 甲 4.3 节全部照用：环有 1；子环、同态含 1、保 1；零多项式没有次数；理想写「理想 $(a,b)$」；不添宏。
- 域用 $F$、$K$、$E$、$L$，从小到大；$F'$、$E'$ 是另一份，和导数的撇不会同时出现。大写 $D$ 留给整环和二面体群 $D_4$，**判别式写 $\Delta$，不写 $D$**。
- $E/F$ 是扩张，$G/N$ 是商群，$F[x]/(f)$ 是商环，三种斜杠每节第一次出现时点一句。
- $[E:F]$ 是次数，$[G:H]$ 是指数，记号撞是有意的，`galois-correspondence` 说明两者相等。
- 自同构 $\sigma$、$\tau$；域之间一般的同构 $\varphi$。`finite-fields`、`galois-correspondence` 里 $\varphi$ 是欧拉函数，那两节的同构不写 $\varphi$。
- $\zeta_n=e^{2\pi i/n}$；$\omega$ 只指 $e^{2\pi i/3}$，每节写明。`complex-roots` 里 $\omega$ 指 $e^{2\pi i/n}$，第一次用时说一句。
- 伽罗瓦群写 $\Gal(E/F)$，宏已有，对任何有限扩张都用。固定域写 $E^H$，和甲 `burnside` 的 $X^g$ 是同一种写法。
- 有限域写 $\mathbb F_q$，不设宏；$\mathbb F_p=\Z_p$，讲它是域的时候写 $\mathbb F_p$ 也行，一节里取一种。
- 「本原」有三个意思：本原多项式（系数互素，甲）、本原元（生成乘法群，`finite-fields`）、单扩张定理里的「本原元素」。第三个不用这个词，只说「单扩张定理」。
- 「正规」有两个意思：正规子群、正规扩张，`galois-correspondence` 接上。和线性代数的正规矩阵无关。
- 「可分」和偏微分方程、常微分方程的「可分离变量」无关。「不可约情形」不是「不可约多项式」。

### 4.4 术语表

进表 25 条：`field-extension`、`finite-extension`、`extension-degree`、`algebraic-element`、`minimal-polynomial`、`algebraic-number`、`transcendental-number`、`constructible-number`、`fermat-prime`、`splitting-field`、`formal-derivative`、`finite-field`、`primitive-element`、`frobenius-map`、`field-automorphism`、`galois-group`、`normal-extension`、`separable-extension`、`galois-extension`、`fixed-field`、`galois-correspondence`、`galois-fundamental-theorem`、`radical-extension`、`solvable-by-radicals`、`cardano-formula`。id 前缀都是 `math.abstract-algebra.`。

- 简介要带条件的：分裂域写「在哪个域上」；可分写「特征 0 时自动成立」；伽罗瓦基本定理写「有限的伽罗瓦扩张」；根式可解写「特征 0」。
- 扫补标的排除：次数（多项式的次数、试验次数、重复次数）；自同构（群的）；分裂（谱线分裂、能级分裂）；正规（正规子群、正规矩阵、正规变换）；可分离变量；共轭（三个意思：复共轭、群里的共轭、同一极小多项式的根，第三个不起名，写全话）。
- 代数数、超越数进表以后，`countable-subsets` 那道题在题目文字里自己起过名，口径只管实数。题目文字可标可不标，**不补标**，免得简介和那里的口径打架。

---

## 5. 收尾要动的已写小节

都是可做可不做的链接，做了就退回 `written`，随这一批复核。推荐做前三条：

1. `cyclic-groups` p7 题干：「可以证明（这里不证）」改成「证明见[有限域](lesson:math.abstract-algebra.finite-fields#thm-zp-units-cyclic)」。甲第 5 节第 3 条说等这里写成，就是它。
2. `math.complex-analysis.rouche-theorem:18`：「这是定理，这里不证」改成「证明见[五次方程没有求根公式](lesson:math.abstract-algebra.quintic#thm-no-general-formula)」。
3. `math.calculus.closed-interval-properties:132`：「一般的五次方程没有求根公式」后面补一个链接。
4. `math.complex-analysis.liouville` p8 查过，题目、解答里都没有提分裂域，不用动。
5. `math.linear-algebra.vector-spaces:39` 的链接已经在，写完再点一次看锚点。

---

## 6. 要用户定的事

没有撤不回的事：不建新 id，不改 id。

下面四件照推荐写进了正文，都撤得回，不同意说一声就改：

1. **特征 $p$ 讲到哪。** 取「定义、定理对一般的域说，例子用特征 0，只留一个反例」。另一种是全程只讲特征 0、可分写成旁白，能省大约 10 分钟；可那样 `finite-fields` 的伽罗瓦群就没有着落，标题「正规扩张与可分扩张」也落了空一半。
2. **反过来的一半不证。** 「群可解就根式可解」只叙述，3 次的关键一步放第 5 题。证全大约再要 25 分钟，`radical-extensions` 会过 130，那时得拆节、建新 id。没有它，五次方程的结论一点也不受影响。
3. **$S_5$ 的证法不走柯西定理。** 理由在 3.9 节第 2 条。想用通行的证法，就给 `quintic` 加挂 `sylow`，层级不变。
4. **`galois-correspondence` 加挂 `constructibility`。** 为的是正十七边形能在讲解里证完。不加就只能当旁白。

---

## 7. 和线索的对照

| 线索 | 落在哪里 |
| --- | --- |
| 交代：先读甲、约定以它为准，缺的列单子 | 4.1、4.3 节照用；缺的在 2.4 节 |
| 交代：合出一张全批的波次表 | 第 1 节 |
| 交代：可作图的数的定义、次数是 2 的幂 | 3.2 第 2、5 条 |
| 交代：三等分角、倍立方证完，化圆为方只叙述 | 3.2 第 6、7 条 |
| 交代：正多边形讲到哪 | 必要性在 3.2 第 8 条，费马素数的充分性在 3.7 第 8 条，一般的 $n$ 只叙述 |
| 交代：古希腊用别的工具做得到 | 3.2 第 10 条、例 2、p5 |
| 交代：代数元、极小多项式、乘法公式证全 | 3.1 第 5、7、8 条 |
| 交代：代数数、超越数起不起名 | 起名、进表，3.1 第 10 条 |
| 交代：同构延拓定理证在哪、怎样讲得懂 | 证在 `splitting-fields`：先一级（第 5 条），再爬梯子（第 6 条），配图 |
| 交代：有限域的个数、存在唯一、循环；真用处 | 3.4；二维码、AES 查过，全站没有用过 |
| 交代：先看根的置换，再到正规、可分 | 3.5、3.6 |
| 交代：`galois-groups` 的 goal 写「简单扩张」 | 改掉，2.3 节 |
| 交代：要不要只在特征 0 里讲 | 第 0 节、第 6 节第 1 条 |
| 交代：中间域和子群的格画出来 | 3.7 的图和例 1（$D_4$，10 个） |
| 交代：阶等于次数在哪一节证 | `galois-extensions#thm-galois-equivalent` |
| 交代：要不要先添单位根 | 要，3.8 第 5 到 7 条 |
| 交代：一个素数阶元加一个对换生成 $S_5$ | 改了证法，3.9 第 2 条 |
| 交代：「没有求根公式」照字面说准 | 3.9 第 1、5、6 条和 p8 |
| 交代：卡尔达诺、费拉里、拉格朗日、鲁菲尼、阿贝尔、伽罗瓦的史实 | 3.8、3.9，来源列在各节末尾 |
| 交代：不可约情形绕不开复数，放哪一节 | 3.8 例 2 和 p6；邦贝利的例子 `complex-numbers` 已经用过，只链回去 |
| 交代：三句最容易说满的话要有反例 | 3.0 节「写法」列了三处 |
| 甲 4.4：$x^5-x-1$、$x^5-6x+3$ 被 `irreducibility` 的例题用了 | `quintic` 用 $x^5-4x+2$、$x^5-16x+2$、$x^5-8x+2$、$x^5-10x+5$，不撞 |
| 甲 4.4：有限域成循环群归 `finite-fields` | 照做，加挂 `cyclic-groups` |
| 甲 4.4：线性代数只定义了实、复向量空间 | 3.1 第 3 条重述、重证 |
| plan.md 批次 28「交给以后的批次」：`finite-fields` 接 `cyclic-groups` p7 | 3.4 第 6 条 |
| 批次 28 稿 2.3：`solvable-groups` 起层级不变 | 试算过，照旧 |
| 批次 28 稿 `:110`：`galois-groups` 有 `symmetric-groups` 就够 | 照做，不加 `permutation-parity` |
| `docs/reviews/batch-0.md:148–149`：补「正规扩张与可分扩张」「根式扩张」两节的理由 | 两节照当时的分工写 |
| plan.md:2469：`countable-subsets` p6 的代数数、超越数只说实数 | 3.1 第 10 条、4.4 节末条 |
| `docs/reviews/old-ca07.md:29`、`:152`：$y^5+y=x$ 写不出，群是 $S_5$ | 核稿补：4.2 节，接不住，原话不动 |
| TODO.md：CRC、RSA | 甲 4.4 节；有限域的部分在这里 4.2 节末行 |
| TODO.md「原有问题」里抽象代数的 | 没有和这 9 节有关的 |

---

## 8. 没查到、拿不准的地方

史料没查到或只查到一半的（写稿时再查，仍没有就括注）：

（核稿时查到了，不用再查：拉马努金第 682 题；高斯数不可约多项式的遗稿；10 阶方阵 1959 年；达布 1880 年的信；伽罗瓦命题二、三；贝西科维奇 1940 年；达科伊 1540 年。来源在各节。）

- `finite-fields` p4：雷达用的寄存器有几级。1961 年喷气推进实验室的报告里该有，没打开到。
- `galois-groups` p8：高斯拿左右说 $i$ 和 $-i$ 的那一段。
- `galois-extensions` p6：泊松批注的原话和来源。
- `galois-correspondence` p4：第 353 条里三次方程的系数是不是照这个写法。目录只说化成两个三次、一个二次方程。
- `radical-extensions` p8：范德蒙德原式里用到哪几次根号。二手文章只说他用根号写出了 11 次单位根，原稿里还有一处错。

数学上写稿时要多看一眼的：

- `constructibility` p5：脚本按折痕算过，落点高 $y=0.4425$，$\frac{1-y}y=\sqrt[3]2$。题面「长的比短的」，别写反。
- `constructibility` p6：取第一个使多项式拆得开的 $K_{i+1}$ 时，要说明拆出来一定是两个二次因式、互为共轭；$u=0$ 的情形要单独排除（那时 $x$ 的系数是 0，和 $-4$ 矛盾）。
- `splitting-fields` 第 6 条：归纳的命题要对所有的 $F$、$\varphi$、$f$ 一起说，写稿时最容易漏。
- `splitting-fields` p8（2）能排：把 $\Q(\sqrt[3]2)$ 的大小搬过去就行。别答成「不能」。
- `galois-extensions` 第 4 条：$x^p-t$ 不可约的证明要写全，步子在 3.6 节。一般的书用艾森斯坦判别法对 $\Z_p[t]$ 说，甲只对 $\Z$ 证过，不能引。
- `galois-extensions` p4：$n^2-5$ 要在 $\Q(\sqrt5)$ 里是平方，等于 $m^2$ 或 $5m^2$。$n=1,2$ 时 $n^2-5<0$，不行。脚本查过 1 到 100 只有 3、5、85。
- `galois-correspondence` 第 2 条：取「非零分量最少」的解以后，作用再相减，要验相减得到的仍是解，并且不全为 0。
- `radical-extensions` p6：小引理用到「实数 $a$ 的极小多项式的常数项，绝对值是 $|a|^d$」，所以 $a^d\in K$，再由 $\gcd(d,q)=1$ 推出 $a\in K$。
- `quintic` p2：题面给出了实根的个数，读者不用数。奇数处的值依次是 $-44417,3253,-1037,1033,-3257,44413$（$x=-5,-3,\dots,5$），根的平方和是 $-4$。
- `quintic` 例 1、p1 的 B、E：实根个数都靠「平方和是 0」，要求 $x^4$、$x^3$ 的系数都是 0。

篇幅：最可能超的是 `field-extensions`、`galois-correspondence`、`radical-extensions`（各 125）。照上一批「写成的是估的 1.6 倍」的教训，这次照写成的节往回估，可这 9 节证明写全、同类的先例没有，仍可能有一两节过 130，那时照 rules.md 去问。

---

## 9. 核稿记录

2026-12-25，另开的会话核。数全部自己写脚本重算，前置链按两份稿子的新前置自己沿链查，要紧的史料联网核。只改了这份稿子。

### 9.1 改了什么

| 在哪里 | 原来 | 改成 | 怎样查出来的 |
| --- | --- | --- | --- |
| `radical-extensions` p5 | 「取得到 $t\ne0$（不然 $\alpha$ 就在 $F$ 里）」 | 两个预解式 $t$、$t'$ 不会都是 0 | $\alpha=\sqrt[3]d$、$\sigma(\alpha)=\omega\alpha$ 时 $t=0$，可 $\alpha\notin F$ |
| `splitting-fields` p6（2） | 公差不为 0，单根就一定不再是根 | 加条件「0 不是 $f$ 的根」 | 新多项式在单根 $r$ 处的值是 $d\,rf'(r)$，$r=0$ 时总是 0 |
| `galois-extensions` p6 | 引理没有写根互不相同 | 补上 | 有相同的根时，调换它们 $V$ 不变 |
| `constructibility` 第 8 条 | 由次数 $\frac{p-1}2$ 直接得 $p=2^{2^m}+1$ | 补「$k$ 有奇因数 $p$ 就不是素数」一步 | 次数只给出 $p=2^k+1$；`cosets-lagrange` p8 没有证过这一步 |
| `quintic` p6（4） | 「只说这条判据答不答得了」 | 「凭（1）的结论答不答得了」 | 伽罗瓦的判据是当且仅当，原题面有两种读法，答案相反 |
| `quintic` 第 1 条 | 开方取不同的值就得到不同的根 | 每个根都是某一种取法的结果 | 三次公式九种取法里六种不是根，和 `radical-extensions` p7 对不上 |
| `galois-correspondence` 例 1 | 像加起来，等于 0 就换平方 | 补：要拿次数核，两个子群这样求不全 | $H=\{e,r^2\}$ 时只得 $\Q(\sqrt2)$，次数 2，不是 4；$H=\langle r\rangle$ 时各次方加出来都是 0 |
| `galois-extensions` 第 4 条 | $x^p-t$ 不可约靠 $\Z_p[t]$ 唯一分解 | 比次数，加 $E[x]$ 唯一分解，步子写全 | 推演；4.1 节补 `polynomial-rings#thm-degree-product` |
| `galois-extensions` p5（1） | 「2 次扩张在特征不是 2 时都正规」 | 去掉特征的条件 | 二次多项式除掉一个一次因式，剩下的总是一次的 |
| `finite-fields` 误区 | 拿第 4 题的乙当反例 | $\Z_3$ 上 $x^2+1$ 的根 | 误区不能说出中等题的答案；$i$ 的阶是 4 |
| `splitting-fields` p8 | $\Q(\sqrt[3]2\,\omega)$ 的数「大多不是实数」 | 除了有理数没有一个是实数 | 它和 $\R$ 的交次数整除 3，只能是 $\Q$ |
| `radical-extensions` 第 5 条 | 特征 0 的域「都找得到」$\zeta$ | 在 $x^n-1$ 的分裂域里有 | $\Q$ 自己里没有 |
| `radical-extensions` p6、p7，`galois-groups` p6，`field-extensions` 第 9 条、p5，`constructibility` 第 8 条 | 少条件 | 开方拆成素数次；$p\ne0$；没有重根；$\beta\ne0$；$q>0$；费马素数可以一个也没有 | 拿边界情形试 |
| `constructibility` 第 8 条 | 说有 $\cos\frac{2\pi}{17}$ 的式子，稿里没写 | 写上 | 两边都算到 10 位 |
| 术语表 | 24 条，「有限扩张」只加锚点 | 25 条，进表 | 三节以上的定理拿它当条件 |
| 3.0 情境归属 | 施泰尼茨只给了 `galois-extensions`，`splitting-fields` p8 也用 | 两节都列上，写明各说哪一句 | 逐题对 |
| 史料 | 拉马努金、高斯的遗稿、10 阶方阵、达布、命题二和三、贝西科维奇、达科伊都写「没查到」 | 查到，网址写进各节 | 联网 |
| `galois-extensions`、`galois-groups`、`galois-correspondence` 的史料 | 泊松批注、命题二和三都引 ems.press 的 20742 | 那是导言，全文搜过没有；命题改引法文维基文库，批注改成括注 | 打开看过 |
| 4.2、第 5、7 节 | 漏 `implicit-differentiation` p7（3）和 `:163`、`groups` p8、plan.md:2469、`old-ca07.md` | 补上；p7（3）接不住，写明别链错；`liouville` p8 确认不用动 | 在内容和几份文档里搜 |
| 三节的「篇幅」 | 超了就压证明 | 超了先问 | rules.md 2.1：不为压篇幅删证明里的步子 |

### 9.2 设计上的意见（没有改，写代码的会话定）

题目被讲解、别的题说掉，或者选项重复的，要换：

1. `galois-correspondence` p2：第 6 题的提示要写「恰有 $2^n-1$ 个」，$n=3$ 就是它的答案。换成：$\Q$ 和 $\Q(\sqrt2,\sqrt3,\sqrt5)$ 之间，两头也算，一共有几个域？$16$（$1+7+7+1$）。多数人会答 8。
2. `quintic` p1 的 A（$x^5-7$）就是讲解第 6 条的例子。换成 $x^5+x^4+x^3+x^2+x+1=0$，根是 1 以外的 6 次单位根，仍选 A。
3. `radical-extensions` p4 的 A 讲解判过，E 是例 2 的多项式把 $x$ 换成 $-x$。A 换 $x^3-6x+2$（$\Delta=756$，三个实根却不是平方数），E 换 $x^3-13x+13$（$\Delta=4225=65^2$）。仍选 B、D、E。
4. `constructibility` p1 的 A、D 是同一个数的两种写法，$\sqrt{2+\sqrt3}=2\cos15^\circ$。D 换成 $\cos36^\circ$ 就行；或者留着，解答点明这件事。
5. `galois-groups` p4：$\sqrt2,\sqrt3,\sqrt5$ 是直角三角形，一眼就有面积，用不上「换号」的想法。换成 $\sqrt2,\sqrt3,\sqrt7$，答案 $20$。
6. `finite-fields` p5 末问「$N_n\ge1$」讲解第 7 条已经证过。换成：$p$、$n$ 大的时候，随手挑一个首一的 $n$ 次多项式，大约有多大机会不可约（约 $\frac1n$）？所以找一个不难，试几次就有。
7. `quintic` p4：常数 6 是编的，棣莫弗自己的例子更好。他解的是 $5y+20y^3+16y^5=4$，根是 $\frac12\bigl(\sqrt[5]{\sqrt{17}+4}-\sqrt[5]{\sqrt{17}-4}\bigr)=0.4313$，填 $a=4$、$b=17$。他还算了右边是 $682$ 的，对数表给出 $4.236$ 和 $0.236$，差的一半正好是 2，解答可以接着讲。译文 https://gtfp.cs.rhul.ac.uk/pulskamp/Moivre/aequationum%20quarundam.pdf ，数都核过。

平的、不太想做的，和历史、情境不够严的：

8. `splitting-fields` p1 是平题，而且这一节的历史题偏少：第 8 题去掉施泰尼茨照样成立。p1 换成：吉拉尔 1629 年说，不可能的解也算上，每个方程的解就和次数一样多。他举的是 $x^4=4x-3$。给 $\Q$ 添上它的全部根，次数是几？$2$，四个解是 $1,1,-1\pm\sqrt2i$。来源 https://en.wikipedia.org/wiki/Fundamental_theorem_of_algebra 。
9. `galois-extensions` 照严口径只有 3 道有情境（p6 到 p8），不到 4 道，稿子没有说明。p4 可以接上印度人拆根号的老办法：$\sqrt{n+\sqrt5}$ 拆得成两个平方根之和，当且仅当 $n^2-5$ 是平方数。1 到 100 里只有 $n=3$ 拆得开，5 和 85 拆不开，却也是伽罗瓦扩张。来历写稿时查。不换就照 rules.md 2.6 写明走纯数学的退路。
10. `galois-groups` p2 和讲解第 5 条、`galois-extensions` 例 1 是一件事。换成：$x^4-10x^2+1$ 的四个根从小到大编成 1 到 4，有一个自同构把 4 送到 3，它把 1 送到几？$2$。要用「一个根去哪里，别的跟着定」。
11. $\cos\frac{2\pi}7$ 的三次方程在 `constructibility` 例 1、p8 和 `splitting-fields` p4 都出现，两节同一波、互不在链上，不能互引，题面里直接给出方程就行（现在就是这样）。$x^3-3x+1$ 在 `splitting-fields`、`galois-groups`、`radical-extensions` 都当例子，后两节写明「见分裂域例 1」，别重推。

别的：

12. 第 2.4 节第 1 条（甲的分式域加锚点）甲那边还没有做，也没有人记着。请写代码的会话写进甲的 `integral-domains` 交代里，不然 `galois-extensions` 的反例没有锚点可引。

### 9.3 核过没问题的

- 9 节全部数值答案、例题和图里的数，除 9.1 节所列都对。起草会话点名的三处：`constructibility` p6 对（次数 4，三次方程 $t^3-8t-16$ 没有有理根）；`radical-extensions` p6 对，补了两个小步；$x^p-t$ 不可约的结论对，证明重写。
- `galois-correspondence` p5 的前提对：判别式是 $-4864$，不是平方数，三次预解式不可约，所以群是 $S_4$。
- 前置：726 节试算，没有一节变层，没有环，多余前置 0；层级和波次对，两份的波次表一致。链外的引用都只是旁白或「留给别的节」。`cyclic-groups` 只在 `finite-fields` 的链上，`radical-extensions` p8 说「循环」时拿 2 的幂当场走一遍，别引它的定理。
- 锚点：第 3、4 节引的都存在，条件对得上。选择题字母合起来 A 20、B 20、C 21、D 21、E 20，对。历史题 37 道，对。
- 和甲对过：约定、记号、译名、波次表一致。

### 9.4 篇幅

- 批次 32 写成的，锚点 12 到 16 个的在 93 到 136 分钟，那边是 `sketch`。照这个比，`field-extensions`（16 个锚点、证明全写）最可能过 130，估 130 到 145。`constructibility`、`finite-fields`、`radical-extensions` 约 115 到 130，也有可能。`galois-correspondence` 只有 6 个锚点，估 125 偏高，105 到 120 更像。其余四节估得合适。
- 没有哪一节现在就该拆，也没有该并的。
- 建议请用户先答一件事：`field-extensions` 写出来超过 130 怎么办。推荐不拆，准它到 145 左右：拆成「次数」和「代数元」两节，要建新 id，后面 8 节都深一层，而前一半没有代数元就没有像样的例题。
