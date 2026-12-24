---
id: physics.analytical-mechanics.constraint-forces
title: |
  拉格朗日乘子与约束力
goal: |
  会用拉格朗日乘子求约束力，例如珠子在圆环上受到的支持力。
prerequisites: [physics.analytical-mechanics.lagrange-equations, math.vector-calculus.lagrange-multipliers]
minutes: 46
summary: |
  多留一个坐标、加上乘子项$\lambda\,\partial f/\partial q_j$，乘子就给出约束力。
status: reviewed
---

## 这一节要回答的问题

冬天，公园里堆了一个半球形的大雪包，表面冻得溜光。一个孩子坐在顶上，轻轻一动就滑了下来。他不会一直贴着雪面滑到地上。滑到半路，人就离开雪面，腾空了。

他在多高的地方腾空？换成重一倍的大人，会滑到更低的地方才离开吗？

离不离开，要看雪面托人的力什么时候变成零。可是:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations）一上来就把:term[约束力]{id="physics.analytical-mechanics.constraint-force"}（constraint force）消掉了。能不能不回去逐个分析受力，就把它请回来？

## 讲解

### 多留一个坐标

先看单摆。只用摆角$\theta$一个:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）时，绳子的拉力不会出现。

换个做法：用极坐标$(r,\theta)$两个数描述摆球。「${r=l}$」这个:term[约束]{id="physics.analytical-mechanics.constraint"}（constraint）不代进去，单独留着。这样沿$r$方向的拉力就有了出场的位置。

一般地，设系统用$m$个坐标$q_1,\dots,q_m$描述，它们已经满足其余的约束。只剩一个:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}（holonomic constraint）${f(q_1,\dots,q_m,t)=0}$没有用掉，所以$m$比:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）多一。

设约束都是:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}（ideal constraint），:term[主动力]{id="physics.analytical-mechanics.applied-force"}（applied force）都是保守力。:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）${L=T-V}$照常用这$m$个坐标写出，不代入${f=0}$。记

$$
E_j=\dv{}{t}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j},\qquad j=1,\dots,m .
$$

[拉格朗日方程](lesson:physics.analytical-mechanics.lagrange-equations)是从:term[达朗贝尔原理]{id="physics.analytical-mechanics.dalembert-principle"}（d'Alembert's principle）推出来的。推导的前几步都不要求坐标彼此独立，所以照样得到${\sum_jE_j\,\delta q_j=0}$。

不再成立的只有最后一步：「$\delta q_j$可以任意取，所以每个$E_j$为零」。:term[虚位移]{id="physics.analytical-mechanics.virtual-displacement"}（virtual displacement）要和约束相容。冻结时间后，

$$
\delta f=\sum_j\frac{\partial f}{\partial q_j}\,\delta q_j=0 .
$$

### 乘子与约束力

现在只知道：满足这个条件的$\delta q$，都使${\sum_jE_j\,\delta q_j=0}$。由此能推出$E_j$是什么样的？

把它们看成$m$维向量，记

$$
E=(E_1,\dots,E_m),\qquad a=\Bigl(\frac{\partial f}{\partial q_1},\dots,\frac{\partial f}{\partial q_m}\Bigr) ,
$$

设${a\ne0}$。上面的话是说：凡是和$a$垂直的$\delta q$，都和$E$垂直。

从$E$里减去沿$a$的部分，看剩下什么。取

$$
\lambda=\frac{E\cdot a}{a\cdot a},\qquad w=E-\lambda a .
$$

这样${w\cdot a=0}$，所以$w$本身的方向是允许的，于是${E\cdot w=0}$。两式合起来，

$$
w\cdot w=(E-\lambda a)\cdot w=0 .
$$

所以${w=0}$，也就是${E=\lambda a}$。

::anchor{id="def-multiplier-equations"}
设:term[约束]{id="physics.analytical-mechanics.constraint"}都是:term[理想]{id="physics.analytical-mechanics.ideal-constraint"}的，:term[主动力]{id="physics.analytical-mechanics.applied-force"}都是保守力。用$m$个坐标描述系统、保留一个:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}$f(q,t)=0$，在满足约束的位置上各个$\frac{\partial f}{\partial q_j}$不全为零。这时运动满足:term[带乘子的拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations-with-multipliers"}（Lagrange's equations with multipliers）：$\dv{}{t}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}=\lambda\frac{\partial f}{\partial q_j}$（$j=1,\dots,m$），再加上$f=0$。其中$\lambda(t)$叫作拉格朗日乘子（Lagrange multiplier），是和坐标一起要解的未知函数。

读法：左边照旧，右边不再是零，而是约束的梯度的某个倍数。

方程一共$m+1$个。未知函数是$m$个坐标，再加上$\lambda(t)$，也是$m+1$个。

它和多变量微积分里的[拉格朗日乘数法](lesson:math.vector-calculus.lagrange-multipliers#thm-lagrange)（method of Lagrange multipliers）是同一个道理。那里极值点处$\nabla F$和约束的梯度平行，这里$E$和$\nabla f$平行。

$\lambda$的意义要换个角度看。把约束${f=0}$拿掉，换成它的:term[约束力]{id="physics.analytical-mechanics.constraint-force"}$\vb{R}_i$，当作主动力。这时系统多了一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}，$m$个坐标彼此独立。带:term[广义力]{id="physics.analytical-mechanics.generalized-force"}（generalized force）的:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}是

$$
E_j=\sum_i\vb{R}_i\cdot\frac{\partial\vb{r}_i}{\partial q_j} .
$$

两种写法描述的是同一个运动，左边一样，右边也就相等。

::anchor{id="def-generalized-constraint-force"}
约束力的广义力$Q_j^{\mathrm{c}}=\sum_i\vb{R}_i\cdot\frac{\partial\vb{r}_i}{\partial q_j}$叫作:term[广义约束力]{id="physics.analytical-mechanics.generalized-constraint-force"}（generalized constraint force）。约束理想时，它等于$\lambda\frac{\partial f}{\partial q_j}$，$\lambda$是带乘子的拉格朗日方程里的乘子。

读法：解出乘子，约束力就知道了。乘子项就是约束推系统的力。

为什么约束力能这样写：理想约束的约束力不做:term[虚功]{id="physics.analytical-mechanics.virtual-work"}（virtual work）。在:term[位形空间]{id="physics.analytical-mechanics.configuration-space"}（configuration space）里，它和所有允许的挪动垂直，所以只能沿着$\nabla f$。方向已经定了，未知的只是倍数$\lambda$。

$\lambda$随约束的写法变，力不变。例如把${r=l}$写成${r^2-l^2=0}$，左边对$r$的导数就从 1 变成了两倍摆长。$\lambda$变为原来的$\frac1{2l}$，乘积$\lambda\frac{\partial f}{\partial r}$还是那个力。

边界情况：约束的写法有讲究。同一个约束换一种写法，$\nabla f$可能在满足约束的位置上处处是零。这时乘子项总是零，表示不了任何力，方法失效。所以动手以前，先查$\nabla f$在约束上不为零。

回到单摆。摆球在$(r\sin\theta,\,-r\cos\theta)$，动能是${\frac12m(\dot r^2+r^2\dot\theta^2)}$，势能是$-mgr\cos\theta$。约束取${f=r-l}$，两个方程是

$$
m\ddot r-mr\dot\theta^2-mg\cos\theta=\lambda,\qquad \dv{}{t}\bigl(mr^2\dot\theta\bigr)+mgr\sin\theta=0 .
$$

代入${r=l}$，第二式就是熟悉的单摆方程。第一式给出

$$
\lambda=-ml\dot\theta^2-mg\cos\theta .
$$

$Q_r^{\mathrm{c}}=\vb{R}\cdot\frac{\partial\vb{r}}{\partial r}$是拉力沿$r$增大方向的分量，所以拉力向里，大小是${-\lambda=ml\dot\theta^2+mg\cos\theta}$。绳子会不会断，拿它和绳子受得住的最大拉力比就行。

绳子只能拉，不能推。算出来的拉力要是负的，说明绳子早就松了，${r=l}$不再成立。

### 几个约束与速度约束

保留$s$个:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}${f_1=\dots=f_s=0}$时，每个:term[约束]{id="physics.analytical-mechanics.constraint"}一个乘子：

$$
E_j=\sum_{k=1}^s\lambda_k\frac{\partial f_k}{\partial q_j},\qquad j=1,\dots,m .
$$

证明和上面一样。设各约束的梯度$a^{(1)},\dots,a^{(s)}$线性无关（linearly independent）。把$E$分解成两部分：$\sum_k\lambda_ka^{(k)}$，和垂直于各个梯度的$w$。$w$的方向是允许的，所以${E\cdot w=0}$，从而${w\cdot w=0}$。

每个约束单独看也是理想的时候，第$k$个乘子就给出第$k$个约束的:term[约束力]{id="physics.analytical-mechanics.constraint-force"}。

乘子还能处理速度之间的约束。设约束是

$$
\sum_ja_j(q,t)\,\dot q_j+a_0(q,t)=0 ,
$$

各个$a_j$不全为零。冻结时间后，允许的:term[虚位移]{id="physics.analytical-mechanics.virtual-displacement"}满足${\sum_ja_j\,\delta q_j=0}$。同样的论证给出${E_j=\lambda a_j}$。

冰刀只能顺着刀刃滑。这个约束积不成坐标之间的等式，没法靠选:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}消掉，却可以这样处理。乘子就是冰面横着推冰刀的力，见第 8 题。

## 几何图像

![左图是竖直圆环上的珠子，在圆环右下方。从珠子出发有三个箭头：N 沿半径指向圆心，「允许的方向」沿切线，mg 竖直向下。右图横轴是 θ、纵轴是 r，约束 r = R 是一条水平线。从线上一点出发，「允许的 δq」沿着这条线，λ∇f 垂直于它、朝下](multiplier-geometry.svg)

左图是竖直圆环上的珠子。允许的运动沿切线，光滑圆环的:term[约束力]{id="physics.analytical-mechanics.constraint-force"}$N$沿半径，两者垂直。

右图是同一件事在$(\theta,r)$平面里的样子。:term[约束]{id="physics.analytical-mechanics.constraint"}${f=r-R=0}$是一条水平线，允许的$\delta q$沿着这条线。:term[广义约束力]{id="physics.analytical-mechanics.generalized-constraint-force"}$\lambda\nabla f$垂直于它。

乘子$\lambda$只决定箭头有多长、朝哪边。左图里$N$朝里，$\lambda$是负的，所以箭头朝$r$减小的一边。

箭头只表示方向，长短不按比例。

:::anim{component="function-plot"}
range: { x: [-3.2, 3.2], y: [-3.2, 5.4] }
functions:
  - expr: "3*cos(x) - 2*cos(a)"
    label: |
      $N/(mg)$
points:
  - { x: "a", y: "cos(a)" }
  - { x: "-a", y: "cos(a)" }
  - { x: "acos(2*cos(a)/3)", y: "0" }
  - { x: "-acos(2*cos(a)/3)", y: "0" }
sliders:
  - name: a
    min: 0.2
    max: 3.1
    step: 0.05
    default: 2.5
    label: |
      释放角$\theta_0$
:::

这是例 1 的结果。珠子从$\theta_0$处由静止释放，圆环对它的力有一个指向圆心的分量${N=mg(3\cos\theta-2\cos\theta_0)}$。横轴是位置$\theta$，图上写作 x。

珠子只在两个端点$\pm\theta_0$之间来回，只有这一段曲线会真的走到。另外两个圆点是${N=0}$的位置。

拖动$\theta_0$。释放角超过$\frac{\pi}{2}$后，${N=0}$的点落进运动范围，珠子在高处时圆环要往外推它。

## 例题

### 例 1　圆环上的珠子

质量$m$的珠子套在半径$R$的光滑竖直圆环上。它从和最低点成$\theta_0$角的位置由静止释放，${0<\theta_0<\pi}$。求珠子在$\theta$处时圆环对它的力，以及这个力在哪里变向。

**为什么想到这么做**：要求的正是:term[约束力]{id="physics.analytical-mechanics.constraint-force"}，所以不用一个坐标，而用极坐标$(r,\theta)$。把${f=r-R=0}$留下来，配一个乘子。$f$对$r$的导数是 1，乘子直接就是约束力沿半径向外的分量。

**推导**：原点取在圆心，珠子在$(r\sin\theta,\,-r\cos\theta)$，

$$
L=\frac12m(\dot r^2+r^2\dot\theta^2)+mgr\cos\theta .
$$

:term[带乘子的拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations-with-multipliers"}是

$$
m\ddot r-mr\dot\theta^2-mg\cos\theta=\lambda,\qquad mr^2\ddot\theta+2mr\dot r\dot\theta+mgr\sin\theta=0 .
$$

代入${r=R}$，第二式成为${R\ddot\theta=-g\sin\theta}$。乘以$\dot\theta$后对时间积分，出发时静止，所以

$$
R\dot\theta^2=2g(\cos\theta-\cos\theta_0) .
$$

代进第一式，

$$
\lambda=-mR\dot\theta^2-mg\cos\theta=-mg(3\cos\theta-2\cos\theta_0).
$$

$\lambda$是沿半径向外的分量。所以圆环对珠子的力，指向圆心的分量是

$$
N=-\lambda=mg(3\cos\theta-2\cos\theta_0) .
$$

在最低点，${N=mg(3-2\cos\theta_0)}$。从顶点附近出发时，它接近$5mg$。珠子冲过最低点的那一刻，圆环要用将近五倍重力的力托住它。

$N$在${\cos\theta=\frac23\cos\theta_0}$处等于零，两边的正负相反。这个位置走不走得到，要看释放角：

- ${\theta_0\le\frac\pi2}$时，它不在运动范围的内部，圆环从不往外推。
- ${\theta_0>\frac\pi2}$时，它在运动范围内。珠子在比它更高的地方时，圆环要往外推它。

圆环里外两边都能推，所以力变了向，珠子也不会掉下来。

### 例 2　从光滑半球顶上滑下的质点

现在回到雪包上的孩子。把他当作质点，雪包当作固定的光滑半球，半径是$R$。质点从顶点附近由静止滑下。它在哪里离开球面？

**为什么想到这么做**：球面只能往外推，不能往里拉，这是不等式:term[约束]{id="physics.analytical-mechanics.constraint"}${r\ge R}$。先当作${r=R}$配一个乘子，解出:term[约束力]{id="physics.analytical-mechanics.constraint-force"}。只要它是往外推的，质点就留在球面上。它变成零的那一刻，就是离开的位置。

**推导**：取球心为原点，$\theta$从竖直向上的方向量起，质点在$(r\sin\theta,\ r\cos\theta)$。取${f=r-R}$，

$$
L=\frac12m(\dot r^2+r^2\dot\theta^2)-mgr\cos\theta .
$$

$r$的方程是${m\ddot r-mr\dot\theta^2+mg\cos\theta=\lambda}$。在球面上，${\lambda=mg\cos\theta-mR\dot\theta^2}$。

$\theta$的方程在${r=R}$时是${R\ddot\theta=g\sin\theta}$。同样乘以$\dot\theta$积分，从顶点静止出发，得${R\dot\theta^2=2g(1-\cos\theta)}$。于是

$$
\lambda=mg(3\cos\theta-2).
$$

$\lambda$是球面沿半径向外推质点的力，${\cos\theta>\frac23}$时为正。到${\cos\theta=\frac23}$，也就是${\theta\approx48.2^\circ}$时，它变成零。再往下就要求球面往里拉，这做不到。所以质点在这里离开球面，以后约束不再起作用。

离开的地方高$\frac23R$，只比顶点低了三分之一个半径。雪包高 3 米的话，孩子才下降 1 米，在离地 2 米的高处就腾空了。

$m$没有出现在这个条件里，所以大人和孩子在同一个高度离开。实际的雪面多少有摩擦，人滑得慢一些，会到更低的地方才离开。

## 常见误区

- 「乘子$\lambda$就是:term[约束力]{id="physics.analytical-mechanics.constraint-force"}的大小。」$\lambda\frac{\partial f}{\partial q_j}$才是:term[广义约束力]{id="physics.analytical-mechanics.generalized-constraint-force"}。$f$的写法一换，$\lambda$就跟着变，力却不变。像${f=r-R}$这样，对$r$的导数是 1，$\lambda$才直接是力沿半径的分量，而且带着正负号。
- 「:term[约束]{id="physics.analytical-mechanics.constraint"}写成哪个等式都行，反正说的是同一件事。」还要看梯度。$\nabla f$在约束上处处是零的写法，不能配乘子。
- 「用了乘子还要把约束代进$L$里。」不代。$L$用全部$m$个坐标写，约束只出现在乘子项和${f=0}$这个方程里。求完偏导数，解方程时才用${f=0}$化简。
- 「不等式约束不能用乘子。」可以先当作等式来解，再看乘子项的符号。约束面只能推、不能拉时，看推力在哪里减到零，再往下就要变成拉力。物体就在那里离开约束面。
