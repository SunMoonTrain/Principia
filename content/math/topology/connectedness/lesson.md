---
id: math.topology.connectedness
title: |
  连通性
goal: |
  会证明区间是连通的、连通集的连续像是连通的，并由此推出介值定理。
prerequisites: [math.topology.continuous-maps, math.topology.bases-subspaces, math.analysis.intermediate-value]
minutes: 44
summary: |
  连通：不能分成两个不相交的非空开集；区间连通，连续像仍连通。
status: reviewed
---

## 这一节要回答的问题

只用有理数的时候，函数可以处处连续，却从$-1$一下跳到$1$，中间的值一个也不取。[介值定理](lesson:math.analysis.intermediate-value)（intermediate value theorem）第 7 题就有这样一个，定义在 0 到 2 之间的有理数上：平方小于 2 的取$-1$，平方大于 2 的取$1$。

任意两个有理数之间，都还有别的有理数，看上去密密麻麻。可它们还是「断开」的，实数轴才「连成一片」。这话能不能只用:term[开集]{id="math.topology.open-set"}（open set）说清楚？

介值定理靠的是不是就是「连成一片」？圆周上、平面上的连续函数，也有介值定理吗？

## 讲解

### 连通

把$[0,1]\cup(2,3)$当作$\R$的:term[子空间]{id="math.topology.subspace"}（subspace）。$[0,1]$和$(2,3)$都是它的:term[开集]{id="math.topology.open-set"}，见[开集与闭集](lesson:math.topology.open-closed-sets)例 2。这样的两块，就是「断开」。

::anchor{id="def-separation"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space）。如果$X$的两个不相交（disjoint）的非空开集$U$、$V$满足$U\cup V=X$，就说$U$、$V$是$X$的一个:term[分离]{id="math.topology.separation"}（separation）。

::anchor{id="def-connected"}
拓扑空间$X$没有分离，也就是不能写成两个不相交的非空开集的并时，叫作:term[连通]{id="math.topology.connected"}的（connected）。$X$的子集作为子空间连通时，叫作$X$的连通集（connected set）。

读法：分离是把空间拆成互不重叠的两块，每一块都不空，又都是开集。这样的拆法一种也没有，就是连通。

为什么这样定义：两块都是开集，每一点的周围都还在自己那一块里，才算真断开。只说「分成两块」不行。看下面的两块：

$$
[0,1]=[0,\tfrac12)\cup[\tfrac12,1] .
$$

$\frac12$的左边，紧挨着另一块的点。所以$[\frac12,1]$不是$[0,1]$的开集，这不是分离。

反例：$\R\setminus\{0\}$不连通，$(-\infty,0)$和$(0,+\infty)$就是一个分离。

边界情况：

- $\varnothing$和只有一点的空间连通，它们没有两个不相交的非空子集。
- 取:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology）的空间连通，非空的开集只有整个空间。
- 取:term[离散拓扑]{id="math.topology.discrete-topology"}（discrete topology）、至少有两点的空间不连通。任取一点，它自己是一块，其余的点是另一块，就是分离。

::anchor{id="thm-clopen"}
**定理**　拓扑空间$X$连通，当且仅当$X$中既是开集又是:term[闭集]{id="math.topology.closed-set"}（closed set）的只有$\varnothing$和$X$。

读法：查连不连通，只要找有没有既开又闭的一块，不是空的，也不是全部。

:::proof
**证明**：设$U$、$V$是$X$的分离。$V$是$U$的补集，又是开集，所以$U$既开又闭。两块都不空，所以$U$不是$\varnothing$，也不是$X$。

反过来，设$U$既开又闭，不是$\varnothing$，也不是$X$。那么$U$和它的补集都是非空开集，不相交，并起来是$X$，就是一个分离。

所以$X$有分离，当且仅当有$\varnothing$、$X$以外的既开又闭的集合。
:::

::anchor{id="thm-connected-one-side"}
**定理**　设$U$、$V$是拓扑空间$X$的一个分离，$A$是$X$的连通集，则$A\subseteq U$或$A\subseteq V$。

读法：空间断成两块时，连通的集合整个待在一块里，不会两边都占。

:::proof
**证明**：$A\cap U$、$A\cap V$是子空间$A$的开集。它们不相交，并起来是$A$。$A$连通，它们不能都不空。有一个是$\varnothing$，$A$就含于另一个。
:::

$\Q$也不连通。$\sqrt2$不是有理数，所以有理数分成下面两块：

$$
\{x\in\Q:x<\sqrt2\} ,\qquad \{x\in\Q:x>\sqrt2\} .
$$

它们是两条射线$(-\infty,\sqrt2)$、$(\sqrt2,+\infty)$落在$\Q$里的部分，所以都是这个子空间的开集。两块不相交，都不空，并起来是$\Q$，就是一个分离。

开头的那个函数，就是在这两块落在$[0,2]$里的部分上，分别取$-1$和$1$。它在每一块上都不变，所以处处连续，跳的那一下正好落在两块之间。

连不连通只看子空间自己，不管它放在哪个更大的空间里（见[拓扑基与子空间拓扑](lesson:math.topology.bases-subspaces#thm-subspace-transitive)）。

### 区间连通

::anchor{id="thm-interval-connected"}
**定理**　$\R$的区间（其中任意两个数之间的数都在里面的子集）都是:term[连通]{id="math.topology.connected"}的。

读法：数轴上没有缺口的一段，拆不成两块开集。

:::proof
**证明**：设区间$I$有:term[分离]{id="math.topology.separation"}$U$、$V$。取${a\in U}$，${b\in V}$。不妨设${a<b}$，否则把$U$、$V$对调。$I$是区间，所以${[a,b]\subseteq I}$。

令${S=U\cap[a,b]}$。它含$a$，以$b$为上界（upper bound）。由确界原理（least-upper-bound property），它有上确界（supremum）$s$，并且${a\le s\le b}$。所以$s$在$I$里，属于两块中的一块。

先设$s$在$U$里。这一块是$I$的:term[开集]{id="math.topology.open-set"}，所以$s$有余地${\varepsilon>0}$。这就是说，区间里离它不到$\varepsilon$的点都在这一块。

$b$在$V$里，所以${s<b}$。取

$$
t=\min\{s+\tfrac\varepsilon2,\ b\} .
$$

它比$s$大，在$[a,b]$里，也在$U$里。于是${t\in S}$，和$s$是上界矛盾。

再设$s$在$V$里。它同样有余地${\varepsilon>0}$，区间里离它不到$\varepsilon$的点都在这一块，不属于$S$。$S$的元素都不超过$s$，所以都不超过$s-\varepsilon$。这和$s$是最小的上界矛盾。
:::

「没有洞」就用在取上确界这一步，在$\Q$里正是它走不通。[介值定理](lesson:math.analysis.intermediate-value)第 7 题说「在拓扑里，这叫区间是连通的」，到这里才算证了。

::anchor{id="thm-connected-subsets"}
**定理**　$\R$的子集是连通集，当且仅当它是区间（$\varnothing$和只有一个数的集合也算区间）。

读法：在数轴上，「连通」就是「没有缺口」，只要缺了中间的一个数，就断了。

:::proof
**证明**：区间连通，上面证过。设$A$是$\R$的子集，不是区间。那么它有两个数${a<b}$，之间缺了某个数$c$。看下面两块：

$$
A\cap(-\infty,c) ,\qquad A\cap(c,+\infty) .
$$

它们是$A$的开集，不相交，并起来是$A$。前一块含$a$，后一块含$b$，都不空。所以$A$不连通。
:::

微积分里求原函数时，「定义域要是一个区间」（见[原函数与不定积分](lesson:math.calculus.antiderivatives)），要的就是连通。断成两段，常数就能两段各取各的。

$\R$自己也是区间，所以连通。由讲既开又闭的那条定理，$\R$里既开又闭的只有$\varnothing$和$\R$。这句话有实际的意思。[拓扑空间](lesson:math.topology.topological-spaces)第 8 题说过，一个性质不论真假，有限的观测都能判定，对应的集合就既开又闭。

照那里的说法，设一个量可以取任何实数，测量的精度总是有限的。那么除了永远成立和永远不成立的，它没有一条性质是测量总能判定的。

### 连续像与介值定理

::anchor{id="thm-connected-image"}
**定理**　设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$f:X\to Y$是:term[连续映射]{id="math.topology.continuous-map"}（continuous map），$X$:term[连通]{id="math.topology.connected"}，则$f(X)$是$Y$的连通集。

读法：连着的东西连续地送过去，不会断开。

:::proof
**证明**：假如:term[子空间]{id="math.topology.subspace"}$f(X)$有:term[分离]{id="math.topology.separation"}。两块是$Y$的两个:term[开集]{id="math.topology.open-set"}落在$f(X)$里的部分。这两个开集记作$W_1$和$W_2$，看它们的原像（preimage）：

- $f$连续，所以两个原像都是$X$的开集。
- 两块都不空，所以两个原像都不空。
- 每个$f(x)$都在其中一块里，所以两个原像并起来是$X$。
- 没有一个$f(x)$同属两块，所以两个原像不相交。

于是两个原像是$X$的分离，和$X$连通矛盾。
:::

::anchor{id="thm-intermediate-value"}
**定理（介值定理，intermediate value theorem）**　设$X$是连通的拓扑空间，$f:X\to\R$连续，$p,q\in X$，$f(p)<c<f(q)$，则有$\xi\in X$使$f(\xi)=c$。

读法：连通的空间上，连续的实函数取到了两个值，也就取到它们之间的每一个值。

:::proof
**证明**：由连续像的定理，$f(X)$是$\R$的连通集，所以是区间。$f(p)$、$f(q)$在这个区间里，它们之间的$c$也就在里面。
:::

开头的问题都有了答案。介值定理靠的正是连通，定义域不必是数轴上的一段。圆周连通（例 2），平面也连通（第 6 题），上面的连续实函数都有介值定理。有理数断开，就没有这个保证。

取${X=[a,b]}$，就是数学分析里的[介值定理](lesson:math.analysis.intermediate-value#thm-intermediate-value)。$c$不等于两端的值，所以$\xi$不是端点。那里用闭区间套（nested intervals）找$\xi$，用到的「没有洞」现在归到一句话：区间连通。

由连续像的定理，连通是:term[拓扑性质]{id="math.topology.topological-property"}（topological property）。两个空间:term[同胚]{id="math.topology.homeomorphism"}（homeomorphic）时，互为对方的连续像，一个连通，另一个也连通。

再看$\R^n$的开集。它连通，当且仅当其中任意两点能用落在里面的折线连起来，证明见第 6 题。所以复分析的:term[区域]{id="math.complex-analysis.domain"}（domain）正是连通的非空开集。[方向导数与梯度](lesson:math.vector-calculus.gradient)第 6 题问的「区域分成两块互不相连的部分」，就是不连通的情形。

边界情况：连通不是:term[单连通]{id="math.topology.simply-connected"}（simply connected）。圆环${\{(x,y):1<x^2+y^2<4\}}$里，任意两点能用折线连起来，所以它连通。它却不是:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}（simply connected region）。

「任意两点之间有一条连续的路」是更强的要求，见[道路连通](lesson:math.topology.path-connectedness)（path connectedness）。

## 几何图像

![上图是从 a 到 b 的一条线段，从 a 到 s 的一段用强调色画粗、上方标着 U，从 s 到 b 的一段上方标着 V，s 周围用虚线圈出一小段，写着离 s 不到 ε；下图三幅，左边是从 0 到 1 的一段，两端都是空心圈，写着含 0 不含 1 的区间去掉 0 以后还连着，中间是从 0 到 1 的一段，两端和中间一点 c 都是空心圈，c 左边的一段是强调色，写着开区间去掉 c 断成两段，右边是一个圆，最右边的一点是空心圈，写着圆周去掉一点还连着](cut-point.svg)

上图是「区间:term[连通]{id="math.topology.connected"}」的证明。$U$在$[a,b]$里的部分最远到$s$。图上$s$的左边，离它再近也有$U$的点，右边全是$V$的点。不管$s$归哪一边，虚线圈出的那一小段都得整个在那一边，所以都不行。

下图左边两幅是例 1。$[0,1)$去掉$0$还连着。$(0,1)$去掉中间一点$c$，就断成两段。右边是例 2 的圆周，去掉一点还连着。

## 例题

### 例 1　开区间与半开区间

证明$(0,1)$与$[0,1)$不:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：两者都:term[连通]{id="math.topology.connected"}，直接比分不出。那就各去掉一点再比。$[0,1)$去掉端点$0$还是一整段，$(0,1)$去掉哪一点都会断。同胚的两个空间，去掉一对对应的点，剩下的还同胚。

**推导**：先看一般情形。设$h:X\to Y$是同胚，${A\subseteq X}$。$h$在$A$上的限制（restriction）是双射（bijective）$A\to h(A)$，要说明它是同胚。

右边的:term[开集]{id="math.topology.open-set"}写成${W\cap h(A)}$，$W$是$Y$的开集。前者的原像是${h^{-1}(W)\cap A}$，是:term[子空间]{id="math.topology.subspace"}$A$的开集。所以限制:term[连续]{id="math.topology.continuous-map"}。逆映射（inverse map）在$h(A)$上的限制同理，所以$A$与$h(A)$同胚。

再看这道题。假如$h:[0,1)\to(0,1)$是同胚，记${c=h(0)}$。两边去掉这一对点，$(0,1)$就与${(0,1)\setminus\{c\}}$同胚。可前者连通，后者被$(0,c)$和$(c,1)$分开，不连通，矛盾。

只多了一个端点，就不是同一个空间了。端点和中间的点，差别不在长短，在去掉它以后断不断。

### 例 2　圆周

证明圆周${S^1=\{(x,y)\in\R^2:x^2+y^2=1\}}$:term[连通]{id="math.topology.connected"}，它与$[0,1]$不:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：圆周是线段绕出来的，要证连通，就用:term[连续]{id="math.topology.continuous-map"}像。要证不同胚，就仿照例 1：$[0,1]$去掉中间一点就断，圆周去掉哪一点都还连着。

**推导**：令${f(t)=(\cos2\pi t,\sin2\pi t)}$。它对一切实数$t$都有意义，也连续：两点的像相距是弦长，不超过弧长$2\pi|s-t|$（见[连续映射与同胚](lesson:math.topology.continuous-maps)）。它把$[0,1]$映满$S^1$，由连续像的定理，$S^1$连通。

再从$S^1$去掉一点$f(t_0)$。剩下的是开区间$(t_0,t_0+1)$在$f$下的像，也连通。

假如$h:[0,1]\to S^1$是同胚。由例 1 的一般情形，两边去掉一对对应的点，剩下的还同胚：

$$
[0,\tfrac12)\cup(\tfrac12,1] ,\qquad S^1\setminus\{h(\tfrac12)\} .
$$

前者被$[0,\frac12)$和$(\frac12,1]$分开，不连通。后者连通，矛盾。

白话说，把线剪一刀就成了两截，把圈剪一刀还是一整条。所以线段和圈不管怎样一一对应，都做不到来回都连续。

## 常见误区

- 「$X$分成两块，就不:term[连通]{id="math.topology.connected"}。」不对，两块都要是$X$的:term[开集]{id="math.topology.open-set"}。讲解里把$[0,1]$在$\frac12$处分成两块，就不算断开，$[0,1]$是连通的。
- 「$\Q$里的点密密麻麻，所以连通。」不对。任何两个有理数${a<b}$之间都有无理数，例如${a+\frac{b-a}{\sqrt2}}$。在那里一刀切开，$\Q$就分成了两块开集。
- 「:term[连续映射]{id="math.topology.continuous-map"}下，连通集的原像也连通。」不对，定理只说像连通。例如$\sin x$处处连续，$[\frac12,1]$的原像却是无穷多个互不相连的闭区间。其中一个是$[\frac\pi6,\frac{5\pi}6]$，平移$2\pi$的整数倍就得到其余各个。
- 「连通的图形中间不能是空的。」不对。圆周围着的中间是空的，却连通（例 2）。连通只问断没断成两块。
