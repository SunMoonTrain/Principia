---
id: physics.analytical-mechanics.energy-function
title: |
  能量函数与能量守恒
goal: |
  会写出能量函数$h=\sum_i p_i\dot{q}_i-L$，并判断它什么时候守恒、什么时候等于机械能。
prerequisites: [physics.analytical-mechanics.cyclic-coordinates]
minutes: 38
summary: |
  $L$不显含时间，$h$就守恒；$\vb{r}_i$不显含时间时，$h$才是机械能。
status: reviewed
---

## 这一节要回答的问题

把一颗珠子穿在光滑的铁环上。铁环竖直立着，绕自己的竖直直径匀速转。转得慢，珠子就待在最低处。转得快过某个界限，轻轻碰它一下，它就沿着铁环爬上去。

铁环是光滑的，没有力沿着环推它，重力还在把它往下拉。它却爬高了，兜的圈子也更大、更快了。多出来的能量是谁给的？

能量既然在变，还有没有别的量一直不变，能拿来算它的运动？

## 讲解

### 能量函数

沿着一个运动，看:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）$L(q,\dot q,t)$随时间怎么变。由链式法则（chain rule），

$$
\dv{L}{t}=\sum_j\Bigl(\frac{\partial L}{\partial q_j}\dot q_j+\frac{\partial L}{\partial\dot q_j}\ddot q_j\Bigr)+\frac{\partial L}{\partial t}.
$$

记:term[广义动量]{id="physics.analytical-mechanics.generalized-momentum"}（generalized momentum）${p_j=\frac{\partial L}{\partial\dot q_j}}$。设这个运动满足:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations），也就是${\frac{\partial L}{\partial q_j}=\dot p_j}$。于是圆括号里正好凑成一个导数：

$$
\dot p_j\dot q_j+p_j\ddot q_j=\dv{}{t}(p_j\dot q_j) .
$$

把它移到左边，得

$$
\dv{}{t}\Bigl(\sum_j p_j\dot q_j-L\Bigr)=-\frac{\partial L}{\partial t}.
$$

左边圆括号里的量，值得单独起个名字。

::anchor{id="def-energy-function"}
$h(q,\dot q,t)=\sum_j p_j\dot q_j-L$叫作系统的:term[能量函数]{id="physics.analytical-mechanics.energy-function"}（energy function），其中$p_j=\frac{\partial L}{\partial\dot q_j}$是广义动量。

读法：每个广义动量乘上自己的:term[广义速度]{id="physics.analytical-mechanics.generalized-velocity"}（generalized velocity），全加起来，再减去$L$。

例如一维运动的质点，${L=\frac12m\dot x^2-V(x)}$，${p=m\dot x}$。这时

$$
h=m\dot x\cdot\dot x-L=\frac12m\dot x^2+V(x) ,
$$

正是动能加势能。名字就是这样来的。

::anchor{id="thm-energy-function-conservation"}
定理：系统的运动满足拉格朗日方程$\dv{}{t}\frac{\partial L}{\partial\dot q_j}-\frac{\partial L}{\partial q_j}=0$，则沿着运动$\dv{h}{t}=-\frac{\partial L}{\partial t}$。所以$L$不显含时间$t$时，$h$守恒。

:::proof
**证明**：前一句就是刚才移项得到的式子。$L$不显含$t$时，右边是零，$h$不变。
:::

读法：$L$里没有明写时间，$h$就不随时间变。

为什么这样定义：$h$专门配合时间，正像$p_j$专门配合$q_j$。[$L$不含$q_j$，$p_j$就守恒](lesson:physics.analytical-mechanics.cyclic-coordinates#thm-cyclic-conservation)。$L$不显含$t$，$h$就守恒。

用的时候要留心两件事：

- $\frac{\partial L}{\partial t}$只管$L$里明写的$t$。沿着运动，$q$、$\dot q$也在随时间变，它们带来的变化不算在里面。
- 有不保守的:term[主动力]{id="physics.analytical-mechanics.applied-force"}（applied force）时，方程右边多出它们的:term[广义力]{id="physics.analytical-mechanics.generalized-force"}（generalized force）$Q_j'$。这时$L$不显含$t$，$h$也可能变。

后一种情形，同样的推导给出

$$
\dv{h}{t}=\sum_jQ_j'\dot q_j-\frac{\partial L}{\partial t} .
$$

各质点的位置$\vb{r}_i(q,t)$不显含$t$时，右边第一项就是这些力的功率（power）。显含$t$时一般不是，因为$\sum_j\frac{\partial\vb{r}_i}{\partial q_j}\dot q_j$只是速度的一部分。

### 什么时候 h 等于机械能

$h$守恒，就是机械能（mechanical energy）守恒吗？先把动能按:term[广义速度]{id="physics.analytical-mechanics.generalized-velocity"}的次数分开。质点的速度是

$$
\dot{\vb{r}}_i=\sum_k\frac{\partial\vb{r}_i}{\partial q_k}\dot q_k+\frac{\partial\vb{r}_i}{\partial t} .
$$

平方，乘上$\frac12m_i$再求和，得到三类项：

$$
T=\underbrace{\frac12\sum_{j,k}a_{jk}\dot q_j\dot q_k}_{T_2}+\underbrace{\sum_jb_j\dot q_j}_{T_1}+\underbrace{\frac12\sum_im_i\Bigl|\frac{\partial\vb{r}_i}{\partial t}\Bigr|^2}_{T_0},
$$

其中的系数是

$$
a_{jk}=\sum_im_i\frac{\partial\vb{r}_i}{\partial q_j}\cdot\frac{\partial\vb{r}_i}{\partial q_k}=a_{kj},\qquad b_j=\sum_im_i\frac{\partial\vb{r}_i}{\partial q_j}\cdot\frac{\partial\vb{r}_i}{\partial t} .
$$

它们只含$q$和$t$。所以三类项依次是$\dot q$的二次、一次、零次式，下标就是次数。

先看$T_2$。因为${a_{jk}=a_{kj}}$，

$$
\frac{\partial T_2}{\partial\dot q_j}=\sum_ka_{jk}\dot q_k,\qquad \sum_j\dot q_j\frac{\partial T_2}{\partial\dot q_j}=2T_2 .
$$

对$T_1$照做一遍，得到的是$T_1$自己。$T_0$不含$\dot q$，得到零。

设势能$V$不含速度，${L=T-V}$。代进$h$的定义：

$$
h=(2T_2+T_1)-(T_2+T_1+T_0-V)=T_2-T_0+V .
$$

::anchor{id="thm-energy-function-mechanical-energy"}
定理：设$L=T-V$，势能$V$不含速度。如果各质点的位置$\vb{r}_i(q,t)$都不显含$t$，那么:term[能量函数]{id="physics.analytical-mechanics.energy-function"}$h=T+V$，就是机械能$E$。

:::proof
**证明**：这时${\frac{\partial\vb{r}_i}{\partial t}=\vb{0}}$，所以${T_1=T_0=0}$，动能只剩$T_2$。于是${h=T_2+V=T+V}$。
:::

读法：只要知道坐标，就知道每个质点在哪里，不必再问几点钟。这时只要势能不含速度，$h$就是机械能。

:term[约束]{id="physics.analytical-mechanics.constraint"}（constraint）都是:term[定常约束]{id="physics.analytical-mechanics.scleronomic-constraint"}（scleronomic constraint）时，总能选到这样的:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）。

所以这里有两个独立的问题：

- $h$守恒吗？看$L$显不显含$t$。
- $h$等于机械能吗？看$\vb{r}_i(q,t)$显不显含$t$，再看$V$含不含速度。

两个问题都过关，就有熟悉的机械能守恒。只过了前一个，$h$守恒，却一般不是机械能，机械能一般也不守恒。例外见第 5 题。

以[拉格朗日方程](lesson:physics.analytical-mechanics.lagrange-equations)例 2 里，转动铁丝上的珠子为例。${L=\frac12m(\dot s^2+s^2\omega^2)}$不显含$t$，所以守恒的是

$$
h=\dot s\frac{\partial L}{\partial\dot s}-L=\frac12m\dot s^2-\frac12ms^2\omega^2 .
$$

它正是$T_2-T_0$。机械能却是这两项相加。$h$不变，珠子往外滑，机械能就越来越大。

铁丝是:term[非定常约束]{id="physics.analytical-mechanics.rheonomic-constraint"}（rheonomic constraint）。它推着珠子转，对珠子做了功。

## 几何图像

![竖直立着的圆环，绕竖直的虚线直径转动，顶上的弧形箭头标着 ω。珠子 m 套在圆环右下方，受向下的重力 mg。从圆心到珠子的半径标着 R，它和竖直向下方向的夹角标着 θ。从转轴到珠子的水平虚线标着 R sin θ。灰色虚线椭圆是圆环转到另一时刻的样子](rotating-hoop.svg)

这就是开头的铁环，$\theta$从最低点量起。:term[约束]{id="physics.analytical-mechanics.constraint"}在转，机械能不守恒。$L$却不显含时间，:term[能量函数]{id="physics.analytical-mechanics.energy-function"}$h$守恒。例 1 就来算它。

:::anim{component="phase-portrait"}
system: { theta: "v", v: "sin(theta)*(w^2*cos(theta) - 1)" }
range: { theta: [-3.2, 3.2], v: [-2.5, 2.5] }
dt: 0.01
initial:
  - [0.3, 0]
  - [1.4, 0]
  - [2.6, 0]
  - [-0.6, 0]
sliders:
  - name: w
    min: 0
    max: 2.5
    step: 0.05
    default: 1.5
    label: |
      $\omega/\sqrt{g/R}$
:::

这是例 1 推出的方程的解，时间以$\sqrt{R/g}$为单位。横轴是$\theta$（图上写作 theta），纵轴是$\dot\theta$（写作 v）。沿着每条轨迹，$h$都不变。拖动$\omega$，看轨迹怎样改变：

- ${\omega<\sqrt{g/R}}$时，四条轨迹都围着最低点转。
- $\omega$超过$\sqrt{g/R}$以后，最低点变成:term[鞍点]{id="math.ode.saddle-point"}（saddle point），两侧各出现一个平衡位置，在${\cos\theta=\frac{g}{R\omega^2}}$处。
- $\omega$再大一些，从低处出发的三条，各围着一侧的平衡位置转，珠子被甩到了一边。从${\theta=2.6}$出发的那条，仍旧绕着整个中间转。

## 例题

### 例 1　转动圆环上的珠子

质量$m$的珠子套在半径$R$的光滑竖直圆环上。圆环绕竖直直径以恒定角速度$\omega$转动。写出:term[能量函数]{id="physics.analytical-mechanics.energy-function"}，判断它守不守恒、等不等于机械能。再求珠子能相对圆环静止的位置。

**为什么想到这么做**：系统只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom），就用$\theta$作坐标。圆环在转，是:term[非定常约束]{id="physics.analytical-mechanics.rheonomic-constraint"}。可是它转得匀，转到哪个方位都一样，$L$里应当没有$t$。

所以$h$守恒，又不是机械能。相对静止的位置，就是方程里${\dot\theta=0}$、${\ddot\theta=0}$的地方。

**推导**：取圆心为原点、$z$轴竖直向上，珠子在

$$
(R\sin\theta\cos\omega t,\ R\sin\theta\sin\omega t,\ -R\cos\theta) .
$$

速度的平方是${R^2\dot\theta^2+R^2\omega^2\sin^2\theta}$，所以

$$
L=\frac12mR^2\dot\theta^2+\frac12mR^2\omega^2\sin^2\theta+mgR\cos\theta .
$$

$L$不显含$t$，下面的$h$守恒：

$$
h=\dot\theta\frac{\partial L}{\partial\dot\theta}-L=\frac12mR^2\dot\theta^2-\frac12mR^2\omega^2\sin^2\theta-mgR\cos\theta .
$$

机械能的第二项是正号：

$$
E=\frac12mR^2\dot\theta^2+\frac12mR^2\omega^2\sin^2\theta-mgR\cos\theta=h+mR^2\omega^2\sin^2\theta .
$$

所以$h$不等于$E$。$h$不变，珠子离转轴越远，$\sin^2\theta$越大，$E$也越大。

再看$\theta$的方程：

$$
mR^2\ddot\theta=mR^2\omega^2\sin\theta\cos\theta-mgR\sin\theta .
$$

令右边为零，得

$$
\sin\theta\,\bigl(R\omega^2\cos\theta-g\bigr)=0 .
$$

相对静止的位置有：

- 最低点${\theta=0}$和最高点${\theta=\pi}$，不论转多快都是。
- ${\omega^2>\frac{g}{R}}$时，还有左右对称的一对，${\cos\theta=\frac{g}{R\omega^2}}$。

这就回答了开头的问题。界限是${\omega^2=\frac gR}$。转得比它快，最低点就待不稳了，珠子会离开那里往上爬，道理见第 6 题。

多出来的能量，是带动圆环的手或者电机给的。珠子往外走，圆环就得推着它转得更快，这个推力做了功。

一直不变的量是$h$。有了它，不必解方程，就能算出珠子最高爬到哪里，见第 3 题。

### 例 2　四个系统，分别判断

判断下面四个系统的:term[能量函数]{id="physics.analytical-mechanics.energy-function"}$h$守不守恒、等不等于机械能：

- 单摆。
- 例 1 的转动圆环。
- 弹簧振子，弹簧慢慢老化变软，劲度系数$k(t)$随时间变。
- 单摆的悬点被人按$a\cos\Omega t$上下抖动。

**为什么想到这么做**：两个问题分开问。守不守恒，看$L$显不显含$t$。等不等于机械能，看$\vb{r}_i$显不显含$t$。这四个系统的势能都不含速度。

**推导**：一个一个看。

单摆的${L=\frac12ml^2\dot\theta^2+mgl\cos\theta}$，不显含$t$。摆球的位置$(l\sin\theta,\,-l\cos\theta)$也不显含$t$。所以$h$就是$E$，而且守恒。

转动圆环在例 1 里算过。$L$不显含$t$，珠子的位置却显含$t$。所以$h$守恒，但不等于$E$。

弹簧振子只有一个坐标$x$，位置不显含$t$，所以

$$
h=\frac12m\dot x^2+\frac12k(t)x^2=E .
$$

可是$L$显含$t$。由${\dv{h}{t}=-\frac{\partial L}{\partial t}=\frac12\dot k\,x^2}$，它不守恒。弹簧变软，${\dot k<0}$，能量就一点点漏掉。

抖动悬点的单摆，摆球的位置是$(l\sin\theta,\ a\cos\Omega t-l\cos\theta)$，显含$t$。$L$里也有$t$。所以$h$不守恒，也不等于$E$。

| 系统 | $L$显含$t$？ | $\vb{r}$显含$t$？ | $h$守恒？ | $h=E$？ |
| --- | --- | --- | --- | --- |
| 单摆 | 否 | 否 | 是 | 是 |
| 转动圆环上的珠子 | 否 | 是 | 是 | 否 |
| $k(t)$振子 | 是 | 否 | 否 | 是 |
| 抖动悬点的单摆 | 是 | 是 | 否 | 否 |

四种组合都出现了。可见「守恒」和「等于机械能」是两回事，知道了一个，推不出另一个。

## 常见误区

- 「:term[能量函数]{id="physics.analytical-mechanics.energy-function"}守恒，就是机械能守恒。」还要$h$等于$E$才行。各质点的位置$\vb{r}_i(q,t)$不显含$t$、势能不含速度时，才能保证这一点。转动圆环上$h$守恒，机械能却在变。
- 「$L$不显含时间，就说明:term[约束]{id="physics.analytical-mechanics.constraint"}不随时间变。」转动圆环的约束在变，$L$里却没有$t$。圆环匀速转，此刻转到哪个方位，对珠子沿环的运动没有影响。
- 「机械能不守恒，就没有守恒量了。」运动满足:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}、$L$又不显含$t$时，$h$总是守恒的。它在转动圆环上还有一个直观的意思，见第 7 题。
- 「$h$和坐标的选择无关。」同一个系统，换一组转动的坐标来写，得到的$h$可以不同，见第 5 题。机械能$E$是在惯性系（inertial frame）里算的动能加势能，换坐标不会变。
