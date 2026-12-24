---
id: physics.analytical-mechanics.small-oscillations
title: |
  小振动与简正坐标
goal: |
  会在平衡点附近把拉格朗日量展开到二阶，并求出简正频率和简正坐标。
prerequisites: [physics.analytical-mechanics.lagrange-equations, physics.oscillations-waves.normal-modes, math.linear-algebra.quadratic-forms, math.vector-calculus.taylor-multivariable]
minutes: 45
summary: |
  把$L$在稳定平衡点附近展开到二阶，运动是几个简正振动的叠加。
status: reviewed
---

## 这一节要回答的问题

二氧化碳分子的三个原子排成一条直线，碳在中间，两头是氧。把化学键当作弹簧，它就是三个小球、两根一样的弹簧。

轻轻一碰，三个小球各动各的，看上去杂乱无章。可是光谱（spectrum）告诉我们，它沿这条直线的振动只有两种频率，高的是低的 1.7 到 1.8 倍。

弹簧有多硬，我们不知道。只知道氧和碳的质量之比是 16 比 12，能不能把这个倍数算出来？

## 讲解

### 平衡点附近的拉格朗日量

先看单摆（simple pendulum）。它的:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）是${L=\frac12ml^2\dot\theta^2+mgl\cos\theta}$。摆角很小时，${\cos\theta\approx1-\frac{\theta^2}{2}}$，不计一个常数，

$$
L\approx\frac12ml^2\dot\theta^2-\frac12mgl\theta^2 .
$$

:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations）给出${\ddot\theta=-\frac gl\theta}$，这是角频率（angular frequency）为$\sqrt{g/l}$的简谐运动（simple harmonic motion）。做法只有一步：把$L$里的每一项都只保留到$\theta$、$\dot\theta$的二次项。

一般的系统也这样做。先说清条件：

- :term[约束]{id="physics.analytical-mechanics.constraint"}（constraint）都是:term[完整约束]{id="physics.analytical-mechanics.holonomic-constraint"}（holonomic constraint）和:term[理想约束]{id="physics.analytical-mechanics.ideal-constraint"}（ideal constraint）。
- 它们又都是:term[定常约束]{id="physics.analytical-mechanics.scleronomic-constraint"}（scleronomic constraint），所以各质点的位置$\vb{r}_i(q)$不显含时间。
- :term[主动力]{id="physics.analytical-mechanics.applied-force"}（applied force）都是保守力（conservative force），势能是$V(q)$。

系统有$n$个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom），$q$是$n$个:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）。速度是${\dot{\vb{r}}_i=\sum_k\frac{\partial\vb{r}_i}{\partial q_k}\dot q_k}$，所以动能是

$$
\frac12\sum_{j,k}a_{jk}(q)\,\dot q_j\dot q_k,\qquad a_{jk}=\sum_im_i\frac{\partial\vb{r}_i}{\partial q_j}\cdot\frac{\partial\vb{r}_i}{\partial q_k} .
$$

::anchor{id="def-equilibrium-position"}
系统可以一直静止在$q^0$，就说$q^0$是平衡位置（equilibrium position）。

它的条件是，在$q^0$处所有的$\frac{\partial V}{\partial q_j}$都是零。因为系统静止时，拉格朗日方程里含$\dot q$、$\ddot q$的项都是零，剩下的正是${\frac{\partial V}{\partial q_j}=0}$。反过来，它们都是零时，一直停在$q^0$就满足方程。

记${\eta=q-q^0}$，设$V$有连续的三阶偏导数。由[多元泰勒公式](lesson:math.vector-calculus.taylor-multivariable)（Taylor's formula），

$$
V(q)=V(q^0)+\frac12\sum_{j,k}V_{jk}\eta_j\eta_k+\cdots,\qquad V_{jk}=\frac{\partial^2V}{\partial q_j\,\partial q_k}(q^0) .
$$

一次项因为${\frac{\partial V}{\partial q_j}(q^0)=0}$而消失。$V_{jk}$排成的矩阵，就是势能的黑塞矩阵（Hessian matrix）。

动能本来就是$\dot\eta$的二次式。把系数$a_{jk}(q)$换成它在平衡位置的值$a_{jk}(q^0)$，舍掉的是三次以上的小量。

::anchor{id="def-small-oscillations"}
在平衡位置$q^0$附近，保留到二阶的$L_2=\frac12\dot\eta\T T\dot\eta-\frac12\eta\T V\eta$叫作小振动（small oscillations）的拉格朗日量，其中$T=\bigl(a_{jk}(q^0)\bigr)$、$V=\bigl(V_{jk}\bigr)$是常数对称矩阵（symmetric matrix），$\eta$是位移${q-q^0}$排成的列向量（column vector）。它给出的运动方程是线性的：$T\ddot\eta+V\eta=0$。

读法：$T$像质量，$V$像劲度系数。一个物块的${m\ddot x+kx=0}$，在这里写成了矩阵的样子。从这里起，$T$、$V$都指这两个矩阵。

为什么只留到二阶：常数项不影响方程，一次项在平衡位置是零，二次项一般是最低的不为零的项。$\eta$和$\dot\eta$都小时，三次以上的项一般比二次项小得多。

$T$一般是正定（positive definite）的：只要${\dot\eta\neq0}$时总有质点在动，动能就大于零。

坐标本身选得不好时会有例外。例如球面摆（spherical pendulum），用偏离竖直线的角和绕竖直线的方位角作坐标。摆球在最低点时，方位角怎么变，球都不动，$T$就不正定。换成水平位移$x$、$y$就好了。

以下都设$T$正定。

边界情况要看$V$：

- $V$正定时，平衡是稳定的：从附近轻轻出发，就一直留在附近，做小振动。
- $V$有负的特征值（eigenvalue）时，平衡不稳定。
- $V$只是半正定（positive semidefinite）、有等于零的特征值时，要看更高阶的项，见第 7 题。

倒立摆（inverted pendulum）是第二种，${L_2=\frac12ml^2\dot\eta^2+\frac12mgl\eta^2}$，方程是${\ddot\eta=\frac gl\eta}$。轻轻一碰，位移一般就按指数增长，很快不再小。所以这个近似只能描述它刚开始倒下的那一段。

### 简正坐标

[耦合振子与简正模](lesson:physics.oscillations-waves.normal-modes)里，两个物块的运动能拆成两个简正模（normal mode）的叠加。:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}更多、坐标换成摆角时，照样拆得开。

::anchor{id="thm-normal-coordinates"}
定理：设$T$正定、$V$对称，那么存在可逆的线性换元$\eta=A\Theta$，使$L_2=\frac12\sum_k\bigl(\dot\Theta_k^2-\omega_k^2\Theta_k^2\bigr)$，其中$\omega_1^2,\dots,\omega_n^2$都是实数，是方程$\det(V-\omega^2T)=0$的$n$个根（重根按重数算）；$V$正定时它们都大于零。

:::proof
**证明**：分两步。第一步把动能变成平方和。由谱定理（spectral theorem），${T=ODO\T}$，$O$是正交矩阵（orthogonal matrix），$D$是对角矩阵（diagonal matrix）。$T$正定，所以$D$的对角元都为正，可以开平方。

令${\xi=D^{1/2}O\T\eta}$，也就是${\eta=OD^{-1/2}\xi}$，则

$$
\dot\eta\T T\dot\eta=\dot\xi\T\dot\xi,\qquad \eta\T V\eta=\xi\T M\xi,\qquad M=D^{-1/2}O\T VOD^{-1/2} .
$$

$M$仍是对称矩阵。第二步再对它用一次谱定理，${M=P\Omega P\T}$，$P$是正交矩阵，$\Omega$是对角矩阵。令${\Theta=P\T\xi}$。正交变换（orthogonal transformation）不改变平方和，所以

$$
\dot\xi\T\dot\xi=\dot\Theta\T\dot\Theta,\qquad \xi\T M\xi=\Theta\T\Omega\Theta .
$$

把$\Omega$的对角元记作$\omega_k^2$，$L_2$就是要的样子。合起来，${A=OD^{-1/2}P}$。

再看这些对角元是什么。它们是$M$的特征值，都是实数，是${\det(M-\omega^2E)=0}$的根，$E$是单位矩阵（identity matrix）。因为${D^{-1/2}O\T TOD^{-1/2}=E}$，

$$
M-\omega^2E=D^{-1/2}O\T(V-\omega^2T)OD^{-1/2} .
$$

两边的行列式（determinant）只差一个不为零的因子，所以它们也正是${\det(V-\omega^2T)=0}$的根。

最后，设$V$正定。$\xi$不为零时，$\eta$也不为零，于是${\xi\T M\xi=\eta\T V\eta>0}$。所以$M$正定，特征值都为正。
:::

读法：挑好坐标以后，$L_2$里没有交叉项，各个$\Theta_k$互不相干。

$\omega_k^2$在这里只是记号。$V$不正定时，它可以是零，也可以是负数。

::anchor{id="def-normal-coordinates"}
设$T$正定，可逆的线性换元$\eta=A\Theta$使$L_2=\frac12\sum_k\bigl(\dot\Theta_k^2-\omega_k^2\Theta_k^2\bigr)$，$\Theta_1,\dots,\Theta_n$就叫作:term[简正坐标]{id="physics.analytical-mechanics.normal-coordinates"}（normal coordinates）。${\omega_k^2\ge0}$时，$\omega_k$叫作简正频率（normal frequency），指的是角频率。${\omega_k>0}$时，$\Theta_k$做简谐运动$\Theta_k=C_k\cos(\omega_kt+\varphi_k)$；只有这一个$\Theta_k$不为零的运动叫作简正模，这时所有坐标以同一个频率振动，比例由$A$的第$k$列$a^{(k)}$定出，它满足$(V-\omega_k^2T)a^{(k)}=0$。

读法：每个简正坐标管一种整齐的振法，各振各的。

为什么这样定义：$V$正定时，$n$个自由度就变成$n$个互不相干的谐振子（harmonic oscillator）。任何一次小振动，都是这些简正模的叠加。

实际计算时，不必真的去做两次换元。把${\eta=a\cos(\omega t+\varphi)}$代进${T\ddot\eta+V\eta=0}$，约去余弦，得${(V-\omega^2T)a=0}$。所以步骤是：

1. 展开到二阶，写出$T$、$V$两个矩阵。
2. 解${\det(V-\omega^2T)=0}$，得到各个频率。
3. 对每个$\omega_k^2$，解${(V-\omega_k^2T)a=0}$，得到振动的样子。

边界情况：$V$只是半正定时，会出现${\omega_k=0}$的简正坐标。它不振动，在二阶近似里是匀速变化，或者不变。例如整个系统一起平移（例 2）。

## 几何图像

![双摆的两个简正模，两根杆一样长，两个摆球一样重。左图是低频模，两根杆偏向同一边，下面的杆偏得更多；右图是高频模，上面的杆偏向右，下面的杆偏向左](double-pendulum-modes.svg)

这是例 1 的两个简正模。左边两个摆角同向，下面的摆角是上面的$\sqrt2$倍，频率较低。右边两个摆角反向，频率较高。

任何一次小振动，都是这两种样子各按自己的频率振动，再叠加起来。

:::anim{component="oscillator"}
masses: [1, 1, 1]
springs: [1, 1, 1, 1]
initial: [1, s, c]
dt: 0.01
sliders:
  - name: s
    min: -1.5
    max: 1.5
    step: 0.01
    default: 1.41
    label: |
      中间物块的初始位移$s$
  - name: c
    min: -1
    max: 1
    step: 0.1
    default: 1
    label: |
      右边物块的初始位移$c$
:::

三个相同的物块，用四根相同的弹簧连在两堵墙之间。开始时，左边的物块总是拉开$1$。解${\det(V-\omega^2T)=0}$，得到三个简正模。它们和滑块的位置对应如下：

- ${s=1.41}$、${c=1}$：几乎是$(1,\sqrt2,1)$，三个物块步调一致。
- ${s=0}$、${c=-1}$：$(1,0,-1)$，中间的不动，两边反向。
- ${s=-1.41}$、${c=1}$：几乎是$(1,-\sqrt2,1)$，中间的和两边反向。

滑块放在别处，就是几个简正模的叠加，曲线忽大忽小。

## 例题

### 例 1　双摆的小振动

两根长$l$的轻杆和两个质量$m$的摆球，一节接一节组成双摆（double pendulum）。摆角$\theta_1$、$\theta_2$都从竖直向下量起。求竖直平衡位置附近的简正频率和简正模。

**为什么想到这么做**：先写出精确的$L$，再在两个摆角都是零的地方展开到二阶，读出$T$、$V$两个矩阵。动能里$\dot\theta_1\dot\theta_2$的交叉项带着$\cos(\theta_1-\theta_2)$，到二阶只要取它在平衡位置的值$1$。

**推导**：第二个摆球的速度平方是

$$
l^2\bigl[\dot\theta_1^2+\dot\theta_2^2+2\cos(\theta_1-\theta_2)\dot\theta_1\dot\theta_2\bigr] ,
$$

势能是${-2mgl\cos\theta_1-mgl\cos\theta_2}$。展开到二阶，动能和势能（不计常数）分别是

$$
ml^2\dot\theta_1^2+\frac12ml^2\dot\theta_2^2+ml^2\dot\theta_1\dot\theta_2,\qquad mgl\theta_1^2+\frac12mgl\theta_2^2 .
$$

所以

$$
T=ml^2\begin{pmatrix}2&1\\1&1\end{pmatrix},\qquad V=mgl\begin{pmatrix}2&0\\0&1\end{pmatrix}.
$$

记${\omega_0^2=\frac gl}$。${\det(V-\omega^2T)=0}$约去公因子，得

$$
(2\omega_0^2-2\omega^2)(\omega_0^2-\omega^2)-\omega^4=0,\qquad \sqrt2(\omega_0^2-\omega^2)=\pm\omega^2 .
$$

取正号得${\omega^2=(2-\sqrt2)\omega_0^2}$，取负号得${\omega^2=(2+\sqrt2)\omega_0^2}$。

再求简正模。${(V-\omega^2T)a=0}$的第二行是${-\omega^2a_1+(\omega_0^2-\omega^2)a_2=0}$。所以低频模的$\frac{a_2}{a_1}$是$\sqrt2$，高频模的是$-\sqrt2$。

和一根同样长的单摆比，两根杆往一边摆时慢一些，角频率约是它的 0.77 倍。两根杆反着摆时快得多，约是它的 1.85 倍。

### 例 2　三原子线性分子

三个原子排成一条直线，两头的质量都是$m$，中间的是$M$。相邻两个之间是劲度系数（spring constant）为$k$的弹簧。只看沿这条直线的振动。

求简正频率，并说明频率为零的那个:term[简正坐标]{id="physics.analytical-mechanics.normal-coordinates"}是什么。

**为什么想到这么做**：三个原子都能沿直线动，有三个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}，用三个位移$x_1$、$x_2$、$x_3$作坐标。没有墙，整个分子一起平移时势能不变，可以预料有一个零频率。

**推导**：动能和势能分别是

$$
\frac12m\dot x_1^2+\frac12M\dot x_2^2+\frac12m\dot x_3^2,\qquad \frac12k(x_2-x_1)^2+\frac12k(x_3-x_2)^2 ,
$$

本来就是二次式。于是

$$
\begin{aligned}
\det(V-\omega^2T)&=\begin{vmatrix}k-m\omega^2&-k&0\\-k&2k-M\omega^2&-k\\0&-k&k-m\omega^2\end{vmatrix}\\
&=\omega^2(k-m\omega^2)\bigl(Mm\omega^2-kM-2km\bigr)=0 .
\end{aligned}
$$

三个根，各对应一种运动：

- ${\omega_1=0}$，形状是$(1,1,1)$。整个分子一起平移，没有回复力（restoring force）。它的简正坐标正比于质心（center of mass）的坐标，匀速变化。
- ${\omega_2=\sqrt{\frac km}}$，简正模是$(1,0,-1)$。中间的原子不动，两边对称地伸缩。
- ${\omega_3=\sqrt{\frac km\bigl(1+\frac{2m}{M}\bigr)}}$，简正模是$\bigl(1,-\frac{2m}{M},1\bigr)$。两边的原子往一个方向，中间的往反方向，质心不动。

现在回答开头的问题。两个不为零的频率之比是$\sqrt{1+\frac{2m}M}$，$k$约掉了，所以不用知道弹簧有多硬。二氧化碳的${\frac mM=\frac{16}{12}}$，

$$
\frac{\omega_3}{\omega_2}=\sqrt{1+\frac{32}{12}}\approx1.91 .
$$

实测是 1.7 到 1.8，算出来的高了一成左右。这么简单的模型，能到这个地步已经不错。真实的分子里，一根键伸长会牵动另一根，这里没有算。

## 常见误区

- 「展开时，动能的系数也要对$\eta$展开到二阶。」动能本来就是$\dot\eta$的二次式，系数取平衡位置的值就够了。系数里含$\eta$的修正，乘上$\dot\eta$的二次式，就是三阶以上的小量。
- 「简正模就是让每个坐标单独动。」一般是几个坐标按固定的比例一起动。例 1 里单独拉开上面的摆，两个简正模都会被激发。
- 「只要找到平衡位置，附近就是小振动。」平衡还要稳定，$V$要正定。倒立摆在平衡位置附近不振动，而是倒下。
- 「分别求出$T$和$V$的特征值，就能算出简正频率。」两个矩阵一般没有共同的特征向量（eigenvector），要一起放进${\det(V-\omega^2T)=0}$。$T$是单位矩阵的倍数时就简单了，$\omega^2$是$V$的特征值除以那个倍数。
