---
id: math.calculus.integral-properties
title: |
  定积分的性质
goal: |
  会用定积分的线性、区间可加性和保序性估计积分的值，知道连续函数在区间上取得到它的平均值。
prerequisites: [math.calculus.definite-integral, math.calculus.closed-interval-properties]
minutes: 31
summary: |
  定积分有线性、区间可加性、保序性；连续函数取得到它的平均值。
status: reviewed
---

## 这一节要回答的问题

几户人家平均有$1.5$个孩子，可没有哪一家真有$1.5$个。平均数可以是一个谁也取不到的数。

某地昨天的平均气温是$20$度。昨天有没有哪一刻，气温正好是$20$度？一天里有无穷多个时刻，每一刻都有一个气温，这样的「平均」又该怎样算？

再看:term[定积分]{id="math.calculus.definite-integral"}（definite integral）$\int_0^1e^{-x^2}\,\dd x$。用:term[黎曼和]{id="math.calculus.riemann-sum"}（Riemann sum）很难算出它的精确值。能不能至少知道，它在哪两个数之间？

## 讲解

### 两个约定

::anchor{id="def-reversed-limits"}
规定${\int_a^af(x)\,\dd x=0}$。${a>b}$时，规定${\int_a^bf(x)\,\dd x=-\int_b^af(x)\,\dd x}$。

读法：上下限相同，积分是零。上下限对调，积分变号。

为什么要规定：:term[定积分]{id="math.calculus.definite-integral"}的定义里，下限总比上限小。计算时常会碰到下限不小于上限的积分，得先说清它是多少。第一条好懂：区间缩成一个点，面积是$0$。第二条为什么要变号，见第 7 题。

边界情况：${a>b}$时，积分不再是面积。${f\ge0}$时，它是面积的相反数。

### 线性与区间可加性

::anchor{id="thm-linearity"}
**定理（线性，linearity）**　设$f$、$g$在$[a,b]$上:term[可积]{id="math.calculus.integrable"}（integrable），$\alpha$、$\beta$是常数，则${\alpha f+\beta g}$也可积，并且$\int_a^b\bigl[\alpha f(x)+\beta g(x)\bigr]\dd x=\alpha\int_a^bf(x)\,\dd x+\beta\int_a^bg(x)\,\dd x$。

读法：几个函数相加，可以各积各的再加起来。乘上去的常数，可以提到积分号外面。

道理：取同一个:term[分割]{id="math.calculus.partition"}（partition）、同一组点，:term[黎曼和]{id="math.calculus.riemann-sum"}就能拆开：

$$
\sum\bigl[\alpha f(\xi_i)+\beta g(\xi_i)\bigr]\Delta x_i=\alpha\sum f(\xi_i)\Delta x_i+\beta\sum g(\xi_i)\Delta x_i .
$$

最长的小区间趋于$0$时，右边的两个和分别趋于$f$、$g$的积分。所以左边也趋于一个确定的数，就是定理里的那个式子。

::anchor{id="thm-additivity"}
**定理（:term[区间可加性]{id="math.calculus.additivity-over-intervals"}，additivity over intervals）**　设$f$在一个含有$a$、$b$、$c$的闭区间上可积，则$\int_a^bf(x)\,\dd x=\int_a^cf(x)\,\dd x+\int_c^bf(x)\,\dd x$。

读法：把区间分成两截，各自积分再相加，和整段积分一样。$c$不在$a$和$b$之间时，等式照样成立。

道理：先看${a<c<b}$。$f$在整段上可积，在两截上也就可积，这一点这里不证。

把$c$取作分点，整段的黎曼和就是两截的黎曼和之和。最长的小区间趋于$0$时取:term[极限]{id="math.calculus.limit"}（limit，lim），就得到等式。几何上，是两块面积拼成一块。

别的顺序，用上面的两个约定化成这种情形。比如${a<b<c}$时，$b$在中间，所以

$$
\int_a^cf(x)\,\dd x=\int_a^bf(x)\,\dd x+\int_b^cf(x)\,\dd x .
$$

把最后一项移到左边。它带上负号，正好是$\int_c^bf(x)\,\dd x$，这就是要证的式子。

图像对称时，积分还能省一半力气。设${a>0}$，$f$在$[-a,a]$上可积：

- $f$是奇函数（odd function，${f(-x)=-f(x)}$）时，${\int_{-a}^af(x)\,\dd x=0}$。$y$轴左右两块带符号的面积，正好抵消。
- $f$是偶函数（even function，${f(-x)=f(x)}$）时，${\int_{-a}^af(x)\,\dd x=2\int_0^af(x)\,\dd x}$。左右两块一样大，算一块就够，例 2 要用。

### 保序性与估值

::anchor{id="thm-monotone-integral"}
**定理（:term[保序性]{id="math.calculus.integral-monotonicity"}，monotonicity）**　设${a<b}$，$f$、$g$在$[a,b]$上:term[可积]{id="math.calculus.integrable"}，并且处处${f(x)\le g(x)}$，则$\int_a^bf(x)\,\dd x\le\int_a^bg(x)\,\dd x$。

读法：一个函数处处不超过另一个，它的积分也不超过另一个的积分。

道理：用同一个:term[分割]{id="math.calculus.partition"}、同一组点，两个:term[黎曼和]{id="math.calculus.riemann-sum"}逐项都有${f(\xi_i)\Delta x_i\le g(\xi_i)\Delta x_i}$。加起来再取:term[极限]{id="math.calculus.limit"}，不等号保持。

把其中一个函数取成常数，就得到估值（estimation）。设$f$在$[a,b]$上可积，并且处处${m\le f(x)\le M}$，则

$$
m(b-a)\le\int_a^bf(x)\,\dd x\le M(b-a).
$$

${m\ge0}$时画出来看，就是曲线下的图形夹在一矮一高两个长方形之间。

还有一个常用的不等式。设$f$在$[a,b]$上:term[连续]{id="math.calculus.continuous"}（continuous），这时$|f|$也连续，所以可积。由${-|f|\le f\le|f|}$，

$$
\Bigl|\int_a^bf(x)\,\dd x\Bigr|\le\int_a^b|f(x)|\,\dd x .
$$

左边的正负两部分会抵消，右边先取了绝对值，就不再抵消。

为什么有用：积分算不出来时，可以先估计它在哪两个数之间（例 1）。

边界情况：保序性得到的是$\le$。下面的定理要得到严格的不等号，多用了一个条件：连续。去掉它会怎样，见第 5 题。

::anchor{id="thm-positive-integral"}
**定理**　设${a<b}$，$f$在$[a,b]$上连续，${f\ge0}$，并且有一点$x_0$使${f(x_0)>0}$，则${\int_a^bf(x)\,\dd x>0}$。

读法：一条连续的曲线不到$x$轴下面去，只要有一处高出$x$轴，它下面就有一块真正的面积。

道理：$x$靠近$x_0$时，函数值靠近正数$f(x_0)$。所以能找到含$x_0$的一小段$[c,d]$，上面处处有${f(x)>\frac{f(x_0)}2}$。由:term[区间可加性]{id="math.calculus.additivity-over-intervals"}，把积分拆成这一段和其余部分：

- 由估值，这一段的积分不小于$\frac{f(x_0)}2(d-c)$，它是正数。
- 其余部分上${f\ge0}$，由保序性，积分不小于$0$。

加起来就大于$0$。

### 积分中值定理与平均值

::anchor{id="thm-integral-mean-value"}
**定理（:term[积分中值定理]{id="math.calculus.integral-mean-value-theorem"}，mean value theorem for integrals）**　设${a<b}$，$f$在$[a,b]$上:term[连续]{id="math.calculus.continuous"}，则有${\xi\in[a,b]}$，使${\int_a^bf(x)\,\dd x=f(\xi)(b-a)}$。

读法：连续函数在一段上的积分，等于某一点的函数值乘上这一段的长度。${f\ge0}$时，:term[曲边梯形]{id="math.calculus.curvilinear-trapezoid"}（curvilinear trapezoid）能换成一个同样宽的长方形，面积不变，高是曲线上某一点的高度。

道理分三步：

1. 由:term[最值定理]{id="math.calculus.extreme-value-theorem"}（extreme value theorem），$f$取得到最小值$m$和最大值$M$。
2. 由估值，再除以正数$b-a$，得${m\le\frac1{b-a}\int_a^bf(x)\,\dd x\le M}$。
3. 由:term[介值定理]{id="math.calculus.intermediate-value-theorem"}（intermediate value theorem），$f$取遍$m$和$M$之间的每个值。所以有一点$\xi$，使$f(\xi)$正好等于第 2 步中间的那个数。

::anchor{id="def-average-value"}
设${a<b}$，$f$在$[a,b]$上:term[可积]{id="math.calculus.integrable"}。$\frac1{b-a}\int_a^bf(x)\,\dd x$叫作$f$在$[a,b]$上的:term[平均值]{id="math.calculus.average-value"}（average value）。

读法：把曲线下带符号的面积摊平，铺成同样宽的长方形，它的高就是平均值。

为什么这样定义：把$[a,b]$等分成$n$段，:term[黎曼和]{id="math.calculus.riemann-sum"}除以$b-a$是

$$
\frac1{b-a}\sum_{i=1}^nf(\xi_i)\cdot\frac{b-a}n=\frac1n\sum_{i=1}^nf(\xi_i).
$$

右边正是$n$个函数值的平均数。分得越来越细，它就趋于上面定义的平均值。

现在回答开头的问题。每隔同样长的时间量一次气温，把读数取平均，得到的就是右边那样的数。量得越密，它越接近气温曲线在一天里的平均值。气象站的日平均气温，也是拿几次定时的读数平均出来的。

气温随时间连续变化，不会从$19$度一下子跳到$21$度。由积分中值定理，昨天至少有一刻，气温正好等于平均值$20$度。孩子的个数只能是整数，$1$和$2$之间没有别的取值，所以平均数落了空。

边界情况：不连续的函数，可能取不到它的平均值。看$[0,2]$上的一个函数。它先一直取$0$，从${x=1}$起改取$1$。它的平均值是$\frac12$，可它只取$0$和$1$两个值。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.3, 4.3], y: [-3.2, 2.2] }
functions:
  - expr: "1 + x - x^2/2"
    label: |
      $y=f(x)=1+x-\frac{x^2}2$
  - expr: "1 + b/2 - b^2/6 + 0*sqrt(x*(b - x))"
    label: |
      $f$在$[0,b]$上的平均值
points:
  - { x: "b", y: "1 + b - b^2/2" }
sliders:
  - name: b
    min: 0.5
    max: 4
    step: 0.05
    default: 2
    label: |
      右端点$b$
:::

蓝色曲线是$f(x)=1+x-\frac{x^2}2$。橙色线段画在$0$到$b$之间，高度是$f$在这一段上的:term[平均值]{id="math.calculus.average-value"}。以它为高的长方形，面积等于$\int_0^bf(x)\,\dd x$。

不管$b$拖到哪里，橙色线段都和蓝色曲线相交。交点的横坐标就是:term[积分中值定理]{id="math.calculus.integral-mean-value-theorem"}里的$\xi$。曲线高出线段的那部分面积，正好补上低于线段的那部分。

$b$超过$1.5$以后，右端新加进来的函数值比当前的平均值小，平均值开始变小。$b$超过$1+\sqrt3$以后，曲线有一段到了$x$轴下方，那部分面积算负的。

## 例题

### 例 1　估计一个算不出的积分

估计$\int_0^1e^{-x^2}\,\dd x$。

**为什么想到这么做**：$x^2$在$[0,1]$上递增，所以$e^{-x^2}$递减，最大值、最小值在两端取到，可以直接用估值。区间分得越细，估计越准。分段要用:term[区间可加性]{id="math.calculus.additivity-over-intervals"}。

**推导**：在$[0,1]$上${e^{-1}\le e^{-x^2}\le1}$。区间长$1$，所以积分在$e^{-1}$和$1$之间。$e^{-1}$约是$0.368$。

再从$\frac12$处分成两段，每段长$\frac12$：

- 在$\bigl[0,\frac12\bigr]$上，${e^{-1/4}\le e^{-x^2}\le1}$。
- 在$\bigl[\frac12,1\bigr]$上，${e^{-1}\le e^{-x^2}\le e^{-1/4}}$。

两段各自估值再相加，得

$$
\frac12\bigl(e^{-1/4}+e^{-1}\bigr)\le\int_0^1e^{-x^2}\,\dd x\le\frac12\bigl(1+e^{-1/4}\bigr).
$$

左边约是$0.5733$，右边约是$0.8894$。所以积分在$0.573$和$0.890$之间。只切了一刀，估计的范围就缩到原来的一半。再多切几刀，还能更准。

### 例 2　平均值

求${f(x)=1-x^2}$在$[-1,1]$上的:term[平均值]{id="math.calculus.average-value"}，并求:term[积分中值定理]{id="math.calculus.integral-mean-value-theorem"}里的$\xi$。

**为什么想到这么做**：先用线性，把积分拆成$1$的积分和$x^2$的积分。$x^2$是偶函数，它的积分是右半边$[0,1]$上的$2$倍。右半边的积分在[定积分与黎曼和](lesson:math.calculus.definite-integral)里算过，是$\frac13$。

**推导**：

$$
\int_{-1}^1(1-x^2)\,\dd x=2-2\cdot\frac13=\frac43 .
$$

区间长$2$，所以平均值是$\frac23$。再解${1-\xi^2=\frac23}$，得${\xi=\pm\frac1{\sqrt3}\approx\pm0.577}$。

两个$\xi$都在$[-1,1]$里：定理只保证有这样的点，没说只有一个。这条抛物线最高处是$1$，两端是$0$，平均值却比$\frac12$大，因为中间比较高的那一段占得更宽。

## 常见误区

- 「乘积的积分等于积分的乘积。」在$[0,2]$上取两个恒为$1$的函数，乘积的积分是$2$。两个积分各是$2$，乘起来却是$4$。
- 「${\int_a^bf(x)\,\dd x\ge0}$，所以${f\ge0}$。」${\int_{-1}^2x\,\dd x=\frac32>0}$，可$x$在$[-1,0)$上是负的。:term[保序性]{id="math.calculus.integral-monotonicity"}只能从函数推到积分，不能反过来。
- 「:term[平均值]{id="math.calculus.average-value"}就是两端函数值的平均数。」拿$[0,1]$上的$x^2$来说，两端函数值的平均数是$\frac12$。它的平均值却是$\frac13$。
