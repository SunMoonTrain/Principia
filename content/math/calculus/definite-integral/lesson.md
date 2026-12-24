---
id: math.calculus.definite-integral
title: |
  定积分与黎曼和
goal: |
  会把曲边梯形的面积写成黎曼和的极限，并用几何意义求简单的定积分。
prerequisites: [math.calculus.continuity, math.calculus.limits-at-infinity]
minutes: 31
summary: |
  取点求和得黎曼和，分割越来越细时，黎曼和的极限就是定积分。
status: reviewed
---

## 这一节要回答的问题

抛物线${y=x^2}$、$x$轴和直线${x=1}$围成一块图形，它有一条边是弯的。圆的边也是弯的，半径为$1$的圆，面积是无理数$\pi$。这块图形的面积，会不会也是无理数？

一辆车的速度时时在变，不能直接用「速度乘时间」。它一小时走了多远？这两个问题看上去不相干，能不能用同一个办法解决？

## 讲解

### 曲边梯形的面积

::anchor{id="def-curvilinear-trapezoid"}
设$f$在$[a,b]$上:term[连续]{id="math.calculus.continuous"}（continuous）并且${f\ge0}$。由直线${x=a}$、${x=b}$、$x$轴和曲线${y=f(x)}$围成的图形，叫作:term[曲边梯形]{id="math.calculus.curvilinear-trapezoid"}（curvilinear trapezoid）。

读法：它就是曲线下面、$x$轴上面、两条竖线之间的那一块。

为什么起这个名字：它像一个梯形，只是顶上那条边换成了曲线。$f$是正的常数时，它就是长方形。

边界情况：$f$在某处为$0$时，图形在那里的高是$0$。开头那块图形，在${x=0}$处就收成一点。

现在求开头那块图形的面积。把$[0,1]$等分成$n$段，每段长$\frac1n$。第$k$段从$\frac{k-1}n$到$\frac kn$。每一段上有一条很窄的曲边梯形，用一个长方形代替它，高取右端点的函数值$\bigl(\frac kn\bigr)^2$。

这些长方形的面积之和要用到平方和公式：

$$
1^2+2^2+\cdots+n^2=\frac{n(n+1)(2n+1)}6 .
$$

它怎样推出来，三次方、四次方又怎样，见[伯努利数与幂求和](lesson:math.analysis.bernoulli-numbers)。这里直接拿来用。于是

$$
S_n=\sum_{k=1}^n\Bigl(\frac kn\Bigr)^2\cdot\frac1n=\frac{1^2+2^2+\cdots+n^2}{n^3}=\frac{(n+1)(2n+1)}{6n^2}.
$$

$n\to\infty$时${S_n\to\frac13}$。改用左端点的函数值作高，和是$\frac{(n-1)(2n-1)}{6n^2}$，也趋于$\frac13$。

$x^2$在$[0,1]$上递增。每一段上，左端点的长方形偏矮，右端点的偏高，所以真正的面积夹在这两个和之间。两个和都趋于$\frac13$，面积就是$\frac13$。

所以它不是无理数。图形有一条弯边，面积却是一个简单的分数，正好是边长为$1$的正方形的三分之一。

由速度求路程也是这样。把时间分成小段，每一小段上速度几乎不变，路程近似是「速度乘时间」。把各小段的加起来，分得越细越准。速度不小于$0$时，路程就是速度曲线下面的面积，两个问题是同一个问题。

### 黎曼和

::anchor{id="def-riemann-sum"}
设$f$在$[a,b]$上有定义。在$[a,b]$里取分点${a=x_0<x_1<\cdots<x_n=b}$，把它分成$n$个小区间$[x_{i-1},x_i]$，这叫作$[a,b]$的一个:term[分割]{id="math.calculus.partition"}（partition），记${\Delta x_i=x_i-x_{i-1}}$。在每个小区间里任取一点$\xi_i$，和$\sum_{i=1}^nf(\xi_i)\Delta x_i$叫作$f$的一个:term[黎曼和]{id="math.calculus.riemann-sum"}（Riemann sum）。

读法：把区间切成小段，每段里挑一点，用那一点的函数值乘上段长，再全部加起来。

为什么这样定义：每一项$f(\xi_i)\Delta x_i$，可以是一个细长方形的面积，也可以是一小段时间里的路程。分点不必等距，函数变化快的地方可以切得细一些。$\xi_i$也不必是端点，哪一点好算，就可以取哪一点。

边界情况：黎曼和既随分割变，也随取的点变。拿$[0,1]$上的$x^2$来说，不切开，只当一段。取左端点，和是$0$。取右端点，和是$1$。

### 定积分

::anchor{id="def-definite-integral"}
记$\lambda$为最长的小区间的长度。如果不管:term[分割]{id="math.calculus.partition"}和$\xi_i$怎样取，只要${\lambda\to0}$，:term[黎曼和]{id="math.calculus.riemann-sum"}都无限接近同一个数$I$，就说$f$在$[a,b]$上:term[可积]{id="math.calculus.integrable"}（integrable），$I$叫作$f$在$[a,b]$上的:term[定积分]{id="math.calculus.definite-integral"}（definite integral），记作$\int_a^bf(x)\,\dd x$。$a$、$b$分别叫作:term[积分下限]{id="math.calculus.lower-limit-of-integration"}（lower limit of integration）、:term[积分上限]{id="math.calculus.upper-limit-of-integration"}（upper limit of integration），$[a,b]$叫作:term[积分区间]{id="math.calculus.interval-of-integration"}（interval of integration）。$f(x)$是:term[被积函数]{id="math.calculus.integrand"}（integrand），$x$叫作:term[积分变量]{id="math.calculus.integration-variable"}（variable of integration）。

读法：区间切得越来越细，不管怎么切、怎么挑点，加出来的和都挤向同一个数。这个数就是定积分。

为什么这样定义：分割越来越细，长方形拼成的台阶就越来越贴近曲线。要紧的是最长的一段也趋于$0$，光是段数增多不够。只把左半边越切越细，右半边留着一整段。段数也趋于无穷，右半边却始终只有一个长方形。

为什么要管住所有的分割和取点，不能只挑方便的一种，见第 7 题。

它和:term[数列的极限]{id="math.calculus.sequence-limit"}（limit of a sequence）不一样，黎曼和不只随段数变。严格的说法见数学分析的[黎曼积分与达布和](lesson:math.analysis.riemann-integral)。

记号里，$\int$是拉长的 S，来自拉丁文 summa（总和）。$f(x)\,\dd x$对应$f(\xi_i)\Delta x_i$。积分变量只是一个记号，换成别的字母，积分不变：

$$
\int_a^bf(x)\,\dd x=\int_a^bf(t)\,\dd t .
$$

边界情况：不是每个函数都可积。看这样一个函数：${0<x\le1}$时${f(x)=\frac1x}$，另外规定${f(0)=0}$。

不管怎样分割，第一个小区间里的$\xi_1$都可以取得离$0$很近。取得越近，$f(\xi_1)\Delta x_1$越大，要多大有多大。所以黎曼和不会都接近同一个数。

::anchor{id="thm-integrable"}
**定理**　$[a,b]$上的:term[连续函数]{id="math.calculus.continuous"}（continuous function）在$[a,b]$上可积。如果$f$在$[a,b]$上:term[有界]{id="math.calculus.bounded-function"}（bounded），即存在正数$M$，使$[a,b]$里所有的$x$都满足${|f(x)|\le M}$，并且只在有限个点处不连续，那么$f$在$[a,b]$上也可积。

读法：闭区间上连续的函数都可积。断开几处也不要紧，只要断开的地方只有有限个，函数值又没有冲向无穷。例如$[0,3]$上的$\lfloor x\rfloor$（不超过$x$的最大整数），只在几个整数处断开，它就可积。

这里不证。连续的情形，证明见数学分析的[哪些函数可积](lesson:math.analysis.integrable-functions)。断开有限处的情形，见那一节的第 5 题。

已经知道可积，就不用再管所有的取法了。只要最长的小区间趋于$0$，任取一种方便的取法算:term[极限]{id="math.calculus.limit"}（limit，lim）就行。开头的等分加右端点，就是方便的一种。

### 几何意义

$f$:term[连续]{id="math.calculus.continuous"}并且${f\ge0}$时，$\int_a^bf(x)\,\dd x$就是:term[曲边梯形]{id="math.calculus.curvilinear-trapezoid"}的面积。

$f$有正有负时，${f(\xi_i)<0}$的那些项是负的，曲线在$x$轴下方的部分算负面积。所以:term[定积分]{id="math.calculus.definite-integral"}等于$x$轴上方的面积减去下方的面积，是带符号的面积。

比如${\int_0^{2\pi}\sin x\,\dd x=0}$。正弦曲线前半段在$x$轴上方，后半段在下方，两块一样大，正好抵消。

能看出面积的，就能直接写出定积分。${y=\sqrt{1-x^2}}$是上半个单位圆，所以${\int_{-1}^1\sqrt{1-x^2}\,\dd x=\frac\pi2}$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.3, 6.3], y: [-0.7, 1.7] }
functions:
  - expr: "0.5 + sin(x)"
    label: |
      $y=0.5+\sin x$
  - expr: "0.5 + sin((min(floor(x*N/6), N - 1) + c)*6/N) + 0*sqrt(x*(6 - x))"
    label: |
      黎曼和里长方形的顶边
sliders:
  - name: N
    min: 1
    max: 40
    step: 1
    default: 6
    label: |
      等分的段数$N$
  - name: c
    min: 0
    max: 1
    step: 0.05
    default: 0.5
    label: |
      $\xi_i$在每一段里的位置$c$
:::

把$[0,6]$等分成$N$段，每一段里取一点作$\xi_i$。滑块$c$定它的位置，从$0$（左端点）到$1$（右端点）。橙色台阶是这些长方形的顶边。台阶落在$x$轴下方时，长方形也在下方，算负的。

把$N$拖大，台阶贴近蓝色曲线，长方形的面积（带符号）之和趋于:term[定积分]{id="math.calculus.definite-integral"}。$N$大时再拖动$c$，台阶只挪动一点点，取哪一组点差别都很小。

## 例题

### 例 1　用黎曼和算积分

求$\int_1^2x^2\,\dd x$。

**为什么想到这么做**：$x^2$在$[1,2]$上:term[连续]{id="math.calculus.continuous"}，所以:term[可积]{id="math.calculus.integrable"}，任取一种方便的:term[分割]{id="math.calculus.partition"}方式算:term[极限]{id="math.calculus.limit"}都行。等分加右端点时，和式能用两个求和公式算出来，一个是上面的平方和公式，一个是${1+2+\cdots+n=\frac{n(n+1)}2}$。

**推导**：把$[1,2]$等分成$n$段，取${\xi_k=1+\frac kn}$，:term[黎曼和]{id="math.calculus.riemann-sum"}是

$$
\begin{aligned}
\sum_{k=1}^n\Bigl(1+\frac kn\Bigr)^2\frac1n
&=\frac1n\sum_{k=1}^n\Bigl(1+\frac{2k}n+\frac{k^2}{n^2}\Bigr)\\
&=1+\frac{n+1}{n}+\frac{(n+1)(2n+1)}{6n^2}.
\end{aligned}
$$

$n\to\infty$时，第二项趋于$1$，第三项趋于$\frac13$。所以${\int_1^2x^2\,\dd x=1+1+\frac13=\frac73}$。

它是$[0,1]$上那一块的$7$倍。两块一样宽，可是右边这一段的曲线高得多。

### 例 2　看出面积

求$\int_{-2}^2\sqrt{4-x^2}\,\dd x$和$\int_{-1}^2x\,\dd x$。

**为什么想到这么做**：两个:term[被积函数]{id="math.calculus.integrand"}的图像分别是半圆和直线。它们和$x$轴围成的图形，面积用几何公式就能算。再按带符号的面积写出:term[定积分]{id="math.calculus.definite-integral"}。

**推导**：${y=\sqrt{4-x^2}}$是半径为$2$的上半圆，所以

$$
\int_{-2}^2\sqrt{4-x^2}\,\dd x=\frac12\pi\cdot2^2=2\pi .
$$

${y=x}$和$x$轴围成两个三角形。$[0,2]$上的在$x$轴上方，面积是$2$。$[-1,0]$上的在$x$轴下方，面积是$\frac12$。所以

$$
\int_{-1}^2x\,\dd x=2-\frac12=\frac32 .
$$

两个积分都没有求和，也没有分段。图形认得出来时，看图就够了。

## 常见误区

- 「:term[定积分]{id="math.calculus.definite-integral"}就是面积。」它是带符号的面积。${\int_{-1}^1x\,\dd x=0}$，可直线和$x$轴围成的两块三角形，面积加起来是$1$。
- 「:term[黎曼和]{id="math.calculus.riemann-sum"}只能等分、取右端点。」定义里:term[分割]{id="math.calculus.partition"}和取点都是任意的。等分、取右端点，只是:term[可积]{id="math.calculus.integrable"}以后算起来方便的一种。
- 「:term[积分变量]{id="math.calculus.integration-variable"}换个字母，积分就变了。」$\int_0^1x^2\,\dd x$和$\int_0^1t^2\,\dd t$都是$\frac13$，字母只说明对谁求和。
