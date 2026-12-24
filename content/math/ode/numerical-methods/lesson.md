---
id: math.ode.numerical-methods
title: |
  数值解法：欧拉法与龙格-库塔法
goal: |
  会用欧拉法和四阶龙格-库塔法求数值解，并比较两种方法的误差随步长缩小得有多快。
prerequisites: [math.ode.what-is-ode, math.calculus.taylor-remainder]
minutes: 29
summary: |
  欧拉法误差正比于步长，四阶龙格-库塔法正比于步长的四次方。
status: reviewed
---

## 这一节要回答的问题

方程${y'=y}$、${y(0)=1}$的解是$e^x$。从起点走到${x=1}$，终点的真值是$e$。让电脑每一步都沿切线走，走一百万步，误差约是$1.4\times10^{-6}$。

换一种走法，只走十步，误差约是$2.1\times10^{-6}$，差不多一样准。这十步凭什么抵得上一百万步？

真正要这样算的，是写不出解的公式的:term[微分方程]{id="math.ode.differential-equation"}（differential equation）。${y'=x^2+y^2}$就是一个例子，它的解不能用初等函数（elementary function）写出来。

可:term[方向场]{id="math.ode.direction-field"}（direction field）告诉了我们每一点该往哪个方向走。一小步一小步地走，就能近似地画出:term[解曲线]{id="math.ode.solution-curve"}（solution curve）。步子缩小一半，误差缩小多少？

## 讲解

### 欧拉法

看${y'=y}$，${y(0)=1}$，精确解是$e^x$。每一步沿$x$方向走$0.5$：

- 在$(0,1)$处斜率是$1$，沿切线走到$(0.5,\,1.5)$。
- 在新的点斜率是$1.5$，再走一步，到$(1,\,2.25)$。

$2.25$离${e\approx2.718}$还差得远。:term[解曲线]{id="math.ode.solution-curve"}越往上走越陡，每一步却只用了起点那个偏小的斜率。步子越小，折线就越贴近解曲线。

::anchor{id="def-euler"}
对:term[初值问题]{id="math.ode.initial-value-problem"}（initial value problem）${y'=f(x,y)}$、${y(x_0)=y_0}$，取步长（step size）${h>0}$，令${x_n=x_0+nh}$，按${y_{n+1}=y_n+hf(x_n,y_n)}$依次算出$y_1,y_2,\dots$，用$y_n$近似$y(x_n)$。这叫作:term[欧拉法]{id="math.ode.euler-method"}（Euler's method）。

读法：照起点的斜率直走$h$那么远，到了新的点再看斜率，再走。

为什么这样定义：${y(x_n+h)\approx y(x_n)+hy'(x_n)}$是一阶的泰勒近似（Taylor approximation）。在:term[方向场]{id="math.ode.direction-field"}里，就是沿着$(x_n,y_n)$处的小线段往前走。

边界情况：第一步从真正的初值出发。以后每一步都从近似值$y_n$出发，不是从$y(x_n)$出发。前面的误差会被带到后面，所以要看误差怎样累积。

### 误差与阶

::anchor{id="def-local-error"}
从精确值$y(x_n)$出发、按方法走一步，$y(x_{n+1})$减去算出的值，叫作:term[局部截断误差]{id="math.ode.local-truncation-error"}（local truncation error）。从$x_0$走到固定的$X=x_0+Nh$，$y(X)-y_N$叫作:term[整体误差]{id="math.ode.global-error"}（global error）。对足够光滑的$f$，整体误差像$Ch^p$那样随$h$缩小时，就说这个方法是$p$阶（order $p$）的，这里$C$是不随$h$变的数。

读法：局部截断误差说一步走得准不准，整体误差说走到头准不准。方法是$p$阶的，步长减半，整体误差大约变为原来的$\frac1{2^p}$。

为什么分成两个：最后关心的是整体误差，好估计的却是一步的误差。一步的误差是$h^{p+1}$量级时，整体误差一般是$h^p$量级，低一阶。这是因为走到$X$要走${N=\frac{X-x_0}{h}}$步，每步添一点误差，一路累积起来。

边界情况：阶说的是一般的方程。在个别方程上，误差可以更小。比如${y'=1}$的解是直线，沿切线走，一点误差也没有。

::anchor{id="thm-euler-order"}
**:term[欧拉法]{id="math.ode.euler-method"}是一阶方法**　设$x$在$[x_0,X]$里时，对所有的$y$、$z$都有${|f(x,y)-f(x,z)|\le L|y-z|}$（$L$是常数），解$y$在$[x_0,X]$上有连续的二阶导数。则欧拉法的局部截断误差是$\frac{h^2}{2}y''(\xi)$，$\xi$在$x_n$和$x_{n+1}$之间。在$[x_0,X]$上，整体误差的绝对值不超过$h$的一个固定倍数。

读法：一步的误差是$h^2$量级，走到头的误差是$h$量级。步子缩小到十分之一，误差大约也只缩小到十分之一。

:::proof
**证明思路**：由带拉格朗日余项（Lagrange remainder）的[泰勒公式](lesson:math.calculus.taylor-remainder#thm-lagrange-remainder)（Taylor's formula），

$$
y(x_n+h)=y(x_n)+hy'(x_n)+\frac{h^2}{2}y''(\xi),
$$

最后一项就是局部截断误差。

再看累积。每一步新添的误差是$h^2$量级，步数是$\frac1h$量级，加起来是$h$量级。

前面留下的误差，每走一步至多放大到$1+hL$倍，这由定理里对$f$的条件保证。走完全程，至多放大到${(1+hL)^N\le e^{L(X-x_0)}}$倍，这个数和$h$无关。所以累积起来仍是$h$的量级，严格的估计见第 5 题。
:::

### 改进的欧拉法与龙格-库塔法

:term[欧拉法]{id="math.ode.euler-method"}只用了每一步起点的斜率。要走得更准，可以多试几个点的斜率，取一个更有代表性的平均。

::anchor{id="def-heun"}
每一步先用欧拉法试走一步，再把起点的斜率$k_1=f(x_n,y_n)$和试走终点的斜率${k_2=f(x_n+h,\,y_n+hk_1)}$取平均，令$y_{n+1}=y_n+\frac h2(k_1+k_2)$，这叫作:term[改进的欧拉法]{id="math.ode.improved-euler"}（improved Euler method，也叫 Heun's method）。$f$足够光滑时，它是二阶方法（第 6 题）。

读法：先探一步路，看看前面有多陡，再退回来，按两头的平均斜率走。

为什么这样定义：起点的斜率只代表这一步的开头，加上终点的，就照顾到了两头。学过:term[定积分]{id="math.calculus.definite-integral"}（definite integral）的话，可以这样看：$y$在这一步里的增量，是斜率$y'$的积分。欧拉法用矩形的面积代替它，这里改用梯形公式（trapezoidal rule）。

边界情况：每一步要算两次$f$，是欧拉法的两倍。$f$只依赖$x$时，它就是对$f$用梯形公式。一步步接起来，就是算积分的[梯形法](lesson:math.analysis.euler-maclaurin#def-trapezoidal-rule)。

::anchor{id="def-rk4"}
每一步算四个斜率：$k_1=f(x_n,y_n)$，$k_2=f\bigl(x_n+\frac h2,\,y_n+\frac h2k_1\bigr)$，$k_3=f\bigl(x_n+\frac h2,\,y_n+\frac h2k_2\bigr)$，$k_4=f(x_n+h,\,y_n+hk_3)$，再令$y_{n+1}=y_n+\frac h6(k_1+2k_2+2k_3+k_4)$，这叫作:term[四阶龙格-库塔法]{id="math.ode.rk4"}（classical fourth-order Runge-Kutta method，RK4）。

读法：起点看一次斜率，中点看两次，终点看一次。取平均时，中点的两个斜率各算两份。

为什么这样定义：权重和试走的点都是精心选的。$f$足够光滑时，从精确值出发走一步，算出的值和$y(x_n+h)$的泰勒展开一直对到$h^4$项。这时:term[局部截断误差]{id="math.ode.local-truncation-error"}是$h^5$量级，:term[整体误差]{id="math.ode.global-error"}是$h^4$量级。这是定理，这里不证。

$f$只依赖$x$时，它就是算定积分的辛普森公式（Simpson's rule）。

边界情况：每一步要算四次$f$，工作量是欧拉法的四倍。可$f$光滑时，花同样的工作量，它通常准得多，例 2 有具体的数。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 2.1], y: [0, 8.5] }
functions:
  - expr: "exp(x)"
    label: |
      精确解$y=e^x$
  - expr: "(1 + 1/N)^floor(x*N) * (1 + (x - floor(x*N)/N))"
    label: |
      欧拉法的折线
points:
  - { x: "1", y: "(1 + 1/N + 1/(2*N^2) + 1/(6*N^3) + 1/(24*N^4))^N" }
  - { x: "2", y: "(1 + 1/N + 1/(2*N^2) + 1/(6*N^3) + 1/(24*N^4))^(2*N)" }
sliders:
  - name: N
    min: 1
    max: 10
    step: 1
    default: 2
    label: |
      每单位长度走$N$步
:::

这是${y'=y}$、${y(0)=1}$，步长${h=\frac1N}$。:term[欧拉法]{id="math.ode.euler-method"}折线的顶点是方法算出的值。顶点之间的线段，就是沿:term[方向场]{id="math.ode.direction-field"}的小线段走的那一步。

拖动$N$：

- 折线一直在$e^x$下面。$N$大了以后，步数加倍，${x=2}$处的差距大约减半。
- 两个圆点是:term[四阶龙格-库塔法]{id="math.ode.rk4"}在${x=1}$、${x=2}$处算出的值。${N=1}$时，每单位只走一步，它们就几乎落在$e^x$上。

## 例题

### 例 1　一百万步的误差从哪里来

用:term[欧拉法]{id="math.ode.euler-method"}解${y'=y}$、${y(0)=1}$，步长${h=\frac1N}$。估计${x=1}$处的:term[整体误差]{id="math.ode.global-error"}。

**为什么想到这么做**：对${y'=y}$，欧拉法每一步是${y_{n+1}=(1+h)y_n}$。所以$y_N$有公式，可以直接和$e$比较。

**推导**：${y_N=(1+h)^N=\bigl(1+\frac1N\bigr)^N}$。由泰勒公式，

$$
N\ln\Bigl(1+\frac1N\Bigr)=1-\frac{1}{2N}+o\Bigl(\frac1N\Bigr).
$$

两边取指数，

$$
y_N=e\cdot e^{-\frac{1}{2N}+o(\frac1N)}=e-\frac{e}{2N}+o\Bigl(\frac1N\Bigr).
$$

所以整体误差约为$\frac{e}{2}h$，和$h$成正比：步长减半，误差减半。开头的一百万步，就是${h=10^{-6}}$，误差约是$1.36\times10^{-6}$。步子已经小到百万分之一，误差也只小到百万分之一。

### 例 2　三种方法比一比

仍解${y'=y}$、${y(0)=1}$，算$y(1)$的近似值。步长从$0.1$减到$0.05$时，误差怎样变？

**为什么想到这么做**：精确值是$e$，误差可以直接算。三种方法各用两种步长算一遍，看误差缩小到几分之一，就能看出阶。

**推导**：误差（$e$减去近似值）如下表。

| 方法 | ${h=0.1}$ | ${h=0.05}$ | 前者是后者的几倍 |
| --- | --- | --- | --- |
| :term[欧拉法]{id="math.ode.euler-method"} | $1.245\times10^{-1}$ | $6.50\times10^{-2}$ | 约$1.9$ |
| :term[改进的欧拉法]{id="math.ode.improved-euler"} | $4.20\times10^{-3}$ | $1.09\times10^{-3}$ | 约$3.9$ |
| :term[四阶龙格-库塔法]{id="math.ode.rk4"} | $2.08\times10^{-6}$ | $1.36\times10^{-7}$ | 约$15.3$ |

步长减半，误差大约变为原来的$\frac12$、$\frac14$、$\frac1{16}$，对应一阶、二阶、四阶。

现在回答开头的问题。${h=0.1}$就是走十步，龙格-库塔法的误差是$2.08\times10^{-6}$，和欧拉法走一百万步差不多。要让误差变为原来的万分之一，欧拉法的步数要变为一万倍，四阶方法只要变为十倍。

每步算四次斜率，这笔账也划算。十步一共算 40 次$f$。欧拉法也算 40 次，就是取${h=0.025}$，误差还有$3.3\times10^{-2}$，是龙格-库塔法的一万多倍。

## 常见误区

- 「每一步的误差很小，最后的误差也就一样小。」误差会累积。:term[欧拉法]{id="math.ode.euler-method"}每步的:term[局部截断误差]{id="math.ode.local-truncation-error"}是$h^2$量级，步数是$\frac1h$量级，累积成$h$量级的:term[整体误差]{id="math.ode.global-error"}。
- 「欧拉法算出的值总比真值小。」例 1 里是这样，因为那条解越走越陡。${y'=-2x}$、${y(0)=1}$的解是${y=1-x^2}$，往下弯。第一步的斜率是$0$，算出的值还是$1$，比真值$1-h^2$大。
- 「:term[四阶龙格-库塔法]{id="math.ode.rk4"}的『四阶』是说每步算四次斜率。」四阶说的是整体误差和$h^4$成正比，算四次$f$是它的代价。两个数不总是一样：像它这样一个接一个地算斜率，要做到五阶，每步至少要算六次。这是定理，这里不证。
