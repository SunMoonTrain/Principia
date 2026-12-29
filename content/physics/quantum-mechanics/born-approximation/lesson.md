---
id: physics.quantum-mechanics.born-approximation
title: |
  玻恩近似
goal: |
  会用玻恩近似求散射振幅，并算出屏蔽库仑势的截面和卢瑟福公式。
prerequisites: [physics.quantum-mechanics.cross-sections, math.pde.greens-functions]
minutes: 120
summary: |
  散射波在靶里很弱时，散射振幅约正比于势能的傅里叶变换。
status: reviewed
---

## 这一节要回答的问题

电子显微镜里，电子穿过一片薄薄的碳膜，碰到碳原子就会偏开。原子不是硬球。对电子来说，它是一小团势能，中间深，往外慢慢淡下去。

三维的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）很难解。能不能不去解它，直接由这团势能的样子，读出电子往各个方向偏多少？

倒过来，原子核太小，没有哪种光学显微镜看得见。能不能由偏开的电子，读出原子核有多大？

## 讲解

### 把势能当成波的源

1926 年，玻恩（Max Born）研究碰撞，碰到的正是这个问题。他把势能当成一个小的扰动，绕开了整个方程。用:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）给出概率，也是在这项工作里提出的。

设粒子的质量是$\mu$，能量是${E>0}$，${k=\frac{\sqrt{2\mu E}}\hbar}$。把:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）里含势能的一项挪到右边：

$$
-(\lap+k^2)\,\psi=-\frac{2\mu}{\hbar^2}\,V\psi .
$$

没有势能时，右边是 0，平面波（plane wave）就是解。有了势能，右边像一个源（source）：哪里有势能、又有波，哪里就往外发出新的波。

源怎样变成波，[格林函数](lesson:math.pde.greens-functions)那一节的第 8 题算过。原点处的点源（point source），引起的响应（response）记作$G$，它满足${-(\lap+k^2)G=\delta^3(\vb r)}$。任意的源都可以看成许多点源合在一起，所以把点源的响应乘上源，再积分，就是一个解。

那道题留了一件事没有定。${\frac{e^{ikr}}{4\pi r}}$和${\frac{e^{-ikr}}{4\pi r}}$都合格，方程自己挑不出来。

现在可以挑了。能量确定的状态，时间因子是$e^{-iEt/\hbar}$。乘上去，$e^{ikr}$的相位是${kr-\frac{Et}\hbar}$，波峰往外走。另一个的波峰往里收。

势能发出的波应当离开靶（target），所以取

$$
G(\vb r)=\frac{e^{ikr}}{4\pi r} .
$$

这和[散射振幅](lesson:physics.quantum-mechanics.cross-sections#def-scattering-amplitude)的定义里远处的$\frac{e^{ikr}}r$，是同一个选择。时间因子写成$e^{i\omega t}$的书，要取另一个。

### 两边都有$\psi$的式子

设入射波（incident wave）是$e^{i\vb k_0\cdot\vb r}$，波矢（wave vector）$\vb k_0$的长度是$k$。上一段的办法给出的，是源发出的那一份。再加上入射波，就得到整个$\psi$。

这一节里，$\vb r'$是积分时跑遍靶的位置，撇不是求导。

::anchor{id="thm-integral-equation"}
定理（散射的积分方程，integral equation）：设势能$V(\vb r)$取实数值，不随时间变，有连续的一阶偏导数，在一个有界的范围以外为 0，${|\vb k_0|=k=\frac{\sqrt{2\mu E}}\hbar>0}$，$\psi$处处连续。那么下面两句话等价。（1）$\psi$的二阶偏导数连续，满足:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}；并且在远处${\psi=e^{i\vb k_0\cdot\vb r}+f\frac{e^{ikr}}r+\cdots}$，$f$是方向的连续函数，省去的部分对各个方向一致地比$\frac1r$降得快。（2）${\psi(\vb r)=e^{i\vb k_0\cdot\vb r}-\frac\mu{2\pi\hbar^2}\iiint\frac{e^{ik|\vb r-\vb r'|}}{|\vb r-\vb r'|}\,V(\vb r')\,\psi(\vb r')\,\dd^3r'}$，对整个空间积分。

:::proof
**证明思路**：先由（2）推（1）。平面波让方程的左边等于 0。后一项是响应$G$乘上源${-\frac{2\mu}{\hbar^2}V\psi}$，前面的系数是${\frac1{4\pi}\cdot\frac{2\mu}{\hbar^2}=\frac\mu{2\pi\hbar^2}}$。

格林函数那一节的第 8 题说，这样加起来就满足方程，不过要求源有连续的一阶偏导数。源$V\psi$先只知道连续，积分出来却已有连续的一阶偏导数。导数可以移进积分号，响应的导数在点源附近像$\frac1{r^2}$，积分照样收敛（不细证）。

所以$\psi$有，$V\psi$也有。再用第 8 题：方程满足，$\psi$的二阶偏导数连续。远处的样子，下一段来算。

再由（1）推（2）。用（1）里的$\psi$减去（2）的右边，差记作$w$，要证明它是 0。两者的平面波消掉，方程的右边也消掉。所以处处有${\lap w+k^2w=0}$，远处${w=g\frac{e^{ikr}}r+\cdots}$，$g$是方向的连续函数。

任取一点$P$，以它为球心作半径是$R$的球面。$w$在球面上的平均值记作$M(R)$，穿出球面的$\nabla w$的通量就是$4\pi R^2M'(R)$。由散度定理（divergence theorem），它等于球里${\lap w=-k^2w}$的积分。两边对$R$求导：

$$
\bigl(R^2M'\bigr)'=-k^2R^2M,\qquad\text{也就是}\qquad (RM)''=-k^2\,(RM) .
$$

${R=0}$时，$RM$是 0，它的导数是$w(P)$。所以${RM=w(P)\,\frac{\sin kR}k}$。

另一头，$R$很大时，球面上的点到原点的距离，和$R$差一个由方向定的数，再差的趋于 0。从原点看和从$P$看，方向也越来越接近，$g$连续，值也跟着接近。$w$里省去的部分，对各个方向一致地比$\frac1r$降得快，乘上$R$再平均，仍趋于 0。所以${RM=c\,e^{ikR}+\cdots}$，$c$是常数，省去的部分趋于 0。

两个式子要相等。取${kR=n\pi}$，正弦是 0，所以${c=0}$。于是$R$变大时，${w(P)\sin kR}$总趋于 0，这就要${w(P)=0}$。
:::

读法：处处都是波，等于射来的波，加上靶的各处发出的球面波。每一处发多强，看那里的$V\psi$。

它和「方程加上远处的条件」说的是同一件事，没有多说，也没有少说。方程本身有许多解：能量不变，粒子换一个方向射来，就是另一个解。几个这样的解加起来，也还是解。

积分方程把射来的波写死了，其余的波又都往外走，这些解就进不来。证明里的$w$正是这样：处处没有源、又只往外走的波，只能是 0。所以射来的波给定以后，靶里的$V\psi$就定下整个$\psi$。

靶里的$\psi$自己也不会有两种。这是[散射振幅](lesson:physics.quantum-mechanics.cross-sections#def-scattering-amplitude)的定义用到的定理，这里不证。

边界情况有两个：

- 这个式子不是答案。右边的积分里也有$\psi$，要知道答案才算得出答案。它的用处是适合做近似。
- 势能可以在原点像$\frac1r$那样变大，可以像均匀的球那样在边上跳一下，也可以没有一刀切断、只是在远处降得很快。原点和边上，不要求二阶偏导数连续。积分照样收敛，下面的结论也照用，这里不证。

### 走到远处看

探测器离靶很远。这时积分里的$|\vb r-\vb r'|$可以化简。

$\uv r$是指向探测器的单位矢量。从$\vb r'$处走到探测器，比从原点走，近了约${\uv r\cdot\vb r'}$。所以

$$
|\vb r-\vb r'|\approx r-\uv r\cdot\vb r' .
$$

散射到这个方向的粒子，波矢是${\vb k=k\,\uv r}$。于是${e^{ik|\vb r-\vb r'|}\approx e^{ikr}\,e^{-i\vb k\cdot\vb r'}}$，分母里直接写$r$。

::anchor{id="thm-amplitude-integral"}
定理：设$V$、$\psi$满足[散射的积分方程](lesson:physics.quantum-mechanics.born-approximation#thm-integral-equation)那条定理的条件和（2）。那么方向$\uv r$上的:term[散射振幅]{id="physics.quantum-mechanics.scattering-amplitude"}（scattering amplitude）是${f=-\frac\mu{2\pi\hbar^2}\iiint e^{-i\vb k\cdot\vb r'}\,V(\vb r')\,\psi(\vb r')\,\dd^3r'}$，其中${\vb k=k\,\uv r}$。

读法：$f$只要靶里面的$\psi$，靶外面的用不着。这个式子还是准确的，没有丢东西。

略去的有多大？设势能只在离原点$R$以内不为 0。相位里丢掉的，不超过约$\frac{kR^2}{2r}$。分母里丢掉的，相对不超过约$\frac Rr$，证明见第 5 题。

两样都随$r$变大趋于 0，所以$f$没有误差。省去的部分对$r$求导以后，也比$\frac1r$降得快，这里不另证。

真实的探测器在有限远，要${r\gg\frac{kR^2}2}$和${r\gg R}$。

拿$50\,\mathrm{keV}$的电子打一个原子来说，$k$约是$1.1\times10^3\,\mathrm{nm^{-1}}$。半径取$0.1\,\mathrm{nm}$，$\frac{kR^2}2$只有约$6\,\mathrm{nm}$。探测器放在几厘米以外，早就够远了。

### 把靶里的波换成入射波

$\psi$还是不知道。可是，如果势能很弱，靶里的波就和没有靶时差不多。

::anchor{id="def-born-approximation"}
设势能$V$满足:term[散射振幅]{id="physics.quantum-mechanics.scattering-amplitude"}的[定义](lesson:physics.quantum-mechanics.cross-sections#def-scattering-amplitude)里的条件：取实数值，不随时间变，在远处比$\frac1{r^2}$降得快。再设$|V|$在整个空间的积分收敛。把准确式子里的$\psi$换成入射波$e^{i\vb k_0\cdot\vb r'}$，得到${f\approx-\frac\mu{2\pi\hbar^2}\iiint e^{-i\vb q\cdot\vb r'}\,V(\vb r')\,\dd^3r'}$，${\vb q=\vb k-\vb k_0}$。这叫作:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}（Born approximation），靶里的散射波比入射波小得多时，用它才有把握。

读法：靶的每一小块各发出一个小球面波，强弱看那里的$V$。各块到探测器的路程不同，相位就差一点，$e^{-i\vb q\cdot\vb r'}$记的正是这个差。全部加起来，就是往那个方向散射的波。

为什么可以换：散射波自己也会被势能再散射。它要是很弱，再散射出来的就更弱，丢掉也不要紧。

边界情况：${V}$很弱，不等于$f$处处都准。某个方向上，各块发出的波正好抵消，玻恩近似给出 0。丢掉的那一点，这时就成了主要的。

::anchor{id="def-momentum-transfer"}
粒子射来的波矢是$\vb k_0$，散射以后的波矢是$\vb k$。${\vb q=\vb k-\vb k_0}$，或者乘上$\hbar$的${\hbar\vb q}$，叫作:term[动量转移]{id="physics.quantum-mechanics.momentum-transfer"}（momentum transfer）。靶固定不动、散射是弹性的时候，两支波矢一样长，:term[散射角]{id="physics.quantum-mechanics.scattering-angle"}（scattering angle）是$\theta$，所以${q=2k\sin\frac\theta2}$。

读法：$\hbar\vb q$是粒子的动量改变了多少。靶得到的正好相反。为什么要它：在玻恩近似里，射来的方向和飞走的方向，合成这一个矢量才起作用。

边界情况：${\theta=0}$时${q=0}$。能量取定以后，$q$最大只能到$2k$，那是正着弹回来。同一种粒子，想要更大的$q$，就要提高能量。

这个积分是一个傅里叶变换（Fourier transform）。[傅里叶变换](lesson:math.pde.fourier-transform#def-fourier-transform)那一节只讲一元的函数，三维的就是在三个方向上各作一次。所以玻恩近似可以读成一句话：各个方向上的$f$，正比于势能的傅里叶变换在$\vb q$处的值。

[动量表象](lesson:physics.quantum-mechanics.momentum-space#def-wavevector-components)一节也用三维的变换，前面多一个系数$\frac1{(2\pi)^{3/2}}$，借用时要留心。照[那边的写法](lesson:physics.quantum-mechanics.momentum-space#def-wavevector-ket)，波矢是$\vb k$的平面波写成:term[右矢]{id="physics.quantum-mechanics.ket"}（ket）$\ket{\vb k}$，玻恩近似就是${f\approx-\frac{4\pi^2\mu}{\hbar^2}\mel{\vb k}V{\vb k_0}}$。

光也是这样。:term[夫琅禾费衍射]{id="physics.optics.fraunhofer-diffraction"}（Fraunhofer diffraction）里，远处的振幅正比于[开孔的傅里叶变换](lesson:physics.optics.fourier-optics#thm-fraunhofer-fourier)。这里不过是把平面上的孔，换成了空间里的势能。

### 势能只看距离时

原子、原子核的势能，常常只和到中心的距离有关。这时方向上的积分可以先做掉。

::anchor{id="thm-born-central"}
定理：设势能$V(r)$只和到原点的距离有关，并且满足[玻恩近似](lesson:physics.quantum-mechanics.born-approximation#def-born-approximation)的定义里的条件。那么:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}给出，${q>0}$时${f\approx-\frac{2\mu}{\hbar^2q}\int_0^\infty r\,V(r)\sin qr\,\dd r}$，${q=0}$时${f\approx-\frac{2\mu}{\hbar^2}\int_0^\infty r^2\,V(r)\,\dd r}$。

:::proof
**证明**：用球坐标（spherical coordinates），极轴取在$\vb q$的方向，$\vb r'$和它的夹角记作$\alpha$。先对方向积分，令${s=\cos\alpha}$：

$$
\int_0^\pi e^{-iqr\cos\alpha}\,2\pi\sin\alpha\,\dd\alpha=2\pi\int_{-1}^1e^{-iqrs}\,\dd s=4\pi\,\frac{\sin qr}{qr} .
$$

再乘上$r^2V(r)$，对$r$积分，配上前面的$-\frac\mu{2\pi\hbar^2}$，就是第一个式子。${q=0}$时，左边的积分直接是$4\pi$，得到第二个。
:::

读法：能量和角度，只合成一个$q$进到$f$里。

量得到的是:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}（differential cross section）。${\theta\ne0}$的方向上，[它就是$|f|^2$](lesson:physics.quantum-mechanics.cross-sections#thm-amplitude-cross-section)。正前方直接量不到，以后说「正前方的微分截面」，指${\theta\to0}$的极限。

速率远小于光速、势能又不随能量变时，用几种能量去打同一种靶，把微分截面画成$q$的函数，各条曲线应当落在一起。落不到一起，就说明近似还不够好。

### 什么时候可以用

条件是靶里的散射波比入射波小得多。这要估一下。取靶的中心来看，那里的散射波大约是最强的。

::anchor{id="thm-born-condition"}
估计（:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}的条件）：设势能的大小不超过$|V_0|$，在离中心$R$以外可以不计，粒子的速率${v=\frac{\hbar k}\mu}$远小于光速。那么$kR$不比 1 大时，要${\frac{\mu|V_0|R^2}{\hbar^2}\ll1}$；$kR$比 1 大得多时，要${\frac{|V_0|R}{\hbar v}\ll1}$。

:::proof
**证明思路**：先看慢的粒子。波长比靶长，靶的各处相位差不多，发出的波到中心时直接相加。把积分方程里的$\psi$换成 1，散射波在中心的大小约是

$$
\frac\mu{2\pi\hbar^2}\int_0^R\frac{|V_0|}{r'}\,4\pi r'^2\,\dd r'=\frac{\mu|V_0|R^2}{\hbar^2} .
$$

再看快的粒子。各处发出的波相位不同，多半互相抵消，只有顺着入射方向的还对得上。

这时换一种看法。粒子穿过靶，动能变了$V_0$，波数约变了$\frac{V_0}{\hbar v}$。走过$R$这么远，相位多出约$\frac{V_0R}{\hbar v}$。它要远小于 1，靶里的波才和原来的差不多。

一个均匀的球，两种情形都可以准确算出中心处的一次散射波，见第 5 题。
:::

读法：慢的那一条，是拿$|V_0|$和$\frac{\hbar^2}{\mu R^2}$比。后者是把粒子关在$R$里至少要的动能的量级。例如一个球形的均匀势阱，${\frac{\mu|V_0|R^2}{\hbar^2}}$要到${\frac{\pi^2}8\approx1.23}$，才装得下第一个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state），见[有限深方势阱](lesson:physics.quantum-mechanics.finite-well)的例 2。所以势阱满足这一条时，离装得下束缚态还差得远。

快的那一条，是拿势能乘上穿过靶的时间，和$\hbar$比。它是慢的那一条除以$kR$。所以同一个势能，慢的满足了，快的更满足。慢的不满足，把能量提高，快的还有可能满足。

「能量越高越好用」就是这个意思。它有两个前提：

- 势能是有限深的，范围也有限。硬球的势能无限高，能量再高也不行。
- 速率远小于光速。真的粒子，$v$最多接近$c$，${\frac{|V_0|R}{\hbar v}}$不会一直变小。

这两条是估计，说的是数量级。远小于 1 才放心，等于 0.5 就说不准。近似的$f$接近 0 的那几个方向，前面说过，另当别论。

散射波还可以再代一次。把算出的$\psi$放回积分方程的右边，得到更好的$\psi$，这样一次次做下去。

::anchor{id="def-born-series"}
在散射的积分方程里，从入射波开始，反复把得到的$\psi$代回右边，$f$就写成许多项之和，叫作玻恩级数（Born series）。第一项就是玻恩近似。$V$乘上$\lambda$倍，第$n$项乘上$\lambda^n$。

读法：第$n$项里，势能出现$n$次，好比波在靶里被折转了$n$次。为什么要它：近似不够准时，知道下一步该补什么。边界情况：势能太强时，这个级数可以不收敛，补再多项也没有用。

### 屏蔽的库仑势

现在来看电子和原子。离原子核很近时，电子只感到核的吸引，势能像$\frac1r$。离远了，核外的电子把核的电荷挡住，势能很快就没有了。

::anchor{id="def-yukawa-potential"}
设$C$是不为 0 的实数，${\kappa>0}$。${V(r)=\frac Cr\,e^{-\kappa r}}$叫作:term[汤川势]{id="physics.quantum-mechanics.yukawa-potential"}（Yukawa potential），也叫屏蔽库仑势（screened Coulomb potential）。${C>0}$是排斥，${C<0}$是吸引。

读法：在库仑势上乘一个往外衰减的因子。${r\ll\frac1\kappa}$时它就像$\frac Cr$，${r\gg\frac1\kappa}$时几乎是 0。$\frac1\kappa$叫作屏蔽长度，也就是力程（range）。

为什么要它：它只有两个参数，积分又都算得出。在原子里，$C$由核的电荷定，$\frac1\kappa$大约是:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}（electron cloud）的大小。

真的原子没有这么简单，这是一个模型。

边界情况：${\kappa\to0}$就是库仑势。它在远处只像$\frac1r$那样变小，不合:term[散射振幅]{id="physics.quantum-mechanics.scattering-amplitude"}定义里的条件，要另外处理，后面单说。

1935 年，汤川秀树（Hideki Yukawa）用同一个式子来说核力（nuclear force）。力靠一种有质量的粒子传递，质量是$m$时，${\frac1\kappa=\frac\hbar{mc}}$。核力的力程只有一两飞米，由此他预言有一种粒子，质量是电子的两百倍上下。1947 年，人们在宇宙线里找到了这样的粒子。

把它代进[中心势的式子](lesson:physics.quantum-mechanics.born-approximation#thm-born-central)。要算的积分是

$$
\int_0^\infty e^{-\kappa r}\sin qr\,\dd r=\Im\int_0^\infty e^{-(\kappa-iq)r}\,\dd r=\Im\frac1{\kappa-iq}=\frac q{q^2+\kappa^2} .
$$

::anchor{id="thm-born-yukawa"}
定理：汤川势${V(r)=\frac Cre^{-\kappa r}}$（${\kappa>0}$）的散射振幅，用:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}算是${f\approx-\frac{2\mu C}{\hbar^2}\,\frac1{q^2+\kappa^2}}$，${\theta\ne0}$时:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}是${\dv\sigma\Omega\approx\Bigl(\frac{2\mu C}{\hbar^2}\Bigr)^2\frac1{(q^2+\kappa^2)^2}}$，其中${q=2k\sin\frac\theta2}$。

读法：$q$比$\kappa$小得多时，微分截面几乎是平的。比$\kappa$大得多时，像$\frac1{q^4}$那样往下掉。

分界在${q\approx\kappa}$。$k$比$\kappa$大得多时，也就是角度约$\frac\kappa k$。靶伸得越远，图样越窄。

再看近似的条件。势能在原点附近没有底，不能直接用$|V_0|$。

拿${r=\frac1\kappa}$处的情形估，$|V_0|R$就换成$|C|$。所以快的粒子要${\frac{|C|}{\hbar v}\ll1}$。

更细的估计，是照第 5 题（3）的办法，算原点处的一次散射波，得$\frac{|C|}{\hbar v}$再乘一个数。$k$比$\kappa$大得多时，这个数约是$\ln\frac{2k}\kappa$。它随能量、随屏蔽长度都变得很慢。

### 回到卢瑟福公式

[卢瑟福公式](lesson:physics.quantum-mechanics.cross-sections#thm-rutherford)是照牛顿力学推的，管的是没有屏蔽的库仑势。量子力学怎么说？

库仑势不合定义的条件，不能直接套。先屏蔽，算完了再让$\kappa$趋于 0。文策尔（Gregor Wentzel）在 1926 年就是这样做的。

::anchor{id="thm-rutherford-limit"}
定理：设${C\ne0}$，${E>0}$，${0<\theta<\pi}$都取定。对:term[汤川势]{id="physics.quantum-mechanics.yukawa-potential"}${\frac Cre^{-\kappa r}}$用:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}算出:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}，再令${\kappa\to0}$，它趋于${\Bigl(\frac C{4E}\Bigr)^2\frac1{\sin^4(\theta/2)}}$。记${d=\frac{|C|}E}$，这就是${\frac{(d/4)^2}{\sin^4(\theta/2)}}$，和经典的:term[卢瑟福公式]{id="physics.quantum-mechanics.rutherford-formula"}（Rutherford formula）一样。

:::proof
**证明**：$\theta$不是 0，所以$q$不是 0，可以直接令${\kappa=0}$。用${\hbar^2k^2=2\mu E}$，

$$
\frac{2\mu|C|}{\hbar^2q^2}=\frac{2\mu|C|}{4\hbar^2k^2\sin^2\frac\theta2}=\frac{|C|}{4E\sin^2\frac\theta2} .
$$

平方就是要证的式子。
:::

读法：$\hbar$整个消掉了。卢瑟福拿轨道算出的图样，波也给得出来。

这里的$C$，就是推导卢瑟福公式时的$\frac{Z_1Z_2e^2}{4\pi\varepsilon_0}$，那边把它记作$\kappa$。两处的$\kappa$不是一个东西。

一样到什么程度，要说准：

- 玻恩近似本来是近似。$\kappa$趋于 0 时，上面的对数$\ln\frac{2k}\kappa$一直变大，它的条件也越来越难满足。得数却是对的。

  1928 年，库仑势的方程被准确地解了出来，$|f|^2$正是这个式子，不论$C$多大。准确的$f$只多一个随角度变的相位，这里当已知。
- 三种算法给出同一个式子，是$\frac1r$这种势能特有的。经典力学的结果里不会有$\hbar$。玻恩近似的$f$，是$\frac1{\hbar^2}$乘上一个只看$q$的函数。$\hbar q$是动量的改变，要对每一个改变都消掉$\hbar$，这个函数只能正比于$\frac1{q^2}$，那正是库仑势的。

  换成汤川势，微分截面的分母是${4E\sin^2\frac\theta2+\frac{\hbar^2\kappa^2}{2\mu}}$的平方，$\hbar$消不掉，和经典的就分开了。
- 两个粒子要分得清。两个完全一样的粒子互相散射，例如电子打电子，还要[另算](lesson:physics.quantum-field-theory.feynman-diagrams#thm-identical-scattering)，这里不讲。

盖革和马斯登的数据合于卢瑟福公式，所以并不说明$\alpha$粒子一定沿着双曲线走。公式不看粒子像不像波。运气好的是，卢瑟福不知道量子力学，也没有算错。

### 靶不是一个点

原子核有大小。电荷摊开以后，各处发出的波会互相抵消一些，图样就变了。变化里藏着核的样子。

::anchor{id="def-form-factor"}
设靶的电荷密度是$\rho(\vb r)$，总电荷${Q=\iiint\rho\,\dd^3r}$不是 0，$|\rho|$在整个空间的积分收敛。${F(\vb q)=\frac1Q\iiint\rho(\vb r)\,e^{-i\vb q\cdot\vb r}\,\dd^3r}$叫作它的:term[形状因子]{id="physics.quantum-mechanics.form-factor"}（form factor）。

读法：它是电荷分布的傅里叶变换，除以总电荷，所以${F(0)=1}$。点电荷的$F$处处是 1。

为什么这样定义：下面的定理说，摊开的影响全在这一个乘数里。它只看$\vb q$，不必另外问能量。

边界情况：整个中性的原子，${Q=0}$，不能用$Q$去除。这时把原子核和电子分开，各算各的，再相加。

::anchor{id="thm-form-factor"}
定理：设靶固定不动，内部状态也不变。它对粒子的势能，是各处电荷的屏蔽库仑势之和：${V(\vb r)=\frac1Q\iiint\rho(\vb r')\,v(|\vb r-\vb r'|)\,\dd^3r'}$，${v(r)=\frac Cre^{-\kappa r}}$，${\kappa>0}$，总电荷$Q$不是 0。那么用:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}，${f=f_{\text{点}}F(\vb q)}$，${\theta\ne0}$时${\dv\sigma\Omega=\Bigl(\dv\sigma\Omega\Bigr)_{\text{点}}|F(\vb q)|^2}$，下标「点」指全部电荷集中在原点。

:::proof
**证明**：在$V$的傅里叶变换里换元，令${\vb s=\vb r-\vb r'}$。指数拆成两个，积分也就拆开：

$$
\iiint e^{-i\vb q\cdot\vb r}\,V\,\dd^3r=\frac1Q\iiint\rho(\vb r')\,e^{-i\vb q\cdot\vb r'}\,\dd^3r'\;\iiint v(s)\,e^{-i\vb q\cdot\vb s}\,\dd^3s .
$$

前一半是$F$，后一半配上$-\frac\mu{2\pi\hbar^2}$就是$f_{\text{点}}$。
:::

读法：点电荷该散射多少，是已知的。拿实测的:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}除以它，剩下的就是$|F|^2$。${\kappa\to0}$时，$F$里没有$\kappa$，乘数不变。

再看$q$从小到大，$F$说出什么。

::anchor{id="thm-form-factor-small-q"}
定理：设$\rho$只和到原点的距离有关，在离原点$R$以外为 0，总电荷$Q$不是 0。记${\expval{r^2}=\frac1Q\iiint r^2\rho\,\dd^3r}$。那么$qR$很小时，${F=1-\frac{q^2\expval{r^2}}6+\cdots}$，省去的部分是$(qR)^4$的量级。

:::proof
**证明**：把$e^{-i\vb q\cdot\vb r}$展开到二次。一次项、三次项在相反的方向上抵消，二次项是$-\frac12(\vb q\cdot\vb r)^2$。分布是球对称的，$(\vb q\cdot\vb r)^2$对方向的平均是$\frac{q^2r^2}3$，三个方向各占一份。所以得到$-\frac{q^2\expval{r^2}}6$。
:::

::anchor{id="def-rms-radius"}
$\rho$处处不变号时，$\sqrt{\expval{r^2}}$叫作这团电荷的方均根半径（root-mean-square radius）。

读法：$q$很小时，波长很长，靶像一个点，${F\approx1}$。$q$大一些，最先看见的是大小，还看不见形状。要看清更细的地方，就得用更大的$q$。

为什么用它：边缘模糊的一团，没有一个现成的「半径」，它总算得出来。边界情况：半径$R$的均匀的球，它是${\sqrt{\frac35}R\approx0.775R}$，比$R$小，因为里面的电荷也算在内。

远处没有切断、只是降得很快的$\rho$，展开也成立，这里不证。

### 它丢掉了什么

势能只看距离时，:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}的$f$是实数。准确的$f$一般是复数，少掉的那一份相位，要靠玻恩级数的后几项补。

势能处处反号，$f$也只是反号，$|f|^2$一点不变。所以光看玻恩近似的截面，分不出吸引和排斥。

还有一笔账对不上。散射开的粒子，是从正前方的束里拿出来的。$f$在正前方的虚部应当记下这一笔，玻恩近似给出的却是 0。这笔账见[分波法](lesson:physics.quantum-mechanics.partial-waves)里的:term[光学定理]{id="physics.quantum-mechanics.optical-theorem"}（optical theorem）。

## 几何图像

![左右两幅。左幅是三支箭头：k0 水平向右，k 和它一样长，往上转过 θ 角，q 从 k0 的尖端指到 k 的尖端，三支箭头组成等腰三角形。右幅有两个圆点，下面一个是原点处的一小块，右上方一个是 r′ 处的一小块。波从左边水平射来，往右上方飞走。通往 r′ 的一条在射来时多出一段蓝色，从原点出来的一条在离开时多出一段绿色，绿色比蓝色长](path-difference.svg)

左边是:term[动量转移]{id="physics.quantum-mechanics.momentum-transfer"}$\vb q$，图上${\theta=40^\circ}$。

右边看两小块势能的路程。虚线是波峰，除了蓝、绿两段，两条路一样长。经过$\vb r'$的那一条，射来时多走蓝色的一段。从原点出来的那一条，离开时多走绿色的一段。

蓝色的长是$\frac{\vb k_0\cdot\vb r'}k$，绿色的长是$\frac{\vb k\cdot\vb r'}k$。相减再乘$k$，经过$\vb r'$的波，相位多出${-\vb q\cdot\vb r'}$，正是:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}里的那个因子。

:::anim{component="function-plot"}
range: { x: [0, 180], y: [-0.5, 7] }
functions:
  - expr: "-4*log10(sin(max(x,3.5)*pi/360)) + 0*sqrt(x-3.5)"
    label: |
      卢瑟福公式
  - expr: "-2*log10(sin(x*pi/360)^2 + s^2/4)"
    label: |
      屏蔽库仑势
sliders:
  - name: s
    min: 0.04
    max: 0.3
    step: 0.02
    default: 0.1
    label: |
      $\frac\kappa k$
:::

横轴图上写作 x，是:term[散射角]{id="physics.quantum-mechanics.scattering-angle"}，单位是度。纵轴图上写作 y，是:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}除以$\bigl(\frac C{4E}\bigr)^2$，再取以 10 为底的对数，每一格差 10 倍。

把$\frac\kappa k$拉小，屏蔽的那一条往:term[卢瑟福公式]{id="physics.quantum-mechanics.rutherford-formula"}靠。大角度先合上，小角度留到最后。只要$\kappa$不是 0，正前方就还是有限的。

:::anim{component="function-plot"}
range: { x: [0, 1.4], y: [-5, 0.2] }
functions:
  - expr: "log10((3*(sin(a*max(x,0.02)) - a*max(x,0.02)*cos(a*max(x,0.02)))/(a*max(x,0.02))^3)^2 + 0.00001)"
    label: |
      $\log_{10}|F|^2$
sliders:
  - name: a
    min: 2
    max: 5
    step: 0.2
    default: 4
    label: |
      半径$R$（$\mathrm{fm}$）
:::

这是均匀带电的球的:term[形状因子]{id="physics.quantum-mechanics.form-factor"}。横轴图上写作 x，是$q$，单位是$\mathrm{fm^{-1}}$。纵轴图上写作 y，是$|F|^2$以 10 为底的对数。

$R$越大，曲线往下掉得越早，第一个极小也越靠左。极小处$F$正好是 0，对数会掉到负无穷。画图时给$|F|^2$加了$10^{-5}$，所以曲线停在$-5$。

## 例题

### 例 1　电子显微镜里的碳原子

$50\,\mathrm{keV}$的电子打在碳原子上。把原子看成:term[汤川势]{id="physics.quantum-mechanics.yukawa-potential"}，${C=-\frac{Ze^2}{4\pi\varepsilon_0}}$，${Z=6}$。屏蔽长度取${\frac1\kappa\approx0.885\,\frac{a_0}{Z^{1/3}}}$，$a_0$是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）。这是把原子里的电子当成一团气体估出来的，这里当已知。

偏开的电子集中在多大的角度里？$10^\circ$处的:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}和:term[卢瑟福公式]{id="physics.quantum-mechanics.rutherford-formula"}差多少？:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}在这里靠得住吗？

**为什么想到这么做**：图样在${q\approx\kappa}$处由平变陡，所以先算出$k$和$\kappa$，角度就有了。靠不靠得住，看$\frac{|C|}{\hbar v}$。

**推导**：电子的${mc^2=511\,\mathrm{keV}}$，${\hbar c=197.3\,\mathrm{eV\cdot nm}}$。先不算相对论，

$$
k=\frac{\sqrt{2mc^2E}}{\hbar c}=\frac{\sqrt{2\times511\times50}\times10^3\,\mathrm{eV}}{197.3\,\mathrm{eV\cdot nm}}\approx1.15\times10^3\,\mathrm{nm^{-1}} .
$$

屏蔽长度是${0.885\times\frac{0.0529\,\mathrm{nm}}{6^{1/3}}\approx0.0258\,\mathrm{nm}}$，所以${\kappa\approx38.8\,\mathrm{nm^{-1}}}$。分界的角度是

$$
\frac\kappa k\approx0.034\,\mathrm{rad}\approx1.9^\circ .
$$

偏开的电子多半只偏几度，几乎还是往前走。原子比电子的波长大得多，图样就窄。

再看$10^\circ$。${q=2k\sin5^\circ\approx2.0\times10^2\,\mathrm{nm^{-1}}}$，和卢瑟福公式的比是

$$
\Bigl(\frac{q^2}{q^2+\kappa^2}\Bigr)^2\approx\frac1{(1+0.0377)^2}\approx0.93 .
$$

只少$7\%$。到$40^\circ$，差别不到$1\%$。大角度的$q$很大，$f$主要由势能变得最急的地方给出，也就是核的近旁。那里核外的电子挡不住什么，看见的就几乎是光秃秃的核。

最后看条件。速率${v=\frac{\hbar k}m}$，约是光速的$0.44$倍，

$$
\frac{|C|}{\hbar v}=Z\cdot\frac{e^2}{4\pi\varepsilon_0\hbar c}\cdot\frac cv\approx\frac6{137\times0.44}\approx0.10 .
$$

它比 1 小得多，可是还有那个对数。${\ln\frac{2k}\kappa\approx4.1}$，准确地算要乘 4.4。不先取整来算，原点处的一次散射波是入射波的$0.43$倍。光靠估计，说不准。

照这个势能用数值方法把方程整个解出来，从正前方到$170^\circ$，微分截面和玻恩近似差不到$1\%$，靠得住。

换成金，${Z=79}$，同一个数变成$1.3$，近似就不能用了。$10^\circ$处准确的微分截面，还不到玻恩近似的一半。

有两样没有算准：

- 速度已经到光速的四成。把相对论算进去，$k$约大$2\%$，小角度的微分截面约大两成。
- 屏蔽长度的估计对碳太粗。外层的电子散得更开，更细的计算里，正前方的$f$约是$0.25\,\mathrm{nm}$，这里只有$0.15\,\mathrm{nm}$。

误差大的不是玻恩近似，是那团势能的样子。

### 例 2　钙的原子核有多大

从 1953 年起，霍夫斯塔特（Robert Hofstadter）在斯坦福用很快的电子打原子核，量出了一批核的大小，1961 年得诺贝尔奖。

钙-40 的核有 20 个质子。用$250\,\mathrm{MeV}$的电子打它。设量到两件事：${q=0.20\,\mathrm{fm^{-1}}}$处${|F|^2=0.850}$，第一个极小在$55^\circ$。这两个数是照公认的电荷分布，用:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}算出来的，不是原始数据。

由它们各能说出核有多大？

**为什么想到这么做**：小$q$的数直接给出方均根半径，不必猜核的样子。极小在哪里，要先猜一个样子才能用。猜它是均匀带电的球，再看两头对不对得上。

**推导**：这么快的电子，速率几乎等于$c$，${E\approx\hbar ck}$。它散射在点电荷上的:term[微分截面]{id="physics.quantum-mechanics.differential-cross-section"}，要换成相对论的式子，:term[形状因子]{id="physics.quantum-mechanics.form-factor"}照旧是那个乘数。这两件当已知。所以

$$
k\approx\frac{250\,\mathrm{MeV}}{197.3\,\mathrm{MeV\cdot fm}}\approx1.267\,\mathrm{fm^{-1}} .
$$

第一件。${F=\sqrt{0.850}\approx0.922}$，由小$q$的展开，

$$
\expval{r^2}\approx\frac{6(1-F)}{q^2}\approx\frac{6\times0.078}{0.040}\,\mathrm{fm^2}\approx11.7\,\mathrm{fm^2},\qquad \sqrt{\expval{r^2}}\approx3.42\,\mathrm{fm} .
$$

公认的值是$3.48\,\mathrm{fm}$。少掉的不到$2\%$，来自展开里丢掉的后几项。取更小的$q$会更准，可是$1-F$也更小，更难量。

第二件。半径$R$的均匀的球，令${x=qR}$，先做方向上的积分，

$$
F=\frac3{R^3}\int_0^Rr^2\,\frac{\sin qr}{qr}\,\dd r=\frac{3(\sin x-x\cos x)}{x^3} .
$$

它头一次等于 0，是在${\tan x=x}$的第一个正根，${x\approx4.493}$。$55^\circ$处${q=2k\sin27.5^\circ\approx1.17\,\mathrm{fm^{-1}}}$，所以

$$
R\approx\frac{4.493}{1.17}\,\mathrm{fm}\approx3.84\,\mathrm{fm} .
$$

两头对得上吗？半径$3.84\,\mathrm{fm}$的均匀的球，方均根半径是${0.775\times3.84\,\mathrm{fm}\approx3.0\,\mathrm{fm}}$，比$3.42\,\mathrm{fm}$小。所以钙的核不是一个边缘整齐的球。

它中间差不多均匀，边上有模糊的一层。极小的位置主要看中间那个球，方均根半径把模糊的一层也算了进去。

霍夫斯塔特由许多核得到一条规律。把核换成方均根半径相同的均匀的球，重一些的核，半径约是$1.2A^{1/3}\,\mathrm{fm}$，$A$是质子和中子的总数。所以核的体积正比于$A$，每个质子、中子占的地方差不多一样大。

钙不正好合。$3.48\,\mathrm{fm}$的方均根半径，换成均匀的球是${\frac{3.48}{0.775}\,\mathrm{fm}\approx4.5\,\mathrm{fm}}$，而${1.2\times40^{1/3}\,\mathrm{fm}\approx4.1\,\mathrm{fm}}$，差一成。模糊的一层，各种核差不多一样厚。核越小，它占的份越大，等效的半径就偏大。

玻恩近似在这里要看${\frac{20}{137}\approx0.15}$，还过得去。更准的计算要补后几项，极小会挪动一点，也不再正好是 0。

## 常见误区

- 「:term[玻恩近似]{id="physics.quantum-mechanics.born-approximation"}只算一次散射，所以它说粒子真的只被势能碰了一下。」玻恩级数是一种算法，把准确的$f$拆成许多项，再加起来。量得到的是总和，说不出哪一个粒子走的是第几项。薄靶里「至多碰一次」是另一回事，那说的是碰到几个原子，这里说的是一个原子里面的事。
- 「量子力学也得到:term[卢瑟福公式]{id="physics.quantum-mechanics.rutherford-formula"}，说明电子也沿着双曲线走。」例 1 里的电子，波长约$5.5\times10^{-3}\,\mathrm{nm}$，而照经典力学，它拐弯的地方只有${d=\frac{|C|}E\approx1.7\times10^{-4}\,\mathrm{nm}}$大，波长是它的三十多倍。这样小的地方里，说不上有轨道。得数相同，不等于过程相同。
