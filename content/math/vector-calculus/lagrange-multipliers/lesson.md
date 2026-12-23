---
id: math.vector-calculus.lagrange-multipliers
title: |
  拉格朗日乘数法
goal: |
  会用拉格朗日乘数法求带约束条件的极值，并从「两个梯度平行」理解它为什么成立。
prerequisites: [math.vector-calculus.extrema, math.vector-calculus.gradient, math.vector-calculus.inverse-implicit]
minutes: 28
summary: |
  约束的梯度不为零时，条件极值点处两个梯度平行：$\nabla f=\lambda\nabla g$。
status: reviewed
---

## 这一节要回答的问题

一张 6 分米宽的长铁皮，两边竖着折起来，做成横截面是矩形的雨水槽。两边各折起多高，横截面的面积最大？是折成正方形吗？

设槽底宽$x$、两侧高$y$。那么${x+2y=6}$，要让$xy$最大。这里可以从约束条件（constraint）里解出${x=6-2y}$，代进去就是一元函数的最值。

可有的约束很难解出一个变量，例如${x^3+y^3=3xy}$。不解约束，能不能直接列出最好的那一点要满足的方程？

## 讲解

### 条件极值

先看水槽。不管约束，把$x$、$y$都加大，$xy$要多大有多大。可铁皮只有 6 分米宽，$(x,y)$只能在直线${x+2y=6}$上取。要找的是这条线上最好的点，不是整个平面上最好的点。

::anchor{id="def-constrained-extremum"}
设点$P$在曲线$g(x,y)=c$上。如果曲线上$P$附近的点$Q$都满足$f(Q)\le f(P)$，就说$f$在约束$g=c$下于$P$取条件极大值；都满足$f(Q)\ge f(P)$时取条件极小值，两者统称条件极值（constrained extremum）。$f$叫作目标函数（objective function），$g=c$叫作约束条件（constraint）。

读法：只和约束曲线上、附近的点比，曲线外的点不管。有三个变量，或者有几个约束时，也这样定义：只和附近满足全部约束的点比。

为什么这样定义：$xy$在整个平面上没有极大值，限制在直线${x+2y=6}$上却有（例 1）。

边界情况：$P$可以不是$f$的:term[驻点]{id="math.vector-calculus.stationary-point"}（stationary point）。水槽最好的那一点处，沿直线往两边走，$f$都变小。离开直线、往右上方走，$f$还能变大，只是铁皮不够宽。

### 拉格朗日乘数法

::anchor{id="thm-lagrange"}
**:term[拉格朗日乘数法]{id="math.vector-calculus.lagrange-multipliers"}（method of Lagrange multipliers）**　设$f$、$g$在$P$附近有:term[连续]{id="math.vector-calculus.continuous"}（continuous）的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），$f$在约束$g=c$下于$P$取条件极值，并且$\nabla g(P)\ne\vb0$。则有一个数$\lambda$，使$\nabla f(P)=\lambda\nabla g(P)$，$\lambda$叫作拉格朗日乘子（Lagrange multiplier）。所以这样的$P$一定在方程组$f_x=\lambda g_x$、$f_y=\lambda g_y$、$g=c$的解里：三个方程，三个未知数$x$、$y$、$\lambda$。

读法：在条件极值点，$f$的:term[梯度]{id="math.vector-calculus.gradient"}（gradient）是约束的梯度的某个倍数，两个梯度平行。把这句话写成方程，不用解出约束，就能找出候选点。

:::proof
**证明思路**：${\nabla g(P)\ne\vb0}$，所以$P$附近的约束曲线是一条:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}（smooth curve）。这由:term[隐函数定理]{id="math.vector-calculus.implicit-function-theorem"}（implicit function theorem）得到，见[反函数定理与隐函数定理](lesson:math.vector-calculus.inverse-implicit)第 5 题。把它写成$\vb r(t)$，${\vb r(0)=P}$，速度${\vb r'(0)\ne\vb0}$。

沿这条曲线走，$f\bigl(\vb r(t)\bigr)$在${t=0}$取极值，导数为零。由:term[链式法则]{id="math.vector-calculus.chain-rule"}（chain rule），${\nabla f(P)\cdot\vb r'(0)=0}$。另一方面，$g\bigl(\vb r(t)\bigr)$一直等于$c$，导数也是零，所以${\nabla g(P)\cdot\vb r'(0)=0}$。

平面上，和同一个非零向量垂直的两个向量互相平行。$\nabla g(P)$不是零向量，所以$\nabla f(P)$是它的某个倍数。
:::

有三个变量、一个约束${g(x,y,z)=c}$时，条件和结论都一样。这时有四个方程、四个未知数（例 2）。

道理也差不多。约束是一张曲面，它在$P$处的:term[切平面]{id="math.vector-calculus.tangent-plane"}（tangent plane）垂直于$\nabla g(P)$。在曲面上，朝切平面里的哪个方向走，$f$的变化率都是零。所以$\nabla f(P)$也垂直于切平面，两个梯度平行。

为什么是「两个梯度平行」：梯度不为零时，它和:term[等值线]{id="math.vector-calculus.level-curve"}（level curve）垂直。沿约束曲线走，只要$f$的变化率不为零，约束曲线就穿过$f$的等值线，不和它相切。往其中一头走，$f$还能变大。

到了条件极值点，变化率是零。那里${\nabla f\ne\vb0}$时，约束曲线就和$f$的等值线相切，两条曲线有同一条法线。

边界情况：

- ${\lambda=0}$时，${\nabla f(P)=\vb0}$。这个$P$本来就是$f$的:term[驻点]{id="math.vector-calculus.stationary-point"}，不加约束也找得到它。
- ${\nabla g(P)=\vb0}$的点，定理什么也没有说（第 7 题）。
- 约束只取曲线的一段时，端点处的值要另外比较（例 1）。

### 几个约束

::anchor{id="thm-lagrange-several"}
**几个约束**　:term[三元函数]{id="math.vector-calculus.multivariable-function"}（function of three variables）$f(x,y,z)$在两个约束$g_1=c_1$、${g_2=c_2}$下于$P$取条件极值，$f$、$g_1$、$g_2$在$P$附近有:term[连续]{id="math.vector-calculus.continuous"}的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，并且$\nabla g_1(P)$、$\nabla g_2(P)$不平行（都不为零）。则有两个数$\lambda_1$、$\lambda_2$，使$\nabla f(P)=\lambda_1\nabla g_1(P)+\lambda_2\nabla g_2(P)$。一般地，$n$个变量、$m$个约束时，只要这一点上没有哪个约束的:term[梯度]{id="math.vector-calculus.gradient"}是其余几个梯度的线性组合（linear combination），每个约束就配一个乘子：$\nabla f=\sum_k\lambda_k\nabla g_k$。

读法：每个约束出一个梯度，目标函数的梯度由它们拼出来。只有一个约束时，要求的就是它的梯度不为零。

:::proof
**证明思路**：两张曲面${g_1=c_1}$、${g_2=c_2}$在$P$附近交成一条:term[光滑曲线]{id="math.vector-calculus.smooth-curve"}。这要用到方程组形式的:term[隐函数定理]{id="math.vector-calculus.implicit-function-theorem"}，这里不证。这条曲线在两张曲面上，所以它在$P$处的速度$\vb r'(0)$和两个约束的梯度都垂直。

和一个约束时一样，沿曲线走，$f$的导数为零，${\nabla f\cdot\vb r'(0)=0}$。

所以三个梯度都在同一个平面里，就是过原点、和$\vb r'(0)$垂直的那个平面。$\nabla g_1$、$\nabla g_2$不平行，这个平面里的向量都能写成它们的线性组合，$\nabla f$也不例外。
:::

为什么要这样推广：力学里，质点可以同时受几个:term[约束]{id="physics.analytical-mechanics.constraint"}。每个约束配一个乘子，乘子给出相应的:term[约束力]{id="physics.analytical-mechanics.constraint-force"}（constraint force），见[拉格朗日乘子与约束力](lesson:physics.analytical-mechanics.constraint-forces)。约束本身是一个积分时，变分法里也配一个乘子，见[等周问题](lesson:math.calculus-of-variations.isoperimetric-problems)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 6.5], y: [0, 3.6] }
functions:
  - expr: "3 - x/2"
    label: |
      约束$x+2y=6$
  - expr: "c / x"
    label: |
      等值线$xy=c$
points:
  - { x: "3", y: "1.5" }
sliders:
  - name: c
    min: 1
    max: 7
    step: 0.25
    default: 2.5
    label: |
      等值线$xy=c$里的$c$
:::

动画是例 1。直线是约束${x+2y=6}$，曲线是${f=xy}$的一条:term[等值线]{id="math.vector-calculus.level-curve"}${xy=c}$。拖动$c$看看：

- $c$较小时，等值线和直线交于两点。从交点沿直线往中间走，$f$还能加大。
- $c$加大，两个交点靠拢。${c=4.5}$时，等值线和直线相切于$(3,1.5)$。
- $c$再大，两者不再相交，约束上取不到这么大的值。

所以条件极大值是$4.5$，在相切的地方取到。

![第一象限里，直线 x + 2y = 6 画成棕色，f = xy 的三条等值线 xy = 2.5、4.5、7 画成蓝色，其中 xy = 4.5 和直线相切于点 P(3, 1.5)。P 处画了两支箭头：绿色的 ∇f = (1.5, 3) 和棕色的 ∇g = (1, 2)，两支箭头方向相同，∇f 是 ∇g 的 1.5 倍。下方两行字：相切处 f 的等值线和约束曲线有同一条法线；∇f = λ∇g，这里 λ = 1.5。](gradients.svg)

图里两支箭头都垂直于这条直线，它也是等值线在$P$处的切线。两支箭头方向一致，绿的长度是棕的$1.5$倍。这个$1.5$就是乘子$\lambda$。

## 例题

### 例 1　直线上的最大乘积

约束是${x+2y=6}$，两个变量都不小于$0$。求${f=xy}$的最大值。这就是开头的雨水槽，长度以分米计。

**为什么想到这么做**：用:term[拉格朗日乘数法]{id="math.vector-calculus.lagrange-multipliers"}列方程。${\nabla f=(y,x)}$，${\nabla g=(1,2)}$，$\nabla g$处处不为零。约束是一条线段，有界、闭，最大值一定取得到。端点处${f=0}$，线段中间${f>0}$，所以最大值在中间取到。

**推导**：${\nabla f=\lambda\nabla g}$就是${y=\lambda}$、${x=2\lambda}$。代入约束得${4\lambda=6}$，${\lambda=\frac32}$。所以候选点只有$(3,1.5)$一个，最大值是${3\times1.5=4.5}$。

验算：代入${x=6-2y}$，得${f=(6-2y)y=4.5-2(y-1.5)^2}$。它在${y=1.5}$处取最大值$4.5$。

所以两边各折起 1.5 分米，横截面积是 4.5 平方分米。折成正方形，边长是 2 分米，面积只有 4 平方分米。底边只要一条，侧边却要两条，把侧边折得矮一些更合算。

### 例 2　平面上离原点最近的点

求平面$x+2y+3z=14$上离原点最近的点和最近距离。

**为什么想到这么做**：距离最小，也就是距离的平方${f=x^2+y^2+z^2}$最小。约束是${g=x+2y+3z=14}$，${\nabla g=(1,2,3)}$处处不为零。离原点很远的点不必考虑，只看平面落在一个大球里的那一块就行。这一块有界、闭，所以最近的点一定有。

**推导**：${(2x,2y,2z)=\lambda(1,2,3)}$，所以${(x,y,z)=\frac\lambda2(1,2,3)}$。代入约束，

$$
\frac\lambda2(1+4+9)=7\lambda=14 ,\qquad\lambda=2 .
$$

候选点只有$(1,2,3)$一个，它就是最近的点。最近距离是${\sqrt{1+4+9}=\sqrt{14}\approx3.74}$。

从原点到最近点的连线，方向正是$(1,2,3)$，也就是平面的法向量（normal vector）的方向。想走最短的路到一面墙，也是正对着墙走。

## 常见误区

- 「:term[乘数法]{id="math.vector-calculus.lagrange-multipliers"}解出来的点都是极值点。」它们只是候选点，例如在曲线${y-x^3=0}$上看${f=y}$，原点满足方程组，${\lambda=1}$。可沿这条曲线${f=x^3}$，在原点两侧一边大、一边小。求最大值、最小值时，要先说明它取得到，再把候选点和端点的值放在一起比（例 1）。
- 「解出${\lambda=0}$，一定是算错了。」$\lambda$可以是零。${f=x^2+y^2}$在直线${x+y=0}$上的最小值点是原点。那里${\nabla f=\vb0}$，乘子就是零。
- 「$\lambda$只是辅助未知数，求出点就可以扔掉。」它有自己的意义。力学里它给出约束力，在例 1 里它是什么意思，见第 8 题。
- 「有两个约束，也只配一个乘子。」每个约束各配一个乘子：$\nabla f=\lambda_1\nabla g_1+\lambda_2\nabla g_2$。
