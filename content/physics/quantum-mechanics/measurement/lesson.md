---
id: physics.quantum-mechanics.measurement
title: |
  测量与统计诠释
goal: |
  会由态在本征态上的展开系数求各个测量结果的概率，并说明测量后态怎样变化。
prerequisites: [physics.quantum-mechanics.observables]
minutes: 120
summary: |
  同一读数的各$|c_n|^2$相加得概率；理想测量后投影到本征空间。
status: reviewed
---

## 这一节要回答的问题

两片:term[偏振片]{id="physics.optics.polarizer"}（polarizer）互相垂直地叠在一起，光透不过去。在它们中间斜着插进第三片，光又透过来了。[偏振](lesson:physics.optics.polarization)那一节按光强算过这件事。

现在把光调得极弱，一次只来一个:term[光子]{id="physics.quantum-mechanics.photon"}（photon）。光子不能透过一半，它要么整个过去，要么整个不过去。中间那片到底对它做了什么？

## 讲解

### 一个光子过一片偏振片

光的电场，在垂直于前进方向的平面里振动。电场只沿一条直线振动时，就说光沿这个方向偏振。理想的:term[偏振片]{id="physics.optics.polarizer"}有一个特定的方向。沿这个方向偏振的光全部透过，和它垂直的全部被吸收。

一束光的偏振方向和偏振片的方向成$\theta$角，透过的光强是原来的$\cos^2\theta$倍，这里当已知。光弱到一次只来一个:term[光子]{id="physics.quantum-mechanics.photon"}时，每个光子不是整个过去，就是整个被吸收。数过很多个以后，过去的比例仍是$\cos^2\theta$。所以对单独一个光子，$\cos^2\theta$只能是过去的概率。

光子的偏振，可以当作一个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system），这里也当已知。沿$x$、沿$y$偏振的，记作$\ket x$和$\ket y$，两者是[正交规范基](lesson:physics.quantum-mechanics.hilbert-space#def-orthonormal-basis)（orthonormal basis）。偏振方向和$x$轴成$\theta$角的状态是

$$
\ket\theta=\cos\theta\ket x+\sin\theta\ket y .
$$

光子处在$\ket x$里，偏振片沿$\theta$方向。过去的概率正好是

$$
\cos^2\theta=|\braket\theta x|^2 .
$$

拿「一定过得去」的那个状态，和光子现在的状态作内积，再取模的平方，就是概率。

再看过去的那些光子，设${0<\theta<90^\circ}$。后面再放一片同样方向的理想偏振片，它们个个都过去。原来的光子只有$\cos^2\theta$的机会过去，现在却一定过去。可见过了第一片以后，光子已经不处在$\ket x$里，它处在$\ket\theta$里。

这里有两件事：各个结果的概率，和测过以后的状态。[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables#def-measured-values)那一节已经假设，每次的读数都是某一个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）。下面把这两件事也写成一般的假设。

### 每个读数的概率

::anchor{id="def-measurement-rule"}
假设（概率）：设:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable）$A$的:term[算符]{id="physics.quantum-mechanics.operator"}（operator）$\hat A$有一组:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）$\ket{e_1},\ket{e_2},\dots$，组成状态空间的正交规范基，${\hat A\ket{e_n}=a_n\ket{e_n}}$，这些$a_n$可以有重复。系统处在:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的状态$\ket\psi$里，记${c_n=\braket{e_n}\psi}$。那么测一次$A$，读数是$a$的概率为${P(a)=\sum_{a_n=a}|c_n|^2}$，求和取遍所属:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}等于$a$的那些$n$。各个$a_n$互不相同时，读数是$a_n$的概率就是$|c_n|^2$。

读法：把状态按$\hat A$的本征态拆开，每一项占的份额，是它的:term[展开系数]{id="physics.quantum-mechanics.expansion-coefficient"}（expansion coefficient）的模的平方。同一个读数有几项，就把它们的份额加起来。

[定态](lesson:physics.quantum-mechanics.stationary-states#def-expansion-coefficient)、[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well#thm-well-expansion)、[希尔伯特空间与狄拉克符号](lesson:physics.quantum-mechanics.hilbert-space#thm-orthonormal-expansion)几节都留下一句话：$|c_n|^2$的意义以后再说。现在兑现了。取$A$为能量，本征态就是各个:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）。各个$E_n$互不相同时，$|c_n|^2$是测能量得到$E_n$的概率。

时间过去，$c_n$只乘上$e^{-iE_nt/\hbar}$，模不变。所以势能不随时间变、中途也没有测量时，测得各个能量的概率一直不变。

为什么这样假设：它把:term[偏振片]{id="physics.optics.polarizer"}的$|\braket\theta x|^2$推广到一切本征态够用的可观测量。

读数是本征值，前面已经假设过。能不能再由$A$的平均和平方的平均，把各个概率推出来？不同的读数至多三个、状态又在定义域里时，可以。这两个数，加上总概率是 1，已经把各个概率定死，得到的和这里一样。

不同的读数更多时，单靠$A$的平均和平方的平均，一般定不下来。这里就把概率本身当作假设，靠的是算出的比例和实验相符。人们也常把它叫作:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}（Born rule），[测位置的那一条](lesson:physics.quantum-mechanics.wavefunction#def-born-rule)和它是同一个想法。

边界情况有三条：

- $\ket\psi$没有归一化时，$P(a)$还要除以$\braket\psi\psi$。
- 整个$\ket\psi$乘上一个常数相位，每个$|c_n|$都不变，所有的概率也就不变。
- 本征值有重复时，它的本征态有许多种选法。换一种选法，单个的$|c_n|^2$一般会变，加起来的$P(a)$不变。二维的情形见第 6 题，一般的道理相同。

### 概率和平均对得上

[可观测量的假设](lesson:physics.quantum-mechanics.observables#def-observable)已经说过平均怎样算。现在有了每个读数的概率，平均也可以照[概率论里期望的定义](lesson:math.probability.expectation#def-expectation)（expectation）去算。两种算法必须一致，这要证明。

::anchor{id="thm-measurement-average"}
定理：设:term[可观测量]{id="physics.quantum-mechanics.observable"}$A$的:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），它的一组:term[本征态]{id="physics.quantum-mechanics.eigenstate"}$\ket{e_n}$组成状态空间的正交规范基，所属的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}是$a_n$，$\ket\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，${c_n=\braket{e_n}\psi}$。那么：（1）各个不同的读数，概率加起来是 1。（2）如果$\ket\psi$又在$\hat A$的定义域里，那么${\sum_na_n|c_n|^2}$绝对收敛，等于$\mel\psi{\hat A}\psi$。（3）条件和（2）一样时，${\sum_na_n^2|c_n|^2}$收敛，等于$\braket{\hat A\psi}{\hat A\psi}$。

:::proof
**证明**：（1）把本征值相同的项并在一起，各个$P(a)$加起来就是$\sum_n|c_n|^2$。由[按正交规范基展开的定理](lesson:physics.quantum-mechanics.hilbert-space#thm-orthonormal-expansion)的（3），它等于${\braket\psi\psi=1}$。各项都不是负数，怎样归并都不影响和。

（2）（3）先求$\hat A\ket\psi$的分量。把$\hat A$挪到左边，$a_n$又是实数，所以

$$
\braket{e_n}{\hat A\psi}=\braket{\hat Ae_n}\psi=a_nc_n .
$$

对矢量$\hat A\ket\psi$用同一条定理的（3），得

$$
\braket{\hat A\psi}{\hat A\psi}=\sum_n|a_nc_n|^2=\sum_na_n^2|c_n|^2 .
$$

再用那条定理的（2），把$\ket\psi$和$\hat A\ket\psi$的对应分量相乘再相加：

$$
\mel\psi{\hat A}\psi=\sum_nc_n^*\cdot a_nc_n=\sum_na_n|c_n|^2 .
$$

最后看绝对收敛。${|a_n|\le\frac12(1+a_n^2)}$，而$\sum|c_n|^2$和$\sum a_n^2|c_n|^2$都收敛。绝对收敛，所以可以把读数相同的项并在一起。和就是各个不同的读数，乘上概率再相加，正合期望的定义。
:::

读法：$\mel\psi{\hat A}\psi$就是各个读数乘上概率再相加，也就是:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）。$\braket{\hat A\psi}{\hat A\psi}$是读数的平方的平均。

所以本征态够用时，「平均由$\hat A$给出」「$A^2$的平均怎样算」不必再单独假设。它们都能由概率的假设推出来。

边界情况：$\ket\psi$不在定义域里时，（1）照样成立，每个读数的概率也照样有。平均却可能没有。

例如在宽$a$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）里，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）处处等于$\frac1{\sqrt a}$。对奇数$n$，${|c_n|^2=\frac8{n^2\pi^2}}$。它乘上${E_n=n^2E_1}$，得到的都是$\frac8{\pi^2}E_1$。无穷多个这样的数加起来是无穷大，每次测得的能量却都是有限的。

再看读数确定的状态。先给一个名字。

::anchor{id="def-eigenspace"}
设厄米算符$\hat A$的一组本征态组成状态空间的正交规范基，$a$是一个本征值。这组基里属于$a$的那些本征态，它们展开出来的全部矢量（有无穷多个时，包括按长度收敛的无穷和），叫作$a$的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}（eigenspace）。

读法：本征空间收齐了「读数一定是$a$」的状态，外加零矢量。数学里叫[特征空间](lesson:math.linear-algebra.eigenvalues#def-characteristic-polynomial)（eigenspace）。

为什么要整个空间：$a$有重复时，单说一个本征态说不全。没有重复时，本征空间只是一条直线，里面的非零矢量都是同一个状态。

边界情况：换一组本征态作基，得到的本征空间不变，属于$a$的基矢有无穷多个时也一样。由下面那条定理证明的最后一段，属于$a$的本征态都在这个空间里。

另一组基里属于$a$的，也就都在里面，由它们展开出来的矢量同样在里面。两组基对调，道理一样。所以两个空间相同。

::anchor{id="thm-certain-reading"}
定理：设可观测量$A$的算符$\hat A$是厄米算符，有一组本征态组成状态空间的正交规范基，$a$是一个本征值，$\ket\psi$已经归一化。测一次$A$，读数是$a$的概率等于 1，当且仅当$\ket\psi$在$a$的本征空间里。属于$a$的基矢只有有限个时，这又等价于$\ket\psi$是属于$a$的本征态。

:::proof
**证明**：全部概率加起来是 1。所以读数一定是$a$，就是说${a_n\ne a}$的那些$c_n$都是 0。这时$\ket\psi$只由属于$a$的基矢展开，正是在本征空间里。

属于$a$的基矢只有有限个时，$\hat A$可以逐项作用。每一项都乘上$a$，所以${\hat A\ket\psi=a\ket\psi}$。

反过来，设${\hat A\ket\psi=a\ket\psi}$。两边取第$n$个分量，得${a_nc_n=ac_n}$。所以${a_n\ne a}$时${c_n=0}$，状态在$a$的本征空间里。
:::

读法：处在本征态里，读数次次一样。[可观测量那一节](lesson:physics.quantum-mechanics.observables#thm-determinate-state)由标准差是 0 得到过它。那里要求状态在定义域里，这里不用。这里要求本征态够用，那里不用。

于是:term[定态]{id="physics.quantum-mechanics.stationary-state"}能归一化、又是$\hat H$的本征态时，每次测能量都得到$E$。$\hat H$的本征态不够用时，例如在:term[有限深方势阱]{id="physics.quantum-mechanics.finite-square-well"}（finite square well）里，这一节的定理管不到。由标准差是 0 的那一条，结论照样成立。

属于$a$的基矢有无穷多个时，$\hat A$能不能搬进无穷和，要另外说。这里照物理的办法用，仍把本征空间里的非零矢量当作本征态。严格的说法要泛函分析（functional analysis），这里不讲。

### 测过以后的状态

过了一片:term[偏振片]{id="physics.optics.polarizer"}的:term[光子]{id="physics.quantum-mechanics.photon"}，状态换成了偏振片的方向。一般的规则如下。

::anchor{id="def-collapse"}
假设（测后状态）：设:term[可观测量]{id="physics.quantum-mechanics.observable"}$A$的:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$有一组:term[本征态]{id="physics.quantum-mechanics.eigenstate"}$\ket{e_n}$组成状态空间的正交规范基，所属的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}是$a_n$，系统原来处在:term[归一化]{id="physics.quantum-mechanics.normalization"}的状态${\ket\psi=\sum_nc_n\ket{e_n}}$里。对它作一次理想的测量（ideal measurement）：紧接着再测，读数不变，读数相同的各项，仪器也不去搅乱。设系统没有被吸收，读数是$a$，${P(a)>0}$，那么刚测完时，系统处在状态${\frac1{\sqrt{P(a)}}\sum_{a_n=a}c_n\ket{e_n}}$里，也就是$\ket\psi$在$a$的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}上的投影，再归一化。状态在测量时这样突然改变，叫作:term[波函数的坍缩]{id="physics.quantum-mechanics.wave-function-collapse"}（wave function collapse）。

读法：和读数相符的那些项留下，别的都去掉，再把长度调回 1。$P(a)$正好是投影的长度的平方。$a$没有重复时，只留下一项，测完就处在那个本征态里。

为什么这样假设：紧接着再测一次$A$，读数总和刚才一样，这是实验事实。[动量算符那一节](lesson:physics.quantum-mechanics.momentum-operator)第 7 题由它推出，测过以后状态一般已经变了，变成什么样却没有说。

现在可以说了。第二次的读数必定是$a$，由读数确定的那条定理，测后的状态只能在$a$的本征空间里。$a$没有重复时，这就把状态完全定下来了。

$a$有重复时，本征空间里状态很多，单靠「再测一样」还定不下是哪一个。这里取投影，意思是仪器没有把这些项分开。它们之间的比例和:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase），就原样留下。这一条要靠别的实验检验，见第 6 题。

假设里「理想」的两条意思，上面两段各用了一条。真实的仪器做得到多少，要一台一台地看。

边界情况：

- 系统被吸收时，这条假设管不到。照相底片、荧光屏把粒子收了去，概率照算，测后的状态却没有了。偏振片挡下的光子也是这样，只有通过的才留下状态。
- 说「紧接着」，是因为测完以后，状态又按:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）变。有的量不受影响，例如能量。$\hat H$不随时间变时，它的本征态只多出一个常数相位，过多久再测都一样。

### 位置这类连续的读数

位置没有:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，上面两条假设不能直接用。测位置的概率仍照:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}，概率密度是$|\psi(x)|^2$。

不过真实的仪器只能分辨到一段一段。把问题改成「粒子在不在$[a,b]$这一段里」，读数就只有「在」和「不在」。「在」的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}，是在这一段以外都为 0 的函数。「不在」的，是在这一段里都为 0 的函数。

两种函数互相正交，每个$\psi$都是两者之和。所以两边各取一组正交规范基，合起来就是整个空间的基。给「在」配上:term[本征值]{id="physics.quantum-mechanics.eigenvalue"} 1，给「不在」配上 0，这就是一个本征态够用的:term[可观测量]{id="physics.quantum-mechanics.observable"}。上面两条假设都用得上。

$\ket\psi$在前一个空间上的投影，就是把$\psi(x)$在段外的部分剪掉。它的长度的平方是

$$
P=\int_a^b|\psi(x)|^2\,\dd x ,
$$

和玻恩规则给出的一样，两条规则对得上。

读数是「在」，测过以后，:term[波函数]{id="physics.quantum-mechanics.wave-function"}就是剪下来的那一段，乘上$\frac1{\sqrt P}$。读数是「不在」，留下的是另外那些部分，也要再:term[归一化]{id="physics.quantum-mechanics.normalization"}。

一刀切齐是理想化。$\psi$在切口处不是 0 时，切完就有跳跃，照它算，能量的平均是无穷大。真实的仪器边界是模糊的，没有这个跳跃。不变的是大意：读数是「在」，测过以后，波函数就集中在仪器分辨的那一段里。

[波函数与概率诠释](lesson:physics.quantum-mechanics.wavefunction)那一节问过，对同一个电子接着再测，结果会怎样。答案就在这里。电子没有被屏吸收时，紧接着再测，它总在刚才那一段里。

动量在直线上的读数也是连续的，概率密度怎样求，见[动量表象](lesson:physics.quantum-mechanics.momentum-space)。有一种实际的测法：让粒子从一小块地方出发，自由地飞很久，看它飞了多远。用路程除以时间，再乘上质量。道理见[自由粒子](lesson:physics.quantum-mechanics.free-particle)第 5 题（3）。

有的可观测量，读数一部分分立、一部分连续。原子里的电子，能量就是这样。这时把假设推广一步。分立的本征值照旧，概率仍是份额之和，余下的概率归连续的那一部分。

[δ 势阱](lesson:physics.quantum-mechanics.delta-potential)第 3 题里，核一下子变了，电子原来的状态在新的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）上的份额是$\frac89$。它就是衰变以后测能量，发现电子仍被束缚着的概率。

### 两个状态分不分得清

概率由状态决定。反过来，由读数能不能认出状态？

::anchor{id="thm-distinguish-states"}
定理：设$\ket\psi$、$\ket\phi$是同一个状态空间里两个:term[归一化]{id="physics.quantum-mechanics.normalization"}的矢量，只考虑:term[本征态]{id="physics.quantum-mechanics.eigenstate"}组成正交规范基的:term[可观测量]{id="physics.quantum-mechanics.observable"}，又设「是不是$\ket\psi$」原则上有办法去测。（1）如果两者不成倍数，就有一个可观测量，它的某个读数在两个状态里概率不同。（2）存在一个可观测量，读数能分成不相交的两堆，系统处在$\ket\psi$里，读数一定在第一堆，处在$\ket\phi$里，读数一定在第二堆，当且仅当${\braket\psi\phi=0}$。

（2）里的那种测量，只测一次就保证分得清。「是不是$\ket\psi$」的:term[算符]{id="physics.quantum-mechanics.operator"}是$\ket\psi\bra\psi$，证明里就用它。

:::proof
**证明**：（1）取${\hat A=\ket\psi\bra\psi}$。从$\ket\psi$开始，用施密特正交化（Gram–Schmidt process）把它补成一组正交规范基。$\hat A$作用在$\ket\psi$上得$\ket\psi$，作用在其余基矢上得 0。所以:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}是 1 和 0，读数 1 的意思是「是$\ket\psi$」。

系统处在$\ket\psi$里，读数是 1 的概率为 1。处在$\ket\phi$里，概率是$|\braket\psi\phi|^2$。由[柯西-施瓦茨不等式](lesson:math.linear-algebra.hermitian-unitary#def-complex-inner-product)（Cauchy–Schwarz inequality），它不超过 1，两者成倍数时才等于 1。现在不成倍数，它就小于 1。

（2）设${\braket\psi\phi=0}$。还用（1）里的$\hat A$，处在$\ket\phi$里，读数是 1 的概率是 0，读数一定是 0。测一次就分清了。

反过来，设可观测量$B$的读数能这样分成两堆，$\ket{e_n}$是$\hat B$的本征态组成的基。处在$\ket\psi$里，读数总在第一堆。所以本征值在第二堆的那些$n$，都有${\braket{e_n}\psi=0}$。处在$\ket\phi$里正好相反。

于是对每个$n$，两个分量里至少有一个是 0。把$\braket\psi\phi$按这组基展开，每一项都是 0，和也是 0。
:::

读法：（1）说，状态不同，总有一种测量显得出来。只是可能要用许多份同样准备的系统，去比较比例。[状态的约定](lesson:physics.quantum-mechanics.hilbert-space#def-quantum-state)把不成倍数的矢量算作不同的状态，根据就在这里。（2）说，只有一份时，正交的能一次认准，不正交的不能保证。

例如沿$x$和沿$y$偏振的:term[光子]{id="physics.quantum-mechanics.photon"}，放一片沿$x$的偏振片，一次就分清。换成沿$x$和沿${45^\circ}$的，后一种也有一半机会过去。看到光子过去，还说不准是哪一种。

边界情况：许多个状态两两正交时，也能一次分清，给每个状态配一个不同的本征值就行。先让系统照:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}变一阵再测，也帮不了不正交的状态。这种变化不改变内积，[总概率不变](lesson:physics.quantum-mechanics.schrodinger-equation#thm-total-probability)就是它的特例，一般的证明这里不给。

### 换着测

先测$A$，再测$B$，又回头测第一个量，读数和第一次一样吗？不一定。

沿$x$偏振的:term[光子]{id="physics.quantum-mechanics.photon"}，再来一片沿$x$的:term[偏振片]{id="physics.optics.polarizer"}，一定过去。先让它过一片沿${45^\circ}$的，通过以后，状态成了$\ket{45^\circ}$。这时再去过沿$x$的那片，概率只有${|\braket x{45^\circ}|^2=\frac12}$。

原来确定的读数，现在不确定了。这不是偏振片做得粗糙。两片都是理想的，照样如此，因为$\ket{45^\circ}$里本来就含有$\ket y$。

所以先后次序要紧。测过一次$A$，得到的不是贴在系统上、从此不变的标签。它说的是测完那一刻的状态，后面别的测量可以把它改掉。

什么样的两个量可以换着测、互不妨碍？要看它们有没有足够多共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，见[一般的不确定关系](lesson:physics.quantum-mechanics.generalized-uncertainty)。

### 概率说的是什么

::anchor{id="def-statistical-interpretation"}
概率这样理解：把许多个系统都准备在同一个状态$\ket\psi$里，对每个系统各测一次$A$。读数是$a$的次数占的比例，稳定在$P(a)$附近。这样理解概率，叫作统计诠释（statistical interpretation）。

读法：$\ket\psi$管的是许多次的比例。这一次得到哪个读数，除了概率是 0 或 1 的情形，它不作预言。

为什么强调「同样准备」：接着测同一个系统，不算重复。第一次测过，状态就变了，后面的读数只反映测过以后的状态。要重复，就得换一个新准备的，或者把原来的重新准备好。

边界情况：单独一个系统只测一次，照样有概率可说，好比一颗骰子只掷一次。可是只有一个读数，核对不了概率，更推不回$\ket\psi$（第 7 题）。

### 两套规则

把前面几节和这一节合起来，状态有两种变法：

| | 不测量时 | 测量时 |
| --- | --- | --- |
| 怎样变 | 连续地变 | 突然换一个 |
| 变成什么 | 由开始的状态完全定下 | 有几种可能，各有概率 |
| 照什么算 | :term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"} | 投影到:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}，再:term[归一化]{id="physics.quantum-mechanics.normalization"} |

仪器也是由原子组成的，为什么要单用一套规则？什么样的过程才算测量？这两个问题到今天还有争论，第 8 题从一个实验去看。哥本哈根诠释（Copenhagen interpretation）、多世界诠释（many-worlds interpretation）等等，回答各不相同。

它们对实验结果给出的概率却都一样，所以这一节不选边，照两套规则算就行。也有人改动薛定谔方程，让:term[波函数的坍缩]{id="physics.quantum-mechanics.wave-function-collapse"}自己发生。那已经是另一种理论，预言略有不同，要靠实验检验。

最后分清，哪些是假设，哪些是推出来的。这一节用到的假设有五条：

- 状态是:term[希尔伯特空间]{id="physics.quantum-mechanics.hilbert-space"}（Hilbert space）里的非零矢量，不测量时照薛定谔方程变。
- :term[可观测量]{id="physics.quantum-mechanics.observable"}对应:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}。状态归一化、又在定义域里时，平均和平方的平均由它给出。读数只取分立的值时，:term[本征态]{id="physics.quantum-mechanics.eigenstate"}够用，每次的读数是某个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}。
- 本征态够用、状态归一化时，读数是$a$的概率，是属于$a$的各项$|c_n|^2$之和。读数一部分分立、一部分连续时，分立的那些本征值也这样算。
- 位置没有本征态，测位置的概率照:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}。:term[波函数]{id="physics.quantum-mechanics.wave-function"}归一化时，概率密度是$|\psi(x)|^2$。
- 本征态够用时，作理想的测量，系统又没有被吸收，测后的状态是投影再归一化。

本征态够用时，推出来的有四条，别的条件见各条定理：

- 状态归一化时，全部概率之和是 1。
- 状态又在定义域里时，读数的平均是$\mel\psi{\hat A}\psi$，平方的平均是$\braket{\hat A\psi}{\hat A\psi}$。这时不必另外假设它们。
- 读数确定，当且仅当状态在一个本征空间里。
- 两个状态保证一次分得清，当且仅当它们正交。

## 几何图像

![两栏图，每栏有一根水平的轴标作右矢 x，一根竖直的轴标作右矢 y。左栏另有一根斜向右上的轴，标作右矢 45°。左栏从水平的长箭头出发，长 1，虚线垂直落到 45° 的轴上，得到长 0.71 的蓝箭头，再从它的尖端水平地落到竖直的轴上，得到长 0.5 的蓝箭头。右栏的水平箭头直接投到竖直的轴上，虚线一直回到原点，那里画着一个蓝圆点，标着 0](projections.svg)

平面上的箭头是:term[光子]{id="physics.quantum-mechanics.photon"}的偏振状态，每过一片:term[偏振片]{id="physics.optics.polarizer"}，就往它的方向上投影一次。左栏先投到${45^\circ}$，再投到竖直，还剩一截。右栏直接投到竖直，什么也不剩。

这里没有把投影的长度调回 1。这样画的好处是，长度的平方就是走到这一步的概率，依次是 1、$\frac12$、$\frac14$。每一步都调回 1，就要把各步的概率相乘，结果一样。

## 例题

### 例 1　三片偏振片，一个光子

沿$x$偏振的:term[光子]{id="physics.quantum-mechanics.photon"}一次来一个，依次遇到两片理想的:term[偏振片]{id="physics.optics.polarizer"}，第一片沿${45^\circ}$，第二片沿$y$。（1）它两片都通过的概率是多少？没有第一片呢？（2）把两片的次序对调，结果怎样？

沿$x$的光子，可以由最前面另一片沿$x$的偏振片来准备，合起来就是开头的三片。

**为什么想到这么做**：每片问的都是一个只有两种读数的问题，过还是不过。通过以后状态换成那一片的方向，所以第二片面对的，不再是原来的$\ket x$。先算每一步的概率，再相乘。

**推导**：（1）先写出中间那个状态，${\ket{45^\circ}=\frac1{\sqrt2}\bigl(\ket x+\ket y\bigr)}$。通过第一片的概率是

$$
|\braket{45^\circ}x|^2=\frac12 .
$$

通过了，光子就处在$\ket{45^\circ}$里。这时通过第二片的概率是

$$
|\braket y{45^\circ}|^2=\frac12 .
$$

这一步是以「已经通过第一片」为条件的概率。由[乘法公式](lesson:math.probability.conditional-probability#thm-multiplication-rule)（multiplication rule），两片都通过的概率是${\frac12\cdot\frac12=\frac14}$。

没有第一片时，光子带着$\ket x$直接遇到沿$y$的那片，概率是${|\braket yx|^2=0}$，一个也过不去。

（2）对调以后，光子先遇到沿$y$的那片，全被吸收。后面放什么都没有用，概率是 0。

同样两片，次序不同，结果就不同。${45^\circ}$那片不只是拦下一半光子。放过去的那一半，状态从$\ket x$换成了$\ket{45^\circ}$，里面有了$\ket y$的份额。开头的问题就有了答案：中间那片做的，是一次测量。

被拦下的光子已经被吸收，没有测后的状态可说。用投影的，只是通过的那些。

### 例 2　走了 180 千米的中微子

核反应堆不断放出中微子（neutrino），一种几乎不和物质作用的粒子。刚放出时，它处在状态$\ket{\nu_{\mathrm e}}$里，叫电子型。探测器只认得这一种。严格说，反应堆放出的是反中微子，下面的算法一样。

$\ket{\nu_{\mathrm e}}$不是:term[定态]{id="physics.quantum-mechanics.stationary-state"}。它是两个能量略有不同的定态$\ket1$、$\ket2$的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition），两者是正交规范的：

$$
\ket{\nu_{\mathrm e}}=\cos\vartheta\ket1+\sin\vartheta\ket2,\qquad
E_2-E_1\approx\frac{\Delta m^2c^4}{2E} .
$$

$E$是中微子的能量，$\Delta m^2$是两个质量的平方之差，$\vartheta$是一个常数，叫混合角。这些都当已知。真实的中微子有三种，第三个定态在这里影响很小，略去了。

飞过距离$L$，再测它是不是电子型，得到「是」的概率是多少？取

$$
\sin^22\vartheta=0.85,\quad \Delta m^2c^4=7.5\times10^{-5}\,\mathrm{eV^2},\quad E=4.0\,\mathrm{MeV},\quad L=180\,\mathrm{km} .
$$

**为什么想到这么做**：路上没有测量，照:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}变，两个定态各乘自己的时间因子。到了终点，问「是不是$\ket{\nu_{\mathrm e}}$」，再用概率的规则。前后两套规则各用一次。

**推导**：中微子几乎以光速飞，所以${t\approx\frac Lc}$。记${\varphi=\frac{(E_2-E_1)t}\hbar}$。去掉常数相位，到达时的状态是

$$
\ket\psi=\cos\vartheta\ket1+e^{-i\varphi}\sin\vartheta\ket2 .
$$

和$\ket{\nu_{\mathrm e}}$作内积，再取模的平方：

$$
P=\bigl|\cos^2\vartheta+e^{-i\varphi}\sin^2\vartheta\bigr|^2
=\cos^4\vartheta+\sin^4\vartheta+2\sin^2\vartheta\cos^2\vartheta\cos\varphi .
$$

前两项等于${1-2\sin^2\vartheta\cos^2\vartheta}$，又有${2\sin\vartheta\cos\vartheta=\sin2\vartheta}$，${1-\cos\varphi=2\sin^2\frac\varphi2}$，所以

$$
P=1-\sin^22\vartheta\,\sin^2\frac\varphi2,\qquad
\frac\varphi2=\frac{\Delta m^2c^3L}{4\hbar E}=\frac{\Delta m^2c^4\,L}{4\hbar c\,E} .
$$

代入${\hbar c=1.973\times10^{-7}\,\mathrm{eV\cdot m}}$：

$$
\frac\varphi2=\frac{7.5\times10^{-5}\times1.8\times10^5}{4\times1.973\times10^{-7}\times4.0\times10^6}\approx4.28,
\qquad P\approx1-0.85\times0.82\approx0.30 .
$$

到了那里，只有约三成还测成电子型。少掉的七成没有消失，它们成了和$\ket{\nu_{\mathrm e}}$正交的另一种。这个探测器看不见那一种。

$\ket1$、$\ket2$的份额一路上没有变，变的只是:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}。照上面的式子，距离再加长，概率先再降一点，到约 198 千米处最低，是 0.15。然后它回升，到约 264 千米处又回到 1。概率这样来回变，叫作中微子振荡（neutrino oscillation）。

日本的 KamLAND 探测器接收周围许多反应堆的中微子，平均距离约 180 千米。2002 年，它报告只收到预期的六成左右。

真实的中微子能量有高有低，反应堆有远有近，$\varphi$各不相同，平均下来比这里的三成多。要是各种$\varphi$都均匀地碰上，$\sin^2\frac\varphi2$的平均是$\frac12$。这时平均的概率约是 0.58，和六成相近。

## 常见误区

- 「测量以前，粒子其实有确定的值，只是我们不知道。」不能这么简单。

  设想沿$x$偏振的:term[光子]{id="physics.quantum-mechanics.photon"}里，一半本来就处在$\ket{45^\circ}$里，另一半处在和它正交的状态里。放一片沿$x$的:term[偏振片]{id="physics.optics.polarizer"}，两种都只有一半机会过去，实际上却个个过去。

  这只驳倒了最简单的说法。更周到的说法，单凭这一节还驳不倒，见[纠缠与贝尔不等式](lesson:physics.quantum-mechanics.entanglement)。
- 「测一次$A$，就是把$\hat A$作用在状态上，测过以后就是$\hat A\ket\psi$。」

  取${\hat A=\ket x\bra x-\ket y\bra y}$，读数是 1 或$-1$。它把${\frac1{\sqrt2}(\ket x+\ket y)}$变成${\frac1{\sqrt2}(\ket x-\ket y)}$。

  真的去测，测完是$\ket x$或$\ket y$，哪一个也不是$\hat A\ket\psi$。$\hat A$用来算概率和平均，测后的状态要用投影来求。
