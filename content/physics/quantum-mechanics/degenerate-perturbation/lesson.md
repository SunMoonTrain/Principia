---
id: physics.quantum-mechanics.degenerate-perturbation
title: |
  简并微扰论
goal: |
  会在简并能级里对角化微扰矩阵，求出能级的分裂。
prerequisites: [physics.quantum-mechanics.perturbation-theory, physics.quantum-mechanics.hydrogen-wavefunctions]
minutes: 120
summary: |
  能级简并时，先在它的状态里把微扰对角化，本征值就是一阶修正。
status: reviewed
---

## 这一节要回答的问题

1913 年，斯塔克（Johannes Stark）让发光的氢处在很强的电场里。原来的一条谱线，分成了好几条。分开多少，和场强成正比。别的原子多半不这样，谱线动得少得多，大致和场强的平方成正比。

能量和场强成正比，说明氢原子像一根现成的小电针，一头正，一头负。可是[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions)那张表里的每一个$\psi_{nlm}$，正电荷、负电荷的中心都重合在质子那里。电针从哪里来？

## 讲解

### 分母是 0，毛病在哪里

[定态微扰论](lesson:physics.quantum-mechanics.perturbation-theory#def-perturbation)把:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）分成两份，${\hat H=\hat H_0+\lambda\hat H'}$。$\hat H_0$解得出，$\hat H'$是添上的一点，$\lambda$用来数阶数。$H'$的撇只是记号，不是求导。

那里的二阶修正要除以${E_n-E_m}$，所以要求$E_n$不:term[简并]{id="physics.quantum-mechanics.degeneracy"}（degeneracy）。现在设能量是$E$的状态里，能挑出$g$个线性无关的，${g\ge2}$。照搬公式，求和里就有几项的分母是 0。

是不是微扰太强了？不是。$\hat H'$再弱，分母照样是 0。

看一个最小的例子。两个状态$\ket1$、$\ket2$正交，都已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），能量都是$E$。微扰只连起它们两个，

$$
\mel1{\hat H'}2=\mel2{\hat H'}1=W,\qquad W>0 .
$$

取${\frac1{\sqrt2}(\ket1\pm\ket2)}$，把$\hat H$作用上去，就能验证它们是:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），能量是${E\pm\lambda W}$。

$\lambda$从 0.1 减到 0.001，能量的移动跟着变小，状态却一点也没有变。它一直是$\ket1$、$\ket2$各占一半。

所以$\lambda$趋于 0 时，真正的状态不趋于$\ket1$，也不趋于$\ket2$。从$\ket1$出发，一项一项加小修正，起点就不对。小修正补不上一半的差别。

毛病就在这里：起点没有挑对。$E$简并时，能量是$E$的状态[组合起来，能量仍是$E$](lesson:physics.quantum-mechanics.three-dimensional-box#thm-same-energy-combination)。拿哪一组当起点，$\hat H_0$说不出来，要由$\hat H'$来挑。

### 倒过来找起点

::anchor{id="def-good-states"}
设$E$是$\hat H_0$的:term[简并]{id="physics.quantum-mechanics.degeneracy"}的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level），简并度$g$有限，$\hat H'$是微扰。设$\lambda$不为 0 而且很小时，$\hat H_0+\lambda\hat H'$有$g$个两两正交、:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}。又设$\lambda$趋于 0 时，它们的相位取得合适，就各趋于一个能量是$E$的状态。这$g$个极限叫作$E$在微扰$\hat H'$下的:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}（good zeroth-order states）。

读法：倒过来想。先加上微扰，再把它慢慢减弱到没有。状态最后停在哪里，就该从哪里出发。

为什么要它：从这一组出发，状态随$\lambda$的变化从 0 开始，才谈得上一点一点的修正。

边界情况有三条：

- 「好」是对某一个$\hat H'$说的。换一个微扰，一般要重新挑。
- 加上微扰以后，$g$个状态里可以有几个能量仍旧相同。它们怎样组合都行，好的零级状态就不止一组，用哪一组都可以。
- ${g=1}$时能级不简并，不用这个定义。那时没有什么可挑，出发的就是$\ket n$自己，不计相位。

照定义去找，先要知道真正的状态。能不能不解$\hat H$，就把极限找出来？

线索在[不简并时的一阶修正](lesson:physics.quantum-mechanics.perturbation-theory#thm-first-order)里。那里证明它是$H'_{nn}$，其实没有用到不简并。只要从对的状态出发，它照样成立。

那个证明拿$\bra n$和方程作内积。现在能量是$E$的状态有$g$个，每一个都可以拿来作内积，一共得到$g$个方程。多出来的方程，正好用来挑起点。

::anchor{id="thm-degenerate-perturbation"}
**定理（简并能级的一阶修正）**　设$\hat H_0$、$\hat H'$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），$E$是$\hat H_0$的能级，简并度$g$有限，别的能级和$E$的差都不小于某个取定的正数，$\ket1,\dots,\ket g$是能量为$E$的状态里两两正交、归一化的一组，都在$\hat H'$的定义域里。又设$E$在微扰$\hat H'$下有好的零级状态，把${H'_{kj}=\mel k{\hat H'}j}$排成$g$行$g$列的矩阵。那么：（1）每个好的零级状态写成${\sum_jc_j\ket j}$，$c_1,\dots,c_g$排成的一列是这个矩阵的本征矢量（eigenvector）；（2）它对应的准确能量减去$E$，再除以$\lambda$，在$\lambda$趋于 0 时，趋于这一列所属的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）；（3）$g$个状态各有一个这样的极限，合起来正好是矩阵的全部本征值，重复的照重复的次数算。

:::proof
**证明**：取其中一个真正的本征态$\ket{\psi(\lambda)}$，能量是$E(\lambda)$，它的极限是${\ket{\psi_0}=\sum_jc_j\ket j}$。用$\bra k$和本征方程作内积，$k$是 1 到$g$中的一个：

$$
\mel k{\hat H_0}{\psi(\lambda)}+\lambda\mel k{\hat H'}{\psi(\lambda)}=E(\lambda)\braket k{\psi(\lambda)} .
$$

$\hat H_0$是厄米的，挪到左边作用在$\ket k$上，得$E$。$\hat H'$也挪到左边。移项，两边除以$\lambda$：

$$
\braket{\hat H'k}{\psi(\lambda)}=\frac{E(\lambda)-E}\lambda\,\braket k{\psi(\lambda)} .
$$

到这里没有任何近似。现在让$\lambda$趋于 0。

$\hat H'\ket k$是一个不随$\lambda$变的矢量，所以左边趋于${\braket{\hat H'k}{\psi_0}=\sum_jH'_{kj}c_j}$。右边的内积趋于$c_k$。

$\ket{\psi_0}$的长度是 1，至少有一个$c_k$不是 0。拿这个$k$来看，$\frac{E(\lambda)-E}\lambda$必须趋于一个数，记作$w$。于是对每个$k$，

$$
\sum_jH'_{kj}c_j=w\,c_k .
$$

这就是（1）和（2）。

再看（3）。$g$个真正的本征态两两正交，长度都是 1，取极限以后仍是这样。它们的系数就排成$g$个两两正交的本征矢量，组成$g$维空间的正交规范基（orthonormal basis）。

在这组基下，矩阵是对角的，主对角元（diagonal element）就是各个$w$。所以这些$w$是全部的本征值。
:::

读法：只管能量是$E$的那几个状态，在它们中间写出$\hat H'$的矩阵。本征值说各级移动多少，本征矢量说该从哪里出发。取${\lambda=1}$，一阶的能量就是${E+w}$。

写矩阵用哪一组$\ket1,\dots,\ket g$，由我们挑，只要两两正交、归一化。换一组，[矩阵由$A$变成$UAU^{-1}$](lesson:physics.quantum-mechanics.observables#thm-matrix-basis-change)，$U$由两组状态之间的内积排成。这样的两个矩阵，[本征值相同](lesson:math.linear-algebra.diagonalization#thm-similar-charpoly)。

碰巧用了好的零级状态来写，矩阵就已经是对角的。主对角元$H'_{nn}$就是一阶修正，不简并时的式子又对了。分母是 0 的那几项，这时分子也是 0。

设$\hat H_0$的本征态组成正交规范基，$g$个$w$两两不同。状态和能量又能展开到$\lambda^2$时，二阶的能量也照旧算。只是求和取遍能量不等于$E$的状态，这里不证。

再说条件。状态空间是有限维时，好的零级状态总是有的。这是定理，这里不证。

无穷维时没有这样的保证。别的能级和$E$隔开，证明里没有直接用到，它是为了让极限存在。要是有无穷多个能级往$E$上挤，或者$E$落在一段连续的能量里，极限就不一定有。再弱的微扰，也可能把许多别的状态一起混进来。

能不能用，这里照物理的办法判断。严格的说法要泛函分析（functional analysis），这里不讲。

只算一阶，证明里没有要求$\hat H_0$的本征态组成基。氢原子的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）组不成基，一阶照样能算。

边界情况：矩阵有重复的本征值时，一阶只把$E$分成几组。同一组里该从哪些组合出发，一阶定不下来，要看二阶，见第 5 题。

### 只是靠近，也放在一起

真实的:term[能级]{id="physics.quantum-mechanics.energy-level"}，常常只是靠得很近，并不正好相等。这时分母不是 0，却很小，二阶的式子给出大得离谱的数。[定态微扰论](lesson:physics.quantum-mechanics.perturbation-theory)说过，要把靠近的几级放在一起，准确地解那个小矩阵。现在可以说清理由。

设靠近的几级是$E_1,\dots,E_g$，状态是$\ket1,\dots,\ket g$，别的能级都离得远。取一个中间的能量$\bar E$，把$\hat H$重新拆一次：

- 新的$\hat H_0$里，把这几级都改成$\bar E$。
- 改掉的差${E_j-\bar E}$，归到微扰里去，跟在$\hat H'$后面。

加起来还是原来的$\hat H$，只是拆法不同。这样一拆，$g$级正好:term[简并]{id="physics.quantum-mechanics.degeneracy"}，上面的定理就用得上。差很小，所以新的微扰仍旧很弱。

把$\bar E$加回去，就得到要对角化（diagonalization）的矩阵。办法连同条件，写在一起是这样：

::anchor{id="def-near-degenerate"}
设$\hat H_0$和微扰$\hat H'$都是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，$\ket1,\dots,\ket g$是$\hat H_0$的两两正交、:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，都在$\hat H'$的定义域里，能量$E_1,\dots,E_g$靠得近，不必相等。又设这一带的状态已经取全，别的能级离它们都远，距离至少约是$D$，远大于这几级彼此的差，也远大于$\hat H'$的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）。这时把这$g$个状态放在一起，写成$g$行$g$列的矩阵：第$j$个主对角元是$E_j+H'_{jj}$，第$k$行第$j$列（${k\ne j}$）是$H'_{kj}$。它的各个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}隔得比$\frac{|H'|^2}D$大得多时，本征值近似是加上微扰以后这$g$级的能量，本征矢量近似给出状态，这里$|H'|$是$\hat H'$连到远处的矩阵元的大小。

读法：这就是$\hat H$自己在这几个状态里的矩阵。原来的能量放进主对角元，它们的差不再当分母。各级正好相等时，提出公共的$E$，剩下的就是[简并能级的一阶修正](lesson:physics.quantum-mechanics.degenerate-perturbation#thm-degenerate-perturbation)里的矩阵。

只有两级时，它的本征值有[现成的式子](lesson:physics.quantum-mechanics.perturbation-theory#thm-two-level-exact)。设${H'_{11}=H'_{22}=0}$，${H'_{12}=W}$，两级原来相差$\Delta$，

$$
E_\pm=\frac{E_1+E_2}2\pm\sqrt{\Bigl(\frac\Delta2\Bigr)^2+|W|^2} .
$$

两头都在这一个式子里：

- $\Delta$远大于$|W|$，每级移动约$\frac{|W|^2}\Delta$。这是不简并的二阶公式。
- $\Delta$远小于$|W|$，每级移动约$|W|$。这是简并的一阶公式。

两头之间没有断开。状态也是连着变的，从几乎各是自己，一路变到差不多各占一半。分界大致在${\Delta=2|W|}$。

所以要不要放在一起，看的不是「相不相等」，要拿$\Delta$和$|W|$来比。$\Delta$不比$|W|$大很多，就该放在一起。

只有两级放在一起时，它们之间的矩阵元若是 0，靠得再近，这个矩阵也不把它们混起来。

放在一起的还有第三级，就不能只看这一对。两者各自和第三级之间的矩阵元都不是 0 时，它们就经过第三级混到一起。第 3 题的 3s 和 3d 就是这样，中间隔着 3p。

要是第三级离得远，没有放进矩阵里，两者要到二阶才连得起来，见第 5 题。

这样做略去了什么：远处的能级也在推。照二阶的式子，略去的移动约是$\frac{|H'|^2}D$。它比要算的分裂小得多，就可以略。

有几个本征值隔得不比$\frac{|H'|^2}D$大，或者正好相等时，它们仍近似是能量。分开多少、状态怎样组合，单看这个矩阵却不够，二阶也要算进去。

### 先找一个帮手，矩阵就小了

简并度大了，矩阵也大。氢原子${n=2}$有 4 个状态，矩阵有 16 个数。好在很多数不用算，一看就知道是 0。

::anchor{id="thm-good-quantum-number"}
**定理（找一个帮手来挑状态）**　设$\hat H_0$、$\hat H'$、$\hat A$都是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，$\hat A$和$\hat H_0$:term[对易]{id="physics.quantum-mechanics.commutator"}（commute），也和$\hat H'$对易，$E$是$\hat H_0$的:term[能级]{id="physics.quantum-mechanics.energy-level"}，简并度$g$有限，能量是$E$的状态都在$\hat H'$和$\hat A$的定义域里。那么：（1）能量是$E$的状态里，可以挑出$g$个两两正交、:term[归一化]{id="physics.quantum-mechanics.normalization"}的，都是$\hat A$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}；（2）设$\ket a$、$\ket b$是能量为$E$的状态，又是$\hat A$的本征态，所属的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}是$a$、$b$，只要${a\ne b}$，就有${\mel a{\hat H'}b=0}$。这样用来分清状态的$\hat A$的本征值，或者给本征值编号的数，叫作:term[好量子数]{id="physics.quantum-mechanics.good-quantum-number"}（good quantum number）。

:::proof
**证明**：（1）设$\ket\psi$的能量是$E$。对易，就是作用的先后可以交换，所以

$$
\hat H_0\hat A\ket\psi=\hat A\hat H_0\ket\psi=E\,\hat A\ket\psi .
$$

$\hat A\ket\psi$的能量仍是$E$，没有跑出这$g$维。在这$g$维里，$\hat A$是有限维空间上的厄米算符，它的本征态里[选得出一组正交规范基](lesson:physics.quantum-mechanics.observables#thm-finite-eigenbasis)。

（2）拿$\bra a$、$\ket b$去夹$\hat A\hat H'$。$\hat A$挪到左边，得$a$。先交换次序，$\hat A$就作用在$\ket b$上，得$b$。两种算法是同一个数：

$$
a\mel a{\hat H'}b=b\mel a{\hat H'}b .
$$

移项，${(a-b)\mel a{\hat H'}b=0}$。${a\ne b}$，所以:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}是 0。
:::

读法：把状态按$a$分组，不同组之间的矩阵元全是 0。矩阵拆成一块一块，每块各自对角化。$g$个$a$两两不同时，每块只剩一个数，矩阵已经是对角的。

$\hat A$厄米，才能挪到左边去。另外三样条件，也各有用处：

- 和$\hat H_0$对易，才保证能量是$E$的状态里，挑得出$\hat A$的本征态。
- 和$\hat H'$对易，才推得出矩阵元是 0。例如「把$z$换成$-z$」这个操作，和氢原子的$\hat H_0$对易。2s 经过它不变，${m=0}$的 2p 变号，本征值不同。可是微扰正比于$z$时，自己也变号，不对易，它们之间的矩阵元就不是 0，下面会算出来。
- 本征值要不同。相同时，定理什么也没有说，那一块要老实去算。

一个常用的情形是:term[磁量子数]{id="physics.quantum-mechanics.magnetic-quantum-number"}（magnetic quantum number）$m$。设微扰是乘上一个函数，绕$z$轴转时它不变，也就是不含方位角$\varphi$。$\psi_{nlm}$里，含$\varphi$的只有因子$e^{im\varphi}$。所以${m\ne m'}$时，

$$
\int_0^{2\pi}e^{-im\varphi}e^{im'\varphi}\,\dd\varphi=0 .
$$

$m$不同的状态之间，矩阵元是 0。这里当帮手的$\hat A$，是对方位角求导再乘$-i$。作用在$\psi_{nlm}$上，得到的正是$m\psi_{nlm}$。它在物理上是什么，见[角动量算符](lesson:physics.quantum-mechanics.angular-momentum)。

所以对这样的微扰，$m$是好量子数。为什么给它起名：矩阵能分成多小的块，就看找得到哪些好量子数。

「好」也是对某一个微扰说的。换一个和$\hat A$不对易的微扰，它就不再是好量子数。下面沿$z$轴加电场，$m$是，:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}（azimuthal quantum number）$l$不是，2s 和 2p 会混起来。

### 电场里的氢原子

::anchor{id="def-stark-effect"}
原子或分子放进外加的电场里，:term[能级]{id="physics.quantum-mechanics.energy-level"}会移动，:term[简并]{id="physics.quantum-mechanics.degeneracy"}的能级还可能分开，这种现象叫作:term[斯塔克效应]{id="physics.quantum-mechanics.stark-effect"}（Stark effect）。电场很弱时，移动和场强的一次方成正比的，叫作线性斯塔克效应（linear Stark effect）；和场强的平方成正比的，叫作二次斯塔克效应（quadratic Stark effect）。

读法：线性的，像是电场拨动了一根现成的电针。二次的，要电场自己先把正负电荷拉开，拉开多少又看场强，所以场强出现两次。

为什么分成两种：看移动随场强怎样变，就知道原子里有没有现成的电针。

边界情况：同一对能级，场弱时按平方，场强了可以变成按一次方。前面${\Delta}$和$|W|$的比较，说的就是这件事。

现在来算${n=2}$。先定正负号。$z$轴取在电场的方向上，场强是$\mathcal E$，${\mathcal E>0}$。$\vb r$从质子指到电子，$z$是它的一个分量。

电子带电$-e$，电场把它往$-z$推。把它往$+z$搬，要费能量，所以添上的势能是

$$
\hat H'=e\mathcal E\,\hat z .
$$

[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)第 5 题把它写成$-q\mathcal Ez$，那里的$q$取$-e$，就是这里的式子。

质子当作点电荷，不计:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）和相对论的修正。这时有四个状态，能量都是$-3.40\,\mathrm{eV}$，排成一列是

$$
\psi_{200},\quad\psi_{210},\quad\psi_{211},\quad\psi_{2,1,-1} .
$$

16 个:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}，这样一批一批去掉：

- 绕$z$轴转时，$z$不变，所以$m$不同的都是 0。
- 主对角元都是 0。把$\vb r$换成$-\vb r$，每个$|\psi_{nlm}|^2$都不变。坐标$z$却变号，积分正负抵消。

剩下的只有$\psi_{200}$和$\psi_{210}$之间的一对。它们的$m$都是 0，帮不上忙，要老实去算。

长度用$a_\mu$来量，约是$0.0529\,\mathrm{nm}$。它从[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions)那一节来。:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）里的电子质量，换成约化质量（reduced mass），就是它。照那里的[波函数的表](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#thm-hydrogen-radial-functions)，

$$
\mel{\psi_{200}}{\hat z}{\psi_{210}}=\frac1{16\pi a_\mu^4}\iiint z^2\Bigl(1-\frac r{2a_\mu}\Bigr)e^{-r/a_\mu}\,\dd^3r .
$$

$z^2$在半径$r$的球面上，平均是$\frac{r^2}3$。球面的面积是$4\pi r^2$，所以只剩对$r$的积分：

$$
\frac1{12a_\mu^4}\int_0^\infty\Bigl(r^4-\frac{r^5}{2a_\mu}\Bigr)e^{-r/a_\mu}\,\dd r=\frac{24-60}{12}\,a_\mu=-3a_\mu .
$$

负号从约定来。那里的$R_{20}$在质子处取正，过了${r=2a_\mu}$就是负的，外面这一份占得多。把$\psi_{200}$整个乘上$-1$，这个数就变成$+3a_\mu$，能级不受影响。

照上面排成的次序，$\hat H'$的矩阵是

$$
e\mathcal Ea_\mu\begin{pmatrix}0&-3&0&0\\-3&0&0&0\\0&0&0&0\\0&0&0&0\end{pmatrix} .
$$

左上角的一块，:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}是${\pm3e\mathcal Ea_\mu}$。另外两个状态已经挑好了，本征值是 0。

::anchor{id="thm-linear-stark"}
**定理（氢原子${n=2}$的线性斯塔克效应）**　设氢原子放在匀强电场里，场强是$\mathcal E$，$z$轴沿电场的方向，$\vb r$从质子指到电子，质子当作点电荷，不计自旋和相对论的修正，$a_\mu$是用约化质量算的玻尔半径，$\psi_{nlm}$的正负号照[氢原子的波函数](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#thm-hydrogen-radial-functions)那一节。用简并的一阶修正，只算到场强的一次方，${n=2}$的能级分成三个，移动是${-3e\mathcal Ea_\mu}$、0、${+3e\mathcal Ea_\mu}$。最低的一个，:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}是${\frac1{\sqrt2}(\psi_{200}+\psi_{210})}$，最高的一个是${\frac1{\sqrt2}(\psi_{200}-\psi_{210})}$，移动是 0 的两个可以取$\psi_{211}$和$\psi_{2,1,-1}$。

拿最低的一个来核对。${\hat z}$在这个状态里的平均，两份主对角元是 0，只剩交叉的两份：

$$
\expval z=\frac12\cdot2\cdot(-3a_\mu)=-3a_\mu .
$$

能量的移动是${e\mathcal E\expval z=-3e\mathcal Ea_\mu}$，对得上。

读法：这个状态里，质子在原点，:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}（electron cloud）的中心在质子下方$3a_\mu$处，约$0.16\,\mathrm{nm}$。上头正，下头负。这就是开头要找的电针。

它的正头顺着电场，所以能量低。最高的一个正好反过来，电子云的中心偏在上方。

每个$\psi_{nlm}$自己都没有电针，因为$|\psi_{nlm}|^2$关于质子对称。2s 和${m=0}$的 2p 加起来就不同了。

先看${r=2a_\mu}$以外，电子约有 95% 的机会在那里。一边两者同号，互相加强，另一边反号，互相抵消一部分，云就偏了。

${r=2a_\mu}$以内，2s 的正负号相反，所以偏向另一边。这一份很小，改不了整个云偏向哪边。

偏了还要站得住。两者能量相同，:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来仍是:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state），云就一直偏在那一边。换成 1s 和 2p，能量不同，云会来回晃，平均下来没有偏向。

所以电针来自简并。在这个模型里，2s 和 2p 正好一样高，不管电场多弱，都能把它们对半混起来。针有多长，和场强无关。这样能量的移动才和场强的一次方成正比。

氢的:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）1s 不简并，$\expval z$又是 0，一阶没有移动，只剩二次的。别的原子里，$l$不同的能级多半本来就分开了，也多半只有二次的。

### 用到哪里为止

上面的结果有三条边界。

第一，严格说，加了匀强电场，就没有能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的:term[定态]{id="physics.quantum-mechanics.stationary-state"}了。往$-z$走得够远，势能$e\mathcal Ez$要多低有多低，没有底。[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)第 5 题（4）说过这件事。

所以电子迟早会漏走，:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}的定义也不满足。场弱时，漏走要极长的时间。:term[能级]{id="physics.quantum-mechanics.energy-level"}移动了多少，说的是漏走以前的事，这是一个近似的说法。

也可以换一种看法。真实的电场只占一段地方。设想在离质子几十个$a_\mu$以外，电场就没有了，势能不再变。这样的微扰有界，场够弱时，定理的条件就满足，这里不证。

:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}几乎不受影响，因为${n=2}$的状态到那里已经几乎是 0。

第二，电场不能太弱。真实的 2s 和 2p 并不正好一样高。算上:term[自旋]{id="physics.quantum-mechanics.spin"}和相对论的修正，${n=2}$分成靠得很近的几级，最多相差约$4.5\times10^{-5}\,\mathrm{eV}$，见[氢原子的精细结构](lesson:physics.quantum-mechanics.fine-structure)。

照「靠近」的办法，移动$3e\mathcal Ea_\mu$要远大于这个差，才能当作一样高。两者相等时，

$$
\mathcal E=\frac{4.5\times10^{-5}\,\mathrm{eV}}{3ea_\mu}\approx3\times10^5\,\mathrm{V/m} .
$$

电场要远强于它，上面的定理才好用。在它附近，几级要一起对角化。再弱下去，弱到连离得最近的 2s、2p 也混不动，移动又按平方。

第三，电场也不能太强。原子核的吸引和电场合起来，在$-z$那一边有一道坎。电场越强，坎越低。沿$z$轴算，坎顶是

$$
-2\sqrt{\frac{e^2}{4\pi\varepsilon_0}\,e\mathcal E} .
$$

它降到$-3.40\,\mathrm{eV}$，电子不用穿墙，直接就能出去。${\frac{e^2}{4\pi\varepsilon_0}=1.44\,\mathrm{eV\cdot nm}}$，算出来场强约是$2\times10^9\,\mathrm{V/m}$。

斯塔克用的场强在$10^7\,\mathrm{V/m}$上下，正好在两头之间。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 2], y: [-2.4, 2.4] }
functions:
  - expr: "sqrt((d/2)^2 + x^2)"
    label: |
      高的一级
  - expr: "-sqrt((d/2)^2 + x^2)"
    label: |
      低的一级
  - expr: "-x"
    label: |
      原来一样高时，低的一级
  - expr: "-d/2 - x^2/d + 0*sqrt(2.3 - d/2 - x^2/d)"
    label: |
      低的一级，用不简并的二阶公式
sliders:
  - name: d
    min: 0.2
    max: 2
    step: 0.2
    default: 1
    label: |
      两级原来的差
:::

两个靠近的:term[能级]{id="physics.quantum-mechanics.energy-level"}放进电场里。横轴（图上写作 x）是两个状态之间的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}的大小，它和场强成正比。纵轴（图上写作 y）是能量，从两级的正中间量起。两条轴和滑块用同一个能量单位。

左头，场很弱，两级慢慢弯开，低的一级贴着二阶公式。往右，两级越来越直，贴向原来一样高时的直线。二阶公式这时栽了下去，画到图边就不画了。

把原来的差拖小，弯的一段缩短，几乎从一开始就是直的。差是 0，就是上面算的氢原子。

![左边是能级。没有电场时是一条横线，标着 4 个状态。有电场时分成三条，高的升了 3eℰa_μ，中间一条不动，标着 2 个状态，低的降了同样多。中间一支向上的箭头，标着电场。右边两个方框，是过质子、含 z 轴的截面，里面撒着点。第一框标着高的一级，云主要在质子上方，圆圈画在质子上方 3 个 a_μ 处。第二框标着低的一级，是第一框上下颠倒的样子，圆圈在质子下方 3 个 a_μ 处。两框里，质子近旁都另有一小团，偏向和大团相反的一边，和大团之间隔着一条弯的空带。下面的短线标着 5 个 a_μ](stark-states.svg)

${n=2}$在电场里分开，电场朝上。右边两幅是高、低两级的:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}的截面。点用随机数撒，疏密照截面上的$|\psi|^2$算，每幅 1400 个。

圆圈是整个电子云的中心，由三维的积分算出，不是图上这些点的平均。质子在十字那里，两者错开$3a_\mu$。低的一级，负电荷偏在下方，正头朝着电场。

## 例题

### 例 1　斯塔克的电场有多大的本事

氢原子放在${\mathcal E=1.0\times10^7\,\mathrm{V/m}}$的匀强电场里。这和斯塔克用的场强是同一个量级。

（1）${n=2}$的:term[能级]{id="physics.quantum-mechanics.energy-level"}各移动多少？

（2）没有电场时，从${n=2}$落到${n=1}$发出波长$121.57\,\mathrm{nm}$的光。加上电场，它分成几条，各离多远？

（3）查一查，这里用线性:term[斯塔克效应]{id="physics.quantum-mechanics.stark-effect"}合不合适。取${a_\mu=0.0529\,\mathrm{nm}}$，${E_2-E_1=10.20\,\mathrm{eV}}$。

**为什么想到这么做**：${n=2}$是:term[简并]{id="physics.quantum-mechanics.degeneracy"}的，移动照上面的定理。${n=1}$不简并，只有二阶的，先估一估能不能略去。谱线的能量是两级之差，移动又很小，波长的变化可以按比例算。

**推导**：（1）代进去，

$$
3e\mathcal Ea_\mu=3\times1.0\times10^7\times5.29\times10^{-11}\,\mathrm{eV}\approx1.59\,\mathrm{meV} .
$$

所以一个升$1.59\,\mathrm{meV}$，一个降$1.59\,\mathrm{meV}$，两个不动。

（2）先看${n=1}$。微扰的大小约是${e\mathcal Ea_\mu\approx0.53\,\mathrm{meV}}$，到最近的别的能级有$10.2\,\mathrm{eV}$。二阶的移动，量级是

$$
\frac{(5.3\times10^{-4}\,\mathrm{eV})^2}{10.2\,\mathrm{eV}}\approx3\times10^{-8}\,\mathrm{eV} ,
$$

只有上面的几万分之一，可以略去。

所以谱线分成三条。中间一条不动，外面两条的能量各差$1.59\,\mathrm{meV}$。能量变化的比例，就是波长变化的比例，方向相反：

$$
121.57\,\mathrm{nm}\times\frac{1.587\times10^{-3}}{10.20}\approx0.0189\,\mathrm{nm} .
$$

外面两条约在$121.55\,\mathrm{nm}$和$121.59\,\mathrm{nm}$。

（3）移动$1.59\,\mathrm{meV}$，是${n=2}$原有的那点差$4.5\times10^{-5}\,\mathrm{eV}$的 35 倍，可以当作一样高。场强又只有把电子直接拉出来的二百分之一。两头都离得远，合适。

白话：每米一千万伏的电场，只把这条谱线拉开万分之一点六。可是光谱仪看得见。同样的电场，1s 的移动还不到它的万分之一。差别不在电场，在有没有另一个状态和它一样高。

斯塔克拍下的是可见光里的几条。它们的上、下两级都会分开，所以每条分成更多条，道理一样。

### 例 2　化学书为什么画哑铃

一个原子落在晶体表面。表面的原子排成一个个长方形，它停在一个长方形的正中央上方。它最外层有一个电子，处在 p 状态，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）是$R(r)Y_1^m$，${m=0}$、1、$-1$，三个能量相同。能量不同的状态都离得远。

$z$轴垂直于表面，$x$、$y$轴沿着长方形的两条边。周围的电荷使这个电子多出一份势能，这里取一个模型：

$$
\hat H'=A(3z^2-r^2)+B(x^2-y^2) .
$$

$A$、$B$是由周围的电荷定的常数，都很小。三个:term[能级]{id="physics.quantum-mechanics.energy-level"}各移动多少？:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}是哪几个？

为什么是这两项？把周围的电荷当作都在原子外面。它们的电势在原子里就满足[拉普拉斯方程](lesson:math.pde.laplace-equation)（Laplace's equation）。长方形左右、前后都对称，所以平方项只剩这两种。

略去的主要是三样。常数使三级一齐移动，不管分开。正比于$z$的一项，在 p 状态之间的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}是 0，道理和前面的主对角元一样。更高次的项，当作很小。

**为什么想到这么做**：三个状态能量相同，要在它们中间写出 3 行 3 列的矩阵。先看哪些数是 0，再算剩下的。

**推导**：记${\expval{r^2}=\int_0^\infty r^4R^2\,\dd r}$。$r^2$以外，只剩方向的平均。

先看$A$的一项。它不含$\varphi$，所以只有主对角元。

$\cos^2\theta$的平均，在${m=0}$的状态里是$\frac35$。在另外两个里是$\frac15$。于是${3\cos^2\theta-1}$的平均是$\frac45$和$-\frac25$。

再看$B$的一项，${x^2-y^2=r^2\sin^2\theta\cos2\varphi}$。它随$\varphi$的变化是$e^{\pm2i\varphi}$，只连得起$m$相差 2 的状态。所以只有$Y_1^1$和$Y_1^{-1}$之间的一对不是 0：

$$
\iint\bigl(Y_1^1\bigr)^*\sin^2\theta\cos2\varphi\;Y_1^{-1}\sin\theta\,\dd\theta\,\dd\varphi
=-\frac3{8\pi}\cdot\pi\cdot\frac{16}{15}=-\frac25 .
$$

三个因子依次是两个系数相乘、对$\varphi$的积分、${\int_0^\pi\sin^5\theta\,\dd\theta}$。负号来自$Y_1^1$前面的负号。

记${\alpha=\frac25A\expval{r^2}}$，${\beta=\frac25B\expval{r^2}}$。按$m$是 1、0、$-1$的次序，矩阵是

$$
\begin{pmatrix}-\alpha&0&-\beta\\0&2\alpha&0\\-\beta&0&-\alpha\end{pmatrix} .
$$

${m=0}$单独一块，移动$2\alpha$。${m=\pm1}$是一块两行两列的，两个主对角元一样，所以好的状态各占一半：

- ${\frac1{\sqrt2}(\psi_{-1}-\psi_1)}$，移动${-\alpha+\beta}$。
- ${\frac1{\sqrt2}(\psi_{-1}+\psi_1)}$，移动${-\alpha-\beta}$。

$\psi_{\pm1}$是$R\,Y_1^{\pm1}$。照[实的 p 轨道](lesson:physics.quantum-mechanics.hydrogen-wavefunctions#def-real-p-orbitals)的约定，第一个就是$p_x$。第二个乘上$i$就是$p_y$。${m=0}$的是$p_z$。

所以三个好的状态，正是化学书上的三个哑铃。能量各不相同时，它们不再能随意组合。

这个结果可以不算积分就看出来。「把$x$换成$-x$」是一个:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}。它不改变$r$，也不改变$x^2$，所以和$\hat H$的两份都:term[对易]{id="physics.quantum-mechanics.commutator"}。$p_x$经过它变号，另两个不变。

「把$y$换成$-y$」也一样，只有$p_y$变号。三个哑铃里任取两个，总有一个这样的操作把它们分清。照[挑状态的定理](lesson:physics.quantum-mechanics.degenerate-perturbation#thm-good-quantum-number)，它们之间的矩阵元都是 0。积分只管移动多少，不管该挑谁。

那一节说过，旁边的原子定下了方向，用哑铃方便。现在知道方便在哪里：哑铃是这种环境里真正的:term[定态]{id="physics.quantum-mechanics.stationary-state"}的零级样子。

要是表面排成正方形，${B=0}$，$p_x$和$p_y$就仍旧一样高。那时用两个哑铃，还是用两个环，又都可以了。

## 常见误区

- 「加上一点点微扰，原子就从$\psi_{200}$跳到了:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}上。」突然加上很弱的电场，那一刻原子的状态没有变，还是$\psi_{200}$。变的是:term[定态]{id="physics.quantum-mechanics.stationary-state"}的名单，$\psi_{200}$不在上面了。

  它现在是高、低两个状态各占一半的:term[叠加]{id="physics.quantum-mechanics.superposition"}，两者能量不同。所以原子会从 2s 变到 2p，再变回来。照上面的模型，在例 1 的电场里，一个来回约 1.3 皮秒。电场越弱，来回得越慢。
- 「好的零级状态，总是原来的状态各占一半。」这是一种特例：只有两个状态放在一起，主对角元相同，彼此之间的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}又不是 0。两个状态的主对角元不同，份额就不等。

  放在一起的不止两个，份额要由整个矩阵来定。例 2 里$p_z$和另外两个之间，矩阵元全是 0。只要移动也和它们不同，它自己就是好的状态，里面没有另外两个的份。
