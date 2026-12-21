---
id: math.topology.continuous-maps
title: |
  连续映射与同胚
goal: |
  会用「开集的原像是开集」判断映射是否连续，并判断两个空间是否同胚。
prerequisites: [math.topology.topological-spaces, math.logic-sets.image-preimage, math.logic-sets.composition-inverse, math.analysis.continuity]
minutes: 28
summary: |
  连续：开集的原像是开集；同胚：双射，它和逆映射都连续。
status: reviewed
---

## 这一节要回答的问题

函数连续（continuous），用$\varepsilon$-$\delta$来说，先得有距离。[连续函数的严格定义](lesson:math.analysis.continuity)第 8 题给出另一种说法：:term[开集]{id="math.topology.open-set"}（open set）的原像（preimage）是开集。拿它当定义，没有距离的:term[拓扑空间]{id="math.topology.topological-space"}（topological space）之间也能谈:term[连续映射]{id="math.topology.continuous-map"}（continuous map），它和$\varepsilon$-$\delta$真是一回事吗？两个空间什么时候可以看成「同一个」，只是点换了名字？

## 讲解

### 连续映射

$f:\R\to\R$，$f(x)=x^2$时，开区间$(1,4)$的原像$f^{-1}((1,4))=(-2,-1)\cup(1,2)$是:term[开集]{id="math.topology.open-set"}。$g(x)=0$（$x<0$）、$g(x)=1$（$x\ge0$）在$0$处断开，$(\frac12,2)$的原像$[0,+\infty)$就不是开集。

::anchor{id="def-continuous-map"}
设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$f:X\to Y$是映射（map）。如果$Y$的每个开集$V$的原像$f^{-1}(V)$都是$X$的开集，就说$f$是:term[连续映射]{id="math.topology.continuous-map"}（continuous map），也说$f$连续。

为什么这样定义：$f^{-1}(V)$是开集，就是$f(x)$落在开集$V$里时，含$x$的一整个开集都被送进$V$，$x$稍动，$f(x)$还在$V$里。不问开集的像（image）：常值映射（constant map）把各点都送到同一点$b$，该算连续，可它把非空开集送成$\{b\}$，$Y=\R$时这不是开集。原像保持并、交、补（见[像与原像](lesson:math.logic-sets.image-preimage#thm-preimage-operations)，那里的$B$这里写$V$），和开集的任意并、有限交配得上，像就不保持交、补。

常值映射确实连续：开集含$b$时原像是$X$，否则是$\varnothing$。两边取同一个:term[拓扑]{id="math.topology.topology"}（topology）时，恒等映射$\mathrm{id}_X$（identity map）连续，$V$的原像就是$V$。边界情况：$X$取:term[离散拓扑]{id="math.topology.discrete-topology"}（discrete topology）或$Y$取:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology）时，任何映射$X\to Y$都连续，前者$X$的子集都是开集，后者的原像只有$\varnothing$、$X$。

::anchor{id="thm-epsilon-delta"}
**定理**　设$(X,d)$、$(Y,\rho)$是:term[度量空间]{id="math.topology.metric-space"}（metric space），两边都取:term[度量拓扑]{id="math.topology.metric-topology"}（metric topology），$f:X\to Y$。$f$连续，当且仅当对每个$a\in X$和每个$\varepsilon>0$，都有$\delta>0$，使$d(x,a)<\delta$时$\rho(f(x),f(a))<\varepsilon$。

:::proof
**证明**：设$f$连续，$a\in X$，$\varepsilon>0$。:term[开球]{id="math.topology.open-ball"}（open ball）是开集（见[开集与闭集](lesson:math.topology.open-closed-sets#thm-ball-open)），所以$f^{-1}(B(f(a),\varepsilon))$是含$a$的开集，有$\delta>0$使$B(a,\delta)$含于其中，即$d(x,a)<\delta$时$\rho(f(x),f(a))<\varepsilon$。

反过来，设条件成立，$V$是$Y$的开集，$a\in f^{-1}(V)$。有$\varepsilon>0$使$B(f(a),\varepsilon)\subseteq V$；取条件给的$\delta$，$B(a,\delta)$的点都被送进$B(f(a),\varepsilon)$，所以$B(a,\delta)\subseteq f^{-1}(V)$，$f^{-1}(V)$是开集。
:::

所以把$\R$的子集$A$当作:term[子空间]{id="math.topology.subspace"}（subspace），$A$上处处连续的实函数就是连续映射$A\to\R$。度量空间之间的映射$f$，[数列刻画](lesson:math.analysis.continuity#thm-sequential-continuity)换成点列（sequence）也成立，证明照搬：$f$连续，当且仅当对每个$a$，:term[收敛]{id="math.topology.convergent-sequence"}（converge）于$a$的点列$\{x_n\}$都使$f(x_n)$收敛于$f(a)$。$A$是度量空间$X$的子空间时，包含映射（inclusion map）$A\to X$连续，取$\delta=\varepsilon$。

::anchor{id="thm-closed-preimage"}
**定理**　设$X$、$Y$是拓扑空间。映射$f:X\to Y$连续，当且仅当$Y$的每个:term[闭集]{id="math.topology.closed-set"}（closed set）的原像都是$X$的闭集。

:::proof
**证明**：对$Y$的子集$F$，由原像保持补，$X\setminus f^{-1}(F)=f^{-1}(Y\setminus F)$，所以$f^{-1}(F)$是闭集，就是$f^{-1}(Y\setminus F)$是开集。$F$取遍$Y$的闭集时，$Y\setminus F$正好取遍$Y$的开集，所以两种说法是一回事。
:::

::anchor{id="thm-composition"}
**定理**　设$X$、$Y$、$Z$是拓扑空间，$f:X\to Y$、$g:Y\to Z$都连续，则复合映射（composite map）$g\circ f$连续。

:::proof
**证明**：设$W$是$Z$的开集。$x\in(g\circ f)^{-1}(W)$，就是$g(f(x))\in W$，也就是$f(x)\in g^{-1}(W)$，所以$(g\circ f)^{-1}(W)=f^{-1}(g^{-1}(W))$。$g$连续，$g^{-1}(W)$是$Y$的开集；$f$连续，$f^{-1}(g^{-1}(W))$是$X$的开集。
:::

这个等式对任何两个映射都成立，用不着逆映射（inverse map）；[复合映射与逆映射](lesson:math.logic-sets.composition-inverse#thm-inverse-composite)的${(g\circ f)^{-1}=f^{-1}\circ g^{-1}}$只对双射（bijective）说，讲的是逆映射，不是原像。

### 同胚

函数$\frac x{1+|x|}$把$\R$一个对一个地压进短短的$(-1,1)$，靠近哪一点的点，送过去仍靠近它的像，反过来也是（例 1）。

::anchor{id="def-homeomorphism"}
设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$f:X\to Y$是双射。如果$f$和它的逆映射$f^{-1}:Y\to X$都:term[连续]{id="math.topology.continuous-map"}，就说$f$是:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism）；$X$到$Y$有同胚时，说$X$与$Y$同胚。

为什么这样定义：$f^{-1}$把$y$送进$X$的:term[开集]{id="math.topology.open-set"}$U$，就是$y=f(x)$、$x\in U$，所以$U$在$f^{-1}$下的原像是$f(U)$，$f^{-1}$连续就是$f$把开集送成开集。同胚因此把$X$的开集一个对一个地配成$Y$的开集，只看点和开集，$X$与$Y$分不出来。恒等映射是同胚；同胚的逆映射、复合仍是双射（[复合映射与逆映射](lesson:math.logic-sets.composition-inverse#thm-inverse-composite)），来回都连续，也是同胚。

反例：连续的双射不一定是同胚。记$S^1=\{(x,y)\in\R^2:x^2+y^2=1\}$，当作$\R^2$的:term[子空间]{id="math.topology.subspace"}，令$f:[0,1)\to S^1$，$f(t)=(\cos2\pi t,\sin2\pi t)$，圆周上每一点恰好对应$[0,2\pi)$里的一个角，$f$是双射。这个式子对一切实数$t$都有意义，对任意实数$s$、$t$，$f(s)$与$f(t)$的距离是弦长，不超过弧长$2\pi|s-t|$，所以$f$连续（取$\delta=\frac\varepsilon{2\pi}$）。

$U=[0,\frac12)$是$[0,1)$里的:term[开球]{id="math.topology.open-ball"}$B(0,\frac12)$，是开集；$f(U)$是上半圆周，含$(1,0)$，不含$(-1,0)$。$f$是单射（injective），$t\in(\frac12,1)$时$f(t)$不在$f(U)$里，它到$(1,0)$的距离却不超过$2\pi(1-t)$（上式取$s=1$），可以小于任何正数。所以$S^1$里以$(1,0)$为中心的开球都伸出了$f(U)$，$f(U)$不是开集，$f^{-1}$不连续：倒过来要把圆在$(1,0)$处剪开。

分析力学里，单摆的$\theta$和$\theta+2\pi$是同一个位置（[约束与广义坐标](lesson:physics.analytical-mechanics.constraints)），角度只取$[0,2\pi)$，也有这样一道剪口。

### 拓扑性质

::anchor{id="def-topological-property"}
一条性质，只要一个:term[拓扑空间]{id="math.topology.topological-space"}有，与它:term[同胚]{id="math.topology.homeomorphism"}的拓扑空间就都有，这样的性质叫作:term[拓扑性质]{id="math.topology.topological-property"}（topological property，也叫拓扑不变量，topological invariant）。

为什么起名：要证不同胚，试过几个映射不行算不得证明，得找一条拓扑性质，一个有、一个没有。同胚把点、:term[开集]{id="math.topology.open-set"}都一个对一个地配起来，只用点和开集说得出的性质都是，如:term[拓扑]{id="math.topology.topology"}是不是:term[离散]{id="math.topology.discrete-topology"}的、开集有几个，以后的:term[紧致]{id="math.topology.compact"}（compact）、:term[连通]{id="math.topology.connected"}（connected）也是。$\Z$与$\R$不同胚：$\Z$的$\{n\}=B(n,\frac12)$都是开集，假如有同胚$h:\Z\to\R$，它把开集$\{0\}$送成开集$\{h(0)\}$，可$\R$的$\{x\}$都不是开集。

反例：区间的长度不是拓扑性质，$\R$与$(-1,1)$同胚（例 1）；:term[完备]{id="math.topology.complete-metric-space"}（complete）也不是，$\R$完备，$(-1,1)$不完备（见[完备度量空间](lesson:math.topology.complete-metric-spaces)）。常微分方程的:term[哈特曼-格罗布曼定理]{id="math.ode.hartman-grobman-theorem"}（Hartman-Grobman theorem）给出的「一一对应」，确切地说是同胚：它和逆映射都:term[连续]{id="math.topology.continuous-map"}。

## 几何图像

![左图是数轴上从 0 到 1 的一段，0 处实心、1 处空心圈，从 0 到 1/2 的一段用强调色画粗、标着 U，1/2 处是强调色的空心圈；中间一个标着 f 的箭头指向右图。右图是圆周，旁边标着 S 和上标 1，上半圆周用强调色画粗、标着 f(U)，右端点 (1, 0) 实心，左端点是强调色的空心圈；以 (1, 0) 为中心画了一个虚线小圆，下半圆周上有一串小圆点从右下方向 (1, 0) 挤过去，写着 t 接近 1，最靠近的两个落在虚线小圆里](wrap-circle.svg)

$f(t)=(\cos2\pi t,\sin2\pi t)$把$[0,1)$绕成圆周$S^1$。左边强调色的$U=[0,\frac12)$是$[0,1)$的:term[开集]{id="math.topology.open-set"}，$0$的左边已经不在空间里；右边强调色的$f(U)$是上半圆周，含$(1,0)$。以$(1,0)$为中心的:term[开球]{id="math.topology.open-ball"}（虚线圆在圆周上截出的一段），再小也装着$t$接近$1$的$f(t)$，它们不在$f(U)$里，所以$f(U)$不是$S^1$的开集。$f$:term[连续]{id="math.topology.continuous-map"}，$f^{-1}$却不连续：倒过来要把圆在$(1,0)$处剪开。

## 例题

### 例 1　$\R$与$(-1,1)$同胚

证明$h:\R\to(-1,1)$，$h(x)=\frac x{1+|x|}$是:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：[映射](lesson:math.logic-sets.functions)第 6 题解出过$x=\frac y{1-|y|}$。写出逆映射、验证两个复合都是恒等映射，就证了$h$是双射（[复合映射与逆映射](lesson:math.logic-sets.composition-inverse#thm-inverse-bijective)），不用分开证单射、满射（surjective）。

**推导**：$|h(x)|=\frac{|x|}{1+|x|}<1$，$h$确实映到$(-1,1)$里。令$g:(-1,1)\to\R$，$g(y)=\frac y{1-|y|}$。由${1+|g(y)|=\frac1{1-|y|}}$得$h(g(y))=y$，由$1-|h(x)|=\frac1{1+|x|}$得$g(h(x))=x$，所以$h$是双射，$g=h^{-1}$。

$|x|$连续（$\bigl||x|-|a|\bigr|\le|x-a|$），$h$、$g$由它和$x$经四则运算得到，分母不为$0$，在每一点都连续（[连续与间断](lesson:math.calculus.continuity#thm-continuity-arithmetic)）。由讲解里$\varepsilon$-$\delta$的定理，它们都是:term[连续映射]{id="math.topology.continuous-map"}，$h$是同胚。

### 例 2　三点空间

集合$\{a,b,c\}$配上$\mathcal T=\{\varnothing,\{a\},\{a,b\},\{a,b,c\}\}$记作$X$，配上$\mathcal T'=\{\varnothing,\{a\},\{b,c\},\{a,b,c\}\}$记作$Y$。$X$与$Y$:term[同胚]{id="math.topology.homeomorphism"}吗？有没有$X\to Y$的:term[连续]{id="math.topology.continuous-map"}双射？

**为什么想到这么做**：两边都有$4$个:term[开集]{id="math.topology.open-set"}，数个数分不出；同胚把开集送成元素一样多的开集，还保持包含，就比这两样。

**推导**：$X$、$Y$的开集里，只含一个元素的、含两个元素的都各有一个。假如$h:X\to Y$是同胚，只能$h(\{a\})=\{a\}$，$h(\{a,b\})=\{b,c\}$；可$\{a\}\subseteq\{a,b\}$，像也该有$\{a\}\subseteq\{b,c\}$，矛盾，所以$X$与$Y$不同胚。

连续的双射$f:X\to Y$也没有：$f^{-1}(\{a\})$是只含一个元素的开集，只能是$\{a\}$，于是$f^{-1}(\{b,c\})=\{b,c\}$，不是$X$的开集。

## 常见误区

- 「:term[连续映射]{id="math.topology.continuous-map"}把:term[开集]{id="math.topology.open-set"}送成开集，把:term[闭集]{id="math.topology.closed-set"}送成闭集。」不对：$x\mapsto x^2$把$\R$的开集$(-1,1)$送成$[0,1)$，不是开集；$x\mapsto e^x$把闭集$\R$送成$(0,+\infty)$，不是闭集。定义和定理说的都是原像。
- 「连续的双射就是:term[同胚]{id="math.topology.homeomorphism"}。」不对：$[0,1)\to S^1$的$f$就是反例，逆映射也要连续。
- 「找到一个不是同胚的双射，就说明两个空间不同胚。」不对：要说明每个双射都不是，所以要找:term[拓扑性质]{id="math.topology.topological-property"}。把例 1 的$h$在$0$、$1$两处的值对调，得到$\R\to(-1,1)$的双射，它在$0$处不连续，可$\R$与$(-1,1)$同胚。
