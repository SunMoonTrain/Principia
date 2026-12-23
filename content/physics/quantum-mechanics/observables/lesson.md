---
id: physics.quantum-mechanics.observables
title: |
  可观测量与厄米算符
goal: |
  会判断算符是否厄米，并说明为什么可观测量对应厄米算符、测量值是它的本征值。
prerequisites: [physics.quantum-mechanics.hilbert-space]
minutes: 119
summary: |
  可观测量对应厄米算符；读数确定的状态是本征态，本征值是实数。
status: reviewed
---

## 这一节要回答的问题

气泡室（bubble chamber）的照片里，带电粒子在磁场中画出一道道弧线。量出弧有多弯，就知道粒子的动量。每条弧给出一个数，个个是实数。

可是:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）取复数值，:term[动量算符]{id="physics.quantum-mechanics.momentum-operator"}（momentum operator）里还带着一个$i$。经典力学里位置乘动量也是一个量，照搬成$\hat x\hat p$，[算出的平均](lesson:physics.quantum-mechanics.momentum-operator)却总带着虚部$\frac\hbar2$。什么样的:term[算符]{id="physics.quantum-mechanics.operator"}（operator），才配得上一个量得出来的量？

## 讲解

### 从一边挪到另一边

把许多条弧的动量取平均，还是实数。所以拿:term[波函数]{id="physics.quantum-mechanics.wave-function"}去算:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）${\expval p=\int\psi^*\hat p\psi\,\dd x}$，得到的也必须是实数。[期望值与动量算符](lesson:physics.quantum-mechanics.momentum-operator#thm-real-wave-momentum)那一节用分部积分证过，的确如此。

现在换成内积再看一遍。把矢量$\hat A\ket\psi$记作$\ket{\hat A\psi}$，它对应的:term[左矢]{id="physics.quantum-mechanics.bra"}（bra）记作$\bra{\hat A\psi}$。内积的两边对调，就变成共轭，所以

$$
\expval p=\braket\psi{\hat p\psi},\qquad \expval p^*=\braket{\hat p\psi}\psi .
$$

期望值是实数，说的就是这两个数相等。$\hat p$原来作用在右边，挪到左边去作用，结果不变。把这个性质单独拿出来，起一个名字。

::anchor{id="def-hermitian-operator"}
设:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$能作用在:term[希尔伯特空间]{id="physics.quantum-mechanics.hilbert-space"}（Hilbert space）里的一批矢量上，结果仍在空间里。这批矢量相加、乘常数以后还在这批里，空间里的每个矢量又都能用它们逼近，要多近有多近。这批矢量叫作$\hat A$的定义域（domain）。如果对定义域里任意两个矢量$\ket\phi$、$\ket\psi$，都有${\braket\phi{\hat A\psi}=\braket{\hat A\phi}\psi}$，$\hat A$就叫作:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator）。

读法：在内积里，把$\hat A$从一边挪到另一边，什么也不用改。名字来自法国数学家厄米（Charles Hermite）。

为什么要连定义域一起说：有的算符不是对每个矢量都能作用。$\hat p$要求函数能求导，$\hat x$作用以后，结果可能不再:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}（square-integrable）。同一个式子换一批函数，厄米不厄米也可能跟着变，例 1 里就看得到。

边界情况有两个：

- 这批矢量要够多。只取一个零矢量，式子总成立，却什么也没有说明。
- 状态空间是有限维时，定义域就是全部矢量。这时没有上面的麻烦。

直线上的粒子，最常用的三个算符都合格。先说清管哪些函数。:term[够好的波函数]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved wave function）要求:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），乘上 2 就不合要求了。

这里把归一化这一条去掉。连续、导数分段连续、在远处降得够快，这几条都满足的，简称够好的函数。两个够好的函数相加，仍旧够好。

::anchor{id="thm-basic-hermitian"}
定理：一个粒子在直线上运动，势能$V(x)$取实数值，除有限个点外连续，在这些点上只有有限的跳跃，也可以有无限高的墙。有墙时，下面对函数的要求只管粒子能到的地方，另外要求函数在墙上都是 0。那么：（1）$\hat x$、$\hat p$作用在够好的函数上，都是厄米算符。（2）:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）$\hat H$作用在这样的函数$\psi$上，是厄米算符：$\psi$够好，$\psi'$连续，$\psi''$除有限个点外连续、在这些点处左右极限都存在，$\hat H\psi$平方可积（有墙时，$\psi'$在墙上可以有跳跃）。

:::proof
**证明**：（1）$x$是实数，${\int\phi^*(x\psi)\,\dd x=\int(x\phi)^*\psi\,\dd x}$，$\hat x$的情形就证完了。

再看$\hat p$。取共轭时$i$变号，${(\hat p\phi)^*=i\hbar\,(\phi^*)'}$，所以

$$
\braket\phi{\hat p\psi}-\braket{\hat p\phi}\psi=-i\hbar\int\bigl(\phi^*\psi'+(\phi^*)'\psi\bigr)\dd x=-i\hbar\,\Bigl[\phi^*\psi\Bigr]_{-\infty}^{+\infty}=0 .
$$

有尖角时逐段积分。$\phi^*\psi$处处连续，中间各点的端点项两两抵消。它在远处不超过$\frac1{x^4}$的常数倍，两头也趋于 0。

有墙时，只在粒子能到的地方积分。函数在墙上是 0，那里的端点项也是 0。

（2）$V$取实数值，含$V$的两项抵消。剩下的仍是一个导数的积分：

$$
\braket\phi{\hat H\psi}-\braket{\hat H\phi}\psi=-\frac{\hbar^2}{2m}\int\bigl(\phi^*\psi'-(\phi^*)'\psi\bigr)'\,\dd x .
$$

在粒子能到的地方，括号里的函数处处连续，走向远处时趋于 0。靠近墙时，$\phi$、$\psi$趋于 0，导数有界，它也趋于 0。所以右边等于 0。

定义域够不够多，这里不证。大意是先把函数在远处剪断，有墙时在墙边也剪断，再把棱角磨圆。这样差的长度可以任意小。
:::

读法：乘一个实数，挪到哪边都一样。求导挪过去，本来要多出一个负号。$\hat p$里的$i$取共轭时也变一次号，两个负号正好抵消。

单独一个$\dv{}x$就不行。它没有$i$来抵消，挪过去变成$-\dv{}x$。所以$\hat p$里的$i$不是累赘。没有它，算出的平均是 0 或者纯虚数。

证明里要紧的是边上什么也不剩。这靠的是函数在远处降得够快，在墙上是 0。两条都是对函数的要求，不能由平方可积推出来。

### 平均总是实数

::anchor{id="thm-hermitian-expectation"}
定理：设:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$的定义域，满足:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}定义里的要求。（1）如果$\hat A$是厄米算符，$\ket\psi$是定义域里:term[归一化]{id="physics.quantum-mechanics.normalization"}的矢量，那么:term[期望值]{id="physics.quantum-mechanics.expectation-value"}${\expval A=\mel\psi{\hat A}\psi}$是实数。（2）反过来，如果对定义域里每个归一化的$\ket\psi$，$\mel\psi{\hat A}\psi$都是实数，那么$\hat A$是厄米算符。

:::proof
**证明**：记${D(\phi,\psi)=\braket\phi{\hat A\psi}-\braket{\hat A\phi}\psi}$。厄米就是说$D$总是 0。由${\braket{\hat A\psi}\psi=\braket\psi{\hat A\psi}^*}$，$D(\psi,\psi)$等于${\braket\psi{\hat A\psi}}$减去它的共轭。

（1）$D$总是 0，$\mel\psi{\hat A}\psi$就等于自己的共轭，是实数。

（2）现在知道对每个归一化的$\ket\psi$，${D(\psi,\psi)=0}$。给矢量乘上常数$c$，$D(\psi,\psi)$只多出因子$|c|^2$，所以不归一化的也一样。

把$\ket\phi+\ket\psi$代进去，展开。$D(\phi,\phi)$、$D(\psi,\psi)$都是 0，剩下

$$
D(\phi,\psi)+D(\psi,\phi)=0 .
$$

再把$\ket\phi+i\ket\psi$代进去。内积左边的$i$变成$-i$，剩下

$$
i\,D(\phi,\psi)-i\,D(\psi,\phi)=0 .
$$

两式合起来，${D(\phi,\psi)=0}$。
:::

读法：要让每个状态里算出的平均都是实数，要求不多不少，正好是厄米。对矩阵，[复内积空间那一节](lesson:math.linear-algebra.hermitian-unitary)第 8 题得到过同样的结论。

于是立刻知道，$\hat x\hat p$不是厄米算符。它的平均不是实数，违反了（1）。

边界情况：「每个状态」说的是算得出来的那些。[状态的假设](lesson:physics.quantum-mechanics.hilbert-space#def-quantum-state)说，每个非零矢量都是状态，定义域以外的也算。在那里，这个平均可能算不出来，也可能是无穷大。

::anchor{id="def-observable"}
测得出实数读数的物理量，叫作:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable）。假设：系统的每个可观测量$A$，都对应它的状态空间里的一个厄米算符$\hat A$。状态$\ket\psi$已经归一化，又在$\hat A$的定义域里时，对许多个这样的系统各测一次$A$，平均是${\expval A=\mel\psi{\hat A}\psi}$。把每次的读数平方，得到的量记作$A^2$，它的算符取$\hat A$连着作用两次，在这个状态里，它的平均是$\braket{\hat A\psi}{\hat A\psi}$。

读法：每个测得出来的量，都有一个算符管着它。状态在定义域里时，由它和算符就算得出平均。读数平方以后的平均，也由同一个算符去算。

为什么是厄米算符：读数是实数，平均也就是实数。只要承认平均由一个算符这样给出，由「平均都是实数，就是厄米」那条定理，它只能是厄米的。

承认的这一条，本身推不出来，要靠算出的结果和实验相符。$A^2$怎样算，这里也没有推导。所以它们都是假设。

这条假设把前面几节的规则推广了。:term[量子化规则]{id="physics.quantum-mechanics.quantization-rule"}（quantization rule）把经典的式子改写成算符，位置、动量、能量的算符都是这样来的。式子里$x$和$p$相乘、先后不好定时，不厄米的写法现在可以先去掉。

有的系统没有$x$和$p$可写，例如电子的:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）。这时算符就是有限维空间里的一个矩阵，照样合用。

边界情况：反过来，是不是每个厄米算符都有办法去量，这条假设没有说。写得出算符，不等于造得出仪器。

### 算符写成矩阵

状态按一组[正交规范基](lesson:physics.quantum-mechanics.hilbert-space#def-orthonormal-basis)（orthonormal basis）展开，就成了一列数。这时:term[算符]{id="physics.quantum-mechanics.operator"}也成了一张数表。

::anchor{id="def-matrix-element"}
设$\ket{e_1},\ket{e_2},\dots$是状态空间的正交规范基，每个$\ket{e_n}$都在$\hat A$的定义域里。数${A_{mn}=\mel{e_m}{\hat A}{e_n}}$叫作$\hat A$在这组基下的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）。把$A_{mn}$写在第$m$行第$n$列，排成的表就是$\hat A$在这组基下的矩阵。

读法：把$\hat A$作用在第$n$个基矢上，再看结果在第$m$个方向上有多少。所以第$n$列就是$\ket{\hat Ae_n}$的各个分量。主对角元$A_{nn}$，是状态$\ket{e_n}$里的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}。

$\hat A$厄米时，把它挪到左边，再对调内积，得

$$
A_{mn}=\braket{e_m}{\hat Ae_n}=\braket{\hat Ae_m}{e_n}=\braket{e_n}{\hat Ae_m}^*=A_{nm}^* .
$$

主对角元是实数，关于主对角线对称的两个数互为共轭。有限维时，这样的表正是[厄米矩阵](lesson:math.linear-algebra.hermitian-unitary#def-hermitian)（Hermitian matrix）。反过来，厄米矩阵也能从复内积的一边挪到另一边，所以有限维的:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}就是厄米矩阵。

为什么这样定义：设$\ket\psi$的分量是${c_n=\braket{e_n}\psi}$。$\hat A$作用以后，第$m$个分量是

$$
\braket{e_m}{\hat A\psi}=\sum_nA_{mn}c_n ,
$$

正是矩阵乘一列数。

边界情况：基里有无穷多个矢量时，展开式按长度收敛，不能随手把$\hat A$搬进求和号。这里不必搬，$\hat A$厄米就够了。先把它挪到左边，${\braket{e_m}{\hat A\psi}=\braket{\hat Ae_m}\psi}$，再用[内积的展开](lesson:physics.quantum-mechanics.hilbert-space#thm-orthonormal-expansion)，得到的就是上面的式子。

换一组基，同一个算符的矩阵就不同。

::anchor{id="thm-matrix-basis-change"}
定理：$\ket{e_1},\dots,\ket{e_N}$和$\ket{f_1},\dots,\ket{f_N}$是同一个$N$维空间的两组正交规范基，${U_{mn}=\braket{f_m}{e_n}}$。算符$\hat A$在前一组基下的矩阵是$A$，在后一组基下的矩阵是$A'$。那么${A'=UAU^{-1}}$，$U^{-1}$就是$U$的共轭转置（conjugate transpose）。

:::proof
**证明**：在$\hat A$的两边各插进${\sum_n\ket{e_n}\bra{e_n}=1}$，

$$
A'_{mk}=\mel{f_m}{\hat A}{f_k}=\sum_n\sum_l\braket{f_m}{e_n}\mel{e_n}{\hat A}{e_l}\braket{e_l}{f_k} .
$$

最后一个因子是$U_{kl}^*$。它正是$U$的共轭转置里，第$l$行第$k$列的数。$U$是[酉矩阵](lesson:physics.quantum-mechanics.hilbert-space#thm-basis-change)（unitary matrix），共轭转置就是逆。
:::

读法：从右往左念。先把新的分量换回旧的，照旧的矩阵作用，再换成新的。这和线性代数里[换基时矩阵的变法](lesson:math.linear-algebra.similarity#thm-change-operator)是一回事，那里的$P$是这里的$U^{-1}$。算符本身没有动，厄米不厄米也和用哪组基无关。

### 读数确定的状态

平均说清了，单次的读数呢？先看一种特别的状态：对许多个处在这种状态的系统各测一次$A$，读数个个一样。

读数散开多少，用标准差（standard deviation）来量。它等于平方的平均减去平均的平方，再开方。

::anchor{id="def-observable-deviation"}
设$\hat A$是:term[可观测量]{id="physics.quantum-mechanics.observable"}$A$的:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，$\ket\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，又在$\hat A$的定义域里。$A$的标准差规定为${\sigma_A=\sqrt{\braket{\hat A\psi}{\hat A\psi}-\expval A^2}}$。

为什么是它：读数平方以后的平均，照可观测量的假设，就是$\braket{\hat A\psi}{\hat A\psi}$。$\hat A$能连着作用两次时，把其中一个挪到左边，$\mel\psi{\hat A^2}\psi$也就是它。

边界情况：这个式子只要$\hat A$作用一次。$\psi(x)$有尖角时，$\hat p$没法接着作用第二次。$\braket{\hat p\psi}{\hat p\psi}$却照样算得出，等于$\hbar^2\int|\psi'|^2\,\dd x$。这正是[有尖角时的规定](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)。

::anchor{id="def-eigenstate"}
设$\ket a$是:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$定义域里的非零矢量。如果有一个数$a$，使${\hat A\ket a=a\ket a}$，$\ket a$就叫作$\hat A$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），$a$叫作$\ket a$所属的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）。本征态写成函数时，又叫本征函数（eigenfunction）。

读法：$\hat A$作用上去，矢量只多出一个倍数，描述的还是同一个状态。数学里把这两样叫作[特征值、特征向量](lesson:math.linear-algebra.eigenvalues#def-eigen)（eigenvector），特征函数也是同一个意思。物理里习惯说「本征」。

为什么单独起名：:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）满足${\hat H\psi=E\psi}$。$\psi$:term[够好]{id="physics.quantum-mechanics.well-behaved-wave-function"}时，它就是$\hat H$的本征态，能量是本征值。别的可观测量，也可以有这样的状态。

边界情况：零矢量不算，本征值却可以是 0。$a$在定义里没有要求是实数，$\hat A$厄米时才推得出来。

::anchor{id="thm-determinate-state"}
定理：设$\hat A$是厄米算符，$\ket\psi$归一化，在$\hat A$的定义域里。那么${\sigma_A^2=\bigl\lVert\hat A\ket\psi-\expval A\ket\psi\bigr\rVert^2}$。所以，${\sigma_A=0}$当且仅当$\ket\psi$是$\hat A$的本征态，这时所属的本征值就是$\expval A$。

:::proof
**证明**：$\hat A$厄米，所以$\expval A$是实数，${\braket{\hat A\psi}\psi=\braket\psi{\hat A\psi}=\expval A}$。把右边展开：

$$
\braket{\hat A\psi}{\hat A\psi}-2\expval A\cdot\expval A+\expval A^2\braket\psi\psi=\braket{\hat A\psi}{\hat A\psi}-\expval A^2=\sigma_A^2 .
$$

它是一个矢量的长度的平方，等于 0 时，这个矢量是零矢量，也就是${\hat A\ket\psi=\expval A\ket\psi}$。

反过来，设${\hat A\ket\psi=a\ket\psi}$。和$\bra\psi$作内积，得${\expval A=a}$。右边那个矢量就是零矢量，${\sigma_A=0}$。
:::

读法：标准差是 0，就是说各个系统的读数都等于平均值，不散开（[概率是 1](lesson:math.probability.variance)）。所以在定义域里，读数确定的状态正好就是本征态，那个确定的读数正好就是本征值。

[定态](lesson:physics.quantum-mechanics.stationary-states#thm-stationary)那一节留下一个问题：每次测能量，是不是都得到$E$？那里算出${\sigma_H=0}$，现在可以回答了，是的。

### 本征值和本征态的性质

::anchor{id="thm-hermitian-eigen"}
定理：设$\hat A$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}。（1）它的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}都是实数。（2）属于不同本征值的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}两两正交。（3）设$k$个本征态线性无关，都属于同一个本征值$a$，那么它们的线性组合只要不是零矢量，也是属于$a$的本征态，从中可以选出$k$个两两正交、长度是 1 的。

:::proof
**证明**：（1）设${\hat A\ket a=a\ket a}$。除以长度，:term[归一化]{id="physics.quantum-mechanics.normalization"}以后仍是本征态。这时${a=\expval A}$，是实数。

（2）设${\hat A\ket a=a\ket a}$，${\hat A\ket b=b\ket b}$，${a\ne b}$。把$\hat A$从右边挪到左边，再用$a$是实数：

$$
b\braket ab=\braket a{\hat Ab}=\braket{\hat Aa}b=a\braket ab .
$$

${a\ne b}$，所以${\braket ab=0}$。

（3）$\hat A$是线性的，每一项都乘上同一个$a$，合起来还是乘上$a$。再对这$k$个矢量做[施密特正交化](lesson:math.linear-algebra.gram-schmidt#thm-gram-schmidt)（Gram–Schmidt process），得到的都是它们的组合。那条定理对实的内积写，[复内积照样成立](lesson:math.linear-algebra.hermitian-unitary#def-complex-inner-product)。
:::

读法：读数确定的状态，读数自动是实数。两个状态的读数各自确定、又不相同，它们就互相垂直。

[不同能量的定态正交](lesson:physics.quantum-mechanics.stationary-states#thm-stationary-orthogonal)是（2）的特例。回头看那里的证明，真正用到微分方程的只有一步，就是$\hat H$能从一边挪到另一边。其余的，换成别的厄米算符也一样。

能量相同的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，那里没有说。（3）补上了：它们不一定正交，总可以换成正交的。同一个能量有不止一个线性无关的定态，叫作:term[简并]{id="physics.quantum-mechanics.degeneracy"}（degeneracy），见[三维势箱与简并](lesson:physics.quantum-mechanics.three-dimensional-box)。

### 本征态够不够用

一般的状态，读数不确定。要拿:term[本征态]{id="physics.quantum-mechanics.eigenstate"}去拼它，先得问：拼得出来吗？

::anchor{id="thm-finite-eigenbasis"}
定理：设状态空间是$N$维的，$\hat A$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}。那么$\hat A$的本征态里，可以选出$N$个，组成状态空间的正交规范基。在这组基下，$\hat A$的矩阵是对角矩阵（diagonal matrix），主对角元就是各个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}。

:::proof
**证明**：任取一组正交规范基，$\hat A$的矩阵是厄米矩阵。由[谱定理](lesson:math.linear-algebra.hermitian-unitary#thm-hermitian-spectral)（spectral theorem），它的特征向量可以组成$\C^N$的正交规范基。把每个特征向量当作一列分量，就得到要找的本征态$\ket{a_1},\dots,\ket{a_N}$。它们之间的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}是${\mel{a_m}{\hat A}{a_n}=a_n\braket{a_m}{a_n}}$，${m\ne n}$时都是 0。
:::

读法：有限维时，每个厄米算符都找得到一组互相垂直的坐标轴。沿着这组轴看，它只是把各个分量分别乘上一个实数。

状态空间是无穷维时，单靠厄米推不出这个结论。第 6 题的:term[算符]{id="physics.quantum-mechanics.operator"}是厄米的，却一个本征态也没有。所以要另外假设。

::anchor{id="def-complete-eigenstates"}
假设（本征态够用）：状态空间是无穷维，:term[可观测量]{id="physics.quantum-mechanics.observable"}$A$的读数只取分立的值时，从$\hat A$的本征态里可以选出状态空间的一组正交规范基。

读法：读数只取分立的值时，算符不单要厄米，本征态还要多到能展开每个状态。

为什么当假设：一个一个地看，常常证得出来。例如:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）里的$\hat H$，[希尔伯特空间与狄拉克符号](lesson:physics.quantum-mechanics.hilbert-space#thm-orthonormal-expansion)那一节由傅里叶级数证过。例 1 的动量也证得出来。对一切可观测量，这里没有一个统一的证明。

边界情况：读数能连续地变时，这条假设不管。直线上粒子的动量就是这样。

解${\hat p\psi=p\psi}$，得到的只有$e^{ipx/\hbar}$的倍数。$p$是实数时，它的模处处一样。$p$不是实数时，它在一头越来越大。

这些函数都不能:term[归一化]{id="physics.quantum-mechanics.normalization"}，不在状态空间里。人们也常把$e^{ipx/\hbar}$叫作动量的本征函数，但它不是这里说的本征态。正交规范基要排得成一列，它们也排不成。

位置更极端。${(x-a)\psi=0}$要求$\psi$在${x=a}$以外都是 0，这就是零矢量。

所以在直线上，$\hat x$、$\hat p$都没有本征态。算得出$\sigma_x$、$\sigma_p$的状态，两者都大于 0。位置或动量可以很准，不能完全确定。

状态仍旧展得开，只是求和要换成积分，怎样换见[动量表象](lesson:physics.quantum-mechanics.momentum-space)。

数学上还有一个比厄米更严的要求，叫自伴（self-adjoint）。两者差在定义域取得够不够大，有限维时没有差别。第 6 题给出一个分得出它们的例子。

这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。这句话在这一节管两件事：

- 可观测量的算符，验过厄米，就当它也是自伴的，不再另查。第 6 题的算符除外，那里正要看两者的差别。
- 无穷维、读数只取分立的值时，可观测量的本征态够展开每个状态。读数能连续地变时，单靠本征态不够，换成积分也展得开。既有分立、又有连续的，求和、积分两样都用。

### 每次的读数

读数确定时，它就是:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}，这一条由:term[可观测量]{id="physics.quantum-mechanics.observable"}的假设推得出来。别的状态里，读数每次可以不同。它们会是些什么数？

::anchor{id="def-measured-values"}
假设（测量值）：设可观测量$A$的:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$，有一组:term[本征态]{id="physics.quantum-mechanics.eigenstate"}组成状态空间的正交规范基。那么不管系统处在哪个状态，每次测$A$，读数都是$\hat A$的某一个本征值。

读法：状态决定读数怎样散开。能读出哪些数，由算符定，和状态无关。

为什么这样假设：前面只管到平均值和标准差，一般管不到单独一次的读数。所以推不出这句话。

支持它的是实验。原子里的电子被束缚时，测出的能量集中在一个个分立的值上，正是算出的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）。

严格说，原子还不合这条假设的条件。电子脱离原子以后，能量可以连续地变，要连这一部分一起算，才展得开每个状态。只看电子的:term[自旋]{id="physics.quantum-mechanics.spin"}，条件就满足了，它的状态空间是二维的。沿一个方向去测自旋，也只读得出两个值。

边界情况：位置和动量在直线上没有本征态，这条管不到。它们的读数连续地铺开，测位置的规则是:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}（Born rule）。

哪些是推出来的，哪些是假设，要分清：

- 推出来的：:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}的平均算得出来时是实数，本征值是实数，不同本征值的本征态正交。有限维时，本征态够用。再加上可观测量的假设，在定义域里，读数确定的状态就是本征态，读数就是本征值。
- 假设：可观测量对应厄米算符，平均由它给出。$A^2$的算符是$\hat A$连着作用两次，平均是$\braket{\hat A\psi}{\hat A\psi}$。
- 假设：无穷维、读数只取分立的值时，本征态够用。
- 假设：本征态够用时，每次的读数都是本征值。

在一个给定的状态里，这一次得到哪个本征值，各有多大的机会，还没有说。这留给[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)。

## 几何图像

![四个圆环，标着 n = 0、1、−1、2，下面依次写着 p = 0、h/C、−h/C、2h/C。每个环上等距地画着十二支一样长的小箭头，环里的小圆点标出 x = 0，细弧线指出 x 沿逆时针增加。n = 0 的箭头全都朝右。n = 1 的箭头沿环逆时针转一圈，全都背着圆心。n = −1 的箭头沿环顺时针转一圈。n = 2 的箭头沿环逆时针转两圈。x = 0 处的蓝箭头都朝右](ring.svg)

这是例 1 里圆环上动量的四个:term[本征态]{id="physics.quantum-mechanics.eigenstate"}。每支箭头画的是那一点上的复数$\psi$，朝右是正实数，朝上是$i$的正数倍。

箭头都一样长，所以电子在环上各处的机会均等。沿着环走，箭头转得越快，动量的大小越大。往哪边转，说的是电子绕哪个方向。

走完一圈，箭头必须转回原样，只能转整数圈。所以动量是一格一格的。

${n=1}$和${n=-1}$的实部一样，单画实部分不出绕行的方向。

## 例题

### 例 1　环里的电子

2000 年前后，有人在半导体里长出了直径几十纳米的小环，一个环里只装一两个电子。

只看一个电子。环极细时，横向高一级的状态，能量要高出许多。沿环的那点能量和低温下的热运动，都不够把电子送上去。所以它在横向总处在能量最低的状态，只剩沿环的运动。

真实的环有宽度，环里也不是处处平坦，这里都不计。周长是$C$，$x$和${x+C}$是同一点。内积从 0 积到$C$。

证明动量$\hat p$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，求它的全部:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}和:term[归一化]{id="physics.quantum-mechanics.normalization"}的本征函数。这些本征函数够不够展开每个状态？${C=100\,\mathrm{nm}}$时，相邻两个本征值差多少？

**为什么想到这么做**：直线上靠函数在远处趋于 0、在墙上是 0，去掉边上的项。环没有远处，也没有墙，这两条都用不上，要重新看分部积分剩下什么。

**推导**：先定下管哪些函数。${x=0}$只是开始量的地方，:term[波函数]{id="physics.quantum-mechanics.wave-function"}在那里也要连续。所以取连续、分段光滑（piecewise smooth）、满足${\psi(C)=\psi(0)}$的函数。对这样的$\phi$、$\psi$，

$$
\braket\phi{\hat p\psi}-\braket{\hat p\phi}\psi=-i\hbar\,\Bigl[\phi^*\psi\Bigr]_0^C=-i\hbar\bigl(\phi^*(C)\psi(C)-\phi^*(0)\psi(0)\bigr)=0 .
$$

所以$\hat p$是厄米的。直线上，两头各自是 0。这里两头不是 0，但是相等，互相抵消。

再求本征值。先不假定$p$是实数，${-i\hbar\psi'=p\psi}$的解是${\psi=c\,e^{ipx/\hbar}}$。绕一圈要接上，${e^{ipC/\hbar}=1}$，$\frac{pC}\hbar$就只能是$2\pi$的整数倍。归一化以后，

$$
p_n=\frac{nh}C,\qquad \psi_n(x)=\frac1{\sqrt C}\,e^{2\pi inx/C},\qquad n=0,\pm1,\pm2,\dots
$$

没有要求$p$是实数，它自己成了实数，和定理说的一样。这些本征值互不相同，所以$\psi_n$两两正交，也不必再去积分。

够不够展开，看[傅里叶级数](lesson:math.analysis.fourier-series#def-fourier-series-2l)（Fourier series）。周期是$C$的正弦、余弦，都是$\psi_n$和$\psi_{-n}$的组合。照[势阱那里的论证](lesson:physics.quantum-mechanics.hilbert-space#thm-orthonormal-expansion)，环上每个:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}的函数，傅里叶级数都按长度收敛。

所以$\psi_n$组成正交规范基。这里「:term[本征态]{id="physics.quantum-mechanics.eigenstate"}够用」是定理，不必假设。

最后代入${C=100\,\mathrm{nm}}$，相邻两个本征值相差

$$
\frac hC=\frac{6.63\times10^{-34}\,\mathrm{J\cdot s}}{1.00\times10^{-7}\,\mathrm m}=6.63\times10^{-27}\,\mathrm{kg\cdot m/s} .
$$

能量为 1 eV 的自由电子，动量约是它的八十倍。所以这一格不算大，要在低温下的小环里才显得出来。

直线上什么动量都可以取，弯成环以后，就只剩一格一格的。变的不是$\hat p$的式子，是它管的函数。

${n\ne0}$时，绕一圈正好装下$|n|$个波长。这也是德布罗意给:term[玻尔模型]{id="physics.quantum-mechanics.bohr-model"}（Bohr model）画的[那幅图](lesson:physics.quantum-mechanics.matter-waves)。

### 例 2　乙烯的双键为什么扭不动

乙烯分子（ethylene）里，两个碳原子之间有一根双键。像乙烷（ethane）那样，碳原子之间只有一根单键时，分子的两头很容易绕着它转动。绕着双键却几乎转不动。

1930 年前后，休克尔（Erich Hückel）用量子力学解释了它。下面的算法是后来用他的名字命名的那种近似。

双键比单键多出两个电子，每个碳原子各出一个。一个电子守在第一个碳旁边的状态记作$\ket1$，守在第二个碳旁边的记作$\ket2$。两者其实有些重叠，这里略去，当作正交规范基。也不算两个电子之间的排斥。

单个电子的能量$\hat H$，在这组基下的矩阵是

$$
\begin{pmatrix}E_0&-A\\-A&E_0\end{pmatrix},\qquad A>0 .
$$

（1）求能量的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}和:term[本征态]{id="physics.quantum-mechanics.eigenstate"}。（2）一个状态至多放两个电子。两个电子都放进能量低的状态，比各守一个碳时，总能量低多少？

（3）乙烯强烈地吸收波长约$170\,\mathrm{nm}$的光。把它当作一个电子从低的状态跳到高的状态，$A$约是多少？

（4）把分子的一头绕双键扭$90^\circ$，两个状态之间的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}变成 0。扭过去要多少能量？

**为什么想到这么做**：$\ket1$、$\ket2$里能量的平均都是$E_0$，但它们不是本征态，能量不确定。能量确定的状态，要由矩阵的特征向量来找。

**推导**：（1）本征值$E$满足${(E_0-E)^2-A^2=0}$，所以${E=E_0\mp A}$。

${E=E_0-A}$时，第一行给出${Ac_1-Ac_2=0}$，两个分量相等。${E=E_0+A}$时，两个分量相反。:term[归一化]{id="physics.quantum-mechanics.normalization"}以后，

$$
E_0-A:\ \frac{\ket1+\ket2}{\sqrt2},\qquad E_0+A:\ \frac{\ket1-\ket2}{\sqrt2} .
$$

本征值不同，两个本征态果然正交。换到这一组基，矩阵就成了对角的，主对角元是$E_0-A$和$E_0+A$。

[希尔伯特空间与狄拉克符号](lesson:physics.quantum-mechanics.hilbert-space)例 2 的双量子点，两个:term[定态]{id="physics.quantum-mechanics.stationary-state"}也是这个样子。那里是直接给出的，这里看到了它们的来历：它们是能量矩阵的本征态。

（2）各守一个碳时，能量的平均合起来是$2E_0$。都放进低的状态，是${2(E_0-A)}$，低了$2A$。电子不再专属于哪个碳，能量反而低。两个碳因此被拉在一起，多出来的那根键就是它。

（3）跳上去要的能量是${(E_0+A)-(E_0-A)=2A}$，等于:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的能量：

$$
2A\approx\frac{1240\,\mathrm{eV\cdot nm}}{170\,\mathrm{nm}}\approx7.3\,\mathrm{eV},\qquad A\approx3.6\,\mathrm{eV} .
$$

（4）${A=0}$时，两个本征值都是$E_0$，（2）里低下来的$2A$全没有了。照这个模型，扭过去要约$7.3\,\mathrm{eV}$。

实测约是$2.8\,\mathrm{eV}$。模型算得太大，主要因为电子之间的排斥和两个状态的重叠都没有算，它只能给出趋势。可是室温下热运动的能量只有约$0.03\,\mathrm{eV}$，两个数都比它大得多，所以双键扭不动。

## 常见误区

- 「$-i\hbar\dv{}x$这个式子写出来，就是厄米的。」还要看它作用在哪些函数上。在例 1 的环上，如果不要求${\psi(C)=\psi(0)}$，分部积分在边上就会剩下东西，挪过去便不相等。
- 「:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}是实数，读数也是实数，所以证明了读数总是本征值。」两样都是实数，不等于是同一批数。由:term[可观测量]{id="physics.quantum-mechanics.observable"}的假设推得出：读数确定时，它就是本征值。在别的状态里，读数取本征值是另外的假设。
