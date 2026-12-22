---
id: math.topology.compactness
title: |
  紧致性
goal: |
  会用开覆盖判断紧致性，并证明紧致集的连续像是紧致的。
prerequisites: [math.topology.continuous-maps, math.topology.bases-subspaces, math.analysis.extreme-value]
minutes: 31
summary: |
  紧致：开覆盖都有有限子覆盖；紧致集的连续像、闭子集都紧致。
status: reviewed
---

## 这一节要回答的问题

闭区间上的连续函数（continuous function）一定有界，也一定取到最大值，$(0,1)$上的却不一定。[有界性定理与最值定理](lesson:math.analysis.extreme-value)第 7 题换了几个别的集合，有的行，有的不行。「行」的集合有什么共同之处？能不能只用:term[开集]{id="math.topology.open-set"}（open set）说出来，不提距离，也不提数列？

## 讲解

### 开覆盖与紧致

$f(x)=\frac1x$在$(0,1)$的每一点附近都有上界（upper bound），比如在$(\frac1n,1)$上不超过$n$；可这样的区间要无穷多个才盖得住$(0,1)$，界也越来越大。要是有限个就盖得住，取其中最大的界就行了。

::anchor{id="def-open-cover"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space），$\{U_i\}_{i\in I}$是$X$的一族:term[开集]{id="math.topology.open-set"}。如果$\bigcup_{i\in I}U_i=X$，就说$\{U_i\}_{i\in I}$是$X$的:term[开覆盖]{id="math.topology.open-cover"}（open cover）；其中有限个$U_{i_1},\dots,U_{i_n}$的并已经是$X$时，说它们组成一个:term[有限子覆盖]{id="math.topology.finite-subcover"}（finite subcover）。

为什么这样定义：「每一点附近都如何」，说的是每一点各有一个含它的开集，合起来正是一个开覆盖；有限子覆盖说其中有限个已经够用。反例：$\R$的开覆盖$\{(n-1,n+1)\}_{n\in\Z}$没有有限子覆盖，整数$n$只在$(n-1,n+1)$里，去掉哪一个都盖不住。

::anchor{id="def-compact"}
如果拓扑空间$X$的每个开覆盖都有有限子覆盖，就说$X$是:term[紧致]{id="math.topology.compact"}的（compact）。$X$的子集$K$作为:term[子空间]{id="math.topology.subspace"}（subspace）是紧致的，就说$K$是$X$的紧致集（compact set）。

为什么要「每个」：$\{X\}$总是挑得出有限个的开覆盖，只要求有一个，等于什么也没说。每一点的开集不论怎样取，都只要管其中有限个，有限个数里就有最大的、最小的，紧致好用就在这里。

::anchor{id="thm-compact-subset"}
**定理**　设$X$是拓扑空间，$K\subseteq X$。$K$紧致，当且仅当$X$的任何一族开集只要并起来包含$K$，其中就有有限个并起来也包含$K$。

:::proof
**证明**：$K$取:term[子空间拓扑]{id="math.topology.subspace-topology"}（subspace topology），开集是$U\cap K$，$U$是$X$的开集（见[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces#def-subspace-topology)）。$X$的开集$U_i$的并包含$K$，就是$K$的开集$U_i\cap K$的并是$K$，所以$K$紧致时挑得出有限个$U_i$。反过来，设$\{W_i\}_{i\in I}$是$K$的开覆盖，所有使$U\cap K$是某个$W_i$的$X$的开集$U$并起来包含$K$，其中有限个就包含$K$，它们对应的有限个$W_i$的并是$K$。
:::

以后都用后一种说法，「盖住$K$」指并起来包含$K$。有限集（finite set）总是紧致的，每一点挑一个含它的开集就够了。$K=\{0\}\cup\{\frac1n:n\in\N^+\}$是$\R$的紧致集：盖住它的开集里取一个含$0$的，它含有某个$(-\varepsilon,\varepsilon)$，$\frac1n<\varepsilon$的点全在里面，剩下有限个点各挑一个。

反例：除了上面的$\R$，$(0,1)$也不紧致：$(\frac1n,1)$（$n\ge2$）盖住它，它们一个套一个，有限个的并只是其中最大的那个，盖不住$(0,1)$。$\{\frac1n:n\in\N^+\}$也不紧致：给每个$\frac1n$配一个不含别的$\frac1m$的开区间，去掉哪一个都盖不住。

紧致的空间不一定「小」：$X$取:term[余有限拓扑]{id="math.topology.cofinite-topology"}（cofinite topology）时，每个子集$A$都紧致。$A$不空时，盖住它的开集里任取一个非空的，它只漏掉有限个点，再给$A$里漏掉的点各挑一个就行。

### 连续像与闭子集

::anchor{id="thm-compact-image"}
**定理**　设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$f:X\to Y$是:term[连续映射]{id="math.topology.continuous-map"}（continuous map），$K$是$X$的:term[紧致集]{id="math.topology.compact"}，则$f(K)$是$Y$的紧致集。

:::proof
**证明**：设$Y$的一族:term[开集]{id="math.topology.open-set"}$\{V_i\}_{i\in I}$盖住$f(K)$。$f$连续，所以每个原像（preimage）$f^{-1}(V_i)$都是$X$的开集。由[像与原像](lesson:math.logic-sets.image-preimage#thm-image-preimage)（那里的$A$、$B$这里写$K$、$V$）、原像保持包含和[并](lesson:math.logic-sets.image-preimage#thm-preimage-operations)，$K\subseteq f^{-1}(f(K))\subseteq f^{-1}\bigl(\bigcup_{i\in I}V_i\bigr)=\bigcup_{i\in I}f^{-1}(V_i)$，这些原像盖住$K$。$K$紧致，有$i_1,\dots,i_n$使$K\subseteq f^{-1}(V_{i_1})\cup\dots\cup f^{-1}(V_{i_n})$；两边取像（image），像保持包含和[并](lesson:math.logic-sets.image-preimage#thm-image-operations)，再由$f(f^{-1}(V))\subseteq V$，得$f(K)\subseteq V_{i_1}\cup\dots\cup V_{i_n}$。
:::

一句话：把盖住$f(K)$的开集拉回$X$里，挑出有限个，再送过去。所以紧致是:term[拓扑性质]{id="math.topology.topological-property"}（topological property）：:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism）$h:X\to Y$和它的逆映射（inverse map）都连续，$X$、$Y$一个紧致，另一个也紧致。

::anchor{id="thm-closed-compact"}
**定理**　设$X$是紧致的拓扑空间，$F$是$X$的:term[闭集]{id="math.topology.closed-set"}（closed set），则$F$是$X$的紧致集。

:::proof
**证明**：设$X$的一族开集$\{U_i\}_{i\in I}$盖住$F$。添上开集$X\setminus F$，就盖住了整个$X$，所以其中有限个已经盖住$X$。这有限个里要是有$X\setminus F$，把它去掉，剩下的有限个$U_i$仍盖住$F$，因为$X\setminus F$里没有$F$的点。
:::

反过来，紧致集不一定是闭集：无限集（infinite set）$X$取:term[余有限拓扑]{id="math.topology.cofinite-topology"}时，每个子集都紧致，闭集却只有$X$和有限集。在:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space，见[豪斯多夫空间](lesson:math.topology.hausdorff)）里，紧致集都是闭集，:term[度量空间]{id="math.topology.metric-space"}（metric space）都是豪斯多夫空间。证明分别见[海涅-博雷尔定理](lesson:math.topology.heine-borel#thm-compact-closed)和[豪斯多夫空间](lesson:math.topology.hausdorff#thm-metric-hausdorff)。

### 最值

::anchor{id="thm-extreme-value"}
**定理**　设:term[拓扑空间]{id="math.topology.topological-space"}$X$非空、:term[紧致]{id="math.topology.compact"}，$\R$取:term[标准拓扑]{id="math.topology.standard-topology"}（standard topology），$f:X\to\R$:term[连续]{id="math.topology.continuous-map"}，则$f$的像集（range）有上界也有下界（lower bound），并且$f$取到最大值和最小值。

:::proof
**证明**：$(-\infty,n)$是$\R$的:term[开集]{id="math.topology.open-set"}（见[开集与闭集](lesson:math.topology.open-closed-sets#thm-open-intervals)），$f^{-1}((-\infty,n))$（$n\in\N^+$）是$X$的开集，一个套一个，由阿基米德性质（Archimedean property）盖住$X$；有限个就盖住，其中最大的$n$就是上界。由确界原理（least-upper-bound property），上确界（supremum）$M=\sup_{x\in X}f(x)$存在。假如$M$取不到，每个$x$都有$f(x)<M$，有$n$使$f(x)<M-\frac1n$，开集${f^{-1}((-\infty,M-\frac1n))}$盖住$X$；取有限个里最大的$n$，处处$f(x)<M-\frac1n$，和$M$是上确界矛盾。$-f$也连续（$t\mapsto-t$连续，复合仍连续，见[连续映射与同胚](lesson:math.topology.continuous-maps#thm-composition)），对它用同样的结论，就得到下界和最小值。
:::

这推广了有界性定理（boundedness theorem）和最值定理（extreme value theorem）：闭区间换成了非空的紧致空间。还差一步：$[a,b]$紧致，$\R^n$里有界（bounded）的:term[闭集]{id="math.topology.closed-set"}都紧致，要用实数的完备性（completeness of the real numbers），见[海涅-博雷尔定理](lesson:math.topology.heine-borel)；有了它，多变量微积分里「这里不证」的:term[最值定理]{id="math.vector-calculus.extreme-value-theorem"}才算证完。

数学分析证最值靠的是致密性定理（Bolzano-Weierstrass theorem）。:term[度量空间]{id="math.topology.metric-space"}里，紧致等价于每个点列（sequence）都有:term[收敛]{id="math.topology.convergent-sequence"}（convergent）的子列（subsequence），见[列紧性](lesson:math.topology.sequential-compactness)（sequential compactness）。

## 几何图像

![上下两条数轴，各画出 1、1/2、1/3 一直挤向 0 的点。上面一条的 0 处也是圆点，一个涂了淡色的虚线长条盖住 0 和 1/5 以后的全部点，剩下的 1、1/2、1/3、1/4 各用一个小虚线条盖住，写着盖住 0 的一个、加上剩下的 4 个就够了；下面一条的 0 处是空心圈，前 6 个点各用一个互不重叠的小虚线条盖住，写着每点各占一个、去掉哪一个都盖不住](two-covers.svg)

上面一条是$K=\{0\}\cup\{\frac1n\}$：含$0$的那个:term[开集]{id="math.topology.open-set"}把挤在$0$旁边的点全收了进去，只剩有限个点各配一个。下面一条是$\{\frac1n\}$，少了$0$，每个$\frac1n$各占一个小区间（图上只画出前 6 个），去掉哪一个都盖不住，没有:term[有限子覆盖]{id="math.topology.finite-subcover"}。

## 例题

### 例 1　有理数的一段不紧致

证明$\Q\cap[0,1]$不是$\R$的:term[紧致集]{id="math.topology.compact"}。

**为什么想到这么做**：它在无理数$\frac{\sqrt2}2$处有洞，[有界性定理与最值定理](lesson:math.analysis.extreme-value)第 7 题就靠这个洞找到过它上面无界的连续函数。直接找一族:term[开集]{id="math.topology.open-set"}也行，越靠近$\frac{\sqrt2}2$的有理数，要越靠后的开集才盖得住。

**推导**：令$c=\frac{\sqrt2}2$，$\sqrt2$[不是有理数](lesson:math.logic-sets.proof-methods#thm-sqrt2)，$c$也就不是。$U_n=\{x\in\R:|x-c|>\frac1n\}$是开区间$(-\infty,c-\frac1n)$、$(c+\frac1n,+\infty)$的并，是开集。每个有理数$x$都有$|x-c|>0$，由阿基米德性质，有$n$使$|x-c|>\frac1n$，所以这些$U_n$盖住$\Q\cap[0,1]$。

$U_n$一个套一个，有限个的并是其中$n$最大的那一个；可$q=\frac{\lfloor nc\rfloor}n$（$\lfloor t\rfloor$是不超过$t$的最大整数）是$[0,1]$里的有理数，$0\le c-q<\frac1n$，不在$U_n$里，所以有限个盖不住。

### 例 2　一串点添不添$0$

证明$K=\{0\}\cup\{\frac1n:n\in\N^+\}$与$\N$（都当作$\R$的:term[子空间]{id="math.topology.subspace"}）不:term[同胚]{id="math.topology.homeomorphism"}，尽管它们之间有双射（bijective）。

**为什么想到这么做**：$\N$的子集都是:term[开集]{id="math.topology.open-set"}，$0\mapsto0$、$n\mapsto\frac1n$（$n\ge1$）是$\N\to K$的:term[连续]{id="math.topology.continuous-map"}双射，逆映射却在$0$处断开。试过几个不行，说明不了没有同胚，要找一条一个有、另一个没有的:term[拓扑性质]{id="math.topology.topological-property"}。

**推导**：$K$:term[紧致]{id="math.topology.compact"}，讲解里证过。$\{n\}=(n-\frac12,n+\frac12)\cap\N$是$\N$的开集，它们盖住$\N$，去掉哪一个，那个$n$就盖不住，$\N$不紧致。紧致是拓扑性质，所以两者不同胚。

## 常见误区

- 「$X$有一个有限的:term[开覆盖]{id="math.topology.open-cover"}，$X$就:term[紧致]{id="math.topology.compact"}。」不对：任何$X$都有$\{X\}$这个有限的开覆盖。紧致要求每个开覆盖都挑得出有限个。
- 「紧致空间的子集都紧致。」不对：:term[闭子集]{id="math.topology.closed-set"}一定紧致，别的子集不一定，$K=\{0\}\cup\{\frac1n\}$紧致，去掉$0$就不紧致了。
- 「:term[连续映射]{id="math.topology.continuous-map"}的像紧致，原来的空间就紧致。」不对：常值映射（constant map）把$\R$送成一个点，像紧致，$\R$却不紧致。定理说的是另一个方向：原来的空间紧致，像就紧致。
