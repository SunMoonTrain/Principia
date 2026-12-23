---
id: math.calculus.fundamental-theorem
title: |
  微积分基本定理
goal: |
  会求变上限积分的导数，并用牛顿-莱布尼茨公式计算定积分。
prerequisites: [math.calculus.integral-properties, math.calculus.antiderivatives, math.calculus.chain-rule]
minutes: 32
summary: |
  $f$连续时，$\int_a^xf(t)\,\dd t$的导数是$f(x)$；又有${F'=f}$，则$\int_a^bf(x)\,\dd x=F(b)-F(a)$。
status: reviewed
---

## 这一节要回答的问题

正弦曲线${y=\sin x}$从$0$到$\pi$拱起一块。它的上边是弯的，底边的长是无理数$\pi$。可这一块的面积不多不少，正好是$2$。怎么会这么整？

用:term[黎曼和]{id="math.calculus.riemann-sum"}（Riemann sum）去算，要把许多个正弦值加起来，再取:term[极限]{id="math.calculus.limit"}（limit，lim），很麻烦。其实有一个函数，只看它在$0$和$\pi$两处的值，就能算出这块面积。中间的无穷多个点，一个也不用管。

它是哪个函数？为什么只看两端就够？

## 讲解

### 变上限积分

一辆车沿直线一直往前开，$t$时刻的速度是$v(t)$。从时刻$a$到时刻$x$，它走过的路程是$\int_a^xv(t)\,\dd t$。$x$越大，走得越远，路程是$x$的函数。这个函数的变化率，应当就是此刻的速度$v(x)$。

::anchor{id="def-variable-upper-limit-integral"}
设$f$在区间$I$上:term[连续]{id="math.calculus.continuous"}（continuous），$a$是$I$里的一点。对$I$里的每个$x$，$\int_a^xf(t)\,\dd t$都是一个数，记作$\Phi(x)$。这样得到的函数$\Phi$叫作$f$的:term[变上限积分]{id="math.calculus.variable-upper-limit-integral"}（integral with variable upper limit）。

读法：左端固定，让右端动起来。右端挪到哪里，就把带符号的面积算到哪里。

为什么这样定义：:term[定积分]{id="math.calculus.definite-integral"}（definite integral）原来是一个数。让上限动起来，它就成了一个函数，可以问它怎样变化，也可以对它求导。

有两点要说明：

- ${x<a}$时，$\int_a^xf(t)\,\dd t$按$-\int_x^af(t)\,\dd t$理解，见[定积分的性质](lesson:math.calculus.integral-properties#def-reversed-limits)。
- :term[积分变量]{id="math.calculus.integration-variable"}（variable of integration）写成$t$，是为了不和上限$x$混淆。换个字母，积分的值不变。

边界情况：$f$不连续时，只要定积分都存在，$\Phi$照样有定义。这时$\Phi$的图像可能有什么毛病，见第 7 题。

### 微积分基本定理

::anchor{id="thm-ftc"}
**定理（:term[微积分基本定理]{id="math.calculus.fundamental-theorem-of-calculus"}，fundamental theorem of calculus）**　设$f$在区间$I$上:term[连续]{id="math.calculus.continuous"}，$a\in I$，则:term[变上限积分]{id="math.calculus.variable-upper-limit-integral"}$\Phi(x)=\int_a^xf(t)\,\dd t$在$I$上:term[可导]{id="math.calculus.differentiable"}（differentiable），并且$\Phi'(x)=f(x)$。

读法：变上限积分的:term[导数]{id="math.calculus.derivative"}（derivative），就是:term[被积函数]{id="math.calculus.integrand"}（integrand）在上限处的值。拿面积来说，右端往右挪一点，添上的是一窄条。窄条的面积除以它的宽，差不多就是曲线在那里的高。

道理分三步：

1. 由:term[区间可加性]{id="math.calculus.additivity-over-intervals"}（additivity over intervals，见[定积分的性质](lesson:math.calculus.integral-properties#thm-additivity)），${\Phi(x+h)-\Phi(x)=\int_x^{x+h}f(t)\,\dd t}$。
2. 由:term[积分中值定理]{id="math.calculus.integral-mean-value-theorem"}（mean value theorem for integrals），右边等于$f(\xi)h$。这里$\xi$在$x$和$x+h$之间。${h<0}$时，先把上下限对调再用这条定理，得到的式子一样。
3. 所以:term[差商]{id="math.calculus.difference-quotient"}（difference quotient）$\frac{\Phi(x+h)-\Phi(x)}h$就是$f(\xi)$。${h\to0}$时${\xi\to x}$。$f$连续，所以差商趋于$f(x)$。

在$I$的端点处，$h$只从一侧趋于$0$，得到的是单侧导数（one-sided derivative）。

先积分、再求导，就回到了原来的函数。这也说明，区间上的连续函数都有:term[原函数]{id="math.calculus.antiderivative"}（antiderivative），$\Phi$就是一个。

[原函数与不定积分](lesson:math.calculus.antiderivatives)第 8 题里的$e^{-x^2}$也有原函数，比如$\int_0^xe^{-t^2}\,\dd t$。只是它写不成:term[初等函数]{id="math.calculus.elementary-function"}（elementary function）。

边界情况：$f$在某一点不连续，那里的结论就可能不成立。看一个函数，它在$0$处取$1$，在别处都取$0$。只在一点不为零的函数，积分是$0$（见[定积分的性质](lesson:math.calculus.integral-properties)第 5 题）。

取${a=0}$，$\Phi$就恒为零。所以${\Phi'(0)=0}$，和${f(0)=1}$对不上。

不连续的点处，$\Phi$还可能根本不可导，例子见第 7 题。

上限也可以是$x$的函数。设$u(x)$可导，值都在$I$里。这时$\int_a^{u(x)}f(t)\,\dd t$是复合函数$\Phi\bigl(u(x)\bigr)$。由:term[链式法则]{id="math.calculus.chain-rule"}（chain rule），

$$
\Bigl(\int_a^{u(x)}f(t)\,\dd t\Bigr)'=f\bigl(u(x)\bigr)u'(x).
$$

例 1 就用它。下限是$x$的函数时，先把上下限对调、添一个负号，换成上限。

### 牛顿-莱布尼茨公式

::anchor{id="thm-newton-leibniz"}
**定理（:term[牛顿-莱布尼茨公式]{id="math.calculus.newton-leibniz-formula"}，Newton-Leibniz formula）**　设$f$在$[a,b]$上:term[连续]{id="math.calculus.continuous"}，$F$是$f$在$[a,b]$上的一个:term[原函数]{id="math.calculus.antiderivative"}，则$\int_a^bf(x)\,\dd x=F(b)-F(a)$。

读法：要算一段上的积分，找一个原函数，拿右端的值减去左端的值。

道理：由:term[微积分基本定理]{id="math.calculus.fundamental-theorem-of-calculus"}，${\Phi(x)=\int_a^xf(t)\,\dd t}$也是$f$在$[a,b]$上的原函数。同一个函数在一个区间上的原函数只差一个常数（见[原函数与不定积分](lesson:math.calculus.antiderivatives#thm-antiderivatives)），所以${\Phi(x)=F(x)+C}$。

令${x=a}$。左边是${\Phi(a)=0}$，所以${C=-F(a)}$。再令${x=b}$，就是要证的公式。

$F(b)-F(a)$常记作$F(x)\Big|_a^b$。[定积分与黎曼和](lesson:math.calculus.definite-integral)里，$\int_0^1x^2\,\dd x$是用平方和公式算的。现在一步就得到同样的结果：

$$
\int_0^1x^2\,\dd x=\frac{x^3}3\Big|_0^1=\frac13.
$$

开头那块面积也是这样。$\sin x$的一个原函数是$-\cos x$，

$$
\int_0^\pi\sin x\,\dd x=-\cos x\Big|_0^\pi=1-(-1)=2.
$$

开头说的那个函数就是$-\cos x$。它从$-1$升到$1$，一共升了$2$，这就是正弦曲线一拱下的面积。底边长是无理数，可只有余弦在两端的值进了结果，它们都是整数。

所以只要写得出一个原函数，算:term[定积分]{id="math.calculus.definite-integral"}就不用再求和、取:term[极限]{id="math.calculus.limit"}。写不出的，比如$e^{-x^2}$，公式照样成立，只是帮不上忙。

为什么说得通：${F'=f}$，$f$就是$F$的变化率。公式可以写成

$$
\int_a^bF'(x)\,\dd x=F(b)-F(a).
$$

把变化率在一段上积起来，得到这一段上总的变化。车一直往前开时，里程表就是现成的例子。走了多远，拿到达时的读数减去出发时的读数就行，不必知道路上每一刻的速度。

它还说明了先求导、再积分会得到什么。把上式的$b$换成$x$，右边是$F(x)-F(a)$。它和$F$只差一个常数。

边界情况：定理要求$f$在整个$[a,b]$上连续。$\frac1{x^2}$在$0$的左右两边，都有原函数$-\frac1x$。在$[-1,1]$上照搬公式，会得到

$$
\int_{-1}^1\frac{\dd x}{x^2}=-\frac1x\Big|_{-1}^1=-2.
$$

可:term[被积函数]{id="math.calculus.integrand"}处处为正，积分不会是负数。毛病出在$0$附近：$\frac1{x^2}$在那里无界，在$[-1,1]$上不:term[可积]{id="math.calculus.integrable"}（integrable）。

### 积分与求和

积分号$\int$取自「求和」，现在可以看出原因，也能看出为什么只看两端就够。

取分点${a=x_0<x_1<\cdots<x_n=b}$，把$[a,b]$分成$n$段。总的变化，等于每一段上的变化之和：

$$
F(b)-F(a)=\sum_{i=1}^n\bigl[F(x_i)-F(x_{i-1})\bigr].
$$

右边写开来，中间每个分点处的值都出现两次，一次加、一次减，正好抵消。剩下的只有两端。

再看其中一段。由:term[中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem），这一段里有一点$\xi_i$，使${F(x_i)-F(x_{i-1})=f(\xi_i)\Delta x_i}$。各段加起来，

$$
F(b)-F(a)=\sum_{i=1}^nf(\xi_i)\Delta x_i.
$$

右边正是一个:term[黎曼和]{id="math.calculus.riemann-sum"}。每一段里挑对了点，黎曼和就恰好等于$F(b)-F(a)$，不管分得多粗多细。

$f$:term[连续]{id="math.calculus.continuous"}，所以:term[可积]{id="math.calculus.integrable"}。最长的一段趋于$0$时，黎曼和趋于:term[定积分]{id="math.calculus.definite-integral"}。这些黎曼和又都等于$F(b)-F(a)$，所以定积分也等于它。这是:term[牛顿-莱布尼茨公式]{id="math.calculus.newton-leibniz-formula"}的另一个证明。

于是$\int_a^bf(x)\,\dd x$可以这样读：$f(x)\,\dd x$是一小段上的「变化率乘长度」，把它们全加起来，得到总的变化。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [-3.6, 3] }
functions:
  - expr: "1 - x^2/2"
    label: |
      $y=f(x)=1-\frac{x^2}2$
  - expr: "(x - x^3/6) - (a - a^3/6)"
    label: |
      $y=\Phi(x)=\int_a^xf(t)\,\dd t$
  - expr: "(u - u^3/6) - (a - a^3/6) + (1 - u^2/2)*(x - u)"
    label: |
      $\Phi$在$x=u$处的切线
points:
  - { x: "u", y: "1 - u^2/2" }
  - { x: "u", y: "(u - u^3/6) - (a - a^3/6)" }
  - { x: "a", y: "0" }
sliders:
  - name: a
    min: -2.5
    max: 2.5
    step: 0.1
    default: -2
    label: |
      积分下限$a$
  - name: u
    min: -2.5
    max: 2.5
    step: 0.1
    default: 0.5
    label: |
      切点的横坐标$u$
:::

蓝色曲线是${f(x)=1-\frac{x^2}2}$，橙色曲线是它的:term[变上限积分]{id="math.calculus.variable-upper-limit-integral"}$\Phi$。橙色曲线在${x=a}$处的高度是$0$，因为上下限相同。

拖动$u$，绿色:term[切线]{id="math.calculus.tangent-line"}（tangent line）的斜率始终等于蓝色曲线在$u$处的高度$f(u)$。蓝色曲线在横轴上方的地方，橙色曲线上升。蓝色在横轴下方的地方，橙色下降。

拖动$a$，橙色曲线只上下平移。下限不同的变上限积分只差一个常数，它们都是$f$的:term[原函数]{id="math.calculus.antiderivative"}。

## 例题

### 例 1　上限是函数

设${F(x)=\int_0^{x^2}e^{-t^2}\,\dd t}$，求$F'(x)$。

**为什么想到这么做**：$e^{-t^2}$的:term[原函数]{id="math.calculus.antiderivative"}写不成:term[初等函数]{id="math.calculus.elementary-function"}，$F$没有明确的式子。可$F$是一个:term[变上限积分]{id="math.calculus.variable-upper-limit-integral"}和$x^2$的复合。用:term[微积分基本定理]{id="math.calculus.fundamental-theorem-of-calculus"}配上:term[链式法则]{id="math.calculus.chain-rule"}，不必知道$F$长什么样。

**推导**：记${\Phi(u)=\int_0^ue^{-t^2}\,\dd t}$，则${\Phi'(u)=e^{-u^2}}$，${F(x)=\Phi(x^2)}$。所以

$$
F'(x)=\Phi'(x^2)\cdot(x^2)'=e^{-x^4}\cdot2x=2xe^{-x^4}.
$$

$F$写不出简单的式子，它的变化率却一清二楚。这是两个因子的积：$2x$是上限移动的快慢，$e^{-x^4}$是曲线在上限那里的高。

### 例 2　位移和路程

一个质点沿直线运动，$t$时刻的速度是${v(t)=t^2-4t+3}$。求${t=0}$到${t=3}$这段时间里，它的位移和走过的路程。

**为什么想到这么做**：位置是速度的:term[原函数]{id="math.calculus.antiderivative"}，位移是位置的变化，用:term[牛顿-莱布尼茨公式]{id="math.calculus.newton-leibniz-formula"}。路程要把往回走的部分也算成正的，它是$|v|$的积分。所以要按$v$的正负把区间分开。

**推导**：${s(t)=\frac{t^3}3-2t^2+3t}$是$v$的一个原函数。先算三个值：${s(0)=0}$，${s(1)=\frac43}$，${s(3)=0}$。

位移是${\int_0^3v(t)\,\dd t=s(3)-s(0)=0}$，质点回到了出发点。

再求路程。${v=(t-1)(t-3)}$在$(0,1)$上为正，在$(1,3)$上为负，所以路程是

$$
\begin{aligned}
\int_0^1v(t)\,\dd t-\int_1^3v(t)\,\dd t
&=\bigl[s(1)-s(0)\bigr]-\bigl[s(3)-s(1)\bigr]\\
&=\frac43+\frac43=\frac83.
\end{aligned}
$$

位移是$0$，不等于没有动。质点先往前走$\frac43$，再原路退回$\frac43$。位移只看两端的位置，路程要把来回都算上。

## 常见误区

- 「$\int_0^{x^2}f(t)\,\dd t$的:term[导数]{id="math.calculus.derivative"}是$f(x^2)$。」漏了:term[链式法则]{id="math.calculus.chain-rule"}的因子。上限是$x^2$，导数是$2xf(x^2)$。
- 「用不同的:term[原函数]{id="math.calculus.antiderivative"}，会算出不同的:term[定积分]{id="math.calculus.definite-integral"}。」两个原函数只差一个常数$C$。两端的值相减时，$C$抵消了，所以算定积分时不用写$C$。
- 「$\int_a^bf(x)\,\dd x$是$x$的函数。」它是一个数，$x$只是:term[积分变量]{id="math.calculus.integration-variable"}，换成$t$也一样。随上限变化的是$\int_a^xf(t)\,\dd t$。
