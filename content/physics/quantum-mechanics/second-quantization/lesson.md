---
id: physics.quantum-mechanics.second-quantization
title: |
  产生与湮灭算符
goal: |
  会用产生、湮灭算符改写许多全同粒子的状态和能量，由对易、反对易关系得出玻色子扎堆、费米子互斥，并算出两个粒子撞上半透镜的结果。
prerequisites: [physics.quantum-mechanics.identical-particles, physics.quantum-mechanics.heisenberg-picture]
minutes: 130
summary: |
  记每个状态有几个粒子，用产生、湮灭算符加减，次序带着统计。
status: reviewed
---

## 这一节要回答的问题

一块半透镜，照上去的光一半穿过，一半弹回。两个一样的:term[光子]{id="physics.quantum-mechanics.photon"}（photon），从两边同时撞上去。要是各走各的，该有一半机会从不同的两边出来。

1987 年，罗切斯特大学的洪（Chung Ki Hong）、区泽宇（Zhe-Yu Ou）、曼德尔（Leonard Mandel）做了这个实验。两个光子正好一起到的时候，两边同时响的次数掉下去一个深坑。换成电子，正好倒过来，一边一个的机会变多了。

两个光子之间没有力拉着。是什么叫它们走同一边？又是什么叫电子偏不走同一边？

## 讲解

### 不问谁在哪里，只问有几个

三个:term[费米子]{id="physics.quantum-mechanics.fermion"}（fermion），各占一个状态，照[编号的写法](lesson:physics.quantum-mechanics.identical-particles#def-slater-determinant)要写 6 项。十个就要写 3628800 项。可是里面的消息只有一句：哪十个状态各有一个。

编号是随手编的，写出来又得把它抹平。[占据数那条定理](lesson:physics.quantum-mechanics.identical-particles#thm-occupation-numbers)说，每个状态里有几个，就把状态定下来了。那么干脆只写这个：

$$
\ket{n_1,n_2,n_3,\dots} .
$$

$n_j$是第$j$个单粒子状态的:term[占据数]{id="physics.quantum-mechanics.occupation-number"}（occupation number）。例如$\ket{2,1}$，就是第一个状态里有两个，第二个状态里有一个。

还缺一样东西。镜子会吸收光，灯会放出光，粒子的个数能变。所以要把各种个数的状态放在一起。

::anchor{id="def-fock-space"}
取一种:term[全同粒子]{id="physics.quantum-mechanics.identical-particles"}（identical particles）。让个数$N$取遍$0,1,2,\dots$，把$N$个粒子的全部许可状态合成一个大空间，并规定$N$不同的两个状态互相正交。这个大空间叫作福克空间（Fock space）。一个粒子也没有的状态，不计常数相位只有一个，叫作真空态（vacuum state），记作$\ket0$，长度是 1。

读法：把一个粒子的状态、两个粒子的状态……一层一层摞起来，最底下一层是空的。

为什么规定正交：去数一共有几个，各层的读数不同。读数分得开的状态，本来就正交。

边界情况：$\ket0$是一个状态，说的是「数出来是 0 个」。它不是零矢量。零矢量长度是 0，什么状态也不是。不同层的状态也可以:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition），光就有这样的状态。

### 取走一个

在各层之间上下走，要有:term[算符]{id="physics.quantum-mechanics.operator"}（operator）。先用旧写法，看看取走一个粒子会得到什么。

三个:term[玻色子]{id="physics.quantum-mechanics.boson"}（boson），两个在$\ket a$，一个在$\ket b$：

$$
\ket{2,1}=\tfrac1{\sqrt3}\bigl(\ket{aab}+\ket{aba}+\ket{baa}\bigr) .
$$

问编号 1 的粒子在不在$\ket a$里。在的那几项，把 1 拿掉，剩下 2 和 3：

$$
\tfrac1{\sqrt3}\bigl(\ket{ab}+\ket{ba}\bigr)=\sqrt{\tfrac23}\,\ket{1,1} .
$$

换成问$\ket b$，最后一项合格，剩下$\tfrac1{\sqrt3}\ket{2,0}$。长度的平方是$\frac23$和$\frac13$，正是 1 号落在两处的概率。

可是编号 1 没有什么特别，三个粒子都可以被取走。所以乘上$\sqrt3$。这样一来，长度的平方成了 2 和 1，正好是两个状态里原有的个数。

::anchor{id="def-annihilation-operator"}
设$\Psi(\xi_1,\dots,\xi_N)$是$N$个同种:term[全同粒子]{id="physics.quantum-mechanics.identical-particles"}的一个许可状态，${N\ge1}$，$\xi$代表位置和:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），积分连同对自旋求和。$\psi_j$是:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的单粒子:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）。规定${(\hat a_j\Psi)(\xi_2,\dots,\xi_N)=\sqrt N\int\psi_j^*(\xi_1)\,\Psi(\xi_1,\xi_2,\dots,\xi_N)\,\dd\xi_1}$，再规定${\hat a_j\ket0=0}$，按线性推广。$\hat a_j$叫作状态$\psi_j$的:term[湮灭算符]{id="physics.quantum-mechanics.annihilation-operator"}（annihilation operator）。

读法：从状态$\psi_j$里取走一个，得到下一层的状态。本来没有的，取了得零矢量。

为什么乘$\sqrt N$：每个粒子落在$\psi_j$里的概率都一样，记作$p$。$\hat a_j\Psi$长度的平方就是$Np$，也就是$\psi_j$里平均有几个。

边界情况：对调剩下的任意两个编号，$\hat a_j\Psi$照旧不变，或者变号，所以它仍是许可的状态。取走的约定为 1 号。换成别的编号，玻色子的结果一样，:term[费米子]{id="physics.quantum-mechanics.fermion"}的至多差一个负号。

::anchor{id="def-creation-operator"}
$\hat a_j$的共轭转置（conjugate transpose）记作$\hat a_j^\dagger$，也就是对个数有上限的任意两个状态，都有${\braket{\hat a_j^\dagger\Phi}\Psi=\braket\Phi{\hat a_j\Psi}}$。它叫作状态$\psi_j$的:term[产生算符]{id="physics.quantum-mechanics.creation-operator"}（creation operator）。

读法：往状态$\psi_j$里添一个，对称或者反对称都由它办好。

为什么加上「个数有上限」：玻色子越多，$\hat a_j$给出的矢量越长，没有封顶。对有的矢量，它就算不出来了。这一节用到的状态，个数都有上限。

::anchor{id="thm-boson-ladder"}
**定理（玻色子的加一减一）**　单粒子状态取定一组正交规范基（orthonormal basis）。对玻色子，${\hat a_j\ket{\dots,n_j,\dots}=\sqrt{n_j}\,\ket{\dots,n_j-1,\dots}}$，${\hat a_j^\dagger\ket{\dots,n_j,\dots}=\sqrt{n_j+1}\,\ket{\dots,n_j+1,\dots}}$，别的:term[占据数]{id="physics.quantum-mechanics.occupation-number"}都不动。${n_j=0}$时，前一式的右边是 0。

:::proof
**证明**：[归一化的写法](lesson:physics.quantum-mechanics.identical-particles)在那一节第 5 题：把不同的排法各写一次，加起来，乘上$\sqrt{\frac{n_1!\,n_2!\cdots}{N!}}$。

挑出 1 号在$\psi_j$里的那些排法，去掉 1 号。剩下的正好是第$j$个少一个的全部排法，各出现一次。所以得到的是$\ket{\dots,n_j-1,\dots}$的倍数，倍数是两个系数之比：

$$
\sqrt{\frac{n_1!\cdots n_j!\cdots}{N!}}\Bigg/\sqrt{\frac{n_1!\cdots(n_j-1)!\cdots}{(N-1)!}}=\sqrt{\frac{n_j}N} .
$$

乘上定义里的$\sqrt N$，得$\sqrt{n_j}$。

再看$\hat a_j^\dagger$。拿任意一个基矢$\ket{m_1,m_2,\dots}$去和$\hat a_j^\dagger\ket{\dots,n_j,\dots}$作内积，等于先让$\hat a_j$作用在这个基矢上，再作内积。不为 0 的只有${m_j=n_j+1}$、别的都相同的那一个，内积是$\sqrt{n_j+1}$。
:::

读法：根号下都是较多的那一边的个数。

这两个系数见过。[谐振子的升降算符](lesson:physics.quantum-mechanics.oscillator-ladder#thm-ladder-coefficients)，升一级乘$\sqrt{n+1}$，降一级乘$\sqrt n$。两套记号从此并成一套：$\hat a_+$就是$\hat a^\dagger$。$\hat a_-$就是$\hat a$。

一个:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}（quantum harmonic oscillator）升到第$n$级，和一个状态里放了$n$个玻色子，算起来分毫不差。这不是巧合，场里的粒子就是这样来的，见[标量场的量子化](lesson:physics.quantum-field-theory.scalar-field-quantization)。

::anchor{id="thm-boson-commutators"}
**定理（玻色子的对易关系）**　对一组正交规范基里的各个状态，玻色子的产生、湮灭算符满足${\comm{\hat a_i}{\hat a_j^\dagger}=\delta_{ij}}$，${\comm{\hat a_i}{\hat a_j}=0}$，${\comm{\hat a_i^\dagger}{\hat a_j^\dagger}=0}$。${i=j}$时$\delta_{ij}$是 1，否则是 0。

:::proof
**证明**：作用在每个$\ket{n_1,n_2,\dots}$上看。先看${i=j}$，由加一减一的系数，

$$
\hat a_j\hat a_j^\dagger\to n_j+1,\qquad\hat a_j^\dagger\hat a_j\to n_j ,
$$

箭头右边是乘上的倍数，相减得 1。

${i\ne j}$时，两个算符各改各的占据数，各乘各的系数，先做哪个都一样，:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）是 0。同类的两个也一样。
:::

读法：对同一个状态，先放后取比先取后放多 1。对不同的状态，次序随便。

${\hat n_j=\hat a_j^\dagger\hat a_j}$作用在基矢上乘以$n_j$，它就是占据数的算符。全部加起来，${\hat N=\sum_j\hat n_j}$是总个数。

$\sqrt{n+1}$就是「扎堆」的来历。状态里已经有$n$个，再放进一个，算出的概率要乘上${n+1}$。[光子场和自发辐射](lesson:physics.quantum-field-theory.photon-field)要用到这个倍数。

### 费米子多出一串正负号

:term[费米子]{id="physics.quantum-mechanics.fermion"}也从两个算起。$\ket a$、$\ket b$各占一个：

$$
\tfrac1{\sqrt2}\bigl(\ket{ab}-\ket{ba}\bigr) .
$$

取走$\ket a$里的那个，拿掉 1 号，乘上$\sqrt2$，得到$+\ket b$。取走$\ket b$里的那个，得到的却是$-\ket a$。

正负号不一样。它来自反对称，躲不掉，只能立一条规矩管起来。

::anchor{id="def-fermion-ordering"}
对费米子，把单粒子状态排成一个固定的次序，编号 1、2、3……。$\ket{n_1,n_2,\dots}$就指被占的状态照编号从小到大、从左到右写成各列的:term[斯莱特行列式]{id="physics.quantum-mechanics.slater-determinant"}（Slater determinant）。排在第$j$个前面、已经被占的个数，记作${\nu_j=n_1+n_2+\dots+n_{j-1}}$。

读法：先排座次，再看前面坐了几个。

为什么要这一步：行列式对调两列就变号，不说定次序，$\ket{1,1}$是正是负就说不清。

边界情况：次序随便排，排定了全节不改就行。

费米子的两种:term[算符]{id="physics.quantum-mechanics.operator"}改记成$\hat c_j$、$\hat c_j^\dagger$，定义和前面一字不差。

::anchor{id="thm-fermion-ladder"}
**定理（费米子的加一减一）**　单粒子状态取定一组排好次序的正交规范基。对费米子，${n_j=1}$时${\hat c_j\ket{\dots,1,\dots}=(-1)^{\nu_j}\ket{\dots,0,\dots}}$，${n_j=0}$时${\hat c_j^\dagger\ket{\dots,0,\dots}=(-1)^{\nu_j}\ket{\dots,1,\dots}}$，别的:term[占据数]{id="physics.quantum-mechanics.occupation-number"}都不动。${\hat c_j\ket{\dots,0,\dots}=0}$，${\hat c_j^\dagger\ket{\dots,1,\dots}=0}$。

:::proof
**证明**：第 1 行管 1 号粒子。取走$\psi_j$里的一个，就是把[行列式按第 1 行展开](lesson:math.linear-algebra.determinant-properties#thm-cofactor-expansion)，挑出$\psi_j$那一列的一项。它前面有$\nu_j$列，所以余下的行列式带着$(-1)^{\nu_j}$。

原来的系数是$\frac1{\sqrt{N!}}$，余下的行列式:term[归一化]{id="physics.quantum-mechanics.normalization"}，要的是$\frac1{\sqrt{(N-1)!}}$。两者相差$\frac1{\sqrt N}$，正好和定义里的$\sqrt N$抵消。行列式里没有$\psi_j$这一列时，积分是 0。

$\hat c_j^\dagger$的式子，和:term[玻色子]{id="physics.quantum-mechanics.boson"}一样，拿每个基矢去作内积就得到。
:::

读法：前面每坐着一个，就乘一次$-1$。位子上有人，再放就得 0。

两个算符换次序，会怎样？取${i<j}$。先动第$i$个，$\nu_j$跟着变 1，后做的那个就多出一个$-1$。先动第$j$个，影响不到$\nu_i$。

所以两种次序，结果正好差一个负号。

::anchor{id="def-anticommutator"}
设$\hat A$、$\hat B$是算符，${\{\hat A,\hat B\}=\hat A\hat B+\hat B\hat A}$叫作它们的反对易子（anticommutator）。它等于 0 时，说$\hat A$和$\hat B$反对易（anticommute）。

读法：换一次次序，变一次号。

为什么单独起名：费米子的算符处处用到它。

边界情况：花括号在分析力学里是泊松括号，这一节里只表示相加的这一种。算符和自己反对易，说的是${2\hat A^2=0}$，平方是 0。

::anchor{id="thm-fermion-anticommutators"}
**定理（费米子的反对易关系）**　对一组正交规范基里的各个状态，费米子的:term[产生算符]{id="physics.quantum-mechanics.creation-operator"}和:term[湮灭算符]{id="physics.quantum-mechanics.annihilation-operator"}满足${\{\hat c_i,\hat c_j^\dagger\}=\delta_{ij}}$，${\{\hat c_i,\hat c_j\}=0}$，${\{\hat c_i^\dagger,\hat c_j^\dagger\}=0}$。

:::proof
**证明**：${i\ne j}$时，上面已经说明，换次序差一个负号。对放、取的每一种搭配都一样，所以相加得 0。

${i=j}$时，两次的$(-1)^{\nu_j}$相乘是 1。位子上有人，先取后放回到原状，先放就得 0。位子空着，倒过来。

两种情形里，${\hat c_j\hat c_j^\dagger+\hat c_j^\dagger\hat c_j}$都乘以 1。连着取两次、连着放两次，都是 0。
:::

读法：和玻色子的三条一模一样，只是减号换成了加号。

最后一条取${i=j}$，就是${(\hat c_j^\dagger)^2=0}$。同一个状态里放不进两个，:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}（Pauli exclusion principle）写成了一行。不同的状态之间，为什么也非得带负号，见第 5 题。

有了产生算符，每个状态都能从真空一步步造出来。设被占的是${j_1<j_2<\dots<j_N}$，那么

$$
\ket{n_1,n_2,\dots}=\hat c_{j_1}^\dagger\hat c_{j_2}^\dagger\cdots\hat c_{j_N}^\dagger\ket0 .
$$

右边的先作用。编号大的先坐下，后来的都坐在它前面，一个负号也不出。玻色子没有次序的事，每个状态放了$n_j$次，要除以$\sqrt{n_j!}$。

现在回头看开头的半透镜。镜子把左边来的变成两个出口的相加，右边来的变成相减，理由见例 1。两个一起来，就把两个式子乘开。先不管系数：

$$
(\hat a_1^\dagger+\hat a_2^\dagger)(\hat a_1^\dagger-\hat a_2^\dagger)=(\hat a_1^\dagger)^2-(\hat a_2^\dagger)^2+(\hat a_2^\dagger\hat a_1^\dagger-\hat a_1^\dagger\hat a_2^\dagger) .
$$

最后的括号就是一边一个。玻色子换次序不变号，两项抵消。费米子换次序变号，两项合成一份，两个平方倒是 0。

### 能量也写成「取走再放回」

状态改了写法，能量的:term[算符]{id="physics.quantum-mechanics.operator"}也要跟着改。旧写法里，动能是每个粒子各一份，$\hat h_1$管 1 号，$\hat h_2$管 2 号。新写法没有编号，怎么办？

下面的$\hat a$，:term[玻色子]{id="physics.quantum-mechanics.boson"}、:term[费米子]{id="physics.quantum-mechanics.fermion"}都管。

::anchor{id="thm-one-body-operator"}
**定理（单体算符）**　设同种:term[全同粒子]{id="physics.quantum-mechanics.identical-particles"}有$N$个，${\hat F=\hat h_1+\hat h_2+\dots+\hat h_N}$，$\hat h$是单个粒子的算符，$\hat h_i$只管$i$号，${\ket{a_1},\ket{a_2},\dots}$是单粒子的正交规范基，${h_{ij}=\mel{a_i}{\hat h}{a_j}}$。那么不论$N$是几，在许可的状态上都有${\hat F=\sum_{i,j}h_{ij}\,\hat a_i^\dagger\hat a_j}$。

:::proof
**证明**：取$N$个粒子的两个许可状态$\Phi$、$\Psi$。对调编号，两边或者都不变，或者都变号，所以每个$\hat h_i$给出的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）都相同，$\mel\Phi{\hat F}\Psi$等于$N\mel\Phi{\hat h_1}\Psi$。

对 1 号插进两次:term[完备性关系]{id="physics.quantum-mechanics.completeness-relation"}（completeness relation），$\hat h_1$变成${\sum h_{ij}\ket{a_i}\bra{a_j}}$，只作用在 1 号上。$\bra{a_j}$碰上$\Psi$，照定义就是$\frac1{\sqrt N}\hat a_j\Psi$。另一半碰上$\Phi$，是$\frac1{\sqrt N}\hat a_i\Phi$。所以

$$
\mel\Phi{\hat F}\Psi=N\sum_{i,j}h_{ij}\cdot\frac1N\braket{\hat a_i\Phi}{\hat a_j\Psi}=\sum_{i,j}h_{ij}\mel\Phi{\hat a_i^\dagger\hat a_j}\Psi .
$$

$\Phi$、$\Psi$是任意的，两个算符就相等。没有粒子时，两边都是 0。
:::

读法：从$\ket{a_j}$里取走一个，放进$\ket{a_i}$，乘上单个粒子做这件事的矩阵元。各种搭配加起来。

为什么有用：$N$从式子里消失了，有几个都是这一行。基取成$\hat h$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）时，它就是${\sum_j\varepsilon_j\hat n_j}$，每个状态的能量乘个数。

两个粒子之间的作用，照样办。

::anchor{id="thm-two-body-operator"}
**定理（两体算符）**　设$N$个同种全同粒子两两之间有作用，${\hat W=\sum_{i<l}U(\xi_i,\xi_l)}$，$U$是普通的函数，${U(\xi,\xi')=U(\xi',\xi)}$。记${U_{ijkl}=\iint\psi_i^*(\xi)\psi_j^*(\xi')\,U(\xi,\xi')\,\psi_k(\xi)\psi_l(\xi')\,\dd\xi\,\dd\xi'}$，各个$\psi$取自单粒子的正交规范基。那么不论$N$是几，在许可的状态上都有${\hat W=\frac12\sum_{i,j,k,l}U_{ijkl}\,\hat a_i^\dagger\hat a_j^\dagger\hat a_l\hat a_k}$。

:::proof
**证明**：一共$\frac{N(N-1)}2$对，每一对的贡献相同，只算 1 号、2 号。$\braket{a_ka_l}\Psi$在这里只对这两个粒子作内积。1 号落在$\psi_k$、2 号落在$\psi_l$，得到的是剩下的粒子的函数。

在两边各插进这两个粒子的完备性关系，$\mel\Phi{\hat W}\Psi$等于

$$
\frac{N(N-1)}2\sum U_{ijkl}\,\braket\Phi{a_ia_j}\braket{a_ka_l}\Psi .
$$

连着取两次，就得到最后一个因子。先由$\hat a_k$拿走 1 号，乘$\sqrt N$。这时 2 号排到了头上，再由$\hat a_l$拿走，乘$\sqrt{N-1}$。所以

$$
\braket{a_ka_l}\Psi=\frac1{\sqrt{N(N-1)}}\,\hat a_l\hat a_k\Psi .
$$

$\Phi$那一边同样，是$\hat a_j\hat a_i\Phi$。前面的数全部抵消，只剩$\frac12$。把$\hat a_j\hat a_i$挪到右边，次序倒过来，成了$\hat a_i^\dagger\hat a_j^\dagger$。不到两个粒子时，两边都是 0。
:::

读法：取走两个，碰一下，再放回两个。$\frac12$是因为一对被数了两遍。

下标的次序别抄错，右边是$\hat a_l\hat a_k$，不是$\hat a_k\hat a_l$。玻色子无所谓，费米子一换就差一个负号。

:term[自旋]{id="physics.quantum-mechanics.spin"}也是单粒子状态的一部分，有几种就多写一个下标。晶体里的电子，记$\hat c_{\vb R\sigma}^\dagger$在格点$\vb R$上放一个电子，$\sigma$是它的自旋，朝上或者朝下。

设两个电子挤在同一格时才互相排斥，要多花的能量是一个数，也记作$U$。上面的式子只剩同一格的项，两个自旋相同的又是 0，剩下的两项相等：

$$
\frac U2\sum_{\vb R}\sum_{\sigma,\sigma'}\hat c_{\vb R\sigma}^\dagger\hat c_{\vb R\sigma'}^\dagger\hat c_{\vb R\sigma'}\hat c_{\vb R\sigma}=U\sum_{\vb R}\hat n_{\vb R\uparrow}\hat n_{\vb R\downarrow} .
$$

一格里上、下都有时，才付一份$U$。[莫特绝缘体与哈伯德模型](lesson:physics.condensed-matter.mott-insulators)就从这一项讲起。

边界情况：无穷维时，$\hat h$和$U$不是对每个状态都能作用。这里照物理的办法，用在算得出来的状态上。

### 费米海

粒子之间的作用不计，$N$个:term[费米子]{id="physics.quantum-mechanics.fermion"}的能量怎样最低？每个状态至多一个，只好[从低往高填](lesson:physics.quantum-mechanics.identical-particles)，那一节第 5 题证过。

::anchor{id="def-fermi-sea"}
设$N$个同种费米子互相没有作用，单粒子的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}照能量排成${\varepsilon_1\le\varepsilon_2\le\cdots}$，:term[自旋]{id="physics.quantum-mechanics.spin"}不同的算不同的状态。把最低的$N$个各填一个，得到的状态${\ket{\mathrm{FS}}=\hat c_1^\dagger\hat c_2^\dagger\cdots\hat c_N^\dagger\ket0}$叫作:term[费米海]{id="physics.quantum-mechanics.fermi-sea"}（Fermi sea）。

读法：从海底一格一格往上填，上面是空的。

为什么单独起名：一块金属里有$10^{23}$个电子，平常动得了的是海面附近的一点点。拿填满的海当起点，只记和它差在哪里就行。

边界情况：最上面的几个状态能量相同、又填不满时，挑哪几个都行，费米海不止一个。

箱子里不受力的电子，箱子的对边首尾相接，状态就是动量为$\hbar\vb k$的平面波，由波矢$\vb k$和自旋来编。硬墙的箱子里，没有动量确定的状态。$\vb k$的长度到$k_{\mathrm F}$为止，都填满。这时常写成

$$
\ket{\mathrm{FS}}=\prod_{|\vb k|\le k_{\mathrm F}}\hat c_{\vb k\uparrow}^\dagger\hat c_{\vb k\downarrow}^\dagger\ket0 .
$$

自旋一上一下的两个:term[算符]{id="physics.quantum-mechanics.operator"}挨在一起，整对挪动，每次都换偶数回，所以连乘的次序不必写明。$k_{\mathrm F}$有多大，见[简并费米气体](lesson:physics.thermal-physics.fermi-gas)。

::anchor{id="def-fermi-sea-hole"}
设电子不受力，箱子的对边首尾相接，费米海填到$k_{\mathrm F}$，$\vb k$在海里。取走一个，得到${\hat c_{\vb k\sigma}\ket{\mathrm{FS}}}$，海里留下的这个空位叫作费米海的空穴（hole）。和原来的海相比，能量变了$-\varepsilon_{\vb k}$，动量变了$-\hbar\vb k$，自旋的$z$分量也变了相反的一份。

读法：少了一个，就当作多了一个样样相反的。

为什么这样看：海里原来的动量，$\vb k$和$-\vb k$两两抵消，合起来是 0。少掉一个带$\hbar\vb k$的，剩下的合起来就带$-\hbar\vb k$。

把取走的那个放到海外的$\vb p$去，海面上多一个粒子，海里多一个空穴，总个数没有变：

$$
\hat c_{\vb p\sigma'}^\dagger\hat c_{\vb k\sigma}\ket{\mathrm{FS}} .
$$

它比费米海高出${\varepsilon_{\vb p}-\varepsilon_{\vb k}}$，不会小于 0。

边界情况：填满的一整个:term[能带]{id="physics.quantum-mechanics.energy-band"}（energy band）里少了一个，也叫:term[空穴]{id="physics.quantum-mechanics.hole"}，是[同一个想法](lesson:physics.quantum-mechanics.bloch-electrons#def-hole)。

### 换一组状态，关系式不变

:term[占据数]{id="physics.quantum-mechanics.occupation-number"}要先选定一组单粒子状态才说得清。换一组来数，两套:term[算符]{id="physics.quantum-mechanics.operator"}怎么换算？

定义里只用到$\psi_j^*$，而且是线性的。所以取走的状态是几个的:term[叠加]{id="physics.quantum-mechanics.superposition"}时，算符也照样叠加，系数取共轭。

::anchor{id="thm-operator-basis-change"}
**定理（换基）**　设${\ket{a_1},\ket{a_2},\dots}$和${\ket{f_1},\ket{f_2},\dots}$是单粒子状态空间的两组正交规范基，${\ket{f_m}=\sum_ju_{mj}\ket{a_j}}$。第二组的产生、湮灭算符记作$\hat b_m^\dagger$、$\hat b_m$。那么${\hat b_m^\dagger=\sum_ju_{mj}\hat a_j^\dagger}$，${\hat b_m=\sum_ju_{mj}^*\hat a_j}$，而且$\hat b$满足的关系和$\hat a$的写法一样。:term[玻色子]{id="physics.quantum-mechanics.boson"}的是对易关系，:term[费米子]{id="physics.quantum-mechanics.fermion"}的是反对易关系。

:::proof
**证明**：第二式由定义和积分的线性得到，两边取共轭转置就是第一式。再算玻色子的一条，

$$
\comm{\hat b_m}{\hat b_n^\dagger}=\sum_{i,j}u_{mi}^*u_{nj}\comm{\hat a_i}{\hat a_j^\dagger}=\sum_ju_{mj}^*u_{nj}=\braket{f_m}{f_n}=\delta_{mn} .
$$

费米子把方括号换成花括号。另外两条，每一项都是 0，加起来还是 0。
:::

读法：产生算符跟着:term[右矢]{id="physics.quantum-mechanics.ket"}（ket）变，要放进哪个状态，就照那个状态的系数去配。

为什么要紧：选哪一组来数，随人方便，规矩用不着重学。

边界情况：费米子换了基，$\ket{n_1,n_2,\dots}$的次序要照新的一组另排。两组的占据数，一般不能同时说准。

常用的换法有两种。第一种，换成「在位置$\vb r$」。

::anchor{id="def-field-operator"}
设$\psi_1,\psi_2,\dots$是单粒子:term[波函数]{id="physics.quantum-mechanics.wave-function"}的正交规范基，$\hat a_j$是相应的:term[湮灭算符]{id="physics.quantum-mechanics.annihilation-operator"}。${\hat\psi(\vb r)=\sum_j\psi_j(\vb r)\,\hat a_j}$叫作:term[场算符]{id="physics.quantum-mechanics.field-operator"}（field operator），它的共轭转置是${\hat\psi^\dagger(\vb r)=\sum_j\psi_j^*(\vb r)\,\hat a_j^\dagger}$。有:term[自旋]{id="physics.quantum-mechanics.spin"}时，每个自旋方向各有一个，写作$\hat\psi_\sigma(\vb r)$。

读法：在$\vb r$这一点取走一个，不管它原来在哪个状态里。

为什么叫「场」：空间的每一点上都有一个，像电场那样。只是每一点上的不是数，是算符。

边界情况：真的缩到一个点的状态不能:term[归一化]{id="physics.quantum-mechanics.normalization"}。$\hat\psi^\dagger(\vb r)$要乘上一个波函数再积分，得到的才是把粒子放进那个波函数的:term[产生算符]{id="physics.quantum-mechanics.creation-operator"}。

玻色子的场算符满足${\comm{\hat\psi(\vb r)}{\hat\psi^\dagger(\vb r')}=\delta(\vb r-\vb r')}$，费米子把方括号换成花括号。两个$\hat\psi$之间、两个$\hat\psi^\dagger$之间，这个括号是 0。自旋不同的两个，右边也是 0。

右边的$\delta(\vb r-\vb r')$乘上任何连续的$f(\vb r')$再积分，得到$f(\vb r)$。

理由是，换基的算法给出${\sum_j\psi_j(\vb r)\psi_j^*(\vb r')}$。它乘上$f(\vb r')$再积分，正是把$f$按这组基展开，再取$\vb r$处的值。

${\hat\rho(\vb r)=\hat\psi^\dagger(\vb r)\hat\psi(\vb r)}$是粒子数的密度。它在一块地方上积分，就是那里有几个。[两体算符](lesson:physics.quantum-mechanics.second-quantization#thm-two-body-operator)用场算符写，也不必记四个下标：

$$
\hat W=\frac12\iint\hat\psi^\dagger(\vb r)\hat\psi^\dagger(\vb r')\,U(\vb r-\vb r')\,\hat\psi(\vb r')\hat\psi(\vb r)\,\dd^3r\,\dd^3r' .
$$

把场算符的展开代进去，积分正好拼成$U_{ijkl}$，就回到那条定理。有自旋时，$\hat\rho$、$\hat W$里再对自旋求和。

第二种，在格点和动量之间来回。

::anchor{id="thm-lattice-momentum"}
**定理（格点和动量互换）**　$N$个格点围成一圈，${N\ge3}$，相邻的隔$a$，位置${R=0,a,\dots,(N-1)a}$，${R+Na}$和$R$是同一格。$\hat c_R$是费米子在格点$R$上的湮灭算符，不同格点的状态互相正交，规定${\hat c_k=\frac1{\sqrt N}\sum_Re^{-ikR}\,\hat c_R}$，$k$取${\frac{2\pi m}{Na}}$，$m$是$N$个相连的整数。那么${\{\hat c_k,\hat c_{k'}^\dagger\}=\delta_{kk'}}$，${\{\hat c_k,\hat c_{k'}\}=0}$，${\{\hat c_k^\dagger,\hat c_{k'}^\dagger\}=0}$，${\hat c_R=\frac1{\sqrt N}\sum_ke^{ikR}\,\hat c_k}$。玻色子把花括号换成方括号。

::anchor{id="thm-hopping-energy"}
**定理（跳动的能量）**　$N$个格点围成一圈，${N\ge3}$，相邻的隔$a$，粒子只能跳到隔壁，${\hat H=-J\sum_R(\hat c_{R+a}^\dagger\hat c_R+\hat c_R^\dagger\hat c_{R+a})}$，$J$是实数。$\hat c_k$和$k$的取值照格点和动量互换的定理。那么${\hat H=\sum_k\varepsilon_k\,\hat c_k^\dagger\hat c_k}$，${\varepsilon_k=-2J\cos ka}$。对玻色子也成立。

:::proof
**证明**：第$k$个状态在格点$R$上的分量是$\frac1{\sqrt N}e^{ikR}$。取两个不同的$k$，相差$\frac{2\pi q}{Na}$。整数$q$不是$N$的倍数，内积是

$$
\frac1N\sum_{s=0}^{N-1}e^{2\pi iqs/N}=\frac1N\cdot\frac{e^{2\pi iq}-1}{e^{2\pi iq/N}-1}=0 .
$$

所以$N$个$k$给出$N$个两两正交、长度是 1 的状态，是一组正交规范基。格点和动量互换的那条，就是[换基的定理](lesson:physics.quantum-mechanics.second-quantization#thm-operator-basis-change)，来回各用一次。

再把$\hat c_R$的式子代进$\hat H$。对$R$求和，又用上面的内积，只剩同一个$k$的项：

$$
\sum_R\hat c_{R+a}^\dagger\hat c_R=\sum_ke^{-ika}\,\hat c_k^\dagger\hat c_k .
$$

另一项是它的共轭转置，相位是$e^{+ika}$。两者相加，乘上$-J$，就是$-2J\cos ka$。
:::

读法：在格点上数，粒子跳来跳去，个数不停地变。按动量来数，个数都不动，能量一笔笔相加。

$J$的单位是能量，说的是跳一次「值多少」。${J>0}$时，相邻两格同号的能量低。固体的书上常把它记作$t$，这里$t$留给时间。

边界情况：两头不接起来时，$k$不能这样取，要另外去解，例 2 就有。三维的晶体把$kR$换成$\vb k\cdot\vb R$，每个方向各接成一圈，式子照旧。自旋不同的各写一份。

### 波函数也成了算符

取:term[海森伯绘景]{id="physics.quantum-mechanics.heisenberg-picture"}（Heisenberg picture），状态不动，:term[算符]{id="physics.quantum-mechanics.operator"}在变。照:term[海森伯运动方程]{id="physics.quantum-mechanics.heisenberg-equation"}（Heisenberg equation of motion），${i\hbar\dv{}t\hat a_j}$等于${\comm{\hat a_j}{\hat H}}$，各处都取同一时刻。

::anchor{id="thm-field-equation"}
**定理（场算符的方程）**　设粒子是:term[玻色子]{id="physics.quantum-mechanics.boson"}或者:term[费米子]{id="physics.quantum-mechanics.fermion"}，彼此没有作用，${\hat H=\sum_{j,k}h_{jk}\hat a_j^\dagger\hat a_k}$，$h_{jk}$不随时间变。那么在海森伯绘景里，${i\hbar\dv{}t\hat a_j=\sum_kh_{jk}\,\hat a_k}$。用场算符来写，$\hat h$是单个粒子的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator），就是${i\hbar\pdv{}t\hat\psi(\vb r,t)=\hat h\,\hat\psi(\vb r,t)}$。

:::proof
**证明**：直接乘开，核对得到两个恒等式：

$$
\comm{\hat A}{\hat B\hat C}=\comm{\hat A}{\hat B}\hat C+\hat B\comm{\hat A}{\hat C}=\{\hat A,\hat B\}\hat C-\hat B\{\hat A,\hat C\} .
$$

玻色子用前一个，费米子用后一个，两类都得到

$$
\comm{\hat a_j}{\hat a_l^\dagger\hat a_k}=\delta_{jl}\,\hat a_k .
$$

乘上$h_{lk}$，对$l$、$k$求和，就是第一式。再乘$\psi_j(\vb r)$，对$j$求和，得第二式。
:::

读法：$\hat\psi$照:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）变，一个字母也不差，只是$\psi$戴上了帽子。

::anchor{id="def-second-quantization"}
把许多:term[全同粒子]{id="physics.quantum-mechanics.identical-particles"}的状态写成:term[占据数]{id="physics.quantum-mechanics.occupation-number"}，把物理量写成产生、湮灭算符或者:term[场算符]{id="physics.quantum-mechanics.field-operator"}的组合，这一套写法叫作:term[二次量子化]{id="physics.quantum-mechanics.second-quantization"}（second quantization）。

读法：把位置、动量换成算符，叫第一次。现在连:term[波函数]{id="physics.quantum-mechanics.wave-function"}看上去也换成了算符，就叫了第二次。

为什么说名字容易误会：没有什么东西被量子化了两遍。上面每一条都是从对称化的旧写法推出来的。

边界情况：两种写法完全等价，说的是粒子数固定的时候。

### 粒子数可以变了

前面写过的能量，每一项里取走几个，就放回几个。

::anchor{id="thm-number-conservation"}
**定理（什么时候个数守恒）**　设$\hat X$是有限个产生、湮灭:term[算符]{id="physics.quantum-mechanics.operator"}的乘积，次序不限，其中:term[产生算符]{id="physics.quantum-mechanics.creation-operator"}有$p$个，:term[湮灭算符]{id="physics.quantum-mechanics.annihilation-operator"}有$q$个，$\hat N$是总个数的算符。那么${\comm{\hat N}{\hat X}=(p-q)\hat X}$。${p=q}$时，$\hat X$和$\hat N$对易。

:::proof
**证明**：由[场算符的方程](lesson:physics.quantum-mechanics.second-quantization#thm-field-equation)里的恒等式，不论:term[玻色子]{id="physics.quantum-mechanics.boson"}、:term[费米子]{id="physics.quantum-mechanics.fermion"}，都有

$$
\comm{\hat N}{\hat a_j^\dagger}=\hat a_j^\dagger,\qquad\comm{\hat N}{\hat a_j}=-\hat a_j .
$$

乘积里的每个因子轮流和$\hat N$取:term[对易子]{id="physics.quantum-mechanics.commutator"}，产生算符各给 1，湮灭算符各给$-1$，加起来是${p-q}$。
:::

读法：放的比取的多几个，总个数就升几个。

新写法也容得下放得多、取得少的能量。原子里的电子从高处落到低处，同时放出一个:term[光子]{id="physics.quantum-mechanics.photon"}，写出来是

$$
\hat c_{\text{下}}^\dagger\,\hat c_{\text{上}}\,\hat a^\dagger .
$$

编了号的:term[波函数]{id="physics.quantum-mechanics.wave-function"}写不出这样的事，它有几个变量是开头就定死的。

## 几何图像

![四幅并排的小图，每幅中间是一条竖直的粗线，代表半透镜。蓝色实线的光子从左下来，绿色虚线的光子从右下来。第一幅，蓝线穿过，绿线弹回，两条都从右上的出口 1 出去，下面写着正二分之一。第二幅，蓝线弹回，绿线穿过，两条都从左上的出口 2 出去，下面写着负二分之一。第三幅，两条都穿过，一条往右上，一条往左上，下面写着负二分之一。第四幅，两条都弹回，也是一条往右上，一条往左上，下面写着正二分之一。第三、第四幅下面有一个横括号，写着结果一样，一边一个。再下面写着：玻色子相加得 0，费米子换次序变号，加成一份](beam-splitter.svg)

两个粒子撞上半透镜，一共四种走法。图下的数是各种走法的振幅（amplitude），由例 1 给出。后两种走法不同，结果一样，振幅要先相加再平方。

![左右两幅能级图，竖直方向是能量，以 J 为单位，从负二画到正一多一点，两幅按同一个比例。左幅标着三角形，下面画着三个圆点连成的三角形。能级在负二处有一条，上面有一上一下两个箭头，在正一处有并排两条，空着。右幅标着一条线，下面画着排成一行的三个圆点。能级在负根号 2、零、正根号 2 处各一条，最下面一条上有一上一下两个箭头，另外两条空着](three-protons.svg)

例 2 的两种排法。三个圆点是三个质子，横线是一个电子的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level），箭头是填进去的两个电子。

## 例题

### 例 1　两个粒子撞上半透镜

一块半透镜，粒子照上去，穿过和弹回的机会各一半。左边、右边同时各来一个同种的粒子，除了来的方向，别的都一样。从右上出去的记作出口 1，从左上出去的记作出口 2。

（1）两个都是:term[光子]{id="physics.quantum-mechanics.photon"}，从不同出口出来的概率是多少？（2）换成两个:term[自旋]{id="physics.quantum-mechanics.spin"}相同的电子呢？（3）两个粒子到得有先有后，不完全一样时，又怎样？

**为什么想到这么做**：镜子对每个粒子做的事一样，不管旁边有没有别的。所以只要知道一个粒子的状态怎样变，把它抄到:term[产生算符]{id="physics.quantum-mechanics.creation-operator"}上，两个粒子的就乘出来了。

**推导**：先看一个粒子。从左边来的，穿过就到出口 1，弹回就到出口 2，两份一样大，取${\frac1{\sqrt2}(\ket1+\ket2)}$。

从右边来的，也是两份一样大。可是左边来和右边来是两个正交的状态，过了镜子[内积不变](lesson:physics.quantum-mechanics.time-evolution#thm-inner-product-preserved)，仍要正交。所以它是${\frac1{\sqrt2}(\ket1-\ket2)}$，不计整个的相位。负号出在哪一份，由镀的膜定，总得有一个。

（1）过了镜子，状态真的变了，这不是换一套写法。原来往「左」里放一个，过后就是往「左」变成的那个状态里放一个，「右」也这样。照[换基的定理](lesson:physics.quantum-mechanics.second-quantization#thm-operator-basis-change)，

$$
\hat a_{\text{左}}^\dagger\to\tfrac1{\sqrt2}(\hat a_1^\dagger+\hat a_2^\dagger),\qquad \hat a_{\text{右}}^\dagger\to\tfrac1{\sqrt2}(\hat a_1^\dagger-\hat a_2^\dagger) .
$$

两个相乘，保持次序：

$$
\hat a_{\text{左}}^\dagger\hat a_{\text{右}}^\dagger\ket0\to\tfrac12\bigl(\hat a_1^\dagger\hat a_1^\dagger-\hat a_1^\dagger\hat a_2^\dagger+\hat a_2^\dagger\hat a_1^\dagger-\hat a_2^\dagger\hat a_2^\dagger\bigr)\ket0 .
$$

光子是:term[玻色子]{id="physics.quantum-mechanics.boson"}，中间两项的次序随便换，正好抵消。剩下${\frac12\bigl((\hat a_1^\dagger)^2-(\hat a_2^\dagger)^2\bigr)\ket0}$。

$(\hat a_1^\dagger)^2\ket0$的长度是$\sqrt2$，所以两个都在出口 1、都在出口 2 的概率各是${\frac14\times2=\frac12}$。从不同出口出来的概率是 0。

（2）电子是:term[费米子]{id="physics.quantum-mechanics.fermion"}，把$\hat a$换成$\hat c$。头尾两项是平方，等于 0。中间两项里，把后一项换个次序，变一次号，合成${-2\hat c_1^\dagger\hat c_2^\dagger}$。乘上$\frac12$，长度是 1，必定一边一个。

（3）把到达的先后也算进状态。左边来的:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet）记作$f$，右边来的记作$g$，都已:term[归一化]{id="physics.quantum-mechanics.normalization"}。${V=|\braket fg|^2}$量它们有多像。一边一个的那部分是

$$
\tfrac12\bigl(\hat a_{2f}^\dagger\hat a_{1g}^\dagger-\hat a_{1f}^\dagger\hat a_{2g}^\dagger\bigr)\ket0 .
$$

两项长度都是 1，交叉项里各有一个$\braket fg$和$\braket gf$，乘起来是$V$。玻色子的概率是

$$
\tfrac14(1+1-2V)=\frac{1-V}2 .
$$

费米子的交叉项变号，是$\frac{1+V}2$。

${V=1}$回到前两问。${V=0}$，两个粒子一先一后，毫不相干，两类都是$\frac12$，和各走各的一样。慢慢挪动镜子，$V$从 0 变到 1 再变回去，光子的读数就画出一个坑。

和实验对一对：

| 实验 | 量的是什么 | 完全一样时该是 | 量到 |
| --- | --- | --- | --- |
| 光子，1987 年 | 两边同时响的次数 | 0 | 一个深坑，两个光子错开约$10^{-13}\,\mathrm s$就填平 |
| 氦-4 原子，2015 年 | 同上 | 0 | 降到平时的${0.35\pm0.07}$ |
| 电子，2013 年 | 出口电流的起伏，正比于两个走同一边的机会 | 0 | 降到平时的约${0.55\pm0.05}$ |

后两个坑都没有到底。电子是因为两个还不完全一样，$V$不到 1。氦原子主要是因为一边来的有时不止一个。

经典的波也会干涉，只是坑至多挖到一半深。氦原子的坑挖掉了$0.65$，越过了这条线。

### 例 2　三个质子，两个电子

1911 年起，汤姆孙（J. J. Thomson）在气体放电里看到一种质量是 3、带一份正电的离子。它是三个质子和两个电子，$\mathrm{H_3^+}$，星际空间里到处都是。

三个质子怎样排？排成一条直线，还是围成三角形？用最简单的模型来算。

每个质子旁边只有一个 1s 状态，当作互相正交。电子只能跳到相邻的质子，${J>0}$。电子之间、质子之间的排斥都不计。

（1）围成三角形，最低的总能量是多少？

（2）排成一条线呢？哪种排法好？

（3）再放进一个电子，变成中性的$\mathrm{H_3}$，还是这样吗？假如电子是:term[玻色子]{id="physics.quantum-mechanics.boson"}呢？

**为什么想到这么做**：跳来跳去的能量是一份[单体算符](lesson:physics.quantum-mechanics.second-quantization#thm-one-body-operator)。找一组单粒子状态使它变成对角，再从低往高填就行。

**推导**：（1）三角形就是三格的一圈，用[跳动的能量那条定理](lesson:physics.quantum-mechanics.second-quantization#thm-hopping-energy)。$ka$取$0$和$\pm\frac{2\pi}3$，能量是

$$
-2J,\quad J,\quad J .
$$

两个电子:term[自旋]{id="physics.quantum-mechanics.spin"}一上一下，都放进最低的，总能量是$-4J$。

（2）排成一条线，头尾不能跳。三个质子上的分量依次记作$x$、$y$、$z$。能量是$\varepsilon$的状态要满足

$$
-Jy=\varepsilon x,\qquad -J(x+z)=\varepsilon y,\qquad -Jy=\varepsilon z .
$$

${\varepsilon=0}$时${y=0}$，${z=-x}$。否则${x=z}$，代进中间一式，${\varepsilon^2=2J^2}$。所以:term[能级]{id="physics.quantum-mechanics.energy-level"}是$0$和$\pm\sqrt2J$，两个电子的总能量是${-2\sqrt2J\approx-2.83J}$。

三角形低了$1.17J$。首尾相接，电子多了一条路可跳，最低的一级就更低。可是挤成三角形，质子也互相推得更厉害，这一份没有算。抵不抵得过，得问实验。

量出来，$\mathrm{H_3^+}$是正三角形，边长约$0.9\,\text{Å}$。有人让它高速穿过一层薄箔，电子全剥掉，三个质子互相推开。从飞散的样子，倒推出了原来的形状。

（3）第三个电子，:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}不许它再进最低的一级。三角形里它只好去$+J$，总能量升到$-3J$。直线里它去$0$，仍是$-2.83J$。两种只差$0.17J$，质子的排斥就足够翻过来。

假如电子是玻色子，三个都挤在最低的一级，是$-6J$对$-4.24J$，三角形更占便宜。所以差别的根子，在同一个状态放不下第三个。

## 常见误区

- 「两个:term[光子]{id="physics.quantum-mechanics.photon"}撞在一起互相推拉，才走了同一边。」例 1 从头到尾没有写过光子之间的力，每个光子过镜子的办法，和独自来时一样。相加、抵消的，是「都穿过」和「都弹回」这两种走法的振幅。
- 「${\hat c_1^\dagger\hat c_2^\dagger\ket0}$和${\hat c_2^\dagger\hat c_1^\dagger\ket0}$差一个负号，所以先放哪个是两个不同的状态。」整个:term[右矢]{id="physics.quantum-mechanics.ket"}差一个负号，仍是同一个状态。要紧的是两份:term[叠加]{id="physics.quantum-mechanics.superposition"}时，中间的相对正负号，例 1 靠的就是它。
- 「:term[湮灭算符]{id="physics.quantum-mechanics.annihilation-operator"}把粒子毁掉了。」它只是把状态降到个数少一个的那一层。粒子数守恒的能量里，每取走一个就放回一个，两步合起来，不过是一个粒子换了状态。
