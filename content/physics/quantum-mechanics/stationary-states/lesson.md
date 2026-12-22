---
id: physics.quantum-mechanics.stationary-states
title: |
  定态
goal: |
  会用分离变量得到定态薛定谔方程，并把一般的解写成定态的叠加。
prerequisites: [physics.quantum-mechanics.momentum-operator, math.pde.separation-of-variables]
minutes: 78
summary: |
  归一化的定态能量确定，概率密度和期望值都不随时间变。
status: reviewed
---

## 这一节要回答的问题

1913 年，玻尔（Niels Bohr）假定，原子有一些能量确定的状态，处在里面就不辐射。他把它们叫作:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）。

这样的状态，看上去什么都不变。那么它的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）也不动吗？:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）里没有提到它们，又怎样把它们找出来？

## 讲解

### 把位置和时间分开

把一个原子单独放着，让它处在玻尔说的那种状态里。隔一秒去看，隔一年去看，它都一样。用:term[波函数]{id="physics.quantum-mechanics.wave-function"}来说，至少概率密度（probability density）要一直不变。

从这一节起，含时的波函数写$\Psi(x,t)$，只含$x$的写$\psi(x)$。[波函数与概率诠释](lesson:physics.quantum-mechanics.wavefunction)、[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)、[期望值与动量算符](lesson:physics.quantum-mechanics.momentum-operator)里的$\psi(x,t)$，就是这里的$\Psi(x,t)$。

要概率密度不变，最简单的办法是各处的波函数一齐乘上同一个因子。这个因子只和时间有关。所以试一试${\Psi=\psi(x)f(t)}$，$\psi$、$f$都不恒为零。解热方程的[分离变量法](lesson:math.pde.separation-of-variables#def-separation-of-variables)（separation of variables），也是这样开头的。

设势能$V(x)$取实数值，也不随时间变。代进:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，得

$$
i\hbar f'(t)\,\psi(x)=f(t)\Bigl[-\frac{\hbar^2}{2m}\psi''(x)+V(x)\psi(x)\Bigr] .
$$

热方程那里，接着是两边除以乘积。可是$\psi$、$f$为 0 的地方不能除，这里换一个办法。取定一点$x_0$，使${\psi(x_0)\ne0}$，$V$在这一点也没有跳跃。只看这一点，两边除以$\psi(x_0)$，得

$$
i\hbar f'(t)=E\,f(t) .
$$

$E$是方括号在$x_0$处的值，除以$\psi(x_0)$。它和$t$无关，是一个常数，现在还可以是复数。

求导就知道，$f(t)e^{iEt/\hbar}$的导数处处是 0，它是常数。把这个常数并进$\psi$，就可以取${f=e^{-iEt/\hbar}}$。这个因子从不为 0。代回第一个式子，把它约掉，在每一处$x$都有（$V$有跳跃的点除外）

$$
-\frac{\hbar^2}{2m}\psi''(x)+V(x)\psi(x)=E\,\psi(x) .
$$

倒过来，$\psi$满足这个式子，$\psi e^{-iEt/\hbar}$就满足薛定谔方程，代进去就能验证。

和热方程比一比。那里的时间因子是$e^{-D\lambda t}$，越来越小。这里的指数上多了一个$i$，$E$是不为 0 的实数时，因子的模一直是 1。它不变小，只在复平面上转圈。

### 定态薛定谔方程

::anchor{id="def-hamiltonian-operator"}
设势能$V(x)$取实数值。${\hat H=\frac{\hat p^2}{2m}+V=-\frac{\hbar^2}{2m}\dv{^2}{x^2}+V}$叫作:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）。它是总能量的:term[算符]{id="physics.quantum-mechanics.operator"}（operator）。

读法：把函数求两次导数，乘上${-\frac{\hbar^2}{2m}}$，再加上$V$乘这个函数。作用在$\Psi(x,t)$上时，对$x$求的是偏导数。

为什么这样定义：照:term[量子化规则]{id="physics.quantum-mechanics.quantization-rule"}（quantization rule），把经典的能量${\frac{p^2}{2m}+V}$里的$p$换成$\hat p$，就得到它。:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}从此可以写成${i\hbar\pdv\Psi t=\hat H\Psi}$。名字来自分析力学，那里的能量函数叫:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian）。

边界情况：$V$也随时间变时，$\hat H$照样写得出来。可是在不同的$x_0$处算出的$E$，一般随$t$变得不一样。同一个$f(t)$没法都满足，时间和位置就分不开了。

::anchor{id="def-stationary-schrodinger"}
设$V(x)$取实数值，$E$是常数，先许它是复数。不恒为零的$\psi(x)$要满足的方程${\hat H\psi=E\psi}$，即${-\frac{\hbar^2}{2m}\psi''+V\psi=E\psi}$，叫作:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）。$V$在有限个点上有有限的跳跃时，这些点上不要求方程成立，只要求$\psi$、$\psi'$连续。有无限高的墙时，只在粒子能到的地方要求方程成立，墙上和墙外${\psi=0}$。

读法：$\hat H$作用上去，得到的还是$\psi$，只多了一个倍数$E$。

为什么单独给它一个名字：它里面没有$t$，$\psi$和$E$都是未知的，要一起求。这和[求矩阵的特征值](lesson:math.linear-algebra.eigenvalues#def-eigen)（eigenvalue）是同一个样子，那里是${A\vb v=\lambda\vb v}$。

边界情况：$V$有跳跃时，$\psi''$一般跟着跳，$\hat H\psi$在这几个点上没有值。含$\hat H\psi$的积分逐段算，少了几个点不影响结果。

分立的能量也从这里来。单看方程，$E$取哪个实数都解得出$\psi$。可是粒子被关在一处时，还要$\psi$能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），有墙的话，在墙上又是 0。这常常只有一些特别的$E$才做得到。

例如两头是墙，中间${V=0}$。令${\lambda=\frac{2mE}{\hbar^2}}$，方程就是${-\psi''=\lambda\psi}$，两端为 0。这正是热方程那里的[特征值问题](lesson:math.pde.separation-of-variables#def-eigen)，$\lambda$只能取一列分立的值。一般的势能怎样，见[束缚态的一般性质](lesson:physics.quantum-mechanics.bound-states)。

### 定态

::anchor{id="def-stationary-state"}
设$V(x)$取实数值，$\psi$满足:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}，$E$是实数。又设$\psi$能:term[归一化]{id="physics.quantum-mechanics.normalization"}，或者虽然不能，却在整条直线上有界（bounded），也就是$|\psi|$处处不超过某一个数。:term[波函数]{id="physics.quantum-mechanics.wave-function"}${\Psi(x,t)=\psi(x)e^{-iEt/\hbar}}$描述的状态叫作:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state），$E$叫作它的能量。

读法：把各处的复数画成箭头，所有的箭头一齐转，转得一样快。前后两个时刻的$\Psi$只差一个[常数相位](lesson:physics.quantum-mechanics.wavefunction#def-relative-phase)（overall phase），而它是看不出来的。开头的第一个问题有了答案：$\Psi$一般在动，动的只是这个看不出来的因子。

为什么要求$E$是实数：不然，时间因子的模会按指数变大或变小。$\psi$是:term[够好的波函数]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved wave function）时，不必另外要求，下面的定理会证出来。别的情形，就把它当作条件。

为什么要求能归一化或有界：有的解在远处越来越大，没有止境，描述不了任何状态。例如${V=0}$时，$e^{\kappa x}$（${\kappa>0}$）也满足方程，能量是负的。它往右无限变大，不是定态。

为什么沿用玻尔的名字：能量确定，又什么都不变，正是他要的状态。他设想的圆轨道却不见了。不辐射的理由，还要看电荷怎样分布，见[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)。

边界情况：${V=0}$、$k$是实数时，$e^{ikx}$满足方程。它的能量是$\frac{\hbar^2k^2}{2m}$，模处处是 1，所以也是定态。可是它不能归一化，只能当理想化来用，见[自由粒子](lesson:physics.quantum-mechanics.free-particle)。下面要求$\psi$够好的那几条定理管不到它，它带着动量$\hbar k$。

::anchor{id="thm-stationary"}
定理：设$V(x)$取实数值，$\psi$是[够好的波函数](lesson:physics.quantum-mechanics.momentum-operator#def-well-behaved)，满足定态薛定谔方程，先不假定$E$是实数。那么：（1）$E$一定是实数，${\Psi=\psi e^{-iEt/\hbar}}$是定态，${\expval H=E}$，能量的标准差（standard deviation）${\sigma_H=\sqrt{\expval{H^2}-\expval H^2}}$是 0，这里$H^2$的:term[算符]{id="physics.quantum-mechanics.operator"}取$\hat H$连着作用两次。（2）$|\Psi|^2$不随时间变，算符$\hat Q$不含时间、$\expval Q$有定义时，$\expval Q$也不随时间变。（3）${\expval p=0}$。

读法：定态里，每个不含时间的物理量，平均值都停在原处。能量不但平均是$E$，散布也是 0。

$\sigma_H$照概率论的[方差公式](lesson:math.probability.variance#thm-variance-formula)来写：平方的平均，减去平均的平方，再开方。$H^2$展开以后，有$x$和$p$相乘的项。:term[量子化规则]{id="physics.quantum-mechanics.quantization-rule"}定不下它们的先后，所以要写明取哪一种。

:::proof
**证明**：（1）方程两边乘$\psi^*$，在$[a,b]$上积分，对$\psi''$那一项分部积分（integration by parts）：

$$
E\int_a^b|\psi|^2\,\dd x=-\frac{\hbar^2}{2m}\,\psi^*\psi'\Big|_a^b+\int_a^b\Bigl(\frac{\hbar^2}{2m}|\psi'|^2+V|\psi|^2\Bigr)\dd x .
$$

$V$有跳跃时逐段做。$\psi$、$\psi'$连续，中间各点的端点项抵消。墙上${\psi=0}$，端点项也是 0。

右边的积分是实数，所以左边的虚部全来自端点项。让$a$、$b$走向两头，端点项不超过$\frac{C^2}{x^4}$的常数倍，趋于 0。左边的积分趋于 1，于是$E$的虚部是 0。

再看能量的平均：时间因子不含$x$，所以${\hat H\Psi=E\Psi}$。乘$\Psi^*$再积分，得${\expval H=E}$。右边仍是$\Psi$的倍数，可以再作用一次$\hat H$，又多出一个$E$。所以${\expval{H^2}=E^2}$，${\sigma_H=0}$。

（2）$E$是实数，时间因子的模是 1，所以${|\Psi|^2=|\psi|^2}$。$\hat Q$不含时间，时间因子可以提到它的外面，再和$\Psi^*$里的共轭相乘，得 1。剩下的$\int\psi^*\hat Q\psi\,\dd x$里没有$t$。

（3）由方程，$\psi''$在$V$连续的地方也连续。波函数是够好的，在远处$|\Psi|$和$\bigl|\pdv\Psi x\bigr|$都不超过$\frac C{x^2}$。时间因子的模是 1，所以这个$C$不随时间变。

于是在任意一段时间里，都可以用[平均位置的速度](lesson:physics.quantum-mechanics.momentum-operator#thm-mean-velocity)那条定理，得${\expval p=m\dv{\expval x}t}$。由（2），$\expval x$不变，所以${\expval p=0}$。
:::

（1）说的是照:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）的规则算出的平均和散布。每次测能量是不是都得到$E$，这里还没有说，见[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables)和[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)。

### 不同能量的定态正交

::anchor{id="thm-stationary-orthogonal"}
定理：设$V(x)$取实数值，$\psi_m$、$\psi_n$都是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}:term[波函数]{id="physics.quantum-mechanics.wave-function"}，各自满足:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}，能量${E_m\ne E_n}$。那么${\int\psi_m^*\psi_n\,\dd x=0}$，这时说两者正交（orthogonal）。

:::proof
**证明**：$V$和$E_m$都是实数，方程取共轭，$\psi_m^*$也满足它。把$\psi_n$的方程乘上$\psi_m^*$。再把$\psi_m^*$的方程乘上$\psi_n$。两式相减，含$V$的项抵消：

$$
(E_n-E_m)\,\psi_m^*\psi_n=-\frac{\hbar^2}{2m}\bigl(\psi_m^*\psi_n''-(\psi_m^*)''\psi_n\bigr)=-\frac{\hbar^2}{2m}\bigl(\psi_m^*\psi_n'-(\psi_m^*)'\psi_n\bigr)' .
$$

右边是一个导数，积分只剩下两端的值。$V$有跳跃、有墙时，和上一个证明一样，中间各点抵消，墙上是 0。在远处，两端的值也不超过$\frac1{x^4}$的常数倍，趋于 0。左边的积分乘${E_n-E_m}$等于 0，而${E_n\ne E_m}$，积分只能是 0。
:::

读法：两个矢量的对应分量相乘再相加，得 0 就是垂直。这里换成两个函数的值相乘再积分，前一个先取共轭。拿它可以把一个函数在各个:term[定态]{id="physics.quantum-mechanics.stationary-state"}上的份额逐一挑出来，下面就用到。

边界情况：能量相同时，这条定理什么也没说。$\psi$和$i\psi$的能量相同，${\int\psi^*\cdot i\psi\,\dd x=i}$，就不是 0。

### 一般的解

粒子不一定处在:term[定态]{id="physics.quantum-mechanics.stationary-state"}里。可是:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}是线性的，把几个定态:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来，仍然是解。

::anchor{id="thm-general-solution"}
定理（定态的叠加）：设$V(x)$取实数值，$\psi_1,\dots,\psi_N$都是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}:term[波函数]{id="physics.quantum-mechanics.wave-function"}，满足:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}，能量依次是$E_1,\dots,E_N$，两两正交，又设开始时的波函数已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，并且${\Psi(x,0)=\sum_{n=1}^Nc_n\psi_n(x)}$。那么：（1）薛定谔方程的解里，满足[总概率不变的条件](lesson:physics.quantum-mechanics.schrodinger-equation#thm-total-probability)、开始时又处处等于$\Psi(x,0)$的，有且只有一个，就是${\Psi(x,t)=\sum_{n=1}^Nc_n\psi_n(x)e^{-iE_nt/\hbar}}$。（2）${c_n=\int\psi_n^*\,\Psi(x,0)\,\dd x}$，${\sum_{n=1}^N|c_n|^2=1}$。（3）${\expval H=\sum_{n=1}^N|c_n|^2E_n}$，不随时间变。

读法：先把开始时的波函数拆成定态，再让每一项乘上自己的时间因子，最后加起来。能量不同的项，转得快慢不同，提不出一个共同的因子。能量互不相同时，两两正交自动成立。

:::proof
**证明**：（1）每一项都是解，由[线性](lesson:physics.quantum-mechanics.schrodinger-equation#thm-schrodinger-linear)，和也是解，${t=0}$时又正是给定的波函数。

再查总概率不变的条件。和证${\expval p=0}$时一样，$\psi_n''$在$V$连续的地方都连续。

这个和只有有限项，每一项都是够好的，时间因子的模又是 1。所以它和它对$x$的导数都有界，在远处都不超过$\frac1{x^2}$的常数倍。这些界不随时间变，条件就满足了。

再说为什么只有一个：两个解都满足这些条件，开始时又处处相等，[以后也处处相等](lesson:physics.quantum-mechanics.schrodinger-equation#thm-initial-state)。

（2）$\Psi(x,0)$乘$\psi_m^*$再积分。由正交，只留下${n=m}$的一项，得$c_m$。同样，$|\Psi(x,0)|^2$展开以后，${m\ne n}$的项积分都是 0，剩下${\sum|c_n|^2=1}$。

（3）${\hat H\Psi=\sum c_nE_n\psi_ne^{-iE_nt/\hbar}}$。乘$\Psi^*$再积分，仍旧只留下同一个$n$的项，时间因子和自己的共轭相乘得 1，就是要证的。
:::

::anchor{id="def-expansion-coefficient"}
设$\psi_1,\dots,\psi_N$是归一化、两两正交的波函数，${\Psi(x,0)=\sum_{n=1}^Nc_n\psi_n(x)}$。复常数$c_n$叫作$\Psi(x,0)$在$\psi_n$上的:term[展开系数]{id="physics.quantum-mechanics.expansion-coefficient"}（expansion coefficient），它等于${\int\psi_n^*\,\Psi(x,0)\,\dd x}$。

读法：$c_n$的模说$\psi_n$占多少，辐角说这一项从哪个相位开始转。

为什么单独起名：$\psi_n$取定以后，开始时的状态就由这一列数说全了。

边界情况：$\psi_n$可以乘上一个常数相位，仍是同一个状态。这时$c_n$的辐角跟着变，模不变。

以后会看到，各个$E_n$互不相同时，$|c_n|^2$是测能量时得到$E_n$的概率，见[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)。

开始时的波函数，常常要拆成无穷多项。这时级数怎样算收敛，加上时间因子以后能不能逐项求导，都要另外说。热方程里，$e^{-D\lambda_nt}$越来越小，帮着级数收敛。这里的时间因子模是 1，帮不上忙。

[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)里，能不能展开由傅里叶级数（Fourier series）保证。一般的势能要逐个问题来说，这里不证。

也有的势能，求和不够用。${V=0}$、又没有墙时，连一个能归一化的定态也没有，求和要换成积分，见[自由粒子](lesson:physics.quantum-mechanics.free-particle)。

### 两个定态叠加，密度就晃动

::anchor{id="thm-superposition-frequency"}
定理：设$\psi_1$、$\psi_2$满足同一个势能的:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}，能量是实数，${E_1\ne E_2}$，$c_1$、$c_2$是复常数，${\Psi=c_1\psi_1e^{-iE_1t/\hbar}+c_2\psi_2e^{-iE_2t/\hbar}}$。那么${|\Psi|^2=|c_1\psi_1|^2+|c_2\psi_2|^2+2\Re\bigl(c_1^*c_2\psi_1^*\psi_2e^{-i(E_2-E_1)t/\hbar}\bigr)}$。在每一处，第三项或者一直是 0，或者按余弦振荡，频率是$\frac{|E_2-E_1|}h$。

:::proof
**证明**：前一个式子就是[干涉项的定理](lesson:physics.quantum-mechanics.wavefunction#thm-interference-term)，两个时间因子合成了一个。记${c_1^*c_2\psi_1^*\psi_2=re^{i\beta}}$，$r$是它的模。第三项是${2r\cos\bigl(\frac{(E_2-E_1)t}\hbar-\beta\bigr)}$，角频率是$\frac{|E_2-E_1|}\hbar$，除以$2\pi$就是频率。
:::

读法：第三项叫干涉项（interference term）。两支箭头各转各的，:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase）就均匀地变，每秒转$\frac{|E_2-E_1|}h$圈。单独哪一个:term[定态]{id="physics.quantum-mechanics.stationary-state"}都不动，合在一起，概率密度就来回晃。

这个频率似曾相识。玻尔的:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}（frequency condition）${h\nu=E_2-E_1}$，给出的正是它。玻尔只好把频率条件当作假设，说不出原子里有什么在以频率$\nu$运动。现在看到，:term[叠加]{id="physics.quantum-mechanics.superposition"}以后的概率密度正以这个频率晃动。

边界情况：照一般解的定理，$|c_1|$、$|c_2|$一直不变。所以单靠这里的方程，原子不会从一个定态:term[跃迁]{id="physics.quantum-mechanics.transition"}（transition）到另一个。那要把光也算进来，见[原子的辐射跃迁与选择定则](lesson:physics.quantum-mechanics.radiative-transitions)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.1, 1.1], y: [-2, 3.4] }
functions:
  - expr: "2*max(0, sin(pi*x))^2*(cos(al*pi/180)^2 + 4*sin(al*pi/180)^2*cos(pi*x)^2 + 4*sin(al*pi/180)*cos(al*pi/180)*cos(pi*x)*cos(2*pi*s))"
    label: |
      $|\Psi|^2$
  - expr: "sqrt(2)*max(0, sin(pi*x))*(cos(al*pi/180)*cos(2*pi*s/3) + 2*sin(al*pi/180)*cos(pi*x)*cos(8*pi*s/3))"
    label: |
      $\Re\Psi$
sliders:
  - name: s
    min: 0
    max: 3
    step: 0.05
    default: 0.2
    label: |
      时间$t$（以$\frac h{E_2-E_1}$为单位）
  - name: al
    min: 0
    max: 90
    step: 15
    default: 45
    label: |
      混合角$\alpha$（度）
:::

粒子关在两堵无限高的墙之间，中间${V=0}$，${\Psi=\cos\alpha\,\psi_1e^{-iE_1t/\hbar}+\sin\alpha\,\psi_2e^{-iE_2t/\hbar}}$。$\psi_1$、$\psi_2$是能量最低的两个:term[定态]{id="physics.quantum-mechanics.stationary-state"}，形状就是热方程里两端为 0 的前两个正弦。能量正比于前面的$\lambda$，热方程那里它正比于编号$n$的平方。所以${E_2=4E_1}$，详细的见[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)。

横轴是位置（图上写作 x），以两墙的距离为单位，纵轴（图上写作 y）是两个量的值。

先把$\alpha$拖到${0^\circ}$或${90^\circ}$，只剩一个定态。拖动时间，$\Re\Psi$上下翻动，$|\Psi|^2$一动不动。再把$\alpha$放到中间，$|\Psi|^2$就在左右两边来回晃，每过一个时间单位晃完一次。

## 例题

### 例 1　铯钟的「摆」

铯-133 原子有两个靠得极近的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level），原子在它们之间:term[跃迁]{id="physics.quantum-mechanics.transition"}时，放出或吸收微波。1967 年起，这种微波振动 9 192 631 770 个周期所用的时间，就定义为 1 秒。

这两个能级相差多少 eV？原子处在两个状态的:term[叠加]{id="physics.quantum-mechanics.superposition"}里时，:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}一秒转多少圈？

**为什么想到这么做**：由:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}，能级差是$h\nu$。铯原子有 55 个电子，状态写不成一条$\psi(x)$。但能量确定的状态仍带着因子$e^{-iEt/\hbar}$，两个状态叠加以后的晃动也一样。对铯、钠这样的真实原子，这两条这里都当已知。

**推导**：${\nu=9\,192\,631\,770\,\mathrm{Hz}}$，所以

$$
E_2-E_1=h\nu\approx4.136\times10^{-15}\,\mathrm{eV\cdot s}\times9.193\times10^9\,\mathrm{s^{-1}}\approx3.80\times10^{-5}\,\mathrm{eV} .
$$

相对相位每秒转$\frac{E_2-E_1}h$圈，正好又是 9 192 631 770 圈。

钟都要有一个来回重复的东西，机械钟用摆，铯钟用的就是这个相对相位。它转一圈只要约$1.1\times10^{-10}\,\mathrm s$，所以数错一圈，也只差一百亿分之一秒左右。单独一个:term[定态]{id="physics.quantum-mechanics.stationary-state"}什么都不变，当不了钟，要两个合起来才行。

### 例 2　在两个薄层之间来回跑的电子

两层砷化镓薄膜紧挨着，中间隔着极薄的一层别的材料。电子关在左层里的状态记作$\psi_L$，关在右层里的记作$\psi_R$。两者都取实数值，各自:term[归一化]{id="physics.quantum-mechanics.normalization"}，几乎不重叠。调好电压，使两层里的能量对齐以后，电子最低的两个:term[定态]{id="physics.quantum-mechanics.stationary-state"}是

$$
\psi_1=\frac{\psi_L+\psi_R}{\sqrt2},\qquad \psi_2=\frac{\psi_L-\psi_R}{\sqrt2},\qquad E_2-E_1=6.2\,\mathrm{meV} .
$$

开始时电子在左层。多久以后它跑到右层？来回的频率多大？

**为什么想到这么做**：$\psi_L$不是定态，不能直接乘时间因子。先把它拆成两个定态，各乘各的因子，再合起来，看左层的部分还剩多少。

**推导**：两式相加，${\Psi(x,0)=\psi_L=\frac{\psi_1+\psi_2}{\sqrt2}}$。记${\theta=\frac{(E_2-E_1)t}\hbar}$。各乘上时间因子，提出公共的$e^{-iE_1t/\hbar}$，再换回左、右两层的状态：

$$
\Psi=\frac{e^{-iE_1t/\hbar}}{\sqrt2}\bigl(\psi_1+e^{-i\theta}\psi_2\bigr)
=e^{-iE_1t/\hbar}\Bigl(\frac{1+e^{-i\theta}}2\,\psi_L+\frac{1-e^{-i\theta}}2\,\psi_R\Bigr) .
$$

两部分几乎不重叠，干涉项可以不计。电子在左层的概率，就是$\psi_L$前面系数的模的平方：

$$
P_L=\frac{|1+e^{-i\theta}|^2}4=\frac{1+\cos\theta}2=\cos^2\frac\theta2 .
$$

${\theta=\pi}$时它是 0，电子全在右层。这时

$$
t=\frac{\pi\hbar}{E_2-E_1}=\frac h{2(E_2-E_1)}\approx3.3\times10^{-13}\,\mathrm s=0.33\,\mathrm{ps} .
$$

来回一趟是它的两倍，频率是${\frac{E_2-E_1}h\approx1.50\times10^{12}\,\mathrm{Hz}}$，即$1.50\,\mathrm{THz}$。

没有谁来推，电子自己从一边跑到另一边，又跑回来。算法和[弱耦合的两个物块](lesson:physics.oscillations-waves.normal-modes)例 2 一样，在那里来回倒的是振动，在这里是找到电子的概率。

1992 年，有人用极短的激光脉冲在这样的双层里激出电子，真的收到了约$1.5\,\mathrm{THz}$的电磁波。来回晃的电荷，像一根小天线。过几皮秒信号就弱下去了，因为电子受到周围的扰动，:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}乱了。这里的双层是一维的模型，没有算这些扰动。

## 常见误区

- 「:term[定态]{id="physics.quantum-mechanics.stationary-state"}就是电子静止不动。」[平均动能大于 0](lesson:physics.quantum-mechanics.momentum-operator#thm-real-wave-momentum)，:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}定态也不例外。有墙时，$\psi$在墙上有尖角，动能[照样大于 0](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)。不变的是概率密度和各个平均值，${\expval p=0}$只说向左、向右的平均起来抵消。
- 「处在两个定态的:term[叠加]{id="physics.quantum-mechanics.superposition"}里，就是一会儿在这一个，一会儿在那一个。」拿例 2 来看，$\psi_1$、$\psi_2$里的电子都是左右各一半。照这种说法，左层的概率该一直是一半，实际上它从 1 变到 0。两项同时都在，差别就出在干涉项。
