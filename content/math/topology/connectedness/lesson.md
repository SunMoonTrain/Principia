---
id: math.topology.connectedness
title: |
  连通性
goal: |
  会证明区间是连通的、连通集的连续像是连通的，并由此推出介值定理。
prerequisites: [math.topology.continuous-maps, math.topology.bases-subspaces, math.analysis.intermediate-value]
minutes: 28
summary: |
  连通：不能分成两个不相交的非空开集；区间连通，连续像仍连通。
status: reviewed
---

## 这一节要回答的问题

[介值定理](lesson:math.analysis.intermediate-value)（intermediate value theorem）换到有理数上就不成立：函数可以趁着$\sqrt2$处没有点，从$-1$跳到$1$。实数轴「连成一片」，有理数「断开了」，这话能不能只用:term[开集]{id="math.topology.open-set"}（open set）说清楚？介值定理靠的是不是就是这个「连成一片」？

## 讲解

### 连通

$[0,1]\cup(2,3)$当作$\R$的:term[子空间]{id="math.topology.subspace"}（subspace）时，$[0,1]$和$(2,3)$都是它的:term[开集]{id="math.topology.open-set"}（见[开集与闭集](lesson:math.topology.open-closed-sets)例 2）。这样的两块，就是「断开」。

::anchor{id="def-separation"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space）。如果$X$的两个不相交（disjoint）的非空开集$U$、$V$满足$U\cup V=X$，就说$U$、$V$是$X$的一个:term[分离]{id="math.topology.separation"}（separation）。

::anchor{id="def-connected"}
拓扑空间$X$没有分离，也就是不能写成两个不相交的非空开集的并时，叫作:term[连通]{id="math.topology.connected"}的（connected）。$X$的子集作为子空间连通时，叫作$X$的连通集（connected set）。

为什么这样定义：两块都是开集，每一点的周围都还在自己那一块里，才算真断开。只说「分成两块」不行：$[0,1]=[0,\frac12)\cup[\frac12,1]$也是两块，可$\frac12$的左边紧挨着另一块的点，$[\frac12,1]$不是$[0,1]$的开集。

反例：$\R\setminus\{0\}$不连通，$(-\infty,0)$、$(0,+\infty)$就是一个分离。边界情况：$\varnothing$和只有一点的空间连通，没有两个不相交的非空子集；取:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology）的空间也连通。至少有两点、取:term[离散拓扑]{id="math.topology.discrete-topology"}（discrete topology）的空间不连通，$\{x\}$和$X\setminus\{x\}$就是分离。

::anchor{id="thm-clopen"}
**定理**　拓扑空间$X$连通，当且仅当$X$中既是开集又是:term[闭集]{id="math.topology.closed-set"}（closed set）的只有$\varnothing$和$X$。

:::proof
**证明**：$U$、$V$是$X$的分离，就是$U$、$V$都是非空开集，并且$V=X\setminus U$；也就是$U$既是开集又是闭集，$U\ne\varnothing$，$U\ne X$。所以$X$有分离，当且仅当有$\varnothing$、$X$以外的既开又闭的集合。
:::

::anchor{id="thm-connected-one-side"}
**定理**　设$U$、$V$是拓扑空间$X$的一个分离，$A$是$X$的连通集，则$A\subseteq U$或$A\subseteq V$。

:::proof
**证明**：$A\cap U$、$A\cap V$是子空间$A$的开集，不相交，并起来是$A$。$A$连通，它们不能都不空；有一个是$\varnothing$，$A$就含于另一个。
:::

$\Q$也不连通：$\{x\in\Q:x<\sqrt2\}$、$\{x\in\Q:x>\sqrt2\}$是$\R$的开集$(-\infty,\sqrt2)$、$(\sqrt2,+\infty)$落在$\Q$里的部分，不相交，都不空，并起来是$\Q$。[介值定理](lesson:math.analysis.intermediate-value)第 7 题的函数，就是在这两块落在$[0,2]$里的部分上分别取$-1$、$1$。连不连通只看子空间自己，不管它放在哪个更大的空间里（见[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces#thm-subspace-transitive)）。

### 区间连通

::anchor{id="thm-interval-connected"}
**定理**　$\R$的区间（其中任意两个数之间的数都在里面的子集）都是:term[连通]{id="math.topology.connected"}的。

:::proof
**证明**：设区间$I$有:term[分离]{id="math.topology.separation"}$U$、$V$。取$a\in U$，$b\in V$，不妨设$a<b$（否则把$U$、$V$对调），则$[a,b]\subseteq I$。令$S=U\cap[a,b]$，它含$a$，以$b$为上界（upper bound），由确界原理（least-upper-bound property）有上确界（supremum）$s$。$a\le s\le b$，所以$s\in I$，$s$属于$U$或$V$。

若$s\in U$：$U$是$I$的:term[开集]{id="math.topology.open-set"}，所以有$\varepsilon>0$，使$I$中离$s$不到$\varepsilon$的点都在$U$里。又$b\in V$，所以$s\ne b$；取$t=\min\{s+\frac\varepsilon2,b\}$，则$t\in[a,b]$，$t>s$，$t\in U$，即$t\in S$，和$s$是上界矛盾。

若$s\in V$：同样有$\varepsilon>0$，使$I$中离$s$不到$\varepsilon$的点都在$V$里，不在$S$里。$S$的元素都不超过$s$，所以都不超过$s-\varepsilon$，和$s$是最小的上界矛盾。
:::

「没有洞」就用在取上确界这一步，在$\Q$里正是它走不通。[介值定理](lesson:math.analysis.intermediate-value)第 7 题说「在拓扑里，这叫区间是连通的」，到这里才算证了。

::anchor{id="thm-connected-subsets"}
**定理**　$\R$的子集是连通集，当且仅当它是区间（$\varnothing$和只有一个数的集合也算区间）。

:::proof
**证明**：区间连通，上面证过。设$A\subseteq\R$不是区间，则有$a,b\in A$和$c\notin A$，$a<c<b$。$A\cap(-\infty,c)$和$A\cap(c,+\infty)$是$A$的开集，不相交，分别含$a$、$b$，并起来是$A$，所以$A$不连通。
:::

微积分里「定义域要是一个区间」（如[原函数与不定积分](lesson:math.calculus.antiderivatives)），要的就是连通：断成两段，原函数的常数就能两段各取各的。

### 连续像与介值定理

::anchor{id="thm-connected-image"}
**定理**　设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$f:X\to Y$是:term[连续映射]{id="math.topology.continuous-map"}（continuous map），$X$:term[连通]{id="math.topology.connected"}，则$f(X)$是$Y$的连通集。

:::proof
**证明**：假如:term[子空间]{id="math.topology.subspace"}$f(X)$有:term[分离]{id="math.topology.separation"}，两块写成$f(X)\cap W_1$、$f(X)\cap W_2$，$W_1$、$W_2$是$Y$的:term[开集]{id="math.topology.open-set"}。它们的原像（preimage）$f^{-1}(W_1)$、$f^{-1}(W_2)$是$X$的开集；每个$f(x)$都在其中一块里，所以两个原像并起来是$X$。两块都不空，原像也都不空；$x$同属两个原像的话，$f(x)$就同属两块。所以两个原像是$X$的分离，和$X$连通矛盾。
:::

::anchor{id="thm-intermediate-value"}
**定理（介值定理，intermediate value theorem）**　设$X$是连通的拓扑空间，$f:X\to\R$连续，$p,q\in X$，$f(p)<c<f(q)$，则有$\xi\in X$使$f(\xi)=c$。

:::proof
**证明**：由上一个定理，$f(X)$是$\R$的连通集，所以是区间；$f(p)$、$f(q)$在$f(X)$里，它们之间的$c$也在里面。
:::

取$X=[a,b]$就是[介值定理](lesson:math.analysis.intermediate-value#thm-intermediate-value)（$c$不等于两端的值，$\xi$不是端点）。那里用闭区间套（nested intervals）找$\xi$，用到的「没有洞」现在归到一句话：区间连通。

由连续像的定理，连通是:term[拓扑性质]{id="math.topology.topological-property"}（topological property）：两个空间:term[同胚]{id="math.topology.homeomorphism"}（homeomorphic）时，一个连通，另一个也连通。$\R^n$的开集连通，当且仅当其中任意两点能用落在里面的折线连起来（证明见第 6 题），所以复分析的:term[区域]{id="math.complex-analysis.domain"}（domain）正是连通的开集。[方向导数与梯度](lesson:math.vector-calculus.gradient)第 6 题问的「区域分成两块互不相连的部分」，就是不连通的情形。

边界情况：连通不是:term[单连通]{id="math.topology.simply-connected"}（simply connected）。圆环$\{(x,y):1<x^2+y^2<4\}$连通（任意两点能用折线连起来），却不是:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}（simply connected region）。「任意两点之间有一条连续的路」是更强的要求，见[道路连通](lesson:math.topology.path-connectedness)（path connectedness）。

## 几何图像

![上图是从 a 到 b 的一条线段，从 a 到 s 的一段用强调色画粗、上方标着 U，从 s 到 b 的一段上方标着 V，s 周围用虚线圈出一小段，写着离 s 不到 ε；下图三幅，左边是从 0 到 1 的一段，两端都是空心圈，写着含 0 不含 1 的区间去掉 0 以后还连着，中间是从 0 到 1 的一段，两端和中间一点 c 都是空心圈，c 左边的一段是强调色，写着开区间去掉 c 断成两段，右边是一个圆，最右边的一点是空心圈，写着圆周去掉一点还连着](cut-point.svg)

上图是「区间:term[连通]{id="math.topology.connected"}」的证明：$U$在$[a,b]$里的部分最远到$s$，$s$的左边紧挨着$U$的点，右边全是$V$的点，$s$归哪一边，虚线圈出的那一小段都得整个在那一边，都不行。下图左边两幅是例 1，$[0,1)$去掉$0$还连着，$(0,1)$去掉中间一点$c$就断成两段；右边是例 2 的圆周，去掉一点还连着。

## 例题

### 例 1　开区间与半开区间

证明$(0,1)$与$[0,1)$不:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：两者都:term[连通]{id="math.topology.connected"}，分不出。$[0,1)$去掉端点$0$还是一整段，$(0,1)$去掉哪一点都会断；同胚的两个空间，去掉一对对应的点，剩下的还同胚。

**推导**：先看一般情形：设$h:X\to Y$是同胚，$A\subseteq X$，则$h$在$A$上的限制（restriction）是双射（bijective）$A\to h(A)$；$Y$的:term[开集]{id="math.topology.open-set"}$W$落在$h(A)$里的部分$W\cap h(A)$，原像是$h^{-1}(W)\cap A$，是:term[子空间]{id="math.topology.subspace"}$A$的开集。所以限制:term[连续]{id="math.topology.continuous-map"}，逆映射（inverse map）在$h(A)$上的限制同理，$A$与$h(A)$同胚。

假如$h:[0,1)\to(0,1)$是同胚，记$c=h(0)$。取$A=(0,1)$，则$h(A)=(0,1)\setminus\{c\}$，所以$(0,1)$与$(0,1)\setminus\{c\}$同胚。可前者连通，后者被$(0,c)$、$(c,1)$分开，不连通，矛盾。

### 例 2　圆周

证明圆周$S^1=\{(x,y)\in\R^2:x^2+y^2=1\}$:term[连通]{id="math.topology.connected"}，它与$[0,1]$不:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：圆周是线段绕出来的，连通就用:term[连续]{id="math.topology.continuous-map"}像；不同胚仿照例 1：$[0,1]$去掉中间一点就断，圆周去掉哪一点都还连着。

**推导**：$f(t)=(\cos2\pi t,\sin2\pi t)$是$[0,1]$到$S^1$的连续满射（surjective）：$f(s)$与$f(t)$的距离是弦长，不超过弧长$2\pi|s-t|$（见[连续映射与同胚](lesson:math.topology.continuous-maps)）。由连续像的定理，$S^1$连通。$S^1$去掉一点$f(t_0)$，剩下的是$f$在$(t_0,t_0+1)$上的像（$f$的式子对一切实数$t$都有意义），也连通。

假如$h:[0,1]\to S^1$是同胚，由例 1 的一般情形，$[0,\frac12)\cup(\frac12,1]$与$S^1$去掉$h(\frac12)$同胚。前者被$[0,\frac12)$、$(\frac12,1]$分开，不连通；后者连通，矛盾。

## 常见误区

- 「$X$分成两块，就不:term[连通]{id="math.topology.connected"}。」不对：两块都要是$X$的:term[开集]{id="math.topology.open-set"}，$[0,1]=[0,\frac12)\cup[\frac12,1]$就不算断开，$[0,1]$是连通的。
- 「$\Q$里的点密密麻麻，所以连通。」不对：两个有理数$a<b$之间有无理数$c$，如$a+\frac{b-a}{\sqrt2}$，$\Q\cap(-\infty,c)$和$\Q\cap(c,+\infty)$就把$\Q$分开了。
- 「:term[连续映射]{id="math.topology.continuous-map"}下，连通集的原像也连通。」不对：$x\mapsto\sin x$下，$[\frac12,1]$的原像是无穷多个闭区间$[\frac\pi6+2k\pi,\frac{5\pi}6+2k\pi]$（$k\in\Z$）的并，不是区间，不连通。定理只说像连通。
- 「连通的图形中间不能是空的。」不对：圆周围着的中间是空的，却连通（例 2）；连通只问断没断成两块。
