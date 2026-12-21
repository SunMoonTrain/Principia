---
id: math.pde.energy-method
title: |
  能量方法
goal: |
  会用能量方法证明波动方程和热方程的初边值问题的解唯一，并说明解怎样连续地依赖于初值。
prerequisites: [math.pde.well-posedness]
minutes: 27
summary: |
  证明两解之差的一个非负积分不增，得解唯一、连续地依赖于初值。
status: reviewed
---

## 这一节要回答的问题

[弦振动与简正模](lesson:math.pde.string-modes)用:term[级数]{id="math.calculus.series"}（series）写出了两端固定的弦的一个解，怎么知道没有别的解？杆的初温和两端的温度给定以后，杆里的温度是不是也只有一种？不把解写出来，能不能直接由方程证明解只有一个，而且初值差得少，解也差得少？

## 讲解

### 弦的能量

两端固定的弦，没有外力对它做功，动能加势能应当不变。斜率很小时，长$\Delta x$的一小段，动能是$\frac12u_t^2\Delta x$乘线密度（linear density），势能是$\frac12u_x^2\Delta x$乘张力（[波的能量与能流](lesson:physics.oscillations-waves.wave-energy#thm-string-energy)）。张力除以线密度是$c^2$，两者之和除以线密度，就是$\frac12\bigl(u_t^2+c^2u_x^2\bigr)\Delta x$。

::anchor{id="def-string-energy"}
弦$0\le x\le L$的位移是$u(x,t)$，波速是$c$，$E(t)=\frac12\int_0^L\bigl(u_t^2+c^2u_x^2\bigr)\dd x$叫作弦的能量（energy of the string）；斜率很小时，它是动能加势能（以$u=0$时为零）除以线密度。

为什么这样定义：除以线密度，就只含方程里的$c$。边界情况：$E(t)=0$时，被积函数（integrand）连续、不小于零，只能处处为零（[定积分的性质](lesson:math.calculus.integral-properties#thm-positive-integral)），$u_t=u_x=0$，弦静止、拉直；它停在哪个高度，$E$看不出来，要靠端点的条件。

::anchor{id="thm-string-energy"}
**定理 1**　设$u$在$0\le x\le L$、$t\ge0$上二阶偏导数（second-order partial derivative）连续，满足:term[波动方程]{id="math.pde.wave-equation"}（wave equation）$u_{tt}=c^2u_{xx}$和$u(0,t)=u(L,t)=0$，则对一切$t\ge0$，弦的能量$E(t)=E(0)$。

:::proof
**证明**：像推机械能守恒那样，方程两边乘速度$u_t$。由乘积法则（product rule）和施瓦茨定理（Schwarz's theorem，$u_{xt}=u_{tx}$），

$$
\Bigl[\frac12\bigl(u_t^2+c^2u_x^2\bigr)\Bigr]_t=u_tu_{tt}+c^2u_xu_{xt}=c^2\bigl(u_tu_{xx}+u_{tx}u_x\bigr)=c^2(u_tu_x)_x .
$$

在$[0,L]\times[0,t_1]$上积分，由富比尼定理（Fubini's theorem，见[二重积分](lesson:math.vector-calculus.double-integrals#thm-fubini)），左边先对$t$积，右边先对$x$积：

$$
E(t_1)-E(0)=c^2\int_0^{t_1}\bigl[u_tu_x\bigr]_{x=0}^{x=L}\dd t .
$$

两端$u$恒为$0$，所以那里$u_t=0$，右边是$0$。
:::

$-c^2u_tu_x$乘上线密度，就是:term[能流]{id="physics.oscillations-waves.energy-flux"}（energy flux）：能量的变化等于从两端净流进来的，[波的能量与能流](lesson:physics.oscillations-waves.wave-energy#thm-energy-continuity)、[场的拉格朗日表述](lesson:physics.analytical-mechanics.field-lagrangian#thm-energy-continuity)里是同一个等式。边界情况：端点被外力来回推动时，右边一般不为零，乘上线密度就是外力做的功。

### 解唯一

::anchor{id="thm-wave-unique"}
**定理 2**　对:term[初边值问题]{id="math.pde.initial-boundary-value-problem"}（initial-boundary value problem）$u_{tt}=c^2u_{xx}+f$，给定$f$、两端的$u(0,t)$、$u(L,t)$和初始条件（initial condition）$u(x,0)$、$u_t(x,0)$，在$0\le x\le L$、${t\ge0}$上二阶偏导数连续的解至多一个。

:::proof
**证明**：设$u_1$、$u_2$都是这样的解。由:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle），$w=u_1-u_2$满足$w_{tt}=c^2w_{xx}$，两端恒为$0$，$w(x,0)=w_t(x,0)=0$；于是$w_x(x,0)=0$，$w$的能量$E(0)=0$。由定理 1，$E(t)=0$，所以$w_t$、$w_x$处处为零，$w$是常数；它在端点是$0$，所以$w=0$。
:::

不写出解，就知道只有一个：[弦振动与简正模](lesson:math.pde.string-modes#thm-string-series)的定理给出的:term[级数]{id="math.calculus.series"}，就是唯一的解（$t<0$时看$u(x,-t)$）。振子也这样证（[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)），静电学的版本是[唯一性定理与镜像法](lesson:physics.electromagnetism.images-uniqueness)第 6 题。边界情况：少了右端的条件就不行，$0\le t\le\frac Lc$时，$u=\max(0,x+ct-L)^3$（从右端送进来的波）的二阶偏导数连续，满足$u_{tt}=c^2u_{xx}$、$u(0,t)=0$，初值和$u=0$一样是零。

### 连续依赖

::anchor{id="thm-wave-estimate"}
**定理 3**　设$u_1$、$u_2$是定理 2 里那样光滑的解，$f$和两端的值都相同，初位移、初速度是$\varphi_i$、$\psi_i$（$i=1,2$）。若在$[0,L]$上$|\varphi_1'-\varphi_2'|\le\delta$、$|\psi_1-\psi_2|\le\delta$，则对$0\le x\le L$和一切$t\ge0$，$|u_1-u_2|\le\frac{L\sqrt{1+c^2}}c\,\delta$。

:::proof
**证明**：$w=u_1-u_2$满足定理 1 的条件，$E(t)=E(0)\le\frac12L(1+c^2)\delta^2$。固定$t$，$w$在$x=0$处为$0$，所以$|w(x,t)|=\Bigl|\int_0^xw_x(s,t)\dd s\Bigr|\le\int_0^L|w_x|\dd x$，右边记作$Lm$。展开$\int_0^L(|w_x|-m)^2\dd x\ge0$，得$Lm^2\le\int_0^Lw_x^2\dd x\le\frac{2E(t)}{c^2}$，于是

$$
|w|\le Lm\le\frac1c\sqrt{2L\,E(t)}=\frac1c\sqrt{2L\,E(0)}\le\frac{L\sqrt{1+c^2}}c\,\delta .
$$
:::

和[适定性](lesson:math.pde.well-posedness#thm-wave-continuous)里整条直线上的$(1+t)\delta$比，这里量$\varphi$的差用的是导数（能量里只有导数）；界对一切时间都一样，是因为两端把弦拉住了，那里初速度的误差却随时间累积。

### 热方程

:term[热方程]{id="math.pde.heat-equation"}（heat equation）的两个解之差满足$w_t=Dw_{xx}$。两边乘$w$，左边正好是$\bigl(\frac12w^2\bigr)_t$，所以看$\frac12\int_0^Lw^2\dd x$；它不是物理的能量（杆的内能随$\int_0^Lu\,\dd x$变），只量$w$离$0$有多远。

::anchor{id="thm-heat-decay"}
**定理 4**　设$w$在$0\le x\le L$、$t\ge0$上连续，$w_t$、$w_x$、$w_{xx}$在$0\le x\le L$、$t>0$上连续，$w_t=Dw_{xx}$（$D>0$），$t>0$时，每一端始终$w=0$或者始终$w_x=0$，则${I(t)=\frac12\int_0^Lw^2\dd x}$不增。所以:term[初边值问题]{id="math.pde.initial-boundary-value-problem"}$u_t=Du_{xx}+f$，给定$f$和初值、每一端给定$u$或$u_x$时，这样光滑的解至多一个；初值是$\varphi_1$、$\varphi_2$、其余相同的两个解，对一切$t\ge0$满足$\int_0^L(u_1-u_2)^2\dd x\le\int_0^L(\varphi_1-\varphi_2)^2\dd x$。

:::proof
**证明**：$t>0$时，由$(ww_x)_x=w_x^2+ww_{xx}$，$\bigl(\frac12w^2\bigr)_t=ww_t=Dww_{xx}=D(ww_x)_x-Dw_x^2$。在$[0,L]\times[t_0,t_1]$（$0<t_0<t_1$）上积分，端点处$ww_x=0$，

$$
I(t_1)-I(t_0)=-D\int_{t_0}^{t_1}\!\int_0^Lw_x^2\,\dd x\,\dd t\le0 .
$$

$w$连续，$I$在$t\ge0$上也连续（[含参变量积分](lesson:math.analysis.parameter-integrals#thm-parameter-continuous)的定理 1），令$t_0\to0$，得$I(t_1)\le I(0)$。用到两个解之差上，就是最后的不等式；初值相同时$I(0)=0$，差恒为$0$。
:::

这里用差的平方的积分量改动；改看处处相差多少，见第 7 题。

::anchor{id="def-energy-method"}
找一个由两个解之差$w$和它的偏导数（partial derivative）算出来、不小于零的量（多半是平方的积分），用方程和边界条件（boundary condition）证明它不增，从而得出解唯一、连续地依赖于初值（continuous dependence on the initial data），这个办法叫作能量方法（energy method）。

为什么这样定义：初值相同时，这个量从$0$开始，不增又不小于零，只能一直是$0$；它是$0$时还要推得出$w=0$，定理 2 靠端点的条件。初值不同时，它不超过开始时的值。:term[适定]{id="math.pde.well-posed"}（well-posed）的三条里，能量方法对像定理 2、4 那样光滑的解证明了后两条（连续依赖只看初值，量法照定理 3、4），存在要另外证，例如把解写出来。

边界情况：方程的符号要紧，$w_t=-Dw_{xx}$时同样的计算给出$I(t_1)-I(t_0)=D\int_{t_0}^{t_1}\!\int_0^Lw_x^2\,\dd x\,\dd t\ge0$，得不出连续依赖，[适定性](lesson:math.pde.well-posedness)里反向的热方程正是这样。整条直线没有端点，热方程还要限制解在远处的增长，解才唯一（[热核与无界区域上的热方程](lesson:math.pde.heat-kernel)的常见误区）。

## 几何图像

![两幅图并排，都是 (x, t) 平面上的矩形，横边从 0 到 L，竖边从 0 到 t₁。底边和顶边是蓝色粗线，左右两边是绿色粗线，里面有两支从底边走到顶边的淡蓝色箭头。左图标着「两端固定的弦」：底边旁写 E(0)，顶边旁写 E(t₁)，绿边旁写 uₜ = 0，箭头一样宽，中间写「里面不增不减」，图下写 E(t₁) = E(0)。右图标着「两端为 0 的杆」：底边旁写 I(0)，顶边旁写 I(t₁)，绿边旁写 w = 0，箭头越往上越窄，中间写「里面只减不增」，图下写 I(t₁) ≤ I(0)。](balance.svg)

定理 1、4 的证明，画在$(x,t)$平面的矩形上：顶边减底边，等于左右两边（绿线）流进来的加上里面增减的。两端的条件使绿线上流进来的是零。:term[波动方程]{id="math.pde.wave-equation"}里面不增不减，顶边等于底边；:term[热方程]{id="math.pde.heat-equation"}里面多一项$-Dw_x^2$，顶边不超过底边。箭头的宽窄只是示意。

:::anim{component="function-plot"}
range: { x: [0, 12.6], y: [-0.05, 1.1] }
functions:
  - expr: "exp(-2*g*x)*(sin(sqrt(1-g^2)*x))^2/(1-g^2)"
    label: |
      动能
  - expr: "exp(-2*g*x)*(cos(sqrt(1-g^2)*x) + g*sin(sqrt(1-g^2)*x)/sqrt(1-g^2))^2"
    label: |
      势能
  - expr: "exp(-2*g*x)*(sin(sqrt(1-g^2)*x))^2/(1-g^2) + exp(-2*g*x)*(cos(sqrt(1-g^2)*x) + g*sin(sqrt(1-g^2)*x)/sqrt(1-g^2))^2"
    label: |
      能量$E$
sliders:
  - name: g
    min: 0
    max: 0.5
    step: 0.05
    default: 0.1
    label: |
      $\gamma$
:::

例 1 的弦（$L=\pi$、$c=1$，开始时形状是$\sin x$、静止），横轴图上写作 x，是时间$t$，纵轴写作 y，以$\frac\pi4$为单位。把$\gamma$拖到$0$：蓝线（动能）和橙线（势能）此消彼长，绿线（能量）是水平线，这是定理 1。$\gamma>0$时绿线像阶梯一样往下走：动能最大时降得最快，各点都停住的一瞬间（蓝线碰到$0$）不降，因为阻尼只在弦动的时候消耗能量。

## 例题

### 例 1　带阻尼的弦

两端固定的弦在空气里振动，$u_{tt}+2\gamma u_t=c^2u_{xx}$（$\gamma>0$），设$u$的二阶偏导数连续。证明$E$不增，所以初值给定时解唯一。取$L=\pi$、$c=1$、$0<\gamma<1$，开始时$u=\sin x$、$u_t=0$，求动能和势能（都除以线密度）。

**为什么想到这么做**：照定理 1 求$\frac12(u_t^2+c^2u_x^2)$对$t$的偏导数，用方程换掉$u_{tt}$，多出来的一项有固定的符号。

**推导**：$u_tu_{tt}+c^2u_xu_{xt}=c^2(u_tu_x)_x-2\gamma u_t^2$，从$t_0$到$t_1$积分，端点项是$0$，

$$
E(t_1)-E(t_0)=-2\gamma\int_{t_0}^{t_1}\!\int_0^Lu_t^2\,\dd x\,\dd t\le0 .
$$

两个解之差$w$满足同一个方程，两端为$0$，$0\le E(t)\le E(0)=0$，照定理 2 的证明，$w=0$。

试$u=T(t)\sin x$，要$T''+2\gamma T'+T=0$、$T(0)=1$、$T'(0)=0$。记$\omega=\sqrt{1-\gamma^2}$，可以验证$T=e^{-\gamma t}\bigl(\cos\omega t+\frac\gamma\omega\sin\omega t\bigr)$，$T'=-\frac1\omega e^{-\gamma t}\sin\omega t$。解唯一，弦就这样运动；$\int_0^\pi\sin^2x\,\dd x=\int_0^\pi\cos^2x\,\dd x=\frac\pi2$，所以动能是$\frac\pi4T'^2$，势能是$\frac\pi4T^2$。

### 例 2　右端散热的杆

杆的左端保持给定的温度，右端向温度为$u_0$的空气散热，$t>0$时$u_x(L,t)=-h\bigl(u(L,t)-u_0\bigr)$，$h>0$，这是:term[罗宾边界条件]{id="math.pde.robin-boundary-condition"}（Robin boundary condition，见[斯图姆-刘维尔问题](lesson:math.pde.sturm-liouville-problems#def-robin)）。证明初温给定时，:term[热方程]{id="math.pde.heat-equation"}像定理 4 那样光滑的解至多一个。

**为什么想到这么做**：定理 4 没有管这种端点，可两个解之差在右端满足$w_x=-hw$，端点项$ww_x=-hw^2$有固定的符号。

**推导**：差$w$满足$w_t=Dw_{xx}$，左端$w=0$，右端$w_x=-hw$。照定理 4 的证明，

$$
I(t_1)-I(t_0)=-Dh\int_{t_0}^{t_1}w(L,t)^2\,\dd t-D\int_{t_0}^{t_1}\!\int_0^Lw_x^2\,\dd x\,\dd t\le0 ,
$$

$I(0)=0$，所以$I(t)=0$，$w=0$。端点项只要不大于零，证明就照样成立。

## 常见误区

- 「$E$不变，所以弦上每一点的动能加势能都不变。」不变的是整根弦的总和，能量在弦上流来流去：$L=\pi$、$c=1$时，$u=\sin x\cos t$在$x=0$处的$\frac12(u_t^2+u_x^2)=\frac12\cos^2t$一直在变。
- 「证明了解至多一个，就有一个解。」定理 2、4 不管存在：给定的初值和端点的值在$(0,0)$处对不上时，这样光滑的解一个也没有。
