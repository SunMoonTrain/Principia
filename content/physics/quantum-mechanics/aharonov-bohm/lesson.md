---
id: physics.quantum-mechanics.aharonov-bohm
title: |
  电磁势与阿哈罗诺夫-玻姆效应
goal: |
  会写出带电粒子在电磁场中的哈密顿量和规范变换，并解释阿哈罗诺夫-玻姆效应。
prerequisites: [physics.quantum-mechanics.time-evolution, physics.quantum-mechanics.three-dimensional-box, physics.analytical-mechanics.charged-particle-lagrangian]
minutes: 117
summary: |
  粒子走过的地方没有磁场，绕过磁通量$\Phi$的两路仍差出相位$\frac{q\Phi}\hbar$。
status: reviewed
---

## 这一节要回答的问题

1986 年，外村彰（Akira Tonomura）等人做了一个直径几微米的小磁环，整个包在超导体（superconductor）里。磁场被关在里面，外面量不到漏出来的。最外面又盖了一层金属，不让电子钻进去。

电子的波一半从环心穿过，一半从环外绕过，沿途都没有磁场。会合以后，条纹却错开了。没有碰到磁场的电子，怎么知道环里有磁通量（magnetic flux）？

## 讲解

### 把矢势放进薛定谔方程

[三维势箱](lesson:physics.quantum-mechanics.three-dimensional-box#def-schrodinger-3d)那一节，力都来自势能$V(\vb r,t)$。磁场的力和速度有关，写不成势能的负梯度（gradient），那里的方程管不到。

经典力学早有办法。[电磁场中带电粒子的拉格朗日量](lesson:physics.analytical-mechanics.charged-particle-lagrangian#thm-charged-hamiltonian)给出过这样的哈密顿量（Hamiltonian）：

$$
H=\frac{|\vb p-q\vb A|^2}{2m}+q\varphi .
$$

$\varphi$是标势（scalar potential），$\vb A$是矢势（vector potential），$\vb p$是正则动量（canonical momentum）。照老办法，给$\vb p$戴上帽子，就有了量子力学的写法。

这一节里，$q$是带正负号的电荷。电子的${q=-e}$，$e$是正数。

::anchor{id="def-charged-hamiltonian"}
假设：质量为$m$、电荷为$q$的粒子，速率远小于光速，处在标势$\varphi(\vb r,t)$、矢势$\vb A(\vb r,t)$给出的电磁场里，别的力由势能$V(\vb r,t)$给出，三者都取实数值。它的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）是${\hat H=\frac1{2m}(\hat{\vb p}-q\vb A)^2+q\varphi+V}$，${\hat{\vb p}=-i\hbar\nabla}$，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）满足${i\hbar\pdv\Psi t=\hat H\Psi}$。这里$(\hat{\vb p}-q\vb A)^2$是说，三个分量$\hat p_j-qA_j$各自连着作用两次，再相加。粒子自己的磁矩（magnetic moment）和磁场的作用不在里面，要另外加上。

读法：没有电磁场时，动能是$\frac{\hat{\vb p}^2}{2m}$。有了电磁场，$\hat{\vb p}$的每一处都换成$\hat{\vb p}-q\vb A$，再添上势能$q\varphi$。

为什么这样规定：经典的$H$给出的正是洛伦兹力（Lorentz force），见[那一节](lesson:physics.analytical-mechanics.charged-particle-lagrangian)第 5 题。戴上帽子以后还对不对，经典力学说不了，要由实验检验。这一节讲的条纹，就是检验之一。

边界情况：

- ${\varphi=0}$、${\vb A=0}$时，回到原来的三维方程。
- 电子有:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），也就有磁矩，在磁场里要多一项，见[最小耦合](lesson:physics.analytical-mechanics.charged-particle-lagrangian#def-minimal-coupling)的边界情况。没有磁场的地方，这一项是 0。

展开平方时，次序要紧。$\hat{\vb p}$是求导，碰到乘积$\vb A\Psi$，两个因子都要导：

$$
\hat{\vb p}\cdot(\vb A\Psi)=\vb A\cdot\hat{\vb p}\Psi-i\hbar(\nabla\cdot\vb A)\Psi .
$$

所以

$$
(\hat{\vb p}-q\vb A)^2\Psi=\hat{\vb p}^2\Psi-2q\vb A\cdot\hat{\vb p}\Psi+i\hbar q(\nabla\cdot\vb A)\Psi+q^2|\vb A|^2\Psi .
$$

第三项在经典的式子里看不到。丢了它，总概率就可能不守恒（第 5 题）。选[库仑规范](lesson:physics.electromagnetism.gauge-potentials#thm-coulomb-gauge)（Coulomb gauge），${\nabla\cdot\vb A=0}$，它才没有。

### 动量和速度分了家

:term[动量算符]{id="physics.quantum-mechanics.momentum-operator"}（momentum operator）$\hat{\vb p}$对应的是正则动量。粒子跑得多快，看的是另一个量。

先算$\hat x$和$\hat H$的:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）。$\hat x$和各个势都交换，和$\hat p_y$、$\hat p_z$也交换。再用${\comm{\hat x}{\hat p_x}=i\hbar}$，只剩$x$方向的那一项：

$$
\comm{\hat H}{\hat x}=-\frac{i\hbar}m(\hat p_x-qA_x) .
$$

[平均值的变化率](lesson:physics.quantum-mechanics.time-evolution#thm-expectation-rate)那条定理的条件都满足时，乘上$\frac i\hbar$再取平均，就得到

$$
\dv{}t\expval x=\frac1m\expval{\hat p_x-qA_x} .
$$

所以速度对应$\frac{\hat{\vb p}-q\vb A}m$，和经典的$\frac{\vb p-q\vb A}m$一样。$\hat{\vb p}-q\vb A$对应的是机械动量（mechanical momentum）。:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）说的是概率怎样流动，也要跟着改。

::anchor{id="thm-charged-current"}
定理（带电粒子的概率流）：设质量为$m$、电荷为$q$的粒子处在标势$\varphi$、矢势$\vb A$和势能$V$里，三者都取实数值，$\Psi$满足它的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）。又设$\Psi$和它对$t$的一阶、对坐标的一阶和二阶偏导数都连续，$\vb A$和它对坐标的一阶偏导数也连续。记${\rho=|\Psi|^2}$，${\vb j=\frac1m\Re\bigl(\Psi^*(\hat{\vb p}-q\vb A)\Psi\bigr)=\frac\hbar m\Im(\Psi^*\nabla\Psi)-\frac qm\rho\vb A}$。那么处处有${\pdv\rho t+\nabla\cdot\vb j=0}$。

:::proof
**证明思路**：和没有电磁场时一样，用方程和它的共轭算$\pdv\rho t$，见[三维势箱](lesson:physics.quantum-mechanics.three-dimensional-box)第 5 题。实数的$q\varphi$、$V$、$q^2|\vb A|^2$都抵消。含$\vb A$一次方的两项，正好凑成$\frac qm\nabla\cdot(\rho\vb A)$。完整的证明见第 5 题。
:::

读法：概率守恒还在，只是每一处的流多了$-\frac qm\rho\vb A$。一块地方少掉的概率，都从边界上流出去了。

$\Psi$不为 0 的地方，可以写成${\Psi=\sqrt\rho\,e^{i\theta}}$，$\theta$是辐角（argument）。代进去，

$$
\vb j=\frac\rho m(\hbar\nabla\theta-q\vb A) .
$$

$\hbar\nabla\theta$是正则动量那一份，减去$q\vb A$，剩下的才是真正在跑的。

边界情况：$\Psi$取实数时，$\theta$不随位置变，原来的公式给出流是 0。有了矢势，流是$-\frac qm\rho\vb A$，一般不是 0。所以只看相位（phase）随位置怎样变，还不知道粒子往哪边走。

### 相位和势一起变

电磁势不是唯一的。[规范变换](lesson:physics.electromagnetism.gauge-potentials#thm-gauge-general)（gauge transformation）说，任取函数$\chi(\vb r,t)$，把势换成

$$
\varphi'=\varphi-\pdv\chi t,\qquad \vb A'=\vb A+\nabla\chi ,
$$

电场和磁场都不变。

可是方程里写的是势，不是场。势换了，原来的$\Psi$就不再满足方程。要它重新满足，得把$\Psi$也改一改。

::anchor{id="thm-gauge-covariance"}
定理（:term[波函数]{id="physics.quantum-mechanics.wave-function"}的规范变换）：设质量为$m$、电荷为$q$的粒子处在标势$\varphi$、矢势$\vb A$和势能$V$里，$\chi(\vb r,t)$是取实数值的单值函数，有连续的二阶偏导数。如果$\Psi$满足用$\varphi$、$\vb A$写的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，那么${\Psi'=e^{iq\chi/\hbar}\Psi}$满足用${\varphi'=\varphi-\pdv\chi t}$、${\vb A'=\vb A+\nabla\chi}$写的，$V$照旧。反过来也对。两者的$|\Psi|^2$处处相同，:term[概率流]{id="physics.quantum-mechanics.probability-current"}也处处相同。

:::proof
**证明**：先看对坐标求导。照乘积的法则，

$$
\hat{\vb p}\bigl(e^{iq\chi/\hbar}\Psi\bigr)=e^{iq\chi/\hbar}\bigl(\hat{\vb p}\Psi+q\nabla\chi\,\Psi\bigr) .
$$

减去${q\vb A'=q\vb A+q\nabla\chi}$乘$\Psi'$，多出来的$q\nabla\chi$正好抵消：

$$
(\hat{\vb p}-q\vb A')\Psi'=e^{iq\chi/\hbar}(\hat{\vb p}-q\vb A)\Psi .
$$

也就是说，因子可以原样提到外面。对每个分量再用一次，因子又提到外面，所以

$$
(\hat{\vb p}-q\vb A')^2\Psi'=e^{iq\chi/\hbar}(\hat{\vb p}-q\vb A)^2\Psi .
$$

再看对时间求导。左边多出一项${i\hbar\cdot\frac{iq}\hbar\pdv\chi t\Psi'=-q\pdv\chi t\Psi'}$，右边的$q\varphi'\Psi'$也正好多出$-q\pdv\chi t\Psi'$。两边都只剩同一个因子$e^{iq\chi/\hbar}$，约掉它，就是原来的方程。

因子的模是 1，所以$|\Psi'|^2=|\Psi|^2$。由第二个式子，${\Psi'^*(\hat{\vb p}-q\vb A')\Psi'=\Psi^*(\hat{\vb p}-q\vb A)\Psi}$，概率流也相同。反过来，取$-\chi$再变一次，就回来了。
:::

读法：波函数各处的相位，可以随便重新规定。代价是势要跟着改，改多少由$\chi$定死。两样一起改，说的是同一个状态。

为什么要紧：[常数相位](lesson:physics.quantum-mechanics.wavefunction#def-relative-phase)看不出来，原来只管各处转同一个角。现在各处转的角可以不同，只要$\vb A$一起变。

势和$\chi$都不随时间变时，:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）变成能量相同的定态，所以:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）也不变。

边界情况：

- $\chi$随时间变时，能量的零点会动。例如${\chi=-ct}$，$c$是常数。这时标势处处加了$c$，每个能级都加上$qc$，能级之间的差没有变。
- 「单值」不能丢。绕一圈回到原处，$\chi$要是变了，$\Psi'$在那里就可能接不上。绕着磁通量时，麻烦正出在这里。

### 没有磁场也没有洞的地方，矢势只改相位

磁场是 0，矢势不一定是 0，长螺线管（solenoid）外面就是这样。那里的$\vb A$对:term[波函数]{id="physics.quantum-mechanics.wave-function"}做了什么？

::anchor{id="thm-local-phase"}
定理（局部的相位）：设$D$是单连通（simply connected）区域，$D$里的矢势$\vb A$不随时间变，有连续的偏导数，处处${\nabla\times\vb A=0}$。取定$D$里一点$\vb r_0$，记${g(\vb r)=\int_{\vb r_0}^{\vb r}\vb A\cdot\dd\vb l}$，沿$D$里的路积分。那么电荷为$q$的粒子在$D$里，$\Psi$满足矢势是$\vb A$的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，当且仅当${\Psi=e^{iqg/\hbar}\,\Psi_0}$，$\Psi_0$满足没有矢势、标势和势能都照旧的方程。

:::proof
**证明**：$D$单连通，$\vb A$的旋度（curl）是 0，由[斯托克斯公式的推论](lesson:math.vector-calculus.stokes-theorem#thm-simply-connected-space)（Stokes' theorem），积分和走哪条路无关。所以$g$在每一点只有一个值，而且${\nabla g=\vb A}$。$\vb A$有连续的偏导数，$g$就有连续的二阶偏导数。

从没有矢势的方程出发，取${\chi=g}$作[规范变换](lesson:physics.quantum-mechanics.aharonov-bohm#thm-gauge-covariance)。矢势从 0 变成${0+\nabla g=\vb A}$。$g$不随时间变，标势不变。这正是要的方程。
:::

读法：没有磁场、也没有洞的一块地方，不随时间变的矢势，只让波函数在各处多转一个角。概率密度和:term[概率流]{id="physics.quantum-mechanics.probability-current"}都和没有矢势时一样。

三个条件各有用处：

- **没有洞**：$D$要是绕着一根螺线管，从左边、右边绕到同一点，两个积分差的是管里的磁通量。$g$就没有确定的值，整个$D$写不成一个式子。[磁矢势](lesson:physics.electromagnetism.vector-potential)第 6 题说的就是这个洞。
- **没有磁场**：旋度不是 0，积分就和路有关，再小的一块也不行。
- **$\vb A$不随时间变**：不然，一般会多出电场$-\pdv{\vb A}t$，电子要受力。螺线管里的电流正在变时，就是这样。

### 绕过磁通量的两条路

现在让电子分成两路，从一根很细的长螺线管两侧绕过，在屏上会合。管里有磁通量$\Phi$，不随时间变。管外裹着墙，电子进不去。

先只开第一条路。波都留在一块地方里，这块地方包着源、第一条路和屏，没有把螺线管圈住。它没有洞，上面的定理用得上。$\vb r_0$取在源那里，得

$$
\psi_1=e^{\frac{iq}\hbar\int_1\vb A\cdot\dd\vb l}\,\psi_1^{(0)} ,
$$

$\psi_1^{(0)}$是没有磁通量时这一路的波，积分沿第一条路从源到屏。只开第二条路，换一块地方，同样有$\psi_2$和沿第二条路的积分。

两块地方合起来，就绕着螺线管，有洞了。定理不能一次用在整块上，只能两块各用一次。在源附近，两块地方重合，两个积分相同，两路出发时的步调没有变。

两条路都开，又没有留下走了哪条路的痕迹，[两路的波相加](lesson:physics.quantum-mechanics.wavefunction#def-two-paths)。条纹由:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase）定，也就是$\psi_2$的辐角减去$\psi_1$的辐角。

::anchor{id="thm-ab-phase"}
定理（磁通量带来的相位差）：设磁场只在一块粒子进不去的地方，粒子走得到的地方处处没有磁场，矢势不随时间变。又设电荷为$q$的粒子有两条路从源到屏，各从这块地方的一侧绕过，只开一条路时，波都留在一块没有磁场的单连通区域里，两路都开时，没有留下走了哪条路的痕迹。那么和没有磁通量时相比，第二路对第一路的相对相位多出${\frac q\hbar\oint\vb A\cdot\dd\vb l=\frac{q\Phi}\hbar}$。积分的圈沿第二路过去、沿第一路回来，$\Phi$是穿过这个圈的磁通量，正方向和圈的绕向照右手定则。

:::proof
**证明**：由上面的两个式子，多出来的相对相位是

$$
\frac q\hbar\Bigl(\int_2\vb A\cdot\dd\vb l-\int_1\vb A\cdot\dd\vb l\Bigr)=\frac q\hbar\oint\vb A\cdot\dd\vb l .
$$

沿第一路倒着走，积分变号，两段就接成一个圈。[矢势沿一圈的积分](lesson:physics.electromagnetism.vector-potential#thm-flux-circulation)等于穿过这一圈的磁通量。
:::

读法：两路各多转一个角，两个角之差只看圈住了多少磁通量。路弯一点、直一点，粒子快一点、慢一点，都不要紧。

换一个规范，$\vb A$加上$\nabla\chi$。$\chi$是单值的，它沿一圈的积分是 0。所以相位差和选哪种规范无关。

电子的${q=-e}$，相位差是$-\frac{e\Phi}\hbar$。磁矢势那一节第 7 题给出过它的大小，这里推了出来。

边界情况：这里把波看成只有两路。真实的波还有一部分，绕着管子多转了一圈才到屏上。两束都比波长宽得多，又都离管子够远时，这一部分极小，可以不计。真要算进来，每多转一圈，只多乘一个$e^{\pm iq\Phi/\hbar}$，结果照旧只通过这个因子和$\Phi$有关。

::anchor{id="def-aharonov-bohm-effect"}
带电粒子只经过电场、磁场都是 0 的地方，干涉（interference）条纹、:term[能级]{id="physics.quantum-mechanics.energy-level"}这类测得出的结果，却随着它绕过的磁通量改变。这个现象叫作:term[阿哈罗诺夫-玻姆效应]{id="physics.quantum-mechanics.aharonov-bohm-effect"}（Aharonov–Bohm effect）。

为什么单独起名：经典力学里，电荷受的力只看它所在那一点的电场和磁场。沿途都没有场，走法就和没有螺线管一样。这里却测得出差别。

1949 年，埃伦伯格（Werner Ehrenberg）和西代（Raymond Siday）讨论电子光学时已经写到过它。1959 年，阿哈罗诺夫（Yakir Aharonov）和玻姆（David Bohm）讲清了它的意义，引起了注意。

边界情况：绕过了磁通量，也不一定看得出来。相位差正好是$2\pi$的整数倍时，条纹和没有磁通量时重合。

::anchor{id="def-flux-quantum"}
$\frac h{|q|}$叫作电荷为$q$的粒子的:term[磁通量子]{id="physics.quantum-mechanics.magnetic-flux-quantum"}（magnetic flux quantum）。对单个电子，它是${\frac he\approx4.14\times10^{-15}\,\mathrm{Wb}}$。

读法：绕过的磁通量每多一份，相位差变$2\pi$，条纹挪一整条，又和原来的重合。所以条纹告诉我们的，是$\Phi$除以$\frac h{|q|}$以后余多少，不是$\Phi$本身。

为什么带着$q$：转多大的角由$q\Phi$定，电荷大一倍，一份就小一半。查手册要留心。讲超导体的书说的磁通量子，常指成对的电子的$\frac h{2e}$。

边界情况：它是条纹复原的周期，没有说磁通量只能一份一份地取。电流可以慢慢调，螺线管里的$\Phi$取什么值都行。

电势那一半也一样。设第二路的电子完全在一只金属筒里时，筒的标势变成$\varphi(t)$，筒里各处相同，后来又降回 0。取${\chi=-\int\varphi\,\dd t}$，只随时间变，[规范变换的定理](lesson:physics.quantum-mechanics.aharonov-bohm#thm-gauge-covariance)给出，这一路多转$-\frac q\hbar\int\varphi\,\dd t$。

筒里没有电场，电子不受力，条纹照样会挪。1959 年的那篇文章里，这一半和磁通量那一半是一起提出来的。[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)第 3 题算过一个例子。

### 没有碰到磁场，说准了是什么意思

开头的问题可以回答了。电子的波分成两半，一半穿过环心，一半绕过环外，合起来套住了环里的磁场。会合时的:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}，就记下了磁通量。这句话容易说过头，有四点要说准。

第一，没有碰到，指的是:term[波函数]{id="physics.quantum-mechanics.wave-function"}在有磁场的地方是 0。墙无限高才做得到。真实的墙只能让它小到几乎是 0，实验要另外说明这一点漏进去的不要紧。

第二，电子一路上没有受力。每一路单独的$|\psi_1|^2$、$|\psi_2|^2$都没有变，变的只有干涉项（interference term）。所以屏上亮的那一片停在原处，挪的是那一片里面的条纹。

要是让匀强磁场照着整个装置，两路都会弯，亮的一片也跟着挪。那是洛伦兹力的事，和这里不同。

第三，没有哪一步量出了$\vb A$本身。某一点的$\vb A$，换个规范就变了，条纹不变。量得出的是绕一圈的$\oint\vb A\cdot\dd\vb l$，而且只能知道它除以$\frac h{|q|}$以后余多少。

第四，这说明了什么。经典的说法是，电荷只感觉得到当地的电场和磁场，这不够用了。反过来说矢势才是真正存在的，又过了头，因为同一个实验可以配无穷多个矢势。

实验定得下来的，是绕一圈的那个因子$e^{iq\Phi/\hbar}$。说它是势在当地起作用，还是说磁通量隔着一段距离起作用，算出来的结果一样。

### 一个环就够了

不分成两路，也看得到磁通量。[可观测量](lesson:physics.quantum-mechanics.observables)例 1 里，一个电子在细圆环上。现在让磁通量$\Phi$从环心穿过，环上仍旧没有磁场。

沿环量位置$x$，逆时针为正，周长是${C=2\pi R}$。$\Phi$朝着我们为正，和逆时针的绕向照右手定则对应。环很细，横向总处在能量最低的状态，要紧的只有矢势沿环的分量$A_x$。

$A_x$绕一圈的积分是$\Phi$。取${\chi(x)=\int_0^x\bigl(\frac\Phi C-A_x\bigr)\dd x'}$，绕一圈回到 0，它是单值的。所以总可以换一个规范，让沿环的矢势处处是$\frac\Phi C$。

::anchor{id="thm-ring-flux"}
定理（环上的:term[能级]{id="physics.quantum-mechanics.energy-level"}）：质量为$m$、电荷为$q$的粒子在半径是$R$的细圆环上运动，横向总处在能量最低的状态，沿环没有别的力，环上没有磁场，穿过环的磁通量$\Phi$不随时间变。不计横向那份固定的能量，能级是${E_n=\frac{\hbar^2}{2mR^2}\Bigl(n-\frac{q\Phi}h\Bigr)^2}$，$n$取遍全部整数。$\Phi$的正方向和逆时针的绕向照右手定则对应。编号$n$照沿环的矢势处处是$\frac\Phi{2\pi R}$的写法来数：在编号为$n$的状态里，沿逆时针绕一圈，:term[波函数]{id="physics.quantum-mechanics.wave-function"}的辐角增加$2\pi n$。

:::proof
**证明**：照上面说的换一个规范，让沿环的矢势处处是$\frac\Phi C$。$\Phi$不随时间变，势和$\chi$都可以取成不随时间变的，所以能级不变。这时沿环的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）是

$$
\hat H=\frac1{2m}\Bigl(-i\hbar\dv{}x-\frac{q\Phi}C\Bigr)^2 .
$$

${\psi_n=\frac1{\sqrt C}e^{2\pi inx/C}}$绕一圈接得上，$-i\hbar\dv{}x$作用在它上面，就是乘$\frac{nh}C$。所以它是:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），能量是

$$
\frac1{2m}\Bigl(\frac{nh}C-\frac{q\Phi}C\Bigr)^2=\frac{h^2}{2mC^2}\Bigl(n-\frac{q\Phi}h\Bigr)^2 .
$$

代入${C=2\pi R}$，就是要证的式子。[可观测量](lesson:physics.quantum-mechanics.observables)例 1 证过，全部的$\psi_n$组成正交规范基（orthonormal basis），所以没有别的能级。
:::

读法：绕一圈要接得上，$n$就只能是整数。磁通量不能把$n$变成分数，就把每一级的能量都挪了。

$n$的正负不说明粒子往哪边转。要看机械动量，它是$\frac hC\bigl(n-\frac{q\Phi}h\bigr)$。括号里的数是正的，粒子逆时针转。是负的，顺时针转。

$\Phi$增加一份$\frac h{|q|}$，每个$n$都改由旁边的一个接替，整套能级和原来一样。所以环上的一切也只看$\Phi$除以$\frac h{|q|}$以后的余数。

边界情况：把环剪开一个口，粒子过不去。剩下的一段没有绕成圈，[矢势可以整个变掉](lesson:physics.quantum-mechanics.aharonov-bohm#thm-local-phase)，能级不再随$\Phi$变。要紧的是能绕一整圈。

能量随$\Phi$变，环上就有电流。

::anchor{id="thm-ring-current"}
定理（环上的电流）：设粒子和圆环满足[环上的能级](lesson:physics.quantum-mechanics.aharonov-bohm#thm-ring-flux)那条定理的条件。粒子处在编号为$n$的状态里，沿环的平均电流是${I_n=-\dv{E_n}\Phi=\frac{q\hbar}{2\pi mR^2}\Bigl(n-\frac{q\Phi}h\Bigr)}$，逆时针为正。能量最低的状态带着的这种电流，叫作持续电流（persistent current）。

:::proof
**证明**：在这个状态里，机械动量是${\frac{nh}C-\frac{q\Phi}C}$，速度$v$是它除以$m$。粒子每秒绕$\frac vC$圈，电流是${q\cdot\frac vC=\frac{qh}{mC^2}\bigl(n-\frac{q\Phi}h\bigr)}$。代入${C=2\pi R}$，再把$E_n$对$\Phi$求导，两者只差一个负号。
:::

读法：能量随$\Phi$变化得越陡，电流越大。$\Phi$增加时能量升高的状态，电流是顺时针的。能量降低的状态，电流是逆时针的。

能量最低的状态已经没有更低的可去，这股电流不靠电源推，也不会慢慢停下来。

边界情况看$\Phi$是多少个$\frac h{2|q|}$：

- 是偶数个，也就是整份的$\frac h{|q|}$，最低一级的能量是 0，没有电流。
- 是奇数个，最低的两个状态能量相等，电流一正一负。两者:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来，平均电流可以是 0。
- 不是整数个，最低一级只有一个状态，一定带着电流。

### 超导环里，磁通量是一份一份的

上面的$\Phi$由外面给定。换成超导的环，事情倒了过来。

超导的机理这里不讲，只借用四条已知的事实，来历见[库珀对与 BCS 理论](lesson:physics.condensed-matter.bcs-theory)：

- 导电的电子成对，每对的电荷是$-2e$。
- 所有的对共用同一个:term[波函数]{id="physics.quantum-mechanics.wave-function"}。
- 电流和这个波函数的:term[概率流]{id="physics.quantum-mechanics.probability-current"}成正比，概率流照一个电荷是$-2e$的粒子来算。
- 磁场不太强时，电流和磁场只在表面薄薄的一层里，深约零点一微米。再往里很快就小到可以当作 0。

::anchor{id="thm-flux-quantization"}
定理：设超导环的壁足够厚，环里有一条绕环一圈的闭曲线，沿途没有电流。又设每对电子的电荷是$-2e$，所有的对共用同一个波函数${\Psi=\sqrt\rho\,e^{i\theta}}$，它是单值的，沿这条曲线处处不为 0，电流和$\Psi$的概率流成正比，概率流照电荷是$-2e$的粒子的公式算。那么穿过这条曲线的磁通量是${\Phi=k\frac h{2e}}$，$k$是整数。这叫作:term[磁通量量子化]{id="physics.quantum-mechanics.flux-quantization"}（flux quantization）。

:::proof
**证明**：没有电流的地方，由[概率流的公式](lesson:physics.quantum-mechanics.aharonov-bohm#thm-charged-current)，${\hbar\nabla\theta=q\vb A}$，这里${q=-2e}$。沿曲线绕一圈，$\Psi$要回到原值，$\theta$只能变$2\pi$的整数倍。于是

$$
q\oint\vb A\cdot\dd\vb l=\hbar\oint\nabla\theta\cdot\dd\vb l=2\pi\hbar\,l,\qquad l\text{ 是整数} .
$$

左边是$q\Phi$，所以$\Phi$是$\frac h{2e}$的整数倍。
:::

读法：绕一圈，相位要接得上。环自己不让深处有电流，就只好让磁通量去凑整。

为什么凑得出来：环表面的电流会自己调。外面加的磁场只要没有强到破坏超导，也没有钻进环壁深处，表面的电流就会把差的添上，把多的抵掉。总的磁通量于是停在某一份上。

边界情况：环壁和表面有电流的那一层差不多厚，或者更薄时，不一定找得到没有电流的一圈。找不到时，$\Phi$就不必是整份。

这里和前面两节的事要分清：

- 正常的电子绕着磁通量走，或者在普通的环上，$\Phi$是给定的，可以是任意值。跟着变的是条纹、:term[能级]{id="physics.quantum-mechanics.energy-level"}和电流。
- 超导环的深处没有电流，这一条定死了，跟着变的就是$\Phi$自己。

1961 年，美国和德国的两组人各自量出了冻在超导小管里的磁通量。每一份是$\frac h{2e}$，不是$\frac he$。当时电子成对的理论才提出几年，这是很直接的证据。

## 几何图像

![示意图，把磁环从中间竖着切开。左边是电子源，右边是屏。磁环切出上下两个圆截面，上面一个标着一点，磁场朝着读者，下面一个标着叉，磁场背着读者。每个截面外面都裹着一圈超导体。从源出发有两条路，第一路从上面的截面上方绕过，第二路从两个截面之间穿过，也就是穿过环心，两路在屏上会合，中间围住上面的截面。屏的右边并排画着两列条纹，左列没有磁通量，右列有磁通量。右列的每一条都比左列高三分之一个间距。两列都是中间浓、两头淡，整片的中心一样高](two-paths.svg)

这是磁环切开后的样子，尺寸不按比例。沿第二路过去、沿第一路回来，是逆时针的一圈，正好圈住上面的截面，圈里的磁通量朝着读者。两条路上都没有磁场。

右边两列条纹，错开了三分之一个间距。整片亮的地方没有挪，仍旧是中间浓、两头淡。

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [-0.05, 1.1] }
functions:
  - expr: "exp(-x^2/6)*(1+cos(2*pi*(x-s)))/2"
    label: |
      屏上的概率密度
  - expr: "exp(-x^2/6)"
    label: |
      亮的一片的轮廓
sliders:
  - name: s
    min: 0
    max: 2
    step: 0.05
    default: 0.35
    label: |
      绕过的磁通量，以$\frac h{|q|}$为单位
:::

横轴以条纹的间距为单位。拖动滑块，条纹在轮廓里面挪，轮廓不动。滑块走过 1，条纹又回到${s=0}$时的样子。往哪边挪，由电荷的正负和磁通量的方向定，这里画的是其中一种。

:::anim{component="function-plot"}
range: { x: [-0.5, 1.5], y: [0, 2.2] }
functions:
  - expr: "(x+1)^2"
    label: |
      ${n=1}$
  - expr: "x^2"
    label: |
      ${n=0}$
  - expr: "(x-1)^2"
    label: |
      ${n=-1}$
  - expr: "(x-2)^2"
    label: |
      ${n=-2}$
:::

一个电子（${q=-e}$）在圆环上的:term[能级]{id="physics.quantum-mechanics.energy-level"}。横轴是$\Phi$，以$\frac he$为单位。纵轴是能量，以$\frac{\hbar^2}{2mR^2}$为单位。画出的范围里，全部能级都在。

每条抛物线是一个$n$。沿着最低的一条走，到交叉处就换到下一条，连成一串一样的拱。曲线往上走的地方电流是负的，往下走的地方是正的。

## 例题

### 例 1　金环的电阻

1985 年，韦布（Richard Webb）等人用金做了一个小圆环，内直径约$0.78\,\mu\mathrm m$，环的线条宽约$0.04\,\mu\mathrm m$。电流从环的一头进，另一头出。他们把它冷到 1 开以下，加上垂直于环所在平面的磁场。磁场慢慢加大，电阻来回起伏，约每$7.6\,\mathrm{mT}$一次。

这个周期说明了什么？绕着环走的是单个电子，还是成对的电子？

**为什么想到这么做**：电子从一头到另一头，有左右两条路。两路会合时同向还是反向，决定了过去的机会，也就决定了电阻。所以电阻的起伏就是条纹，磁通量每变一份:term[磁通量子]{id="physics.quantum-mechanics.magnetic-flux-quantum"}重复一次。

**推导**：先查能不能用。这里磁场也照在金属上，电子并不是只走没有磁场的地方。严格说，它不是阿哈罗诺夫和玻姆设想的那一种。

不过线条很细，磁场又弱，磁场的力几乎没有让电子多拐弯。相位差仍旧约是$\frac{q\Phi}\hbar$，$\Phi$是两条路圈住的磁通量。

线条有宽度，圈住的面积就不是一个确定的数。设绕的是单个电子，磁场的周期是$\frac{h/e}{\pi R^2}$：

| 取哪个圈 | 直径 | 周期 |
| --- | --- | --- |
| 内边 | $0.78\,\mu\mathrm m$ | $8.7\,\mathrm{mT}$ |
| 线条正中 | $0.82\,\mu\mathrm m$ | $7.8\,\mathrm{mT}$ |
| 外边 | $0.86\,\mu\mathrm m$ | $7.1\,\mathrm{mT}$ |

实测的$7.6\,\mathrm{mT}$落在内边和外边之间，离正中的最近。

要是绕的是成对的电子，一份只有$\frac h{2e}$，周期就该减半，在$3.6$到$4.3\,\mathrm{mT}$之间，对不上。金在这里不是超导体，绕着走的是单个电子。

电子在金里一路碰撞，要拐许多次弯，条纹为什么没有抹掉？碰到不动的杂质，电子只是换个方向，杂质没有留下痕迹，两路的步调仍旧连得上。冷到 1 开以下，会留下痕迹的碰撞少了，电子才来得及带着步调走完一圈。

### 例 2　环上的一个电子

设想一个半径$0.50\,\mu\mathrm m$的细圆环，上面只有一个电子。磁通量${\Phi=0.30\,\frac he}$朝着我们穿过环心，环上没有磁场。求最低的三个:term[能级]{id="physics.quantum-mechanics.energy-level"}，和能量最低时电流的方向、大小。取${\frac{\hbar^2}{2m}=0.0381\,\mathrm{eV\cdot nm^2}}$。

**为什么想到这么做**：能级的公式里，$n$和$\Phi$只以${n-\frac{q\Phi}h}$的样子出现。电子的$q$是负的，先把这个数的正负号弄对，再挑出绝对值最小的几个$n$。

**推导**：${q=-e}$，所以${n-\frac{q\Phi}h=n+0.30}$。能量的单位是

$$
\frac{\hbar^2}{2mR^2}=\frac{0.0381\,\mathrm{eV\cdot nm^2}}{(500\,\mathrm{nm})^2}\approx0.152\,\mu\mathrm{eV} .
$$

- ${n=0}$：$0.30^2$个单位，约$0.0137\,\mu\mathrm{eV}$。
- ${n=-1}$：$0.70^2$个单位，约$0.0747\,\mu\mathrm{eV}$。
- ${n=1}$：$1.30^2$个单位，约$0.258\,\mu\mathrm{eV}$。

没有磁通量时，后两级重合，都是$0.152\,\mu\mathrm{eV}$。环上什么也没有变，磁通量只从中间穿过，它们就分开了。

电流用${I_0=-\dv{E_0}\Phi}$。$E_0$正比于$\Phi^2$，磁通量增大时它升高。所以$I_0$是负的，电流顺时针。算出来，

$$
I_0=-\frac{e\hbar}{2\pi mR^2}\times0.30\approx-3.5\times10^{-12}\,\mathrm A .
$$

电子带负电，它自己是逆时针跑的。顺时针的电流在环心造出背着我们的磁场，和原来的$\Phi$相反。

最低两级只隔约$0.06\,\mu\mathrm{eV}$，要冷到千分之一开以下，热运动才不把它们搅在一起。真实的金属环里电子极多，能量最高的那些跑得很快。它们的能级隔得开得多，冷到 1 开以下就行。2009 年，有两组人分别在铝环和金环里，量到了这种不停的电流。

## 常见误区

- 「:term[波函数]{id="physics.quantum-mechanics.wave-function"}乘上$e^{iq\chi(\vb r)/\hbar}$，模不变，所以描述的还是原来的状态。」只有$\chi$是常数，或者矢势同时加上$\nabla\chi$，才是这样。$\vb A$不动，只给波函数乘上随位置变的相位，机械动量就变了，是另一个状态。
- 「磁通量穿过环心，环上的电子处在${n=0}$的状态。它的动量是 0，所以不动。」动量是 0 的是正则动量。环心的磁通量$\Phi$不是 0，机械动量就是$\frac{e\Phi}C$，$C$是环的周长，电子照样在转。
