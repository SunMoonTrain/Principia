---
id: physics.quantum-mechanics.free-particle
title: |
  自由粒子
goal: |
  会用平面波的叠加构造自由粒子的波包，并说明高斯波包为什么随时间展宽。
prerequisites: [physics.quantum-mechanics.stationary-states, physics.quantum-mechanics.uncertainty-wave-packets]
minutes: 84
summary: |
  自由粒子$|\tilde\psi|^2$不变；高斯波包开头越窄、粒子越轻，散得越快。
status: reviewed
---

## 这一节要回答的问题

太空里有一个电子，不受任何力。开始时，它的位置只散开约$1\,\mathrm{nm}$。只过一纳秒，找到它的范围就有几十微米宽。没有什么推它，它为什么会散开？

换成一粒 1 毫克的沙子，中心的位置同样只散开$1\,\mathrm{nm}$。过了一百年，这个范围只宽出百分之一点几。差别从哪里来？

## 讲解

### 能量确定的状态

::anchor{id="def-free-particle"}
处处不受力的粒子，叫作:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}（free particle）。这时势能处处一样，取作 0。

太空里的这个电子就可以当作自由粒子。关在盒子里的不是，它碰到墙时受力。先找自由粒子的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）。

::anchor{id="thm-free-stationary"}
定理：设粒子能到整条直线，处处${V=0}$。那么定态的能量取遍一切${E\ge0}$，没有别的。${E>0}$时，令${k=\frac{\sqrt{2mE}}\hbar}$，定态正好是${\psi=Ae^{ikx}+Be^{-ikx}}$，$A$、$B$是不全为 0 的复常数。${E=0}$时，$\psi$是不为 0 的常数，而所有这些定态都不能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）。

:::proof
**证明**：:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）是${\psi''=-\frac{2mE}{\hbar^2}\psi}$。$E$是实数，$\psi$的实部、虚部各自满足它，都可以用[常系数方程的解法](lesson:math.ode.constant-coefficients#thm-constant-coefficients)。分三种情形。

${E<0}$时，令${\kappa=\frac{\sqrt{-2mE}}\hbar}$，解是${Ae^{\kappa x}+Be^{-\kappa x}}$。$A$不为 0，它在右边远处无限变大。$B$不为 0，它在左边远处无限变大。所以它无界，也不能归一化，照[定义](lesson:physics.quantum-mechanics.stationary-states#def-stationary-state)不是定态。

${E=0}$时，解是${A+Bx}$。要它有界，只能${B=0}$。

${E>0}$时，解就是定理里的式子。它的模不超过${|A|+|B|}$，有界，是定态。

再看能不能归一化。不为 0 的常数不能。${E>0}$时，$|\psi|^2$每隔$\frac\pi k$重复一次。每一段上的积分都是${(|A|^2+|B|^2)\frac\pi k}$，大于 0，这样的段有无穷多，总积分发散。
:::

读法：能量取定为正数以后，只有两列平面波（plane wave），一列向右，一列向左。定态就是它们的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。这里没有分立的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level），每个正的能量都行。

边界情况：「整条直线」不能省。两头有墙时，中间也是${V=0}$，却有能归一化的定态，能量也是分立的，见[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)。

所以自由粒子没有这样的状态：能量完全确定，又能归一化。真实的自由粒子，能量总要散开一点。

### 平面波怎样用

一个真实的粒子都描述不了，平面波还有什么用？

::anchor{id="def-plane-wave-idealization"}
约定（平面波当作理想化）：平面波$e^{ikx}$不能:term[归一化]{id="physics.quantum-mechanics.normalization"}，不单独描述一个真实的粒子。它有两种用法，一是把许多列:term[叠加]{id="physics.quantum-mechanics.superposition"}成能归一化的:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet）。二是代替一个波数（wave number）散布够小的波包，用来算和波包总长度无关的量，例如两个:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）的比值，这时$k$取波包的平均波数。「够小」是和要算的那个量比：在波包明显用到的那一段波数里，这个量几乎不变。

为什么可以代替：方程是线性的，叠加里的每一列各自变化，和别的列无关。概率却要先叠加、再取模的平方，列与列之间会干涉（interference）。好在对整条直线积分以后，干涉的部分抵消，总概率[只看各列有多强](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-wavenumber-distribution)。

设波包射来，过去的和弹回的已经分开。过去了几成，就是各列算出的比值按强弱取的加权平均。这一段波数给出的值都差不多，平均也就和中间那一列的值差不多，用它算一次就够了。随波数变化越陡的量，要求散布越小。

再看波包本身的样子。取一个很宽的:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}（Gaussian wave packet），它的模正比于${e^{-(x-x_0)^2/(4\sigma^2)}}$。离中心$0.2\sigma$以内，模的变化不到百分之一。只看这一段，它和一列平面波几乎没有差别。

设波长是$0.1\,\mathrm{nm}$，${\sigma=1\,\mu\mathrm m}$。这一段长$0.4\,\mu\mathrm m$，已经有四千个波长。波数的标准差（standard deviation）是$\frac1{2\sigma}$，不到中心波数的十万分之一。所以要叠出一列很长但有限的波，只要用$k_0$附近极窄的一段波数。

波数的散布小，波包一定长，这是:term[不确定关系]{id="physics.quantum-mechanics.uncertainty-principle"}（uncertainty principle）。反过来不行：波包很长，波数也可能散得很开。

设开头的那个电子，开始时是平均不动的高斯波包。一纳秒后它散开到约$58\,\mu\mathrm m$，够长了，波数的标准差却仍是开始时的$0.5\,\mathrm{nm^{-1}}$（下面会证）。向左走的成分和向右走的一样多，没有哪一列平面波代替得了它。

边界情况：问题牵涉到波包的两头时，平面波答不了。例如问粒子什么时候到：平面波处处一样，无所谓到没到。

平面波不是唯一要这样小心的地方。往后凡是给得出条件的，都写明条件，例如设:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved）。给不出的，只说一句：这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。这句话管的是下面几件事：

- 平面波不能归一化，却拿来叠加，拿来算流的比值。
- 无穷求和、积分和求导，没有逐一验证条件，就交换了次序。
- 开始时的波函数有跳跃、有尖角，或者在远处降得不够快，仍用同一个公式算它以后的样子。
- 把波函数按无穷多个:term[定态]{id="physics.quantum-mechanics.stationary-state"}展开，没有证明一定展得开。

以后还有两处要用这句话，用到时再说明。

### 一般的解

一列平面波怎样随时间变，已经知道了：乘上$e^{-iEt/\hbar}$，${E=\frac{\hbar^2k^2}{2m}}$。把开始时的:term[波函数]{id="physics.quantum-mechanics.wave-function"}拆成平面波，让每一列各自乘上时间因子，再加起来。

::anchor{id="thm-free-solution"}
定理（:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}的解）：设处处${V=0}$，开始时的波函数$\Psi(x,0)$是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}，$\tilde\psi(k)$是它的[波数成分](lesson:physics.quantum-mechanics.uncertainty-wave-packets#def-wavenumber-components)。又设$\tilde\psi$的二阶导数连续，并且有正数$K$、$C$，使${|k|\ge K}$时$|\tilde\psi|$、$|\tilde\psi'|$、$|\tilde\psi''|$都不超过$\frac C{|k|^5}$。那么${\Psi(x,t)=\frac1{\sqrt{2\pi}}\int\tilde\psi(k)\,e^{i(kx-\hbar k^2t/2m)}\,\dd k}$满足:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation），${t=0}$时就是$\Psi(x,0)$。在任意一段有限的时间里，满足[总概率不变的条件](lesson:physics.quantum-mechanics.schrodinger-equation#thm-total-probability)、开始时又等于$\Psi(x,0)$的解，只有它一个。

不写上下限的积分，都是从$-\infty$到$+\infty$。

读法：和[有限个定态的叠加](lesson:physics.quantum-mechanics.stationary-states#thm-general-solution)是一回事。求和换成了积分，$c_n$换成了$\tilde\psi(k)$。

:::proof
**证明思路**：${t=0}$时，右边就是把$\Psi(x,0)$拼回来的式子。

先看它满足方程。对$t$求一次导数，或者对$x$求一次、两次，被积函数都只多出一个因子。因子是$k$或$k^2$的常数倍，所以被积函数的模不超过${(1+k^2)|\tilde\psi|}$的常数倍，这个界和位置、时间都无关。在远处它又不超过$\frac C{|k|^3}$的常数倍，积分收敛。

所以可以[在积分号下求导](lesson:math.analysis.parameter-integrals#thm-leibniz-improper)，实部、虚部，${k\ge0}$、${k\le0}$，分开来用。每一列都满足方程，积分起来也满足。

同一个界管着$\Psi$和求出的这几个偏导数。只在有限的一段$k$上积分时，结果随$x$、$t$连续地变。这一段取得够长，剩下的尾巴就很小，而且不论$x$、$t$是多少，都不超过同一个小数。

所以它们都是$(x,t)$的连续函数。总概率不变的条件里也要这一条。

再看远处。对$k$分部积分（integration by parts）两次，每次换出一个$\frac1x$。时间因子对$k$求导，每次带出一个$\frac{\hbar kt}m$，所以两次最多多出$k^2$。算$\pdv\Psi x$时，前面还有一个$k$，合起来是三次方，条件里的五次方管得住。

结果是：在一段有限的时间里，$|\Psi|$和$\bigl|\pdv\Psi x\bigr|$在远处都不超过$\frac{C'}{x^2}$。常数$C'$不随时间变。总概率不变的条件满足，而这样的解[最多只有一个](lesson:physics.quantum-mechanics.schrodinger-equation#thm-initial-state)。
:::

边界情况：$\tilde\psi$要在远处降得快，$\Psi(x,0)$就得够光滑，因为[求导就是乘上$ik$](lesson:math.pde.fourier-transform#thm-fourier-derivative)。有尖角时，$\tilde\psi$大约只按$\frac1{k^2}$变小。有跳跃时，只按$\frac1{|k|}$。这时求导搬不到积分号里面。

光滑还不够，$\Psi(x,0)$在远处还得降得比$\frac1{x^2}$快。条件里$\tilde\psi$的二阶导数连续，${t=0}$时也就可以分部积分两次，换出一个$\frac1{x^2}$。剩下的积分在$|x|$越来越大时还会趋于 0，这里不证。

例如$\Psi(x,0)$正比于$\frac1{1+x^2}$，它处处光滑，也是够好的。可是$\tilde\psi$正比于$e^{-|k|}$，在 0 处有尖角，这条定理管不到它。

碰到这些情形，我们仍用这个式子当作以后的波函数。这里照物理的办法用，严格的说法要泛函分析，这里不讲。

### 动量的分布不变

::anchor{id="thm-free-momentum"}
定理：在:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}的解那条定理的条件下，每一时刻的$\Psi$都是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}，它的波数成分是${\tilde\psi(k)\,e^{-i\hbar k^2t/2m}}$。所以$|\tilde\psi|^2$不随时间变，$\expval p$、$\sigma_p$和平均动能$\expval K$也都不变，$\expval x$以速度$\frac{\expval p}m$匀速前进。

:::proof
**证明思路**：上一个证明已经给出$\frac{C'}{x^2}$的界，$\Psi$和$\pdv\Psi x$又连续，总概率是 1。所以每一时刻的:term[波函数]{id="physics.quantum-mechanics.wave-function"}都是够好的。对$k$的函数${\tilde\psi\,e^{-i\hbar k^2t/2m}}$用一次[反演公式](lesson:math.pde.fourier-inversion#thm-inversion)（Fourier inversion formula），就知道它正是此刻$\Psi$的成分。

时间因子的模是 1，$|\tilde\psi|^2$不变。$\expval p$和$\expval{p^2}$[只由它定](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-wavenumber-distribution)，也就不变。那个界不随时间变，[平均位置的速度](lesson:physics.quantum-mechanics.momentum-operator#thm-mean-velocity)那条定理也能用，得${\dv{\expval x}t=\frac{\expval p}m}$。
:::

读法：没有力，动量就不变，而且不变的是整个分布。各个成分各走各的，没有哪一个变强或变弱，变的只是它们的:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase）。

单独一列平面波的波峰，以相速度（phase velocity）${\frac\omega k=\frac{\hbar k}{2m}}$前进，只有$\frac pm$的一半，见[物质波](lesson:physics.quantum-mechanics.matter-waves)第 7 题。:term[波包]{id="physics.quantum-mechanics.wave-packet"}整体以[群速度](lesson:physics.oscillations-waves.group-velocity#def-group-velocity)（group velocity）${\dv\omega k=\frac{\hbar k}m}$前进，正是$\frac pm$，和定理一致。

### 高斯波包怎样展宽

::anchor{id="thm-gaussian-spreading"}
定理（:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}的展宽）：设处处${V=0}$，开始时的$\Psi$是[高斯波包](lesson:physics.quantum-mechanics.uncertainty-wave-packets#def-gaussian-packet)，中心在$x_0$，中心的波数是$k_0$，标准差是$\sigma_0$。那么每一时刻的$|\Psi|^2$都是正态分布（normal distribution）的密度，平均是${x_0+\frac{\hbar k_0}mt}$，标准差是${\sigma(t)=\sigma_0\sqrt{1+\bigl(\frac{\hbar t}{2m\sigma_0^2}\bigr)^2}}$。

:::proof
**证明思路**：先设${x_0=0}$。$\tilde\psi$正比于${e^{-\sigma_0^2(k-k_0)^2}}$，在远处比$|k|$的任何负幂都降得快，前面的条件满足。

记${\tau=\frac{\hbar t}{2m\sigma_0^2}}$，${v_0=\frac{\hbar k_0}m}$，${\omega_0=\frac{\hbar k_0^2}{2m}}$。再令${q=k-k_0}$，代进一般的解，提出$e^{i(k_0x-\omega_0t)}$，剩下的指数是

$$
-\sigma_0^2(1+i\tau)\,q^2+iq(x-v_0t) .
$$

对$q$的积分，在[波包与群速度](lesson:physics.oscillations-waves.group-velocity)第 5 题（2）算过。那里的指数写成${-pq^2-iqs}$，这里${p=\sigma_0^2(1+i\tau)}$，${s=-(x-v_0t)}$。那一节的相位和这里差一个共轭，所以那里$p$的虚部是负的，这里是正的，算法不变。

那里证了：积分等于${J(0)\,e^{-s^2/(4p)}}$，${J(0)^2p=\pi}$。代进去，得

$$
\Psi(x,t)=\frac1{(2\pi\sigma_0^2)^{1/4}\sqrt{1+i\tau}}\,
\exp\Bigl[-\frac{(x-v_0t)^2}{4\sigma_0^2(1+i\tau)}\Bigr]\,e^{i(k_0x-\omega_0t)} .
$$

$\sqrt{1+i\tau}$有两个值，取实部为正的那一个。${t=0}$时$J(0)$是正数，取的是 1。以后$J(0)$连续地变，又不会是 0，所以不会跳到另一个值上。

$\frac1{1+i\tau}$的实部是$\frac1{1+\tau^2}$。所以$|\Psi|^2$正比于${e^{-(x-v_0t)^2/(2\sigma^2)}}$，${\sigma^2=\sigma_0^2(1+\tau^2)}$。$x_0$不是 0 时，把$v_0t$换成${x_0+v_0t}$就行。
:::

那道题量的是模降到$\frac1e$的半宽$w$，开始时${w=2\sigma_0}$。它的$\omega''$在这里是$\frac\hbar m$。[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)第 2 题解答里的$d$又是一种量法，${d=\sqrt2\,\sigma_0}$。换算以后，三处说的是同一个展宽。

三维里，开始时是三个方向上的高斯波包相乘，三个方向就各自照这个式子展宽。

::anchor{id="def-spreading-time"}
质量为$m$的:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}，开始时是标准差为$\sigma_0$的高斯波包。${t_{\mathrm s}=\frac{2m\sigma_0^2}\hbar}$叫作它的展宽时间（spreading time）。

读法：${\sigma(t)=\sigma_0\sqrt{1+(t/t_{\mathrm s})^2}}$。过了$t_{\mathrm s}$，标准差是开始时的$\sqrt2$倍。

为什么定义它：要不要管展宽，拿$t$和它一比就知道。$t$远小于$t_{\mathrm s}$时，:term[波包]{id="physics.quantum-mechanics.wave-packet"}的宽度几乎不变。远大于时，${\sigma(t)\approx\frac{\hbar t}{2m\sigma_0}}$，和$t$成正比。${t=10t_{\mathrm s}}$时，这个近似只差千分之五。

边界情况：$t_{\mathrm s}$和$m$、$\sigma_0^2$成正比。同样取${\sigma_0=1\,\mathrm{nm}}$，电子的展宽时间只有$1.7\times10^{-14}\,\mathrm s$，一纳秒是它的五万多倍。1 毫克的沙子，质量约是电子的$10^{24}$倍，$t_{\mathrm s}$约 600 年。一百年只是它的六分之一，所以只宽出 1.4%。

### 为什么散开

开始时动量的标准差是${\sigma_p=\frac\hbar{2\sigma_0}}$，它一直不变。用它改写展宽的式子：

$$
\sigma(t)^2=\sigma_0^2+\Bigl(\frac{\sigma_p}mt\Bigr)^2 .
$$

$\frac{\sigma_p}m$是速度的标准差。快的成分跑到前面，慢的落在后面，:term[波包]{id="physics.quantum-mechanics.wave-packet"}就拉开了。开始时挤得越窄，$\sigma_p$越大，散得越快。质量越大，同样的$\sigma_p$对应的速度散布越小，散得越慢。

一大群互不相干的小球，也是这样散开的。设开始时位置散开$\sigma_0$，速度散开$\frac{\sigma_p}m$，两者没有关联。小球各自匀速飞，算出的标准差就是上面的式子。

差别在开头。小球可以全都静止，永远不散。波包却不行：:term[不确定关系]{id="physics.quantum-mechanics.uncertainty-principle"}规定，$\sigma_0$是有限的数时，$\sigma_p$就不会是 0。

所以不需要有什么来推它。散开要用的动能，开始时就在里面，是[挤在一处的代价](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-confinement-energy)。$\expval K$从头到尾不变，没有力做功。

边界情况：不是每个波包都从一开始就变宽，也有先变窄、再变宽的（第 6 题）。

### 一下子就铺到远处

:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}本来就有很长的尾巴。换一个开始时在一段以外全是 0 的:term[波函数]{id="physics.quantum-mechanics.wave-function"}，过一会儿，它还会在一段以外全是 0 吗？

::anchor{id="thm-unbounded-wavenumbers"}
定理：设$\psi$是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}波函数，在某一段以外处处是 0。那么不管$K$多大，$\tilde\psi$都不会在${|k|>K}$处全是 0。

:::proof
**证明思路**：假设${|k|>K}$处$\tilde\psi$全是 0。那么$\psi$只要在$[-K,K]$上积分就能拼回来。$\psi$连续，在一段以外又是 0，所以$\tilde\psi$是$k$的[连续函数](lesson:math.analysis.parameter-integrals#thm-parameter-continuous)。

被积函数连续，积分又只在有限的一段上，[求导总可以移进积分号](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)，每求一次只多出一个$ik$。所以$\psi$的$n$阶导数处处不超过$MK^n$，前面的常数和次数无关。

在那一段以外取一点$x_1$。$\psi$在$x_1$附近全是 0，各阶导数在$x_1$也都是 0。对实部、虚部分别用[泰勒公式的误差估计](lesson:math.calculus.taylor-remainder#thm-remainder-bound)，在任何$x$处

$$
|\psi(x)|\le\frac{2MK^n|x-x_1|^n}{n!} .
$$

$n$趋于无穷时，右边趋于 0。左边和$n$无关，所以$\psi$处处是 0，和:term[归一化]{id="physics.quantum-mechanics.normalization"}矛盾。
:::

读法：位置限制在一段里，波数就没有上限，速度$\frac{\hbar k}m$也就没有上限。开始的一瞬间以后，不管多远，都有足够快的成分赶得到。说得更准：${t>0}$时，随便多远的一段里，找到这个粒子的概率都不是 0。这是定理，这里不证。

那不就比光还快了？这个方程本来就不管光速。它从${E=\frac{p^2}{2m}}$来，前提是速率远小于光速。里面没有哪个数说速度最多能有多大。

这不是矛盾，只是用到了方程不该管的地方。波函数够光滑时，波数极大的成分弱得可以不计。${\sigma_0=1\,\mathrm{nm}}$的电子，速度的标准差约$5.8\times10^4\,\mathrm{m/s}$，只有光速的五千分之一。要认真对待接近光速的成分，得换成合相对论的理论。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-11, 30], y: [-0.75, 0.75] }
functions:
  - expr: "(2*pi)^(-0.25)*(1 + s^2)^(-0.25)*exp(-(x - 2*q*s)^2/(4*(1 + s^2)))*cos(q*x - q^2*s + s*(x - 2*q*s)^2/(4*(1 + s^2)) - atan(s)/2)"
    label: |
      $\Re\Psi$
  - expr: "(2*pi)^(-0.25)*(1 + s^2)^(-0.25)*exp(-(x - 2*q*s)^2/(4*(1 + s^2)))"
    label: |
      $|\Psi|$
sliders:
  - name: s
    min: 0
    max: 3
    step: 0.05
    default: 2
    label: |
      时间$t$（以$t_{\mathrm s}$为单位）
  - name: q
    min: 0
    max: 3
    step: 1
    default: 3
    label: |
      中心的波数$k_0$
:::

这是${x_0=0}$的:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}。横轴是位置（图上写作 x），以$\sigma_0$为单位，$k_0$以$\frac1{\sigma_0}$为单位。纵轴（图上写作 y）是两个函数的值。

${k_0=3}$时拖动时间，外面的钟一边前进，一边变宽、变矮。${t=0}$时，里面的波处处一样密。后来，前面的波纹密，后面的疏：波数大的成分跑到了前面，波数小的落在后面。

把$k_0$拖到 0，再把时间拖到最右端。钟停在原处，向两边一样地展宽。中间一大段几乎没有波纹，往外才看得见波纹，每一边是一个谷和一个很小的峰。离中心越远，波纹越密，因为往左、往右跑得快的成分各在一头。

## 例题

### 例 1　电子和碳 60

1999 年，维也纳的一组人让碳 60 分子$\mathrm{C_{60}}$穿过缝距$100\,\mathrm{nm}$的:term[光栅]{id="physics.optics.diffraction-grating"}（diffraction grating），看到了衍射（diffraction）。分子的质量约$720\,\mathrm u$，${1\,\mathrm u=1.66\times10^{-27}\,\mathrm{kg}}$。

设开始时都是${\sigma_0=1\,\mathrm{nm}}$的:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}。求电子和$\mathrm{C_{60}}$的展宽时间，以及过$1\,\mathrm{ns}$以后的标准差。$\mathrm{C_{60}}$从第一道狭缝飞到光栅，约要$5\,\mathrm{ms}$，到时又是多宽？

**为什么想到这么做**：先算$t_{\mathrm s}$，和经过的时间比一比，就知道该用哪一种近似。

**推导**：电子的

$$
t_{\mathrm s}=\frac{2m_{\mathrm e}\sigma_0^2}\hbar=\frac{2\times9.11\times10^{-31}\times10^{-18}}{1.055\times10^{-34}}\,\mathrm s\approx1.73\times10^{-14}\,\mathrm s .
$$

$1\,\mathrm{ns}$远大于它，所以${\sigma\approx\sigma_0\frac t{t_{\mathrm s}}\approx5.8\times10^4\,\mathrm{nm}=58\,\mu\mathrm m}$。

$\mathrm{C_{60}}$的质量约$1.20\times10^{-24}\,\mathrm{kg}$，${t_{\mathrm s}\approx2.3\times10^{-8}\,\mathrm s}$。$1\,\mathrm{ns}$只有它的二十几分之一，标准差只多出千分之一，几乎没变。$5\,\mathrm{ms}$却是它的二十二万倍，这时${\sigma\approx0.22\,\mathrm{mm}}$。

分子和电子照同一个式子展宽，只是慢得多。给它几毫秒，它也散得开。

实验里要看的是横向，也就是垂直于飞行的方向。$1\,\mathrm{nm}$是设的，换成$10\,\mathrm{nm}$，到光栅时也有$22\,\mu\mathrm m$。所以从狭缝一处出来的波，到光栅时早已横着盖过许多条缝，才谈得上衍射。

光有这一条还不够。狭缝的不同地方出来的波，各自的条纹错开一点，狭缝太宽，条纹就互相抹平。实验里的狭缝只有约$10\,\mu\mathrm m$宽。

### 例 2　放开的铯原子

用激光把铯原子关在很小的光阱（optical trap）里，再突然关掉激光。设水平方向上，每个原子都是${\sigma_0=1.0\,\mu\mathrm m}$的:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}，平均不动。铯原子的质量是$132.9\,\mathrm u$。

$100\,\mathrm{ms}$以后，水平方向上多宽？要是开始时${\sigma_0=5.0\,\mu\mathrm m}$呢？

**为什么想到这么做**：重力只管竖直方向，水平方向上是:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}。先看速度散开多少，再看这些时间里拉开多远。

**推导**：${m\approx2.21\times10^{-25}\,\mathrm{kg}}$。${\sigma_0=1.0\,\mu\mathrm m}$时，速度的标准差是

$$
\frac{\sigma_p}m=\frac\hbar{2m\sigma_0}\approx2.39\times10^{-4}\,\mathrm{m/s}=0.239\,\mathrm{mm/s} .
$$

$100\,\mathrm{ms}$里拉开$23.9\,\mu\mathrm m$，远大于开始时的宽度，所以${\sigma\approx23.9\,\mu\mathrm m}$。

${\sigma_0=5.0\,\mu\mathrm m}$时，速度的标准差是上面的五分之一，拉开$4.78\,\mu\mathrm m$。它和$\sigma_0$差不多大，两项都要算：

$$
\sigma=\sqrt{5.0^2+4.78^2}\,\mu\mathrm m\approx6.9\,\mu\mathrm m .
$$

开始时宽的那一团，后来反而窄得多。想让原子散得慢，就先让它在宽一些的阱里待稳，再放开。

这里没有算原子的:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion），也没有算原子之间的碰撞。真实的原子团要冷到极低的温度，才会接近这样的结果。

## 常见误区

- 「自由的电子总有一个确定的动量，它其实处在某一列平面波里，只是我们不知道是哪一列。」要是这样，它的$|\psi|^2$就该处处一样大，不会只在一小段里。许多列平面波同时都在，:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}又对得上，才拼得出:term[波包]{id="physics.quantum-mechanics.wave-packet"}。
- 「波包散开以后，电子就变大了。」变宽的是找到它的范围。每次测到的，仍是一整个电子。
