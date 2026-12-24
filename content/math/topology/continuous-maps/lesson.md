---
id: math.topology.continuous-maps
title: |
  连续映射与同胚
goal: |
  会用「开集的原像是开集」判断映射是否连续，并判断两个空间是否同胚。
prerequisites: [math.topology.topological-spaces, math.logic-sets.image-preimage, math.logic-sets.composition-inverse, math.analysis.continuity]
minutes: 42
summary: |
  连续：开集的原像是开集；同胚：双射，它和逆映射都连续。
status: reviewed
---

## 这一节要回答的问题

把一段线弯成一圈，让两头碰上。线段取$[0,1)$，只留左边的端点，圆周上每一点就恰好对上线段上的一点。弯的时候也没有哪里断开。那么这样一对应，线段和圆周算不算同一个:term[拓扑空间]{id="math.topology.topological-space"}（topological space），只是点换了名字？

再看整条数轴和$(-1,1)$。一个无限长，一个的长度只有$2$，它们能不能算同一个？

要回答，先得说清映射什么时候连续（continuous）。$\varepsilon$-$\delta$的说法离不开距离。

[连续函数的严格定义](lesson:math.analysis.continuity)第 8 题给出另一种说法：:term[开集]{id="math.topology.open-set"}（open set）的原像（preimage）是开集。拿它当定义，没有距离也能谈:term[连续映射]{id="math.topology.continuous-map"}（continuous map）。两种说法真是一回事吗？

## 讲解

### 连续映射

先看两个$\R\to\R$的函数。${f(x)=x^2}$连续，开区间$(1,4)$的原像是

$$
f^{-1}((1,4))=(-2,-1)\cup(1,2) ,
$$

它是:term[开集]{id="math.topology.open-set"}。再看一个在$0$处断开的函数：

$$
g(x)=\begin{cases}0,&x<0,\\1,&x\ge0.\end{cases}
$$

开区间$(\frac12,2)$在$g$下的原像是$[0,+\infty)$，就不是开集。$0$被送进了$(\frac12,2)$，左边紧挨着它的点却没有。

::anchor{id="def-continuous-map"}
设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$f:X\to Y$是映射（map）。如果$Y$的每个开集$V$的原像$f^{-1}(V)$都是$X$的开集，就说$f$是:term[连续映射]{id="math.topology.continuous-map"}（continuous map），也说$f$连续。

读法：在$Y$里任取一个开集，倒过来找被送进去的点，找到的全体总是$X$的开集。

为什么这样定义：设$f(x)$落在开集$V$里。$f^{-1}(V)$含有$x$，是开集，又整个被送进$V$。所以$x$稍动一点，$f(x)$还在$V$里。

为什么不问开集的像（image）？常值映射（constant map）把各点都送到同一点$b$，该算连续。可它把非空的开集送成$\{b\}$，${Y=\R}$时这不是开集。

原像还保持并、交、补，见[像与原像](lesson:math.logic-sets.image-preimage#thm-preimage-operations)，那里的$B$这里写$V$。这和开集的任意并、有限交配得上。像却不一定保持交和补。

常值映射确实连续。开集含$b$时，原像是$X$。不含$b$时，原像是$\varnothing$。两边取同一个:term[拓扑]{id="math.topology.topology"}（topology）时，恒等映射$\mathrm{id}_X$（identity map）也连续，$V$的原像就是$V$。

边界情况：下面两种，任何映射$X\to Y$都连续。

- $X$取:term[离散拓扑]{id="math.topology.discrete-topology"}（discrete topology）。这时$X$的子集都是开集。
- $Y$取:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology）。这时要查的原像只有$\varnothing$和$X$。

::anchor{id="thm-epsilon-delta"}
**定理**　设$(X,d)$、$(Y,\rho)$是:term[度量空间]{id="math.topology.metric-space"}（metric space），两边都取:term[度量拓扑]{id="math.topology.metric-topology"}（metric topology），$f:X\to Y$。$f$连续，当且仅当对每个$a\in X$和每个$\varepsilon>0$，都有$\delta>0$，使$d(x,a)<\delta$时$\rho(f(x),f(a))<\varepsilon$。

读法：有距离的时候，两种说法是一回事。按$\varepsilon$-$\delta$连续的映射，按开集也连续，反过来也一样。

:::proof
**证明**：设$f$连续，${a\in X}$，${\varepsilon>0}$。:term[开球]{id="math.topology.open-ball"}（open ball）是开集（见[开集与闭集](lesson:math.topology.open-closed-sets#thm-ball-open)），所以$B(f(a),\varepsilon)$的原像是开集，它含有$a$。于是有${\delta>0}$，使$B(a,\delta)$含于这个原像。这就是说，${d(x,a)<\delta}$时${\rho(f(x),f(a))<\varepsilon}$。

反过来，设条件成立，$V$是$Y$的开集。任取${a\in f^{-1}(V)}$，则$f(a)$在$V$里。$V$是开集，所以有${\varepsilon>0}$使${B(f(a),\varepsilon)\subseteq V}$。

对这个$\varepsilon$，取条件给的$\delta$。$B(a,\delta)$的点都被送进$B(f(a),\varepsilon)$，也就都被送进$V$。所以${B(a,\delta)\subseteq f^{-1}(V)}$。$a$是任取的，$f^{-1}(V)$是开集。
:::

以前的连续函数由此都接得上。$\R$的子集$A$当作:term[子空间]{id="math.topology.subspace"}（subspace）时，$A$上处处连续的实函数就是连续映射。

[数列刻画](lesson:math.analysis.continuity#thm-sequential-continuity)换成点列（sequence）也成立，证明照搬。度量空间之间的映射连续，当且仅当它把:term[收敛]{id="math.topology.convergent-sequence"}（converge）的点列送成收敛的点列，极限也送成极限。也就是说，${x_n\to a}$时总有${f(x_n)\to f(a)}$。

设$A$是度量空间$X$的子空间。包含映射（inclusion map）$A\to X$把$A$的点看成$X$的点，两点的距离不变。取${\delta=\varepsilon}$，就知道它连续。

::anchor{id="thm-closed-preimage"}
**定理**　设$X$、$Y$是拓扑空间。映射$f:X\to Y$连续，当且仅当$Y$的每个:term[闭集]{id="math.topology.closed-set"}（closed set）的原像都是$X$的闭集。

读法：判断连续，全查开集的原像，或者全查闭集的原像，都行。哪种方便就用哪种。

:::proof
**证明**：设$F$是$Y$的子集。原像保持补，所以

$$
X\setminus f^{-1}(F)=f^{-1}(Y\setminus F) .
$$

$f^{-1}(F)$是闭集，就是左边是开集，也就是右边是开集。

$F$取遍$Y$的闭集时，它的补集正好取遍$Y$的开集。所以两种说法是一回事。
:::

::anchor{id="thm-composition"}
**定理**　设$X$、$Y$、$Z$是拓扑空间，$f:X\to Y$、$g:Y\to Z$都连续，则复合映射（composite map）$g\circ f$连续。

读法：连续的两步接着走，合起来还是连续的。

:::proof
**证明**：设$W$是$Z$的开集。${g(f(x))\in W}$就是${f(x)\in g^{-1}(W)}$，所以

$$
(g\circ f)^{-1}(W)=f^{-1}(g^{-1}(W)) .
$$

$g$连续，所以$g^{-1}(W)$是$Y$的开集。$f$连续，所以右边是$X$的开集。
:::

这个等式对任何两个映射都成立，用不着逆映射（inverse map）。[复合映射与逆映射](lesson:math.logic-sets.composition-inverse#thm-inverse-composite)里有个很像的式子${(g\circ f)^{-1}=f^{-1}\circ g^{-1}}$。它只对双射（bijective）说，讲的是逆映射，不是原像。

### 同胚

函数$\frac x{1+|x|}$把$\R$一个对一个地压进短短的$(-1,1)$（例 1）。靠近哪一点的点，送过去仍靠近它的像，反过来也是。

::anchor{id="def-homeomorphism"}
设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$f:X\to Y$是双射。如果$f$和它的逆映射$f^{-1}:Y\to X$都:term[连续]{id="math.topology.continuous-map"}，就说$f$是:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism）；$X$到$Y$有同胚时，说$X$与$Y$同胚。

读法：一个对一个，来回都连续。

为什么这样定义：看$f^{-1}$连续是什么意思。设$U$是$X$的:term[开集]{id="math.topology.open-set"}。$f^{-1}$把哪些点送进$U$？正是$U$中各点的像。

所以$U$在$f^{-1}$下的原像就是$f(U)$。这样，$f^{-1}$连续就是$f$把开集送成开集。

于是同胚把$X$的开集一个对一个地配成$Y$的开集。只看点和开集，$X$与$Y$分不出来，只是点换了名字。

恒等映射是同胚。同胚的逆映射、两个同胚的复合都是双射（见[复合映射与逆映射](lesson:math.logic-sets.composition-inverse#thm-inverse-composite)）。它们来回都连续，所以也是同胚。

反例：连续的双射不一定是同胚。开头把线段绕成圆周，就是这样。记

$$
S^1=\{(x,y)\in\R^2:x^2+y^2=1\} ,
$$

当作$\R^2$的:term[子空间]{id="math.topology.subspace"}。令

$$
f:[0,1)\to S^1 ,\qquad f(t)=(\cos2\pi t,\sin2\pi t) .
$$

圆周上每一点恰好对应$[0,2\pi)$里的一个角，所以$f$是双射。

再看$f$连续。上面的式子对一切实数$t$都有意义。$f(s)$与$f(t)$的距离是弦长，不超过弧长$2\pi|s-t|$。所以取${\delta=\frac\varepsilon{2\pi}}$就行。

$f^{-1}$却不连续。${U=[0,\frac12)}$是$[0,1)$里的:term[开球]{id="math.topology.open-ball"}$B(0,\frac12)$，是开集。$f(U)$是上半圆周，含$(1,0)$，不含$(-1,0)$。要说明的是，它不是$S^1$的开集。

设${\frac12<t<1}$。$f$是单射（injective），所以$f(t)$不在$f(U)$里。可它到$(1,0)$的距离不超过$2\pi(1-t)$，这就是上面的估计取${s=1}$。$t$接近$1$时，这个距离要多小有多小。

所以$S^1$里以$(1,0)$为中心的开球，都伸出了$f(U)$。$f(U)$不是开集，$f^{-1}$不连续。白话说，绕上去没有断开，倒过来却要把圆在$(1,0)$处剪开。

分析力学里也有这样一道剪口。摆杆能绕一整圈时，摆角$\theta$和${\theta+2\pi}$是同一个位置（见[约束与广义坐标](lesson:physics.analytical-mechanics.constraints)）。角度只取$[0,2\pi)$，摆经过${\theta=0}$那一处时，角度就要跳一下。

### 拓扑性质

::anchor{id="def-topological-property"}
一条性质，只要一个:term[拓扑空间]{id="math.topology.topological-space"}有，与它:term[同胚]{id="math.topology.homeomorphism"}的拓扑空间就都有，这样的性质叫作:term[拓扑性质]{id="math.topology.topological-property"}（topological property，也叫拓扑不变量，topological invariant）。

读法：换成同胚的另一个空间，这条性质有的还有，没有的还没有。

为什么起名：要证两个空间不同胚，试过几个映射不行，算不得证明。得找一条拓扑性质，一个空间有，另一个没有。

同胚把点和:term[开集]{id="math.topology.open-set"}都一个对一个地配起来。所以只用点和开集说得出的性质，都是拓扑性质。例如:term[拓扑]{id="math.topology.topology"}是不是:term[离散]{id="math.topology.discrete-topology"}的，开集有几个。以后的:term[紧致]{id="math.topology.compact"}（compact）、:term[连通]{id="math.topology.connected"}（connected）也是。

例：$\Z$与$\R$不同胚。$\Z$里每个${\{n\}=B(n,\frac12)}$都是开集，$\R$里只含一个数的集合却都不是开集。假如有同胚$h:\Z\to\R$，它要把开集$\{0\}$送成开集。可像是$\{h(0)\}$，只含一个数，矛盾。

开头的线段和圆周呢？上面只查了绕圈的那个$f$，它不是同胚。换别的映射行不行，还没有回答。有了连通这条性质，照[连通性](lesson:math.topology.connectedness)例 2 的办法，就能证明哪个映射都不行。

反例：区间的长度不是拓扑性质，$\R$与$(-1,1)$同胚（例 1）。:term[完备]{id="math.topology.complete-metric-space"}（complete）也不是。$\R$完备，$(-1,1)$不完备（见[完备度量空间](lesson:math.topology.complete-metric-spaces)）。

常微分方程的:term[哈特曼-格罗布曼定理]{id="math.ode.hartman-grobman-theorem"}（Hartman-Grobman theorem）说到一个「来回都连续的一一对应」，那就是同胚。

## 几何图像

![左图是数轴上从 0 到 1 的一段，0 处实心、1 处空心圈，从 0 到 1/2 的一段用强调色画粗、标着 U，1/2 处是强调色的空心圈；中间一个标着 f 的箭头指向右图。右图是圆周，旁边标着 S 和上标 1，上半圆周用强调色画粗、标着 f(U)，右端点 (1, 0) 实心，左端点是强调色的空心圈；以 (1, 0) 为中心画了一个虚线小圆，下半圆周上有一串小圆点从右下方向 (1, 0) 挤过去，写着 t 接近 1，最靠近的两个落在虚线小圆里](wrap-circle.svg)

讲解里的$f$把$[0,1)$绕成圆周$S^1$。左边强调色的${U=[0,\frac12)}$是$[0,1)$的:term[开集]{id="math.topology.open-set"}，因为$0$的左边已经不在空间里。右边强调色的$f(U)$是上半圆周，含$(1,0)$。

虚线圆在圆周上截出一段，是以$(1,0)$为中心的:term[开球]{id="math.topology.open-ball"}。它画得再小，也装着$t$接近$1$时的像点，这些点不在$f(U)$里。所以$f(U)$不是$S^1$的开集。

## 例题

### 例 1　$\R$与$(-1,1)$同胚

证明$h:\R\to(-1,1)$，${h(x)=\frac x{1+|x|}}$是:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：[映射](lesson:math.logic-sets.functions)第 6 题解出过${x=\frac y{1-|y|}}$，这就是逆映射的式子。再验证两个复合都是恒等映射，就证了$h$是双射，见[复合映射与逆映射](lesson:math.logic-sets.composition-inverse#thm-inverse-bijective)。这样不用分开证单射、满射（surjective）。

**推导**：${|h(x)|=\frac{|x|}{1+|x|}<1}$，所以$h$确实映到$(-1,1)$里。令$g:(-1,1)\to\R$，${g(y)=\frac y{1-|y|}}$。先算两个分母：

$$
1+|g(y)|=\frac1{1-|y|} ,\qquad 1-|h(x)|=\frac1{1+|x|} .
$$

由前一式，${h(g(y))=g(y)(1-|y|)=y}$。由后一式，${g(h(x))=h(x)(1+|x|)=x}$。所以$h$是双射，$g$是它的逆映射。

由${\bigl||x|-|a|\bigr|\le|x-a|}$，$|x|$连续。$h$和$g$由它和自变量经四则运算得到，分母不为$0$。所以它们在每一点都连续（见[连续与间断](lesson:math.calculus.continuity#thm-continuity-arithmetic)）。由讲解里$\varepsilon$-$\delta$的定理，两个都是:term[连续映射]{id="math.topology.continuous-map"}，$h$是同胚。

开头的第二问有了答案。整条数轴和长度为$2$的一段，当作:term[拓扑空间]{id="math.topology.topological-space"}就是同一个，只是点换了名字。无限长还是有限长，只看:term[开集]{id="math.topology.open-set"}是看不出来的。

### 例 2　三点空间

集合$\{a,b,c\}$配上两个:term[拓扑]{id="math.topology.topology"}，分别记作$X$和$Y$：

$$
\begin{aligned}
X&:\ \mathcal T=\{\varnothing,\{a\},\{a,b\},\{a,b,c\}\} ,\\
Y&:\ \mathcal T'=\{\varnothing,\{a\},\{b,c\},\{a,b,c\}\} .
\end{aligned}
$$

$X$与$Y$:term[同胚]{id="math.topology.homeomorphism"}吗？有没有$X\to Y$的:term[连续]{id="math.topology.continuous-map"}双射？

**为什么想到这么做**：两边都有$4$个:term[开集]{id="math.topology.open-set"}，数个数分不出。同胚把开集送成元素一样多的开集，还保持包含。就比这两样。

**推导**：两边的开集里，含一个元素的、含两个元素的都各有一个。假如$h:X\to Y$是同胚，只能这样配：

$$
h(\{a\})=\{a\} ,\qquad h(\{a,b\})=\{b,c\} .
$$

可$\{a\}$含于$\{a,b\}$，它们的像也该一个含于另一个。$\{a\}$却不含于$\{b,c\}$，矛盾。所以$X$与$Y$不同胚。

连续的双射$f:X\to Y$也没有。$\{a\}$的原像是$X$的开集，只含一个元素，只能是$\{a\}$。于是$\{b,c\}$的原像是$\{b,c\}$，它不是$X$的开集。

两边开集的个数、大小都对得上，差在怎样套。$X$里小的套在大的里面，$Y$里这两个没有公共点。同胚连套法也要保持。

## 常见误区

- 「:term[连续映射]{id="math.topology.continuous-map"}把:term[开集]{id="math.topology.open-set"}送成开集，把:term[闭集]{id="math.topology.closed-set"}送成闭集。」不对，定义和定理说的都是原像。$x\mapsto x^2$把开集$(-1,1)$送成$[0,1)$，不是开集。$x\mapsto e^x$把闭集$\R$送成$(0,+\infty)$，不是闭集。
- 「连续的双射就是:term[同胚]{id="math.topology.homeomorphism"}。」不对。讲解里绕圈的$f$就是反例，逆映射也要连续。
- 「找到一个不是同胚的双射，就说明两个空间不同胚。」不对，要说明每个双射都不是，所以要找:term[拓扑性质]{id="math.topology.topological-property"}。把例 1 的$h$在$0$和$1$两处的值对调，得到的仍是双射。它在$0$处不连续，可那两个空间同胚。
