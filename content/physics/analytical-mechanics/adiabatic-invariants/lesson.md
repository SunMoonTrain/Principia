---
id: physics.analytical-mechanics.adiabatic-invariants
title: |
  浸渐不变量
goal: |
  会说明参数缓慢变化时作用量近似不变，并用它分析摆长缓慢变短的单摆。
prerequisites: [physics.analytical-mechanics.action-angle-variables]
minutes: 36
summary: |
  参数缓慢变化时，作用量变量$I$几乎不变，能量却会变。
status: reviewed
proofPolicy: sketch
---

## 这一节要回答的问题

单摆的绳穿过悬点处的小孔，有人捏住上端往上拉，摆长变成原来的四分之一。

慢慢地拉，不管从哪一刻开始，摆动的能量都变成差不多同一个倍数。猛地一拉，结果却要看拉的那一刻，摆球正在哪里。最后的摆长一样，为什么慢慢拉就不挑时刻？摆动的能量在变，又是什么没有变？

## 讲解

### 浸渐不变量

先看一个更简单的例子。弹簧振子的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian）是

$$
H=\frac{p^2}{2m}+\frac12m\omega^2q^2 .
$$

弹簧在慢慢变硬，角频率从$\omega_0$缓慢地增加到$3\omega_0$。数值计算显示（几何图像里的动画），能量大约变成了 3 倍，$\frac{E}{\omega}$却几乎不变。它正是:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}（action variable）$I$。

变得越慢，$\frac{E}{\omega}$的改变越小。变得快了，它一般就明显地变。变多少，还取决于变化开始时，振子走到了哪个相位。

::anchor{id="def-adiabatic-invariant"}
设哈密顿量$H(q,p;\lambda)$含一个参数，它按$\lambda=\Lambda(\varepsilon t)$随时间变化，$0\le t\le\frac{1}{\varepsilon}$，$\Lambda$是取定的光滑函数，$\varepsilon>0$。如果某个量在整个过程中的改变量随$\varepsilon\to0$趋于零，它就叫作:term[浸渐不变量]{id="physics.analytical-mechanics.adiabatic-invariant"}（adiabatic invariant）。

读法：参数从头到尾变多少是定好的，只是变得越来越慢。慢到极限，这个量就一点不变了。

为什么这样定义：$H$显含时间，能量不守恒，

$$
\dv{E}{t}=\frac{\partial H}{\partial t}=\frac{\partial H}{\partial\lambda}\,\dot\lambda .
$$

$\dot\lambda$是$\varepsilon$的量级，变得很慢。可是过程要持续$\frac1\varepsilon$那么久，累积起来的改变不小。浸渐不变量不一样，变得越慢，从头到尾的总改变越小。

反例：能量就不是。弹簧变硬以后，不管变得多慢，能量都变成大约 3 倍。

边界情况：参数突然改变时，这个定义什么也没说。那时$I$一般也会变，见第 6 题。

### 作用量变量是浸渐不变量

参数在变时，$I$要按「此刻」来算。把$\lambda$固定在此刻的值，过此刻的相点有一条闭合的:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}（phase trajectory），用它来算${I=\frac{1}{2\pi}\oint p\,\dd q}$。

::anchor{id="thm-adiabatic"}
定理：设系统只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom），$H$足够光滑，参数照上面的方式变化。又设在整个过程中，把参数固定在任何一刻的值，运动都是周期的，周期不超过一个和$\varepsilon$无关的数。那么:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}$I=\frac{1}{2\pi}\oint p\,\dd q$是:term[浸渐不变量]{id="physics.analytical-mechanics.adiabatic-invariant"}。

读法：参数慢慢变，相轨道的形状跟着慢慢变。它圈住的面积却几乎不变。

:::proof
**证明思路**：把$I$看成$E$和$\lambda$的函数。沿着运动，

$$
\dv{I}{t}=\frac{\partial I}{\partial E}\,\frac{\partial H}{\partial\lambda}\,\dot\lambda+\frac{\partial I}{\partial\lambda}\,\dot\lambda .
$$

第一个偏导数[已经证明过](lesson:physics.analytical-mechanics.action-angle-variables#thm-period)，${\frac{\partial I}{\partial E}=\frac{T}{2\pi}}$。

再求第二个。固定$q$和$E$，把${H(q,p;\lambda)=E}$对参数求导。因为${\frac{\partial H}{\partial p}=\dot q}$，得到

$$
\frac{\partial p}{\partial\lambda}=-\frac{1}{\dot q}\,\frac{\partial H}{\partial\lambda} .
$$

所以

$$
\frac{\partial I}{\partial\lambda}=-\frac{1}{2\pi}\oint\frac{\partial H}{\partial\lambda}\,\dd t=-\frac{T}{2\pi}\Bigl\langle\frac{\partial H}{\partial\lambda}\Bigr\rangle ,
$$

$\langle\ \rangle$表示参数固定时，沿相轨道走一圈的时间平均。代进去：

$$
\dv{I}{t}=\frac{T}{2\pi}\,\dot\lambda\,\Bigl(\frac{\partial H}{\partial\lambda}-\Bigl\langle\frac{\partial H}{\partial\lambda}\Bigr\rangle\Bigr) .
$$

括号里是$\frac{\partial H}{\partial\lambda}$偏离自己平均值的部分。它在一个周期里有正有负，平均是零。

$\dot\lambda$是$\varepsilon$的量级，在一个周期里又几乎不变。所以走一圈，$I$的净改变是$\varepsilon^2$的量级。一共大约走$\frac1\varepsilon$圈，总改变是$\varepsilon$的量级，随${\varepsilon\to0}$趋于零。

严格的证明还要估计每一圈的误差，说明它们累积起来也不大。这里不展开。
:::

这也说明了多慢才算「缓慢」：要和周期比。参数在一个周期里的相对变化，大约是$\frac{|\dot\lambda|\,T}{|\lambda|}$，它必须很小。周期越长，就得变得越慢。

边界情况：周期要是越变越长，没有上限，定理的条件就不满足。单摆的绳一直拉下去会怎样，见第 8 题。

## 几何图像

![两条相轨道画在同一个 (q, p) 平面上。虚线是圆，标着开始 ω = 1。实线是椭圆，左右窄、上下高，标着缓慢变到 ω = 3。两者的中心都在原点，围成的面积相同](equal-area-ellipses.svg)

取${m=1}$，谐振子的角频率从$1$缓慢变到$3$。开始时，:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}是半径为$1$的圆。最后是瘦高的椭圆，横的半轴缩成$\frac{1}{\sqrt3}$，竖的半轴伸长到$\sqrt3$。

两者围成的面积都是$\pi$，$2\pi I$没有变。能量${E=\omega I}$却变成了 3 倍。

:::anim{component="phase-portrait"}
system: { q: "p", p: "-(3 - 2*exp(-s*t))^2*q" }
range: { q: [-1.3, 1.3], p: [-2.7, 2.7] }
dt: 0.005
initial:
  - [1, 0]
  - [0, 1]
sliders:
  - name: s
    min: 0.02
    max: 3
    step: 0.02
    default: 0.1
    label: |
      变化的快慢$\varepsilon$
:::

这里的${\omega(t)=3-2e^{-\varepsilon t}}$从$1$增加到$3$。两条轨迹开始时能量相同，相位差四分之一周期。拖动$\varepsilon$，等到$\omega$不再变，看两条轨迹落在哪里：

- $\varepsilon$小时（默认$0.1$），它们几乎落在同一个瘦高的椭圆上，和上图一样。$\varepsilon$越小，两个椭圆越接近。
- $\varepsilon$在$2$以上时，它们落在大小不同的两个椭圆上，面积也不再是$\pi$。变得太快，$I$就变了，变多少要看相位。

速度调到$4\times$，看得快一些。

## 例题

### 例 1　摆长缓慢变短的单摆

单摆的绳从悬点处的小孔里被缓慢地往上拉，摆长从$l_0$变到$l$，摆角一直很小。摆动的能量从当时的最低点算起。它和振幅怎样变？摆长变成$\frac{l_0}{4}$时，各变成几倍？

**为什么想到这么做**：摆长是缓慢变化的参数。振幅小时，单摆是谐振子，:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}等于摆动的能量除以角频率，它是:term[浸渐不变量]{id="physics.analytical-mechanics.adiabatic-invariant"}。

[能量函数与能量守恒](lesson:physics.analytical-mechanics.energy-function)第 8 题算过拉绳的力做的功。这里换一条路，不用算力。

**推导**：摆角记作$\phi$，免得和:term[角变量]{id="physics.analytical-mechanics.angle-variable"}（angle variable）混淆。动能里，拉绳带来的$\frac12m\dot l^2$只依赖时间，不影响方程，略去。于是

$$
H=\frac{p^2}{2ml^2}-mgl\cos\phi\approx\frac{p^2}{2ml^2}+\frac12mgl\phi^2-mgl .
$$

最后一项也只依赖时间，不改变:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}的形状。前两项是一个谐振子，$ml^2$相当于质量，$mgl$相当于劲度系数。所以

$$
\omega=\sqrt{\frac{mgl}{ml^2}}=\sqrt{\frac gl},\qquad E_{\mathrm{osc}}=\frac12mgl\phi_0^2 ,
$$

$E_{\mathrm{osc}}$是摆动的能量，$\phi_0$是振幅。${I=\frac{E_{\mathrm{osc}}}{\omega}}$不变，所以

$$
E_{\mathrm{osc}}\propto\omega\propto l^{-1/2},\qquad \phi_0^2=\frac{2E_{\mathrm{osc}}}{mgl}\propto l^{-3/2},\qquad \phi_0\propto l^{-3/4} .
$$

摆长变成$\frac{l_0}{4}$时，$\omega$变成 2 倍，摆动的能量也变成 2 倍，振幅变成${4^{3/4}\approx2.83}$倍。

拉绳的人做的功分成两份。一份把摆球提高，一份增加了摆动的能量。整个过程没有解一次运动方程。

现在回答开头的问题。没有变的是$I$，也就是相轨道圈住的面积。慢慢拉时，拉过一小段，摆球已经来回了许多趟。各个相位都轮到过，相位的影响就平均掉了。

猛地一拉，只碰上一个相位，没有机会平均。$I$变不变、变多少，全看那一刻。

### 例 2　墙缓慢移动的盒子

质量是$m$的粒子在长$L$的盒子里来回弹。一面墙以很小的速度$u$向里推，$L$缓慢变小。粒子的速率$v$怎样随$L$变？再直接用碰撞验证。

**为什么想到这么做**：[作用量-角变量](lesson:physics.analytical-mechanics.action-angle-variables)例 1 算过，盒子里的粒子有

$$
I=\frac{L}{\pi}\sqrt{2mE}=\frac{mvL}{\pi} .
$$

$L$是缓慢变化的参数。$u$远小于$v$时，变化就算缓慢，$I$不变给出答案。

**推导**：$\frac{mvL}{\pi}$不变，所以$vL$不变。盒子压缩到一半，速率加倍，能量变成 4 倍。

再直接验证。粒子碰到以速度$u$迎面而来的墙，弹回时速率增加$2u$。它大约每隔$\frac{2L}{v}$碰一次这面墙，所以

$$
\dv{v}{t}=2u\cdot\frac{v}{2L}=\frac{uv}{L},\qquad \dv{L}{t}=-u .
$$

两式相除，${\frac{\dd v}{v}=-\frac{\dd L}{L}}$，即$vL$不变，和:term[浸渐不变量]{id="physics.analytical-mechanics.adiabatic-invariant"}给出的一样。粒子多出的能量，来自推墙的人做的功。

## 常见误区

- 「:term[浸渐不变量]{id="physics.analytical-mechanics.adiabatic-invariant"}是守恒量。」它一般只是近似不变，变化越慢越准。参数以有限的快慢变化时，一般会有一点改变。
- 「参数变得慢，能量也就几乎不变。」能量照样会变，而且变化不小。弹簧变硬，频率变成 3 倍，能量也变成约 3 倍。
- 「只要变化慢就行，慢多少都无所谓。」要和周期比，参数在一个周期里的相对变化必须很小。同样的快慢，对摆得快的摆算慢，对摆得慢的摆就不一定。
- 「参数突然改变时，:term[作用量变量]{id="physics.analytical-mechanics.action-variable"}也不变。」突然改变时，位置和动量来不及变，$I$要按新的$H$重新计算，一般会变。变多少还取决于当时的相位（第 6 题）。
