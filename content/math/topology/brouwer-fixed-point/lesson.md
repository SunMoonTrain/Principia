---
id: math.topology.brouwer-fixed-point
title: |
  布劳威尔不动点定理
goal: |
  会用圆周的基本群证明二维的布劳威尔不动点定理，并说出它的直观含义。
prerequisites: [math.topology.circle-fundamental-group, math.topology.contraction-mapping]
minutes: 60
summary: |
  闭圆盘到自己的连续映射至少有一个不动点。
status: reviewed
---

## 这一节要回答的问题

轻轻搅一杯咖啡，等它静下来，液面上的咖啡挪了地方。多搅几下，能不能让每一处都离开原来的位置，一处也不剩？

这里说的是理想化的咖啡。液面看成一个闭圆盘（closed disk），搅之前在$x$处的咖啡，静下来以后在$f(x)$处。再设$f$是闭圆盘到自己的:term[连续映射]{id="math.topology.continuous-map"}（continuous map）。真实的咖啡差在哪里，第 8 题再谈。

直觉说这不难办到。可只要$f$连续，就办不到。

## 讲解

### 从线段到圆盘

先看线段。[介值定理](lesson:math.analysis.intermediate-value)例 2 证过，$[0,1]$到自己的:term[连续]{id="math.topology.continuous-map"}函数都有:term[不动点]{id="math.topology.fixed-point"}（fixed point）。理由是差$f(x)-x$在左端不是负数，在右端不是正数，中间总有一处是$0$。

换成圆盘，这条路就断了。$f(x)-x$现在是平面里的一个箭头，没有正负，谈不上从正变到负。

下面换一个办法。假如$f$没有不动点，$x$和$f(x)$就处处不同。沿这两点连成的线，能把圆盘的每一点推到边上去，边上的点都不动。再证明这样的推法不存在。

不存在的理由在圆周上：圆周上绕一圈的:term[环路]{id="math.topology.loop"}（loop）缩不成一点，在圆盘里却可以。要用上这个差别，先得说清连续映射怎样把一个空间的环路带到另一个空间。

### 连续映射带着环路走

照[圆周的基本群](lesson:math.topology.circle-fundamental-group)一节，记${p(t)=(\cos2\pi t,\ \sin2\pi t)}$，${x_0=(1,0)}$，${\omega_n(s)=p(ns)}$。圆周${S^1=\{x\in\R^2:|x|=1\}}$到自己有一个映射

$$
f(x_1,x_2)=(x_1^2-x_2^2,\ 2x_1x_2).
$$

它的分量是多项式，所以:term[连续]{id="math.topology.continuous-map"}。由二倍角公式，${f(p(t))=p(2t)}$，转角加倍。于是${f\circ\omega_n=\omega_{2n}}$，绕$n$圈的:term[环路]{id="math.topology.loop"}被带成绕$2n$圈的。

在:term[绕数]{id="math.topology.winding-number"}（winding number）上看，这就是${n\mapsto2n}$，它保持加法。一般的连续映射也这样，把环路带过去，还保持环路的乘法。

::anchor{id="def-induced-homomorphism"}
设${f:X\to Y}$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space）之间的连续映射，${x_0\in X}$。对以$x_0$为:term[基点]{id="math.topology.base-point"}（base point）的环路$\gamma$，令${f_*([\gamma])=[f\circ\gamma]}$。$f_*$是从$\pi_1(X,x_0)$到$\pi_1(Y,f(x_0))$的同态（homomorphism），叫作$f$的:term[诱导同态]{id="math.topology.induced-homomorphism"}（induced homomorphism）。

:::proof
**证明**：$f\circ\gamma$是连续映射的复合，首尾都是$f(x_0)$，所以它是以$f(x_0)$为基点的环路。

良定义（well-defined）：设环路$\gamma$、$\gamma'$的类相同。由[类相同当且仅当道路同伦](lesson:math.topology.homotopy#thm-path-class)的定理，两者之间有:term[道路同伦]{id="math.topology.path-homotopy"}（path homotopy）$H$。

$f\circ H$连续，从$f\circ\gamma$变到$f\circ\gamma'$。每个时刻，它的两头都是$f(x_0)$。所以它也是道路同伦。由同一条定理，${[f\circ\gamma]=[f\circ\gamma']}$。

保持乘法：$f\circ(\gamma\cdot\delta)$在前一半时间是$f(\gamma(2s))$，在后一半是$f(\delta(2s-1))$。这正是${(f\circ\gamma)\cdot(f\circ\delta)}$。所以

$$
f_*([\gamma][\delta])=[f\circ(\gamma\cdot\delta)]=[f\circ\gamma][f\circ\delta]=f_*([\gamma])\,f_*([\delta]).
$$
:::

[基本群](lesson:math.topology.fundamental-group)一节例 2 和第 5 题，对两个具体的映射走过这两步，这里对一般的$f$说。

读法：$f$把$X$里的环路画到$Y$里去。原来能互相变过去的，画过去以后还能。先接再画，和先画再接一样。

为什么这样定义：两个空间的点不好直接比，它们的:term[基本群]{id="math.topology.fundamental-group"}（fundamental group）可以算。$f_*$把空间之间的映射换成群之间的映射。

边界情况：$f$是常值映射（constant map）时，每条环路都被画成停在一点。这时$f_*$把每个元素都送到单位元（identity element）。反例：$f$不连续就不行，环路画过去可能断开，不再是环路。

::anchor{id="thm-functorial"}
**定理**　设$X$、$Y$、$Z$是拓扑空间，${f:X\to Y}$、${g:Y\to Z}$都连续，${x_0\in X}$。诱导同态$f_*$、$(g\circ f)_*$取基点$x_0$，$g_*$取基点$f(x_0)$。(1) ${(g\circ f)_*=g_*\circ f_*}$；(2) 恒等映射（identity map）$\mathrm{id}_X$的诱导同态是$\pi_1(X,x_0)$的恒等映射；(3) $f$是:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism）时，$f_*$是同构（isomorphism）。

:::proof
**证明**：(1) 对每条以$x_0$为基点的环路$\gamma$，${(g\circ f)\circ\gamma=g\circ(f\circ\gamma)}$。两边取:term[道路类]{id="math.topology.path-class"}（path class），左边是$(g\circ f)_*([\gamma])$，右边是$g_*(f_*([\gamma]))$。

(2) ${\mathrm{id}_X\circ\gamma=\gamma}$，所以$[\gamma]$送到自己。

(3) 记${g=f^{-1}}$，它连续，把$f(x_0)$送回$x_0$。由 (1) 和 (2)，${g_*\circ f_*}$是$\pi_1(X,x_0)$的恒等映射。同样，${f_*\circ g_*}$是$\pi_1(Y,f(x_0))$的恒等映射。所以$f_*$是双射（bijection），又是同态，就是同构。
:::

读法：映射一个接一个，诱导同态也一个接一个。什么都不动的映射，在基本群上也什么都不动。(3) 说同胚的空间，在对应的基点处基本群同构。[基本群](lesson:math.topology.fundamental-group)第 8 题（2）承认过这件事，这里证了。

### 收缩

去掉原点的平面里，$\frac x{|x|}$把每一点沿半径推到圆周上，圆周上的点不动。这样的映射起一个名字。

::anchor{id="def-retraction"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，${A\subseteq X}$取:term[子空间拓扑]{id="math.topology.subspace-topology"}（subspace topology）。:term[连续映射]{id="math.topology.continuous-map"}${r:X\to A}$对每个${a\in A}$都满足${r(a)=a}$时，叫作从$X$到$A$的:term[收缩]{id="math.topology.retraction"}（retraction）。

读法：把整个空间连续地压进它的一部分，这一部分自己一点不动。为什么要$A$的点不动：不然取一个常值映射就行，说明不了什么。

边界情况：${A=X}$时，恒等映射就是收缩。$A$只有一点时，常值映射就是收缩。反例：没有从$[0,1]$到${\{0,1\}}$的收缩。$[0,1]$:term[连通]{id="math.topology.connected"}（connected），由[连续像的定理](lesson:math.topology.connectedness#thm-connected-image)，它的像也连通，不会正好是$0$、$1$两点。

有两个词容易和它混。:term[压缩映射]{id="math.topology.contraction-mapping"}（contraction mapping）要求距离按比例缩小，收缩不管距离。例如$(\pm0.1,0)$两点相距$0.2$。沿半径推到圆周上以后，它们相距$2$。

:term[可缩]{id="math.topology.contractible"}（contractible）说的是空间能在自身里一步步变成一点。收缩只说有这样一个映射，不说怎样一步步变过去。圆周到它的一点有收缩，圆周却[不可缩](lesson:math.topology.circle-fundamental-group#thm-circle-not-contractible)。

圆盘能不能收缩到它的边上？下面都记${D^2=\{x\in\R^2:|x|\le1\}}$，它就是开头的闭圆盘。

::anchor{id="thm-no-retraction"}
**定理**　没有从闭圆盘$D^2$到圆周$S^1$的收缩。

:::proof
**证明**：假如有收缩${r:D^2\to S^1}$。记${i:S^1\to D^2}$为包含映射（inclusion map），由[限制的定理](lesson:math.topology.product-topology#thm-restriction)的 (1)，它连续。$r$不动圆周上的点，所以${r\circ i=\mathrm{id}_{S^1}}$。取${x_0=(1,0)}$，它在圆周上，$i$、$r$都把它送到自己。

由[诱导同态怎样复合的定理](lesson:math.topology.brouwer-fixed-point#thm-functorial)的 (1) 和 (2)，${r_*\circ i_*}$是$\pi_1(S^1,x_0)$的恒等映射。所以

$$
r_*\bigl(i_*([\omega_1])\bigr)=[\omega_1].
$$

闭圆盘是非空的:term[凸集]{id="math.topology.convex-set"}（convex set）。[基本群](lesson:math.topology.fundamental-group#def-simply-connected)一节说过，它:term[单连通]{id="math.topology.simply-connected"}（simply connected），$\pi_1(D^2,x_0)$只有单位元。$i_*([\omega_1])$在这个群里，只能是单位元。同态把单位元送到单位元，所以上式左边是$\pi_1(S^1,x_0)$的单位元。

可$\omega_1$的:term[绕数]{id="math.topology.winding-number"}是$1$，停在原地的:term[环路]{id="math.topology.loop"}绕数是$0$。由[圆周的基本群同构于$\Z$的定理](lesson:math.topology.circle-fundamental-group#thm-circle-pi1)，$[\omega_1]$不是单位元，矛盾。
:::

读法：一面鼓，鼓皮绷在鼓圈上。想把鼓皮全推到鼓圈上去，又不动鼓圈上的点，就非把鼓皮撕破不可。

证明里，绕圆周一圈的环路先放进圆盘，在那里它能缩成一点。$r$再把缩的过程搬回圆周，可圆周上缩不了。关于圆周，用到的只是它的:term[基本群]{id="math.topology.fundamental-group"}不只有单位元。

### 不动点定理

::anchor{id="thm-brouwer"}
**定理（:term[布劳威尔不动点定理]{id="math.topology.brouwer-fixed-point-theorem"}，Brouwer fixed-point theorem）**　每个:term[连续映射]{id="math.topology.continuous-map"}${f:D^2\to D^2}$都有:term[不动点]{id="math.topology.fixed-point"}，即有${x\in D^2}$使${f(x)=x}$。

:::proof
**证明**：假如没有，则每个${x\in D^2}$都有${f(x)\ne x}$。从$f(x)$出发、经过$x$画射线。它在$x$处或过了$x$以后碰到圆周，碰到的那一点记作$r(x)$，见几何图像的右图。下面写出它的式子，证明$r$是从$D^2$到$S^1$的:term[收缩]{id="math.topology.retraction"}。

写出式子：记${u=x-f(x)}$，它不是零向量。从$x$起往前，射线上的点是$x+tu$，其中${t\ge0}$。用点积（dot product）展开${|x+tu|^2=1}$，得$t$的二次方程

$$
|u|^2t^2+2(x\cdot u)\,t-(1-|x|^2)=0.
$$

${|x|\le1}$，所以${\Delta(x)=(x\cdot u)^2+|u|^2(1-|x|^2)}$处处不小于$0$，方程有实根。取较大的根，令

$$
t(x)=\frac{-x\cdot u+\sqrt{\Delta(x)}}{|u|^2},\qquad r(x)=x+t(x)\,u.
$$

$|u|^2$处处不为$0$，式子有意义。又${\sqrt{\Delta(x)}\ge|x\cdot u|\ge x\cdot u}$，所以${t(x)\ge0}$。$t(x)$是方程的根，所以${|r(x)|=1}$，即${r(x)\in S^1}$。

圆周上的点不动：设${|x|=1}$。由柯西-施瓦茨不等式（Cauchy-Schwarz inequality），${x\cdot f(x)\le|x|\,|f(x)|\le1}$。于是

$$
x\cdot u=|x|^2-x\cdot f(x)=1-x\cdot f(x)\ge0.
$$

这时${\Delta(x)=(x\cdot u)^2}$，它的开方是${|x\cdot u|=x\cdot u}$。所以${t(x)=0}$，${r(x)=x}$。

$r$连续，分三步看。先看$u$。由[限制的定理](lesson:math.topology.product-topology#thm-restriction)的 (1)，坐标$x_1$、$x_2$限制在$D^2$上连续。$f$和包含映射${D^2\to\R^2}$复合，是到$\R^2$的连续映射。

由[映到积空间的定理](lesson:math.topology.product-topology#thm-product-maps)，$f$的两个分量连续。由[四则运算的定理](lesson:math.topology.product-topology#thm-arithmetic)，$u$的两个分量也连续。同样由它，$x\cdot u$、$|u|^2$、$\Delta(x)$都连续。

再看开方。$\Delta$的值都不小于$0$，由限制的定理的 (2)，它是到$[0,+\infty)$的连续映射。

$\sqrt{\ }$是初等函数，在$[0,+\infty)$上[连续](lesson:math.calculus.continuity#thm-elementary-continuous)。由[$\varepsilon$-$\delta$的条件](lesson:math.topology.continuous-maps#thm-epsilon-delta)，它是${[0,+\infty)\to\R}$的连续映射。复合$\sqrt{\Delta(x)}$也连续。

最后看$r$。$t(x)$是两个连续函数的商，分母处处不为$0$，由四则运算的定理，它连续。$r(x)$的两个分量也就连续，所以$r$是${D^2\to\R^2}$的连续映射。它的像在$S^1$里，由限制的定理的 (2)，它也是${D^2\to S^1}$的连续映射。

于是$r$是从$D^2$到$S^1$的收缩，和[没有这样的收缩](lesson:math.topology.brouwer-fixed-point#thm-no-retraction)矛盾。所以$f$有不动点。
:::

读法：闭圆盘上的点连续地挪动，仍留在这个圆盘里，至少有一点挪完以后在原处。所以开头的理想化的咖啡，不管怎样搅，液面上总有一处回到了搅之前的位置。

定理只说有，不说在哪里、有几个。恒等映射的每一点都是不动点。${f(x)=\frac12\bigl(x+(1,0)\bigr)}$的不动点只有$(1,0)$，它在圆周上。

证明用的是反证法，从$f$造出的$r$本来就不存在，所以也没有给出找不动点的办法。

### 和压缩映射原理比

[压缩映射原理](lesson:math.topology.contraction-mapping#thm-contraction-mapping)也给出:term[不动点]{id="math.topology.fixed-point"}。它要求空间非空、:term[完备]{id="math.topology.complete-metric-space"}（complete），$f$把距离按比例缩小。换来的是不动点唯一，反复代入就能求出来。这里空间是闭圆盘，只要求$f$:term[连续]{id="math.topology.continuous-map"}，换来的只有存在。

那一节第 8 题（3）把橡皮地图拉扯变形以后铺在城市里，说至少有一点落在自己上面。用的就是这里的定理，只是圆盘换成了长方形。圆盘为什么能换，见例 1。

三维的闭球、更高维的闭球到自己的连续映射也有不动点。这是定理，这里不证。布劳威尔（L. E. J. Brouwer）在 1910 年前后证明了各维的情形。

上面由$f$造$r$的办法在三维也能用。搬不过去的，是证明闭圆盘到圆周没有:term[收缩]{id="math.topology.retraction"}的那一段。三维闭球的边是球面，球面:term[单连通]{id="math.topology.simply-connected"}（这也是定理，这里不证）。它的:term[基本群]{id="math.topology.fundamental-group"}只有单位元，推不出矛盾，要换别的工具。

## 几何图像

![两幅图。左图：一个正方形，下边和左边标着 0 到 1，左下角到右上角有一条浅色的对角线，标着 y = x。一条强调色的曲线从左边上较高的一点走到右边上较低的一点，中途和对角线交于一个圆点，曲线标着 y = f(x)。下面写着：线段，总要穿过对角线。右图：一个圆，圆里左下有一个圆点标着 f(x)，中间偏右有一个圆点标着 x，一条带箭头的直线从 f(x) 出发经过 x，伸到圆外，和圆交于一个强调色的圆点，标着 r(x)。圆的左上边上有一个强调色的圆点，标着 r(y) = y，一条带箭头的直线从圆里标着 f(y) 的圆点出发，在这一点穿出圆。下面写着：圆盘，把 x 推到圆周上](brouwer.svg)

左图是$[0,1]$到自己的一个:term[连续]{id="math.topology.continuous-map"}函数。曲线从左边走到右边，两头分在对角线的两侧，中途就要穿过对角线，交点处${f(x)=x}$。

右图是定理证明里的$r$。从$f(x)$出发、经过$x$的射线，在强调色的点处碰到圆周，那就是$r(x)$。$y$本来就在圆周上，射线在$y$处穿出圆盘，所以${r(y)=y}$。

要是有一点${f(x)=x}$，两点重合，射线就没有方向，$r(x)$无从谈起。

## 例题

### 例 1　方形烤盘

咖啡换成方形烤盘里的面糊，仍照开头那样理想化。面糊的表面是闭正方形${Q=\{y\in\R^2:|y_1|\le1,\ |y_2|\le1\}}$，搅动前后的对应是$Q$到自己的:term[连续映射]{id="math.topology.continuous-map"}。是不是还总有一点回到原处？

（1）证明闭圆盘$D^2$与$Q$:term[同胚]{id="math.topology.homeomorphism"}。

（2）设$X$与$Y$同胚，并且$Y$到自己的每个连续映射都有:term[不动点]{id="math.topology.fixed-point"}。证明$X$到自己的每个连续映射也都有不动点。

**为什么想到这么做**：定理只管圆盘。在每条从圆心出发的射线上，圆盘占长为$1$的一段，正方形占的那一段至少一样长。把每条射线各自按比例拉长，圆盘就成了正方形。有了同胚，正方形上的映射可以搬到圆盘上去用定理，再搬回来。

**推导**：（1）对平面的点$x$，记${\|x\|_\infty=\max\{|x_1|,|x_2|\}}$。$Q$就是满足${\|x\|_\infty\le1}$的点。由[三个度量的比较](lesson:math.topology.metric-spaces#thm-metric-compare)，

$$
\|x\|_\infty\le|x|\le2\,\|x\|_\infty .
$$

${x\ne0}$时，令

$$
h(x)=\frac{|x|}{\|x\|_\infty}\,x,\qquad k(x)=\frac{\|x\|_\infty}{|x|}\,x,
$$

再令${h(0)=k(0)=0}$。先看它们映到哪里。由式子得${\|h(x)\|_\infty=|x|}$，所以$h$把圆盘映进$Q$。同样${|k(x)|=\|x\|_\infty}$，所以$k$把正方形映进$D^2$。

再看互逆。设${x\ne0}$，记${c=\frac{|x|}{\|x\|_\infty}}$，它是正数，${h(x)=cx}$。乘上正数$c$，$\|x\|_\infty$和$|x|$变成同样的倍数，比值不变。所以

$$
k(h(x))=k(cx)=\frac1c\cdot cx=x .
$$

同样${h(k(x))=x}$。在$0$处两者都是$0$。所以$h$是双射，$k$是它的逆映射。

最后看连续。$|x|$和$\|x\|_\infty$都是到原点的距离，只是:term[度量]{id="math.topology.metric"}（metric）不同。由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），$x$挪到$y$时，前者至多变$|x-y|$。后者至多变$\|x-y\|_\infty$，也不超过$|x-y|$，所以两者都连续。

去掉原点以后，$h$、$k$的分量是连续函数的四则运算，分母不为$0$，所以连续。设${a\ne0}$，离$a$不到$|a|$的点都不是原点。所以在这样的$a$处，添上原点也不影响[$\varepsilon$-$\delta$的条件](lesson:math.topology.continuous-maps#thm-epsilon-delta)。原点处要单独估计：

$$
|h(x)|=\frac{|x|}{\|x\|_\infty}\,|x|\le2|x|,\qquad|k(x)|=\|x\|_\infty\le|x| .
$$

任给${\varepsilon>0}$，对$h$取${\delta=\frac\varepsilon2}$就行。对$k$取${\delta=\varepsilon}$就行。两个方向都连续，$h$是同胚。

（2）设${h:Y\to X}$是同胚，${f:X\to X}$连续。${g=h^{-1}\circ f\circ h}$是$Y$到自己的连续映射，有不动点$y$。于是${h^{-1}(f(h(y)))=y}$。两边用$h$作用，得

$$
f(h(y))=h(y).
$$

所以$h(y)$是$f$的不动点。取${X=Q}$，${Y=D^2}$，由定理，$Q$到自己的每个连续映射都有不动点。

白话：方形烤盘里也总有一点回到原处。「每个连续映射都有不动点」是一条:term[拓扑性质]{id="math.topology.topological-property"}（topological property）。和闭圆盘同胚的空间都有它，边是圆是方不要紧。闭长方形按比例缩放就成了正方形，也一样。

### 例 2　环形蛋糕模

（1）面糊倒进中间有洞的环形蛋糕模，表面是圆环${A=\{x\in\R^2:1\le|x|\le2\}}$。把面糊整个绕中心转过角$\alpha$，$\alpha$不是$360^\circ$的整数倍。证明没有一点回到原处。圆周$S^1$上的转动呢？

（2）开圆盘${B=\{x\in\R^2:|x|<1\}}$上，令${f(x)=\frac12\bigl(x+(1,0)\bigr)}$。证明$f$是$B$到自己的:term[连续映射]{id="math.topology.continuous-map"}，没有:term[不动点]{id="math.topology.fixed-point"}。

**为什么想到这么做**：转动时，平面里只有中心不动，而环形模的中心是空的。$f$把每一点往$(1,0)$挪一半的路，不动的只有$(1,0)$，它却不在开圆盘里。两处都是把不动点该在的地方挖掉。

**推导**：（1）转过$\alpha$的转动是

$$
R(x)=(x_1\cos\alpha-x_2\sin\alpha,\ x_1\sin\alpha+x_2\cos\alpha).
$$

它连续，${|R(x)|=|x|}$，所以把圆环映进圆环。直接算得${x\cdot R(x)=|x|^2\cos\alpha}$，于是

$$
|R(x)-x|^2=|R(x)|^2-2\,x\cdot R(x)+|x|^2=2(1-\cos\alpha)\,|x|^2 .
$$

$\alpha$不是$360^\circ$的整数倍，所以${\cos\alpha<1}$。圆环里${|x|\ge1}$，右边是正数，${R(x)\ne x}$。圆周上${|x|=1}$，同样没有不动点。

（2）设${|x|<1}$，则${|f(x)|\le\frac12(|x|+1)<1}$。所以$f$把$B$映进自己。它的分量是坐标的多项式，连续。

假如${f(x)=x}$，两边乘以$2$再移项，得${x=(1,0)}$。这一点不在$B$里，所以$f$没有不动点。

白话：定理的条件少不了。圆环中间有洞，开圆盘缺了边，都有办法让每一点离开原处。由例 1（2），圆环、圆周、开圆盘都不和闭圆盘:term[同胚]{id="math.topology.homeomorphism"}。

再看定理的证明在哪里走不通。圆环上没有不动点的映射不会引出矛盾，因为从圆环到外圈有:term[收缩]{id="math.topology.retraction"}，例如$\frac{2x}{|x|}$。开圆盘上，射线碰到的圆周不在空间里，得到的$r$就不是收缩。

## 常见误区

- 「反复用$f$，就能走到布劳威尔定理说的:term[不动点]{id="math.topology.fixed-point"}。」不对：圆盘转$90^\circ$，不动点只有圆心。从别的点出发，一直绕着圆心转，离圆心的距离不变。压缩映射原理保证反复代入能走到不动点，可它要求$f$把距离按比例缩小。
- 「搅咖啡时，液面上总有一点从头到尾没有动过。」定理没有这样说，它只比较开始和某一个时刻的位置。时刻不同，不动点可以换地方。

  例如时间从$0$走到$1$，令${a(t)=\frac12(\cos2\pi t,\ \sin2\pi t)}$。时刻$t$的映射取${f_t(x)=(1-t)x+t\,a(t)}$，它把闭圆盘映进自己。

  开始时每一点都在原处。${t>0}$时，$f_t$的不动点只有$a(t)$，它一直在绕圈。所以没有哪一点从头到尾都在原处。
