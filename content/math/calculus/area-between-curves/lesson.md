---
id: math.calculus.area-between-curves
title: |
  微元法与平面图形的面积
goal: |
  会用微元法列出积分，求曲线围成的平面图形的面积。
prerequisites: [math.calculus.fundamental-theorem, math.calculus.differentials]
minutes: 28
summary: |
  微元法：写出一小段上的$\dd Q$，再积起来；两曲线间的面积是$\int_a^b(f-g)\,\dd x$。
status: reviewed
---

## 这一节要回答的问题

把一个地方的人按收入从低到高排成一队。从队头数起，数到的人占总人数的比例是$x$。这些人合起来，拿到全部收入的多大比例？记这个比例为$L(x)$。

人人收入一样时${L(x)=x}$，图像是一条直线。收入有高有低时，曲线${y=L(x)}$就往下沉。它叫洛伦茨曲线（Lorenz curve）。设某地的是${y=x^2}$：收入低的那一半人，合起来只拿到$\frac14$。

曲线和直线之间空出一块图形。它有多大，可以用来量收入有多不平均。:term[定积分]{id="math.calculus.definite-integral"}（definite integral）给出的是:term[曲边梯形]{id="math.calculus.curvilinear-trapezoid"}（curvilinear trapezoid）的面积，下边是$x$轴。这块图形的下边却是曲线，面积怎么求？

以后还要用积分求体积、:term[弧长]{id="math.calculus.arc-length"}（arc length）和变力做的功。每次都从:term[黎曼和]{id="math.calculus.riemann-sum"}（Riemann sum）写起太麻烦。有没有直接列出积分的办法？

## 讲解

### 两条曲线之间的面积

::anchor{id="thm-area-between-curves"}
**定理**　设$f$、$g$在$[a,b]$上:term[连续]{id="math.calculus.continuous"}（continuous），并且处处$f(x)\ge g(x)$，则曲线$y=f(x)$、$y=g(x)$和直线$x=a$、$x=b$围成的图形的面积是$A=\int_a^b\bigl[f(x)-g(x)\bigr]\dd x$。

读法：在每一处用上面的高度减下面的高度，再从左到右积起来。

道理：先看${g\ge0}$的情形。$f$下面的:term[曲边梯形]{id="math.calculus.curvilinear-trapezoid"}去掉$g$下面的曲边梯形，就是这块图形。由:term[定积分]{id="math.calculus.definite-integral"}的线性（linearity，见[定积分的性质](lesson:math.calculus.integral-properties#thm-linearity)），面积是

$$
\int_a^bf(x)\,\dd x-\int_a^bg(x)\,\dd x=\int_a^b\bigl[f(x)-g(x)\bigr]\dd x .
$$

$g$有负值时，把两条曲线一起向上平移$C$，使${g+C\ge0}$。图形只是挪了位置，面积不变。上下两条曲线的差也不变，仍是$f-g$。

现在算开头的那一块。直线${y=x}$和抛物线${y=x^2}$交于两点，横坐标是 0 和 1。在$[0,1]$上${x\ge x^2}$，所以面积是

$$
\int_0^1(x-x^2)\,\dd x=\Bigl(\frac{x^2}2-\frac{x^3}3\Bigr)\Big|_0^1=\frac16 .
$$

直线下面的整个三角形，面积是$\frac12$。空出来的这一块占它的$\frac13$。

统计上把这个比值叫作基尼系数（Gini coefficient）。人人收入一样时，它是 0。人很多、全部收入却归一个人时，它接近 1。

边界情况：定理要求在整个$[a,b]$上${f\ge g}$。两条曲线在中间相交时，上下可能互换。这时先求出交点，在每一段上都用上面的减下面的，合起来是

$$
A=\int_a^b\bigl|f(x)-g(x)\bigr|\,\dd x .
$$

直接积$f-g$不行：$f$在上面的那几块算成正的，$f$在下面的那几块算成负的。比如${y=x^3}$和${y=x}$在$[-1,1]$上围成两块图形。每一块的面积都是$\frac14$。可$\int_{-1}^1(x^3-x)\,\dd x$是$0$，一正一负抵消了。

### 微元法

上面的公式还可以这样看。在$[x,x+\dd x]$上竖着切下一窄条。它近似是一个长方形，高$f(x)-g(x)$，宽$\dd x$。把这些窄条从$a$到$b$加起来，就是上面的积分。

体积、:term[弧长]{id="math.calculus.arc-length"}、功也都能这样一小段一小段地写出来。下面把这个办法说清楚。

::anchor{id="def-element-method"}
设要求的量$Q$分布在区间$[a,b]$上，记$[a,x]$上的那一部分为$Q(x)$，$Q(a)=0$。如果在每个$x$处，$\Delta Q=Q(x+\Delta x)-Q(x)$都等于$f(x)\Delta x$加上一个和$\Delta x$相比趋于$0$的量（$\Delta x$可正可负，$x+\Delta x$在$[a,b]$里），并且$f$在$[a,b]$上:term[连续]{id="math.calculus.continuous"}，就把$\dd Q=f(x)\,\dd x$叫作$Q$的:term[微元]{id="math.calculus.differential-element"}（differential element），由它得到$Q=\int_a^bf(x)\,\dd x$。这样求$Q$的办法叫作:term[微元法]{id="math.calculus.element-method"}（method of differential elements）。

读法：在很短的一段上，把变化的东西当成不变的，写出这一段上的量。再把各段加起来。

道理：条件说的是$\frac{\Delta Q}{\Delta x}\to f(x)$，即${Q'(x)=f(x)}$。所以$\dd Q=f(x)\,\dd x$正是$Q$的:term[微分]{id="math.calculus.differential"}（differential）。由:term[牛顿-莱布尼茨公式]{id="math.calculus.newton-leibniz-formula"}（Newton-Leibniz formula），${Q(b)-Q(a)=\int_a^bf(x)\,\dd x}$，而${Q(a)=0}$。

从:term[黎曼和]{id="math.calculus.riemann-sum"}看也一样。$Q$等于各小段上的量之和。每一段用微元代替，和就是$f$的一个黎曼和。

误差也管得住。分得越来越细时，各段的误差和段长之比都趋于$0$，最大的那一个也不例外（这里不证）。误差的总和不超过最大的那个比乘$b-a$，所以也趋于$0$。

为什么这样起名：$\dd Q$是$\Delta Q$里和$\Delta x$成正比的那一部分，正像微分是函数增量里和自变量增量成正比的那一部分。积分号把这些微小的单元加起来。用起来分三步：

1. 选定:term[积分变量]{id="math.calculus.integration-variable"}（variable of integration）和它的范围。
2. 在$[x,x+\dd x]$上写出微元。
3. 从$a$积到$b$。

边界情况有两种。一种是近似得太粗：误差要和$\dd x$相比趋于$0$，随手的近似不一定行。

看直线${y=x}$上从原点到$(1,1)$的一段，它长$\sqrt2$。如果把每一小段的长度近似成它在$x$轴上的投影$\dd x$，积出来却是 1。每一小段的误差是${(\sqrt2-1)\,\dd x}$，和$\dd x$相比不趋于$0$。

另一种是量集中在一点上。细杆的某一点上焊着一颗很小的铁珠，看成一个点。沿杆量过去，质量在那里突然跳一下，写不成$f(x)\,\dd x$。这时铁珠要单独加上。

两条曲线之间的面积，条件是满足的。看$[x,x+\Delta x]$这一小段。$f-g$在这一段里的最小值记为$m$，最大值记为$M$。这一窄条的面积夹在$m\Delta x$和$M\Delta x$之间。

因为$f-g$连续，$\Delta x\to0$时，最小值和最大值都趋于$f(x)-g(x)$。往左切一条，${\Delta x<0}$，道理一样。于是面积微元是${\dd A=\bigl[f(x)-g(x)\bigr]\dd x}$，和定理一致。

### 横着切

:term[微元法]{id="math.calculus.element-method"}不限于竖着切。设图形的左边是曲线${x=\varphi(y)}$，右边是曲线${x=\psi(y)}$。上下由直线${y=c}$和${y=d}$截住。两个函数都在$[c,d]$上:term[连续]{id="math.calculus.continuous"}，并且${\varphi(y)\le\psi(y)}$。

在$[y,y+\dd y]$上横着切下一窄条，它长$\psi(y)-\varphi(y)$，宽$\dd y$。所以

$$
\dd A=\bigl[\psi(y)-\varphi(y)\bigr]\dd y,\qquad A=\int_c^d\bigl[\psi(y)-\varphi(y)\bigr]\dd y.
$$

:term[被积函数]{id="math.calculus.integrand"}（integrand）是右边的减左边的，要写成$y$的函数。:term[积分区间]{id="math.calculus.interval-of-integration"}（interval of integration）是$y$的范围。

为什么要换着切：竖着切时，图形的上边或下边可能由两段曲线拼成，要在拼接处分开积。换成横着切，每一条的左右两端也许就各在一条曲线上（例 1）。两种切法都行时，挑省事的：积分的个数少，:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）又好求。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.3, 3.3], y: [-0.7, 4.7] }
functions:
  - expr: "x"
    label: |
      $y=x$
  - expr: "x^2/2"
    label: |
      $y=\frac{x^2}2$
  - expr: "2*(min(x, 2)^2/2 - min(x, 2)^3/6) - (x^2/2 - x^3/6) + 0*sqrt(x*(b - x))"
    label: |
      $[0,x]$上两条线之间的面积
  - expr: "x^2/2 - x^3/6 + 0*sqrt(x*(b - x))"
    label: |
      $\int_0^x\bigl(t-\frac{t^2}2\bigr)\dd t$
points:
  - { x: "b", y: "b" }
  - { x: "b", y: "b^2/2" }
  - { x: "b", y: "2*(min(b, 2)^2/2 - min(b, 2)^3/6) - (b^2/2 - b^3/6)" }
sliders:
  - name: b
    min: 0.2
    max: 3
    step: 0.05
    default: 1.2
    label: |
      右端点$b$
:::

蓝色直线是${y=x}$，橙色抛物线是${y=\frac{x^2}2}$。它们交于原点和$(2,2)$。绿色曲线在$x$处的高度，是两条线在$[0,x]$上围成的面积，画到右端点$b$为止。拖动$b$，看绿色曲线：

- 它一直在升，因为每多切一条，面积就多一点。
- 它末端的斜率，等于直线和抛物线上两个圆点的距离$\bigl|b-\frac{b^2}2\bigr|$。这就是:term[微元]{id="math.calculus.differential-element"}${\dd A=\bigl|f(x)-g(x)\bigr|\dd x}$说的事。
- ${b=2}$时两个圆点重合，绿色曲线在那里是平的。

紫色曲线是$x-\frac{x^2}2$的积分。${b<2}$时，它和绿色曲线重合。${b>2}$以后两条线上下互换，它往下走，${b=3}$时回到$0$。绿色曲线这时已经升到$\frac43$。

## 例题

### 例 1　横着切更简单

求抛物线${y^2=2x}$和直线${y=x-4}$围成的图形的面积。

**为什么想到这么做**：竖着切要分两段。${0\le x\le2}$时，上下两边都在抛物线上。${2\le x\le8}$时，下边换成了直线。式子里还带着根号。

横着切，每一条的左端都在抛物线${x=\frac{y^2}2}$上，右端都在直线${x=y+4}$上。一个积分就够了。

**推导**：由${\frac{y^2}2=y+4}$得${y=-2}$或${y=4}$。交点是$(2,-2)$和$(8,4)$。在${-2\le y\le4}$上直线在右边，所以

$$
A=\int_{-2}^4\Bigl(y+4-\frac{y^2}2\Bigr)\dd y=\Bigl(\frac{y^2}2+4y-\frac{y^3}6\Bigr)\Big|_{-2}^4=\frac{40}3+\frac{14}3=18.
$$

粗略核对一下：横着切的窄条里，最长的在${y=1}$处，长$\frac92$。图形从下到上高$6$，所以面积不会超过${6\times\frac92=27}$。算出$18$，说得通。

### 例 2　椭圆的面积

求椭圆${\frac{x^2}{a^2}+\frac{y^2}{b^2}=1}$（${a,b>0}$）围成的面积。

**为什么想到这么做**：椭圆上下对称，上半边是${y=\frac ba\sqrt{a^2-x^2}}$。竖着切，每一条的长是它的两倍，即$\frac{2b}a\sqrt{a^2-x^2}$。

$\int_{-a}^a\sqrt{a^2-x^2}\,\dd x$是半径为$a$的半圆的面积。这样就不用找:term[原函数]{id="math.calculus.antiderivative"}。

**推导**：面积的:term[微元]{id="math.calculus.differential-element"}是${\dd A=\frac{2b}a\sqrt{a^2-x^2}\,\dd x}$。由线性，

$$
A=\int_{-a}^a\frac{2b}a\sqrt{a^2-x^2}\,\dd x=\frac{2b}a\int_{-a}^a\sqrt{a^2-x^2}\,\dd x=\frac{2b}a\cdot\frac{\pi a^2}2=\pi ab.
$$

${a=b}$时，就是圆的面积$\pi a^2$。换个角度看：把圆${x^2+y^2=a^2}$沿竖直方向伸缩成原来的$\frac ba$倍，就得到这个椭圆。每一竖条都变成原来的$\frac ba$倍，面积也就变成原来的$\frac ba$倍。

## 常见误区

- 「先积$f-g$，结果是负的就取绝对值，就是面积。」上下互换时就不对，比如$[0,2]$上的${y=x}$和${y=x^2}$。积$x-x^2$得到$-\frac23$，可两条线在${x=1}$处互换了上下。两段的面积是$\frac16$和$\frac56$，合起来是 1。
- 「横着切时，:term[被积函数]{id="math.calculus.integrand"}还是上面的减下面的。」横着切时，每一条的长是右边的横坐标减左边的，要写成$y$的函数。例 1 里是$(y+4)-\frac{y^2}2$。:term[积分区间]{id="math.calculus.interval-of-integration"}也换成$y$的范围$[-2,4]$。
- 「:term[微元]{id="math.calculus.differential-element"}随便近似都行，反正最后要取:term[极限]{id="math.calculus.limit"}（limit，lim）。」拿讲解里那条长$\sqrt2$的线段来说。每一小段少算的长度和$\dd x$成正比。分得再细，各段少算的加起来都是$\sqrt2-1$，取了极限也不会消失。
