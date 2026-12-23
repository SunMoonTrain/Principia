---
id: math.vector-calculus.differentiability
title: |
  全微分与切平面
goal: |
  会判断多元函数是否可微，写出全微分和曲面的切平面方程，并用它们做线性近似。
prerequisites: [math.vector-calculus.partial-derivatives]
minutes: 22
summary: |
  可微就是在一点附近能用一次函数近似，误差比位移小得多。
status: reviewed
---

## 这一节要回答的问题

一只圆柱形小杯，照图纸内半径 2 厘米、高 5 厘米。做出来一量，半径大了 1%，高小了 1%。一个多、一个少，容积是不是正好没变？

可导的一元函数只有一个量在变，可以照切线算：$f(a+h)\approx f(a)+f'(a)h$，误差比$h$小得多。容积由半径和高两个量决定，是:term[二元函数]{id="math.vector-calculus.multivariable-function"}（function of two variables）。两个量各变一点，能不能照样算？

几何上，这是问二元函数的图像什么时候有:term[切平面]{id="math.vector-calculus.tangent-plane"}（tangent plane）。[偏导数](lesson:math.vector-calculus.partial-derivatives)第 8 题里的函数，两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative）都有。可沿别的方向的变化率，不能由它们算出来。可见只有偏导数还不够，那么还缺什么？

## 讲解

### 可微

::anchor{id="def-differentiable"}
设:term[二元函数]{id="math.vector-calculus.multivariable-function"}$f$在$(a,b)$附近有定义。如果存在常数$A$、$B$，使$f(a+h,b+k)=f(a,b)+Ah+Bk+r(h,k)$，并且$(h,k)\to(0,0)$时$\frac{r(h,k)}{\sqrt{h^2+k^2}}\to0$，就说$f$在$(a,b)$处:term[可微]{id="math.vector-calculus.differentiable"}（differentiable）。

读法：在$(a,b)$附近，可以拿$f(a,b)+Ah+Bk$代替$f(a+h,b+k)$。一般会有误差，但走开的距离趋于$0$时，它比这段距离小得多。

为什么这样定义：一元函数在$a$处可导，就是有常数$A$使

$$
f(a+h)=f(a)+Ah+r(h),\qquad\frac{r(h)}h\to0 .
$$

平面上的位移$(h,k)$是一对数，不能做除数。所以照搬时要改两处：

- $Ah$换成$Ah+Bk$。
- 「误差比$h$小得多」换成「误差比位移的长度$\sqrt{h^2+k^2}$小得多」。

$n$元函数同样定义：一次式换成$A_1h_1+\dots+A_nh_n$，位移的长度换成$\sqrt{h_1^2+\dots+h_n^2}$。

::anchor{id="thm-differentiable-necessary"}
**可微的必要条件**　$f$在$(a,b)$处可微，则$f$在$(a,b)$处:term[连续]{id="math.vector-calculus.continuous"}（continuous），两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}都存在，并且$A=f_x(a,b)$、$B=f_y(a,b)$。

读法：可微时，$A$、$B$没有别的选择，只能是两个偏导数。

:::proof
**证明思路**：$(h,k)\to(0,0)$时$Ah+Bk+r\to0$，所以连续。取$k=0$，

$$
\frac{f(a+h,b)-f(a,b)}{h}=A+\frac{r(h,0)}{h},\qquad\left|\frac{r(h,0)}h\right|=\frac{|r(h,0)|}{\sqrt{h^2+0^2}}\to0 .
$$

所以$f_x(a,b)=A$。取$h=0$，同理得$f_y(a,b)=B$。
:::

边界情况：反过来不对，连续而且两个偏导数都存在，也可能不可微。例如$f(x,y)=\sqrt{|xy|}$，它在原点连续。它在两条坐标轴上都是$0$，所以原点处的两个偏导数都是$0$。

假如它在原点可微，就只能$A=B=0$，误差$r$就是$f$自己。可沿$h=k=t$（$t\ne0$）走，

$$
\frac{r}{\sqrt{h^2+k^2}}=\frac{|t|}{\sqrt2\,|t|}=\frac1{\sqrt2},
$$

不趋于$0$。所以它在原点不可微。

### 全微分

::anchor{id="def-total-differential"}
$f$在$(a,b)$处:term[可微]{id="math.vector-calculus.differentiable"}时，一次函数$f_x(a,b)\dd x+f_y(a,b)\dd y$叫作$f$在$(a,b)$处的:term[全微分]{id="math.vector-calculus.total-differential"}（total differential），记作$\dd f$或$\dd z$，其中$\dd x$、$\dd y$是自变量的改变量$h$、$k$。$n$元函数的全微分是$\dd f=\pdv{f}{x_1}\dd x_1+\dots+\pdv{f}{x_n}\dd x_n$。

读法：每个自变量的改变量，各乘上自己的:term[偏导数]{id="math.vector-calculus.partial-derivative"}，再加起来。

为什么这样定义：函数的改变量是$\Delta z=f(a+\Delta x,b+\Delta y)-f(a,b)$。由可微的定义，$\Delta z=\dd z+r$，误差$r$比位移的长度小得多。所以$\Delta z\approx\dd z$，几个量各变一点时，可以分开算各自的影响，再相加。

物理里说的「无穷小改变的一阶近似」就是全微分。点在曲面上移动时，用它可以写出三个坐标的改变量之间的关系，见第 7 题。

### 偏导数连续则可微

::anchor{id="thm-continuous-partials"}
**可微的充分条件**　设$f_x$、$f_y$在$(a,b)$附近存在，并且在$(a,b)$处:term[连续]{id="math.vector-calculus.continuous"}，则$f$在$(a,b)$处:term[可微]{id="math.vector-calculus.differentiable"}。

读法：求出两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}，看它们连不连续。连续就够了，不必再去估计误差$r$。

:::proof
**证明思路**：把改变量拆成两步，先动$x$、再动$y$：

$$
\begin{aligned}
&f(a+h,b+k)-f(a,b)\\
&\quad=[f(a+h,b+k)-f(a,b+k)]+[f(a,b+k)-f(a,b)] .
\end{aligned}
$$

每个方括号里只有一个变量在动，各用一次微分中值定理（mean value theorem，见[微分中值定理](lesson:math.calculus.mean-value-theorem#thm-mean-value)）。有$0<\theta_1,\theta_2<1$，使右边等于

$$
f_x(a+\theta_1h,b+k)\,h+f_y(a,b+\theta_2k)\,k .
$$

$(h,k)\to(0,0)$时，这两点都趋于$(a,b)$。由连续性，两个系数可以写成$f_x(a,b)+\varepsilon_1$、$f_y(a,b)+\varepsilon_2$，其中$\varepsilon_1,\varepsilon_2\to0$。所以误差$r=\varepsilon_1h+\varepsilon_2k$满足

$$
|r|\le(|\varepsilon_1|+|\varepsilon_2|)\sqrt{h^2+k^2},
$$

比位移的长度小得多。
:::

多项式、$e^x$、$\sin x$、$\ln x$经四则运算和复合，可以得到很多:term[多元函数]{id="math.vector-calculus.multivariable-function"}（function of several variables）。在定义域里偏导数连续的地方，它们都可微。这个条件只是充分的：可微的函数，偏导数也可能不连续（第 6 题）。

### 切平面

::anchor{id="def-tangent-plane"}
$f$在$(a,b)$处:term[可微]{id="math.vector-calculus.differentiable"}时，平面$z=f(a,b)+f_x(a,b)(x-a)+f_y(a,b)(y-b)$叫作曲面${z=f(x,y)}$在点$(a,b,f(a,b))$处的:term[切平面]{id="math.vector-calculus.tangent-plane"}。

读法：切平面就是$f(a,b)+\dd z$的图像，自变量的改变量在这里写成$x-a$、$y-b$。

为什么这样定义：$(x,y)$趋于$(a,b)$时，曲面和这张平面的高度差比到切点的水平距离小得多。平面$y=b$、$x=a$在曲面上各截出一条曲线。它们在切点处的切线，斜率分别是$f_x$、$f_y$，都在切平面上。

边界情况：照这个定义，不可微的点没有切平面。例如圆锥面$z=\sqrt{x^2+y^2}$的顶点，那里两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}都不存在。

## 几何图像

![斜视图：曲面 z = 3 − (x² + y²)/2 的一小片画成蓝色网格，过点 P(1, 0.5, 2.375) 的两条截线加粗。绿色的半透明平行四边形是切平面，P 处画一个圆点；两条棕色虚线是两条截线在 P 处的切线，都在切平面上。右上角是图例。下方两行字：切平面 z = 2.375 − (x − 1) − 0.5(y − 0.5) 过 P = (1, 0.5, 2.375)，两条截线的切线都在它上面；离 P 越近，曲面和切平面贴得越紧：两者的高度差比到 P 的水平距离小得多。](tangent-plane.svg)

图里$f(x,y)=3-\frac{x^2+y^2}2$。偏导数是$f_x=-x$、$f_y=-y$。在$P$处，它们分别是$-1$、$-0.5$。所以:term[切平面]{id="math.vector-calculus.tangent-plane"}是$z=2.375-(x-1)-0.5(y-0.5)$。

曲面在切平面下方，两者在$P$处相切。离开$P$的水平距离记作$\rho$，两式相减，高度差是

$$
\frac{(x-1)^2+(y-0.5)^2}2=\frac{\rho^2}2 .
$$

它和$\rho$之比是$\frac\rho2$，离切点越近，这个比越接近$0$。朝哪个方向离开都一样。

## 例题

### 例 1　用全微分估计改变量

接开头的小杯：内半径$r$从 2 厘米变成 2.02 厘米，高$h$从 5 厘米变成 4.95 厘米。用:term[全微分]{id="math.vector-calculus.total-differential"}估计容积的改变量，并和实际改变量比较。

**为什么想到这么做**：容积$V=\pi r^2h$是$r$、$h$的:term[二元函数]{id="math.vector-calculus.multivariable-function"}。它的:term[偏导数]{id="math.vector-calculus.partial-derivative"}处处:term[连续]{id="math.vector-calculus.continuous"}，所以:term[可微]{id="math.vector-calculus.differentiable"}。两个改变量都很小，可以用$\Delta V\approx\dd V$。

**推导**：$V_r=2\pi rh$，$V_h=\pi r^2$。在$(2,5)$处，它们分别是$20\pi$、$4\pi$。代入$\dd r=0.02$，$\dd h=-0.05$：

$$
\dd V=20\pi\times0.02+4\pi\times(-0.05)=0.4\pi-0.2\pi=0.2\pi\approx0.628 .
$$

实际改变量是

$$
\Delta V=\pi(2.02^2\times4.95-2^2\times5)=\pi(20.19798-20)\approx0.622 .
$$

两者相差约$0.006$立方厘米，只有改变量的百分之一左右。

所以容积没有保持不变。原来的容积是$20\pi$，多出约$0.2\pi$，也就是它的 1%。半径在$V$里是平方，大 1% 使容积约多 2%，高小 1% 只使容积少 1%，抵消不完。

### 例 2　切平面和线性近似

记$f(x,y)=xe^y$。求曲面$z=xe^y$在点$(2,0,2)$处的:term[切平面]{id="math.vector-calculus.tangent-plane"}，并用它估计$f(2.1,-0.1)$。

**为什么想到这么做**：$f_x=e^y$、$f_y=xe^y$处处:term[连续]{id="math.vector-calculus.continuous"}，所以$f$:term[可微]{id="math.vector-calculus.differentiable"}，切平面存在。切平面的高度就是线性近似（linear approximation）。

**推导**：在$(2,0)$处，$f=2$。两个偏导数是$f_x=e^0=1$，$f_y=2e^0=2$。切平面是$z=2+(x-2)+2y$，即$z=x+2y$。

代入$(2.1,-0.1)$，估计值是$2.1-0.2=1.9$。实际值是$2.1e^{-0.1}\approx1.9002$，误差约$0.0002$。位移的长度是$\sqrt{0.1^2+0.1^2}\approx0.14$，误差比它小得多。

切平面只在切点附近可靠。到了$(3,1)$，平面的高度是$5$，曲面的高度是$3e\approx8.15$，差得很远。

## 常见误区

- 「两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}都存在，函数就:term[可微]{id="math.vector-calculus.differentiable"}。」讲解里的$\sqrt{|xy|}$在原点两个偏导数都是$0$，却不可微。
- 「可微的函数，偏导数一定:term[连续]{id="math.vector-calculus.continuous"}。」偏导数连续只是可微的充分条件。第 6 题的函数在原点可微，偏导数却不连续。
- 「:term[全微分]{id="math.vector-calculus.total-differential"}$\dd z$就是改变量$\Delta z$。」$\dd z$只是$\Delta z$里的一次部分，两者一般不相等，相差的量比位移小得多。例 1 里$\dd V\approx0.628$，$\Delta V\approx0.622$。
- 「有了切点和两个偏导数，就能写出:term[切平面]{id="math.vector-calculus.tangent-plane"}。」式子总能写出来，可写出的平面要真正贴近曲面，函数得可微。$\sqrt{|xy|}$在原点照公式写出的是平面$z=0$。沿$y=x$走，曲面离开它的高度是$|x|$，和位移的长度成正比，并不贴近。
