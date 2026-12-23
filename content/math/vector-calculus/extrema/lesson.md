---
id: math.vector-calculus.extrema
title: |
  多元函数的极值
goal: |
  会求二元函数的驻点，并用二阶导数判别法判断极大值、极小值和鞍点。
prerequisites: [math.vector-calculus.taylor-multivariable]
minutes: 23
summary: |
  驻点处看黑塞矩阵定极大、极小、鞍点；最值还要比较边界上的值。
status: reviewed
---

## 这一节要回答的问题

一片圆形草坪，半径取作$1$，$(x,y)$处的高度是${x^2+2y^2-x}$。雨后水往最低处积，最低处在哪里？最高处又在哪里？

照一元的经验，令两个:term[一阶偏导数]{id="math.vector-calculus.partial-derivative"}（first-order partial derivative）都等于零。整片草坪上只解出一个点，而它是最低处。最高处藏在哪里，为什么这个办法找不到它？

还有一件事：解出一个:term[驻点]{id="math.vector-calculus.stationary-point"}（stationary point）以后，怎样分清它是坑底、山顶还是马鞍？照:term[多元泰勒公式]{id="math.vector-calculus.taylor-formula"}（Taylor's formula），要看那里的:term[黑塞矩阵]{id="math.vector-calculus.hessian-matrix"}（Hessian matrix）。二元时，能不能只算两个数就分清？

## 讲解

### 极值

::anchor{id="def-local-extremum"}
设$f$在点$\vb a$附近有定义。如果$\vb a$附近的点都满足${f(\vb x)\le f(\vb a)}$，就说$f$在$\vb a$取局部极大值（local maximum），$\vb a$叫作局部极大点。都满足${f(\vb x)\ge f(\vb a)}$时，叫作局部极小值（local minimum）、局部极小点。两者统称局部极值（local extremum），简称极值，它们和$f$在整个区域上的最大值、最小值（统称最值，global extremum）不同。

读法：极大点是附近最高的地方，不一定是整个区域里最高的地方。

为什么这样定义：和一元时一样（见[极值与费马定理](lesson:math.calculus.local-extrema)），极值只和附近的点比，最值要和整个区域比。:term[可微]{id="math.vector-calculus.differentiable"}（differentiable）的函数在定义域内部的极值点一定是:term[驻点]{id="math.vector-calculus.stationary-point"}。反过来不对，驻点还可能是:term[鞍点]{id="math.vector-calculus.saddle-point"}（saddle point）。边界情况：常数函数在每一点既取极大值，也取极小值。

### 二阶导数判别法

::anchor{id="thm-second-derivative-test"}
**二阶导数判别法（second derivative test）**　设$f$在:term[驻点]{id="math.vector-calculus.stationary-point"}$\vb a$附近有:term[连续]{id="math.vector-calculus.continuous"}（continuous）的:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}（second-order partial derivative），记${D=f_{xx}f_{yy}-f_{xy}^2}$，各:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative）在$\vb a$处取值。(1) ${D>0}$且${f_{xx}>0}$时，$\vb a$是严格局部极小点（strict local minimum）；(2) ${D>0}$且${f_{xx}<0}$时，$\vb a$是严格局部极大点；(3) ${D<0}$时，$\vb a$是:term[鞍点]{id="math.vector-calculus.saddle-point"}；(4) ${D=0}$时判断不了。

读法：先看$D$。$D$为正，脚下是坑底或山顶，$f_{xx}$为正是坑底，为负是山顶。$D$为负，脚下是马鞍。

:::proof
**证明思路**：(1) 就是[多元泰勒公式与黑塞矩阵](lesson:math.vector-calculus.taylor-multivariable#thm-hessian-min)里「:term[黑塞矩阵]{id="math.vector-calculus.hessian-matrix"}与极小」的定理，它的条件由那一节第 5 题保证。(2) 改看$-f$：它的$D$和原来一样，$f_{xx}$变了号，就化成 (1)。

(3) 记${Q(h,k)=f_{xx}h^2+2f_{xy}hk+f_{yy}k^2}$。${D<0}$时，$Q$在某个方向上为正，在另一个方向上为负（怎样找到这两个方向，见第 5 题）。沿方向$\vb h$走，令${g(t)=f(\vb a+t\vb h)}$。它是一元函数，${g'(0)=0}$，${g''(0)=Q(\vb h)}$。

由一元的泰勒公式（见[泰勒公式](lesson:math.calculus.taylor-polynomial)），${Q(\vb h)>0}$时，$|t|$很小、又不为零就有${g(t)>g(0)}$。${Q(\vb h)<0}$时反过来，${g(t)<g(0)}$。所以$\vb a$附近既有更大的值，也有更小的值，$\vb a$是鞍点。

(4) 两个$D$都是$0$、类型却不同的例子，见「常见误区」。
:::

为什么只看$f_{xx}$：${D>0}$时，${f_{xx}f_{yy}>f_{xy}^2\ge0}$。所以$f_{xx}$和$f_{yy}$同号，看哪一个都行。

$D$正是黑塞矩阵的行列式。它不为零时，它的符号加上$f_{xx}$的符号，就决定了二次项$Q$在原点以外是恒正、恒负，还是有正有负。边界情况：${D=0}$时二次项退化，要看更高阶的项。

### 有界闭区域上的最值

::anchor{id="thm-global-extremum"}
**求最值的办法**　设$f$在有界闭区域（bounded closed region）上:term[连续]{id="math.vector-calculus.continuous"}，在区域内部:term[可微]{id="math.vector-calculus.differentiable"}。由:term[最值定理]{id="math.vector-calculus.extreme-value-theorem"}（extreme value theorem），$f$取得到最大值和最小值。它们只可能在两类点取到：区域内部的:term[驻点]{id="math.vector-calculus.stationary-point"}，或区域的边界。所以求出内部各个驻点处的值，再求出边界上的最大值、最小值，放在一起比较，最大的就是最大值，最小的就是最小值。

读法：最高处如果在里面，它也是附近最高的，那里的:term[切平面]{id="math.vector-calculus.tangent-plane"}（tangent plane）一定水平。如果在边上，那里就不必水平，所以边界要单独找。

为什么要有界、闭：少了哪一个，最值都可能不存在。

- 开圆盘（open disk）${x^2+y^2<1}$有界，但不闭。$x^2+y^2$在上面越靠近边界越大，却取不到$1$，没有最大值。
- 整个平面是闭的，但无界。$\frac1{1+x^2+y^2}$越往远处越小，却取不到$0$，没有最小值。

边界上的最值，通常把边界写成:term[参数方程]{id="math.calculus.parametric-equations"}（parametric equation），变成一元函数的最值（例 2）。

## 几何图像

![方框里是 −1.8 ≤ x, y ≤ 1.8 的范围，坐标轴画成方框的边和刻度。函数 f(x, y) = x⁴ + y⁴ − 4xy 的等值线，取值 −1.8、−1.2、−0.4（绿色）、0（棕色）、1、3、6（蓝色）。(1, 1) 和 (−1, −1) 两点附近各有一组一圈套一圈的绿色闭曲线，中心各画一个绿点，用虚线引到框外，标着「极小 f = −2」。原点画一个棕色的点，标着「鞍点」，f = 0 的等值线在原点交叉成十字形。下方两行字：绿色闭曲线围着两个极小点；棕色是 f = 0 的等值线，在原点交叉成十字形；蓝色等值线 f = 1、3、6 把两组闭曲线一起包在里面。](critical.svg)

图里是例 1 的函数。两个极小点周围的:term[等值线]{id="math.vector-calculus.level-curve"}（level curve）是一圈套一圈的:term[闭曲线]{id="math.vector-calculus.closed-curve"}（closed curve），越往里值越小。原点是:term[鞍点]{id="math.vector-calculus.saddle-point"}，经过它的那条等值线把附近分成四块。左下、右上两块里的值比$f(0,0)$小，左上、右下两块里的值比它大。

## 例题

### 例 1　找出驻点并分类

${f(x,y)=x^4+y^4-4xy}$。求它的:term[驻点]{id="math.vector-calculus.stationary-point"}，并判断每个驻点是什么点。

**为什么想到这么做**：先解${f_x=f_y=0}$，求出全部驻点。再在每个驻点算$D$，按二阶导数判别法分类。

**推导**：${f_x=4x^3-4y}$，${f_y=4y^3-4x}$。由${f_x=0}$得${y=x^3}$。代入${f_y=0}$，得${x^9=x}$。它的实数解是$0$和$\pm1$。

所以驻点是$(0,0)$、$(1,1)$、$(-1,-1)$。:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}是${f_{xx}=12x^2}$，${f_{yy}=12y^2}$，${f_{xy}=-4}$。

- 在原点，${D=0-16=-16<0}$，是:term[鞍点]{id="math.vector-calculus.saddle-point"}。
- 在另外两个驻点，${D=144-16=128>0}$，${f_{xx}=12>0}$，都是严格局部极小点，函数值都是$-2$。

把它看成地形，就是两个一样深的坑，中间隔着一个山口。

### 例 2　圆盘上的最大值和最小值

求${f(x,y)=x^2+2y^2-x}$在闭圆盘（closed disk）${x^2+y^2\le1}$上的最大值和最小值。这就是开头那片草坪的高度。

**为什么想到这么做**：闭圆盘有界、闭，$f$:term[连续]{id="math.vector-calculus.continuous"}，最值一定取得到。按求最值的办法，分内部的:term[驻点]{id="math.vector-calculus.stationary-point"}和边界两部分。边界是单位圆，写成${x=\cos t}$、${y=\sin t}$。

**推导**：先看内部。由${f_x=2x-1=0}$和${f_y=4y=0}$，驻点只有$\bigl(\frac12,0\bigr)$。那里${f=-\frac14}$。

再看边界。代入参数方程，

$$
f=\cos^2t+2\sin^2t-\cos t=2-\cos^2t-\cos t .
$$

令${c=\cos t}$，它取遍$[-1,1]$，函数变成${g(c)=2-c^2-c}$。配方得${g(c)=\frac94-\bigl(c+\frac12\bigr)^2}$。它在${c=-\frac12}$取最大值$\frac94$。离这一点最远的是${c=1}$，那里取最小值$0$。

最后比较$-\frac14$、$\frac94$、$0$：

- 最大值是$\frac94$，在$\bigl(-\frac12,\pm\frac{\sqrt3}2\bigr)$取到。
- 最小值是$-\frac14$，在$\bigl(\frac12,0\bigr)$取到。

草坪的最高处有两个，都在边上。那里${f_x=2x-1=-2}$，不是零，令:term[偏导数]{id="math.vector-calculus.partial-derivative"}等于零当然找不到它们。从那里再往外走，高度本来还会增加，只是草坪到此为止。

## 常见误区

- 「${D=0}$，:term[驻点]{id="math.vector-calculus.stationary-point"}就不是极值点。」${D=0}$时判断不了。$x^4+y^2$在原点是极小点，$x^3+y^2$在原点是:term[鞍点]{id="math.vector-calculus.saddle-point"}，两者的$D$都是零。
- 「最值一定在驻点取到。」例 2 的最大值在边界上取到，那里不是驻点。
- 「:term[连续函数]{id="math.vector-calculus.continuous"}一定有最大值和最小值。」:term[最值定理]{id="math.vector-calculus.extreme-value-theorem"}要求区域有界、闭。开圆盘、整个平面上都可能取不到。
- 「求最值，也要先用$D$给每个驻点分类。」不用。最值定理已经保证取得到，把候选的值算出来比大小就行，例 2 就没有算$D$。
