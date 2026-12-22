---
id: math.topology.path-connectedness
title: |
  道路连通
goal: |
  会判断空间是否道路连通，并用拓扑学家的正弦曲线区分连通与道路连通。
prerequisites: [math.topology.connectedness, math.topology.closure-interior]
minutes: 47
summary: |
  任意两点都能用道路相连叫道路连通；它推出连通，反之不然。
status: reviewed
---

## 这一节要回答的问题

把曲线$y=\sin\frac1x$（$0<x\le1$）再添上纵轴上长为$2$、以原点为中点的一段，当作平面的子集。它是:term[连通]{id="math.topology.connected"}的（connected），分不成两块。可从原点出发，沿着它走，怎样也走不到$(1,\sin1)$。「连成一片」和「走得过去」为什么不是一回事？

## 讲解

### 道路

从一处走到另一处，每个时刻记下所在的位置，就得到一个从时间到空间的映射。不能瞬移，这个映射就该连续。

::anchor{id="def-path"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space）。:term[连续映射]{id="math.topology.continuous-map"}（continuous map）$\gamma:[0,1]\to X$叫作$X$里的:term[道路]{id="math.topology.path"}（path），也说它是从起点$\gamma(0)$到终点$\gamma(1)$的道路。

为什么这样定义：$s\in[0,1]$是时间，从出发到走完。走多久不要紧，时间$[0,a]$总能按比例压成$[0,1]$。道路是映射，不是画出的线。同一条线可以来回走，也可以中途停一会儿，这些都是不同的道路。

边界情况：停在原地的${c_x(s)=x}$也是道路，从$x$到$x$。

::anchor{id="def-path-connected"}
拓扑空间$X$的任意两点$x$、$y$之间都有从$x$到$y$的道路时，说$X$是:term[道路连通]{id="math.topology.path-connected"}的（path-connected）。$X$的子集作为:term[子空间]{id="math.topology.subspace"}（subspace）道路连通时，叫作道路连通集。

为什么这样定义：:term[连通]{id="math.topology.connected"}说的是「分不开」，道路连通说的是「走得到」。边界情况：$\varnothing$和只有一点的空间都道路连通。

例：$\R^n$里，线段${s\mapsto(1-s)p+sq}$连续（见[连通性](lesson:math.topology.connectedness)第 6 题（3）的提示）。它是从一点到另一点的道路，所以$\R^n$道路连通。反例：$\R\setminus\{0\}$不道路连通，见下面道路连通推出连通的定理。

### 粘接引理与道路的乘积

先走一条:term[道路]{id="math.topology.path"}，再接着走另一条，接起来还是道路吗？拼出的映射在每一段上连续，要问的是整个连续不连续。

::anchor{id="thm-pasting-lemma"}
**定理（:term[粘接引理]{id="math.topology.pasting-lemma"}，pasting lemma）**　设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$A$、$B$是$X$的:term[闭集]{id="math.topology.closed-set"}（closed set），$A\cup B=X$，$f:X\to Y$。如果$f$在$A$上的限制（restriction）和在$B$上的限制都:term[连续]{id="math.topology.continuous-map"}（$A$、$B$取:term[子空间拓扑]{id="math.topology.subspace-topology"}，subspace topology），那么$f$连续。

:::proof
**证明**：设$F$是$Y$的闭集，记$P=f^{-1}(F)\cap A$。它是$F$在$A$上那个限制下的原像（preimage），由[闭集的原像](lesson:math.topology.continuous-maps#thm-closed-preimage)，是:term[子空间]{id="math.topology.subspace"}$A$的闭集。由[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces#thm-subspace-topology)，它是$X$的某个闭集与闭集$A$的交，所以也是$X$的闭集。

同理$f^{-1}(F)\cap B$也是。两者的并$f^{-1}(F)$是闭集，所以$f$连续。
:::

反例：闭集的条件少不了。令

$$
f(t)=\begin{cases}0,&0\le t<1,\\1,&1\le t\le2.\end{cases}
$$

$f$在两段上的限制都是常值映射（constant map），都连续，$f$却在$1$处断开。毛病出在$[0,1)$不是$[0,2]$的闭集。读法：空间是两块闭集的并时，在每一块上连续，合起来就连续。

闭集换成有限块也行。以后把一条道路切成几段、一段段处理再接起来，用的就是下面这条。

::anchor{id="thm-pasting-finite"}
**定理**　设$X$、$Y$是拓扑空间，$A_1,\dots,A_m$是$X$的闭集，并起来是$X$。如果映射${f:X\to Y}$在每个$A_i$上的限制都连续，那么$f$连续。

:::proof
**证明**：对$m$归纳。$m=1$时$A_1=X$，限制就是$f$自己。设$m\ge2$，记${B=A_1\cup\cdots\cup A_{m-1}}$，它是有限个闭集的并，是闭集。

前面这几块都含于$B$，所以也是子空间$B$的闭集（见[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces#thm-subspace-topology)）。在它们上面，$f$在$B$上的限制再限制一次，就是$f$原来的限制，连续（[子空间的子空间](lesson:math.topology.bases-subspaces#thm-subspace-transitive)）。

由归纳假设，$f$在$B$上的限制连续。$B$和$A_m$都是闭集，并起来是整个空间，由粘接引理，$f$连续。
:::

无穷多块就不行：$\R$的每个单点集都是闭集，并起来是$\R$。任何函数在单点集上的限制都连续，可不是任何函数都连续。

::anchor{id="def-path-product"}
设$\gamma$、$\delta$是$X$里的道路，$\gamma(1)=\delta(0)$。在$s\le\frac12$时取$\gamma(2s)$、在$s\ge\frac12$时取$\delta(2s-1)$，得到的映射$[0,1]\to X$记作$\gamma\cdot\delta$，叫作$\gamma$与$\delta$的:term[乘积]{id="math.topology.path-product"}（product of paths）；${\bar\gamma(s)=\gamma(1-s)}$叫作$\gamma$的:term[逆道路]{id="math.topology.reverse-path"}（reverse path）。

为什么这样定义：前一半时间以加倍的速度走完$\gamma$，后一半走完$\delta$。首尾相接，$s=\frac12$处两个式子才给出同一点。两半各是连续映射的复合（见[连续映射与同胚](lesson:math.topology.continuous-maps#thm-composition)），定义在闭集$[0,\frac12]$、$[\frac12,1]$上。由粘接引理，乘积是道路。

$\bar\gamma$是原路倒着走。它头上的短横和:term[闭包]{id="math.topology.closure"}（closure）$\overline A$的长横不是一回事。

::anchor{id="thm-path-equivalence"}
**定理**　设$X$是拓扑空间。$X$里有从$x$到$y$的道路时，说$x$能连到$y$。(1) 每一点都能连到自己；(2) $x$能连到$y$，$y$就能连到$x$；(3) $x$能连到$y$、$y$能连到$z$，$x$就能连到$z$。

:::proof
**证明**：(1) 取停在原地的$c_x$。(2) 逆道路$\bar\gamma$是$s\mapsto1-s$与$\gamma$的复合，连续，它的起点、终点和原来的对调。(3) 首尾相接的两条道路，乘积从前一条的起点走到后一条的终点。
:::

这三条说，「能用道路连起来」是一个:term[等价关系]{id="math.logic-sets.equivalence-relation"}（equivalence relation）。所以要证:term[道路连通]{id="math.topology.path-connected"}，只要每一点都能连到同一个点$x_0$。任意两点各自连到$x_0$，由 (2)、(3) 就连起来了。

### 道路连通推出连通

::anchor{id="thm-path-connected-connected"}
**定理**　:term[道路连通]{id="math.topology.path-connected"}的:term[拓扑空间]{id="math.topology.topological-space"}是:term[连通]{id="math.topology.connected"}的。

:::proof
**证明**：设$X$道路连通，假如它有:term[分离]{id="math.topology.separation"}（separation）$U$、$V$。取$a\in U$、$b\in V$，用:term[道路]{id="math.topology.path"}$\gamma$把它们连起来。$[0,1]$连通（[区间连通](lesson:math.topology.connectedness#thm-interval-connected)），所以$\gamma([0,1])$是连通集（[连续像](lesson:math.topology.connectedness#thm-connected-image)）。由[连通集落在分离的一边](lesson:math.topology.connectedness#thm-connected-one-side)，它不能既含$a$又含$b$，矛盾。
:::

在$\R^n$的:term[开集]{id="math.topology.open-set"}（open set）里，两者是一回事。连通的开集里任意两点能用折线连起来，这在[连通性](lesson:math.topology.connectedness)第 6 题（2）证过。折线就是几段线段接成的道路，所以$\R^n$里连通的开集都道路连通。

一般的空间里，反过来不成立。下面造一个连通、却不道路连通的例子。

### 闭包与连通

往:term[连通]{id="math.topology.connected"}集上添点，添的点都紧挨着它时，不会添出单独的一块。

::anchor{id="thm-closure-connected"}
**定理**　设$A$是:term[拓扑空间]{id="math.topology.topological-space"}$X$的连通集，${A\subseteq B\subseteq\overline A}$，则$B$也是$X$的连通集。

:::proof
**证明**：假如$B$有:term[分离]{id="math.topology.separation"}$U$、$V$。$A$也是:term[子空间]{id="math.topology.subspace"}$B$的连通集（[子空间的子空间](lesson:math.topology.bases-subspaces#thm-subspace-transitive)），由[连通集落在分离的一边](lesson:math.topology.connectedness#thm-connected-one-side)，不妨设$A\subseteq U$。取$b\in V$。由:term[子空间拓扑]{id="math.topology.subspace-topology"}的定义，有$X$的:term[开集]{id="math.topology.open-set"}$W$使$V=W\cap B$。

$W$是$b$的:term[邻域]{id="math.topology.neighborhood"}（neighborhood）。$b\in\overline A$，它的邻域$W$就与$A$相交（见[闭包、内部与边界](lesson:math.topology.closure-interior#thm-closure-neighborhood)）。可${W\cap A\subseteq W\cap B=V}$，这些点又在$U$里，和分离的两块不相交矛盾。
:::

读法：添进去的每一点，每个邻域都碰得到$A$，没法自成一块。

### 拓扑学家的正弦曲线

::anchor{id="def-sine-curve"}
记${G=\{(x,\sin\frac1x):0<x\le1\}}$，${I=\{(0,y):-1\le y\le1\}}$。$\R^2$的:term[子空间]{id="math.topology.subspace"}$S=G\cup I$叫作拓扑学家的正弦曲线（topologist's sine curve），就是开头的那个图形。

它是说明:term[连通]{id="math.topology.connected"}和:term[道路连通]{id="math.topology.path-connected"}不同的常用反例。越靠近$y$轴，$G$摆得越快，在$x=0$附近摆了无穷多次。

::anchor{id="thm-sine-curve"}
**定理**　$S$是连通的；$S$里没有从$I$的点到$G$的点的:term[道路]{id="math.topology.path"}，所以$S$不道路连通。

:::proof
**证明**：先证连通。和[连通性](lesson:math.topology.connectedness)第 1 题选项 C 一样，${x\mapsto(x,\sin\frac1x)}$在$(0,1]$上:term[连续]{id="math.topology.continuous-map"}，$G$是区间的连续像，连通。

任取$(0,y)\in I$，取$\theta\in[-\frac\pi2,\frac\pi2]$使$\sin\theta=y$。$k$是正整数时${\theta+2k\pi\ge\frac{3\pi}2>1}$。所以点$\bigl(\frac1{\theta+2k\pi},y\bigr)$在$G$上。$k$越大，这些点离$(0,y)$越近，要多近有多近。

:term[度量空间]{id="math.topology.metric-space"}（metric space）里只看:term[开球]{id="math.topology.open-ball"}（open ball）就够（见[闭包、内部与边界](lesson:math.topology.closure-interior#thm-closure-neighborhood)），所以它在$\overline G$里。于是${G\subseteq S\subseteq\overline G}$，由[往连通集上添闭包里的点](lesson:math.topology.path-connectedness#thm-closure-connected)的定理，$S$连通。

再证没有从$I$的点到$G$的点的道路。假如$S$里有这样的道路$\gamma$，记${\gamma(s)=(u(s),v(s))}$。坐标之差不超过两点的距离，所以$u$、$v$都连续。记${T=u^{-1}(\{0\})}$，它是$[0,1]$里含$0$的:term[闭集]{id="math.topology.closed-set"}。

记$T$的上确界（supremum）为$s_0$。它的每个:term[邻域]{id="math.topology.neighborhood"}都碰到$T$，$T$又是闭集，所以${s_0\in\overline T=T}$。$\gamma(1)\in G$，所以$s_0<1$。

此后$u(s)\ne0$。$S$里横坐标不为$0$的点都在$G$上，横坐标是正的。所以此后$\gamma$一直走在$G$上，$u(s)>0$。

由$v$在$s_0$处的连续性，有$s_1\in(s_0,1]$，使

$$
|v(s)-v(s_0)|<\tfrac12,\qquad s_0\le s\le s_1.
$$

取正整数$k$使$\frac1{\frac\pi2+2k\pi}<u(s_1)$。$u$在这一小段上从$0$连续地变到$u(s_1)$。由介值定理（intermediate value theorem，见[连通性](lesson:math.topology.connectedness#thm-intermediate-value)），它取得到这个数，也取得到更小的$\frac1{\frac{3\pi}2+2k\pi}$。

在这两个时刻，$v=\sin\frac1u$分别等于$1$、$-1$。两者不能都离$v(s_0)$不到$\frac12$，矛盾。
:::

读法：道路要走到$y$轴上，纵坐标就得在一瞬间来回跳无数次，这做不到。连通只要求分不开，道路连通要求真走得过去。

## 几何图像

![坐标系里画着 y 等于 sin(1/x) 在 0 到 1 之间的图像，是一条细线，越往左摆得越快，贴着 y 轴的一窄条摆得太密，用许多竖直的细线填满。y 轴上从 −1 到 1 的一段用强调色加粗，标着 I，右边细线下方标着 G。一条半透明的粗线从右上方的圆点 (1, sin 1) 出发，罩着细线往左走了一段，末端画着箭头。底下写着：粗线是从 (1, sin 1) 沿 G 往左走的道路，走不到 y 轴上](sine-curve.svg)

细线是$G$，越往左摆得越快。贴着$y$轴的一窄条摆得太密，画不清，用竖直的细线填满。强调色的竖线是$I$，两者合起来是:term[连通]{id="math.topology.connected"}的。

粗线是从$(1,\sin1)$出发、沿$G$往左走的:term[道路]{id="math.topology.path"}。它能走到离$I$任意近的地方，却走不到$I$上。

## 例题

### 例 1　去掉有理点的平面

记$\Q^2$为两个坐标都是有理数的点组成的集合。证明$\R^2\setminus\Q^2$:term[道路连通]{id="math.topology.path-connected"}。

**为什么想到这么做**：去掉的点每个开圆盘里都有，道理和[闭包、内部与边界](lesson:math.topology.closure-interior)例 1 一样。弯来弯去的路未必躲得开它们。可横坐标是无理数的竖线上，一个$\Q^2$的点也没有，纵坐标是无理数的横线也一样。沿这样的线走，就一个也碰不到。

**推导**：由[讲解里连到的三条性质](lesson:math.topology.path-connectedness#thm-path-equivalence)，只要每一点$p=(a,b)$都能连到$q=(\sqrt2,\sqrt2)$。$a$是无理数时，先沿竖线、再沿横线走：

$$
(a,b)\to(a,\sqrt2)\to(\sqrt2,\sqrt2).
$$

竖线上的点横坐标都是$a$，横线上的点纵坐标都是$\sqrt2$，都不在$\Q^2$里。两段线段的:term[乘积]{id="math.topology.path-product"}就是要找的:term[道路]{id="math.topology.path"}。$b$是无理数时，先横着走到$(\sqrt2,b)$，再竖着走到$q$。去掉的点虽然处处都有，剩下的照样四通八达。

降到一维就不一样了。两个无理数之间总有有理数$c$，$(-\infty,c)$和$(c,+\infty)$把全体无理数分成两块。所以$\R\setminus\Q$不:term[连通]{id="math.topology.connected"}，更不道路连通。

### 例 2　球面上的航线

把地球表面看成单位球面${S^2=\{x\in\R^3:|x|=1\}}$，当作$\R^3$的:term[子空间]{id="math.topology.subspace"}。证明$S^2$:term[道路连通]{id="math.topology.path-connected"}，并说说找到的:term[道路]{id="math.topology.path"}是什么样的航线。

**为什么想到这么做**：两地之间的线段穿过地球内部，飞机不能这样飞。把线段上每一点沿着从球心出发的方向推到球面上，就回到了地面。只有线段经过球心时推不动，那正是两地在球的两头的时候。

**推导**：设$p,q\in S^2$，$q\ne-p$。令

$$
\gamma(s)=\frac{(1-s)p+sq}{|(1-s)p+sq|},\qquad 0\le s\le1.
$$

分母不会是$0$：要是${(1-s)p=-sq}$，两边取长度得${1-s=s}$。这时$s=\frac12$，$p=-q$，和假设不符。

$\gamma$的每个坐标都是连续函数的商，分母不为$0$，所以连续。$\R^3$里两点的距离不超过各坐标之差的绝对值之和，所以$\gamma$:term[连续]{id="math.topology.continuous-map"}。它的值都在$S^2$上，是从$p$到$q$的道路。

$q=-p$时，另取一点$r\in S^2$，$r\ne\pm p$。照上面的式子，$p$、$q$都能连到$r$。由讲解里连到的三条性质，$p$连到$q$。所以$S^2$道路连通。

$\gamma$的每一点都在$p$、$q$和球心所在的平面上，所以它走的是大圆上较短的那段弧。这就是大圆航线，球面上两地之间最短的路（这里不证）。长途飞行大致沿它走。

两地正好相对（如南北两极）时，过它们的大圆有无穷多条，弦又穿过球心。所以得先挑一个中间点。

## 常见误区

- 「:term[连通]{id="math.topology.connected"}就是:term[道路连通]{id="math.topology.path-connected"}。」不对：拓扑学家的正弦曲线连通，却不道路连通。反过来才对：道路连通一定连通。
- 「:term[道路]{id="math.topology.path"}画出来是一条不自交的线。」不对：道路可以停下、可以折回，停在原地的$c_x$画出来只是一点。甚至有画满整个正方形的道路（佩亚诺曲线，Peano curve），这里不证。
