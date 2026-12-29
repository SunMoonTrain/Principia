---
id: physics.quantum-mechanics.identical-particles
title: |
  全同粒子
goal: |
  会写出玻色子和费米子的对称化波函数，并由此推出泡利不相容原理。
prerequisites: [physics.quantum-mechanics.adding-angular-momenta]
minutes: 122
summary: |
  对调编号，费米子变号，玻色子不变；同种费米子不占同一状态。
status: reviewed
---

## 这一节要回答的问题

锂原子有三个电子。两个在 1s，也就是[氢原子](lesson:physics.quantum-mechanics.hydrogen-wavefunctions)里能量最低的那种状态。照电的吸引和排斥去算，第三个要是也待在那里，拿走它至少要$32\,\mathrm{eV}$。实测只要$5.4\,\mathrm{eV}$，它待在高得多的 2s。

能量的:term[算符]{id="physics.quantum-mechanics.operator"}（operator）里，没有哪一项拦着它。它为什么下不去？

## 讲解

### 两个电子，编不出号

[两个系统合起来](lesson:physics.quantum-mechanics.composite-systems#def-composite-system)时，先要给它们编上 1、2。墨子号的两个:term[光子]{id="physics.quantum-mechanics.photon"}（photon），按飞到哪里来编。电子和正电子，按电荷来编。锂的三个电子，照什么来编？

::anchor{id="def-identical-particles"}
两个粒子，质量、电荷、:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）的大小这些固有的性质全都相同，没有哪种测量分得出谁是谁，就说它们是:term[全同粒子]{id="physics.quantum-mechanics.identical-particles"}（identical particles）。

读法：不是「很像」，是一点差别也没有，任意两个电子就这样。

为什么单独起名：经典力学里，两个小球再像也编得了号，盯着各自的轨道看就行。电子没有轨道可盯。两团:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）碰到一起再分开，只知道这里有一个、那里有一个。

边界情况：处在不同的状态，不算不同种。自旋朝上的电子和朝下的，仍是全同的。氦-3 和氦-4 的原子质量不同，不是全同的。

粒子没有差别，方程里也就不能有差别。拿氦来说，[能量的算符](lesson:physics.quantum-mechanics.variational-method)有两份动能、两份核的吸引、一份电子之间的排斥。把 1 和 2 对换，它一个字也不变。

可是写状态，总得写上 1、2。办法是：随手编上号，照分得清的写法来写，再问编号对调以后，状态该怎样。

::anchor{id="def-exchange-operator"}
设两个全同粒子先照:term[复合系统]{id="physics.quantum-mechanics.composite-system"}（composite system）的写法编上 1、2，单个粒子的状态空间是$V$，位置和自旋都算在内。规定${\hat P_{12}\ket a\ket b=\ket b\ket a}$，按线性推广到整个${V\otimes V}$。$\hat P_{12}$叫作交换算符（exchange operator）。

读法：1 和 2 互换各自所处的状态。

写成波函数时，把一个粒子的位置和自旋合记成$\xi$。$\xi$是「在$\vb r$、朝上」时，$\psi(\xi)$就是[旋量波函数](lesson:physics.quantum-mechanics.spin#def-spinor-wave-function)（spinor wave function）里朝上的那个函数。两个粒子的波函数是$\Psi(\xi_1,\xi_2)$，对调以后是$\Psi(\xi_2,\xi_1)$。

为什么连自旋一起换：编号是给整个粒子的。只换位置，等于把 1 的自旋装到 2 的身上。

边界情况：两个处在同一个状态时，${\hat P_{12}\ket a\ket a=\ket a\ket a}$，换了等于没换。

::anchor{id="thm-exchange-commutes"}
**定理（对调的性质）**　$\hat P_{12}$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），${\hat P_{12}^2=1}$，所以:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）只能是 1 或者$-1$。又设两个粒子的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）$\hat H$对调编号不变，也就是${\hat P_{12}\hat H=\hat H\hat P_{12}}$，其间没有测量。那么开始时满足${\hat P_{12}\ket\Psi=\ket\Psi}$的状态，以后一直满足。开始时满足${\hat P_{12}\ket\Psi=-\ket\Psi}$的，也一样。

:::proof
**证明**：对调两次就复原，所以${\hat P_{12}^2=1}$，本征值的平方是 1。再看厄米：

$$
(\bra a\bra b)\hat P_{12}(\ket c\ket d)=\braket ad\braket bc,\qquad (\bra c\bra d)\hat P_{12}(\ket a\ket b)=\braket cb\braket da .
$$

两式互为共轭，按线性推广到所有矢量，就是厄米。

最后看时间。状态照${i\hbar\pdv{}t\ket\Psi=\hat H\ket\Psi}$变，开始的定了，以后就定了，这里当已知，见[时间演化与守恒量](lesson:physics.quantum-mechanics.time-evolution)。由:term[对易]{id="physics.quantum-mechanics.commutator"}（commute），$\hat P_{12}\ket\Psi$满足同一个方程。它开始时等于$\pm\ket\Psi$，以后就一直等于。
:::

::anchor{id="def-symmetric-wavefunction"}
对调两个全同粒子的编号，位置连同自旋一起换，:term[右矢]{id="physics.quantum-mechanics.ket"}（ket）不变的状态，叫作对称的（symmetric），也就是${\Psi(\xi_2,\xi_1)=\Psi(\xi_1,\xi_2)}$。变一个负号的，叫作反对称的（antisymmetric），也就是${\Psi(\xi_2,\xi_1)=-\Psi(\xi_1,\xi_2)}$。粒子更多时，对调任意两个都得如此。

读法：每换一对编号，前者原样，后者变一次号。

为什么单独起名：由对调的性质，开始时是哪一种，以后还是哪一种。

边界情况：定理没有说状态只有这两种。一个对称的状态加上一个反对称的，也是${V\otimes V}$里的矢量，对调以后既不是原样，也不差负号。$\hat P_{12}$和$\hat H$对易，只保证两部分各走各的。

有人这样推：对调以后分不出来，就只差一个常数，对调两次复原，常数是$\pm1$。这跳了一步。分不出来，说的是每种测量的概率都相同，不等于只差一个常数。

例如$\ket S$对称，$\ket A$反对称，都不是零矢量。${\ket S+\ket A}$对调以后成了${\ket S-\ket A}$，两者不成倍数。粒子既然全同，能测的量$\hat Q$就得和$\hat P_{12}$对易。于是

$$
\mel S{\hat Q}A=\mel S{\hat P_{12}\hat Q\hat P_{12}}A=-\mel S{\hat Q}A=0 .
$$

交叉的项没有了，两个状态的每种平均都相同，确实分不出来。可见单凭分不出来，推不出只有对称和反对称两种。实际的粒子却更守规矩，这要当作假设写下来。

### 只许两种

::anchor{id="def-symmetrization-postulate"}
假设（对称化假设，symmetrization postulate）：几个:term[全同粒子]{id="physics.quantum-mechanics.identical-particles"}合在一起时，把其中任意两个的编号对调，位置连同:term[自旋]{id="physics.quantum-mechanics.spin"}一起换，状态的:term[右矢]{id="physics.quantum-mechanics.ket"}或者总是不变，或者总是变一个负号。是哪一种，只由粒子的种类定，和个数、和处在什么状态都没有关系。

读法：编了号写出来的状态，大半是不许可的。

::anchor{id="def-boson-fermion"}
几个全同粒子合在一起，对调任意两个的编号，位置连同自旋一起换，右矢总不变的，叫作:term[玻色子]{id="physics.quantum-mechanics.boson"}（boson）。总变号的，叫作:term[费米子]{id="physics.quantum-mechanics.fermion"}（fermion）。

读法：玻色子只许对称的状态，费米子只许反对称的。

为什么分成两类：同样几个状态，两类粒子能怎样占，差得很远。

电子、质子、中子都是费米子，:term[光子]{id="physics.quantum-mechanics.photon"}是玻色子，这是实验定的。

::anchor{id="def-spin-statistics"}
由相对论的量子场论（quantum field theory）可以证明：自旋是整数的粒子是玻色子，自旋是整数加一半的粒子是费米子。这条定理叫作自旋统计定理（spin–statistics theorem）。

至今见过的粒子都合这一条。1940 年，泡利（Wolfgang Pauli）给出了证明。这里不证。自旋 0 和$\frac12$的两种，见[狄拉克场](lesson:physics.quantum-field-theory.dirac-field#thm-spin-statistics)。

原子、原子核由更小的粒子组成。把两个原子整个对调，就是把里面的粒子一对一对地对调，每对调一对费米子，变一次号。所以里面的费米子一共有偶数个，原子是玻色子。一共有奇数个，原子是费米子。

氦-4 原子有两个质子、两个中子、两个电子，共 6 个，是玻色子。氦-3 少一个中子，是费米子。

这和自旋的规律合得上。[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-angular-momentum-addition)说，两份整数加一半合成整数，再添一份又成整数加一半。轨道角动量（orbital angular momentum）都是整数，不改变这一点。

边界情况：把一个原子当成一个粒子来用，得有两个条件。

- 原子之间的距离比原子自身大得多。挤到一起，各个原子的电子就混了，要按电子来写。
- 碰撞的能量不够把里面激发起来。

### 两个粒子，两个状态

设单粒子状态$\ket a$、$\ket b$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），互相正交，两个粒子各占一个。分得清时有两种写法，$\ket a\ket b$和$\ket b\ket a$。对调以后，它们互相变成对方，所以都不许可。许可的是

$$
\tfrac1{\sqrt2}\bigl(\ket a\ket b+\ket b\ket a\bigr)\quad\text{或}\quad\tfrac1{\sqrt2}\bigl(\ket a\ket b-\ket b\ket a\bigr) .
$$

前一个给:term[玻色子]{id="physics.quantum-mechanics.boson"}，后一个给:term[费米子]{id="physics.quantum-mechanics.fermion"}。括号里两项正交，长度都是 1，所以要除以$\sqrt2$。

两个玻色子都在$\ket a$里时，写成$\ket a\ket a$就行。费米子的括号里这时是 0。

::anchor{id="thm-pauli"}
**定理（:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}，Pauli exclusion principle）**　设有两个或更多同种的费米子，状态服从对称化假设，$\ket a$是任意一个归一化的单粒子状态，位置和:term[自旋]{id="physics.quantum-mechanics.spin"}都写明。那么不论粒子之间有没有相互作用，去数处在$\ket a$里的粒子，读到两个或更多的概率是 0。

:::proof
**证明**：先看两个粒子。${(\bra a\bra a)\hat P_{12}\ket c\ket d}$等于${\braket ad\braket ac}$，和不对调时相同，所以${(\bra a\bra a)\hat P_{12}=\bra a\bra a}$。拿它作用在反对称的$\ket\Psi$上，

$$
(\bra a\bra a)\ket\Psi=(\bra a\bra a)\hat P_{12}\ket\Psi=-(\bra a\bra a)\ket\Psi ,
$$

所以它是 0，两个都在$\ket a$里的概率是 0。

粒子更多时，任取两个，别的原样留着，照样算。含有两个$\ket a$的每一项，分量都是 0。
:::

读法：同一个状态，至多容下一个。「状态」两个字包含自旋。

1925 年，泡利由原子光谱看出，一个原子里没有两个电子的四个编号全都相同。那时还没有:term[波函数]{id="physics.quantum-mechanics.wave-function"}，这是一条单独的规则。现在它成了推论。

现在回答开头的问题。能量最低的空间状态 1s，配上自旋朝上、朝下，是两个单粒子状态。锂的两个电子各占一个，就满了。第三个不管自旋怎样取，都得去别处，最低的空位在 2s（[为什么不是 2p](lesson:physics.quantum-mechanics.atoms)）。

没有什么力拦着它。它也待在 1s 的那种状态，写出来就是零矢量，根本不存在。

不守这条规矩会怎样？[变分法](lesson:physics.quantum-mechanics.variational-method)（variational method）把氦的两个电子放进同一个$e^{-Z'r/a_0}$形的函数。照样把锂的三个都放进去，再把$Z'$调到最好，总能量是$-230\,\mathrm{eV}$。锂实测最低是$-203.5\,\mathrm{eV}$，变分法算出的数，本来不该比它还低。

毛病在于三个电子放进同一个函数，自旋怎样配，都写不出反对称的状态。那一节说电子更多时对$\Psi$另有要求，就是反对称。去掉一个电子的锂离子，总能量是$-198.1\,\mathrm{eV}$，比$-230\,\mathrm{eV}$高出的，就是开头的$32\,\mathrm{eV}$。

边界情况：

- 只管同种的粒子。氢原子里的电子和质子都是费米子，彼此却没有这条限制。
- $\ket a$是任取的，不必是能量的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）。对位置也有同样的话：由变号，${\Psi(\xi,\xi)=0}$，所以两个朝上的电子不会在同一点。
- ${\frac1{\sqrt2}(\ket a\ket b-\ket b\ket a)}$写不成一个乘积，单凭这一条，不能说两个电子:term[纠缠]{id="physics.quantum-mechanics.entanglement"}（entanglement）着。[复合系统里的 1、2](lesson:physics.quantum-mechanics.composite-systems#def-entangled-state)分得清，可以分头去测，这里的只是编号。

### 许多个粒子

三个:term[费米子]{id="physics.quantum-mechanics.fermion"}，占$\ket a$、$\ket b$、$\ket c$。三个状态分给三个编号，有 6 种分法。要让对调任意两个都变号，就把 6 项全写上，一半取正，一半取负：

$$
\tfrac1{\sqrt6}\bigl(\ket{abc}+\ket{bca}+\ket{cab}-\ket{bac}-\ket{acb}-\ket{cba}\bigr) .
$$

$\ket{abc}$是$\ket a\ket b\ket c$的简写。每一项由它对调几次得来，次数是奇数的取负。[行列式展开](lesson:math.linear-algebra.determinant#thm-det-unique)正是这样配正负号的。

::anchor{id="def-slater-determinant"}
设$\psi_1,\dots,\psi_N$是两两正交、:term[归一化]{id="physics.quantum-mechanics.normalization"}的单粒子:term[波函数]{id="physics.quantum-mechanics.wave-function"}，$\xi_i$是第$i$个粒子的位置和:term[自旋]{id="physics.quantum-mechanics.spin"}。以$\psi_j(\xi_i)$为第$i$行第$j$列的$N$阶行列式（determinant），乘上$\frac1{\sqrt{N!}}$，得到的函数${\Psi=\frac1{\sqrt{N!}}\det\bigl(\psi_j(\xi_i)\bigr)}$叫作:term[斯莱特行列式]{id="physics.quantum-mechanics.slater-determinant"}（Slater determinant）。

读法：一行管一个粒子，一列管一个状态。系数$\frac1{\sqrt{N!}}$保证归一化，见第 5 题。

为什么用它：行列式的两条性质，正好是要的两件事。那一节写的是实数，换成复数，性质照旧。

- 对调两个粒子，就是[对调两行](lesson:math.linear-algebra.determinant-properties#thm-row-ops-det)，行列式变号。
- 有两个状态相同，就是[两列相同](lesson:math.linear-algebra.determinant#def-determinant)，行列式是 0。这又是:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}。

边界情况：两个行列式相加，仍是反对称的，一般却写不成一个行列式。电子互相排斥时，真实的状态就是许多个行列式的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。

:term[玻色子]{id="physics.quantum-mechanics.boson"}更省事，各项全取正号。设各个状态里有${n_1,n_2,\dots}$个，加起来是$N$，不同的排法就有$\frac{N!}{n_1!\,n_2!\cdots}$种。各写一次，加起来，再除以这个数的平方根。

三个以上时，数学上还有别的可能。三个分得清的自旋$\frac12$，只看自旋，状态空间是 8 维。对调任意两个都不变的占 4 维，都变号的一个也没有，因为只有两个状态可占，三个必有重复。

剩下的 4 维里，对调不同的两个，结果不一样，见[对称群的表示与杨图](lesson:math.representation-theory.young-diagrams)。整个状态要是这样，对称化假设不许。

### 只剩下「每个状态里有几个」

两个粒子，两个状态$\ket a$、$\ket b$，数一数有几种占法：

| 粒子 | 许可的状态 | 个数 |
| --- | --- | --- |
| 分得清 | $\ket{aa}$、$\ket{ab}$、$\ket{ba}$、$\ket{bb}$ | 4 |
| :term[玻色子]{id="physics.quantum-mechanics.boson"} | $\ket{aa}$、${\frac1{\sqrt2}(\ket{ab}+\ket{ba})}$、$\ket{bb}$ | 3 |
| :term[费米子]{id="physics.quantum-mechanics.fermion"} | ${\frac1{\sqrt2}(\ket{ab}-\ket{ba})}$ | 1 |

::anchor{id="def-occupation-number"}
取定单粒子状态空间的一组正交规范基（orthonormal basis）${\ket{a_1},\ket{a_2},\dots}$。逐个去问每个粒子在不在$\ket{a_j}$里，答「是」的个数，叫作$\ket{a_j}$的:term[占据数]{id="physics.quantum-mechanics.occupation-number"}（occupation number），记作$n_j$。

::anchor{id="thm-occupation-numbers"}
**定理（占据数定下状态）**　设$N$个:term[全同粒子]{id="physics.quantum-mechanics.identical-particles"}服从对称化假设，${\ket{a_1},\ket{a_2},\dots}$是单粒子状态空间的正交规范基。任给一串非负整数${n_1,n_2,\dots}$，总和是$N$，费米子还要求每个只取 0 或 1。那么不计常数相位，恰好有一个许可的状态，它的各个占据数必定读到这一串数，这些状态合起来，是许可的状态空间的正交规范基。如果再设粒子之间的相互作用不计，$\ket{a_j}$又是单个粒子能量的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），能量是$\varepsilon_j$，那么这个状态的总能量必定是${\sum_jn_j\varepsilon_j}$。

:::proof
**证明思路**：$N$个基矢相乘，得到的全部乘积是分得清时的正交规范基。每个乘积都有一串确定的占据数。占据数相同的那些乘积，对调几次编号，就能互相变过去。

许可的状态按乘积展开。对调两个编号，整个状态至多变号，所以能互相变过去的两项，系数相同，或者差一个负号。属于同一串占据数的各项，由其中一个系数就全定了，至多有一个状态。全取正号的和、行列式，就是这一个。

费米子有重复时，对调处在同一个状态的两个编号，这一项不动，系数却要变号，只能是 0。占据数不同的状态，用到的乘积不同，所以互相正交。

不计相互作用时，总能量的:term[算符]{id="physics.quantum-mechanics.operator"}是每个粒子各一份之和。它作用在每个乘积上，都乘以${\sum_jn_j\varepsilon_j}$。细节见第 5 题。
:::

读法：不必写谁在哪里，写「这个状态里有几个」就够了。玻色子的每个数可以取$0,1,2,\dots$，费米子的只能取 0 或 1。

数[理想气体](lesson:physics.thermal-physics.ideal-gas-partition-function)时，交换两个同种原子不算新的:term[微观态]{id="physics.thermal-physics.microstate"}（microstate），道理就在这里。$N$个原子各占一个不同的状态时，编了号有$N!$种写法。它们属于同一串占据数，只对应一个状态，所以除以$N!$正好。

有两个同在一个状态里时，再除以$N!$就除过头了。玻色子该算一个，费米子一个也不该算。

[古典概型](lesson:math.probability.classical-probability)第 8 题有三种数法。不编号、每格放几个都行的，是玻色子。每格至多一个的，是费米子。

编了号来数的，没有哪种全同粒子照它。宏观的物体能当作照它，是因为两个物体总有不同的特征，编号靠得住。

边界情况：

- 粒子之间有没有相互作用，这组基都在。只是有相互作用时，能量确定的状态一般是许多串占据数的:term[叠加]{id="physics.quantum-mechanics.superposition"}。原子里的电子就是这样，「两个在 1s，一个在 2s」是近似的话。
- 占据数随基而变。一个电子的:term[自旋]{id="physics.quantum-mechanics.spin"}朝$x$轴，按$x$轴的朝上、朝下来数，是 1 和 0。按$z$轴来数，两个都读不准。

### 两个电子，自旋怎样配

对调编号，位置和:term[自旋]{id="physics.quantum-mechanics.spin"}都跟着换，正负号由两份合成。

自旋那一份，用[两个自旋$\frac12$相加的定理](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-singlet-triplet)。那里写的是「分得清」，这里先编上号，照它写出四个状态，再按反对称的要求来挑。

:term[总自旋]{id="physics.quantum-mechanics.total-spin"}（total spin）${\hat{\vb S}=\hat{\vb S}_1+\hat{\vb S}_2}$对调编号不变，所以编号没有依据时，它照样能测。只对调自旋，:term[三重态]{id="physics.quantum-mechanics.triplet-state"}（triplet state）的三个不变，:term[单态]{id="physics.quantum-mechanics.singlet-state"}（singlet state）变一个负号。只看自旋，或者只看位置，也照样说对称、反对称。

::anchor{id="thm-space-spin-pairing"}
**定理（空间和自旋的配合）**　设两个电子的状态对调编号变号，$\hat{\vb S}$是总自旋。（1）测$S^2$必定读到 0，当且仅当状态写得成${\phi(\vb r_1,\vb r_2)\ket{0,0}}$，其中$\phi$对称，${\phi(\vb r_2,\vb r_1)=\phi(\vb r_1,\vb r_2)}$。（2）测$S^2$必定读到$2\hbar^2$，当且仅当状态写得成${\sum_m\phi_m(\vb r_1,\vb r_2)\ket{1,m}}$，其中三个$\phi_m$都反对称，有的可以是 0。（3）如果两个电子处在同一个空间状态$\psi_a$里，也就是空间部分是${\psi_a(\vb r_1)\psi_a(\vb r_2)}$，那么自旋部分不计常数相位只能是单态。

:::proof
**证明**：四个$\ket{s,m}$组成自旋的正交规范基（orthonormal basis）。把状态按它们展开，

$$
\Psi=\phi(\vb r_1,\vb r_2)\ket{0,0}+\sum_m\phi_m(\vb r_1,\vb r_2)\ket{1,m} .
$$

对调编号，各个函数的两个位置互换，$\ket{0,0}$变号，$\ket{1,m}$不变。结果要等于$-\Psi$，逐项比较，$\phi$就得对称，三个$\phi_m$都得反对称。

[读数确定](lesson:physics.quantum-mechanics.measurement#thm-certain-reading)，就只剩相应的那些项，这就是（1）和（2）。在（3）里，空间部分是对称的，三个$\phi_m$又要反对称，只能是 0，剩下的是单态。
:::

读法：整个要反对称，所以一份对称，另一份就得反对称。单态配对称的空间，三重态配反对称的空间。

「同一个空间状态里可以放两个电子，一个朝上，一个朝下。」这句话常见，不够准确。${\psi_a(\vb r_1)\psi_a(\vb r_2)\ket{\uparrow\downarrow}}$对调以后变成了另一个状态，它不许可。许可的是两项相减。

反过来，三重态的$\ket{1,0}$也是一上一下，它却不能配同一个空间状态。要紧的不是上下，是总自旋等于 0。

所以变分法把氦的两个电子放进同一个$\psi$，是许可的，条件是自旋处在单态。

这也是对称化假设的凭据。假如两种正负号都许可，能量最低的氦就该有四种自旋状态，其中三种带着磁矩（magnetic dipole moment）。实际的氦没有这样的磁矩。

边界情况：

- 状态也可以是两种的:term[叠加]{id="physics.quantum-mechanics.superposition"}，这时测$S^2$，两种读数都可能出现。
- 三个以上的电子，一般拆不成「一份空间乘一份自旋」。要整个地写成行列式，或者行列式的叠加。

### 没有多出一项力

:term[三重态]{id="physics.quantum-mechanics.triplet-state"}的两个电子不会在同一点，看上去像互相推开。先看直线上的两个粒子。

两个位置合在一起的概率，照[复合系统那一节](lesson:physics.quantum-mechanics.composite-systems#def-composite-system)的说法看$|\Psi|^2$，这里它同样是假设。不过现在$(x_1,x_2)$和$(x_2,x_1)$说的是同一件事：一个在这里，一个在那里。所以对两处不重叠的小区间，概率是两份相加，等于${2|\Psi(x_1,x_2)|^2\,\dd x_1\,\dd x_2}$。算距离的平均，照旧在整个平面上积分就行。

::anchor{id="thm-exchange-separation"}
**定理（平均相距多远）**　设两个粒子在直线上，单粒子的:term[波函数]{id="physics.quantum-mechanics.wave-function"}$\psi_a$、$\psi_b$正交、:term[归一化]{id="physics.quantum-mechanics.normalization"}，$x^2$在两者里的平均都有限。空间部分是${\frac1{\sqrt2}\bigl(\psi_a(x_1)\psi_b(x_2)\pm\psi_b(x_1)\psi_a(x_2)\bigr)}$时，平均记作$\expval\cdot_\pm$。分得清、空间部分是${\psi_a(x_1)\psi_b(x_2)}$时，平均记作$\expval\cdot_0$。那么${\expval{(x_1-x_2)^2}_\pm=\expval{(x_1-x_2)^2}_0\mp2\,|\mel a{\hat x}b|^2}$，上面的符号管对称的，下面的管反对称的。

:::proof
**证明**：展开${(x_1-x_2)^2=x_1^2+x_2^2-2x_1x_2}$。算$x_1^2$的平均时，交叉的项里有因子${\braket ab=0}$，所以

$$
\expval{x_1^2}_\pm=\tfrac12\bigl(\mel a{\hat x^2}a+\mel b{\hat x^2}b\bigr) .
$$

$x_2^2$同样，两者加起来，和分得清时一样。再算乘积：

$$
\expval{x_1x_2}_\pm=\mel a{\hat x}a\mel b{\hat x}b\pm|\mel a{\hat x}b|^2 .
$$

前一项就是分得清时的值，后一项来自交叉的两项。乘上$-2$，就是要证的式子。
:::

读法：空间对称的，平均靠得近一些，反对称的离得远一些。

代一组数。两个粒子在同一个:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}（quantum harmonic oscillator）里，一个在最低一级，一个在上面一级。[特征长度](lesson:physics.quantum-mechanics.oscillator-ladder#def-oscillator-length)（characteristic length）记作$\ell$。用:term[升降算符]{id="physics.quantum-mechanics.ladder-operators"}（ladder operators）算得

$$
\mel a{\hat x^2}a=\tfrac12\ell^2,\qquad \mel b{\hat x^2}b=\tfrac32\ell^2,\qquad |\mel a{\hat x}b|^2=\tfrac12\ell^2 ,
$$

$x$的平均都是 0。所以相距的平方，平均起来，分得清时是$2\ell^2$，对称时是$\ell^2$，反对称时是$3\ell^2$。

这种靠近和离开，有人叫作「交换力」（exchange force），名字容易误会。上面的两个粒子，相互作用一点也没有算，$\hat H$里没有多出哪一项。变的是许可的波函数，平均的距离跟着变。

边界情况：

- $\mel a{\hat x}b$可以是 0，例如谐振子的最低一级和往上两级。这时平均的距离没有差别，$|\Psi|^2$的样子仍旧不同。
- $\psi_a$、$\psi_b$不重叠，也就是处处至少有一个是 0。$|\Psi|^2$里交叉的项，含有因子${\psi_a^*(x_1)\psi_b(x_1)}$，处处是 0。剩下的就是分得清时的两份，各取一半，位置的概率没有差别。

重叠很小时，差别也很小，追问见第 8 题。

### 交换能

氦的两个电子，一个在 1s，一个在 2s。空间部分对称和反对称，离得近的机会不同，排斥能也就不同。

::anchor{id="def-exchange-energy"}
设两个电子的空间部分是${\frac1{\sqrt2}\bigl(\psi_a(\vb r_1)\psi_b(\vb r_2)\pm\psi_b(\vb r_1)\psi_a(\vb r_2)\bigr)}$，$\psi_a$、$\psi_b$正交、:term[归一化]{id="physics.quantum-mechanics.normalization"}，两个电子之间的静电排斥能是${U=\frac{e^2}{4\pi\varepsilon_0|\vb r_1-\vb r_2|}}$。$U$的平均是${\mathcal D\pm\mathcal K}$，其中${\mathcal D=\iint|\psi_a(\vb r_1)|^2|\psi_b(\vb r_2)|^2\,U\,\dd^3r_1\,\dd^3r_2}$，${\mathcal K=\iint\psi_a^*(\vb r_1)\psi_b^*(\vb r_2)\,U\,\psi_b(\vb r_1)\psi_a(\vb r_2)\,\dd^3r_1\,\dd^3r_2}$。$\mathcal K$叫作:term[交换能]{id="physics.quantum-mechanics.exchange-energy"}（exchange energy）。

读法：把$|\Psi|^2$展开，乘上$U$积分，就得到它们。$\mathcal D$是两团电荷云互相排斥的能量。$\mathcal K$来自交叉的两项，对称时加上，反对称时减去。

$\mathcal K$总不小于 0。它正比于密度是${\psi_a^*\psi_b}$的一团电荷自己的:term[静电能]{id="physics.electromagnetism.electrostatic-energy"}（electrostatic energy），取复数值时实部、虚部各算一份。静电能等于电场平方的积分乘一个正数，不会是负的。这是定理，这里不证。

对称配:term[单态]{id="physics.quantum-mechanics.singlet-state"}，反对称配:term[三重态]{id="physics.quantum-mechanics.triplet-state"}。所以$\psi_a$、$\psi_b$取定以后，排斥能是单态的高，三重态的低，相差$2\mathcal K$。

为什么单独起名：能量的高低，就这样和:term[自旋]{id="physics.quantum-mechanics.spin"}的配法连上了。[点积$\hat{\vb S}_1\cdot\hat{\vb S}_2$](lesson:physics.quantum-mechanics.adding-angular-momenta#thm-spin-dot-product)在三重态里是$\frac{\hbar^2}4$，在单态里是$-\frac{3\hbar^2}4$。只看这四个状态，排斥能的平均可以写成

$$
\Bigl(\mathcal D-\frac{\mathcal K}2\Bigr)-\frac{2\mathcal K}{\hbar^2}\,\hat{\vb S}_1\cdot\hat{\vb S}_2 .
$$

看上去像两个自旋互相拉齐，其实里面没有一项是磁的，全是静电的排斥，加上对称化。

1928 年，海森伯（Werner Heisenberg）用它解释:term[铁磁性]{id="physics.electromagnetism.ferromagnetism"}（ferromagnetism）。电磁学说，相邻的磁矩排齐靠的是:term[交换作用]{id="physics.electromagnetism.exchange-interaction"}（exchange interaction），[不是磁力](lesson:physics.electromagnetism.magnetization#def-exchange-interaction)。[伊辛模型](lesson:physics.thermal-physics.ising-model)里邻居同向能量低，要的也是它。

不重叠时$\mathcal K$是 0，所以它只在挨得很近的原子之间才强。

边界情况：

- $\psi_a$、$\psi_b$是取定的。真实的原子里，两种状态的:term[波函数]{id="physics.quantum-mechanics.wave-function"}还会调整，动能和核的吸引跟着变。所以$\mathcal D$、$\mathcal K$只是粗的估计，见[多电子原子与元素周期表](lesson:physics.quantum-mechanics.atoms)。
- 两个电子在挨得近的两个原子上时，还有核的吸引要算，$\psi_a$、$\psi_b$一般也不正交。这时高低可以倒过来。氢分子（hydrogen molecule）里，两个原子共用一对电子，单态反倒低。真的铁磁体里电子还会跑动，这里只说明了来历。

## 几何图像

![并排三个方框，横轴是 x1，竖轴是 x2，都标着负 ℓ、0、ℓ，一条虚线从左下角到右上角。每个框里有两团蓝色的斑，大小形状都一样，排在原点的两边。左框标着空间对称，两团排在虚线上，一团在右上，一团在左下，下面写着相距的方均根是 ℓ。中框标着分得清，两团一上一下，排在竖轴上，下面写着根号 2 乘 ℓ。右框标着空间反对称，两团一团在左上，一团在右下，虚线从两团中间穿过，碰不到它们，下面写着根号 3 乘 ℓ](two-particles.svg)

两个粒子在同一个:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}里，一个在最低一级，一个在上面一级。横轴、竖轴是两个位置，颜色深的地方$|\Psi|^2$大。虚线上${x_1=x_2}$。

三格里的斑，形状一样，只是转了方向。中间一格，在上面一级的是 2，所以两团沿$x_2$排开。

对称的，两个粒子常在同一边。反对称的，常在两边，虚线上${|\Psi|^2=0}$。左右两格沿虚线对折，都和自己重合。中间一格不行，:term[全同粒子]{id="physics.quantum-mechanics.identical-particles"}没有这样的状态。

## 例题

### 例 1　重核里的核子为什么跑得快

[只看一个方向的估计](lesson:physics.quantum-mechanics.momentum-operator)里说过，核子不能都挤在动能最低的状态。设一个原子核有 36 个质子、36 个中子，直径约$10\,\mathrm{fm}$。把它当成一样大体积的立方盒子，墙无限高，核子之间的作用不计。

核子都是:term[自旋]{id="physics.quantum-mechanics.spin"}$\frac12$的:term[费米子]{id="physics.quantum-mechanics.fermion"}，取${\frac{\hbar^2}{2m}=20.7\,\mathrm{MeV\cdot fm^2}}$。原子核处在能量最低的状态，每个核子的平均动能是多少？要是没有:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}，又是多少？

**为什么想到这么做**：不计相互作用，总能量就是各个:term[占据数]{id="physics.quantum-mechanics.occupation-number"}乘能量再相加。要它最低，就从低往高填，每个状态一个。质子和中子不同种，各填各的。

**推导**：球的体积是${\frac\pi6\times10^3\approx524\,\mathrm{fm^3}}$，盒子的边长就是${L\approx8.06\,\mathrm{fm}}$。记${E_0=\frac{\pi^2\hbar^2}{2mL^2}\approx3.14\,\mathrm{MeV}}$，:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）[等于](lesson:physics.quantum-mechanics.three-dimensional-box#thm-box-levels)${(n_x^2+n_y^2+n_z^2)E_0}$。

36 个质子，每个空间状态配两种自旋，要 18 个空间状态。[最低的六个能级](lesson:physics.quantum-mechanics.three-dimensional-box#thm-box-degeneracy)依次有 1、3、3、3、1、6 个状态，共 17 个。第 18 个在下一级，是$17E_0$。平均每个状态的能量是

$$
\frac{1\cdot3+3\cdot6+3\cdot9+3\cdot11+1\cdot12+6\cdot14+17}{18}E_0=\frac{194}{18}E_0\approx34\,\mathrm{MeV} .
$$

中子也一样。要是没有泡利不相容原理，72 个全在$3E_0$，平均只有$9.4\,\mathrm{MeV}$。

核子跑得快，不是因为热，是因为低处的状态都有了主，剩下的只好往高处去。

$34\,\mathrm{MeV}$比真实的大，硬墙把能量抬高了。同样挤的程度，盒子大得多时，平均降到约$20\,\mathrm{MeV}$，和真实的核相近，见[简并费米气体](lesson:physics.thermal-physics.fermi-gas)。

### 例 2　氦的两套谱线

氦的光谱有两套，互相几乎没有往来。1895 年在地球上发现它时，有人以为是两种气体混在一起。

氦原子的一个电子在 1s、另一个在 2s 时，有两个:term[能级]{id="physics.quantum-mechanics.energy-level"}，比最低的状态高$19.82\,\mathrm{eV}$和$20.62\,\mathrm{eV}$。发光时:term[总自旋]{id="physics.quantum-mechanics.total-spin"}几乎不会改变，这里当已知。

（1）哪一级是:term[三重态]{id="physics.quantum-mechanics.triplet-state"}？由此估计:term[交换能]{id="physics.quantum-mechanics.exchange-energy"}$\mathcal K$。

（2）电子像小磁针。会不会是磁力把两级分开的？

（3）为什么有两套谱线？能量最低的状态属于哪一套？

**为什么想到这么做**：两个电子在不同的空间状态时，空间部分对称、反对称都写得出来，各配一种总自旋。同在 1s 时，只写得出一种。

**推导**：（1）空间反对称的，排斥能小。它配三重态，所以低的$19.82\,\mathrm{eV}$是三重态，高的是:term[单态]{id="physics.quantum-mechanics.singlet-state"}。相差$2\mathcal K$，

$$
2\mathcal K\approx20.62\,\mathrm{eV}-19.82\,\mathrm{eV}=0.80\,\mathrm{eV},\qquad\mathcal K\approx0.40\,\mathrm{eV} .
$$

真实的:term[波函数]{id="physics.quantum-mechanics.wave-function"}还会调整，$\mathcal K$只当估计。

（2）两根大小是一个:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton）的磁针，相距${r=0.1\,\mathrm{nm}}$。照[磁偶极子的磁场](lesson:physics.electromagnetism.magnetic-dipole#thm-dipole-field)估计，磁能的量级是

$$
\frac{\mu_0\mu_{\mathrm B}^2}{4\pi r^3}\approx5\times10^{-5}\,\mathrm{eV} .
$$

$\mu_0$是:term[真空磁导率]{id="physics.electromagnetism.permeability"}（vacuum permeability）。方向摆得最有利，磁能也只到这个数的两倍。$0.80\,\mathrm{eV}$是磁能的几千倍以上，磁力办不到。:term[静电能]{id="physics.electromagnetism.electrostatic-energy"}在这个距离上约$14\,\mathrm{eV}$，绰绰有余。

（3）总自旋几乎不变，三重态发完光还是三重态，单态还是单态，谱线就各成一套。能量最低时，两个电子都在 1s，:term[自旋]{id="physics.quantum-mechanics.spin"}只能是单态。所以它属于单态的一套。

两种「氦」是同一种原子，差别只在两个电子的自旋怎样配。

## 常见误区

- 「:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}，是电子互相排斥的结果。」

  中子不带电，照样服从它，例 1 里就是。推导时也只用了变号，没有用到哪种力。
- 「对调两个电子，:term[右矢]{id="physics.quantum-mechanics.ket"}变了负号，说明状态变了。」

  整个右矢差一个负号，仍是[同一个状态](lesson:physics.quantum-mechanics.hilbert-space#def-quantum-state)，每种测量的概率都不变。
