---
id: physics.quantum-mechanics.path-integrals
title: |
  路径积分
goal: |
  会把传播子写成对一切路径的求和，由它推出薛定谔方程和经典极限，并把虚时间的路径积分认作配分函数。
prerequisites: [physics.quantum-mechanics.heisenberg-picture, physics.quantum-mechanics.wkb-approximation, physics.analytical-mechanics.hamiltons-principle, math.complex-analysis.jordan-lemma, physics.thermal-physics.boltzmann-distribution]
minutes: 102
summary: |
  每条折线贡献$e^{iS/\hbar}$，合起来是传播子；换成虚时间，得配分函数。
status: reviewed
---

## 这一节要回答的问题

普林斯顿的一间酒馆里，费曼（Richard Feynman）身边坐下一位刚从欧洲来的客人，耶勒（Herbert Jehle）。费曼问他：有没有什么办法，从经典力学的作用量（action）出发，做出量子力学？

第二天在图书馆，耶勒翻出狄拉克（Paul Dirac）1933 年的一篇文章。里面有一个量，把:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）从一刻带到稍后一刻。文章说，它「相当于」$e^{iS/\hbar}$，$S$是经典的作用量。

费曼问：「相当于」是什么意思？他当场在黑板上算了起来。中间那个词，到底该换成什么？换好以后，量子力学会变成什么样子？

## 讲解

### 屏上全是缝

双缝实验里，电子到屏上一点有两条路。没有留下走哪条路的痕迹时，[两路的波要相加](lesson:physics.quantum-mechanics.wavefunction#def-two-paths)。缝开成十条，就加十份。

再在中间多放一层板，也开十条缝。现在说清一条路，要说两件事：第一层穿哪条缝，第二层穿哪条缝。一共一百条路，加一百份。

板越加越多，每层的缝也越开越多。最后板上全是缝，等于没有板，算法却没有变。每一刻粒子可以在任何地方，把这些地方依次连起来，是一条折线。每条折线都算一份。

要把这幅图写成算式，得回答两个问题：各份怎样加，一份是多少。先看怎样加。

::anchor{id="def-kernel"}
质量为$m$的粒子在直线上运动，势能$V(x)$不随时间变，其间没有测量，积分都从$-\infty$到$+\infty$。如果对每个:term[波函数]{id="physics.quantum-mechanics.wave-function"}都有${\psi(x,t)=\int K(x,t;y)\,\psi(y,0)\,\dd y}$，$K(x,t;y)$就叫作这个粒子从$y$到$x$、历时$t$的传播子（propagator），也叫核（kernel）。

读法：开始时在$y$处的那一份波，走完这段时间，乘上$K$，加到$x$处。它是[时间演化算符](lesson:physics.quantum-mechanics.heisenberg-picture#def-time-evolution-operator)写成积分的样子。

为什么要它：:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）只管下一瞬间怎样变，传播子管一整段。知道了它，给出任何开始的波函数，做一次积分就行。

边界情况：历时趋于 0 时，粒子还来不及走。这时$K$变成[$\delta$函数](lesson:math.calculus.dirac-delta)$\delta(x-y)$。$K$自己不是能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的波函数，要配上$\psi$再积分。

先走$s$再走$t$，和一次走$s+t$一样。所以

$$
K(x,s+t;y)=\int K(x,t;z)\,K(z,s;y)\,\dd z .
$$

中途的每个位置$z$，就是板上的一条缝。同一条路的前后两段相乘，不同的缝相加。还剩一个问题：一小段路，给多少？

### 「相当于」换成什么

先看一列认识的波。势能处处是常数$V_0$，动量是$p$，平面波就是$e^{i(px-Et)/\hbar}$。这里${E=\frac{p^2}{2m}+V_0}$。

跟着速度为$v$的粒子一起走，${x=vt}$，${p=mv}$。一路上，相位转过

$$
\frac{px-Et}\hbar=\frac{\bigl(mv^2-\frac12mv^2-V_0\bigr)t}\hbar=\frac{\bigl(\frac12mv^2-V_0\bigr)t}\hbar .
$$

括号里是动能减势能，正是拉格朗日量（Lagrangian）。乘上时间，就是这段路的[作用量](lesson:physics.analytical-mechanics.hamiltons-principle#def-action)。粒子走过一段路，波转过的弧度，就是作用量里有几个$\hbar$。

真实的势能会变。可是一小步里，它来不及变多少。所以猜：历时$\varepsilon$的一小步，给出$Ae^{iS/\hbar}$，$A$是还没有定的数。这一步从$y$直着走到$x$，速度取$\frac{x-y}\varepsilon$，势能取落脚处的。

这个猜法很大胆。平面波里只有一种速度，一小步却要管从任何$y$到任何$x$，快的慢的都有。我们还猜它们共用同一个$A$，和$x-y$无关。对不对，得试一试。

拿平面波去试。没有势能时，它走一步该乘多少，我们早就知道。一个$k$就把$A$定死了。换别的$k$还合不合用，就是对这个猜法的考验。

::anchor{id="thm-short-step"}
**定理（一小步）**　设$V$是分段连续的实函数，$|V(x)|$不超过一个常数乘$1+x^2$，$\psi$任意次可导，它和各阶导数在远处都比$|x|$的任何负次方小得快。对${\varepsilon>0}$，记${S_\varepsilon(x,y)=\frac{m(x-y)^2}{2\varepsilon}-\varepsilon V(x)}$，${\psi_\varepsilon(x)=\int Ae^{iS_\varepsilon(x,y)/\hbar}\,\psi(y)\,\dd y}$。（1）${V=0}$时，要平面波$e^{ikx}$走一步正好乘上$e^{-i\hbar k^2\varepsilon/(2m)}$，$A$只能取${\sqrt{\frac m{2\pi\hbar\varepsilon}}\,e^{-i\pi/4}}$，它对每个实数$k$都合用。（2）取这个$A$，就有不随$x$、$\varepsilon$变的常数$C$，使${\bigl|\psi_\varepsilon-\bigl(\psi-\frac{i\varepsilon}\hbar\hat H\psi\bigr)\bigr|\le C\varepsilon^2}$处处成立，${\hat H\psi=-\frac{\hbar^2}{2m}\psi''+V\psi}$。

约定${\frac1{\sqrt i}=e^{-i\pi/4}}$，这个常数就写成${A=\sqrt{\frac m{2\pi i\hbar\varepsilon}}}$。

:::proof
**证明**：[若尔当引理](lesson:math.complex-analysis.jordan-lemma)第 6 题算过菲涅耳积分（Fresnel integrals）。照它换元，${a>0}$时

$$
\int e^{iaz^2}\,\dd z=\sqrt{\frac\pi a}\;e^{i\pi/4} .
$$

（1）记${a=\frac m{2\hbar\varepsilon}}$，${z=y-x}$。平面波走一步，得到

$$
Ae^{ikx}\int e^{i(az^2+kz)}\,\dd z=A\sqrt{\frac\pi a}\;e^{i\pi/4}\cdot e^{-ik^2/(4a)}\cdot e^{ikx} .
$$

这里配了方：${az^2+kz=a\bigl(z+\frac k{2a}\bigr)^2-\frac{k^2}{4a}}$。而${\frac{k^2}{4a}=\frac{\hbar k^2\varepsilon}{2m}}$，相位已经对了。剩下的要求是${A\sqrt{\frac\pi a}\,e^{i\pi/4}=1}$，这就定出了$A$。

（2）先不管$V$。把$\psi$拆成[波数成分](lesson:physics.quantum-mechanics.uncertainty-wave-packets#def-wavenumber-components)$\tilde\psi(k)$。每个成分乘上$e^{-i\theta}$，${\theta=\frac{\hbar k^2\varepsilon}{2m}}$。（这里换了积分次序，先在有限的一段$y$上换，再把这一段放大，细节略。）

对任何实数$\theta$，都有${|e^{-i\theta}-1+i\theta|\le\frac{\theta^2}2}$。所以走一步的结果，和${\psi+\frac{i\hbar\varepsilon}{2m}\psi''}$相差不超过

$$
\varepsilon^2\cdot\frac{\hbar^2}{8m^2}\cdot\frac1{\sqrt{2\pi}}\int k^4\,|\tilde\psi(k)|\,\dd k .
$$

$\psi$光滑，在远处又降得快，这个积分有限。

再乘上$e^{-i\varepsilon V(x)/\hbar}$。它的模是 1，刚才的误差不会放大。由同一个不等式，它和${1-\frac{i\varepsilon V}\hbar}$相差不超过$\frac{\varepsilon^2V^2}{2\hbar^2}$，和 1 相差不超过$\frac{\varepsilon|V|}\hbar$。

乘开来，一次项正是$-\frac{i\varepsilon}\hbar\hat H\psi$。多出来的项，大小是$\varepsilon^2$乘$V^2\psi$或$V\psi''$这样的函数。$V$涨得不快，$\psi$和$\psi''$降得快，它们都有界。
:::

读法：走了一小步，$\psi$添上$-\frac{i\varepsilon}\hbar\hat H\psi$。除以$\varepsilon$，再让$\varepsilon$趋于 0，就是:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}。放进去的是经典的作用量，出来的是量子力学的方程。

费曼在黑板上得到的也是这个。他转身对耶勒说：你看，狄拉克教授的意思是，它们成正比。耶勒正忙着往小本子上抄。

边界情况有两个：

- 势能有跳跃时，定理照样成立。可是和薛定谔方程真正的解比，跳跃附近窄窄的一段里，一步就差到$\varepsilon$的量级。一步步走完，步子越细，按平方积分的总误差仍趋于 0，这里不证。
- 没有磁场、势能又光滑时，取来处的、落脚处的或者中点的，差别只在$\varepsilon$的更高次。有磁场时不能这样随便，:term[矢势]{id="physics.electromagnetism.vector-potential"}（vector potential）那一项要取中点，或者取两端的平均。

### 一步接一步

把历时$t$切成$N$小步，每步${\varepsilon=\frac tN}$。落脚的位置依次是$x_0,x_1,\dots,x_N$，${x_0=y}$，${x_N=x}$。这条折线的作用量，是各步加起来：

$$
S_N=\sum_{j=1}^N\Bigl[\frac{m(x_j-x_{j-1})^2}{2\varepsilon}-\varepsilon V(x_j)\Bigr] .
$$

照前面的合成规则接起来，每一步乘一个$Ae^{i\cdots}$，每个中途的位置都积分一遍。

::anchor{id="def-path-integral"}
设$V(x)$是光滑的实函数，$V''$有界。把历时$t$切成$N$步，$S_N$是落脚在$x_0,x_1,\dots,x_N$的折线的作用量，${x_0=y}$，${x_N=x}$，${A=\sqrt{\frac m{2\pi i\hbar\varepsilon}}}$，${\varepsilon=\frac tN}$。把传播子写成${K(x,t;y)=\lim_{N\to\infty}A^N\int\!\cdots\!\int e^{iS_N/\hbar}\,\dd x_1\cdots\dd x_{N-1}}$，这种对一切折线的求和叫作:term[路径积分]{id="physics.quantum-mechanics.path-integral"}（path integral）。

读法：从$y$到$x$的每条折线给一个复数，模对每条折线都一样。除了大家共有的$A^N$，它的辐角是作用量除以$\hbar$。全部加起来，再让折线越来越细。

为什么这样写：:term[算符]{id="physics.quantum-mechanics.operator"}（operator）不见了，只剩一个经典的数。没有哪条路因为古怪就少算一点，也没有人问粒子到底走了哪一条。

边界情况：极限在不在，要分开说。拿光滑、在远处又降得快的$\psi$来，一步一步地走，每步错$\varepsilon^2$的量级。步数是$\frac t\varepsilon$，所以总的误差是$\varepsilon$的量级。

$N$趋于无穷大时，对每个能:term[归一化]{id="physics.quantum-mechanics.normalization"}的$\psi$，得到的:term[波函数]{id="physics.quantum-mechanics.wave-function"}都趋于:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}的解。在上面的条件下这是定理，叫特罗特乘积公式（Trotter product formula），这里不证。

「对一切路径积分」这句话却不能照字面当成普通的积分。$N$变大时，$A^N$的模趋于无穷大，全靠各条路互相抵消，才剩下一个有限的数。这一节始终用折线，步数有限，算完再让$N$变大。这是物理的办法。

### 不受力：弯路加起来，只剩直的

拿最简单的情形试手。

::anchor{id="thm-free-kernel"}
**定理**　:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}（free particle）的传播子是${K(x,t;y)=\sqrt{\frac m{2\pi i\hbar t}}\;e^{\frac{im(x-y)^2}{2\hbar t}}}$，${t>0}$。不管切成多少步，算出来都是它。

:::proof
**证明**：[一小步的定理](lesson:physics.quantum-mechanics.path-integrals#thm-short-step)的（1）里，没有用到$\varepsilon$小。不受力时，平面波走一步该乘的数，对任何历时都一点不差。

接着走两步，乘的两个数相乘，两段时间相加，还是和走一步一样。$\psi$由平面波:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）而成，所以对$\psi$也一样。
:::

读法：指数上的$\frac{m(x-y)^2}{2t}$，是匀速直走的作用量。中途那么多弯路，加起来都不见了，只在前面留下一个数。

把$t$换成$-i\tau$，式子变成

$$
\sqrt{\frac m{2\pi\hbar\tau}}\;e^{-\frac{m(x-y)^2}{2\hbar\tau}} .
$$

这正是[热传导的核](lesson:math.pde.heat-kernel#def-heat-kernel)，热扩散率（thermal diffusivity）换成$\frac\hbar{2m}$。墨水在水里散开，和:term[波函数]{id="physics.quantum-mechanics.wave-function"}在空处散开，式子只差一个$i$。这个换法，后面有大用。

### 灰尘为什么只走一条路

每条路都算同样重的一份，扔出去的石子怎么还是只走抛物线？

先看不受力的，从$A$到$B$，历时$T$。只拿一族路来看：直着走到半途，偏开$u$，再直着走到终点。前半段快了$\frac{2u}T$，后半段慢了$\frac{2u}T$，交叉项抵消，作用量比直走多出

$$
\Delta S=\frac12m\Bigl(\frac{2u}T\Bigr)^2T=\frac{2mu^2}T .
$$

这一族加起来，是$\int e^{2imu^2/(\hbar T)}\,\dd u$。把它想成许多支小箭头，每条路一支，首尾相接。

$u$小时，箭头几乎朝一个方向，越接越远。$u$大了，方向变得越来越快，接着接着就绕起圈来，哪里也去不了。

![左右两幅。左幅是从 A 到 B 的一族路，横轴是时间，半途偏开的多少各不相同，中间七条是蓝色粗线，外面六条是灰色细线。右幅是许多支小箭头首尾相接连成的曲线，中间一段蓝色粗线弯成 S 形，从左下伸到右上，两头的灰色细线各自绕成一个越来越小的圈，一条虚线连着两个圈的中心](cancel.svg)

左边是刚才那一族路，蓝的几条，相位和直走的差不超过$\pi$。右边把每条路的$e^{i\Delta S/\hbar}$画成一支小箭头，照偏开的多少依次接起来。

蓝色一段对应左边蓝线所在的一束，它已经从一头走到了另一头。灰的部分只在两头打转。虚线是全部加起来的结果。

所以要紧的只有中间一束，宽约$\sqrt{\frac{\hbar T}m}$。

别的运动也是这个道理。[哈密顿原理](lesson:physics.analytical-mechanics.hamiltons-principle#def-hamiltons-principle)说，真实运动让作用量取驻值。在它附近稍稍偏开，作用量的一阶变化是 0，一束路步调一致。别处的路，稍稍一挪，作用量就变了许多个$\hbar$，和邻居互相抵消。

::anchor{id="thm-classical-limit"}
**经典极限（classical limit）**　两端和历时取定，真实的路只有一条，稍稍离开它，作用量就多出或者少掉许多个$\hbar$时，:term[路径积分]{id="physics.quantum-mechanics.path-integral"}里没有被抵消的，主要是紧挨着真实的路的一束。别的都相同时，这一束的宽度正比于$\sqrt\hbar$。

这里只讲了思路，没有证明。完整的说法要用驻相法（method of stationary phase），那不在学过的内容里。

[哈密顿原理](lesson:physics.analytical-mechanics.hamiltons-principle)第 7 题问过，粒子是不是事先知道终点，才挑出那条路。现在看得清了。它没有挑，每条路都算了一份，没有抵消掉的那些，恰好在真实的路旁边。

边界情况：真实的路不止一条时，每条旁边各留一束，束与束之间还会干涉。例 1 就是这样。作用量的差别只有一两个$\hbar$时，说不上有哪条路。

### 作用量是二次式时

:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}的指数上，正好是经典的作用量，一点不差。这不是碰巧。

::anchor{id="thm-quadratic-action"}
**定理**　设$V(x)$是$x$的至多二次的实系数多项式。取定历时$t$，设任意两端$y$、$x$之间都恰有一条真实的路，作用量记作$S_{\mathrm{cl}}(x,t;y)$。那么${K(x,t;y)=F(t)\,e^{iS_{\mathrm{cl}}(x,t;y)/\hbar}}$，$F(t)$和两端的位置无关。

:::proof
**证明**：$S_N$是$x_1,\dots,x_{N-1}$的二次多项式。真实的路恰有一条，切得足够细时，使$S_N$取驻值的折线也恰有一条。因为折线满足的方程，正是运动方程一步一步的写法。步子越细，两者的解越靠近（细节略）。

设驻值处的折线是$\bar x_j$，写${x_j=\bar x_j+\eta_j}$。一次项是 0，所以

$$
S_N[x]=S_N[\bar x]+Q_N(\eta) .
$$

$Q_N$是纯二次的部分。它的系数由质量、步长和$V$里$x^2$的系数定，和两端在哪里无关。

积分变量从$x_j$换成$\eta_j$，只是平移。于是

$$
A^N\int\!\cdots\!\int e^{iS_N/\hbar}\,\dd x_1\cdots\dd x_{N-1}=e^{iS_N[\bar x]/\hbar}\cdot A^N\int\!\cdots\!\int e^{iQ_N(\eta)/\hbar}\,\dd\eta_1\cdots\dd\eta_{N-1} .
$$

后一个因子里没有$x$、$y$。步子越切越细时，驻值处的折线趋于真实的路，$S_N[\bar x]$趋于$S_{\mathrm{cl}}$。
:::

读法：弯路的贡献整个提了出来，成为一个只看历时的数。指数上，经典的那条路一个人说了算。

边界情况：$V$里有三次或更高次的项时，$\eta$的各次项里带着$\bar x$，提不出来。这时$K$一般没有现成的式子。

最有用的例子是:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}（quantum harmonic oscillator）。

::anchor{id="thm-oscillator-kernel"}
**定理**　角频率是$\omega$的谐振子，${0<t<\frac\pi\omega}$时，${K(x,t;y)=\sqrt{\frac{m\omega}{2\pi i\hbar\sin\omega t}}\;e^{iS_{\mathrm{cl}}/\hbar}}$，${S_{\mathrm{cl}}=\frac{m\omega}{2\sin\omega t}\bigl[(x^2+y^2)\cos\omega t-2xy\bigr]}$。

:::proof
**证明**：先求作用量。记沿途的时刻是$s$，从$y$到$x$的真实的路是

$$
q(s)=\frac{x\sin\omega s+y\sin\omega(t-s)}{\sin\omega t} .
$$

把$\frac12m\dot q^2$分部积分，再用${\ddot q=-\omega^2q}$，沿途的积分正好和势能的一项抵消，只剩两端：${S_{\mathrm{cl}}=\frac12m\bigl[q\dot q\bigr]_0^t}$。代入就是定理里的式子。

由[二次式的定理](lesson:physics.quantum-mechanics.path-integrals#thm-quadratic-action)，${K=F(t)\,e^{iS_{\mathrm{cl}}/\hbar}}$。$K$作为$x$、$t$的函数满足:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}。代进去，约掉$K$：

$$
i\hbar\frac{F'}F-\pdv{S_{\mathrm{cl}}}t=\frac1{2m}\Bigl(\pdv{S_{\mathrm{cl}}}x\Bigr)^2-\frac{i\hbar}{2m}\pdv{^2S_{\mathrm{cl}}}{x^2}+\frac12m\omega^2x^2 .
$$

直接求导，得${\pdv{S_{\mathrm{cl}}}t=-\frac1{2m}\bigl(\pdv{S_{\mathrm{cl}}}x\bigr)^2-\frac12m\omega^2x^2}$。所以没有$i$的几项自己抵消，剩下

$$
\frac{F'}F=-\frac1{2m}\pdv{^2S_{\mathrm{cl}}}{x^2}=-\frac\omega2\cdot\frac{\cos\omega t}{\sin\omega t} .
$$

它的解是${F=\frac c{\sqrt{\sin\omega t}}}$，$c$是常数。历时很短时，力还来不及起作用，$F$要和自由粒子的$\sqrt{\frac m{2\pi i\hbar t}}$合上。所以${c=\sqrt{\frac{m\omega}{2\pi i\hbar}}}$。
:::

读法：解一个经典的运动，算一次作用量，再定一个数，量子的演化就全有了。

边界情况：$t$走到半个周期$\frac\pi\omega$，分母是 0。这时从$y$出发的真实的路全都到了$-y$，两端之间的路不再恰好一条，定理管不到。过了这一刻会怎样，见第 6 题。

### 把时间换成虚的

能量是$E_n$的状态，过了$t$，乘上$e^{-iE_nt/\hbar}$。温度是$T$时，它的[玻尔兹曼因子](lesson:physics.thermal-physics.boltzmann-distribution#def-boltzmann-factor)（Boltzmann factor）是$e^{-\beta E_n}$，${\beta=\frac1{\kB T}}$。两个式子太像了：把$t$换成$-i\beta\hbar$，前一个就成了后一个。

::anchor{id="def-imaginary-time"}
把传播子里实的历时$t$换成$-i\tau$，$\tau$是正的实数。这个$\tau$叫作:term[虚时间]{id="physics.quantum-mechanics.imaginary-time"}（imaginary time）。

读法：$e^{-iEt/\hbar}$变成$e^{-E\tau/\hbar}$，转圈变成了衰减。

为什么要它：:term[路径积分]{id="physics.quantum-mechanics.path-integral"}里一圈圈转的数，变成正的、降得很快的数。积分好算了，也和热学接上了。

边界情况：它是一种算法，不是有一只钟这样走。能这样换，要$V$不随时间变，而且粒子的能量要有下限，不然$e^{-E\tau/\hbar}$没有上限。温度$T$对应的是${\tau=\beta\hbar}$。室温下它只有$2.5\times10^{-14}\,\mathrm s$。

一小步的因子怎样变？把$\varepsilon$换成$-i\varepsilon$，动能一项翻了号，

$$
e^{\frac i\hbar\bigl[\frac{m(x-y)^2}{2\varepsilon}-\varepsilon V\bigr]}\ \longrightarrow\ e^{-\frac1\hbar\bigl[\frac{m(x-y)^2}{2\varepsilon}+\varepsilon V\bigr]} .
$$

减号变成加号，方括号里成了动能加势能，乘上时间。

热学要的是各级能量的玻尔兹曼因子加起来。它怎样从传播子里出来？设粒子的能量是一级一级的，$\psi_n$是:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）。

把开始的$\psi$照定态拆开，第$n$份的系数是$\int\psi_n^*(y)\,\psi(y,0)\,\dd y$。走过$t$，这一份乘上$e^{-iE_nt/\hbar}$。合起来，和[传播子的定义](lesson:physics.quantum-mechanics.path-integrals#def-kernel)一比，

$$
K(x,t;y)=\sum_n\psi_n(x)\,\psi_n^*(y)\,e^{-iE_nt/\hbar} .
$$

把$t$换成$-i\beta\hbar$，每一份就乘上$e^{-\beta E_n}$。再让终点就是起点，${x=y}$，出现的是$|\psi_n(x)|^2$。对$x$积分，每个都是 1，剩下的正是$\sum_ne^{-\beta E_n}$。

::anchor{id="thm-ring-of-beads"}
**定理（一圈珠子）**　设$V(x)$是光滑的实函数，有下界，$V''$有界，粒子的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）是$E_n$，配分函数（partition function）${Z=\sum_ne^{-\beta E_n}}$有限。那么${Z=\lim_{N\to\infty}\bigl(\frac{mN}{2\pi\beta\hbar^2}\bigr)^{N/2}\int\!\cdots\!\int e^{-\beta U_N}\,\dd x_1\cdots\dd x_N}$，其中${U_N=\sum_{j=1}^N\bigl[\frac12\kappa_N(x_j-x_{j-1})^2+\frac1NV(x_j)\bigr]}$，${\kappa_N=\frac{mN}{\beta^2\hbar^2}}$，$x_0$就是$x_N$。

:::proof
**证明思路**：把虚时间$\beta\hbar$切成$N$步，${\varepsilon=\frac{\beta\hbar}N}$。每步乘上${\sqrt{\frac m{2\pi\hbar\varepsilon}}}$和刚才的指数因子。各步的指数加起来，

$$
-\frac1\hbar\sum_j\Bigl[\frac{m(x_j-x_{j-1})^2}{2\varepsilon}+\varepsilon V(x_j)\Bigr]=-\beta\sum_j\Bigl[\frac{mN}{2\beta^2\hbar^2}(x_j-x_{j-1})^2+\frac1NV(x_j)\Bigr] .
$$

起点和终点是同一点，再对它积分，就是$U_N$的式子。极限为什么存在、为什么能和积分换次序，这里不证。
:::

读法：右边是$N$颗经典珠子的配分函数。它们排成一圈，挨着的两颗用弹簧连着，每颗只受到$\frac1N$的势能。在每个温度上，一个量子粒子的配分函数，等于颗数趋于无穷多时这圈珠子的配分函数。

别忘了弹簧的劲度$\kappa_N$里有$\beta$。换一个温度，就要换一副弹簧。拿一副不变的弹簧去算能量随温度怎样变，会算错。

边界情况：只取一颗珠子，它和自己相连，弹簧没有伸长，式子就是经典的配分函数。量子的效应，全在弹簧里。

![三幅并排的示意图。左幅是八颗珠子，挨着的两颗用弹簧连着，围成一圈。中幅是左右两圈，每圈六颗珠子，各自首尾相接的那根弹簧画成蓝色。右幅珠子的位置和中幅一样，蓝色的两根弹簧改接到对方的圈上，两圈连成一个大圈](beads.svg)

左边是一个粒子的一圈。珠子本来只在直线上，画成散开的，便于看。中间是两个一样的原子，各成一圈。

右边只改接了蓝色的两根弹簧，两圈就连成了一个大圈。原子一样时，这种接法也要算进去。这件事这里当已知，第 4 题要用。

拿谐振子核对。记${b=\beta\hbar\omega}$。把${t=-i\beta\hbar}$代进[谐振子的传播子](lesson:physics.quantum-mechanics.path-integrals#thm-oscillator-kernel)，正弦成了$-i\sinh b$，余弦成了$\cosh b$。取${x=y}$，再对$x$做高斯积分（Gaussian integral）：

$$
Z=\sqrt{\frac{m\omega}{2\pi\hbar\sinh b}}\int e^{-\frac{m\omega}\hbar x^2\tanh\frac b2}\,\dd x=\frac1{\sqrt{2\sinh b\,\tanh\frac b2}}=\frac1{2\sinh\frac b2} .
$$

另一边，把[能级](lesson:physics.quantum-mechanics.oscillator-ladder#thm-oscillator-levels)一级一级加，

$$
\sum_{n=0}^\infty e^{-(n+\frac12)b}=\frac{e^{-b/2}}{1-e^{-b}}=\frac1{2\sinh\frac b2} .
$$

两边一样。前一个算法里，一级能量也没有解过，连最低的$\frac12\hbar\omega$都自己出来了。

珠子只有几颗时也算得出来，被积函数还是高斯型的。取${b=4}$，用数值办法求出右边的多重积分：

| 珠子的颗数$N$ | 1 | 2 | 4 | 8 | 16 | 32 | 准确的$Z$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 算出的$Z$ | 0.2500 | 0.1768 | 0.1491 | 0.1408 | 0.1386 | 0.1380 | 0.1379 |

一颗珠子是经典的结果，差了将近一倍。从 4 颗起，颗数每加倍，剩下的误差大约变为原来的四分之一。今天用计算机模拟液氦，用的就是这样的一圈圈珠子，[称质子](lesson:physics.quantum-field-theory.quark-confinement)也是。

### 隧穿：把势能翻过来

粒子的能量$E$低于垒顶。经典的石子滚到半坡就退回来，能量只有这么多，就没有哪条真实的路穿得过去。那么在路径求和里，穿过去的那一份从哪里来？

换成:term[虚时间]{id="physics.quantum-mechanics.imaginary-time"}看。每条路的权重是$e^{-S_{\mathrm E}/\hbar}$，${S_{\mathrm E}=\int\bigl(\frac12m\dot x^2+V\bigr)\dd\tau}$。权重都是正的，最要紧的是$S_{\mathrm E}$最小的路。

和普通的作用量比，$V$翻了号。所以让$S_{\mathrm E}$取驻值的，是粒子在势能$-V$里的经典运动。:term[势垒]{id="physics.quantum-mechanics.potential-barrier"}（potential barrier）翻过来是一个谷，它一路滚过去。

翻过来以后，守恒的是$\frac12m\dot x^2-V$，它等于$-E$。所以在垒里${\frac12m\dot x^2+V=m\dot x^2+E}$，而${m\dot x=\sqrt{2m(V-E)}}$。沿垒从一头积到另一头，历时$\tau$，

$$
S_{\mathrm E}=\int m\dot x\,\dd x+E\tau=\int\sqrt{2m(V-E)}\,\dd x+E\tau .
$$

后一项里没有$V$，只有能量和历时。能量是$E$的状态，哪怕什么也没碰到，过了$\tau$也要乘上$e^{-E\tau/\hbar}$。要问的是垒那边的波是这边的几分之几，两边都有这一份，比的时候约掉了。

留下的因子是$e^{-\gamma}$，${\gamma=\frac1\hbar\int\sqrt{2m(V-E)}\,\dd x}$。概率要平方，是$e^{-2\gamma}$，指数和[WKB 近似的](lesson:physics.quantum-mechanics.wkb-approximation#thm-wkb-tunneling)一样。

拿数看一眼。电子碰上一道平顶的垒，垒顶比它的能量高$1\,\mathrm{eV}$，宽$0.5\,\mathrm{nm}$。这时${\gamma\approx2.6}$，$e^{-2\gamma}$约是千分之六。经典力学里，穿过去的概率是 0。

这里只讲思路，指数前面的系数没有算。

## 几何图像

![三幅并排的示意图，每幅左右各有一个圆点。左幅中间是一层开了两条缝的板，两条折线各穿过一条缝。中幅有两层板，各开五条缝，画了三条折线，每条在每层板上穿过一条缝。右幅没有板，三条折线从左边的圆点弯弯曲曲走到右边的圆点](screens.svg)

左边两条路，加两份。中间一共 25 条路，只画了三条。右边是:term[路径积分]{id="physics.quantum-mechanics.path-integral"}：每一刻的位置都可以是任何地方，折线多到数不清，仍旧一条加一份。右边横着的方向是时间，所以折线不往回走。

## 例题

### 例 1　一路高，一路低

1975 年，科莱拉、奥弗豪瑟和沃纳（Colella、Overhauser、Werner）用硅晶体把一束中子分成两路，再合起来。两路围成一个平行四边形。绕着射来的方向慢慢转动仪器，一路就比另一路高。中子的波长是$1.445\,\text{Å}$，四边形的面积是$10.52\,\mathrm{cm^2}$，${1\,\text{Å}=10^{-10}\,\mathrm m}$。

从平放转到直立，两路的相位差变了多少，条纹（fringes）移过几条？取${g=9.80\,\mathrm{m/s^2}}$，${m_{\mathrm n}=1.675\times10^{-27}\,\mathrm{kg}}$，${h=6.626\times10^{-34}\,\mathrm{J\cdot s}}$。

**为什么想到这么做**：相位是作用量除以$\hbar$。重力很弱，本来该把真实的路重算一遍。可是真实的路让作用量取驻值，路稍稍弯一点，作用量只变一个二阶的小量。所以沿没有重力时的老路，把$-mgz$对时间积分就够了。

**推导**：四边形的两条水平边长$\ell$，直立时高低差$H$，面积${A=H\ell}$。两条斜边，两路各走一条，走法相同，势能的贡献抵消。只有水平边不同。高的一路多出

$$
\Delta S=-mgH\cdot\frac\ell v .
$$

速度由波长定，${v=\frac h{m\lambda}}$，约$2.74\,\mathrm{km/s}$。所以相位差的大小是

$$
\Delta\phi=\frac{|\Delta S|}\hbar=\frac{mgH\ell}{\hbar v}=\frac{2\pi m^2gA\lambda}{h^2} .
$$

代入，${\Delta\phi\approx59.8}$弧度，除以$2\pi$，约 9.5 条条纹。

当年量到的是$54.3\pm2.0$弧度，小了约一成。他们认为，主要的原因是仪器转动时，硅晶体被自己的重量压弯了一点点。后来的实验把这一份另外量出来扣掉，理论和实验只差约百分之一。

白话：两路的高低只差几厘米，中子动能的变化不到百万分之一。它自己觉察不到，两路的步调却差出了将近十圈。

### 例 2　一个氦原子有多大一圈

液氦在$2.17\,\mathrm K$变成:term[超流体]{id="physics.condensed-matter.superfluidity"}（superfluid），流动时没有阻力。这时氦原子的:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}（thermal wavelength）${\lambda=\frac h{\sqrt{2\pi m\kB T}}}$约是$5.9\,\text{Å}$，比相邻原子的间距$3.6\,\text{Å}$还长。

常听到一种说法：这时原子的波彼此重叠了。用一圈珠子看看，一个原子占的地方到底多大。

只看一个不受力的氦原子，珠子取无穷多颗。求各颗珠子到圈的中心的方均根距离$R$。取${m=6.646\times10^{-27}\,\mathrm{kg}}$，${\hbar=1.0546\times10^{-34}\,\mathrm{J\cdot s}}$，${\kB=1.381\times10^{-23}\,\mathrm{J/K}}$。

**为什么想到这么做**：直接找圈的中心很麻烦。随便挑圈上两颗珠子，求它们的距离，要容易得多。两点距离的平方，对一切点对平均，正好是到中心的距离平方平均的 2 倍。

**推导**：圈的总:term[虚时间]{id="physics.quantum-mechanics.imaginary-time"}是${B=\beta\hbar}$。取两颗珠子，从一颗走到另一颗，一边隔$s$，另一边隔$B-s$。两段都是:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}的虚时间传播子，相乘，得到两颗相距$d$的权重：

$$
e^{-\frac{md^2}{2\hbar}\bigl(\frac1s+\frac1{B-s}\bigr)}=e^{-\frac{md^2}{2\hbar}\cdot\frac B{s(B-s)}} .
$$

每个方向上，这是正态分布（normal distribution），方差是$\frac\hbar m\cdot\frac{s(B-s)}B$。三个方向加起来，乘 3。再让$s$跑遍整圈取平均，$\frac{s(B-s)}B$的平均是$\frac B6$：

$$
\overline{d^2}=3\cdot\frac\hbar m\cdot\frac B6=\frac{\beta\hbar^2}{2m},\qquad R^2=\frac12\overline{d^2}=\frac{\hbar^2}{4m\kB T} .
$$

代入，${R=\frac\hbar{\sqrt{4m\kB T}}\approx1.2\,\text{Å}}$。它是热波长的$\frac1{\sqrt{8\pi}}$，约五分之一。

白话：波长有$5.9\,\text{Å}$，圈却只有这么小，比邻居的距离短得多。「波彼此重叠了」这句话，照字面看靠不住。那么$2.17\,\mathrm K$上到底出了什么事？第 4 题接着算。

## 常见误区

- 「粒子其实走了其中一条路，只是我们不知道是哪条。」那样的话，该相加的是各条路的概率，全是正数，加不出暗纹。这里相加的是复数。
- 「真实的路贡献特别大，所以宏观的东西走它。」每条折线的模都一样。它显得要紧，是因为附近的一束没有互相抵消。
- 「折线越切越细，每条路就越来越光滑。」作用量照折线算，中途的位置各自取遍全部实数。切得越细，拐弯越多，见第 5 题。
- 「:term[虚时间]{id="physics.quantum-mechanics.imaginary-time"}说明，时间其实是虚数。」它只是把$e^{-iEt/\hbar}$换成$e^{-\beta E}$的办法。粒子处在温度$T$，这个温度是真的，那一圈珠子绕过的$\beta\hbar$，不是谁的表上走过的时间。
