---
id: math.complex-analysis.cauchy-theorem
title: |
  柯西积分定理
goal: |
  会用柯西积分定理说明全纯函数沿闭曲线的积分为零，并用它变形积分路径。
prerequisites: [math.complex-analysis.contour-integrals, math.complex-analysis.holomorphic, math.vector-calculus.greens-theorem]
minutes: 29
summary: |
  $f$在闭曲线$C$上和$C$内全纯、$f'$连续，则$\oint_Cf\,\dd z=0$；积分路径可以变形。
status: reviewed
---

## 这一节要回答的问题

沿单位圆逆时针走一圈，$\frac1z$的:term[复积分]{id="math.complex-analysis.contour-integral"}（contour integral）是$2\pi i$。换成一条歪歪扭扭的闭曲线，同样绕原点一圈，离原点忽远忽近，连参数式都写不出来。积分会变成多少？

还有一件事要解释。同样从$0$积到$1+i$，换一条路，有的函数结果变了，有的不变。什么样的函数，沿闭曲线的积分一定是$0$？

## 讲解

### 柯西积分定理

::anchor{id="thm-cauchy"}
**定理（:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}，Cauchy's integral theorem）**　设$C$是分段光滑（piecewise smooth）的简单闭曲线（simple closed curve），$\bar D$是$C$连同它围成的部分，$f$在一个包含$\bar D$的:term[开集]{id="math.complex-analysis.open-set"}（open set）上:term[全纯]{id="math.complex-analysis.holomorphic-function"}（holomorphic），并且$f'$连续。则$\oint_Cf(z)\,\dd z=0$。

读法：$f$在闭曲线上和它里面处处全纯，绕一圈的积分就是$0$。里面连一个例外的点也不许有。

:::proof
**证明**：取$C$的正向（positive orientation），即沿$C$走时它围成的部分在左手边。反方向只差一个符号。记${f=u+iv}$。由:term[柯西-黎曼方程]{id="math.complex-analysis.cauchy-riemann-equations"}（Cauchy-Riemann equations）和${f'=u_x+iv_x}$，

$$
u_x=v_y=\Re f',\qquad v_x=-u_y=\Im f'.
$$

$f'$连续，所以四个偏导数（partial derivative）都连续，可以用[格林公式](lesson:math.vector-calculus.greens-theorem#thm-green)（Green's theorem）：

$$
\begin{aligned}
\oint_C(u\,\dd x-v\,\dd y)&=\iint_D(-v_x-u_y)\,\dd x\,\dd y=0,\\
\oint_C(v\,\dd x+u\,\dd y)&=\iint_D(u_x-v_y)\,\dd x\,\dd y=0.
\end{aligned}
$$

两个被积函数（integrand）都由柯西-黎曼方程变成了$0$。而$\oint_Cf\,\dd z$正是第一个积分加上$i$乘第二个积分，所以为$0$。
:::

条件里的$f'$连续，只是为了能用格林公式。以后有三节会证明全纯函数的导数自动连续，那时这个条件就去掉了。它们是[古尔萨定理](lesson:math.complex-analysis.goursat)、[柯西积分公式](lesson:math.complex-analysis.cauchy-integral-formula)和[高阶导数与莫雷拉定理](lesson:math.complex-analysis.higher-derivatives)。

为什么有用：定理解释了[复积分](lesson:math.complex-analysis.contour-integrals)一节例 1 里的现象。同样的起点和终点，换一条路，$z^2$的结果不变，$\bar z$的却变了。

那里的两条路合起来，是一个三角形的边界。$z^2$是:term[整函数]{id="math.complex-analysis.entire-function"}（entire function），沿三角形一圈的积分是$0$，所以两条路的结果相同。$\bar z$绕一圈的积分剩下什么，见第 7 题。

边界情况：$f$只在$C$上全纯还不够，$C$围成的部分里也要处处全纯。$\frac1z$在单位圆周上全纯，可原点在圆内，${\oint_{|z|=1}\frac{\dd z}z=2\pi i}$。

### 变形积分路径

::anchor{id="thm-deformation"}
**定理**　设$C_1$、$C_2$是分段光滑的简单闭曲线，都取逆时针方向，$C_2$在$C_1$围成的部分里面。设$f$在一个:term[开集]{id="math.complex-analysis.open-set"}上:term[全纯]{id="math.complex-analysis.holomorphic-function"}、$f'$连续，这个开集包含两条曲线和它们之间的部分。则$\oint_{C_1}f\,\dd z=\oint_{C_2}f\,\dd z$。

读法：$C_2$里面的$f$怎样都行，没有定义也行。只要两条曲线上和它们之间处处全纯，积分就可以从外圈搬到内圈。

:::proof
**证明**：记$R$是两条曲线之间的部分，它中间有一个洞。[格林公式](lesson:math.vector-calculus.greens-theorem#thm-green)对有洞的图形也成立，这时边界的正向是外圈$C_1$逆时针、内圈$C_2$顺时针。那里的第 6 题就是:term[圆环]{id="math.complex-analysis.annulus"}（annulus）的例子。

照:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}的证明，沿$R$的整个边界的积分为$0$。内圈反着走要变号，所以

$$
\oint_{C_1}f\,\dd z-\oint_{C_2}f\,\dd z=0.
$$
:::

为什么有用：积分路径可以在全纯的范围里随意变形，只要不越过$f$不全纯的点。最要紧的例子是$\frac1{z-a}$。设$C$是分段光滑的简单闭曲线，逆时针方向，点$a$不在$C$上。

- $a$在曲线里面时，取一个落在$C$里面的小圆${|z-a|=r}$。由变形路径的定理和[一个最重要的例子](lesson:math.complex-analysis.contour-integrals#thm-power-integral)，${\oint_C\frac{\dd z}{z-a}=\oint_{|z-a|=r}\frac{\dd z}{z-a}=2\pi i}$。
- $a$在曲线外面时，$\frac1{z-a}$在曲线上和它里面处处全纯。由柯西积分定理，这个积分是$0$。

这就回答了开头的问题。曲线再歪，只要不自交、逆时针绕原点一圈，$\frac1z$的积分就是$2\pi i$，一点不差。它不管曲线的长短、远近，只看原点在里面还是在外面。

自交的闭曲线也说得清。设$C$是不过原点的闭曲线，分出:term[实部]{id="math.complex-analysis.real-part"}（real part）和:term[虚部]{id="math.complex-analysis.imaginary-part"}（imaginary part）：

$$
\oint_C\frac{\dd z}z=\oint_C\frac{x\,\dd x+y\,\dd y}{x^2+y^2}+i\oint_C\frac{-y\,\dd x+x\,\dd y}{x^2+y^2}.
$$

- 实部是$\ln\sqrt{x^2+y^2}$的全微分（total differential）沿闭曲线的积分，为$0$。
- 虚部等于$2\pi$乘$C$绕原点的圈数（逆时针为正），见[保守场与路径无关](lesson:math.vector-calculus.conservative-fields)第 8 题。

所以$\oint_C\frac{\dd z}z$等于$2\pi i$乘圈数。这个圈数以后叫作:term[绕数]{id="math.complex-analysis.winding-number"}（winding number）。

### 原函数

::anchor{id="def-antiderivative"}
设$f$在:term[开集]{id="math.complex-analysis.open-set"}$D$上连续。如果$D$上有:term[全纯函数]{id="math.complex-analysis.holomorphic-function"}（holomorphic function）$F$，使$F'=f$，就说$F$是$f$在$D$上的:term[原函数]{id="math.complex-analysis.antiderivative"}（antiderivative）。

为什么这样定义：和实函数一样，$f$的原函数就是求导以后得到$f$的函数。要求$F$在开集上全纯，有两个理由。在一点求导，要用到这点周围一整圈的值。下面的定理，还要沿$D$里的曲线对$F(z(t))$求导。

边界情况：原函数加上任何常数，仍是原函数。$D$不连成一片时，每一块上还可以加不同的常数。例如$D$是两个:term[不相交]{id="math.logic-sets.disjoint"}（disjoint）的圆盘，都不含圆周，${f=0}$。在一个圆盘上取${F=0}$，在另一个上取${F=1}$，这个$F$也是原函数。

::anchor{id="thm-antiderivative-integral"}
**定理**　设$F$是$f$在开集$D$上的原函数，$C$是$D$里从$A$到$B$的分段光滑曲线，则$\int_Cf(z)\,\dd z=F(B)-F(A)$。特别地，沿$D$里任何分段光滑的闭曲线，积分都为$0$。

读法：有了原函数，中间怎么走都不要紧，只看起点和终点。

:::proof
**证明**：设$C$是$z(t)$，${a\le t\le b}$。由沿曲线的[求导法则](lesson:math.complex-analysis.complex-derivative#thm-derivative-rules)，

$$
\frac{\dd}{\dd t}F(z(t))=F'(z(t))z'(t)=f(z(t))z'(t).
$$

对:term[复值函数]{id="math.complex-analysis.complex-valued-function"}（complex-valued function）用牛顿-莱布尼茨公式（Newton-Leibniz formula），

$$
\int_Cf\,\dd z=\int_a^b\frac{\dd}{\dd t}F(z(t))\,\dd t=F(z(b))-F(z(a)).
$$

分段光滑时各段相加，中间的端点抵消。
:::

为什么有用：有了原函数，:term[复积分]{id="math.complex-analysis.contour-integral"}就像定积分（definite integral）一样算。这里也不要求$C$围成的部分都在$D$里。例如$\frac1{z^3}$在去掉原点的平面上有原函数$-\frac1{2z^2}$。所以沿任何不过原点的闭曲线，哪怕绕着原点，$\oint\frac{\dd z}{z^3}$都是$0$。

边界情况：$\frac1z$不行。它在去掉原点的平面上没有原函数，第 5 题要证明这件事。所以在那里，找不到一个处处全纯、导数是$\frac1z$的「对数」。以后讲:term[复对数]{id="math.complex-analysis.complex-logarithm"}（complex logarithm）时，还会碰到它。

## 几何图像

![一条蓝色的、不规则的简单闭曲线 C 绕着点 a，a 附近有一个绿色的小圆 Cᵣ。两条曲线之间的部分涂成浅蓝色。两条曲线上各有一个箭头，都指向逆时针方向。](deform.svg)

蓝色的是简单闭曲线$C$，绿色的是绕着$a$的小圆周$C_r$，两者都取逆时针方向。$f$在浅蓝色的部分里和两条曲线上:term[全纯]{id="math.complex-analysis.holomorphic-function"}时，${\oint_Cf\,\dd z=\oint_{C_r}f\,\dd z}$。可以想成把$C$一点点收拢到$C_r$，路上不越过$f$不全纯的点。

$f$在$a$处可以不全纯，比如${f(z)=\frac1{z-a}}$。积分仍然从$C$搬到了$C_r$上，算出来是$2\pi i$。

## 例题

### 例 1　拆开再变形

设$C$是圆周${|z-i|=1}$，逆时针方向。求$\oint_C\frac{\dd z}{z^2+1}$。

**为什么想到这么做**：被积函数在$\pm i$处不:term[全纯]{id="math.complex-analysis.holomorphic-function"}，其中$i$在圆里面，$-i$在外面。拆成两项之差，每一项只有一个不全纯的点。在里面的用${\oint\frac{\dd z}{z-a}=2\pi i}$，在外面的用:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}。

**推导**：先拆开，

$$
\frac1{z^2+1}=\frac1{2i}\Bigl(\frac1{z-i}-\frac1{z+i}\Bigr).
$$

$i$在$C$里面，所以${\oint_C\frac{\dd z}{z-i}=2\pi i}$。$-i$到圆心的距离是$2$，在圆外，所以第二项的积分为$0$。于是

$$
\oint_C\frac{\dd z}{z^2+1}=\frac1{2i}(2\pi i-0)=\pi.
$$

曲线圈住了哪些不全纯的点，决定了积分是多少。要是换成圆${|z|=2}$，两个点都在里面，两项各得$2\pi i$，相减正好是$0$。

### 例 2　用原函数算积分

设$C$是从$0$到$1+i$的任意一条分段光滑曲线。求$\int_Cze^{z^2}\,\dd z$。

**为什么想到这么做**：$\frac12e^{z^2}$是:term[整函数]{id="math.complex-analysis.entire-function"}，它的导数正是$ze^{z^2}$。所以它是$ze^{z^2}$在整个平面上的:term[原函数]{id="math.complex-analysis.antiderivative"}，积分只看两端。

**推导**：${(1+i)^2=2i}$，所以

$$
\int_Cze^{z^2}\,\dd z=\frac12\bigl(e^{2i}-1\bigr)=\frac{\cos2-1}2+\frac{\sin2}2i\approx-0.708+0.455i.
$$

题目没有说走哪条路，也不用说：走哪条都是这个数。

## 常见误区

- 「沿闭曲线的:term[复积分]{id="math.complex-analysis.contour-integral"}总是$0$。」:term[柯西积分定理]{id="math.complex-analysis.cauchy-theorem"}有条件：$f$在曲线上和它围成的部分里都要处处:term[全纯]{id="math.complex-analysis.holomorphic-function"}。条件不满足时，定理什么也没说，积分要另外算。例如${\oint_{|z|=1}\frac{\dd z}z=2\pi i}$，不是$0$。
- 「$f$在闭曲线上全纯，沿它的积分就是$0$。」曲线围成的部分里有$f$不全纯的点时，积分可能不是$0$，$\frac1z$沿单位圆周就是例子。
- 「${\oint_C\frac{\dd z}{z-a}=2\pi i}$只对圆周成立。」任何逆时针的分段光滑简单闭曲线，只要把$a$围在里面，积分都是$2\pi i$。$a$在外面时是$0$。
