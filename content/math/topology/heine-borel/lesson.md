---
id: math.topology.heine-borel
title: |
  海涅-博雷尔定理
goal: |
  会证明$\R^n$中的有界闭集是紧致的，并用它判断具体的集合是否紧致。
prerequisites: [math.topology.compactness, math.topology.hausdorff]
minutes: 32
summary: |
  $\R^n$的子集紧致，当且仅当它有界并且是闭集。
status: reviewed
---

## 这一节要回答的问题

平面上的闭圆盘和下面这个闭球（closed ball），都:term[有界]{id="math.topology.bounded-set"}（bounded），都是:term[闭集]{id="math.topology.closed-set"}（closed set）。哪一个:term[紧致]{id="math.topology.compact"}（compact）？这个闭球在有界数列（bounded sequence）组成的空间里，取:term[上确界度量]{id="math.topology.sup-metric"}（sup metric）。它由离全零数列不超过$1$的数列组成，里面的$e_1,e_2,e_3,\dots$两两相距$1$（见[度量空间中的收敛](lesson:math.topology.metric-convergence)例 2）。

## 讲解

### 有界集

数轴上的集合不往两头跑到无穷远，说的是它既有上界（upper bound），又有下界（lower bound）。换成距离说，就是它里面任意两点相距不超过某个数。这样说不用坐标和大小次序，哪个:term[度量空间]{id="math.topology.metric-space"}（metric space）都能用。

::anchor{id="def-bounded-set"}
设$(X,d)$是度量空间，$A\subseteq X$。如果有实数$M$，使任意$x,y\in A$都满足${d(x,y)\le M}$，就说$A$是$X$的:term[有界集]{id="math.topology.bounded-set"}（bounded set），也说$A$有界。

为什么这样定义：在$\R$里，它和「既有上界又有下界」是一回事。$A$不空时，取定其中一点$a$，整个集合就在$[a-M,a+M]$里。反过来，$A\subseteq[c,c']$时，任意两点相距不超过$c'-c$。

边界情况：$\varnothing$有界，没有两点要查。反例：有界不是:term[拓扑性质]{id="math.topology.topological-property"}（topological property）。$\R$与$(-1,1)$:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism，见[连续映射与同胚](lesson:math.topology.continuous-maps)例 1），前者无界，后者有界。

### 闭长方体紧致

二分法把闭区间一半一半地缩小，夹住一个数。平面上把正方形四等分，也能一块一块地缩下去。

::anchor{id="thm-cube-compact"}
**定理**　$\R^n$里的闭长方体（closed box）$Q=[a_1,b_1]\times\dots\times[a_n,b_n]$（$a_i<b_i$）是:term[紧致集]{id="math.topology.compact"}。

:::proof
**证明**：由[紧致性](lesson:math.topology.compactness#thm-compact-subset)，只要证$\R^n$的任何一族:term[开集]{id="math.topology.open-set"}（open set）盖住$Q$时，其中有限个就盖住$Q$。

假如有一族开集盖住$Q$，其中有限个总盖不住。把每条边对半分，$Q$分成$2^n$个小闭长方体，事先给它们排好次序。它们要是各被有限个开集盖住，合起来也只用有限个，所以其中有盖不住的。取排在最前的一个，记作$Q_1$。

$Q_1$照样再分，得到$Q_2$，一直分下去。每个$Q_k$都不能被有限个开集盖住。$Q_k$在第$i$个坐标上的范围是长$\frac{b_i-a_i}{2^k}$的闭区间，这些区间一个套一个，长度趋于零，组成闭区间套（nested intervals）。由[闭区间套定理](lesson:math.analysis.nested-intervals#thm-nested-intervals)（nested interval theorem），有数$p_i$属于每一个这样的区间。

于是$p=(p_1,\dots,p_n)$属于每个$Q_k$。盖住$Q$的开集里有一个含$p$，记作$U$。$U$含有某个:term[开球]{id="math.topology.open-ball"}（open ball）$B(p,\varepsilon)$。

$Q_k$的对角线长是$Q$的对角线长的$\frac1{2^k}$，趋于零。$Q_k$里两点的每个坐标相差不超过那一边的长，所以两点相距不超过对角线长。$p$也在$Q_k$里，所以$Q_k$的点离它都不超过这么远。这个长度小于$\varepsilon$时，$Q_k$整个落进$U$，一个开集就盖住了它，矛盾。
:::

一句话：盖不住的那一块越缩越小，终究被一个开集装下，所以盖不住的情形不会出现。

### 紧致集是闭集

[紧致性](lesson:math.topology.compactness)一节说过，:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space）里:term[紧致集]{id="math.topology.compact"}都是:term[闭集]{id="math.topology.closed-set"}，当时没有证。

::anchor{id="thm-compact-closed"}
**定理**　豪斯多夫空间里，紧致集都是闭集。

:::proof
**证明**：设$K$是豪斯多夫空间$X$的紧致集，$K$空时显然是闭集。取$x\in X\setminus K$。把满足下面这一条的:term[开集]{id="math.topology.open-set"}$U$全部取来：有含$x$的开集与$U$不相交。$K$的每一点都和$x$不同，有一个含它的开集与某个含$x$的开集不相交。

所以这些$U$盖住$K$，其中有限个就盖住，记作$U_1,\dots,U_m$。每个$U_j$都有含$x$的开集$V_j$与它不相交。$V_1,\dots,V_m$的交$V$是含$x$的开集。$V$和每个$U_j$都不相交，也就和$K$不相交。

所以$X\setminus K$是它每一点的:term[邻域]{id="math.topology.neighborhood"}（neighborhood），由[闭包、内部与边界](lesson:math.topology.closure-interior#thm-open-neighborhood)是开集，$K$是闭集。
:::

白话：$K$外面的一点，和$K$的每一点都隔得开。紧致让隔开只要做有限次，有限个含$x$的开集交起来还是开集。:term[度量空间]{id="math.topology.metric-space"}都是豪斯多夫空间（见[豪斯多夫空间](lesson:math.topology.hausdorff#thm-metric-hausdorff)），所以度量空间里紧致集都是闭集。

豪斯多夫这一条少不了。[紧致性](lesson:math.topology.compactness)一节讲过，无限集取:term[余有限拓扑]{id="math.topology.cofinite-topology"}（cofinite topology）时，每个子集都紧致。可这时闭集只有整个空间和有限集，无限的真子集紧致却不闭。

### 海涅-博雷尔定理

::anchor{id="thm-heine-borel"}
**:term[海涅-博雷尔定理]{id="math.topology.heine-borel-theorem"}（Heine–Borel theorem）**　$\R^n$的子集$K$:term[紧致]{id="math.topology.compact"}，当且仅当$K$:term[有界]{id="math.topology.bounded-set"}并且是:term[闭集]{id="math.topology.closed-set"}。

:::proof
**证明**：设$K$有界、是闭集，并且不空（空集显然紧致），取定其中一点$a$。由有界，$K$的点离$a$都不超过某个数，这个数换大也行，可设它是正数$M$。于是$K$的每一点$x$的每个坐标都满足$|x_i-a_i|\le d_2(x,a)\le M$。所以$K$含于闭长方体$Q=[a_1-M,a_1+M]\times\dots\times[a_n-M,a_n+M]$。

$K=K\cap Q$，所以$K$也是$Q$的闭集（[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces#thm-subspace-topology)）。$Q$紧致，由[紧致性](lesson:math.topology.compactness#thm-closed-compact)，$K$是$Q$的紧致集。:term[子空间]{id="math.topology.subspace"}（subspace）的子空间，:term[拓扑]{id="math.topology.topology"}（topology）不变，见[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces#thm-subspace-transitive)。所以$K$也是$\R^n$的紧致集。

反过来，设$K$紧致。$\R^n$是:term[度量空间]{id="math.topology.metric-space"}，由紧致集是闭集的定理，$K$是闭集。

$K$空时显然有界，下面设它不空。以原点为中心的:term[开球]{id="math.topology.open-ball"}$B(0,k)$（$k\in\N^+$）盖住$K$，有限个就盖住。它们一个套一个，$k$最大的那个就包含$K$。所以$K$里任意两点相距不超过$2k$，$K$有界。
:::

白话：在$\R^n$里，装得进一个大盒子、又关得住极限的集合，正是紧致集。多变量微积分里「这里不证」的:term[最值定理]{id="math.vector-calculus.extreme-value-theorem"}（extreme value theorem），到这里证完了。它由[紧致性](lesson:math.topology.compactness#thm-extreme-value)的最值定理加上这条定理得到。

回到开头。有界数列空间里的那个闭球确实有界。里面的点离全零数列都不超过$1$，任意两点相距不超过$2$。它也是闭集，因为闭球都是闭集（见[开集与闭集](lesson:math.topology.open-closed-sets#thm-closed-ball)）。

可它不紧致。以它的每一点为中心、半径$\frac12$的开球盖住它。同一个开球里两点相距不到$1$，装不下两个$e_k$，有限个开球就装不下全部$e_k$。闭长方体的证明每次分成$2^n$块，坐标有无穷多个时，块数就不是有限个了。

## 几何图像

![左图是一个大正方形 Q，四等分后右上一块 Q₁ 涂淡色，Q₁ 再四等分，左下一块 Q₂ 涂得更深，两条细线把 Q₂ 连到右图；下面写着每次对半分，留下排在最前的、有限个开集盖不住的一块。右图是放大的 Q₂，四等分后右上一块 Q₃ 涂淡色，Q₃ 再四等分，左下一块 Q₄ 涂得更深，Q₄ 又画了四等分的线，右上那一小块里有一个圆点 p；以 p 为中心画了一个虚线圆 B(p, ε)，Q₄ 整个在圆里，Q₃ 伸出了圆外；下面写着 Q₄ 整个在 B(p, ε) 里，一个开集就盖住它](cube-halving.svg)

左边是闭长方体:term[紧致]{id="math.topology.compact"}的证明在$\R^2$里的前两步：每次四等分，留下有限个:term[开集]{id="math.topology.open-set"}盖不住的一块。右边把$Q_2$放大，又分了两次，各块缩向同一点$p$。虚线圆是$B(p,\varepsilon)$，$Q_4$已经整个在里面。含$B(p,\varepsilon)$的那一个开集就盖住了$Q_4$。

## 例题

### 例 1　金属板上最热的点

一块金属板的形状是$K=\{(x,y):x^2+xy+y^2\le3\}$（单位：分米），是一块斜放的椭圆形。板上的温度$T(x,y)$随位置连续变化。证明板上有最热的点。

**为什么想到这么做**：最热的点就是$T$在$K$上的最大值点。[紧致性](lesson:math.topology.compactness#thm-extreme-value)一节的最值定理要$K$:term[紧致]{id="math.topology.compact"}。由:term[海涅-博雷尔定理]{id="math.topology.heine-borel-theorem"}，只要查$K$:term[有界]{id="math.topology.bounded-set"}、是:term[闭集]{id="math.topology.closed-set"}。

**推导**：设$p_k=(x_k,y_k)\in K$，$p_k\to(a,b)$。由[按坐标收敛](lesson:math.topology.metric-convergence#thm-coordinatewise)，$x_k\to a$，$y_k\to b$。由极限的四则运算法则（algebraic limit theorem），$x_k^2+x_ky_k+y_k^2\to a^2+ab+b^2$。每一项都不超过$3$，由保不等式性（order limit theorem），$a^2+ab+b^2\le3$。

所以$K$关得住极限，是闭集（[度量空间中的收敛](lesson:math.topology.metric-convergence#thm-closed-sequences)）。

由$x^2+xy+y^2-\frac12(x^2+y^2)=\frac12(x+y)^2\ge0$，$K$里的点都满足$x^2+y^2\le6$。它们离原点不超过$\sqrt6$，任意两点相距不超过$2\sqrt6$，$K$有界。

$K$含原点，不空。由[紧致性](lesson:math.topology.compactness#thm-extreme-value)的最值定理，$T$在$K$上取到最大值。形状再怪，只要装得进一个盒子、连边都算，最热的点就跑不掉。

边缘不能不算。要是夹住边缘的夹具比板热，越靠边越热，最热的点就在边上。只看板的内部，就找不到最热的点。

## 常见误区

- 「:term[有界]{id="math.topology.bounded-set"}的:term[闭集]{id="math.topology.closed-set"}都:term[紧致]{id="math.topology.compact"}。」不对：:term[海涅-博雷尔定理]{id="math.topology.heine-borel-theorem"}只说$\R^n$。开头的闭球有界、是闭集，却不紧致。
- 「$\R^n$里有界的集合都紧致。」不对：$(0,1)$有界，却不是闭集，它不紧致，见[紧致性](lesson:math.topology.compactness)。
