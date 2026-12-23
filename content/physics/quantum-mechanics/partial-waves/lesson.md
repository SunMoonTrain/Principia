---
id: physics.quantum-mechanics.partial-waves
title: |
  分波法
goal: |
  会把散射振幅按分波展开、用相移表示截面，并求硬球的低能散射截面。
prerequisites: [physics.quantum-mechanics.cross-sections]
minutes: 120
summary: |
  中心势里每个$l$各自散射，弹性时只差一个相移$\delta_l$。
status: reviewed
---

## 这一节要回答的问题

一颗半径$a$的硬球，正对着看，面积是$\pi a^2$。照经典力学，它就挡住这么多。

拿很慢的粒子去打，量子力学算出的截面是$4\pi a^2$，正好是整个球的表面积。换成极快的粒子，经典力学该管用了，得到的却是$2\pi a^2$，还是多了一倍。

球只有这么大。多挡下来的是什么？

## 讲解

### 一个$l$一个$l$地看

[散射截面](lesson:physics.quantum-mechanics.cross-sections#thm-amplitude-cross-section)那一节，把问题归结成求:term[散射振幅]{id="physics.quantum-mechanics.scattering-amplitude"}（scattering amplitude）$f$，却没有说$f$怎样求。这里只管:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）。

先照经典力学想。粒子的质量是$\mu$，:term[瞄准距离]{id="physics.quantum-mechanics.impact-parameter"}（impact parameter）是$b$。记${k=\frac{\mu v}\hbar}$，角动量的大小就是${\mu vb=\hbar kb}$。角动量守恒，所以可以按它把粒子分成一组一组，每一组各算各的。

量子力学里，:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}（azimuthal quantum number）$l$担起了这个分组。:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}（radial equation）里，$l(l+1)\hbar^2$站在角动量平方的位置上。两边一比，瞄准距离$b$大致对应${l\approx kb}$。

这就省了事。靶的力只伸到$R$那么远时，${b>R}$的粒子碰不到它。所以大致只有$l$不超过$kR$的几组要算。

速率$2200\,\mathrm{m/s}$的中子（neutron），$k$约是$3.5\times10^{-5}\,\mathrm{fm^{-1}}$。原子核的半径不过几飞米，$kR$只有万分之几。这时只剩${l=0}$一组。

这只是大致的说法，波没有轨道。准确的做法，是把波按方向拆开。

势能只看$r$，射来的波沿着$z$轴，绕$z$轴转一下，什么都不变。这样的$\psi$在每个球面上只随$\theta$变。它[按球谐函数展开](lesson:math.pde.spherical-harmonics#thm-sh-expansion)时，只用得到${m=0}$的几个，它们正比于[勒让德多项式](lesson:math.pde.legendre-polynomials#def-legendre-polynomial)（Legendre polynomial）$P_l(\cos\theta)$。

::anchor{id="def-partial-wave"}
设$V(r)$是中心势，$\psi$是能量为$E$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state），绕$z$轴转一下不变。它不必能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）。把它写成${\psi=\sum_{l=0}^\infty\frac{w_l(r)}rP_l(\cos\theta)}$，右边的第$l$项叫作$\psi$的第$l$个:term[分波]{id="physics.quantum-mechanics.partial-wave"}（partial wave）。${l=0,1,2}$的，又叫 s 波、p 波、d 波。

读法：看波随方向起伏得有多密，把它分成一份一份。s 波各个方向一样。p 波正比于$\cos\theta$，前后符号相反。

为什么这样拆：每一份各自满足方程，谁也不牵连谁。把$\psi$乘上$P_l$，对方向积分，就挑出$w_l$。它满足角量子数为$l$的径向方程，算法和[中心势那一节](lesson:physics.quantum-mechanics.central-potentials#thm-central-complete)的证明一样。

$\psi$在原点附近有界，所以$w_l$在原点趋于 0。取定$l$，这样的解只差一个常数倍。三维的方程，就拆成了一串一维的方程。

边界情况：势能不是中心势时，照样可以按方向拆，各个$l$却会缠在一起。一根长条形的分子就是这样。

### 平面波里有哪些$l$

射来的是平面波（plane wave）$e^{ikz}$。它不像是从哪个中心发出来的，可是也绕$z$轴对称，照样能拆。

记${x=kr}$，${s=\cos\theta}$，平面波就是$e^{ixs}$。用$P_l$的正交（orthogonal）去量它，第$l$份的系数由一个积分给出。这个积分只含$x$，先给它起个记号。

::anchor{id="def-jl"}
设$l$是非负整数，$x$是实数。函数$j_l(x)$由${i^lj_l(x)=\frac12\int_{-1}^1P_l(s)\,e^{ixs}\,\dd s}$定义，$P_l$是勒让德多项式。

书上叫它球贝塞尔函数（spherical Bessel function）。这里用不到那一套理论，要的性质都从这个积分来。

读法：$j_l$说的是平面波里含有多少第$l$份。前面配上$i^l$，$j_l$就是实数：$P_l$是偶函数或奇函数，积分里只留下余弦或正弦的一半。

头两个可以直接积出来：

$$
j_0(x)=\frac{\sin x}x,\qquad j_1(x)=\frac1x\Bigl(\frac{\sin x}x-\cos x\Bigr) .
$$

$xj_1(x)$就是${\frac{\sin x}x-\cos x}$。它正是[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)例 2 里试出来的那个解。

边界情况：${x=0}$时，${j_0(0)=1}$，别的都是 0。平面波在原点附近几乎是常数，只含${l=0}$。

::anchor{id="thm-plane-wave-expansion"}
定理（平面波的分波展开）：设${k>0}$。（1）处处有${e^{ikr\cos\theta}=\sum_{l=0}^\infty(2l+1)\,i^l\,j_l(kr)\,P_l(\cos\theta)}$。（2）$r\,j_l(kr)$满足${V=0}$、${E=\frac{\hbar^2k^2}{2\mu}}$、:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}为$l$的:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}，在原点趋于 0。（3）${x\to\infty}$时，${j_l(x)=\frac1x\sin\bigl(x-\frac{l\pi}2\bigr)}$加上比$\frac1x$降得快的部分。

:::proof
**证明**：（1）取定$x$，$e^{ixs}$是球面上的函数，各阶偏导数都连续。它能[按球谐函数展开](lesson:math.pde.spherical-harmonics#thm-sh-expansion)，在整个球面上收敛。它和$\varphi$无关，所以只有${m=0}$的项，也就是$P_l(\cos\theta)$的倍数。由[正交性](lesson:math.pde.legendre-polynomials#thm-legendre-orthogonality)，$P_l$的系数是

$$
\frac{2l+1}2\int_{-1}^1P_l(s)\,e^{ixs}\,\dd s=(2l+1)\,i^lj_l(x) .
$$

（2）记${F(x)=\int_{-1}^1P_l(s)e^{ixs}\,\dd s}$。在积分号里对$x$求导，

$$
x^2F''+2xF'+x^2F=\int_{-1}^1P_l\,\bigl[x^2(1-s^2)+2ixs\bigr]e^{ixs}\,\dd s .
$$

方括号乘$e^{ixs}$，正好是${-\bigl((1-s^2)(e^{ixs})'\bigr)'}$，撇是对$s$求导。分部积分两次，把导数都挪到$P_l$上。$1-s^2$在两端是 0，所以没有边界项。再用勒让德方程${\bigl((1-s^2)P_l'\bigr)'=-l(l+1)P_l}$，右边就成了$l(l+1)F$。

所以${x^2F''+2xF'+x^2F=l(l+1)F}$。令${u=xF}$，这就是${-u''+\frac{l(l+1)}{x^2}u=u}$。换回${x=kr}$，它就是自由的径向方程。$F$有界，所以$u$在原点趋于 0。

（3）分部积分一次，用${P_l(1)=1}$，${P_l(-1)=(-1)^l}$：

$$
F(x)=\frac{e^{ix}-(-1)^le^{-ix}}{ix}-\frac1{ix}\int_{-1}^1P_l'(s)\,e^{ixs}\,\dd s .
$$

后一个积分再分部一次，又多出一个$\frac1x$，所以后一项像$\frac1{x^2}$。前一项里提出$i^l=e^{il\pi/2}$，注意${(-1)^l=i^{2l}}$，

$$
\frac{e^{ix}-(-1)^le^{-ix}}{ix}=i^l\,\frac{e^{i(x-l\pi/2)}-e^{-i(x-l\pi/2)}}{ix}=\frac{2\,i^l}x\,\sin\Bigl(x-\frac{l\pi}2\Bigr) .
$$

除以$2i^l$，就是要证的。
:::

读法：平面波里每个$l$都有一份，第$l$份的分量是$2l+1$。远处的正弦可以拆成$e^{-ikr}$和$e^{ikr}$，也就是一列往里收、一列往外走的球面波（spherical wave）。没有靶时，两列一样强：进去多少，出来多少。

原点附近呢？自由的径向方程里，在原点收住的解像[$r^{l+1}$](lesson:physics.quantum-mechanics.central-potentials#thm-near-origin)，所以$j_l(kr)$像$(kr)^l$。$kr$很小的地方，$l$越大的一份越弱。瞄得太偏就碰不到靶，在波里就是这个意思。

### 相移：往外的一列错开了多少

现在放上靶，先看最简单的。靶是半径$a$的硬球，粒子进不去，${r=a}$处${w_0=0}$。

${l=0}$时没有离心项，球外的:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}是${-w_0''=k^2w_0}$。没有球时，解是$\sin kr$。有了球，解要在$a$处是 0，只能是$\sin(kr-ka)$的倍数。

波长没有变，波形也没有变，只是整列往外挪了$a$。远处唯一看得出的差别，是相位少了$ka$。

别的势能，靶里面的波可以很复杂。出了靶，$V$可以不计，解又回到正弦，留下来的还是一个相位。

::anchor{id="def-phase-shift"}
设:term[中心势]{id="physics.quantum-mechanics.central-potential"}$V(r)$取实数值，不随时间变，在${r>0}$处分段连续，$rV$在${r=0}$附近能写成收敛的幂级数，在远处比$\frac1r$降得快，也就是${|V|\le\frac C{r^q}}$，${q>1}$。能量${E>0}$，${k=\frac{\sqrt{2\mu E}}\hbar}$，$u_l$是:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}为$l$的径向方程在原点趋于 0 的实数解。${r\to\infty}$时，${u_l\to C_l\sin\bigl(kr-\frac{l\pi}2+\delta_l\bigr)}$，${C_l\ne0}$，$\delta_l$叫作第$l$个:term[分波]{id="physics.quantum-mechanics.partial-wave"}的:term[相移]{id="physics.quantum-mechanics.phase-shift"}（phase shift）。靶里有一块半径$a$的硬球时，「在原点趋于 0」换成${u_l(a)=0}$。

合乎这些条件时，远处一定是这样的正弦。这是定理，这里不证。

读法：和没有势能时的$\sin\bigl(kr-\frac{l\pi}2\bigr)$比，相位多了$\delta_l$。把正弦拆成两列，看得更清楚：

$$
\sin\Bigl(kr-\frac{l\pi}2+\delta_l\Bigr)=\frac{e^{-i\delta_l}}{2i}\Bigl[e^{2i\delta_l}\,e^{i(kr-l\pi/2)}-e^{-i(kr-l\pi/2)}\Bigr] .
$$

以往里收的一列为准，往外走的一列乘上了$e^{2i\delta_l}$。这个数的模是 1，所以强弱不变，只是相位错开了$2\delta_l$。

为什么强弱不变：$V$取实数值，粒子不会消失。角动量又守恒，第$l$份进去多少，出来的还是第$l$份的这么多。

相移差$\pi$没有区别：$u_l$变号，说的是同一个解，$e^{2i\delta_l}$也不变。所以单说「相移是正的」没有意思，要先定下取哪一个。

一种取法是：设想把势能从 0 慢慢加到$V$，$\delta_l$也从 0 连续地变过来。这样取时，处处${V\le0}$的势能，$\delta_l$不会是负的。处处${V\ge0}$的势能，$\delta_l$不会是正的。

这是定理，这里不证，道理看得出来。吸引的地方，粒子的动能大，波弯得快，波形就被往里拉。排斥的地方正相反，波形被往外推，硬球就是这样。下面说到相移的正负，都照这个取法。

$V$很强时，这样取的$\delta_l$，大小可以超过$\frac\pi2$。只看$e^{2i\delta_l}$，就认不出原来的正负了。$V$有正有负时，也说不准往哪边。

边界情况是库仑势，它像$\frac1r$，不合条件。它伸得太远，不论走到哪里，相位还在一点一点地多出来，像$\ln r$，定不下一个$\delta_l$。

### 由相移求截面

::anchor{id="thm-partial-wave-amplitude"}
定理（:term[散射振幅]{id="physics.quantum-mechanics.scattering-amplitude"}的分波式）：设:term[中心势]{id="physics.quantum-mechanics.central-potential"}$V$合乎[相移的定义](lesson:physics.quantum-mechanics.partial-waves#def-phase-shift)里的条件，而且在远处比$\frac1{r^2}$降得快，也就是${|V|\le\frac C{r^q}}$，${q>2}$。能量是${E>0}$，$\delta_l$是:term[相移]{id="physics.quantum-mechanics.phase-shift"}。那么${\theta\ne0}$时，${f(\theta)=\frac1k\sum_{l=0}^\infty(2l+1)\,e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta)}$，弹性散射（elastic scattering）的总截面是${\sigma=\frac{4\pi}{k^2}\sum_{l=0}^\infty(2l+1)\sin^2\delta_l}$。

条件多了一条，因为要用到$f$。$V$像$\frac1{r^{1.5}}$时，相移仍旧有，那一节定义的$f$却没有。

:::proof
**证明**：取散射的$\psi$，它在远处是${e^{ikz}+f\frac{e^{ikr}}r}$加上降得更快的部分。记${w(r)=\frac r2\int_{-1}^1\psi P_l\,\dd s}$，${s=\cos\theta}$。它是:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}的解，在原点趋于 0，所以是$u_l$的倍数。

再看远处的$w$，它是两份之和。平面波那一份，由$j_l$的定义是${r\,i^lj_l(kr)\to\frac{i^l}k\sin\bigl(kr-\frac{l\pi}2\bigr)}$。散射波那一份是$f_l\,e^{ikr}$，其中${f_l=\frac12\int_{-1}^1fP_l\,\dd s}$。

降得更快的部分积分以后仍旧趋于 0，这一步照用，不细证。合起来，

$$
w\to\frac1{2ik}\Bigl[(1+2ikf_l)\,e^{ikr}-(-1)^le^{-ikr}\Bigr] .
$$

另一边，$u_l$正比于

$$
e^{2i\delta_l}\,e^{i(kr-l\pi/2)}-e^{-i(kr-l\pi/2)}=e^{-il\pi/2}\Bigl[e^{2i\delta_l}\,e^{ikr}-(-1)^le^{-ikr}\Bigr] .
$$

两者只差一个常数倍。往里收的一列，两个方括号里已经一样。所以往外走的一列也要一样：

$$
1+2ikf_l=e^{2i\delta_l},\qquad f_l=\frac{e^{2i\delta_l}-1}{2ik}=\frac{e^{i\delta_l}\sin\delta_l}k .
$$

由勒让德多项式的正交，${f=\sum(2l+1)f_lP_l}$，这就是第一个式子。

再求总截面。${\sigma=2\pi\int_{-1}^1|f|^2\,\dd s}$。乘开以后，$l$不同的两项积分是 0，$l$相同的给出$\frac2{2l+1}$：

$$
\sigma=2\pi\sum_l(2l+1)^2|f_l|^2\cdot\frac2{2l+1}=\frac{4\pi}{k^2}\sum_l(2l+1)\sin^2\delta_l .
$$

级数的收敛、逐项积分，这里照物理的办法用，不细证。
:::

读法：解出每个$l$的相移，散射就算完了。

总截面里，各个$l$各算各的，直接相加。某个方向上的$|f|^2$却不是，不同的$l$在那里干涉（interference）。只有 s 波时，各个方向一样多。掺进一点 p 波，前后一般就不对称了。

边界情况：某个$\delta_l$是$\pi$的整数倍，那一份就好像没有碰到靶。靶里面的波可以变了很多，从远处却看不出来。

### 正前方的账

[散射截面](lesson:physics.quantum-mechanics.cross-sections)那一节留下一笔账：偏开的粒子是从束里出来的，正前方就得少掉同样多。现在可以算了。

::anchor{id="thm-optical"}
定理（:term[光学定理]{id="physics.quantum-mechanics.optical-theorem"}，optical theorem）：设:term[中心势]{id="physics.quantum-mechanics.central-potential"}$V$合乎[相移的定义](lesson:physics.quantum-mechanics.partial-waves#def-phase-shift)里的条件，而且在远处比$\frac1{r^3}$降得快，也就是${|V|\le\frac C{r^q}}$，${q>3}$。能量是${E>0}$。那么${\theta\to0}$时，:term[散射振幅]{id="physics.quantum-mechanics.scattering-amplitude"}$f(\theta)$趋于一个有限的数$f(0)$，总截面${\sigma=\frac{4\pi}k\,\Im f(0)}$。

:::proof
**证明**：在分波式里取虚部，${\Im\bigl(e^{i\delta_l}\sin\delta_l\bigr)=\sin^2\delta_l}$。${\theta=0}$时，每个${P_l(1)=1}$。所以

$$
\Im f(0)=\frac1k\sum_{l=0}^\infty(2l+1)\sin^2\delta_l=\frac{k\sigma}{4\pi} .
$$

$f(0)$有限，要${q>3}$，这一条照用[那一节](lesson:physics.quantum-mechanics.cross-sections#def-scattering-amplitude)说过的，不另证。
:::

到这里有过三个条件，管的事不同：

- 比$\frac1r$降得快，才说得上:term[相移]{id="physics.quantum-mechanics.phase-shift"}。
- 比$\frac1{r^2}$降得快，才有那样定义的$f$，上面的分波式才用得上。
- 比$\frac1{r^3}$降得快，$f$到了正前方才一定有限。只合乎上一条时，$f$可以在那里冲到无穷大。它的虚部却仍旧趋于有限的数，因为已知${|P_l|\le1}$，而${\frac1k\sum(2l+1)\sin^2\delta_l=\frac{k\sigma}{4\pi}}$有限。拿这个数当$\Im f(0)$，式子照样成立。

读法：只看正前方一个方向，就知道偏到所有方向去的总数。

为什么是正前方：只有在那里，散射波和直着过去的波一直叠在一起。[散射截面](lesson:physics.quantum-mechanics.cross-sections)第 6 题（4）留下了一个消不掉的边界项，它就是两份波的干涉。照那道题的办法把它算出来，正前方的流正好改变${-\frac{\hbar k}\mu\cdot\frac{4\pi}k\Im f(0)}$。

除以入射的$\frac{\hbar k}\mu$，就是少掉了$\sigma$那么大一块。偏出去多少，前面就少多少，账平了。前面少掉的这一份，就是影子。

这条定理不限于中心势，不过一般的情形这里不证。粒子还能被靶吸收（absorption）时，左边要换成散射和吸收合起来的总截面，见第 5 题。

### 一个$l$最多拿出多少

[散射截面](lesson:physics.quantum-mechanics.cross-sections)那一节问过，截面最大能到多少。看一份就够了。

::anchor{id="thm-unitarity-limit"}
定理（幺正极限，unitarity limit）：设靶是球对称的，它的作用在远处比$\frac1{r^2}$降得快，能量${E>0}$，:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）不计。（1）势能合乎[分波式](lesson:physics.quantum-mechanics.partial-waves#thm-partial-wave-amplitude)的条件、粒子不会被吸收时，第$l$个:term[分波]{id="physics.quantum-mechanics.partial-wave"}给出的弹性截面${\sigma_l=\frac{4\pi(2l+1)}{k^2}\sin^2\delta_l}$，至多是$\frac{4\pi(2l+1)}{k^2}$。（2）粒子还能被靶吸收时，往外走的一列乘上的不再是$e^{2i\delta_l}$，而是一个复数$S_l$，${|S_l|\le1}$，这一份的吸收截面是${\frac{\pi(2l+1)}{k^2}\bigl(1-|S_l|^2\bigr)}$，至多是$\frac{\pi(2l+1)}{k^2}$，弹性截面是${\frac{\pi(2l+1)}{k^2}|S_l-1|^2}$，仍旧至多是$\frac{4\pi(2l+1)}{k^2}$。

:::proof
**证明**：（1）就是${\sin^2\delta_l\le1}$。

（2）先算第$l$份里往里收的一列，每秒带进来多少。由平面波的展开，它在远处的大小是${\frac{2l+1}{2kr}|P_l|}$。模的平方在半径$r$的球面上积分，用${\int_{-1}^1P_l^2\,\dd s=\frac2{2l+1}}$，得

$$
\frac{(2l+1)^2}{4k^2}\cdot2\pi\cdot\frac2{2l+1}=\frac{\pi(2l+1)}{k^2} .
$$

乘上$\frac{\hbar k}\mu$，就是每秒进来的。射来的平面波，流也是$\frac{\hbar k}\mu$。所以进来的相当于一块面积$\frac{\pi(2l+1)}{k^2}$。

往外走的一列，强弱是它的$|S_l|^2$倍。出来的不能比进去的多，所以${|S_l|\le1}$。少掉的一份就是被吸收的。

弹性的一份，照[分波式](lesson:physics.quantum-mechanics.partial-waves#thm-partial-wave-amplitude)的证明，把$e^{2i\delta_l}$换成$S_l$，得${f_l=\frac{S_l-1}{2ik}}$。它给出${4\pi(2l+1)|f_l|^2}$，就是要证的式子。${|S_l-1|\le2}$，所以上限不变。
:::

「幺正」说的就是没有吸收时${|S_l|=1}$，进出相等。

读法：第$l$份带进来的，相当于面积$\frac{\pi(2l+1)}{k^2}$。它等于:term[瞄准距离]{id="physics.quantum-mechanics.impact-parameter"}在$\frac lk$和$\frac{l+1}k$之间的那个圆环，和开头${l\approx kb}$的估计正好接上。

吸收至多把这些全吃掉，所以是 1 倍。弹性的上限却是 4 倍，凭什么？

散射波是有靶和没有靶的差。往外走的一列要是整个变号，它和原来的一列就差了 2 倍。振幅是 2 倍，强弱就是 4 倍。没有多出粒子来：多算的部分，正是正前方那份干涉要扣掉的。

所以截面的尺度是$\frac1{k^2}$，也就是波长的平方，里面没有靶的大小。慢中子的波长是原子核大小的上万倍，上限也就大得惊人。氙-135 离上限有多远，见第 4 题。

边界情况有两个：

- 两个上限不能同时到。吸收最多时${S_l=0}$，弹性的只有上限的$\frac14$。
- 上限只管一个$l$。$kR$很大时有许多个$l$，加起来没有这样的限制。

### 硬球：四倍和两倍

现在回答开头的问题。

::anchor{id="thm-hard-sphere"}
定理（硬球的截面）：设${r<a}$处${V=+\infty}$，${r>a}$处${V=0}$，${k>0}$。（1）${\delta_0=-ka}$，这是准确的。（2）${ka\to0}$时，${l\ge1}$的$\delta_l$像$(ka)^{2l+1}$那样变小，总截面趋于$4\pi a^2$。（3）${ka\to\infty}$时，总截面趋于$2\pi a^2$。

:::proof
**证明思路**：（1）上面已经算过，球外${l=0}$的解是$\sin(kr-ka)$。

（2）球外的方程是自由的，记${x=kr}$。它有两个解，一个是$F$，在原点附近像$x^{l+1}$。另一个是$G$，在原点附近像[$x^{-l}$](lesson:physics.quantum-mechanics.central-potentials#thm-near-origin)。在球面上是 0 的解是

$$
u=F-\frac{F(ka)}{G(ka)}\,G .
$$

$G$前面的系数像$(ka)^{2l+1}$。它越小，远处的波离$F$就越近，也就是离没有球时的波越近。所以$\delta_l$也像$(ka)^{2l+1}$。

${l=0}$的一份是${\frac{4\pi}{k^2}\sin^2ka}$，趋于$4\pi a^2$。第$l$份像${\frac1{k^2}(ka)^{4l+2}=a^2(ka)^{4l}}$，${l\ge1}$时趋于 0。无穷多份合起来也趋于 0，这里不细证。

（3）是定理，这里不证，下面看数值，再说道理。
:::

把全部:term[分波]{id="physics.quantum-mechanics.partial-wave"}加起来算，以$\pi a^2$为单位：

| $ka$ | 0.1 | 1 | 3 | 10 | 30 | 100 |
| --- | --- | --- | --- | --- | --- | --- |
| $\frac\sigma{\pi a^2}$ | 3.99 | 3.38 | 2.81 | 2.40 | 2.20 | 2.09 |

它从 4 一路降到 2，后半段降得很慢。$ka$到了 100，还多出将近百分之五。

**慢的一头。** 波长比球大得多。球只对波提了一个要求：在球面上是 0。波在球的四周处处都要迁就它，不分正面和背面。

迁就的结果，是${\delta_0=-ka}$，所以${f\to-a}$，各个方向一样。经典的硬球也是各个方向一样，每单位立体角却只有$\frac{a^2}4$，这里是$a^2$。$4\pi a^2$恰好等于球的表面积，好记，却不能当成推导。

**快的一头。** 波长比球小得多，球的正面和影子都清清楚楚。照在球上的一份被弹开，相当于$\pi a^2$，这就是经典的答案。

另外的$\pi a^2$是影子。球后面没有波。可是照散射的写法，$\psi$是入射波加散射波，入射波在那里照样有。所以散射波里必须有一份，在球后面和入射波正好相消。

这一份的截面和影子一样宽，强弱和入射波一样，所以也相当于$\pi a^2$。它几乎一直往前走。这一份横着只有$a$那么宽，照[不确定关系](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-uncertainty)（uncertainty principle），横向的波数要散开$\frac1a$上下。除以$k$，偏开的角度就在$\frac1{ka}$上下。

经典力学不把这一份算作散射，只说球后面没有粒子。量子力学里，散射波是波里多出来的部分，影子也在内。$ka$越大，它挤得越靠近正前方，却一直不消失。

### 慢到只剩一个数

慢粒子打硬球，得到的只有一个长度$a$。别的势能呢？

$k$很小时，出了力程，s 波的:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}近似是${u''=0}$，解是直线。把它写成${r-a_{\mathrm s}}$的倍数，$a_{\mathrm s}$就是直线和横轴相交的地方。

另一方面，外面的解是$\sin(kr+\delta_0)$。$kr$很小时，它正比于${kr+\tan\delta_0}$。两边一比，$\tan\delta_0$就是$-ka_{\mathrm s}$。

::anchor{id="def-scattering-length"}
设:term[中心势]{id="physics.quantum-mechanics.central-potential"}$V$合乎[相移的定义](lesson:physics.quantum-mechanics.partial-waves#def-phase-shift)里的条件，而且在远处比$\frac1{r^3}$降得快，也就是${|V|\le\frac C{r^q}}$，${q>3}$。${k\to0}$时，$-\frac{\tan\delta_0}k$如果趋于一个有限的数$a_{\mathrm s}$，这个数就叫作:term[散射长度]{id="physics.quantum-mechanics.scattering-length"}（scattering length）。

读法：很慢的粒子，把这个靶看成一个「半径」是$a_{\mathrm s}$的硬球。硬球自己，${a_{\mathrm s}=a}$。这个「半径」可以是负的，这时直线和横轴相交在原点的另一边。

再看截面。${l\ge1}$的各份小得更快，力程有限时，和硬球的一样。只要没有哪一份恰好在零能量处共振（下面讲），就有

$$
f\to-a_{\mathrm s},\qquad\sigma\to4\pi a_{\mathrm s}^2 .
$$

负号是约定，为的是硬球的$a_{\mathrm s}$取正。[散射截面](lesson:physics.quantum-mechanics.cross-sections)例 2 里碳核的$f$写成$-a_{\mathrm s}$，用的就是它。

为什么它管用：很慢的粒子波长太长，看不清势能的细节。两个势能只要$a_{\mathrm s}$相同，慢粒子就分不出来。

它是正是负，不等于势能是排斥还是吸引。拿方阱算给看：${r<R}$处${V=-V_0}$，外面是 0。能量趋于 0 时，里面${u=\sin\frac{\gamma r}R}$，其中${\gamma=\frac{\sqrt{2\mu V_0}\,R}\hbar}$。在${r=R}$处作切线，它就是外面的直线，交点是

$$
a_{\mathrm s}=R-\frac{u(R)}{u'(R)}=R\Bigl(1-\frac{\tan\gamma}\gamma\Bigr) .
$$

- 阱浅，${\gamma<\frac\pi2}$。$u$到了边上还在往上走，切线往回延长，交在原点左边，$a_{\mathrm s}$是负的。
- ${\gamma=\frac\pi2}$。$u$在边上正好走平，切线和横轴不相交，$a_{\mathrm s}$没有有限的值。
- 阱再深一点，$u$到边上已经往下走，交点一下子跑到右边很远处，$a_{\mathrm s}$是很大的正数。

$\gamma$穿过$\frac\pi2$，正是阱里刚好装得下第一个${l=0}$的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）的时候，见第 6 题。再往后每多装一个，又来一遍。所以同样是吸引，$a_{\mathrm s}$可正可负，也可以比$R$大得多。

边界情况有三个：

- $a_{\mathrm s}$趋于无穷大时，截面不会真的无穷大。每个$k$上，它仍旧不超过$\frac{4\pi}{k^2}$。
- $V$在远处像$\frac1{r^3}$或者降得更慢时，那个极限可以没有。带电的粒子更谈不上。
- 靶粒子会动时，质量要用约化质量（reduced mass）$\mu$。慢中子打原子核，核可以是自由的，也可以被化学键拉着、撞不动。同一个核，前一种的散射长度是后一种的$\frac\mu{m_{\mathrm n}}$倍，$m_{\mathrm n}$是中子的质量。

最后一条说的是同一次碰撞，散射波按哪个质量往外传。它不是说散射长度和质量成正比。上面方阱的式子里，质量在$\gamma$里，$a_{\mathrm s}$不跟着它按比例变。硬球的$a_{\mathrm s}$干脆和质量无关。

### 共振

能量慢慢变时，$\delta_l$也跟着变。有时在很窄的一段能量里，它一下子多出将近$\pi$，中途穿过$\frac\pi2$。

::anchor{id="def-resonance"}
某个$\delta_l$随着能量升高，在很窄的一段里很快地穿过$\frac\pi2$，或者$\frac\pi2$加$\pi$的整数倍，这叫作散射里的共振（resonance）。

读法：穿过的那一刻${\sin^2\delta_l=1}$，这一份的截面冲到上限，过后又落下来。截面随能量的曲线上，立着一个窄窄的峰。

为什么有这样的事：粒子在靶里待得特别久，差一点就成了:term[束缚态]{id="physics.quantum-mechanics.bound-state"}。离心项在外面拦着，或者靶内部能暂时把能量存起来，都可以这样。能量对得上的，才进得去。这里只说现象，不推。

边界情况：上一小节里${\gamma\approx\frac\pi2}$的方阱，慢粒子的截面也特别大。那里是${l=0}$，外面没有东西拦着，能量升高时截面只是慢慢降下来，没有窄峰。

[散射截面](lesson:physics.quantum-mechanics.cross-sections)那一节还问过，为什么偏偏是氙-135。会吸收的靶也有共振，共振处$|S_l|$变小，吸收冲高。中子和氙-135 合成的核，恰好有一个状态，对着的中子能量约$0.084\,\mathrm{eV}$。反应堆里的慢中子，能量正在它附近。

氙-136 只多一个中子，合成的核在这段能量附近没有这样的状态，吸收截面不到$1\,\mathrm b$。所以氙-135 特别，靠的是一个碰巧对上的能量，加上慢中子波长给的极高的上限。

共振的反面，是冉绍尔（Carl Ramsauer）在氩气里看到的，见例 2。${\delta_0=n\pi}$时 s 波那一份是 0。要是别的$l$又都很小，靶就像不在那里。

一维的方阱，[透射系数](lesson:physics.quantum-mechanics.scattering-states#def-reflection-transmission)（transmission coefficient）${T=1}$[也叫共振](lesson:physics.quantum-mechanics.tunneling#def-resonant-transmission)。它说的是「一点也不弹回」，和这里的$\frac\pi2$正相反，倒像$n\pi$。可是两边的条件也不能互相搬，见例 2。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 12], y: [-1.3, 1.3] }
functions:
  - expr: "(sin(sqrt(1+v)*min(x,1))*cos(max(x-1,0)) + sqrt(1+v)*cos(sqrt(1+v))*sin(max(x-1,0)))/sqrt(sin(sqrt(1+v))^2+(1+v)*cos(sqrt(1+v))^2)"
    label: |
      有方阱时的$u$
  - expr: "sin(x)"
    label: |
      没有势能时
sliders:
  - name: v
    min: 0
    max: 20
    step: 0.5
    default: 3
    label: |
      阱深（以$E$为单位）
:::

这是${l=0}$的波，横轴是$kr$（图上写作 x），纵轴（图上写作 y）是$u$。方阱在${x<1}$，外面的幅度都取 1。从 0 开始加深方阱，外面的波整个往左挪，挪过的距离就是:term[相移]{id="physics.quantum-mechanics.phase-shift"}$\delta_0$。

阱深拖到 20，外面的两条线正好上下颠倒，${\delta_0\approx\pi}$。差一个负号不算差别，所以这个阱对 s 波又像不存在。阱里却已经多出一个弯。

![横轴是 ka，从 0 到 12，纵轴是截面除以 πa²，从 0 到 4。蓝色实线是全部分波的总截面，从 4 出发，在 ka 等于 2 附近降到 3，以后越降越慢，到 12 还在 2.4 上下。灰色虚线只算 l = 0，也从 4 出发，在 ka 等于 π 处降到 0，以后几乎贴着横轴。两条水平细线标着 2 和 1，1 的那条写着球的正面积](hard-sphere.svg)

硬球的总截面。$ka$不到 0.5 时，两条线几乎重合，慢粒子只看得见 s 波。

![左右两幅，都是平面波从左边射来。左幅的球很小，波峰的间隔是球直径的四倍，散射波是以球心为中心的一圈圈圆，四面八方一样浓。右幅的球很大，波峰很密。照在球上的部分沿几条箭头弹开。球的后面有一块没有波峰的影子，越往后越窄，最后收拢](two-limits.svg)

左边是慢的一头，散射波往各个方向一样多。右边是快的一头，箭头是弹开的一份，波峰断开的地方是影子。影子的边上，波往里弯，到了远处把影子填满。球和波长的比例只是示意，影子的长短不按比例。

![三个并排的小图，横轴是 r，涂色的一段从 0 到 R 是方阱。每幅里实线是能量趋于 0 时的 u，在阱里是正弦的一段，出了阱是直线。虚线把直线往回延长到横轴，交点画成圆点，标着散射长度。左幅阱浅，u 在边上还往上走，交点在原点左边。中幅 u 在边上正好走平，直线和横轴平行，没有交点。右幅阱深一些，u 在边上已经往下走，交点在 R 的右边](scattering-length.svg)

:term[散射长度]{id="physics.quantum-mechanics.scattering-length"}就是直线和横轴的交点。三幅的阱一样宽，只是一幅比一幅深，交点从左边远去，又从右边回来。

## 例题

### 例 1　慢中子眼里的铀核

慢中子打铀-238 核，截面上有许多窄的共振。除去共振，剩下一个平平的底子，约是$11.3\,\mathrm b$，全是弹性散射，${1\,\mathrm b=100\,\mathrm{fm^2}}$。

把这个底子当成硬球的截面，球的半径该是多少？和真正的核半径比，说得通吗？中子的能量到多高，就不能只算 s 波了？

取${\frac{\hbar^2}{2\mu}\approx20.8\,\mathrm{MeV\cdot fm^2}}$，铀核的半径约$7.4\,\mathrm{fm}$。

**为什么想到这么做**：几电子伏的中子，波长比核长得多，用慢的一头${\sigma=4\pi a^2}$。别的$l$什么时候露面，要看$ka$有多大。

**推导**：${4\pi a^2=1130\,\mathrm{fm^2}}$，所以

$$
a=\sqrt{\frac{1130}{4\pi}}\,\mathrm{fm}\approx9.5\,\mathrm{fm} .
$$

能量是${E=\frac{\hbar^2k^2}{2\mu}}$。几电子伏时，$ka$不到千分之六，慢的条件满足得很好。再往上，取三个$ka$，截面以靶恩（barn）为单位：

| $ka$ | $E$ | 只算 s 波 | 各个$l$全算 |
| --- | --- | --- | --- |
| 0.1 | $2.3\,\mathrm{keV}$ | 11.3 | 11.3 |
| 0.5 | $58\,\mathrm{keV}$ | 10.4 | 10.6 |
| 1 | $230\,\mathrm{keV}$ | 8.0 | 9.6 |

中间一列是${4\pi a^2\bigl(\frac{\sin ka}{ka}\bigr)^2}$，右边一列是把各个$l$加起来的数值结果。

$a$比$7.4\,\mathrm{fm}$大一点，说得通。核的边不是一道硬墙，核力还伸出去一两飞米。假如误用经典的$\pi a^2$，会得到$19\,\mathrm{fm}$，是核半径的两倍半。

到几十千电子伏为止，只算 s 波，误差不到百分之二。到了二百多千电子伏，p 波补上的已经占六分之一。

### 例 2　冉绍尔的氩原子

1921 年，冉绍尔发现，某些能量的慢电子穿过氩气，偏开的特别少。后来量准了，最少的地方在$0.3\,\mathrm{eV}$上下。把一个氩原子当成半径${R=0.20\,\mathrm{nm}}$的球形方阱，深$V_0$，外面势能是 0。

要在$0.30\,\mathrm{eV}$处没有 s 波散射，也就是${\delta_0=n\pi}$，$V_0$最小该是多少？这时还剩多大的截面？

[势垒与隧穿](lesson:physics.quantum-mechanics.tunneling)第 3 题用一维方阱时，条件是阱里放得下整数个半波长。这里为什么不能照搬？取${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$。

**为什么想到这么做**：${\delta_0=n\pi}$，说的是出了阱，波和没有势能时重合，至多差一个倍数。在边上比一比$u$和$u'$就行。

**推导**：外面${k=\sqrt{\frac{0.30}{0.0381}}\,\mathrm{nm^{-1}}\approx2.81\,\mathrm{nm^{-1}}}$，里面的波数记作$K$。里面${u=\sin Kr}$，外面要正比于$\sin kr$。边上的$\frac u{u'}$相等：

$$
\frac{\tan KR}K=\frac{\tan kR}k .
$$

${kR\approx0.561}$，右边除以$R$是${\frac{\tan0.561}{0.561}\approx1.12}$。所以要${\tan KR\approx1.12\,KR}$。${KR=kR}$是没有阱的情形，不算。

下一个解比$\pi$大，比$\frac{3\pi}2$小，是${KR\approx4.52}$。于是${K\approx22.6\,\mathrm{nm^{-1}}}$，

$$
V_0=0.0381\times22.58^2\,\mathrm{eV}-0.30\,\mathrm{eV}\approx19.1\,\mathrm{eV} .
$$

从 0 开始加深到这里，$\delta_0$正好从 0 涨到$\pi$。和没有阱时相比，波在里面多穿过一次 0，出来又对上了。

再看还剩多少。s 波没有了，${l\ge1}$的还在。把它们的:term[相移]{id="physics.quantum-mechanics.phase-shift"}照样求出来，数值结果是：p 波约$1.15\times10^{-20}\,\mathrm{m^2}$，d 波约$0.54\times10^{-20}\,\mathrm{m^2}$，再往上可以不计。合计约$1.7\times10^{-20}\,\mathrm{m^2}$，是正面积$\pi R^2$的七分之一上下。

$0.30\,\mathrm{eV}$的电子，波长有$2.2\,\mathrm{nm}$，单是 s 波就可以给出$1.6\times10^{-18}\,\mathrm{m^2}$的截面。剩下的只有它的百分之一，原子对慢电子几乎是透明的。

**为什么不能照搬一维的条件**：一维的阱有两个边，波从一头进，从另一头出。两边弹回的抵消，就要${Ka=n\pi}$，$a$是阱宽。那里的阱是整个原子，所以放到球上，$a$是直径$2R$。

三维的 s 波只有一个边。另一头是原点，$u$在那里必须是 0，波从外面进来，又从同一个边出去。它一定全部回来，问题只在相位对不对得上，条件里就有外面的$k$。

拿数看：照搬过来，$KR$该是$\frac\pi2$的整数倍，也就是 1.57、3.14、4.71、6.28 等。最近的 4.71 看着和 4.52 差不多，结果却相反。那时$u$在边上正好走平，s 波的截面有上限的七成。

**模型管到哪里**：方阱说清了吸引怎样让 s 波的散射消失，剩下的数却不可靠：

- d 波那一份特别敏感。阱再深$0.1\,\mathrm{eV}$，就装得下一个${l=2}$的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，所以这里正靠近一个 d 波的共振。这是方阱的脾气，换一种形状就未必。能量很低时，方阱里没有 s 波散射、刚好装得下${l=2}$，要的深度恰好一样（这里不证）。
- 阱深加$1\,\mathrm{eV}$，d 波那一份就缩到十分之一，不过那时 s 波又回来了，而且大得多。
- 实测的最小值约$0.3\times10^{-20}\,\mathrm{m^2}$，比算出的还小好几倍。
- 实测的截面在$0.3\,\mathrm{eV}$处是一个谷，能量更低时又变大。方阱给不出这个谷。真实的原子会被电子极化，远处还有一条像$-\frac1{r^4}$的吸引，方阱里没有。

1927 年，法克森（Hilding Faxén）和霍尔茨马克（Johan Holtsmark）把分波法用到了原子上，正是为了解释这件事。

## 常见误区

- 「:term[相移]{id="physics.quantum-mechanics.phase-shift"}就是粒子偏转的角度。」相移是波的相位，每个$l$有一个，和方向无关。粒子往哪边偏得多，要把各个:term[分波]{id="physics.quantum-mechanics.partial-wave"}加起来，看$|f(\theta)|^2$。只有 s 波时，$\delta_0$不论多大，各个方向都一样多。
- 「截面比靶大，是因为靶把远处的粒子吸了过来。」硬球外面一点力也没有，慢粒子的截面照样是$4\pi a^2$。
