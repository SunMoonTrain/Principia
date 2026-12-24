---
id: math.probability.random-variables
title: |
  随机变量与分布列
goal: |
  会把随机变量理解成样本空间上的函数，并写出离散型随机变量的分布列。
prerequisites: [math.probability.classical-probability, math.logic-sets.image-preimage]
minutes: 36
summary: |
  随机变量是使$\{X\le x\}$都是事件的映射$X:\Omega\to\R$；离散型的分布由分布列决定。
status: reviewed
---

## 这一节要回答的问题

掷一颗均匀的骰子，朝上的是几点，朝下的就是 7 减几点。朝上的点数取 1 到 6，机会都是$\frac16$，朝下的点数也是这样。两个数的机会一模一样，可是不管怎么掷，它们从来不相等。

它们算不算同一个「随机的数」？「随机的数」到底是什么，才说得清这种区别？

掷两颗骰子只看点数之和，抽查产品只数有几件次品，也都是由结果定出一个数。把它取各个值的概率（probability）列成一张表，够不够回答它落在哪里的全部问题？

## 讲解

### 随机变量

掷一红一蓝两颗骰子，:term[样本空间]{id="math.probability.sample-space"}（sample space）是${\Omega=\{(i,j):i,j=1,2,\dots,6\}}$。点数之和${X(i,j)=i+j}$把每个:term[样本点]{id="math.probability.sample-point"}（sample point）送到一个数。它就是[像与原像](lesson:math.logic-sets.image-preimage#def-preimage)一节掷骰子例子里的$f$。

::anchor{id="def-random-variable"}
设$\Omega$是样本空间。映射（map）$X:\Omega\to\R$，如果对每个实数$x$，${\{\omega\in\Omega:X(\omega)\le x\}}$都是事件（event），就叫作随机变量（random variable）。

读法：随机变量给每个结果配一个数，并且「这个数不超过多少」总是一个事件。

为什么这样定义：结果$\omega$定了，$X(\omega)$就定了，随机的只是出现哪个$\omega$。那些集合是事件，才谈得上概率。样本点有限或者能排成一列时，每个子集（subset）都是事件，这一条自动满足。

开头的骰子，用朝上的点数作样本点，${\Omega=\{1,2,\dots,6\}}$。朝上的点数是映射${X(\omega)=\omega}$，朝下的是${Y(\omega)=7-\omega}$。它们在每个样本点处的值都不同，所以是两个不同的随机变量。

习惯上也说$X$是样本空间上的函数。随机变量用大写字母$X$、$Y$、$Z$表示，取值用小写字母。[像与原像](lesson:math.logic-sets.image-preimage)里的$X$、$Y$却是集合。

边界情况：常值映射（constant map）也是随机变量，${\{X\le x\}}$不是$\varnothing$就是$\Omega$。

::anchor{id="def-event-of-variable"}
设$X$是随机变量，$S$是实数的子集。${\{\omega\in\Omega:X(\omega)\in S\}}$简写成${\{X\in S\}}$，就是$S$在映射$X$下的原像（preimage）$X^{-1}(S)$；${\{X=x\}}$、${\{a<X\le b\}}$等同样理解，它们是事件时，概率记作${P(X\in S)}$、${P(X=x)}$等。

读法：${\{X\in S\}}$就是使$X$的值落进$S$的那些结果。

为什么这样写：一句关于$X$的话，挑出的是使它成立的样本点。例如「点数之和不超过 3」挑出的就是${\{X\le3\}}$，即$(-\infty,3]$的原像。

边界情况：$X$取不到的数，对应的原像是空集（empty set）。例如点数之和取不到 1，${\{X=1\}=\varnothing}$。

原像保持并、交、补（见[像与原像](lesson:math.logic-sets.image-preimage#thm-preimage-operations)），所以实数集合的运算原样搬到样本点的集合上：

- ${\{X\in S\}\cup\{X\in T\}=\{X\in S\cup T\}}$，交也一样。
- ${\{X\in S\}^{\mathrm c}=\{X\in\R\setminus S\}}$。左边的补在$\Omega$里取，右边的在$\R$里取。
- 两个集合不相交（disjoint）时，它们的原像也不相交。原像都是事件时，就:term[互斥]{id="math.probability.mutually-exclusive"}（mutually exclusive）。

哪些$S$使${\{X\in S\}}$是事件？事件经过补（complement）、可数并（countable union）、可数交（countable intersection）还是事件，见[概率的公理](lesson:math.probability.probability-axioms)。所以$S$是区间，或者由区间这样运算得来时，${\{X\in S\}}$都是事件。例如${\{X<x\}}$是一列${\{X\le x-\frac1n\}}$的并。

设${g:\R\to\R}$，$g(X)$表示映射${\omega\mapsto g(X(\omega))}$。例如$X^2$、$|X-7|$都是这样来的。$g(X)$是不是随机变量？

- $X$只取有限个或者一列值时，$g(X)$是随机变量。这时${\{g(X)\le y\}}$由${g(x)\le y}$的那些${\{X=x\}}$并成，是事件。
- $g$连续时也是，这里不证。

事件$A$的指示函数（indicator function）是映射${\mathbf 1_A:\Omega\to\R}$。它在$A$的样本点处取$1$，在其余样本点处取$0$。也就是说，$A$发生就记$1$，不发生就记$0$。它就是[映射](lesson:math.logic-sets.functions#def-indicator-function)一节的指示函数，只是子集换成了事件，陪域（codomain）换成了$\R$。

指示函数是随机变量，因为${\{\mathbf 1_A\le x\}}$只有三种情形，都是事件：

- ${x<0}$时是$\varnothing$。
- ${0\le x<1}$时是$A^{\mathrm c}$。
- ${x\ge1}$时是$\Omega$。

### 离散型随机变量与分布列

点数之和只取$2,3,\dots,12$。抛硬币抛到出现正面为止，次数可以是$1,2,3,\dots$，写不完，却能排成一列。

::anchor{id="def-discrete-random-variable"}
如果随机变量$X$的取值只有有限个，或者能排成一列$x_1,x_2,x_3,\dots$，就说$X$是:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable），也叫离散随机变量。

读法：它的取值可以一个一个地列出来，哪怕永远列不完。

为什么单独起名：这时$\Omega$由有限个或者一列:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive）的事件${\{X=x_k\}}$并成。$X$落在哪里的概率，都由它们加出来。换成集合的话，条件说的是$X$的像集（range）:term[至多可数]{id="math.logic-sets.at-most-countable"}（at most countable）。

边界情况：等公交车的时间可以取一段区间里的任何数。区间里的数排不成一列（见[不可数集与对角线论证](lesson:math.logic-sets.uncountable-sets)），所以它不是离散型的。

::anchor{id="def-probability-mass-function"}
设离散型随机变量$X$的不同取值是$x_1,x_2,\dots$（有限个或者一列），记${p_k=P(X=x_k)}$。这些取值连同各自的概率，叫作$X$的:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function），也叫概率分布列。

读法：分布列就是一张两行的表，一行写能取哪些值，一行写取各个值的机会。

为什么这样定义：由下面的定理，有了取值和$p_k$，$X$落在哪里的概率都算得出。

边界情况：分布列相同，随机变量不一定相同。开头朝上、朝下的两个点数，取 1 到 6 的概率都是$\frac16$，分布列一样，却处处不相等。

::anchor{id="thm-distribution-sum"}
**定理**　设离散型随机变量$X$的不同取值是$x_1,x_2,\dots$（有限个或者一列），${p_k=P(X=x_k)}$。则${p_k\ge0}$，${\sum_kp_k=1}$；对实数的每个子集$S$，${\{X\in S\}}$都是事件，${P(X\in S)=\sum_{x_k\in S}p_k}$（没有$x_k$属于$S$时和是$0$）。

:::proof
**证明**：$p_k$是概率，不小于$0$。$x_k$互不相同，所以各个${\{X=x_k\}}$两两互斥。

${x_k\in S}$的那些${\{X=x_k\}}$并起来，正是${\{X\in S\}}$，所以它是事件。用:term[有限可加性]{id="math.probability.finite-additivity"}（finite additivity）或者:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity），得到最后的等式。

取${S=\R}$，左边是${P(\Omega)=1}$，得总和是$1$。
:::

读法：表里的数都不小于$0$，加起来是$1$。要问$X$落在$S$里的机会，把取值属于$S$的那几格加起来就行。这就回答了开头的最后一问：只问它落在哪里，一张表就够了。

取值有一列时，换个次序排，和也不变，都等于${P(X\in S)}$。各项不小于$0$的收敛级数都这样，见数学分析的:term[重排]{id="math.analysis.rearrangement"}（rearrangement）。

反过来，给定互不相同的取值，再给定一组不小于$0$、总和是$1$的数$p_k$。总有随机变量以它们为分布列，见第 5 题。

::anchor{id="def-distribution"}
设$X$是随机变量。各个${P(X\in S)}$（$S$取遍使${\{X\in S\}}$是事件的实数集合）合在一起，叫作$X$的概率分布（probability distribution），简称分布。

读法：分布只管$X$落在哪里的机会，不管这个数是从什么试验来的。

为什么单独起名：分布不提:term[样本空间]{id="math.probability.sample-space"}，不同的试验可以共用一个分布。离散型的分布由分布列决定。

边界情况：$X$取常值$c$时，分布全在一点。${c\in S}$时${P(X\in S)=1}$，否则是$0$。

指示函数$\mathbf 1_A$只取$0$、$1$两个值。${\{\mathbf 1_A=1\}=A}$，${\{\mathbf 1_A=0\}=A^{\mathrm c}}$。所以它取两个值的概率是

$$
P(\mathbf 1_A=1)=P(A),\qquad P(\mathbf 1_A=0)=1-P(A) .
$$

::anchor{id="def-bernoulli-distribution"}
设${0<p<1}$。随机变量$X$满足${P(X=1)=p}$、${P(X=0)=1-p}$时，就说$X$服从参数为$p$的:term[两点分布]{id="math.probability.bernoulli-distribution"}（Bernoulli distribution），也叫$0$-$1$分布、伯努利分布。

读法：只有两种可能，成了记$1$，没成记$0$，成的机会是$p$。

为什么单独起名：只问一件事发生没有，就用指示函数记下来。${0<P(A)<1}$时，$\mathbf 1_A$服从参数为$P(A)$的两点分布。

边界情况：$P(A)$是$0$或$1$时，指示函数的分布和常值映射的一样，不算两点分布。

## 几何图像

![上面一排是抛三枚硬币的 8 个样本点，写成 000、100、010、001、110、101、011、111，按正面的个数分成四组；每个样本点向下连一条线到中间数轴上 0、1、2、3 中的一个，0 和 3 各连着一条线，1 和 2 各连着三条线，连到 2 的三条线用强调色；数轴下方是分布列的柱图，0、1、2、3 处的柱高依次是 1/8、3/8、3/8、1/8，2 处的柱子用强调色](map-to-line.svg)

抛三枚均匀的硬币，正面记$1$、反面记$0$，$X$是正面的个数。规定 8 个:term[样本点]{id="math.probability.sample-point"}等可能（equally likely）。

每条线把上面一排的一个样本点$\omega$，连到数轴上的$X(\omega)$。连到同一个数$k$的样本点合成事件${\{X=k\}}$，即$\{k\}$的原像。强调色的一组是${\{X=2\}}$。

数一数每个数连着几条线，除以 8，就是下面柱图画的:term[分布列]{id="math.probability.probability-mass-function"}。柱高加起来是$1$。

## 例题

### 例 1　点数之和的分布列

掷两颗均匀的骰子，求点数之和$X$的:term[分布列]{id="math.probability.probability-mass-function"}，并求${P(X\ge10)}$。

**为什么想到这么做**：36 个:term[样本点]{id="math.probability.sample-point"}等可能，是:term[古典概型]{id="math.probability.classical-probability-model"}（classical probability model）。所以数一数${\{X=k\}}$有几个样本点就行。有了分布列，把几格相加就得到${P(X\ge10)}$。

**推导**：红、蓝骰子的点数记作$i$、$j$。${\{X=k\}}$由${i+j=k}$的有序对组成。

- 和不超过 7 时，$i$从 1 取到$k-1$，有$k-1$个。
- 和不小于 7 时，$i$从$k-6$取到 6，有$13-k$个。

两种情形可以合写成一个式子：

$$
P(X=k)=\frac{6-|k-7|}{36}\qquad(k=2,3,\dots,12) .
$$

偏微分方程[卷积与卷积定理](lesson:math.pde.convolution)第 8 题也得到了它。

和是 10、11、12 的依次有 3、2、1 个有序对，所以${P(X\ge10)=\frac{3+2+1}{36}=\frac16}$。

和是 7 的机会最大，向两边每走一格少$\frac1{36}$。不小于 10 的三种和都靠边，合起来也只有$\frac16$，和 7 一种一样大。

### 例 2　离中间有多远

接例 1，求${Y=|X-7|}$的:term[分布列]{id="math.probability.probability-mass-function"}。

**为什么想到这么做**：${\{Y=y\}}$由几个${\{X=k\}}$并成，把它们的概率加起来。

**推导**：$Y$取$0,1,\dots,5$。${\{Y=0\}=\{X=7\}}$，概率是$\frac6{36}$。

${y\ge1}$时，和是$7-y$、和是$7+y$都行，两种情形:term[互斥]{id="math.probability.mutually-exclusive"}。由例 1，两个的概率都是$\frac{6-y}{36}$，加起来是$\frac{2(6-y)}{36}$。列成表：

| $y$ | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| ${P(Y=y)}$ | $\frac6{36}$ | $\frac{10}{36}$ | $\frac8{36}$ | $\frac6{36}$ | $\frac4{36}$ | $\frac2{36}$ |

核对：${6+10+8+6+4+2=36}$，总和是$1$。

单看一种和，7 最常见。看离 7 多远，最常见的却是差 1，因为 6 和 8 两种和都算在里面。

## 常见误区

- 「${\{X\le x\}}$就是$(-\infty,x]$。」不对：它是:term[样本空间]{id="math.probability.sample-space"}的子集，由满足${X(\omega)\le x}$的$\omega$组成，是$(-\infty,x]$的原像。:term[样本点]{id="math.probability.sample-point"}本身是数时也不一样。开头朝下的点数${Y(\omega)=7-\omega}$，${\{Y\le3\}=\{4,5,6\}}$。
- 「:term[分布列]{id="math.probability.probability-mass-function"}相同，就是同一个随机变量。」不对：掷一红一蓝两颗均匀的骰子，两颗的点数分布列相同。可掷出$(1,2)$时，一个是$1$，一个是$2$。
- 「${P(2X=4)=2P(X=2)}$。」不对：${\{2X=4\}}$和${\{X=2\}}$是同一个事件，概率相等。误区里的等式只在${P(X=2)=0}$时才成立。把$X$乘以$2$，变的是取值，不是概率。
