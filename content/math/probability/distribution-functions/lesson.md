---
id: math.probability.distribution-functions
title: |
  分布函数
goal: |
  会写出随机变量的分布函数，并用它单调不减、右连续、两端趋于$0$和$1$的性质求随机变量落在区间里的概率。
prerequisites: [math.probability.random-variables, math.calculus.continuity]
minutes: 26
summary: |
  随机变量$X$的分布函数$F(x)=P(X\le x)$单调不减、右连续，两端趋于$0$和$1$。
status: reviewed
---

## 这一节要回答的问题

:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）只管取值有限个或者能排成一列的随机变量（random variable）；等车的时间可以是一段区间里的任何一个数，列不出来。有没有一个函数，不管随机变量怎样取值都写得出来，又能由它算出随机变量落在任何一段区间里的概率（probability）？这样的函数，图像一定是什么样子？

## 讲解

### 分布函数

抛两枚均匀的硬币，四种结果等可能（equally likely），正面的个数$X$取$0$、$1$、$2$的概率依次是$\frac14$、$\frac12$、$\frac14$。问「$X$不超过$x$的概率」，对每个实数$x$都有答案：$x=1.7$时，$X\le1.7$就是$X$取$0$或$1$，概率是$\frac34$；$x=-3$时，概率是$0$。

::anchor{id="def-distribution-function"}
设$X$是随机变量。对每个实数$x$，令$F(x)=P(X\le x)$，这样得到的函数$F:\R\to\R$叫作$X$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）；几个随机变量同时出现时，写成$F_X$。

为什么这样定义：[随机变量与分布列](lesson:math.probability.random-variables#def-random-variable)一节的定义要求每个$\{X\le x\}$都是事件（event），所以每个随机变量都有分布函数。只看各点的概率$P(X=x)$不够：例 2 里取每个正数的概率都是$0$，落在一段里的概率却不都是$0$。$F$是实数到实数的函数，画得出图像，各段区间的概率都由它算出。

边界情况：$x$不必是$X$的取值，上面的$F(1.7)$照样要算。有的书用$P(X<x)$定义分布函数，看书时留意，差别见第 7 题。

::anchor{id="thm-interval-probability"}
**定理 1**　设$X$是随机变量，$F$是它的分布函数，$a<b$，则$P(a<X\le b)=F(b)-F(a)$。

:::proof
**证明**：$X(\omega)\le a$的$\omega$都满足$X(\omega)\le b$，所以$\{X\le a\}\subseteq\{X\le b\}$，多出来的部分正是$\{a<X\le b\}$。由[概率的公理](lesson:math.probability.probability-axioms#thm-monotonicity)定理 4，$P(X\le b)=P(X\le a)+P(a<X\le b)$，移项即得。
:::

### 概率的连续性

$x$变大，$\{X\le x\}$跟着变大。要看$F$往两头、在一点左右怎样变，先看越来越大的一串事件，概率趋于什么。

::anchor{id="thm-continuity-of-probability"}
**定理 2（:term[概率的连续性]{id="math.probability.continuity-of-probability"}，continuity of probability）**　设$A_1,A_2,A_3,\dots$是事件。如果$A_1\subseteq A_2\subseteq A_3\subseteq\cdots$，那么$P\bigl(\bigcup_{n=1}^{\infty}A_n\bigr)=\lim_{n\to\infty}P(A_n)$；如果$A_1\supseteq A_2\supseteq A_3\supseteq\cdots$，那么$P\bigl(\bigcap_{n=1}^{\infty}A_n\bigr)=\lim_{n\to\infty}P(A_n)$。

:::proof
**证明**：先看越来越大的情形。令$C_1=A_1$，$n\ge2$时$C_n=A_n\setminus A_{n-1}$，即$A_n$新添的部分，也是事件。$A_1\cup\cdots\cup A_{n-1}$就是$A_{n-1}$，这正是[集族的并与交](lesson:math.logic-sets.indexed-families)例 2 里的$C_n$：各个$C_n$:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive），并起来是$\bigcup_{n=1}^{\infty}A_n$；同样的道理，前$n$个并起来是$A_n$。

由:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity），$P\bigl(\bigcup_{n=1}^{\infty}A_n\bigr)=\sum_{n=1}^{\infty}P(C_n)$；由:term[有限可加性]{id="math.probability.finite-additivity"}（finite additivity），它的前$n$项之和是$P(A_n)$。级数的和是部分和的极限，所以它等于$\lim_{n\to\infty}P(A_n)$。

再看越来越小的情形。这时$A_1^{\mathrm c}\subseteq A_2^{\mathrm c}\subseteq\cdots$，由德摩根律（De Morgan's laws，见[集族的并与交](lesson:math.logic-sets.indexed-families#thm-de-morgan-families)），它们的并是$\bigl(\bigcap_{n=1}^{\infty}A_n\bigr)^{\mathrm c}$。对这些:term[对立事件]{id="math.probability.complementary-event"}（complementary event）用前一半，再用[概率的公理](lesson:math.probability.probability-axioms#thm-complement)定理 3，得$1-P\bigl(\bigcap_{n=1}^{\infty}A_n\bigr)=\lim_{n\to\infty}\bigl(1-P(A_n)\bigr)$，即后一半。
:::

为什么叫连续性：先取并（或交）再求概率，和先求概率再取极限，结果一样，好比连续函数可以先取极限再求值。边界情况：事件要一个套一个。抛一枚均匀的硬币，$A_n$在$n$是奇数时取「正面朝上」，偶数时取「反面朝上」，并起来是$\Omega$，$P(A_n)$却一直是$\frac12$。

### 分布函数的性质

::anchor{id="thm-cdf-properties"}
**定理 3**　设$X$是随机变量，$F$是它的:term[分布函数]{id="math.probability.cumulative-distribution-function"}，则：(1) $F$单调不减，即$a<b$时$F(a)\le F(b)$；(2) $\lim_{x\to-\infty}F(x)=0$；(3) $\lim_{x\to+\infty}F(x)=1$；(4) $F$在每一点右连续（right-continuous），即对每个实数$a$，$\lim_{x\to a^+}F(x)=F(a)$。

:::proof
**证明**：(1) 定理 1 的证明里已有$\{X\le a\}\subseteq\{X\le b\}$，用:term[概率的单调性]{id="math.probability.monotonicity-of-probability"}（monotonicity of probability）。(2)、(3) 每个$X(\omega)$都大于某个$-n$，也不超过某个$n$，所以一个包含下一个的$\{X\le-n\}$（$n=1,2,3,\dots$）交是$\varnothing$，一个包含于下一个的$\{X\le n\}$并是$\Omega$。由:term[概率的连续性]{id="math.probability.continuity-of-probability"}，$F(-n)\to0$，$F(n)\to1$；再由 (1)，$x\le-n$时$0\le F(x)\le F(-n)$，$x\ge n$时$F(n)\le F(x)\le1$，所以$x\to-\infty$时$F(x)\to0$，$x\to+\infty$时$F(x)\to1$。

(4) $\{X\le a+\frac1n\}$一个包含下一个，不超过每个$a+\frac1n$的数就不超过$a$，所以交是$\{X\le a\}$，$F\bigl(a+\frac1n\bigr)\to F(a)$；$a<x\le a+\frac1n$时$F(a)\le F(x)\le F\bigl(a+\frac1n\bigr)$，于是${x\to a^+}$时$F(x)\to F(a)$。
:::

::anchor{id="thm-cdf-converse"}
**定理**　设函数$F:\R\to\R$满足：(1) $F$单调不减，即$a<b$时$F(a)\le F(b)$；(2) $\lim_{x\to-\infty}F(x)=0$；(3) $\lim_{x\to+\infty}F(x)=1$；(4) $F$在每一点右连续，即对每个实数$a$，$\lim_{x\to a^+}F(x)=F(a)$。则$F$是某个随机变量的分布函数。

读法：定理 3 反过来也成立。这是定理，这里不证。判断一个函数是不是分布函数，查这四条就够了。

::anchor{id="thm-point-probability"}
**定理 4**　设$X$是随机变量，$F$是它的分布函数，$a$是实数，则左极限（left-hand limit）$\lim_{x\to a^-}F(x)$存在，等于$P(X<a)$，并且$P(X=a)=F(a)-\lim_{x\to a^-}F(x)$。特别地，$F$在$a$处连续，当且仅当$P(X=a)=0$。

:::proof
**证明**：事件$\{X\le a-\frac1n\}$一个包含于下一个；$X(\omega)<a$时总有$n$使$X(\omega)\le a-\frac1n$，所以它们的并是$\{X<a\}$，由概率的连续性，$F\bigl(a-\frac1n\bigr)\to P(X<a)$。$a-\frac1n\le x<a$时，$F\bigl(a-\frac1n\bigr)\le F(x)\le P(X<a)$，所以左极限存在，等于$P(X<a)$。$\{X=a\}$是${\{X\le a\}}$去掉$\{X<a\}$，由[概率的公理](lesson:math.probability.probability-axioms#thm-monotonicity)定理 4，$P(X=a)=F(a)-P(X<a)$。$F$总是右连续，在$a$处连续就是左连续（left-continuous），即左极限等于$F(a)$，也就是$P(X=a)=0$。
:::

所以$P(X=a)>0$时，$a$是$F$的跳跃间断点（jump discontinuity，见[连续与间断](lesson:math.calculus.continuity#def-jump)），跳的高度就是$P(X=a)$；$F$的间断点（point of discontinuity）都是这样的点，有多少个见第 5 题。由定理 1、定理 4，端点取不取都算得出，例如$a<b$时，$P(a\le X\le b)=F(b)-F(a)+P(X=a)$，$P(a<X<b)=F(b)-F(a)-P(X=b)$。

:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）的分布函数由:term[分布列]{id="math.probability.probability-mass-function"}相加：设$X$的不同取值是$x_1,x_2,\dots$，$p_k=P(X=x_k)$，由[随机变量与分布列](lesson:math.probability.random-variables#thm-distribution-sum)的定理，$F(x)=\sum_{x_k\le x}p_k$。$F$全靠在取值处跳着往上走，跳的高度加起来是$\sum_kp_k=1$。取值能从小到大排成$x_1<x_2<\cdots$时，$F$在$x_1$左边是$0$，到$x_k$跳上$p_k$，图像是一级一级的水平线段。取值能排成一列，却不一定能从小到大排：取值是全体有理数、各个的概率都大于$0$时（见第 5 题），图像上没有一段是水平的。

## 几何图像

![坐标系里一级一级的水平线段，画的是抛两枚均匀硬币时正面个数的分布函数：横坐标小于 0 时高度是 0，从 0 到 1 高度是四分之一，从 1 到 2 高度是四分之三，从 2 往右高度是 1；有端点的线段左端画实心圆、右端画空心圆；三处跳跃画成竖的虚线，旁边依次标着 P(X = 0) = 1/4、P(X = 1) = 1/2、P(X = 2) = 1/4](steps.svg)

抛两枚均匀硬币，正面个数$X$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}。有端点的水平线段，左端都是实心圆、右端都是空心圆：在$0$、$1$、$2$处，$F$取的是跳上去以后的值，从右边看连着，从左边看断开，这就是右连续。三处跳跃的高度依次是$P(X=0)$、$P(X=1)$、$P(X=2)$，加起来从$0$升到$1$。

## 例题

### 例 1　由分布函数求概率

随机变量$X$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}是

$$
F(x)=\begin{cases}0,&x<-1,\\0.3,&-1\le x<2,\\0.8,&2\le x<5,\\1,&x\ge5.\end{cases}
$$

$X$取哪些值的概率大于$0$，各是多少？再求$P(-1<X\le5)$和$P(-1\le X<5)$。

**为什么想到这么做**：由定理 4，$F$跳的高度就是那一点的概率，$F$连续的点概率是$0$；区间的概率用定理 1，再看端点取不取。

**推导**：$F$在$-1$、$2$、$5$处跳的高度依次是$0.3$、$0.5$、$0.2$，所以$P(X=-1)=0.3$，$P(X=2)=0.5$，$P(X=5)=0.2$，取别的值的概率都是$0$。$P(-1<X\le5)=F(5)-F(-1)=1-0.3=0.7$。$P(-1\le X<5)$还要加上$P(X=-1)$、减去$P(X=5)$，是$0.7+0.3-0.2=0.8$。

### 例 2　又跳又滑

过一个路口，等的时间$X$（单位：秒）总在$0$到$30$之间：正好是绿灯就不用等，$P(X=0)=0.4$；$0\le c<d\le30$时，$P(c<X\le d)$和$d-c$成正比。写出$X$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}，并求$P(X\le12)$和$P(X=12)$。

**为什么想到这么做**：按$x$的范围分段写$P(X\le x)$；比例系数由${P(0<X\le30)=1-0.4=0.6}$定出。

**推导**：比例系数是$\frac{0.6}{30}=0.02$，即$0\le c<d\le30$时$P(c<X\le d)=0.02(d-c)$。$x<0$时$F(x)=0$；$0\le x<30$时$F(x)=P(X=0)+P(0<X\le x)=0.4+0.02x$；$x\ge30$时$F(x)=1$。于是$P(X\le12)=F(12)=0.64$；$F$在$12$处连续，由定理 4，$P(X=12)=0$。

$X$不是:term[离散型]{id="math.probability.discrete-random-variable"}的：离散型的$F$跳的高度加起来是$1$，这里只在$0$处跳了$0.4$；$F$也不处处连续。

## 常见误区

- 「$P(a\le X\le b)=F(b)-F(a)$。」差一个$P(X=a)$：$F(b)-F(a)$是$P(a<X\le b)$，只有$P(X=a)=0$时两者才相等。
- 「:term[分布函数]{id="math.probability.cumulative-distribution-function"}处处连续。」只有每一点的概率都是$0$时才是这样；一般只保证右连续，例 1 的$F$就有三处跳跃。
- 「$F(x)$是$X$等于$x$的概率。」不对：它是$X$不超过$x$的概率，所以随$x$只增不减，往右趋于$1$。
