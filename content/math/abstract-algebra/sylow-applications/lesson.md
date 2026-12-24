---
id: math.abstract-algebra.sylow-applications
title: |
  用西罗定理分析有限群
goal: |
  会用西罗定理分析给定阶的有限群，并判断它是不是单群。
prerequisites: [math.abstract-algebra.sylow, math.abstract-algebra.direct-products]
minutes: 88
summary: |
  元素个数不是素数的有限单群，最小的有 60 个元素，例如$A_5$。
status: reviewed
---

## 这一节要回答的问题

1832 年 5 月 29 日，决斗前夜，伽罗瓦（Évariste Galois）写了一封长信给朋友舍瓦利耶。信里有一句断言，换成今天的话是：拆不开的:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group）里，元素个数不是素数的，最小的有 60 个元素。他没有写理由。

60 以下的合数有 41 个。每个数下面有哪些群，多半一时说不全。只凭元素个数，怎么能断定它们个个都拆得开？60 个元素、拆不开的那个群，又是什么样子？

## 讲解

### 拆不开的群

$S_4$有 24 个元素，:term[交错群]{id="math.abstract-algebra.alternating-group"}（alternating group）$A_4$是它的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup）。于是$S_4$分成两块：12 个元素的$A_4$，和 2 个元素的:term[商群]{id="math.abstract-algebra.quotient-group"}（quotient group）$S_4/A_4$。

$A_4$还能再分。它含着正规子群

$$
V=\{e,\ (1\ 2)(3\ 4),\ (1\ 3)(2\ 4),\ (1\ 4)(2\ 3)\},
$$

证明见[共轭类与类方程](lesson:math.abstract-algebra.class-equation)第 6 题（3）。道理不难：1 到 4 的标签不论怎样换，对调两对的还是对调两对。这样分出 4 个元素的$V$，和 3 个元素的商群。

每次分块，都要先找到一个正规子群。找不到，就停下。

::anchor{id="def-simple-group"}
设:term[群]{id="math.abstract-algebra.group"}（group）${G\ne\{e\}}$。如果$G$的正规子群只有$\{e\}$和$G$自己，就说$G$是:term[单群]{id="math.abstract-algebra.simple-group"}（simple group）。

读法：单群没有更小的商可取，只能整个留着，或者整个压成一点。

为什么这样定义：整数拆成因数，拆到素数为止。有限群拆成正规子群和商群，拆到单群为止。「单」说的是拆不开，不是简单。

边界情况：$\{e\}$不算单群，好比 1 不算素数。

哪些群是单群？先看:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group），它的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）个个正规。

::anchor{id="thm-abelian-simple"}
**定理**　阿贝尔群$G$是单群，当且仅当$G$有限，并且$|G|$是素数。

读法：阿贝尔的单群，恰好是素数个元素的:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group）。

:::proof
**证明**：设$|G|$是素数。由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}（Lagrange's theorem），子群的元素个数只能是 1 或$|G|$。所以子群只有$\{e\}$和$G$，$G$是单群。

反过来，设$G$是阿贝尔的单群。取${g\ne e}$。$\langle g\rangle$正规，又不是$\{e\}$，所以${G=\langle g\rangle}$。

如果$g$是无限:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）的，$\langle g^2\rangle$里就没有$g$，所以它不是整个群。它也不是$\{e\}$，和单群矛盾。所以$g$的阶有限，记作$n$。${n>1}$，${|G|=n}$。

设$n$的一个素因数是$p$。$\langle g^p\rangle$有$n\div p$个元素，比$G$少。所以它是$\{e\}$，于是${n=p}$。
:::

剩下的问题是：不交换的群里，有没有单群？

先划掉一批。元素个数是$p^k$的群，:term[中心]{id="math.abstract-algebra.center"}（center of a group）不只有$e$，见[$p$群的中心那条定理](lesson:math.abstract-algebra.class-equation#thm-p-group-center)。中心又是正规子群。

::anchor{id="thm-p-group-simple"}
**推论**　设$p$是素数，整数${k\ge2}$。$p^k$个元素的群都不是单群。

读法：只含一种素因数的群，除非正好是素数个元素，否则都拆得开。

:::proof
**证明**：设${|G|=p^k}$。它的中心$Z(G)$正规，又不是$\{e\}$。如果${Z(G)\ne G}$，$G$就不是单群。

如果${Z(G)=G}$，$G$是阿贝尔群，元素个数又不是素数，由[阿贝尔的单群那条定理](lesson:math.abstract-algebra.sylow-applications#thm-abelian-simple)，它也不是单群。
:::

60 以下，这样划掉 8 个数：4、8、9、16、25、27、32、49。还剩 33 个。

### 工具一：候选只剩 1

拿 20 试。${20=4\times5}$，5 个元素的:term[子群]{id="math.abstract-algebra.subgroup"}是:term[西罗 5 子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow 5-subgroup）。由[西罗第三定理](lesson:math.abstract-algebra.sylow#thm-sylow-count)，$n_5$整除 4，除以 5 余 1，只能是 1。

[只有一个的西罗子群](lesson:math.abstract-algebra.sylow#thm-sylow-normal)是:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}。它有 5 个元素，既不是$\{e\}$，也不是整个群。所以 20 个元素的:term[群]{id="math.abstract-algebra.group"}都不是:term[单群]{id="math.abstract-algebra.simple-group"}。我们对这个群别的什么也不知道，就下了结论。

元素个数是两个素数之积时，这个办法还能说出更多。

::anchor{id="thm-order-pq"}
**定理**　设${p<q}$都是素数，群$G$有$pq$个元素。(1) $G$的西罗$q$子群正规，所以$G$不是单群。(2) 若$p$不整除${q-1}$，则${G\cong\Z_{pq}}$。

读法：$p$不整除${q-1}$时，$pq$个元素的群只有:term[循环群]{id="math.abstract-algebra.cyclic-group"}这一种。

:::proof
**证明**：(1) $n_q$整除$p$，所以是 1 或$p$。它除以$q$又余 1，而${1<p<q}$，所以不会是$p$。于是${n_q=1}$，西罗$q$子群$Q$正规。它有$q$个元素，不是$\{e\}$，也不是$G$。

(2) $n_p$整除$q$，所以是 1 或$q$。它除以$p$余 1。如果它是$q$，$p$就整除${q-1}$，这已经排除。所以${n_p=1}$，西罗$p$子群$P$也正规。

两个子群的公共元素，个数同时整除$p$和$q$。所以公共元素只有$e$。又${|P|\cdot|Q|=|G|}$。由[有限群数个数的推论](lesson:math.abstract-algebra.direct-products#thm-internal-count)，$G$是两者的:term[内直积]{id="math.abstract-algebra.internal-direct-product"}（internal direct product），${G\cong P\times Q}$。

[素数个元素的群是循环群](lesson:math.abstract-algebra.cosets-lagrange#thm-prime-order)，所以${P\cong\Z_p}$，${Q\cong\Z_q}$。不同的素数:term[互素]{id="math.abstract-algebra.coprime"}（coprime）。由[直积何时是循环群的定理](lesson:math.abstract-algebra.direct-products#thm-cyclic-product)，${\Z_p\times\Z_q\cong\Z_{pq}}$。
:::

15 个元素的群就只有$\Z_{15}$一种，因为 3 不整除 4。条件「$p$不整除${q-1}$」丢不得：3 整除 6，21 个元素的群就不止一种，见例 1。

再拿${99=9\times11}$试。$n_3$整除 11，除以 3 余 1，只能是 1。$n_{11}$整除 9，除以 11 余 1，也只能是 1。

两种西罗子群都正规，可 9 不是素数，上面的定理管不到。这个群能不能照样拆成两块？能，几块都行。

::anchor{id="thm-all-sylow-normal"}
**定理**　设:term[有限群]{id="math.abstract-algebra.finite-group"}$G$不只有$e$，${|G|=p_1^{a_1}\cdots p_s^{a_s}}$，这里$p_1,\dots,p_s$是不同的素数，各个$a_i$是正整数。如果对每个$i$，$G$的西罗$p_i$子群$P_i$都正规，则${G\cong P_1\times\dots\times P_s}$。

读法：西罗子群都正规时，整个群就是它们的:term[直积]{id="math.abstract-algebra.direct-product"}（direct product）。不同素数的部分各算各的。

:::proof
**证明**：${s=1}$时${G=P_1}$。设${s\ge2}$。从前$i$个子群里各取一个元素，依次相乘，得到的全体记作$M_i$，${M_1=P_1}$。

两个正规子群之积仍是正规子群，见[多个正规子群的直积那条定理](lesson:math.abstract-algebra.direct-products#thm-internal-product-many)的证明。所以每个$M_i$都是正规子群。

再对$i$归纳，证明$M_i$有$p_1^{a_1}\cdots p_i^{a_i}$个元素。${i=1}$时成立。设$M_{i-1}$的个数已经对。

$M_i$含着子群$M_{i-1}$和$P_i$。由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}，$|M_i|$同时是这两个子群的元素个数的倍数。这两个数互素，由[两两互素的引理](lesson:math.abstract-algebra.direct-products#thm-coprime-product)，$|M_i|$是两者之积的倍数。

可$M_i$的元素都是$M_{i-1}$的元素乘$P_i$的元素，至多也就这么多个。所以${|M_i|=|M_{i-1}|\cdot|P_i|}$。

取${i=s}$。$M_s$和$G$元素一样多，所以${M_s=G}$。也就是说，$G$的每个元素都写得成从各个$P_i$里各取一个的积。

${M_{i-1}\cap P_i}$是子群，元素个数同时整除$|M_{i-1}|$和$|P_i|$，只能是 1。所以每个$P_i$和前面几个之积只共用$e$，那条定理的条件齐了。
:::

所以 99 个元素的群，是 9 个元素的群和$\Z_{11}$的直积。[$p^2$个元素的群都是阿贝尔群](lesson:math.abstract-algebra.class-equation)（见那里第 5 题），9 正是$3^2$。所以 99 个元素的群不论怎么来，里面任意两个元素都可以交换。

### 工具二：位子不够

30 就麻烦了，${30=2\times3\times5}$。$n_3$的候选是 1 和 10，$n_5$的候选是 1 和 6。$n_2$有四个候选。没有哪个非是 1 不可。

假设有 30 个元素的:term[单群]{id="math.abstract-algebra.simple-group"}，就得${n_3=10}$，${n_5=6}$。这么多:term[子群]{id="math.abstract-algebra.subgroup"}，30 个元素装得下吗？

::anchor{id="thm-prime-elements"}
**引理**　设$p$是素数，:term[有限群]{id="math.abstract-algebra.finite-group"}$G$有$pm$个元素，$p$不整除$m$。则$G$里:term[阶]{id="math.abstract-algebra.element-order"}为$p$的元素恰有$n_p(p-1)$个。

读法：西罗$p$子群正好有$p$个元素时，它们除了$e$互不重叠，个数一多就占地方。

:::proof
**证明**：这时西罗$p$子群就是$p$个元素的子群。两个不同的只共用$e$：公共元素的个数整除$p$，又不到$p$个，只能是 1。这也是[陪集与拉格朗日定理](lesson:math.abstract-algebra.cosets-lagrange)第 5 题（2）。

每个里面，除$e$以外还有${p-1}$个元素。它们的阶整除$p$，又不是 1，所以都是$p$。反过来，阶为$p$的元素生成一个$p$个元素的子群，它恰好落在这一个里。所以总数是$n_p(p-1)$。
:::

30 个元素的:term[群]{id="math.abstract-algebra.group"}里，10 个西罗 3 子群要占${10\times2=20}$个阶为 3 的元素。6 个西罗 5 子群要占${6\times4=24}$个阶为 5 的元素。加起来 44 个，早就超过 30。所以$n_3$、$n_5$至少有一个是 1，30 个元素的群不是单群。

[西罗定理](lesson:math.abstract-algebra.sylow)第 3 题也这样数过。同一个办法还能对付 56，见例 2。

「恰好$p$个元素」这个条件丢不得。$S_4$有三个 8 个元素的:term[西罗 2 子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow 2-subgroup），它们两两共用 4 个元素。拿${3\times7}$去数，就数多了。

### 工具三：让群去挪几样东西

36 又把前两样工具都难住了，${36=4\times9}$。$n_3$的候选是 1 和 4，$n_2$的候选是 1、3、9。:term[西罗 3 子群]{id="math.abstract-algebra.sylow-subgroup"}有 9 个元素，还可能互相重叠，数元素也数不清。

设${n_3=4}$。拿$G$的元素去:term[共轭]{id="math.abstract-algebra.conjugate"}（conjugate），这 4 个:term[子群]{id="math.abstract-algebra.subgroup"}就换来换去。4 样东西只有${4!=24}$种换法，$G$却有 36 个元素。总有两个不同的元素，换法完全一样。

一个之后再撤回另一个，就得到一个不是$e$的元素，4 样东西它一样也不挪。这样的元素全体，会是什么？

::anchor{id="thm-action-homomorphism"}
**定理**　设:term[群]{id="math.abstract-algebra.group"}$G$:term[作用]{id="math.abstract-algebra.group-action"}（group action）在$k$样东西的集合$X$上，把它们编号为 1 到$k$。${g\in G}$给出:term[置换]{id="math.abstract-algebra.permutation"}（permutation）${\pi_g:x\mapsto g\cdot x}$。则${g\mapsto\pi_g}$是${G\to S_k}$的:term[同态]{id="math.abstract-algebra.homomorphism"}（homomorphism），它的:term[核]{id="math.abstract-algebra.kernel"}（kernel）由一样东西也不挪的元素组成，是$G$的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup）。

读法：让群去挪几样东西，袖手不动的那些元素自成一个正规子群。

:::proof
**证明**：$\pi_g$有逆映射$\pi_{g^{-1}}$，所以是置换。先用$h$挪、再用$g$挪，等于用$gh$挪。这就是${\pi_{gh}=\pi_g\pi_h}$，[群作用、轨道与稳定子](lesson:math.abstract-algebra.group-actions#def-left-multiplication-action)里也说过。

$g$在核里，就是说$\pi_g$是$S_k$的:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）。也就是说，对每个$x$都有${g\cdot x=x}$。[同态的核正规](lesson:math.abstract-algebra.normal-subgroups#thm-kernel-normal)。
:::

:term[单群]{id="math.abstract-algebra.simple-group"}的正规子群只有两头。所以单群去挪东西，要么谁都不动手，要么个个动手的样子都不同。后一种情形，$k$样东西的换法就得够它用。

要挪的东西从哪里来？不必每次现找。手上只要有一个子群$H$，就有现成的几样东西可挪，那就是$H$的左:term[陪集]{id="math.abstract-algebra.coset"}（coset）。$G$的元素左乘上去，陪集就换来换去。

::anchor{id="thm-index-embedding"}
**定理**　设$G$是有限单群，子群$H$的:term[指数]{id="math.abstract-algebra.index"}（index）是${k>1}$。则$G$:term[同构]{id="math.abstract-algebra.isomorphism"}（isomorphism）于$S_k$的一个子群，所以$|G|$整除$k!$。

读法：单群要是有个大子群，也就是指数小的子群，自己就大不了。

:::proof
**证明**：$H$有$k$个左陪集。让$G$左乘它们：${g\cdot(aH)=gaH}$。${aH=bH}$时${gaH=gbH}$，所以规定和代表元无关。$e$不挪动陪集，接连左乘两次就是左乘它们的积，所以这是群作用。

由[作用给出同态的定理](lesson:math.abstract-algebra.sylow-applications#thm-action-homomorphism)，得到同态${G\to S_k}$。它的核正规，记作$K$。

${k>1}$，所以$H$以外还有元素$a$。$a$把陪集$H$挪到另一个陪集$aH$。于是${K\ne G}$，单群里只剩${K=\{e\}}$。

由[单射和核的定理](lesson:math.abstract-algebra.homomorphisms#thm-kernel-injective)，这个同态是单射（injective）。$G$同构于它的像，像是$S_k$的子群。由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}（Lagrange's theorem），$|G|$整除$k!$。
:::

「单群」丢不得。$\Z_6$有 3 个元素的子群，指数是 2，可 6 不整除${2!=2}$。「${k>1}$」也丢不得，${H=G}$时什么也说明不了。

指数小的子群从哪里来？:term[西罗定理]{id="math.abstract-algebra.sylow-theorems"}（Sylow theorems）会送来一个：西罗子群的:term[正规化子]{id="math.abstract-algebra.normalizer"}（normalizer）。它的指数，正好是西罗子群的个数。36 那里挪的 4 个西罗 3 子群，和它的 4 个陪集一一对应。

::anchor{id="thm-sylow-embedding"}
**推论**　设$G$是有限单群，$p$是素数，${n_p>1}$。则$|G|$整除$n_p!$。

读法：单群去挪自己的几个西罗子群，个数太少就挪不开。

:::proof
**证明**：取西罗$p$子群$P$。由[西罗第三定理](lesson:math.abstract-algebra.sylow#thm-sylow-count)，正规化子$N_G(P)$的指数就是$n_p$。对它用[子群指数的定理](lesson:math.abstract-algebra.sylow-applications#thm-index-embedding)即得。
:::

回到 36。如果$G$是单群，$n_3$就不能是 1，只能是 4。于是 36 要整除${4!=24}$，不可能。所以 36 个元素的群都不是单群。

### 60 以下清点一遍

三样工具，加上$p$群的:term[中心]{id="math.abstract-algebra.center"}，正好够用。

::anchor{id="thm-under-sixty"}
**定理**　:term[有限群]{id="math.abstract-algebra.finite-group"}$G$的元素少于 60 个，并且$|G|$不是素数，则$G$不是:term[单群]{id="math.abstract-algebra.simple-group"}。

读法：60 以下，只有素数个元素的群拆不开。

:::proof
**证明**：$\{e\}$不是单群。$|G|$是素数的平方或更高次幂时，由[$p$群的推论](lesson:math.abstract-algebra.sylow-applications#thm-p-group-simple)，$G$不是单群。这有 8 个数。

其余的数至少有两个不同的素因数，共 33 个。这时每个:term[西罗子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow subgroup）都不是$\{e\}$，也不是$G$。所以只要有一个素数使${n_p=1}$，$G$就不是单群。

先看候选只剩 1 的。下表每一行，用左边的$p$去查右边的数。

| $p$ | $n_p$只能是 1 的元素个数 |
| --- | --- |
| 3 | 6、18、54 |
| 5 | 10、15、20、40、45、50 |
| 7 | 14、21、28、35、42 |
| 11 | 22、33、44、55 |
| 13 | 26、39、52 |
| 17 | 34、51 |
| 19 | 38、57 |
| 23 | 46 |
| 29 | 58 |

例如 54：$n_3$整除 2，除以 3 余 1，只能是 1。又如 45：$n_5$整除 9，9 的因数 1、3、9 里，除以 5 余 1 的只有 1。表里共 27 个数，还剩 6 个。

- 30 和 56：数元素。前者上面做过，后者见例 2。
- 12、24、48：$n_2$整除 3，只能是 1 或 3。如果$G$是单群，就是 3。由[单群整除阶乘的推论](lesson:math.abstract-algebra.sylow-applications#thm-sylow-embedding)，$|G|$要整除${3!=6}$，不可能。
- 36：上面做过。

41 个合数全部划掉。
:::

伽罗瓦那句话的前一半，到这里证完了。「少于 60」不能放宽成「不多于 60」，下面就来看 60。

### 60 个元素的单群

$A_5$有${5!\div2=60}$个元素。[共轭类与类方程](lesson:math.abstract-algebra.class-equation)第 6 题对付$S_4$时用过一个办法。:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}里有一个元素，就有它的全部:term[共轭]{id="math.abstract-algebra.conjugate"}。所以正规子群由整个整个的:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}（conjugacy class）拼成。

先把$A_5$的共轭类求出来。这里有一个坑：[按轮换型分类的定理](lesson:math.abstract-algebra.class-equation#thm-sn-conjugacy)只管$S_n$。在$A_n$里，只能拿:term[偶置换]{id="math.abstract-algebra.even-permutation"}（even permutation）去共轭，挪得到的地方可能变少。

拿$A_3$看，它是$e$和两个 3-:term[轮换]{id="math.abstract-algebra.cycle"}（cycle）。两个 3-轮换在$S_3$里共轭，要靠:term[对换]{id="math.abstract-algebra.transposition"}（transposition）。$A_3$是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}，它们在里面各成一类。什么时候会这样断开？

::anchor{id="thm-alternating-classes"}
**定理**　设整数${n\ge2}$，${x\in A_n}$，$C$是$x$在$S_n$里的共轭类。(1) 有:term[奇置换]{id="math.abstract-algebra.odd-permutation"}（odd permutation）和$x$可交换时，$C$也是$x$在$A_n$里的共轭类。(2) 没有这样的奇置换时，$C$在$A_n$里恰好分成两个共轭类，各占一半。

读法：能找到一个奇置换和$x$交换，这一类就不断开。找不到，就断成一样大的两半。

:::proof
**证明**：$x$在$S_n$里的:term[中心化子]{id="math.abstract-algebra.centralizer"}（centralizer）记作$Z$。其中的偶置换全体记作$Z'$，它就是$x$在$A_n$里的中心化子。

由[共轭类大小的定理](lesson:math.abstract-algebra.class-equation#thm-class-size)，$C$有$n!\div|Z|$个元素。$x$在$A_n$里的类含在$C$里。它有$\frac{n!}2\div|Z'|$个元素。

(1) 设奇置换$\rho$在$Z$里。左乘$\rho$，把$Z$里的偶置换和奇置换一一对调，所以${|Z'|=|Z|\div2}$。两个类一样大，就是同一个。

(2) 这时${Z'=Z}$。所以$x$在$A_n$里的类恰有$|C|\div2$个元素。

$C$里别的元素写成${\sigma x\sigma^{-1}}$。和它可交换的:term[置换]{id="math.abstract-algebra.permutation"}，恰好是$Z$的元素用$\sigma$共轭得到的，奇偶不变，也都是偶置换。所以它的类同样占$C$的一半，$C$正好分成两类。
:::

$A_5$的元素有四种:term[轮换型]{id="math.abstract-algebra.cycle-type"}（cycle type），逐个去找可交换的奇置换。

| 代表 | $S_5$里这一类 | 可交换的奇置换 | $A_5$里的类 |
| --- | --- | --- | --- |
| $e$ | 1 个 | 有，如$(1\ 2)$ | 1 |
| $(1\ 2\ 3)$ | 20 个 | 有，如$(4\ 5)$ | 20 |
| $(1\ 2)(3\ 4)$ | 15 个 | 有，如$(1\ 2)$ | 15 |
| $(1\ 2\ 3\ 4\ 5)$ | 24 个 | 没有 | 12、12 |

末一行要说明。5-轮换在$S_5$里的类有 24 个元素，所以中心化子有${120\div24=5}$个元素。它自己的 5 个幂都在里面，正好占满，而这些幂都是偶置换。

所以$A_5$有五个共轭类，元素个数是 1、12、12、15、20。

::anchor{id="thm-a5-simple"}
**定理**　$A_5$是:term[单群]{id="math.abstract-algebra.simple-group"}。

读法：$A_5$没有办法拆成更小的正规子群和:term[商群]{id="math.abstract-algebra.quotient-group"}，60 个元素只能当一整块。

:::proof
**证明**：设$N$是$A_5$的正规子群，${x\in N}$。对每个${g\in A_5}$，都有${gxg^{-1}\in gNg^{-1}=N}$。所以$x$的整个共轭类都在$N$里。$N$由含$e$的那一类，加上另外四类里的几类拼成。

1 加上 12、12、15、20 里的几个，和只可能是

$$
1,\ 13,\ 16,\ 21,\ 25,\ 28,\ 33,\ 36,\ 40,\ 45,\ 48,\ 60.
$$

由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}，$|N|$还要整除 60。上面这些数里，整除 60 的只有 1 和 60。所以${N=\{e\}}$或${N=A_5}$。
:::

同样的办法用在$A_4$上，就会放过一个。$A_4$的类有 1、3、4、4 个元素，${1+3=4}$整除 12，它正是前面的$V$。

伽罗瓦的断言两半都有了。60 以下没有，60 个元素的$A_5$就是一个。$A_5$不是孤例：${n\ge5}$时，$A_n$都是单群。这是定理，这里不证。

## 几何图像

![从 1 到 60 的六行十列方格表，每格上面是数，下面是理由。1 写着只有 e。素数 2、3、5、7、11、13、17、19、23、29、31、37、41、43、47、53、59 是虚线框，写着素数。4、8、9、16、25、27、32、49 是细实线框，写着中心。12、24、36、48 是强调色粗框，写着去作用。30、56 是强调色粗框，写着数元素。60 是强调色底的粗框，写着拆不开。其余 27 个合数是细实线框，写着哪个素数的西罗子群只能有一个，例如 20 写着 n5 等于 1](up-to-sixty.svg)

60 以下的数，一格一格划过去。除了 1，细框的数看中心或者算一次候选就够了。强调色粗框、没有底色的只有六个，要靠后两样工具。虚线框是素数，那里的:term[群]{id="math.abstract-algebra.group"}都是:term[单群]{id="math.abstract-algebra.simple-group"}。

![上面是一条横条，按比例切成五段，依次是 1 个、12 个、12 个、15 个、20 个，第一段最窄，涂了强调色。下面是两行刻度，单位和横条一样。第一行标着含 e 的几类合起来能有的个数：1、13、16、21、25、28、33、36、40、45、48、60。第二行标着 60 的因数：1、2、3、4、5、6、10、12、15、20、30、60。两行只在 1 和 60 两处对齐，用强调色竖线连起来](class-sums.svg)

$A_5$的五个:term[共轭类]{id="math.abstract-algebra.conjugacy-class"}（conjugacy class），除了$e$，个个都大。拼出来的个数列在第一行，60 的因数列在第二行。两行只在两头对得上，所以中间没有:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup）。

![两个圆并排，每个圆上七个圆点从最上面起顺时针标着 0 到 6。左圆画着强调色实线箭头 1 到 2、2 到 4、4 到 1，和虚线箭头 3 到 6、6 到 5、5 到 3，0 没有箭头，下面写着编号 x 换成 2x，1、2、4 换来换去还是这三个人。右圆画着顶点是 1、2、4 的强调色三角形，和顶点是 2、3、5 的虚线三角形，后者由前者转过一格得到，下面写着编号 x 换成 x 加 1，第 0 天的三个人换成第 1 天的](roster.svg)

例 1 的七个人排在圆上。左边的换法把第 0 天的三个人换来换去，右边的换法把第 0 天换到第 1 天。

## 例题

### 例 1　七个人的排班表

七个人排七天的班，每天三人，要求每两个人恰好同班一次。人编号为 0 到 6，七天也编号为 0 到 6。第$b$天排哪三个人，由$b$分别加 1、加 2、加 4，再除以 7 取余数得到。例如第 0 天排 1、2、4，第 3 天排 4、5、0。

（1）说明这张表合要求。

（2）取$a$为 1、2、4 之一，$b$为 0 到 6 之一。每个编号先乘$a$、再加$b$，换成所得的数除以 7 的余数。说明这样的换法共 21 种，组成一个不交换的:term[群]{id="math.abstract-algebra.group"}，并且整张表换完还是这七组人。

**为什么想到这么做**：${21=3\times7}$，3 整除${7-1}$，[$pq$个元素的群那条定理](lesson:math.abstract-algebra.sylow-applications#thm-order-pq)的 (2) 用不上。要造不交换的群，就让 3 阶的动作去搅动 7 阶的动作。乘 2 做三次是乘 8，除以 7 余 1，正好是 3 阶。

**推导**：（1）1、2、4 两两相减，差除以 7 的余数是

$$
2-1=1,\quad 4-2=2,\quad 4-1=3,\quad 1-4\equiv4,\quad 2-4\equiv5,\quad 1-2\equiv6.
$$

1 到 6 各出现一次。任取两个人，编号之差的余数是 1 到 6 之一。所以两人各是这三个数里的哪一个加上$b$，早就定死了，$b$也跟着定死。他们恰好同班一次。

（2）先做${x\mapsto ax+b}$，再做${x\mapsto a'x+b'}$，合起来是

$$
x\mapsto a'ax+(a'b+b').
$$

1、2、4 中任两个相乘，除以 7 的余数还是 1、2、4 之一，所以仍是这种样子。这些换法有限个，对乘法封闭，组成$S_7$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）。

看 0 和 1 各被送到哪里，就能认出$b$和$a$。所以不同的$(a,b)$给出不同的换法，共${3\times7=21}$种。

先加 1 再乘 2，得${2x+2}$。先乘 2 再加 1，得${2x+1}$。两者不同，群不交换。

第$c$天的三个人，是$c$分别加上 1、2、4。换完是${ac+b}$分别加上 1、2、4 的$a$倍。$a$是 1、2、4 之一，所以这三个倍数除以 7 的余数还是 1、2、4，只是次序可能不同。于是第$c$天的一组，正好换成第${ac+b}$天的一组。

白话：3 整除${7-1}$，就有 3 阶的动作能搅动 7 个点。15 个元素时，3 不整除${5-1}$，搅不动，群就只有:term[循环群]{id="math.abstract-algebra.cyclic-group"}（cyclic group）一种。

一般地，设素数$p$整除${q-1}$，$q$也是素数。模$q$的:term[单位群]{id="math.abstract-algebra.unit-group"}（group of units）有${q-1}$个元素。由:term[柯西定理]{id="math.abstract-algebra.cauchy-theorem"}（Cauchy's theorem），里面有:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）为$p$的元素$[a]$。

照样取${x\mapsto a^ix+b}$，就得到$pq$个元素的不交换的群。所以那条定理里的条件，一点也不能放宽。

保住这张表的换法，其实不止这 21 种。数全了有 168 种，它们也组成一个:term[单群]{id="math.abstract-algebra.simple-group"}（simple group）。168 正是元素个数不是素数的单群里，60 之后的下一个，这里不证。

### 例 2　七盏灯的圆盘

（1）证明 56 个元素的:term[群]{id="math.abstract-algebra.group"}都不是:term[单群]{id="math.abstract-algebra.simple-group"}。

（2）七盏灯装在圆盘上围成一圈，按一下开关，亮的变灭，灭的变亮。圆盘外给七个位置依次编号 0 到 6。一种动作分两步：

- 先选例 1 里的某一天，也可以一天也不选。选了，就把那天没有排班的四个编号上的灯各按一下。
- 再把圆盘转 0 到 6 格。

说明这些动作组成一个 56 个元素的群。它的西罗 7 子群有几个？

**为什么想到这么做**：${56=8\times7}$，$n_7$的候选是 1 和 8，$n_2$的候选是 1 和 7。哪个都不一定是 1。7 只出现一次，可以数元素。

**推导**：（1）${n_7=1}$时，西罗 7 子群正规，它有 7 个元素，$G$不是单群。

${n_7=8}$时，用[数素数阶元素的引理](lesson:math.abstract-algebra.sylow-applications#thm-prime-elements)。阶为 7 的元素有${8\times6=48}$个，只剩${56-48=8}$个元素。

:term[西罗 2 子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow 2-subgroup）有 8 个元素，里面没有阶为 7 的，正好把剩下的位子占满。所以它只有一个，是:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup），$G$还是不是单群。

（2）先核对它们成群。先转再按，等于先按另一天的灯再转，因为整张表转一格还是这张表。所以只要看接连按两天的灯，是不是等于按某一天的灯。

两天相同，按两次就抵消了。两天不同时，例 1 里 1 到 6 每个差恰好出现一次，所以这两天恰有一个公共的人，记作$p$。只在其中一天值班的有${2+2=4}$人，这 4 个位置的灯各被按了一次。别的灯被按了两次或零次，不变。

剩下的三个位置，是$p$和两天都没值班的两个人。$p$一共值三天班，第三天的两个同伴不在前两天里，正是这两个人。所以按下的 4 盏，恰好是第三天该按的。

动作有${8\times7=56}$种，有限个，对接着做封闭，所以成群。

再数阶为 7 的动作。真转了的动作有${8\times6=48}$种。重复做 7 遍，圆盘转回原处，每盏灯把七个位置各走一次。选定的位置有 0 个或 4 个，它的开关就按了偶数次，也还原了。

所以这 48 种的:term[阶]{id="math.abstract-algebra.element-order"}（order of an element）都是 7，没有别的了。由${6n_7=48}$，${n_7=8}$。

白话：${n_7=8}$不是纸上的可能，它真的发生。这时正规的就轮到另一个：只按灯、不转圆盘的 8 种动作。两头总得让一头，56 个元素的群就拆开了。

## 常见误区

- 「$n_p$的候选不止 1，:term[西罗$p$子群]{id="math.abstract-algebra.sylow-subgroup"}（Sylow $p$-subgroup）就不正规。」不对：候选只是没有排除，不是一定取到。12 的$n_3$候选是 1 和 4，$\Z_{12}$的:term[子群]{id="math.abstract-algebra.subgroup"}却个个正规，取的是 1。
- 「不是:term[单群]{id="math.abstract-algebra.simple-group"}（simple group），就能写成两个小群的:term[直积]{id="math.abstract-algebra.direct-product"}（direct product）。」不对：$S_3$有 3 个元素的:term[正规子群]{id="math.abstract-algebra.normal-subgroup"}（normal subgroup），不是单群。它要是直积，因子就是 2 个和 3 个元素的群，都是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group），乘出来也可交换。$S_3$却不可交换。
- 「:term[交错群]{id="math.abstract-algebra.alternating-group"}（alternating group）$A_n$都是单群。」不对：$A_2$只有$e$。$A_4$有 4 个元素的正规子群$V$。
