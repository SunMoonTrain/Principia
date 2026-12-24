---
id: physics.special-relativity.relativistic-action
title: |
  自由粒子的作用量
goal: |
  会写出自由粒子的相对论作用量，并由它推出相对论的动量和能量。
prerequisites: [physics.special-relativity.four-momentum, physics.analytical-mechanics.hamiltons-principle, physics.analytical-mechanics.energy-function]
minutes: 42
summary: |
  自由粒子的作用量是$-mc^2$乘固有时，由它推出相对论的动量和能量。
status: reviewed
---

## 这一节要回答的问题

一艘飞船关掉发动机，远离一切星球，匀速直线地往前飞。牛顿力学说，这条真实的路有个特点。在两端相同的所有路里，它让$\frac12mu^2$对时间的积分最小。

这个积分是多少，却各说各的。飞船上的人说自己没有动，积分是零。地面上的人算出来的，是一个很大的数。

有没有一个数，谁来算都一样，又能挑出真实的那条路？要是有，只凭这一个数，能推出粒子的动量和能量吗？

## 讲解

### 记号

本领域用$S$、$S'$表示:term[惯性系]{id="physics.special-relativity.inertial-frame"}（inertial frame），所以这一节把作用量（action）记作$\mathcal S$。它等于$\int L\,\dd t$，$L$是拉格朗日量（Lagrangian）。分析力学里写作$S$的就是它。

### 作用量应当是洛伦兹标量

哈密顿原理（Hamilton's principle）说，在两端固定的所有路径里，真实的那条让作用量取驻值。自由质点的拉格朗日量是$\frac12mu^2$，它来自牛顿力学。相对论里该换成什么？

换一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}来算，选出来的应当是同一条:term[世界线]{id="physics.special-relativity.worldline"}（world line）。不然，运动规律就和惯性系有关了。最省事的保证，是让每条世界线的作用量在所有惯性系里都相同。也就是说，作用量是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}（Lorentz scalar）。

再看自由粒子的作用量能由什么决定：

- 作用量可以分段相加。整条世界线的作用量，等于各段之和。
- 粒子是自由的，各处、各时刻、各方向都一样。所以$L$里不能有位置、时间和方向。
- 和分析力学里一样，设$L$只管到速度，不含加速度。

这样，$L$里只剩速率可用。世界线的一小段近似匀速。只由这一小段的两端决定、又和惯性系无关的量，就是它的:term[固有时]{id="physics.special-relativity.proper-time"}（proper time）$\dd\tau$。

所以作用量应当是$-k\int\dd\tau$，$k$是常数。只看匀速运动，第 5 题证明了它是唯一的选择。

::anchor{id="def-free-particle-action"}
质量为$m$的自由粒子，速率$u$始终小于$c$，沿世界线从:term[事件]{id="physics.special-relativity.event"}（event）A 到事件 B 的作用量规定为$\mathcal S=-mc^2\int_A^B\dd\tau=-mc^2\int_{t_A}^{t_B}\sqrt{1-\frac{u^2}{c^2}}\,\dd t$。相应的拉格朗日量是$L=-mc^2\sqrt{1-u^2/c^2}$。

读法：跟着粒子走的钟，一路上走了多久，乘上$-mc^2$，就是作用量。

为什么取${k=mc^2}$：这由低速时的样子确定。$u$比$c$小得多时，

$$
L=-mc^2\sqrt{1-\frac{u^2}{c^2}}\approx-mc^2\Bigl(1-\frac{u^2}{2c^2}\Bigr)=-mc^2+\frac12mu^2 .
$$

常数$-mc^2$不影响运动方程，剩下的正是牛顿力学的$\frac12mu^2$。

负号也有道理。两端的事件固定时，[匀速直线的世界线固有时最长](lesson:physics.special-relativity.spacetime-interval#thm-max-proper-time)。乘上$-mc^2$，它的作用量就最小。

拿开头的飞船试算。设地面看它以$0.6c$飞了 10 年，走了 6 光年。地面上的人算出固有时是

$$
\sqrt{1-0.6^2}\times10\,\text{年}=8\,\text{年} .
$$

飞船上的人说自己没有动，身边的钟走了 8 年。两边得到的作用量都是$-mc^2$乘 8 年。谁来算都一样的数，就是它。

再试一条两端相同的路：前 5 年以$0.5c$飞，后 5 年以$0.7c$飞，走的也是 6 光年。固有时是

$$
5\sqrt{1-0.5^2}\,\text{年}+5\sqrt{1-0.7^2}\,\text{年}\approx7.90\,\text{年} .
$$

钟走得少了，作用量就大了。真实的那条路，作用量果然更小。

边界情况：

- $L$本身不是洛伦兹标量，$L\,\dd t=-mc^2\,\dd\tau$才是。
- ${m=0}$时，每条路的作用量都是零，挑不出真实的那一条。所以这种写法描述不了:term[无质量粒子]{id="physics.special-relativity.massless-particle"}（massless particle）。

### 由作用量推出动量和能量

::anchor{id="thm-action-momentum-energy"}
定理（动量和能量）：对拉格朗日量$L=-mc^2\sqrt{1-u^2/c^2}$，（1）$\pdv{L}{u_x}=\gamma_umu_x$，$y$、$z$分量同理，即$\pdv{L}{\vb u}=\gamma_um\vb u$。（2）$\vb u\cdot\pdv{L}{\vb u}-L=\gamma_umc^2$。（3）拉格朗日方程（Lagrange's equations）是$\dv{}{t}(\gamma_um\vb u)=0$，自由粒子做匀速直线运动，上面两个量都守恒。

读法：作用量定下来，动量、能量的式子和运动规律就都定下来了。

:::proof
**证明**：（1）直接求导：

$$
\pdv{L}{u_x}=-mc^2\cdot\frac{1}{2\sqrt{1-u^2/c^2}}\cdot\Bigl(-\frac{2u_x}{c^2}\Bigr)=\frac{mu_x}{\sqrt{1-u^2/c^2}}=\gamma_umu_x .
$$

（2）把（1）代进去，用${\frac1{\gamma_u^2}=1-\frac{u^2}{c^2}}$：

$$
\vb u\cdot\gamma_um\vb u-L=\gamma_umu^2+\frac{mc^2}{\gamma_u}=\gamma_um\bigl(u^2+c^2-u^2\bigr)=\gamma_umc^2 .
$$

（3）$L$不显含三个空间坐标，拉格朗日方程就是

$$
\dv{}{t}\pdv{L}{u_x}=\pdv Lx=0 ,
$$

另两个分量同理，所以$\gamma_um\vb u$不变。它的大小随速率严格递增，方向就是速度的方向，所以速度也不变。

$L$也不显含时间$t$。由[能量函数与能量守恒](lesson:physics.analytical-mechanics.energy-function#thm-energy-function-conservation)，沿着运动

$$
\dv{}{t}\Bigl(\vb u\cdot\pdv{L}{\vb u}-L\Bigr)=-\pdv Lt=0 .
$$
:::

这两个量，就是分析力学里的广义动量（generalized momentum）和能量函数（energy function）。它们正是[四维速度与四维动量](lesson:physics.special-relativity.four-momentum)里定义的相对论动量$\gamma_um\vb u$和能量$\gamma_umc^2$。

那里靠的是碰撞中的守恒，这里没有用到任何碰撞。用到的是哈密顿原理，和「谁来算都一样」这个要求，再加上低速时要回到牛顿力学。

能量里自动带着粒子静止时的$mc^2$。它来自拉格朗日量里那个对运动方程没有影响的常数。这个常数有没有意义，留给第 8 题。

### 不依赖参数的写法

上面的写法挑了一个:term[惯性系]{id="physics.special-relativity.inertial-frame"}的时间$t$作参数。也可以用任意一个沿:term[世界线]{id="physics.special-relativity.worldline"}单调增加的参数$\lambda$。

记${\dot x^\mu=\dv{x^\mu}{\lambda}}$。因为${\sqrt{\eta_{\mu\nu}\dd x^\mu\dd x^\nu}=c\,\dd\tau}$，作用量可以写成

$$
\mathcal S=-mc\int\sqrt{\eta_{\mu\nu}\dot x^\mu\dot x^\nu}\,\dd\lambda .
$$

这个写法里，时间坐标${x^0=ct}$和三个空间坐标地位相同。各个惯性系用同一个$\lambda$时，根号里的式子是:term[洛伦兹标量]{id="physics.special-relativity.lorentz-scalar"}。作用量和惯性系无关，一眼就看得出来。

::anchor{id="thm-covariant-action"}
定理（四维写法）：（1）上面的$\mathcal S$不随参数$\lambda$的选取而变。（2）它的欧拉-拉格朗日方程（Euler–Lagrange equations），取$\lambda=\tau$后就是$\dv{P^\mu}{\tau}=0$。（3）和$x^\mu$共轭的量是$-P_\mu$：空间坐标$x^i$共轭的是动量$p^i$，时间坐标$x^0=ct$共轭的是$-\frac Ec$。

这里「和$x^\mu$共轭的量」指被积函数对$\dot x^\mu$的偏导数，就是分析力学里广义动量的定义。

读法：动量守恒和能量守恒，在这个写法里是同一条方程的四个分量。

:::proof
**证明**：（1）换参数${\lambda=\lambda(\sigma)}$，$\sigma$也沿世界线增加。这时${\dv{x^\mu}{\sigma}=\dot x^\mu\dv\lambda\sigma}$，根号里多出因子$\bigl(\dv\lambda\sigma\bigr)^2$。开方后和$\dd\sigma$相乘，正好是$\dd\lambda$。

（2）记被积函数为$\tilde L$。对$\dot x^\mu$求导，

$$
\pdv{\tilde L}{\dot x^\mu}=-\frac{mc\,\eta_{\mu\nu}\dot x^\nu}{\sqrt{\eta_{\rho\sigma}\dot x^\rho\dot x^\sigma}} .
$$

$\tilde L$不显含$x^\mu$，所以欧拉-拉格朗日方程说，它沿世界线不变。求完导再取${\lambda=\tau}$。这时根号等于$c$，$\dot x^\nu$就是:term[四维速度]{id="physics.special-relativity.four-velocity"}（four-velocity）$U^\nu$：

$$
\pdv{\tilde L}{\dot x^\mu}=-m\eta_{\mu\nu}U^\nu=-P_\mu .
$$

所以${\dv{P_\mu}{\tau}=0}$，升指标就是${\dv{P^\mu}{\tau}=0}$。

（3）共轭的量在（2）里已经算出，是$-P_\mu$。写成分量，${-P_i=p^i}$，${-P_0=-\frac Ec}$。
:::

所以:term[四维动量]{id="physics.special-relativity.four-momentum"}（four-momentum）守恒，对应的是作用量不显含四个坐标：

- 整条世界线在空间里平移，作用量不变，给出动量守恒。
- 整条世界线在时间上平移，作用量不变，给出能量守恒。

能量和时间共轭时多一个负号。它来自度规（metric）里$\eta_{00}$和$\eta_{ii}$的符号相反。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-1, 1], y: [-2.5, 0.5] }
functions:
  - expr: "-sqrt(1 - x^2)"
    label: |
      $L=-mc^2\sqrt{1-u^2/c^2}$
  - expr: "-1 + x^2/2"
    label: |
      低速近似$-mc^2+\frac12mu^2$
  - expr: "-sqrt(1 - a^2) + a/sqrt(1 - a^2)*(x - a)"
    label: |
      在$u$处的切线
points:
  - { x: "a", y: "-sqrt(1 - a^2)" }
  - { x: "0", y: "-1/sqrt(1 - a^2)" }
sliders:
  - name: a
    min: 0
    max: 0.9
    step: 0.01
    default: 0.5
    label: |
      粒子的速度$u/c$
:::

横轴是$\frac uc$，纵轴是拉格朗日量，以$mc^2$为单位。动量和能量都能从切线上读出来：

- 切线的斜率是$\pdv Lu$，就是动量，以$mc$为单位。
- 切线在纵轴上的截距是${L-u\pdv Lu=-E}$，就是能量的相反数。

速度越接近光速，切线越陡，截距越低。动量和能量都没有上限，$L$本身却只从$-mc^2$升到接近 0。

## 例题

### 例 1　由拉格朗日量算动量和能量

粒子以$0.5c$运动。按这一节的拉格朗日量求它的动量和能量，并核对:term[能量-动量关系]{id="physics.special-relativity.energy-momentum-relation"}（energy–momentum relation）。

**为什么想到这么做**：动量是$\pdv Lu$，能量是$u\pdv Lu-L$，直接代入定理。

**推导**：${\sqrt{1-0.25}=\frac{\sqrt3}2}$，${\gamma_u=\frac{2}{\sqrt3}\approx1.155}$。动量是

$$
p=\gamma_um\times0.5c=\frac{1}{\sqrt3}mc\approx0.577mc .
$$

拉格朗日量是${L=-\frac{\sqrt3}2mc^2}$，所以能量是

$$
E=up-L=\frac{1}{2\sqrt3}mc^2+\frac{\sqrt3}{2}mc^2=\frac{2}{\sqrt3}mc^2\approx1.155mc^2 .
$$

核对：

$$
E^2-p^2c^2=\Bigl(\frac43-\frac13\Bigr)m^2c^4=m^2c^4 .
$$

速度已经到了光速的一半，能量里绝大部分仍是静止时的$mc^2$，运动带来的只占一成多。

### 例 2　加上势能

在某个:term[惯性系]{id="physics.special-relativity.inertial-frame"}里有一个不随时间变的势能$V(\vb r)$，粒子的拉格朗日量取${L=-mc^2\sqrt{1-u^2/c^2}-V(\vb r)}$。

（1）写出运动方程和守恒的能量。

（2）电场强度为$\mathcal E$的匀强电场沿$x$轴，势能是${V=-q\mathcal Ex}$。粒子从静止出发，它怎样运动？

**为什么想到这么做**：拉格朗日方程照常用，只是$\pdv{L}{\vb u}$换成了相对论动量。$L$不显含时间，所以能量函数守恒。

**推导**：（1）${\pdv{L}{\vb u}=\gamma_um\vb u}$，${\pdv{L}{\vb r}=-\nabla V}$。拉格朗日方程给出

$$
\dv{}{t}(\gamma_um\vb u)=-\nabla V .
$$

力是$-\nabla V$，它改变的是相对论动量。守恒的能量是

$$
\vb u\cdot\pdv{L}{\vb u}-L=\gamma_umc^2+V .
$$

（2）$-\nabla V$沿$x$轴，分量是$q\mathcal E$，处处一样。粒子从静止出发，就一直沿这条直线运动。$u$记速度的$x$分量，${\dv{}{t}(\gamma_umu)=q\mathcal E}$。

力不变，又从静止出发，这就是[四维力与相对论动力学](lesson:physics.special-relativity.four-force)里的:term[双曲运动]{id="physics.special-relativity.hyperbolic-motion"}（hyperbolic motion）。速度越来越接近光速，却到不了。

带电粒子在一般电磁场里的拉格朗日量，见第 7 题。

## 常见误区

- 「相对论的拉格朗日量是动能减势能，${L=(\gamma_u-1)mc^2-V}$。」这样算出的${\pdv Lu=\gamma_u^3mu}$，不是相对论动量。正确的是${L=-mc^2\sqrt{1-u^2/c^2}-V}$，它不是「动能减势能」。
- 「作用量前面的负号可以随便去掉。」去掉负号，运动方程确实不变。可是由$L$算出的动量和能量都会反号，静止粒子的能量成了$-mc^2$。负号由低速时的样子确定，那时$L$应当是一个常数加$\frac12mu^2$。
- 「真实的:term[世界线]{id="physics.special-relativity.worldline"}让作用量取最大值。」取最大值的是:term[固有时]{id="physics.special-relativity.proper-time"}，作用量是$-mc^2$乘固有时，反而最小。这说的是自由粒子。加上势能以后，一般只能说取驻值。
