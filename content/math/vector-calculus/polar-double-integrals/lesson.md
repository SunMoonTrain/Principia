---
id: math.vector-calculus.polar-double-integrals
title: |
  极坐标下的二重积分
goal: |
  会把二重积分换到极坐标下计算，并用它求出$\int_{-\infty}^{\infty}e^{-x^2}\dd x=\sqrt{\pi}$。
prerequisites: [math.vector-calculus.double-integrals, math.calculus.polar-area, math.calculus.improper-integrals]
minutes: 21
summary: |
  换成极坐标时面积元是$r\,\dd r\dd\theta$，圆形区域由此变得好积。
status: reviewed
---

## 这一节要回答的问题

钟形曲线${y=e^{-x^2}}$和$x$轴之间的面积恰好是$\sqrt\pi$，约 1.772。式子里没有圆，$\pi$是从哪里来的？$e^{-x^2}$的原函数又写不成初等函数，这个数是怎样算出来的？

答案要到平面上去找，用极坐标（polar coordinates）在圆盘上积分。先要弄清一件小事。把半径 10 厘米的圆盘分成十圈，每圈都宽 1 厘米。最外一圈和最里一圈一样宽，面积也一样吗？

## 讲解

### 极坐标下的面积元

十圈里，最里一圈是半径 1 厘米的小圆，面积是$\pi$平方厘米。最外一圈的面积是${\pi(10^2-9^2)=19\pi}$平方厘米，是最里一圈的 19 倍。宽度一样，离圆心越远，一圈越长。

::anchor{id="def-polar-cell"}
在极坐标$x=r\cos\theta$、$y=r\sin\theta$下，$r_1\le r\le r_2$、$\theta_1\le\theta\le\theta_2$的区域（$0\le r_1<r_2$，$0<\theta_2-\theta_1\le2\pi$）是圆环的一段，叫作极坐标矩形（polar rectangle）。它的面积是两个扇形面积之差：$\frac12(r_2^2-r_1^2)(\theta_2-\theta_1)=\frac{r_1+r_2}2\,\Delta r\,\Delta\theta$，其中$\Delta r=r_2-r_1$，$\Delta\theta=\theta_2-\theta_1$。

读法：面积等于半径的平均值，乘上两个坐标各自的变化。扇形面积$\frac12r^2\theta$在[极坐标与极坐标下的面积](lesson:math.calculus.polar-area)里讲过。

为什么会这样：小块很小、又不挨着原点时，它近似一个长方形。沿半径方向的边长是$\Delta r$，沿圆周方向的边长约是$r\Delta\theta$，所以面积约是

$$
r\,\Delta r\,\Delta\theta .
$$

这就是说，极坐标下的:term[面积元]{id="math.vector-calculus.area-element"}（area element）$\dd A$要换成$r\,\dd r\dd\theta$。同样的$\Delta r$、$\Delta\theta$，离原点越远，小块越大。

边界情况：${r_1=0}$时，小块是一个尖角在原点的扇形，不像长方形。面积公式照样成立，得到$\frac12(\Delta r)^2\Delta\theta$。

### 换成极坐标

::anchor{id="thm-polar"}
**极坐标下的:term[二重积分]{id="math.vector-calculus.double-integral"}（double integral）**　设区域$D$在极坐标下是$\alpha\le\theta\le\beta$、$g_1(\theta)\le r\le g_2(\theta)$，其中$0\le\beta-\alpha\le2\pi$，$g_1$、$g_2$:term[连续]{id="math.vector-calculus.continuous"}（continuous），$0\le g_1\le g_2$；$f$在$D$上连续，则$\iint_Df\,\dd A=\int_\alpha^\beta\int_{g_1(\theta)}^{g_2(\theta)}f(r\cos\theta,r\sin\theta)\,r\,\dd r\dd\theta$。

读法：分三步。先把被积函数写成$r$、$\theta$的式子。再把$\dd A$换成$r\,\dd r\dd\theta$。最后从区域读出两个坐标的范围。

:::proof
**证明思路**：用一族同心圆和过原点的射线，把$D$分成小的极坐标矩形。在每一块里，$r$取中点$\bar r$，$\theta$任意取一个，作黎曼和（Riemann sum）

$$
\sum f(\bar r\cos\theta,\bar r\sin\theta)\,\bar r\,\Delta r\Delta\theta .
$$

$\bar r\,\Delta r\Delta\theta$正是这一块的面积。$f$连续，小块越分越细时，这个和趋于$\iint_Df\,\dd A$（这里不证）。

另一方面，把$r$、$\theta$当成两个普通的变量，它又是函数$f\cdot r$的黎曼和。所以它也趋于右边的:term[累次积分]{id="math.vector-calculus.iterated-integral"}（iterated integral）。
:::

什么时候该换：被积函数只和$r$有关、区域是圆心在原点的圆盘或圆环时，最省事。这时累次积分拆成两个一元积分的乘积，沿$\theta$积满一圈就是$2\pi$。

### 高斯积分

::anchor{id="def-improper-double"}
设$f\ge0$在整个平面上:term[连续]{id="math.vector-calculus.continuous"}。如果圆盘$D_R:x^2+y^2\le R^2$上的积分在$R\to\infty$时有有限的极限，就把这个极限叫作$f$在整个平面上的:term[反常二重积分]{id="math.vector-calculus.improper-double-integral"}（improper double integral），记作$\iint_{\R^2}f\,\dd A$。$f\ge0$时，换成正方形$S_R=[-R,R]^2$去逼近，极限也一样：$D_R\subset S_R\subset D_{\sqrt2R}$，$S_R$上的积分被两个圆盘上的积分夹住。

读法：和一元的反常积分（improper integral）一样，先在有界的区域上积，再取极限。这里让圆盘越来越大，盖住整个平面。

::anchor{id="thm-gaussian"}
**:term[高斯积分]{id="math.vector-calculus.gaussian-integral"}（Gaussian integral）**　$\int_{-\infty}^{\infty}e^{-x^2}\dd x=\sqrt\pi$。

:::proof
**证明**：先看它收敛。$|x|\ge1$时${e^{-x^2}\le e^{-|x|}}$，由比较判别法（comparison test），积分收敛。所以只要求${I(R)=\int_{-R}^Re^{-x^2}\dd x}$在${R\to\infty}$时的极限。

在正方形$S_R$上，${e^{-x^2-y^2}=e^{-x^2}e^{-y^2}}$，两个变量可以拆开，

$$
\iint_{S_R}e^{-x^2-y^2}\dd A=\int_{-R}^Re^{-x^2}\dd x\cdot\int_{-R}^Re^{-y^2}\dd y=I(R)^2 .
$$

在圆盘$D_R$上换成极坐标，

$$
\iint_{D_R}e^{-x^2-y^2}\dd A=\int_0^{2\pi}\int_0^Re^{-r^2}r\,\dd r\dd\theta=\pi\bigl(1-e^{-R^2}\bigr).
$$

被积函数为正，区域越大，积分越大。由${D_R\subset S_R\subset D_{\sqrt2R}}$，

$$
\pi\bigl(1-e^{-R^2}\bigr)\le I(R)^2\le\pi\bigl(1-e^{-2R^2}\bigr).
$$

令${R\to\infty}$，两边都趋于$\pi$，所以${I(R)^2\to\pi}$。又${I(R)>0}$，所以${I(R)\to\sqrt\pi}$。
:::

开头的$\pi$就是这样来的。平方以后得到$e^{-(x^2+y^2)}$，它只和到原点的距离有关，是绕原点转一圈都不变的圆对称函数。沿$\theta$积满一圈得$2\pi$，圆就藏在这里。

为什么要绕到二维：先求原函数、再代上下限的路走不通。换到极坐标，多出的因子$r$恰好补上了缺的那一块，${-\frac12e^{-r^2}}$就是$e^{-r^2}r$的原函数。

$e^{-x^2}$是偶函数（even function），所以一半的面积是${\int_0^\infty e^{-x^2}\dd x=\frac{\sqrt\pi}2}$。

## 几何图像

![两幅图。左图是第一象限里的极坐标网格：半径 1 到 4 的四段圆弧和每隔 15° 的射线；3 ≤ r ≤ 4、30° ≤ θ ≤ 45° 的一块涂成蓝色，沿半径方向的边标着 Δr，沿圆周方向的边标着 rΔθ；同样张角、1 ≤ r ≤ 2 的一块涂成浅蓝色，小得多。右图是三个嵌套的区域：标着 D_R 的半径为 R 的圆盘、标着 S_R 的边长 2R 的正方形、标着 D_√2R 的半径为 √2R 的圆盘；小圆盘在正方形里，正方形在大圆盘里，正方形的四个角正好碰到大圆；一条半径标着 R，从中心到正方形一角的虚线标着 √2R。下方两行字：左：同样的 Δr、Δθ，外圈的小块大，沿圆周方向的边长是 rΔθ，面积约 rΔrΔθ；右：正方形被两个圆盘夹住，正方形上的积分也被两个圆盘上的积分夹住。](polar.svg)

左图：同样的$\Delta r$、$\Delta\theta$，外圈的小块比内圈的大。面积和小块的平均半径成正比，这就是因子$r$的作用。

右图是:term[高斯积分]{id="math.vector-calculus.gaussian-integral"}的证明。被积函数为正，区域越大积分越大，所以正方形上的积分夹在两个圆盘上的积分之间。圆盘上的积分换成极坐标就能算出来。

## 例题

### 例 1　抛物面下的体积

求旋转抛物面（paraboloid of revolution）${z=4-x^2-y^2}$和$xy$平面围成的立体的体积。它像一个倒扣的碗，正中高$4$，碗口半径是$2$。

**为什么想到这么做**：抛物面和$xy$平面交于圆${x^2+y^2=4}$，体积是这个圆盘上的$\iint_D(4-x^2-y^2)\,\dd A$。被积函数只和$r$有关，区域是圆盘，正适合换成极坐标。

**推导**：被积函数是$4-r^2$。圆盘的半径是$2$，$\theta$积满一圈，所以

$$
V=\int_0^{2\pi}\int_0^2(4-r^2)\,r\,\dd r\dd\theta=2\pi\Bigl[2r^2-\frac{r^4}4\Bigr]_0^2=2\pi(8-4)=8\pi\approx25.1 .
$$

套在它外面、一样高的圆柱，体积是${4\pi\cdot4=16\pi}$。这个碗恰好占去一半。

### 例 2　积分限依赖于角度的区域

$D$是圆${x^2+y^2=2x}$围成的圆盘。求$\iint_Dx\,\dd A$。

**为什么想到这么做**：配方得${(x-1)^2+y^2=1}$，圆心是$(1,0)$，半径是$1$，圆经过原点。换成极坐标，方程变成${r^2=2r\cos\theta}$，也就是${r=2\cos\theta}$，形式很简单。

**推导**：$r$不能是负的，所以${\cos\theta\ge0}$。这样的$\theta$从$-\frac\pi2$到$\frac\pi2$。每一条射线上，$r$从$0$到$2\cos\theta$。被积函数是${x=r\cos\theta}$，所以

$$
\iint_Dx\,\dd A=\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta}r\cos\theta\cdot r\,\dd r\dd\theta=\frac83\int_{-\pi/2}^{\pi/2}\cos^4\theta\,\dd\theta .
$$

用两次${\cos^2u=\frac{1+\cos2u}2}$，得${\cos^4\theta=\frac{3+4\cos2\theta+\cos4\theta}8}$。后两项在这一段上的积分是零，所以原式等于${\frac83\cdot\frac{3\pi}8=\pi}$。

验算：圆盘关于直线${x=1}$对称，所以$x$在上面的平均值就是$1$。平均值乘上圆盘的面积，正是$\pi$。

## 常见误区

- 「换成极坐标，$\dd A$就换成$\dd r\dd\theta$。」要乘因子$r$：小块沿圆周方向的边长是$r\Delta\theta$。漏掉$r$，例 1 会算成$\int_0^{2\pi}\int_0^2(4-r^2)\dd r\dd\theta=\frac{32\pi}3$。
- 「$\theta$总是从$0$积到$2\pi$。」$\theta$的范围由区域决定，例 2 只用到$-\frac\pi2\le\theta\le\frac\pi2$。
- 「求$\int_{-\infty}^{\infty}e^{-x^2}\dd x$，先求出原函数再代上下限。」$e^{-x^2}$的原函数写不成初等函数。这里是先平方，变成平面上的积分，再换到极坐标。
- 「圆盘和正方形给出同一个极限，对什么函数都一样。」不对。讲解里的条件是${f\ge0}$，夹逼那一步就用到了它。$f$有正有负时会怎样，见第 8 题。
