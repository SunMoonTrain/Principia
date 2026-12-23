---
id: physics.quantum-mechanics.time-evolution
title: |
  时间演化与守恒量
goal: |
  会用$\dv{}{t}\expval{Q}=\frac{i}{\hbar}\expval{\comm{H}{Q}}$判断守恒量，并推出埃伦费斯特定理。
prerequisites: [physics.quantum-mechanics.generalized-uncertainty]
minutes: 118
summary: |
  不测量时，守恒量各读数的概率不变，平均动量的变化率是平均力。
status: reviewed
---

## 这一节要回答的问题

老式的示波器里有一只抽成真空的玻璃管，叫作示波管（cathode-ray tube）。电子从枪里射出来，穿过两块偏转板，打在屏上，成为一个亮点。

工程师要算亮点落在哪里，用的是牛顿第二定律，从来不必解:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）。电子明明是波，为什么这样算也对？

## 讲解

### 没有$x$的系统怎样变

[希尔伯特空间与狄拉克符号](lesson:physics.quantum-mechanics.hilbert-space)例 2 里，一个电子在左、右两个量子点（quantum dot）之间来回。它是一个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system），状态只是两个复数，$\ket L$、$\ket R$上各有一个。

这里没有$x$，写不出对$x$的导数。可是状态照样在变，要有一条方程管它。

[定态](lesson:physics.quantum-mechanics.stationary-states#def-hamiltonian-operator)那一节把:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）的方程写成了${i\hbar\pdv\Psi t=\hat H\Psi}$。这个写法里看不见$x$。换一个系统，把$\hat H$换成那个系统的总能量就行。

::anchor{id="def-general-schrodinger"}
假设：设一个系统没有在被测量，它的能量由:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）$\hat H$给出，外界对它的影响也都写在$\hat H$里。$\hat H$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），可以随时间变。那么系统的状态$\ket{\psi(t)}$满足${i\hbar\dv{}t\ket\psi=\hat H\ket\psi}$。这是:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}的一般写法。

读法：$\hat H$作用在此刻的状态上，得到的矢量定下状态此刻怎样变。

左边是对矢量求导。两个时刻的矢量相减，除以时间差，再让时间差趋于 0。「趋于」是说，和极限相差的那个矢量，长度趋于 0。

为什么这样规定：一个粒子在直线上时，${\hat H=\frac{\hat p^2}{2m}+V}$，得到的就是原来的方程。两能级系统里，$\hat H$是一个二阶的厄米矩阵。左右两边的分量记作$c_{\mathrm L}$、$c_{\mathrm R}$。两个点里的能量一样高时，方程就是

$$
i\hbar\dv{}t\begin{pmatrix}c_{\mathrm L}\\c_{\mathrm R}\end{pmatrix}=\begin{pmatrix}\varepsilon_0&-A\\-A&\varepsilon_0\end{pmatrix}\begin{pmatrix}c_{\mathrm L}\\c_{\mathrm R}\end{pmatrix} .
$$

$A$不是 0，右边的分量就会漏到左边来，左边的也会漏过去。它和原来的方程一样是假设，要由实验检验。

边界情况有两条：

- 状态要在$\hat H$的定义域（domain）里，右边才写得出来。有限维时总在。无穷维时，不在里面的状态，照物理的办法当作极限来用，见[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well#thm-well-evolution)。
- 「厄米」不能丢。粒子会衰变，又只写还没衰变的那一部分时，方程里的$\hat H$就不厄米，见[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)第 5 题。

### 内积不随时间变

::anchor{id="thm-inner-product-preserved"}
定理（内积不变）：设$\ket{\phi(t)}$、$\ket{\psi(t)}$满足同一个一般的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，方程里的$\hat H$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，可以随时间变。又设在所考虑的时间里，两者一直在$\hat H$的定义域里。那么$\braket{\phi(t)}{\psi(t)}$不随时间变。

:::proof
**证明**：内积照乘积的法则求导。$\ket\psi$的导数是$-\frac i\hbar\hat H\ket\psi$。写在左边的$\ket\phi$要取共轭，$-i$变成$i$。所以

$$
\dv{}t\braket\phi\psi=\frac i\hbar\braket{\hat H\phi}\psi-\frac i\hbar\braket\phi{\hat H\psi} .
$$

$\hat H$厄米，可以从一边挪到另一边，两项抵消，得 0。
:::

读法：所有的状态一齐变，彼此的长短、夹角都不变。

由它立刻得出三件事：

- 取${\phi=\psi}$，长度不变。开头:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）了，以后一直是归一化的。[总概率不变](lesson:physics.quantum-mechanics.schrodinger-equation#thm-total-probability)是它的特例。
- 两个解要是在某一刻相同，差的长度就是 0，以后也一直是 0。所以以后的状态，完全由现在的状态定下。
- 不正交的两个状态，不管一起变多久，仍旧不正交。

第三件是[测量与统计诠释](lesson:physics.quantum-mechanics.measurement#thm-distinguish-states)欠下的。那里证过，只测一次就保证分得清的，只有正交的两个状态。先让系统变一阵再测，为什么也帮不了忙，那里没有证。现在补上了。

边界情况：两个状态要用同一个$\hat H$。一个放在磁场里，一个不放，内积一般就会变。测量时的突变不照这个方程走，这条定理也管不到。

$\hat H$不随时间变时，有限维的解可以直接写出来。

::anchor{id="thm-energy-basis-evolution"}
定理：设状态空间是有限维的，$\hat H$不随时间变，$\ket{e_n}$是$\hat H$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）组成的正交规范基（orthonormal basis），能量是$E_n$。如果${\ket{\psi(0)}=\sum_nc_n\ket{e_n}}$，那么${\ket{\psi(t)}=\sum_nc_ne^{-iE_nt/\hbar}\ket{e_n}}$，而且一般的薛定谔方程只有这一个解。

:::proof
**证明**：代进去，左右两边的每一项都多出因子$E_n$，相等。只有一个解，是上面第二件事。
:::

读法：先按能量拆开，每一项各转各的。样子和[定态的叠加](lesson:physics.quantum-mechanics.stationary-states#thm-general-solution)一样，那里管的是直线上的粒子。

### 平均值变得多快

工程师关心的是电子平均落在哪里。不管哪个量，平均值变得多快，都由$\hat H$给出。

::anchor{id="thm-expectation-rate"}
定理（平均值的变化率）：设$\hat Q$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，不随时间变。$\ket{\psi(t)}$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，满足一般的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，一直在$\hat H$和$\hat Q$两者的定义域里，$\hat Q\ket{\psi(t)}$又随时间连续地变。那么（1）${\dv{}t\expval Q=\frac i\hbar\bigl(\braket{\hat H\psi}{\hat Q\psi}-\braket{\hat Q\psi}{\hat H\psi}\bigr)}$。（2）如果$\hat Q\ket\psi$又在$\hat H$的定义域里，$\hat H\ket\psi$又在$\hat Q$的定义域里，那么${\dv{}t\expval Q=\frac i\hbar\expval{\comm{\hat H}{\hat Q}}}$，这里${\comm{\hat H}{\hat Q}=\hat H\hat Q-\hat Q\hat H}$是:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）。

:::proof
**证明**：（1）此刻的状态记作$\ket\psi$。过了时间$s$，状态记作$\ket{\psi_s}$，两者之差记作$\ket{\Delta}$。$\hat Q$厄米，所以

$$
\braket{\psi_s}{\hat Q\psi_s}-\braket\psi{\hat Q\psi}=\braket\Delta{\hat Q\psi_s}+\braket{\hat Q\psi}\Delta .
$$

两边除以$s$，让$s$趋于 0。$\frac1s\ket\Delta$趋于$-\frac i\hbar\hat H\ket\psi$。$\hat Q\ket{\psi_s}$趋于$\hat Q\ket\psi$，这里用到了「连续地变」。右边的极限就是（1）。

（2）这时两个:term[算符]{id="physics.quantum-mechanics.operator"}（operator）都可以从左边挪到右边。两项成了$\mel\psi{\hat H\hat Q}\psi$和$\mel\psi{\hat Q\hat H}\psi$。
:::

读法：$\expval Q$变得多快，看两个算符换了先后，结果平均差多少。

多要的一条，是$\hat Q\ket{\psi(t)}$随时间连续地变。「连续」也按差的长度来说。设状态是有限个:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition），每个定态都在$\hat Q$的定义域里。$\hat Q$可以逐项作用，每一项只多乘一个时间因子，这一条就满足。

别的状态要逐个问题去查。这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。

有限维时，没有这些麻烦，$\hat Q$随时间变也不要紧。

::anchor{id="thm-expectation-rate-finite"}
定理（有限维的变化率）：设状态空间是有限维的，$\hat Q$是厄米算符，它的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）可以随时间变，都可导。$\ket{\psi(t)}$已经归一化，满足一般的薛定谔方程。那么${\dv{}t\expval Q=\frac i\hbar\expval{\comm{\hat H}{\hat Q}}+\expval{\pdv{\hat Q}t}}$，$\pdv{\hat Q}t$由$\hat Q$的各个矩阵元对$t$求导得到。

:::proof
**证明**：每个矢量都在定义域里。$\hat Q\ket\psi$的分量是有限项之和，自然连续。所以$\hat Q$不随时间变时，[平均值的变化率](lesson:physics.quantum-mechanics.time-evolution#thm-expectation-rate)的（2）可以用。$\hat Q$随时间变时，照乘积的法则，再加上它自己的导数那一项。
:::

读法：平均值会变，有两个来源。一个是状态在变，一个是问的量本身在变。

无穷维、$\hat Q$又随时间变时，也照样加上后一项来用。

### 势阱里，对易子漏掉了墙

为什么（1）和（2）要分开写？看宽$a$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）。阱里${V=0}$，$\hat H$只是对$x$求两次导，再乘一个常数。它和$\hat p$谁先谁后，在阱里的每一点，结果都一样。

照（2）写，$\comm{\hat H}{\hat p}$是 0，$\expval p$就该一直不变。可是把$\psi_1$、$\psi_2$各一半:term[叠加]{id="physics.quantum-mechanics.superposition"}起来，粒子就在阱里左右来回晃。平均位置在动，平均动量不会总是同一个数。

毛病出在条件上。$\hat H$的定义域里，只有在墙上是 0 的函数。$\psi$在墙上是 0，$\hat p\psi$是$-i\hbar\psi'$，在墙上一般不是 0。它不在$\hat H$的定义域里，（2）不能用。

（1）只要各作用一次，照样能用。设$\psi$是有限个:term[定态]{id="physics.quantum-mechanics.stationary-state"}的叠加，别的条件就都满足。先算一项：

$$
\braket{\hat H\psi}{\hat p\psi}=\int_0^a\Bigl(-\frac{\hbar^2}{2m}\psi''\Bigr)^*(-i\hbar\psi')\,\dd x=\frac{i\hbar^3}{2m}\int_0^a(\psi'')^*\psi'\,\dd x .
$$

另一项是它的共轭。相减，再乘$\frac i\hbar$，被积函数正好凑成一个导数：

$$
\dv{}t\expval p=-\frac{\hbar^2}{2m}\int_0^a\bigl(|\psi'|^2\bigr)'\,\dd x=\frac{\hbar^2}{2m}|\psi'(0)|^2-\frac{\hbar^2}{2m}|\psi'(a)|^2 .
$$

前一项是左墙把粒子往右推的力，后一项是右墙往左推的。处在$\psi_n$里，两项都是$\frac{2E_n}a$，抵消了。[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)第 8 题从推墙做功算出的，正是这个力。

$\psi_1$、$\psi_2$各一半、开始时步调一致的那个状态，两项一般不能抵消。代进去算，

$$
\dv{}t\expval p=\frac{8E_1}a\cos\frac{(E_2-E_1)t}\hbar .
$$

所以:term[对易子]{id="physics.quantum-mechanics.commutator"}漏掉了墙的力，（1）没有漏。逐点求导，看不见墙上发生的事。[一般的不确定关系](lesson:physics.quantum-mechanics.generalized-uncertainty)里，圆环上的位置和动量也是这样，那里看不见的是接头。

### 守恒量

有的量，不管从哪个状态出发，都不随时间变。由变化率的公式，这样的量该和$\hat H$交换得动。可是刚才看到，在无穷维里，逐点交换还不够。

[一般的不确定关系](lesson:physics.quantum-mechanics.generalized-uncertainty#def-compatible-observables)讲过两个量怎样才算:term[相容]{id="physics.quantum-mechanics.compatible-observables"}（compatible），那里已经把有限维和无穷维分开。这里直接用它。

::anchor{id="def-conserved-quantity"}
设:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable）$Q$的:term[算符]{id="physics.quantum-mechanics.operator"}$\hat Q$不随时间变，在每一时刻，$Q$又都和系统的能量相容。这样的$Q$叫作这个系统的:term[守恒量]{id="physics.quantum-mechanics.conserved-quantity"}（conserved quantity）。状态空间是有限维时，这就是要求$\hat Q$和每一时刻的$\hat H$对易（commute）。无穷维时，不能只看两者交换不交换，要照相容的定义，去找共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}组成的正交规范基，本征态不够用就把读数分段去问。

读法：守恒量就是和能量相容的量。

为什么无穷维时不能只看交换：还是那个势阱，问粒子在不在左边四分之一。那一节讲过，凡是两种次序都能作用的状态，这个问法的算符和$\hat H$都交换。可是$\psi_1$、$\psi_2$各一半时，粒子落在左边四分之一的概率，在约 0.02 和 0.32 之间来回变。它不该叫守恒量，照上面的定义也不是。

势阱里的动量也不是守恒量，虽然$\hat p$和$\hat H$在阱里逐点交换。不满足的是和能量相容这一条。$\hat H$的本征态是一条条正弦$\psi_n$，能量各不相同，$\hat p$把它们变成余弦，不再是原来的倍数。所以两者连一个共同的本征态也没有。

动量在阱里没有够用的本征态，照定义，还要把它的读数分段去问。能量是$E_n$的状态，只有$\psi_n$的倍数。两者要是相容，共同的基里就得有$\psi_n$。所以处在$\psi_n$里时，动量落没落在某一段，就该是确定的。

可是$\psi_n$里，动量的平均是 0，平方的平均是$2mE_n$，读数是散开的。前面算出$\expval p$会变，和这里对得上。

边界情况有三条：

- $\hat H$不随时间变时，能量和自己相容，所以能量是守恒量。这就是量子力学里的能量守恒（conservation of energy）。
- $\hat H$随时间变时，能量一般不守恒。有限维时，由[变化率的公式](lesson:physics.quantum-mechanics.time-evolution#thm-expectation-rate-finite)，${\dv{}t\expval H=\expval{\pdv{\hat H}t}}$。活塞推气体、外来的光照原子，都是这一种。
- 不受力的粒子，动量和能量都没有本征态，要分段问。能量就是$\frac{p^2}{2m}$，动量的读数落在哪里，能量的也跟着定了。所以每一对问题都相容，动量是守恒量。

::anchor{id="thm-conserved-distribution"}
定理（守恒量的分布不变）：设$\hat Q$不随时间变，每一时刻都有$\hat Q$和$\hat H$共同的本征态，组成状态空间的正交规范基（有限维时，$Q$守恒就能做到）。系统的状态$\ket{\psi(t)}$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，满足一般的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，一直在$\hat H$的定义域里，其间没有测量。那么不论从哪个状态出发，$Q$的每个读数的概率都不随时间变。读数的平均和标准差（standard deviation），开始时算得出来的，也就一直不变。

:::proof
**证明**：取$\hat Q$的一个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）$q$。把一个矢量投影到$q$的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}（eigenspace）上，这个算符记作$\hat P_q$。读数是$q$的概率，就是$\expval{P_q}$。

投影对每个矢量都能作用，是厄米的，又不会把矢量变长。所以$\hat P_q\ket{\psi(t)}$随时间连续地变，变化率定理的（1）可以用。

取这一时刻共同的基$\ket{e_n}$，所属的本征值是$q_n$、$E_n$。记${c_n=\braket{e_n}\psi}$，那么$\hat H\ket\psi$的分量是$E_nc_n$。$\hat P_q\ket\psi$只留下${q_n=q}$的分量。所以

$$
\braket{\hat H\psi}{\hat P_q\psi}=\sum_{q_n=q}E_n|c_n|^2 .
$$

它是实数，减去自己的共轭得 0，变化率是 0。平均和标准差由这些概率算出，也跟着不变。
:::

读法：守恒量的整个分布停在原处，不只是平均值。

读数能连续地变时，把「读数是$q$」换成「读数落在某一段」，同样的结论照物理的办法用。例如不受力的粒子，动量落在任何一段里的概率都不变。

哪些量守恒，常常由系统的对称看得出来，见[对称性与守恒量](lesson:physics.quantum-mechanics.symmetries)。

### 碰巧不变，不等于守恒

$\hat H$不随时间变，系统处在能量为$E$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}里。这时${\ket{\psi(t)}=e^{-iEt/\hbar}\ket{\psi(0)}}$，只差一个常数相位，始终是同一个状态。

所以在这样的:term[定态]{id="physics.quantum-mechanics.stationary-state"}里，:term[可观测量]{id="physics.quantum-mechanics.observable"}的:term[算符]{id="physics.quantum-mechanics.operator"}只要不随时间变，读数的分布就不变。守恒的是这样，不守恒的也是这样。处在势阱的$\psi_1$里，粒子落在左边四分之一的概率也停在原处。

可见只盯着一个状态，看到$\expval Q$不变，断定不了$Q$守恒。守恒说的是每一个状态。

有限维时，要是$\expval Q$在每个状态里都不变，就可以倒推。$i\comm{\hat H}{\hat Q}$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，它的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}就是它在自己本征态里的平均。现在每个状态里的平均都是 0，本征值就全是 0，它把每个矢量都变成零矢量。所以$\hat Q$和$\hat H$对易。

### 平均动量和平均的力

现在回到直线上的粒子，$Q$依次取位置和动量。

::anchor{id="thm-ehrenfest"}
定理（:term[埃伦费斯特定理]{id="physics.quantum-mechanics.ehrenfest-theorem"}，Ehrenfest theorem）：设一个粒子在整条直线上运动，没有墙，势能$V(x,t)$取实数值，对$x$的导数$V'$连续。对$\hat x$和$\hat p$，[平均值的变化率](lesson:physics.quantum-mechanics.time-evolution#thm-expectation-rate)那条定理的条件都满足，（2）另外要的两条也满足。那么${\dv{}t\expval x=\frac{\expval p}m}$，${\dv{}t\expval p=-\expval{V'}}$。

:::proof
**证明**：[期望值与动量算符](lesson:physics.quantum-mechanics.momentum-operator)第 6 题（1）给出了两个:term[对易子]{id="physics.quantum-mechanics.commutator"}，${\comm{\hat x}{\hat p^2}=2i\hbar\hat p}$，${\comm{V}{\hat p}=i\hbar V'}$。势能和位置都是乘法，对易。动能和动量都是求导，也对易。所以

$$
\comm{\hat H}{\hat x}=\frac1{2m}\comm{\hat p^2}{\hat x}=-\frac{i\hbar}m\hat p,\qquad
\comm{\hat H}{\hat p}=\comm V{\hat p}=i\hbar V' .
$$

各乘$\frac i\hbar$，再取平均，就是要证的两式。
:::

读法：平均位置的速度，是平均动量除以质量。平均动量的变化率，是平均的力。前一式由[概率流](lesson:physics.quantum-mechanics.momentum-operator#thm-mean-velocity)推过，后一式是新的。1927 年，埃伦费斯特（Paul Ehrenfest）发表了它们。

$V$光滑，:term[波函数]{id="physics.quantum-mechanics.wave-function"}也光滑、在远处又降得够快时，这些条件一般都满足，这里不证。

边界情况：

- 有墙时，后一式还要加上墙的推力，像上面的势阱那样。$V$有跳跃时，那一点的$V'$不存在，也要回到变化率定理的（1），逐段去算。
- 粒子处在:term[定态]{id="physics.quantum-mechanics.stationary-state"}里，$\expval p$不变，所以平均的力是 0。有墙时，墙的推力要算在内。

后一条解开了[动量表象](lesson:physics.quantum-mechanics.momentum-space)第 2 题留下的疑问。那里的粒子受着力，动量的分布却一直不变。现在可以说准了：有的地方往左推，有的地方往右推，照概率平均下来，正好抵消。

### 它还不是牛顿第二定律

把平均位置记作${\bar x=\expval x}$。牛顿第二定律要是对它成立，右边该是${-V'(\bar x)}$，也就是平均位置那一点的力。:term[埃伦费斯特定理]{id="physics.quantum-mechanics.ehrenfest-theorem"}右边是$-\expval{V'}$，要先在各处算出力，再照$|\psi|^2$平均。先平均再代入，和先代入再平均，一般不是一个数。

有一类势能，两者正好相等。

::anchor{id="thm-classical-center"}
定理：设埃伦费斯特定理的条件都满足，又设在每一时刻，$V$都是$x$的至多二次的多项式，系数随时间连续地变。那么$\expval x$和一个经典质点走得完全一样。这个质点的质量是$m$，在同样的势能里，从同样的平均位置、以速度$\frac{\expval p}m$出发。

:::proof
**证明**：这时${V'=b+cx}$，两个系数和$x$无关。所以${\expval{V'}=b+c\expval x=V'(\bar x)}$。把两式合起来，得${m\dv{^2\bar x}{t^2}=-V'(\bar x)}$，正是经典质点的方程。它是线性的，系数随时间连续地变，开始时的位置和速度给定，[解就只有一个](lesson:math.ode.second-order-linear#thm-existence-linear)。
:::

读法：不受力、受匀强的力、受弹簧的力，都在里面。:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet）有多宽、是什么形状，都不影响中心怎样走。

别的势能，就看波包有多窄。在$\bar x$附近把力展开，

$$
V'(x)=V'(\bar x)+V''(\bar x)(x-\bar x)+\frac12V'''(\bar x)(x-\bar x)^2+\cdots .
$$

照$|\psi|^2$平均。中间一项的平均是 0，平方项的平均是$\sigma_x^2$，$\sigma_x$是位置的标准差。于是

$$
\expval{V'}\approx V'(\bar x)+\frac12V'''(\bar x)\,\sigma_x^2 .
$$

这里略去了三次以上的项。$V'''$在整个波包的范围里变化不大时，才可以略。严格的上界见第 5 题。

画出力随位置变化的曲线。设要隔开约$L$那么远，它才弯得明显。最后一项和通常大小的力相比，大约是$\bigl(\frac{\sigma_x}L\bigr)^2$。曲线是直线时，这一项是 0，$L$算作无穷大。

波包比$L$窄得多，中心就几乎照牛顿第二定律走。

开头的问题有了答案。示波管里的电场，要隔几毫米、几厘米才变，电子的波包比这窄得多。工程师用牛顿第二定律，差别小到测不出来，例 1 去算。

边界情况：波包往往会散宽。力的曲线是弯的，波包又宽到和$L$差不多时，中心一般就不再照经典的路线走。处在:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）的氢原子，电子铺开的范围就和原子一样大，也就没有轨道可说。

### 能量散开多少，变得多快

:term[一般的不确定关系]{id="physics.quantum-mechanics.generalized-uncertainty-relation"}（generalized uncertainty relation）里，两个量可以任取。取一个是能量，另一个是$Q$，右边出现的正好是$\expval Q$的变化率。

::anchor{id="thm-energy-time"}
定理（:term[能量-时间不确定关系]{id="physics.quantum-mechanics.energy-time-uncertainty"}，energy–time uncertainty relation）：设$\hat Q$不随时间变，平均值的变化率那条定理（1）的条件都满足，并且此刻${\dv{}t\expval Q\ne0}$。记${\tau_Q=\sigma_Q\Big/\Bigl|\dv{}t\expval Q\Bigr|}$，$\sigma_Q$、$\sigma_H$是$Q$和能量此刻的标准差。那么${\sigma_H\tau_Q\ge\frac\hbar2}$。

:::proof
**证明**：在[不确定关系的（1）](lesson:physics.quantum-mechanics.generalized-uncertainty#thm-generalized-uncertainty)里取$\hat H$、$\hat Q$，它只要各作用一次。右边正是变化率公式里的那个差：

$$
\sigma_H\sigma_Q\ge\frac12\Bigl|\braket{\hat H\psi}{\hat Q\psi}-\braket{\hat Q\psi}{\hat H\psi}\Bigr|=\frac\hbar2\Bigl|\dv{}t\expval Q\Bigr| .
$$

两边除以$\bigl|\dv{}t\expval Q\bigr|$。
:::

读法：$\tau_Q$是照此刻的快慢，$\expval Q$挪动一个标准差要的时间。挪得比标准差小得多时，变化混在起伏里，不容易看出来。所以$\tau_Q$大致说的是，要过多久，$Q$才变得看得出来。

想变得快，能量就要散开得大。1945 年，曼德尔施塔姆（Leonid Mandelstam）和塔姆（Igor Tamm）这样写出了它。

它的样子很像${\sigma_x\sigma_p\ge\frac\hbar2}$，意思却不同，有三点要分清。

第一，时间不是:term[可观测量]{id="physics.quantum-mechanics.observable"}。位置是向粒子问出来的，读数会散开。$t$是墙上的钟走到哪里，不是粒子的读数，没有「时间的标准差」。

$\tau_Q$是一段时间的长短，由$Q$和此刻的状态定。换一个$Q$，它一般就不同，下限对每一个都成立。

第二，$\expval Q$此刻不变时，$\tau_Q$的分母是 0，没有定义。:term[守恒量]{id="physics.quantum-mechanics.conserved-quantity"}总是这样。:term[定态]{id="physics.quantum-mechanics.stationary-state"}里，每个$Q$都是这样。这和${\sigma_H=0}$对得上，能量完全确定，就什么也不变。

第三，它没有说能量可以借一会儿。$\sigma_H$说的是许多个同样准备的系统，各测一次能量，读数散开多少。$\hat H$不随时间变时，每个读数的概率从头到尾都不变，没有哪一刻多出一笔能量来。

原子的:term[激发态]{id="physics.quantum-mechanics.excited-state"}（excited state）会衰变，活得越短，放出的光能量散得越开，谱线就越宽。这是同一类的事。但寿命不是这里的$\tau_Q$，要另外算，见[费米黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [-0.8, 1.6] }
functions:
  - expr: "-x*exp(-x^2/2)"
    label: |
      中心处的力$-V'(\bar x)$
  - expr: "-x*(1+s^2)^(-1.5)*exp(-x^2/(2*(1+s^2)))"
    label: |
      平均的力$-\expval{V'}$
  - expr: "exp(-(x-c)^2/(2*s^2))/(s*sqrt(2*pi))"
    label: |
      波包的$|\psi|^2$
sliders:
  - name: s
    min: 0.25
    max: 2
    step: 0.05
    default: 0.8
    label: |
      波包的标准差$\sigma_x$
  - name: c
    min: -2.5
    max: 2.5
    step: 0.1
    default: 1.2
    label: |
      波包的中心$\bar x$
:::

势能是一个光滑的坑，${V=-V_0e^{-x^2/2}}$。用聚焦的激光束去吸住原子，横向就近似是这样。横轴（图上写作 x）是位置，以坑的宽度为单位。

纵轴（图上写作 y）上，两条力的曲线，单位是$V_0$除以坑的宽度。$|\psi|^2$的单位是坑的宽度的倒数。

这里取:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}（Gaussian wave packet）。横轴上某一点对应的两条力，是把它的中心放在那里时，中心处的力和平均的力。

把$\sigma_x$拖到最小，两条很接近。拖大了，坑底附近平均的力明显变弱，因为:term[波包]{id="physics.quantum-mechanics.wave-packet"}的两边伸到了力弱的地方。

![横轴是时间，标出半个周期和一个周期，纵轴是 Q，标出 1、0 和负 1。实线是 Q 的平均值，从 0.8 出发，按余弦来回摆，幅度 0.8。在四分之一周期处它正好过 0，从这里画出一条蓝色的切线，斜着往下。切线落到负 1 时，横向走过的一段标着 τ_Q，约是周期的五分之一。竖直的一段标着 σ_Q，长度是 1。在一个周期处，曲线到了最高点，蓝色的切线是平的，旁边写着这一刻没有 τ_Q](tau-q.svg)

这是一个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}，测能量，读到两个:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）的概率是 80% 和 20%。$Q$的读数只有 1 和$-1$，实线画的是平均值$\expval Q$。$T$是一个周期。

切线照此刻的快慢往前走，降下一个$\sigma_Q$，就用掉$\tau_Q$。这一刻，$\sigma_H\tau_Q$正好等于$\frac\hbar2$。到了最高点，切线是平的，$\tau_Q$没有定义。

## 例题

### 例 1　示波管里的电子

一只示波器里，电子先从静止加速，电压是$2000\,\mathrm V$。然后穿过一对偏转板，板长$\ell=4.0\,\mathrm{cm}$，相距$d=0.50\,\mathrm{cm}$，板间的电压是$40\,\mathrm V$。

（1）把两板之间的电场当作匀强的，板外当作没有电场。电子飞出偏转板时，平均偏了多少？照牛顿第二定律算，对不对？

（2）加速的那一段，力不是匀强的。设沿飞行方向$x$的力是${F_0e^{-x^2/(2L^2)}}$，${L=1.0\,\mathrm{cm}}$。又设每个电子的:term[波包]{id="physics.quantum-mechanics.wave-packet"}沿这个方向的$\sigma_x$是$1\,\mu\mathrm m$。平均的力和中心处的力，最多差多少？

**为什么想到这么做**：匀强的力，势能是一次式，中心严格照经典的路线走。力随位置变时，要看它在波包那么宽的一段里弯了多少，也就是看$V'''$。

**推导**：（1）横向的运动和向前的运动分开看，这里当已知。横向的力是${e\cdot\frac{40\,\mathrm V}d}$，处处一样。由平均位置和经典质点走得一样的定理，$\expval y$就是牛顿第二定律给出的抛物线。

向前的速率由$2000\,\mathrm{eV}$定，${mv^2=2\times2000\,\mathrm{eV}}$。穿过偏转板用时$\frac\ell v$，所以

$$
\expval y=\frac12\cdot\frac{40\,\mathrm{eV}}{md}\cdot\frac{\ell^2}{v^2}=\frac{40\,\ell^2}{4\cdot2000\,d}=\frac{40\times(4.0\,\mathrm{cm})^2}{8000\times0.50\,\mathrm{cm}}=0.16\,\mathrm{cm} .
$$

平均偏了$1.6\,\mathrm{mm}$。这里没有用到波包的宽度，答案一点也不用改。

（2）力是${F(x)=-V'(x)}$，所以$V'''$的大小就是$F''$的大小：

$$
F''=\frac{F_0}{L^2}\Bigl(\frac{x^2}{L^2}-1\Bigr)e^{-x^2/(2L^2)} .
$$

它的大小处处不超过$\frac{F_0}{L^2}$，在${x=0}$处正好取到。由第 5 题的不等式，两个力之差不超过

$$
\frac12\cdot\frac{F_0}{L^2}\,\sigma_x^2=\frac12\Bigl(\frac{1\,\mu\mathrm m}{1\,\mathrm{cm}}\Bigr)^2F_0=5\times10^{-9}F_0 .
$$

和加速段里最大的力$F_0$比，差别不到一亿分之一。电极加工、对准的误差，比这大得多。

波包也会散宽。设开始时是$1\,\mu\mathrm m$宽的:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}，位置和动量的标准差相乘，[正好是最小的值](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-uncertainty)$\frac\hbar2$。所以速度的标准差是${\frac\hbar{2m\sigma_x}\approx58\,\mathrm{m/s}}$。

以加速以后的速率再飞$30\,\mathrm{cm}$，约用$11\,\mathrm{ns}$，快慢不同的成分彼此拉开约$0.7\,\mu\mathrm m$。加上原来的宽度，波包还不到$2\,\mu\mathrm m$。（2）里的上限正比于$\sigma_x^2$，至多变为原来的 4 倍，也只是最大的力的一亿分之二。

工程师没有算错。电子是波，只是这个波在仪器的尺度上窄得像一个点。这里说的宽，是单独一个电子的波包。屏上亮点有零点几毫米宽，那主要是许多个电子各走各的经典路线，没有聚到一点。

$1\,\mu\mathrm m$是设的数。速率只有光速的 9%，相对论的修正不到百分之一，也略去了。

### 例 2　阿秒脉冲为什么不是可见光

2017 年，苏黎世的一个组做出了只有 43 阿秒的光脉冲，$1\,\text{阿秒}=10^{-18}\,\mathrm s$。说的是光强超过峰值一半的那一段有多长，叫作半高全宽（full width at half maximum）。

（1）设光强随时间的变化是高斯型的。这样一个脉冲里，:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的能量至少散开多少？（2）可见光的光子，能量大约从$1.8\,\mathrm{eV}$到$3.1\,\mathrm{eV}$。设光谱也是高斯型的，半高全宽正好铺满这个范围，脉冲最短能有多短？

**为什么想到这么做**：脉冲经过一处很快就过去了，说明它变得快。变得快，能量就要散开。先挑一个$Q$，使$\tau_Q$正好是脉冲的长短。

**推导**：$Q$取光子沿前进方向的位置。脉冲以光速$c$前进，${\dv{}t\expval x=c}$，所以${\tau_x=\frac{\sigma_x}c}$。画出光强随时间变化的曲线，$\tau_x$就是这条曲线的标准差，记作$\sigma_t$。它说的是曲线有多宽，不是$t$有读数、读数散开。

能量和时间的那条定理是对一般的系统写的，把它用到光子上，当已知。

高斯型的曲线，半高全宽是标准差的${2\sqrt{2\ln2}\approx2.355}$倍。

（1）${\sigma_t=\frac{43}{2.355}\approx18.3\,\text{阿秒}}$。所以

$$
\sigma_H\ge\frac\hbar{2\sigma_t}=\frac{6.582\times10^{-16}\,\mathrm{eV\cdot s}}{2\times18.26\times10^{-18}\,\mathrm s}\approx18.0\,\mathrm{eV} .
$$

光谱要是也是高斯型的，半高全宽至少是${2.355\times18.0\approx42\,\mathrm{eV}}$。

（2）把两个标准差都换成半高全宽，乘积的下限是

$$
\frac\hbar2\cdot\bigl(2\sqrt{2\ln2}\bigr)^2=4\hbar\ln2\approx1.825\,\mathrm{eV}\cdot\text{飞秒},\qquad 1\,\text{飞秒}=10^{-15}\,\mathrm s .
$$

可见光的范围宽$1.3\,\mathrm{eV}$，脉冲的半高全宽至少约${\frac{1.825}{1.3}\approx1.4\,\text{飞秒}}$，是 43 阿秒的三十多倍。

可见光的光子，能量总共才两三个电子伏，装不下几十电子伏宽的谱。所以这样短的脉冲，用的都是极紫外或更短的光。

取等号要两边都是高斯型，各种颜色又正好同时到达峰值。颜色有先有后，脉冲就会更长。2.355 这个倍数也只管高斯型，换一种形状，要重新算。

## 常见误区

- 「:term[守恒量]{id="physics.quantum-mechanics.conserved-quantity"}，就是有确定值的量。」不变的是分布。$\hat H$不随时间变时，能量守恒。这时把两个能量不同的:term[定态]{id="physics.quantum-mechanics.stationary-state"}:term[叠加]{id="physics.quantum-mechanics.superposition"}起来，每次测得的能量却可以不同。
- 「测能量花的时间越短，读数就越不准，因为${\Delta E\,\Delta t\ge\frac\hbar2}$。」定理里没有测量，也没有测量花的时间。$\tau_Q$说的是没有人去碰时，系统自己变得多快。

  系统的$\hat H$已经知道时，原则上可以又快又准地测它的能量。1961 年，阿哈罗诺夫（Yakir Aharonov）和玻姆（David Bohm）指出了这一点。
- 「平均位置照牛顿第二定律走，粒子就有一条经典的轨道。」势能是二次式的谷里，就算状态铺满了整个谷，中心也照经典的规律走。粒子却可以在谷里到处被找到。
