---
id: math.vector-calculus.conservative-fields
title: |
  保守场与路径无关
goal: |
  会判断向量场是否保守、求出势函数，并用曲线积分的基本定理计算积分。
prerequisites: [math.vector-calculus.line-integrals, math.vector-calculus.curl-divergence]
minutes: 36
summary: |
  梯度场的曲线积分只看两端；单连通区域上旋度为零就是梯度场。
status: reviewed
---

## 这一节要回答的问题

重力把物体从高处搬到低处，做的功只看高度差，不看走哪条路。转动的场$(-y,x)$却看路：同样的起点和终点，走上半圆和走下半圆，做的功一正一负。看上去，毛病出在这个:term[向量场]{id="math.vector-calculus.vector-field"}（vector field）处处打转。一个场只要哪里都不打转，好像就不会看路了。

可是场$\frac{(-y,x)}{x^2+y^2}$在原点以外，每一点的:term[旋度]{id="math.vector-calculus.curl"}（curl）都是零。绕原点走一圈，它做的功却是$2\pi$。每一小块都不转，合起来怎么转了一圈？到底怎样的场才不看路？

## 讲解

### 曲线积分的基本定理

重力$(0,0,-mg)$是函数$-mgz$的:term[梯度]{id="math.vector-calculus.gradient"}（gradient）。它做的功，正好是$-mgz$在终点和起点的差。别的函数的梯度，也是这样。

::anchor{id="thm-fundamental"}
**:term[曲线积分基本定理]{id="math.vector-calculus.fundamental-theorem-line-integrals"}（fundamental theorem for line integrals）**　设$f$在区域$D$上有:term[连续]{id="math.vector-calculus.continuous"}（continuous）的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），$C$是$D$里从$A$到$B$的:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}（piecewise smooth）曲线，则${\int_C\nabla f\cdot\dd\vb r=f(B)-f(A)}$。

:::proof
**证明**：先设$C$是一段:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}（smooth curve）$\vb r(t)$，${a\le t\le b}$。由:term[链式法则]{id="math.vector-calculus.chain-rule"}（chain rule），${\dv{}tf\bigl(\vb r(t)\bigr)=\nabla f\cdot\vb r'(t)}$。再用一元的牛顿-莱布尼茨公式（Newton–Leibniz formula），

$$
\int_C\nabla f\cdot\dd\vb r=\int_a^b\dv{}tf\bigl(\vb r(t)\bigr)\,\dd t=f(B)-f(A) .
$$

$C$分段光滑时，逐段相加，中间各个接点的值一加一减，正好抵消。
:::

读法：把$f$想成海拔。沿哪条山路走都一样，一路上的升降加起来，就是终点和起点的海拔差。这是把牛顿-莱布尼茨公式搬到了曲线上：导数的积分只看两端。

所以:term[梯度场]{id="math.vector-calculus.gradient-field"}（gradient field）的:term[曲线积分]{id="math.vector-calculus.line-integral"}（line integral）只由起点和终点决定。沿:term[闭曲线]{id="math.vector-calculus.closed-curve"}（closed curve）走一圈，起点就是终点，积分是零。

### 保守场

::anchor{id="def-conservative"}
$\vb F$在区域$D$上:term[连续]{id="math.vector-calculus.continuous"}。如果在$D$里任意两点之间，沿$D$里:term[分段光滑]{id="math.vector-calculus.piecewise-smooth"}的曲线，$\int_C\vb F\cdot\dd\vb r$只由起点和终点决定，和走哪条曲线无关（路径无关，path independence），就说$\vb F$是$D$上的:term[保守场]{id="math.vector-calculus.conservative-field"}（conservative field）。等价地，沿$D$里每一条分段光滑的:term[闭曲线]{id="math.vector-calculus.closed-curve"}，:term[环量]{id="math.vector-calculus.circulation"}（circulation）都是零（第 5 题）。

读法：两端定了，积分就定了，中间怎么走都行。

边界情况：保守不保守，要连同区域一起说。同一个式子，在大的区域上可能不是保守场，只看其中一块却是（例 2）。

::anchor{id="thm-potential"}
设$D$是区域（任意两点能用$D$里的曲线连起来的:term[开集]{id="math.topology.open-set"}（open set）），$\vb F$在$D$上连续。$\vb F$是保守场，当且仅当有函数$f$使${\vb F=\nabla f}$，即$\vb F$是:term[梯度场]{id="math.vector-calculus.gradient-field"}。这样的$f$叫作$\vb F$的:term[势函数]{id="math.vector-calculus.potential-function"}（potential function），在$D$上它最多差一个常数。

:::proof
**证明思路**：设有势函数$f$。它的:term[偏导数]{id="math.vector-calculus.partial-derivative"}就是$\vb F$的分量，是连续的。由基本定理，积分只看两端，所以$\vb F$是保守场。

反过来，设$\vb F$是保守场。在$D$里取定一点$A$，令

$$
f(\vb x)=\int_A^{\vb x}\vb F\cdot\dd\vb r .
$$

走$D$里哪条曲线都行，路径无关保证它有意义。

从$\vb x$沿$x$方向再走一小段$h$。$D$是开集，$|h|$很小时，这一小段还在$D$里。记$P$是$\vb F$的第一个分量，则

$$
\frac{f\bigl(\vb x+(h,0,0)\bigr)-f(\vb x)}h=\frac1h\int_0^hP\bigl(\vb x+(s,0,0)\bigr)\,\dd s .
$$

$P$是连续的。令${h\to0}$，右边趋于$P(\vb x)$，所以${f_x=P}$。另两个分量同理。

最后，两个势函数之差，:term[梯度]{id="math.vector-calculus.gradient"}处处为零。由基本定理，这个差在任意两点的值相等，所以是常数。
:::

读法：不看路的场，背后一定有一个起「高度」作用的函数。找到了它，积分就成了求两端的差。

为什么叫「保守」：在保守的力场（force field）里，可以定义势能（potential energy）${U=-f}$。物体只受这个力时，沿闭曲线走一圈回到原处，力做的总功是零，动能和出发时一样多。一路上动能加势能也始终不变，这就是机械能守恒。

物理书习惯写${\vb F=-\nabla U}$，数学书习惯写${\vb F=\nabla f}$，只差一个符号。

### 怎样判断：旋度和单连通

曲线有无穷多条，不能一条条去试。:term[势函数]{id="math.vector-calculus.potential-function"}的:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}（second-order partial derivative）给出一个只看每一点的办法。

::anchor{id="thm-curl-test"}
**必要条件**　设$\vb F$在区域$D$上有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}。如果$\vb F$是$D$上的:term[保守场]{id="math.vector-calculus.conservative-field"}，那么它的:term[旋度]{id="math.vector-calculus.curl"}处处为零：${\curl\vb F=\vb 0}$，平面上就是${Q_x=P_y}$。

:::proof
**证明**：由上面势函数的定理，${\vb F=\nabla f}$。$\vb F$的偏导数就是$f$的二阶偏导数，它们都连续。旋度的第一个分量是$f_{zy}-f_{yz}$，由:term[施瓦茨定理]{id="math.vector-calculus.schwarz-theorem"}（Schwarz's theorem）为零。另两个分量同理。
:::

读法：偏导数连续的场，只要有一点旋度不为零，就不是保守场。$(-y,x)$的平面旋度处处是$2$，所以它看路。

偏导数连续这个条件不能省。[偏导数](lesson:math.vector-calculus.partial-derivatives)第 6 题的函数，$f_{xy}$和$f_{yx}$在原点不相等。它的:term[梯度场]{id="math.vector-calculus.gradient-field"}连续，由基本定理是保守场，可在原点的平面旋度不是零。

::anchor{id="def-simply-connected"}
区域$D$里的每一条:term[闭曲线]{id="math.vector-calculus.closed-curve"}，都能在$D$里连续地缩成一点时，说$D$是:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}（simply connected region）。平面上，没有洞的区域（圆盘、矩形、半平面）是单连通的。去掉一点的平面、圆环都不是，绕洞一圈的闭曲线缩不成一点。空间里去掉一条直线，剩下的区域也不是。

读法：把闭曲线想成一根橡皮筋。单连通就是不管怎样套，它都能在区域里收紧成一点，不会被洞卡住。空间里只去掉一点，算不算单连通？留给第 7 题。

::anchor{id="thm-simply-connected"}
**单连通区域上的判别法**　$D$是单连通区域，$\vb F$在$D$上有连续的偏导数。$\vb F$是保守场，当且仅当${\curl\vb F=\vb 0}$。平面上就是${Q_x=P_y}$。

:::proof
**证明思路**：必要性就是上面的必要条件。

充分性要说明：旋度处处为零时，沿每一条闭曲线的:term[环量]{id="math.vector-calculus.circulation"}都是零。平面的情形在[格林公式](lesson:math.vector-calculus.greens-theorem)里证明。空间的情形要用:term[斯托克斯公式]{id="math.vector-calculus.stokes-theorem"}（Stokes' theorem），证明见[斯托克斯公式](lesson:math.vector-calculus.stokes-theorem#thm-simply-connected-space)。
:::

读法：区域单连通时，不用试任何一条曲线，求几个偏导数、看一看旋度就行。

为什么要单连通：开头那个场在原点没有定义，它的区域是去掉原点的平面，有一个洞。旋度为零说的是区域里每一小块不转，管不到洞里。绕洞的那一圈缩不成区域里的小圈，各处的「不转」就拼不成整体的「不转」。

边界情况：区域不是单连通的，只凭旋度处处为零就断定不了，但场仍可能是保守的。例如平面上的$\frac{(x,y)}{x^2+y^2}$，也只在原点没有定义，可它是$\ln\sqrt{x^2+y^2}$的:term[梯度]{id="math.vector-calculus.gradient"}。这时要直接找势函数，或者找一条环量不为零的闭曲线。

## 几何图像

![两幅图并排。左图是函数 f = xy 的梯度场 (y, x) 的灰色箭头，从点 A 到点 B 画了两条路：一条直线、一条弯曲的线，下面写着「两条路做的功一样：f(B) − f(A)」。右图是场 (−y, x)/(x² + y²) 的灰色箭头，绕着原点转，原点画成一个空心的小圈表示挖掉的点；一条以原点为圆心的蓝色闭曲线标着「绕洞一圈：环量 2π」，旁边还有一个不绕原点的绿色小圈，标着「不绕洞的一圈：见第 8 题」。](paths.svg)

左图是:term[梯度场]{id="math.vector-calculus.gradient-field"}，走哪条路都一样。

右图就是开头的那个场。原点以外处处无旋，可原点是个洞。蓝色的一圈绕着洞，:term[环量]{id="math.vector-calculus.circulation"}不是零，所以它不是:term[保守场]{id="math.vector-calculus.conservative-field"}。

## 例题

### 例 1　求势函数

设

$$
\vb F=(2xy+z,\ x^2+3y^2,\ x) .
$$

判断它在整个空间上是不是:term[保守场]{id="math.vector-calculus.conservative-field"}，并求出:term[势函数]{id="math.vector-calculus.potential-function"}。再求它沿任意一条从$(0,0,0)$到$(1,2,3)$的曲线的积分。

**为什么想到这么做**：整个空间是:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}，只要验算:term[旋度]{id="math.vector-calculus.curl"}为零。求势函数时，先把$P$对$x$积分。这时的「积分常数」可以是$y$、$z$的函数，再用另两个分量一步步定下来。

**推导**：${\curl\vb F=(0-0,\ 1-1,\ 2x-2x)=\vb 0}$，所以它是保守场。势函数分三步求：

- 由${f_x=2xy+z}$，得${f=x^2y+xz+g(y,z)}$。
- 由${f_y=x^2+g_y=x^2+3y^2}$，得${g=y^3+h(z)}$。
- 由${f_z=x+h'(z)=x}$，得$h$是常数，取$0$。

所以${f=x^2y+xz+y^3}$。由:term[曲线积分基本定理]{id="math.vector-calculus.fundamental-theorem-line-integrals"}，积分是

$$
f(1,2,3)-f(0,0,0)=2+3+8=13 .
$$

题目没有给出曲线，也不需要给。不管它怎样弯，答案都是$13$。

### 例 2　有洞的区域

开头的场${\vb G=\frac{(-y,x)}{x^2+y^2}}$，定义在去掉原点的平面上。说明它的:term[平面旋度]{id="math.vector-calculus.curl"}（scalar curl）处处为零，却不是这个区域上的:term[保守场]{id="math.vector-calculus.conservative-field"}。再说明在右半平面${x>0}$上，它是保守场。

**为什么想到这么做**：要说明不是保守场，找一条:term[环量]{id="math.vector-calculus.circulation"}不为零的:term[闭曲线]{id="math.vector-calculus.closed-curve"}就够了。绕原点的单位圆最方便。右半平面是:term[单连通区域]{id="math.vector-calculus.simply-connected-region"}，判别法直接适用，也可以把:term[势函数]{id="math.vector-calculus.potential-function"}找出来。

**推导**：在原点以外，

$$
Q_x-P_y=\frac{y^2-x^2}{(x^2+y^2)^2}-\frac{y^2-x^2}{(x^2+y^2)^2}=0 .
$$

沿逆时针的单位圆${\vb r=(\cos t,\sin t)}$，

$$
\vb G\cdot\vb r'=(-\sin t,\cos t)\cdot(-\sin t,\cos t)=1 ,
$$

环量是$2\pi$，不是零。所以$\vb G$在去掉原点的平面上不是保守场。

在${x>0}$上没有洞，旋度为零就够了，$\vb G$是保守场。势函数可以取${f=\arctan\frac yx}$，它的两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}是

$$
f_x=\frac{-y}{x^2+y^2},\qquad f_y=\frac x{x^2+y^2} .
$$

这个$f$就是极角（polar angle）。在右半平面里走，绕不了原点一圈，极角在每一点只有一个值。绕原点走一圈，极角却增加$2\pi$，回到同一点时对不上了。所以在整个去掉原点的平面上，找不到这样的势函数。

## 常见误区

- 「:term[旋度]{id="math.vector-calculus.curl"}处处为零，就是:term[保守场]{id="math.vector-calculus.conservative-field"}。」区域单连通时，可以这样断定。区域不是单连通的，就不一定，例 2 的场就不保守。
- 「:term[势函数]{id="math.vector-calculus.potential-function"}是唯一的。」加上任意一个常数，:term[梯度]{id="math.vector-calculus.gradient"}不变，仍是势函数。
- 「沿某一条:term[闭曲线]{id="math.vector-calculus.closed-curve"}的:term[环量]{id="math.vector-calculus.circulation"}为零，场就是保守的。」要每一条闭曲线都为零。场$(0,x^2)$沿以原点为圆心的圆，左右两半正好抵消，环量是零。可它的平面旋度是$2x$，不处处为零，所以不保守。
- 「物理的${\vb F=-\nabla U}$和这里的${\vb F=\nabla f}$矛盾。」只是符号的约定不同，${U=-f}$。
