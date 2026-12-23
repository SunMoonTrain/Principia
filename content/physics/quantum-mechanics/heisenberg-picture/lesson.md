---
id: physics.quantum-mechanics.heisenberg-picture
title: |
  薛定谔绘景与海森伯绘景
goal: |
  会用时间演化算符$U(t)=e^{-iHt/\hbar}$在两种绘景之间转换，并写出海森伯运动方程。
prerequisites: [physics.quantum-mechanics.time-evolution, math.ode.matrix-exponential]
minutes: 119
summary: |
  让状态变，或让算符变，没有测量时算出的概率都一样。
status: reviewed
---

## 这一节要回答的问题

一个离子关在电场做的阱里，冷到了能量最低的状态。突然把阱松开一半，它的位置散开多少，以后怎样随时间变？

把状态按新阱的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）拆开，要拆成无穷多项，一项一项地转，再加回去。换一本书，两行就算完了。那本书里，状态一动不动，变的是「位置」的:term[算符]{id="physics.quantum-mechanics.operator"}（operator）。

两本书说的是同一个离子，算出的每一个数都一样。到底是什么在变？

## 讲解

### 光穿过一段糖水

先看一个看得见的例子。沿一条直线偏振的光穿过糖水，出来时仍沿一条直线偏振，方向却转过了一个角。每 100 毫升里溶 10 克蔗糖，走 10 厘米，大约转六七度。糖厂用这个办法量糖的浓度。

拿一个:term[光子]{id="physics.quantum-mechanics.photon"}（photon）来说。它的偏振是一个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system），沿$\theta$方向偏振的状态是[${\ket\theta=\cos\theta\ket x+\sin\theta\ket y}$](lesson:physics.quantum-mechanics.measurement)。

把它在糖水里走过的时间记作$t$，单位时间转过的角记作$\Omega$。顺着光看过去，逆时针转。那么$\ket\theta$变成$\ket{\theta+\Omega t}$。

写成两个分量，

$$
\begin{pmatrix}c_x(t)\\c_y(t)\end{pmatrix}=\begin{pmatrix}\cos\Omega t&-\sin\Omega t\\\sin\Omega t&\cos\Omega t\end{pmatrix}\begin{pmatrix}c_x(0)\\c_y(0)\end{pmatrix} .
$$

右边的矩阵里没有$\theta$。不管光子开始时朝哪边偏振，都用同一个矩阵。:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）是线性的，所以分量取复数时，也用它。

它和:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）是什么关系？对$t$求导，得到的正是${i\hbar\dv{}t\ket\psi=\hat H\ket\psi}$，其中

$$
\hat H=\hbar\Omega\begin{pmatrix}0&-i\\i&0\end{pmatrix},\qquad -\frac i\hbar\hat Ht=\Omega t\begin{pmatrix}0&-1\\1&0\end{pmatrix} .
$$

[矩阵指数](lesson:math.ode.matrix-exponential)（matrix exponential）那一节的例 1 算过，后面这个矩阵的指数，就是上面的转动。所以转动的矩阵等于$e^{-i\hat Ht/\hbar}$。

### 把「过一段时间」写成一个算符

别的系统也这样做。

::anchor{id="def-time-evolution-operator"}
设系统的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}$\hat H$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），不随时间变，$t$是任意实数。系统的:term[时间演化算符]{id="physics.quantum-mechanics.time-evolution-operator"}（time evolution operator）记作${\hat U(t)=e^{-i\hat Ht/\hbar}}$，分两种情形规定。（1）状态空间是有限维时，它是$-\frac{it}\hbar\hat H$的[矩阵指数](lesson:math.ode.matrix-exponential#def-matrix-exponential)。（2）状态空间是无穷维，但$\hat H$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）$\ket{e_n}$可以选成正交规范基（orthonormal basis）时，记所属的能量是$E_n$，规定${\hat U(t)=\sum_ne^{-iE_nt/\hbar}\ket{e_n}\bra{e_n}}$，作用在矢量上以后，和按长度收敛。

读法：把状态按能量拆开，第$n$项乘上$e^{-iE_nt/\hbar}$，再合起来。

为什么两种情形用同一个记号：有限维时，也有能量的本征态组成的基。在$\ket{e_n}$上，$\hat H^k$就是乘$E_n^k$。级数逐项相加，得到的倍数正是$e^{-iE_nt/\hbar}$。所以有限维时，两种规定是一回事。

无穷维时，为什么不照级数规定？级数里有$\hat H^2$、$\hat H^3$，要连着作用任意多次，许多状态受不了。

拿宽$a$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）来看，取${\psi=Nx(a-x)}$，$N$是:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的常数。它在墙上是 0，$\hat H$可以作用一次，得到常数$\frac{\hbar^2N}m$。这个常数在墙上不是 0，不在$\hat H$的定义域（domain）里，不能再作用。

按本征态展开就没有这个麻烦。每一项只乘一个模是 1 的数，对每个状态都收敛。

边界情况：不受力的:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}（free particle）没有能归一化的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，两种规定都用不上。这时把状态拆成[各个波数的成分](lesson:physics.quantum-mechanics.uncertainty-wave-packets#def-wavenumber-components)，求和换成积分。波数（wave number）为$k$的成分，能量是$\frac{\hbar^2k^2}{2m}$，就乘上$e^{-i\hbar k^2t/(2m)}$。

这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。后面用到自由粒子、受恒力的粒子时，也照这句话办。

::anchor{id="thm-evolution-solution"}
定理：设状态空间是有限维的，$\hat H$是厄米算符，不随时间变，其间没有测量。那么从$\ket{\psi(0)}$出发，一般的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}只有一个解，就是${\ket{\psi(t)}=\hat U(t)\ket{\psi(0)}}$。

:::proof
**证明**：方程可以写成${\dv{}t\ket\psi=-\frac i\hbar\hat H\ket\psi}$，右边是一个不随时间变的矩阵乘$\ket\psi$。由[用矩阵指数写出的解](lesson:math.ode.matrix-exponential#thm-exp-solution)，它从$\ket{\psi(0)}$出发只有一个解，就是$e^{-i\hat Ht/\hbar}\ket{\psi(0)}$。
:::

读法：把现在的状态交给$\hat U(t)$，它还给你过了$t$以后的状态。不管开始是什么状态，都用同一个$\hat U(t)$。

无穷维时，状态是有限个定态的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition），逐项代进方程就看得出，$\hat U(t)\ket{\psi(0)}$仍是解。别的状态，照[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well#thm-well-evolution)那一节的办法，当作前$N$项的极限来用。

### 它不改变长短和夹角

糖水里的转动，不改变箭头的长短，也不改变两支箭头的夹角。一般的$\hat U(t)$也是这样。说清它要先有一个记号。

::anchor{id="def-adjoint"}
设:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$对状态空间的每个矢量都能作用。如果算符$\hat A^\dagger$对任意两个矢量都满足${\braket{\hat A^\dagger\phi}\psi=\braket\phi{\hat A\psi}}$，它就叫作$\hat A$的共轭转置（conjugate transpose），物理书上又叫厄米共轭（Hermitian conjugate）。

读法：在内积里，把$\hat A$从右边挪到左边，要换成$\hat A^\dagger$。

$\dagger$这个记号是第一次用，东西是旧的。有限维时，取一组正交规范基，$\hat A^\dagger$的矩阵就是把$\hat A$的矩阵各元素取共轭，再转置。[复内积空间那一节](lesson:math.linear-algebra.hermitian-unitary#def-hermitian)用的是另一个记号。

为什么要它：:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}挪过去不用改，有限维时就是${\hat A^\dagger=\hat A}$。$\hat U(t)$挪过去变成什么，得先有个名字才好说。有两条规则常用：

$$
(\hat A\hat B)^\dagger=\hat B^\dagger\hat A^\dagger,\qquad (c\hat A)^\dagger=c^*\hat A^\dagger .
$$

前一条把次序倒过来：$\hat A$在外层，先挪走。后一条是因为左边的常数要取共轭。

边界情况：$\hat x$、$\hat p$不是对每个矢量都能作用，这里不给它们写$\dagger$。它们厄米，直接挪就行。

::anchor{id="def-unitary-operator"}
设算符$\hat U$对状态空间的每个矢量都能作用，又有共轭转置$\hat U^\dagger$。如果${\hat U^\dagger\hat U=1}$，${\hat U\hat U^\dagger=1}$，$\hat U$就叫作:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}（unitary operator），物理书上常叫幺正算符。

读法：$\hat U^\dagger$就是$\hat U$的逆，把它做的事倒着做一遍。

为什么单独起名：两个状态各作用一次$\hat U$，内积不变，

$$
\braket{\hat U\phi}{\hat U\psi}=\braket\phi{\hat U^\dagger\hat U\psi}=\braket\phi\psi .
$$

所以长短、夹角都不变。

边界情况：有限维时，它就是[酉矩阵](lesson:math.linear-algebra.hermitian-unitary#def-unitary)（unitary matrix），两条里有一条就够。

无穷维时，两条都要。例如规定$\hat S$把:term[谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}（quantum harmonic oscillator）的每个$\psi_n$变成$\psi_{n+1}$。它保持内积，${\hat S^\dagger\hat S=1}$，可是没有哪个状态变成$\psi_0$。所以${\hat S\hat S^\dagger\ne1}$，它倒不回去。

::anchor{id="thm-evolution-unitary"}
定理：设$\hat H$是厄米算符，不随时间变。状态空间是有限维的，或者$\hat H$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}可以选成正交规范基。那么对任意实数$s$、$t$，（1）${\hat U(s+t)=\hat U(s)\hat U(t)}$。（2）${\hat U(t)^\dagger=\hat U(-t)}$，$\hat U(t)$是酉算符。

:::proof
**证明**：先看有限维。指数里的两个矩阵都是$\hat H$的倍数，彼此对易，由[矩阵指数的性质](lesson:math.ode.matrix-exponential#thm-matrix-exponential)的（2）得到（1）。

再看（2）。对任意方阵$A$，都有${(e^A)^\dagger=e^{A^\dagger}}$。因为${(A^k)^\dagger=(A^\dagger)^k}$，级数的部分和可以逐项取共轭转置。共轭转置只是把各个数取共轭、换位置，所以部分和的极限也跟着换。

取${A=-\frac{it}\hbar\hat H}$。$\hat H$厄米，前面的系数取共轭，得到${A^\dagger=\frac{it}\hbar\hat H}$。所以${\hat U(t)^\dagger=\hat U(-t)}$。由（1），${\hat U(-t)\hat U(t)=\hat U(0)=1}$，次序换过来也一样。

无穷维时，用本征态作基。先后走两段时间，$\ket{e_n}$得到的两个相位相乘，正是$e^{-iE_n(s+t)/\hbar}$。这是（1）。两个矢量的分量记作$\phi_n$、$\psi_n$，那么

$$
\braket{\hat U(-t)\phi}\psi=\sum_n\bigl(e^{iE_nt/\hbar}\phi_n\bigr)^*\psi_n=\sum_n\phi_n^*\,e^{-iE_nt/\hbar}\psi_n=\braket\phi{\hat U(t)\psi} ,
$$

所以${\hat U(t)^\dagger=\hat U(-t)}$。余下的和有限维一样。
:::

读法：先走$t$再走$s$，和一次走$s+t$一样。往回走同样长的时间，就回到出发的状态。

[内积不变的那条定理](lesson:physics.quantum-mechanics.time-evolution#thm-inner-product-preserved)也管$\hat H$随时间变的情形，但是只比较两个解。这里多说了一句：每个状态都倒得回去。

边界情况有两条：

- 要没有测量。测量时，不同的状态可以落到同一个本征态上，倒不回去，不是酉算符。
- $\hat H$要厄米。否则长度会变，见[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)第 5 题的衰变。

### $\hat H$随时间变时

糖水的浓度要是一路在变，$\Omega$就随时间变。这时转过的总角度，是把每一小段转过的角加起来。

::anchor{id="def-evolution-varying"}
设状态空间是有限维的，$\hat H(t)$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，随时间连续地变。没有测量时，把每个$\ket{\psi(0)}$变成$\ket{\psi(t)}$的:term[算符]{id="physics.quantum-mechanics.operator"}，仍叫:term[时间演化算符]{id="physics.quantum-mechanics.time-evolution-operator"}，仍记作$\hat U(t)$。它是方程${i\hbar\dv{}t\hat U=\hat H(t)\hat U}$满足${\hat U(0)=1}$的那一个解，是:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}。

读法：让每个基矢各自照:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}变，把得到的矢量排成各列，就是$\hat U(t)$。[这样的解总有，也只有一个](lesson:math.ode.first-order-systems#thm-linear-system-space)。内积不变，所以它是酉的。

为什么另外写一条：$\hat H$随时间变时，$e^{-i\hat Ht/\hbar}$里的$\hat H$该取哪一刻的，说不清。

边界情况：如果任意两个时刻的$\hat H$都对易，就可以写成${e^{-\frac i\hbar\int_0^t\hat H(t')\,\dd t'}}$。变浓度的糖水就是这样，各处的$\hat H$只差一个倍数。不对易时，这样写一般是错的，[矩阵指数](lesson:math.ode.matrix-exponential)第 8 题说过为什么。

$\hat H$含时间时，${\hat U(s+t)=\hat U(s)\hat U(t)}$一般也不成立。现在走的$t$，和以后走的$t$，不是一回事。

### 转光，还是转偏振片

回到糖水。光出来以后，遇到一片沿$x$的:term[偏振片]{id="physics.optics.polarizer"}（polarizer）。:term[光子]{id="physics.quantum-mechanics.photon"}开始时处在$\ket{\theta_0}$，现在处在$\ket{\theta_0+\Omega t}$，通过的概率是$\cos^2(\theta_0+\Omega t)$。

换一个做法。拿掉糖水，光不转，把偏振片往回转$\Omega t$。光和偏振片的夹角，仍是${\theta_0+\Omega t}$，通过的概率也一样。只看有几成光子通过，分不出转的是哪一个。

写成式子。「通过」读 1，「没有通过」读 0，这个:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable）的:term[算符]{id="physics.quantum-mechanics.operator"}是${\hat Q=\ket x\bra x}$。它的平均就是通过的概率：

$$
\expval Q=\braket{\hat U\psi(0)}{\hat Q\hat U\psi(0)}=\mel{\psi(0)}{\hat U^\dagger\hat Q\hat U}{\psi(0)} .
$$

第一种看法，$\hat U$归状态，状态在变。第二种看法，两个$\hat U$都归$\hat Q$，状态停在$\ket{\psi(0)}$。式子没有动，动的只是把$\hat U$算在谁的账上。

第二种看法里的$\hat U^\dagger\hat Q\hat U$是什么？$\hat U^\dagger$是往回转，把$\ket x$变成$\ket{-\Omega t}$。所以它等于$\ket{-\Omega t}\bra{-\Omega t}$，正是往回转过的偏振片。

::anchor{id="def-schrodinger-picture"}
没有测量时，让系统的状态$\ket{\psi(t)}$随时间变，满足一般的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}。可观测量的算符不跟着状态变，只在问的量本身规定为随时间变时才变。这样的写法叫作:term[薛定谔绘景]{id="physics.quantum-mechanics.schrodinger-picture"}（Schrödinger picture）。

读法：状态在动，问的问题不动。前面各节用的都是它。

::anchor{id="def-heisenberg-picture"}
设系统的:term[时间演化算符]{id="physics.quantum-mechanics.time-evolution-operator"}$\hat U(t)$是:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}。没有测量时，让状态停在$\ket{\psi(0)}$不动，把可观测量$A$在$t$时刻的算符取成${\hat A_{\mathrm H}(t)=\hat U(t)^\dagger\hat A\,\hat U(t)}$，右边的$\hat A$是薛定谔绘景里$t$时刻的算符。$\hat A_{\mathrm H}(t)$能作用在$\ket\phi$上，就是说$\hat U(t)\ket\phi$在$\hat A$的定义域里。这样的写法叫作:term[海森伯绘景]{id="physics.quantum-mechanics.heisenberg-picture"}（Heisenberg picture）。

读法：从右往左念。先让状态走到$t$，在那里用$\hat A$，再退回到开始。

为什么这样取：要两种写法算出的平均对每个状态都一样，上面的算式已经给出了它。

边界情况：${t=0}$时，两种写法相同。$\hat H$不随时间变时，它和$\hat U(t)$对易，所以${\hat H_{\mathrm H}=\hat H}$，能量的算符在两种绘景里一样。

「绘景」只是记账的方法，两种绘景用的是同样的假设。

::anchor{id="thm-pictures-agree"}
定理：设$\hat U(t)$是酉算符，$\ket{\psi(0)}$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，其间没有测量，$\hat A$是$t$时刻可观测量$A$的算符。那么（1）$\hat A_{\mathrm H}(t)$也是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，和$\hat A$有同样的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）；$\ket a$是$\hat A$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}时，$\hat U(t)^\dagger\ket a$是$\hat A_{\mathrm H}(t)$的本征态，属于同一个本征值。（2）$\hat A$的本征态组成正交规范基时，$t$时刻测$A$，每个读数的概率在两种绘景里算出来一样。（3）$\ket{\psi(t)}$在$\hat A$的定义域里时，平均和标准差（standard deviation）也一样。

:::proof
**证明**：（1）设${\hat A\ket a=a\ket a}$。那么

$$
\hat A_{\mathrm H}\hat U^\dagger\ket a=\hat U^\dagger\hat A\,\hat U\hat U^\dagger\ket a=\hat U^\dagger\hat A\ket a=a\,\hat U^\dagger\ket a .
$$

反过来，$\hat A_{\mathrm H}$的本征态用$\hat U$送回去，就得到$\hat A$的本征态，所以本征值不多也不少。

再看厄米。$\hat A_{\mathrm H}$能作用的矢量，是$\hat A$的定义域整个用$\hat U^\dagger$搬过来的。$\hat U^\dagger$不改变长度，搬来的仍旧够多。把$\hat U^\dagger$挪到左边，再挪$\hat A$，再把$\hat U$挪回去，

$$
\braket\phi{\hat U^\dagger\hat A\hat U\chi}=\braket{\hat U\phi}{\hat A\hat U\chi}=\braket{\hat A\hat U\phi}{\hat U\chi}=\braket{\hat U^\dagger\hat A\hat U\phi}\chi .
$$

（2）$\hat U^\dagger$也是酉算符，把正交规范基变成正交规范基。所以$\hat A_{\mathrm H}$的本征态也组成这样的基。在每个基矢上，两种绘景里的:term[展开系数]{id="physics.quantum-mechanics.expansion-coefficient"}（expansion coefficient）是同一个数：

$$
\braket{\hat U^\dagger a}{\psi(0)}=\braket a{\hat U\psi(0)}=\braket a{\psi(t)} .
$$

概率由系数的模的平方相加，本征值又相同，所以概率相同。

（3）平均相同，是定义那里的算式。平方的平均是$\hat A_{\mathrm H}\ket{\psi(0)}$的长度的平方。这个矢量等于$\hat U^\dagger\hat A\ket{\psi(t)}$，$\hat U^\dagger$不改变长度。
:::

读法：状态往前转，和量的本征态往后转，两者的夹角一样。概率只看夹角。

开头的问题有了答案。变的是状态和要问的量之间的关系。这份变化记在状态上，还是记在算符上，随人选。

| | 薛定谔绘景 | 海森伯绘景 |
| --- | --- | --- |
| 状态 | $\ket{\psi(t)}$，用$\hat U$往前走 | 停在$\ket{\psi(0)}$ |
| 规定里没有时间的量，它的算符 | 不变 | 变成$\hat U^\dagger\hat A\hat U$ |
| 它的本征态 | 不变 | 用$\hat U^\dagger$往后走 |
| 它的本征值 | 不变 | 不变 |

边界情况有两条：

- 读数能连续地变时，例如位置，本征态不够用。改问「在不在这一段」，读数只有 1 和 0，（2）就能用。一段一段地问，整个分布都一样。
- 测量一次，两种绘景里都要换状态。$t$时刻读到$a$，海森伯绘景里的状态也要投影，投到$\hat A_{\mathrm H}(t)$的那个:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}（eigenspace）上。归一化以后，它又停住不动。

### 算符照什么方程变

状态有:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}管着。现在变的是:term[算符]{id="physics.quantum-mechanics.operator"}，它也该有一条方程。

::anchor{id="thm-heisenberg-equation"}
定理（:term[海森伯运动方程]{id="physics.quantum-mechanics.heisenberg-equation"}，Heisenberg equation of motion）：设状态空间是有限维的，$\hat H$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，不随时间变。$\hat A$的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）可以随时间变，都可导，$\pdv{\hat A}t$由它们对$t$求导得到。那么${\dv{}t\hat A_{\mathrm H}=\frac i\hbar\comm{\hat H}{\hat A_{\mathrm H}}+\hat U^\dagger\pdv{\hat A}t\hat U}$。$\hat A$不随时间变时，后一项是 0。

:::proof
**证明**：[$e^{tA}$的导数](lesson:math.ode.matrix-exponential#thm-matrix-exponential)是$Ae^{tA}$，所以${\dv{}t\hat U=-\frac i\hbar\hat H\hat U}$。${\hat U^\dagger=e^{i\hat Ht/\hbar}}$，${\dv{}t\hat U^\dagger=\frac i\hbar\hat H\hat U^\dagger}$。三个因子依次求导，次序不能换：

$$
\dv{}t\bigl(\hat U^\dagger\hat A\hat U\bigr)=\frac i\hbar\hat H\,\hat U^\dagger\hat A\hat U-\frac i\hbar\hat U^\dagger\hat A\,\hat H\hat U+\hat U^\dagger\pdv{\hat A}t\hat U .
$$

$\hat H$和$\hat U$对易，中间一项里的$\hat H$可以挪到最右边。前两项就是$\frac i\hbar(\hat H\hat A_{\mathrm H}-\hat A_{\mathrm H}\hat H)$。
:::

读法：算符变得多快，看它和$\hat H$的:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）。

在停住的$\ket{\psi(0)}$里取平均，就回到[有限维的变化率](lesson:physics.quantum-mechanics.time-evolution#thm-expectation-rate-finite)。那里说的是平均，要先挑一个状态。这里说的是算符自己，对每个状态同时成立。

边界情况有两条：

- $\hat H$随时间变时，有限维仍有同样的式子，只是对易子里的$\hat H$要换成$\hat H_{\mathrm H}$。这时$\hat H$和$\hat U$一般不对易，不能照上面那样挪过去。
- 无穷维时，照物理的办法，用在两种次序都能作用的状态上。用之前要看有没有墙。势阱里，$\hat p$和$\hat H$逐点交换，照方程写，$\hat p_{\mathrm H}$就该不变。[时间演化与守恒量](lesson:physics.quantum-mechanics.time-evolution)讲过，这样漏掉了墙的推力。

要用这条方程，得会算$\hat A_{\mathrm H}$和$\hat H$的对易子。有一条规则使它很省事。

::anchor{id="thm-heisenberg-products"}
定理：设$\hat U(t)$是:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}，下标 H 都取同一时刻，$c$是数。那么${(\hat A+c\hat B)_{\mathrm H}=\hat A_{\mathrm H}+c\hat B_{\mathrm H}}$，${(\hat A\hat B)_{\mathrm H}=\hat A_{\mathrm H}\hat B_{\mathrm H}}$，${\comm{\hat A}{\hat B}_{\mathrm H}=\comm{\hat A_{\mathrm H}}{\hat B_{\mathrm H}}}$。每个等式都对左边能作用的那些状态成立。

:::proof
**证明**：第一式展开就是。第二式在中间插进${\hat U\hat U^\dagger=1}$：

$$
\hat U^\dagger\hat A\hat B\hat U=\hat U^\dagger\hat A\,\hat U\hat U^\dagger\,\hat B\hat U=\hat A_{\mathrm H}\hat B_{\mathrm H} .
$$

第三式由前两式得到。
:::

读法：同一时刻的几个算符，加、乘、换次序，和不带 H 时一模一样。

尤其是，${\comm{\hat x}{\hat p}=i\hbar}$。$i\hbar$是一个数，夹在$\hat U^\dagger$、$\hat U$中间不变。所以每一时刻都有

$$
\comm{\hat x_{\mathrm H}(t)}{\hat p_{\mathrm H}(t)}=i\hbar .
$$

边界情况：两个算符要取同一时刻。时刻不同，中间是${\hat U(t_1)\hat U(t_2)^\dagger}$，一般不是 1，插不进去。下一块就有例子。

有的量在方程里根本不动。

::anchor{id="thm-conserved-heisenberg"}
定理：设$\hat H$、$\hat Q$都不随时间变，状态空间有一组正交规范基$\ket{e_n}$，每个基矢同时是$\hat Q$和$\hat H$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（有限维时，$Q$是:term[守恒量]{id="physics.quantum-mechanics.conserved-quantity"}（conserved quantity）就能做到）。那么每一时刻，$\hat Q_{\mathrm H}(t)$和$\hat Q$作用在每个$\ket{e_n}$上，结果都相同，简单写成${\hat Q_{\mathrm H}(t)=\hat Q}$。

证明见第 5 题。

读法：在:term[海森伯绘景]{id="physics.quantum-mechanics.heisenberg-picture"}里，守恒的量停在原处。状态也停着，读数的分布当然不变，这正是[守恒量的分布不变](lesson:physics.quantum-mechanics.time-evolution#thm-conserved-distribution)。

边界情况有两条：

- 无穷维时，只知道逐点交换，还推不出这个结论。第 5 题（3）给一个反例。
- 本征态不够用时，这条定理管不到，例如没有墙、也不受力的粒子的动量。照物理的办法，把读数分段去问，动量仍是守恒量，${\hat p_{\mathrm H}(t)=\hat p}$也仍成立，见下一块。

### 写出来，和牛顿的一样

现在取直线上的一个粒子，没有墙，势能是$V(x)$，不随时间变，$V'$连续。:term[埃伦费斯特定理]{id="physics.quantum-mechanics.ehrenfest-theorem"}（Ehrenfest theorem）的[证明](lesson:physics.quantum-mechanics.time-evolution#thm-ehrenfest)里，已经有两个:term[对易子]{id="physics.quantum-mechanics.commutator"}：

$$
\comm{\hat H}{\hat x}=-\frac{i\hbar}m\hat p,\qquad \comm{\hat H}{\hat p}=i\hbar V'(\hat x) .
$$

各处都加上 H，等式照样成立，而${\hat H_{\mathrm H}=\hat H}$。代进:term[海森伯运动方程]{id="physics.quantum-mechanics.heisenberg-equation"}，

$$
\dv{}t\hat x_{\mathrm H}=\frac{\hat p_{\mathrm H}}m,\qquad \dv{}t\hat p_{\mathrm H}=-V'(\hat x_{\mathrm H}) .
$$

$V'(\hat x_{\mathrm H})$就是${\hat U^\dagger V'(\hat x)\hat U}$。去掉帽子和下标，就是牛顿第二定律。

势能至多是二次式时，右边是$\hat x_{\mathrm H}$、$\hat p_{\mathrm H}$的一次式，解法也和经典的一样。

::anchor{id="thm-heisenberg-solutions"}
定理：质量为$m$的粒子在整条直线上运动，没有墙。（1）不受力时，${\hat p_{\mathrm H}(t)=\hat p}$，${\hat x_{\mathrm H}(t)=\hat x+\frac tm\hat p}$。（2）受恒力$F$、势能是${V=-Fx}$时，${\hat p_{\mathrm H}(t)=\hat p+Ft}$，${\hat x_{\mathrm H}(t)=\hat x+\frac tm\hat p+\frac{Ft^2}{2m}}$。（3）角频率为$\omega$的:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}，${\hat x_{\mathrm H}(t)=\hat x\cos\omega t+\frac{\hat p}{m\omega}\sin\omega t}$，${\hat p_{\mathrm H}(t)=\hat p\cos\omega t-m\omega\hat x\sin\omega t}$。

:::proof
**证明思路**：对$t$求导，三组都满足上面的方程。${t=0}$时，它们都回到$\hat x$、$\hat p$。这一步照物理的办法，把海森伯运动方程用到无穷维。

（3）可以不靠它，直接验。$\psi_n$是谐振子[归一化的定态](lesson:physics.quantum-mechanics.oscillator-ladder#thm-ladder-coefficients)，$n$从 0 起，能量是$(n+\frac12)\hbar\omega$。:term[降算符]{id="physics.quantum-mechanics.ladder-operators"}（lowering operator）$\hat a_-$把它降一级，$\hat U$、$\hat U^\dagger$各添一个相位：

$$
\hat U^\dagger\hat a_-\hat U\psi_n=e^{i(E_{n-1}-E_n)t/\hbar}\,\hat a_-\psi_n=e^{-i\omega t}\,\hat a_-\psi_n .
$$

${n=0}$时两边都是 0。同样，升算符（raising operator）$\hat a_+$多出$e^{i\omega t}$。记${\ell=\sqrt{\frac\hbar{m\omega}}}$，由${\hat x=\frac\ell{\sqrt2}(\hat a_++\hat a_-)}$，

$$
\hat x_{\mathrm H}=\frac\ell{\sqrt2}\bigl(\hat a_+e^{i\omega t}+\hat a_-e^{-i\omega t}\bigr)=\hat x\cos\omega t+\frac{\hat p}{m\omega}\sin\omega t .
$$

最后一步代入$\hat a_\pm$的规定。$\hat p_{\mathrm H}$一样算。它们对有限个$\psi_n$的:term[叠加]{id="physics.quantum-mechanics.superposition"}严格成立。
:::

读法：牛顿力学里，由开始时的位置和速度，算出以后的位置。这里由开始时的两个:term[算符]{id="physics.quantum-mechanics.operator"}，算出以后的算符。

样子一样，字母的意思不同。$\hat x$、$\hat p$是两个不对易的算符，不是两个数。把状态放进去，才得到数。

取平均，得到的和经典一样，这在埃伦费斯特定理那里见过。算符写出来还有更多用处，因为可以先平方，再取平均。拿不受力的来说，

$$
\hat x_{\mathrm H}^2=\hat x^2+\frac tm(\hat x\hat p+\hat p\hat x)+\frac{t^2}{m^2}\hat p^2 .
$$

中间两项次序不同，不能并成$2\hat x\hat p$。减去平均的平方，就得到

$$
\sigma_x^2(t)=\sigma_x^2+\frac tm\bigl(\expval{\hat x\hat p+\hat p\hat x}-2\expval x\expval p\bigr)+\frac{t^2}{m^2}\sigma_p^2 ,
$$

右边的平均和标准差，都在开始的状态里算。不必解方程，也不必知道:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）后来是什么形状。

不只是标准差，整个分布都管得到。[动量表象](lesson:physics.quantum-mechanics.momentum-space)第 7 题说，不受力时，$t$时刻的照片，是开始时${\hat x+\frac tm\hat p}$的读数的分布，那里没有证。

在:term[海森伯绘景]{id="physics.quantum-mechanics.heisenberg-picture"}里，$t$时刻的位置，算符正是它。把读数分段去问，由[两种绘景里概率相同](lesson:physics.quantum-mechanics.heisenberg-picture#thm-pictures-agree)，两个分布一样。

再看不同的时刻。不受力时，

$$
\comm{\hat x_{\mathrm H}(0)}{\hat x_{\mathrm H}(t)}=\comm{\hat x}{\hat x+\frac tm\hat p}=\frac{i\hbar t}m .
$$

它不是 0。同一个粒子，现在的位置和过一会儿的位置，像位置和动量一样不:term[相容]{id="physics.quantum-mechanics.compatible-observables"}（compatible）。这一点有什么后果，见例 2。

边界情况：势能高于二次时，方程照样写得出，却难解了。例如${V=\beta x^4}$，右边是$-4\beta\hat x_{\mathrm H}^3$，几个不对易的算符乘在一起。一般没有现成的解。

### 1925 年的那张表

::anchor{id="thm-heisenberg-matrix"}
定理：设$\hat H$、$\hat A$都不随时间变，$\hat H$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}$\ket{e_n}$组成正交规范基，能量是$E_n$，$\hat A$能作用在每个$\ket{e_n}$上。在这组基下，$\hat A$的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}是$A_{mn}$。那么$\hat A_{\mathrm H}(t)$的矩阵元是$A_{mn}e^{i(E_m-E_n)t/\hbar}$。

:::proof
**证明**：${\hat U\ket{e_n}=e^{-iE_nt/\hbar}\ket{e_n}}$。左边的$\ket{e_m}$同样多出一个因子，挪出来要取共轭：

$$
\mel{e_m}{\hat U^\dagger\hat A\hat U}{e_n}=\braket{\hat Ue_m}{\hat A\hat Ue_n}=e^{i(E_m-E_n)t/\hbar}A_{mn} .
$$
:::

读法：表里的每一格，照两个能量之差去转。主对角线上的不动。

把$\hat A$取成位置，这就是海森伯 1925 年写下的那张转动的表，见[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables)第 8 题。用今天的话说，他的写法里，状态是不动的。薛定谔第二年写出了会变的:term[波函数]{id="physics.quantum-mechanics.wave-function"}，不久又说明，两套算法给出同样的结果。

边界情况：表的样子和基有关。换一组不是$\hat H$的本征态的基，每一格一般就不再只是转动。

:term[海森伯绘景]{id="physics.quantum-mechanics.heisenberg-picture"}和经典力学对得最齐。那里有:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}（Poisson bracket），不显含时间的量$f$满足${\dv ft=\{f,H\}}$，见[泊松括号](lesson:physics.analytical-mechanics.poisson-brackets)。右边换成${\frac1{i\hbar}\comm{\hat A_{\mathrm H}}{\hat H}}$，就是:term[海森伯运动方程]{id="physics.quantum-mechanics.heisenberg-equation"}。这里只作对照，后面不用它。

还有第三种写法，叫相互作用绘景（interaction picture）。把$\hat H$拆成两部分，一部分使状态变，另一部分使:term[算符]{id="physics.quantum-mechanics.operator"}变，见[含时微扰论](lesson:physics.quantum-mechanics.time-dependent-perturbation)。

## 几何图像

![左右两幅图，都有水平的 x 轴和竖直的 y 轴。左幅标着薛定谔绘景：转光。一条水平的粗线是偏振片的方向。虚线箭头从 x 轴往上斜 20 度，是开始时的光。蓝色实线箭头斜 55 度，是出来时的光。从虚线箭头到实线箭头的弧标着 Ωt。蓝箭头和粗线之间标着 55 度。右幅标着海森伯绘景：转偏振片。蓝色实线箭头停在 20 度不动。水平的虚线是偏振片原来的方向，粗线是它现在的方向，从 x 轴往下斜 35 度，之间的弧标着 Ωt。蓝箭头和粗线之间也标着 55 度](two-pictures.svg)

蓝箭头是:term[光子]{id="physics.quantum-mechanics.photon"}的偏振状态，粗线是:term[偏振片]{id="physics.optics.polarizer"}的方向。糖水转过的角画成${35^\circ}$，比实际的大得多，是为了看得清。

左边是:term[薛定谔绘景]{id="physics.quantum-mechanics.schrodinger-picture"}，箭头往前转。右边是:term[海森伯绘景]{id="physics.quantum-mechanics.heisenberg-picture"}，粗线往后转。两边的夹角都是${55^\circ}$，光子通过的概率都是${\cos^255^\circ\approx0.33}$。

:::anim{component="function-plot"}
range: { x: [0, 12.6], y: [0, 4.2] }
functions:
  - expr: "sqrt(cos(r*x)^2 + sin(r*x)^2/r^2)"
    label: |
      位置的标准差$\sigma_x$
  - expr: "1/sqrt(r)"
    label: |
      新阱的基态有多宽
sliders:
  - name: r
    min: 0.25
    max: 2
    step: 0.05
    default: 0.5
    label: |
      新旧角频率之比$\frac{\omega_2}{\omega_1}$
:::

这是开头的离子，式子在例 1 里推。横轴（图上写作 x）是$\omega_1t$，从阱变软的那一刻量起。纵轴（图上写作 y）是位置的标准差，以原来的宽度为单位。

比值小于 1，阱变软，宽度先涨后缩，回到原样，再来一遍。比值大于 1，阱变硬，宽度先缩后涨。拖到 1，阱没有变，曲线是平的。

另一条平线是新阱:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）的宽度。曲线总是从它的一边穿到另一边，不会停在它上面。只有比值是 1 时，两条才重合。

## 例题

### 例 1　把离子阱松开一半

一个钙离子关在阱里，只看一个方向，当作:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}，每秒振动$2.00\times10^6$次。它已经冷到:term[基态]{id="physics.quantum-mechanics.ground-state"}。

现在突然把阱变软，每秒只振动$1.00\times10^6$次，阱的中心不动。变软用的时间，比$\frac1{\omega_1}$（约$0.08\,\mu\mathrm s$）短得多，这里当作一瞬间，离子的状态来不及变。

（1）原来的角频率是$\omega_1$，新的是$\omega_2$。位置的标准差以后怎样随时间变？（2）它最宽时有多宽，多久回到原来的宽度？离子的质量取$6.64\times10^{-26}\,\mathrm{kg}$，${\hbar=1.0546\times10^{-34}\,\mathrm{J\cdot s}}$。

**为什么想到这么做**：旧阱的基态不是新阱的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，拆开要无穷多项。要的只是宽度，也就是$\hat x$和$\hat x^2$的平均。让状态停住，把$\hat x$推到$t$时刻，再平方，只要在旧基态里算几个平均。

**推导**：（1）从变软的一刻算起，$\hat H$是新阱的。所以

$$
\hat x_{\mathrm H}(t)=\hat x\cos\omega_2t+\frac{\hat p}{m\omega_2}\sin\omega_2t .
$$

状态停在旧基态。它取实数值，左右对称，所以${\expval x=\expval p=0}$。平方，保持次序：

$$
\hat x_{\mathrm H}^2=\hat x^2\cos^2\omega_2t+\frac{\hat p^2}{m^2\omega_2^2}\sin^2\omega_2t+\frac{\hat x\hat p+\hat p\hat x}{m\omega_2}\sin\omega_2t\cos\omega_2t .
$$

:term[波函数]{id="physics.quantum-mechanics.wave-function"}取实数值时，${\hat x\hat p+\hat p\hat x}$的平均是 0，见[期望值与动量算符](lesson:physics.quantum-mechanics.momentum-operator)第 6 题（4）。

旧基态里，${\sigma_x^2=\frac\hbar{2m\omega_1}}$，记作$\sigma_0^2$。动能的平均是总能量的一半，$\frac14\hbar\omega_1$，所以${\expval{p^2}=\frac12m\hbar\omega_1=m^2\omega_1^2\sigma_0^2}$。代进去，

$$
\sigma_x^2(t)=\sigma_0^2\Bigl(\cos^2\omega_2t+\frac{\omega_1^2}{\omega_2^2}\sin^2\omega_2t\Bigr) .
$$

（2）原来的宽度是

$$
\sigma_0=\sqrt{\frac\hbar{2m\omega_1}}=\sqrt{\frac{1.0546\times10^{-34}}{2\times6.64\times10^{-26}\times2\pi\times2.00\times10^6}}\,\mathrm m\approx7.95\,\mathrm{nm} .
$$

$\frac{\omega_1}{\omega_2}=2$，余弦是 0 时最宽，是$\sigma_0$的 2 倍，约$15.9\,\mathrm{nm}$。新的周期是$1.00\,\mu\mathrm s$。第一次最宽在四分之一周期，也就是$0.25\,\mu\mathrm s$时。过半个周期，$0.50\,\mu\mathrm s$，又回到$7.95\,\mathrm{nm}$。

离子的中心一直不动，它的分布却像在呼吸，一胀一缩。新阱的基态宽约$11.2\,\mathrm{nm}$，离子从它的一边走到另一边，并没有安顿在那里。

算式里没有拆成定态，也没有求出新的波函数。真实的阱不严格是抛物线，变软也要花一点时间，胀缩久了会慢慢走样。

### 例 2　两次都量位置，能有多准

LIGO 用激光盯着几面镜子，看:term[引力波]{id="physics.general-relativity.gravitational-wave"}（gravitational wave）经过时它们挪动了多少。每面镜子重$40\,\mathrm{kg}$，用细丝吊着，每秒摆不到一次。

设想最简单的做法：先量一次位置，隔$10\,\mathrm{ms}$再量一次，看差了多少。这段时间比摆一次的时间短得多，细丝来不及把镜子拉回来，把镜子当作不受力的粒子。

（1）第一次量过以后，镜子处在某个状态$\ket\psi$里，这一刻记作${t=0}$。证明${\sigma_x(0)\,\sigma_x(t)\ge\frac{\hbar t}{2m}}$，$\sigma_x(0)$、$\sigma_x(t)$是这时和第二次量之前位置的标准差。（2）要这两个标准差一样小，最小是多少？

**为什么想到这么做**：要比的是两个时刻的位置。在:term[薛定谔绘景]{id="physics.quantum-mechanics.schrodinger-picture"}里，位置只有一个:term[算符]{id="physics.quantum-mechanics.operator"}，状态却有两个。:term[一般的不确定关系]{id="physics.quantum-mechanics.generalized-uncertainty-relation"}（generalized uncertainty relation）管的是一个状态，用不上。换到:term[海森伯绘景]{id="physics.quantum-mechanics.heisenberg-picture"}，就是一个状态、两个算符，正好合用。

**推导**：（1）设状态够好，下面的算符两种次序都能作用。两个算符取$\hat x_{\mathrm H}(0)$和$\hat x_{\mathrm H}(t)$。讲解里算过，它们的:term[对易子]{id="physics.quantum-mechanics.commutator"}是$\frac{i\hbar t}m$，是一个数，在哪个状态里平均都一样。由[那条定理的（2）](lesson:physics.quantum-mechanics.generalized-uncertainty#thm-generalized-uncertainty)，

$$
\sigma_x(0)\,\sigma_x(t)\ge\frac12\cdot\frac{\hbar t}m .
$$

（2）两者相等时，每一个都不小于

$$
\sqrt{\frac{\hbar t}{2m}}=\sqrt{\frac{1.0546\times10^{-34}\times0.010}{2\times40}}\,\mathrm m\approx1.1\times10^{-19}\,\mathrm m .
$$

第一次量得越准，$\sigma_x(0)$越小，动量就散得越开，镜子走到哪里越没准。第二次量之前，位置已经散开了。所以两次不能都要多准有多准。

$1.1\times10^{-19}\,\mathrm m$约是质子半径的七千多分之一。四十公斤的镜子，在这样的尺度上也要照量子力学算。

这叫标准量子极限（standard quantum limit）。这里是最简单的一种估法：镜子当作自由的，只有一面，只量两次。

LIGO 实际上一直开着光，不是只量两次。[一般的不确定关系](lesson:physics.quantum-mechanics.generalized-uncertainty)例 1 说过，光有两个量，各有起伏。一个就是要测的，频率较高时，主要是它的起伏在妨碍读数。另一个的起伏，使光推镜子的力忽大忽小，频率低时，镜子被它推得乱动。

光越强，前一种妨碍越小，后一种越大。两者一样大时最省，算出的极限和这里同一个量级。

上面的式子管的是一种做法：镜子当作不受力的，两次都量位置。是不是怎样量都躲不开这个极限，见第 8 题。

## 常见误区

- 「:term[海森伯绘景]{id="physics.quantum-mechanics.heisenberg-picture"}里状态不变，所以什么也没有发生。」状态不变，要问的量在变。例 1 的离子，状态一直停在旧阱的:term[基态]{id="physics.quantum-mechanics.ground-state"}，宽度照样一胀一缩。要看有没有事情发生，得看概率，不能只看状态。
- 「$\hat x_{\mathrm H}(t)$就是$t$时刻粒子的位置。」它是:term[算符]{id="physics.quantum-mechanics.operator"}，不是一个数。许多个同样准备的粒子，在$t$时刻各量一次，读数一般各不相同。$\hat x_{\mathrm H}(t)$和状态合在一起，给出读数怎样分布。
- 「状态乘上$\hat U$往前走，所以算符该写成$\hat U\hat A\hat U^\dagger$。」$\hat A$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}这样会变成$\hat U\ket a$，跟着状态一起往前走。好比光转多少，:term[偏振片]{id="physics.optics.polarizer"}也同向转多少，夹角永远不变。状态停住时，算符要往回走，所以$\hat U^\dagger$写在左边。
