---
id: math.analysis.uniform-convergence
title: |
  逐点收敛与一致收敛
goal: |
  会区分函数列的逐点收敛和一致收敛，并用上确界距离判断一致收敛。
prerequisites: [math.analysis.continuity, math.analysis.completeness]
minutes: 24
summary: |
  一致收敛要一个$N$管住所有$x$，等价于上确界距离趋于$0$。
status: reviewed
---

## 这一节要回答的问题

一串:term[连续函数]{id="math.analysis.continuous-function"}（continuous function）取极限，得到的函数还连续吗？柯西（Augustin-Louis Cauchy）1821 年在《分析教程》里断言会的。他说的是:term[级数]{id="math.analysis.series"}（series）：各项都连续，和就连续。级数的:term[部分和]{id="math.analysis.partial-sum"}（partial sum），正是一串函数。

看${f_n(x)=x^n}$，它们在$[0,1]$上个个连续。固定$x$，让${n\to\infty}$：

- ${0\le x<1}$时${x^n\to0}$。
- ${x=1}$时$x^n$一直是$1$。

得到的函数在$1$处断开了。毛病出在哪里？「$f_n$趋于$f$」能不能要求得更整齐一些，又怎么判断？

## 讲解

### 逐点收敛

上面是对每个$x$分别看数列$\{x^n\}$的:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）。不同的$x$，数列趋近极限的快慢不一样。

比如要${x^n<0.001}$。${x=\frac12}$时，${n=10}$就够了。${x=0.99}$时，$n$要到$688$才行。$x$越接近$1$，要的$n$越大。

::anchor{id="def-pointwise"}
设函数列（sequence of functions）$\{f_n\}$和函数$f$都定义在集合$D$上。如果对每个$x\in D$，数列$\{f_n(x)\}$都是:term[收敛数列]{id="math.analysis.convergent-sequence"}（convergent sequence），极限是$f(x)$，就说$\{f_n\}$在$D$上:term[逐点收敛]{id="math.analysis.pointwise-convergence"}（pointwise convergence）于$f$，$f$叫作极限函数（limit function）。

读法：每个点各看各的数列，各自都收敛就行。

为什么这样定义：这是最自然的说法。照数列极限的定义写出来，就是任给${x\in D}$和${\varepsilon>0}$，都有$N$，使得

$$
|f_n(x)-f(x)|<\varepsilon\qquad(n>N).
$$

这里的$N$可以随$x$变。上面的例子里，$x$越接近$1$，$N$就得越大。

反例：逐点收敛保不住:term[连续]{id="math.analysis.continuous-function"}。$x^n$个个连续，极限函数却在$1$处断开。

### 一致收敛

::anchor{id="def-uniform-convergence"}
设$\{f_n\}$和$f$都定义在集合$D$上。如果任给$\varepsilon>0$，都存在正整数$N$，使得当$n>N$时，对所有$x\in D$都有$|f_n(x)-f(x)|<\varepsilon$，就说$\{f_n\}$在$D$上:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）于$f$。

读法：误差的要求定下以后，同一个$N$对$D$里所有的点一起管用。

为什么这样定义：和:term[逐点收敛]{id="math.analysis.pointwise-convergence"}相比，只是把「任给$x$」挪到了「存在$N$」的后面。这样$N$只能依赖$\varepsilon$，不能随$x$变。

几何上看，${n>N}$以后，$f_n$的整个图像都落在一条带子里。带子以$f$的图像为准，上下各宽$\varepsilon$。

一致收敛一定逐点收敛，反过来不成立。反例是$x^n$，它在$[0,1)$上逐点收敛于$0$，却不一致收敛。

不管$n$多大，都取${x=\bigl(\frac12\bigr)^{1/n}}$。它在$[0,1)$里，而${x^n=\frac12}$。所以${\varepsilon=\frac12}$时找不到管用的$N$。

可设${0<r<1}$，只看$[0,r]$，它就一致收敛。这时${0\le x^n\le r^n}$。$r^n$和$x$无关，又趋于$0$。同一个函数列，在不同的集合上答案可以不同。

开头的问题也有了答案。照逐点收敛来理解，柯西的断言不对。看:term[级数]{id="math.analysis.series"}

$$
x+(x^2-x)+(x^3-x^2)+\cdots
$$

它的每一项都连续，前$n$项之和正是$x^n$，它的和却在$1$处断开。毛病出在$x^n$在$[0,1]$上不一致收敛。

要求一致收敛，断言就对了：:term[连续函数]{id="math.analysis.continuous-function"}列一致收敛时，极限函数一定连续。这是定理，这里不证，见[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-uniform-limit-continuous)。

### 上确界距离

验证:term[一致收敛]{id="math.analysis.uniform-convergence"}，要对所有$x$同时估计$|f_n(x)-f(x)|$。很自然地去看它在$D$上的:term[上确界]{id="math.analysis.supremum"}（supremum，sup）。所有$x$都满足${|f_n(x)-f(x)|<\varepsilon}$，差不多就是说这个上确界不超过$\varepsilon$。

::anchor{id="def-uniform-distance"}
设$f$、$g$都定义在非空集合$D$上，记$\|f-g\|_\infty=\sup_{x\in D}|f(x)-g(x)|$（$|f-g|$在$D$上无界时记作$+\infty$），叫作$f$和$g$在$D$上的:term[上确界距离]{id="math.analysis.uniform-distance"}（uniform distance）。

读法：把两个图像画在一起，看上下之间的缝最宽能有多宽。

为什么这样定义：它用一个数衡量两个函数在整个$D$上最多差多少。它还满足:term[三角不等式]{id="math.topology.triangle-inequality"}（triangle inequality）：

$$
\|f-h\|_\infty\le\|f-g\|_\infty+\|g-h\|_\infty .
$$

右边有$+\infty$时不用证。否则对每个${x\in D}$，

$$
\begin{aligned}
|f(x)-h(x)|&\le|f(x)-g(x)|+|g(x)-h(x)|\\
&\le\|f-g\|_\infty+\|g-h\|_\infty .
\end{aligned}
$$

右边和$x$无关，所以左边的上确界也不超过它。

边界情况：上确界不一定取得到。在$[0,1)$上${\|x^n-0\|_\infty=1}$，可没有一点让${x^n=1}$。

::anchor{id="thm-uniform-sup"}
**定理 1**　$\{f_n\}$在$D$上一致收敛于$f$，当且仅当$\|f_n-f\|_\infty\to0$。

读法：一致收敛，就是上下之间最宽的缝趋于$0$。前面有限个距离是$+\infty$也没有关系，要紧的是从某一项起都有限，并且趋于$0$。

:::proof
**证明**：设一致收敛，任给${\varepsilon>0}$，取定义里的$N$。${n>N}$时，所有$x$都满足${|f_n(x)-f(x)|<\varepsilon}$。所以${n>N}$时上确界${\|f_n-f\|_\infty\le\varepsilon}$。$\varepsilon$是任给的，所以${\|f_n-f\|_\infty\to0}$。

反过来，设${\|f_n-f\|_\infty\to0}$。任给${\varepsilon>0}$，从某一项起都有${\|f_n-f\|_\infty<\varepsilon}$，设是从第$N+1$项起。这时对所有${n>N}$和${x\in D}$，

$$
|f_n(x)-f(x)|\le\|f_n-f\|_\infty<\varepsilon ,
$$

所以一致收敛。
:::

为什么它有用：一致收敛本来要对所有的$x$同时说话，现在只要看一个数列$\|f_n-f\|_\infty$趋不趋于$0$。

要说明不一致收敛，只要找到${x_n\in D}$，使$|f_n(x_n)-f(x_n)|$不趋于$0$。因为它不超过$\|f_n-f\|_\infty$，它不趋于$0$，上确界距离也就不趋于$0$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1.04], y: [-0.06, 1.1] }
functions:
  - expr: "x^k + 0 * sqrt(1 - x)"
    label: |
      $y=x^k$
  - expr: "eps"
    label: |
      $y=\varepsilon$
points:
  - { x: "eps^(1 / k)", y: "eps" }
  - { x: "1", y: "1" }
sliders:
  - name: k
    min: 1
    max: 60
    step: 1
    default: 5
    label: |
      函数列的下标$k$
  - name: eps
    min: 0.05
    max: 0.5
    step: 0.05
    default: 0.2
    label: |
      $\varepsilon$
:::

$x^k$在$[0,1)$上的极限函数是$0$。极限函数上下各宽$\varepsilon$的带子，上沿就是横线${y=\varepsilon}$。标在横线上的点，横坐标是$\varepsilon^{1/k}$。在它右边，$x^k$都跑出了带子。

把$k$调大，这个点往右挪，可永远到不了$1$。不管$k$多大，$[0,1)$上总有一段在带子外面，这就是不:term[一致收敛]{id="math.analysis.uniform-convergence"}。只看$[0,r]$（${r<1}$）就不同了。$k$大到${r^k<\varepsilon}$以后，整段都进了带子。

右上角的点$(1,1)$是极限函数在${x=1}$处的值。$[0,1]$上的极限函数在那里断开。

![左：x/(1 + nx²) 的鼓包越来越矮，一致收敛于 0；右：nx/(1 + n²x²) 的鼓包高度一直是 1/2，越来越挤向 0，逐点收敛于 0 却不一致收敛](two-bumps.svg)

左边是例 1 的$\frac{x}{1+nx^2}$。鼓包越来越矮，:term[上确界距离]{id="math.analysis.uniform-distance"}趋于$0$，一致收敛。

右边是例 2 的$\frac{nx}{1+n^2x^2}$。鼓包的高度一直是$\frac12$，只是越来越挤向$0$。每个$x$处的值都趋于$0$，可上确界距离一直是$\frac12$。所以它只:term[逐点收敛]{id="math.analysis.pointwise-convergence"}，不一致收敛。

## 例题

### 例 1　$\frac{x}{1+nx^2}$在$\R$上一致收敛

证明$f_n(x)=\frac{x}{1+nx^2}$在$\R$上:term[一致收敛]{id="math.analysis.uniform-convergence"}于$0$。

**为什么想到这么做**：用定理 1，去求:term[上确界距离]{id="math.analysis.uniform-distance"}

$$
\|f_n-0\|_\infty=\sup_{x\in\R}\frac{|x|}{1+nx^2} .
$$

分母是$1$和$nx^2$相加。用均值不等式放小它，得到的$2\sqrt n\,|x|$正好和分子约掉$|x|$，剩下的数就和$x$无关了。

**推导**：${x=0}$时${f_n(0)=0}$。${x\ne0}$时，${1+nx^2\ge2\sqrt n\,|x|}$，所以

$$
|f_n(x)|\le\frac{|x|}{2\sqrt n\,|x|}=\frac{1}{2\sqrt n} .
$$

${nx^2=1}$时等号成立，也就是在${x=\frac{1}{\sqrt n}}$处取到这个值。所以${\|f_n-0\|_\infty=\frac{1}{2\sqrt n}}$，它趋于$0$。由定理 1，$f_n$在$\R$上一致收敛于$0$。

这就是说，误差有一个和$x$无关的上限。${n=10000}$时，整条曲线离横轴都不超过$0.005$，不管$x$是多少。

### 例 2　$\frac{nx}{1+n^2x^2}$逐点收敛而不一致收敛

设$g_n(x)=\frac{nx}{1+n^2x^2}$，$0\le x\le1$。证明$g_n$在$[0,1]$上:term[逐点收敛]{id="math.analysis.pointwise-convergence"}于$0$，但不:term[一致收敛]{id="math.analysis.uniform-convergence"}。再设$0<\delta<1$，证明它在$[\delta,1]$上一致收敛。

**为什么想到这么做**：逐点收敛就是固定$x$看数列。要否定一致收敛，照定理 1 后面说的，找一串$x_n$，使$g_n(x_n)$不趋于$0$。$g_n(x)$只和乘积$nx$有关。${nx=1}$时它等于$\frac12$，所以取${x_n=\frac1n}$。

**推导**：先看逐点收敛。${x=0}$时${g_n(0)=0}$。${0<x\le1}$时，

$$
0\le g_n(x)\le\frac{nx}{n^2x^2}=\frac{1}{nx}\to0 .
$$

所以$g_n$在$[0,1]$上逐点收敛于$0$。

再看$[0,1]$上是不是一致。${g_n\bigl(\frac1n\bigr)=\frac12}$，所以${\|g_n-0\|_\infty\ge\frac12}$，不趋于$0$。由定理 1，不一致收敛。

最后看$[\delta,1]$。这里${0\le g_n(x)\le\frac{1}{nx}\le\frac{1}{n\delta}}$，所以${\|g_n-0\|_\infty\le\frac{1}{n\delta}}$，它趋于$0$，一致收敛。

毛病只出在$0$附近。鼓包的最高点${x=\frac1n}$越来越靠近$0$，高度却不变。固定一个${x>0}$，鼓包迟早会挪到它的左边。可不管$n$多大，总有别的点正处在鼓包上。

## 常见误区

- 「每一点都:term[收敛]{id="math.analysis.convergent-sequence"}，就是:term[一致收敛]{id="math.analysis.uniform-convergence"}。」不对，看例 2 的$g_n$。它在$[0,1]$上:term[逐点收敛]{id="math.analysis.pointwise-convergence"}于$0$，:term[上确界距离]{id="math.analysis.uniform-distance"}却一直不小于$\frac12$。
- 「判断一致收敛，看$|f_n(x)-f(x)|$的最大值。」要看的是:term[上确界]{id="math.analysis.supremum"}，最大值不一定有。在$[0,1)$上，$|x^n-0|$的上确界是$1$，却没有一点取到它。
- 「在每个$[0,r]$（${r<1}$）上一致收敛，就在$[0,1)$上一致收敛。」不对：$x^n$就是反例。两种说法差在哪里，见第 8 题。
- 「极限函数:term[连续]{id="math.analysis.continuous-function"}，收敛就是一致的。」不对：例 2 的极限函数是$0$，处处连续，收敛却不一致。
