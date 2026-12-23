---
id: math.topology.hausdorff
title: |
  豪斯多夫空间
goal: |
  会判断空间是否豪斯多夫，并知道在豪斯多夫空间里点列的极限唯一。
prerequisites: [math.topology.closure-interior, math.topology.metric-convergence]
minutes: 24
summary: |
  豪斯多夫空间：不同的两点有不相交的邻域，点列至多有一个极限。
status: reviewed
---

## 这一节要回答的问题

:term[度量空间]{id="math.topology.metric-space"}（metric space）里，:term[收敛]{id="math.topology.convergent-sequence"}（converge）的点列（sequence）只有一个:term[极限]{id="math.topology.sequence-limit"}（limit），证明靠的是用两点距离的一半把两点分开（见[度量空间中的收敛](lesson:math.topology.metric-convergence#thm-limit-unique)，实数的情形见[数列的极限](lesson:math.analysis.sequences-limits)第 7 题）。一般的:term[拓扑空间]{id="math.topology.topological-space"}（topological space）里没有距离，「趋于」还说得出来，极限还只有一个吗？要给空间补上一条什么，才保证它唯一？

## 讲解

### 拓扑空间里的收敛

[度量空间中的收敛](lesson:math.topology.metric-convergence#thm-limit-balls)证过，$x_n\to x$就是$x$的每个:term[开球]{id="math.topology.open-ball"}（open ball）都装得下点列从某一项起的全部项。开球换成:term[邻域]{id="math.topology.neighborhood"}（neighborhood），就不用距离了。

::anchor{id="def-topological-convergence"}
设$\{x_n\}$是:term[拓扑空间]{id="math.topology.topological-space"}$X$里的点列，$x\in X$。如果$x$的每个邻域都装得下$\{x_n\}$从某一项起的全部项，就说$\{x_n\}$:term[收敛]{id="math.topology.convergent-sequence"}（converge）于$x$，$x$是它的一个:term[极限]{id="math.topology.sequence-limit"}，记作$x_n\to x$。

为什么这样定义：$x$的邻域都包含含$x$的:term[开集]{id="math.topology.open-set"}（open set），含$x$的开集又是邻域，所以只看含$x$的开集也行。:term[度量空间]{id="math.topology.metric-space"}里它们都含有$x$的开球，开球又是开集，所以和原来的说法一样。

边界情况：极限可以不止一个。:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology）里含$x$的开集只有$X$，每个点列都收敛于每一点。

### 豪斯多夫空间

数学分析证数列的极限唯一，取$\varepsilon=\frac{|L_1-L_2|}2$，两个$\varepsilon$邻域「恰好在中点相接、没有公共部分」（[收敛数列的基本性质](lesson:math.analysis.limit-properties)）。真正用到的只是两个点各有一个:term[邻域]{id="math.topology.neighborhood"}，彼此不相交（disjoint）。

::anchor{id="def-hausdorff-space"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}。如果对任意两个不同的点${x,y\in X}$，都有$x$的邻域$N$和$y$的邻域$N'$，使$N\cap N'=\varnothing$，就说$X$是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space，也叫$T_2$空间），也说$X$是豪斯多夫的。

为什么这样定义：两点能用不相交的邻域隔开，点列就不能同时往两处去；豪斯多夫（Felix Hausdorff）最早定义拓扑空间时就写进了这一条。邻域换成:term[开集]{id="math.topology.open-set"}也一样，$N$、$N'$里各有含$x$、含$y$的开集。边界情况：只有一点的空间是豪斯多夫的，没有两点要查。

::anchor{id="thm-metric-hausdorff"}
**定理**　:term[度量空间]{id="math.topology.metric-space"}都是豪斯多夫空间。

:::proof
**证明**：设$x\ne y$，$r=\frac{d(x,y)}2>0$。若有$z\in B(x,r)\cap B(y,r)$，由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），$d(x,y)\le d(x,z)+d(z,y)<2r=d(x,y)$，矛盾。所以:term[开球]{id="math.topology.open-ball"}$B(x,r)$、$B(y,r)$是不相交的邻域。
:::

::anchor{id="thm-limit-unique"}
**定理**　豪斯多夫空间里，点列至多有一个:term[极限]{id="math.topology.sequence-limit"}。

:::proof
**证明**：设$x_n\to x$，$x_n\to y$，$x\ne y$。取$x$、$y$的不相交的邻域$N$、$N'$，从某一项起$x_n\in N$，也从某一项起$x_n\in N'$，两者都满足的项属于$N\cap N'=\varnothing$，矛盾。
:::

所以豪斯多夫空间里可以写$\lim_{n\to\infty}x_n$。数学分析里极限唯一，靠的正是$\R$是豪斯多夫的；[用幂级数定义指数函数与对数](lesson:math.analysis.exp-log-construction#def-e)把乘方「连续地延拓到了无理数上」，延拓只有一种：两个连续函数（continuous function）在$\Q$上相等就处处相等，见第 6 题。

::anchor{id="thm-finite-closed"}
**定理**　豪斯多夫空间里，有限集（finite set）都是:term[闭集]{id="math.topology.closed-set"}（closed set）。

:::proof
**证明**：$\varnothing$是闭集；非空有限集是有限个$\{x\}$的并，由[拓扑空间](lesson:math.topology.topological-spaces#thm-closed-sets)只要看$\{x\}$。$y\ne x$时，$y$有不含$x$的邻域，所以$X\setminus\{x\}$是它每一点的邻域，由[闭包、内部与边界](lesson:math.topology.closure-interior#thm-open-neighborhood)是开集。
:::

::anchor{id="def-t1-space"}
设$X$是拓扑空间。如果$X$的每个$\{x\}$都是闭集，就说$X$是$T_1$空间（$T_1$ space）。

为什么起名：由上面的证明，$\{x\}$闭就是别的点都有不含$x$的邻域，比隔开两点的要求低。反例：至少两点的:term[平凡拓扑]{id="math.topology.trivial-topology"}里$\{x\}$不闭；$T_1$空间也不一定豪斯多夫，见下面的:term[余有限拓扑]{id="math.topology.cofinite-topology"}（cofinite topology）。

### 不是豪斯多夫的空间

至少两点的:term[平凡拓扑]{id="math.topology.trivial-topology"}不是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}，含$x$、含$y$的:term[开集]{id="math.topology.open-set"}都只有$X$。无限集（infinite set）$X$取:term[余有限拓扑]{id="math.topology.cofinite-topology"}也不是。[拓扑空间](lesson:math.topology.topological-spaces#thm-cofinite-topology)一节证过，两个非空开集总相交：补集（complement）的并有限，盖不住$X$。它的有限集却都是:term[闭集]{id="math.topology.closed-set"}，可见$T_1$还不够。

在$\N$上取余有限拓扑，$x_n=n$:term[收敛]{id="math.topology.convergent-sequence"}于每一点：含$x$的开集只缺有限个数，从某一项起的$n$都在里面。所以这个:term[拓扑]{id="math.topology.topology"}（topology）不来自:term[度量]{id="math.topology.metric"}（metric）。

为什么要在意：微分几何的:term[光滑流形]{id="math.differential-geometry.smooth-manifold"}（smooth manifold）要求[每一点附近都像$\R^n$](lesson:math.differential-geometry.manifolds#def-smooth-manifold)，这保证不了豪斯多夫，例 2 就是反例，所以定义里另外写上这一条。

## 几何图像

![左图画两个圆点 x、y，连着一条线段，以它们为中心各画一个虚线圆，半径 r 都是两点距离的一半，两个圆只在线段的中点相接、没有重叠，下面写着 r 等于 d(x, y) 除以 2，两个开球不相交。右图是一条横线，中间断开一个小口，断口正上方有一个圆点 0₁，正下方有一个圆点 0₂；一条向上拱的弧线经过 0₁，两端落在横线上断口两侧较远的地方，一条向下弯的弧线经过 0₂，两端落在断口两侧较近的地方，两条弧共同管着的那两小段横线用强调色加粗；断口右边的横线上有一串越来越密的圆点，向断口靠近；下面写着例 2 里 0₁、0₂ 隔不开，加粗的部分两个开集都含有](two-origins.svg)

左图：:term[度量空间]{id="math.topology.metric-space"}里，半径取两点距离的一半，两个:term[开球]{id="math.topology.open-ball"}不相交。右图是例 2 的空间：两条弧线把$0_1$、$0_2$各连到横线上断口两侧的一段，表示含$0_1$的:term[开集]{id="math.topology.open-set"}都包含某个$I_\varepsilon$，含$0_2$的开集都包含某个$I_\delta$，两段总有重合的部分（加粗），怎么取都分不开。右边的圆点是点列$\frac1n$，它同时:term[收敛]{id="math.topology.convergent-sequence"}于$0_1$和$0_2$。

## 例题

### 例 1　三点空间

$X=\{a,b,c\}$的:term[开集]{id="math.topology.open-set"}是$\varnothing$、$\{a\}$、$\{b\}$、$\{a,b\}$、$X$。$X$是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}吗？点列$a,b,a,b,\dots$:term[收敛]{id="math.topology.convergent-sequence"}于哪些点？

**为什么想到这么做**：隔不隔得开、收不收敛，都只看含那一点的开集。

**推导**：含$c$的开集只有$X$，它和$\{a\}$相交，所以$a$、$c$隔不开，$X$不是豪斯多夫的。$\{a\}$、$\{b\}$都装不下从某一项起的全部项，点列不收敛于$a$、$b$；含$c$的开集只有$X$，点列收敛于$c$。这个点列恰有一个:term[极限]{id="math.topology.sequence-limit"}，空间却不是豪斯多夫的。

### 例 2　有两个原点的直线

$X$由非零实数和另外两个点$0_1$、$0_2$组成。令$I_\varepsilon=(-\varepsilon,0)\cup(0,\varepsilon)$（$\varepsilon>0$）。规定${U\subseteq X}$是:term[开集]{id="math.topology.open-set"}，当且仅当：$U$里的非零实数$x$都有$\varepsilon>0$，使$(x-\varepsilon,x+\varepsilon)$里的非零实数都在$U$里；${0_i\in U}$（$i=1,2$）时有$\varepsilon>0$使${I_\varepsilon\subseteq U}$。证明这些$U$组成:term[拓扑]{id="math.topology.topology"}，$X$不是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}。

**为什么想到这么做**：规定都是「这一点有一小段在$U$里」，照[开集与闭集](lesson:math.topology.open-closed-sets#thm-open-sets)的证法验证；要查的是$0_1$、$0_2$。

**推导**：$\varnothing$、$X$合乎规定。属于并的点有一小段在其中某个$U$里，也就在并里；属于有限交的点，取各个$\varepsilon$中最小的。它们组成拓扑。含$0_1$、$0_2$的开集分别包含某个$I_\varepsilon$、$I_\delta$，都包含较小的那个，总相交，所以两点隔不开，$\frac1n$同时:term[收敛]{id="math.topology.convergent-sequence"}于两点。

把$0_1$读作$0$，$X$里不含$0_2$的开集正是$\R$的开集；$0_1$、$0_2$对调也一样，所以$X$每一点附近都和$\R$一样。

## 常见误区

- 「每个点列至多有一个:term[极限]{id="math.topology.sequence-limit"}，这是:term[收敛]{id="math.topology.convergent-sequence"}的定义里就有的。」不对：:term[平凡拓扑]{id="math.topology.trivial-topology"}里点列收敛于每一点。要保证至多一个，得给空间加条件，:term[豪斯多夫]{id="math.topology.hausdorff-space"}就够了。
- 「有限集都是:term[闭集]{id="math.topology.closed-set"}的空间，就是豪斯多夫空间。」不对：无限集上的:term[余有限拓扑]{id="math.topology.cofinite-topology"}，有限集都是闭集，两个不同的点却隔不开。
- 「每一点附近都和$\R$一样的空间，也就和$\R$一样是豪斯多夫的。」不对：例 2 的每一点附近都和$\R$一样，$0_1$、$0_2$却隔不开。豪斯多夫说的是任意两点，只看每一点附近查不出来。
