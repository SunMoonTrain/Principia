---
id: math.probability.vitali-set
title: |
  维塔利集
goal: |
  知道为什么不能给$[0,1)$的所有子集都定义一个平移不变、可数可加的「长度」。
prerequisites: [math.probability.probability-axioms, math.logic-sets.axiom-of-choice, math.logic-sets.equivalence-relations, math.logic-sets.countable-subsets]
minutes: 31
summary: |
  区间取原长、转动不变、可数可加的长度，定不到$[0,1)$的全部子集上。
status: reviewed
---

## 这一节要回答的问题

均匀的转盘转一圈记作$1$，指针停的位置用$[0,1)$里的数记。停在一段弧上的概率应当是弧长。一块区域整体转过一个角度，停在里面的概率应当不变。

这两条能不能对$[0,1)$的**每一个**子集（subset）都做到？做不到的话，概率论就不能把每个子集都当作事件（event），得先说清哪些子集才算。

## 讲解

### 首尾相接的平移

转盘转过$q$圈，$x$处的点转到$x+q$处。超过$1$的，从$0$接着数。

::anchor{id="def-circular-shift"}
设$0\le q<1$，$x\in[0,1)$。$x+q<1$时令$x\oplus q=x+q$，否则令$x\oplus q=x+q-1$。对$[0,1)$的子集$A$，把$A\oplus q=\{x\oplus q:x\in A\}$叫作$A$的首尾相接的平移（translation modulo 1）。

白话说：把$A$画在转盘上，整块转过$q$圈。

为什么这样定义：普通的平移会把集合推出$[0,1)$，首尾相接就不会。$x\mapsto x\oplus q$是$[0,1)$到自己的双射（bijection）。$q>0$时，再平移$1-q$就转回原处。边界情况：一个区间平移以后，可能不再是区间，见例 1。

### 想要的长度

::anchor{id="def-length-requirements"}
想给$[0,1)$的每个子集$A$规定一个实数$\ell(A)\ge0$，满足三条：(i) $0\le a<b\le1$时，$\ell\bigl([a,b)\bigr)=b-a$；(ii) 对每个子集$A$和每个$q\in[0,1)$，$\ell(A\oplus q)=\ell(A)$；(iii) $A_1,A_2,A_3,\dots$两两不相交（pairwise disjoint）时，$\ell\bigl(\bigcup_{n=1}^{\infty}A_n\bigr)=\sum_{n=1}^{\infty}\ell(A_n)$。

白话说：区间长度照旧，转一转不变，不重叠的一列拼起来相加。

为什么要这三条：均匀转盘的概率$P(A)$正该是这样的$\ell(A)$。(i) 取$a=0$、$b=1$就是:term[规范性]{id="math.probability.normalization"}（normalization）。(iii) 就是:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity），:term[非负性]{id="math.probability.nonnegativity"}（nonnegativity）写在了开头。所以问每个子集是否都有这样的概率，就是问这样的$\ell$在不在。

边界情况：(iii) 里取一列$\varnothing$，得$\ell(\varnothing)=0$，同[概率的公理](lesson:math.probability.probability-axioms#thm-empty-event)定理 1。于是有限个两两不相交的集合，$\ell$也相加。

### 差是有理数的类

在$[0,1)$上规定${x\sim y}$当且仅当${x-y\in\Q}$，它是等价关系（equivalence relation，验证同[等价关系与商集](lesson:math.logic-sets.equivalence-relations)例 2）。$x$所在的等价类（equivalence class）是$\{x\oplus q:q\in\Q\cap[0,1)\}$，即$x$转过各个有理数圈得到的数。由[等价关系与商集](lesson:math.logic-sets.equivalence-relations#thm-partition)里的定理，这些类两两不相交，并起来是$[0,1)$。

### 维塔利集

现在要从每一类里各取一个数。有理数那一类是$\Q\cap[0,1)$，可以取最小的$0$。别的类里都没有最小的数：这样的类里的$y$都大于$0$。$n$大到${\frac1n<y}$时，$y-\frac1n$也在这一类里，还更小。

所以「取最小的」这条规则用不上。别的能证明管用的规则也写不出来（集合论的公理不矛盾时，这是定理，这里不证）。

::anchor{id="def-vitali-set"}
上面的等价类都不空。由选择公理（axiom of choice，见[选择公理与佐恩引理](lesson:math.logic-sets.axiom-of-choice#def-axiom-of-choice)），它们组成的集族（family of sets）有选择函数（choice function）$f$，把每一类送到其中的一个数。$f$取到的数组成的集合$V\subseteq[0,1)$，叫作:term[维塔利集]{id="math.probability.vitali-set"}（Vitali set）。

白话说：每一类挑一个代表元（representative），全体代表元就是$V$。

为什么这样定义：每一类恰取一个，$V$的平移拷贝才不重不漏，见定理 1。维塔利（Giuseppe Vitali）1905 年用它证明了定理 2。各类两两不相交，所以$V$和每一类恰有一个公共元素。这就是策梅洛（Ernst Zermelo）说法里的那个集合。

所以$V$里不同的数之差都是无理数，$[0,1)$的每个数都和$V$里某个数相差有理数。[选择公理与佐恩引理](lesson:math.logic-sets.axiom-of-choice)例 1 要的正是这两条，那里在$\R$里用佐恩引理（Zorn's lemma）取。边界情况：$V$不唯一，某一类换一个数，就是另一个维塔利集。

### 拷贝铺满转盘

$\Q\cap[0,1)$能不重复、不遗漏地排成一列$q_1,q_2,q_3,\dots$（见[可数集的子集与有理数集](lesson:math.logic-sets.countable-subsets#thm-rationals-countable)）。

::anchor{id="thm-vitali-partition"}
**定理 1**　各个$V\oplus q_n$两两不相交，并起来是$[0,1)$。

白话说：:term[维塔利集]{id="math.probability.vitali-set"}转过各个有理数圈，可数（countable）个拷贝不重不漏地铺满转盘。

:::proof
**证明**：先证铺满。任取$x\in[0,1)$，$V$里有和它同类的数$v$。差$r=x-v$是有理数。两个数都在$[0,1)$里，所以${-1<r<1}$。

$r\ge0$时，${v+r=x<1}$，所以${x=v\oplus r}$。$r<0$时，${v+(r+1)=x+1\ge1}$，要减去一圈，所以${x=v\oplus(r+1)}$。两种情形里平移的圈数都在$\Q\cap[0,1)$里，是某个$q_n$。

再证不重。设${v\oplus q_m=w\oplus q_n}$，其中${v,w\in V}$。照定义，左边是$v+q_m$或再减去$1$，和$v$相差有理数。右边同样和$w$相差有理数，所以$v-w$是有理数，两者同类。

每一类只取了一个数，所以${v=w}$。照定义，交换$\oplus$两边的数，结果不变，于是${q_m\oplus v=q_n\oplus v}$。$x\mapsto x\oplus v$是双射，所以${q_m=q_n}$。
:::

### 不能给每个子集规定长度

::anchor{id="thm-no-length"}
**定理 2**　满足 (i)(ii)(iii) 的$\ell$不存在。

白话说：均匀转盘的概率，没法对$[0,1)$的每个子集都规定好。

:::proof
**证明**：假如有这样的$\ell$，记$c=\ell(V)$。由 (ii)，每个$\ell(V\oplus q_n)$都是$c$。由 (i)、定理 1 和 (iii)，

$$
1=\ell\bigl([0,1)\bigr)=\sum_{n=1}^{\infty}\ell(V\oplus q_n)=\sum_{n=1}^{\infty}c.
$$

$c=0$时右边是$0$。$c>0$时通项不趋于$0$，级数（series）发散（见[无穷级数与收敛](lesson:math.calculus.series#thm-term-test)）。两样都不是$1$，矛盾，和[概率的公理](lesson:math.probability.probability-axioms)第 7 题（1）同一个道理。
:::

直观地说：可数个一样长的拷贝拼成长$1$的转盘，每个拷贝长$0$不行，长度为正也不行。

每一步靠的是：

- (i) 定出整个转盘长$1$。
- (ii) 让各个拷贝一样长。
- (iii) 把可数个拷贝的长度加起来。
- $\Q\cap[0,1)$能排成一列，拷贝只有可数个，(iii) 才用得上。
- 选择公理用来取$V$。定理 1 的「$V$里有和它同类的数」和「每一类只取了一个数」都靠它。

这就是[概率的公理](lesson:math.probability.probability-axioms)一节说「这是定理，这里不证」的那件事。概率论的出路是只把一部分子集当作事件，它们对补集（complement）、可数并（countable union）封闭。均匀转盘的概率在这样的集族上定得下来（这里不证），确切的说法是:term[$\sigma$代数]{id="math.probability.sigma-algebra"}（σ-algebra，见[σ 代数与概率空间](lesson:math.probability.sigma-algebras)）。照定理 2 的证明，这样的集族要是对首尾相接的平移也封闭，里面就不能有$V$。

选择公理不能省：不用它，就证不出$V$这样的集合存在。条件是集合论其余的公理加上一条更强的假设不矛盾。这是索洛维（Robert Solovay）1970 年发表的结果，这里不证。

## 几何图像

![两个圆。左边的圆表示转盘，正上方标 0，顺时针依次标 0.25、0.5、0.75。圆周上两段强调色的弧是 A，从 0.1 到 0.25、从 0.6 到 0.8；圆周里面一圈有两段绿色的弧，是 A 转过 0.3 圈，一段从 0.4 到 0.55，另一段从 0.9 跨过顶上的 0 到 0.1；下面写着转过 0.3 圈，总长不变。右边的圆同样标了刻度，圆周上有九个点：三个强调色的实心圆点是 V，三个空心圆圈是 V 转过 1/3 圈，三个绿色方块是 V 转过 2/3 圈；下面写着示意，只画了三个类](turntable.svg)

左图把$[0,1)$画成转盘，$0$在正上方，顺时针增大。强调色的两段弧是$A=[0.1,0.25)\cup[0.6,0.8)$，绿色的是$A\oplus0.3$。顶上那段跨过了$0$，在转盘上连着，写成区间却是$[0.9,1)$和$[0,0.1)$两截。总长仍是$0.35$。

右图是示意：真正的:term[维塔利集]{id="math.probability.vitali-set"}画不出来。图上只画了三个类，每类画了转过$0$、$\frac13$、$\frac23$圈的三个点。实心圆点当作$V$里的数，三种记号互不重叠。真正的$V$要从无穷多个类里各取一个，可数个拷贝才铺满整圈。

## 例题

### 例 1　转半圈的红色扇区

转盘上$[0.3,0.9)$那一段涂成红色。把盘面转过半圈，红色落在哪里，总长变了没有？

**为什么想到这么做**：照定义，按$x+0.5$超不超过$1$分两段看。

**推导**：$x\in[0.3,0.5)$时，$x+0.5$落在$[0.8,1)$里，不用减。$x\in[0.5,0.9)$时要减去$1$，落在$[0,0.4)$里。所以红色变成$[0.8,1)$和$[0,0.4)$两段。由 (i) 和 (iii)，总长是$0.2+0.4=0.6$，没有变。

红色写成$[0,1)$里的区间断成了两段，在转盘上看却仍是连着的一段弧。区间转一转，用 (i)(iii) 算出的长度本来就不变，三条要求在区间上并不打架。定理 2 的矛盾出在$V$这样的集合上。

### 例 2　$V$里没有区间

证明$V$不包含任何区间$[c,c+\delta)$（$\delta>0$）。

**为什么想到这么做**：$V$里不同的数之差都是无理数，区间里差是有理数的两个数却好找。

**推导**：假如$[c,c+\delta)\subseteq V$。由${\lim_{n\to\infty}\frac1n=0}$（见[无穷远处的极限与渐近线](lesson:math.calculus.limits-at-infinity#def-sequence-limit)），有正整数$n$使${\frac1n<\delta}$。$c$和$c+\frac1n$都在这个区间里，是$V$里两个不同的数。它们之差$\frac1n$是有理数，和$V$里不同的数之差都是无理数矛盾。

所以$V$在哪一小段里都有空缺，几何图像里只能画示意的点。

## 常见误区

- 「:term[维塔利集]{id="math.probability.vitali-set"}是一个能具体写出来的集合。」不对：选择公理只断言它存在，不给出怎样取。也没有哪条写得出的规则能证明取得出它（集合论的公理不矛盾时，这是定理，这里不证）。几何图像里的点只是示意。
- 「$V$连一小段区间都不含，长度就该是$0$。」不对：照定理 2 的证明，$\ell(V)=0$会推出$\ell\bigl([0,1)\bigr)=0$，和 (i) 矛盾。$\ell(V)$取哪个数都不行。
- 「有的子集没有长度，可见长度、概率这些概念靠不住。」不对：出问题的$V$要靠选择公理才取得出。区间、区间的可数并这些常用的集合都能规定长度，满足 (i)(ii)(iii)，这里不证。概率论就只在这样的集族上规定概率，见[σ 代数与概率空间](lesson:math.probability.sigma-algebras)。
