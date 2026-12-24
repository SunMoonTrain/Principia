---
id: math.analysis.extreme-value
title: |
  有界性定理与最值定理
goal: |
  会用致密性定理证明闭区间上的连续函数有界，并且取到最大值和最小值。
prerequisites: [math.analysis.continuity, math.analysis.subsequences, math.calculus.closed-interval-properties]
minutes: 26
summary: |
  闭区间上的连续函数有界，并且一定取到最大值和最小值。
status: reviewed
---

## 这一节要回答的问题

微积分里在闭区间上求最值，挑出几个点比一比就行。那时承认了一件事：最大值一定存在。换一个区间，它真的会不存在。

$\frac1x$在$(0,1]$上:term[连续]{id="math.analysis.continuous-function"}（continuous），却要多大有多大。$\frac{x^2}{1+x^2}$在整条数轴上连续。它的值都小于$1$，又能任意接近$1$。可没有一个$x$让它等于$1$。

在闭区间$[a,b]$上连续的函数，这两种事都不会发生。闭区间凭什么这么特殊？证明里，「区间是闭的」和「区间两端是有限的数」各用在哪里？:term[实数的完备性]{id="math.analysis.real-completeness"}（completeness of the real numbers）又藏在哪一步？

## 讲解

### 有界函数

::anchor{id="def-bounded-function"}
设$f$定义在集合$D$上。如果存在$M>0$，使所有$x\in D$都满足$|f(x)|\le M$，就说$f$是$D$上的:term[有界函数]{id="math.analysis.bounded-function"}（bounded function），也说$f$在$D$上有界。

读法：全部函数值都落在$[-M,M]$里，一个也不漏。

为什么这样定义：它和:term[有界数列]{id="math.analysis.bounded-sequence"}（bounded sequence）一样，要一个$M$管住所有的值。

反例：$\frac1x$在$(0,1]$上无界。任给${M>0}$，取${x=\frac{1}{M+1}}$，就有${\frac1x>M}$。同一个函数在$[\frac12,1]$上却有界。所以有界不有界，和定义在哪个集合上有关。

### 有界性定理

::anchor{id="thm-boundedness"}
**定理 1**　闭区间$[a,b]$上的:term[连续函数]{id="math.analysis.continuous-function"}一定:term[有界]{id="math.analysis.bounded-function"}。这叫作:term[有界性定理]{id="math.analysis.boundedness-theorem"}（boundedness theorem）。

读法：区间两头封住，中间又不断开，函数值就跑不到无穷远。

:::proof
**证明**：用反证法。假设$f$在$[a,b]$上无界。每个正整数$n$都不是界，所以有${x_n\in[a,b]}$使${|f(x_n)|>n}$。

数列$\{x_n\}$:term[有界]{id="math.analysis.bounded-sequence"}。由:term[致密性定理]{id="math.analysis.bolzano-weierstrass"}（Bolzano-Weierstrass theorem），它有:term[收敛]{id="math.analysis.convergent-sequence"}（convergent sequence）的:term[子列]{id="math.analysis.subsequence"}（subsequence）${x_{n_k}\to\xi}$。由${a\le x_{n_k}\le b}$和:term[保不等式性]{id="math.analysis.order-limit-theorem"}（order limit theorem），${a\le\xi\le b}$。所以$f$在$\xi$处连续。

由[连续函数的严格定义](lesson:math.analysis.continuity#thm-sequential-continuity)的定理 1，${f(x_{n_k})\to f(\xi)}$。收敛数列有界，所以$\{f(x_{n_k})\}$有界。可${|f(x_{n_k})|>n_k\ge k}$，它无界，矛盾。
:::

三个条件各用在一处：

- 区间有界，$\{x_n\}$才保证有收敛的子列。${f(x)=x}$在$[0,+\infty)$上无界，那里的$x_n$可以跑向无穷。
- 区间是闭的，:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）$\xi$才一定留在定义域里。$\frac1x$在$(0,1]$上无界。那里的$x_n$挤向$0$，而$0$不在定义域里。
- $f$在$\xi$处连续，函数值才保证跟着$x_{n_k}$收敛。

### 最值定理

::anchor{id="def-max-value"}
设$f$定义在$D$上。若有$x_0\in D$，使所有$x\in D$都满足$f(x)\le f(x_0)$，就说$f$在$x_0$处取到最大值$f(x_0)$；把不等号反过来，就是在$x_0$处取到最小值。用集合的话说，最大值就是函数值的集合$f(D)=\{f(x):x\in D\}$的:term[最大元]{id="math.analysis.maximum"}（maximum，max）。

读法：最大值自己就是某一点的函数值，别处的函数值都不超过它。

设$D$非空，函数值的集合又有:term[上界]{id="math.analysis.upper-bound"}（upper bound）。由:term[确界原理]{id="math.analysis.supremum-principle"}（least-upper-bound property），它有:term[上确界]{id="math.analysis.supremum"}（supremum，sup）$\sup_{x\in D}f(x)$。

问题在于取不取得到。开头的${\frac{x^2}{1+x^2}=1-\frac{1}{1+x^2}}$，在$\R$上的上确界是$1$，却没有最大值。

::anchor{id="thm-extreme-value"}
**定理 2**　设$f$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}，则有$x_1,x_2\in[a,b]$，使所有$x\in[a,b]$都满足$f(x_1)\le f(x)\le f(x_2)$。也就是说，$f$在$[a,b]$上取到最大值和最小值。这叫作:term[最值定理]{id="math.analysis.extreme-value-theorem"}（extreme value theorem）。

读法：从左端到右端不断开的一条曲线，两端的点也算在内，就一定有最高点和最低点。最高点、最低点可以不止一个。

:::proof
**证明**：由:term[有界性定理]{id="math.analysis.boundedness-theorem"}，函数值的集合有上界。由确界原理，${M=\sup_{x\in[a,b]}f(x)}$存在。对每个正整数$n$，$M-\frac1n$不是上界，所以有${x_n\in[a,b]}$，使

$$
M-\frac1n<f(x_n)\le M .
$$

$\{x_n\}$:term[有界]{id="math.analysis.bounded-sequence"}，由:term[致密性定理]{id="math.analysis.bolzano-weierstrass"}，有:term[子列]{id="math.analysis.subsequence"}${x_{n_k}\to\xi}$。和定理 1 一样，${\xi\in[a,b]}$。

一方面，${M-\frac1{n_k}<f(x_{n_k})\le M}$，由:term[夹逼定理]{id="math.analysis.squeeze-theorem"}（squeeze theorem），${f(x_{n_k})\to M}$。另一方面，$f$在$\xi$处连续，${f(x_{n_k})\to f(\xi)}$。由:term[极限]{id="math.analysis.sequence-limit"}的唯一性，${f(\xi)=M}$，取${x_2=\xi}$即可。

最小值用$-f$来得到。它也在$[a,b]$上连续，由刚才证过的，它有最大值点$x_1$。$x_1$就是$f$的最小值点。
:::

为什么要先取上确界：最大值要是存在，只能是上确界。所以先用确界原理把这个「候选」找出来，再证明它真被取到。致密性定理找到一串挤向$\xi$的点，那里的函数值逼近$M$。连续再把「逼近」变成「等于」。

开头的$\frac{x^2}{1+x^2}$卡在哪里，现在看得清了。$\R$不是有界的区间，使函数值逼近$1$的$x_n$跑向无穷，没有:term[收敛]{id="math.analysis.convergent-sequence"}的子列。

两个证明里，:term[实数的完备性]{id="math.analysis.real-completeness"}藏在致密性定理和确界原理里。确界原理就是完备性，致密性定理也是由它推出来的。

只在$\Q$里讨论，这两条都不成立，两个证明就都断了。证明断了，结论是不是也跟着错？第 7 题会碰到。

两个定理合起来，再加上[介值定理](lesson:math.analysis.intermediate-value)（intermediate value theorem），还能说得更多。设$[a,b]$上的连续函数，最小值是$m$，最大值是$M$。那么它的值的集合，正好是闭区间$[m,M]$。函数是常数时，这个区间缩成一点。

## 几何图像

![四个取不到最大值的例子：1/x 在 0 到 1（不含 0）上无界；x² 在 −1 到 1（不含两端）上取不到 1；x 在 0 到正无穷上无界；0 到 2 上一个在 1 处断开的函数取不到 1](four-failures.svg)

四个小图各缺定理的一个条件，都没有最大值：

- 左上：$(0,1]$不闭。$\frac1x$在$0$附近越来越大，无界。
- 右上：$(-1,1)$不闭。$x^2$越靠近两端越接近$1$，却取不到$1$。
- 左下：$[0,+\infty)$无界。$x$一直往上走。
- 右下：区间是$[0,2]$，可函数在$1$处不:term[连续]{id="math.analysis.continuous-function"}。别处的值是$1-|x-1|$，在$1$处却是$0$。:term[上确界]{id="math.analysis.supremum"}$1$也取不到。

:::anim{component="function-plot"}
range: { x: [-3.2, 3.2], y: [-1.3, 1.3] }
functions:
  - expr: "2 * x / (1 + x^2) + 0 * sqrt(a^2 - x^2)"
    label: |
      $y=\frac{2x}{1+x^2}$，$-a\le x\le a$
points:
  - { x: "-min(a, 1)", y: "-2 * min(a, 1) / (1 + min(a, 1)^2)" }
  - { x: "min(a, 1)", y: "2 * min(a, 1) / (1 + min(a, 1)^2)" }
sliders:
  - name: a
    min: 0.4
    max: 3
    step: 0.1
    default: 0.6
    label: |
      区间$[-a,a]$的$a$
:::

曲线只画在闭区间$[-a,a]$上，两个标出的点是最小值点和最大值点。拖动滑块：

- ${a\le1}$时，最小值、最大值在左、右两个端点取到。
- ${a>1}$时，改在区间里面的${x=-1}$、${x=1}$取到。${1-\frac{2x}{1+x^2}=\frac{(1-x)^2}{1+x^2}\ge0}$，所以函数值不会超过$1$。最小值同理。

:term[最值定理]{id="math.analysis.extreme-value-theorem"}只保证取得到，不管在哪里取到。

## 例题

### 例 1　处处为正的连续函数有正的下界

设$f$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}，并且每个函数值都大于$0$。证明$f$有正的下界（lower bound），即有$c>0$，使函数值都不小于$c$。再证明$\frac1f$在$[a,b]$上:term[有界]{id="math.analysis.bounded-function"}。

**为什么想到这么做**：每个$f(x)$都大于$0$，可它们可能一个比一个小，越来越接近$0$。函数$x$在$(0,1]$上就是这样。要排除这种情况，最直接的是让$f$取到最小值。最小值本身是某个函数值，它大于$0$，就是要找的$c$。

**推导**：由:term[最值定理]{id="math.analysis.extreme-value-theorem"}，有${x_1\in[a,b]}$，使${f(x)\ge f(x_1)}$对所有${x\in[a,b]}$成立。令${c=f(x_1)}$，它是一个函数值，所以${c>0}$。于是${0<\frac{1}{f(x)}\le\frac1c}$，$\frac1f$有界。

这个结论比「处处为正」强：一个$c$管住了所有的点。区间闭不闭，这里同样要紧。在$(0,1]$上，${f(x)=x}$处处为正，:term[下确界]{id="math.analysis.infimum"}（infimum，inf）却是$0$，结论不成立。

### 例 2　在整条实数轴上取到最小值

设$p(x)=x^4-3x^2+x$。证明$p$在$\R$上取到最小值。

**为什么想到这么做**：$\R$不是闭区间，:term[最值定理]{id="math.analysis.extreme-value-theorem"}不能直接用。可$|x|$很大时$x^4$压倒一切，$p(x)$很大。所以最小值只可能出现在某个闭区间$[-R,R]$里。先在$[-R,R]$上用最值定理，再说明外面的值都更大。

**推导**：先看外面。${|x|\ge3}$时${x^4\ge9x^2}$，所以

$$
p(x)\ge9x^2-3x^2+x=6x^2+x\ge6x^2-|x|>0=p(0) .
$$

再看里面。$p$在$[-3,3]$上:term[连续]{id="math.analysis.continuous-function"}。由最值定理，有${x_0\in[-3,3]}$，使${p(x)\ge p(x_0)}$对这个区间里所有的$x$成立。$0$也在这个区间里，所以${p(x_0)\le p(0)=0}$。

合起来，${|x|>3}$时${p(x)>0\ge p(x_0)}$。所以$p(x_0)$就是$p$在整个$\R$上的最小值。

区间无界时，最值定理用不上，最小值却可能照样存在。这里靠的是远处的函数值都大，把最小值关在了一个闭区间里。证明只说最小值存在，没有说$x_0$是多少。

## 常见误区

- 「:term[连续函数]{id="math.analysis.continuous-function"}都:term[有界]{id="math.analysis.bounded-function"}。」不对：$\frac1x$在$(0,1]$上连续，却无界。在闭区间上才有这个保证。
- 「有界的连续函数一定取到最大值。」不对：$\frac{x^2}{1+x^2}$在$\R$上有界、连续，:term[上确界]{id="math.analysis.supremum"}$1$却取不到。:term[最值定理]{id="math.analysis.extreme-value-theorem"}要求函数定义在闭区间$[a,b]$上。
- 「取到最大值的函数一定是闭区间上的连续函数。」不对，定理只给充分条件：$\sin x$在整条数轴上就取到最大值$1$。
- 「最大值在导数为零的地方取到。」不一定。最值定理不管$f$可不可导，最大值也可能在端点取到，动画里${a<1}$时就是这样。
