---
id: math.calculus.arc-length
title: |
  弧长与旋转曲面的面积
goal: |
  会用微元法推出弧长公式，并求曲线的弧长和旋转曲面的面积。
prerequisites: [math.calculus.area-between-curves]
minutes: 26
summary: |
  弧长微元$\dd s=\sqrt{\dd x^2+\dd y^2}=\sqrt{1+y'^2}\,\dd x$；旋转曲面的面积微元是$2\pi y\,\dd s$。
status: reviewed
---

## 这一节要回答的问题

把一个球形的面包切成一样厚的片。中间的片大，两头的片小。哪一片上连着的面包皮最多？

皮是一张弯的面。要算它的面积，先得会算一条弯的线有多长。直尺量不了弯的东西，可以拿很多小段线段去贴，段数越多越准。这个想法能不能写成积分？

## 讲解

### 弧长

::anchor{id="def-arc-length"}
在曲线上从一端到另一端依次取分点，连成折线。如果分点越来越密、最长的一段趋于$0$时，折线的长度总趋于同一个数，就把这个数叫作这段曲线的:term[弧长]{id="math.calculus.arc-length"}（arc length）。

读法：拿越来越短的直尺，沿着曲线一步步量。量出的总长稳定在哪个数，弧长就是哪个数。

为什么这样定义：线段的长度会算。曲线的长度就借折线来逼近，就像面积借长方形来逼近。

在折线上再添一个分点，就把一条线段换成了两条。三角形两边之和大于第三边，所以折线不会变短。分点越添越密，长度趋于弧长，所以每条折线都不比弧长长。

边界情况：不是每条曲线都有弧长。拿${y=x\sin\frac1x}$来说，在${x=0}$处补上${y=0}$，曲线一处也不断开。可它在原点附近来回振荡无数次，振幅又缩得不够快，折线可以任意长。

::anchor{id="thm-arc-length"}
**定理（弧长公式）**　设$f$在$[a,b]$上有:term[连续]{id="math.calculus.continuous"}（continuous）的:term[导数]{id="math.calculus.derivative"}（derivative），则曲线$y=f(x)$（$a\le x\le b$）的弧长是$s=\int_a^b\sqrt{1+f'(x)^2}\,\dd x$。

读法：横着走一小段，沿曲线走的路约是它的$\sqrt{1+f'(x)^2}$倍。曲线水平的地方，倍数是 1。曲线越陡，倍数越大。把每一小段的路加起来，就是弧长。

道理：取分点${a=x_0<x_1<\cdots<x_n=b}$。由:term[中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem），每一小段上有一点$\xi_i$，使${\Delta y_i=f'(\xi_i)\Delta x_i}$。所以第$i$段折线的长是

$$
\sqrt{(\Delta x_i)^2+(\Delta y_i)^2}=\sqrt{1+f'(\xi_i)^2}\,\Delta x_i .
$$

各段加起来，折线的总长正好是$\sqrt{1+f'^2}$的一个:term[黎曼和]{id="math.calculus.riemann-sum"}（Riemann sum）。这个函数连续，所以分得越来越细时，和趋于它的积分。

用:term[微元法]{id="math.calculus.element-method"}（method of differential elements）说，就是在$[x,x+\dd x]$上取一小段弧。它近似是一个直角三角形的斜边，两条直角边是$\dd x$和$\dd y$。所以弧长的:term[微元]{id="math.calculus.differential-element"}（differential element）是

$$
\dd s=\sqrt{\dd x^2+\dd y^2}=\sqrt{1+f'(x)^2}\,\dd x .
$$

写成$\sqrt{\dd x^2+\dd y^2}$有个好处，它不依赖用哪个变量。曲线也可以写成${x=x(t)}$、${y=y(t)}$。设两个导数都连续，$t$增大时点从曲线的一端走到另一端，不走回头路。这时同样有

$$
\dd s=\sqrt{x'(t)^2+y'(t)^2}\,\dd t .
$$

拿单位圆试一试，${x=\cos t}$，${y=\sin t}$。从${t=0}$走到${t=\theta}$，至多走一圈，长度是

$$
\int_0^\theta\sqrt{\sin^2t+\cos^2t}\,\dd t=\theta .
$$

弧度正是单位圆上的弧长。参数形式的完整讲法见[参数曲线](lesson:math.calculus.parametric-curves#thm-parametric-arc-length)。

边界情况：弧长公式要求$f'$在闭区间上连续。半圆${y=\sqrt{r^2-x^2}}$在两端的:term[切线]{id="math.calculus.tangent-line"}（tangent line）是竖直的，$f'$在那里无界。这时改用参数形式。

### 旋转曲面的面积

::anchor{id="def-surface-of-revolution"}
平面曲线绕同一平面内的一条直线旋转一周，得到的曲面叫作旋转曲面（surface of revolution）。

读法：拿着曲线绕轴转一圈，它扫过的地方就是旋转曲面，像拉坯做出的陶罐的外壁。

为什么单独讲：球面、圆锥的侧面、圆柱的侧面都是旋转曲面。它们的面积可以沿旋转轴一窄条一窄条地加，只要一个积分。

边界情况：曲线碰到旋转轴时，曲面在那里收成一点，比如圆锥的顶点。

::anchor{id="thm-surface-area"}
**定理**　设$f$在$[a,b]$上有:term[连续]{id="math.calculus.continuous"}的:term[导数]{id="math.calculus.derivative"}、$f\ge0$，曲线$y=f(x)$（$a\le x\le b$）绕$x$轴旋转，得到的旋转曲面面积是$S=2\pi\int_a^bf(x)\sqrt{1+f'(x)^2}\,\dd x$。

读法：曲线上的一小段转一圈，扫出一条窄带。窄带的面积是一圈的长乘以带的宽，再把所有窄带加起来。

道理：把曲线换成内接折线，折线转一圈，得到一串圆台的侧面。曲面的面积就是这些侧面积之和的:term[极限]{id="math.calculus.limit"}（limit）。设圆台两端的半径是$r_1$、$r_2$，母线长$l$。它的侧面积是${\pi(r_1+r_2)l}$。

一小段弧$\dd s$转一圈，两端的半径都约是$f(x)$，母线约长$\dd s$，所以

$$
\dd S=2\pi f(x)\,\dd s=2\pi f(x)\sqrt{1+f'(x)^2}\,\dd x .
$$

窄带是斜的，宽度是$\dd s$，不是$\dd x$。用$\dd x$，就把斜的窄带当成了不斜的圆柱面，会算小。

拿半径为$r$的球面试一试，${f(x)=\sqrt{r^2-x^2}}$，${f'(x)=-\frac x{f(x)}}$。:term[被积函数]{id="math.calculus.integrand"}（integrand）里

$$
f\sqrt{1+f'^2}=\sqrt{f^2+x^2}=r
$$

是个常数。$f'$在${x=\pm r}$处无界，定理不能直接用在整个区间上。先在$[-r+\varepsilon,r-\varepsilon]$上积分，得${4\pi r(r-\varepsilon)}$。再令${\varepsilon\to0}$，得${S=4\pi r^2}$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2, 2], y: [0, 5] }
functions:
  - expr: "(exp(x) + exp(-x))/2 + 0*sqrt((x + 1.5)*(1.5 - x))"
    label: |
      $y=\frac{e^x+e^{-x}}2$，$-1.5\le x\le1.5$
  - expr: "(exp((-1.5 + (min(floor((x + 1.5)*N/3), N - 1))*3/N)) + exp(-(-1.5 + (min(floor((x + 1.5)*N/3), N - 1))*3/N)))/2 + ((exp((-1.5 + (min(floor((x + 1.5)*N/3), N - 1) + 1)*3/N)) + exp(-(-1.5 + (min(floor((x + 1.5)*N/3), N - 1) + 1)*3/N)))/2 - (exp((-1.5 + (min(floor((x + 1.5)*N/3), N - 1))*3/N)) + exp(-(-1.5 + (min(floor((x + 1.5)*N/3), N - 1))*3/N)))/2)*((x + 1.5)*N/3 - min(floor((x + 1.5)*N/3), N - 1)) + 0*sqrt((x + 1.5)*(1.5 - x))"
    label: |
      分成$N$段的折线
  - expr: "sum(k, 0, N - 1, sqrt((3/N)^2 + ((exp(-1.5 + (k + 1)*3/N) + exp(1.5 - (k + 1)*3/N))/2 - (exp(-1.5 + k*3/N) + exp(1.5 - k*3/N))/2)^2)) + 0*x"
    label: |
      高度是折线的总长
  - expr: "exp(1.5) - exp(-1.5) + 0*x"
    label: |
      高度是弧长$e^{1.5}-e^{-1.5}$
sliders:
  - name: N
    min: 1
    max: 40
    step: 1
    default: 3
    label: |
      折线的段数$N$
:::

蓝色曲线是${y=\frac{e^x+e^{-x}}2}$，橙色折线照横坐标把它等分成$N$段。绿色横线的高度是折线的总长。紫色横线的高度是曲线的:term[弧长]{id="math.calculus.arc-length"}，由弧长公式算出是${e^{1.5}-e^{-1.5}\approx4.259}$。

拖动$N$。只有一段时，折线是一条水平的弦，总长是$3$。段数增加，折线贴近曲线，总长一路增加。

分成 10 段时约为$4.250$，40 段时约为$4.258$。总长从下面逼近弧长，始终不超过它。

## 例题

### 例 1　被积式恰好是完全平方

求曲线${y=\frac{x^2}4-\frac{\ln x}2}$（${1\le x\le2}$）的:term[弧长]{id="math.calculus.arc-length"}。

**为什么想到这么做**：$\sqrt{1+y'^2}$一般积不出来。这条曲线的$1+y'^2$恰好是完全平方，根号能开出来。

**推导**：求导得${y'=\frac x2-\frac1{2x}}$。平方以后，交叉项是$-\frac12$。加上$1$，它变成$+\frac12$，仍是一个完全平方：

$$
1+y'^2=\frac{x^2}4+\frac12+\frac1{4x^2}=\Bigl(\frac x2+\frac1{2x}\Bigr)^2.
$$

括号里是正数，开方就是它自己，所以

$$
s=\int_1^2\Bigl(\frac x2+\frac1{2x}\Bigr)\dd x=\Bigl(\frac{x^2}4+\frac{\ln x}2\Bigr)\Big|_1^2=\frac34+\frac{\ln2}2\approx1.097.
$$

连接两端的弦约长$1.078$。沿曲线走，只比抄直路多了不到 2%，这段曲线弯得不厉害。

### 例 2　球面上的一条带

两个平行平面相距$h$，都和半径为$r$的球相交。球面夹在它们之间的部分，面积是多少？

**为什么想到这么做**：球面是半圆绕$x$轴旋转得到的，可以用旋转曲面的面积公式。讲解里已经算出，:term[被积函数]{id="math.calculus.integrand"}$f\sqrt{1+f'^2}$就是常数$r$。

**推导**：两个平面取作${x=c}$和${x=c+h}$，其中${-r\le c<c+h\le r}$。于是

$$
S=2\pi\int_c^{c+h}r\,\dd x=2\pi rh.
$$

平面和球面相切时，$f'$在那一端无界。照讲解里算整个球面的办法，先退进去一点再取:term[极限]{id="math.calculus.limit"}，结果一样。

面积只和两个平面的距离有关，和这条带在球上的位置无关。靠近中间的带，一圈很长，带子几乎不斜，宽度和$h$差不多。靠近两头的带，一圈短，带子却斜得厉害，宽度比$h$大得多。一长一宽，正好抵消。

开头的问题也就有了答案：每一片一样厚，连着的皮就一样多，两头的片也不例外。这个结果是阿基米德（Archimedes）发现的。

## 常见误区

- 「旋转曲面的面积是${2\pi\int_a^bf(x)\,\dd x}$。」要用$\dd s$，不能用$\dd x$。对球面，${2\pi\int_{-r}^r\sqrt{r^2-x^2}\,\dd x=\pi^2r^2}$，不是$4\pi r^2$。
- 「${\sqrt{1+f'^2}=1+f'}$。」平方根不能这样拆。拿${y=x}$从${x=0}$到${x=1}$的一段来看。长度是${\int_0^1\sqrt{1+1}\,\dd x=\sqrt2}$，拆开算却得${\int_0^1(1+1)\,\dd x=2}$。
- 「分点越多，折线越长，所以折线可以比:term[弧长]{id="math.calculus.arc-length"}还长。」折线连的是曲线上的点，每一段都不长于它对着的那段弧。所以折线的总长不超过弧长，弧长是它们的:term[极限]{id="math.calculus.limit"}。
