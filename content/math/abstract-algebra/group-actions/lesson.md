---
id: math.abstract-algebra.group-actions
title: |
  群作用、轨道与稳定子
goal: |
  会写出群作用的轨道和稳定子，并用轨道-稳定子定理计数。
prerequisites: [math.abstract-algebra.cosets-lagrange, math.abstract-algebra.symmetric-groups]
minutes: 28
summary: |
  群作用的轨道组成$X$的划分，稳定子是子群；$G$有限时${|G|=|G\cdot x|\cdot|G_x|}$。
status: reviewed
---

## 这一节要回答的问题

一颗骰子放在桌上。朝上的可以是 6 个面中的任何一面。朝上的面定了，还能水平地转 4 个方向，所以有${6\times4=24}$种摆法。

换一种数法：盯住一个角。它能转到 8 个角中的任何一个位置，到了那里，还能绕过它和骰子中心的轴转 3 个方向。${8\times3}$也是 24。

这样乘凭什么对？两种数法为什么总对得上？

足球有多少种转法能和原来重合，见第 6 题。

## 讲解

### 群作用

把骰子绕过中心的轴转一个角度，转完和原来占着同一块地方。这样的转动（连同不转）任取两个接着做，还是这样的转动。这是一条几何定理（欧拉转动定理，Euler's rotation theorem），这里当已知用，不证。

倒着转回去，也是这样的转动。复合（composition）又满足结合律（associative law），所以立方体的这些旋转在复合下组成:term[群]{id="math.abstract-algebra.group"}（group）。每个旋转都把 6 个面换一换位置。

同样，:term[二面体群]{id="math.abstract-algebra.dihedral-group"}（dihedral group）$D_n$把正$n$边形的顶点换来换去。:term[对称群]{id="math.abstract-algebra.symmetric-group"}（symmetric group）$S_n$把$1,\dots,n$换来换去。

::anchor{id="def-group-action"}
设$G$是群，$X$是集合，映射（map）${G\times X\to X}$把$(g,x)$送到$g\cdot x$。若对任意${x\in X}$和${g,h\in G}$，都有 (1) ${e\cdot x=x}$；(2) ${g\cdot(h\cdot x)=(gh)\cdot x}$，就说这是$G$在$X$上的:term[群作用]{id="math.abstract-algebra.group-action"}（group action），也说$G$作用在$X$上。

读法：:term[单位元]{id="math.abstract-algebra.identity-element"}（identity element）什么都不挪。先用$h$挪、再用$g$挪，等于用$gh$挪。

为什么要这两条：(2) 让挪法和群的乘法配得上。有了两条，用$g$挪过去的，能用$g^{-1}$挪回来。边界情况：规定所有的${g\cdot x=x}$，两条也都满足，什么都不挪也算作用。

::anchor{id="def-left-multiplication-action"}
设$G$是群。取${X=G}$，规定${g\cdot x=gx}$，这叫作$G$的左乘作用（action by left multiplication）。

为什么起名：每个群都在自己身上有这个作用。(1) 就是单位元的定义，(2) 就是结合律。反例：规定${g\cdot x=xg}$，则${g\cdot(h\cdot x)=xhg}$，而${(gh)\cdot x=xgh}$。群不是:term[阿贝尔群]{id="math.abstract-algebra.abelian-group"}（abelian group）时，有$g$、$h$不能交换，取${x=e}$两边就不等。

$X$是有限集（finite set）时，每个$g$都给出一个:term[置换]{id="math.abstract-algebra.permutation"}（permutation）${x\mapsto g\cdot x}$。它的逆映射（inverse map）是${x\mapsto g^{-1}\cdot x}$。由 (2)，$gh$给出的置换，就是先做$h$给出的、再做$g$给出的置换。所以群作用给出$G$到$X$的全部置换组成的群的一个保持乘法的映射。

### 轨道

骰子朝上的面，转一转能到 6 个面中的任何一面。盯住一个点，把它能被挪到的地方都收集起来。

::anchor{id="def-orbit"}
设:term[群]{id="math.abstract-algebra.group"}$G$作用在集合$X$上，${x\in X}$。集合${G\cdot x=\{g\cdot x:g\in G\}}$叫作$x$的:term[轨道]{id="math.abstract-algebra.orbit"}（orbit）。

为什么起名：$x$不论怎样挪，都走不出这个集合。边界情况：什么都不挪的作用，每条轨道只有一个点。$S_n$作用在$\{1,\dots,n\}$上，只有一条轨道。

::anchor{id="thm-orbit-partition"}
**定理**　设群$G$作用在集合$X$上。在$X$上规定${x\sim y}$当且仅当有${g\in G}$使${y=g\cdot x}$。则$\sim$是等价关系（equivalence relation），$x$所在的等价类（equivalence class）就是$G\cdot x$。所以各条轨道组成$X$的一个划分（partition）。

读法：两条轨道要么相同，要么不相交，合起来是$X$。

:::proof
**证明**：由 (1)，${x=e\cdot x}$，所以${x\sim x}$。设${y=g\cdot x}$，由 (2)、(1)，${g^{-1}\cdot y=(g^{-1}g)\cdot x=x}$，所以${y\sim x}$。

再设${z=h\cdot y}$，则${z=h\cdot(g\cdot x)=(hg)\cdot x}$，所以${x\sim z}$。于是$\sim$是等价关系，和$x$等价的正是$G\cdot x$的元素。由[等价类组成划分的定理](lesson:math.logic-sets.equivalence-relations#thm-partition)即得。
:::

### 稳定子

::anchor{id="def-stabilizer"}
设:term[群]{id="math.abstract-algebra.group"}$G$作用在集合$X$上，${x\in X}$。$G$中不挪动$x$的元素组成的集合${G_x=\{g\in G:g\cdot x=x\}}$，叫作$x$的:term[稳定子]{id="math.abstract-algebra.stabilizer"}（stabilizer）。

为什么起名：$x$在它们下面纹丝不动。骰子顶面的稳定子，是绕竖直轴转$90^\circ$的 0 到 3 倍，共 4 个旋转。边界情况：什么都不挪的作用，每个点的稳定子都是整个$G$。

反过来固定$g$。${g\cdot x=x}$时，也说$x$是映射${y\mapsto g\cdot y}$的:term[不动点]{id="math.topology.fixed-point"}（fixed point）。$x$的稳定子，就是以$x$为不动点的那些$g$。

::anchor{id="thm-stabilizer-subgroup"}
**定理**　设群$G$作用在集合$X$上，${x\in X}$。则$G_x$是$G$的:term[子群]{id="math.abstract-algebra.subgroup"}（subgroup）。

读法：不挪动$x$的元素，接着做、撤回，都还不挪动$x$。

:::proof
**证明**：由 (1)，${e\in G_x}$，非空。设${g,h\in G_x}$。由 (2)、(1)，${h^{-1}\cdot x=h^{-1}\cdot(h\cdot x)=(h^{-1}h)\cdot x=x}$。

于是${(gh^{-1})\cdot x=g\cdot(h^{-1}\cdot x)=g\cdot x=x}$，即${gh^{-1}\in G_x}$。由[子群判别](lesson:math.abstract-algebra.subgroups#thm-subgroup-test)即得。
:::

### 轨道-稳定子定理

骰子顶面记作$x$。设${h\in G_x}$，由 (2)，${(gh)\cdot x=g\cdot(h\cdot x)=g\cdot x}$。所以:term[左陪集]{id="math.abstract-algebra.coset"}（left coset）$gG_x$里的旋转，都把顶面送到同一个地方。

::anchor{id="thm-orbit-stabilizer"}
**定理（:term[轨道-稳定子定理]{id="math.abstract-algebra.orbit-stabilizer-theorem"}，orbit-stabilizer theorem）**　设:term[群]{id="math.abstract-algebra.group"}$G$作用在集合$X$上，${x\in X}$。则${gG_x\mapsto g\cdot x}$是$G_x$的全部左陪集到:term[轨道]{id="math.abstract-algebra.orbit"}$G\cdot x$的一一对应，所以轨道的元素个数是:term[指数]{id="math.abstract-algebra.index"}（index）$[G:G_x]$。$G$是:term[有限群]{id="math.abstract-algebra.finite-group"}（finite group）时，${|G|=|G\cdot x|\cdot|G_x|}$。

读法：$x$能去几个地方，乘上原地不动的挪法有几种，就是群的元素个数。

:::proof
**证明**：由[左陪集何时相等的定理](lesson:math.abstract-algebra.cosets-lagrange#thm-coset-partition)，${gG_x=hG_x}$当且仅当${g^{-1}h\in G_x}$，即${(g^{-1}h)\cdot x=x}$。

两边用$g$挪，由 (2)、(1)，得${h\cdot x=g\cdot x}$。反过来，在${h\cdot x=g\cdot x}$两边用$g^{-1}$挪，又得${(g^{-1}h)\cdot x=x}$。所以${gG_x=hG_x}$当且仅当${g\cdot x=h\cdot x}$。

从左往右读，像不依赖代表元的选取，这个对应是:term[良定义]{id="math.abstract-algebra.well-defined"}的（well-defined）。从右往左读，它是单射（injective）。轨道的元素都写得成$g\cdot x$，所以它是满射（surjective）。

$G$有限时，由:term[拉格朗日定理]{id="math.abstract-algebra.lagrange-theorem"}（Lagrange's theorem）的[式子](lesson:math.abstract-algebra.cosets-lagrange#thm-lagrange)，${|G|=[G:G_x]\cdot|G_x|}$，即得。
:::

回到开头的骰子。哪一面都能转到顶上，顶面的轨道有 6 个面。

顶面不动时，骰子的中心、顶面的中心都不动，只能绕过这两点的竖直轴转。转的角度是$90^\circ$的倍数，所以${|G_x|=4}$。于是${|G|=6\times4=24}$：立方体恰有 24 个旋转。

摆法也是 24 种。每种摆法都由开始的摆法转一个旋转得到。两个旋转摆出的样子相同时，先做一个、再倒着做另一个，每一面都回到原处。这个旋转不动顶面，只能绕竖直轴转，再不动前面就只能是不转，所以两个旋转相同。

## 几何图像

![三个一样的立方体并排，画成斜着看的样子，看不见的三条棱画成虚线。每个立方体上画着一条强调色的直线穿过它的中心。左边的直线竖直地穿过顶面的中心和底面的中心，顶面涂成浅的强调色，下面写着：过两个面心，转 90 度的倍数，顶面的稳定子 4 个，6 个面乘 4 等于 24。中间的直线穿过左前上方的顶点和右后下方的顶点，那个左前上方的顶点画成强调色的圆点，下面写着：过两个顶点，转 120 度的倍数，顶点的稳定子 3 个，8 个顶点乘 3 等于 24。右边的直线穿过前面上方那条棱的中点和后面下方那条棱的中点，前面上方的那条棱画成强调色的粗线，下面写着：过两条棱的中点，只能转 180 度，棱的稳定子 2 个，12 条棱乘 2 等于 24](cube-axes.svg)

三个立方体各画了一条转轴。左图的轴不动顶面，中图的轴不动强调色的顶点。右图的轴不动强调色的那条棱，只把它两端对调。

每幅图下面，都是:term[轨道]{id="math.abstract-algebra.orbit"}的元素个数乘:term[稳定子]{id="math.abstract-algebra.stabilizer"}的元素个数。三种算法都得 24，见例 1。

## 例题

### 例 1　骰子的旋转，换两种数法

用顶点、棱再数一遍立方体的旋转，并按转轴把 24 个旋转分类。

**为什么想到这么做**：:term[轨道-稳定子定理]{id="math.abstract-algebra.orbit-stabilizer-theorem"}对每个点都成立。换一个点，:term[轨道]{id="math.abstract-algebra.orbit"}和:term[稳定子]{id="math.abstract-algebra.stabilizer"}都会变，乘积却总是$|G|$。

**推导**：取顶面的一个顶点$v$。任一个顶点，先把它所在的某一面转到顶上，再绕竖直轴转，就到了$v$的位置。所以轨道有 8 个顶点。

不动$v$的旋转，轴过$v$和骰子的中心，它把过$v$的三条棱轮流换位。所以只能转$120^\circ$的 0 到 2 倍，稳定子有 3 个元素，${8\times3=24}$。

再取一条棱，12 条棱都能转到它的位置。不动这条棱的旋转，除了不转，只有绕过它的中点和对棱中点的轴转$180^\circ$，两端对调。${12\times2=24}$：轨道越大，稳定子越小，乘积不变。

按转轴分类：过面心的轴有 3 条，各有转$90^\circ$、$180^\circ$、$270^\circ$三个，共 9 个。过顶点的轴有 4 条，各 2 个，共 8 个。过棱中点的轴有 6 条，各 1 个，共 6 个。连同不转，${1+9+8+6=24}$，又对上了。

## 常见误区

- 「:term[轨道]{id="math.abstract-algebra.orbit"}的元素个数就是$|G|$。」不对：骰子顶面的轨道只有 6 个面，而立方体的旋转有 24 个。由:term[轨道-稳定子定理]{id="math.abstract-algebra.orbit-stabilizer-theorem"}，$G$有限时两者相等，当且仅当$x$的:term[稳定子]{id="math.abstract-algebra.stabilizer"}只有$e$。
- 「同一条轨道上的点，稳定子相同。」不对：顶面的稳定子绕竖直轴转，前面的稳定子绕前后方向的轴转，是两个不同的:term[子群]{id="math.abstract-algebra.subgroup"}。它们只是一样大，由轨道-稳定子定理，都有${24\div6=4}$个元素。
