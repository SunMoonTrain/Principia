---
id: math.topology.compactness
title: |
  紧致性
goal: |
  会用开覆盖判断紧致性，并证明紧致集的连续像是紧致的。
prerequisites: [math.topology.continuous-maps, math.topology.bases-subspaces, math.analysis.extreme-value]
minutes: 44
summary: |
  紧致：开覆盖都有有限子覆盖；紧致集的连续像、闭子集都紧致。
status: reviewed
---

## 这一节要回答的问题

数$1,\frac12,\frac13,\dots$组成一个集合。${f(x)=x}$在上面连续，却取不到最小值，因为$0$不在里面。

现在往集合里添一个点$0$。不光这个函数取到了最小值，新集合上随便哪个连续函数（continuous function），都一定有最大值和最小值。

[有界性定理与最值定理](lesson:math.analysis.extreme-value)第 7 题见过这件事。只添了一个点，怎么就管住了所有的连续函数？闭区间也有这个本事，它和这串点有什么共同之处？能不能只用:term[开集]{id="math.topology.open-set"}（open set）说出来，不提距离，也不提数列？

## 讲解

### 开覆盖与紧致

先看$(0,1)$为什么管不住。$\frac1x$在它的每一点附近都有上界（upper bound），比如在$(\frac1n,1)$上它不超过$n$。可这样的区间要无穷多个才盖得住$(0,1)$，界也越来越大。要是有限个就盖得住，取其中最大的界就行了。

::anchor{id="def-open-cover"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space），$\{U_i\}_{i\in I}$是$X$的一族:term[开集]{id="math.topology.open-set"}。如果$\bigcup_{i\in I}U_i=X$，就说$\{U_i\}_{i\in I}$是$X$的:term[开覆盖]{id="math.topology.open-cover"}（open cover）；其中有限个$U_{i_1},\dots,U_{i_n}$的并已经是$X$时，说它们组成一个:term[有限子覆盖]{id="math.topology.finite-subcover"}（finite subcover）。

读法：开覆盖是一族开集，合起来一点不漏。有限子覆盖是从这一族里挑出的有限个，合起来还是一点不漏。

为什么这样定义：「每一点附近都如何」，说的是每一点各有一个含它的开集。这些开集合在一起，正是一个开覆盖。有限子覆盖说的是，其中有限个已经够用。

反例：$\R$的开覆盖$\{(n-1,n+1)\}_{n\in\Z}$没有有限子覆盖。整数$n$只在$(n-1,n+1)$里，去掉哪一个都盖不住。

::anchor{id="def-compact"}
如果拓扑空间$X$的每个开覆盖都有有限子覆盖，就说$X$是:term[紧致]{id="math.topology.compact"}的（compact）。$X$的子集$K$作为:term[子空间]{id="math.topology.subspace"}（subspace）是紧致的，就说$K$是$X$的紧致集（compact set）。

读法：不管拿怎样一族开集来盖，总能从这一族里挑出有限个，照样盖住。

为什么要「每个」：$\{X\}$本身就是一个有限的开覆盖，任何$X$都有。所以只要求有一个开覆盖挑得出有限个，等于什么也没说。

为什么有用：每一点的开集不论怎样取，都只要管其中有限个。有限个数里有最大的，也有最小的，紧致好用就在这里。

::anchor{id="thm-compact-subset"}
**定理**　设$X$是拓扑空间，$K\subseteq X$。$K$紧致，当且仅当$X$的任何一族开集只要并起来包含$K$，其中就有有限个并起来也包含$K$。

读法：判断子集$K$，直接用$X$的开集去盖就行，不必先写出$K$自己的开集。

:::proof
**证明**：$K$取:term[子空间拓扑]{id="math.topology.subspace-topology"}（subspace topology）。它的开集是$U\cap K$，$U$是$X$的开集（见[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces#def-subspace-topology)）。

设$K$紧致，又有$X$的一族开集并起来包含它。拿它们去截$K$，得到$K$的一个开覆盖。截出来的有限个已经盖住$K$，对应的有限个原来的开集，并起来也就包含$K$。

反过来，设后一个条件成立，$\{W_i\}_{i\in I}$是$K$的开覆盖。把$X$中能截出某个$W_i$的开集全部取来，并起来就包含$K$。由条件，其中有限个并起来已经包含$K$。它们各截出一个$W_i$，这有限个$W_i$的并就是$K$。
:::

以后都用后一种说法，「盖住$K$」指并起来包含$K$。

例：有限集（finite set）总是紧致的，每一点挑一个含它的开集就够了。再看添了$0$的那串点：

$$
K=\{0\}\cup\{\tfrac1n:n\in\N^+\} .
$$

它是$\R$的紧致集。盖住它的开集里，取一个含$0$的。它含有某个$(-\varepsilon,\varepsilon)$，比$\varepsilon$小的$\frac1n$就全在里面。剩下的只有有限个点，各挑一个就行。

反例：除了上面的$\R$，下面两个也不紧致。

- $(0,1)$不紧致。$(\frac1n,1)$（${n\ge2}$）盖住它。它们一个套一个，有限个的并只是其中最大的那个，盖不住$(0,1)$。
- ${\{\frac1n:n\in\N^+\}}$不紧致。给每个$\frac1n$配一个不含其余各点的开区间，去掉哪一个都盖不住。

边界情况：紧致的空间不一定「小」。$X$取:term[余有限拓扑]{id="math.topology.cofinite-topology"}（cofinite topology）时，每个子集$A$都紧致。$A$不空时，盖住它的开集里任取一个非空的，它只漏掉有限个点。再给$A$里漏掉的点各挑一个就行。

### 连续像与闭子集

::anchor{id="thm-compact-image"}
**定理**　设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$f:X\to Y$是:term[连续映射]{id="math.topology.continuous-map"}（continuous map），$K$是$X$的:term[紧致集]{id="math.topology.compact"}，则$f(K)$是$Y$的紧致集。

读法：紧致的集合连续地送过去，还是紧致的。

:::proof
**证明**：设$Y$的一族:term[开集]{id="math.topology.open-set"}$\{V_i\}_{i\in I}$盖住$f(K)$。$f$连续，所以每个原像（preimage）$f^{-1}(V_i)$都是$X$的开集。它们盖住$K$：

$$
K\subseteq f^{-1}(f(K))\subseteq f^{-1}\Bigl(\bigcup_{i\in I}V_i\Bigr)=\bigcup_{i\in I}f^{-1}(V_i) .
$$

第一步见[像与原像](lesson:math.logic-sets.image-preimage#thm-image-preimage)，那里的$A$这里是$K$。后两步是因为原像保持包含和[并](lesson:math.logic-sets.image-preimage#thm-preimage-operations)。

$K$紧致，所以有限个原像就盖住它：

$$
K\subseteq f^{-1}(V_{i_1})\cup\dots\cup f^{-1}(V_{i_n}) .
$$

两边取像（image）。像保持包含和[并](lesson:math.logic-sets.image-preimage#thm-image-operations)。每个$V$的原像再送过去，不会超出$V$，即${f(f^{-1}(V))\subseteq V}$（见[像与原像](lesson:math.logic-sets.image-preimage#thm-image-preimage)）。所以

$$
f(K)\subseteq V_{i_1}\cup\dots\cup V_{i_n} .
$$
:::

一句话：把盖住$f(K)$的开集拉回$X$里，挑出有限个，再送过去。

所以紧致是:term[拓扑性质]{id="math.topology.topological-property"}（topological property）。设$h:X\to Y$是:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism），它和它的逆映射（inverse map）都连续。$X$、$Y$互为对方的连续像，一个紧致，另一个也紧致。

::anchor{id="thm-closed-compact"}
**定理**　设$X$是紧致的拓扑空间，$F$是$X$的:term[闭集]{id="math.topology.closed-set"}（closed set），则$F$是$X$的紧致集。

读法：紧致空间里的闭集，自己也紧致。

:::proof
**证明**：设$X$的一族开集$\{U_i\}_{i\in I}$盖住$F$。添上开集$X\setminus F$，就盖住了整个$X$。$X$紧致，所以其中有限个已经盖住$X$。

这有限个里要是有$X\setminus F$，就把它去掉。它不含$F$的点，所以剩下的有限个$U_i$仍盖住$F$。
:::

反过来，紧致集不一定是闭集。无限集（infinite set）取:term[余有限拓扑]{id="math.topology.cofinite-topology"}时，每个子集都紧致，闭集却只有整个空间和有限集。

在:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space）里，紧致集都是闭集，证明见[海涅-博雷尔定理](lesson:math.topology.heine-borel#thm-compact-closed)。:term[度量空间]{id="math.topology.metric-space"}（metric space）都是豪斯多夫空间，见[豪斯多夫空间](lesson:math.topology.hausdorff#thm-metric-hausdorff)。所以度量空间里，紧致集都是闭集。

### 最值

::anchor{id="thm-extreme-value"}
**定理**　设:term[拓扑空间]{id="math.topology.topological-space"}$X$非空、:term[紧致]{id="math.topology.compact"}，$\R$取:term[标准拓扑]{id="math.topology.standard-topology"}（standard topology），$f:X\to\R$:term[连续]{id="math.topology.continuous-map"}，则$f$的像集（range）有上界也有下界（lower bound），并且$f$取到最大值和最小值。

读法：紧致空间上的连续实函数，跑不到无穷远，最大的值和最小的值也都真的取得到。

:::proof
**证明**：先证有上界。$n$取正整数时，$(-\infty,n)$是:term[开集]{id="math.topology.open-set"}（见[开集与闭集](lesson:math.topology.open-closed-sets#thm-open-intervals)），所以它的原像是$X$的开集。这些原像一个套一个，由阿基米德性质（Archimedean property）盖住$X$。$X$紧致，有限个就盖住，其中最大的$n$就是上界。

再证取得到最大值。由确界原理（least-upper-bound property），上确界（supremum）${M=\sup_{x\in X}f(x)}$存在。假如$M$取不到，那么处处有${f(x)<M}$。这时对每个$x$，都有$n$使${f(x)<M-\frac1n}$。

所以下面这些开集盖住$X$：

$$
f^{-1}\bigl((-\infty,M-\tfrac1n)\bigr) ,\qquad n\in\N^+ .
$$

它们也是一个套一个，有限个就盖住$X$。取其中最大的$n$，处处都有${f(x)<M-\frac1n}$。$M-\frac1n$就成了更小的上界，和$M$是上确界矛盾。

下界和最小值由$-f$得到。$t\mapsto-t$连续，复合仍连续（见[连续映射与同胚](lesson:math.topology.continuous-maps#thm-composition)），所以$-f$也连续。它有上界、取到最大值，$f$就有下界、取到最小值。
:::

开头的问题有了答案。添了$0$的那串点紧致，所以上面每个连续的实函数都取到最大值和最小值。不管用什么开集去盖，含$0$的那一个总把其余的点几乎全收走，只漏下有限个。没有$0$，就没有哪一个开集非得这样不可。

这推广了有界性定理（boundedness theorem）和最值定理（extreme value theorem）：闭区间换成了非空的紧致空间。不过还差一步，$[a,b]$紧致还没有证。

更一般地，$\R^n$里有界（bounded）的:term[闭集]{id="math.topology.closed-set"}都紧致，见[海涅-博雷尔定理](lesson:math.topology.heine-borel)。那里的证明要用实数的完备性（completeness of the real numbers）。有了它，多变量微积分里没有证的:term[最值定理]{id="math.vector-calculus.extreme-value-theorem"}才算证完。

数学分析证最值，靠的是致密性定理（Bolzano-Weierstrass theorem）。它和紧致说的是同一类事。:term[度量空间]{id="math.topology.metric-space"}紧致，当且仅当每个点列（sequence）都有子列（subsequence）:term[收敛]{id="math.topology.convergent-sequence"}（convergent）于空间里的一点，见[列紧性](lesson:math.topology.sequential-compactness)（sequential compactness）。

## 几何图像

![上下两条数轴，各画出 1、1/2、1/3 一直挤向 0 的点。上面一条的 0 处也是圆点，一个涂了淡色的虚线长条盖住 0 和 1/5 以后的全部点，剩下的 1、1/2、1/3、1/4 各用一个小虚线条盖住，写着盖住 0 的一个、加上剩下的 4 个就够了；下面一条的 0 处是空心圈，前 6 个点各用一个互不重叠的小虚线条盖住，写着每点各占一个、去掉哪一个都盖不住](two-covers.svg)

上面一条是添了$0$的$K$。含$0$的那个:term[开集]{id="math.topology.open-set"}把挤在$0$旁边的点全收了进去，只剩有限个点，各配一个。

下面一条少了$0$。每个$\frac1n$各占一个小区间，图上只画出前 6 个。去掉哪一个都盖不住，所以没有:term[有限子覆盖]{id="math.topology.finite-subcover"}。

## 例题

### 例 1　有理数的一段不紧致

证明$\Q\cap[0,1]$不是$\R$的:term[紧致集]{id="math.topology.compact"}。

**为什么想到这么做**：它在无理数$\frac{\sqrt2}2$处有洞。[有界性定理与最值定理](lesson:math.analysis.extreme-value)第 7 题就靠这个洞，在它上面找到了无界的连续函数。直接找一族:term[开集]{id="math.topology.open-set"}也行：越靠近这个洞的有理数，要越靠后的开集才盖得住。

**推导**：令${c=\frac{\sqrt2}2}$。$\sqrt2$[不是有理数](lesson:math.logic-sets.proof-methods#thm-sqrt2)，$c$也就不是。对${n\in\N^+}$，令

$$
U_n=\{x\in\R:|x-c|>\tfrac1n\} .
$$

它是$(-\infty,c-\frac1n)$和$(c+\frac1n,+\infty)$的并，是开集。每个有理数$x$都有${|x-c|>0}$。由阿基米德性质，有$n$使${|x-c|>\frac1n}$。所以这些$U_n$盖住$\Q\cap[0,1]$。

$U_n$一个套一个，有限个的并是其中$n$最大的那一个。它漏掉了离$c$不超过$\frac1n$的有理数，例如

$$
q=\frac{\lfloor nc\rfloor}n ,
$$

$\lfloor t\rfloor$是不超过$t$的最大整数。它是$[0,1]$里的有理数，并且${0\le c-q<\frac1n}$，所以不在$U_n$里。有限个盖不住。

这些有理数密密麻麻，又都在长度为$1$的一段里，照样不紧致。有一个洞就够了：点可以一直往洞口挤，开集就要一直往后取。

### 例 2　一串点添不添$0$

把讲解里的$K$和$\N$都当作$\R$的:term[子空间]{id="math.topology.subspace"}。证明它们不:term[同胚]{id="math.topology.homeomorphism"}，尽管两者之间有双射（bijective）。

**为什么想到这么做**：$\N$的子集都是:term[开集]{id="math.topology.open-set"}，所以从$\N$出发的映射都:term[连续]{id="math.topology.continuous-map"}。把$0$留在原处，把${n\ge1}$送到$\frac1n$，就得到一个连续的双射。它的逆映射却在$0$处断开。

试过几个不行，说明不了没有同胚。要找一条:term[拓扑性质]{id="math.topology.topological-property"}，一个有，另一个没有。

**推导**：$K$:term[紧致]{id="math.topology.compact"}，讲解里证过。再看$\N$。每个$\{n\}$都是它的开集，就是$(n-\frac12,n+\frac12)$落在里面的部分。这些开集盖住$\N$，去掉哪一个，那个$n$就盖不住。

所以$\N$不紧致。紧致是拓扑性质，两者不同胚。

两边的点可以一个对一个地配好，差的是挤不挤在一起。$\N$的点互相隔开，每一点都能要求单独用一个开集。$K$的点挤向$0$，盖住$0$的那个开集顺带就收走了一大片。

## 常见误区

- 「$X$有一个有限的:term[开覆盖]{id="math.topology.open-cover"}，$X$就:term[紧致]{id="math.topology.compact"}。」不对，任何$X$都有$\{X\}$这个有限的开覆盖。紧致要求每个开覆盖都挑得出有限个。
- 「紧致空间的子集都紧致。」不对。:term[闭子集]{id="math.topology.closed-set"}一定紧致，别的子集不一定。讲解里的$K$紧致，去掉$0$就不紧致了。
- 「:term[连续映射]{id="math.topology.continuous-map"}的像紧致，原来的空间就紧致。」不对。常值映射（constant map）把$\R$送成一个点，像紧致，$\R$却不紧致。定理说的是另一个方向：原来的空间紧致，像就紧致。
