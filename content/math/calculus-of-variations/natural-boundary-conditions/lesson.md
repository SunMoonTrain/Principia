---
id: math.calculus-of-variations.natural-boundary-conditions
title: |
  自然边界条件与可动端点
goal: |
  会在端点不固定时推出自然边界条件和横截条件。
prerequisites: [math.calculus-of-variations.euler-lagrange]
minutes: 26
summary: |
  端点自由时，局部极值在那里满足$F_{y'}=0$。
status: reviewed
---

## 这一节要回答的问题

从村口往一条弯弯的河边铺水管，在河边哪一点取水都行。每米的造价处处一样时，最省的水管是直的，到河边时和河岸垂直。

要是有的地方是石头，有的地方是软土，每米的造价各处不同，最省的水管多半是弯的。它到河边时，还和河岸垂直吗？终点可以自己挑，会给最优的曲线加上什么条件？

## 讲解

### 自由端点

先看简单的情形。从${A=(0,0)}$到竖直线${x=1}$的最短曲线，显然是水平的线段，它和那条竖直线垂直。用变分法看，终点的高度$y(1)$不给定，可以随意挑。下面看「可以随意挑」会给:term[极值曲线]{id="math.calculus-of-variations.extremal"}（extremal）加上什么条件。

设${J[y]=\int_a^bF(x,y,y')\,\dd x}$只给定${y(a)=y_a}$，$y(b)$不限。参加比较的函数只需满足左端的条件，所以对$\eta$只要求${\eta(a)=0}$。照[第一变分与欧拉-拉格朗日方程](lesson:math.calculus-of-variations.euler-lagrange)的算法分部积分（integration by parts），右端的边界项不再消失：

$$
\delta J=\int_a^b\Bigl(F_y-\dv{}{x}F_{y'}\Bigr)\eta\,\dd x+F_{y'}\big|_{x=b}\,\eta(b) .
$$

设$J$在$y$处取局部极值。这时对所有这样的$\eta$，都有${\delta J=0}$。分两步用它：

1. 先只取${\eta(b)=0}$的$\eta$。由:term[变分法基本引理]{id="math.calculus-of-variations.fundamental-lemma"}（fundamental lemma of the calculus of variations），$y$满足:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}（Euler–Lagrange equation），积分那一项从此为零。
2. 再放开$\eta(b)$，只剩下${F_{y'}\big|_{x=b}\,\eta(b)=0}$。$\eta(b)$可以任取，所以${F_{y'}\big|_{x=b}=0}$。

::anchor{id="def-natural-boundary-condition"}
设${J[y]=\int_a^bF(x,y,y')\,\dd x}$。端点${x=b}$处的值不给定时，局部极值在那里满足的条件${F_{y'}\big|_{x=b}=0}$，叫作:term[自然边界条件]{id="math.calculus-of-variations.natural-boundary-condition"}（natural boundary condition）。左端点不给定时，同样有${F_{y'}\big|_{x=a}=0}$。

读法：端点的高度已经挑到最好，把它再挪高、挪低一点点，$J$的一阶变化是零。

为什么这样定义：它不是题目给的，而是由「取极值」自动产生的，所以叫「自然」。二阶方程一般需要两个条件，给定的${y(a)=y_a}$加上它，正好定出两个常数。

对上面的例子，${F=\sqrt{1+p^2}}$，自然边界条件是${F_{y'}=\frac{y'}{\sqrt{1+y'^2}}=0}$，也就是${y'(1)=0}$。直线水平地到达竖直线，和直觉一致。

边界情况：两个端点都不给定时，两端都要满足自然边界条件。这两个条件可能互相矛盾，这时满足它们的极值曲线不存在（第 5 题）。

### 终点在曲线上滑动

现在终点要落在曲线${y=\varphi(x)}$上，$\varphi$的导数连续，终点的横坐标也不给定。设极值在$y$处取到，终点横坐标是$b$，${y(b)=\varphi(b)}$。

拿来比较的曲线写成$y+\varepsilon\eta$，定义在$[a,\,b+\varepsilon\xi]$上，${\eta(a)=0}$。$\xi$是终点往右挪的快慢，$y$在$b$的右边光滑地延长一点。终点仍在曲线上，所以

$$
y(b+\varepsilon\xi)+\varepsilon\,\eta(b+\varepsilon\xi)=\varphi(b+\varepsilon\xi) .
$$

对$\varepsilon$求导，再令${\varepsilon=0}$，得${y'(b)\xi+\eta(b)=\varphi'(b)\xi}$。移项就是${\eta(b)=\bigl(\varphi'(b)-y'(b)\bigr)\xi}$。

积分的上限也随$\varepsilon$变。由微积分基本定理（fundamental theorem of calculus），$J$对$\varepsilon$的导数多出一项：

$$
\dv{}{\varepsilon}J\Big|_{\varepsilon=0}=F\big|_{x=b}\,\xi+\int_a^b\Bigl(F_y-\dv{}{x}F_{y'}\Bigr)\eta\,\dd x+F_{y'}\big|_{x=b}\,\eta(b) .
$$

先让终点不动，和「自由端点」的第 1 步一样，推出$y$是:term[极值曲线]{id="math.calculus-of-variations.extremal"}，积分为零。再代入$\eta(b)$，得${\bigl[F+(\varphi'-y')F_{y'}\bigr]_{x=b}\,\xi=0}$，而$\xi$可以任取。

::anchor{id="def-transversality-condition"}
设${J[y]=\int_a^bF(x,y,y')\,\dd x}$的终点可以在曲线${y=\varphi(x)}$上滑动。局部极值在终点满足的条件${\bigl[F+(\varphi'-y')F_{y'}\bigr]_{x=b}=0}$，叫作:term[横截条件]{id="math.calculus-of-variations.transversality-condition"}（transversality condition）。

读法：终点已经挑到最好，沿着$\varphi$再挪一点点，$J$的一阶变化是零。

为什么这样定义：终点沿$\varphi$挪动时，有两处一阶的影响。积分的区间在横向伸长了$\xi$，曲线在终点附近又跟着变了$\eta(b)$。横截条件要求这两部分合起来为零。

边界情况有两个：

- 端点曲线越来越陡，即${|\varphi'|\to\infty}$。两边除以$\varphi'$，条件趋于${F_{y'}=0}$，回到竖直线上的:term[自然边界条件]{id="math.calculus-of-variations.natural-boundary-condition"}。
- 端点曲线水平，即${\varphi'=0}$。条件是${F-y'F_{y'}=0}$。

### 什么时候是垂直

水管的总造价是${\int n(x,y)\sqrt{1+y'^2}\,\dd x}$，$n(x,y)$是在$(x,y)$处铺一米的造价。所以要看${F=n(x,y)\sqrt{1+p^2}}$这一类:term[泛函]{id="math.calculus-of-variations.functional"}（functional），其中${n>0}$，变化光滑。把$F$和${F_{y'}=\frac{n\,y'}{\sqrt{1+y'^2}}}$代进:term[横截条件]{id="math.calculus-of-variations.transversality-condition"}，化简得

$$
\frac{n\,(1+\varphi'y')}{\sqrt{1+y'^2}}=0 .
$$

${n>0}$，所以${\varphi'y'=-1}$：:term[极值曲线]{id="math.calculus-of-variations.extremal"}和端点曲线在终点处垂直。

这就回答了开头的问题。设每米的造价只和地点有关，和水管的走向无关，并且随地点光滑地变。那么最省的水管到河边时总是和河岸垂直。石头、软土怎样分布，会影响它在半路上怎样弯、在哪一点到河边，却改变不了这个直角。

一般的$F$没有这个性质，见第 4 题。

## 几何图像

![从 A 出发、终点在曲线上的几条线段](sliding-endpoint.svg)

长度的:term[极值曲线]{id="math.calculus-of-variations.extremal"}是直线。终点在蓝色曲线上滑动时，最短的那条（绿色）在终点处和曲线垂直，这就是长度的:term[横截条件]{id="math.calculus-of-variations.transversality-condition"}。终点挪到别处，线段都更长。

:::anim{component="function-plot"}
range: { x: [0, 1], y: [-1.6, 1.1] }
functions:
  - expr: "x^2/2 + c*x"
    label: |
      $y=\frac{x^2}{2}+cx$
  - expr: "1/2 + c + (1 + c)*(x - 1)"
    label: |
      在$x=1$处的切线
sliders:
  - name: c
    min: -2
    max: 0.5
    step: 0.05
    default: 0
    label: |
      常数$c$
:::

:::anim{component="function-plot"}
range: { x: [-2, 0.5], y: [-0.5, 2.1] }
functions:
  - expr: "x^2 + 2*x + 2/3"
    label: |
      $J\bigl[\frac{x^2}{2}+cx\bigr]$，横轴是$c$
points:
  - { x: "c", y: "c^2 + 2*c + 2/3" }
sliders:
  - name: c
    min: -2
    max: 0.5
    step: 0.05
    default: 0
    label: |
      常数$c$
:::

两张图对应例 1。上图的曲线${y=\frac{x^2}{2}+cx}$都满足:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}和${y(0)=0}$，右端的高度随$c$变。

下图是$J$随$c$的变化，最低点在${c=-1}$。把上图的$c$也拖到$-1$，切线变成水平的，这正是:term[自然边界条件]{id="math.calculus-of-variations.natural-boundary-condition"}${y'(1)=0}$。

## 例题

### 例 1　右端自由

${J[y]=\int_0^1\bigl(y'^2+2y\bigr)\dd x}$，${y(0)=0}$，$y(1)$不给定。求满足这些条件的:term[极值曲线]{id="math.calculus-of-variations.extremal"}，并说明它使$J$最小。

**为什么想到这么做**：右端自由，所以除了:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}和${y(0)=0}$，还有右端的:term[自然边界条件]{id="math.calculus-of-variations.natural-boundary-condition"}。二阶方程的解正好定下来。$J$是二次的，最小性可以照[第一变分与欧拉-拉格朗日方程](lesson:math.calculus-of-variations.euler-lagrange)例 1 的办法直接展开。

**推导**：${F_y=2}$，${F_{y'}=2y'}$，方程是${y''=1}$。由${y(0)=0}$得${y=\frac{x^2}{2}+C_1x}$。自然边界条件${2y'(1)=0}$给出${1+C_1=0}$，所以${y=\frac{x^2}{2}-x}$。

任取导数连续、${\eta(0)=0}$的$\eta$，

$$
J[y+\eta]=J[y]+\int_0^1\bigl(2y'\eta'+2\eta\bigr)\dd x+\int_0^1\eta'^2\,\dd x .
$$

中间一项分部积分后是${\int_0^1(2-2y'')\eta\,\dd x+2y'(1)\eta(1)=0}$。所以${J[y+\eta]\ge J[y]}$，最小值是${J\bigl[\frac{x^2}{2}-x\bigr]=-\frac13}$。

最好的端点高度是${y(1)=-\frac12}$，它不是谁规定的，是自然边界条件挑出来的。把右端固定在别的高度，$J$只会更大。

### 例 2　到一条曲线的最短距离

求从${A=(0,0)}$到曲线${y=\varphi(x)=3-0.6x+0.05x^2}$的最短曲线，也就是几何图像里的那条。可以把$A$看成村口，把这条曲线看成河岸，每米水管的造价处处一样。

**为什么想到这么做**：长度的:term[极值曲线]{id="math.calculus-of-variations.extremal"}是直线。终点在曲线上滑动，用:term[横截条件]{id="math.calculus-of-variations.transversality-condition"}，它对长度就是「垂直」。

**推导**：极值曲线是${y=kx}$，终点是$(t,\varphi(t))$，${k=\frac{\varphi(t)}{t}}$。垂直的条件${\varphi'(t)\,k=-1}$就是

$$
t+\varphi(t)\,\varphi'(t)=0 .
$$

也就是说，向量$(t,\varphi(t))$和:term[切向量]{id="math.vector-calculus.tangent-vector"}（tangent vector）$(1,\varphi'(t))$的点积为零。代入$\varphi$，用二分法解得${t\approx1.152}$。左边的导数是${1+\varphi'^2+\varphi\varphi''}$，恒为正，所以解只有这一个。最短距离是${\sqrt{t^2+\varphi(t)^2}\approx2.640}$。

直接对$t^2+\varphi(t)^2$求导，得到的是同一个方程。连接两点的最短曲线已经知道是直线，要挑的就剩终点的位置。它只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degree of freedom），所以横截条件就变成了一元函数的极值条件。

## 常见误区

- 「端点不给定，那里就没有条件。」:term[自然边界条件]{id="math.calculus-of-variations.natural-boundary-condition"}是取极值自动给出的，少了它，方程的解定不下来。
- 「自然边界条件总是${y'=0}$。」它是${F_{y'}=0}$，具体是什么要看$F$。例如${F=y'^2+2xy'}$时，${F_{y'}=2y'+2x}$，条件是${y'(b)=-b}$。
- 「:term[横截条件]{id="math.calculus-of-variations.transversality-condition"}就是垂直。」对${F=n(x,y)\sqrt{1+y'^2}}$这一类才总是如此。换成一般的$F$，最优的曲线在终点处和端点曲线不一定垂直（第 4 题）。
- 「终点在曲线上滑动时，只要满足:term[欧拉-拉格朗日方程]{id="math.calculus-of-variations.euler-lagrange-equation"}就行。」还有两个条件：终点在曲线上，以及横截条件。它们定出终点的位置和方程里的常数。
