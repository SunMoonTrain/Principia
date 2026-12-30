---
id: math.analysis.integrable-functions
title: |
  哪些函数可积
goal: |
  会证明闭区间上的连续函数和单调函数都可积，并举出不可积的有界函数。
prerequisites: [math.analysis.riemann-integral, math.analysis.uniform-continuity]
minutes: 26
summary: |
  闭区间上的单调函数、连续函数都可积，有界函数却不一定。
status: reviewed
---

## 这一节要回答的问题

看$[0,1]$上的两个函数。第一个是一段楼梯，在$\frac12,\frac13,\frac14,\dots$每一处都往上跳一级。越靠近$0$，台阶越密，一共有无穷多级。

第二个在$0$处取$0$，在别处等于$\sin\frac1x$。越靠近$0$，它摆动得越快，在$-1$和$1$之间来回无穷多次。

它们都不:term[连续]{id="math.analysis.continuous-function"}（continuous）。它们:term[可积]{id="math.analysis.riemann-integral"}（Riemann integrable）吗？

狄利克雷函数（Dirichlet function）也不连续，它就不可积。差别在哪里？常见的函数里，又有哪些不用一个个去验，就知道可积？

## 讲解

### 单调函数可积

::anchor{id="thm-monotone-integrable"}
**定理 1**　$[a,b]$上的单调函数都:term[可积]{id="math.analysis.riemann-integral"}。

读法：只升不降，或者只降不升，就一定有积分。连不连续都不要紧。

:::proof
**证明**：先设$f$递增。这时${f(a)\le f(x)\le f(b)}$，所以$f$:term[有界]{id="math.analysis.bounded-function"}（bounded function）。取$n$等分的:term[分割]{id="math.analysis.partition"}（partition）$P_n$，每段长$\frac{b-a}{n}$。

$f$递增，所以每一段上的:term[上确界]{id="math.analysis.supremum"}（supremum，sup）就是右端点的值，:term[下确界]{id="math.analysis.infimum"}（infimum，inf）就是左端点的值。于是:term[上和]{id="math.analysis.upper-sum"}（upper sum）与:term[下和]{id="math.analysis.lower-sum"}（lower sum）之差是

$$
U(f,P_n)-L(f,P_n)=\sum_{i=1}^n\bigl[f(x_i)-f(x_{i-1})\bigr]\frac{b-a}{n}=\frac{\bigl(f(b)-f(a)\bigr)(b-a)}{n} .
$$

任给${\varepsilon>0}$，由:term[阿基米德性质]{id="math.analysis.archimedean-property"}（Archimedean property），可以取$n$大到右边小于$\varepsilon$。由:term[可积准则]{id="math.analysis.integrability-criterion"}（Riemann's criterion），$f$可积。

再设$f$递减。这时上确界在左端点取到，下确界在右端点取到。同样算，差是$\frac{(f(a)-f(b))(b-a)}{n}$，也能小于$\varepsilon$。
:::

为什么这么简单：方括号里的差首尾相消，加起来正好是$f(b)-f(a)$。每一个差，就是$f$在那一段上的[振幅](lesson:math.analysis.riemann-integral#def-oscillation)（oscillation）。所以递增函数各段的振幅加起来，总是从左端到右端一共升高的那么多。

$f$在哪里跳、跳多少次，都不改变这个总数。段长再取小，上和与下和之差就小。所以单调函数即使有无穷多个间断点（point of discontinuity），也照样可积（例 2）。

### 连续函数可积

::anchor{id="thm-continuous-integrable"}
**定理 2**　$[a,b]$上的:term[连续函数]{id="math.analysis.continuous-function"}都:term[可积]{id="math.analysis.riemann-integral"}。

读法：在一个闭区间上处处不断开，就一定有积分。它升几次、降几次都不要紧。

:::proof
**证明**：由:term[康托尔定理]{id="math.analysis.heine-cantor-theorem"}（Heine-Cantor theorem），$f$在$[a,b]$上:term[一致连续]{id="math.analysis.uniform-continuity"}（uniform continuity）。任给${\varepsilon>0}$，记${\eta=\frac{\varepsilon}{2(b-a)}}$。于是有${\delta>0}$，使相距小于$\delta$的任意两点，函数值都相差小于$\eta$。

取一个每段都短于$\delta$的:term[分割]{id="math.analysis.partition"}$P$，比如等分成${n>\frac{b-a}{\delta}}$段。

先说明$f$:term[有界]{id="math.analysis.bounded-function"}。同一段里任意两点的函数值相差小于$\eta$。所以在这一段上，$|f|$不超过左端点处的$|f|$加$\eta$。段数有限，$f$在$[a,b]$上就有界，:term[上和]{id="math.analysis.upper-sum"}、:term[下和]{id="math.analysis.lower-sum"}有意义。

再看振幅。在同一段里任取$x$、$y$，都有${f(x)<f(y)+\eta}$。

固定$y$，对$x$取:term[上确界]{id="math.analysis.supremum"}，得${M_i\le f(y)+\eta}$。再对$y$取:term[下确界]{id="math.analysis.infimum"}，得${M_i-m_i\le\eta}$。所以

$$
U(f,P)-L(f,P)=\sum_{i=1}^n(M_i-m_i)\Delta x_i\le\eta\,(b-a)=\frac\varepsilon2<\varepsilon .
$$

由:term[可积准则]{id="math.analysis.integrability-criterion"}，$f$可积。
:::

为什么用一致连续：它给出的$\delta$对整个区间都管用。照同一个段长去切，每一段上的振幅就都小。只用「每一点都连续」去写会卡住，理由见[一致连续](lesson:math.analysis.uniform-continuity)第 8 题。

有界性这里直接从一致连续推出。也可以用[有界性定理与最值定理](lesson:math.analysis.extreme-value#thm-boundedness)里的:term[有界性定理]{id="math.analysis.boundedness-theorem"}（boundedness theorem）。

「每一段上的振幅都小」是这个证明的做法，不是可积准则的要求。准则只要求各段的振幅乘段长，加起来能任意小。例 1 就有一段，振幅总是$2$。

### 有界却不可积

狄利克雷函数$D(x)$在有理数处取$1$，在无理数处取$0$。[黎曼积分与达布和](lesson:math.analysis.riemann-integral#def-oscillation)里看过，它在每一段上的振幅都是$1$。所以对$[a,b]$的每个:term[分割]{id="math.analysis.partition"}，

$$
U(D,P)-L(D,P)=b-a .
$$

怎么分都压不下去。$D$:term[有界]{id="math.analysis.bounded-function"}，却不:term[可积]{id="math.analysis.riemann-integral"}。

差别就在振幅大的那些段。有界的函数要可积，这些段的总长必须能取得任意小，不管「大」的门槛定得多低。几种函数对照着看：

- $D$的振幅在哪里都不变小。门槛定为$1$，振幅大的段总是占满整个区间。
- 定理 2 里的:term[连续函数]{id="math.analysis.continuous-function"}，分得够细以后，就没有振幅大的段。
- 例 1 的函数，只有$0$旁边的振幅大。那一段可以取得任意短。
- 例 2 的递增函数，各段振幅的总和是固定的。所以振幅大的段再怎么分也不超过某个数目。段长能任意小，它们的总长也就能任意小。

可积函数的间断点到底能有多少，见第 7 题。

## 几何图像

![递增函数在五等分下，每一段的振幅是一个小矩形；把它们平移到同一列，正好叠成高 f(b) − f(a)、宽 (b − a)/n 的一条](monotone-stack.svg)

这是定理 1 的证明。左边每一段上有一个小矩形，底边在$m_i$，顶边在$M_i$。它的高就是$f$在那一段上的振幅，宽是段长。所有小矩形的面积加起来，就是$U-L$。

把它们平移到右边的同一列，正好从$f(a)$叠到$f(b)$，不重叠，也不留空。所以

$$
U-L=\bigl(f(b)-f(a)\bigr)\cdot\frac{b-a}{n} .
$$

段数$n$越大，这一列越窄，面积就越小。

:::anim{component="function-plot"}
range: { x: [0, 1], y: [0, 1.1] }
functions:
  - expr: "4 * x * (1 - x)"
    label: |
      $y=4x(1-x)$
  - expr: "4 * min(max(0.5, min(floor(k * x), k - 1) / k), min(floor(k * x), k - 1) / k + 1 / k) * (1 - min(max(0.5, min(floor(k * x), k - 1) / k), min(floor(k * x), k - 1) / k + 1 / k))"
    label: |
      上和的矩形顶边
  - expr: "min(4 * (min(floor(k * x), k - 1) / k) * (1 - min(floor(k * x), k - 1) / k), 4 * (min(floor(k * x), k - 1) / k + 1 / k) * (1 - min(floor(k * x), k - 1) / k - 1 / k))"
    label: |
      下和的矩形顶边
sliders:
  - name: k
    min: 5
    max: 40
    step: 1
    default: 6
    label: |
      等分的段数$k$
:::

$4x(1-x)$先升后降，不是单调函数，可它:term[连续]{id="math.analysis.continuous-function"}。把$[0,1]$等分成$k$段。上面的台阶是每一段上的:term[上确界]{id="math.analysis.supremum"}，下面的是:term[下确界]{id="math.analysis.infimum"}。两条台阶之间的面积，就是$U-L$。

拖动滑块把$k$调大，每一段同时变窄，每一段上的振幅也一起变小。这正是定理 2 证明里做的事：同一个段长，对所有的段都管用。

## 例题

### 例 1　只有一个间断点的有界函数

设${0<x\le1}$时${f(x)=\sin\frac1x}$，又设${f(0)=0}$。证明$f$在$[0,1]$上:term[可积]{id="math.analysis.riemann-integral"}。

**为什么想到这么做**：$f$只在$0$处不:term[连续]{id="math.analysis.continuous-function"}，离开$0$就是连续函数。把$0$旁边的一小段单独拿出来。那里的振幅虽然是$2$，段却可以取得很短。剩下的部分用定理 2。

**推导**：任给${\varepsilon>0}$。取正数$\delta$，它不超过$\frac\varepsilon4$，也小于$1$。

$f$在$[\delta,1]$上连续，由定理 2 可积。由:term[可积准则]{id="math.analysis.integrability-criterion"}，有$[\delta,1]$的:term[分割]{id="math.analysis.partition"}$Q$，使它的:term[上和]{id="math.analysis.upper-sum"}与:term[下和]{id="math.analysis.lower-sum"}之差小于$\frac\varepsilon2$。在它前面添上分点$0$，就成了$[0,1]$的一个分割$P$。

$P$的上和与下和之差有两部分：

- $[\delta,1]$上的部分，小于$\frac\varepsilon2$。
- $[0,\delta]$这一段。${|f|\le1}$，振幅不超过$2$，所以贡献至多${2\delta\le\frac\varepsilon2}$。

加起来，${U(f,P)-L(f,P)<\varepsilon}$，所以$f$可积。

开头的第二个函数就是它。摆动无穷多次不要紧，这些摆动几乎全挤在$0$旁边。那一段要多短有多短，对面积的影响就要多小有多小。

### 例 2　有无穷多个间断点的单调函数

开头的楼梯可以这样写。${f(0)=0}$。对每个正整数$k$，${\frac1{k+1}<x\le\frac1k}$时${f(x)=\frac1k}$。证明$f$在$[0,1]$上:term[可积]{id="math.analysis.riemann-integral"}。

**为什么想到这么做**：$f$有无穷多处跳跃，不:term[连续]{id="math.analysis.continuous-function"}，用不上定理 2。可它一级一级往上走，是递增函数。定理 1 根本不管它在哪里跳。

**推导**：先看$f$递增。$x$越大，它所在的那一段的$k$就越小或者不变，$\frac1k$也就越大或者不变。${f(0)=0}$又比别处的值都小。所以$f$在$[0,1]$上递增，由定理 1，$f$可积。

再看它确实有无穷多处跳跃。取${k\ge2}$，看$\frac1k$这一点。那里的值是$\frac1k$，右边紧挨着的值却是$\frac1{k-1}$，跳了一下。

$[0,1]$等分成$n$段时，:term[上和]{id="math.analysis.upper-sum"}与:term[下和]{id="math.analysis.lower-sum"}之差是

$$
U-L=\frac{(1-0)\cdot1}{n}=\frac1n .
$$

分成一千段，两个和就只差千分之一。断开的地方有无穷多处，可所有的跳加起来，一共只升高了$1$，所以积分照样有。

## 常见误区

- 「:term[可积]{id="math.analysis.riemann-integral"}的函数一定:term[连续]{id="math.analysis.continuous-function"}。」不对：例 1 在$0$处不连续，例 2 有无穷多个间断点，两个都可积。
- 「间断点有无穷多个，就一定不可积。」不对，例 2 就是反例。连每个:term[有理点]{id="math.number-theory.rational-point"}（rational point）都是间断点的函数，也可能可积，见第 6 题的托梅函数（Thomae's function）。
- 「可积，就要能把每一段上的振幅都压小。」不对：例 1 里含$0$的那一段，不管取得多短，振幅总是$2$。要压小的是各段振幅乘段长的总和，见:term[可积准则]{id="math.analysis.integrability-criterion"}。
