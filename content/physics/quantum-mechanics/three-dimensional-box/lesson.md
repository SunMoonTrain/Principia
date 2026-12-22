---
id: physics.quantum-mechanics.three-dimensional-box
title: |
  三维势箱与简并
goal: |
  会求三维势箱的能级，并数出各个能级的简并度。
prerequisites: [physics.quantum-mechanics.infinite-well]
minutes: 104
summary: |
  势箱能量是三个方向之和；能级的简并度是线性无关的定态个数。
status: reviewed
---

## 这一节要回答的问题

纯净的食盐晶体无色透明。拿 X 射线照一阵，它会变成黄褐色。换成氯化钾，照出来却是紫色。

这两种晶体里，原子的排法一样，只是格子一个小些、一个大些。射线没有往里面加颜料，颜色为什么会跟着格子的大小变？

## 讲解

### 从一条线到整个空间

射线照过的食盐里，有的氯离子离开了原位，留下一个空位。空位的四周是带正电的钠离子。一个电子掉进空位，就被困在里面。

它在前后、左右、上下三个方向都被挡住。[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)只管一个方向，不够用了。电子的位置现在要用${\vb r=(x,y,z)}$来说，前面几节的假设也要跟着推广。

::anchor{id="def-schrodinger-3d"}
假设：质量为$m$的粒子在三维空间里运动，速率远小于光速，势能$V(\vb r,t)$取实数值。（1）它的状态由取复数值的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）$\Psi(\vb r,t)$描述，波函数照样可以:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。（2）测量位置，结果落在区域$\Omega$里的概率是${\iiint_\Omega|\Psi|^2\,\dd^3r}$，对整个空间积分得 1。（3）$\Psi$满足${i\hbar\pdv\Psi t=-\frac{\hbar^2}{2m}\lap\Psi+V\Psi}$，它叫作三维的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）。

读法：在$\vb r$附近取一个小体积$\dd^3r$，粒子落在里面的概率约是$|\Psi|^2\,\dd^3r$。$\Psi$在三个方向上弯曲的程度加起来，对应动能。

两个记号要说明：

- ${\dd^3r=\dd x\,\dd y\,\dd z}$就是[三重积分](lesson:math.vector-calculus.triple-integrals#def-triple-integral)里的体积元（volume element）。那里写$\dd V$，量子力学里$V$已经用来表示势能，所以换一个写法。
- ${\lap=\pdv{^2}{x^2}+\pdv{^2}{y^2}+\pdv{^2}{z^2}}$是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）。

这三条和一维的逐条对应，但不是从一维推出来的。一维的方程没有说另外两个方向怎样，推不出三维该是什么样。

照搬的是：状态用复函数描述，可以叠加，概率看模的平方。新添的有两处：概率按体积算，动能是三个方向之和。它们仍旧是假设，要由实验检验。

为什么动能那一项是$\lap$：看一列平面波（plane wave）$e^{i(\vb k\cdot\vb r-\omega t)}$，$\vb k$是[波矢](lesson:physics.oscillations-waves.waves-in-3d#def-wave-vector)（wave vector）。三维的:term[德布罗意关系]{id="physics.quantum-mechanics.de-broglie-relations"}（de Broglie relations）是${\vb p=\hbar\vb k}$，所以

$$
\frac{p^2}{2m}=\frac{\hbar^2}{2m}\bigl(k_x^2+k_y^2+k_z^2\bigr) .
$$

对$x$求两次导数，带出$-k_x^2$，另两个方向也一样。三项相加，再乘${-\frac{\hbar^2}{2m}}$，正好是动能乘$\Psi$。

再看单位。$|\Psi|^2\,\dd^3r$是概率，没有单位。所以$|\Psi|^2$的单位是$\mathrm{m^{-3}}$。开平方，$\Psi$的单位是$\mathrm{m^{-3/2}}$。

下面三条和一维一样。总积分是 1，就是三维的:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）。整个$\Psi$乘上一个常数相位，仍是同一个状态。概率也守恒，见第 5 题。

一维里别的结论，不能直接搬过来，要一条一条看。例如一维里把粒子关在两堵墙之间，[一个能量只对应一个状态](lesson:physics.quantum-mechanics.infinite-well#thm-infinite-well)。三维里常常不是这样，这一节后半就讲它。

边界情况：$V$在一张面的两侧有有限的跳跃时，面上不要求方程成立，只要求$\Psi$和$\nabla\Psi$连续。$V$趋于无穷大的地方怎样规定，下面讲能量确定的状态时再说。

::anchor{id="def-momentum-3d"}
三维的:term[动量算符]{id="physics.quantum-mechanics.momentum-operator"}（momentum operator）是${\hat{\vb p}=-i\hbar\nabla}$，它的三个分量是${\hat p_x=-i\hbar\pdv{}x}$、${\hat p_y=-i\hbar\pdv{}y}$、${\hat p_z=-i\hbar\pdv{}z}$。

读法：每个方向有自己的一个，只对自己的坐标求导。

为什么是它：作用在平面波上，$\hat p_x$就是乘上$\hbar k_x$，另两个也一样，合起来是${\vb p=\hbar\vb k}$。能量的:term[算符]{id="physics.quantum-mechanics.operator"}（operator）照样是${\hat H=\frac{\hat{\vb p}^2}{2m}+V=-\frac{\hbar^2}{2m}\lap+V}$。

:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）的算法也不变，只把积分换成三重的。

边界情况：对$x$求导，碰不到$y$。所以$\hat p_x$和乘$y$的次序可以交换。同一个方向的仍旧不行，$\hat x$和$\hat p_x$的:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）还是$i\hbar$。

### 三维的定态

::anchor{id="def-stationary-3d"}
设$V(\vb r)$取实数值，不随时间变，除了下面三种例外的地方都连续，$E$是实数。又设:term[归一化]{id="physics.quantum-mechanics.normalization"}的$\psi(\vb r)$在其余各处有连续的二阶偏导数，满足${-\frac{\hbar^2}{2m}\lap\psi+V\psi=E\psi}$。在例外的地方不要求方程成立，只要求：（1）在$V$有有限跳跃的面上，$\psi$和$\nabla\psi$连续；（2）在$|V|$趋于无穷大的点（个数有限）附近，$\psi$有界；（3）有无限高的墙时，$\psi$处处连续，墙上和墙外${\psi=0}$，墙边$\psi$的各个偏导数有界。这时，${\Psi(\vb r,t)=\psi(\vb r)e^{-iEt/\hbar}}$描述的状态叫作三维的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state），$E$是它的能量。

读法：各处的复数一齐转，转得一样快，这和[一维的定态](lesson:physics.quantum-mechanics.stationary-states#def-stationary-state)相同。三条例外管的是势能有跳跃、冲到无穷大的地方。$\psi$在那里要接得上，不能跟着冲到无穷大。

为什么照搬：时间和位置照样分得开，时间因子的模照样是 1。所以$|\Psi|^2$不随时间变，不含时间的量，:term[期望值]{id="physics.quantum-mechanics.expectation-value"}也不随时间变。

为什么要写明二阶偏导数连续：在一维里不必写，$V$连续的地方，由方程，$\psi''$自动连续。三维的方程只管三个二阶偏导数的和，管不到单独的一个。

边界情况：

- 平面波不能归一化，这里不算进来。一维那里把它也叫定态，这里收窄了。它在三维里也只当理想化用。
- [氢原子](lesson:physics.quantum-mechanics.hydrogen-energy-levels)的势能，在原子核处趋于负无穷大。记$r$是到原子核的距离。能量最低的$\psi$正比于$e^{-\kappa r}$，$\kappa$是正数。它在原子核处有一个尖角，求不出偏导数，所以那一点不能要求方程成立。
- 放宽了，还得要求有界。不然，几乎每一个负的$E$都有解。这些解在原子核处像$\frac1r$那样冲到无穷大，却照样能归一化。把它们也算进来，氢原子的能量就不分立了。
- $V$在一点附近连续时，方程在那一点也要成立。像$\frac1r$那样的解在那里没有值，不算定态，见[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)。
- 墙有凹进去的棱时，例如截面是 L 形的盒子，$\nabla\psi$在棱边可以趋于无穷大。第三条要放宽，这里不讲。

::anchor{id="thm-stationary-3d"}
定理：设$V(\vb r)$取实数值，它有跳跃的面都分片光滑（piecewise smooth），$\psi_1$、$\psi_2$是同一个势能的三维定态，能量${E_1\ne E_2}$。又设下面两种情形有一种成立：粒子被无限高的墙关在有界的区域里，区域的边界分片光滑；或者没有墙，而有正数$C$，使$|\psi_1|$、$|\psi_2|$和它们的梯度（gradient）的大小，在远处都不超过$\frac C{r^2}$。如果$|V|$在某一点趋于无穷大，记$s$是到这一点的距离，还设$s$趋于 0 时，$s^2|\nabla\psi_1|$、$s^2|\nabla\psi_2|$都趋于 0。那么${\iiint\psi_1^*\psi_2\,\dd^3r=0}$，这时说两者正交（orthogonal）。

:::proof
**证明**：办法和[一维的证明](lesson:physics.quantum-mechanics.stationary-states#thm-stationary-orthogonal)一样，只是分部积分换成散度定理（divergence theorem）。势能和能量都是实数，把$\psi_1$的方程取共轭，可见$\psi_1^*$满足同一个方程。

记${\vb F=\psi_1^*\nabla\psi_2-\psi_2\nabla\psi_1^*}$。在$V$连续的地方，照定义，两个$\psi$的二阶偏导数都连续，所以$\vb F$有连续的偏导数。由[乘积的求导法则](lesson:math.vector-calculus.vector-identities#thm-product-rules)和两个方程，

$$
\nabla\cdot\vb F=\psi_1^*\lap\psi_2-\psi_2\lap\psi_1^*=\frac{2m}{\hbar^2}(E_1-E_2)\,\psi_1^*\psi_2 .
$$

含$V$的项已经抵消。

先取有界的区域，避开墙、$V$跳跃的面和$V$趋于无穷大的点。在里面两边积分，左边由[散度定理](lesson:math.vector-calculus.divergence-theorem#thm-divergence)化成边界上的通量（flux）。再让区域扩大，铺满粒子能到的地方。边界有下面几种，逐一来看。

- 墙：从里面贴过去。$\psi_1$、$\psi_2$趋于 0，偏导数有界，通量就趋于 0。
- $V$跳跃的面：从两侧各贴过去。两侧的二阶偏导数可以不同，可是$\vb F$里只有$\psi$和$\nabla\psi$，它们在面上连续。两侧的外法向（outward normal）相反，通量抵消。
- $V$趋于无穷大的点：挖去绕着它、半径是$s$的小球。球面的面积是$4\pi s^2$。$\psi$有界，$s^2|\nabla\psi|$趋于 0，通量就趋于 0。
- 没有墙时的远处：取半径是$R$的大球。球面的面积是$4\pi R^2$，$|\vb F|$不超过$\frac{2C^2}{R^4}$，通量也趋于 0。

再看右边。$\psi_1^*\psi_2$有界，避开的薄层和小球体积趋于 0，少算的就趋于 0。没有墙时，它在远处不超过$\frac{C^2}{r^4}$，大球外面的部分也趋于 0。

所以${(E_1-E_2)\iiint\psi_1^*\psi_2\,\dd^3r=0}$。而${E_1\ne E_2}$，积分只能是 0。
:::

读法：能量不同的定态，互相没有份额，和一维一样。

边界情况：含$s$的那个条件，只要$\nabla\psi$在那一点附近有界就满足，上面说的$e^{-\kappa r}$就是这样。能量相同时，这条定理什么也没说。三维里这种情形很常见，后面专门来看。

### 把三个方向分开

最简单的三维势能，是把:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）在三个方向各用一次。

::anchor{id="def-three-dimensional-box"}
势能$V$在长方体${0<x<a}$、${0<y<b}$、${0<z<c}$里是 0，在别处是$+\infty$，这样的势能叫作:term[三维势箱]{id="physics.quantum-mechanics.three-dimensional-box"}（three-dimensional box）。三条边相等时，叫立方盒子。

读法：盒子里粒子不受力，六面墙都翻不过去。

为什么选长方体：每一面墙只和一个坐标有关，三个方向互不牵连。

边界情况：把墙弯成球面，里面仍旧不受力。可是墙和三个坐标都有关，下面的办法用不上了。那时要换坐标，见[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)。

盒子里${V=0}$。试一试三个一元函数的乘积${\psi=X(x)Y(y)Z(z)}$，代进方程。在乘积不为 0 的地方两边除以它，得

$$
-\frac{\hbar^2}{2m}\Bigl(\frac{X''}X+\frac{Y''}Y+\frac{Z''}Z\Bigr)=E .
$$

三项各只含一个坐标。单独挪动$x$，后两项不变，和又要一直是$E$，所以第一项也不能变，是一个常数。另两项也一样。

于是每个方向各是一个一维的势阱，墙上都要是 0。答案[已经有了](lesson:physics.quantum-mechanics.infinite-well#thm-infinite-well)：三个正弦相乘，三份能量相加。

这样只找到了能写成乘积的:term[定态]{id="physics.quantum-mechanics.stationary-state"}。会不会还有别的能量，被漏掉了？下面的定理说不会。

::anchor{id="thm-box-levels"}
定理：设质量为$m$的粒子在边长是$a$、$b$、$c$的三维势箱里。对任意正整数$n_x$、$n_y$、$n_z$，记${E_{n_xn_yn_z}=\frac{\pi^2\hbar^2}{2m}\Bigl(\frac{n_x^2}{a^2}+\frac{n_y^2}{b^2}+\frac{n_z^2}{c^2}\Bigr)}$，盒子里${\psi_{n_xn_yn_z}=\sqrt{\frac8{abc}}\,\sin\frac{n_x\pi x}a\,\sin\frac{n_y\pi y}b\,\sin\frac{n_z\pi z}c}$，盒子外是 0。那么：（1）每个$\psi_{n_xn_yn_z}$都是:term[归一化]{id="physics.quantum-mechanics.normalization"}的定态，能量是$E_{n_xn_yn_z}$，它们两两正交。（2）定态的能量只能是这些数，能量为$E$的定态都是满足${E_{n_xn_yn_z}=E}$的那几个$\psi_{n_xn_yn_z}$的线性组合（linear combination）。

读法：三个方向上，各装下整数个半波。能量是三个一维势阱的能量之和，概率密度是三个一维概率密度的乘积。

:::proof
**证明**：把三个编号合写成$\vb n$，相应的记作$\psi_{\vb n}$、$E_{\vb n}$。

（1）对$x$求两次导数，带出${-\frac{n_x^2\pi^2}{a^2}}$，另两个方向一样，相加就是$E_{\vb n}$。墙上总有一个正弦是 0。正弦的各阶导数都连续、有界，定态的条件就齐了。

两个这样的函数相乘再积分，拆成三个一维积分的乘积。由一维的正交性，编号全同时得 1，否则至少有一个因子是 0。

（2）设$\phi$是能量为$E$的定态，记${c_{\vb n}=\iiint\psi_{\vb n}\phi\,\dd^3r}$。能量不同的定态正交，所以${E_{\vb n}\ne E}$时，${c_{\vb n}=0}$。

${E_{\vb n}=E}$的$\vb n$只有有限个。从$\phi$里减去这几项$c_{\vb n}\psi_{\vb n}$，剩下的记作$\chi$。它连续，在墙上是 0，和每一个$\psi_{\vb n}$都正交。

再证$\chi$处处是 0，一次对付一个方向。取定$n_x$、$n_y$，把$\chi$乘上这两个编号的正弦，对前两个坐标积分。得到的函数$h(z)$只含$z$，而且[连续](lesson:math.analysis.parameter-integrals#thm-parameter-continuous)。它乘上每一个$\sin\frac{n_z\pi z}c$再积分，都是 0。

和[一维的展开](lesson:physics.quantum-mechanics.infinite-well#thm-well-expansion)里一样，把$h$分成实部和虚部，各作奇延拓（odd extension），换成周期$2\pi$。这样就能用[帕塞瓦尔等式](lesson:math.analysis.parseval)（Parseval's identity），它对可积的函数都成立。正弦的系数全是 0，奇函数又没有余弦项，所以${\int_0^c|h|^2\,\dd z=0}$。$h$连续，就处处是 0。

这样就去掉了一个方向：只对前两个坐标积分，在每个$z$处已经都是 0。固定$z$，对$y$照样做一遍。最后对$x$再做一遍，得${\chi=0}$。

所以$\phi$就是那几项之和。$\phi$不恒为 0，至少有一项，$E$就是某个$E_{\vb n}$。
:::

边界情况：有一个编号取 0，$\psi$就处处是 0，不算。编号换成负数，$\psi$只差一个负号，是同一个状态。

定态已经查全。随便一个形状，能不能拆成它们的和，是另一个问题。在盒子里连续、在墙上为 0、二阶偏导数一直连续到墙边的形状，都可以。这是定理，这里不证。

思路仍是一次对付一个方向。固定另外两个坐标，先照[一维的定理](lesson:physics.quantum-mechanics.infinite-well#thm-well-expansion)对$x$展开。各项的系数还随那两个坐标变，再对$y$、对$z$展开。没有证的是，最后的三重级数怎样收敛。

拆开以后，每一项各乘自己的时间因子$e^{-iE_{\vb n}t/\hbar}$，再加起来，就是以后的状态。项数无穷时，把它当作有限项之和的极限来用，[和一维的势阱里一样](lesson:physics.quantum-mechanics.infinite-well#thm-well-evolution)。

能量还可以换一个写法。记

$$
\vb k=\Bigl(\frac{n_x\pi}a,\ \frac{n_y\pi}b,\ \frac{n_z\pi}c\Bigr),\qquad E=\frac{\hbar^2|\vb k|^2}{2m} .
$$

和自由飞的粒子是同一个式子，只是$\vb k$的每个分量只能取一格一格的值。这里的$\vb k$不说粒子往哪边飞。每个正弦都是向前、向后两列波各一半，所以分量只取正数。

前面几节的一维模型，也从这里得到解释。设$b$、$c$比$a$小得多，像一根细丝。$n_y$或$n_z$从 1 变到 2，要多付很大的能量，所以能量低时它们一直是 1。能变的只有$n_x$，剩下的就是一个宽$a$的一维势阱。

不过能量里还多一个常数${\frac{\pi^2\hbar^2}{2m}\bigl(\frac1{b^2}+\frac1{c^2}\bigr)}$。它很大，却不随$n_x$变，挪一挪能量的零点就去掉了。

### 同一个能量，不止一个状态

现在取立方盒子，${a=b=c}$。记${E_0=\frac{\pi^2\hbar^2}{2ma^2}}$，它就是宽$a$的一维势阱最低的能量。这时

$$
E_{n_xn_yn_z}=(n_x^2+n_y^2+n_z^2)\,E_0 .
$$

最低的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）是$3E_0$，三个编号都是 1。往上一级，有一个编号变成 2。三个编号里不论是哪一个，能量都是$6E_0$。

那么能量是$6E_0$的状态有几个？说三个不对。例如

$$
\psi=\frac1{\sqrt2}\bigl(\psi_{211}+\psi_{121}\bigr)
$$

的形状和它们都不同，能量也是$6E_0$。

::anchor{id="thm-same-energy-combination"}
定理：设$\psi_1,\dots,\psi_g$是同一个势能的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，能量都是$E$。它们的线性组合只要不恒为 0，:term[归一化]{id="physics.quantum-mechanics.normalization"}以后，仍是能量为$E$的定态。

:::proof
**证明**：方程的两边都是线性的。把$g$个方程各乘上系数再相加，右边仍旧提得出同一个$E$。连续、有界、墙上为 0 等条件，相加以后也都保持。
:::

读法：能量相同的各项，时间因子也相同，可以提到外面，所以密度不会晃动。能量不同时提不出来，就不再是定态。

系数可以任意取，这样的状态就有无穷多个。要数出一个确定的数，得换一种数法。

::anchor{id="def-degeneracy"}
设$E$是一个能级。能量为$E$的定态里，最多能挑出$g$个[线性无关](lesson:math.linear-algebra.linear-independence#def-linear-independence)（linearly independent）的$\psi$，这个$g$叫作能级$E$的:term[简并度]{id="physics.quantum-mechanics.degeneracy"}（degeneracy）。${g\ge2}$时，说这个能级是简并的（degenerate）。${g=1}$时，说它不简并。

读法：${g=1}$时，知道能量是$E$，就知道了是哪一个状态。${g\ge2}$时，光知道能量还不够，要再说清挑出的这$g$个怎样组合。

为什么数线性无关的：挑出来的$g$个取定以后，别的都由它们组合出来，不算新的。换一组来挑，个数也一样。照线性代数的说法，能量为$E$的解连同零函数，组成一个线性空间，$g$是它的[维数](lesson:math.linear-algebra.basis-dimension#def-dimension)（dimension）。挑出的$g$个不一定两两正交，用[施密特正交化](lesson:math.linear-algebra.gram-schmidt)（Gram-Schmidt process）总能换成两两正交的。

边界情况：$\psi$和$i\psi$只差一个常数倍，线性相关，只算一个。简并度也不是粒子数，盒子里只有一个电子，$6E_0$的简并度照样是 3。

::anchor{id="thm-box-degeneracy"}
定理：在:term[三维势箱]{id="physics.quantum-mechanics.three-dimensional-box"}里，能级$E$的简并度，等于满足${E_{n_xn_yn_z}=E}$的正整数组$(n_x,n_y,n_z)$的个数。三个数相同、次序不同的，算不同的组。

:::proof
**证明**：这些$\psi_{n_xn_yn_z}$两两正交，所以[线性无关](lesson:math.linear-algebra.gram-schmidt#thm-orthogonal-independent)。由势箱能级的定理，能量为$E$的定态都是它们的线性组合，再也挑不出更多。
:::

所以在势箱里，数简并度就是数正整数组。立方盒子最低的六个能级是：

| 能量 | 编号$(n_x,n_y,n_z)$ | 简并度 |
| --- | --- | --- |
| $3E_0$ | $(1,1,1)$ | 1 |
| $6E_0$ | $(2,1,1)$和它的各种排列 | 3 |
| $9E_0$ | $(2,2,1)$和它的各种排列 | 3 |
| $11E_0$ | $(3,1,1)$和它的各种排列 | 3 |
| $12E_0$ | $(2,2,2)$ | 1 |
| $14E_0$ | $(1,2,3)$和它的各种排列 | 6 |

三个数全不同，有 6 种排法。两个相同，有 3 种。全相同，只有 1 种。

间隔忽大忽小，没有一维势阱那样的规律。总的看，越往上，一定的能量范围里挤进的状态越多。许多粒子合在一起时，要紧的正是这个数，见[态密度](lesson:physics.thermal-physics.density-of-states)。

### 简并从哪里来

$\psi_{211}$和$\psi_{121}$的能量为什么相等？把立方盒子的$x$轴和$y$轴对调，盒子还是原来的盒子，方程也不变。所以一个:term[定态]{id="physics.quantum-mechanics.stationary-state"}对调以后，仍是能量相同的定态。对调把$\psi_{211}$变成$\psi_{121}$，两者线性无关，这个:term[能级]{id="physics.quantum-mechanics.energy-level"}就:term[简并]{id="physics.quantum-mechanics.degeneracy"}了。

盒子对调以后不变，这叫盒子的对称性（symmetry）。对称性一破坏，由它来的简并一般也就保不住。例如把$z$方向的边拉长，它和另两条边不再能对调。原来的一级就会分开，见几何图像和例 2。

也有的相等不是这样来的。

::anchor{id="def-accidental-degeneracy"}
在:term[势箱]{id="physics.quantum-mechanics.three-dimensional-box"}里，两组编号的能量相等，却不能靠对调相等的边把一组变成另一组，这样的简并叫作偶然简并（accidental degeneracy）。

例如立方盒子的$27E_0$。$(5,1,1)$和它的排列有 3 个，$(3,3,3)$也是 27，合起来简并度是 4：

$$
5^2+1^2+1^2=27=3^2+3^2+3^2 .
$$

读法：前三个互相换得来，第四个不是谁换来的，只是平方和碰巧相等。

为什么要单独起名：看到简并，人们先想到对称性。这里提醒，数字碰巧相等也会造成简并。边界情况：在立方盒子里，它从$27E_0$才开始出现（第 6 题）。

## 几何图像

![能级随盒子形状变化的图。横轴是边长比 c 比 a，从 1 到 1.12。纵轴是能量，以 E₀ 为单位，从 2 到 14.5。最左边是立方盒子的六个能级，高度是 3、6、9、11、12、14，简并度依次标着 1、3、3、3、1、6。往右每条线都下降。3 和 12 各是一条线，没有分开。6、9、11 各分成两条，一条标 1，一条标 2。6 和 11 分出来的两条里，标 1 的在下，9 分出来的，标 1 的在上。14 分成三条，都标 2。横轴 1.05 处有一条竖直的虚线，标着例 2](levels-stretch.svg)

从边长$a$的立方盒子开始，两条边不动，只把$z$方向的边长$c$慢慢拉长。粗线的:term[简并度]{id="physics.quantum-mechanics.degeneracy"}是 2，细线的是 1，左边标的是立方盒子的简并度。纵轴从 2 画起。

每条线都往下走，因为有一个方向宽了。$n_z$越大的，降得越多，所以原来重合的线就分开了。$x$和$y$仍旧可以对调，粗线的简并就还留着。

![三个并排的正方形，是立方盒子在半高处的水平截面，颜色越浓概率密度越大。左图是 ψ₂₁₁，左右各有一团，中间一条竖直的虚线上是 0。中图是 ψ₁₂₁，上下各有一团，中间一条水平的虚线上是 0。右图是两者相加再除以根号 2，左下、右上各有一团，从左上角到右下角的对角虚线上是 0](combination.svg)

这是立方盒子在${z=\frac a2}$处的截面，颜色浓淡表示$|\psi|^2$，三幅用同一个标准。虚线上${\psi=0}$。三个状态的能量都是$6E_0$，样子却不同。右边一个不是三个一元函数的乘积，照样是:term[定态]{id="physics.quantum-mechanics.stationary-state"}。

## 例题

### 例 1　晒黑的食盐

射线在晶体里造出的、困着一个电子的空位，叫作色心（color center）。食盐里，空位的前后、左右、上下各有一个钠离子。相对的两个，中心正好隔着一个晶格常数（lattice constant）。

把空位粗略地当作边长等于晶格常数的立方盒子。氯化钠的晶格常数是$0.564\,\mathrm{nm}$，氯化钾的是$0.629\,\mathrm{nm}$。

色心处在:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state），要跳到上一个:term[能级]{id="physics.quantum-mechanics.energy-level"}，吸收的:term[光子]{id="physics.quantum-mechanics.photon"}（photon）能量各是多少？由此说明两种晶体的颜色。取${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$。

**为什么想到这么做**：颜色由吸收哪一段光决定。空位里只有一个电子，吸收的光子能量就是两个能级之差。盒子的大小只从$E_0$进来，两种晶体之比就很好算。

**推导**：从$3E_0$到$6E_0$，要的能量是

$$
3E_0=\frac{3\pi^2}{a^2}\cdot\frac{\hbar^2}{2m_{\mathrm e}} .
$$

氯化钠约是$3.55\,\mathrm{eV}$，氯化钾约是$2.85\,\mathrm{eV}$。两者之比只看晶格常数，是${\bigl(\frac{0.629}{0.564}\bigr)^2\approx1.24}$。

室温下测得的，约是$2.7\,\mathrm{eV}$和$2.2\,\mathrm{eV}$，比值约 1.2。所以比值对得不错，单个的数却都大了三成左右。

偏大是因为模型太粗。墙不是无限高，电子会渗到外面去，活动的地方比盒子大。把边长取成晶格常数，本来也只是估计。

照这个模型，氯化钠吸收的是$350\,\mathrm{nm}$的紫外线，根本不该有颜色。所以讲颜色要用实测的数。模型说得准的，是格子变大时能量往哪边变、大约变成几分之几。

实测的$2.7\,\mathrm{eV}$约合$460\,\mathrm{nm}$，是蓝光。这只是吸收得最强的地方。吸收峰有几十纳米宽，少掉的是它附近的一段光。白光里少了蓝的一段，透过来的就偏黄褐。

氯化钾的格子大，吸收的能量低，$2.2\,\mathrm{eV}$约合$560\,\mathrm{nm}$，是黄绿光。少了中间这一段，剩下红和蓝紫，合起来看是紫色。

开头的问题就有了答案。颜色来自困在空位里的电子，格子的大小定下它的能级。没有照过的晶体里没有这样的电子，可见光都透过去，所以无色。

1931 年，莫尔沃（Erich Mollwo）比较了许多种这类晶体。他发现，色心吸收的频率近似反比于晶格常数的平方，:term[势箱]{id="physics.quantum-mechanics.three-dimensional-box"}的能量正是这样变的。

### 例 2　长歪了的纳米晶体

有的半导体能长成几纳米到十几纳米大的小立方体，电子被关在里面，可以当作在盒子里。设有一粒没有长匀，$z$方向的边长是${c=1.05a}$，另两条边都是$a$。

立方体的第二个:term[能级]{id="physics.quantum-mechanics.energy-level"}是$6E_0$。在这一粒里，它分成几个能级，各是多少，:term[简并度]{id="physics.quantum-mechanics.degeneracy"}是多少？这里${E_0=\frac{\pi^2\hbar^2}{2ma^2}}$。晶体里的电子像是换了一个质量，$m$取这个:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}（effective mass）。

**为什么想到这么做**：原来相等的三个能量，$n_z$不同，受拉长的影响就不同。把三组编号逐个代进去。

**推导**：以$E_0$为单位，能量是${n_x^2+n_y^2+\frac{n_z^2}{1.05^2}}$，而${\frac1{1.05^2}\approx0.907}$。

- $(1,1,2)$：${2+4\times0.907\approx5.63}$，只有这一组，简并度是 1。
- $(2,1,1)$和$(1,2,1)$：${5+0.907\approx5.91}$，两组相等，简并度是 2。

一条边只长了$5\%$，原来的一级就分成了两级，相差约$0.28E_0$。三个状态一个也没有少，$1+2$还是 3。

低的一级是$n_z$为 2 的那个，它在$z$方向起伏最多，边长一放宽，省下的动能也最多。一批小晶体总有些长得不匀，能级就有高有低，它们合起来的吸收峰也就变宽。这里仍把墙当成无限高，是模型。

## 常见误区

- 「盒子里的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，都能写成三个一元函数的乘积。」乘积是找解的办法，不是定态都有的样子。几何图像第二幅的右边一个就不是。:term[能级]{id="physics.quantum-mechanics.energy-level"}不:term[简并]{id="physics.quantum-mechanics.degeneracy"}时，这句话倒是对的。
- 「电子的能量是$6E_0$，它就处在编号里有一个 2 的那三个状态之一，只是不知道是哪一个。」能量只定下它是三者的线性组合。例如$\frac1{\sqrt2}(\psi_{211}+\psi_{121})$，它的概率密度不是两者概率密度的平均，还多出干涉项（interference term）。
