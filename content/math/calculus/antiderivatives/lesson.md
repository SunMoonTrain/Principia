---
id: math.calculus.antiderivatives
title: |
  原函数与不定积分
goal: |
  知道同一个函数的原函数之间只差一个常数，会用基本积分表求简单的不定积分。
prerequisites: [math.calculus.mean-value-theorem]
minutes: 21
summary: |
  导数是$f$的函数叫原函数，在区间上只差常数：$\int f(x)\,\dd x=F(x)+C$。
status: reviewed
---

## 这一节要回答的问题

${x>0}$时，哪个函数的:term[导数]{id="math.calculus.derivative"}（derivative）是$\frac1{(1+x)^2}$？两个人各写了一个答案，一个是$\frac x{1+x}$，一个是$-\frac1{1+x}$。${x=1}$时，前一个是$\frac12$，后一个是$-\frac12$，连正负都不一样。谁对？

把求导倒过来，已知导数，求原来的函数。这样的函数有几个，它们之间又是什么关系？

## 讲解

### 原函数

一辆车的速度是${v(t)=2t}$。它的位置可以是$t^2$，因为${(t^2)'=2t}$。可$t^2+5$、$t^2-3$的:term[导数]{id="math.calculus.derivative"}也是$2t$。导数相同的函数不止一个。

::anchor{id="def-antiderivative"}
设$f$在区间$I$上有定义。如果$I$上的:term[可导函数]{id="math.calculus.differentiable"}（differentiable function）$F$对$I$里所有的$x$都满足$F'(x)=f(x)$，就说$F$是$f$在$I$上的一个:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）。

读法：谁求导得到$f$，谁就是$f$的原函数。$I$带端点时，端点处的导数按单侧算，见[导数的定义](lesson:math.calculus.derivative#def-one-sided-derivative)。

为什么这样定义：由位置求速度是求导。反过来，由速度求位置、由加速度求速度，都是求原函数。

边界情况：不是每个函数都有原函数，例子见第 5 题。

现在看开头的两个答案。由:term[商法则]{id="math.calculus.quotient-rule"}（quotient rule），

$$
\Bigl(\frac x{1+x}\Bigr)'=\frac{(1+x)-x}{(1+x)^2}=\frac1{(1+x)^2},\qquad \Bigl(-\frac1{1+x}\Bigr)'=\frac1{(1+x)^2}.
$$

两个都对。把它们相减，

$$
\frac x{1+x}-\Bigl(-\frac1{1+x}\Bigr)=\frac{x+1}{1+x}=1 .
$$

看上去不同的两个答案，只差一个常数。下面的定理说，在一个区间上总是这样。

::anchor{id="thm-antiderivatives"}
**定理**　如果$F$是$f$在区间$I$上的一个原函数，那么$f$在$I$上的原函数恰好是$F(x)+C$这些函数，$C$取遍所有常数。

读法：在一个区间上，找到一个原函数，就找到了全部。

道理分两半：

- $F+C$都是原函数，因为${(F+C)'=F'=f}$。
- 原函数都是$F+C$的样子。设$G$也是原函数，则在$I$上处处有${G'=F'}$。由:term[中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem）的推论 2（见[微分中值定理](lesson:math.calculus.mean-value-theorem#thm-same-derivative)），$G-F$是常数。

边界情况：定义域要是一个区间。有一个函数，在原点没有定义，原点左边取 0，右边取 1。它和恒为零的函数，在${x\ne0}$处导数都是零，两者之差却不是常数。$\frac1x$的定义域也断成两段，会出什么事，见第 5 题。

### 不定积分

::anchor{id="def-indefinite-integral"}
设$f$在区间$I$上有:term[原函数]{id="math.calculus.antiderivative"}。$f$在$I$上的全体原函数叫作$f$的:term[不定积分]{id="math.calculus.indefinite-integral"}（indefinite integral），记作$\int f(x)\,\dd x$。任取一个原函数$F$，就有$\int f(x)\,\dd x=F(x)+C$。其中$\int$叫作积分号（integral sign），$f(x)$叫作:term[被积函数]{id="math.calculus.integrand"}（integrand），任意常数$C$叫作:term[积分常数]{id="math.calculus.constant-of-integration"}（constant of integration）。

读法：$\int f(x)\,\dd x$问的是，哪些函数求导得$f(x)$。

为什么这样记：$\dd x$指出把谁当自变量。$\int$是拉长的字母 S，取自「求和」。这个记号和求和有什么关系，要到:term[微积分基本定理]{id="math.calculus.fundamental-theorem-of-calculus"}（fundamental theorem of calculus，见[微积分基本定理](lesson:math.calculus.fundamental-theorem)）才看得到。

边界情况：$\int f(x)\,\dd x$是一族函数，不是一个函数，所以$C$不能丢。

检验也很方便：对右边求:term[导数]{id="math.calculus.derivative"}，看是不是等于被积函数。

求导的线性给出积分的线性。设$f$、$g$在同一个区间上都有原函数。常数$a$、$b$不全为零时，

$$
\int[af(x)+bg(x)]\,\dd x=a\int f(x)\,\dd x+b\int g(x)\,\dd x .
$$

右边求导，正好得$af+bg$。所以多项式这类和式可以逐项求原函数。各项的常数合成一个，最后只写一个$C$。

### 基本积分表

把[初等函数的导数](lesson:math.calculus.elementary-derivatives)里的表倒过来读，就得到下面这些:term[不定积分]{id="math.calculus.indefinite-integral"}。每一条都在一个区间上说，:term[被积函数]{id="math.calculus.integrand"}在这个区间上处处有定义。

| 不定积分 | 结果 | 不定积分 | 结果 |
| --- | --- | --- | --- |
| $\int x^a\,\dd x$（$a\ne-1$） | $\frac{x^{a+1}}{a+1}+C$ | $\int\frac1x\,\dd x$ | $\ln\lvert x\rvert+C$ |
| $\int e^x\,\dd x$ | $e^x+C$ | $\int a^x\,\dd x$ | $\frac{a^x}{\ln a}+C$ |
| $\int\cos x\,\dd x$ | $\sin x+C$ | $\int\sin x\,\dd x$ | $-\cos x+C$ |
| $\int\frac1{\cos^2x}\,\dd x$ | $\tan x+C$ | | |

用的时候注意几点：

- 幂函数那一条里，$a$不是整数时要求${x>0}$。${a>0}$时区间还可以包括端点 0：$\frac{x^{a+1}}{a+1}$在 0 处的:term[差商]{id="math.calculus.difference-quotient"}（difference quotient）是$\frac{h^a}{a+1}$，它趋于 0。
- ${a=-1}$时幂函数的公式分母为零，正好缺了$\frac1x$这一项，由$\ln|x|$补上。
- $a^x$那一条要求${a>0}$、${a\ne1}$。

有些函数这张表管不了。$\frac1{1+x^2}$的:term[原函数]{id="math.calculus.antiderivative"}是$\arctan x$，它属于:term[反三角函数]{id="math.calculus.inverse-trigonometric-functions"}（inverse trigonometric functions），见[隐函数与反函数的求导](lesson:math.calculus.implicit-differentiation#thm-inverse-trig-derivatives)。$\cos2x$、$e^{3x}$是复合函数，以后用:term[换元积分法]{id="math.calculus.integration-by-substitution"}（integration by substitution）求，见[换元积分法](lesson:math.calculus.substitution)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [-4, 4] }
functions:
  - expr: "x^3/3 - x"
    label: |
      $y=\frac{x^3}3-x$
  - expr: "x^3/3 - x + C"
    label: |
      $y=\frac{x^3}3-x+C$
  - expr: "u^3/3 - u + (u^2 - 1)*(x - u)"
    label: |
      蓝色曲线在$x=u$处的切线
  - expr: "u^3/3 - u + C + (u^2 - 1)*(x - u)"
    label: |
      橙色曲线在$x=u$处的切线
points:
  - { x: "u", y: "u^3/3 - u" }
  - { x: "u", y: "u^3/3 - u + C" }
sliders:
  - name: C
    min: -3
    max: 3
    step: 0.1
    default: 1.5
    label: |
      积分常数$C$
  - name: u
    min: -2
    max: 2
    step: 0.1
    default: 1.4
    label: |
      切点的横坐标$u$
:::

蓝色、橙色两条曲线都是$x^2-1$的:term[原函数]{id="math.calculus.antiderivative"}，橙色的由蓝色的上下平移$C$得到。

拖动$u$，绿色、紫色两条:term[切线]{id="math.calculus.tangent-line"}（tangent line）的斜率一起变，始终都是$u^2-1$。再拖动$C$，橙色曲线上下移动，切线的斜率不变。

## 例题

### 例 1　先展开，再逐项积分

求$\int\frac{(x+1)^2}{\sqrt x}\,\dd x$（${x>0}$）。

**为什么想到这么做**：表里没有这种形式。可把分子展开、除以$\sqrt x$，每一项都是$x$的实数次幂，就能用幂函数那一条，再逐项相加。

**推导**：先把:term[被积函数]{id="math.calculus.integrand"}拆开，

$$
\frac{(x+1)^2}{\sqrt x}=\frac{x^2+2x+1}{x^{1/2}}=x^{\frac32}+2x^{\frac12}+x^{-\frac12}.
$$

再逐项积分，

$$
\int\frac{(x+1)^2}{\sqrt x}\,\dd x=\frac25x^{\frac52}+\frac43x^{\frac32}+2x^{\frac12}+C .
$$

验证：右边求导得$x^{\frac32}+2x^{\frac12}+x^{-\frac12}$，正是被积函数。

积分的线性只管和、差与常数倍，不管商。所以遇到商，先看能不能化成和。

### 例 2　用一个点定出常数

曲线${y=F(x)}$（${x>0}$）经过点$(1,3)$。它在每一点处的:term[切线]{id="math.calculus.tangent-line"}斜率都是$x-\frac1{x^2}$。求$F(x)$。

**为什么想到这么做**：切线的斜率就是$F'(x)$，所以$F$是$x-\frac1{x^2}$的一个:term[原函数]{id="math.calculus.antiderivative"}。全体原函数只差常数，经过的那个点把常数定下来。

**推导**：$\frac1{x^2}$就是$x^{-2}$，由幂函数那一条，

$$
\int\Bigl(x-\frac1{x^2}\Bigr)\dd x=\frac{x^2}2+\frac1x+C .
$$

代入${F(1)=3}$，得${\frac12+1+C=3}$，所以${C=\frac32}$。于是${F(x)=\frac{x^2}2+\frac1x+\frac32}$。

在每个$x$处斜率都合要求的曲线有一整族，它们上下错开。经过$(1,3)$的只有这一条。

## 常见误区

- 「$\int2x\,\dd x=x^2$。」漏了:term[积分常数]{id="math.calculus.constant-of-integration"}。$x^2+1$、$x^2-7$的:term[导数]{id="math.calculus.derivative"}也是$2x$。正确的是$x^2+C$。
- 「$\int x^{-1}\,\dd x=\frac{x^0}0+C$。」幂函数的公式在${a=-1}$时不能用，正确的是$\ln|x|+C$。
- 「$\int f(x)g(x)\,\dd x=\int f(x)\,\dd x\cdot\int g(x)\,\dd x$。」取${f=g=1}$。左边是$x+C$，右边是$(x+C_1)(x+C_2)$。右边含有$x^2$项，求导得不到 1。
