---
id: physics.quantum-mechanics.composite-systems
title: |
  两个系统合起来
goal: |
  会用张量积写出两个系统合起来的状态，判断它是不是纠缠态，并求只测其中一个时的概率和测后状态。
prerequisites: [physics.quantum-mechanics.measurement, math.linear-algebra.tensor-product]
minutes: 117
summary: |
  合起来用张量积；写不成$\ket a\ket b$就是纠缠，单靠它传不出信息。
status: reviewed
---

## 这一节要回答的问题

2017 年，卫星「墨子号」把成对的:term[光子]{id="physics.quantum-mechanics.photon"}（photon）分开送，一个到青海德令哈，一个到云南丽江。两地相隔约 1200 千米。德令哈的人测了手里的光子，照测后状态的规则，丽江那个光子的状态也马上变了。

那么，德令哈的人换一种测法，丽江的人看得出来吗？

## 讲解

### 各写各的，合不上

先看两个互不相干的:term[光子]{id="physics.quantum-mechanics.photon"}。它们的偏振沿$\theta_1$、$\theta_2$，各遇到一片沿$x$的理想:term[偏振片]{id="physics.optics.polarizer"}（polarizer）。由[测量那一节](lesson:physics.quantum-mechanics.measurement#def-measurement-rule)，各自过去的概率是$\cos^2\theta_1$和$\cos^2\theta_2$。互不相干的两件事，概率相乘，都过去的概率是${\cos^2\theta_1\cos^2\theta_2}$。

把「第一个处在$\ket{\theta_1}$，第二个处在$\ket{\theta_2}$」写成$\ket{\theta_1}\ket{\theta_2}$，再像括号相乘那样展开：

$$
\begin{aligned}
\ket{\theta_1}\ket{\theta_2}={}&\cos\theta_1\cos\theta_2\ket x\ket x+\cos\theta_1\sin\theta_2\ket x\ket y\\
&+\sin\theta_1\cos\theta_2\ket y\ket x+\sin\theta_1\sin\theta_2\ket y\ket y .
\end{aligned}
$$

$\ket x\ket x$的系数，平方以后正好是都过去的概率。别的三项也这样，各管一种情形。所以这种写法、这种展开，和「概率相乘」是配套的。[测量那一节](lesson:physics.quantum-mechanics.measurement)第 7 题把它当已知用过，来历就在这里。

再看墨子号送的那种光子对。往后问「沿$x$还是沿$y$」，就说成沿$x$测。问「沿${45^\circ}$还是沿${135^\circ}$」，就说成沿${45^\circ}$测。把光子对理想化，路上的丢失和仪器的误差都不计，它有两条性质：

- 两边都沿$x$测，读数总不一样，一个是$x$，另一个是$y$。
- 两边都沿${45^\circ}$测，读数总一样。

假如每个光子各有自己的状态，合起来就是$\ket a\ket b$。试着找出$a$、$b$：

- 两边从不同时读到$x$，所以${|\braket xa|^2|\braket xb|^2=0}$。两个因子里至少有一个是 0，也就是说，有一个光子处在$\ket y$里。
- 两边也从不同时读到$y$。同样，有一个光子处在$\ket x$里。
- 合起来，只能是$\ket x\ket y$或$\ket y\ket x$。
- 再都沿${45^\circ}$测。处在$\ket x$、$\ket y$里的光子，两种读数都各占一半。两边又互不相干，四种配对各占四分之一。于是有一半的次数读数不一样，和第二条性质矛盾。

就算光源每次放出的$\ket a\ket b$不一样，也救不了。从不出现的配对，每一次都不许出现，所以每一对光子都得过上面这一关。

可见各写各的不够用。两个系统合起来，状态空间得更大。

### 合起来的状态空间

::anchor{id="def-composite-system"}
假设：设系统 1、2 分得清，状态空间分别是$V_1$、$V_2$。把两者合在一起看，叫作:term[复合系统]{id="physics.quantum-mechanics.composite-system"}（composite system），它的状态空间是张量积（tensor product）${V_1\otimes V_2}$。其中${\ket a\otimes\ket b}$表示 1 处在$\ket a$、2 处在$\ket b$，简写成$\ket a\ket b$或$\ket{ab}$，先写的是 1。

读法：1 的每个基矢，配上 2 的每个基矢，就是合起来的基。这些配对和它们的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition），都是可以处在的状态。[张量积的定义](lesson:math.linear-algebra.tensor-product#def-tensor-product)说的正是这样一个空间。

为什么这样假设：「1 处在$\ket x$、2 处在$\ket y$」这样的状态，分头准备就做得出来。状态又可以叠加，空间里的[每个非零矢量都算状态](lesson:physics.quantum-mechanics.hilbert-space#def-quantum-state)。所以合起来的空间里，至少有各种配对和它们的叠加。假设说的是，有这些就够了，不必再添别的。

合起来的维数是两边维数之积，不是之和。两个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system）合起来是 4 维，三个是 8 维，$n$个是$2^n$维。每多一个，要写的系数就加倍。

张量积那一节只写了实数、有限维。换成复数，配对、展开、维数都照旧，要留意的是内积，见下面。

有一边是无穷维时，从两边各取一组[正交规范基](lesson:physics.quantum-mechanics.hilbert-space#def-orthonormal-basis)（orthonormal basis），两两配对。它们的无穷和只要按长度收敛，也收进来。这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。

边界情况：

- 先后有别。$\ket{xy}$和$\ket{yx}$是两个不同的状态，前一个里沿$x$偏振的是 1，后一个里是 2。
- 三个以上，照样乘下去。也可以先把其中两个并成一个系统，再和第三个合。
- 系统不必是两个粒子。一个:term[光子]{id="physics.quantum-mechanics.photon"}的偏振当作系统 1，它走哪条路当作系统 2，也照样合。
- 「分得清」不能省。这里的两个光子，按飞到哪里来编号。两个同种粒子挤在一起时编不了号，另有规矩，见[全同粒子](lesson:physics.quantum-mechanics.identical-particles)。

两个粒子都在一条直线上运动时，$V_1$、$V_2$里的矢量是:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）。${V_1\otimes V_2}$里的矢量就是两元的函数$\Psi(x_1,x_2)$。其中$\ket a\ket b$是${\psi_a(x_1)\psi_b(x_2)}$。

:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）以后，$|\Psi|^2$是两个位置合在一起的概率密度。意思是，在$x_1$、$x_2$的平面上取一块区域，把$|\Psi|^2$在上面积分。得到的数，就是两个位置落在这一块里的概率。这一条也是假设，是把[测一个位置](lesson:physics.quantum-mechanics.wavefunction#def-born-rule)的:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}（Born rule），照样用到两个位置上。

[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)第 5 题把两个粒子的波函数当已知用过，说的就是$\Psi$在三维里的样子。

### 合起来的内积

::anchor{id="def-composite-inner-product"}
:term[复合系统]{id="physics.quantum-mechanics.composite-system"}里的内积这样规定：${(\bra a\bra b)(\ket c\ket d)=\braket ac\braket bd}$，:term[左矢]{id="physics.quantum-mechanics.bra"}（bra）也先写 1。别的矢量先写成这种乘积之和，再逐项算，对右边的矢量线性，左边的系数取共轭。只和 1 作内积时，规定${(\bra a\otimes1)\ket c\ket d=\braket ac\ket d}$，按线性推广，结果是 2 的一个矢量。${1\otimes\bra b}$同样，结果是 1 的一个矢量。

读法：两边各算各的，再相乘。只算一边，另一边就原样留着。

为什么这样规定：设 1 处在$\ket c$、2 处在$\ket d$，互不相干，用到的矢量都是:term[归一化]{id="physics.quantum-mechanics.normalization"}的。这时「1 是$\ket a$」和「2 是$\ket b$」都答「是」的概率，应当是${|\braket ac|^2|\braket bd|^2}$。这样规定的内积，取模的平方，正好是它。

两边各取一组正交规范基（orthonormal basis），1 的记作$\ket{e_j}$，2 的记作$\ket{f_k}$。两两配对以后，

$$
(\bra{e_j}\bra{f_k})(\ket{e_l}\ket{f_m})=\braket{e_j}{e_l}\braket{f_k}{f_m} .
$$

${j=l}$而且${k=m}$时它是 1，别的情形都是 0。这些配对又展得开每个矢量，所以$\ket{e_j}\ket{f_k}$是合起来的正交规范基。照它的分量算，内积就是对应的分量相乘再相加，前一个先取共轭。它是[复内积](lesson:math.linear-algebra.hermitian-unitary#def-complex-inner-product)（complex inner product），展开、归一化都照旧。

两边都作内积，可以分两步做：${(\bra a\bra b)\ket\psi=\bra b\bigl((\bra a\otimes1)\ket\psi\bigr)}$。对$\ket c\ket d$，两边都是${\braket ac\braket bd}$，按线性推广，对每个$\ket\psi$也就成立。

拿它去试墨子号的:term[光子]{id="physics.quantum-mechanics.photon"}对。取

$$
\ket\psi=\tfrac1{\sqrt2}\bigl(\ket x\ket y+\ket y\ket x\bigr) .
$$

$\ket x\ket x$和$\ket y\ket y$在它里面的分量都是 0，两边都沿$x$测，读数就总不一样。再取${\ket{45^\circ}=\frac1{\sqrt2}(\ket x+\ket y)}$，${\ket{135^\circ}=\frac1{\sqrt2}(-\ket x+\ket y)}$，得

$$
(\bra{45^\circ}\bra{135^\circ})\ket\psi=\tfrac1{\sqrt2}\bigl(\tfrac12-\tfrac12\bigr)=0 .
$$

次序对调也是 0，所以都沿${45^\circ}$测，读数总一样。各写各的时候合不上的两条性质，一个:term[叠加]{id="physics.quantum-mechanics.superposition"}就都有了。

边界情况：只和一边作内积，剩下的矢量一般没有归一化。例如${(\bra x\otimes1)\ket\psi=\frac1{\sqrt2}\ket y}$，长度的平方是$\frac12$。这个数有用处，后面会看到它是一个概率。

### 只管一个系统的算符

::anchor{id="def-operator-on-factor"}
设$\hat A$是系统 1 的:term[算符]{id="physics.quantum-mechanics.operator"}（operator）。${\hat A\otimes1}$这样作用：${(\hat A\otimes1)\ket a\ket b=(\hat A\ket a)\ket b}$，按线性推广。它只作用在 1 上，简写成$\hat A_1$。只管 2 的算符${1\otimes\hat B}$同样规定，简写成$\hat B_2$。

读法：轮到谁，谁变，另一边原样抄下来。

为什么这样规定：1 的物理量$A$，放到:term[复合系统]{id="physics.quantum-mechanics.composite-system"}里仍旧测得出来，得有一个合起来的算符。1 处在$\hat A$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）里，2 不管处在哪里，读数都应当是那个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）。这样规定的算符正是如此。

设$\hat A$有一组本征态$\ket{a_n}$，组成$V_1$的正交规范基（orthonormal basis）。再取$V_2$的正交规范基$\ket{f_k}$。每个$\ket{a_n}\ket{f_k}$都是$\hat A_1$的本征态，它们组成合起来的正交规范基。由此看得出三件事：

- $\hat A$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），$\hat A_1$也是，本征值和$\hat A$的一样。
- 每个本征值都带着 2 的整整一组基，[本征空间](lesson:physics.quantum-mechanics.measurement#def-eigenspace)（eigenspace）的维数是原来的$\dim V_2$倍。$V_2$至少有两维，所以只测一个系统，本征值一定有重复。
- $\hat A_1$和$\hat B_2$各管各的，先作用哪个都一样，总是[对易](lesson:physics.quantum-mechanics.momentum-operator#def-commutator)（commute）的。

$\hat A_1\hat B_2$的读数，是两边读数的乘积。${\hat A_1+\hat B_2}$的读数，是两边读数的和。后一种以后常用，见[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta)。

边界情况：$\hat A$只能作用在一部分矢量上时，$\ket a$要在它的定义域里。有限维时没有这个限制。

### 写不成一个乘积的状态

::anchor{id="def-entangled-state"}
:term[复合系统]{id="physics.quantum-mechanics.composite-system"}的一个状态，:term[右矢]{id="physics.quantum-mechanics.ket"}（ket）写得成一个乘积$\ket a\ket b$的，叫作:term[直积态]{id="physics.quantum-mechanics.product-state"}（product state）。不管怎样选$\ket a$、$\ket b$都写不成的，叫作纠缠态（entangled state），这时说两个系统:term[纠缠]{id="physics.quantum-mechanics.entanglement"}（entanglement）在一起。

「纠缠」这个名字，是薛定谔 1935 年起的。

读法：直积态里，两边各有各的状态，互不相干。纠缠态里，只有合起来的状态写得出来。

为什么单独起名：直积态里，两边可以分开去想，前几节只管一个系统的办法直接用得上。纠缠态拆不开，得把两个系统放在一起算。怎样认出它们，最简单的情形有一个判据。

::anchor{id="thm-product-criterion"}
定理（直积态的判据）：设系统 1、2 都是:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}，$\ket{e_1}$、$\ket{e_2}$和$\ket{f_1}$、$\ket{f_2}$分别是两边的正交规范基（orthonormal basis）。非零矢量${\ket\psi=\sum_{j,k}c_{jk}\ket{e_j}\ket{f_k}}$是直积态，当且仅当${c_{11}c_{22}=c_{12}c_{21}}$。两边各换用哪一组正交规范基，这个判据都一样成立。

:::proof
**证明思路**：把$c_{jk}$排成两行两列。$\ket\psi$是一个乘积${(\alpha_1\ket{e_1}+\alpha_2\ket{e_2})(\beta_1\ket{f_1}+\beta_2\ket{f_2})}$时，展开得${c_{jk}=\alpha_j\beta_k}$。所以两行都是$(\beta_1,\beta_2)$的倍数。反过来，两行成倍数，就能把公共的一行提出来，写成一个乘积。

两行成倍数，正好就是${c_{11}c_{22}=c_{12}c_{21}}$。完整的证明见第 5 题（1）。是不是乘积，和用哪组基去写没有关系，所以判据也和基无关。
:::

读法：系数排成表，看两行是不是同一行的倍数。这样的表，[秩](lesson:math.linear-algebra.rank-nullity)（rank）是 1。维数更高时，也是看秩是不是 1，道理和[张量积](lesson:math.linear-algebra.tensor-product)第 6 题一样。

拿墨子号的:term[光子]{id="physics.quantum-mechanics.photon"}对来查。${c_{xx}c_{yy}=0}$，而${c_{xy}c_{yx}=\frac12}$，两者不相等，所以它是纠缠态。

边界情况：说纠缠，先要说清分成哪两个系统。设光子 1、2 是墨子号那样的一对，光子 3 是另外准备的，沿$x$偏振。把 1、2 并成一个系统，它和 3 没有纠缠。改成 1 单独算一个、2 和 3 并成一个，两者就纠缠在一起。

纠缠也不会凭空而来。原来是直积态，只对 1、只对 2 各做各的，$\ket a\ket b$就变成$\ket{a'}\ket{b'}$，还是直积态。所以要让这样的两个系统纠缠，光靠各做各的不行。

办法有几种。墨子号的一对光子，是在同一块晶体里一起产生的。也可以让两者互相作用，或者把两者放在一起测，不过这样做了，不一定就纠缠。还可以借别的系统转手，两者自己不必碰面。

判据还能补上一笔账。[测量那一节](lesson:physics.quantum-mechanics.measurement)第 7 题说，没有一台机器能把任意的状态都复制出来。那里假定机器用完就复原，更一般的机器没有证。现在可以把机器自己的状态也写进去。

::anchor{id="thm-no-cloning"}
定理（不可克隆，no-cloning）：一台机器里没有测量，放进几项的:term[叠加]{id="physics.quantum-mechanics.superposition"}，出来的就是各项结果的同一个叠加，机器自己最后的状态也算在各项里。如果它把$\ket x$、$\ket y$各抄成两份，那么放进$\ket{45^\circ}$，出来的一定不是两份$\ket{45^\circ}$，不管机器最后停在什么状态。

:::proof
**证明**：放进$\ket x$，出来的是$\ket x\ket x\ket{M_x}$。放进$\ket y$，出来的是$\ket y\ket y\ket{M_y}$。最后一个因子是机器的状态。放进${\ket{45^\circ}=\frac1{\sqrt2}(\ket x+\ket y)}$，出来的就是

$$
\tfrac1{\sqrt2}\bigl(\ket x\ket x\ket{M_x}+\ket y\ket y\ket{M_y}\bigr) .
$$

让$\bra x\bra y$和前两个光子作内积，两项都得 0。

假如出来的是${\ket{45^\circ}\ket{45^\circ}\ket{M'}}$，同样作内积，得到$\frac12\ket{M'}$。$\ket{M'}$是一个状态，不是零矢量。两者不相等，所以出来的不是它。
:::

读法：抄得了$\ket x$和$\ket y$，就抄不了它们的叠加。机器停在什么状态，也帮不上忙。

### 两边一起测

::anchor{id="thm-joint-probability"}
定理（两边一起测）：设:term[复合系统]{id="physics.quantum-mechanics.composite-system"}处在:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的状态$\ket\psi$里。1 的:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable）$A$、2 的可观测量$B$，它们的:term[算符]{id="physics.quantum-mechanics.operator"}各有一组:term[本征态]{id="physics.quantum-mechanics.eigenstate"}$\ket{a_1},\ket{a_2},\dots$和$\ket{b_1},\ket{b_2},\dots$，分别组成$V_1$、$V_2$的正交规范基（orthonormal basis）。$\ket{a_m}$、$\ket{b_n}$所属的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}是$a_m$、$b_n$，都可以有重复。1 上测$A$，2 上测$B$，仪器各管各的，那么 1 读到$a$、2 读到$b$的概率是${P(a,b)=\sum_{a_m=a,\,b_n=b}\bigl|(\bra{a_m}\bra{b_n})\ket\psi\bigr|^2}$。

:::proof
**证明**：处在$\ket{a_m}\ket{b_n}$里时，两个读数一定是$a_m$和$b_n$。两个读数一起记下来，这里就认作对复合系统作的一次测量，$\ket{a_m}\ket{b_n}$都是它的本征态。这一步是认定，不是推出来的。这些本征态组成合起来的正交规范基。

[概率的假设](lesson:physics.quantum-mechanics.measurement#def-measurement-rule)要求每个本征态配一个实数作本征值。把可能出现的各对读数排成一列，给每一对读数配一个不同的数。$\ket{a_m}\ket{b_n}$的本征值，就取$(a_m,b_n)$这一对配到的数。

读到这个数，和读到这一对读数，是同一件事。由概率的假设，把配到同一个数的各项加起来，就是要证的式子。
:::

读法：想知道「1 是$\ket{a_m}$、2 是$\ket{b_n}$」有多大的机会，就拿这个乘积去和整个状态作内积。同一对读数有几项，就把几项加起来。

证明里「每一对配一个不同的数」，不能省成拿乘积$ab$来配。几对读数的乘积可能相同，那样就分不清读到的是哪一对。见误区第二条。

证明开头的那个认定，是通行的做法，照它算出的比例和实验相符。后面不能传信息的定理，还有 1 被吸收以后 2 处在什么状态，也都靠它。

$\ket\psi$是:term[直积态]{id="physics.quantum-mechanics.product-state"}$\ket c\ket d$时，两个因子都取归一化的，每一项都拆成${|\braket{a_m}c|^2|\braket{b_n}d|^2}$。加起来，每一对读数都满足

$$
P(a,b)=P(a)P(b) .
$$

也就是说，1 上的每种读数和 2 上的每种读数[相互独立](lesson:math.probability.independence#def-independent)（independent）。平均值也跟着拆开，${\expval{\hat A_1\hat B_2}=\expval{\hat A}\expval{\hat B}}$。这可以由内积直接拆，条件是$\ket c$、$\ket d$都归一化，又都在各自算符的定义域里。

开头那对:term[光子]{id="physics.quantum-mechanics.photon"}就不这样。都沿${45^\circ}$测，两边都读到${45^\circ}$的概率是

$$
\bigl|(\bra{45^\circ}\bra{45^\circ})\ket\psi\bigr|^2=\Bigl|\tfrac1{\sqrt2}\bigl(\tfrac12+\tfrac12\bigr)\Bigr|^2=\tfrac12 .
$$

单看一边，读到${45^\circ}$的机会是$\frac12$。相乘只有$\frac14$，和$\frac12$对不上，两边的读数有关联。

边界情况：这条定理只问概率，不问测后状态。所以光子被探测器收走也不要紧，概率照算。先测 1 还是先测 2 要不要紧，留给第 2 题。

### 只测其中一个

1 测过了，2 没有碰。1 的读数有多大的概率，2 又处在什么状态？

::anchor{id="thm-partial-measurement"}
定理（只测其中一个）：设:term[复合系统]{id="physics.quantum-mechanics.composite-system"}处在:term[归一化]{id="physics.quantum-mechanics.normalization"}的状态$\ket\psi$里，1 的:term[可观测量]{id="physics.quantum-mechanics.observable"}$A$，:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$有一组:term[本征态]{id="physics.quantum-mechanics.eigenstate"}$\ket{a_1},\ket{a_2},\dots$组成$V_1$的正交规范基（orthonormal basis），所属的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}$a_1,a_2,\dots$可以有重复。记${\ket{\phi_n}=(\bra{a_n}\otimes1)\ket\psi}$，它是 2 的矢量，没有归一化。那么：（1）${\ket\psi=\sum_n\ket{a_n}\ket{\phi_n}}$，（2）只测$A$，读数是$a$的概率是${P(a)=\sum_{a_n=a}\lVert\phi_n\rVert^2}$。（3）设测量是理想的，系统没有被吸收，读数是$a$，${P(a)>0}$，那么刚测完时，复合系统处在${\frac1{\sqrt{P(a)}}\sum_{a_n=a}\ket{a_n}\ket{\phi_n}}$里。

:::proof
**证明**：取$V_2$的一组正交规范基$\ket{f_k}$。$\ket\psi$在$\ket{a_n}\ket{f_k}$上的分量记作$c_{nk}$。内积可以分两步做，所以${c_{nk}=\braket{f_k}{\phi_n}}$，也就是$\ket{\phi_n}$在$\ket{f_k}$上的分量。先对$k$求和，得到

$$
\ket\psi=\sum_n\sum_kc_{nk}\ket{a_n}\ket{f_k}=\sum_n\ket{a_n}\ket{\phi_n} .
$$

这就是（1）。

只测 1 的$A$，对复合系统来说，测的是$\hat A_1$。$\ket{a_n}\ket{f_k}$是它的本征态，本征值是$a_n$，合起来组成正交规范基。由[概率的假设](lesson:physics.quantum-mechanics.measurement#def-measurement-rule)，

$$
P(a)=\sum_{a_n=a}\sum_k|c_{nk}|^2=\sum_{a_n=a}\lVert\phi_n\rVert^2 .
$$

由[测后状态的假设](lesson:physics.quantum-mechanics.measurement#def-collapse)，留下${a_n=a}$的各项，别的都去掉，再除以$\sqrt{P(a)}$，就是（3）。
:::

读法：把状态按 1 的本征态收拾成几项，1 的每个本征态后面，跟着 2 的一个矢量。那个矢量长度的平方，是这一项的概率。读到哪个数，就留下相符的项。

墨子号的:term[光子]{id="physics.quantum-mechanics.photon"}对已经收拾好了，是${\frac1{\sqrt2}(\ket x\ket y+\ket y\ket x)}$。德令哈沿$x$测，读到$x$的概率是$\frac12$。读到了，丽江的光子就处在$\ket y$里。

边界情况：

- 概率是 0。这时相应的$\ket{\phi_n}$都是零矢量。这个读数从不出现，也就谈不上测后的状态。
- 读数有重复。留下的不止一项，各项之间的比例和:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase）原样留着。这时知道了读数，还不一定说得出 2 单独处在什么状态。
- 原来是:term[直积态]{id="physics.quantum-mechanics.product-state"}$\ket c\ket d$。每个$\ket{\phi_n}$都是$\ket d$的倍数。不管 1 读到什么，2 都还处在$\ket d$里。
- 1 被吸收了。例如用:term[偏振片]{id="physics.optics.polarizer"}挡住的光子。这时（3）管不到，两个系统只剩了一个。

最后一种情形，2 还好好的。设$a_n$没有重复，概率大于 0。看 1 读到$a_n$、2 又读到$b$的概率。由两边一起测的定理，把$\ket{\phi_n}$在$b$的各个本征态上的分量取模的平方，再加起来，就是它。

用它除以${P(a_n)=\lVert\phi_n\rVert^2}$，由[乘法公式](lesson:math.probability.conditional-probability#thm-multiplication-rule)（multiplication rule），得到的是条件概率（conditional probability）：已知 1 读到$a_n$，2 读到$b$的概率。

这和 2 处在归一化的$\ket{\phi_n}$里算出的一样。所以 1 被吸收也不妨碍我们说，2 处在归一化的$\ket{\phi_n}$里。用偏振片做的实验，也都能这样算。

各个$\ket{\phi_n}$一般并不正交，例 2 里就有夹${60^\circ}$的两个。

那么测量以前，单独说 2，它处在什么状态？

::anchor{id="thm-no-own-ket"}
定理：设两个系统处在:term[纠缠]{id="physics.quantum-mechanics.entanglement"}（entanglement）的状态里，$\ket a$是 1 的任意一个归一化的矢量。那么测「1 是不是$\ket a$」，答「是」的概率小于 1。对 2 也一样。

:::proof
**证明**：「1 是不是$\ket a$」的算符是${\ket a\bra a\otimes1}$，「是」的本征值是 1。这个本征值的:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}（eigenspace）由$\ket a\ket\phi$这样的矢量组成，$\ket\phi$是 2 的任意矢量。

假如答「是」的概率等于 1。由[读数确定的定理](lesson:physics.quantum-mechanics.measurement#thm-certain-reading)，整个状态就在这个本征空间里，是一个乘积。这和纠缠矛盾。1、2 对调，道理一样。
:::

读法：一个系统要是单独处在$\ket a$里，问它是不是$\ket a$，一定答「是」。纠缠的系统对哪个$\ket a$都做不到，所以单独一个系统写不出自己的:term[右矢]{id="physics.quantum-mechanics.ket"}。拿什么来代替，见[密度矩阵与混合态](lesson:physics.quantum-mechanics.density-matrix)。

### 丽江那边

现在回答开头的问题。德令哈的人可以不测，可以沿$x$测，也可以沿${45^\circ}$测。丽江的人不知道他做了什么，只看自己的读数。

::anchor{id="thm-no-signalling"}
定理（不能传信息，no-signalling）：设:term[复合系统]{id="physics.quantum-mechanics.composite-system"}处在:term[归一化]{id="physics.quantum-mechanics.normalization"}的状态$\ket\psi$里，在 2 上测:term[可观测量]{id="physics.quantum-mechanics.observable"}$B$，$\hat B$有一组:term[本征态]{id="physics.quantum-mechanics.eigenstate"}$\ket{b_1},\ket{b_2},\dots$组成$V_2$的正交规范基（orthonormal basis）。在 1 上可以不测，也可以测任意一个可观测量$A$，只要$\hat A$有一组本征态$\ket{a_1},\ket{a_2},\dots$组成$V_1$的正交规范基，仪器又只碰 1。如果不按$A$的读数去挑选，那么$B$的每种读数的概率，和 1 上测不测、测哪一个$A$都没有关系。

:::proof
**证明**：先看$\hat B$的一个本征态$\ket{b_k}$，记${\ket{\chi_k}=(1\otimes\bra{b_k})\ket\psi}$，它是 1 的矢量。

1 上不测时，由只测其中一个的定理（1、2 对调），$\ket{b_k}$这一项的概率是${\lVert\chi_k\rVert^2}$。

1 上测$A$时，用两边一起测的定理。$\ket{a_n}$和$\ket{b_k}$配成的那一项是${|\braket{a_n}{\chi_k}|^2}$。1 的读数不去管它，就把各个$n$都加起来。由:term[完备性关系]{id="physics.quantum-mechanics.completeness-relation"}（completeness relation），

$$
\sum_n|\braket{a_n}{\chi_k}|^2=\bra{\chi_k}\Bigl(\sum_n\ket{a_n}\bra{a_n}\Bigr)\ket{\chi_k}=\braket{\chi_k}{\chi_k}=\lVert\chi_k\rVert^2 .
$$

两种情形一样，右边也看不出测的是哪一个$A$。读数$b$有重复时，再把${b_k=b}$的各项加起来，仍旧一样。
:::

读法：德令哈怎样测，丽江各种读数的比例都不变。所以丽江的人看不出来，德令哈的人也就没法靠选测法来报信。

1 那边先对自己的系统做一步保持内积的变化，然后再测，结论也不变。这时$\ket{\chi_k}$变了，它的长度没有变，上面的和也就没有变。

边界情况：「不按读数去挑选」不能丢。德令哈打电话告诉丽江，哪些次读到了$x$。丽江只看这些次，:term[光子]{id="physics.quantum-mechanics.photon"}就个个沿$y$。可是这要先收到电话。

所以有两句话，要分清说的是什么：

- 「丽江那个光子的状态变了」，说的是知道德令哈的读数以后。这时丽江各种读数的概率，要换一套来算。
- 「丽江看不出来」，说的是不知道那边的读数时。这时丽江各种读数的概率，一点没有变。

两句话都对，也不矛盾。两边的读数有关联，要等事后用普通的办法对过记录，才看得见。

前一句里，是不是真有什么影响从德令哈传到了丽江？这一节的式子只给出概率，既没有证明有，也没有证明没有。

自然会想，也许两个光子出发时就约好了怎样回答。开头排除的，只是每个光子各自处在一个:term[右矢]{id="physics.quantum-mechanics.ket"}里，这一种约法。别的约法行不行，单凭这一节还说不出来，见[纠缠与贝尔不等式](lesson:physics.quantum-mechanics.entanglement)。

## 几何图像

![两栏图，每栏有水平的轴标作右矢 x，竖直的轴标作右矢 y，还有一根斜向右上、标着 30° 的轴。左栏有两支箭头，一支竖直向上，长 0.87，一支水平向右，长 0.50，两支的尖端都用虚线垂直落到 30° 的轴上，落在同一点，投影长 0.43，用蓝线画出，下面写着德令哈沿 x 测，0.1875 加 0.1875 等于 0.375。右栏有两支箭头，长都是 0.71，一支沿 60°，一支沿 120°，前一支在 30° 的轴上投影长 0.61，后一支旁边有一条带箭头的虚线，平行着它指回原点，原点画着一个蓝圆点，标着 0，下面写着德令哈沿 45° 测，0.375 加 0 等于 0.375](two-measurements.svg)

图里画的是例 2。箭头是丽江那个:term[光子]{id="physics.quantum-mechanics.photon"}的$\ket{\phi_n}$，没有:term[归一化]{id="physics.quantum-mechanics.normalization"}，长度的平方就是德令哈读到相应读数的概率。[张量积](lesson:math.linear-algebra.tensor-product)那一节的图画过系数排成的表，这里画的是把系数收拾成$\ket{\phi_n}$以后的样子。

丽江放一片沿${30^\circ}$的:term[偏振片]{id="physics.optics.polarizer"}，就是往那根斜轴上投影。蓝线是投影，长度的平方是「德令哈读到这个数，丽江又通过」的概率。图上的长度只写了两位小数，下面的概率是照精确值算的。

左栏两支箭头的投影正好重合。右栏有一支和斜轴垂直，投影是 0。它的投影线和箭头自己重合，图里往旁边挪开一点，画成带箭头的虚线。

德令哈换一种测法，箭头全换了，投影长度的平方加起来却还是 0.375。

右栏沿${120^\circ}$的那支，算出来的矢量朝着相反的方向。差一个负号是同一个状态，图里就画成${120^\circ}$。

## 例题

### 例 1　两块晶体叠成的光源

1999 年，克维亚特（Paul Kwiat）等人把两块很薄的晶体贴在一起，做成一种很亮的:term[光子]{id="physics.quantum-mechanics.photon"}对光源。照进去的是紫外光，偏振和$x$轴成$\varphi$角，${0\le\varphi\le90^\circ}$。紫外光沿$y$的部分，会在第一块晶体里变出一对都沿$x$偏振的光子。沿$x$的部分，会在第二块里变出一对都沿$y$的。

两种情形的:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase）已经调到 0。大多数紫外光子原样穿过去，只看变出了光子对的那些。这一对光子的状态当作已知：

$$
\ket\psi=\sin\varphi\ket{xx}+\cos\varphi\ket{yy} .
$$

（1）$\varphi$取什么值时，它是:term[直积态]{id="physics.quantum-mechanics.product-state"}（product state）？（2）两个光子各遇到一片沿${45^\circ}$的理想:term[偏振片]{id="physics.optics.polarizer"}，都通过的概率是多少？

**为什么想到这么做**：是不是直积态，把四个系数代进判据就知道。都通过，就是两边一起沿${45^\circ}$测，都读到${45^\circ}$。

**推导**：（1）四个系数里，${c_{xx}=\sin\varphi}$，${c_{yy}=\cos\varphi}$，另外两个是 0。判据要求${\sin\varphi\cos\varphi=0}$，所以只有${\varphi=0}$和${\varphi=90^\circ}$是直积态。中间的角度都是:term[纠缠]{id="physics.quantum-mechanics.entanglement"}（entanglement）的。

（2）${\braket{45^\circ}x}$和${\braket{45^\circ}y}$都是$\frac1{\sqrt2}$，所以

$$
(\bra{45^\circ}\bra{45^\circ})\ket\psi=\tfrac12(\sin\varphi+\cos\varphi) .
$$

取平方，用${2\sin\varphi\cos\varphi=\sin2\varphi}$，得

$$
P=\tfrac14(\sin\varphi+\cos\varphi)^2=\tfrac14(1+\sin2\varphi) .
$$

直积态时，概率是$\frac14$。$\varphi$从 0 转到${45^\circ}$，它一路升到$\frac12$。

把紫外光的偏振转一转，纠缠的程度就能调。这种光源好用，原因之一就在这里。

它不是两种光子对混在一起。假如光源有时放出一对都沿$x$的，有时放出一对都沿$y$的。不论放出哪一种，两个都通过的概率都是${\frac12\cdot\frac12=\frac14}$。不管两种各占多少，合起来总是$\frac14$。

多出来的$\frac14\sin2\varphi$，来自两项的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。

### 例 2　德令哈换一种测法

设光源没有调匀，送到德令哈和丽江的一对:term[光子]{id="physics.quantum-mechanics.photon"}处在

$$
\ket\psi=\tfrac12\bigl(\sqrt3\ket{xy}+\ket{yx}\bigr),
$$

先写的是德令哈的。丽江放一片沿${30^\circ}$的理想:term[偏振片]{id="physics.optics.polarizer"}。

德令哈先沿$x$测，或者改成先沿${45^\circ}$测。两种情形下，丽江的光子各处在什么状态？通过的各占多少？

**为什么想到这么做**：由不能传信息的定理，两个答案一定相同。这里把它算出来，看看是怎样凑成一样的。先按德令哈的测法，把状态收拾成$\ket{a_n}\ket{\phi_n}$之和。

**推导**：先看沿$x$测。式子已经收拾好了，${\ket{\phi_x}=\frac{\sqrt3}2\ket y}$，${\ket{\phi_y}=\frac12\ket x}$。所以有四分之三的次数，丽江的光子处在$\ket y$里，其余的次数处在$\ket x$里。

处在$\ket y$里，通过沿${30^\circ}$的偏振片的概率是${\sin^230^\circ=\frac14}$。处在$\ket x$里，是${\cos^230^\circ=\frac34}$。通过的一共占

$$
\frac34\cdot\frac14+\frac14\cdot\frac34=\frac38=0.375 .
$$

再看沿${45^\circ}$测。分别拿${\bra{45^\circ}\otimes1}$、${\bra{135^\circ}\otimes1}$去作用：

$$
\ket{\phi_{45}}=\tfrac1{2\sqrt2}\bigl(\ket x+\sqrt3\ket y\bigr)=\tfrac1{\sqrt2}\ket{60^\circ},
$$

$$
\ket{\phi_{135}}=\tfrac1{2\sqrt2}\bigl(\ket x-\sqrt3\ket y\bigr)=-\tfrac1{\sqrt2}\ket{120^\circ} .
$$

两种读数各占一半。丽江的光子处在$\ket{60^\circ}$或者$\ket{120^\circ}$里，常数的负号不要紧。

$\ket{60^\circ}$和偏振片的方向差${30^\circ}$，通过的概率是$\frac34$。$\ket{120^\circ}$正好和它垂直，一个也过不去。通过的一共占

$$
\frac12\cdot\frac34+\frac12\cdot0=\frac38=0.375 .
$$

丽江的光子落到的状态换了一套，每一种通过的机会也变了。合起来的比例却一点没有变，丽江的人分不出德令哈用的是哪种测法。

## 常见误区

- 「状态写出来有两项，就是:term[纠缠态]{id="physics.quantum-mechanics.entanglement"}（entangled state）。」

  要看能不能并成一个乘积。${\frac1{\sqrt2}(\ket x\ket x+\ket x\ket y)}$有两项，提出公共的$\ket x$，就是$\ket x\ket{45^\circ}$。换一组基，项数也会变，纠缠不纠缠却不变。
- 「1 上测$A$，2 上测$B$，把两个读数乘起来，这和测$\hat A_1\hat B_2$是一回事。」

  读数的乘积相同，测后的状态却可能不同。取${\hat A=\hat B=\ket x\bra x-\ket y\bra y}$。它的意思是，读到$x$记 1，读到$y$记$-1$。:term[光子]{id="physics.quantum-mechanics.photon"}对处在${\frac1{\sqrt2}(\ket{xx}+\ket{yy})}$里。

  理想地测$\hat A_1\hat B_2$，读数一定是 1，状态原样不动。两边分别去测，乘积也是 1，状态却成了$\ket{xx}$或$\ket{yy}$。前一种测法只知道两边一样，后一种还知道了各是什么。
