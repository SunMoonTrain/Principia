---
id: physics.quantum-mechanics.generalized-uncertainty
title: |
  一般的不确定关系
goal: |
  会由两个可观测量的对易子推出它们的不确定关系，并知道彼此对易的可观测量有共同的本征态。
prerequisites: [physics.quantum-mechanics.measurement, physics.quantum-mechanics.oscillator-ladder, physics.quantum-mechanics.uncertainty-wave-packets]
minutes: 120
summary: |
  两种次序都能作用时，$\sigma_A\sigma_B\ge\frac12\bigl|\expval{\comm{\hat A}{\hat B}}\bigr|$；有限维时，对易就共有一组本征态作基。
status: reviewed
---

## 这一节要回答的问题

2019 年起，:term[引力波]{id="physics.general-relativity.gravitational-wave"}（gravitational wave）探测器 LIGO 往干涉仪里送进一种特制的光。它把测量要用的那个量的起伏，压得比真空里的还小。

代价是另一个量的起伏变大了。仪器做得再精，这笔账也免不掉。为什么非付不可？什么样的两个量，才不必付？

## 讲解

### 两个量，两个矢量

LIGO 用激光去量镜子之间的距离。频率一定的光，电场可以拆成余弦、正弦两部分，两部分的大小记作$X$和$P$。[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables)第 7 题里，无线电工程师量的$I$和$Q$就是这样两个数。

它们是一对:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable）。取合适的单位，${\comm{\hat X}{\hat P}=i}$，这里当已知。谐振子的$\frac{\hat x}\ell$和$\frac{\ell\hat p}\hbar$也满足同样的式子，$\ell$是它的特征长度。

没有光的时候，两个量的平均都是 0，读数却仍旧有起伏。真空相当于谐振子的:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state），照[那里算出的宽度](lesson:physics.quantum-mechanics.oscillator-ladder#thm-oscillator-ground)，$X$的标准差（standard deviation）是$\frac1{\sqrt2}$。

基态的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）是一口钟，位置和动量的标准差相乘，正好是最小的$\frac\hbar2$。换成这里的单位，${\sigma_X\sigma_P=\frac12}$，所以$\sigma_P$也是$\frac1{\sqrt2}$。

要问的是，$\sigma_X$和$\sigma_P$能不能一起变小。先看标准差是什么。

设$\hat A$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），$\ket\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），又在$\hat A$的定义域（domain）里。[读数确定的那条定理](lesson:physics.quantum-mechanics.observables#thm-determinate-state)说，$\sigma_A$是矢量${\hat A\ket\psi-\expval A\ket\psi}$的长度。

所以两个量，就是两个矢量。它们都由同一个$\ket\psi$变出来，长度各是$\sigma_A$和$\sigma_B$。

长度的乘积不会小于内积的模，这就是[柯西-施瓦茨不等式](lesson:math.linear-algebra.hermitian-unitary#def-complex-inner-product)（Cauchy–Schwarz inequality）。只要内积有一部分去不掉，两个长度就不能都很小。

### 下限从哪里来

::anchor{id="thm-generalized-uncertainty"}
定理（:term[一般的不确定关系]{id="physics.quantum-mechanics.generalized-uncertainty-relation"}，generalized uncertainty relation）：设$\hat A$、$\hat B$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，$\ket\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，既在$\hat A$的定义域里，又在$\hat B$的定义域里。那么（1）${\sigma_A\sigma_B\ge\frac12\bigl|\braket{\hat A\psi}{\hat B\psi}-\braket{\hat B\psi}{\hat A\psi}\bigr|}$。（2）如果$\hat B\ket\psi$又在$\hat A$的定义域里，$\hat A\ket\psi$又在$\hat B$的定义域里，那么${\sigma_A\sigma_B\ge\frac12\bigl|\expval{\comm{\hat A}{\hat B}}\bigr|}$，这里${\expval{\comm{\hat A}{\hat B}}=\mel\psi{\comm{\hat A}{\hat B}}\psi}$是:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）在$\ket\psi$里的平均。

:::proof
**证明**：记${\ket f=\hat A\ket\psi-\expval A\ket\psi}$，${\ket g=\hat B\ket\psi-\expval B\ket\psi}$。它们的长度是$\sigma_A$、$\sigma_B$。由柯西-施瓦茨不等式，再由复数的模不小于虚部的大小，

$$
\sigma_A\sigma_B\ge|\braket fg|\ge\bigl|\Im\braket fg\bigr|=\frac12\bigl|\braket fg-\braket gf\bigr| .
$$

最后一步用了${\braket gf=\braket fg^*}$。

再展开$\braket fg$。$\hat A$厄米，所以$\expval A$是实数，又有${\braket{\hat A\psi}\psi=\expval A}$。换成$\hat B$也一样。于是

$$
\braket fg=\braket{\hat A\psi}{\hat B\psi}-\expval A\expval B-\expval A\expval B+\expval A\expval B=\braket{\hat A\psi}{\hat B\psi}-\expval A\expval B .
$$

$\braket gf$同样算，得${\braket{\hat B\psi}{\hat A\psi}-\expval A\expval B}$。两式相减，$\expval A\expval B$消掉，就是（1）。

（2）这时$\hat B\ket\psi$在$\hat A$的定义域里，$\hat A$可以从左边挪到右边，

$$
\braket{\hat A\psi}{\hat B\psi}=\mel\psi{\hat A\hat B}\psi .
$$

另一项里挪的是$\hat B$，得$\mel\psi{\hat B\hat A}\psi$。两者之差就是对易子的平均。
:::

读法：同一个状态里，两个量各自散开多少，乘起来有一个下限。下限由交换次序带来的差定。1929 年，罗伯逊（Howard Robertson）证明了它。

开头的前一问有了答案。${\comm{\hat X}{\hat P}=i}$，两种次序都能作用时，它的平均总是$i$，所以${\sigma_X\sigma_P\ge\frac12}$。真空已经在下限上。再压小$\sigma_X$，$\sigma_P$只能变大。

为什么要分两条：（1）只要两个:term[算符]{id="physics.quantum-mechanics.operator"}（operator）各作用一次。（2）的式子好记，却要作用一次以后还能接着作用。平常都用（2），出了毛病，就回到（1）。下面圆环上的例子，要分清的就是这个。

边界情况：

- 证明里有两次「不小于」，后一次丢掉了$\braket fg$的实部。所以实际的乘积可以比下限大。实部是什么意思，见第 6 题。
- 时间不是:term[可观测量]{id="physics.quantum-mechanics.observable"}，没有算符可以代进来。能量和时间的关系要另外讲，见[时间演化与守恒量](lesson:physics.quantum-mechanics.time-evolution)。

### 什么时候正好取等号

::anchor{id="thm-uncertainty-equality"}
定理（取等号的条件）：设$\hat A$、$\hat B$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，$\ket\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，在两者的定义域里，又设${\sigma_B\ne0}$。那么${\sigma_A\sigma_B=\frac12\bigl|\braket{\hat A\psi}{\hat B\psi}-\braket{\hat B\psi}{\hat A\psi}\bigr|}$，当且仅当有实数$\lambda$，使${\hat A\ket\psi-\expval A\ket\psi=i\lambda\bigl(\hat B\ket\psi-\expval B\ket\psi\bigr)}$。

:::proof
**证明**：仍用$\ket f$、$\ket g$。${\sigma_B\ne0}$，所以$\ket g$不是零矢量。前面的证明用了两次「不小于」，取等号就要两次都相等。

第一次相等，当且仅当$\ket f$是$\ket g$的倍数，${\ket f=c\ket g}$。第二次相等，当且仅当$\braket fg$的实部是 0。而${\braket fg=c^*\sigma_B^2}$，所以$c$的实部是 0，${c=i\lambda}$。

反过来，${\ket f=i\lambda\ket g}$时，两处都相等。
:::

读法：两个矢量落在同一个方向上，中间只差一个纯虚数的倍数，或者前一个是 0。取两边的长度，还得到${\sigma_A=|\lambda|\sigma_B}$。

边界情况：${\sigma_B=0}$时，$\ket\psi$是$\hat B$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），两边都是 0，等号自然成立。可是$\ket g$是零矢量，$\sigma_A$又不是 0 时，就写不出这样的$\lambda$。

### 位置和动量，换一条路

两个量取成位置和动量，应当得回${\sigma_x\sigma_p\ge\frac\hbar2}$。直接代入${\comm{\hat x}{\hat p}=i\hbar}$最快，可是要先查（2）的条件。$\psi$有尖角时，$\hat p$作用一次就出现跳跃，不能接着作用。用（1），就不必问这件事。

::anchor{id="thm-position-momentum-bound"}
定理：设一个粒子在直线上运动，:term[波函数]{id="physics.quantum-mechanics.wave-function"}$\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，处处连续，导数除有限个点外连续，在这些点处左、右极限都存在，$x\psi$和$\psi'$都:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}（square-integrable）。那么${\sigma_x\sigma_p\ge\frac\hbar2}$。等号成立，当且仅当$\psi$是:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}（Gaussian wave packet），或者它乘上一个常数相位。

:::proof
**证明**：去掉归一化这一条，把平方可积、又满足其余条件的函数取作两个:term[算符]{id="physics.quantum-mechanics.operator"}共同的定义域。$\hat x$显然厄米。$\hat p$的情形要看端点。

设$\phi$、$\psi$都在里面。$\phi^*\psi$的导数可积，所以$\phi^*\psi$在两头都有极限。它自己也可积，极限只能是 0。分部积分时，端点项就没有了，$\hat p$厄米。

再算（1）的右边：

$$
\braket{\hat x\psi}{\hat p\psi}-\braket{\hat p\psi}{\hat x\psi}=-i\hbar\int x\bigl(\psi^*\psi'+(\psi^*)'\psi\bigr)\dd x=-i\hbar\int x\bigl(|\psi|^2\bigr)'\dd x .
$$

$x|\psi|^2$的导数也可积，它在两头也有极限。极限要是不为 0，$|\psi|^2$在远处就和$\frac1{|x|}$一样慢，不可积，矛盾。所以端点项是 0，积分等于${-\int|\psi|^2\,\dd x=-1}$。上式就是$i\hbar$，模的一半是$\frac\hbar2$。

再看等号。${\sigma_p=0}$要求$\psi$是$e^{ikx}$的倍数，它不能归一化。所以$\sigma_p$不是 0，可以用取等号的条件。记${x_0=\expval x}$、${p_0=\expval p}$，条件是

$$
(x-x_0)\psi=i\lambda\bigl(-i\hbar\psi'-p_0\psi\bigr)=\lambda\hbar\psi'-i\lambda p_0\psi .
$$

${\lambda=0}$时，$\psi$只能处处是 0。所以${\lambda\ne0}$，解出

$$
\psi'=\Bigl(\frac{x-x_0}{\lambda\hbar}+\frac{ip_0}\hbar\Bigr)\psi,\qquad
\psi=c\,\exp\Bigl[\frac{(x-x_0)^2}{2\lambda\hbar}+\frac{ip_0x}\hbar\Bigr] .
$$

$\psi$连续，各段的$c$相同。能归一化，就要${\lambda<0}$。记${\lambda=-\frac{2\sigma^2}\hbar}$，它就是标准差为$\sigma$的高斯波包，至多差一个常数相位。反过来，高斯波包满足这个方程。
:::

读法：结论和[波包与不确定关系](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-uncertainty)里的一样。那里说过，下限来自对乘积求导时，$x$这个因子也要求导。这里看到，这件事写成算符，就是那个$i\hbar$。

两边的条件不同。那里要求$\psi$:term[够好]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved），在远处它和它的导数都不超过$\frac C{x^2}$。这里只要$x\psi$和$\psi'$平方可积。

够好的都满足这里的条件，反过来却不行。例如$(1+x^2)^{-9/10}$的倍数，在远处比$\frac1{x^2}$降得慢，不算够好，这里却管得到。所以这里管得多一些。

标准差的算法也对得上。这里照[可观测量的标准差](lesson:physics.quantum-mechanics.observables#def-observable-deviation)算。$\psi$够好时，它和那里由$|\tilde\psi|^2$算出的相同。

两条路其实同根。那里展开一个平方的积分，再看判别式，柯西-施瓦茨不等式也可以这样证。新的好处是，不必再管$x$和$p$的长相，换成别的两个量也能用。

边界情况：导数在某一点附近没有界的$\psi$，这条定理管不到。它的两个标准差即使都有限，也得另外证。

### 圆环上，为什么不成立

[可观测量与厄米算符](lesson:physics.quantum-mechanics.observables)例 1 讲过环里的电子。环的周长是$C$，位置$x$从 0 量到$C$。

动量的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}是${\psi_n=\frac1{\sqrt C}e^{2\pi inx/C}}$。在里面动量是确定的，${\sigma_p=0}$。电子在环上各处的机会均等，${\sigma_x=\frac C{\sqrt{12}}}$，是有限的。

两者相乘得 0，比$\frac\hbar2$小。定理失效了吗？

没有。失效的是条件。环上的$\hat p$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，靠的是函数首尾相接，${\psi(C)=\psi(0)}$。$\hat p$的定义域里只有这样的函数。

可是$x\psi_n$在${x=0}$处是 0，绕完一圈却成了$\sqrt C$。它首尾接不上，不在$\hat p$的定义域里。:term[一般的不确定关系]{id="physics.quantum-mechanics.generalized-uncertainty-relation"}的（2）要求$\hat x\ket\psi$还在$\hat p$的定义域里，这一条没有满足。

所以右边不能写成:term[对易子]{id="physics.quantum-mechanics.commutator"}的平均。在环里面的每一点，${\hat x\hat p\psi-\hat p\hat x\psi}$的确算出$i\hbar\psi$。毛病出在接头那一点，逐点求导看不见它。

定理的（1）只要各作用一次，照样能用。${\hat p\psi_n=p_n\psi_n}$，$p_n$是实数，所以

$$
\braket{\hat x\psi_n}{\hat p\psi_n}-\braket{\hat p\psi_n}{\hat x\psi_n}=p_n\bigl(\braket{\hat x\psi_n}{\psi_n}-\braket{\psi_n}{\hat x\psi_n}\bigr)=0 .
$$

下限正好是 0，和乘积是 0 没有矛盾。把位置换成绕环的角度${\theta=\frac{2\pi x}C}$，道理完全一样。环上该拿什么代替$x$，见第 5 题。

### 下限是 0，说明了什么

LIGO 的两个量，:term[对易子]{id="physics.quantum-mechanics.commutator"}是一个数，下限和状态无关。一般的两个量不是这样，下限随状态变。

看一个:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的偏振。沿两根坐标轴偏振的状态，记作$\ket x$和$\ket y$，是[正交规范的](lesson:physics.quantum-mechanics.measurement)。对它有两种问法，读数都是 1 或$-1$：

- 「横竖」问沿$x$还是沿$y$，:term[算符]{id="physics.quantum-mechanics.operator"}是${\hat A=\ket x\bra x-\ket y\bra y}$；
- 「斜向」问沿$45^\circ$还是沿$135^\circ$，算符是${\hat B=\ket x\bra y+\ket y\bra x}$。

$\hat B$把$\ket x$、$\ket y$对调。沿$45^\circ$的${\frac1{\sqrt2}(\ket x+\ket y)}$对调以后不变，读数是 1。沿$135^\circ$的变号，读数是$-1$。

次序不同，结果就不同：${\hat A\hat B\ket x=-\ket y}$，${\hat B\hat A\ket x=\ket y}$。两者不对易（commute）。

光子处在$\ket x$里，横竖是确定的，${\sigma_A=0}$。斜向的两个读数各有一半机会，${\sigma_B=1}$。乘积是 0，下限也只能是 0。

这不是巧合。设$\ket\psi$是$\hat A$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，读数是$a$，两种次序又都能作用。这时

$$
\mel\psi{\hat A\hat B-\hat B\hat A}\psi=a\mel\psi{\hat B}\psi-a\mel\psi{\hat B}\psi=0 .
$$

所以要分清两句话。「两个算符对易」和状态无关，这时凡是两种次序都能作用的状态，下限都是 0。「对易子的平均是 0」说的只是眼前这个状态。

下限是 0，只表示定理在这个状态里没有给出限制。两个量可以都确定，可以只有一个确定，也可以都不确定。最后一种见例 2。

### 相容的可观测量

给相机镜头加一片红色滤光片，再加一片:term[偏振片]{id="physics.optics.polarizer"}（polarizer）。哪片在前、哪片在后，照出来的一样。换成两片互相成斜角的偏振片，入射的光又已经是偏振的，前后对调，结果就可能不同，见[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)例 1。

用一个:term[光子]{id="physics.quantum-mechanics.photon"}来说。只看红、绿两种颜色，它的状态空间由四个正交规范的状态展开，这里当已知：

$$
\ket{\text{红},x},\quad\ket{\text{红},y},\quad\ket{\text{绿},x},\quad\ket{\text{绿},y} .
$$

颜色的:term[算符]{id="physics.quantum-mechanics.operator"}记作$\hat F$，红的读数是 1，绿的是$-1$。偏振仍问横竖，算符仍记作$\hat A$，不管颜色。

四个状态个个都是两者的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}。两个算符接着作用在其中任何一个上，都是乘上那两个读数，次序无所谓。所以$\hat F$、$\hat A$对易。

::anchor{id="def-compatible-observables"}
设:term[可观测量]{id="physics.quantum-mechanics.observable"}$A$、$B$的算符是$\hat A$、$\hat B$。状态空间是有限维时，如果$\hat A$、$\hat B$对易，就说$A$和$B$是:term[相容的]{id="physics.quantum-mechanics.compatible-observables"}（compatible），否则说它们不相容。无穷维、两者的本征态又各自够展开每个状态时，要求改成：有一组共同的本征态，组成状态空间的正交规范基（orthonormal basis），没有就不相容。本征态不够用时，例如读数能连续地变，要照物理的办法另外判断。

读法：有限维时，两个算符谁先作用都一样，这两个量就是相容的。

为什么起这个名字：下面要证，有限维时，相容的两个量有一组共同的本征态作基，也能换着测，互不妨碍。所以「相容」说的是两个量能一起派用场，不只是算式上的性质。

边界情况：$A$和自己相容，和$A^2$也相容。偏振的横竖和斜向不相容。

无穷维时为什么换一条要求：只看能作用的状态上交换不交换，不够。粒子关在:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）里，问它在不在左边四分之一，读数是 1 或 0。算符$\hat Q$就是把$\psi(x)$在这一段以外剪成 0。它和能量$\hat H$，本征态各自都够用。

设$\hat H$能作用在$\psi$上，剪完以后仍能作用。那么在切口处，$\psi$和它的导数都是 0，先剪后剪没有差别。

可是能量的本征态是一条条正弦曲线，各有各的能量。剪掉一段，就不是原来那条的倍数了。所以两者连一个共同的本征态也没有。能量确定的状态，问过一次在不在左边，能量就不再确定，见[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)第 3 题。

::anchor{id="thm-common-eigenbasis"}
定理（共同的本征态）：设状态空间是有限维的，$\hat A$、$\hat B$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}。$\hat A$、$\hat B$对易，当且仅当状态空间有一组正交规范基，每个基矢既是$\hat A$的本征态，又是$\hat B$的本征态。

:::proof
**证明**：先设有这样一组基。在每个基矢上，两种次序都是乘上所属的两个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue），结果相同。每个状态都是基矢的组合，所以两者对易。

反过来，设两者对易。$\hat A$的一个本征值$a$，有它的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}（eigenspace），记作$W_a$。它就是满足${\hat A\ket\psi=a\ket\psi}$的全部矢量。对$W_a$里的每个$\ket\psi$，

$$
\hat A\bigl(\hat B\ket\psi\bigr)=\hat B\hat A\ket\psi=a\,\hat B\ket\psi .
$$

所以$\hat B\ket\psi$仍在$W_a$里。$\hat B$只在$W_a$里面搬动矢量，可以单看它在那里的作用。它在那里仍是厄米的。

$W_a$是有限维的，[本征态够用的定理](lesson:physics.quantum-mechanics.observables#thm-finite-eigenbasis)用得上。在$W_a$里可以取一组正交规范基，每个基矢都是$\hat B$的本征态。它们在$W_a$里，自然也是$\hat A$的本征态。

对$\hat A$的每个本征值都这样做。属于不同本征值的矢量[互相正交](lesson:physics.quantum-mechanics.observables#thm-hermitian-eigen)，各个$W_a$合起来又能展开每个状态。所以把取出的基矢放在一起，就是要找的基。
:::

读法：两个算符对易，正好就是找得到一组坐标轴，两者同时合用。证明没有假定本征值不重复，$W_a$是几维都行。

开头的后一问也有了答案。有限维时，相容的两个量不必付那笔账。系统处在共同的本征态里，两个读数都是确定的，而且这样的状态够展开每个状态。

边界情况有三条。

第一，本征值有重复时，不是随便一组本征态都行。${\frac1{\sqrt2}\bigl(\ket{\text{红},x}+\ket{\text{红},y}\bigr)}$的颜色是红，它是$\hat F$的本征态，却不是$\hat A$的。定理只说找得到合用的一组。

第二，要的是一整组基，有一两个共同的本征态还不够。设想这样一个量，它的算符记作$\hat D$：对红光问横竖，对绿光问斜向。$\ket{\text{红},x}$是$\hat A$和$\hat D$共同的本征态，两个读数都确定。可是在绿光上，两者不对易。

所以「不对易，就没有一个状态让两者都确定」是说过头了。有限维时，不对易说的是，共同的本征态不够展开每个状态。

第三，状态空间是无穷维时，凡是两种次序都能作用的$\ket\psi$都交换，还推不出共同的基，要多查几条。$\hat A$的本征态要组成正交规范基，每个本征空间都要是有限维的。$\hat B$要能作用在$\hat A$的每个本征态上，作用完仍在$\hat A$的定义域里。这几条都满足时，由交换就推得出共同的基，上面的证明一字不改。

势阱里的$\hat H$和$\hat Q$，拿哪一个当$\hat A$，都至少有一条不满足。有一条不满足，也不等于不相容，要照定义直接去找共同的基。

读数能连续地变时，本征态不够用，照物理的办法判断。有一个两种次序都能作用的状态，次序一换结果就不同，两者一定不相容。直线上的位置和动量就是这样。

找不到这样的状态，就把读数分段去问。「$A$在不在这一段」和「$B$在不在那一段」，读数都只有两个，本征态够用，可以照定义判。不论怎样分段，每一对都相容，才说$A$和$B$相容。

例如平面上的位置$x$和$y$，两问合起来，把平面分成四份。只在一份里不为 0 的函数，是两问共同的本征态，合起来能展开每个状态，所以$x$和$y$相容。严格的说法要泛函分析（functional analysis），这里不讲。

### 换着测

[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)留下一个问题：什么样的两个量可以换着测、互不妨碍？

::anchor{id="thm-exchange-measurement"}
定理：设状态空间是有限维的，:term[可观测量]{id="physics.quantum-mechanics.observable"}$A$、$B$的:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$、$\hat B$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，对同一个系统马上接着作理想的测量（ideal measurement），系统没有被吸收。那么（1）先测$A$，再测$B$，又测$A$，不管开始时是什么状态，第三次的读数总和第一次一样，当且仅当$\hat A$、$\hat B$对易。（2）设两者对易，$\ket{e_n}$是一组共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}组成的正交规范基，系统开始时处在:term[归一化]{id="physics.quantum-mechanics.normalization"}的${\ket\psi=\sum_nc_n\ket{e_n}}$里。接连测这两个量，$A$的读数是$a$、$B$的读数是$b$的概率，等于同时属于$a$和$b$的各项$|c_n|^2$之和，和先测哪一个无关。

:::proof
**证明**：先设对易，取共同的基。先测$A$得$a$，由[测后状态的假设](lesson:physics.quantum-mechanics.measurement#def-collapse)，只留下属于$a$的那些项。再测$B$得$b$，从中又只留下属于$b$的。

剩下的每一项仍旧属于$a$，所以第三次测$A$，读数必定是$a$。这是（1）的一半。

再算概率。第一步的概率$P(a)$，等于属于$a$的各项$|c_n|^2$之和。测后的状态除以了$\sqrt{P(a)}$。所以第二步的概率，要把同时属于两者的各项$|c_n|^2$加起来，再除以$P(a)$。

两步相乘，$P(a)$消掉，剩下的正是（2）里说的和。先测$B$，照样算，得到的是同一个数。

反过来，设第三次总和第一次一样。$\hat A$的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}仍记作$W_a$，在里面任取一个归一化的$\ket\psi$。第一次必定得$a$，状态不变。

再测$B$，设$b$是概率大于 0 的读数。得到它以后，状态是$\ket\psi$在$b$的本征空间上的投影$\ket{\psi_b}$，再归一化。

第三次必定得$a$。由[读数确定的定理](lesson:physics.quantum-mechanics.measurement#thm-certain-reading)，$\ket{\psi_b}$在$W_a$里。概率是 0 的$b$，投影是零矢量，也在$W_a$里。

而${\hat B\ket\psi=\sum_bb\ket{\psi_b}}$，所以$\hat B\ket\psi$在$W_a$里。于是

$$
\hat A\hat B\ket\psi=a\hat B\ket\psi=\hat B\hat A\ket\psi .
$$

各个$W_a$合起来能展开每个状态，所以两者对易。
:::

读法：:term[相容的]{id="physics.quantum-mechanics.compatible-observables"}两个量，测了$B$，刚才$A$的读数仍旧算数。不相容的，至少从某些状态出发，它可能作废。

所以有限维时，下面三句话是一回事，由任何一句都推得出另外两句：

- 两个算符对易；
- 两者有一组共同的本征态作正交规范基；
- 不管从什么状态出发，换着作理想的测量，读数都互不妨碍。

边界情况有三条：

- 「不管从什么状态出发」不能丢。不相容的两个量，碰上特别的状态，第三次也可以必定和第一次一样。例如:term[光子]{id="physics.quantum-mechanics.photon"}处在$\ket{\text{红},x}$里，用$\hat A$和$\hat D$去换着测，读数都不变。
- 理想的测量这一条也不能丢。仪器要是把读数相同的几项也搅乱，对易就保证不了什么。
- 状态空间是无穷维时，只要两者有一组共同的本征态作正交规范基，前一半和（2）的证明照用。

### 两件不同的事

:term[一般的不确定关系]{id="physics.quantum-mechanics.generalized-uncertainty-relation"}和换着测的定理，都要看:term[对易子]{id="physics.quantum-mechanics.commutator"}，说的却是两件事。

| | 两个标准差的下限 | 换着测 |
| --- | --- | --- |
| 对什么系统 | 许多个同样准备的，每个只测一次 | 同一个，接连测几次 |
| 说什么 | 两批读数各散开多少 | 后一次测量会不会让前一次的读数作废 |
| 看什么 | 对易子在这个状态里的平均 | 两个:term[算符]{id="physics.quantum-mechanics.operator"}对不对易 |

$\sigma_A$、$\sigma_B$都是测量以前那个状态的性质。一半系统拿去测$A$，另一半拿去测$B$，谁也没有搅乱谁。所以「测了$A$，就把$B$搅乱了」，不是$\sigma_A\sigma_B$有下限的理由。位置和动量的情形，[波包与不确定关系](lesson:physics.quantum-mechanics.uncertainty-wave-packets)第 7 题用海森伯的显微镜分过。

两件事也不能互相代替。处在$\ket x$里的:term[光子]{id="physics.quantum-mechanics.photon"}，前面算过，下限是 0，横竖的读数是确定的。可是让它过一片沿$45^\circ$的:term[偏振片]{id="physics.optics.polarizer"}，再问横竖，就只有一半机会仍是沿$x$。下限是 0，照样搅得乱。

测量究竟带来多大的误差和扰动，要另外定义，另外算，见第 7 题。

### 用几个读数给状态编号

:term[光子]{id="physics.quantum-mechanics.photon"}的颜色读出「红」，状态还没有定下，两种偏振和它们的组合都行。再读一次横竖，得到 1，就只剩$\ket{\text{红},x}$。

::anchor{id="def-complete-set"}
设状态空间是有限维的，几个:term[可观测量]{id="physics.quantum-mechanics.observable"}两两:term[相容]{id="physics.quantum-mechanics.compatible-observables"}。取一组共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}作正交规范基。如果任意两个基矢，至少有一个量的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}不同，就说这几个量组成一个对易可观测量的完全集（complete set of commuting observables）。

这样的基总是有的。先照两个量的办法，分出一个个共同的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}，再在每个里面照第三个量去分，一个一个做下去。

读法：每个量给出一个读数，合起来就是一个状态的编号。不会有两个基矢编号相同。

为什么要它：一个量的本征值常有重复，单凭它认不出状态。再添一个和它相容的，就能接着分，刚才读到的又不会作废。以后给原子里的状态编号，用的就是这个办法，见[角动量算符](lesson:physics.quantum-mechanics.angular-momentum)。

边界情况：一个量的本征值要是没有重复，它自己就是完全集。完全集也不只一种，颜色配上横竖可以，配上斜向也可以。横竖和斜向却不能一起放进来，它们不相容。

## 几何图像

![左栏是一个直角坐标平面，横轴标 X，竖轴标 P。两根轴上，离原点 0.5 和 1 的地方都有短线，只在横轴的右半边写着数。中间一个圆，半径 0.71，标着真空。另有两个扁椭圆，中心都在原点。实线的蓝椭圆又窄又高，横向半宽 0.5，竖向半宽 1，标着压 X。虚线的蓝椭圆又宽又矮，横向半宽 1，竖向半宽 0.5，标着压 P。右栏上下两幅。上一幅是一横一竖的实线轴，蓝色虚线轴紧贴着它们，标着相容。下一幅的实线轴也是一横一竖，蓝色虚线轴转过 45 度，标着不相容](spread.svg)

左栏，图形在横向、竖向的半宽，是$X$、$P$的标准差。圆是真空，两边都是$\frac1{\sqrt2}$。椭圆是压缩过的光（squeezed light），一边窄了，另一边就宽。

三个图形的面积一样大，都正好在下限上。画出来的只是两个标准差，不是说光在平面上占着这么一块地方。

右栏画的是二维的状态空间。实线是$\hat A$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}的方向，虚线是$\hat B$的。上一幅里两组方向其实完全重合，为了看得清，虚线挪开了一点。沿一根轴的状态，两个读数都确定。

下一幅错开了。沿实线轴的状态，投到两根虚线轴上都有份，$\hat B$的读数就不确定。

## 例题

### 例 1　压缩过的光

2019 年开始的那一轮观测里，LIGO 在较高的频率上探测到的起伏，方差最多降到真空的一半左右。工程师说是压低了约 3 分贝（decibel）。

不计损耗，设光的状态写成$X$的函数，是

$$
\psi_s(X)=c\,e^{-X^2/(2s^2)},\qquad s>0,
$$

$c$是:term[归一化]{id="physics.quantum-mechanics.normalization"}常数，${\hat P=-i\dv{}X}$。

（1）证明不论$s$是多少，两个标准差的乘积都是$\frac12$，并求出这两个标准差。（2）$X$的方差压到真空的一半，$P$的方差是真空的几倍？

**为什么想到这么做**：可以直接去积分。但是这里只要知道是不是取等号，有取等号的条件可用，求一次导就够了。

**推导**：（1）$\psi_s$左右对称，又取实数值，所以两个平均都是 0。求导，

$$
\hat P\psi_s=-i\psi_s'=\frac{iX}{s^2}\psi_s,\qquad\text{也就是}\qquad \hat X\psi_s=-is^2\,\hat P\psi_s .
$$

这正是取等号的条件，${\lambda=-s^2}$。$\psi_s$降得极快，乘$X$、求导以后仍旧降得极快，两种次序都能作用，下限就是$\frac12$。所以${\sigma_X\sigma_P=\frac12}$。

取上式两边的长度，又有${\sigma_X=s^2\sigma_P}$。两式合起来，

$$
\sigma_X=\frac s{\sqrt2},\qquad \sigma_P=\frac1{\sqrt2\,s} .
$$

（2）${s=1}$是真空，两个方差都是$\frac12$。$X$的方差是$\frac{s^2}2$，压到一半，就是${s^2=\frac12}$。这时$P$的方差是${\frac1{2s^2}=1}$，是真空的 2 倍。

这种状态一直在下限上。一边的方差压到几分之一，另一边就涨到几倍，一点也不浪费。频率较高时，LIGO 主要受其中一个量的影响，这笔交换划得来。

它没有突破什么。「比真空还小」的只是一个量，乘积一点没有变小。真实的光路有损耗，不能正好取等号，另一个量的起伏还要更大一些。

### 例 2　圆偏振光

放立体电影的一种办法，是给左、右眼的画面各用一种:term[圆偏振]{id="physics.optics.circular-polarization"}（circular polarization）的光。眼镜的两片各放过一种，头歪了也不串。

这种光里，电场的方向不停地转圈，两种的转向相反。它们的状态是${\ket\pm=\frac1{\sqrt2}\bigl(\ket x\pm i\ket y\bigr)}$，这里当已知。

$\hat A$、$\hat B$仍是讲解里的横竖和斜向。在下面两个状态里，各求$\sigma_A$、$\sigma_B$和下限，看是不是取等号。（1）圆偏振的$\ket+$。（2）沿$30^\circ$偏振的${\ket{30^\circ}=\frac{\sqrt3}2\ket x+\frac12\ket y}$。

**为什么想到这么做**：两个状态用的是同一个:term[对易子]{id="physics.quantum-mechanics.commutator"}，所以先把它整个算出来。读数只有 1 和$-1$，平方总是 1，标准差由平均就能得到。

**推导**：先算对易子。讲解里已经有${\hat A\hat B\ket x=-\ket y}$，${\hat B\hat A\ket x=\ket y}$。同样得${\hat A\hat B\ket y=\ket x}$，${\hat B\hat A\ket y=-\ket x}$。相减，

$$
\comm{\hat A}{\hat B}\ket x=-2\ket y,\qquad \comm{\hat A}{\hat B}\ket y=2\ket x .
$$

再作用在圆偏振的两个状态上，

$$
\comm{\hat A}{\hat B}\ket\pm=\frac1{\sqrt2}\bigl(-2\ket y\pm2i\ket x\bigr)=\pm2i\ket\pm .
$$

所以${\comm{\hat A}{\hat B}=2i\hat C}$。$\hat C$作用上去，$\ket+$不变，$\ket-$变号。它是第三个:term[可观测量]{id="physics.quantum-mechanics.observable"}，问的是哪一种圆偏振，读数也是 1 或$-1$。

（1）在$\ket+$里，${\expval C=1}$，下限是${\frac12|2i|=1}$。横竖的两个读数各有一半机会，平均是 0，${\sigma_A=\sqrt{1-0}=1}$。斜向的也各有一半，${\sigma_B=1}$。乘积是 1，正好取等号。

（2）在$\ket{30^\circ}$里，

$$
\expval A=\frac34-\frac14=\frac12,\qquad \expval B=2\cdot\frac{\sqrt3}2\cdot\frac12=\frac{\sqrt3}2 .
$$

所以${\sigma_A=\frac{\sqrt3}2}$，${\sigma_B=\frac12}$，乘积是${\frac{\sqrt3}4\approx0.43}$。

再看下限。两种圆偏振各占

$$
|\braket\pm{30^\circ}|^2=\frac12\Bigl|\frac{\sqrt3}2\mp\frac i2\Bigr|^2=\frac12 ,
$$

所以${\expval C=0}$，下限是 0。没有取等号。

圆偏振光里，偏振沿哪个方向完全说不准，下限也最高。沿$30^\circ$的光里，下限降到 0，两个量却都不确定。所以下限是 0，不等于确定。要知道散开多少，还得把两个标准差老老实实算出来。

## 常见误区

- 「两个量:term[相容]{id="physics.quantum-mechanics.compatible-observables"}，测其中一个，对系统就没有影响。」影响可以有。:term[光子]{id="physics.quantum-mechanics.photon"}处在${\frac1{\sqrt2}\bigl(\ket{\text{红},x}+\ket{\text{绿},y}\bigr)}$里，测一次颜色，得到红，状态就只剩$\ket{\text{红},x}$。原来横竖不确定，现在确定了。

  相容保证的是，再问横竖，颜色仍旧是红。它不保证状态原封不动。
- 「写出:term[算符]{id="physics.quantum-mechanics.operator"}，算得:term[对易子]{id="physics.quantum-mechanics.commutator"}是$i\hbar$，下限就一定是$\frac\hbar2$。」还要查状态。每个算符作用以后，得到的矢量要仍在另一个的定义域里。圆环上的位置和动量，逐点算也得$i\hbar$，动量的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}里乘积却是 0。
