---
id: math.topology.quotient-spaces
title: |
  商空间
goal: |
  会由等价关系写出商拓扑，并用自然映射判断从商空间出发的映射是否连续。
prerequisites: [math.topology.continuous-maps, math.logic-sets.number-constructions]
minutes: 34
summary: |
  商空间里$U$开当且仅当$q^{-1}(U)$开；$g$连续当且仅当${g\circ q}$连续。
status: reviewed
---

## 这一节要回答的问题

$0.99$和$0.01$在实数轴上隔得不近。把相差整数的点都看成同一个点，它们就挨在一起，粘出一个圆周。把相差有理数的点都看成同一个点，粘出来的又是什么？[等价关系与商集](lesson:math.logic-sets.equivalence-relations)里的商集（quotient set）只是集合，怎样规定它的:term[开集]{id="math.topology.open-set"}（open set），才说得清粘出来的样子？

## 讲解

### 自然映射

在$\R$上规定${s\sim t}$当且仅当${s-t\in\Z}$，这是等价关系（equivalence relation）。$0.3$和$1.3$在同一个等价类（equivalence class）里，粘成商集$\R/\Z$的同一个点。

::anchor{id="def-natural-map"}
设$\sim$是集合$X$上的等价关系。映射${q:X\to X/{\sim}}$，${q(x)=[x]}$，把每个元素送到它所在的等价类，叫作$\sim$的:term[自然映射]{id="math.topology.natural-map"}（natural map）。

为什么起名：这一节要靠它把商集上的事拉回$X$。[用等价类构造整数](lesson:math.logic-sets.number-constructions)的几何图像用过它，没有起名。它总是满射（surjective）：每个类$[x]$都是$q(x)$。

边界情况：$\sim$就是相等时，$q$是双射（bijection）。全体只有一类时，$q$是常值映射（constant map）。

### 商拓扑

$X$有了:term[拓扑]{id="math.topology.topology"}（topology），商集$X/{\sim}$还没有。粘起来以后$U$开不开，自然的判法是把它摊回$X$，看$q^{-1}(U)$。

::anchor{id="def-quotient-topology"}
设$X$是:term[拓扑空间]{id="math.topology.topological-space"}（topological space），$\sim$是$X$上的等价关系，$q$是:term[自然映射]{id="math.topology.natural-map"}。$X/{\sim}$的子集$U$，当$q^{-1}(U)$是$X$的:term[开集]{id="math.topology.open-set"}时算作开集；这样的$U$全体叫作$X/{\sim}$上的:term[商拓扑]{id="math.topology.quotient-topology"}（quotient topology），$X/{\sim}$配上它叫作:term[商空间]{id="math.topology.quotient-space"}（quotient space），仍记作$X/{\sim}$。

为什么这样定义：粘起来不该把挨着的点撕开，$q$得:term[连续]{id="math.topology.continuous-map"}（continuous）。所以$q^{-1}(U)$不开的$U$不能算开集。

其余的$U$全算开集，因为开集少了也不行。只取$\varnothing$和整个商集，$q$照样连续，可$\R/\Z$就成了一团，看不出圆周。开集留得越多，商空间留下的远近就越多。

边界情况：等价关系就是相等时，$q$是:term[同胚]{id="math.topology.homeomorphism"}（homeomorphism），商空间和$X$只差名字。全体只有一类时，商空间只有一点。

::anchor{id="thm-quotient-topology"}
**定理**　商拓扑是$X/{\sim}$上的拓扑，$q$对它连续；$X/{\sim}$上使$q$连续的拓扑，其中的开集都是商拓扑的开集。

:::proof
**证明**：${q^{-1}(\varnothing)=\varnothing}$，${q^{-1}(X/{\sim})=X}$，都是开集。原像（preimage）保持并、交（见[像与原像](lesson:math.logic-sets.image-preimage#thm-preimage-operations)），所以商拓扑里任意多个成员的并、有限个成员的交，原像仍是开集。$q$连续就是定义本身。

设拓扑$\mathcal T'$使$q$连续。${U\in\mathcal T'}$时$q^{-1}(U)$是开集，所以$U$在商拓扑里。
:::

读法：商拓扑是使$q$连续的拓扑里开集最多的一个。

### 从商空间出去的映射

$\R/\Z$上，${[t]\mapsto\cos2\pi t}$换代表元（representative）不变，是良定义的（well-defined，见[用等价类构造整数](lesson:math.logic-sets.number-constructions#def-well-defined)）。它:term[连续]{id="math.topology.continuous-map"}吗？

::anchor{id="thm-quotient-continuity"}
**定理**　设$X/{\sim}$是:term[商空间]{id="math.topology.quotient-space"}，$Z$是:term[拓扑空间]{id="math.topology.topological-space"}，${g:X/{\sim}\to Z}$。$g$连续，当且仅当${g\circ q:X\to Z}$连续。

:::proof
**证明**：对$Z$的:term[开集]{id="math.topology.open-set"}$W$，${(g\circ q)^{-1}(W)=q^{-1}(g^{-1}(W))}$（见[连续映射与同胚](lesson:math.topology.continuous-maps#thm-composition)）。$g$连续时，${g\circ q}$是两个连续映射的复合，连续。反过来，${g\circ q}$连续时，$q^{-1}(g^{-1}(W))$总是开集，由:term[商拓扑]{id="math.topology.quotient-topology"}的定义，$g^{-1}(W)$是开集。
:::

读法：从商空间出去的映射，拉回原空间查连续。${[t]\mapsto\cos2\pi t}$拉回去是连续函数$\cos2\pi t$，所以它连续。

::anchor{id="thm-induced-map"}
**定理**　设$X$、$Z$是拓扑空间，${f:X\to Z}$连续，并且${x\sim x'}$时${f(x)=f(x')}$。规定${\bar f([x])=f(x)}$，则$\bar f$是良定义的，${\bar f:X/{\sim}\to Z}$连续，并且${\bar f\circ q=f}$。

:::proof
**证明**：同一类里换代表元，$f$的值不变，所以$\bar f$是良定义的。对每个$x$，${\bar f(q(x))=\bar f([x])=f(x)}$，即${\bar f\circ q=f}$。$f$连续，由拉回原空间查连续的定理，$\bar f$也连续。
:::

读法：在每一类上取同一个值的连续映射，诱导出商空间上的连续映射。反过来，商空间上的连续映射$g$，就是由连续的${g\circ q}$诱导的。所以从商空间出去的连续映射，和在每一类上取同一个值的连续映射一个对一个。

### 圆周与有理数

${p(t)=(\cos2\pi t,\sin2\pi t)}$把$\R$一圈圈绕到圆周上，在每一类上取同一个值。

::anchor{id="thm-circle-quotient"}
**定理**　${S^1=\{(x,y):x^2+y^2=1\}}$当作$\R^2$的:term[子空间]{id="math.topology.subspace"}（subspace）。${p(t)=(\cos2\pi t,\sin2\pi t)}$诱导的${\bar p:\R/\Z\to S^1}$是:term[同胚]{id="math.topology.homeomorphism"}。

:::proof
**证明**：由[连续映射与同胚](lesson:math.topology.continuous-maps#def-homeomorphism)同胚定义后面的反例，$p$:term[连续]{id="math.topology.continuous-map"}。余弦、正弦以$2\pi$为周期，圆周上一点又定出它的角，只差$2\pi$的整数倍。所以${p(s)=p(t)}$当且仅当${s-t\in\Z}$。

由诱导映射的定理，$\bar p$良定义、连续。由上一句，$\bar p$是单射（injective）。$p$是满射，所以$\bar p$也是。

还要证$\bar p$把:term[开集]{id="math.topology.open-set"}送成开集，这就是$\bar p^{-1}$连续。设$U$是$\R/\Z$的开集。$q$是满射，所以${\bar p(U)=p(q^{-1}(U))}$。

$q^{-1}(U)$是$\R$的开集，每一点都有一个:term[开球]{id="math.topology.open-ball"}（open ball）含于它。半径取得小于$\frac12$，这个开球就是长不到$1$的开区间。所以$q^{-1}(U)$是含于它、长不到$1$的开区间全体的并。

设开区间的中点是$m$、长是${\ell<1}$，它被$p$送成一段开弧。圆周上每一点都是某个${|t-m|\le\frac12}$的$p(t)$，对这样的$t$，

$$
d_2\bigl(p(t),p(m)\bigr)=\sqrt{2-2\cos2\pi(t-m)}=2\bigl|\sin\pi(t-m)\bigr|
$$

随$|t-m|$增大。所以到$p(m)$的距离小于$2\sin\frac{\pi\ell}2$，就是$t$落在那个开区间里。这段弧正是$S^1$里的开球$B\bigl(p(m),2\sin\frac{\pi\ell}2\bigr)$，是开集。

$\bar p(U)$是这些弧的并，也是开集。
:::

读法：粘完以后$0.99$和$0.01$真的挨在一起，$\R/\Z$就是圆周。抽象代数证过它和:term[圆周群]{id="math.abstract-algebra.circle-group"}（circle group）同构（见[同态基本定理](lesson:math.abstract-algebra.isomorphism-theorems#thm-r-mod-z)），那里管加法，这里管远近。

把相差有理数的点看成同一个点，是[等价关系与商集](lesson:math.logic-sets.equivalence-relations)例 2 的关系，结果大不一样。

::anchor{id="thm-real-mod-rationals"}
**定理**　在$\R$上规定${s\sim t}$当且仅当${s-t\in\Q}$，:term[商空间]{id="math.topology.quotient-space"}$\R/{\sim}$的:term[商拓扑]{id="math.topology.quotient-topology"}是:term[平凡拓扑]{id="math.topology.trivial-topology"}（trivial topology）。

:::proof
**证明**：设$U$是非空的开集。$q^{-1}(U)$是$\R$的非空开集，含一个开区间$(a,b)$。任取${x\in\R}$，由[阿基米德性质](lesson:math.analysis.completeness#def-archimedean)（Archimedean property），有正整数${n>\frac1{b-a}}$。记$\lfloor y\rfloor$为不超过$y$的最大整数，令${k=\lfloor n(a-x)\rfloor+1}$，则

$$
n(a-x)<k\le n(a-x)+1<n(b-x) .
$$

所以有理数$\frac kn$落在$(a-x,b-x)$里。$x+\frac kn$和$x$等价，又落在$(a,b)$里。$x$是任取的，所以$q^{-1}(U)$含每一类的点。

${y'\sim y}$时${q(y')=q(y)}$，所以$q^{-1}(U)$由整类组成。它含每一类的点，只能是$\R$，所以$U$是整个商空间。
:::

读法：一个开区间就碰到所有的类。这个商空间里，含一点的开集只有整个空间。它不是:term[豪斯多夫空间]{id="math.topology.hausdorff-space"}（Hausdorff space），哪两点都分不开。

## 几何图像

![上图：数轴上标着 0 到 3，t、t + 1、t + 2 三个强调色的圆点，一个标着 p 的箭头指向右边的圆周，圆周上一个强调色的圆点标着 p(t)；数轴上 2 和 3 之间有一小段另一种颜色的开区间，两端是空心圈，圆周左上方同色的一段开弧是它的像，弧的两端也是空心圈，以弧的中点为中心画了一个虚线圆，标着开球，它在圆周上截出的正是这段弧。下图：一条数轴上标出开区间 (a, b)，两端是空心圈，区间里画着三种记号的点，圆点、方块、三角各是一类，写着每一类在 (a, b) 里都有点](quotient.svg)

上图看相差整数的关系：强调色的$t$、$t+1$、$t+2$是同一类，被送到圆周上同一点。长不到$1$的开区间被送成一段开弧。以弧的中点为中心的虚线圆是$\R^2$的:term[开球]{id="math.topology.open-ball"}，截出的正好是这段弧，所以开弧是$S^1$的:term[开集]{id="math.topology.open-set"}。下图看相差有理数的关系：不管$(a,b)$多短，每一类都有点落在里面，图上只画了三类。

## 例题

### 例 1　到原点距离相同的点

[等价关系与商集](lesson:math.logic-sets.equivalence-relations)例 1 把$\R^2$上到原点距离相同的点看成一样，求过商集。证明这个:term[商空间]{id="math.topology.quotient-space"}与$[0,+\infty)$:term[同胚]{id="math.topology.homeomorphism"}，后者当作$\R$的:term[子空间]{id="math.topology.subspace"}。

**为什么想到这么做**：每一类是以原点为圆心的圆，到原点的距离在每一类上不变。从每个圆上挑出$x$轴正半轴上那一点，就能直接写出逆映射。逆映射写得出来又:term[连续]{id="math.topology.continuous-map"}，就不用像讲解里证圆周那样去查:term[开集]{id="math.topology.open-set"}了。

**推导**：记${|x|=d_2(x,0)}$。由:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality），${\bigl||x|-|y|\bigr|\le d_2(x,y)}$，所以${f(x)=|x|}$是连续映射（continuous map）。它在每一类上取同一个值，诱导出连续的$\bar f$。${|x|=|y|}$只在${x\sim y}$时成立，所以$\bar f$是单射。

令${g(r)=q((r,0))}$。${r\mapsto(r,0)}$保持距离，$q$也连续，所以$g$连续。

两个复合是${\bar f(g(r))=r}$和${g(\bar f([x]))=[x]}$。后者成立，因为$(|x|,0)$和$x$到原点一样远。所以$\bar f$是双射，$g$是它的逆，$\bar f$是同胚。

每个同心圆粘成一点，按半径排开，就是一条射线。

### 例 2　把一段缩成一点

$[0,1]$上，把$[0,\frac12]$的点都看成同一点$*$，其余各点自成一类。证明这个:term[商空间]{id="math.topology.quotient-space"}与$[\frac12,1]$:term[同胚]{id="math.topology.homeomorphism"}，后者当作$\R$的:term[子空间]{id="math.topology.subspace"}。

**为什么想到这么做**：左半段成了一点，右半段照旧，粘出来的应当像$[\frac12,1]$。$*$就是左端点$\frac12$。把左半段都推到$\frac12$、右半段不动，正好在每一类上取同一个值。逆映射和例 1 一样借$q$写出。

**推导**：令${f(x)=\max\{x,\frac12\}}$。取较大的数不会把两个数拉远，${|f(x)-f(y)|\le|x-y|}$，所以$f$:term[连续]{id="math.topology.continuous-map"}。它在$[0,\frac12]$上恒为$\frac12$，诱导出连续的$\bar f$。

不同的类上$f$的值不同，所以$\bar f$是单射。$f$又取遍$[\frac12,1]$，$\bar f$也是满射。

令${g(y)=q(y)}$，${\frac12\le y\le1}$。$g$是包含映射（inclusion map）和$q$的复合，包含映射连续（见[连续映射与同胚](lesson:math.topology.continuous-maps)），所以$g$连续。

两个复合是${\bar f(g(y))=y}$和${g(\bar f([x]))=[x]}$。后者在${x\le\frac12}$时两边都是$*$。所以$\bar f$是同胚。

缩掉的一段成了端点$\frac12$。比$\frac12$稍大的点，在商空间里仍挨着$*$，粘起来没有把它们撕开。

## 常见误区

- 「从:term[商空间]{id="math.topology.quotient-space"}出去的规定，只要良定义，就:term[连续]{id="math.topology.continuous-map"}。」不对：例 2 的商空间上，令${g(*)=0}$，在其余各点取$1$，这是良定义的。可${g\circ q}$在$\frac12$右边跳了一下，$g$不连续：良定义只管映射有没有，连续要拉回原空间另查。
- 「诱导出的$\bar f$是连续的双射，商空间就与$Z$:term[同胚]{id="math.topology.homeomorphism"}。」不对：$[0,1)$上取相等作等价关系，商空间与它同胚。$p$诱导出到$S^1$的连续双射，[连续映射与同胚](lesson:math.topology.continuous-maps)讲过，它的逆不连续。所以讲解证$\R/\Z$是圆周时，还另证了$\bar p^{-1}$连续。
