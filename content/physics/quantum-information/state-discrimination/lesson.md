---
id: physics.quantum-information.state-discrimination
title: |
  一个量子比特装得下多少
goal: |
  会求分辨两个量子态最多能猜中几成，会用添帮手的办法设计测量，并说明一个量子比特为什么只装得下一个比特。
prerequisites: [physics.quantum-mechanics.density-matrix]
minutes: 130
summary: |
  没有纠缠时，$N$条等可能的消息装进一个量子比特，猜中至多$\frac2N$。
status: reviewed
---

## 这一节要回答的问题

一个电子的自旋（spin）可以朝任何方向。要说清朝哪边，得用两个角。每个角写成小数，后面有无穷多位。

那么把一整本书编成一个小数，让电子正好朝着这个小数说的方向，再把它递给朋友。他最多读得出多少？

## 讲解

### 先写进去，再试着读出来

一本五十万字的书，每个字用 16 个 0 或 1 来记，一共 800 万位。在这一长串前面添上「0.」，就成了一个二进制的小数$b$，在 0 和 1 之间。取电子朝向和$z$轴的夹角${\theta=b\times180^\circ}$，书就写进去了。

朋友拿到电子，不知道它朝哪边。他只能选一个方向去测，得到的是朝上或者朝下。沿$z$轴测，朝上的概率是$\cos^2\frac\theta2$。

换掉书里最后一个字，$\theta$几乎不动，这个概率也几乎不动。读到「朝上」，说明不了最后一个字是什么。

再测一次呢？[测过以后](lesson:physics.quantum-mechanics.measurement#def-collapse)，电子就朝着他刚才选的那根轴了，原来的$\theta$已经不在里面。先抄上许多份再慢慢量，也不行，[不可克隆的定理](lesson:physics.quantum-mechanics.composite-systems#thm-no-cloning)（no-cloning theorem）挡着。

所以照这个办法，一个电子只交出一个「是或否」。可这只是最老实的一种读法。会不会有更聪明的？

### 给两个状态起名

::anchor{id="def-qubit"}
拿来存信息的两能级系统（two-level system），叫作:term[量子比特]{id="physics.quantum-information.qubit"}（qubit）。在它的状态空间里取定一组正交规范基（orthonormal basis），记作$\ket0$、$\ket1$，依次当作前面各节的$\ket\uparrow$、$\ket\downarrow$。它的纯态（pure state）都写得成$c_0\ket0+c_1\ket1$，${|c_0|^2+|c_1|^2=1}$。

读法：$\ket0$、$\ket1$只是两个名字，不管里面是什么东西。常见的有三种：

| 拿什么做 | $\ket0$ | $\ket1$ |
| --- | --- | --- |
| 电子的自旋 | 沿$z$轴朝上 | 沿$z$轴朝下 |
| 光子（photon）的偏振 | 沿$x$偏振 | 沿$y$偏振 |
| 原子、离子里的两条能级 | 取定的一条 | 另一条 |

为什么另起一个名字：普通的一位，不是 0 就是 1，量子比特还可以是两者的叠加（superposition）。

边界情况：原子有许多条能级，只有取定两条、又不跑到别的能级上去时，才算一个量子比特。[密度矩阵](lesson:physics.quantum-mechanics.density-matrix)那一节的题里，两级写成$\ket1$、$\ket2$，那是编号，和这里的$\ket1$不是一回事。

三个词分开用。「比特」（bit）是信息的单位。「量子比特」是一件东西。「位」是写下来的一个 0 或 1。

::anchor{id="def-plus-minus"}
记${\ket\pm=\frac1{\sqrt2}(\ket0\pm\ket1)}$。它们互相正交，也是一组正交规范基。把量子比特当作自旋时，它们是沿$x$轴朝上、朝下的两个状态。

读法：沿$z$轴问，两个答案是$\ket0$、$\ket1$。沿$x$轴问，两个答案是$\ket+$、$\ket-$。处在$\ket+$里，改沿$z$轴问，两个答案各一半机会。

为什么单给它们起名：以后常要拿两根轴来比。边界情况：${\ket-}$里的负号不能丢，丢了就是$\ket+$。整个乘上$-1$却没有关系，$-\ket-$和$\ket-$是同一个状态。

画图仍用[布洛赫球](lesson:physics.quantum-mechanics.density-matrix#def-bloch-vector)（Bloch ball）。最上端是$\ket0$，最下端是$\ket1$，$x$轴的两头是另外那两个。球面上两点的方向夹$\alpha$角时，[两个状态的内积](lesson:physics.quantum-mechanics.spin#thm-spin-direction)满足${|\braket\psi\phi|^2=\cos^2\frac\alpha2}$。所以球上正对面的两点，才是正交的两个状态。

用光子时，有一件事要当心。沿和$x$轴成$\vartheta$角的方向偏振，状态是${\cos\vartheta\ket0+\sin\vartheta\ket1}$。和朝$\uv n$的自旋一比，系数里的$\vartheta$就是球上角度的一半：

| 偏振的角 | $0^\circ$ | $45^\circ$ | $90^\circ$ | $135^\circ$ |
| --- | --- | --- | --- | --- |
| 从球的最上端转过的角 | $0^\circ$ | $90^\circ$ | $180^\circ$ | $270^\circ$ |
| 状态 | $\ket0$ | $\ket+$ | $\ket1$ | $\ket-$，差一个负号 |

偏振转$180^\circ$就回到原样，球上正好转一整圈。这一节里每次写角，都说清是「偏振的角」还是「球上的角」。

### 只看一次，猜是哪一个

先看最简单的一问。有人抛一枚硬币，正面就备一个$\ket0$，反面就备一个$\ket+$，只备一份。你可以测一次，然后猜是哪一个。最多猜中几成？

沿$z$轴测。备的是$\ket0$，必定读到 0。备的是$\ket+$，读到 0 和 1 各一半。

所以读到 1，一定是$\ket+$。读到 0，就猜$\ket0$。猜中的机会是

$$
\tfrac12\times1+\tfrac12\times\tfrac12=75\% .
$$

换成沿$x$轴，照样是$75\%$。那么折中一下，取两根轴正中间的方向呢？

球上它和两边都夹$45^\circ$。不管备的是哪一个，读到朝上的概率都一样大。读数什么也没有说，只好瞎猜，$50\%$。

看上去最公平的方向，偏偏一点用也没有。哪个方向最好，先别猜，把所有的方向一次算完。

::anchor{id="thm-helstrom"}
**定理（赫尔斯特罗姆界，Helstrom bound）**　设系统的状态空间是有限维的，它处在密度算符（density operator）$\hat\rho_0$里还是$\hat\rho_1$里，机会各一半。只有这一份，测一个可观测量（observable），把读数分成两堆，落在哪一堆就猜哪一个。那么猜中的机会最多是${\frac12+\frac12s}$，$s$是${\hat\rho_0-\hat\rho_1}$的大于 0 的本征值之和，有重复的照重数算，而且有一种测量正好做到。两者是纯态$\ket\psi$、$\ket\phi$时，它等于${\frac12\bigl(1+\sqrt{1-|\braket\psi\phi|^2}\bigr)}$。

:::proof
**证明**：第 0 堆的各个读数，本征空间（eigenspace）合起来，投影算符（projection operator）记作$\hat P$。第 1 堆的就是${1-\hat P}$。由[读数的概率](lesson:physics.quantum-mechanics.density-matrix#thm-density-average)，猜中的机会是

$$
\tfrac12\tr(\hat\rho_0\hat P)+\tfrac12\tr\bigl(\hat\rho_1(1-\hat P)\bigr)=\tfrac12+\tfrac12\tr(\hat D\hat P),\qquad \hat D=\hat\rho_0-\hat\rho_1 .
$$

这里用了${\tr\hat\rho_1=1}$。要做的就是让$\tr(\hat D\hat P)$最大。

$\hat D$是厄米算符（Hermitian operator）。它的本征态（eigenstate）取作正交规范基$\ket i$，本征值（eigenvalue）是$\mu_i$。照这组基算迹（trace），

$$
\tr(\hat D\hat P)=\sum_i\mu_i\mel i{\hat P}i .
$$

$\mel i{\hat P}i$是$\ket i$投影以后长度的平方，在 0 和 1 之间。${\mu_i<0}$的项至多是 0，${\mu_i>0}$的项至多是$\mu_i$。加起来不超过$s$。

要取到$s$，就挑出本征值大于 0 的那些$\ket i$，让$\hat P$投影到它们展开的空间上。这时正的都取 1，负的都取 0。

再看两个纯态。这时${\hat D=\ket\psi\bra\psi-\ket\phi\bra\phi}$。和两个状态都正交的矢量，被它变成 0，所以不是 0 的本征值至多两个。

$\hat D$的迹是 0，这两个就是$\pm\mu$，${\mu\ge0}$。它们的平方和是

$$
2\mu^2=\tr\hat D^2=\tr\hat\rho_0^2+\tr\hat\rho_1^2-2\tr(\hat\rho_0\hat\rho_1)=2-2|\braket\psi\phi|^2 .
$$

于是${s=\mu=\sqrt{1-|\braket\psi\phi|^2}}$。
:::

读法：两个状态越不像，越好猜。正交时必中，完全相同时只能瞎猜。

这是赫尔斯特罗姆（Carl Helstrom）1967 年的结果。

系统是:term[量子比特]{id="physics.quantum-information.qubit"}时，画在球里一眼就看得出。设两个密度算符的布洛赫矢量（Bloch vector）是$\vb a$、$\vb b$，差就是${\hat D=\frac12(\vb a-\vb b)\cdot\hat{\boldsymbol\sigma}}$。$\hat{\boldsymbol\sigma}$的三个分量是泡利矩阵（Pauli matrices）。它的本征值是${\pm\frac12|\vb a-\vb b|}$，所以

$$
P_{\text{最多}}=\tfrac12+\tfrac14|\vb a-\vb b| .
$$

最好的方向，就是从$\vb b$指向$\vb a$的方向。球里两点离得越远，越好猜。刚才那个「折中」的方向，和${\vb a-\vb b}$正好垂直，难怪没有用。

这条也有平常的一面。$\hat\rho_0$、$\hat\rho_1$在同一组基下都只剩主对角元时，它们就是两套普通的概率。最好的猜法是看读到的这一格，哪一套给的概率大，就猜哪一套。统计里判断两种说法，也是这样排的队，见[检验：两种错和$p$值](lesson:math.statistics.hypothesis-tests)。

边界情况：定理说的是两种机会各一半。一种比另一种常见得多时，式子要改，见第 5 题。

### 请一个帮手

:term[量子比特]{id="physics.quantum-information.qubit"}只有两维，沿一个方向测，读数至多两种。要从三种状态里猜一个，两种读数怎么够用？

抛一枚硬币，正面就沿$z$轴测，反面就沿$x$轴测，把硬币也记下来。这样读数就有四种。

硬币也可以换成一个量子比特，备在$\ket+$里。

::anchor{id="def-ancilla"}
要测一个系统时，另外添进来、事先备在已知状态里、和系统没有纠缠（entanglement）的系统，叫作帮手（ancilla）。

为什么这样要求：帮手自己不带消息，读数说的才是系统。边界情况：早就和系统纠缠着的不算，下面的定理管不到它。

这里先沿$z$轴测帮手。读到 0，就沿$z$轴测系统。读到 1，就沿$x$轴测系统。

合起来，这是在两个量子比特上分辨四个状态，先写的是系统：

$$
\ket0\ket0,\qquad\ket1\ket0,\qquad\ket+\ket1,\qquad\ket-\ket1 .
$$

前两个和后两个，帮手的状态正交。同一组里，系统的状态正交。所以它们是合起来的四维空间的正交规范基，这是一次普通的测量。

系统处在$\ket\psi$里，合起来就是$\ket\psi\ket+$。读到第一种的概率是

$$
\bigl|\braket0\psi\braket0+\bigr|^2=\tfrac12|\braket0\psi|^2=\mel\psi{\hat E_1}\psi,\qquad\hat E_1=\tfrac12\ket0\bra0 .
$$

右边已经看不见帮手了，它缩成了前面的$\frac12$。另外三种照样算，

$$
\hat E_2=\tfrac12\ket1\bra1,\qquad\hat E_3=\tfrac12\ket+\bra+,\qquad\hat E_4=\tfrac12\ket-\bra- .
$$

前两个加起来是$\frac12$，后两个也是$\frac12$，一共是 1。它们却不是投影算符，$\hat E_1^2$是$\frac14\ket0\bra0$，不等于$\hat E_1$。

别的帮手、别的配合，是不是也都缩成这样几个算符？

::anchor{id="thm-ancilla"}
**定理（只看系统，概率怎样算）**　设系统和帮手分得清，状态空间都是有限维的，帮手总是备在同一个纯态$\ket a$里，和系统没有纠缠。两者可以先一起变一阵，变的时候没有测量，内积不变，再对合起来的系统测一次。那么有一组和$\hat\rho$无关的算符$\hat E_k$，系统原来处在$\hat\rho$里时，读到第$k$种的概率是${P(k)=\tr(\hat\rho\hat E_k)}$。每个$\hat E_k$都厄米，本征值都不是负数，全部加起来是 1。

:::proof
**证明**：先变、再测，可以并成一步。最后要问的若是「是不是$\ket g$」，就取变过以后正好成为$\ket g$的那个$\ket{g'}$。内积不变，所以最后问$\ket g$的概率，等于一开始就问$\ket{g'}$的概率。

正交规范基倒推回去，仍是正交规范基。所以整件事就是一开始作一次普通的测量。第$k$种读数配一个投影算符$\hat Q_k$，它们加起来是 1。

合起来的密度算符是${\hat\rho\otimes\ket a\bra a}$。记

$$
\hat E_k=(1\otimes\bra a)\,\hat Q_k\,(1\otimes\ket a) ,
$$

意思是帮手那一半两边都拿$\ket a$去作内积，剩下系统的算符。写法和[部分迹](lesson:physics.quantum-mechanics.density-matrix#def-partial-trace)（partial trace）里的一样。算迹时，帮手的基取$\ket a$打头，别的基矢都给出 0，于是

$$
P(k)=\tr\bigl((\hat\rho\otimes\ket a\bra a)\,\hat Q_k\bigr)=\tr(\hat\rho\hat E_k) .
$$

对系统的任何$\ket\phi$，$\mel\phi{\hat E_k}\phi$都是$\ket\phi\ket a$投影以后长度的平方，是实数，不是负数。所以$\hat E_k$厄米，本征值不是负数。

最后，各个$\hat Q_k$加起来是 1，所以${\sum_k\hat E_k=\braket aa=1}$。
:::

读法：帮手怎样备、两者怎样配合，花样再多，留到系统上的就是这几个算符。帮手要是以几种状态随机地备，就把各自的$\hat E_k$按比例平均，结论照旧。

接连几次理想的测量也一样。先问$\hat P$，再照读数选$\hat Q$。由[概率和平均的定理](lesson:physics.quantum-mechanics.density-matrix#thm-density-average)，都答「是」的概率是$\tr(\hat\rho\hat P\hat Q\hat P)$。$\hat P\hat Q\hat P$仍厄米，本征值不是负数，各种读数的加起来也是 1。

::anchor{id="def-generalized-measurement"}
设系统的状态空间是有限维的，$\hat E_1,\hat E_2,\dots,\hat E_n$都是上面的厄米算符，本征值都不是负数，加起来是 1。读数有$n$种，系统处在$\hat\rho$里时，读到第$k$种的概率是${P(k)=\tr(\hat\rho\hat E_k)}$，这样的测量叫作:term[广义测量]{id="physics.quantum-information.generalized-measurement"}（generalized measurement），也叫 POVM（positive operator-valued measure）。

读法：一种读数配一个算符，算符说的是这种读数有多容易出现。为什么是这三条：对每个$\hat\rho$，概率都要是实数，不能是负的，加起来要是 1。

边界情况有四条：

- 普通的测量也算在内，这时每个$\hat E_k$都是投影算符。
- 读数的种数可以比维数多，刚才两维的系统就有四种读数。
- ${\hat E_k=0}$也许可，那是一盏永远不亮的灯。
- 这一组算符只管概率，不管测后的状态。同一组$\hat E_k$，换一台仪器来做，留下的状态可以不同。

由三条还看得出，对长度是 1 的$\ket\phi$，每个$\mel\phi{\hat E_k}\phi$都在 0 和 1 之间。

赫尔斯特罗姆界的证明，用到$\hat P$的只有这一点。把猜第 0 个的那几种读数的算符加起来，记作$\hat E_0$。拿它换掉$\hat P$，整个证明原样成立。所以两种状态机会各一半时，请了帮手，也不会猜得更准。

反过来，随手写三个合条件的算符，造得出这样一台仪器吗？造得出。

::anchor{id="thm-naimark"}
**定理（每一组都做得出来）**　设系统的状态空间是有限维的，又设合起来的系统上，每一组正交规范基都有测量分得开它的各个基矢。那么每一个广义测量，都可以请一个备在纯态里的帮手，对合起来的系统作一次普通的测量来做到。这叫奈马克定理（Naimark's theorem）。

:::proof
**证明思路**：拿例 2 的三种偏振做一遍，它们沿$0^\circ$、$60^\circ$、$120^\circ$。每种读数的算符写成$\ket{v_j}\bra{v_j}$。$\ket{v_j}$朝着第$j$种偏振，长度是$\sqrt{\tfrac23}$。把它们的分量竖着写，排成两行三列，再在横线下面补一行：

$$
\begin{array}{ccc}
\sqrt{\tfrac23}&\sqrt{\tfrac16}&-\sqrt{\tfrac16}\\[4pt]
0&\sqrt{\tfrac12}&\sqrt{\tfrac12}\\[4pt]
\hline
\sqrt{\tfrac13}&-\sqrt{\tfrac13}&\sqrt{\tfrac13}
\end{array}
$$

上面两行互相正交，每行长度是 1。「三个算符加起来是 1」说的正是这件事。补的一行和它们都正交，长度也是 1。这时竖着看，三列也两两正交、长度是 1。

补出来的部分由帮手来装。帮手用一个量子比特，合起来是四维，就再添一行一列，角上是 1，别处是 0。

上面两行对应「帮手处在$\ket a$里」，系统来的时候，只有这两行不是 0。所以测这组基，前三种读数的概率正好是$|\braket{v_j}\psi|^2$，第四种从不出现。

一般的情形照样做。先把每个$\hat E_k$按本征态拆成几项$\ket v\bra v$，$\ket v$的长度是本征值的平方根，测完再并回去。帮手的维数取得够大，添几列 0，使列数是两者维数之积，再补行。
:::

这里缺了两步，没有证「总补得出那几行」和「行正交，列就正交」。前一句靠[施密特正交化](lesson:math.linear-algebra.gram-schmidt)（Gram–Schmidt process），后一句是[酉矩阵](lesson:math.linear-algebra.hermitian-unitary#def-unitary)（unitary matrix）的性质。

读法：短的、挤在一起的矢量，是高一些的空间里端端正正的一组轴，投下来的影子。

于是「不管怎样读」有了准确的意思：随便取一组合乎三条的$\hat E_k$。

### 装得下多少

现在可以给那本书定一个上限了。

::anchor{id="thm-dimension-bound"}
**定理（猜中的上限）**　设有$N$条消息，机会均等。要寄第$x$条时，寄的人把一个$d$维的系统备在$\hat\rho_x$里，只寄这一个系统。收的人手里没有和它纠缠着的东西。那么不管$\hat\rho_x$怎样选，收的人怎样测，他猜中是哪一条的机会都不超过$\frac dN$。

:::proof
**证明**：收的人的测量是一个:term[广义测量]{id="physics.quantum-information.generalized-measurement"}。读到哪几种就猜第$x$条，把这几种的算符加起来，记作$\hat E_x$。每种读数总要猜一条，所以${\sum_x\hat E_x=1}$。猜中的机会是

$$
\frac1N\sum_x\tr(\hat\rho_x\hat E_x)\le\frac1N\sum_x\tr\hat E_x=\frac1N\tr1=\frac dN .
$$

头一个式子：各条的机会都是$\frac1N$，寄的是第$x$条时，猜中的概率是$\tr(\hat\rho_x\hat E_x)$。

中间的不等号：用$\hat\rho_x$的本征态作基，${\tr(\hat\rho_x\hat E_x)=\sum_i\lambda_i\mel i{\hat E_x}i}$。每个本征值$\lambda_i$都不超过 1，每个$\mel i{\hat E_x}i$都不是负数。把$\lambda_i$都换成 1，和不会变小。

后面两个等号：各个$\hat E_x$加起来是 1，而$d$维空间上，1 的迹是$d$。
:::

读法：系统有几维，猜中的机会就至多是瞎猜的几倍。瞎猜是$\frac1N$，一个:term[量子比特]{id="physics.quantum-information.qubit"}是两维，至多$\frac2N$。

那本书有 800 万位，可能的书有$2^{8000000}$本。设它们机会均等。朋友拿到电子以前，随口猜一本，猜中的机会是$2^{-8000000}$。拿到电子，用上天下最好的仪器，这个机会也只翻一倍。

一个普通的盒子，装一个 0 或 1，也做得到翻一倍。把书分成两半，盒子说是哪一半，再在这一半里瞎猜。所以光当盒子用，一个量子比特和一个普通的比特一样大。

$n$个量子比特合起来是$2^n$维。要把书稳稳地送到，至少得用 800 万个，和普通的位数一样。

边界情况有两条：

- ${N\le d}$时，$\frac dN$不小于 1，等于没有限制。这时把各条消息配上两两正交的状态，本来就次次读得对。
- 「手里没有和它纠缠着的东西」不能丢。事先分好一对纠缠的粒子，再寄一个量子比特，就能送到两个比特，见[量子门与线路](lesson:physics.quantum-information.quantum-circuits)。那时收的人测的是两个量子比特，维数是 4。

为什么整本书都写进了那个角，却拿不出来？因为写的人知道朝向，读的人不知道。「状态要几个数才说得清」是写的人的事，「能取出几个数」是读的人的事。

### 另一把尺子：信息量

「猜中的机会」是一把尺子。还有一把，问的是读数平均带来多少信息。

::anchor{id="def-information-gained"}
消息没有读以前，它有多难猜，用[信息熵](lesson:math.probability.entropy#def-information-entropy)（information entropy）来量。读到一个数以后，各条消息的机会变了，熵也变了。把读过以后的熵按读数的概率平均，比原来少了多少，叫作读出的信息量（mutual information），单位是比特。

一件事发生时带来的$\log_2\frac1p$也叫信息量，那是单说一件事。

::anchor{id="thm-holevo-bound"}
**定理（信息量的上限）**　设寄的人以概率$p_x$寄第$x$条消息，把一个$d$维的系统备在$\hat\rho_x$里，只寄这一个系统，收的人手里没有和它纠缠着的东西。记${\hat\rho=\sum_xp_x\hat\rho_x}$，$S_2$是各个本征值照$\log_2$算出的熵，也就是冯·诺伊曼熵（von Neumann entropy）去掉玻尔兹曼常量、换成以 2 为底。那么不管怎样测，读出的信息量都不超过${S_2(\hat\rho)-\sum_xp_xS_2(\hat\rho_x)}$，所以也不超过$\log_2d$。前一个上限叫作:term[霍列沃界]{id="physics.quantum-information.holevo-bound"}（Holevo bound）。

这是定理，这里不证。证明要用到熵的一条更深的不等式，单是那一条就要写一整节。「所以」后面的一半看得出来：熵不是负数，$d$维时最大是$\log_2d$。

读法：一个:term[量子比特]{id="physics.quantum-information.qubit"}，平均至多交出一个比特的信息。1964 年，戈登（James Gordon）已经把它当作猜想写了出来。1973 年，霍列沃（Alexander Holevo）给出证明。

边界情况：$\hat\rho_x$都相同时，上限是 0，什么也读不出。只有$\ket0$、$\ket1$两种、各一半时，上限是 1，沿$z$轴一测就取到。换成$\ket0$和$\ket+$各一半，$\hat\rho$的本征值约是 0.854 和 0.146，上限就只有 0.60 左右。

两把尺子量的不是同一件事。上限$\frac dN$管的是「一次猜中整条消息」，消息要机会均等。这里管的是平均带来多少信息，机会不均等也行。

### 只要一条，就能赢

那么:term[量子比特]{id="physics.quantum-information.qubit"}强在哪里？换一种问法。

寄的人手里有两条消息，每条只有一位，四种内容机会均等。他把它们写进一个系统，寄出去。寄走以后，收的人才抛硬币决定要第一条还是第二条，只要这一条。寄的人事先不知道他会要哪一条。

::anchor{id="thm-classical-random-access"}
**定理（用一个普通的比特）**　设两条消息各一位，四种内容机会均等。寄的人只能寄一个 0 或 1，两个人事先没有分过纠缠的粒子。收的人要哪一条，机会各一半，和内容无关，寄的人不知道。那么不管两个人怎样商量，答对的机会都不超过$\frac34$。

:::proof
**证明**：先设两个人的办法是定死的。收的人收到 0，对「第一条」「第二条」各有一个准备好的回答，合起来是一种内容。收到 1，又是一种内容。

所以四种内容里，至多两种能让两问都答对。另外至少两种，至少有一问要答错，答对的机会至多$\frac12$。平均起来，

$$
\tfrac12\times1+\tfrac12\times\tfrac12=\tfrac34 .
$$

办法里要是还掷骰子，就是几种定死的办法按比例平均，也超不过$\frac34$。
:::

做得到：就寄第一条。问第一条必定对，问第二条瞎猜。

现在换成一个量子比特。第一条对着$z$轴，0 朝上，1 朝下。第二条对着$x$轴，0 朝正，1 朝负。两条都要照顾，就让布洛赫矢量指着两者的正中间：

| 内容 | 布洛赫矢量 |
| --- | --- |
| 00 | $\frac1{\sqrt2}(\uv z+\uv x)$ |
| 01 | $\frac1{\sqrt2}(\uv z-\uv x)$ |
| 10 | $\frac1{\sqrt2}(-\uv z+\uv x)$ |
| 11 | $\frac1{\sqrt2}(-\uv z-\uv x)$ |

收的人要第一条，就沿$z$轴测，朝上答 0，朝下答 1。要第二条，就沿$x$轴测，朝正答 0，朝负答 1。拿 00 来算，矢量和两根轴在球上都夹$45^\circ$。所以不管要哪一条，答对的概率都是

$$
\tfrac12\Bigl(1+\tfrac1{\sqrt2}\Bigr)=\cos^222.5^\circ\approx0.854 .
$$

另外三种内容在正方形的另外三个角上，算出来一样。八成五，过了四分之三。

「正中间」刚才还是最没用的方向，现在成了最好的。刚才是测的人站在中间，两种状态看上去一个样。现在是状态站在中间，问哪一边，它都偏向对的答案。

::anchor{id="def-random-access-code"}
把几条一位的消息编进一个系统，条数比这个系统能稳稳装下的比特数多。收的人事后任选一条来读，不管选哪一条、内容是什么，读对的机会都至少是$p$，${p>\frac12}$。这样的编法叫作:term[随机存取码]{id="physics.quantum-information.random-access-code"}（random access code）。

读法：像一本锁着的书，翻开哪一页都行，可是只许翻一页，看到的还可能有错字。

为什么要${p>\frac12}$：等于$\frac12$就是瞎猜，什么也不编也做得到。边界情况：只寄第一条不算，问第二条时，机会只有$\frac12$。

2009 年发表过一个实验，用光子的偏振当量子比特，数出来的和算出来的是：

| | 普通的比特至多 | 量子比特算出来 | 量到 |
| --- | --- | --- | --- |
| 两条选一条 | 0.75 | 0.853553 | $0.851929\pm0.000030$ |
| 三条选一条 | 0.75 | 0.788675 | $0.786476\pm0.000017$ |

量到的比算出来的少了 0.002 左右，远大于标出的误差，说明仪器还不完美。

三条选一条时，用上球的三根轴，八种内容对着一个立方体的八个角，答对的概率是${\frac12\bigl(1+\frac1{\sqrt3}\bigr)}$。那篇文章把三条的普通上限写成$\frac23$，因为它另外规定，不许漏出其中两条或三条加起来是奇是偶。没有这一条规定，普通的比特寄「三位里多的是 0 还是 1」，就能到$\frac34$。

### 八成五是不是到顶了

::anchor{id="thm-quantum-random-access"}
**定理（两条选一条的上限）**　设两条消息各一位，四种内容机会均等。寄的人只寄一个:term[量子比特]{id="physics.quantum-information.qubit"}，收的人手里没有和它纠缠着的东西。他要哪一条，机会各一半，和内容无关，寄的人不知道。那么不管状态怎样选、怎样测，平均答对的机会都不超过${\frac12\bigl(1+\frac1{\sqrt2}\bigr)}$。

:::proof
**证明**：问第一条时，答 0 配的算符是$\hat A$，答 1 的就是${1-\hat A}$。$2\times2$的厄米矩阵都写得成单位矩阵和三个泡利矩阵的组合，所以

$$
\hat A=c+\tfrac12\,\vb a\cdot\hat{\boldsymbol\sigma},\qquad c\text{ 是实数} .
$$

它的本征值是${c\pm\frac12|\vb a|}$，都在 0 和 1 之间，所以${|\vb a|\le1}$。问第二条时同样写，矢量记作$\vb b$，${|\vb b|\le1}$。

设某种内容的布洛赫矢量是$\vb r$，第一条是 0。答对的概率是${\tr(\hat\rho\hat A)=c+\frac12\vb a\cdot\vb r}$。第一条是 1 时，答对的概率是${1-c-\frac12\vb a\cdot\vb r}$。

四种内容里，第一条是 0 和是 1 的各两种。平均起来，$c$正好消掉，剩下$\frac12$。问第二条也一样。

于是只剩下带$\vb r$的项。记内容 00、01、10、11 的布洛赫矢量依次是$\vb r_1$到$\vb r_4$。先看 00，两问各给出$\frac12\vb a\cdot\vb r_1$和$\frac12\vb b\cdot\vb r_1$。四种内容各$\frac14$，两问各$\frac12$，乘进去是$\frac1{16}(\vb a+\vb b)\cdot\vb r_1$。

别的内容照样写，哪一条是 1，哪一条的矢量就变号。平均答对的机会是

$$
\tfrac12+\tfrac1{16}\bigl[(\vb a+\vb b)\cdot\vb r_1+(\vb a-\vb b)\cdot\vb r_2-(\vb a-\vb b)\cdot\vb r_3-(\vb a+\vb b)\cdot\vb r_4\bigr] .
$$

每个$\vb r$的长度至多是 1，所以它不超过

$$
\tfrac12+\tfrac18\bigl(|\vb a+\vb b|+|\vb a-\vb b|\bigr) .
$$

两个长度的平方和是${2|\vb a|^2+2|\vb b|^2\le4}$。对任何实数$u$、$v$，${(u+v)^2\le2(u^2+v^2)}$。所以

$$
|\vb a+\vb b|+|\vb a-\vb b|\le2\sqrt2 .
$$

代回去，正是${\frac12+\frac{\sqrt2}4=\frac12\bigl(1+\frac1{\sqrt2}\bigr)}$。事先商量好一起掷骰子，就是几种办法平均，也超不过它。
:::

读法：$\vb a$、$\vb b$是两种问法对着的两根轴。两根轴垂直，长度又都是 1 时，最后一个不等式取等号。这就是上面正方形的编法。

$2\sqrt2$这个数，[贝尔不等式](lesson:physics.quantum-mechanics.entanglement#thm-singlet-violates)（Bell inequality）那里见过。八成五在[贝尔游戏](lesson:physics.quantum-information.chsh-game)里还会再碰到。

### 要了一条，另一条就没了

那么，拿到:term[量子比特]{id="physics.quantum-information.qubit"}以后，先读第一条，再读第二条，不就两条都有了？

沿$z$轴测过，状态就落到$\ket0$或者$\ket1$上。布洛赫矢量原来斜着，也偏向$x$轴的一头。现在它贴在$z$轴上，朝$x$轴哪一头都不偏了。要了第一条，第二条就没了。

这不是仪器粗。两条合起来是四种内容，机会均等，[猜中的上限](lesson:physics.quantum-information.state-discrimination#thm-dimension-bound)也管着它。两条都要，能到几成，留给第 1 题。

量子比特没有多装东西。它把两条消息都装进去一部分，让读的人自己挑一条。

## 几何图像

![两栏图，每栏一个圆，竖直的轴标作 z，水平的轴标作 x，圆的上端标着右矢 0，下端标着右矢 1。左栏圆周上有四个实心圆点，在两根轴的正中间，连成一个正方形，右上标 00，左上标 01，右下标 10，左下标 11。竖直的蓝色双箭头标着问第一条，水平的蓝色双箭头标着问第二条。右栏圆周上有三个实心圆点，甲在最上端，乙在右下，丙在左下，互相隔 120 度，各有一条细线连到圆心。每个实心圆点的正对面有一个空心圆圈，标着不是甲、不是乙、不是丙](square-and-trine.svg)

两边都是布洛赫球过$x$轴、$z$轴的截面，图上的角都是球上的角。左边是两条选一条的编法。蓝箭头是收的人可以选的两种问法，每个圆点在两根轴上都落在正确的那一边。

右边是例 2 的三种状态。实心圆点是状态，空心圆圈是和它正交的状态，在正对面。三个实心圆点的矢量加起来是 0，三个空心圆圈的也是。

## 例题

### 例 1　一个光子，两种偏振

有人抛硬币，正面放出一个沿$x$偏振的光子，反面放出一个沿$45^\circ$偏振的，$45^\circ$是偏振的角。你有一片理想的:term[偏振片]{id="physics.optics.polarizer"}（polarizer），可以转到任何方向，后面放一个探测器，只看光子过不过得去。

（1）最多猜中几成？

（2）偏振片该转到什么方向？

**为什么想到这么做**：两种状态机会各一半，正是赫尔斯特罗姆界管的情形。方向由球上两点的连线定，再换算成偏振的角。

**推导**：（1）两个状态是$\ket0$和$\ket+$，${|\braket0+|^2=\frac12}$。最多猜中

$$
\tfrac12\Bigl(1+\sqrt{1-\tfrac12}\Bigr)\approx85.4\% .
$$

（2）先定猜法：过去就猜「沿$45^\circ$的」，不过去就猜「沿$x$的」。球上，两个状态的矢量是$\uv x$和$\uv z$，片子就该对着${\uv x-\uv z}$。

再换算角。这个方向从最上端转过$135^\circ$，是球上的角。偏振的角减半，是$67.5^\circ$。片子转到和它垂直的$157.5^\circ$也行，两种猜法对调就是。

拿沿$67.5^\circ$的片子核一遍。

- 沿$45^\circ$的，和片子夹$22.5^\circ$，过去的概率是${\cos^222.5^\circ\approx0.854}$。
- 沿$x$的，和片子夹$67.5^\circ$，不过去的概率是${1-\cos^267.5^\circ\approx0.854}$。

两种都是$85.4\%$，合起来也是，和上限一样。

片子不在两种偏振的中间，也不对准哪一种，偏到了$45^\circ$的外侧。这样哪一种都不是必定猜对，合起来却比对准一种的$75\%$多一成。

### 例 2　三种状态，两个问题

光子的偏振是下面三种之一，机会均等：沿$0^\circ$的叫甲，沿$60^\circ$的叫乙，沿$120^\circ$的叫丙。这些是偏振的角。在球上，它们互相隔$120^\circ$，见上面的图。佩雷斯（Asher Peres）和伍特斯（William Wootters）1991 年研究过这三种状态，第 6 题接着说。

（1）猜它是哪一种，最多猜中几成？

（2）只要说出它「不是哪一种」，最多说对几成？

（3）哪一种测法读出的信息量多？

**为什么想到这么做**：三种读数，两维的系统，得用:term[广义测量]{id="physics.quantum-information.generalized-measurement"}。三个矢量$\uv n_1$、$\uv n_2$、$\uv n_3$加起来是 0，拿它们配算符，正好凑得出 1。

**推导**：（1）由猜中的上限，${N=3}$，${d=2}$，至多$\frac23$。第$k$种状态记作$\ket{t_k}$，$k$从 1 数到 3，$\ket{t_1}$就是甲。取${\hat E_k=\frac23\ket{t_k}\bra{t_k}}$。写成布洛赫矢量，

$$
\sum_k\hat E_k=\tfrac23\sum_k\tfrac12\bigl(1+\uv n_k\cdot\hat{\boldsymbol\sigma}\bigr)=\tfrac23\times\tfrac32=1 .
$$

三条都满足，这是一个广义测量。来的是第$k$种时，读到$k$的概率是${\mel{t_k}{\hat E_k}{t_k}=\frac23}$，上限取到了。

（2）记$\ket{\bar t_k}$是和$\ket{t_k}$正交的状态，在球上的正对面。取${\hat F_k=\frac23\ket{\bar t_k}\bra{\bar t_k}}$，读到$k$，就说「不是第$k$种」。三个空心圆圈的矢量加起来也是 0，所以${\sum_k\hat F_k=1}$。

来的是第$k$种时，读到$k$的概率是${\frac23|\braket{\bar t_k}{t_k}|^2=0}$。所以这句话次次都对。

（3）原来三种机会均等，熵是${\log_23\approx1.585}$比特。照（1）测，读过以后三种的机会变成$\frac23$、$\frac16$、$\frac16$。熵约 1.252 比特，读出约 0.33 比特。

照（2）测，一种排除掉，另两种仍各一半，熵是 1 比特，读出约 0.58 比特。

要猜中，用第一种测法。要信息多，在这两种里用第二种。两种都没有超过:term[霍列沃界]{id="physics.quantum-information.holevo-bound"}的 1 比特。

## 常见误区

- 「一个:term[量子比特]{id="physics.quantum-information.qubit"}要两个实数才说得清，所以存得下无穷多的信息。眼下读不出，是测法还不够聪明。」

  聪明的测法有用，例 1 里转一转偏振片，就从$75\%$升到$85.4\%$。可是顶是有的，它只看维数和状态，不看仪器，请多少帮手也越不过去。
- 「两条选一条能到八成五，说明量子比特里装着$2\times0.854$，也就是一点七个比特。」

  八成五是读对一位的机会，不是比特数。两个机会也不能相加，因为只能选一条。照信息量算，读对一位的机会是 0.854，大约只得 0.4 比特。
