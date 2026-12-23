---
id: physics.oscillations-waves.nonlinear-oscillators
title: |
  非线性振动
goal: |
  会分析大振幅单摆和杜芬振子，并说明非线性振动的频率为什么依赖于振幅。
prerequisites: [physics.oscillations-waves.pendulums, math.ode.nonlinear-systems, physics.oscillations-waves.oscillation-energy, math.calculus.substitution]
minutes: 36
summary: |
  回复力不是线性的，周期一般随振幅变；大振幅单摆$T=4\sqrt{l/g}\,K\bigl(\sin\frac{\theta_0}2\bigr)$。
status: reviewed
---

## 这一节要回答的问题

一根 1 米长的轻杆，一头装在转轴上，一头固定着小球。小球垂在下面，轻轻一推，来回摆一次约 2 秒。现在把小球举到几乎正上方，离竖直只差 1 度，再松手。它来回一次要几秒、几十秒，还是几分钟？

弹簧振子没有这个问题：只要弹簧没有拉过头，拉开多远，来回一次的时间都一样。为什么弹簧是这样，摆却不是？

## 讲解

### 频率为什么依赖振幅

::anchor{id="def-nonlinear-oscillation"}
质点在平衡位置两侧来回运动，:term[回复力]{id="physics.oscillations-waves.restoring-force"}（restoring force）却不和位移成正比，这样的振动叫作:term[非线性振动]{id="physics.oscillations-waves.nonlinear-oscillation"}（nonlinear oscillation）。

读法：拉开的距离变为 2 倍，往回拉的力却不一定变为 2 倍。

为什么这样定义：线性回复力的方程${m\ddot x=-kx}$有一个特别的性质，解乘上任何常数仍是解。所以:term[振幅]{id="physics.oscillations-waves.amplitude"}（amplitude）变了，:term[周期]{id="physics.oscillations-waves.period"}（period）不变，见[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)。回复力不是线性的，这个性质就没有了，周期一般随振幅变化。

边界情况：光滑的回复力，在平衡位置$x_0$附近一般近似是线性的。只要一次项不为零，也就是${U''(x_0)>0}$，振幅很小的非线性振动就近似是:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}（simple harmonic motion），见[简谐运动的能量与小振动](lesson:physics.oscillations-waves.oscillation-energy#thm-small-oscillation)。一次项为零时会怎样，见第 8 题。

::anchor{id="thm-period-energy"}
定理：质点沿直线运动，势能$U(x)$连续，除有限个点外可导，机械能（mechanical energy）为$E$。它在${x_1<x_2}$之间来回：${U(x_1)=U(x_2)=E}$，两点之间${U<E}$，$U'(x_1)$、$U'(x_2)$都存在且不为零。那么周期是${T(E)=\sqrt{2m}\int_{x_1}^{x_2}\frac{\dd x}{\sqrt{E-U(x)}}}$。

读法：$E$比$U$高出越多，那里走得越快。把一路上的时间加起来，再算上回来的一趟，就是周期。

:::proof
**证明思路**：由机械能守恒（conservation of mechanical energy），${\frac12m\dot x^2+U(x)=E}$。从$x_1$走到$x_2$时，

$$
\dot x=\sqrt{\frac2m\bigl(E-U(x)\bigr)} .
$$

这一趟用时$\int_{x_1}^{x_2}\frac{\dd x}{\dot x}$，回来的一趟用时相同，相加就是$T(E)$。

端点$x_i$处，势能的导数不为零，$E-U$就和${\lvert x-x_i\rvert}$同阶。被积函数和$\lvert x-x_i\rvert^{-1/2}$同阶。和[单摆与复摆](lesson:physics.oscillations-waves.pendulums#thm-large-amplitude)里的道理一样，这个反常积分（improper integral）收敛。
:::

周期和振幅的关系，就藏在$U$的形状里。例如${U=c\lvert x\rvert^n}$，其中${c>0}$，${n\ge1}$。振幅为$A$时，${E=cA^n}$。换元${x=Au}$，得

$$
T=\sqrt{\frac{2m}c}\,A^{1-n/2}\int_{-1}^1\frac{\dd u}{\sqrt{1-\lvert u\rvert^n}} .
$$

被积函数在两端无界，要先在去掉两端一小段的闭区间上换元，再取极限。

所以周期和$A^{1-n/2}$成正比。${n=2}$是弹簧，指数正好是 0，周期和振幅无关。$n$是别的数时，指数不是 0，周期就随振幅变。

### 大振幅单摆

::anchor{id="thm-pendulum-period"}
定理：:term[振幅]{id="physics.oscillations-waves.amplitude"}为$\theta_0$（${0<\theta_0<\pi}$，超过$\frac\pi2$时摆线换成质量不计的硬杆）的:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}（simple pendulum），:term[周期]{id="physics.oscillations-waves.period"}是${T=4\sqrt{\frac lg}\,K(q)}$，其中${q=\sin\frac{\theta_0}2}$，${K(q)=\int_0^{\pi/2}\frac{\dd u}{\sqrt{1-q^2\sin^2u}}}$。展开得${T=T_0\bigl(1+\frac{\theta_0^2}{16}+\frac{11\theta_0^4}{3072}+\cdots\bigr)}$，${T_0=2\pi\sqrt{\frac lg}}$是小振幅时的周期。${\theta_0\to\pi}$时${T\to\infty}$。

读法：摆得越开，来回一次越久。小振幅公式里的$2\pi$换成了$4K(q)$，它随振幅变大。

为什么要换成硬杆：从高过转轴的地方由静止放开，重力沿线的分力指向转轴，线就松了。

:::proof
**证明思路**：由[单摆与复摆](lesson:physics.oscillations-waves.pendulums#thm-large-amplitude)，

$$
T=4\sqrt{\frac l{2g}}\int_0^{\theta_0}\frac{\dd\theta}{\sqrt{\cos\theta-\cos\theta_0}} .
$$

根号里的差是${\cos\theta-\cos\theta_0=2\bigl(q^2-\sin^2\frac\theta2\bigr)}$。作换元${\sin\frac\theta2=q\sin u}$，见[换元积分法](lesson:math.calculus.substitution#thm-substitution-definite)。这时

$$
\sqrt{q^2-\sin^2\frac\theta2}=q\cos u,\qquad \dd\theta=\frac{2q\cos u}{\sqrt{1-q^2\sin^2u}}\,\dd u .
$$

两个$q\cos u$约掉，就得到$4\sqrt{\frac lg}\,K(q)$。

原来的被积函数在$\theta_0$处无界，所以要先在$[0,\theta_1]$（${\theta_1<\theta_0}$）上换元。换元后的被积函数在$\bigl[0,\frac\pi2\bigr]$上连续。再令${\theta_1\to\theta_0}$，$u$的上限就趋于$\frac\pi2$。[反常积分就是这个极限](lesson:math.calculus.improper-unbounded#def-improper-unbounded)。

再看展开。由泰勒公式（Taylor's formula），

$$
\frac1{\sqrt{1-q^2\sin^2u}}=1+\frac12q^2\sin^2u+\frac38q^4\sin^4u+\cdots .
$$

逐项积分，得

$$
K(q)=\frac\pi2\Bigl(1+\frac{q^2}4+\frac{9q^4}{64}+\cdots\Bigr) .
$$

再把${q^2=\sin^2\frac{\theta_0}2}$按$\theta_0$展开，代进去。最后，${q\to1}$时，被积函数在$\frac\pi2$附近像$\frac1{\cos u}$，积分趋于无穷。
:::

$K(q)$叫作第一类完全椭圆积分（complete elliptic integral of the first kind）。${0<q<1}$时，它的被积函数没有初等的原函数，这里不证。可是这个函数在整个区间上有界、光滑，数值积分很容易算准。

现在可以回答开头的问题。取${l=1.00\,\mathrm m}$，${g=9.80\,\mathrm{m/s^2}}$，${\theta_0=179^\circ}$。数值积分得${K\approx6.128}$，所以

$$
T=4\sqrt{\frac{1.00}{9.80}}\times6.128\,\mathrm s\approx7.83\,\mathrm s .
$$

还不到 8 秒，是轻轻摆动时的 3.9 倍。多出来的时间，大多花在正上方附近，那里走得极慢。松手的地方离正上方越近，周期越长，而且没有上限，只是长得很慢（第 5 题）。

### 杜芬振子

::anchor{id="def-duffing"}
运动方程为${\ddot x+\omega_0^2x+\varepsilon x^3=0}$（${\omega_0>0}$）的振子叫作:term[杜芬振子]{id="physics.oscillations-waves.duffing-oscillator"}（Duffing oscillator）。${\varepsilon>0}$时，:term[回复力]{id="physics.oscillations-waves.restoring-force"}随偏离增长得比线性快，叫作硬弹簧（hardening spring）。${\varepsilon<0}$时增长得比线性慢，叫作软弹簧（softening spring）。

读法：$\varepsilon$的正负说的是，弹簧越拉越硬，还是越拉越软。

为什么这样定义：左右对称的回复力，在${x=0}$处展开，第一项是线性的，下一项一般就是$x^3$。所以杜芬振子是最简单的、左右对称的非线性振子。

:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}就近似是一个软弹簧。由${\sin\theta\approx\theta-\frac{\theta^3}6}$，它的方程近似为

$$
\ddot\theta+\omega_0^2\theta-\frac{\omega_0^2}6\theta^3=0 .
$$

边界情况：${\varepsilon<0}$时，偏离超过$\frac{\omega_0}{\sqrt{\lvert\varepsilon\rvert}}$，力反而向外推。能量足够大的质点，就不再来回振动。

有的方程还加上阻尼和随时间重复的驱动力，有的让线性项的系数为负（两个势阱）。它们通常也叫杜芬振子。

::anchor{id="thm-duffing"}
定理：杜芬振子以:term[振幅]{id="physics.oscillations-waves.amplitude"}$A$振动，${\lvert\varepsilon\rvert A^2\ll\omega_0^2}$时，:term[角频率]{id="physics.oscillations-waves.angular-frequency"}（angular frequency）是${\omega\approx\omega_0+\frac{3\varepsilon A^2}{8\omega_0}}$。

读法：:term[频率]{id="physics.oscillations-waves.frequency"}（frequency）改变多少，和振幅的平方成正比。硬弹簧振幅越大，振得越快。软弹簧振幅越大，振得越慢。

:::proof
**证明思路**：单位质量的势能是$\frac12\omega_0^2x^2+\frac14\varepsilon x^4$。用上面的:term[周期]{id="physics.oscillations-waves.period"}公式（取${m=1}$），再用${A^4-x^4=(A^2-x^2)(A^2+x^2)}$，得

$$
T=4\int_0^A\frac{\dd x}{\sqrt{A^2-x^2}\,\sqrt{\omega_0^2+\frac\varepsilon2(A^2+x^2)}} .
$$

第二个根号按小量$\delta$展开，

$$
\frac1{\sqrt{\omega_0^2+\delta}}\approx\frac1{\omega_0}\Bigl(1-\frac\delta{2\omega_0^2}\Bigr),\qquad \delta=\frac\varepsilon2(A^2+x^2) .
$$

余下两个积分用换元${x=A\sin u}$算出，右端的一小段同样先去掉，再取极限：

$$
\int_0^A\frac{\dd x}{\sqrt{A^2-x^2}}=\frac\pi2,\qquad \int_0^A\frac{x^2\,\dd x}{\sqrt{A^2-x^2}}=\frac{\pi A^2}4 .
$$

合起来，

$$
T\approx\frac{2\pi}{\omega_0}\Bigl(1-\frac{3\varepsilon A^2}{8\omega_0^2}\Bigr) .
$$

由${\omega=\frac{2\pi}T}$即得。
:::

变的不只是快慢。非线性振子的$x(t)$也不再是一条余弦曲线，里面多了什么，见第 6 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3.1], y: [0.9, 2.2] }
functions:
  - expr: "sum(j, 0, 199, 1/sqrt(1 - sin(x/2)^2*sin((j + 0.5)*pi/400)^2))/200"
    label: |
      精确值$\frac2\pi K\bigl(\sin\frac{\theta_0}2\bigr)$
  - expr: "1 + x^2/16"
    label: |
      展开到$\theta_0^2$
  - expr: "1 + x^2/16 + 11*x^4/3072"
    label: |
      展开到$\theta_0^4$
:::

横轴是:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}的:term[振幅]{id="physics.oscillations-waves.amplitude"}$\theta_0$（弧度）。纵轴是:term[周期]{id="physics.oscillations-waves.period"}和小振幅周期之比$\frac T{T_0}$。蓝线是数值积分算出的精确值，橙线、绿线是展开到$\theta_0^2$、$\theta_0^4$的近似。

振幅不到 1 弧度时，三条线几乎重合。$\theta_0$接近$\pi$时，精确值无限增大，任何有限项的展开都跟不上。

## 例题

### 例 1　摆到水平的单摆

:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}从水平位置（${\theta_0=90^\circ}$）由静止放开，它的:term[周期]{id="physics.oscillations-waves.period"}是:term[振幅]{id="physics.oscillations-waves.amplitude"}很小时的周期$T_0$的多少倍？取单位使${\frac lg=1}$，周期是多少？

**为什么想到这么做**：直接用定理，${q=\sin45^\circ=\frac1{\sqrt2}}$，要算的是$K\bigl(\frac1{\sqrt2}\bigr)$。被积函数$\frac1{\sqrt{1-\frac12\sin^2u}}$在$\bigl[0,\frac\pi2\bigr]$上光滑，数值积分即可。

**推导**：数值积分得${K\bigl(\frac1{\sqrt2}\bigr)\approx1.8541}$，所以${\frac T{T_0}=\frac2\pi K\approx1.180}$。展开到$\theta_0^2$，只给出$1.154$。

${\frac lg=1}$时${T=4K\approx7.416}$，正是[非线性系统与线性化](lesson:math.ode.nonlinear-systems)第 8 题数值算出的那个数。换成${l=1.00\,\mathrm m}$、${g=9.80\,\mathrm{m/s^2}}$，${T\approx2.369\,\mathrm s}$，和[单摆与复摆](lesson:physics.oscillations-waves.pendulums)例 2 一致。

从水平放开已经是很大的摆动，周期也只长了不到两成。

### 例 2　把单摆当作软弹簧

用:term[杜芬振子]{id="physics.oscillations-waves.duffing-oscillator"}的:term[频率]{id="physics.oscillations-waves.frequency"}公式，估计:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}的:term[角频率]{id="physics.oscillations-waves.angular-frequency"}怎样随:term[振幅]{id="physics.oscillations-waves.amplitude"}变化，并和大振幅单摆的展开比较。

**为什么想到这么做**：由${\sin\theta\approx\theta-\frac{\theta^3}6}$，单摆近似是${\varepsilon=-\frac{\omega_0^2}6}$的杜芬振子，振幅${A=\theta_0}$。

**推导**：代入频率公式，

$$
\omega\approx\omega_0+\frac3{8\omega_0}\Bigl(-\frac{\omega_0^2}6\Bigr)\theta_0^2=\omega_0\Bigl(1-\frac{\theta_0^2}{16}\Bigr) .
$$

:term[周期]{id="physics.oscillations-waves.period"}是${T=\frac{2\pi}\omega\approx T_0\bigl(1+\frac{\theta_0^2}{16}\bigr)}$，和定理展开到$\theta_0^2$的式子相同。分析力学的[作用量-角变量](lesson:physics.analytical-mechanics.action-angle-variables)第 5 题，得到的也是它。

三种办法结果相同。单摆摆得越开，来回一次越久，原因是:term[回复力]{id="physics.oscillations-waves.restoring-force"}跟不上偏离的增长。

## 常见误区

- 「:term[单摆]{id="physics.oscillations-waves.simple-pendulum"}的:term[周期]{id="physics.oscillations-waves.period"}$2\pi\sqrt{l/g}$对任何摆角都成立。」它只在摆角小时近似成立，摆到水平时，周期要长约$18\%$。
- 「非线性振子的周期总比同样的线性振子长。」软弹簧（如单摆）的周期随:term[振幅]{id="physics.oscillations-waves.amplitude"}变长，硬弹簧的随振幅变短。
- 「非线性振子做的是:term[频率]{id="physics.oscillations-waves.frequency"}随振幅变化的:term[简谐运动]{id="physics.oscillations-waves.simple-harmonic-motion"}。」它做周期运动，$x(t)$却不是余弦函数。例如把${x=A\cos\omega t}$代进:term[杜芬振子]{id="physics.oscillations-waves.duffing-oscillator"}的方程，$\omega$不论取多少，两边都对不上。
