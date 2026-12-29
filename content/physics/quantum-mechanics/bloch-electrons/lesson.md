---
id: physics.quantum-mechanics.bloch-electrons
title: |
  能带中的电子与有效质量
goal: |
  会由能带求电子的平均速度和有效质量，并说明电子和空穴在外力下怎样运动。
prerequisites: [physics.quantum-mechanics.band-structure, physics.quantum-mechanics.finite-well]
minutes: 130
summary: |
  不换能带时，速度看$E(k)$的斜率，力推着$k$走；空位像正电荷。
status: reviewed
---

## 这一节要回答的问题

把一片锌放进磁场（magnetic field），通上电流（electric current），量它两侧的霍尔电势差。结果的正负，和铜、银的正好相反。照[霍尔效应](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-hall)（Hall effect）的算法，锌里跑的是带正电的东西。

可是锌里能动的只有电子。正电是哪里来的？

## 讲解

### 斜率就是速度

自由的电子，能量是${E=\frac{\hbar^2k^2}{2m}}$，速度是$\frac{\hbar k}m$。晶体里的$\hbar k$是:term[晶体动量]{id="physics.quantum-mechanics.crystal-momentum"}（crystal momentum），[一般不是动量的平均值](lesson:physics.quantum-mechanics.band-structure#def-crystal-momentum)。那里有一个例子：$\sin\frac{\pi x}a$的晶体动量是$\frac h{2a}$，动量的平均却是 0。

所以不能拿$\frac{\hbar k}m$当速度。处在:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}（Bloch state）里的电子，平均跑多快？

看$E(k)$的图。自由的电子，图上的斜率除以$\hbar$，正是$\frac{\hbar k}m$。势能是一排薄墙时，$\sin\frac{\pi x}a$在第一个:term[能带]{id="physics.quantum-mechanics.energy-band"}（energy band）的顶上，那里的$E(k)$是平的，速度也正好是 0。两头都像是说，速度要看斜率。

振动与波里的[群速度](lesson:physics.oscillations-waves.group-velocity#def-group-velocity)（group velocity）$\dv\omega k$，说的也是斜率。可是那里的定理只管处处均匀的介质，晶体里一格之内就有起伏。要另外证。

布洛赫态铺满整块晶体，格格一样大，所以只在一格里算平均。接成一圈$N$格时，在整圈上算，得到同一个数。

::anchor{id="thm-bloch-velocity"}
**定理（布洛赫态的平均速度）**　设质量为$m$的粒子在整条直线上，处在周期势$V$里，每格长$a$，$V$取实数值，分段连续。又设$k$在一段区间里连续地变，标号是$k$的布洛赫态写成${\psi_k=e^{ikx}u_k(x)}$，${\int_0^a|\psi_k|^2\,\dd x=1}$，能量是$E(k)$。在这段区间里，标号是$k$、能量是$E(k)$的布洛赫态都只有这一个，$u_k$连同它对$x$的一、二阶导数都随$k$光滑地变。那么平均速度${v(k)=\frac1m\int_0^a\psi_k^*\hat p\,\psi_k\,\dd x}$等于$\frac1\hbar\dv Ek$。

:::proof
**证明**：$\hat p$作用在$e^{ikx}u$上，得到$e^{ikx}(\hat p+\hbar k)u$。所以$u_k$在一格里满足

$$
\Bigl[\frac{(\hat p+\hbar k)^2}{2m}+V\Bigr]u_k=E(k)\,u_k ,
$$

两头照周期接上。方括号记作$\hat H_k$，$\int_0^af^*g\,\dd x$记作$\braket fg$。对以$a$为周期的函数，分部积分在两头多出的项抵消。所以$\hat p$和$\hat H_k$都可以从内积的一边挪到另一边。

把上式对$k$求导。$\hat H_k$里只有$\hbar k$随$k$变，所以

$$
\frac\hbar m(\hat p+\hbar k)u_k+\hat H_k\,\pdv{u_k}k=\dv Ek\,u_k+E\,\pdv{u_k}k .
$$

两边和$u_k$作内积。左边第二项里，把$\hat H_k$挪到$u_k$那一边，得到${E\,\braket{u_k}{\pdv{u_k}k}}$。它和右边第二项抵消，剩下

$$
\dv Ek=\frac\hbar m\int_0^au_k^*(\hat p+\hbar k)u_k\,\dd x=\frac\hbar m\int_0^a\psi_k^*\hat p\,\psi_k\,\dd x .
$$

两边除以$\hbar$，就是要证的。
:::

读法：画出$E(k)$，速度看这一点有多陡，不看$\hbar k$有多大。

「光滑地变」并不苛求。这个能带在这一段里不和别的能带碰上，就够了。这时$u_k$总可以选成这样（这是定理，这里不证）。换成一整张闭曲面就不一定了，见[贝里相位与陈数](lesson:physics.condensed-matter.berry-phase)。

每格里还有几个强度有限的$\delta$时，结论照旧。$u_k$和$\pdv{u_k}k$在$\delta$处，斜率的跳跃都是函数值的同一个倍数，分部积分多出的两项仍旧抵消。

圈上的$k$是一个一个分开的，式子照样能用。$u_k$的方程只管一格，里面没有$N$。所以$E(k)$本来就是一条连续的曲线，圈只是从上面挑出$N$个点。

边界情况有两个：

- $V$取实数值，所以[${E(-k)=E(k)}$](lesson:physics.quantum-mechanics.band-structure#thm-filled-band)。于是${v(-k)=-v(k)}$，${k=0}$处的速度是 0。$\frac\pi a$和$-\frac\pi a$又是同一个状态，所以${k=\frac\pi a}$处的速度也是 0。这里都要能带在那一处不和别的带碰上。
- 照[周期势与能带里能带的定义](lesson:physics.quantum-mechanics.band-structure#def-energy-band)，曲线由每个$k$处排在第$n$的能量连成。两个能带在某处碰上时，它在那里可以有一个尖角。尖角处没有斜率，定理管不到。${V=0}$时，$\frac\pi a$处就是这样。

不加外力时，布洛赫态是:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state），平均速度一直是这个数，不会慢下来。所以完全整齐的晶体没有电阻：已经有了的电流，没有什么来使它变小。

真的晶体有电阻，是因为离子在振动，里面又有杂质和排错的地方，见[平均自由程](lesson:physics.thermal-physics.mean-free-path)第 7 题。

### 外力推动的是标号

现在给晶体加上一个处处相同的力$F$，例如匀强电场。势能多出一项$-Fx$。自由的粒子，动量每秒增加$F$。晶体里还是这样吗？

不是，离子也在推它。设粒子在整条直线上，没有墙，$V'$连续，[平均值变化率](lesson:physics.quantum-mechanics.time-evolution#thm-expectation-rate)那条定理的条件也都满足。由:term[埃伦费斯特定理]{id="physics.quantum-mechanics.ehrenfest-theorem"}（Ehrenfest theorem），平均动量的变化率是${F-\expval{V'}}$。后一项就是离子的推力。

:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet）的中心也不照经典质点在$V$里的路线走。[那条定理](lesson:physics.quantum-mechanics.time-evolution#thm-classical-center)要势能至多是二次式，有起伏的周期势不是。

有没有一个量，只受外力管，不受离子管？离子的势能，挪一格就和原来重合。所以该去问「挪一格」。

照[周期势与能带](lesson:physics.quantum-mechanics.band-structure)的写法，${(\hat\tau\psi)(x)=\psi(x+a)}$，它和动能、和$V$都:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）。只剩$-Fx$，它挪一格就差一个常数$Fa$。

还要一个说法。把状态按:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}展开，不管它们在哪个:term[能带]{id="physics.quantum-mechanics.energy-band"}。只问标号$k$落在哪里，就得到$k$的一个概率分布。

$-\frac\pi a$和$\frac\pi a$是同一个标号，所以:term[布里渊区]{id="physics.quantum-mechanics.brillouin-zone"}（Brillouin zone）首尾相接，像一个圈。在直线上，$k$能连续地取，求和换成积分，这里照物理的办法用。

::anchor{id="thm-crystal-momentum-force"}
**定理（外力和:term[晶体动量]{id="physics.quantum-mechanics.crystal-momentum"}）**　设一个粒子在整条直线上运动，没有墙，势能是${V(x)-Fx}$，$V$是分段连续的周期势，每格长$a$，$F$是不随时间变的常数。状态$\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），满足:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation），一直在$\hat H$的定义域里，其间没有测量，记${(\hat\tau\psi)(x)=\psi(x+a)}$。那么（1）$\expval\tau$的大小不变，不是 0 时，相位每秒转过$\frac{Fa}\hbar$。（2）标号$k$的概率分布，在布里渊区首尾相接的圈上整个挪动，每秒挪$\frac F\hbar$，形状不变，标号集中在一处时写成${\hbar\dv kt=F}$。

:::proof
**证明**：（1）先算两种次序差多少，也就是对易子（commutator）。先挪再乘$x$，得$x\psi(x+a)$。先乘$x$再挪，得$(x+a)\psi(x+a)$，相减是$-a\hat\tau\psi$。$\hat H$里别的项都和$\hat\tau$对易，所以

$$
\comm{\hat H}{\hat\tau}=-F\comm{\hat x}{\hat\tau}=Fa\,\hat\tau .
$$

变化率的定理只管:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），$\hat\tau$却不厄米。把它拆成${\hat\tau=\hat C+i\hat S}$，

$$
\hat C=\frac12\bigl(\hat\tau+\hat\tau^{-1}\bigr),\qquad \hat S=\frac1{2i}\bigl(\hat\tau-\hat\tau^{-1}\bigr) .
$$

$\hat\tau$从内积的一边挪到另一边，[变成的正是$\hat\tau^{-1}$](lesson:physics.quantum-mechanics.symmetries#def-translation-operator)。所以$\hat C$、$\hat S$都厄米。它们对每个状态都能作用，又不把矢量变长，作用以后的矢量也就随时间连续地变。

$\hat H$能作用在$\psi$上，也就能作用在挪过一格的$\psi$上，只多出一个常数的倍数。所以[变化率的定理](lesson:physics.quantum-mechanics.time-evolution#thm-expectation-rate)的（2）对两者都能用。合起来，

$$
\dv{}t\expval\tau=\frac i\hbar\expval{\comm{\hat H}{\hat\tau}}=\frac{iFa}\hbar\expval\tau .
$$

解是开始时的值乘$e^{iFat/\hbar}$，模不变，相位匀速地转。

（2）一次挪$n$格，同样算得${\comm{\hat H}{\hat\tau^n}=nFa\,\hat\tau^n}$。所以$\expval{\tau^n}$每过时间$t$，就乘上$e^{inFat/\hbar}$。

标号是$k$的成分，在$\hat\tau^n$下只乘$e^{inka}$。记标号的概率密度是$P(k)$，那么$\expval{\tau^n}$就是$P(k)e^{inka}$在布里渊区上的积分。对全部整数$n$，它们正是$P(k)$的傅里叶系数（Fourier coefficient），只差一个公共的倍数。

把分布挪开$\frac{Ft}\hbar$，每个系数也正好乘上$e^{inFat/\hbar}$。傅里叶系数全都相同的两个分布是同一个。
:::

读法：外力给的是晶体动量。真的动量，账上还有离子那一份。

边界情况：$F$是 0 时，标号的分布就停住不动。晶体动量只确定到差$\frac ha$的整数倍，所以标号从布里渊区的右边走出去，就从左边进来。圈上不能照搬这条定理，因为$-Fx$绕一圈接不上。

### 待在同一个能带里，只是近似

外力推着标号走，这条定理是准确的，不管开始时是什么样的:term[波包]{id="physics.quantum-mechanics.wave-packet"}。可是它没有说，电子在哪个:term[能带]{id="physics.quantum-mechanics.energy-band"}。

力在推标号的同时，也会把状态的一部分送进别的能带。力够弱、:term[能隙]{id="physics.quantum-mechanics.band-gap"}（band gap）够宽时，送过去的极少，可以当作电子一直待在原来的能带里。这一条是近似。

多弱才算够？设走一格得到的能量是$|F|a$，能带宽$W$，隔着的能隙是$E_{\mathrm g}$。能带和能隙差不多宽，或者比能隙宽时，大致的条件是${|F|a\ll\frac{E_{\mathrm g}^2}W}$。能带比能隙窄时，大致的条件是${|F|a\ll E_{\mathrm g}}$（两条这里都不证）。

1934 年，齐纳（Clarence Zener）算过电子越过能隙的机会，力弱下来，它按指数变小。

铜导线里的电场约$0.02\,\mathrm{V/m}$，每格约$0.26\,\mathrm{nm}$，走一格得到$5\times10^{-12}\,\mathrm{eV}$。能带宽几个$\mathrm{eV}$，能隙也不是极小时，条件满足得绰绰有余。两个能带碰上的地方，这个近似就靠不住。

以后都这样用。取一个波包，它的标号集中在$k$附近，占:term[布里渊区]{id="physics.quantum-mechanics.brillouin-zone"}的极小一份。由:term[不确定关系]{id="physics.quantum-mechanics.uncertainty-principle"}（uncertainty principle），它在空间里就要铺开许多格。它一直待在同一个能带里，平均位置的速度$v$和标号$k$照下面两式变：

$$
v=\frac1\hbar\dv Ek,\qquad \hbar\dv kt=F .
$$

力随地方、随时间慢慢地变时，$F$取波包所在的那一处、那一刻的。在磁场$\vb B$里，$F$取电子受的洛伦兹力（Lorentz force）$-e\vb v\times\vb B$。这两句当已知，要证得多做不少准备。磁场里电子怎样转圈，见[费米面与量子振荡](lesson:physics.condensed-matter.fermi-surfaces#thm-two-orbits)。

二维、三维里，速度还可能多出[横着的一份](lesson:physics.condensed-matter.chern-insulators#thm-anomalous-velocity)。

### 有效质量

两式合起来，就知道电子被推以后，速度怎样变。复合函数求导，

$$
\dv vt=\frac1\hbar\dv{^2E}{k^2}\,\dv kt=\frac1{\hbar^2}\dv{^2E}{k^2}\,F .
$$

牛顿第二定律里，加速度是$\frac1mF$。对一对，$\frac1m$的位置上站着$E(k)$的二阶导数。

::anchor{id="def-band-effective-mass"}
设一个:term[能带]{id="physics.quantum-mechanics.energy-band"}在$k$附近不和别的能带碰上，$E(k)$二阶可导，${\dv{^2E}{k^2}\ne0}$。由${\frac1{m^*}=\frac1{\hbar^2}\dv{^2E}{k^2}}$定出的$m^*$，叫作这个能带在$k$处的:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}（effective mass）。

读法：$E(k)$在这里弯得越急，电子越容易推快，有效质量的大小就越小。

为什么这样定义：:term[波包]{id="physics.quantum-mechanics.wave-packet"}一直待在这个能带里，标号集中在$k$附近时，正好有${m^*\dv vt=F}$。这里的$F$只写外力。离子的推力一个也不用再写，它们都收进了$m^*$。${V=0}$时，$E(k)$是:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}（free particle）的抛物线，得到的就是$m$自己。

边界情况有三个：

- 同一个能带里，$k$不同，$m^*$一般也不同。它可以是负的，见下面。
- ${\dv{^2E}{k^2}=0}$的地方没有$m^*$。标号在这里的那一刻，推它，加速度是 0。再推下去，标号离开了这里，速度一般又会变。
- 三维里，沿不同的方向，能带弯得可以不一样。这时一个数不够用，加速度也不一定顺着力。下面只说各个方向都一样，或者只沿一个方向的情形。

### 为什么并得进一个数

[有限深方势阱](lesson:physics.quantum-mechanics.finite-well#def-effective-mass)里，砷化镓（gallium arsenide）的电子换上$0.067m_{\mathrm e}$，就当成自由的粒子来算。离子那么多，凭什么一个数就够？当时没有说，现在可以说了。

砷化镓里那些「能量不太高的电子」，标号都在带底附近。设带底在${k=0}$，不和别的:term[能带]{id="physics.quantum-mechanics.energy-band"}碰上，那里的斜率是 0。所以附近的$E(k)$近似是一条抛物线，

$$
E(k)\approx E_0+\frac{\hbar^2k^2}{2m^*} .
$$

抛物线怎样弯，一个数就说完了。离子排成什么样，只通过这个数和$E_0$起作用。

:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）也跟着分成两部分。取带底附近的一小段标号，

$$
\psi(x)=\int c(k)\,e^{ikx}u_k(x)\,\dd k\approx u_0(x)\,f(x),\qquad f(x)=\int c(k)\,e^{ikx}\,\dd k .
$$

这里用到，标号相差很小时，$u_k$和$u_0$几乎一样。

::anchor{id="def-envelope-function"}
设电子的状态由带底附近极小一段标号的:term[布洛赫态]{id="physics.quantum-mechanics.bloch-state"}叠成，带底在${k=0}$，不和别的能带碰上。这时${\psi(x)\approx u_0(x)f(x)}$，$u_0$以一格为周期，$f$在一格里几乎不变。$f$叫作包络函数（envelope function）。

读法：$u_0$记着离子，每格都一样。$f$记着电子大致在哪里。

为什么把它单独拿出来：离子的事，由$u_0$、$E_0$和$m^*$管着。剩下要解的就是$f$。

边界情况：标号散得很开时，$f$在一格之内就大变，这样拆就没有意思了。

没有别的势能时，标号是$k$的成分，每过时间$t$多一个相位$e^{-iE(k)t/\hbar}$。把抛物线代进去，$f$满足的就是质量为$m^*$的:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}的方程，只多一个常数$E_0$。

再加上一份外来的势能$U(x)$，例如电场，或者材料换了成分。它要是在一格里几乎不变，就只作用在慢慢变的$f$上。于是

$$
i\hbar\pdv ft=-\frac{\hbar^2}{2m^*}\pdv{^2f}{x^2}+\bigl[E_0+U(x)\bigr]f .
$$

读法：$f$就像真空里一个质量是$m^*$的粒子的波函数，它眼里没有离子。这只是思路，完整的推导在第 6 题，那里还要说清略去了什么。

它管不到两种情形：

- 离带底远，抛物线不够用。
- $U$在一格之内就变很多。量子阱（quantum well）的墙边正是这样，势能在一两层原子里跳上去，推导在那里不成立。两边的$f$仍旧各满足自己的方程，怎样接起来要另外定。[有限深方势阱](lesson:physics.quantum-mechanics.finite-well)例 1 末尾用的，就是一种接法。

### 带顶附近，越推越慢

带顶附近，$E(k)$往下弯，${\dv{^2E}{k^2}}$不是 0 时就是负的，$m^*$也就是负的。这是什么意思？

设一个电子的标号正往带顶走，它往右跑，力也往右推。标号照${\hbar\dv kt=F}$一直增加，可是越靠近带顶，曲线越平，它反而慢下来。到带顶，速度是 0。再推，它就往左跑了。

往右推，却往左加速，牛顿力学错了吗？没有，漏掉的是离子的推力。:term[波包]{id="physics.quantum-mechanics.wave-packet"}的平均动量是$mv$，由:term[埃伦费斯特定理]{id="physics.quantum-mechanics.ehrenfest-theorem"}，

$$
m\dv vt=F-\expval{V'},\qquad m^*\dv vt=F .
$$

所以离子的推力是${-\expval{V'}=\bigl(\frac m{m^*}-1\bigr)F}$。这说的是比$\frac h{E_{\mathrm g}}$长得多的一段时间里的平均。刚加上力的那一瞬间，离子还没有跟上。

$m^*$是负的，括号就小于$-1$。离子的推力和外力反向，还比外力大。电子被外力推向右边，离子把它更狠地顶了回来。

### 满带里少了一个电子

先看一个:term[满带]{id="physics.quantum-mechanics.filled-band"}（filled band）。设电子互不影响，$V$取实数值，这个满带在每个$k$处的能量，都和其余:term[能带]{id="physics.quantum-mechanics.energy-band"}的不同。那么全部电子的:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）合起来是 0，见[满带不载流](lesson:physics.quantum-mechanics.band-structure#thm-filled-band)那条定理。

速度也就跟着定了。在一圈$N$格的晶体里，概率流绕整圈的积分，正是这个状态的平均速度。这一步和[平均位置的速度](lesson:physics.quantum-mechanics.momentum-operator#thm-mean-velocity)那条定理的末一步一样。圈首尾相接，分部积分在两头多出的项抵消。

所以满带里所有电子的速度加起来是 0。

加上外力也一样。每个电子的标号，都以同样的快慢往同一边挪。:term[布里渊区]{id="physics.quantum-mechanics.brillouin-zone"}像一张坐满了人的圆桌，大家一齐挪一个座位，还是坐满。

现在从满带里拿走一个电子，它的标号是$k_0$，速度是$v$。剩下的电子，速度加起来是$-v$。每个电子带电$-e$，它们合起来的电流就正比于${(-e)(-v)=ev}$。这恰好是一个带正电$e$的粒子，以速度$v$跑出来的电流。

再加上电场$\mathcal E$。每个标号都以$-\frac{e\mathcal E}\hbar$的快慢挪，空着的座位跟着大家一起挪。所以$v$变得多快，仍由那个空状态定。它的$m^*$有定义时，

$$
\dv vt=\frac{-e\mathcal E}{m^*}=\frac{(+e)\,\mathcal E}{-m^*} .
$$

右边正是一个带电$+e$、质量$-m^*$的粒子在电场里的加速度。空位在带顶附近时，$m^*$是负的，$-m^*$就是正的。

::anchor{id="def-hole"}
设电子互不影响，能量和:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）无关，$V$取实数值，一个能带在每个$k$处的能量都和其余能带的不同。自旋算在状态之内，每个标号有两个状态，整个能带里只空着一个状态，它的标号是$k_0$，其余个个都占着电子。把这个空着的状态当作一个粒子来记账，叫作:term[空穴]{id="physics.quantum-mechanics.hole"}（hole）。它带电$+e$，速度是那个空状态的$v(k_0)$，$m^*(k_0)$有定义时，质量是$-m^*(k_0)$。

读法：一个能带里极多的电子，合起来做的事，用一个粒子就说完了。

为什么要它：不用它，就得把全部电子的速度一个个加起来。用了它，几乎满的能带和几乎空的能带一样好算，前者数空位，后者数电子。

几个能带在某些$k$处相碰时，单说其中一个「满」说不清楚，要把相碰的几个合起来算。硅和砷化镓的满带就是这样，几个能带在带顶碰在一起，弯得又不一样。所以那里的空穴有重有轻，不止一种。

把符号一条一条对一遍，只写空位在带顶附近的情形：

| | 设想有一个电子坐在空位上 | 空穴 |
| --- | --- | --- |
| 电荷 | $-e$ | $+e$ |
| 速度 | $v$ | $v$ |
| :term[晶体动量]{id="physics.quantum-mechanics.crystal-momentum"} | $\hbar k_0$ | $-\hbar k_0$ |
| :term[有效质量]{id="physics.quantum-mechanics.effective-mass"} | $m^*$，是负的 | $-m^*$，是正的 |
| 在电场$\mathcal E$里受的力 | $-e\mathcal E$ | $+e\mathcal E$ |
| 加速度 | $\frac{-e\mathcal E}{m^*}$ | $\frac{+e\mathcal E}{-m^*}$ |

电荷、质量、晶体动量一起变号，受的力也跟着变号，速度和加速度原样不动。磁场里也一样，把$\mathcal E$换成${\vb v\times\vb B}$，两边仍旧相等。

晶体动量为什么变号：满带里，标号是$k$和$-k$的配成对，晶体动量加起来是 0。$N$是偶数时，还有标号是$\frac\pi a$的两个，自旋一上一下，加起来是$\frac ha$。晶体动量只确定到差$\frac ha$的整数倍，所以这也算 0。拿走晶体动量是$\hbar k_0$的一个，剩下的合起来就是$-\hbar k_0$。

空着的标号$k_0$以$-\frac{e\mathcal E}\hbar$的快慢挪。$-\hbar k_0$每秒就增加$e\mathcal E$，正是空穴受的力。所以${\hbar\dv kt=F}$对空穴照样成立，只是$k$要用$-k_0$。速度和质量仍照$E(k)$在$k_0$处的斜率和弯度算，不拿$-k_0$去代。

几何图像里画的是空着的标号$k_0$，它和电子的标号朝同一边挪。

边界情况：

- 空位不止一个，各算各的，再把电流加起来。
- 空位要是在带底附近，$m^*$是正的，$-m^*$反而是负的，这样记账就不省事。平衡时用不着担心。上面的电子会落进下面的空位，空位就一路升到带顶，像水里的气泡。

### 锌片里的正电

锌的每个原子有两个外层电子，一格里有两个原子，一共四个，本来正好填满两个:term[能带]{id="physics.quantum-mechanics.energy-band"}。可是和[镁](lesson:physics.quantum-mechanics.band-structure)一样，三维里上下的能带有一截能量重合。电子先流进上面的能带，下面就留下了空位。真的锌，能带在三维里相碰、交叠的样子要复杂得多，下面只说大意。

所以锌里两样都有：上面带底附近的一些电子，下面带顶附近的一些:term[空穴]{id="physics.quantum-mechanics.hole"}。通上电流，电子逆着电流跑，空穴顺着电流跑。

磁场把它们推向哪边？力是$q\vb v\times\vb B$。电子的$q$和$\vb v$都反号，乘起来和空穴同向。

所以两样都被推向锌片的同一侧，在那里各堆各的，一负一正。看到的霍尔电势差，是两份相抵以后剩下的。

谁多就听谁的吗？不是。纯净的锌，每格的电子是偶数，漏上去几个，下面就空几个，两样正好一样多。

分出胜负的，是谁在电场和磁场里跑得更顺，也就是碰撞得少，:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}又小。锌的霍尔电势差反了号，说明是空穴占了上风。

这就回答了开头的问题。锌里始终只有电子在动。它们有一群坐在几乎满的能带里，合起来的样子，像少数几个带正电的粒子。1929 年，派尔斯（Rudolf Peierls）就是这样解释反号的霍尔效应的。

许多半导体（semiconductor）里，情形更简单。往硅里掺一点硼，每个硼原子比硅少一个外层电子，就从:term[满带]{id="physics.quantum-mechanics.filled-band"}里拿走一个。上面的能带几乎是空的，跑的差不多全是空穴，霍尔电势差也就反号。

### 走到头，又折回来

回到一个电子。设力$F$处处相同，电子一直待在一个:term[能带]{id="physics.quantum-mechanics.energy-band"}里，也不碰撞。它的标号匀速地走，走完一个:term[布里渊区]{id="physics.quantum-mechanics.brillouin-zone"}又从头开始。速度只由标号定，所以速度也一遍一遍地重复。

它走得了多远？把${v=\frac1\hbar\dv Ek}$和${F=\hbar\dv kt}$相乘，

$$
Fv=\dv Ek\,\dv kt=\dv{}tE(k(t)) .
$$

左边是外力每秒做的功。所以外力给的能量，全变成了能带里的能量$E(k)$。可是能带有顶。能量到了顶，再往后只能还回去，电子也就只好往回走。

::anchor{id="def-bloch-oscillation"}
设周期势里的粒子受处处相同、不为 0 的力$F$，标号集中在一处，一直待在同一个能带里，这个能带不和别的带碰上，其间没有碰撞。这时它的平均位置来回运动，叫作:term[布洛赫振荡]{id="physics.quantum-mechanics.bloch-oscillation"}（Bloch oscillation）。一格长$a$，能带宽$W$，来回一次的周期是$\frac h{|F|a}$，来回的范围长$\frac W{|F|}$。

读法：匀强的力推不出匀加速。推得越狠，来回越快，走得反而越近。

周期由标号走一圈的时间得到：路程$\frac{2\pi}a$，快慢$\frac{|F|}\hbar$，相除是$\frac{2\pi\hbar}{|F|a}$。范围由上面的能量账得到：来回一次，$E(k)$从带底走到带顶，正好变了$W$。

为什么单独起名：自由的粒子没有这回事。它的能量没有顶，可以一直加速下去。

边界情况：标号要是均匀地铺满整个布里渊区，各处的速度抵消，平均位置就不动。:term[波包]{id="physics.quantum-mechanics.wave-packet"}只是一张一缩。

导线里天天有电场，怎么从没见过电子来回振？拿铜来算，${|F|=e\times0.02\,\mathrm{V/m}}$，${a\approx0.26\,\mathrm{nm}}$，一次要约$0.8\,\mathrm{ms}$。可是电子平均每隔约$2.5\times10^{-14}\,\mathrm s$就碰撞一次。

两次碰撞之间，标号只走了一圈的千亿分之三，随即又被打乱。所以平常的电流里，标号的分布只是稍微偏了一点点，离折回来还远得很。

要看见它，得在碰撞以前走完一圈。一个办法是把$a$做大。1970 年，江崎玲于奈（Leo Esaki）和朱兆祥（Raphael Tsu）建议，把两种半导体一层一层交替长起来。这样的一格有几纳米到十几纳米，见第 4 题。

另一个办法是干脆没有碰撞，用激光搭出周期势，放进冷原子，见例 2。两样都在 1990 年代做成了。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-3.3, 3.3], y: [-1.15, 1.15] }
functions:
  - expr: "-w/2*cos(x)"
    label: |
      能量$E-E_0$
  - expr: "w/2*sin(x)"
    label: |
      速度$v$
  - expr: "w/2*cos(x)"
    label: |
      $\frac1{m^*}$
sliders:
  - name: w
    min: 0.4
    max: 2
    step: 0.2
    default: 1.6
    label: |
      能带的宽度$W$（图上写作 w）
:::

这是例 1 那种最简单的:term[能带]{id="physics.quantum-mechanics.energy-band"}，${E=E_0-\frac W2\cos ka}$，只画一个:term[布里渊区]{id="physics.quantum-mechanics.brillouin-zone"}。横轴（图上写作 x）是$ka$。纵轴（图上写作 y）的单位，能量是$\mathrm{eV}$。速度的单位是${\frac{a}\hbar\times1\,\mathrm{eV}}$，$\frac1{m^*}$的是${\frac{a^2}{\hbar^2}\times1\,\mathrm{eV}}$。

第二条是第一条的斜率，第三条是第二条的斜率。从带底${ka=0}$往右走，速度先升后降，在半路最快，到了带顶${ka=\pi}$又是 0。$\frac1{m^*}$在半路变号，过了那里，越推越慢。

把$W$拖小，能带变窄，后两条也一起变矮。能带越平，电子越推不动。

![左右两栏，横轴都是标号 k，从 −π/a 到 π/a，中间是 0。曲线是一个能带，带顶在正中间，两头低。曲线上排着 15 个状态，14 个是圆点，代表占着电子，1 个是空圈。左栏写着开始，空圈在正中间的带顶，标着速度是 0。右栏写着过了一会儿，每个圆点都比左栏往左挪了三格，空圈也往左挪了三格，落在带顶左边的上坡上，标着速度朝右。两栏上方各有一个朝左的箭头，写着每个 k 都往左挪。下面是两行示意的离子，每行九个。第一行正中间的离子旁没有电子，是空圈。第二行空圈往右移了两格，写着空位往右，电子往左补](hole.svg)

电场向右，电子受的力就向左。上面一排是标号的图：全部标号一齐往左挪，空位也往左挪，它和电子朝同一边走。

空位离开带顶，落在上坡的一边。那里斜率是正的，速度朝右。它原来是 0，往右加速，正像一个带正电的粒子。

下面一排是实际的位置，只是示意。右边的电子往左补进空位，空位就往右移。在位置上，空位和补它的电子朝相反的两边走。两幅图说的不是同一根轴，不矛盾。

往左补，说的是剩下的电子合起来往左，正是前面的$-v$。前面表里那个设想坐在空位上的电子，速度和空位相同，是另一回事。

![左栏横轴是位置 x，纵轴是能量。一条斜的带子从左上往右下倾斜，写着能带，带子的上沿是带顶、下沿是带底，竖直的宽度标着 W。带子的上方写着能隙。一条水平的蓝线从带子的下沿画到上沿，两端各有一个圆点，左端在带底，右端在带顶，线的下面标着来回的范围 W/F。右栏上下两幅，横轴都是时间，从 0 到 2T。上面一幅是标号 k，从 0 直线上升到 π/a，跳到 −π/a，再上升，一个周期跳一次。下面一幅是位置 x，从 0 升到 W/F，在半个周期处最高，再落回 0，一个周期一次](tilt.svg)

力$F$朝右，势能$-Fx$往右越来越低，所以整条能带斜着往下走。电子的总能量不变，在图上只能沿水平线走。往右碰到带顶，再往右就是:term[能隙]{id="physics.quantum-mechanics.band-gap"}，没有状态，只好折回来。

右边画的是同一件事随时间的变化。标号匀速地走，到了布里渊区的边就从另一头接着来。位置却来回摆。

## 例题

### 例 1　有机晶体里的空穴

红荧烯（rubrene）是一种有机分子。它的晶体可以用来做能弯折的晶体管（transistor），导电的是:term[空穴]{id="physics.quantum-mechanics.hole"}。

沿导电最好的方向，分子一个挨一个，相距$0.72\,\mathrm{nm}$。

电子从一个分子跳到下一个不容易，所以:term[能带]{id="physics.quantum-mechanics.energy-band"}很窄。用光把电子打出来量，宽约$0.4\,\mathrm{eV}$（暂找不到来源）。

[周期势与能带](lesson:physics.quantum-mechanics.band-structure)第 5 题（3）里，一排离得远的原子，最低的能带近似就是一条余弦。这里也取这样的简化模型，${E=E_0-2A\cos ka}$，${4A=0.40\,\mathrm{eV}}$。$\frac{\hbar^2}{2m_{\mathrm e}}$取$0.0381\,\mathrm{eV\cdot nm^2}$。

（1）带顶的空穴有多重？带底的电子呢？（2）这个能带里，电子最快能跑多少？（3）把分子拉开一点，跳过去更难，$A$减半，$a$几乎不变，空穴变成多重？

**为什么想到这么做**：能带已经给成式子。速度求一次导，:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}求两次导，再代进带顶、带底的$k$。

**推导**：求导，

$$
v=\frac{2Aa}\hbar\sin ka,\qquad \frac1{m^*}=\frac{2Aa^2}{\hbar^2}\cos ka .
$$

（1）带顶在${ka=\pi}$，${m^*=-\frac{\hbar^2}{2Aa^2}}$。空穴的质量是$-m^*$，

$$
\frac{\hbar^2}{2Aa^2}=\frac{2\times0.0381\,m_{\mathrm e}}{0.20\times0.72^2}\approx0.73\,m_{\mathrm e} .
$$

带底在${ka=0}$，那里的电子也是$0.73\,m_{\mathrm e}$。余弦的上下两头弯得一样急，换一种能带，两头一般不同。

（2）$\sin ka$最大是 1，出现在${ka=\frac\pi2}$，能带的正中间：

$$
\frac{2Aa}\hbar=\frac{0.20\,\mathrm{eV}\times0.72\,\mathrm{nm}}{6.58\times10^{-16}\,\mathrm{eV\cdot s}}\approx2.2\times10^5\,\mathrm{m/s} .
$$

（3）质量和$A$成反比，$A$减半，质量加倍，约$1.5\,m_{\mathrm e}$。

实测的空穴约重$0.65\,m_{\mathrm e}$（暂找不到来源），和这个粗糙的模型差一成多。模型只算了跳到隔壁一个分子，又只看了一个方向。

能带窄，说明从一格跳到下一格不容易，电子就推不快，看上去很重。所以这里的「重」，说的是跳到下一格有多难。

### 例 2　掉不下去的原子

把锶-88 原子冷到极低，放进竖直的激光驻波（standing wave）里。光的强弱每$266\,\mathrm{nm}$重复一次，原子的势能也跟着重复，这叫光晶格（optical lattice）。锶-88 原子彼此几乎不碰撞。

原子受重力，照理该掉下去。实验里它却在半空里来回地振，落不下去。取${m=1.460\times10^{-25}\,\mathrm{kg}}$，${g=9.80\,\mathrm{m/s^2}}$，${h=6.626\times10^{-34}\,\mathrm{J\cdot s}}$。

（1）每秒来回几次？（2）设最低的:term[能带]{id="physics.quantum-mechanics.energy-band"}宽${W=h\times2.0\,\mathrm{kHz}}$，来回的范围有多长？（3）连着看 4000 次，数到最后，只能认准到百分之一次。由它量$g$，相对的误差约多大？

**为什么想到这么做**：重力处处相同，原子又几乎不碰撞，正合:term[布洛赫振荡]{id="physics.quantum-mechanics.bloch-oscillation"}的条件。还要查一查，它会不会换到别的能带。

**推导**：先查条件。掉一格得到的能量是$mga$，除以$h$，约$574\,\mathrm{Hz}$。这样宽的能带，上面的:term[能隙]{id="physics.quantum-mechanics.band-gap"}约是$h\times20\,\mathrm{kHz}$（用正弦形的光晶格数值算得）。

能带比能隙窄得多，该用${mga\ll E_{\mathrm g}}$这一条来查。$E_{\mathrm g}$是$mga$的三十多倍，条件满足，换带的机会极小。

（1）频率是周期的倒数，

$$
\frac{mga}h=\frac{1.460\times10^{-25}\times9.80\times2.66\times10^{-7}}{6.626\times10^{-34}}\,\mathrm{Hz}\approx574\,\mathrm{Hz} .
$$

（2）范围是$\frac W{mg}$。每格的能量是$h\times574\,\mathrm{Hz}$，所以它是${\frac{2000}{574}\approx3.5}$格，约$0.93\,\mu\mathrm m$。原子松手以后，还没有掉下一微米，就又回来了。

（3）百分之一次，在 4000 次里占$\frac{0.01}{4000}$，是${2.5\times10^{-6}}$，四十万分之一。$h$、原子的质量和光的波长，都知道得准得多。所以$g$的相对误差也约是四十万分之一。

2006 年，佛罗伦萨的一个小组就是这样量$g$的。他们看了约 7 秒，数了几千次（暂找不到来源）。

频率里没有能带的宽度，也没有激光的强弱。激光一会儿强、一会儿弱，来回的范围跟着变，次数却不变。这正是拿它来量$g$的好处：原子只在一微米里动，量到的就是那一处的重力。

## 常见误区

- 「:term[空穴]{id="physics.quantum-mechanics.hole"}是一种真的带正电的粒子，锌里有两种粒子在跑。」

  空穴是给整个:term[能带]{id="physics.quantum-mechanics.energy-band"}的电子记账的办法，它的质量、速度都由那个空状态定。把锌加热，跑出来的是电子，没有空穴飞出来。

  正电倒是真的，那是离子的。电子满的时候把它抵消了，少一个电子，它就露了出来。
- 「:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}是负的，动能就是负的，能量也就可以无限低。」

  $m^*$的正负，只说$E(k)$在这里往上弯还是往下弯。带顶附近它是负的，那正是这个能带里能量最高的地方。能带有底，能量低到那里为止。

  真的动能用的是电子自己的质量，它的平均从来不是负的。
