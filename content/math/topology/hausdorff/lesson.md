---
id: math.topology.hausdorff
title: |
  豪斯多夫空间
goal: |
  会判断空间是否豪斯多夫，并知道在豪斯多夫空间里点列的极限唯一。
prerequisites: [math.topology.closure-interior, math.topology.metric-convergence]
minutes: 33
summary: |
  豪斯多夫空间：不同的两点有不相交的邻域，点列至多有一个极限。
status: reviewed
---

## 这一节要回答的问题

从数轴上拿掉 0，在缺口处放回两个点$0_1$、$0_2$。它们一上一下，哪一个都紧挨着两边的数。点列$1,\frac12,\frac13,\dots$一路靠过去，它趋于哪一个？

:term[度量空间]{id="math.topology.metric-space"}（metric space）里不会有这种难处。:term[收敛]{id="math.topology.convergent-sequence"}（converge）的点列（sequence）只有一个:term[极限]{id="math.topology.sequence-limit"}（limit）。两点之间有距离，用距离的一半就能把它们分开，见[度量空间中的收敛](lesson:math.topology.metric-convergence#thm-limit-unique)。

一般的:term[拓扑空间]{id="math.topology.topological-space"}（topological space）里没有距离。「趋于」还说得出来，极限还只有一个吗？要给空间补上一条什么，才保证它唯一？

## 讲解

### 拓扑空间里的收敛

[度量空间中的收敛](lesson:math.topology.metric-convergence#thm-limit-balls)证过，${x_n\to x}$就是$x$的每个:term[开球]{id="math.topology.open-ball"}（open ball）都装得下点列从某一项起的全部项。开球换成:term[邻域]{id="math.topology.neighborhood"}（neighborhood），就不用距离了。

::anchor{id="def-topological-convergence"}
设$\{x_n\}$是:term[拓扑空间]{id="math.topology.topological-space"}$X$里的点列，${x\in X}$。如果$x$的每个邻域都装得下$\{x_n\}$从某一项起的全部项，就说$\{x_n\}$:term[收敛]{id="math.topology.convergent-sequence"}（converge）于$x$，$x$是它的一个:term[极限]{id="math.topology.sequence-limit"}，记作${x_n\to x}$。

读法：不管$x$的邻域多小，点列从某一项起都留在里面。

为什么可以这样定义：在:term[度量空间]{id="math.topology.metric-space"}里，它和原来的说法一样。$x$的每个邻域里都有$x$的一个开球，开球自己又是邻域。

查的时候，只看含$x$的:term[开集]{id="math.topology.open-set"}（open set）就行。每个邻域里都有一个含$x$的开集，而含$x$的开集自己就是邻域。

边界情况：极限可以不止一个。:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology）里，含$x$的开集只有$X$，所以每个点列都收敛于每一点。

### 豪斯多夫空间

数学分析证过数列的极限唯一，见[收敛数列的基本性质](lesson:math.analysis.limit-properties#thm-limit-unique)。取两个数距离的一半作$\varepsilon$，两个$\varepsilon$邻域就没有公共部分。真正用到的，只是两个点各有一个:term[邻域]{id="math.topology.neighborhood"}，彼此不相交（disjoint）。

::anchor{id="def-hausdorff-space"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}。如果对任意两个不同的点${x,y\in X}$，都有$x$的邻域$N$和$y$的邻域$N'$，使${N\cap N'=\varnothing}$，就说$X$是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space，也叫$T_2$空间），也说$X$是豪斯多夫的。

读法：任意两个不同的点，都能各圈一块地，互不相交。

为什么这样定义：两点能用不相交的邻域隔开，点列就不能同时往两处去。豪斯多夫（Felix Hausdorff）最早定义拓扑空间时，就写进了这一条。

邻域换成:term[开集]{id="math.topology.open-set"}也一样，因为两个邻域里各有一个含那一点的开集。边界情况：只有一点的空间是豪斯多夫的，没有两点要查。

::anchor{id="thm-metric-hausdorff"}
**定理**　:term[度量空间]{id="math.topology.metric-space"}都是豪斯多夫空间。

:::proof
**证明**：设${x\ne y}$，令${r=\frac{d(x,y)}2}$，它大于 0。假如:term[开球]{id="math.topology.open-ball"}$B(x,r)$和$B(y,r)$有公共点$z$，由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），

$$
d(x,y)\le d(x,z)+d(z,y)<2r=d(x,y) ,
$$

矛盾。所以这两个开球是不相交的邻域。
:::

读法：只要有距离，两点就隔得开。换句话说，有两点隔不开的空间，它的开集不可能由哪种距离得来。

::anchor{id="thm-limit-unique"}
**定理**　豪斯多夫空间里，点列至多有一个:term[极限]{id="math.topology.sequence-limit"}。

:::proof
**证明**：假如${x_n\to x}$，又${x_n\to y}$，而${x\ne y}$。给两点各取一个邻域$N$、$N'$，使它们不相交。

从某一项起${x_n\in N}$，也从某一项起${x_n\in N'}$。同时满足两者的项属于${N\cap N'}$，可这是空集，矛盾。
:::

读法：圈开了两块地，点列不能从某一项起既全在这一块，又全在那一块。

所以豪斯多夫空间里可以写$\lim_{n\to\infty}x_n$。数学分析里极限唯一，靠的正是$\R$是豪斯多夫的。

[用幂级数定义指数函数与对数](lesson:math.analysis.exp-log-construction#def-e)把乘方从有理数次幂连续地延拓到无理数次幂。延拓只有一种，因为两个连续函数（continuous function）在$\Q$上相等，就处处相等，见第 6 题。那里用的也是豪斯多夫。

::anchor{id="thm-finite-closed"}
**定理**　豪斯多夫空间里，有限集（finite set）都是:term[闭集]{id="math.topology.closed-set"}（closed set）。

:::proof
**证明**：$\varnothing$是闭集。非空有限集是有限个$\{x\}$的并，由[拓扑空间](lesson:math.topology.topological-spaces#thm-closed-sets)，只要证每个$\{x\}$是闭集。

设${y\ne x}$，则$y$有不含$x$的邻域。所以${X\setminus\{x\}}$是它每一点的邻域，由[闭包、内部与边界](lesson:math.topology.closure-interior#thm-open-neighborhood)，它是开集。
:::

读法：单独一点总是闭的。证明只用到别的点都有不含$x$的邻域，没有用到两点的邻域互不相交。

::anchor{id="def-t1-space"}
设$X$是拓扑空间。如果$X$的每个$\{x\}$都是闭集，就说$X$是$T_1$空间（$T_1$ space）。

读法：照上面的证明，$\{x\}$是闭集，就是别的点都有一个不含$x$的邻域。这比隔开两点的要求低，两点的邻域可以相交。

反例：至少两点的:term[平凡拓扑]{id="math.topology.trivial-topology"}里，$\{x\}$不是闭集。$T_1$空间也不一定是豪斯多夫的，见下面的:term[余有限拓扑]{id="math.topology.cofinite-topology"}（cofinite topology）。

### 不是豪斯多夫的空间

至少两点的:term[平凡拓扑]{id="math.topology.trivial-topology"}不是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}。非空的:term[开集]{id="math.topology.open-set"}只有$X$，哪两点都隔不开。

无限集（infinite set）$X$取:term[余有限拓扑]{id="math.topology.cofinite-topology"}也不是。[拓扑空间](lesson:math.topology.topological-spaces#thm-cofinite-topology)一节证过，这时两个非空开集总相交：它们的补集（complement）都是有限集，并起来盖不住$X$。可它的有限集都是:term[闭集]{id="math.topology.closed-set"}，可见$T_1$还不够。

例如在$\N$上取余有限拓扑，看点列${x_n=n}$。含$x$的开集只缺有限个数，从某一项起的$n$都在里面。所以它:term[收敛]{id="math.topology.convergent-sequence"}于每一点。这个:term[拓扑]{id="math.topology.topology"}（topology）也就不来自任何:term[度量]{id="math.topology.metric"}（metric）。

为什么要在意：微分几何的:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold）要求[每一点附近都像$\R^n$](lesson:math.differential-geometry.manifolds#def-smooth-manifold)。这一条保证不了豪斯多夫，例 2 就是反例。所以那里的定义另外写上了豪斯多夫。

## 几何图像

![左图画两个圆点 x、y，连着一条线段，以它们为中心各画一个虚线圆，半径 r 都是两点距离的一半，两个圆只在线段的中点相接、没有重叠，下面写着 r 等于 d(x, y) 除以 2，两个开球不相交。右图是一条横线，中间断开一个小口，断口正上方有一个圆点 0₁，正下方有一个圆点 0₂；一条向上拱的弧线经过 0₁，两端落在横线上断口两侧较远的地方，一条向下弯的弧线经过 0₂，两端落在断口两侧较近的地方，两条弧共同管着的那两小段横线用强调色加粗；断口右边的横线上有一串越来越密的圆点，向断口靠近；下面写着例 2 里 0₁、0₂ 隔不开，加粗的部分两个开集都含有](two-origins.svg)

左图：:term[度量空间]{id="math.topology.metric-space"}里，半径取两点距离的一半，两个:term[开球]{id="math.topology.open-ball"}不相交。

右图是例 2 的空间。上面的弧线把$0_1$连到横线上断口两侧的一段，表示含$0_1$的:term[开集]{id="math.topology.open-set"}都包含这样一段。下面的弧线对$0_2$也是这样。两段总有重合的部分（加粗），怎么取都分不开。

右边的圆点是点列$\frac1n$，它同时:term[收敛]{id="math.topology.convergent-sequence"}于$0_1$和$0_2$。

## 例题

### 例 1　三点空间

${X=\{a,b,c\}}$的:term[开集]{id="math.topology.open-set"}是下面五个：

$$
\varnothing,\quad\{a\},\quad\{b\},\quad\{a,b\},\quad X .
$$

$X$是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}吗？点列$a,b,a,b,\dots$:term[收敛]{id="math.topology.convergent-sequence"}于哪些点？

**为什么想到这么做**：隔不隔得开、收不收敛，都只看含那一点的开集。

**推导**：先看隔不隔得开。含$c$的开集只有$X$，它和$\{a\}$相交。所以$a$、$c$隔不开，$X$不是豪斯多夫的。

再看点列。$a$有开集$\{a\}$，它装不下$b$。$b$在点列里一再出现，所以点列不收敛于$a$，同理也不收敛于$b$。含$c$的开集只有$X$，全部项都在里面，所以点列收敛于$c$。

这个点列恰有一个:term[极限]{id="math.topology.sequence-limit"}，空间却不是豪斯多夫的。看一个点列，查不出两点隔不隔得开。

### 例 2　有两个原点的直线

$X$由非零实数和另外两个点$0_1$、$0_2$组成。对${\varepsilon>0}$，令${I_\varepsilon=(-\varepsilon,0)\cup(0,\varepsilon)}$。规定${U\subseteq X}$是:term[开集]{id="math.topology.open-set"}，当且仅当下面两条都成立：

- $U$里的每个非零实数$x$，都有一个以它为中点的开区间，其中的非零实数都属于$U$。
- 只要含有两个原点中的一个，$U$就包含某一个$I_\varepsilon$。

证明这些$U$组成:term[拓扑]{id="math.topology.topology"}，$X$不是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}。

**为什么想到这么做**：两条规定都是「这一点有一小段在$U$里」，照[开集与闭集](lesson:math.topology.open-closed-sets#thm-open-sets)的证法验证。隔不隔得开，要查的是$0_1$、$0_2$。

**推导**：先证它们组成拓扑。$\varnothing$、$X$合乎规定。并里的一点，有一小段在其中某个$U$里，也就在并里。有限交里的一点，在每个$U$里各有一小段，取其中最短的，它就在交里。

再证$0_1$、$0_2$隔不开。含$0_1$的开集包含某个$I_\varepsilon$。含$0_2$的开集包含某个$I_\delta$。两者都包含较小的那一个，所以总相交。

这就回答了开头的问题。含$0_1$的开集包含某个$I_\varepsilon$，也就装得下从某一项起的$\frac1n$。所以点列趋于$0_1$。对$0_2$也一样，它同时趋于两个点。

单看一点附近，却看不出毛病。$X$里不含$0_2$的开集，只要把$0_1$读作 0，就正是实数轴上的开集。$0_1$、$0_2$对调也一样。所以$X$每一点附近都和$\R$一样。

## 常见误区

- 「每个点列至多有一个:term[极限]{id="math.topology.sequence-limit"}，这是:term[收敛]{id="math.topology.convergent-sequence"}的定义里就有的。」不对：:term[平凡拓扑]{id="math.topology.trivial-topology"}里点列收敛于每一点。要保证至多一个，得给空间加条件，:term[豪斯多夫]{id="math.topology.hausdorff-space"}就够了。
- 「有限集都是:term[闭集]{id="math.topology.closed-set"}的空间，就是豪斯多夫空间。」不对：无限集上的:term[余有限拓扑]{id="math.topology.cofinite-topology"}里，有限集都是闭集，两个不同的点却隔不开。
- 「每一点附近都和$\R$一样的空间，也就和$\R$一样是豪斯多夫的。」不对：例 2 的每一点附近都和$\R$一样，$0_1$、$0_2$却隔不开。豪斯多夫说的是任意两点，只看每一点附近查不出来。
