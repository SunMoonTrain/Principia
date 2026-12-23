---
id: math.calculus.concavity
title: |
  凹凸性与拐点
goal: |
  会用二阶导数判断曲线的凹凸性并求拐点。
prerequisites: [math.calculus.monotonicity, math.calculus.higher-derivatives]
minutes: 29
summary: |
  $f''>0$的区间上曲线凸（向上弯），$f''<0$的凹；$f$连续、$f''$变号处是拐点。
status: reviewed
---

## 这一节要回答的问题

没有计算器的时候，开方靠查平方根表。表上没有的数，就在相邻两个之间按比例估。

比如查到${\sqrt2\approx1.414}$和${\sqrt3\approx1.732}$。2.5 在正中间，就取平均，估出 1.573。准确的$\sqrt{2.5}$约是 1.581，估小了。用$\sqrt5$和$\sqrt6$估$\sqrt{5.5}$，还是估小了。

平方表也可以这样估。由${2^2=4}$和${3^2=9}$，把$2.5^2$估成 6.5。准确的是 6.25，这回却估大了。

这些是碰巧吗？不算出准确的值，能不能预先知道会估大还是估小？

## 讲解

### 凸函数与凹函数

按比例估，就是拿连接两点的弦代替两点之间的曲线。画出来看，${y=x^2}$的曲线在弦的下方，所以估大了。${y=\sqrt x}$正好相反，曲线在弦的上方，所以估小了。

::anchor{id="def-convex"}
设$f$在区间$I$上有定义。如果对$I$里任意$x_1<x<x_2$，都有$f(x)\le f(x_1)+\frac{f(x_2)-f(x_1)}{x_2-x_1}(x-x_1)$，即两点之间的曲线不高于连接$\bigl(x_1,f(x_1)\bigr)$、$\bigl(x_2,f(x_2)\bigr)$的弦，就说$f$是$I$上的:term[凸函数]{id="math.calculus.convex-function"}（convex function），也说$f$在$I$上凸。把$\le$换成$<$，叫严格凸（strictly convex）。把不等号反过来，就是:term[凹函数]{id="math.calculus.concave-function"}（concave function）、凹和严格凹。

读法：在凸的曲线上任取两点拉一条弦，中间的曲线从弦下面兜过去，像碗口朝上。凹的曲线从弦上面拱过去，像碗倒扣着。

为什么这样定义：「向上弯」只是看图的印象，和弦比高低才说得准。这样比只用到函数值，不要求:term[可导]{id="math.calculus.differentiable"}（differentiable）。比如$|x|$在$\R$上凸，可它在$0$处不可导。

名字要留意：有的书把这里的凸叫作「凹」或「下凸」，读别的书时先看定义。

边界情况：一次函数和常数函数的弦与图像重合。它们既凸又凹，但都不严格。

### 用二阶导数判断

::anchor{id="thm-convex-second-derivative"}
**定理**　设$f$在区间$I$上:term[连续]{id="math.calculus.continuous"}（continuous），在$I$的内部二阶:term[可导]{id="math.calculus.differentiable"}。如果内部处处$f''\ge0$，那么$f$在$I$上:term[凸]{id="math.calculus.convex-function"}。如果处处$f''>0$，那么$f$在$I$上严格凸。$f''\le0$、$f''<0$时，相应地是:term[凹]{id="math.calculus.concave-function"}和严格凹。

读法：${f''>0}$时，:term[切线]{id="math.calculus.tangent-line"}（tangent line）的斜率从左到右越来越大。切线越转越朝上，曲线就向上弯（见[高阶导数](lesson:math.calculus.higher-derivatives)第 7 题）。

道理：${f''\ge0}$，就是$f'$的:term[导数]{id="math.calculus.derivative"}（derivative）不为负。由[单调性与极值的判别](lesson:math.calculus.monotonicity#thm-monotonic-derivative)，$f'$递增。任取${x_1<x<x_2}$，把曲线上的这三点依次连成两段弦。由:term[中值定理]{id="math.calculus.mean-value-theorem"}（mean value theorem），左边一段的斜率是$f'(\xi_1)$，右边一段的是$f'(\xi_2)$。

这里${\xi_1<x<\xi_2}$，所以左边的斜率不超过右边的：

$$
\frac{f(x)-f(x_1)}{x-x_1}\le\frac{f(x_2)-f(x)}{x_2-x}.
$$

两边同乘正数$(x-x_1)(x_2-x)$，把含$f(x)$的项移到左边，

$$
(x_2-x_1)f(x)\le(x_2-x)f(x_1)+(x-x_1)f(x_2).
$$

除以$x_2-x_1$，右边正是整条弦在$x$处的高度。${f''>0}$时$f'$严格递增，不等号都变成严格的。

现在可以回答开头的问题。${x>0}$时，$\sqrt x$的:term[二阶导数]{id="math.calculus.second-derivative"}（second derivative）是$-\frac14x^{-\frac32}$，处处为负，所以它严格凹。两点之间的曲线总高于弦，用弦来估总是偏小。

$x^2$的二阶导数是 2，它严格凸，用弦来估总是偏大。所以这不是碰巧，看$f''$的正负就能预先知道。

边界情况：严格的那一半反过来不成立。$x^4$在$\R$上严格凸，因为${f'(x)=4x^3}$严格递增。可它的二阶导数$12x^2$在$0$处是$0$。这和[单调性与极值的判别](lesson:math.calculus.monotonicity#thm-monotonic-derivative)里的$x^3$同理。

### 拐点

::anchor{id="def-inflection-point"}
设$f$在$x_0$处:term[连续]{id="math.calculus.continuous"}。如果在$x_0$的一侧附近$f$:term[严格凸]{id="math.calculus.convex-function"}、另一侧附近$f$:term[严格凹]{id="math.calculus.concave-function"}，就说点$\bigl(x_0,f(x_0)\bigr)$是曲线$y=f(x)$的:term[拐点]{id="math.calculus.inflection-point"}（inflection point）。

读法：走过这一点，曲线从碗口朝上变成碗倒扣着，或者反过来。

为什么这样定义：拐点是曲线弯的方向改变的地方。那里有:term[切线]{id="math.calculus.tangent-line"}的话，切线会从曲线的一侧穿到另一侧。例如$\sin x$的:term[二阶导数]{id="math.calculus.second-derivative"}是$-\sin x$。它在 0 的左侧附近为正、右侧附近为负，所以$(0,0)$是${y=\sin x}$的拐点。

边界情况：要的是严格凸和严格凹。一次函数在每一点两侧都既凸又凹，它图像上的点不是拐点。另外，拐点说的是曲线上的点，要写出两个坐标。

找拐点和找:term[极值点]{id="math.calculus.extremum-point"}（extremum point）一样分两步：

1. 找出${f''=0}$的点和$f''$不存在的点。
2. 看$f''$在每一点的两侧变不变号。$f$在那里连续、$f''$又变号，那里就是拐点。

为什么只在第 1 步的点里找：设${f''(x_0)>0}$。照下面:term[二阶导数判别法]{id="math.calculus.second-derivative-test"}（second derivative test）里的道理，左侧附近的切线斜率都比$f'(x_0)$小，右侧附近的都比它大。

严格凹的一侧，切线斜率却该从左到右越来越小（由严格凹的定义可以推出，这里不证）。所以$x_0$的哪一侧都不会严格凹，那里不是拐点。${f''(x_0)<0}$时同理。

第 2 步不能省。看 0 处的两个例子：

- $x^4$在 0 处${f''=0}$，可两侧都严格凸，$(0,0)$不是拐点。
- $x|x|$在 0 处没有二阶导数。它在${x<0}$时严格凹，在${x>0}$时严格凸，$(0,0)$是拐点。

### 二阶导数判别法

找到:term[驻点]{id="math.calculus.stationary-point"}（stationary point）以后，[单调性与极值的判别](lesson:math.calculus.monotonicity#thm-first-derivative-test)里的办法要看$f'$在两侧的正负。能不能只看这一点？

::anchor{id="thm-second-derivative-test"}
**定理（:term[二阶导数判别法]{id="math.calculus.second-derivative-test"}，second derivative test）**　设$f'(x_0)=0$，并且$f''(x_0)$存在。如果$f''(x_0)>0$，那么$f(x_0)$是:term[极小值]{id="math.calculus.local-minimum"}（local minimum）。如果$f''(x_0)<0$，那么$f(x_0)$是:term[极大值]{id="math.calculus.local-maximum"}（local maximum）。

读法：在:term[切线]{id="math.calculus.tangent-line"}水平的地方，曲线向上弯，这里就是谷底。向下弯，这里就是山顶。

道理：设${f''(x_0)>0}$。由:term[导数]{id="math.calculus.derivative"}的定义，再用${f'(x_0)=0}$，

$$
f''(x_0)=\lim_{x\to x_0}\frac{f'(x)-f'(x_0)}{x-x_0}=\lim_{x\to x_0}\frac{f'(x)}{x-x_0}.
$$

这个:term[极限]{id="math.calculus.limit"}（limit，lim）为正，所以$x$离$x_0$很近时${\frac{f'(x)}{x-x_0}>0}$。也就是说，左侧${f'<0}$，右侧${f'>0}$。由:term[一阶导数判别法]{id="math.calculus.first-derivative-test"}（first derivative test），$f(x_0)$是极小值。${f''(x_0)<0}$时同理。

它的好处是只看$x_0$一点，不用考察两侧。

边界情况：${f''(x_0)=0}$时，这个判别法什么也不说。$x_0$可能是极小值点，可能是极大值点，也可能不是:term[极值点]{id="math.calculus.extremum-point"}，例子见第 8 题。这时要回到一阶导数判别法。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [-2, 3] }
functions:
  - expr: "x^4/12 - x^2/2"
    label: |
      $y=f(x)=\frac{x^4}{12}-\frac{x^2}2$
  - expr: "x^2 - 1"
    label: |
      $y=f''(x)=x^2-1$
  - expr: "u^4/12 - u^2/2 + (u^3/3 - u)*(x - u)"
    label: |
      $f$在$x=u$处的切线
points:
  - { x: "u", y: "u^4/12 - u^2/2" }
sliders:
  - name: u
    min: -2.8
    max: 2.8
    step: 0.1
    default: 2
    label: |
      切点的横坐标$u$
:::

蓝色是${f(x)=\frac{x^4}{12}-\frac{x^2}2}$，橙色是它的:term[二阶导数]{id="math.calculus.second-derivative"}${f''(x)=x^2-1}$，绿色是:term[切线]{id="math.calculus.tangent-line"}。拖动$u$，看切点附近：

- ${|u|>1}$时，橙色曲线在横轴上方，切线在蓝色曲线下方，曲线:term[凸]{id="math.calculus.convex-function"}。
- ${|u|<1}$时，橙色曲线在横轴下方，切线在蓝色曲线上方，曲线:term[凹]{id="math.calculus.concave-function"}。
- ${u=\pm1}$时，$f''$变号，切线从曲线的一侧穿到另一侧。$\bigl(\pm1,-\frac5{12}\bigr)$是:term[拐点]{id="math.calculus.inflection-point"}。

:term[驻点]{id="math.calculus.stationary-point"}有三个。$0$处${f''=-1<0}$，是:term[极大值]{id="math.calculus.local-maximum"}点。$\pm\sqrt3$处${f''=2>0}$，是:term[极小值]{id="math.calculus.local-minimum"}点。

## 例题

### 例 1　凹凸区间和拐点

求${f(x)=\ln(1+x^2)}$的凹凸区间和:term[拐点]{id="math.calculus.inflection-point"}。

**为什么想到这么做**：$f$处处二阶:term[可导]{id="math.calculus.differentiable"}，按定理看$f''$的正负。$f''$变号的点，就是拐点的横坐标。

**推导**：${f'(x)=\frac{2x}{1+x^2}}$，再求一次导，

$$
f''(x)=\frac{2(1+x^2)-2x\cdot2x}{(1+x^2)^2}=\frac{2(1-x^2)}{(1+x^2)^2}.
$$

分母总为正，$f''$的正负看$1-x^2$：

- ${|x|<1}$时${f''>0}$，曲线在$[-1,1]$上:term[严格凸]{id="math.calculus.convex-function"}。
- ${|x|>1}$时${f''<0}$。在$(-\infty,-1]$和$[1,+\infty)$上，曲线各自:term[严格凹]{id="math.calculus.concave-function"}。

$f''$在$\pm1$处变号，这两处的函数值都是$\ln2$。所以拐点是$(-1,\ln2)$和$(1,\ln2)$。

曲线中间像一只碗。从$\pm1$再往两边走，曲线还在升，却升得越来越慢，弯的方向反了过来。

### 例 2　只看一点

求${f(x)=x+2\cos x}$在$(0,2\pi)$内的:term[极值]{id="math.calculus.local-extremum"}（local extremum）。

**为什么想到这么做**：先找:term[驻点]{id="math.calculus.stationary-point"}。$f''$在驻点处的值好算，用:term[二阶导数判别法]{id="math.calculus.second-derivative-test"}，不用逐个看两侧的正负。

**推导**：解${f'(x)=1-2\sin x=0}$。在$(0,2\pi)$内，驻点是$\frac\pi6$和$\frac{5\pi}6$。${f''(x)=-2\cos x}$，代入两个驻点：

- ${f''\bigl(\frac\pi6\bigr)=-\sqrt3<0}$，所以${f\bigl(\frac\pi6\bigr)=\frac\pi6+\sqrt3\approx2.26}$是:term[极大值]{id="math.calculus.local-maximum"}。
- ${f''\bigl(\frac{5\pi}6\bigr)=\sqrt3>0}$，所以${f\bigl(\frac{5\pi}6\bigr)=\frac{5\pi}6-\sqrt3\approx0.89}$是:term[极小值]{id="math.calculus.local-minimum"}。

$f$处处:term[可导]{id="math.calculus.differentiable"}，:term[极值点]{id="math.calculus.extremum-point"}只能是驻点，所以没有别的极值。$x$这一项一直在升，曲线仍有起伏，是因为$2\cos x$有时降得比$x$升得还快。

## 常见误区

- 「:term[凸函数]{id="math.calculus.convex-function"}的图像向外鼓，像山顶。」这里的凸是弦在曲线上方，图像像碗口朝上，$x^2$是凸的。先看清书里的定义。
- 「${f''(x_0)=0}$，$\bigl(x_0,f(x_0)\bigr)$就是:term[拐点]{id="math.calculus.inflection-point"}。」还要$f''$在两侧变号。$x^6$在$0$处${f''=0}$，两侧都严格凸。
- 「拐点是${x=1}$。」拐点是曲线上的点，要写成$(1,f(1))$这样的坐标。
