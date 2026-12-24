---
id: math.probability.distribution-functions
title: |
  分布函数
goal: |
  会写出随机变量的分布函数，并用它单调不减、右连续、两端趋于$0$和$1$的性质求随机变量落在区间里的概率。
prerequisites: [math.probability.random-variables, math.calculus.continuity]
minutes: 37
summary: |
  随机变量$X$的分布函数$F(x)=P(X\le x)$单调不减、右连续，两端趋于$0$和$1$。
status: reviewed
---

## 这一节要回答的问题

开车到一个路口，有四成的机会正好是绿灯，不用等。不然就要等，最多$30$秒，哪一段时间都不比一样长的另一段更可能。

要等的机会是六成。可是恰好等 10 秒的概率（probability）是 0，恰好等 17.3 秒的也是 0，随便说一个正的秒数都是这样。一个数一个数地去问，这六成怎么也找不着。

:term[分布列]{id="math.probability.probability-mass-function"}（probability mass function）逐个写出各个取值的概率，在这里派不上用场。换成怎样的问法，才能用一个函数把那四成和这六成都装进去？

## 讲解

### 分布函数

不问「正好是$x$」，改问「不超过$x$」。先看一个简单的例子。抛两枚均匀的硬币，四种结果等可能（equally likely）。正面的个数$X$是随机变量（random variable），它取各个值的概率是：

| 正面的个数 | 0 | 1 | 2 |
| --- | --- | --- | --- |
| 概率 | $\frac14$ | $\frac12$ | $\frac14$ |

「$X$不超过$x$的概率」对每个实数$x$都有答案。${x=1.7}$时，正面只能是 0 个或 1 个，概率是$\frac34$。${x=-3}$时，正面的个数不会这么小，概率是$0$。

::anchor{id="def-distribution-function"}
设$X$是随机变量。对每个实数$x$，令${F(x)=P(X\le x)}$。这样得到的函数${F:\R\to\R}$叫作$X$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}（cumulative distribution function）。几个随机变量同时出现时，写成$F_X$。

读法：$F(x)$是$X$落在$x$处或者它左边的概率。$x$从左往右走，沿途碰到的概率一路累加进来。

为什么这样定义：[随机变量与分布列](lesson:math.probability.random-variables#def-random-variable)一节的定义要求每个${\{X\le x\}}$都是事件（event）。所以不管随机变量怎样取值，它都有分布函数。

只看各点的概率$P(X=x)$就不够。开头的路口就是这样：等的时间取每个正数的概率都是$0$，落在一段里的概率却不都是$0$。$F$是实数到实数的函数，画得出图像，各段区间的概率都由它算出。

边界情况：$x$不必是$X$的取值，上面的$F(1.7)$照样要算。有的书用$P(X<x)$定义分布函数，看书时留意，差别见第 7 题。

::anchor{id="thm-interval-probability"}
**定理 1**　设$X$是随机变量，$F$是它的分布函数，${a<b}$，则${P(a<X\le b)=F(b)-F(a)}$。

:::proof
**证明**：${X(\omega)\le a}$时一定有${X(\omega)\le b}$，所以${\{X\le a\}\subseteq\{X\le b\}}$。多出来的部分正是${\{a<X\le b\}}$。由[概率的公理](lesson:math.probability.probability-axioms#thm-monotonicity)定理 4，

$$
P(X\le b)=P(X\le a)+P(a<X\le b).
$$

移项即得。
:::

读法：不超过$b$的概率，减去不超过$a$的，剩下的就是落在两者之间的。左端$a$不算在内，右端$b$算在内。

### 概率的连续性

$x$变大，事件${\{X\le x\}}$跟着变大。要看$F$往两头、在一点左右怎样变，先看一个套一个的一串事件，概率趋于什么。

::anchor{id="thm-continuity-of-probability"}
**定理 2（:term[概率的连续性]{id="math.probability.continuity-of-probability"}，continuity of probability）**　设$A_1,A_2,A_3,\dots$是事件。如果${A_1\subseteq A_2\subseteq A_3\subseteq\cdots}$，那么${P\bigl(\bigcup_{n=1}^{\infty}A_n\bigr)=\lim_{n\to\infty}P(A_n)}$。如果${A_1\supseteq A_2\supseteq A_3\supseteq\cdots}$，那么${P\bigl(\bigcap_{n=1}^{\infty}A_n\bigr)=\lim_{n\to\infty}P(A_n)}$。

:::proof
**证明**：先看越来越大的情形。令${C_1=A_1}$。${n\ge2}$时令${C_n=A_n\setminus A_{n-1}}$，它是$A_n$新添的部分，也是事件。

事件一个套一个，所以${A_1\cup\cdots\cup A_{n-1}}$就是$A_{n-1}$。这正是[集族的并与交](lesson:math.logic-sets.indexed-families)例 2 里的$C_n$。由那道例题，各个$C_n$:term[两两互斥]{id="math.probability.pairwise-exclusive"}（pairwise mutually exclusive），并起来是$\bigcup_{n=1}^{\infty}A_n$。同样的道理，前$n$个并起来是$A_n$。

由:term[可数可加性]{id="math.probability.countable-additivity"}（countable additivity），${P\bigl(\bigcup_{n=1}^{\infty}A_n\bigr)=\sum_{n=1}^{\infty}P(C_n)}$。由:term[有限可加性]{id="math.probability.finite-additivity"}（finite additivity），这个级数的前$n$项之和是$P(A_n)$。级数的和是部分和的极限，所以它等于$\lim_{n\to\infty}P(A_n)$。

再看越来越小的情形。这时${A_1^{\mathrm c}\subseteq A_2^{\mathrm c}\subseteq\cdots}$。由德摩根律（De Morgan's laws，见[集族的并与交](lesson:math.logic-sets.indexed-families#thm-de-morgan-families)），它们的并是$\bigl(\bigcap_{n=1}^{\infty}A_n\bigr)^{\mathrm c}$。

对这些:term[对立事件]{id="math.probability.complementary-event"}（complementary event）用前一半，再用[概率的公理](lesson:math.probability.probability-axioms#thm-complement)定理 3，得

$$
1-P\Bigl(\bigcap_{n=1}^{\infty}A_n\Bigr)=\lim_{n\to\infty}\bigl(1-P(A_n)\bigr),
$$

移项就是后一半。
:::

读法：一串事件越来越大，概率就趋于它们合起来的概率。一串事件越来越小，概率就趋于它们公共部分的概率。

为什么叫连续性：先取并（或交）再求概率，和先求概率再取极限，结果一样。好比连续函数可以先取极限再求值。

边界情况：事件要一个套一个。抛一枚均匀的硬币，$n$是奇数时令$A_n$是「正面朝上」，$n$是偶数时令它是「反面朝上」。它们并起来是$\Omega$，概率是$1$。可$P(A_n)$一直是$\frac12$。

### 分布函数的性质

::anchor{id="thm-cdf-properties"}
**定理 3**　设$X$是随机变量，$F$是它的:term[分布函数]{id="math.probability.cumulative-distribution-function"}，则：(1) $F$单调不减，即${a<b}$时${F(a)\le F(b)}$；(2) ${\lim_{x\to-\infty}F(x)=0}$；(3) ${\lim_{x\to+\infty}F(x)=1}$；(4) $F$在每一点右连续（right-continuous），即对每个实数$a$，${\lim_{x\to a^+}F(x)=F(a)}$。

读法：

- (1) 界限往右挪，「不超过它」的机会只增不减。
- (2)、(3) 界限往左退得够远，概率要多小有多小。往右走得够远，就几乎全包进来了。
- (4) 从右边靠近$a$，函数值趋于$F(a)$。从左边靠近时可以不是这样，见定理 4。

:::proof
**证明**：(1) 定理 1 的证明里已有${\{X\le a\}\subseteq\{X\le b\}}$，用:term[概率的单调性]{id="math.probability.monotonicity-of-probability"}（monotonicity of probability）即得。

(2)、(3) 每个$X(\omega)$都是实数，总大于某个负整数，也总不超过某个正整数。各个${\{X\le-n\}}$（${n=1,2,3,\dots}$）一个包含下一个，所以它们的交是$\varnothing$。各个${\{X\le n\}}$一个包含于下一个，它们的并是$\Omega$。由:term[概率的连续性]{id="math.probability.continuity-of-probability"}，${F(-n)\to0}$，${F(n)\to1}$。

这里$n$只取正整数，还要换成实数$x$。由 (1)，${x\le-n}$时${0\le F(x)\le F(-n)}$，这就得到 (2)。同样，${x\ge n}$时${F(n)\le F(x)\le1}$，这就得到 (3)。

(4) 各个${\{X\le a+\frac1n\}}$一个包含下一个。一个数不超过每个$a+\frac1n$，就不超过$a$。所以它们的交是${\{X\le a\}}$，${F\bigl(a+\frac1n\bigr)\to F(a)}$。

${a<x\le a+\frac1n}$时，由 (1)，${F(a)\le F(x)\le F\bigl(a+\frac1n\bigr)}$。于是${x\to a^+}$时${F(x)\to F(a)}$。
:::

::anchor{id="thm-cdf-converse"}
**定理**　设函数${F:\R\to\R}$满足：(1) $F$单调不减，即${a<b}$时${F(a)\le F(b)}$；(2) ${\lim_{x\to-\infty}F(x)=0}$；(3) ${\lim_{x\to+\infty}F(x)=1}$；(4) $F$在每一点右连续，即对每个实数$a$，${\lim_{x\to a^+}F(x)=F(a)}$。则$F$是某个随机变量的分布函数。

读法：定理 3 反过来也成立。判断一个函数是不是分布函数，查这四条就够了。这是定理，这里不证。

::anchor{id="thm-point-probability"}
**定理 4**　设$X$是随机变量，$F$是它的分布函数，$a$是实数，则左极限（left-hand limit）$\lim_{x\to a^-}F(x)$存在，等于$P(X<a)$，并且${P(X=a)=F(a)-\lim_{x\to a^-}F(x)}$。特别地，$F$在$a$处连续，当且仅当${P(X=a)=0}$。

:::proof
**证明**：各个事件${\{X\le a-\frac1n\}}$一个包含于下一个。${X(\omega)<a}$时，总有正整数$n$使${X(\omega)\le a-\frac1n}$。所以它们的并是${\{X<a\}}$，由概率的连续性，${F\bigl(a-\frac1n\bigr)\to P(X<a)}$。

${a-\frac1n\le x<a}$时，${F\bigl(a-\frac1n\bigr)\le F(x)\le P(X<a)}$。所以左极限存在，等于$P(X<a)$。

${\{X=a\}}$是${\{X\le a\}}$去掉${\{X<a\}}$。由[概率的公理](lesson:math.probability.probability-axioms#thm-monotonicity)定理 4，${P(X=a)=F(a)-P(X<a)}$。

$F$总是右连续。所以它在$a$处连续，就是左连续（left-continuous），即左极限等于$F(a)$，也就是${P(X=a)=0}$。
:::

读法：从左边走近$a$，看到的是「比$a$小」的概率。踏上$a$时往上跳多高，$X$正好取这个数的概率就是多大。不跳，概率就是 0。

所以${P(X=a)>0}$的点是$F$的跳跃间断点（jump discontinuity，见[连续与间断](lesson:math.calculus.continuity#def-jump)），跳的高度就是这个概率。$F$的间断点（point of discontinuity）都是这样的点，有多少个见第 5 题。

端点取不取，都算得出来。例如${a<b}$时，由定理 1、定理 4，

$$
\begin{aligned}
P(a\le X\le b)&=F(b)-F(a)+P(X=a),\\
P(a<X<b)&=F(b)-F(a)-P(X=b).
\end{aligned}
$$

:term[离散型随机变量]{id="math.probability.discrete-random-variable"}（discrete random variable）的分布函数由:term[分布列]{id="math.probability.probability-mass-function"}相加。设$X$的不同取值是$x_1,x_2,\dots$，${p_k=P(X=x_k)}$。由[随机变量与分布列](lesson:math.probability.random-variables#thm-distribution-sum)的定理，

$$
F(x)=\sum_{x_k\le x}p_k .
$$

$F$全靠在取值处跳着往上走，跳的高度加起来是${\sum_kp_k=1}$。

取值能从小到大排成${x_1<x_2<\cdots}$时，图像是一级一级的水平线段。在$x_1$左边高度是 0，到$x_k$处跳上$p_k$。

取值能排成一列，却不一定能从小到大排。例如取值是全体有理数，各个的概率都大于$0$（见第 5 题）。这时图像上没有一段是水平的。

## 几何图像

![坐标系里一级一级的水平线段，画的是抛两枚均匀硬币时正面个数的分布函数：横坐标小于 0 时高度是 0，从 0 到 1 高度是四分之一，从 1 到 2 高度是四分之三，从 2 往右高度是 1；有端点的线段左端画实心圆、右端画空心圆；三处跳跃画成竖的虚线，旁边依次标着 P(X = 0) = 1/4、P(X = 1) = 1/2、P(X = 2) = 1/4](steps.svg)

图上画的是抛两枚均匀硬币时，正面个数$X$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}。有端点的水平线段，左端都是实心圆，右端都是空心圆。

看 0、1、2 这三处：$F$取的是跳上去以后的值。从右边看连着，从左边看断开，这就是右连续。三处跳跃的高度就是$X$取这三个值的概率，加起来从$0$升到$1$。

## 例题

### 例 1　由分布函数求概率

小店开张，花 1 元可以抽一次奖。扣掉本钱以后净得$X$元，$X$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}是

$$
F(x)=\begin{cases}0,&x<-1,\\0.3,&-1\le x<2,\\0.8,&2\le x<5,\\1,&x\ge5.\end{cases}
$$

$X$取哪些值的概率大于$0$，各是多少？再求${P(-1<X\le5)}$和${P(-1\le X<5)}$。

**为什么想到这么做**：由定理 4，$F$跳的高度就是那一点的概率，$F$连续的点概率是$0$。区间的概率用定理 1，再看端点取不取。

**推导**：$F$在三处往上跳，跳的高度依次是

$$
P(X=-1)=0.3,\quad P(X=2)=0.5,\quad P(X=5)=0.2 .
$$

取别的值的概率都是$0$。由定理 1，

$$
P(-1<X\le5)=F(5)-F(-1)=1-0.3=0.7 .
$$

${P(-1\le X<5)}$还要加上取$-1$的概率，减去取 5 的概率，是${0.7+0.3-0.2=0.8}$。

说成白话：净赚的机会是七成，没抽到最大那份奖的机会是八成。两个区间只差在两头取不取，概率就不一样。

### 例 2　又跳又滑

回到开头的路口，等的时间$X$（单位：秒）总在$0$到$30$之间。正好是绿灯就不用等，${P(X=0)=0.4}$。${0\le c<d\le30}$时，${P(c<X\le d)}$和$d-c$成正比。写出$X$的:term[分布函数]{id="math.probability.cumulative-distribution-function"}，并求$P(X\le12)$和$P(X=12)$。

**为什么想到这么做**：按$x$的范围分段写$P(X\le x)$。比例系数由${P(0<X\le30)=1-0.4=0.6}$定出。

**推导**：比例系数是${\frac{0.6}{30}=0.02}$。${x<0}$时$F(x)$是 0，${x\ge30}$时它是 1。${0\le x<30}$时，

$$
F(x)=P(X=0)+P(0<X\le x)=0.4+0.02x .
$$

于是${P(X\le12)=F(12)=0.64}$。$F$在$12$处连续，由定理 4，${P(X=12)=0}$。

这就答了开头的问题：改问「不超过$x$秒」的概率，一个函数就都装下了。不用等的四成，是$F$在$0$处跳起来的那一格。要等的六成，是$F$从$0$到$30$匀速爬升的那一段。它摊在整段时间上，没有哪一个正的秒数分得到，所以逐个去问都是$0$。

$X$不是:term[离散型]{id="math.probability.discrete-random-variable"}的。离散型的$F$跳的高度加起来是 1，这里只在 0 处跳了$0.4$。$F$也不处处连续。

## 常见误区

- 「${P(a\le X\le b)=F(b)-F(a)}$。」差一个$P(X=a)$：$F(b)-F(a)$是${P(a<X\le b)}$。只有${P(X=a)=0}$时，两者才相等。
- 「:term[分布函数]{id="math.probability.cumulative-distribution-function"}处处连续。」只有每一点的概率都是$0$时才是这样。一般只保证右连续，例 1 的$F$就有三处跳跃。
- 「$F(x)$是$X$等于$x$的概率。」不对：它是$X$不超过$x$的概率。所以往右走只增不减，趋于 1。
