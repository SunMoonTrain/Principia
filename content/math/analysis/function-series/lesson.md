---
id: math.analysis.function-series
title: |
  函数项级数与魏尔斯特拉斯判别法
goal: |
  会用魏尔斯特拉斯判别法证明函数项级数一致收敛。
prerequisites: [math.analysis.uniform-convergence, math.analysis.series-cauchy]
minutes: 28
summary: |
  各项的绝对值被一个收敛的数项级数压住，函数项级数就一致收敛。
status: reviewed
---

## 这一节要回答的问题

1872 年，魏尔斯特拉斯（Karl Weierstrass）讲了一类怪函数。照他的条件取一组数，就是

$$
f(x)=\cos(\pi x)+\frac{\cos(13\pi x)}{2}+\frac{\cos(13^2\pi x)}{2^2}+\frac{\cos(13^3\pi x)}{2^3}+\cdots
$$

无穷多个波叠在一起，一个比一个抖得快。他证明了，这个函数在每一点都不:term[可导]{id="math.analysis.differentiable-function"}（differentiable）。图像放大多少倍，都不会变得平滑。

更奇怪的是，它却处处:term[连续]{id="math.analysis.continuous-function"}（continuous）。无穷多个连续函数相加，和本来可能断开，[逐点收敛与一致收敛](lesson:math.analysis.uniform-convergence#def-uniform-convergence)里就有这样的例子。

凭什么这个函数不断开？它的和写不出简单的式子，怎么判断？

## 讲解

### 函数项级数

看等比级数（geometric series）$1+x+x^2+\cdots$。对$(-1,1)$里的每个$x$，它都是:term[收敛级数]{id="math.analysis.convergent-series"}（convergent series），和是$\frac{1}{1-x}$。

把$x$当变量，这就是一串函数$1,x,x^2,\dots$相加。前$n+1$项的和$1+x+\cdots+x^n$，是一列函数。

::anchor{id="def-function-series"}
设$u_1,u_2,\dots$都定义在集合$D$上，$S_n(x)=u_1(x)+u_2(x)+\cdots+u_n(x)$。$\sum u_n(x)$叫作$D$上的:term[函数项级数]{id="math.analysis.function-series"}（series of functions），$S_n$叫作它的:term[部分和]{id="math.analysis.partial-sum"}（partial sum）。若$\{S_n\}$在$D$上:term[逐点收敛]{id="math.analysis.pointwise-convergence"}（pointwise convergence）于$S$，就说:term[级数]{id="math.analysis.series"}（series）在$D$上逐点收敛，$S$叫作和函数（sum function）；若$\{S_n\}$在$D$上:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）于$S$，就说级数在$D$上一致收敛。下标也可以从$0$开始，比如$\sum_{n=0}^\infty x^n$。

读法：函数项级数就是一列部分和函数。它怎样收敛，就看这列函数怎样收敛。

为什么这样定义：固定$x$，它就是一个数项级数（series of numbers），和是$S(x)$。把部分和看成一列函数，[逐点收敛与一致收敛](lesson:math.analysis.uniform-convergence)里的概念就能直接搬过来。

边界情况：$\sum_{n=0}^\infty x^n$在$(-1,1)$上逐点收敛，却不一致收敛。和函数减去部分和，差是

$$
\frac{1}{1-x}-(1+x+\cdots+x^n)=\frac{x^{n+1}}{1-x} .
$$

不管$n$多大，$x$从左边趋于$1$时，它都没有:term[上界]{id="math.analysis.upper-bound"}（upper bound）。

### 一致收敛的柯西准则

按定义判断:term[一致收敛]{id="math.analysis.uniform-convergence"}，要先知道和函数，可和函数常常写不出来。于是又用:term[柯西收敛准则]{id="math.analysis.cauchy-criterion"}（Cauchy criterion）的想法：不看:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim），只看项与项之间。

::anchor{id="thm-uniform-cauchy"}
**定理 1**　函数列$\{f_n\}$在$D$上一致收敛（于某个函数），当且仅当任给$\varepsilon>0$，都存在正整数$N$，使得当$m,n>N$时，对所有$x\in D$都有$|f_m(x)-f_n(x)|<\varepsilon$。这叫作:term[一致收敛的柯西准则]{id="math.analysis.uniform-cauchy-criterion"}（Cauchy criterion for uniform convergence）。

读法：靠后的任意两个函数，图像处处都挨得很近，就一致收敛。

:::proof
**证明**：设$\{f_n\}$一致收敛于$f$。任给${\varepsilon>0}$，从某个$N$以后，处处有${|f_n(x)-f(x)|<\frac\varepsilon2}$。于是${m,n>N}$时，对所有$x$，

$$
|f_m(x)-f_n(x)|\le|f_m(x)-f(x)|+|f(x)-f_n(x)|<\varepsilon .
$$

反过来，设条件成立。固定$x$，数列$\{f_n(x)\}$是:term[柯西列]{id="math.analysis.cauchy-sequence"}（Cauchy sequence）。由柯西收敛准则，它是:term[收敛数列]{id="math.analysis.convergent-sequence"}（convergent sequence）。把极限记作$f(x)$，就得到$D$上的一个函数$f$。

再证$\{f_n\}$一致地趋于$f$。任给${\varepsilon>0}$，取条件里的$N$。固定$x$和一个${n>N}$。在${|f_m(x)-f_n(x)|<\varepsilon}$里令${m\to\infty}$，由:term[保不等式性]{id="math.analysis.order-limit-theorem"}（order limit theorem），

$$
|f(x)-f_n(x)|\le\varepsilon .
$$

$N$和$x$无关，所以这对所有${x\in D}$都成立。也就是说，${n>N}$时${\|f_n-f\|_\infty\le\varepsilon}$。于是${\|f_n-f\|_\infty\to0}$，$\{f_n\}$一致收敛于$f$。
:::

为什么想到这么做：先逐点用柯西收敛准则，造出极限函数。再把「对所有$x$」一路带到极限里。$N$只依赖$\varepsilon$，一致性就保住了。

把定理用到:term[部分和]{id="math.analysis.partial-sum"}上，取${f_n=S_n}$。${n>m}$时

$$
S_n(x)-S_m(x)=u_{m+1}(x)+\cdots+u_n(x) ,
$$

就得到下面的推论。

::anchor{id="thm-series-uniform-cauchy"}
**推论**　:term[函数项级数]{id="math.analysis.function-series"}$\sum u_n(x)$在$D$上一致收敛，当且仅当任给$\varepsilon>0$，都有$N$，使${n>m>N}$时，对所有${x\in D}$都有${|u_{m+1}(x)+\cdots+u_n(x)|<\varepsilon}$。特别地（取$n=m+1$），一致收敛的:term[级数]{id="math.analysis.series"}满足$\|u_n\|_\infty\to0$。

读法：靠后的任意一段加起来，在整个$D$上处处都小。$\|u_n\|_\infty$是第$n$项和$0$的:term[上确界距离]{id="math.analysis.uniform-distance"}（uniform distance）。它不趋于$0$，就不用再看了，级数一定不一致收敛。

### 魏尔斯特拉斯判别法

看$\sum\frac{\sin nx}{n^2}$。不管$x$是多少，第$n$项的绝对值都不超过$\frac{1}{n^2}$。所以截出它的任意一段和，绝对值都被$\sum\frac{1}{n^2}$的同一段和压住，而后者和$x$无关。

::anchor{id="thm-weierstrass-m-test"}
**定理 2**　若有数列$\{M_n\}$，使所有$x\in D$都满足$|u_n(x)|\le M_n$，并且$\sum M_n$:term[收敛]{id="math.analysis.convergent-series"}，则$\sum u_n(x)$在$D$上:term[一致收敛]{id="math.analysis.uniform-convergence"}，并且对每个$x$都:term[绝对收敛]{id="math.analysis.absolute-convergence"}（absolute convergence）。这叫作:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}（Weierstrass M-test）。

读法：每一项都有一个和$x$无关的上限，这些上限加得出有限的和，就一致收敛。

:::proof
**证明**：任给${\varepsilon>0}$，对$\sum M_n$用:term[级数的柯西准则]{id="math.analysis.series-cauchy-criterion"}（Cauchy criterion for series），得到$N$。${n>m>N}$时，对所有${x\in D}$，

$$
\begin{aligned}
|u_{m+1}(x)+\cdots+u_n(x)|&\le|u_{m+1}(x)|+\cdots+|u_n(x)|\\
&\le M_{m+1}+\cdots+M_n<\varepsilon .
\end{aligned}
$$

由定理 1 的推论，:term[级数]{id="math.analysis.series"}在$D$上一致收敛。

中间那个和也小于$\varepsilon$，所以固定$x$时$\sum|u_n(x)|$满足柯西准则。这就是说，级数对每个$x$都绝对收敛。
:::

为什么它好用：不必知道和函数，要找的只是一串和$x$无关的:term[上界]{id="math.analysis.upper-bound"}。最好的选择是${M_n=\|u_n\|_\infty}$，它是管用的上界里最小的。所以判别法也可以说成：$\sum\|u_n\|_\infty$收敛，级数就一致收敛。

反过来不成立：一致收敛的级数，不一定找得到这样的$M_n$（第 5 题）。

现在回答开头的问题。下标从 0 数起，第$n$项是$\frac{\cos(13^n\pi x)}{2^n}$。它的绝对值不超过$\frac{1}{2^n}$，而$\sum\frac{1}{2^n}$收敛。由魏尔斯特拉斯判别法，这个级数在$\R$上一致收敛。

它的:term[部分和]{id="math.analysis.partial-sum"}是有限个:term[连续函数]{id="math.analysis.continuous-function"}相加，都连续。连续函数列一致收敛时，极限函数一定连续。这是定理，这里不证，见[一致收敛与极限交换](lesson:math.analysis.uniform-limit-theorems#thm-uniform-limit-continuous)。所以$f$处处连续。

波抖得再快也不要紧。要紧的是波的高度缩得够快，加起来有限。至于$f$为什么处处不可导，要用别的办法，这里不证。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1, 0.9], y: [-0.3, 10.5] }
functions:
  - expr: "1 / (1 - x)"
    label: |
      和函数$y=\frac{1}{1-x}$
  - expr: "(1 - x^(k + 1)) / (1 - x)"
    label: |
      部分和$y=1+x+\cdots+x^k$
points:
  - { x: "r", y: "1 / (1 - r)" }
  - { x: "r", y: "(1 - r^(k + 1)) / (1 - r)" }
sliders:
  - name: k
    min: 1
    max: 25
    step: 1
    default: 5
    label: |
      部分和的最高次数$k$
  - name: r
    min: 0.3
    max: 0.85
    step: 0.05
    default: 0.6
    label: |
      $r$
:::

两条曲线是$\sum_{n=0}^\infty x^n$的:term[部分和]{id="math.analysis.partial-sum"}$1+x+\cdots+x^k$和它的和函数$\frac{1}{1-x}$。在$[-r,r]$上，两者在${x=r}$处差得最多，图上标出了那里的两个点。

把$k$调大，这两个点就靠在一起，整个$[-r,r]$上的曲线也跟着靠拢。这是$[-r,r]$上的:term[一致收敛]{id="math.analysis.uniform-convergence"}。

可取定$k$，从原点往右看，两条曲线越分越开。在$(-1,1)$上，不管$k$多大，差的:term[上确界]{id="math.analysis.supremum"}（supremum，sup）都是$+\infty$。

![级数 Σ sin(kx)/k² 的部分和 S₁、S₂、S₄、S₆₄，越来越不透明；误差上界 1/n 和 x 无关，整条曲线一起被压向和函数](partial-sums.svg)

这是例 1 的$\sum\frac{\sin kx}{k^2}$，四条曲线是它的部分和。${n=64}$的那条，已经看不出它与和函数的差别。

:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}给出的误差:term[上界]{id="math.analysis.upper-bound"}和$x$无关：

$$
\frac{1}{(n+1)^2}+\frac{1}{(n+2)^2}+\cdots\le\frac1n .
$$

所以整条曲线一起被压向和函数。

## 例题

### 例 1　$\sum\frac{\sin nx}{n^2}$在$\R$上一致收敛

证明$\sum_{n=1}^\infty\frac{\sin nx}{n^2}$在$\R$上:term[一致收敛]{id="math.analysis.uniform-convergence"}，并估计用前$n$项代替和函数时的误差。

**为什么想到这么做**：每一项的绝对值都不超过$\frac{1}{n^2}$，和$x$无关，正好用:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}。误差就是余下各项之和，同样用$\frac{1}{k^2}$放大。

**推导**：对所有${x\in\R}$，${\bigl|\frac{\sin nx}{n^2}\bigr|\le\frac{1}{n^2}}$。$\sum\frac{1}{n^2}$:term[收敛]{id="math.analysis.convergent-series"}，见[级数的柯西准则与绝对收敛](lesson:math.analysis.series-cauchy)的例 1。由魏尔斯特拉斯判别法，:term[级数]{id="math.analysis.series"}在$\R$上一致收敛。

记和函数为$S$，:term[部分和]{id="math.analysis.partial-sum"}为$S_n$。那道例题还证明了，${m>n}$时

$$
\frac{1}{(n+1)^2}+\cdots+\frac{1}{m^2}<\frac1n .
$$

所以${|S_m(x)-S_n(x)|<\frac1n}$。令${m\to\infty}$，得${|S(x)-S_n(x)|\le\frac1n}$，对所有$x$都成立。

这就是说，取前 100 项，整条曲线处处都准到$0.01$以内。不必逐个$x$去检查。

### 例 2　$\sum x^n$在哪里一致收敛

设${0<r<1}$。证明$\sum_{n=0}^\infty x^n$在每个$[-r,r]$上:term[一致收敛]{id="math.analysis.uniform-convergence"}，在$(-1,1)$上不一致收敛。

**为什么想到这么做**：在$[-r,r]$上，各项有和$x$无关的上限$r^n$，可以用:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}。在$(-1,1)$上要否定一致收敛，最省事的是看必要条件${\|u_n\|_\infty\to0}$。

**推导**：在$[-r,r]$上，${|x^n|\le r^n}$，等比:term[级数]{id="math.analysis.series"}$\sum r^n$:term[收敛]{id="math.analysis.convergent-series"}。由魏尔斯特拉斯判别法，一致收敛。

在$(-1,1)$上，${\|x^n\|_\infty=\sup_{-1<x<1}|x|^n=1}$，不趋于$0$。由定理 1 的推论，不一致收敛。

两件事并不矛盾，因为一致收敛要一个$N$管住整个集合。每个$[-r,r]$都有自己的$N$。可$r$越接近$1$，$N$就得越大。没有一个$N$能管住整个$(-1,1)$。

## 常见误区

- 「每一点都:term[绝对收敛]{id="math.analysis.absolute-convergence"}，就:term[一致收敛]{id="math.analysis.uniform-convergence"}。」不对：$\sum x^n$在$(-1,1)$上每一点都绝对收敛，却不一致收敛（例 2）。
- 「:term[魏尔斯特拉斯判别法]{id="math.analysis.weierstrass-m-test"}用不上，就不一致收敛。」不对：判别法只是充分条件。第 5 题的:term[级数]{id="math.analysis.series"}一致收敛，却找不到:term[收敛]{id="math.analysis.convergent-series"}的$\sum M_n$。
- 「$M_n$可以随$x$变。」不对：$M_n$必须对所有$x$都管用。对每个$x$分别找一个收敛的数项级数来压，只能说明每一点都绝对收敛。
- 「${\|u_n\|_\infty\to0}$，级数就一致收敛。」不对：取常数函数${u_n(x)=\frac1n}$，这时${\|u_n\|_\infty=\frac1n}$趋于$0$，级数却处处:term[发散]{id="math.analysis.divergent-series"}（divergent series）。这只是必要条件。
