---
id: physics.quantum-mechanics.hilbert-space
title: |
  希尔伯特空间与狄拉克符号
goal: |
  会把量子态看成希尔伯特空间里的矢量，并用狄拉克符号写内积和展开式。
prerequisites: [physics.quantum-mechanics.infinite-well, math.linear-algebra.hermitian-unitary]
minutes: 113
summary: |
  状态是希尔伯特空间里的非零矢量；$\psi(x)$和展开系数都是它的坐标。
status: reviewed
---

## 这一节要回答的问题

把一个原子关在两堵光墙之间。它的状态可以画成一条曲线$\psi(x)$，也可以写成一串数$c_1,c_2,c_3,\dots$。曲线铺在空间里，那串数里却根本没有位置。

两种写法没有一点相像，说的却是同一个状态。哪一个才是状态本身？

## 讲解

### 箭头和它的坐标

在纸上画一支箭头，再画两根互相垂直的坐标轴，箭头就有了两个分量。把坐标轴转过一个角，两个分量一般都变了，箭头却没有动。

分量是箭头在某一组轴上的坐标，不是箭头本身。也有不管用哪组轴，算出来都一样的量，例如箭头的长度、两支箭头的夹角。它们才属于箭头。

:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）也像这样。在[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)里，状态按:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）拆开，得到一串:term[展开系数]{id="physics.quantum-mechanics.expansion-coefficient"}（expansion coefficient）$c_n$。${\sum|c_n|^2=1}$，就好比各个分量的平方加起来，等于长度的平方。

这一节把这个比方变成正式的说法：状态是一个矢量，$c_1,c_2,\dots$是它的坐标，$\psi(x)$也是。要这样说，先得让波函数能像箭头那样相加、乘常数、量长度。

### 平方可积的函数也是矢量

::anchor{id="thm-square-integrable-space"}
定理：设$f(x)$、$g(x)$取复数值，除有限个点外连续，在这些点处左、右极限都存在，又都是:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}（square-integrable）的，$c$是复数。那么：（1）$cf$、$f+g$也是这样的函数，（2）积分${\braket fg=\int_{-\infty}^{+\infty}f^*g\,\dd x}$绝对收敛（absolutely convergent）。（3）${\braket fg=\braket gf^*}$，$\braket fg$对$g$是线性的，$\braket ff$是非负实数。（4）${\braket ff=0}$时，$f$除有限个点外都是 0。

:::proof
**证明**：在每一点都有${(|f|-|g|)^2\ge0}$，展开得

$$
2|f||g|\le|f|^2+|g|^2 .
$$

（2）所以${|f^*g|\le\frac12\bigl(|f|^2+|g|^2\bigr)}$，右边的积分收敛。在远处两个函数都连续，由[比较判别法](lesson:math.calculus.improper-integrals#thm-improper-comparison)（comparison test），$|f^*g|$的积分也收敛。$f^*g$的实部、虚部各自绝对收敛。

（1）${|f+g|\le|f|+|g|}$，平方以后再用上面的不等式：

$$
|f+g|^2\le|f|^2+2|f||g|+|g|^2\le2|f|^2+2|g|^2 .
$$

右边的积分收敛，左边的也收敛。两个函数的例外点合起来仍是有限个。$cf$的情形是显然的。

（3）${(f^*g)^*=g^*f}$，积分以后就是第一条。积分是线性的，所以$\braket fg$对$g$线性。${f^*f=|f|^2\ge0}$，积分不会是负数。

（4）要是在某个连续点$x_0$处${f(x_0)\ne0}$，紧靠它的一小段上就有${|f|^2>\frac12|f(x_0)|^2}$。这一小段上的积分已经大于 0，和${\braket ff=0}$矛盾。所以$f$在每个连续点都是 0，不为 0 的只能在那有限个点上。
:::

读法：两个平方可积的形状叠起来，仍旧平方可积。任意两个之间，都算得出一个复数。它和$\C^n$里的做法一样：对应的值相乘再相加，前一个先取共轭，只是把求和换成了积分。

这和[复内积](lesson:math.linear-algebra.hermitian-unitary#def-complex-inner-product)（complex inner product）的约定一致，对第二个变量线性。那里写$\langle\vb u,\vb v\rangle$，这里把逗号换成竖线。第一个变量乘上$c$，内积就乘上$c^*$。

还差一点。复内积要求，和自己的内积是 0 的，只有零矢量。（4）却留下一个漏洞：只在个别点上不为 0 的函数，$\braket ff$也是 0。

补救的办法，是把只差在有限个点上的函数算作同一个矢量。物理上正该这样：改动有限个点的值，每个积分都不变，粒子落在每一段里的概率也不变。连续的:term[波函数]{id="physics.quantum-mechanics.wave-function"}不受影响，两个连续函数要是只差在有限个点上，就处处相等。

这样约定以后，$\braket fg$就是复内积，这类函数组成一个复数上的矢量空间（vector space）。复内积空间里证过的，这里照样能用。例如[柯西-施瓦茨不等式](lesson:math.linear-algebra.hermitian-unitary#def-complex-inner-product)（Cauchy–Schwarz inequality），写成积分就是

$$
\Bigl|\int_{-\infty}^{+\infty}f^*g\,\dd x\Bigr|^2\le\int_{-\infty}^{+\infty}|f|^2\,\dd x\cdot\int_{-\infty}^{+\infty}|g|^2\,\dd x .
$$

边界情况：再放宽一些，例外的点可以有无穷多个。有的函数在每个:term[有理点]{id="math.number-theory.rational-point"}（rational point）上都不是 0，平方以后，:term[黎曼积分]{id="math.analysis.riemann-integral"}（Riemann integral）照样等于 0。这时要说「几乎处处」（almost everywhere）是 0。意思是，不为 0 的点可以用一列区间盖住，区间的总长要多小有多小。

### 希尔伯特空间

势阱里的展开式有无穷多项。无穷多个矢量加起来，会不会落到空间外面去？所以除了内积，还要一个条件。

::anchor{id="def-hilbert-space"}
设$V$是复数上的矢量空间，带着复内积，矢量$v$的长度是${\lVert v\rVert=\sqrt{\braket vv}}$。$V$里的一列矢量$v_1,v_2,\dots$，如果${\lVert v_m-v_n\rVert}$在$m$、$n$都趋于无穷时趋于 0，就说它们的相互距离趋于 0。如果每一列这样的矢量，都有$V$里的一个矢量$v$作极限，也就是${\lVert v_n-v\rVert\to0}$，就说$V$是完备的（complete）。完备的复内积空间叫作:term[希尔伯特空间]{id="physics.quantum-mechanics.hilbert-space"}（Hilbert space）。

读法：在这个空间里能相加、能量长度、能判断垂直，而且该有极限的地方都有极限。

为什么要完备：这和[实数的完备性](lesson:math.analysis.completeness)是一个意思。只用有理数，$\sqrt2$那里就是一个洞，可以逼近到要多近有多近，却没有东西等在那里。放到数列上，说的就是:term[柯西列]{id="math.analysis.cauchy-sequence"}（Cauchy sequence）都有极限。

最简单的例子是$\C^n$。一列矢量的相互距离趋于 0，每个分量的相互距离也就趋于 0。各个分量都有极限，合起来就是极限矢量。

边界情况：上面那一类:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}的函数，还不完备。取${f(x)=x^{-1/4}}$（${0<x<1}$），别处是 0。${|f|^2=x^{-1/2}}$，积分是 2。

把$f$高出$N$的部分削平，得到$f_N$。再取${M>N}$，两次削平的结果只在${0<x<N^{-4}}$里不同，差不超过$f$，所以

$$
\lVert f_M-f_N\rVert^2\le\int_0^{N^{-4}}x^{-1/2}\,\dd x=\frac2{N^2} .
$$

这些$f_N$的相互距离趋于 0，极限该是$f$。可是$f$在 0 旁边趋于无穷大，已经不在那一类里。

那一类里也没有别的极限。假如有一个，记作$g$。取定一个正数$\delta$，只看${x\ge\delta}$的部分。靠后的$f_N$都没有削到这里，在这里就等于$f$。

所以$|g-f|^2$在这里的积分，不超过${\lVert g-f_N\rVert^2}$，$N$变大时趋于 0。这个积分又和$N$无关，只能是 0。由平方可积函数那条定理的（4），$g$在这里除有限个点外都和$f$相同。

$\delta$可以取得任意小，于是$g$在 0 处也没有有限的右极限，还是不在那一类里。

只把这一个收进来不够，还有更怪的极限。要一次补全，得把黎曼积分换成勒贝格积分（Lebesgue integral）。补全以后，新添的每个矢量，都可以用原来那类函数去逼近，要多近有多近。所以平常计算，仍只和原来那类函数打交道。

这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。在这一节，这句话管的是函数空间的完备。下面就把补全了的平方可积函数，当作一个希尔伯特空间来用。

### 状态是矢量

::anchor{id="def-quantum-state"}
假设：一个物理系统在某一时刻的状态，由某个:term[希尔伯特空间]{id="physics.quantum-mechanics.hilbert-space"}里的一个非零矢量描述。反过来，这个空间里的每个非零矢量，都描述系统可以处在的一个状态。约定：两个非零矢量，其中一个是另一个的非零复数倍时，算同一个状态，否则算不同的状态。

读法：一个状态对应空间里的一个方向，一个方向也对应一个状态。矢量有多长不要紧，整个乘上$-1$或$i$，也算同一个方向。通常取长度是 1 的，这就是:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）。归一化以后，还可以乘一个模是 1 的常数相位。

为什么倍数不算：:term[波函数]{id="physics.quantum-mechanics.wave-function"}乘上一个非零常数，归一化以后又回到原来的，至多差一个常数相位。[波函数与概率诠释](lesson:physics.quantum-mechanics.wavefunction#def-relative-phase)那一节有个约定：只差常数相位的，是同一个状态，否则就不是。这里照用那个约定，只是没有归一化的也算进去。

「否则就不是」的根据在以后。不成倍数的两个矢量，原则上总有一种测量能显出差别，见[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)。

边界情况：零矢量不描述任何状态。不要紧的只是整个矢量的倍数。:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）里单独给一项乘上常数，一般就换了一个状态。

「每个非零矢量」里，也有能量的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）是无穷大的。照假设它们也算状态，不过是理想化。实际做得出来的，只是离它们很近、能量有限的状态。这样规定，就不必在空间里划一条线，把有的矢量除外。

有的系统，叠加另有限制。例如总电荷不同的两个状态，通常认为叠加不出新的状态，这叫超选择规则（superselection rule）。这时每一种总电荷各用一个空间，上面的假设在每个空间里照旧。这几节用不到它。

哪些是假设，哪些是推出来的，要和[那一节的三条假设](lesson:physics.quantum-mechanics.wavefunction)对上：

- 假设一说，状态由波函数描述。现在放宽成希尔伯特空间里的非零矢量，仍旧是假设。一个粒子在一条直线上运动时，这个空间由补全了的:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}函数组成。
- 假设二说，波函数可以叠加。平方可积的函数相加、乘常数以后，还是空间里的矢量，这是定理。空间里的非零矢量都是可以处在的状态，连补全时添进来的也算，这是假设。合起来，就有那里说的叠加。
- 假设三是:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}（Born rule），说怎样由$\psi(x)$算概率。这里一点没有动它。

推出来的，有上面平方可积函数的定理，还有下面的展开和换基。约定有三条：只差非零倍数的矢量才算同一个状态，用哪一组基，内积里哪一边取共轭。第一条在那一节也是约定，不是假设。

### 右矢和左矢

同一个矢量可以有许多组坐标，最好有一种不提坐标的写法。1939 年，狄拉克（Paul Dirac）给出了这样一套记号。

::anchor{id="def-ket-bra"}
:term[希尔伯特空间]{id="physics.quantum-mechanics.hilbert-space"}里的矢量写成$\ket\psi$，叫作:term[右矢]{id="physics.quantum-mechanics.ket"}（ket）。取定一个$\ket\phi$，「拿它放在前面，和别的矢量作内积」是一条规则，把每个$\ket\psi$变成一个复数。这条规则写成$\bra\phi$，叫作:term[左矢]{id="physics.quantum-mechanics.bra"}（bra），它接上右矢，就是内积$\braket\phi\psi$。这套记号叫作:term[狄拉克符号]{id="physics.quantum-mechanics.dirac-notation"}（Dirac notation）。

读法：右矢说的是一个状态，左矢像一把尺，等着去量别的状态。英文的括号是 bracket，拆成两半，就是 bra 和 ket。尖括号里写的只是名字，第$n$个:term[定态]{id="physics.quantum-mechanics.stationary-state"}可以就写成$\ket n$。

为什么把内积拆开：两半可以分开搬动，下面的展开和换基，都靠这一点变得一目了然。

内积对第二个变量线性，所以左矢这条规则是线性的。数学里把这样的规则叫作:term[线性泛函]{id="math.linear-algebra.linear-functional"}（linear functional）：

$$
\bra\phi\bigl(a\ket\alpha+b\ket\beta\bigr)=a\braket\phi\alpha+b\braket\phi\beta .
$$

内积对第一个变量要取共轭，所以右矢乘上常数，对应的左矢乘的是共轭：

$$
c\ket\phi\ \leftrightarrow\ c^*\bra\phi,\qquad a\ket\alpha+b\ket\beta\ \leftrightarrow\ a^*\bra\alpha+b^*\bra\beta .
$$

例如$\ket1$、$\ket2$正交（orthogonal），长度都是 1。${\ket1+i\ket2}$对应的左矢是${\bra1-i\bra2}$，两者接起来是${1+(-i)i=2}$，正是长度的平方。忘了取共轭，就会得到${1+i^2=0}$。

$\ket\psi$不等于$\psi(x)$。前者是矢量，后者是它的一种坐标：位置$x$好比分量的编号，$\psi(x)$好比第$x$个分量。电子的:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），连这样的$\psi(x)$都没有。

照这个意思，可以记${\braket x\psi=\psi(x)}$。不过$\ket x$不能:term[归一化]{id="physics.quantum-mechanics.normalization"}，不是这个空间里的矢量，怎样用见[动量表象](lesson:physics.quantum-mechanics.momentum-space)。

边界情况：$\ket0$不是零矢量，只是名字叫 0 的状态，例如从 0 起编号时的第一个。零矢量就写 0。

:term[算符]{id="physics.quantum-mechanics.operator"}（operator）$\hat A$作用在右矢上，得到另一个右矢$\hat A\ket\psi$。它和$\ket\phi$的内积写成$\mel\phi{\hat A}\psi$。$\ket\psi$归一化时，:term[期望值]{id="physics.quantum-mechanics.expectation-value"}是${\expval A=\mel\psi{\hat A}\psi}$，也就是原来的${\int\psi^*\hat A\psi\,\dd x}$。有的算符不是对每个矢量都能作用，例如$\hat p$要求$\psi(x)$能求导。

右矢放在前面，左矢放在后面，得到的不是数，是算符。$\ket\alpha\bra\beta$作用在$\ket\psi$上，先由左矢算出一个数，再用这个数去乘$\ket\alpha$：

$$
\bigl(\ket\alpha\bra\beta\bigr)\ket\psi=\ket\alpha\braket\beta\psi .
$$

从左往右念，符号没有动，只是括号换了地方。

### 按正交规范基展开

::anchor{id="def-orthonormal-basis"}
设$\ket{e_1},\ket{e_2},\dots$是:term[希尔伯特空间]{id="physics.quantum-mechanics.hilbert-space"}里两两正交、长度都是 1 的矢量，有限个，或者排成一列。如果对每个$\ket\psi$，都有复数$c_1,c_2,\dots$，使${\ket\psi-\sum_{n=1}^Nc_n\ket{e_n}}$的长度在$N$变大时趋于 0，就说它们能展开每个矢量，叫作这个空间的正交规范基（orthonormal basis）。只有有限个时，要求全部取上以后，长度等于 0。

读法：它们互相垂直，长度都是 1，方向又够用，每个矢量都拼得出来。

为什么用长度来量误差：对函数来说，差的长度的平方是${\int|\psi-S_N|^2\,\dd x}$，$S_N$是前$N$项之和。这就是[平方平均收敛](lesson:math.analysis.parseval#def-mean-square)（convergence in mean square）。总误差趋于 0，个别点上却可以一直有差别。

边界情况：从一组基里去掉一个，剩下的仍旧两两正交，却拼不出去掉的那一个，不再是基。基里有无穷多个矢量时，「展开」允许取极限。线性代数里的基不一样，那里每个矢量都是有限个基矢的组合。

::anchor{id="thm-orthonormal-expansion"}
定理（按正交规范基展开）：设$\ket{e_1},\ket{e_2},\dots$是希尔伯特空间的正交规范基，$\ket\psi$、$\ket\phi$是任意两个矢量。那么：（1）${\ket\psi=\sum_n\ket{e_n}\braket{e_n}\psi}$，展开的系数只能是$\braket{e_n}\psi$。（2）${\braket\phi\psi=\sum_n\braket\phi{e_n}\braket{e_n}\psi}$，（3）${\sum_n|\braket{e_n}\psi|^2=\braket\psi\psi}$。有无穷多项时，（1）里的和按长度收敛，（2）（3）里的是收敛的级数。

:::proof
**证明**：照基的定义，$\ket\psi$有一串系数$c_n$。前$N$项之和记作$\ket{S_N}$，就有${\lVert\psi-S_N\rVert\to0}$。

（1）取定$m$，让$\bra{e_m}$作用在${\ket\psi-\ket{S_N}}$上。${N\ge m}$时，由两两正交，得到${\braket{e_m}\psi-c_m}$。由柯西-施瓦茨不等式，它的模不超过$\lVert e_m\rVert\,\lVert\psi-S_N\rVert$，趋于 0。它又和$N$无关，只能是 0，所以${c_m=\braket{e_m}\psi}$。

（2）同样，

$$
\Bigl|\braket\phi\psi-\sum_{n=1}^N\braket\phi{e_n}\braket{e_n}\psi\Bigr|=|\braket\phi{\psi-S_N}|\le\lVert\phi\rVert\,\lVert\psi-S_N\rVert\to0 .
$$

（3）在（2）里取${\phi=\psi}$，再用${\braket\psi{e_n}=\braket{e_n}\psi^*}$。
:::

读法：要知道一个分量，就拿那个基矢去作内积。分量都有了，内积就是对应分量相乘再相加，前一个先取共轭，和$\C^n$里一样。所以选定一组基，抽象的矢量就成了一串数，计算照旧。

$\braket{e_n}\psi$就是:term[展开系数]{id="physics.quantum-mechanics.expansion-coefficient"}$c_n$。它的模的平方有什么物理意义，留给[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)。

拿:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）对照。它的:term[定态]{id="physics.quantum-mechanics.stationary-state"}两两正交，都已:term[归一化]{id="physics.quantum-mechanics.normalization"}，要核对的是够不够展开每个矢量。这里的矢量有两种。一种是前面那一类:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}函数，在阱外是 0，另一种是补全时添进来的。

先看前一种。$\psi(x)$连续、分段光滑（piecewise smooth）、两端为 0 时，[按定态展开的定理](lesson:physics.quantum-mechanics.infinite-well#thm-well-expansion)给出一致收敛（uniform convergence），比按长度收敛还强。别的不一定有这么好，有的有跳跃，有的在墙上不是 0。还有的像$\sqrt{x(a-x)}$，连续，却在墙边无限陡。

不过它们都可积，因为例外的点只有有限个，左、右极限又都存在。照那条定理的证明，分成实部和虚部，各自奇延拓（odd extension）到${-a\le x\le a}$，端点处取 0，仍旧可积。帕塞瓦尔等式（Parseval's identity）对[每个可积的函数](lesson:math.analysis.parseval)都成立，那一节第 8 题讲了道理。

等式成立，[就是平方平均收敛](lesson:math.analysis.parseval#thm-parseval)，也就是按长度收敛。奇延拓以后只有正弦项，它们正是各个$\psi_n(x)$的倍数。所以前一种个个都展得开。

还剩补全时添进来的矢量$\ket\psi$。先用前一种里的一个函数$\ket f$逼近它，使${\lVert\psi-f\rVert<\varepsilon}$。再从它的展开式里取前$N$项之和$\ket S$，使${\lVert f-S\rVert<\varepsilon}$。长度也满足三角形不等式（triangle inequality），所以${\lVert\psi-S\rVert<2\varepsilon}$。

用前$N$个基矢去拼$\ket\psi$，误差最小的系数是$\braket n\psi$，这就是[最佳逼近](lesson:math.linear-algebra.orthogonal-projection#thm-best-approximation)（best approximation）。换成这些系数，误差不会变大，再多取几项也不会变大。所以添进来的矢量也展得开，$\ket1,\ket2,\dots$是势阱里状态空间的正交规范基。

::anchor{id="def-completeness-relation"}
设$\ket{e_1},\ket{e_2},\dots$是希尔伯特空间的正交规范基，等式${\sum_n\ket{e_n}\bra{e_n}=1}$叫作:term[完备性关系]{id="physics.quantum-mechanics.completeness-relation"}（completeness relation）。右边的 1 是把每个矢量变成它自己的:term[算符]{id="physics.quantum-mechanics.operator"}。等式说的是，两边作用在任意一个:term[右矢]{id="physics.quantum-mechanics.ket"}上，得到同一个右矢。有无穷多项时，左边作用以后的和按长度收敛。

读法：$\ket{e_n}\bra{e_n}$从矢量里取出第$n$个分量，再放回第$n$个方向。每个方向都取一遍，加起来，什么也没有丢。它就是展开定理的（1），只是去掉了两边的$\ket\psi$。

为什么有用：:term[左矢]{id="physics.quantum-mechanics.bra"}和右矢相接的地方，都可以插进一个 1。在$\braket\phi\psi$中间插进它，就是展开定理的（2），不必另外记：

$$
\braket\phi\psi=\bra\phi\Bigl(\sum_n\ket{e_n}\bra{e_n}\Bigr)\ket\psi=\sum_n\braket\phi{e_n}\braket{e_n}\psi .
$$

边界情况：基里少了一个，左边就不再是 1。「完备」在这一节有两个意思，别混。空间完备，是说该有极限的地方都有极限。基的完备，是说方向够用。

### 两能级系统

只有一维的状态空间太小，里面的非零矢量互相都成倍数，说来说去只有一个状态。到二维就有了:term[叠加]{id="physics.quantum-mechanics.superposition"}。

::anchor{id="def-two-level-system"}
如果两个正交规范的矢量就能展开一个系统的每个状态，这个系统叫作:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system）。

读法：它的状态空间是二维的。取定基$\ket1$、$\ket2$，状态就只是两个复数。名字的来历是，常取能量确定的两个状态当基。

:term[右矢]{id="physics.quantum-mechanics.ket"}写成一列。:term[左矢]{id="physics.quantum-mechanics.bra"}写成一行，每个数取共轭：

$$
\ket\psi\ \leftrightarrow\ \begin{pmatrix}c_1\\c_2\end{pmatrix},\qquad
\bra\psi\ \leftrightarrow\ \begin{pmatrix}c_1^*&c_2^*\end{pmatrix} .
$$

一行乘一列，正好是内积。箭头$\leftrightarrow$提醒：这两个数和基有关，换一组基就不同。

为什么单独讲它：叠加、:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase）、换基，样样都有，算起来却只是二阶矩阵。以后最重要的例子是电子的:term[自旋]{id="physics.quantum-mechanics.spin"}，见[自旋与泡利矩阵](lesson:physics.quantum-mechanics.spin)。

边界情况：真实的系统多半还有别的状态，只是能量高得多，略去了。例如两个紧挨着的量子点（quantum dot），是半导体里的两小块地方，都能关住电子。电子处在左边那一个的最低状态，记作$\ket L$，右边的记作$\ket R$。

两个点离得够远时，$\ket L$、$\ket R$几乎不重叠，可以当作正交。设能量最低的两个:term[定态]{id="physics.quantum-mechanics.stationary-state"}相差$20\,\mu\mathrm{eV}$，每个点里再高一级的状态要高出$1\,\mathrm{meV}$。混进高处的份额，大约是这两个能量之比的平方，这里是万分之几（这里不证）。两个能量靠近了，或者有外来的扰动把电子送上去，就不能只算两个状态。

### 换一组基

::anchor{id="thm-basis-change"}
定理（换基）：设$\ket{e_1},\dots,\ket{e_N}$和$\ket{f_1},\dots,\ket{f_N}$是同一个$N$维空间的两组正交规范基，${U_{mn}=\braket{f_m}{e_n}}$。那么：（1）$U$是酉矩阵（unitary matrix）。（2）分量这样变：${\braket{f_m}\psi=\sum_nU_{mn}\braket{e_n}\psi}$。（3）基矢这样变：${\ket{f_m}=\sum_nU_{mn}^*\ket{e_n}}$。

:::proof
**证明**：（2）在$\bra{f_m}$和$\ket\psi$中间插进${\sum_n\ket{e_n}\bra{e_n}=1}$。

（3）把$\ket{f_m}$按$\ket{e_n}$展开，系数是${\braket{e_n}{f_m}=\braket{f_m}{e_n}^*=U_{mn}^*}$。

（1）把$U$的共轭转置（conjugate transpose）写在左边，$U$写在右边，相乘。乘积的第$n$行第$k$列是

$$
\sum_mU_{mn}^*U_{mk}=\sum_m\braket{e_n}{f_m}\braket{f_m}{e_k}=\braket{e_n}{e_k} .
$$

它在${n=k}$时是 1，否则是 0。这就是[酉矩阵的定义](lesson:math.linear-algebra.hermitian-unitary#def-unitary)。
:::

读法：两条式子的系数，只差一个共轭。看整个矩阵，两者正好反过来。分量排成一列，变化时左乘$U$。基矢排成一行，变化时右乘的是$U$的共轭转置，酉矩阵的共轭转置就是它的逆。

这和[坐标与基变换](lesson:math.linear-algebra.change-of-basis)第 8 题说的一样：轴往一边转，分量看上去就往另一边转。一正一反抵消，$\ket\psi$才没有动。

最容易丢的是共轭。例如${\ket{f_1}=\frac1{\sqrt2}\bigl(\ket{e_1}+i\ket{e_2}\bigr)}$，基矢里是$+i$。设$\ket\psi$原来的分量是$c_1$、$c_2$。它在$\ket{f_1}$上的分量要用:term[左矢]{id="physics.quantum-mechanics.bra"}去算，是${\frac1{\sqrt2}(c_1-ic_2)}$，里面是$-i$。

内积和长度，用哪组基算都一样。开头说的「属于箭头」的量，正是它们。所以单说「第一个分量是多少」没有意义，要先说用的是哪一组基。

边界情况：两组基都有无穷多个矢量时，（2）（3）照样成立，只是求和有无穷多项，（3）里按长度收敛。$U$成了一张行和列都没有尽头的数表，（1）这时要写成两条：

$$
\sum_mU_{mn}^*U_{mk}=\braket{e_n}{e_k},\qquad \sum_nU_{mn}U_{kn}^*=\braket{f_m}{f_k} .
$$

前一条靠$\ket{f_m}$是基，后一条靠$\ket{e_n}$是基。方阵满足一条，另一条就跟着成立，没有尽头的数表却不行。例如取${\ket{f_m}=\ket{e_{m+1}}}$，少了一个方向，不是基。这时后一条照样成立，前一条在${n=k=1}$时左边是 0。

势阱里从$c_n$换到$\psi(x)$，也像是换基，但位置$x$是连续的，不能照搬这条定理。

状态换成了一列数，:term[算符]{id="physics.quantum-mechanics.operator"}也就换成矩阵。线性代数里的厄米矩阵（Hermitian matrix），在[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables)里就要用上。

## 几何图像

![左右两栏，画着同一支长度为 1 的箭头，标作右矢 ψ，它从水平方向往上斜 20°。左栏的轴是水平的右矢 L 和竖直的右矢 R，箭头在两根轴上的投影长 0.94 和 0.34。右栏的轴转了 45°，右矢 + 指向右上，右矢 − 指向右下，投影长 0.91 和 0.42。虚线从箭头的尖端垂直落到各根轴上，细圆弧标出长度 1](two-bases.svg)

两栏里是同一支箭头，换的只是轴。右栏的两根轴是${\ket\pm=\frac1{\sqrt2}\bigl(\ket L\pm\ket R\bigr)}$，也互相垂直、长度是 1，例 2 要用。

两根轴上的粗线是两个分量。左栏的两个数和右栏的全不相同，平方和却都是 1。

纸上只画得出分量取实数的矢量。复数的相位画不出来，例如${\ket L+i\ket R}$，在这张图里就没有位置。

## 例题

### 例 1　两张一样的照片

用两堵光墙把一个原子关在宽$a$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}里。能量最低的两个:term[定态]{id="physics.quantum-mechanics.stationary-state"}$\ket1$、$\ket2$各占一半，原子就来回涌。

某一刻的状态是${\ket\psi=\frac1{\sqrt2}\bigl(\ket1+i\ket2\bigr)}$。过了半个来回，:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}转了半圈，去掉常数相位，状态成了${\ket\phi=\frac1{\sqrt2}\bigl(\ket1-i\ket2\bigr)}$。

对许多个这样的原子，在这两刻各拍一张照片，疏密一样吗？$\braket\phi\psi$是多少？先用分量算，再用积分验算。

**为什么想到这么做**：照片只看得到$|\psi(x)|^2$。两个状态差多少，要看内积。$\ket1$、$\ket2$是正交规范的，用分量算最省事。

**推导**：先看疏密。$\psi_1$、$\psi_2$取实数值，所以两刻的概率密度都是

$$
\tfrac12|\psi_1\pm i\psi_2|^2=\tfrac12\bigl(\psi_1^2+\psi_2^2\bigr),
$$

两张照片一模一样。

再算内积。$\ket\phi$里是$-i$，对应的:term[左矢]{id="physics.quantum-mechanics.bra"}里就是$+i$。左矢是${\bra\phi=\frac1{\sqrt2}\bigl(\bra1+i\bra2\bigr)}$，于是

$$
\braket\phi\psi=\tfrac12\bigl(1\cdot1+i\cdot i\bigr)=0 .
$$

用积分验算：

$$
\int_0^a\phi^*\psi\,\dd x=\tfrac12\int_0^a(\psi_1+i\psi_2)^2\,\dd x=\tfrac12\int_0^a\bigl(\psi_1^2-\psi_2^2+2i\psi_1\psi_2\bigr)\dd x=\tfrac12(1-1+0)=0 .
$$

两条曲线在阱里处处不为 0，拍出的照片也分不出彼此，两个状态却是正交的。

差别在往哪边走。照:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）的定义，$\ket\psi$的概率流是

$$
j=\frac\hbar m\Im(\psi^*\psi')=\frac\hbar{2m}\bigl(\psi_1\psi_2'-\psi_2\psi_1'\bigr) .
$$

把两条正弦曲线代进去，记${\theta=\frac{\pi x}a}$：

$$
j=\frac{\pi\hbar}{ma^2}\bigl(2\sin\theta\cos2\theta-\sin2\theta\cos\theta\bigr)=-\frac{2\pi\hbar}{ma^2}\sin^3\theta .
$$

它在阱里处处是负的。$\ket\phi$的概率流正好变号。前一刻，阱里处处在往左涌，后一刻处处往右。疏密看不出的这点差别，全在相对相位里。

### 例 2　走到半路的电子

2003 年，有人在砷化镓里做了两个相邻的量子点，用电压脉冲控制一个多出来的电子，看到它在左右之间来回振荡。把它当作:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}，$\ket L$、$\ket R$是正交规范基。两边的能量对齐时，两个:term[定态]{id="physics.quantum-mechanics.stationary-state"}是

$$
\ket+=\frac{\ket L+\ket R}{\sqrt2},\qquad \ket-=\frac{\ket L-\ket R}{\sqrt2},
$$

$\ket+$的能量较低。电子从左边出发，走到来回一趟的四分之一。照[定态](lesson:physics.quantum-mechanics.stationary-states)那一节例 2 的算法，除去常数相位，状态是${\ket\psi=\frac1{\sqrt2}\bigl(\ket L+i\ket R\bigr)}$。

写出从左右这组基换到定态这组基的矩阵，验证它是酉矩阵，再用$\ket+$、$\ket-$写出$\ket\psi$。这时的电子左右各一半，它是不是就处在$\ket+$里？

**为什么想到这么做**：$\ket+$也是左右各一半，光看$\ket L$、$\ket R$上分量的模，分不出来。换到定态这一组基，差别就露出来了。

**推导**：矩阵的行按$\bra+$、$\bra-$排。列按$\ket L$、$\ket R$排。例如第二行第二列是${\braket-R=-\frac1{\sqrt2}}$。所以

$$
U=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix} .
$$

两列的长度的平方都是${\frac12+\frac12=1}$，两列的内积是${\frac12(1\cdot1-1\cdot1)=0}$，所以$U$是酉矩阵。把$\ket\psi$原来的两个分量排成一列，左边乘上$U$：

$$
\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix}\cdot\frac1{\sqrt2}\begin{pmatrix}1\\i\end{pmatrix}
=\begin{pmatrix}\frac{1+i}2\\[2pt]\frac{1-i}2\end{pmatrix} .
$$

于是

$$
\ket\psi=\frac{1+i}2\ket++\frac{1-i}2\ket- .
$$

两个分量的模的平方都是$\frac12$，加起来是 1。

它不是$\ket+$。换到定态这组基，$\ket+$只有一个分量不是 0，$\ket\psi$却有一样大的两个。

$\ket+$是定态，左右各一半，一直不变。$\ket\psi$只是路过，接着还要往右边去。写在$\ket L$、$\ket R$上，两者只差了四分之一圈的:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}。

这个$U$有点特别，它的数全是实数，逆就是它自己。所以这里看不出分量和基矢的变法相反，换了别的基就要小心。

这里只算了每个点里最低的那个状态，也没有算周围的扰动。真实的实验里，来回几次以后振荡就淡了。

## 常见误区

- 「乘上$-1$只是常数相位，所以${\ket L+\ket R}$和${\ket L-\ket R}$是同一个状态。」$-1$只乘在一项上，不是乘在整个矢量上。这两个矢量正交，差得不能再远。
