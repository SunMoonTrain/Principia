---
id: math.analysis.uniform-limit-theorems
title: |
  一致收敛与极限交换
goal: |
  会用一致收敛保证极限函数连续，并判断什么时候可以交换极限与积分、极限与求导的次序。
prerequisites: [math.analysis.uniform-convergence, math.analysis.ftc-proof]
minutes: 28
summary: |
  一致收敛保住连续，能和积分交换次序；求导要导函数一致收敛。
status: reviewed
---

## 这一节要回答的问题

在$x$轴上搭一顶三角形的「帐篷」（tent function）。它的底是$\bigl[0,\frac2n\bigr]$，高是$n$（${n\ge2}$）。在$[0,1]$的其余地方，函数值都是$0$。不管$n$多大，它的面积都是$1$。

让$n$越来越大，帐篷就越来越窄，越来越高。随便盯住一点${x>0}$，帐篷迟早会缩到它的左边，那里的值从此是$0$。$0$处的值本来就是$0$。

每一点处最后都是$0$，面积却始终是$1$。这$1$个单位的面积跑到哪里去了？

出毛病的不只是面积：

- $x^n$在$[0,1]$上个个:term[连续]{id="math.analysis.continuous-function"}（continuous），极限函数却在$1$处断开。
- $\frac{\sin n^2x}{n}$整体趋于$0$。它在$0$处的导数却是$n$，越来越大。

先取极限再积分、求导，和先积分、求导再取极限，什么时候结果一样？

## 讲解

### 一致收敛保持连续

[逐点收敛与一致收敛](lesson:math.analysis.uniform-convergence#def-uniform-convergence)里说过，$x^n$的毛病出在它在$[0,1]$上不:term[一致收敛]{id="math.analysis.uniform-convergence"}（uniform convergence）。补上这个条件，断口就不会出现。

::anchor{id="thm-uniform-limit-continuous"}
**定理 1**　设每个$f_n$在$D$上:term[连续]{id="math.analysis.continuous-function"}，$\{f_n\}$在$D$上一致收敛于$f$，则$f$在$D$上连续。

读法：一串没有断口的图像整个贴向$f$的图像，$f$的图像也就没有断口。

:::proof
**证明**：任取${x_0\in D}$和${\varepsilon>0}$。由一致收敛，有$n$使:term[上确界距离]{id="math.analysis.uniform-distance"}（uniform distance）${\|f_n-f\|_\infty<\frac\varepsilon3}$。把这个$n$固定下来。

$f_n$在$x_0$处连续，所以有${\delta>0}$，使

$$
|f_n(x)-f_n(x_0)|<\frac\varepsilon3\qquad(x\in D,\ |x-x_0|<\delta) .
$$

对这样的$x$，

$$
\begin{aligned}
|f(x)-f(x_0)|&\le|f(x)-f_n(x)|+|f_n(x)-f_n(x_0)|\\
&\quad+|f_n(x_0)-f(x_0)|\\
&<\frac\varepsilon3+\frac\varepsilon3+\frac\varepsilon3=\varepsilon ,
\end{aligned}
$$

所以$f$在$x_0$处连续。
:::

为什么想到这么做：$f$本身不好直接估计，就借一个处处都离它很近的$f_n$过渡。这样${|f(x)-f(x_0)|}$就拆成了三段。

一致收敛的作用是：同一个$n$，在$x$和$x_0$两处都管用。只是:term[逐点收敛]{id="math.analysis.pointwise-convergence"}（pointwise convergence）的话，$x$变了，$n$也可能要跟着变。中间那一段就没法用某一个$f_n$的连续性了。

定理 1 说的也是交换两个极限的次序。设$x_0$的任意近处都有$D$里别的点，结论就是

$$
\lim_{x\to x_0}\lim_{n\to\infty}f_n(x)=\lim_{n\to\infty}\lim_{x\to x_0}f_n(x) .
$$

$x^n$在$[0,1]$上不一致收敛，在${x_0=1}$处就换不得。左边是$0$，右边是$1$。

证明里只看了$x_0$附近的$x$。所以不必在整个$D$上一致收敛，每一点附近一致收敛就够了。比如${r<1}$时，$x^n$在$[0,r]$上一致收敛。$r$可以取到离$1$任意近，所以极限函数在$[0,1)$上连续。

### 积分与极限交换

::anchor{id="thm-integral-interchange"}
**定理 2**　设每个$f_n$在$[a,b]$上:term[可积]{id="math.analysis.riemann-integral"}（Riemann integrable），$\{f_n\}$在$[a,b]$上:term[一致收敛]{id="math.analysis.uniform-convergence"}于$f$，则$f$在$[a,b]$上可积，并且$\Bigl|\int_a^bf-\int_a^bf_n\Bigr|\le(b-a)\|f-f_n\|_\infty$，从而$\int_a^bf=\lim_{n\to\infty}\int_a^bf_n$。

读法：上下之间最宽的缝乘上区间的长度，就管住了两块面积之差。缝趋于$0$，面积之差也趋于$0$。

:::proof
**证明**：先看$f$:term[有界]{id="math.analysis.bounded-function"}（bounded function）。由一致收敛，取一个$n$使$\|f-f_n\|_\infty$有限。$f_n$可积，所以有界。于是${|f|\le|f_n|+\|f-f_n\|_\infty}$也有界。

每个$f_n$都有界，所以对每个$n$，${\eta=\|f-f_n\|_\infty}$都是有限的数。

取定$n$，任取$[a,b]$的:term[分割]{id="math.analysis.partition"}（partition）$P$。在每一段上都有${f_n-\eta\le f\le f_n+\eta}$。

所以$f$在这一段上的:term[上确界]{id="math.analysis.supremum"}（supremum，sup）不超过$f_n$的上确界加$\eta$。同理，$f$的:term[下确界]{id="math.analysis.infimum"}（infimum，inf）不小于$f_n$的下确界减$\eta$。乘上各段的长度再相加，

$$
\begin{aligned}
L(f_n,P)-\eta(b-a)&\le L(f,P)\le U(f,P)\\
&\le U(f_n,P)+\eta(b-a) .
\end{aligned}
$$

再看可积。由上式，

$$
U(f,P)-L(f,P)\le U(f_n,P)-L(f_n,P)+2\eta(b-a) .
$$

任给${\varepsilon>0}$。先取$n$，使${2\eta(b-a)<\frac\varepsilon2}$。这个$f_n$可积，由:term[可积准则]{id="math.analysis.integrability-criterion"}（Riemann's criterion），有$P$使${U(f_n,P)-L(f_n,P)<\frac\varepsilon2}$。这时${U(f,P)-L(f,P)<\varepsilon}$，所以$f$可积。

最后看积分的值。对任意的$n$和$P$，两个积分各自夹在自己的:term[下和]{id="math.analysis.lower-sum"}（lower sum）与:term[上和]{id="math.analysis.upper-sum"}（upper sum）之间。由第一个式子，

$$
\Bigl|\int_a^bf-\int_a^bf_n\Bigr|\le U(f_n,P)-L(f_n,P)+\eta(b-a) .
$$

$f_n$可积，$P$可以取得使${U(f_n,P)-L(f_n,P)}$任意小。所以左边不超过$\eta(b-a)$。${n\to\infty}$时它趋于$0$。
:::

为什么想到这么做：一致收敛时，$f$和$f_n$在每一小段上的上确界至多差$\eta$，下确界也是。于是上和、下和都至多差$\eta(b-a)$。积分是由上和、下和定义的，也就跟着只差这么多。

现在回答开头的问题。帐篷函数:term[逐点收敛]{id="math.analysis.pointwise-convergence"}于$0$，却不一致收敛，它和$0$的:term[上确界距离]{id="math.analysis.uniform-distance"}是$n$。

那$1$个单位的面积没有留在任何一点上，它一直挤在$\bigl[0,\frac2n\bigr]$里。逐点的极限每次只盯住一个点，看到的是帐篷离开以后的$0$。它看不到帐篷在更靠近$0$的地方还竖着，而且更高了。

### 求导与极限交换

:term[一致收敛]{id="math.analysis.uniform-convergence"}管不住导数。看${f_n(x)=\frac{\sin n^2x}{n}}$：

- ${\|f_n\|_\infty\le\frac1n}$，所以$f_n$一致收敛于$0$。
- ${f_n'(x)=n\cos n^2x}$，所以${f_n'(0)=n}$。导函数在$0$处不:term[收敛]{id="math.analysis.convergent-sequence"}（convergent sequence）。

函数值处处很小，并不妨碍它抖得越来越快。要交换求导和极限，得对导函数提要求。

::anchor{id="thm-derivative-interchange"}
**定理 3**　设每个$f_n$在$[a,b]$上:term[可导]{id="math.analysis.differentiable-function"}（differentiable），导函数$f_n'$在$[a,b]$上:term[连续]{id="math.analysis.continuous-function"}，$\{f_n'\}$在$[a,b]$上一致收敛于$g$，并且$\{f_n(a)\}$收敛。则$\{f_n\}$在$[a,b]$上一致收敛于某个函数$f$，$f$可导，并且$f'=g$，即$\bigl(\lim f_n\bigr)'=\lim f_n'$。

读法：要的是导函数一致收敛，再加上一点处的函数值收敛。这时先求导还是先取极限，结果一样。端点处的导数都指单侧导数。

:::proof
**证明**：由定理 1，$g$连续。$f_n'$和$g$都连续，所以都:term[可积]{id="math.analysis.riemann-integral"}，见[哪些函数可积](lesson:math.analysis.integrable-functions#thm-continuous-integrable)的定理 2。记${A=\lim f_n(a)}$，令${f(x)=A+\int_a^xg(t)\dd t}$。

由:term[牛顿-莱布尼茨公式]{id="math.analysis.newton-leibniz-formula"}（Newton-Leibniz formula），${f_n(x)=f_n(a)+\int_a^xf_n'(t)\dd t}$。两式相减，再把定理 2 用在$[a,x]$上，

$$
\begin{aligned}
|f_n(x)-f(x)|&\le|f_n(a)-A|+\Bigl|\int_a^xf_n'-\int_a^xg\Bigr|\\
&\le|f_n(a)-A|+(b-a)\|f_n'-g\|_\infty .
\end{aligned}
$$

右边和$x$无关，并且趋于$0$。所以$f_n$一致收敛于$f$。$g$连续，由:term[微积分基本定理]{id="math.analysis.fundamental-theorem-of-calculus"}（fundamental theorem of calculus），${f'(x)=g(x)}$。
:::

为什么想到这么做：积分和一致收敛合得来（定理 2），求导不行。所以先把导函数积分，得到函数本身的一致收敛，再用微积分基本定理求一次导回来。

「$\{f_n(a)\}$收敛」也不能少。常数函数${f_n(x)=n}$的导函数都是$0$，$f_n$却不收敛。

「导函数连续」这个条件其实可以去掉。证明要换成:term[中值定理]{id="math.analysis.mean-value-theorem"}（mean value theorem），见第 6 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1], y: [-0.5, 21] }
functions:
  - expr: "max(0, k - k^2 * abs(x - 1 / k))"
    label: |
      帐篷函数$y=f_k(x)$
points:
  - { x: "1 / k", y: "k" }
sliders:
  - name: k
    min: 2
    max: 20
    step: 1
    default: 4
    label: |
      $k$
:::

$f_k$就是开头的帐篷，底是$\bigl[0,\frac2k\bigr]$，高是$k$。它的面积是${\frac12\cdot\frac2k\cdot k=1}$。把$k$调大，帐篷越来越窄，越来越高，面积不变。

固定${x>0}$。$k$大到${\frac2k<x}$以后，${f_k(x)=0}$。$0$处也有${f_k(0)=0}$。所以$f_k$:term[逐点收敛]{id="math.analysis.pointwise-convergence"}于$0$。

积分的:term[极限]{id="math.analysis.sequence-limit"}（limit of a sequence，lim）是$1$，极限函数的积分却是$0$。

![f_n(x) = sin(n²x)/n 在 n = 2, 4, 8 时的图像：夹在虚线 y = ±1/n 之间，一致趋于 0；粗短线是 0 处的切线，斜率 n 越来越大](steep-wiggles.svg)

${f_n(x)=\frac{\sin n^2x}{n}}$夹在两条虚线${y=\pm\frac1n}$之间，:term[一致收敛]{id="math.analysis.uniform-convergence"}于$0$。粗短线是它在$0$处的切线，斜率是$n$。$n$越大，曲线越矮，却抖得越快，切线也越陡。

## 例题

### 例 1　$\lim\int_0^1\sqrt{x^2+\frac1n}\,\dd x$

求$\lim_{n\to\infty}\int_0^1\sqrt{x^2+\frac1n}\,\dd x$。

**为什么想到这么做**：被积函数（integrand）的原函数不好求，可$n$大时它贴近$x$。如果它在$[0,1]$上:term[一致收敛]{id="math.analysis.uniform-convergence"}于$x$，由定理 2，积分的:term[极限]{id="math.analysis.sequence-limit"}就是$\int_0^1x\dd x$。

**推导**：分子有理化，再把分母里的$x$都换成$0$，

$$
0\le\sqrt{x^2+\frac1n}-x=\frac{\frac1n}{\sqrt{x^2+\frac1n}+x}\le\frac{\frac1n}{\sqrt{\frac1n}}=\frac{1}{\sqrt n} .
$$

所以:term[上确界距离]{id="math.analysis.uniform-distance"}不超过$\frac{1}{\sqrt n}$，趋于$0$，一致收敛于$x$。每个被积函数都:term[连续]{id="math.analysis.continuous-function"}，因而:term[可积]{id="math.analysis.riemann-integral"}。由定理 2，极限是${\int_0^1x\dd x=\frac12}$。

定理 2 的不等式还给出了误差。${n=100}$时，积分和$\frac12$相差不超过$0.1$。用数值方法直接算，它约是$0.517$，确实在这个范围里。

### 例 2　光滑函数一致收敛到$|x|$

设$f_n(x)=\sqrt{x^2+\frac1n}$，$-1\le x\le1$。证明$f_n$在$[-1,1]$上:term[一致收敛]{id="math.analysis.uniform-convergence"}于$|x|$，并说明定理 3 的哪个条件不满足。

**为什么想到这么做**：每个$f_n$都:term[可导]{id="math.analysis.differentiable-function"}，极限$|x|$却在$0$处不可导。所以定理 3 的条件一定有不满足的。最可疑的是导函数不一致收敛。

**推导**：和例 1 一样，

$$
0\le f_n(x)-|x|=\frac{\frac1n}{\sqrt{x^2+\frac1n}+|x|}\le\frac{1}{\sqrt n} ,
$$

所以$f_n$一致收敛于$|x|$。

再看导函数${f_n'(x)=\frac{x}{\sqrt{x^2+1/n}}}$。它在$[-1,1]$上:term[连续]{id="math.analysis.continuous-function"}。固定$x$，让${n\to\infty}$：

- ${x>0}$时趋于$1$。
- ${x<0}$时趋于$-1$。
- ${x=0}$时一直是$0$。

极限函数在$0$处断开。由定理 1，连续函数列一致收敛时，极限函数一定连续。所以$f_n'$不一致收敛，定理 3 用不上。

$f_n$的图像在$0$处是圆滑的谷底，$n$越大，谷底越尖。整条曲线贴向$|x|$，谷底却在极限里变成了一个尖角。

## 常见误区

- 「:term[逐点收敛]{id="math.analysis.pointwise-convergence"}就能交换积分和极限。」不对。帐篷函数逐点收敛于$0$，积分却一直是$1$。
- 「$f_n$:term[一致收敛]{id="math.analysis.uniform-convergence"}，导函数也跟着:term[收敛]{id="math.analysis.convergent-sequence"}。」不对。看$\frac{\sin n^2x}{n}$，它一致趋于$0$。它的导函数在$0$处却是$n$。
- 「一致收敛的:term[可导]{id="math.analysis.differentiable-function"}函数列，极限函数也可导。」不对。例 2 的$f_n$一致收敛于$|x|$，它在$0$处不可导。
- 「要极限函数:term[连续]{id="math.analysis.continuous-function"}，必须在整个$D$上一致收敛。」不必，每一点附近一致收敛就够了。$x^n$在$[0,1)$上不一致收敛，极限函数在那里照样连续。
