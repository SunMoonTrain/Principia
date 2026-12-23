---
id: math.calculus.parametric-curves
title: |
  参数曲线
goal: |
  会求参数方程表示的曲线的切线斜率和弧长。
prerequisites: [math.calculus.arc-length, math.calculus.implicit-differentiation]
minutes: 30
summary: |
  曲线写成$x=x(t)$、$y=y(t)$；斜率$\frac{y'}{x'}$，弧长$\int\sqrt{x'^2+y'^2}\,\dd t$。
status: reviewed
---

## 这一节要回答的问题

车轮在地上滚，轮边上一点画出一串拱形的曲线。圆的周长里有$\pi$。这条曲线是圆滚出来的，一拱的长里也该有$\pi$吧？1658 年，雷恩（Christopher Wren）算出了答案，和这个猜想不一样。

这条曲线写不成${y=f(x)}$的简单式子。可轮子转过一个角时那一点在哪里，很容易写出来。只知道$x$、$y$各自怎样随一个变量变化，能不能求曲线的:term[切线]{id="math.calculus.tangent-line"}（tangent line）斜率和:term[弧长]{id="math.calculus.arc-length"}（arc length）？

## 讲解

### 参数方程

::anchor{id="def-parametric-equations"}
设$x(t)$、$y(t)$是区间$I$上的:term[连续]{id="math.calculus.continuous"}（continuous）函数，$t$取遍$I$时，点$\bigl(x(t),y(t)\bigr)$画出一条曲线。$x=x(t)$、$y=y(t)$（$t\in I$）叫作这条曲线的:term[参数方程]{id="math.calculus.parametric-equations"}（parametric equations），$t$叫作参数（parameter），这样给出的曲线叫作参数曲线（parametric curve）。

读法：把$t$想成时刻。每个时刻，两个式子报出点在哪里。点一路走过的脚印，就是曲线。

为什么用参数：整个圆不是一个函数的图像，和自己相交的曲线也不是。用参数，它们一笔就能写出来。参数还记下了点沿曲线走的方向和快慢。拿单位圆来说：

- ${x=\cos t}$、${y=\sin t}$（${0\le t\le2\pi}$），逆时针走一圈。
- ${x=\cos2t}$、${y=\sin2t}$（${0\le t\le\pi}$），也是逆时针走一圈，画出同一个圆。只是用的时间少一半，速率是前一种的$2$倍。

函数${y=f(x)}$的图像也能这样写，取${x=t}$、${y=f(t)}$就行。

边界情况：还用第一种写法，让$t$取遍$[0,4\pi]$，点就把圆走了两遍。画出的点和走一遍时一样，作为一次运动却不一样。

### 摆线

::anchor{id="def-cycloid"}
半径为$r$的圆沿一条直线滚动而不打滑，圆周上一个固定点画出的曲线叫作摆线（cycloid）。

读法：轮边上粘一块口香糖，车往前走，口香糖在空中画出的就是摆线。

取这条直线作$x$轴，圆向右滚。开始时那一点在原点，是圆的最低点。用圆转过的角$\theta$作参数，分两步写。

- 圆心在哪里。不打滑，圆心走过的距离就等于圆周上滚过的:term[弧长]{id="math.calculus.arc-length"}$r\theta$，所以圆心在$(r\theta,r)$。
- 那一点相对圆心在哪里。它从圆心正下方顺时针转过了$\theta$，相对圆心的位置是$(-r\sin\theta,-r\cos\theta)$。

两个位置相加，就是摆线的:term[参数方程]{id="math.calculus.parametric-equations"}：

$$
x=r(\theta-\sin\theta),\qquad y=r(1-\cos\theta).
$$

$\theta$从$0$增大到$2\pi$，轮子转一圈。那一点从原点出发，升到最高处${y=2r}$，再落回$x$轴上的$(2\pi r,0)$，画出一拱。

边界情况：这个点要在圆周上。粘在车轮辐条上的点，画出的是一条没有尖点的波浪线，不是摆线。

### 切线的斜率

::anchor{id="thm-parametric-derivative"}
**定理**　设$x(t)$、$y(t)$在$t_0$附近有:term[连续]{id="math.calculus.continuous"}的:term[导数]{id="math.calculus.derivative"}（derivative），并且$x'(t_0)\ne0$。则$t$在$t_0$附近时画出的那一段曲线，是某个函数${y=y(x)}$的图像，并且在对应的点上$\dv yx=\frac{y'(t_0)}{x'(t_0)}$。

读法：在同样短的一小段时间里，看$y$变了多少，$x$变了多少。两者之比就是斜率，时间在相除时约掉了。

道理：$x'$连续，又不等于$0$，所以在$t_0$附近不变号。由:term[拉格朗日中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem），$x(t)$在那里严格单调，有反函数${t=t(x)}$。由:term[反函数的求导法则]{id="math.calculus.inverse-function-rule"}（inverse function rule），

$$
t'(x)=\frac1{x'(t)}.
$$

于是$y$也成了$x$的函数，就是$y\bigl(t(x)\bigr)$。由:term[链式法则]{id="math.calculus.chain-rule"}（chain rule），

$$
\dv yx=y'(t)\,t'(x)=\frac{y'(t)}{x'(t)}.
$$

为什么有用：不用先解出${y=f(x)}$，就能求:term[切线]{id="math.calculus.tangent-line"}。拿单位圆${x=\cos t}$、${y=\sin t}$来说，${\sin t\ne0}$时

$$
\dv yx=\frac{\cos t}{-\sin t}=-\frac xy .
$$

由${x^2+y^2=1}$用隐函数求导法（implicit differentiation）算，结果一样。

边界情况：$x'(t_0)$是$0$时，定理用不上，分两种情形。

- $y'(t_0)$不是$0$。这时切线是竖直的，比如单位圆在${t=0}$处。
- $y'(t_0)$也是$0$。这时要另外看，下面是一个例子。

${x=t^3}$、${y=t^2}$在${t=0}$处画出一个尖角。消去$t$得${y=x^{2/3}}$。从左边靠近原点，切线的斜率趋于$-\infty$。从右边靠近，斜率趋于$+\infty$。

### 弧长

::anchor{id="thm-parametric-arc-length"}
**定理**　设$x(t)$、$y(t)$在$[\alpha,\beta]$上有:term[连续]{id="math.calculus.continuous"}的:term[导数]{id="math.calculus.derivative"}，$t$从$\alpha$增大到$\beta$时，点沿曲线从一端走到另一端，不走回头路。则这段曲线的:term[弧长]{id="math.calculus.arc-length"}是$s=\int_\alpha^\beta\sqrt{x'(t)^2+y'(t)^2}\,\dd t$。

读法：在很短的一段$\dd t$里，点横着移动$x'\,\dd t$，竖着移动$y'\,\dd t$。沿曲线走的路约是直角三角形的斜边。把每一小段加起来，就是弧长。

道理：在$[\alpha,\beta]$上取分点$t_0<t_1<\cdots<t_n$，把曲线上对应的点依次连成折线。第$i$段的长是

$$
\sqrt{(\Delta x_i)^2+(\Delta y_i)^2}.
$$

由:term[中值定理]{id="math.calculus.mean-value-theorem"}，在第$i$小段里有$\xi_i$、$\eta_i$，使

$$
\Delta x_i=x'(\xi_i)\,\Delta t_i,\qquad\Delta y_i=y'(\eta_i)\,\Delta t_i .
$$

所以折线的总长是

$$
\sum_{i=1}^n\sqrt{x'(\xi_i)^2+y'(\eta_i)^2}\,\Delta t_i .
$$

分点越来越密时，$\xi_i$和$\eta_i$挤在同一小段里，总长趋于定理里的积分。两个点可以不同，所以总长不正好是一个:term[黎曼和]{id="math.calculus.riemann-sum"}（Riemann sum）。差别为什么趋于$0$，这里不证。

用:term[微元法]{id="math.calculus.element-method"}（method of differential elements）说，弧长的:term[微元]{id="math.calculus.differential-element"}（differential element）是

$$
\dd s=\sqrt{\dd x^2+\dd y^2}=\sqrt{x'(t)^2+y'(t)^2}\,\dd t .
$$

这正是[弧长与旋转曲面的面积](lesson:math.calculus.arc-length#thm-arc-length)里的那个微元，只是换用$t$来写。

为什么有用：写不成函数图像的曲线也能算了。${x=t}$、${y=f(t)}$时，公式变回${\int_a^b\sqrt{1+f'(x)^2}\,\dd x}$。单位圆${x=\cos t}$、${y=\sin t}$走一圈，长是

$$
\int_0^{2\pi}\sqrt{\sin^2t+\cos^2t}\,\dd t=2\pi .
$$

弧长和参数的取法无关。弧长是用曲线上的折线定义的，和曲线上的点标着什么参数没有关系。所以同一段曲线换一个参数，算出的弧长不变，只要仍然从一端走到另一端，不走回头路。

比如前面单位圆的第二种写法，上限是$\pi$，:term[被积函数]{id="math.calculus.integrand"}（integrand）是$2$。速率变成$2$倍，时间变成一半，积分仍是$2\pi$。

边界情况：走了回头路，或者同一段走了几遍，积分算的就是走过的路程，不是曲线的长度。$t$取遍$[0,4\pi]$时，单位圆的积分是$4\pi$。

## 几何图像

![一条蓝色的拱形曲线从原点 O 出发，升到高为两倍半径处，再落回 x 轴。一个半径为 r 的圆和 x 轴相切于 T，圆心是 C，圆的最高点是 A；曲线上的点 P 在圆周上，虚线 CT、CP 之间的角标着 θ。地面上从 O 到 T 的一段和圆上从 T 到 P 的一段弧都画成绿色，地面那段标着 rθ。过 P 的切线向右上方延伸，经过 A，标着「切线」。右边写着 x = r(θ − sin θ)，y = r(1 − cos θ)。](cycloid-tangent.svg)

蓝色的是摆线的一拱。滚动的圆转过了$\theta$角，和$x$轴切于$T$。

绿色的有两段。一段在地面上，从$O$到$T$，长$r\theta$。一段在圆上，是从$T$到$P$的弧。不打滑，两段就一样长。

再看$P$处的:term[切线]{id="math.calculus.tangent-line"}。它正好经过滚动圆的最高点$A$，不管圆滚到哪里都这样。第 6 题证明这件事。

## 例题

### 例 1　摆线的切线和一拱的长度

摆线的方程是${x=r(\theta-\sin\theta)}$、${y=r(1-\cos\theta)}$。求它在${0<\theta<2\pi}$处的:term[切线]{id="math.calculus.tangent-line"}斜率，以及一拱（${0\le\theta\le2\pi}$）的:term[弧长]{id="math.calculus.arc-length"}。

**为什么想到这么做**：曲线由:term[参数方程]{id="math.calculus.parametric-equations"}给出。斜率用$\frac{y'}{x'}$，长度用参数形式的弧长公式。被积式里会出现$1-\cos\theta$。用半角公式${1-\cos\theta=2\sin^2\frac\theta2}$化成平方，开方就去掉了根号。

**推导**：${x'(\theta)=r(1-\cos\theta)}$，${y'(\theta)=r\sin\theta}$。${0<\theta<2\pi}$时${x'>0}$，所以

$$
\dv yx=\frac{r\sin\theta}{r(1-\cos\theta)}=\frac{2\sin\frac\theta2\cos\frac\theta2}{2\sin^2\frac\theta2}=\cot\frac\theta2.
$$

再算弧长。

$$
x'^2+y'^2=r^2(2-2\cos\theta)=4r^2\sin^2\frac\theta2 .
$$

${0\le\theta\le2\pi}$时${\sin\frac\theta2\ge0}$，所以弧长的:term[微元]{id="math.calculus.differential-element"}是$2r\sin\frac\theta2\,\dd\theta$，

$$
s=\int_0^{2\pi}2r\sin\frac\theta2\,\dd\theta=\Bigl[-4r\cos\frac\theta2\Bigr]_0^{2\pi}=8r.
$$

一拱的长恰好是半径的$8$倍，也就是直径的$4$倍。开头的猜想错了，答案里没有$\pi$。雷恩算出的就是这个结果。那时算得出长度的曲线还没有几条。

一拱的两端是摆线落地处。那里$x'$、$y'$都是$0$，斜率的公式用不上。从一拱里面靠近两端，$\cot\frac\theta2$分别趋于$+\infty$和$-\infty$。切线越来越陡，趋于竖直，曲线在那里有尖点。

### 例 2　星形线的周长

求星形线（astroid）${x=\cos^3t}$、${y=\sin^3t}$（${0\le t\le2\pi}$）的周长。

**为什么想到这么做**：$x'$、$y'$都含$\sin t\cos t$，平方和能提出公因式。曲线关于两条坐标轴对称，所以先算第一象限的一段。

**推导**：${x'=-3\cos^2t\sin t}$，${y'=3\sin^2t\cos t}$，所以

$$
x'^2+y'^2=9\sin^2t\cos^2t\,(\cos^2t+\sin^2t)=9\sin^2t\cos^2t .
$$

${0\le t\le\frac\pi2}$时，开方得$3\sin t\cos t$。它的一个:term[原函数]{id="math.calculus.antiderivative"}（antiderivative）是$\frac32\sin^2t$，所以这一段长

$$
\int_0^{\pi/2}3\sin t\cos t\,\dd t=\frac32 .
$$

四段一样长，周长是$6$。

星形线有四个尖角，在$(\pm1,0)$和$(0,\pm1)$。那里$x'$、$y'$都是$0$。弧长公式只要求$x'$、$y'$:term[连续]{id="math.calculus.continuous"}，照样能用。

拿两条别的路比一比，都是依次走过这四个点，再回到起点。沿直线走最短，长${4\sqrt2\approx5.66}$。星形线往里弯，长$6$。沿单位圆走，长${2\pi\approx6.28}$。

## 常见误区

- 「${\dv yx=\frac{x'(t)}{y'(t)}}$。」反了。斜率是$y$的变化比$x$的变化，应当是$\frac{y'(t)}{x'(t)}$。
- 「:term[参数方程]{id="math.calculus.parametric-equations"}里的$t$就是$x$。」$t$是另一个变量，只有取${x=t}$时两者才一样。参数形式的:term[弧长]{id="math.calculus.arc-length"}公式对$t$积分，上下限是$t$的范围，不是$x$的范围。
- 「点走得越快，算出的弧长就越大。」走得快，$\sqrt{x'^2+y'^2}$大了，用的时间却短了。同一段曲线走一遍，不走回头路，算出的弧长总是一样。
