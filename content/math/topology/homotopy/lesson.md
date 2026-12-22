---
id: math.topology.homotopy
title: |
  同伦
goal: |
  会构造两个映射之间的同伦，并判断空间是否可缩。
prerequisites: [math.topology.path-connectedness, math.topology.product-topology]
minutes: 55
summary: |
  连续映射之间的连续形变叫同伦；空间在自身里能缩成一点叫可缩。
status: reviewed
---

## 这一节要回答的问题

能不能在一个单位的时间里，把整个平面缩成一点，一路不断开？每一时刻都要是平面到自己的:term[连续映射]{id="math.topology.continuous-map"}（continuous map）。开始时每一点都不动，结束时所有点都在原点。平面无边无际，离原点再远的点也得在同样的时间里赶到，这听上去办不到。

## 讲解

### 同伦

先试最直接的办法：时刻$t$把每一点$x$送到$(1-t)x$，即

$$
H(x,t)=(1-t)x,\qquad x\in\R^2,\ 0\le t\le1.
$$

$t=0$时每一点都不动，$t=1$时都到了原点。中间的每一时刻，平面都缩小到原来的$1-t$倍。

下面的定义要求的不只是每一时刻:term[连续]{id="math.topology.continuous-map"}，还要$H$在:term[积空间]{id="math.topology.product-space"}（product space）${\R^2\times[0,1]}$上连续。这个积空间就是$\R^3$的:term[子空间]{id="math.topology.subspace"}（subspace），见[积拓扑](lesson:math.topology.product-topology#thm-product-subspace)一节讲子空间与积的定理和$\R^m\times\R^n$的定理。$H$的两个分量$(1-t)x_1$、$(1-t)x_2$是坐标的多项式。由那一节四则运算的定理和映到积空间的定理，$H$连续。

所以开头的问题办得到。离原点远的点走得快些，可并没有谁限制速度。

::anchor{id="def-homotopy"}
设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space），$f,g:X\to Y$是连续映射。如果连续映射${H:X\times[0,1]\to Y}$对每个$x\in X$都满足$H(x,0)=f(x)$、$H(x,1)=g(x)$，这里${X\times[0,1]}$取:term[积拓扑]{id="math.topology.product-topology"}（product topology），就说$H$是从$f$到$g$的:term[同伦]{id="math.topology.homotopy"}（homotopy），说$f$与$g$同伦，记作$f\simeq g$。

读法：固定$t$，$x\mapsto H(x,t)$是时刻$t$的映射。同伦就是一族映射，从$f$出发，随时间连续地变到$g$。开头的$H$是从恒等映射（identity map）$\mathrm{id}_{\R^2}$到取值为原点的常值映射（constant map）的同伦。

为什么这样定义：只要求每一时刻的映射连续、每一点随时间连续地动，还不够。那样的变形里，每一刻、每一点单看都连着，合起来却可能不连着，见常见误区第 2 条。要求$H$在积空间上连续，就是说：$H(x,t)$落在一个:term[开集]{id="math.topology.open-set"}（open set）里时，点和时间一起稍动，它都还在里面。

边界情况：$Y$:term[道路连通]{id="math.topology.path-connected"}（path-connected）时，任意两个常值映射$X\to Y$都同伦。设它们的值是$a$、$b$。取一条从$a$到$b$的:term[道路]{id="math.topology.path"}（path）$\gamma$。令$H(x,t)=\gamma(t)$，它是$\gamma$与投影$\mathrm{pr}_2$的复合映射（composite map），连续（见[映到积空间的定理](lesson:math.topology.product-topology#thm-product-maps)的 (1)）。

### 凸集与直线同伦

开头的式子让每一点沿线段走向原点。一般地，在两个映射的值之间连线段，让点沿线段匀速地走，就有希望从一个映射变到另一个。只是线段得留在所到的空间里。

::anchor{id="def-convex-set"}
$\R^n$的子集$Y$里任意两点$p$、$q$连成的线段${\{(1-s)p+sq:0\le s\le1\}}$都含于$Y$时，说$Y$是:term[凸集]{id="math.topology.convex-set"}（convex set）。

为什么这样定义：在凸集里，从一点沿直线走到另一点，不会走出去。下面的定理要的正是这一条。例：$\R^n$、线段、区间都是凸集。:term[开球]{id="math.topology.open-ball"}（open ball）$B(a,r)$也是：设$p$、$q$在里面，由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），

$$
|(1-s)p+sq-a|\le(1-s)|p-a|+s|q-a|<(1-s)r+sr=r.
$$

闭球（closed ball）同理。反例：圆周${S^1=\{x\in\R^2:|x|=1\}}$不是凸集，$(1,0)$、$(-1,0)$连成的线段经过原点。边界情况：$\varnothing$和单点集都是凸集，前者没有两点可取，后者只能取同一点。

::anchor{id="thm-straight-line"}
**定理（:term[直线同伦]{id="math.topology.straight-line-homotopy"}，straight-line homotopy）**　设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，$Y\subseteq\R^n$是凸集，取:term[子空间拓扑]{id="math.topology.subspace-topology"}（subspace topology），$f,g:X\to Y$:term[连续]{id="math.topology.continuous-map"}。那么${H(x,t)=(1-t)f(x)+tg(x)}$是从$f$到$g$的:term[同伦]{id="math.topology.homotopy"}，所以从$X$到$Y$的任意两个连续映射都同伦。

:::proof
**证明**：$f(x)$、$g(x)$都在$Y$里。$H(x,t)$在它们连成的线段上，$Y$又是凸集，所以$H(x,t)\in Y$。

再看连续：把$f$、$g$看成到$\R^n$的映射，它们仍连续。这是因为包含映射（inclusion map）连续，见[积拓扑](lesson:math.topology.product-topology#thm-restriction)一节讲限制（restriction）的那条定理的 (1)。$f$先和第一个投影复合，再取某个坐标，得到的是${X\times[0,1]}$上的连续函数。$g$也一样，第二个投影$(x,t)\mapsto t$也连续。

由[四则运算的定理](lesson:math.topology.product-topology#thm-arithmetic)，$H$的每个坐标都连续。再由映到:term[积空间]{id="math.topology.product-space"}的定理，$H$是到$\R^n$的连续映射。它的像落在$Y$里，由限制那条定理的 (2)，它也是到$Y$的连续映射。两头是

$$
H(x,0)=f(x),\qquad H(x,1)=g(x).
$$
:::

读法：所到的空间是凸集时，任意两个映射都能沿直线渐变成彼此。反例：凸这个条件少不了。不凸时线段可以跑出所到的空间，式子给出的就不再是到那里的映射，见例 1 的对照。

### 同伦的三条性质

:term[同伦]{id="math.topology.homotopy"}能不能像[道路连通](lesson:math.topology.path-connectedness#thm-path-equivalence)一节的「能连到」一样，拿来给映射分组？要看下面三条。

::anchor{id="thm-homotopy-equivalence"}
**定理**　设$X$、$Y$是:term[拓扑空间]{id="math.topology.topological-space"}，$f,g,k:X\to Y$都:term[连续]{id="math.topology.continuous-map"}。(1) $f\simeq f$；(2) $f\simeq g$，则$g\simeq f$；(3) $f\simeq g$、$g\simeq k$，则$f\simeq k$。

:::proof
**证明**：(1) 取$H(x,t)=f(x)$，它是$f$与$\mathrm{pr}_1$的复合。

(2) 设$H$是从$f$到$g$的同伦。令${H'(x,t)=H(x,1-t)}$，把它倒着走。$H'$是$H$与$(x,t)\mapsto(x,1-t)$的复合，后者的两个分量都连续。所以$H'$连续，是从$g$到$f$的同伦。

(3) 设$H$是从$f$到$g$的同伦。再设$K$是从$g$到$k$的同伦。前一半时间以加倍的速度做$H$，后一半做$K$：

$$
L(x,t)=\begin{cases}H(x,2t),&0\le t\le\frac12,\\K(x,2t-1),&\frac12\le t\le1.\end{cases}
$$

$t=\frac12$时两行都给出$g(x)$。${X\times[0,\frac12]}$是$[0,\frac12]$在$\mathrm{pr}_2$下的原像（preimage），是:term[闭集]{id="math.topology.closed-set"}（closed set），见[闭集的原像](lesson:math.topology.continuous-maps#thm-closed-preimage)。${X\times[\frac12,1]}$也是。在这两块上，$L$分别是$H$、$K$与一个分量都连续的映射的复合，所以限制都连续。

两块并起来是${X\times[0,1]}$，由:term[粘接引理]{id="math.topology.pasting-lemma"}（pasting lemma，见[道路连通](lesson:math.topology.path-connectedness#thm-pasting-lemma)），$L$连续。它是从$f$到$k$的同伦。
:::

这三条说，同伦是$X$到$Y$的连续映射之间的一个:term[等价关系]{id="math.logic-sets.equivalence-relation"}（equivalence relation）。于是连续映射可以按同伦分组，同一组里的两两同伦，不同组的不同伦。这样分不会自相矛盾。

### 可缩

开头的平面能在自身里缩成一点。哪些空间能这样？

::anchor{id="def-contractible"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}。如果恒等映射$\mathrm{id}_X$与某个常值映射:term[同伦]{id="math.topology.homotopy"}，就说$X$:term[可缩]{id="math.topology.contractible"}（contractible）。

为什么这样定义：这个同伦从「每一点都不动」开始，到「所有点都在同一点$x_0$」结束。这就是在$X$里把整个空间:term[连续]{id="math.topology.continuous-map"}地缩成一点。途中的点只能走在$X$里，不许借用外面的地方。

例：非空的:term[凸集]{id="math.topology.convex-set"}都可缩。由:term[直线同伦]{id="math.topology.straight-line-homotopy"}，恒等映射与取值为其中任一点的常值映射同伦。单点空间可缩，开头的平面也可缩。边界情况：空集不可缩，它没有点可以当常值映射的值。

::anchor{id="thm-contractible-path"}
**定理**　可缩的拓扑空间:term[道路连通]{id="math.topology.path-connected"}。

:::proof
**证明**：设$H$是从$\mathrm{id}_X$到取值$x_0$的常值映射的同伦。取定$x\in X$。$t\mapsto H(x,t)$是$H$与$t\mapsto(x,t)$的复合，连续。它是从$x$到$x_0$的:term[道路]{id="math.topology.path"}，由[能连到的三条性质](lesson:math.topology.path-connectedness#thm-path-equivalence)，$X$道路连通。
:::

反例：不道路连通的空间都不可缩，例如$\R\setminus\{0\}$。反过来，道路连通的空间可缩吗？圆周$S^1$道路连通，以后在[圆周的基本群](lesson:math.topology.circle-fundamental-group)一节会证明它不可缩。读法：可缩比道路连通强，不光任意两点连得起来，整个空间还能一起缩成一点。

### 道路同伦与道路类

两条:term[道路]{id="math.topology.path"}都是从$[0,1]$出发的:term[连续映射]{id="math.topology.continuous-map"}，它们之间也能谈:term[同伦]{id="math.topology.homotopy"}。可要是不加限制，几乎什么都同伦。设$\gamma$是$X$里的道路，令${H(s,t)=\gamma\bigl((1-t)s\bigr)}$。括号里是两个坐标的多项式，值在$[0,1]$里，所以$H$连续。

这个$H$从$\gamma$出发，把道路越收越短，最后停在起点不动。$X$:term[道路连通]{id="math.topology.path-connected"}时，由同伦定义后面的边界情况，常值映射又都同伦。再由同伦的三条性质，$X$里任意两条道路都同伦，说不出什么。所以要把两头钉住。

::anchor{id="def-path-homotopy"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}，$\gamma_0$、$\gamma_1$是$X$里从$x$到$y$的道路。如果有从$\gamma_0$到$\gamma_1$的同伦${H:[0,1]\times[0,1]\to X}$，使每个时刻$t$都有$H(0,t)=x$、$H(1,t)=y$，就说$\gamma_0$与$\gamma_1$:term[道路同伦]{id="math.topology.path-homotopy"}（path homotopic），记作$\gamma_0\simeq_p\gamma_1$，$H$叫作道路同伦（path homotopy）。和$\gamma$道路同伦的道路全体记作$[\gamma]$，叫作$\gamma$的:term[道路类]{id="math.topology.path-class"}（path class）。

读法：每个时刻，$H(\cdot,t)$都是从$x$到$y$的道路。这一族道路从$\gamma_0$连续地变到$\gamma_1$，两头一直钉着，见几何图像的右图。

为什么这样定义：钉住两头以后，道路只能在两个端点之间滑动，才有希望分辨从障碍哪一边绕过去的道路。以后在[圆周的基本群](lesson:math.topology.circle-fundamental-group)一节会看到，确实分得开。

边界情况：$[\gamma]$里的道路都和$\gamma$有同样的起点、终点。起点或终点不同的两条道路，不谈道路同伦。

:term[凸集]{id="math.topology.convex-set"}里，起点、终点都相同的两条道路之间，:term[直线同伦]{id="math.topology.straight-line-homotopy"}本身就钉着两头。

::anchor{id="thm-straight-line-path"}
**定理**　设$Y\subseteq\R^n$是凸集，$\gamma_0$、$\gamma_1$是$Y$里从$x$到$y$的道路。那么直线同伦${H(s,t)=(1-t)\gamma_0(s)+t\gamma_1(s)}$是道路同伦，所以$\gamma_0\simeq_p\gamma_1$。

:::proof
**证明**：把直线同伦定理里的$X$取成$[0,1]$，就知道$H$是同伦。每个时刻都有

$$
H(0,t)=(1-t)x+tx=x,\qquad H(1,t)=(1-t)y+ty=y,
$$

所以它是道路同伦。
:::

读法：在凸集里，起点、终点都相同的两条道路总能钉着两头渐变成彼此。

::anchor{id="thm-path-homotopy-equivalence"}
**定理**　设$X$是拓扑空间，$\alpha$、$\beta$、$\gamma$都是$X$里从$x$到$y$的道路。(1) $\alpha\simeq_p\alpha$；(2) $\alpha\simeq_p\beta$，则$\beta\simeq_p\alpha$；(3) $\alpha\simeq_p\beta$、$\beta\simeq_p\gamma$，则$\alpha\simeq_p\gamma$。

:::proof
**证明**：照[同伦的三条性质](lesson:math.topology.homotopy#thm-homotopy-equivalence)的证明，分别取那里的$H(s,t)=\alpha(s)$、倒着走的$H'$和接起来的$L$。只要再看两头。用到的同伦每个时刻都钉着起点$x$和终点$y$。倒着走、接起来以后也一样，所以它们都是道路同伦。
:::

::anchor{id="thm-path-class"}
**定理**　设$\gamma$、$\gamma'$是拓扑空间$X$里从$x$到$y$的道路，则$[\gamma]=[\gamma']$当且仅当$\gamma\simeq_p\gamma'$。

:::proof
**证明**：设$\gamma\simeq_p\gamma'$。任取$\delta\in[\gamma]$，即$\delta\simeq_p\gamma$。由道路同伦三条性质的 (3)，$\delta\simeq_p\gamma'$，所以$\delta\in[\gamma']$。于是$[\gamma]\subseteq[\gamma']$。

由那三条性质的 (2)，$\gamma'\simeq_p\gamma$，同理$[\gamma']\subseteq[\gamma]$，两者相等。反过来，设$[\gamma]=[\gamma']$。由那三条性质的 (1)，$\gamma\in[\gamma]$，也就在$[\gamma']$里，即$\gamma\simeq_p\gamma'$。
:::

读法：两条道路的道路类相同，就是它们能钉住两头互相变过去。以后的:term[基本群]{id="math.topology.fundamental-group"}（fundamental group）把道路类当成元素来算，见[基本群](lesson:math.topology.fundamental-group)。

### 换参数

同一条路，走得快一点慢一点，中途停一停，算不算本质上不同？

::anchor{id="thm-reparametrization"}
**定理**　设$\gamma$是:term[拓扑空间]{id="math.topology.topological-space"}$X$里的:term[道路]{id="math.topology.path"}，$\varphi:[0,1]\to[0,1]$:term[连续]{id="math.topology.continuous-map"}，$\varphi(0)=0$，$\varphi(1)=1$。那么$\gamma\circ\varphi\simeq_p\gamma$。

:::proof
**证明**：令$H(s,t)=\gamma\bigl((1-t)\varphi(s)+ts\bigr)$。$[0,1]$是:term[凸集]{id="math.topology.convex-set"}。由:term[直线同伦]{id="math.topology.straight-line-homotopy"}，括号里的式子是从$\varphi$到$\mathrm{id}_{[0,1]}$的:term[同伦]{id="math.topology.homotopy"}，值仍在这个区间里。$H$是它与$\gamma$的复合，连续。

$H$从$\gamma\circ\varphi$变到$\gamma$。因为$\varphi(0)=0$、$\varphi(1)=1$，每个时刻都有

$$
H(0,t)=\gamma(0),\qquad H(1,t)=\gamma(1).
$$

所以$H$是:term[道路同伦]{id="math.topology.path-homotopy"}。
:::

读法：同一条路走快走慢，:term[道路类]{id="math.topology.path-class"}不变。例如$\varphi(s)=s^2$是开头走得慢、后来走得快。$\varphi$在一小段上取常数，就是中途停了一会儿。以后证:term[基本群]{id="math.topology.fundamental-group"}的结合律（见[基本群](lesson:math.topology.fundamental-group)），用的就是这一条。

## 几何图像

![两幅图。左图：一条五瓣花形的闭曲线，用强调色加粗画出，标着 t = 0；里面是它缩成三分之二和三分之一大小的两条同样形状的浅色细线，分别标着 t = 1/3 和 t = 2/3；中心一个圆点，标着 t = 1；四个标注从外到里排在朝上的那一瓣里。下面写着：把平面缩成一点。右图：左右两个圆点 a 和 b，之间有两条加粗的曲线，上面一条标着 γ0，下面一条标着 γ1，两条之间有三条浅色细线，都从 a 出发、到 b 结束。下面写着：道路同伦，a、b 两个端点不动](homotopy.svg)

左图是开头的:term[同伦]{id="math.topology.homotopy"}$H(x,t)=(1-t)x$。强调色的花形闭曲线是$t=0$时的样子，浅色细线是它在$t=\frac13$、$t=\frac23$时的像，按比例缩小。$t=1$时整条曲线都到了原点，就是中间的圆点。

右图的粗线是两条:term[道路]{id="math.topology.path"}$\gamma_0$、$\gamma_1$。它们都从$a$走到$b$，图上画的是它们之间的:term[道路同伦]{id="math.topology.path-homotopy"}。浅色细线是中间几个时刻的道路，用的是:term[直线同伦]{id="math.topology.straight-line-homotopy"}。每一条都从$a$出发、到$b$结束，两个端点一直不动。

## 例题

### 例 1　把去掉原点的平面推到圆周上

记$X=\R^2\setminus\{0\}$，$r(x)=\frac x{|x|}$，都看成$X\to X$的映射。证明恒等映射$\mathrm{id}_X$与$r$:term[同伦]{id="math.topology.homotopy"}。

**为什么想到这么做**：$r$把每一点沿着从原点出发的射线推到单位圆上。$x$和$r(x)$在同一条射线上，连接它们的线段不经过原点。$X$不是:term[凸集]{id="math.topology.convex-set"}，可:term[直线同伦]{id="math.topology.straight-line-homotopy"}的式子在这里照样能用。

**推导**：$r$:term[连续]{id="math.topology.continuous-map"}，见[四则运算的定理](lesson:math.topology.product-topology#thm-arithmetic)后面的读法。令

$$
H(x,t)=(1-t)x+t\frac x{|x|}=\Bigl(1-t+\frac t{|x|}\Bigr)x.
$$

$1-t$与$\frac t{|x|}$都不是负数，也不同时为零。所以括号里的系数是正数，$H(x,t)$不是原点。

和[直线同伦](lesson:math.topology.homotopy#thm-straight-line)的证明一样，$H$的两个坐标由连续函数经四则运算得到，$H$是到$\R^2$的连续映射。它的像在$X$里，所以也是到$X$的连续映射。$H(x,0)=x$，$H(x,1)=r(x)$。所以$H$是从$\mathrm{id}_X$到$r$的同伦。

去掉原点的平面里，每一点都能沿半径滑到单位圆上，途中不碰原点，整个滑动连续。以后讲[圆周的基本群](lesson:math.topology.circle-fundamental-group)时，平面里绕原点的闭曲线就靠这个映射搬到圆周上去。

对照：换成从$\mathrm{id}_X$到$x\mapsto-x$，同样的式子给出$(1-2t)x$。$t=\frac12$时它是原点，不在$X$里。$x$与$-x$在原点两侧，连接它们的线段穿过原点。

### 例 2　直线走不通，就转过去

证明：在$X=\R^2\setminus\{0\}$上，恒等映射与$x\mapsto-x$:term[同伦]{id="math.topology.homotopy"}。

**为什么想到这么做**：例 1 的对照里，$x$沿线段走到$-x$要穿过原点。绕着原点转半圈，$x$也到了$-x$，一路离原点的距离都不变。[道路连通](lesson:math.topology.path-connectedness)第 5 题（1）看过转动随转角:term[连续]{id="math.topology.continuous-map"}地变，这里要的是连同点一起连续地变。

**推导**：令

$$
H(x,t)=\bigl(x_1\cos\pi t-x_2\sin\pi t,\ x_1\sin\pi t+x_2\cos\pi t\bigr).
$$

$\cos\pi t$、$\sin\pi t$是投影$\mathrm{pr}_2$与初等函数（elementary function）的复合，连续。由四则运算的定理和映到:term[积空间]{id="math.topology.product-space"}的定理，$H$是${X\times[0,1]\to\R^2}$的连续映射。展开平方和，可得$|H(x,t)|=|x|$。

所以$H$碰不到原点，也是到$X$的连续映射。$H(x,0)=x$，$H(x,1)=-x$，它就是要找的同伦。

线段穿过原点，就绕着走。一个式子行不通，不说明两个映射不同伦，换一个式子可能就行了。

## 常见误区

- 「:term[可缩]{id="math.topology.contractible"}就是和单点空间:term[同胚]{id="math.topology.homeomorphism"}（homeomorphic）。」不对：平面可缩，可它有无穷多个点，和单点空间之间连双射（bijection）都没有。:term[同伦]{id="math.topology.homotopy"}允许把许多点挤到一起，同胚不许。
- 「每一时刻的映射都:term[连续]{id="math.topology.continuous-map"}、每一点随时间连续地动，就是同伦。」不对：把[积拓扑](lesson:math.topology.product-topology)一节常见误区第 2 条的例子乘以$2$，把$y$当作时间。在${[0,1]\times[0,1]}$上令$H(0,0)=0$，其余各点

  $$
  H(x,t)=\frac{2xt}{x^2+t^2}.
  $$

  那里验过，固定时间看各点、固定一点看时间都连续，合起来却在原点不连续。它不满足的，正是定义要的$H$在:term[积空间]{id="math.topology.product-space"}上连续这一条。

  时刻$t$的映射在$x=t$处有一个高为$1$的鼓包。时间越往回倒，鼓包越窄、越挤向左端，到$t=0$时却一下子没了。
