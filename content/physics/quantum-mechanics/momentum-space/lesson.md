---
id: physics.quantum-mechanics.momentum-space
title: |
  动量表象
goal: |
  会用傅里叶变换求动量空间的波函数，并由它求动量的概率分布。
prerequisites: [physics.quantum-mechanics.measurement, physics.quantum-mechanics.free-particle, physics.quantum-mechanics.three-dimensional-box, math.calculus.dirac-delta]
minutes: 113
summary: |
  归一化的$\psi$作傅里叶变换得$\phi(p)$，$|\phi|^2$是动量的概率密度。
status: reviewed
---

## 这一节要回答的问题

给原子拍照，得到的是电子在哪里。1981 年，澳大利亚弗林德斯大学的两个人换了一种做法。他们用快电子把氢原子里的电子整个打出来，再倒推它被打的那一刻动量是多少。

一个原子只给一个数，攒够许多个原子，就得到动量的分布。它和由 1s 的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）算出来的曲线，在误差以内相符。可是$\psi(\vb r)$说的是位置，动量的分布藏在它的哪里？

## 讲解

### 一次打出一个动量

快电子带着动量$\vb p_0$射来，撞上原子里的电子。碰撞又快又猛，差不多只有这两个电子互相推，质子来不及插手。撞完，两个电子都飞得很快，探测器量出它们的动量$\vb p_1$、$\vb p_2$。

[动量守恒](lesson:physics.newtonian-mechanics.momentum-conservation#thm-momentum-conservation)，所以被打的电子原来的动量是

$$
\vb p=\vb p_1+\vb p_2-\vb p_0 .
$$

这里略去了质子对这几个电子的吸引。它能给的能量是十几电子伏，快电子的动能却有几百到一千多电子伏，所以可以略。换几种入射的能量，倒推出的分布都差不多，也说明略得对。

同样的原子，每次得到的$\vb p$不一样。许多次合起来，才是一个概率分布。下面要由:term[波函数]{id="physics.quantum-mechanics.wave-function"}把它算出来，先看一个方向。

### 换成动量来写

[波包与不确定关系](lesson:physics.quantum-mechanics.uncertainty-wave-packets#def-wavenumber-components)那一节，把$\psi$拆成许多平面波（plane wave）。波数（wave number）为$k$的那一列有多强，记作$\tilde\psi(k)$。由:term[德布罗意关系]{id="physics.quantum-mechanics.de-broglie-relations"}（de Broglie relations），它的动量是$\hbar k$。把$k$换成$\frac p\hbar$，就能直接按动量来写。

::anchor{id="def-momentum-wave-function"}
设一条直线上的:term[波函数]{id="physics.quantum-mechanics.wave-function"}$\psi(x)$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），并且绝对可积（absolutely integrable）。${\phi(p)=\frac1{\sqrt{2\pi\hbar}}\int\psi(x)\,e^{-ipx/\hbar}\,\dd x}$叫作它的:term[动量空间的波函数]{id="physics.quantum-mechanics.momentum-space-wave-function"}（momentum-space wave function）。它和波数成分的换算是${\phi(p)=\frac1{\sqrt\hbar}\,\tilde\psi\bigl(\frac p\hbar\bigr)}$。

不写上下限的积分，都是从$-\infty$到$+\infty$。

读法：$\phi(p)$说的是，$\psi$里动量为$p$的那一列平面波有多强，相位是多少。算它就是作一次[傅里叶变换](lesson:math.pde.fourier-transform#def-fourier-transform)（Fourier transform），再乘上系数。

为什么多除一个$\sqrt\hbar$：为了$|\phi|^2$对动量积分得 1。令${p=\hbar k}$，就有${\dd p=\hbar\,\dd k}$，

$$
\int|\phi(p)|^2\,\dd p=\int\frac1\hbar\,|\tilde\psi(k)|^2\,\hbar\,\dd k=\int|\tilde\psi(k)|^2\,\dd k=1 .
$$

最后一步是[普朗歇尔定理](lesson:math.pde.fourier-inversion#thm-plancherel)（Plancherel theorem）。所以$|\tilde\psi|^2$是「每单位波数」有多少，$|\phi|^2$是「每单位动量」有多少，两者差一个$\hbar$。

$\psi$是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved）波函数时，由$\phi$处处拼得回$\psi$：

$$
\psi(x)=\frac1{\sqrt{2\pi\hbar}}\int\phi(p)\,e^{ipx/\hbar}\,\dd p .
$$

边界情况有三条：

- $\psi$有跳跃时，$\phi$照样算得出。拼回来，在跳跃处得到左右极限的平均。
- $\psi$没有归一化时，也可以用同一个积分算$\phi$。这时$|\phi|^2$的总积分不是 1。
- $\psi$能归一化，却不绝对可积时，先只在$[-L,L]$上积分，再让$L$变大。算出的函数按长度有极限，这个极限就当作$\phi$。为什么有极限，下面说。

::anchor{id="thm-momentum-inner-product"}
定理（内积在两边相等）：设$\psi_1$、$\psi_2$除有限个点外连续，在这些点处左、右极限都存在，又都绝对可积、:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}（square-integrable）。用同一个积分算出$\phi_1$、$\phi_2$，那么${\int\phi_1^*\phi_2\,\dd p=\int\psi_1^*\psi_2\,\dd x}$。

:::proof
**证明**：$c$是任意复数。${\psi_1+c\psi_2}$变成${\phi_1+c\phi_2}$，对它用普朗歇尔定理，两边展开。$|\psi_1|^2$、$|\psi_2|^2$的那两项，两边各自相等。剩下的是

$$
2\Re\Bigl(c\int\phi_1^*\phi_2\,\dd p\Bigr)=2\Re\Bigl(c\int\psi_1^*\psi_2\,\dd x\Bigr) .
$$

取${c=1}$，两个内积的实部相等。取${c=-i}$，虚部相等。
:::

读法：两个状态的内积，用位置算和用动量算，得到同一个数。长度当然也一样。所以$\psi(x)$和$\phi(p)$是同一个矢量$\ket\psi$的两种坐标，好比同一支箭头换了一组轴。

[状态空间](lesson:physics.quantum-mechanics.hilbert-space#def-quantum-state)里还有补全时添进来的矢量，它们没有上面那么好。这样的$\ket\psi$，可以先用除有限个点外连续、平方可积的函数，按长度去逼近。再把远处截掉，把曲线换成很细的折线，要多近仍有多近。这样就有一列函数$\psi_n$逼近$\ket\psi$，除了长度不一定是 1，它们都是够好的。

由定理，差的长度换过去不变，所以$\phi_n$的相互距离也趋于 0。空间是[完备的](lesson:physics.quantum-mechanics.hilbert-space#def-hilbert-space)，$\phi_n$就有极限，它就是$\ket\psi$的$\phi$。换一列函数去逼近，两列的差趋于 0，换过去也趋于 0，所以极限是同一个。

内积也跟着取极限，等式照旧。上面先截到$[-L,L]$，正是一种逼近。

反过来也行。任取一个平方可积的$\phi$，照拼回来的公式去算，必要时同样按长度取极限，就得到一个$\psi$。它换过去，正是原来的$\phi$。两个变换只差指数的正负号，所以上面的定理和反演公式，把位置和动量对调也成立。

### 测动量的概率

::anchor{id="def-momentum-born-rule"}
假设（动量的概率）：设粒子在一条直线上，状态$\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，$\phi$是它的:term[动量空间的波函数]{id="physics.quantum-mechanics.momentum-space-wave-function"}。测一次动量，读数落在$p_1$和$p_2$之间的概率是${\int_{p_1}^{p_2}|\phi(p)|^2\,\dd p}$，也就是说，$|\phi(p)|^2$是动量的概率密度（probability density）。

读法：和测位置的:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}（Born rule）逐字对应，只是$\psi(x)$换成了$\phi(p)$。

为什么要单独假设：[每个读数的概率](lesson:physics.quantum-mechanics.measurement#def-measurement-rule)那条假设，要求:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）组成基。直线上的动量没有本征态，那条假设管不到。

为什么是$|\phi|^2$：第一个理由是平均对得上。$\psi$:term[够好]{id="physics.quantum-mechanics.well-behaved-wave-function"}时，拿它算动量的平均和平方的平均，[正好是原来的](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-wavenumber-distribution)$\expval p$和$\expval{p^2}$。所以这时，测得的动量平均起来是$\expval p$，不必再[单独假设](lesson:physics.quantum-mechanics.momentum-operator#def-momentum-operator)，它是这一条的推论。

可是两个平均定不下整个分布。更硬的理由，是下面那条定理。

边界情况有两条：

- $\psi$有跳跃也管。$|\phi|^2$的总积分仍是 1，每一段的概率都有。$\expval{p^2}$这时是无穷大，每次的读数却都是有限的数。所以[波包与不确定关系](lesson:physics.quantum-mechanics.uncertainty-wave-packets#def-position-momentum-spread)那一节用$|\tilde\psi|^2$算$\sigma_p$，对有跳跃的$\psi$也说得通。
- 读数正好等于某一个$p$，概率是 0。能问的是落在一段里的概率。

### 飞得很远再看

把冷原子关在阱里，突然撤掉阱，让它们自由地飞一阵再拍照。[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)说过，这是测动量的一个办法：路程除以时间，再乘质量。现在来证。

::anchor{id="thm-time-of-flight"}
定理（飞行时间）：设${t\ge0}$时处处${V=0}$，开始时的$\Psi(x,0)$满足[自由粒子的解](lesson:physics.quantum-mechanics.free-particle#thm-free-solution)那条定理的条件，$\phi$是它的:term[动量空间的波函数]{id="physics.quantum-mechanics.momentum-space-wave-function"}。在$t$时刻测位置，把读数$x$换算成$\frac{mx}t$。那么取定${p_1<p_2}$，${t\to+\infty}$时，$\frac{mx}t$落在$p_1$和$p_2$之间的概率趋于${\int_{p_1}^{p_2}|\phi(p)|^2\,\dd p}$。

:::proof
**证明思路**：记${\psi(y)=\Psi(y,0)}$。把$\tilde\psi$的定义代进一般的解，先对$k$积分。里面是指数为虚数的高斯积分（Gaussian integral），算得

$$
\Psi(x,t)=\sqrt{\frac m{2\pi i\hbar t}}\int\psi(y)\,e^{im(x-y)^2/(2\hbar t)}\,\dd y .
$$

这里照物理的办法用，两个积分换了次序，没有逐一验证。把$(x-y)^2$展开，$e^{imx^2/(2\hbar t)}$的模是 1，提到外面。剩下两个因子：$e^{imy^2/(2\hbar t)}$和$e^{-i(mx/t)y/\hbar}$。

记${\psi_t(y)=\psi(y)\,e^{imy^2/(2\hbar t)}}$，它的动量空间的波函数是$\phi_t$。上面的积分正是$\phi_t$在${p=\frac{mx}t}$处的值。到这里没有丢掉任何一项：

$$
|\Psi(x,t)|^2=\frac mt\,\Bigl|\phi_t\Bigl(\frac{mx}t\Bigr)\Bigr|^2 .
$$

换元${p=\frac{mx}t}$，要求的概率就等于${\int_{p_1}^{p_2}|\phi_t|^2\,\dd p}$。

再看$\phi_t$离$\phi$多远。由普朗歇尔定理，

$$
\int|\phi_t-\phi|^2\,\dd p=\int|\psi(y)|^2\,\bigl|e^{imy^2/(2\hbar t)}-1\bigr|^2\,\dd y .
$$

取一个大数$R$。${|y|>R}$的部分不超过那里概率的 4 倍，$R$大就很小。${|y|\le R}$的部分，$t$变大时因子一齐趋于 1，也趋于 0。

所以$\phi_t$按长度趋于$\phi$，限在$[p_1,p_2]$上也一样，概率就趋于要证的数。
:::

读法：飞得够久，出发时在哪里已经不要紧，到得多远只看动量。照片就是动量分布的放大图，动量$p$落在${x=\frac{pt}m}$处。

要紧的是，证明只用了位置的:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}和:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation），没有用上面那条假设。测动量也可以就规定为：放开它，飞很久，看它飞到哪里。这样，对满足条件的状态，那条假设就成了定理。

那么它还多说了什么？它说，用别的办法测动量，也得到同一个分布，例如开头那种用快电子打的。飞行时间的定理管不到那些办法。

对某一种具体的测法，可以把射来的粒子、仪器也写进薛定谔方程，最后看的仍是位置。这样有时也推得出来。快电子打氢原子就是一例：碰撞够快够猛时，算出的分布近似地正比于$|\phi|^2$，这里不讲。

对一切测法，这里没有统一的证明。所以仍把它当作假设，靠实验检验。

要飞多久才算「很久」？略去的是$e^{imy^2/(2\hbar t)}$和 1 的差别。设$\psi$集中在原点附近大小是$L$的范围里，要${t\gg\frac{mL^2}{2\hbar}}$。这和:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet）的[展宽时间](lesson:physics.quantum-mechanics.free-particle#def-spreading-time)是同一个量级。

误差也估得出来。$u$是实数时${|e^{iu}-1|\le|u|}$，所以差的长度不超过

$$
\varepsilon=\frac m{2\hbar t}\sqrt{\expval{x^4}} .
$$

$\expval{x^4}$是开始时算的，它有限时，概率的误差不超过$2\varepsilon$。它发散时没有这个界，极限仍然对。

边界情况：

- 开始时的$\psi$有尖角、有跳跃，或者在远处降得不够快，定理的条件就不满足。例如突然撤掉墙无限高的阱，$\psi$在墙边常有尖角。这时照[自由粒子](lesson:physics.quantum-mechanics.free-particle)那一节的约定，仍用同一个公式算以后的样子。证明里$\phi_t$趋于$\phi$的那一步，只用到$\psi$绝对可积、:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}，所以满足这两条时结论照旧。
- 阱要关得突然，原子的状态来不及变。慢慢关，动量的分布在关的时候就变了。
- 冷原子团放开以后，原子之间常常还在互相推，开头一段${V=0}$不成立。那时照片说的，不全是关着时的动量。
- 氢原子里质子的吸引关不掉，所以才要用快电子去打。

### 算符在两边的样子

状态换成了$\phi(p)$，:term[算符]{id="physics.quantum-mechanics.operator"}（operator）也要跟着换。

::anchor{id="thm-momentum-space-operators"}
定理：设$\phi$是$\psi$的:term[动量空间的波函数]{id="physics.quantum-mechanics.momentum-space-wave-function"}。（1）如果$\psi$处处连续，导数除有限个点外连续，$\psi$和$\psi'$都绝对可积，那么${\hat p\psi=-i\hbar\psi'}$换到动量空间，是${p\,\phi(p)}$。（2）如果$\psi$除有限个点外连续，在这些点处左、右极限都存在，$\psi$和$x\psi$都绝对可积，那么$\phi$可导，${\hat x\psi=x\psi}$换到动量空间，是${i\hbar\dv\phi p}$。

:::proof
**证明思路**：（1）[求导等于乘上$ik$](lesson:math.pde.fourier-transform#thm-fourier-derivative)。再乘$-i\hbar$，得${\hbar k=p}$。

（2）在积分号下对$p$求导，$e^{-ipx/\hbar}$带出${-\frac{ix}\hbar}$。所以

$$
i\hbar\dv\phi p=\frac1{\sqrt{2\pi\hbar}}\int x\,\psi(x)\,e^{-ipx/\hbar}\,\dd x .
$$

右边正是$x\psi$换过去的样子。为什么可以在积分号下求导，见第 5 题。
:::

::anchor{id="def-momentum-representation"}
用$\psi(x)$记状态，$\hat x$是乘上$x$，$\hat p$是${-i\hbar\dv{}x}$，这种写法叫作位置表象（position representation）。用$\phi(p)$记状态，$\hat p$是乘上$p$，$\hat x$是${i\hbar\dv{}p}$，这种写法叫作动量表象（momentum representation）。

| | 位置表象 | 动量表象 |
| --- | --- | --- |
| 状态 | $\psi(x)$ | $\phi(p)$ |
| $\hat x$ | 乘上$x$ | ${i\hbar\dv{}p}$ |
| $\hat p$ | ${-i\hbar\dv{}x}$ | 乘上$p$ |
| 模的平方 | 位置的概率密度 | 动量的概率密度 |

读法：在自己的表象里，物理量只是一个乘数。到了对方的表象里，它变成求导。

为什么要两套：同一个算式，在一边是求导，在另一边是乘法，哪边省事用哪边。动能在动量表象里只是乘上$\frac{p^2}{2m}$。

两个求导的符号相反，因为由$\phi$拼回$\psi$用$e^{ipx/\hbar}$，反过来用的指数正好反号。可以用:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）来核对。换一种写法，${\comm{\hat x}{\hat p}=i\hbar}$必须照旧：

$$
i\hbar\dv{}p\bigl(p\,\phi\bigr)-p\cdot i\hbar\dv\phi p=i\hbar\,\phi .
$$

:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）也能在这边算。设$\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，定理里（2）的条件满足，$x\psi$又:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}。由内积相等的定理，

$$
\expval x=\int\phi^*(p)\,i\hbar\dv\phi p\,\dd p .
$$

方程也能搬过来。记$\phi(p,t)$是$t$时刻的$\Psi(x,t)$换过去的样子。设每一时刻的$\Psi$都足够光滑，在远处降得足够快，求导和积分可以照常换次序。$V(x)$是多项式时，把里面的$x$换成${i\hbar\pdv{}p}$，:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}就成了

$$
i\hbar\pdv{\phi(p,t)}t=\frac{p^2}{2m}\,\phi+V\Bigl(i\hbar\pdv{}p\Bigr)\phi .
$$

处处${V=0}$时，右边只剩一项，立刻解出${\phi(p,t)=\phi(p,0)\,e^{-ip^2t/(2m\hbar)}}$。这就是[自由粒子](lesson:physics.quantum-mechanics.free-particle#thm-free-momentum)的结果，不受力时动量的分布不变。力处处一样时也好解，见第 6 题。

边界情况：$V$不是多项式时，就不再是求几次导数。例如$-\frac C{\sqrt{x^2+b^2}}$，$C$、$b$是正数。这时「乘上$V$」换过去，是对动量的一个积分，这里不讲。

### 动量确定的右矢

开头打出一个动量，自然想问：动量正好是$p$的状态是哪一个？

解${\hat pu=pu}$，得到$e^{ipx/\hbar}$的倍数。[可观测量那一节](lesson:physics.quantum-mechanics.observables#def-complete-eigenstates)说过，它不能:term[归一化]{id="physics.quantum-mechanics.normalization"}，不是:term[本征态]{id="physics.quantum-mechanics.eigenstate"}。可是$\phi(p)$的定义，样子正像拿它去和$\psi$作内积，好比${c_n=\braket{e_n}\psi}$。狄拉克（Paul Dirac）也给它写成:term[右矢]{id="physics.quantum-mechanics.ket"}（ket），用起来很省事。

::anchor{id="def-delta-normalization"}
对每个实数$p$，用$\ket p$记函数${\braket xp=\frac1{\sqrt{2\pi\hbar}}\,e^{ipx/\hbar}}$，并且规定${\braket p{p'}=\delta(p-p')}$，$\delta$是狄拉克$\delta$函数（Dirac delta function）。这叫作:term[$\delta$函数归一化]{id="physics.quantum-mechanics.delta-function-normalization"}（delta-function normalization）。这个式子只在乘上$p'$的函数、再对$p'$积分以后才有意思：$c(p')$连续、分段光滑、绝对可积时，${\int\braket p{p'}\,c(p')\,\dd p'=c(p)}$。$\ket p$不能归一化，不是:term[希尔伯特空间]{id="physics.quantum-mechanics.hilbert-space"}（Hilbert space）里的矢量，不描述粒子的状态。

这个$\delta$从哪里来：照内积去算，先只在$[-R,R]$上积分，

$$
\frac1{2\pi\hbar}\int_{-R}^{R}e^{i(p'-p)x/\hbar}\,\dd x=\frac{\sin\bigl(R(p'-p)/\hbar\bigr)}{\pi(p'-p)} .
$$

它在${p'=p}$处有一个高$\frac R{\pi\hbar}$的尖峰，对$p'$的总积分是 1。$R$越大，峰越高越窄。它和[讲$\delta$函数时](lesson:math.calculus.dirac-delta#def-dirac-delta)用的矩形不同，两边一直有正有负的波纹。

不过放进积分，$R$变大时它照样筛出$c(p)$。这就是[反演公式](lesson:math.pde.fourier-inversion#thm-inversion)（Fourier inversion formula）证明里的那个积分，只是把位置和波数的角色对调。

有了它，下面两句话就各有准确的意思。

**正交**：${\braket p{p'}=\delta(p-p')}$。设拿系数$c(p')$去拼，${\ket\psi=\int c(p')\ket{p'}\,\dd p'}$。用$\bra p$去接，拿回来的正是$c(p)$。拼的时候各列平面波不会混，拆开时系数原样取回。

**完备**：${\int\ket p\bra p\,\dd p=1}$。右边的 1 是什么也不改变的:term[算符]{id="physics.quantum-mechanics.operator"}。左边接$\bra x$、右边接$\ket\psi$，就得到把$\psi$拼回来的公式：

$$
\psi(x)=\int\braket xp\braket p\psi\,\dd p,\qquad \braket p\psi=\phi(p) .
$$

两边改接$\bra{\psi_1}$、$\ket{\psi_2}$，它就是内积相等的定理。所以这两句话没有添新内容，内容早在反演公式和普朗歇尔定理里。记号只是让人不用每次重写积分。

它和[完备性关系](lesson:physics.quantum-mechanics.hilbert-space#def-completeness-relation)长得很像，却不是那一条的特例。那一条说的是排成一列的正交规范基（orthonormal basis），$\ket p$排不成一列，也不在空间里。

位置也这样处理。规定${\braket x{x'}=\delta(x-x')}$，${\int\ket x\bra x\,\dd x=1}$，那么${\psi(x)=\braket x\psi}$。$\phi$的定义，只是在$\braket p\psi$中间插进了这个 1：

$$
\phi(p)=\braket p\psi=\int\braket px\braket x\psi\,\dd x,\qquad \braket px=\braket xp^* .
$$

$\frac1{\sqrt{2\pi\hbar}}$是由$\delta(p-p')$定下的。改用波数作标签，取${\braket xk=\frac1{\sqrt{2\pi}}e^{ikx}}$，规定就成了${\braket k{k'}=\delta(k-k')}$。由[伸缩的公式](lesson:math.calculus.dirac-delta#thm-delta-scaling)，${\delta\bigl(\hbar(k-k')\bigr)=\frac1\hbar\delta(k-k')}$，所以${p=\hbar k}$时${\ket k=\sqrt\hbar\ket p}$。

相位却没有定下。给每个$\ket p$乘上$e^{i\alpha(p)}$，正交和完备两句照样成立。通常约定${\braket xp}$在${x=0}$处是正数，这里也用这个约定。

换一种约定，$|\phi|^2$不变。可是$\alpha$随$p$变时，$\hat x$在动量表象里的写法会多出一项。

边界情况：人们常说「一束动量是$p$的粒子」。照字面没有这样的状态。准确的意思是一个:term[波包]{id="physics.quantum-mechanics.wave-packet"}，$\phi$集中在$p$附近很窄的一段，[窄到要算的量在里面几乎不变](lesson:physics.quantum-mechanics.free-particle#def-plane-wave-idealization)。

$\ket p$、$\ket x$这样用，是物理的办法，严格的说法要泛函分析（functional analysis），这里不讲。

### 读数一部分分立，一部分连续

原子里的电子，能量低时是分立的一级一级，脱离了原子又能连续地变。两种办法要合起来用。

::anchor{id="def-mixed-expansion"}
假设：设:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）$\hat H$有:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}$\ket n$，能量是$E_n$，两两正交，还有能量连续变化的$\ket E$，满足${\braket E{E'}=\delta(E-E')}$，两类之间也正交，合起来展得开每个状态：${\ket\psi=\sum_nc_n\ket n+\int c(E)\ket E\,\dd E}$。$\ket\psi$归一化时，${\sum_n|c_n|^2+\int|c(E)|^2\,\dd E=1}$。测一次能量，读数是分立的某个值的概率，是能量等于它的那些$|c_n|^2$之和。读数落在连续部分的一段$[E_1,E_2]$里，概率是${\int_{E_1}^{E_2}|c(E)|^2\,\dd E}$。

连续部分里，同一个$E$可以有不止一个$\ket E$，例如从左边射来的和从右边射来的。这时把它们取成互相正交的，各写一份$c(E)$，概率相加。别的:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable）也照这样办。

读法：分立的用求和，连续的用积分，份额加起来是 1。每一份$|c_n|^2$是概率，$|c(E)|^2$是概率密度，不能直接相比。

为什么这样规定：把读数分成一段一段，每段只问「在不在里面」。这就回到只有两个读数的情形，[原来的两条假设](lesson:physics.quantum-mechanics.measurement#def-collapse)都能用。位置那里也是这样做的。

测后的状态也照此写。作理想的测量，仪器只分辨到$[E_1,E_2]$这一段，系统没有被吸收。读数落在这一段里的总概率记作$P$，设${P>0}$。

读数落在里面，测后就只留下这一段，再把长度调回 1。段里没有分立的$E_n$、同一个$E$又只有一个$\ket E$时，得到

$$
\frac1{\sqrt P}\int_{E_1}^{E_2}c(E)\ket E\,\dd E .
$$

段里还有分立的$E_n$时，那几项也留下，它们的$|c_n|^2$也算在$P$里。同一个$E$有不止一个$\ket E$时，每一份都照样留，$P$里各份相加。

例如[δ 势阱](lesson:physics.quantum-mechanics.delta-potential)第 3 题里，核一下子变了，电子仍被束缚的概率是$\frac89$。剩下的$\frac19$就是$\int|c(E)|^2\,\dd E$，也就是电子跑掉的概率。

动量是只有连续部分的特例。测得动量在$[p_1,p_2]$里，测后的$\phi$就是剪下来的一段，乘上$\frac1{\sqrt P}$。

边界情况：剪得太齐也是理想化。$\phi$在切口处不是 0 时，剪完就有跳跃。这时换回来的$\psi$在远处大约只按$\frac1{|x|}$变小，$\expval{x^2}$就成了无穷大。真实的仪器边界是模糊的，没有这个跳跃。

### 两个密度各缺一块

$\phi$由$\psi$完全定下，反过来也是。可是测位置只看见$|\psi|^2$，测动量只看见$|\phi|^2$，两边都把相位丢了。

给$\psi$乘上$e^{iqx}$，位置的分布一点不变，动量的分布整个挪了$\hbar q$。反过来，给$\phi$乘上$e^{-ipb/\hbar}$，动量的分布不变，位置的分布却整个挪了$b$。所以单靠哪一个密度，都定不下状态。

两个都知道了，够不够？这个问题泡利（Wolfgang Pauli）在 1933 年提过，留给第 7 题。

### 三个方向一起

::anchor{id="def-momentum-wave-function-3d"}
设三维的:term[波函数]{id="physics.quantum-mechanics.wave-function"}$\psi(\vb r)$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，$|\psi|$在整个空间的积分收敛。三维的:term[动量空间的波函数]{id="physics.quantum-mechanics.momentum-space-wave-function"}是${\phi(\vb p)=\frac1{(2\pi\hbar)^{3/2}}\iiint\psi(\vb r)\,e^{-i\vb p\cdot\vb r/\hbar}\,\dd^3r}$。测一次动量，$\vb p$落在动量空间的区域$\Omega$里的概率是${\iiint_\Omega|\phi(\vb p)|^2\,\dd^3p}$，这是和一维一样的假设。

读法：每个方向各作一次变换，三个$\frac1{\sqrt{2\pi\hbar}}$相乘。

为什么总概率还是 1：一个方向、一个方向地用普朗歇尔定理，细节这里不证。$\psi$连续、$|\phi|$在整个动量空间的积分又收敛时，处处拼得回来，这里也不证：

$$
\psi(\vb r)=\frac1{(2\pi\hbar)^{3/2}}\iiint\phi(\vb p)\,e^{i\vb p\cdot\vb r/\hbar}\,\dd^3p .
$$

算散射时，更常用波矢（wave vector）${\vb k=\frac{\vb p}\hbar}$来写。

::anchor{id="def-wavevector-components"}
设$\psi(\vb r)$已经归一化，$|\psi|$在整个空间的积分收敛。它里面波矢为$\vb k$的平面波成分，记作${\tilde\psi(\vb k)=\frac1{(2\pi)^{3/2}}\iiint\psi(\vb r)\,e^{-i\vb k\cdot\vb r}\,\dd^3r}$。它和三维的动量空间的波函数的换算是${\phi(\vb p)=\hbar^{-3/2}\,\tilde\psi\bigl(\frac{\vb p}\hbar\bigr)}$。

读法：和一维的$\tilde\psi(k)$一样，只是三个方向各作一次。拼回来时，系数也是$\frac1{(2\pi)^{3/2}}$。

为什么差$\hbar^{3/2}$：${\dd^3p=\hbar^3\,\dd^3k}$。$|\phi|^2$对动量积分，$|\tilde\psi|^2$对波矢积分，都要得 1。所以$|\tilde\psi|^2$是$|\phi|^2$的$\hbar^3$倍。开平方，就是$\hbar^{3/2}$倍。

边界情况：有的书把系数全放在一边，正变换前面没有系数，逆变换前面是$\frac1{(2\pi)^3}$。那样的函数是这里的$\tilde\psi$的$(2\pi)^{3/2}$倍，借用公式以前先看清是哪一种。

::anchor{id="def-delta-normalization-3d"}
三维里动量确定的:term[右矢]{id="physics.quantum-mechanics.ket"}$\ket{\vb p}$，记的是函数${\braket{\vb r}{\vb p}=\frac1{(2\pi\hbar)^{3/2}}\,e^{i\vb p\cdot\vb r/\hbar}}$，规定${\braket{\vb p}{\vb p'}=\delta^3(\vb p-\vb p')}$，右边是三个方向的$\delta$函数相乘。完备的那一句是${\iiint\ket{\vb p}\bra{\vb p}\,\dd^3p=1}$。

::anchor{id="def-wavevector-ket"}
三维里改用波矢作标签，$\ket{\vb k}$记的是函数${\braket{\vb r}{\vb k}=\frac1{(2\pi)^{3/2}}\,e^{i\vb k\cdot\vb r}}$，规定${\braket{\vb k}{\vb k'}=\delta^3(\vb k-\vb k')}$。完备的那一句是${\iiint\ket{\vb k}\bra{\vb k}\,\dd^3k=1}$。${\vb p=\hbar\vb k}$时，${\ket{\vb k}=\hbar^{3/2}\ket{\vb p}}$。

读法：每个方向照一维的写一份，三份相乘。所以${\phi(\vb p)=\braket{\vb p}\psi}$，${\tilde\psi(\vb k)=\braket{\vb k}\psi}$。换标签时，每个方向各出一个$\sqrt\hbar$，合起来就是$\hbar^{3/2}$。

边界情况和一维一样。带$\delta^3$的式子，只在乘上$\vb p'$或$\vb k'$的函数、再积分以后才有意思。$\ket{\vb p}$、$\ket{\vb k}$不能归一化，不描述粒子的状态。

:term[算符]{id="physics.quantum-mechanics.operator"}也照搬，条件换成对三个坐标说：

- [三维的动量算符](lesson:physics.quantum-mechanics.three-dimensional-box#def-momentum-3d)（momentum operator）$\hat p_x$，换过去是乘上$p_x$。
- $\hat x$换过去是${i\hbar\pdv{}{p_x}}$，另两个方向一样。

边界情况：$\psi$只看$r$时，没有哪个方向特别，$\phi$也只看动量的大小。大小在$p$附近，对应动量空间里的一层薄球壳，体积是${4\pi p^2\,\dd p}$。所以动量大小的概率密度是${4\pi p^2|\phi|^2}$，不是$|\phi|^2$。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-7, 7], y: [0, 0.32] }
functions:
  - expr: "s/sqrt(2*pi)/2/sqrt(1+s^2)*exp(-(x*s)^2/(2*(1+s^2)))*(1+2*x*s/(1+s^2)+(x*s)^2/(1+s^2))"
    label: |
      $t$时刻的照片，横轴换算成$\frac{mx}t$
  - expr: "(1+x^2)*exp(-x^2/2)/(2*sqrt(2*pi))"
    label: |
      $|\phi|^2$
sliders:
  - name: s
    min: 0.5
    max: 30
    step: 0.5
    default: 1
    label: |
      飞行的时间$t$（以$\frac{2m\sigma_0^2}\hbar$为单位）
:::

开始时的:term[波函数]{id="physics.quantum-mechanics.wave-function"}正比于${\bigl(1+\frac x{\sigma_0}\bigr)e^{-x^2/(4\sigma_0^2)}}$，粒子多半在原点右边，然后自由地飞。横轴（图上写作 x）是动量，以$\frac\hbar{2\sigma_0}$为单位。纵轴（图上写作 y）是概率密度。

时间短时，照片还是偏向右边，它说的主要是出发时在哪里。把时间拖长，它越来越贴近$|\phi|^2$。拖到最右端仍差一点点：前面估的误差按$\frac1t$变小，不会一下子没有。

![横轴是动量的大小 p，以 ħ/a 为单位，从 0 到 3.2。纵轴是概率密度，以 a/ħ 为单位。曲线从 0 升起，在约 0.58 处最高，高约 1.07，那里有一个圆点，标着「最常见，约 0.58」。然后曲线下降，在 1 处约 0.64，在 2 处约 0.07，拖着一条细长的尾巴。横轴上 1 的地方有一条竖直的虚线，标着「玻尔模型：总是 1」](momentum-1s.svg)

这是氢原子处在 1s 时，电子动量大小的概率密度，例 2 会算出它。$a$是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）。:term[玻尔模型]{id="physics.quantum-mechanics.bohr-model"}（Bohr model）里电子绕圈，动量的大小总是$\frac\hbar a$，画出来只有虚线那一处。

## 例题

### 例 1　抓得很松的一个电子

氢负离子$\mathrm{H^-}$里，有一个电子被抓得很松。[δ 势阱](lesson:physics.quantum-mechanics.delta-potential)例 1 给过它一个一维的模型：中性的氢原子在${x=0}$处，吸引只到近处。电子的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是${\psi=\sqrt\kappa\,e^{-\kappa|x|}}$，${\kappa\approx4.45\,\mathrm{nm^{-1}}}$。这里当已知。

求$|\phi(p)|^2$。动量的大小不超过$\hbar\kappa$的概率是多少？$\expval{p^2}$和$\expval{p^4}$各是多少？

**为什么想到这么做**：$\psi$在中点有尖角，别处很光滑，积分好算。先求$\phi$，再拿$|\phi|^2$去求概率和平均。平均要在无穷远处积分，得看$|\phi|^2$在远处降得多快。

**推导**：$\psi$左右对称，指数里只有余弦的部分留下：

$$
\phi(p)=\frac{2\sqrt\kappa}{\sqrt{2\pi\hbar}}\int_0^\infty e^{-\kappa x}\cos\frac{px}\hbar\,\dd x=\frac{2\sqrt\kappa}{\sqrt{2\pi\hbar}}\cdot\frac\kappa{\kappa^2+p^2/\hbar^2} .
$$

取平方，令${u=\frac p{\hbar\kappa}}$，得

$$
|\phi(p)|^2=\frac2{\pi\hbar\kappa}\cdot\frac1{(1+u^2)^2} .
$$

换成对$u$积分，动量的大小不超过$\hbar\kappa$的概率是

$$
\frac2\pi\int_{-1}^1\frac{\dd u}{(1+u^2)^2}=\frac2\pi\Bigl[\frac u{1+u^2}+\arctan u\Bigr]_0^1=\frac12+\frac1\pi\approx0.818 .
$$

八成多的次数，动量的大小在$\hbar\kappa$以内。再求平均：

$$
\expval{p^2}=\hbar^2\kappa^2\cdot\frac2\pi\int\frac{u^2\,\dd u}{(1+u^2)^2}=\hbar^2\kappa^2 .
$$

除以$2m_{\mathrm e}$，动能的平均是${\frac{\hbar^2\kappa^2}{2m_{\mathrm e}}\approx0.754\,\mathrm{eV}}$，正好等于这个电子的束缚能。这和[有尖角时的规定](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)${\hbar^2\int|\psi'|^2\,\dd x}$算出来的一样。

$\expval{p^4}$的被积函数在远处趋于常数，积分发散，它是无穷大。可是每次测得的动量都是有限的数，只是偶尔很大。

$|\phi|^2$在远处只按$\frac1{p^4}$变小，毛病出在尖角。分部积分（integration by parts）一次，换出一个$\frac\hbar{ip}$。$\psi$连续，第一次的端点项在${x=0}$两侧抵消。$\psi'$有跳跃，第二次的端点项抵消不掉，留下一项正比于$\frac1{p^2}$（第 5 题）。

没有尖角，处处光滑，各阶导数又都绝对可积时，可以一直做下去，降得比$p$的任何负幂都快。

$\delta$势是模型。换成有一定范围、深浅有限的吸引，尖角就成了一段圆滑的弯，$\frac1{p^4}$的尾巴不会一直拖下去。到哪里为止，见第 5 题。

### 例 2　打出来的动量

氢原子处在 1s，把质子当作不动，电子的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是${\psi=\frac1{\sqrt{\pi a^3}}\,e^{-r/a}}$，$a$是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}。它的来历见[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#thm-hydrogen-radial-functions)，这里当已知。

求$\phi(\vb p)$和动量大小的概率密度。动量最常见的大小是多少，平均是多少？和:term[玻尔模型]{id="physics.quantum-mechanics.bohr-model"}说的$\frac\hbar a$比一比。

**为什么想到这么做**：$\psi$只看$r$，$z$轴可以随便取。让它沿着$\vb p$，用球坐标（spherical coordinates）先对方向积分，剩下的是对$r$的一元积分。

**推导**：${\vb p\cdot\vb r=pr\cos\theta}$。对方向的积分是

$$
2\pi\int_0^\pi e^{-ipr\cos\theta/\hbar}\sin\theta\,\dd\theta=\frac{4\pi\hbar}{pr}\sin\frac{pr}\hbar .
$$

体积元里还有$r^2$，约去一个$r$。于是

$$
\phi=\frac1{(2\pi\hbar)^{3/2}}\cdot\frac{4\pi\hbar}{\sqrt{\pi a^3}\,p}\int_0^\infty r\,e^{-r/a}\sin\frac{pr}\hbar\,\dd r .
$$

令${q=\frac{pa}\hbar}$，它是以$\frac\hbar a$为单位的动量大小。这个积分是$\frac{2qa^2}{(1+q^2)^2}$，可以取${\int_0^\infty re^{-(1-iq)r/a}\,\dd r=\frac{a^2}{(1-iq)^2}}$的虚部。代进去，

$$
\phi(\vb p)=\frac{2\sqrt2}\pi\Bigl(\frac a\hbar\Bigr)^{3/2}\frac1{(1+q^2)^2} .
$$

乘上球壳的$4\pi p^2$，换成$q$的概率密度：

$$
D(q)=\frac{32}\pi\cdot\frac{q^2}{(1+q^2)^4} .
$$

开头那个实验量的是$|\phi(\vb p)|^2$，落点正合$\frac1{(1+q^2)^4}$这条曲线。

令${D'=0}$，得${1+q^2=4q^2}$，最常见的是${q=\frac1{\sqrt3}\approx0.577}$。平均是

$$
\frac{32}\pi\int_0^\infty\frac{q^3\,\dd q}{(1+q^2)^4}=\frac{32}\pi\cdot\frac1{12}=\frac8{3\pi}\approx0.849 .
$$

两个数都比玻尔模型的 1 小。再积分一次，${q<1}$的占约 0.71，也就是十次里约有七次比$\frac\hbar a$小。

可是$q^2$的平均正好是 1，因为偶尔有很大的动量，平方以后分量很重。所以动能的平均仍是${\frac{\hbar^2}{2m_{\mathrm e}a^2}\approx13.6\,\mathrm{eV}}$，和玻尔模型一样。

玻尔模型给出了对的能量，动量却不对。它说每次都打出$\frac\hbar a$，实验看到的是一大片。

$|\phi|^2$在远处按$\frac1{p^8}$变小，也只是幂次，原因同样是$\psi$在质子处的尖角。例 1 按$\frac1{p^4}$，这里降得更快。三维的体积元里有$r^2$，它在质子处是 0，尖角附近在积分里占的份量就轻得多。

## 常见误区

- 「$\phi$是另一列波，和$\psi$各描述粒子的一面。」给定$\psi$，$\phi$就算得出来，里面没有新的东西。两者是同一个状态的两种坐标，只要其中一个就够。
- 「$\ket x$是位置确定的状态，$\ket p$是动量确定的状态。」两者都不能:term[归一化]{id="physics.quantum-mechanics.normalization"}，没有粒子能处在里面。它们是拿来算$\psi(x)$和$\phi(p)$的尺子，单独出现时算不出概率。
- 「打出电子，算出了$\vb p$，说明这个电子在原子里一直带着动量$\vb p$。」1s 不是动量确定的状态。碰撞和探测合起来，是对动量的一次测量，$\vb p$是这一次的读数。同样的原子再打一个，读数就不同。
