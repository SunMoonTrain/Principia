---
id: math.topology.quotient-topology
title: |
  商拓扑与粘合
goal: |
  会用商拓扑把正方形粘成圆柱面、环面和莫比乌斯带。
prerequisites: [math.topology.quotient-spaces, math.topology.product-topology, math.topology.heine-borel]
minutes: 56
summary: |
  紧致空间到豪斯多夫空间的连续双射是同胚，粘出的空间靠它认。
status: reviewed
---

## 这一节要回答的问题

有的老式电子游戏里，飞船从屏幕右边飞出去，会从左边同样的高度飞回来。从上边飞出去，就从下边飞回来。屏幕是平的长方形，四个角分在四头，隔得很远，对飞船却挨在一起。飞船其实在什么样的曲面上飞？

## 讲解

### 粘合

把$[0,1]$的两端粘起来，该得到一个圆周。[商空间](lesson:math.topology.quotient-spaces)那一节先写出等价关系（equivalence relation），说清谁和谁看成一样。可粘东西的时候，手里往往只有几对要贴在一起的点，比如$0$和$1$。光有这一对还不是等价关系，倒过来的一对、每一点和它自己也得算上。

::anchor{id="def-gluing"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space），给定$X$里一些要粘在一起的点对。$X$上包含这些点对的等价关系里，有一个最小的，记作$\sim$。:term[商空间]{id="math.topology.quotient-space"}（quotient space）$X/{\sim}$叫作把这些点对:term[粘合]{id="math.topology.gluing"}（gluing）以后的空间，也说把每一对的两点粘合。

「最小」是说，它含于每一个包含这些点对的等价关系。关系是$X\times X$的子集（见[笛卡儿积与关系](lesson:math.logic-sets.cartesian-product)）。把包含这些点对的等价关系全部取来、交起来，就得到它。这样的等价关系至少有一个，$X\times X$就是。

交仍然自反（reflexive）、对称（symmetric）、传递（transitive）。比如$(a,b)$、$(b,c)$都在交里，就都在每一个里，$(a,c)$也就在每一个里、在交里。自反、对称同理，交也包含这些点对。

为什么取最小的：要粘的只是写出来的点对，再加上等价关系逼着一起粘的点。和这些点对连不成一串的点，各是各的。取大了就粘多了，取$X\times X$，整个空间粘成一点。

边界情况：一对也不给，最小的等价关系就是相等。粘合以后的空间与$X$:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism），见[商空间](lesson:math.topology.quotient-spaces)那一节的边界情况。

要用粘合，得知道每一类是哪些点。下面的定理给出查法。

::anchor{id="thm-gluing-classes"}
**定理**　设$E$是$X$上包含给定点对的等价关系。如果$E$的同一类里任意两点$x$、$y$都能连成一串$x=x_0,x_1,\dots,x_n=y$，每相邻两个都是给定的一对（先后不计，$n$可以是$0$），那么$E$就是粘合用的那个最小的等价关系。

:::proof
**证明**：设$\approx$是任意一个包含给定点对的等价关系。取$E$的同一类里的两点$x$、$y$。${n=0}$时${x=y}$，由自反性${x\approx y}$。

否则由对称性，一串里相邻的两个都满足$\approx$，再由传递性，${x\approx y}$。所以$E$含于每一个这样的$\approx$。它自己又是其中之一，就是最小的那个。
:::

读法：先猜出每一类由哪些点组成。再查：这样分是划分（partition），每一对都落在同一块里，每一块都能顺着点对走遍。例如$[0,1]$粘合两个端点时，$\{0,1\}$是一类，其余各点自成一类。

### 连续双射什么时候是同胚

[商空间](lesson:math.topology.quotient-spaces)那一节证$\R/\Z$与圆周:term[同胚]{id="math.topology.homeomorphism"}，难在逆映射：要逐个查:term[开集]{id="math.topology.open-set"}（open set）的像。:term[连续]{id="math.topology.continuous-map"}（continuous）的双射（bijection）不一定是同胚。[连续映射与同胚](lesson:math.topology.continuous-maps#def-homeomorphism)讲过，${t\mapsto(\cos2\pi t,\sin2\pi t)}$是$[0,1)$到圆周${S^1=\{(x,y):x^2+y^2=1\}}$的连续双射，却不是同胚。可定义域:term[紧致]{id="math.topology.compact"}（compact）、所到的空间是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space）时，逆映射的连续是白送的。

::anchor{id="thm-compact-hausdorff"}
**定理**　设$K$是紧致的:term[拓扑空间]{id="math.topology.topological-space"}，$Y$是豪斯多夫空间，${f:K\to Y}$是连续的双射，则$f$是同胚。

:::proof
**证明**：记${g=f^{-1}}$。设$F$是$K$的:term[闭集]{id="math.topology.closed-set"}（closed set）。由[紧致空间的闭集紧致](lesson:math.topology.compactness#thm-closed-compact)，$F$紧致。由[连续像紧致](lesson:math.topology.compactness#thm-compact-image)，$f(F)$是$Y$的紧致集。

$Y$是豪斯多夫空间，由[豪斯多夫空间里紧致集是闭集](lesson:math.topology.heine-borel#thm-compact-closed)，$f(F)$是闭集。$f$是双射，所以${g(y)\in F}$就是${y\in f(F)}$。这就是说，$F$在$g$下的原像（preimage）正是$f(F)$。闭集的原像都是闭集，由[闭集刻画连续的定理](lesson:math.topology.continuous-maps#thm-closed-preimage)，$g$连续，$f$是同胚。
:::

读法：紧致的空间连续地、一个对一个地映满豪斯多夫空间，逆映射自动连续。证明的中心是$f$把闭集送成闭集。

两个条件少一个都不行。$[0,1)$不紧致，上面那个$[0,1)\to S^1$就不是同胚。

从$[0,1]$到取:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology）的$[0,1]$，恒等映射（identity map）是双射。平凡拓扑只有$\varnothing$和整个$[0,1]$，原像都是开集，所以它连续。可开集$[0,\frac12)$在逆映射下的原像是它自己，不是平凡拓扑的开集。平凡拓扑隔不开两点，不是豪斯多夫空间。

把这条定理用到:term[粘合]{id="math.topology.gluing"}上，就得到认出粘出来的空间的办法。

::anchor{id="thm-gluing-homeomorphism"}
**定理**　设$X$是紧致的拓扑空间，$\sim$是$X$上的等价关系，$Y$是豪斯多夫空间。${f:X\to Y}$连续，并且${f(x)=f(x')}$当且仅当${x\sim x'}$。则$f$诱导的$\bar f$是$X/{\sim}$到$f(X)$的同胚，这里$f(X)$当作$Y$的:term[子空间]{id="math.topology.subspace"}（subspace）。

:::proof
**证明**：由[诱导映射的定理](lesson:math.topology.quotient-spaces#thm-induced-map)，${\bar f([x])=f(x)}$是良定义的（well-defined），并且连续。${\bar f([x])=\bar f([x'])}$只在${x\sim x'}$时成立，所以$\bar f$是单射（injective）。它的像正是$f(X)$。

:term[商空间]{id="math.topology.quotient-space"}$X/{\sim}$就是$q(X)$。:term[自然映射]{id="math.topology.natural-map"}（natural map）$q$连续，由[连续像紧致](lesson:math.topology.compactness#thm-compact-image)，$X/{\sim}$紧致。$f(X)$也是豪斯多夫空间。$Y$里隔开它的两点的两个开集，和$f(X)$交出来，仍是不相交的开集。

由[限制的定理](lesson:math.topology.product-topology#thm-restriction)的 (2)，$\bar f$看成到$f(X)$的映射仍连续。由紧致空间到豪斯多夫空间的连续双射那条定理，它是同胚。
:::

读法：要认出粘出来的空间，写出一个连续映射就够了。它把粘在一起的点送到同一处，把别的点分开，定义域又紧致。

### 圆周与圆柱面

::anchor{id="thm-interval-circle"}
**定理**　$[0,1]$把$0$和$1$:term[粘合]{id="math.topology.gluing"}得到的空间，与$S^1$:term[同胚]{id="math.topology.homeomorphism"}，$S^1$当作$\R^2$的:term[子空间]{id="math.topology.subspace"}。

:::proof
**证明**：令${p(t)=(\cos2\pi t,\sin2\pi t)}$，${0\le t\le1}$，它是:term[连续]{id="math.topology.continuous-map"}的（见[连续映射与同胚](lesson:math.topology.continuous-maps#def-homeomorphism)同胚定义后面的反例）。[商空间](lesson:math.topology.quotient-spaces#thm-circle-quotient)证圆周时说过，${p(s)=p(t)}$当且仅当${s-t\in\Z}$。两点都在$[0,1]$里时，这就是两点相同，或者一个是$0$、一个是$1$。这正是粘合用的等价关系。

圆周上每一点都对应$[0,2\pi)$里的一个角，所以${p([0,1])=S^1}$。由:term[海涅-博雷尔定理]{id="math.topology.heine-borel-theorem"}（Heine–Borel theorem），$[0,1]$:term[紧致]{id="math.topology.compact"}。$\R^2$是:term[度量空间]{id="math.topology.metric-space"}（metric space），是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（见[豪斯多夫空间](lesson:math.topology.hausdorff#thm-metric-hausdorff)）。由[诱导出同胚的定理](lesson:math.topology.quotient-topology#thm-gluing-homeomorphism)，$\bar p$是同胚。
:::

[商空间](lesson:math.topology.quotient-spaces#thm-circle-quotient)证过，$\R/\Z$也与$S^1$同胚，所以这两个:term[商空间]{id="math.topology.quotient-space"}彼此同胚。这里先截下紧致的$[0,1]$，逆映射的连续由定理给出。抽象代数[同态基本定理](lesson:math.abstract-algebra.isomorphism-theorems)一节说的「把$[0,1]$的两端粘在一起，得到和圆周同胚的空间」，就是这条定理。

按经纬度画的长方形世界地图，左边是西经$180^\circ$，右边是东经$180^\circ$，两条边是同一条经线。所以很多网上地图往一边一直拖，同一片海会从另一边再转出来。把地图缩成正方形$[0,1]^2$，左右两边高度相同的点就该粘在一起。

::anchor{id="thm-cylinder"}
**定理**　正方形$[0,1]^2$把每个$(0,y)$和$(1,y)$粘合得到的空间，与圆柱面$S^1\times[0,1]$同胚，后者当作$\R^3$的子空间。

:::proof
**证明**：把每个$\{(0,y),(1,y)\}$当作一块，其余各点自成一块。[等价关系与商集](lesson:math.logic-sets.equivalence-relations)第 8 题（1）验证过，这是一个划分。每一块要么是给定的一对，要么只有一点。由[查粘合各类的定理](lesson:math.topology.quotient-topology#thm-gluing-classes)，它对应的就是粘合用的等价关系。

令${f(x,y)=(\cos2\pi x,\sin2\pi x,y)}$。由映到:term[积空间]{id="math.topology.product-space"}（product space）的定理（见[积拓扑](lesson:math.topology.product-topology#thm-product-maps)）和[$\R^m\times\R^n$的定理](lesson:math.topology.product-topology#thm-euclidean-product)，它是连续映射。${f(x,y)=f(x',y')}$就是${p(x)=p(x')}$并且${y=y'}$。由圆周那条定理的证明，这正是两点同属一类。

$f$的像是$S^1\times[0,1]$。正方形是闭长方体（closed box），由[闭长方体紧致的定理](lesson:math.topology.heine-borel#thm-cube-compact)，它紧致。$S^1\times[0,1]$是$\R^3$的子空间（见[子空间与积的定理](lesson:math.topology.product-topology#thm-product-subspace)），$\R^3$是豪斯多夫空间。由诱导出同胚的定理，结论成立。
:::

白话：地图左右接起来，是一圈经度乘一段纬度。上下两条边在地球上各是一个极点，这里还没有管，见第 8 题。

### 环面与莫比乌斯带

开头的游戏屏幕左右接通，上下也接通。左右接通的已经是圆柱面，上下再接，纵坐标也绕成一个圆周。

::anchor{id="def-torus"}
两个圆周的:term[积空间]{id="math.topology.product-space"}$S^1\times S^1$，叫作:term[环面]{id="math.topology.torus"}（torus）。

为什么起名：[积拓扑](lesson:math.topology.product-topology)证过，它就是$\R^4$的:term[子空间]{id="math.topology.subspace"}${\{x_1^2+x_2^2=1,\ x_3^2+x_4^2=1\}}$。例 1 证明，游戏屏幕粘出来的就是它。放进$\R^3$，它是甜甜圈的表面（第 5 题）。

反例：圆柱面$S^1\times[0,1]$不是环面，它只粘了一对边，上下还留着两圈边。两者不:term[同胚]{id="math.topology.homeomorphism"}，这里不证。

一条纸条，一端扭半圈再和另一端接上，右端就倒了过来。

::anchor{id="def-mobius-strip"}
正方形$[0,1]^2$把每个$(0,y)$和$(1,1-y)$:term[粘合]{id="math.topology.gluing"}得到的空间，叫作:term[莫比乌斯带]{id="math.topology.mobius-strip"}（Möbius strip），也叫默比乌斯带。

为什么这样定义：把纸条看成正方形，扭半圈以后，右端高$1-y$的地方贴上左端高$y$的地方。左右两边上的每一点都恰好在一对里，所以每个$\{(0,y),(1,1-y)\}$是一类，其余各点自成一类。[曲面积分与通量](lesson:math.vector-calculus.surface-integrals)第 7 题说过它只有一面：沿中线绕一圈回来，法向量（normal vector）反了过来。例 2 把它放进$\R^3$，正是纸条的样子。

反例：$(0,y)$改和$(1,y)$粘合，就是圆柱面。方向要不要紧，见常见误区。

## 几何图像

![三个正方形并排。左边的正方形左右两条边涂成强调色，各画一个朝上的单箭头，上下两条边是普通的细线，下面写着圆柱面、左右同向。中间的正方形左右两条边同样画朝上的单箭头，上下两条边涂成另一种颜色，各画一个朝右的双箭头，下面写着环面、左右上下都同向。右边的正方形左右两条边涂成强调色，左边的单箭头朝上，右边的单箭头朝下，上下两条边是普通的细线，下面写着莫比乌斯带、左右反向](gluings.svg)

两条边上画着同样的箭头，就按箭头的方向对齐:term[粘合]{id="math.topology.gluing"}：箭头的尾对尾、头对头。没有箭头的边不粘。左图是讲解里的圆柱面，中图是例 1 的:term[环面]{id="math.topology.torus"}。右图右边的箭头朝下，正是:term[莫比乌斯带]{id="math.topology.mobius-strip"}的$(0,y)$对$(1,1-y)$。

## 例题

### 例 1　游戏屏幕是环面

把开头的游戏屏幕看成正方形$[0,1]^2$，把下面两种点对都:term[粘合]{id="math.topology.gluing"}：

$$
(0,y)\sim(1,y),\qquad (x,0)\sim(x,1),\qquad 0\le x,y\le1 .
$$

证明粘出来的空间与:term[环面]{id="math.topology.torus"}$S^1\times S^1$:term[同胚]{id="math.topology.homeomorphism"}。

**为什么想到这么做**：圆柱面是把横坐标经$p$绕成圆周证的。上下也粘，纵坐标也照样绕一次。两个圆周合起来，正好落在$S^1\times S^1$里。

**推导**：[等价关系与商集](lesson:math.logic-sets.equivalence-relations)第 8 题（2）找出过各块，四个顶点是一块。左右两边上其余高度相同的两点是一块。上下两边上其余横坐标相同的两点也是一块，内部的点自成一块。顶点那一块顺着给定的点对一步步走遍：

$$
(0,0),\ \ (1,0),\ \ (1,1),\ \ (0,1) .
$$

每相邻两个都是给定的一对。由查粘合各类的定理，这就是粘合用的等价关系。

令${f(x,y)=\bigl(p(x),p(y)\bigr)}$，$p$同圆周那条定理。它的四个分量都:term[连续]{id="math.topology.continuous-map"}，由映到:term[积空间]{id="math.topology.product-space"}的定理，$f$是到$\R^4$的连续映射，像在$S^1\times S^1$里。

${f(x,y)=f(x',y')}$就是${p(x)=p(x')}$并且${p(y)=p(y')}$。前一半是${x=x'}$或$\{x,x'\}=\{0,1\}$，后一半同样。四种搭配分别给出同一点、左右的一对、上下的一对和两个顶点，都同属一类。反过来，同属一类的点$f$的值相同。

$f$映满$S^1\times S^1$。正方形:term[紧致]{id="math.topology.compact"}，$\R^4$是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}。由[诱导出同胚的定理](lesson:math.topology.quotient-topology#thm-gluing-homeomorphism)，粘出来的空间与环面同胚。

飞船飞的就是环面。四个角是环面上同一点。照这个粘法，飞船停在角上时，屏幕的四个角应当各露出它的一部分。

### 例 2　扭半圈的纸条

记${s=y-\frac12}$，令

$$
F(x,y)=\Bigl(\bigl(1+s\cos\pi x\bigr)\cos2\pi x,\ \ \bigl(1+s\cos\pi x\bigr)\sin2\pi x,\ \ s\sin\pi x\Bigr).
$$

证明$F$诱导出:term[莫比乌斯带]{id="math.topology.mobius-strip"}到它的像的:term[同胚]{id="math.topology.homeomorphism"}，像当作$\R^3$的:term[子空间]{id="math.topology.subspace"}。

**为什么想到这么做**：纸条的中线绕成$xy$平面上的单位圆，$x$是绕过的圈数。横跨纸条的一小段长$1$，中点在中线上，$s$是段上一点离中线多远。这一小段在过$z$轴的平面里摆着，走到$x$处时转过的角是$\pi x$。$x$走到$1$，它正好转了半圈。

**推导**：记${r=1+s\cos\pi x}$。由${|s|\le\frac12}$得${r\ge\frac12}$，它是正数。各分量都由:term[连续]{id="math.topology.continuous-map"}函数相乘、相加得到，由[四则运算的定理](lesson:math.topology.product-topology#thm-arithmetic)和映到:term[积空间]{id="math.topology.product-space"}的定理，$F$连续。

粘在一起的两点，$F$的值相同。${x=0}$时${F(0,y)=(1+s,0,0)}$。在$(1,1-y)$处，$s$换成了$-s$。又${\cos\pi=-1}$、${\sin\pi=0}$，所以${F(1,1-y)=(1+s,0,0)}$。

再证只有这些点对的值相同。设${F(x,y)=F(x',y')}$。后一点对应的两个量记作$s'$、$r'$。前两个分量组成的平面上的点离原点$r$远，所以${r=r'}$。

除以$r$得${p(x)=p(x')}$。由圆周那条定理的证明，${x=x'}$，或者两者一个是$0$、一个是$1$。${x=x'}$时，由${r=r'}$和第三个分量相等，得

$$
s\cos\pi x=s'\cos\pi x,\qquad s\sin\pi x=s'\sin\pi x .
$$

两个三角函数值不同时为$0$，所以${s=s'}$，两点相同。一个是$0$、一个是$1$时，不妨设${x=0}$。这时${r=r'}$给出${1+s=1-s'}$，即${y'=1-y}$。两点正是粘在一起的一对。

所以${F(x,y)=F(x',y')}$当且仅当两点同属一类。正方形:term[紧致]{id="math.topology.compact"}，$\R^3$是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}。由诱导出同胚的定理，$\bar F$是莫比乌斯带到$F([0,1]^2)$的同胚。

横跨纸条的那一小段绕一圈只转了半圈，回来时上下颠倒，接上的正是扭过半圈的纸条。

## 常见误区

- 「:term[粘合]{id="math.topology.gluing"}只把写出来的点对粘在一起。」不对：粘合用的是包含它们的最小的等价关系，传递性会把连成一串的点并到一起。例 1 只说了左右、上下对应的点要粘，没有哪一对说$(0,0)$和$(1,1)$要粘。[等价关系与商集](lesson:math.logic-sets.equivalence-relations)第 8 题（2）却查出，四个顶点在同一类里。
- 「正方形左右两边粘起来，方向无所谓。」不对：同向粘是圆柱面，反向粘是:term[莫比乌斯带]{id="math.topology.mobius-strip"}。圆柱面的纸圈里外两面分得开，莫比乌斯带只有一面，沿着一面涂色，整条都会涂满。两者不:term[同胚]{id="math.topology.homeomorphism"}，可这一节的:term[紧致]{id="math.topology.compact"}、:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}两样它们都有，分不开它们，这里不证。
