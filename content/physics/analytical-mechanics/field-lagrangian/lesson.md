---
id: physics.analytical-mechanics.field-lagrangian
title: |
  场的拉格朗日表述
goal: |
  会写出弦的拉格朗日密度，并由场的欧拉-拉格朗日方程推出波动方程。
prerequisites: [physics.analytical-mechanics.hamiltons-principle, math.calculus-of-variations.multivariable-functionals, physics.oscillations-waves.wave-equation]
minutes: 41
summary: |
  场用拉格朗日密度描述，由哈密顿原理推出弦的波动方程。
status: reviewed
---

## 这一节要回答的问题

在琴弦底下垫一层软海绵，让弦处处粘在海绵上，再去拨它。海绵处处拖着弦。发出的音比原来低，还是比原来高？

要算清楚，得给弦上每一点写运动方程。:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}（Lagrange's equations）是一个坐标一个方程。可是弦上有无穷多个点，怎么写得完？

## 讲解

### 拉格朗日密度

无穷多个点不好对付，先退回有限个。[一维链](lesson:physics.oscillations-waves.beaded-string#def-beaded-string)（beaded string）是$N$个小球，质量都是$m$，以间距$a$串在绳上。绳的两端固定，张力（tension）是$T$，重力不计。小球只做横向的小位移$y_1,\dots,y_N$，再记${y_0=y_{N+1}=0}$。

势能来自绳被拉长。相邻两球之间的那段绳，长度是

$$
\sqrt{a^2+(y_{j+1}-y_j)^2}\approx a+\frac{(y_{j+1}-y_j)^2}{2a} .
$$

位移很小时，张力几乎不变。伸长量乘张力，就是这一段的势能。所以:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}（Lagrangian）是

$$
L=\sum_{j=1}^{N}\frac12m\dot y_j^2-\sum_{j=0}^{N}\frac{T}{2a}(y_{j+1}-y_j)^2 .
$$

从每一项里提出一个$a$：

$$
L=\sum_{j=1}^{N}a\Bigl[\frac12\,\frac ma\,\dot y_j^2\Bigr]-\sum_{j=0}^{N}a\Bigl[\frac12T\Bigl(\frac{y_{j+1}-y_j}{a}\Bigr)^2\Bigr] .
$$

现在让小球越来越多、越来越密，${N\to\infty}$，${a\to0}$。线密度（linear density）${\mu=m/a}$和弦长${\ell=(N+1)a}$保持不变。这时：

- 一串数$y_j(t)$，变成一个二元函数$y(x,t)$。
- $\dot y_j$变成对$t$的偏导数（partial derivative）$y_t$。
- $\frac{y_{j+1}-y_j}{a}$变成对$x$的偏导数$y_x$。
- 乘上$a$再求和，变成对$x$积分。

于是

$$
L=\int_0^\ell\Bigl(\frac12\mu y_t^2-\frac12Ty_x^2\Bigr)\dd x .
$$

原来的编号$j$，换成了连续变化的$x$。弦（string）上每一点的位移，都是一个:term[广义坐标]{id="physics.analytical-mechanics.generalized-coordinates"}（generalized coordinates）。

::anchor{id="def-lagrangian-density"}
随位置和时间变化的量，例如弦的位移$y(x,t)$，叫作场（field）。若拉格朗日量能写成$L=\int\mathcal L\bigl(y,y_t,y_x,x,t\bigr)\,\dd x$，被积函数$\mathcal L$叫作:term[拉格朗日密度]{id="physics.analytical-mechanics.lagrangian-density"}（Lagrangian density），:term[作用量]{id="physics.analytical-mechanics.action"}（action）是$S=\int_{t_1}^{t_2}\!\int\mathcal L\,\dd x\,\dd t$。弦做斜率很小的横向振动时，$\mathcal L=\frac12\mu y_t^2-\frac12Ty_x^2$，是动能密度减去势能密度。

读法：$\mathcal L$说的是，在这一处，每单位长度的弦给$L$贡献多少。

为什么这样定义：弦上每一小段，只和紧挨着它的部分相互作用。所以$L$是各处的贡献之和，每一处的贡献，只看那里的位移、速度和斜率。无穷多个坐标，就这样用一个函数管住了。

边界情况有两种：

- $\mathcal L$不唯一。$F,G$是$y,x,t$的函数时，加上${\partial_tF+\partial_xG}$，运动方程不变。道理是，由格林公式（Green's theorem），作用量只多出区域边界上的积分，而那里的位移是给定的。直接的验证见第 6 题。
- 弦的$\mathcal L$是取了极限的，又只算到斜率的平方。斜率不小时，它不准。真的弦是一个个原子连成的，间距并不是零，为什么还能用它，见第 7 题。

### 场的欧拉-拉格朗日方程

:term[哈密顿原理]{id="physics.analytical-mechanics.hamiltons-principle"}（Hamilton's principle）说，真实运动使:term[作用量]{id="physics.analytical-mechanics.action"}取驻值（stationary value）。对场也这样说，只是拿来比较的，是一个个二元函数$y(x,t)$。

::anchor{id="thm-field-euler-lagrange"}
定理（场的欧拉-拉格朗日方程，field Euler–Lagrange equation）：设$\mathcal L$和$y(x,t)$都有连续的二阶偏导数。两端$x=0,\ell$处的位移、$t_1,t_2$两个时刻的位移都给定，$y$使作用量取驻值，则$\frac{\partial\mathcal L}{\partial y}-\frac{\partial}{\partial t}\frac{\partial\mathcal L}{\partial y_t}-\frac{\partial}{\partial x}\frac{\partial\mathcal L}{\partial y_x}=0$。

:::proof
**证明**：把$y$换成${y+\varepsilon\eta}$。$\eta$有连续的一阶偏导数，在矩形${0\le x\le\ell}$、${t_1\le t\le t_2}$的边界上为零。对$\varepsilon$求导，

$$
\dv{S}{\varepsilon}\Big|_{\varepsilon=0}=\iint\Bigl(\frac{\partial\mathcal L}{\partial y}\eta+\frac{\partial\mathcal L}{\partial y_t}\eta_t+\frac{\partial\mathcal L}{\partial y_x}\eta_x\Bigr)\dd x\,\dd t .
$$

第二项对$t$、第三项对$x$分部积分（integration by parts）。边界上${\eta=0}$，边界项消失：

$$
\iint\Bigl(\frac{\partial\mathcal L}{\partial y}-\frac{\partial}{\partial t}\frac{\partial\mathcal L}{\partial y_t}-\frac{\partial}{\partial x}\frac{\partial\mathcal L}{\partial y_x}\Bigr)\eta\,\dd x\,\dd t=0 .
$$

它对所有这样的$\eta$成立，括号里又是连续函数。由[二维的基本引理](lesson:math.calculus-of-variations.multivariable-functionals#thm-fundamental-lemma-2d)（fundamental lemma），括号里处处为零。
:::

读法：和有限个坐标时的:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}比，只多出对$x$求导的一项。一个方程，把弦上所有的点一次管完。

后两项最外面的求导，要先把$y(x,t)$代进去再做，$y$和它的偏导数都跟着变。这正是[多元函数的变分问题](lesson:math.calculus-of-variations.multivariable-functionals#thm-el-2d)里的方程，两个自变量换成了$x$和$t$。

用到弦上。三个偏导数是

$$
\frac{\partial\mathcal L}{\partial y}=0,\qquad \frac{\partial\mathcal L}{\partial y_t}=\mu y_t,\qquad \frac{\partial\mathcal L}{\partial y_x}=-Ty_x ,
$$

所以

$$
\mu y_{tt}-Ty_{xx}=0 .
$$

这就是波动方程（wave equation）${y_{tt}=v^2y_{xx}}$，波速（wave speed）${v=\sqrt{T/\mu}}$。[弦的波动方程](lesson:physics.oscillations-waves.wave-equation#thm-string-equation)是分析一小段弦的受力得到的，这里没有分析过一次受力，结果一样。

### 能量密度与能流

::anchor{id="def-hamiltonian-density"}
记$\pi=\frac{\partial\mathcal L}{\partial y_t}$，叫作动量密度（momentum density）。$\mathcal H=\pi y_t-\mathcal L$叫作:term[哈密顿密度]{id="physics.analytical-mechanics.hamiltonian-density"}（Hamiltonian density）。

读法：$\mathcal H$是每单位长度的「动量乘速度，减去$\mathcal L$」。

弦的${\pi=\mu y_t}$，所以

$$
\mathcal H=\mu y_t\cdot y_t-\mathcal L=\frac12\mu y_t^2+\frac12Ty_x^2 ,
$$

正是动能密度加势能密度，也就是能量密度（energy density）。

为什么这样定义：:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）有限时，和坐标$q$配对的动量是$\frac{\partial L}{\partial\dot q}$。场的每一点是一个坐标，动量就按单位长度来计。$\mathcal H$说明能量在弦上怎样分布，下面的定理说明它怎样流动。

边界情况：$\mathcal L$显含时间时，例如有人在慢慢拧紧弦，张力随时间变，$\int\mathcal H\,\dd x$一般就不守恒。

::anchor{id="thm-energy-continuity"}
定理：设$\mu$、$T$是常数，弦的位移$y(x,t)$有连续的二阶偏导数，满足波动方程$\mu y_{tt}=Ty_{xx}$。那么$\frac{\partial\mathcal H}{\partial t}+\frac{\partial j}{\partial x}=0$，其中$j=-Ty_xy_t$叫作能流（energy flux）。

:::proof
**证明**：对$t$求导，再用波动方程换掉$\mu y_{tt}$：

$$
\frac{\partial\mathcal H}{\partial t}=\mu y_ty_{tt}+Ty_xy_{xt}=Ty_ty_{xx}+Ty_xy_{xt}=\frac{\partial}{\partial x}(Ty_xy_t)=-\frac{\partial j}{\partial x} .
$$
:::

读法：一处的能量变多，必定是从旁边流过来的。这种形式的方程叫:term[连续性方程]{id="math.vector-calculus.continuity-equation"}（continuity equation）。

对一段弦${x_1\le x\le x_2}$积分，它的能量的变化率是${j(x_1)-j(x_2)}$，也就是左端流进来的，减去右端流出去的。

$j$也有直接的意思。左边的弦对右边的弦，横向拉力是$-Ty_x$。乘上横向速度$y_t$，就是左边对右边做功的功率（power）。两端固定时，那里${y_t=0}$，所以${j=0}$，总能量守恒。

## 几何图像

![两端固定的绳上串着 8 个蓝色小球，绳折成一段段直线。相邻两球的水平间距标着 a，高度差标着 y 下标 j+1 减 y 下标 j。绿色虚线是一条光滑曲线，穿过所有小球。底部写着：小球越来越密，a 趋于 0，m 除以 a 等于 μ 不变，链变成弦](beaded-string.svg)

小球的间距是$a$，相邻两球间的一段绳伸长约$\frac{(y_{j+1}-y_j)^2}{2a}$。张力乘伸长量，就是这一段的势能。${a\to0}$、$\mu$不变时，折线变成绿色虚线那样的连续弦，势能变成$\int\frac12Ty_x^2\,\dd x$。

:::anim{component="oscillator"}
masses: [1, 1, 1, 1, 1, 1, 1, 1]
springs: [1, 1, 1, 1, 1, 1, 1, 1, 1]
initial: ["sin(n*pi/9)", "sin(2*n*pi/9)", "sin(3*n*pi/9)", "sin(4*n*pi/9)", "sin(5*n*pi/9)", "sin(6*n*pi/9)", "sin(7*n*pi/9)", "sin(8*n*pi/9)"]
dt: 0.01
sliders:
  - name: n
    min: 1
    max: 8
    step: 1
    default: 1
    label: |
      简正模的序号$n$
:::

动画用 8 个物块、9 根相同的弹簧，代替 8 个小球的链。物块沿着链的方向振动，小球做的是横向振动（transverse vibration）。两者的方程形式完全一样，劲度系数（spring constant）$k$对应$T/a$。

初始位移取$\sin\frac{n\pi j}{9}$，${j=1,\dots,8}$，这是链的第$n$个[简正模](lesson:physics.oscillations-waves.beaded-string#thm-chain-modes)（normal mode）。所有物块以同一个频率振动，形状不变。

链的角频率（angular frequency）是$2\sqrt{\frac km}\sin\frac{n\pi}{18}$，连续的弦给出$\frac{n\pi}{9}\sqrt{\frac km}$。${n=1}$时两者只差千分之几。$n$越大，链比弦慢得越多，${n=8}$时只有弦的七成。

## 例题

### 例 1　粘在海绵上的弦

弦底下粘着一层弹性基底（elastic foundation），例如开头的软海绵。每单位长度的弦受到$-\kappa y$的回复力（restoring force），${\kappa>0}$。海绵自己的质量和损耗都不计。

写出:term[拉格朗日密度]{id="physics.analytical-mechanics.lagrangian-density"}和运动方程，并求两端固定、长$\ell$的弦的简正频率（normal frequency）。

**为什么想到这么做**：海绵的作用，相当于每一小段弦各挂着一根弹簧。只要在势能密度里添上$\frac12\kappa y^2$。它含的是$y$本身，会出现在$\frac{\partial\mathcal L}{\partial y}$里。

**推导**：

$$
\mathcal L=\frac12\mu y_t^2-\frac12Ty_x^2-\frac12\kappa y^2,\qquad \frac{\partial\mathcal L}{\partial y}=-\kappa y .
$$

另外两个偏导数不变，运动方程是

$$
\mu y_{tt}-Ty_{xx}+\kappa y=0 .
$$

简正模里，各点以同一个频率振动，形状不变，所以设${y=X(x)\cos\omega t}$。代进去，得

$$
TX''=-(\mu\omega^2-\kappa)X .
$$

两端为零的解，和没有海绵时一样，只有$\sin\frac{n\pi x}{\ell}$的倍数，${n=1,2,\dots}$。它满足${X''=-\bigl(\frac{n\pi}\ell\bigr)^2X}$，所以${\mu\omega^2-\kappa=T\bigl(\frac{n\pi}\ell\bigr)^2}$，

$$
\omega_n=\sqrt{\frac T\mu\Bigl(\frac{n\pi}{\ell}\Bigr)^2+\frac\kappa\mu}\,.
$$

和没有海绵时相比，根号里多了一个正数。所以每个频率都抬高了，音变高，不是变低。

海绵没有拖慢弦。它多给了一份往回拉的力，弦回来得更急，就像换了一根更硬的弹簧。弦再长，频率也不会低于$\sqrt{\kappa/\mu}$。弦很长时，最低的几个简正模里弦几乎不弯，往回拉的主要是海绵。

真的海绵还有质量，会把频率往低处拉。它又消耗能量，声音很快就闷掉。这两件事都没有算进来。

写方程时，只添了一项$-\frac12\kappa y^2$，没有重新分析受力。这就是从$\mathcal L$出发的好处。

### 例 2　行波的能量

绷紧的长绳上，抖出来的一个鼓包以波速${v=\sqrt{T/\mu}}$向右跑，${y=f(x-vt)}$，$f$可导，形状任意。证明能量密度处处等于$Tf'^2$，能流等于$v$乘能量密度。

**为什么想到这么做**：能量密度和能流，都由$y_t$、$y_x$写成。先把这两个求出来，再代进去。

**推导**：${y_t=-vf'}$，${y_x=f'}$。用${\mu v^2=T}$，

$$
\mathcal H=\frac12\mu v^2f'^2+\frac12Tf'^2=Tf'^2 .
$$

动能密度和势能密度各占一半。再看能流：

$$
j=-Ty_xy_t=Tvf'^2=v\,\mathcal H .
$$

能量和波形一起，以速度$v$向右移动。绳上陡的地方能量多，平的地方，哪怕鼓得再高，也没有能量。

## 常见误区

- 「场的运动方程和:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}有限时的:term[拉格朗日方程]{id="physics.analytical-mechanics.lagrange-equations"}一样，只是坐标多了几个。」坐标的个数成了连续的无穷多，求和变成积分，方程里多出含$\frac{\partial\mathcal L}{\partial y_x}$的一项。结果是:term[偏微分方程]{id="math.pde.pde"}（partial differential equation）。
- 「$\mathcal L$就是:term[拉格朗日量]{id="physics.analytical-mechanics.lagrangian"}。」$\mathcal L$是密度，对$x$积分才是拉格朗日量，两者的量纲差一个长度。
- 「连续的弦和小球链完全等价。」8 个小球的链只有 8 个简正模，弦却有无穷多个。就是这 8 个，频率也都比弦的低（见动画）。
- 「能流${j=-Ty_xy_t}$总是正的，能量总往一个方向流。」$j$的正负表示往哪边流。:term[驻波]{id="physics.oscillations-waves.standing-wave"}（standing wave）里，能量在:term[波节]{id="physics.oscillations-waves.node"}（node）和:term[波腹]{id="physics.oscillations-waves.antinode"}（antinode）之间来回流动。一个周期里，平均的能流是零。
