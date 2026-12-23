---
id: physics.quantum-mechanics.variational-method
title: |
  用变分法估算基态能量
goal: |
  会用试探波函数估计基态能量的上界，并用它估算氦原子的基态能量。
prerequisites: [physics.quantum-mechanics.measurement, math.calculus-of-variations.rayleigh-quotient, physics.quantum-mechanics.hydrogen-wavefunctions]
minutes: 102
summary: |
  归一化试探波函数的$\expval H$不低于基态能量$E_1$；氦由此算得约$-77.5\,\mathrm{eV}$。
status: reviewed
---

## 这一节要回答的问题

氦（helium）只比氢多一个电子。两个电子互相排斥，:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）的解就写不成现成的式子了。

1929 年，海勒拉斯（Egil Hylleraas）却算出了把两个电子都拿走要的能量。它和实测的$79.0\,\mathrm{eV}$几乎没有差别。方程没有解出来，他凭什么相信自己的数？

## 讲解

### 平均不会低于最低的一次

设想有一大批氢原子，都准备在同一个状态里。给每个原子测一次能量。读数可以是$-13.6\,\mathrm{eV}$、$-3.4\,\mathrm{eV}$，也可以是正的，可是没有一次低于$-13.6\,\mathrm{eV}$。

那么读数的平均也不会低于它。只有次次都是$-13.6\,\mathrm{eV}$，平均才正好等于它。

这个平均不必真的去测。它是:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）$\expval H$，由状态就算得出来。算它只要求导和积分，不用解方程。

于是有了一个估计:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）能量的办法。随手写一个:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function），算出$\expval H$。真正的基态能量不会比这个数高。

这个办法叫变分法（variational method）。它不要求写出的波函数和真的很像。代价是只给得出一个上界（upper bound）。

::anchor{id="thm-variational-principle"}
**定理（:term[变分原理]{id="physics.quantum-mechanics.variational-principle"}，variational principle）**　设:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）$\hat H$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），它的一组:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）组成状态空间的正交规范基（orthonormal basis），所属的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）里有最小的一个，记作$E_1$。又设$\ket\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），在$\hat H$的定义域里。那么${\expval H=\mel\psi{\hat H}\psi\ge E_1}$。取到等号，当且仅当$\ket\psi$在$E_1$的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}（eigenspace）里。

:::proof
**证明**：把这组本征态记作$\ket{e_n}$，所属的本征值记作$\eta_n$，${c_n=\braket{e_n}\psi}$。由[概率和平均的定理](lesson:physics.quantum-mechanics.measurement#thm-measurement-average)，${\sum_n|c_n|^2=1}$，$\sum_n\eta_n|c_n|^2$绝对收敛，等于$\expval H$。所以

$$
\expval H-E_1=\sum_n(\eta_n-E_1)\,|c_n|^2\ge0 ,
$$

因为每一项都不是负的。

和要等于 0，每一项就都得是 0。所以${\eta_n\ne E_1}$的那些$c_n$全是 0，也就是说，状态在$E_1$的本征空间里。反过来，它在这个空间里时，不为 0 的$c_n$都配着${\eta_n=E_1}$，和就是 0。
:::

读法：不管状态是什么样，平均能量总在最低的那个能量上面，至多碰到它。

为什么有用：左边只用到手里的$\psi$，右边是想知道而算不出的数。

边界情况有四条：

- $\ket\psi$没有归一化时，要比的是$\frac{\mel\psi{\hat H}\psi}{\braket\psi\psi}$。这正是[瑞利商](lesson:math.calculus-of-variations.rayleigh-quotient#def-rayleigh-quotient)（Rayleigh quotient）的样子，$E_1$站在最小特征值的位置上。
- 能量没有最低的一个时，这条原理没有意义。例如整条直线上只有匀强电场，势能朝一头降下去没有止境。
- 不等式管的是写进去的那个$\hat H$。漏写一项，算出的是另一个系统的上界。
- $\ket\psi$不在定义域里时，$\expval H$可能是无穷大。例如:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）里[处处相等的$\psi$](lesson:physics.quantum-mechanics.measurement#thm-measurement-average)，这时什么也没有估出来。

### 本征态不够用时

氢原子里的电子可以被打飞。打飞以后，能量能取大于 0 的任何值，连成一片。这一片里没有能:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，所以本征态组不成基，上面的证明用不上。

道理却没有变，每次的读数仍旧不低于$E_1$。要另外补的是数学上的证明。下面分三种情形，各说清条件。

先看一维。

::anchor{id="thm-variational-one-dimension"}
**定理（一维的:term[变分原理]{id="physics.quantum-mechanics.variational-principle"}）**　设粒子能到的地方是一整段区间，$V$在里面分段连续、有下界，在墙边有界，在伸到无穷远的一头趋于有限的数或$+\infty$。无穷远处的极限里较小的记作$V_\infty$，两头都是墙时取${V_\infty=+\infty}$。又设有:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state），最低的能量是$E_1$，${E_1<V_\infty}$。那么对连续、分段光滑、墙上是 0、已经归一化的实函数$\varphi$，总有${\frac{\hbar^2}{2m}\int\varphi'^2\,\dd x+\int V\varphi^2\,\dd x\ge E_1}$，左边发散时当作$+\infty$，取到等号的$\varphi$一定是能量为$E_1$的束缚态。

这是定理，这里不证。[宇称与节点](lesson:physics.quantum-mechanics.parity-and-nodes)第 6 题已经把它当已知用过。阱里${V=0}$、两头是墙时，[无限深方势阱那一节](lesson:physics.quantum-mechanics.infinite-well#thm-well-energy)证过。

读法：$\varphi$不必满足方程，连导数都可以有跳跃。它只要不断开，在墙上是 0，算出的数就不会低于$E_1$。

这里的动能写成$\varphi'^2$的积分，用的是[有尖角时的规定](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)。别把各段的$\varphi''$分开积分再相加。那样会漏掉尖角，算出的数可以比$E_1$还低，上界就没有了。

边界情况：$\varphi$自己有跳跃时，定理不管。跳跃越来越陡，动能趋于无穷大。

再看三维的氢原子。[能量下界的那条定理](lesson:physics.quantum-mechanics.hydrogen-energy-levels#thm-hydrogen-lower-bound)已经证过${\expval H\ge E_1}$。它要求$\psi$归一化，原点以外一阶偏导数连续。$\psi$和$\nabla\psi$在原点附近有界，大小在远处不超过常数乘$\frac1{r^2}$。

三维的动能也写成$|\nabla\psi|^2$的积分。$e^{-r/a_\mu}$在质子处有尖角，不过只在一个点上。绕着它的小球面，面积趋于 0，所以用$-\psi\lap\psi$去算，得到同一个数。

最后是氦，和电子更多的原子。同样的不等式也是定理，这里不证。这一节照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。

氦的条件和氢的相仿。氦的:term[波函数]{id="physics.quantum-mechanics.wave-function"}$\Psi$是两个电子的位置的函数。它要归一化，处处连续，动能和势能的平均都有限。除了有电子落在核上、或者两个电子落在同一点的地方，它的一阶偏导数也要连续。

动能同样写成平方的积分，是$\frac{\hbar^2}{2m_{\mathrm e}}$乘${|\nabla_1\Psi|^2+|\nabla_2\Psi|^2}$的积分。下标说明对哪一个电子的坐标求导。电子更多时，对$\Psi$还另有要求，见[全同粒子](lesson:physics.quantum-mechanics.identical-particles)。

### 试探波函数

::anchor{id="def-trial-wave-function"}
为了估计:term[基态]{id="physics.quantum-mechanics.ground-state"}能量而挑来算$\expval H$、满足:term[变分原理]{id="physics.quantum-mechanics.variational-principle"}条件的:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[波函数]{id="physics.quantum-mechanics.wave-function"}，叫作:term[试探波函数]{id="physics.quantum-mechanics.trial-wave-function"}（trial wave function）。里面常留几个可以调的参数，这时$\expval H$是参数的函数，取它最低的值当估计。

读法：先猜一个大概的样子，再让能量自己来挑参数。

为什么留参数：每一组参数给出一个上界。这些上界都在$E_1$上面，所以最低的那个离$E_1$最近。

猜的时候看三件事：

- 守住边界。墙上是 0，中间不断开，远处收得够快。违反了，上面的不等式就不管。
- 样子要像。吸引强的地方多放一些。一维的基态[没有节点](lesson:physics.quantum-mechanics.parity-and-nodes#thm-nodes)，试探波函数也别变号。
- 积分算得出来。

边界情况：一个参数也不留，照样算试探波函数。没有归一化的也能用，把算出的数除以$\braket\psi\psi$就行。反过来，阱里处处相等的$\psi$在墙上断开，平均能量是无穷大，拿它来试什么也得不到。

为了估计基态以上的能量而挑来的，也叫试探波函数。不过算出的数是不是那个能量的上界，要另外说。

变分法里的[试探函数](lesson:math.calculus-of-variations.rayleigh-quotient#def-trial-function)（trial function）是同一个想法，那里代进去算的是瑞利商。

### 波函数差一点，能量差多少

随手猜的:term[波函数]{id="physics.quantum-mechanics.wave-function"}，总和真的差一点。先拿:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}看。在$\psi_1$里混进一点$\psi_2$，振幅是 0.1。测能量，一百次里有九十九次是$E_1$，一次是$4E_1$，平均是$1.03E_1$。

振幅差了一成，能量只差 3%。一般的情形也这样算。

::anchor{id="thm-variational-error"}
**定理**　设$\hat H$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，$\ket{\psi_1}$是:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[基态]{id="physics.quantum-mechanics.ground-state"}，${\hat H\ket{\psi_1}=E_1\ket{\psi_1}}$。$\ket\phi$也归一化，在$\hat H$的定义域里，和$\ket{\psi_1}$正交（orthogonal）。取${0\le\varepsilon\le1}$，${\ket\psi=\sqrt{1-\varepsilon^2}\,\ket{\psi_1}+\varepsilon\ket\phi}$。那么${\expval H-E_1=\varepsilon^2\bigl(\mel\phi{\hat H}\phi-E_1\bigr)}$。

:::proof
**证明**：把$\ket\psi$代进$\mel\psi{\hat H}\psi$，展开成四项。交叉的一项里有

$$
\mel\phi{\hat H}{\psi_1}=E_1\braket\phi{\psi_1}=0 .
$$

另一项是它的共轭，也是 0。剩下的是

$$
\expval H=(1-\varepsilon^2)E_1+\varepsilon^2\mel\phi{\hat H}\phi ,
$$

移项就是要证的式子。
:::

读法：$\varepsilon^2$是混进来的份额，括号里是混进来的那一份平均高出多少。两者相乘，就是能量的误差。

这样写$\ket\psi$没有丢掉什么。定义域里任何一个归一化的状态，乘上一个常数相位以后，都写得成这个样子，${\varepsilon^2=1-|\braket{\psi_1}\psi|^2}$。证明也没有要求:term[本征态]{id="physics.quantum-mechanics.eigenstate"}够用，所以原子也能用。

式子里没有$\varepsilon$的一次项。这并不意外，$E_1$是最低点，曲线走到底的时候是平的。[瑞利商与特征值的变分刻画](lesson:math.calculus-of-variations.rayleigh-quotient)第 8 题说的就是这件事。

它有两面。

- 好的一面：猜得粗糙一点，能量往往也差得不远。
- 不好的一面：能量对波函数不灵敏。能量算得准，不等于每一处的波函数都准。

边界情况：括号里的数可以很大。混进来的那一份起伏得很密时，动能极高，$\varepsilon$很小也救不回来。阱里处处相等的$\psi$，有$\frac8{\pi^2}$约八成的份额在基态上，平均能量却是无穷大。

反过来，知道了能量差，也能估计$\varepsilon^2$至多有多大，见第 4 题。

### 氦：写得出、解不出的方程

氦有两个电子。它的状态由$\Psi(\vb r_1,\vb r_2)$描述，这是六个坐标的函数。$|\Psi|^2$是两个位置合在一起的概率密度，对六个坐标积分得 1。$\nabla_1^2$只对第一个电子的坐标求导，$\nabla_2^2$只对第二个的求导。

氦核的质量约是电子的 7300 倍，这里当它不动。所以长度用:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）${a_0=\frac{4\pi\varepsilon_0\hbar^2}{m_{\mathrm e}e^2}}$，不用$a_\mu$。能量的单位取

$$
E_{\mathrm R}=\frac{\hbar^2}{2m_{\mathrm e}a_0^2}\approx13.606\,\mathrm{eV},\qquad
\frac{e^2}{4\pi\varepsilon_0a_0}=2E_{\mathrm R} .
$$

$E_{\mathrm R}$就是质子不动时，氢原子:term[基态]{id="physics.quantum-mechanics.ground-state"}能量的大小。

$r_1$、$r_2$是两个电子到核的距离，$r_{12}$是两个电子之间的距离。氦的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}有五项：

$$
\hat H=-\frac{\hbar^2}{2m_{\mathrm e}}\bigl(\nabla_1^2+\nabla_2^2\bigr)
-\frac{2e^2}{4\pi\varepsilon_0}\Bigl(\frac1{r_1}+\frac1{r_2}\Bigr)
+\frac{e^2}{4\pi\varepsilon_0r_{12}} .
$$

依次是两份动能、两份核的吸引、一份电子之间的排斥。略去的是核的运动，还有相对论和磁的作用。对氦的基态，它们合起来约$0.01\,\mathrm{eV}$，比下面要算的误差小得多。

先假装没有最后一项。两个电子就各不相干，每个都像氦离子$\mathrm{He^+}$里的那一个。把氢原子公式里的$e^2$换成$2e^2$，每个的能量是${-4E_{\mathrm R}=-54.4\,\mathrm{eV}}$。两个一共是$-108.8\,\mathrm{eV}$。

实测是$-79.0\,\mathrm{eV}$。差了近$30\,\mathrm{eV}$，排斥不是一点小修正。可是有了它，$\vb r_1$和$\vb r_2$再也分不开，方程就解不下去。

变分法不用解方程。第 1 个电子常常挡在核和第 2 个之间，第 2 个感到的核电荷就不到 2 份。第 1 个也一样。那就照抄没有排斥时的样子，只把核电荷换成一个参数$Z'$：

$$
\Psi(\vb r_1,\vb r_2)=\psi(\vb r_1)\,\psi(\vb r_2),\qquad
\psi(\vb r)=\sqrt{\frac{Z'^3}{\pi a_0^3}}\;e^{-Z'r/a_0} .
$$

$Z'$的撇只是记号，不是求导。$\hat H$里的核电荷一直是 2，没有动。

两个电子放进同一个$\psi$，许不许？对算能量来说，不必先回答。:term[变分原理]{id="physics.quantum-mechanics.variational-principle"}对每一个满足前面给氦列的条件的$\Psi(\vb r_1,\vb r_2)$都成立。上面的这一个满足，所以算出的总是上界。

真实的氦也合得上。对调$\vb r_1$和$\vb r_2$，上面的$\Psi$不变，氦最低的状态也是这样。电子还有:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），自旋要怎样配合才许这样放，见[全同粒子](lesson:physics.quantum-mechanics.identical-particles)。

### 两团电子云互相排斥多少

五项里，前四项都能照氢原子来算。难的是$\frac1{r_{12}}$，它同时牵涉两个位置。

::anchor{id="thm-electron-repulsion"}
**定理（两个电子的平均排斥）**　设${Z'>0}$，两个电子的:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是${\Psi=\psi(\vb r_1)\psi(\vb r_2)}$，${\psi(\vb r)=\sqrt{\frac{Z'^3}{\pi a_0^3}}\,e^{-Z'r/a_0}}$，$r_{12}$是两个电子的距离。那么${\expval{\frac1{r_{12}}}=\frac{5Z'}{8a_0}}$，平均的排斥能是${\frac54Z'E_{\mathrm R}}$，这里${E_{\mathrm R}=\frac{e^2}{8\pi\varepsilon_0a_0}}$。

:::proof
**证明**：被积函数处处是正的，先积哪个变量都行。先把第 1 个电子固定在离核$r_1$处。让第 2 个电子在半径$r_2$的球面上走遍各个方向，求$\frac1{r_{12}}$的平均。

取$\vb r_1$的方向作轴，两个方向的夹角是$\theta$，记${s=\cos\theta}$。球面的面积元正比于$\sin\theta\,\dd\theta$，所以$s$在$-1$到 1 之间均匀分布。由余弦定理，${r_{12}^2=r_1^2+r_2^2-2r_1r_2s}$，平均就是

$$
\frac12\int_{-1}^1\frac{\dd s}{\sqrt{r_1^2+r_2^2-2r_1r_2s}}
=\frac{(r_1+r_2)-|r_1-r_2|}{2r_1r_2}=\frac1{\max(r_1,r_2)} .
$$

$\psi$只看距离，所以方向都已积完，剩下两个半径。记${\alpha=\frac{Z'}{a_0}}$。每个电子的[径向概率密度](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#def-radial-probability-density)（radial probability density）是${D(r)=4\alpha^3r^2e^{-2\alpha r}}$。

$r_1$大的一半和$r_2$大的一半，贡献相同。只算${r_2<r_1}$，再乘 2：

$$
\expval{\frac1{r_{12}}}=2\int_0^\infty\frac{D(r_1)}{r_1}\Bigl[\int_0^{r_1}D(r_2)\,\dd r_2\Bigr]\dd r_1 .
$$

令${t=2\alpha r_1}$。里面的积分是

$$
\frac12\int_0^tx^2e^{-x}\,\dd x=1-\Bigl(1+t+\frac{t^2}2\Bigr)e^{-t} .
$$

外面的$\frac{D(r_1)}{r_1}\,\dd r_1$是$\alpha te^{-t}\,\dd t$。代进去，用${\int_0^\infty t^ke^{-bt}\,\dd t=\frac{k!}{b^{k+1}}}$，

$$
\expval{\frac1{r_{12}}}=2\alpha\Bigl[1-\int_0^\infty\Bigl(t+t^2+\frac{t^3}2\Bigr)e^{-2t}\,\dd t\Bigr]
=2\alpha\Bigl[1-\frac14-\frac14-\frac3{16}\Bigr]=\frac58\alpha .
$$

乘上${\frac{e^2}{4\pi\varepsilon_0}=2E_{\mathrm R}a_0}$，就是排斥能。
:::

读法：$\frac1{\max(r_1,r_2)}$是说，靠里的那个电子，平均起来就像缩到了核上。靠外的那个感到的排斥，只看自己离核多远。两团云重叠着，$\frac1{r_{12}}$的平均相当于两个点电荷隔着$\frac{1.6a_0}{Z'}$。

${Z'=2}$时，平均的排斥能是$34\,\mathrm{eV}$，和前面差的$30\,\mathrm{eV}$是一个量级。

边界情况：定理要求$\Psi$是两个相同函数的乘积，也就是两个电子在哪里互不相干。真实的电子会互相躲开，平均的排斥就小一些。这份躲让，任何一个这样的乘积都写不出来。

### 先调大小

$Z'$变大，整团云就按比例缩小，形状不变。这种只调大小的参数，效果可以一次算清。

::anchor{id="thm-variational-scaling"}
**定理**　设原子核在原点不动，电子受的只有静电力。$\Psi$是$N$个电子的:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[试探波函数]{id="physics.quantum-mechanics.trial-wave-function"}，动能、势能的平均$K$、$V$都有限，${K>0}$，${V<0}$。对${s>0}$，记${\Psi_s(\vb r_1,\dots,\vb r_N)=s^{3N/2}\,\Psi(s\vb r_1,\dots,s\vb r_N)}$。那么$\Psi_s$也归一化，平均能量是${s^2K+sV}$，它只在${s=-\frac V{2K}}$处最低，这时总能量是${E=-\frac{V^2}{4K}}$，势能的平均是$2E$，动能的平均是$-E$。

:::proof
**证明**：把积分变量$\vb r_i$换成$\frac{\vb r_i}s$，前面的$s^{3N}$正好抵消。所以$\Psi_s$归一化。

动能里要对坐标求导。求一次导数多出一个$s$，平方以后是$s^2$。势能的每一项都是常数除以一段距离，距离都变成原来的$\frac1s$，势能就多出一个$s$。

二次函数${s^2K+sV}$在${s=-\frac V{2K}}$处最低。代进去，${sV=-\frac{V^2}{2K}}$，${s^2K=\frac{V^2}{4K}}$，两者相加是$-\frac{V^2}{4K}$。
:::

读法：云缩小时，动能按平方涨，势能只按一次方降。云很大时，势能降得比动能涨得多，缩小划算。缩过了头，就反过来了。最划算的是中间的某个大小，那时势能正好是总能量的两倍。

这可以拿来查账。大小已经调到最好的试探波函数，势能不等于$2E$，就是算错了。

真正的:term[基态]{id="physics.quantum-mechanics.ground-state"}已经最低，再缩放也不会更低，所以它也满足这个关系。氢原子的 1s 就是这样，见[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions)第 6 题（1）。

边界情况：分子里有几个核，各自固定在一个位置上。只缩放电子，核之间的距离不变，这条定理就不能照搬。

### 把参数放进系数里

参数还有一种放法。先选好几个函数$f_1,\dots,f_N$，用它们的线性组合当:term[试探波函数]{id="physics.quantum-mechanics.trial-wave-function"}，只调系数。

::anchor{id="thm-linear-variation"}
**定理（线性变分法，linear variational method）**　设$\ket{f_1},\dots,\ket{f_N}$是两两正交、已经:term[归一化]{id="physics.quantum-mechanics.normalization"}的状态，都在$\hat H$的定义域里，$\hat H$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}。记${H_{ij}=\mel{f_i}{\hat H}{f_j}}$，$\lambda_1$是这个$N$阶厄米矩阵（Hermitian matrix）最小的特征值。那么在归一化的${\ket\psi=\sum_jc_j\ket{f_j}}$里，$\expval H$的最小值正好是$\lambda_1$，在$(c_1,\dots,c_N)$是属于$\lambda_1$的特征向量时取到。:term[变分原理]{id="physics.quantum-mechanics.variational-principle"}能用时，${\lambda_1\ge E_1}$。

:::proof
**证明**：把$\ket\psi$代进去，

$$
\expval H=\sum_{i,j}c_i^*H_{ij}\,c_j,\qquad \sum_j|c_j|^2=1 .
$$

由[谱定理](lesson:math.linear-algebra.hermitian-unitary#thm-hermitian-spectral)（spectral theorem），这个矩阵有一组特征向量，组成$\C^N$的正交规范基。把系数按这组基展开，$\expval H$就是各个特征值按份额的平均，不小于$\lambda_1$。系数取成属于$\lambda_1$的特征向量，就等于$\lambda_1$。

最后，$\ket\psi$本身是一个试探波函数，所以${\lambda_1\ge E_1}$。
:::

读法：在选定的这几个函数里找最好的组合，不用一个一个地试，求一次矩阵的特征值就行。

这个办法也叫里茨法（Ritz method），里茨（Walther Ritz）在 1909 年用它算过板的振动。今天算原子和分子的程序，核心的一步大多就是它。先选几十到几万个现成的函数，剩下的交给矩阵。

边界情况：几个函数不正交时，先用[施密特正交化](lesson:math.linear-algebra.gram-schmidt)（Gram–Schmidt process）换成正交规范的一组。函数自己里面的参数，例如指数上的$b$，不归这个矩阵管，要另外调。

### 它管到哪里为止

三条界线要记住。

- 它只说$E_1$不比算出的数高，不说离得多近。要知道有多近，得靠别的办法，例如和实测比。
- 它直接管的只有:term[基态]{id="physics.quantum-mechanics.ground-state"}。拿单独一个:term[试探波函数]{id="physics.quantum-mechanics.trial-wave-function"}去估计第二级，要让它和$\psi_1$正交，不然算出的数可能比第二级低。$\psi_1$只知道近似时会怎样，见第 5 题。把几个函数组合起来时，另有办法，见第 6 题。
- 它不要求和某个解得出的问题相差很小。相差很小时，另有一种逐级修正的办法，见[定态微扰论](lesson:physics.quantum-mechanics.perturbation-theory)。

开头的问题可以回答了。海勒拉斯让试探波函数里直接出现$r_{12}$，电子互相躲开就写得进去了。

本站照他的写法重算，只调三个系数，外加一个管大小的参数，得$-78.98\,\mathrm{eV}$。除去模型略去的约$0.01\,\mathrm{eV}$，算出的数只会偏高，不会偏低。实测是$-79.005\,\mathrm{eV}$，所以它离准确的值也就差这么一点。

两边对得这样近，也是对氦的方程的有力支持。要是$\hat H$漏了要紧的一项，调到最好的试探波函数一般也对不上实测的数。比这点差别还小的漏项，这样看不出来，前面略去的约$0.01\,\mathrm{eV}$就是一例。

## 几何图像

![两栏能级图，纵轴是能量，三条水平的细线是 E1、4 倍 E1、9 倍 E1。每条线上有一根粗条，长短表示份额。左栏标着混进三成，份额从低到高是 0.70、0.20、0.10，虚线画出平均，在 2.4 倍 E1。右栏标着混进一成，份额是 0.90、0.10、0，虚线在 1.3 倍 E1。两条虚线都在最低的线上面](shares.svg)

:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）照:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}画，粗条的长短是测到这个能量的概率。份额全放在最低的一级上，虚线才落到底。随便分一点到上面去，虚线就抬起来。

:::anim{component="function-plot"}
range: { x: [0.8, 2.6], y: [-84, -50] }
functions:
  - expr: "27.2114*(x^2 - 3.375*x)"
    label: |
      算出的$\expval H$
  - expr: "-79.005"
    label: |
      实测的氦
  - expr: "-54.423"
    label: |
      只剩一个电子的$\mathrm{He^+}$
:::

横轴是$Z'$，图上写作 x。纵轴是能量，单位是$\mathrm{eV}$。曲线是例 2 的式子，它的最低点在 2 的左边，仍旧在实测的横线上面。两条横线之间的距离，是拿走第一个电子要的能量。

:::anim{component="function-plot"}
range: { x: [0, 5], y: [0, 0.6] }
functions:
  - expr: "0.56419*exp(-x)"
    label: |
      氢原子的 1s
  - expr: "0.27649*exp(-0.28294*x^2)"
    label: |
      例 1 里最好的高斯函数
:::

横轴是$r$，以$a_\mu$为单位，写作 x。纵轴是$\psi$，以$a_\mu^{-3/2}$为单位，写作 y。1s 在质子处有尖角，高斯函数在那里是平的，矮了一半还多。远处高斯函数收得太快。

## 例题

### 例 1　化学家为什么爱用高斯函数

算分子时，电子围着几个原子核。最自然的函数是每个核上放一个$e^{-r/a}$，可是两个中心不同的$e^{-r/a}$相乘，积分很难做。1950 年，博伊斯（S. F. Boys）提出改用高斯函数（Gaussian function）$e^{-br^2}$。

两个中心不同的高斯函数相乘，仍是一个高斯函数，中心在两者之间，积分全做得出来。今天的量子化学（quantum chemistry）程序，多半用的就是它。

它的形状并不对。拿氢原子来试，${\psi=Ce^{-br^2}}$，${b>0}$，最好的估计是多少？和准确的$-13.6\,\mathrm{eV}$差多少？

**为什么想到这么做**：氢原子的答案是知道的，正好用来检验一种函数好不好。只有一个参数$b$，它管的正是大小。

**推导**：先查条件。它处处光滑，远处收得很快，[氢原子那条下界的定理](lesson:physics.quantum-mechanics.hydrogen-energy-levels#thm-hydrogen-lower-bound)管得到，所以算出的是上界。

$|\psi|^2$正比于$e^{-2br^2}$，它是三个方向各一个因子相乘，可以分开积。由[高斯积分](lesson:math.vector-calculus.polar-double-integrals#thm-gaussian)（Gaussian integral），再分部积分一次，

$$
\int_{-\infty}^\infty e^{-2bx^2}\,\dd x=\sqrt{\frac\pi{2b}},\qquad
\int_{-\infty}^\infty x^2e^{-2bx^2}\,\dd x=\frac1{4b}\sqrt{\frac\pi{2b}} .
$$

所以${C^2=\bigl(\frac{2b}\pi\bigr)^{3/2}}$。每个方向的平方平均是$\frac1{4b}$，加起来${\expval{r^2}=\frac3{4b}}$。

又有${|\nabla\psi|=2br|\psi|}$，所以动能的平均是

$$
\expval K=\frac{\hbar^2}{2\mu}\cdot4b^2\expval{r^2}=\frac{3\hbar^2b}{2\mu} .
$$

再算$\frac1r$的平均：

$$
\expval{\frac1r}=C^2\int_0^\infty\frac1r\,e^{-2br^2}\,4\pi r^2\,\dd r=C^2\cdot\frac{\pi}{b}=\sqrt{\frac{8b}\pi} .
$$

用${\frac{e^2}{4\pi\varepsilon_0}=\frac{\hbar^2}{\mu a_\mu}}$，合起来是

$$
\expval H=\frac{\hbar^2}{2\mu}\Bigl(3b-\frac2{a_\mu}\sqrt{\frac{8b}\pi}\Bigr) .
$$

把它看成$\sqrt b$的二次函数，最低点在

$$
\sqrt b=\frac1{3a_\mu}\sqrt{\frac8\pi},\qquad b=\frac8{9\pi a_\mu^2}\approx\frac{0.283}{a_\mu^2} .
$$

代回去，${E_1=-\frac{\hbar^2}{2\mu a_\mu^2}}$，最低的$\expval H$是

$$
-\frac{\hbar^2}{2\mu a_\mu^2}\cdot\frac8{3\pi}=\frac8{3\pi}E_1\approx-11.5\,\mathrm{eV} .
$$

它在$-13.6\,\mathrm{eV}$上面，差$2.1\,\mathrm{eV}$，约一成半。

错在哪里，看图就知道：质子处没有尖角，尾巴又收得太快。形状错得这样明显，能量也只差一成半。

程序的补救是把几个宽窄不同的高斯函数组合起来。照同样的办法，两个最好的给出$-13.2\,\mathrm{eV}$，三个给出$-13.5\,\mathrm{eV}$。多算几个容易的积分，换掉一个难的，很合算。

### 例 2　氦原子的基态

用讲解里带$Z'$的:term[试探波函数]{id="physics.quantum-mechanics.trial-wave-function"}，估计氦的:term[基态]{id="physics.quantum-mechanics.ground-state"}能量。实测是$-79.0\,\mathrm{eV}$。再由它估计氦的第一:term[电离能]{id="physics.quantum-mechanics.ionization-energy"}（ionization energy），也就是只拿走一个电子要的能量。

**为什么想到这么做**：没有排斥时，准确的解是${Z'=2}$。有了排斥，每个电子被另一个挡掉一部分核电荷，$Z'$应当小一些。小多少不用猜，让能量来定。

**推导**：先算一个电子的动能和核的吸引。$\psi$正是核电荷为$Z'$时的 1s，长度是$\frac{a_0}{Z'}$。照氢原子的结果，动能是${Z'^2E_{\mathrm R}}$，${\expval{\frac1r}=\frac{Z'}{a_0}}$。

真正的核电荷是 2，所以吸引能是${-2\cdot2E_{\mathrm R}a_0\cdot\frac{Z'}{a_0}=-4Z'E_{\mathrm R}}$。两个电子各有一份，再加上排斥能$\frac54Z'E_{\mathrm R}$：

$$
\expval H=2Z'^2E_{\mathrm R}-8Z'E_{\mathrm R}+\frac54Z'E_{\mathrm R}
=2E_{\mathrm R}\Bigl(Z'^2-\frac{27}8Z'\Bigr) .
$$

先看不调参数的${Z'=2}$，得${-5.5E_{\mathrm R}=-74.8\,\mathrm{eV}}$，只比实测高$4.2\,\mathrm{eV}$。

再让$Z'$变。最低点在${Z'=\frac{27}{16}\approx1.69}$，

$$
\expval H=-2\Bigl(\frac{27}{16}\Bigr)^2E_{\mathrm R}\approx-5.695\times13.606\,\mathrm{eV}\approx-77.49\,\mathrm{eV} .
$$

取三位有效数字，是$-77.5\,\mathrm{eV}$。误差剩$1.5\,\mathrm{eV}$，约 2%。拿缩放的定理查账：动能是${2Z'^2E_{\mathrm R}=77.5\,\mathrm{eV}}$，正好是总能量的相反数。

再算第一电离能。拿走一个电子以后剩下$\mathrm{He^+}$，它只有一个电子，能量是准确的$-54.4\,\mathrm{eV}$。相减得${-54.4+77.5=23.1\,\mathrm{eV}}$。

真正的氦比$-77.5\,\mathrm{eV}$还低，$-54.4\,\mathrm{eV}$又没有误差，所以真正的电离能不会比$23.1\,\mathrm{eV}$小。这是一个下界。实测是$24.6\,\mathrm{eV}$，合得上。

$Z'$比 2 小了$\frac5{16}$。好比另一个电子替核挡掉了$\frac5{16}$份$e$，2 份核电荷只剩 1.69 份起作用。

剩下的$1.5\,\mathrm{eV}$，大头是电子互相躲开省下的能量。本站用数值方法算过，两个电子共用一个$\psi$时，不管它是什么形状，最好也只到$-77.9\,\mathrm{eV}$。要再往下，两个电子就不能互不相干。最直接的办法像海勒拉斯那样，让:term[波函数]{id="physics.quantum-mechanics.wave-function"}里出现$r_{12}$。

## 常见误区

- 「能量只差一成半，别的量大概也只差这么多。」例 1 里最好的高斯函数，能量差一成半，质子处的$|\psi|^2$却只有准确值的 24%。

  能量是在最低点附近，误差按$\varepsilon^2$变小。别的量一般没有这个便宜，误差按$\varepsilon$变小。盯住一个点的量，还可以差得更多。
- 「变分法要求:term[试探波函数]{id="physics.quantum-mechanics.trial-wave-function"}已经和真的很接近，不然不能用。」不等式不看接近不接近。猜得很差，算出的仍旧是上界，只是高得没有什么用。

  氦里${Z'=1}$就猜得很差，得到$-64.6\,\mathrm{eV}$。这句话仍旧是对的：氦的:term[基态]{id="physics.quantum-mechanics.ground-state"}能量不高于$-64.6\,\mathrm{eV}$。
