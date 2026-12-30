---
id: physics.quantum-information.entanglement-entropy
title: |
  纠缠有多少
goal: |
  会把两个系统的纯态写成施密特分解，用熵量出有多少纠缠，并说明许多对次品怎样换成少数几对好的。
prerequisites: [physics.quantum-information.quantum-circuits, math.probability.law-of-large-numbers]
minutes: 128
summary: |
  整体是纯态时，一半的熵就是许多对平均每对换得出的份数。
status: reviewed
---

## 这一节要回答的问题

一副牌的次序你全知道，上面半副的次序你当然也知道。

2015 年，哈佛大学的一个组把四个铷原子排在光做的格子里，一格一个，冷到几乎不再乱动，再让它们在格子之间来回跳。单看左边两格，竟比四格合起来还乱。知道了整个，反而更不知道它的一半，怎么可能？

## 讲解

### 四项，其实是两项

先拿两个:term[量子比特]{id="physics.quantum-information.qubit"}（qubit）来看。甲拿一个，写在前面。乙拿一个，写在后面。合起来的状态是

$$
\ket\Psi=\tfrac1{\sqrt{20}}\bigl(3\ket{00}+\ket{01}+\ket{10}+3\ket{11}\bigr) .
$$

四项都在，乱糟糟的。只看甲的那一个呢？

乙那边是 0 时，甲跟着的矢量是${\frac1{\sqrt{20}}(3\ket0+\ket1)}$。乙那边是 1 时，是${\frac1{\sqrt{20}}(\ket0+3\ket1)}$。照部分迹（partial trace）加起来，

$$
\hat\rho_1=\frac1{20}\begin{pmatrix}9&3\\3&1\end{pmatrix}+\frac1{20}\begin{pmatrix}1&3\\3&9\end{pmatrix}=\frac12\begin{pmatrix}1&0.6\\0.6&1\end{pmatrix} .
$$

它的本征态（eigenstate）是$\ket+$和$\ket-$，本征值（eigenvalue）是 0.8 和 0.2。那么就别用$\ket0$、$\ket1$，改用$\ket\pm$去写。拿四个乘积$\ket\pm\ket\pm$和$\ket\Psi$作内积，两个是 0，剩下

$$
\ket\Psi=\sqrt{0.8}\,\ket+\ket++\sqrt{0.2}\,\ket-\ket- .
$$

四项原来是两项。甲是$+$，乙一定是$+$。甲是$-$，乙一定是$-$。两人各把自己的轴转一转，就都看得清楚。

这不是凑巧挑了个好的。两个系统不管多大，都办得到。

::anchor{id="thm-schmidt-decomposition"}
**定理（:term[施密特分解]{id="physics.quantum-information.schmidt-decomposition"}，Schmidt decomposition）**　设系统 1、2 分得清，状态空间都是有限维的，合起来处在归一化的纯态（pure state）$\ket\Psi$里。那么有$r$个正数${\lambda_1,\dots,\lambda_r}$，加起来是 1，又有 1 的两两正交、长度是 1 的$\ket{a_1},\dots,\ket{a_r}$，和 2 的两两正交、长度是 1 的$\ket{b_1},\dots,\ket{b_r}$，使${\ket\Psi=\sum_{i=1}^r\sqrt{\lambda_i}\,\ket{a_i}\ket{b_i}}$。各个$\lambda_i$就是$\hat\rho_1$的不是 0 的本征值，有重复的照重数算，所以由$\ket\Psi$定死。

:::proof
**证明**：办法和刚才一样，也和[密度矩阵那一节](lesson:physics.quantum-mechanics.density-matrix)第 6 题的两能级情形一样。取$\hat\rho_1$的本征态作 1 的正交规范基$\ket{a_i}$，本征值是$\lambda_i$。按这组基收拾，

$$
\ket\Psi=\sum_i\ket{a_i}\ket{\beta_i},\qquad\ket{\beta_i}=(\bra{a_i}\otimes1)\ket\Psi .
$$

$\ket{\beta_i}$是 2 的矢量，还没有归一化，也不知道彼此正交不正交。对 2 求部分迹：

$$
\hat\rho_1=\sum_{i,j}\braket{\beta_j}{\beta_i}\,\ket{a_i}\bra{a_j} .
$$

可是$\ket{a_i}$是$\hat\rho_1$的本征态，所以右边又等于${\sum_i\lambda_i\ket{a_i}\bra{a_i}}$。逐格比较，${i\ne j}$时${\braket{\beta_j}{\beta_i}=0}$，而${\braket{\beta_i}{\beta_i}=\lambda_i}$。

所以各个$\ket{\beta_i}$自动两两正交，长度是$\sqrt{\lambda_i}$。${\lambda_i=0}$的，$\ket{\beta_i}$是零矢量，去掉。别的取${\ket{b_i}=\frac1{\sqrt{\lambda_i}}\ket{\beta_i}}$，就是要的式子。迹是 1，所以各个$\lambda_i$加起来是 1。

反过来，随便拿一个这种样子的写法，对 2 求部分迹，得到${\sum_i\lambda_i\ket{a_i}\bra{a_i}}$。所以写法里的$\lambda_i$总是$\hat\rho_1$的本征值，没有别的可能。
:::

读法：两边各挑一组合适的轴，一根对一根。1 在第几根上，2 就在第几根上。

为什么要它：一般的状态，系数排成一张表，两边的维数一大，格子就多得看不过来。换成这个写法，只剩一串正数。

边界情况有三条：

- 项数不超过两边维数里小的那一个。一个量子比特不管和多大的东西合在一起，都至多两项。
- $\lambda_i$有相同的时，轴有许多种挑法，$\lambda_i$照旧。
- 三个系统合起来，一般就没有这样整齐的写法，见第 6 题。

学过:term[奇异值分解]{id="math.linear-algebra.svd"}（singular value decomposition）的会认出来，这就是把那张系数的表作一次这样的分解。没学过不要紧，后面用不到。

::anchor{id="def-schmidt-rank"}
施密特分解里正数$\lambda_i$的个数$r$，叫作施密特项数（Schmidt rank）。

读法：1 有几根轴用得上。为什么要数它：${r=1}$时正好是直积态（product state），${r\ge2}$时正好是纠缠（entanglement）着。开头那个状态写着四项，项数却是 2。边界情况：它只数个数，各项占多占少，一概不管。

### 两半一样乱

项数太粗了，还得看各占多少。把:term[施密特分解]{id="physics.quantum-information.schmidt-decomposition"}的写法对 2 求部分迹，再对 1 求一次：

$$
\hat\rho_1=\sum_i\lambda_i\ket{a_i}\bra{a_i},\qquad\hat\rho_2=\sum_i\lambda_i\ket{b_i}\bra{b_i} .
$$

同一串$\lambda_i$，在两边都出现。1 是一个原子、2 是满屋子的空气，也是这样。合起来是纯态时，大的那一半一点也不比小的更乱。

那么就拿这一串数的信息熵（information entropy）来量。

::anchor{id="def-entanglement-entropy"}
设两个系统合起来处在纯态，状态空间都是有限维的，施密特分解里的正数是$\lambda_1,\dots,\lambda_r$。${E=-\sum_i\lambda_i\log_2\lambda_i}$叫作这个状态的:term[纠缠熵]{id="physics.quantum-information.entanglement-entropy"}（entanglement entropy）。它就是任何一半的冯·诺伊曼熵（von Neumann entropy）去掉前面的常量、把$\ln$换成$\log_2$。

读法：整体知道得不能再全时，单看一半，还有多少比特不知道。

为什么这样定义，现在只说得出一半：它在直积态上是 0。各项一样大时，项越多它越大。项数一定时，全都一样大它才到顶。凭什么是这个式子，不是纯度或者别的，要等到后面「许多对一起修」。

边界情况：

- 直积态是 0。${\lambda_1=\lambda_2=\frac12}$时是 1，四种:term[贝尔态]{id="physics.quantum-information.bell-state"}（Bell state）都是这样。
- 由[熵最大的定理](lesson:math.probability.entropy#thm-max-entropy)，$r$项时最大是$\log_2r$，只在各项一样大时达到。
- 只有两项、小的占$p$时，$E$就是$h(p)$。这里${h(p)=-p\log_2p-(1-p)\log_2(1-p)}$。开头那个状态是${h(0.2)\approx0.722}$。
- 整体是混合态（mixed state）时，这个定义不管。那时一半的熵大，不说明纠缠多。

有的书和前面的节用$E(\uv a,\uv b)$记两个方向的关联，和这里的$E$不是一回事。

开头的怪事有了答案。牌的次序是「各写各的」，知道整副就是知道每一张。纠缠着的状态，整体有自己的右矢（ket），熵是 0，一半却没有，熵大于 0。知道的全在「1 和 2 怎样对应」里，拆开就看不见了。

薛定谔（Erwin Schrödinger）早就把这件怪事写得明明白白。他 1935 年 10 月登出的文章，开头就说，对整体知道得最全，不一定对各部分也知道得最全。「纠缠」这个词，就是在那篇文章里起的。

哈佛的人量的不是熵，是纯度（purity）。他们把同样的四格做两份，让它们碰面，数每格里原子的个数是单是双，算得出$\tr\hat\rho^2$。整体要是十全十美的纯态，它该是 1，量到的约 0.6。他们拿单独一格试过，约是 0.9，四格连乘，本来也只剩六成多。

原子被牢牢按在各自的格子里时，左边两格的纯度比整体高，和牌一样。放松到能来回跳，就倒了过来，一半比整体更不纯。没有纠缠的状态，掺了多少噪声也做不到这一点，这里不证。要是一点毛病也没有，一半该乱成什么样，第 1 题去算。

### 打电话，造不出纠缠

$E$既然叫「有多少」，就不该随手变多。甲、乙隔得远，纠缠着的东西一人一半。他们还能做什么？

::anchor{id="def-locc"}
甲、乙各在自己屋里，可以对自己手里的东西做任何:term[量子门]{id="physics.quantum-information.quantum-gate"}（quantum gate），添备好的帮手（ancilla），做测量，再打电话把读数告诉对方，对方照着读数接着做。来回多少次都行，只是不寄:term[量子比特]{id="physics.quantum-information.qubit"}。这样的做法叫作各自动手加打电话（local operations and classical communication，LOCC）。

读法：能拿来说话的只有普通的 0 和 1。为什么要圈出这个范围：寄一个量子比特过去，就把纠缠也寄过去了，那样谈不上「换」。边界情况：一句话也不说，只各自动手，也算在内。

先看甲做一步，乙手里的东西怎样变。下面设每次测量的读数都记下来，一个也不丢。这样，每种读数下，整体仍是纯态。

::anchor{id="thm-local-split"}
**定理（甲动手，乙那边只是被分堆）**　设整体处在纯态，状态空间都是有限维的，乙手里的密度算符（density operator）是$\hat\rho_2$。甲在自己屋里做一步，可以添帮手，做门，再作一次理想的测量，读到第$k$种的机会是$q_k$，这时乙手里的是$\hat\rho_2^{(k)}$。那么${\hat\rho_2=\sum_kq_k\hat\rho_2^{(k)}}$，只对${q_k>0}$的$k$求和。

:::proof
**证明**：帮手和门都只在甲这边，不改变$\hat\rho_2$。测量时，第$k$种读数配甲那边的投影$\hat P_k$，它们加起来是 1。读到$k$，整体落到${(\hat P_k\otimes1)\ket\Psi}$上，长度的平方就是$q_k$。所以

$$
q_k\hat\rho_2^{(k)}=\tr_1\bigl[(\hat P_k\otimes1)\ket\Psi\bra\Psi(\hat P_k\otimes1)\bigr]=\tr_1\bigl[(\hat P_k\otimes1)\ket\Psi\bra\Psi\bigr] .
$$

第二步是因为迹里可以把右边的$\hat P_k$挪到前面，而${\hat P_k\hat P_k=\hat P_k}$。对$k$求和，投影加起来是 1，就剩下$\hat\rho_2$。
:::

读法：这就是[不能传信息](lesson:physics.quantum-mechanics.composite-systems#thm-no-signalling)的另一面。甲没打电话以前，乙这边什么也没变。甲报了读数，乙才知道自己落在哪一堆。边界情况：甲只做门、不测量，就只有一堆。

拿开头那个状态，0.8 配 0.2 的，看一个例子。甲有一种修法，做法放在后面讲：四成机会，修成一对:term[贝尔态]{id="physics.quantum-information.bell-state"}。六成机会，全毁了，只剩一项。

- 项数原来是 2，修完是 2 或者 1。
- 最大的$\lambda$原来是 0.8。修完有四成机会是 0.5，六成机会是 1，平均${0.2+0.6=0.8}$。
- $E$原来是 0.722。修完有四成机会是 1，六成机会是 0，平均 0.4。

项数没有变多，最大的$\lambda$平均没有变小，$E$平均没有变大。这三条，不管怎样动手都成立。

::anchor{id="thm-locc-monotone"}
**定理（纠缠不会变多）**　设两个系统合起来是纯态，状态空间都是有限维的，甲、乙各自动手、打电话，每次测量的读数都记下来。那么（1）不管读到什么，施密特项数都不会变多。（2）最大的那个$\lambda$，照各种读数的机会求平均，不会变小。（3）:term[纠缠熵]{id="physics.quantum-information.entanglement-entropy"}$E$照同样的办法求平均，不会变大。

:::proof
**证明**：只看一步。设这一步是甲做的，不然就把两人对调，两边的本征值本来就一样。用${\hat\rho_2=\sum_kq_k\hat\rho_2^{(k)}}$，它们不是 0 的本征值就是各自的$\lambda$。

（1）设${\hat\rho_2\ket\phi=0}$。那么${\sum_kq_k\mel\phi{\hat\rho_2^{(k)}}\phi=0}$，各项都不是负数，所以都是 0。本征值不是负数的算符，这个数是 0，就把$\ket\phi$变成 0。所以$\hat\rho_2$碰不到的方向，哪一堆也碰不到，不是 0 的本征值只会一样多或者更少。

（2）设$\ket\phi$是$\hat\rho_2$的长度是 1 的本征态，属于最大的本征值$\lambda_{\max}$。拿它去问每一堆，得到的都不超过那一堆自己最大的本征值：

$$
\lambda_{\max}=\sum_kq_k\mel\phi{\hat\rho_2^{(k)}}\phi\le\sum_kq_k\lambda_{\max}^{(k)} .
$$

（3）只说思路。取$\hat\rho_2$的本征态作基，它主对角上的数，是各堆的主对角照$q_k$平均出来的。几份比例掺在一起，只会更难猜，所以平均的熵不超过掺好以后的熵。

而每一堆在这组基下主对角上的数，又不比它自己的本征值好猜。两句都由${\ln x\le x-1}$得来，细处要另写一长串，这里不推。后面用到它的，只有「到顶了」那一段。

一步一步接下去，三条都保持着。
:::

读法：打一万次电话，没有纠缠的还是没有。项数是 1，就永远是 1。

边界情况有两条：

- 第（1）条说的是每一次，第（2）、（3）条说的是平均。碰运气时，$E$在某一次里变大是可以的，下面马上就用到。
- 有人把读数忘了，手里就成了混合态。忘掉一张纸条，不会变出纠缠来。

### 一份是多少

[超密编码](lesson:physics.quantum-information.quantum-circuits#thm-superdense-coding)和[隐形传态](lesson:physics.quantum-information.quantum-circuits#thm-teleportation)每做一次，都用掉一对$\ket{\Phi^+}$。它是拿来花的，那就定它作单位。

::anchor{id="def-ebit"}
两人各拿一半的一对:term[贝尔态]{id="physics.quantum-information.bell-state"}，算一份纠缠，叫作一个:term[纠缠比特]{id="physics.quantum-information.ebit"}（ebit）。两边各有$m$根轴用得上、$m$个$\lambda$全都是$\frac1m$的状态，算$\log_2m$份。

读法：四种贝尔态各自在屋里做个$X$、$Z$就互相换得到，所以算哪一种都一样。

为什么$m$项这样算：设${m=2^j}$。甲把自己的轴一根根编上号，写成$j$位的 0、1，乙照样编。各项都一样大，就是

$$
\frac1{\sqrt{2^j}}\sum_x\ket x\ket x ,
$$

$x$取遍$j$位的 0、1。这正好是$j$对$\ket{\Phi^+}$摆在一起。两边只是换了名字，什么也没有花。

边界情况：$m$不是 2 的幂时，$\log_2m$不是整数，不能原封不动换成几对。换出多少，下面再说。

工厂里出来的常常不是这样的好货。设每一对都是

$$
\sqrt{1-p}\,\ket{00}+\sqrt p\,\ket{11},\qquad0<p\le\tfrac12 .
$$

开头那个状态，转好了轴，就是${p=0.2}$的这一种。手里要是有一百对这样的次品，八成对两成，只许各自动手、打电话，换得出几份好的？

### 一对一对地修

最直接的想法是：$\ket{00}$那一项太长，磨掉一截，两项就一样长了。

甲添一个备在$\ket0$的帮手，记$t=\sqrt{\frac p{1-p}}$。他的那个是$\ket1$，就不动帮手。是$\ket0$，就把帮手变成${t\ket0+\sqrt{1-t^2}\,\ket1}$。

这是一个受控的门，做得出来。然后测帮手。

读到 0，留下的是

$$
\sqrt{1-p}\,t\,\ket{00}+\sqrt p\,\ket{11}=\sqrt p\,\bigl(\ket{00}+\ket{11}\bigr) ,
$$

正好配匀了，机会是长度的平方，$2p$。读到 1，只剩$\ket{00}$，全毁了。

::anchor{id="thm-one-pair"}
**定理（一对能修成几成）**　设甲、乙有一对${\sqrt{1-p}\,\ket{00}+\sqrt p\,\ket{11}}$，${0<p\le\frac12}$，只许各自动手、打电话。换到一对:term[贝尔态]{id="physics.quantum-information.bell-state"}的机会，最大是$2p$，上面的办法取得到。

:::proof
**证明**：取得到已经算过了。

设有一种办法，成的机会是$q$。成了的时候，两个$\lambda$都是一半。屋里就算还有别的零碎，合起来的$\lambda$是贝尔态的一半乘上零碎的$\lambda$，最大的也不超过$\frac12$。没有成的时候，它不超过 1。

由[纠缠不会变多](lesson:physics.quantum-information.entanglement-entropy#thm-locc-monotone)的（2），平均不会小于原来的$1-p$。所以${1-p\le\frac q2+(1-q)}$，也就是${q\le2p}$。
:::

读法：小的那一项有多少，就只能拿同样多的大的去配，多出来的白扔。碰巧成了，$E$从$h(p)$涨到 1。没有成，掉到 0。平均是$2p$，确实没有变多。

边界情况：${p=\frac12}$时机会是 1，本来就是好的。$p$过了一半，小的就换成$\ket{00}$那一项，机会是${2(1-p)}$。

开头那种次品，一对只有四成机会。可它的$E$是 0.722。少掉的三成多，是真的换不出来，还是办法笨？

### 许多对一起修

先拿四对次品摆在一起。甲手里四个:term[量子比特]{id="physics.quantum-information.qubit"}，乙手里四个。展开来，一共 16 项，每一项是${\ket x\ket x}$，$x$是四位 0、1：

$$
\ket{0000}\ket{0000},\quad\ket{0001}\ket{0001},\quad\dots,\quad\ket{1111}\ket{1111} .
$$

$\ket{0011}\ket{0011}$的系数，是两个$\sqrt{1-p}$和两个$\sqrt p$相乘。$\ket{0101}\ket{0101}$的也是。系数只看$x$里有几个 1，不看 1 在哪里。照这个分堆，就是下面的图。

![十六个写着四位 0、1 的小格，按 1 的个数排成五列，从左到右依次是 1 格、4 格、6 格、4 格、1 格。第一列是 0000，第二列是 0001、0010、0100、1000，第三列是 0011、0101、0110、1001、1010、1100，第四列是 0111、1011、1101、1110，第五列是 1111。每列下面写着 0 个 1、1 个 1、2 个 1、3 个 1、4 个 1](piles.svg)

每一列里，系数全一样大。这就有了主意：甲测一下「一共有几个 1」，别的什么也不问。

这里要当心。要是一个一个去看是 0 还是 1，就全毁了，只剩一项。他只问总数。比方说，添一个帮手当计数器，每个量子比特是 1 就让它加一格，最后只看计数器。

读到 2，中间那一列的六项全都留着，仍是叠加，系数仍旧全一样：

$$
\tfrac1{\sqrt6}\bigl(\ket{0011}\ket{0011}+\ket{0101}\ket{0101}+\dots+\ket{1100}\ket{1100}\bigr) .
$$

六项，配得匀匀的，算$\log_26$份。次品里挑出了好货，而且一点也没有磨。

乙不用再测。他要是也数，读到的一定也是 2，因为每一项里两边的$x$都一样。

::anchor{id="thm-count-ones"}
**定理（数一数有几个 1）**　设甲、乙有$n$对同样的${\sqrt{1-p}\,\ket{00}+\sqrt p\,\ket{11}}$，${0<p<1}$。甲只测自己这边一共有几个 1。那么读到$k$的机会是${\binom nkp^k(1-p)^{n-k}}$，这时剩下$\binom nk$项，$\lambda$全都相等，算$\log_2\binom nk$份。

:::proof
**证明**：$n$对乘开，就是

$$
\sum_x\sqrt{p^{|x|}(1-p)^{n-|x|}}\;\ket x\ket x ,
$$

$x$取遍$n$位的 0、1，$|x|$是其中 1 的个数。

读到$k$，只留下${|x|=k}$的，一共$\binom nk$项。每一项长度的平方都是${p^k(1-p)^{n-k}}$。加起来就是机会。除掉它，每一项都占$\binom nk$分之一。
:::

读法：长短不齐的一堆，照长短分了类，每一类里自己就是齐的。边界情况：读到 0 或者$n$，只剩一项，什么也没换到。

六项的，非要换成一对一对的:term[贝尔态]{id="physics.quantum-information.bell-state"}，怎么办？随便圈出四项留下，圈法一共${\binom64=15}$种。

甲添一个帮手，它有 15 个两两正交的状态，一个管一种圈法。先数一数，某一项在几种圈里：另外三项从剩下的五项里挑，${\binom53=10}$种。每一项都是 10 种，谁也不吃亏。

甲那边是第$i$项，就把帮手变成圈到$i$的那 10 种的叠加，每一种的系数都是$\frac1{\sqrt{10}}$。这是受控的门，只动甲这一边。做完以后，6 项各分成 10 小项，一共 60 小项，系数全一样大。

现在换一种归法，按圈归拢。15 种圈，每种圈里正好 4 小项，就是圈里的那四项。测帮手，读到哪一种圈，就只剩这四项。它们的系数原来就一样大，现在还是一样大。

读到哪一种都行，机会各是$\frac1{15}$。甲打电话告诉乙，两人各把这四项编成两位的 0、1，稳稳得到两对。

一般地，$m$项里圈出不超过$m$的最大的 2 的幂那么多项，亏不到一份。也没有更好的圈法。三对贝尔态要 8 项，手里只有 6 项，而[项数不会变多](lesson:physics.quantum-information.entanglement-entropy#thm-locc-monotone)。

那么平均每对次品摊到几份？

::anchor{id="thm-concentration"}
**定理（平均每对换得出$E$份）**　设${0<p<1}$，对$n$对${\sqrt{1-p}\,\ket{00}+\sqrt p\,\ket{11}}$数 1 的个数，读到$k$，每对摊到${\frac1n\log_2\binom nk}$份。那么对每个${\varepsilon>0}$，它和$h(p)$相差达到$\varepsilon$的概率，${n\to\infty}$时趋于 0。

:::proof
**证明**：先估$\binom nk$。记${x=\frac kn}$，看$n+1$个数

$$
t_j=\binom njx^j(1-x)^{n-j},\qquad j=0,1,\dots,n .
$$

它们是抛$n$次硬币的概率，加起来是 1。${0<k<n}$时，后一个和前一个的比是

$$
\frac{t_{j+1}}{t_j}=\frac{(n-j)\,k}{(j+1)(n-k)} .
$$

它不小于 1，化简就是${j+1\le k+\frac kn}$，也就是${j+1\le k}$。所以$t_j$一路升到${j=k}$，再往下降，$t_k$最大。

最大的一个不小于平均，也不超过总和：${\frac1{n+1}\le t_k\le1}$。${k=0}$和${k=n}$时${t_k=1}$，也对。而${x^k(1-x)^{n-k}=2^{-nh(x)}}$，两边取对数，

$$
h\Bigl(\frac kn\Bigr)-\frac{\log_2(n+1)}n\le\frac1n\log_2\binom nk\le h\Bigl(\frac kn\Bigr) .
$$

左边减去的那一项，${n\to\infty}$时趋于 0。

再看$k$落在哪里。读到$k$的机会，和抛$n$次硬币、每次是 1 的机会为$p$时一样。用[大数定律](lesson:math.probability.law-of-large-numbers#thm-bernoulli-lln)（law of large numbers），不管取多小的${\delta>0}$，$\frac kn$偏离$p$达到这么多的概率趋于 0。

$h$是连续的。所以可以取$\delta$够小，自变量偏离$p$不到这么多时，函数值的变化就不到$\frac\varepsilon2$。再取$n$够大，使$\frac{\log_2(n+1)}n$也不到$\frac\varepsilon2$。这时只要$\frac kn$偏离得不到$\delta$，每对摊到的份数就合要求。
:::

读法：一对的时候，次品能修成几成是$2p$。很多很多对合起来，每对摊到的是$h(p)$，正是$E$。圈成一对一对的贝尔态，总共再亏不到一份，平摊下来等于没有。

这还到顶了。许多对摆在一起，$\lambda$是一对一对的相乘，[熵就相加](lesson:math.probability.entropy#thm-entropy-additive)，总的$E$是$nh(p)$。换出$m$对贝尔态，$E$就是$m$。平均的$E$不会变大，所以不管怎样修，平均换到的对数不超过$nh(p)$。

这里只算了两项的次品。项数更多的纯态也一样，改成数每一种$\lambda$各出现几次，剩下的各项又一样大，每对摊到的还是$E$份。细处这里不写。

现在补上那一半「为什么」。拿熵来量，不是因为它好看。它是许多对合在一起时，平均每对换得出的份数。

::anchor{id="def-entanglement-concentration"}
像这样，甲、乙只各自动手、打电话，把许多对没有配匀的纯态，换成少一些的贝尔态，叫作:term[纠缠浓缩]{id="physics.quantum-information.entanglement-concentration"}（entanglement concentration）。

读法：总量没有添，只是挤到了一起，和熬糖水一样。为什么要它：传送和编码要的都是好的，运来的却常常是次的。边界情况：原来就掺着噪声、不是纯态的，数 1 的个数不管用，要换别的办法，见第 4 题。

这套办法是本内特（Charles Bennett）、伯恩斯坦（Herbert Bernstein）、波佩斯库（Sandu Popescu）和舒马赫（Benjamin Schumacher）写的，1995 年 11 月贴出，第二年登出。一百对究竟换到几对，留给第 3 题。手里只有几对时会怎样，留给第 5 题。

反过来也行。$n$很大时，比$nh(p)$多一点点的贝尔态，就能换回$n$对几乎分毫不差的次品。做法是甲先在屋里造好次品，把其中一半压成约$nh(p)$个量子比特，再用:term[隐形传态]{id="physics.quantum-information.quantum-teleportation"}（quantum teleportation）送过去。

怎样压，要另开一章，这里不推。一去一回几乎不亏，这件事有什么后果，第 8 题去想。

### 不能分给第三个人

有多少说清了，还要问归谁。一份纠缠，能不能同时算在两个人的账上？

::anchor{id="thm-monogamy"}
**定理（配满了就没有第三者）**　设 1、2、3 是三个分得清的系统，状态空间都是有限维的，整体可以是混合态。如果 1、2 合起来处在纯态，比如一对:term[贝尔态]{id="physics.quantum-information.bell-state"}，那么整体的密度算符就是${\hat\rho_{12}\otimes\hat\rho_3}$。

:::proof
**证明**：整体要是混合态，$\hat\rho=\sum_ip_i\ket{r_i}\bra{r_i}$，就添上第 4 个系统，配成纯态${\sum_i\sqrt{p_i}\,\ket{r_i}\ket i}$。对 4 求部分迹，正好还原。

现在把 1、2 当作一个系统，3、4 当作另一个，合起来是纯态。1、2 这一半是纯态，由[一半混不混的定理](lesson:physics.quantum-mechanics.density-matrix#thm-entangled-iff-mixed)，两边没有纠缠，合起来是${\ket\Phi_{12}\ket\chi_{34}}$。丢掉 4，就是${\hat\rho_{12}\otimes\hat\rho_3}$。
:::

读法：甲和乙配满了，丙那边不管有什么，和他们俩一点关联也没有。连普通的关联都没有，更不用说纠缠。

为什么要紧：甲、乙要是查明手里的是一对贝尔态，就知道天下没有人偷偷留着一份副本。

边界情况：说的是 1、2 合起来是纯态。1、2 掺着噪声时，就可能还和 3 有牵连。

### 掺了噪声的，怎样查

到这里，量的、修的都是纯态。真的运来一对，路上总要掺进噪声，成了混合态，一半的熵就不管用了。先说清这时「纠缠」是什么意思。

::anchor{id="def-separable"}
两个系统的密度算符，写得成${\sum_kp_k\,\hat\rho_a^{(k)}\otimes\hat\rho_b^{(k)}}$的，叫作可分的（separable）。$p_k$都不是负数，加起来是 1。写不成的，叫作纠缠着的。

读法：打电话约好第$k$种，各在自己屋里造一个，就造得出来的，不算纠缠。为什么这样定义：这种东西不花一份纠缠就有了，不该算有货。

边界情况：整体是纯态时，和原来的定义一样。不是纯态时，两边有关联，不一定就纠缠着。

写不写得成，不能一种一种去试。换个问法：有没有一种动作，对可分的无害，对纠缠着的可能有害？

转置（transpose）就是。把一个密度算符整个转置，每一格换成了它的共轭，得到的还是一个密度算符，也是真有的状态。可分的，两边各是各的。所以只翻乙那一半，每一份里乙的那个仍旧是真有的状态，合起来也是。

纠缠着的，两半是一个整体。只翻一半，就可能翻坏。1996 年，佩雷斯（Asher Peres）想出的查法就是这个。

::anchor{id="thm-partial-transpose"}
**定理（转置一半）**　设两个系统的状态空间都是有限维的，$\hat\rho$是合起来的密度算符，取定两边的正交规范基。把每个$\ket{j}\bra{k}\otimes\ket{l}\bra{m}$换成$\ket{j}\bra{k}\otimes\ket{m}\bra{l}$，按线性推广，得到的算符叫作$\hat\rho$的部分转置（partial transpose）。如果它有一个本征值是负数，$\hat\rho$就是纠缠着的。

:::proof
**证明思路**：可分的$\hat\rho$，部分转置就是把每一项的$\hat\rho_b^{(k)}$换成它的转置，仍是密度算符。整个仍是一堆密度算符照比例掺起来，本征值不会是负数。
:::

拿${\ket{\Phi^+}\bra{\Phi^+}}$试一试。它有四格不是 0，都是$\frac12$。转置以后，$\ket{00}\bra{11}$那一格挪成$\ket{01}\bra{10}$，另一格也对着挪。在$\ket{01}$、$\ket{10}$这两行两列里，成了

$$
\frac12\begin{pmatrix}0&1\\1&0\end{pmatrix} ,
$$

本征值是$\pm\frac12$。出了负数，当然是纠缠着的。

读法：把乙那边的东西照镜子翻一翻。没有纠缠时，翻过以后仍像是真有的状态。有纠缠时，可能露馅。

边界情况：没有出负数，一般不能说没有纠缠。两边是二维配二维，或者二维配三维时例外，这时「没有负数」就等于「可分」。这是同一年霍罗德茨基家的三个人证的，这里只叙述。

## 几何图像

![横轴是两边都是 1 的那一项占的比例 p，从 0 到 1，纵轴是每对次品平均换到几对，从 0 到 1。一条蓝色实线拱起，从左下角升到正中间的 1，再降到右下角，标着许多对一起修，h(p)。一条虚线是三角形，从左下角直着升到正中间的 1，再直着降到右下角，标着一对一对地修。p 等于 0.2 处有一条竖的细线，和虚线交在 0.4，和实线交在 0.72](yield.svg)

横着是$\ket{11}$那一项占的比例$p$，竖着是平均每对次品换到几对:term[贝尔态]{id="physics.quantum-information.bell-state"}。虚线是一对一对地修，$p$过了一半，就轮到$\ket{00}$是小的那一项，所以对称地降下来。实线是许许多多对一起修。

两头和正中间，两条线碰在一起：什么也没有的，和本来就好的，怎样修都一样。中间夹着的，是一对一对修时白扔掉的。提出这套办法的那篇文章里，第一幅图上也有这条尖的。

## 例题

### 例 1　三张表，先猜一猜

两个:term[量子比特]{id="physics.quantum-information.qubit"}合起来是纯态。把$\ket{jk}$的系数$c_{jk}$排成一张表，第几行是甲，第几列是乙。三种状态的表是

$$
\begin{pmatrix}2&1\\1&1\end{pmatrix},\qquad\begin{pmatrix}1&1\\1&-1\end{pmatrix},\qquad\begin{pmatrix}3&0\\0&1\end{pmatrix},
$$

各除以自己的长度。先猜哪一个纠缠得最多、哪一个最少，再算各自的$E$。

**为什么想到这么做**：$E$只要$\hat\rho_1$的两个本征值。两个数的和是 1，再知道积，就都有了。积是$\hat\rho_1$的行列式，说不定由表直接看得出。

**推导**：把表记作$C$，已经除过长度。照部分迹，$\hat\rho_1$就是$C$乘上它自己的共轭转置。行列式相乘，所以

$$
\lambda_1\lambda_2=|c_{00}c_{11}-c_{01}c_{10}|^2 .
$$

括号里正是[直积态的判据](lesson:physics.quantum-mechanics.composite-systems#thm-product-criterion)里的那个差。记它的大小是$D$，两个本征值就是${\frac12\bigl(1\pm\sqrt{1-4D^2}\bigr)}$。

第一张，长度的平方是 7，${D=\frac17}$。本征值约是 0.979、0.021，${E\approx0.146}$。

第二张，长度的平方是 4，${D=\frac12}$。两个本征值都是$\frac12$，${E=1}$。

第三张，长度的平方是 10，${D=\frac3{10}}$。本征值是 0.9、0.1，${E\approx0.469}$。

四格都填满的，一张最多，一张最少。看上去空空的那张排在中间。格子里有几个数，说明不了什么。

要看的是两行差得多远：两行成倍数，就是各写各的，$D$是 0。两行一样长又互相垂直，$D$到顶。

第一张的两行，(2, 1)和(1, 1)，差不多朝着一个方向。所以它几乎就是一个乘积。

### 例 2　掺多少噪声，纠缠就没了

机器本该造出单态（singlet state）$\ket{\Psi^-}$。可是只有$w$的机会造得对，其余时候两个:term[量子比特]{id="physics.quantum-information.qubit"}都彻底乱掉：

$$
\hat\rho=w\,\ket{\Psi^-}\bra{\Psi^-}+(1-w)\,\tfrac14 .
$$

右边最后的$\frac14$是它乘上单位矩阵。

（1）$w$要多大，两个才算纠缠着？

（2）拿它们去做[贝尔不等式](lesson:physics.quantum-mechanics.entanglement#thm-chsh)（Bell inequality）的实验，沿各个方向测自旋，要$|\mathcal S|$超过 2，$w$至少要多大？

**为什么想到这么做**：每一半的密度算符总是$\frac12$，熵总是 1 比特，$w$是多少都一样，所以看一半没有用。能用的是转置一半。

**推导**：（1）先把单态那一份写开：

$$
\ket{\Psi^-}\bra{\Psi^-}=\tfrac12\bigl(\ket{01}\bra{01}+\ket{10}\bra{10}-\ket{01}\bra{10}-\ket{10}\bra{01}\bigr) .
$$

转置乙的一半，后两格挪到$\ket{00}\bra{11}$、$\ket{11}\bra{00}$，前两格不动。单位矩阵也不变。

在$\ket{00}$、$\ket{11}$这两行两列里，是

$$
\begin{pmatrix}\frac{1-w}4&-\frac w2\\[3pt]-\frac w2&\frac{1-w}4\end{pmatrix},
$$

本征值是${\frac{1-w}4\pm\frac w2}$，小的一个是$\frac{1-3w}4$。$\ket{01}$、$\ket{10}$上的本征值都是$\frac{1+w}4$，是正的。

所以${w>\frac13}$时出了负数，一定纠缠着。两个量子比特时反过来也对，${w\le\frac13}$就是可分的。

（2）彻底乱掉的那一份，两边的读数毫无关系，关联是 0。所以$\mathcal S$只剩$w$倍的单态的。单态不管取哪四个方向，$|\mathcal S|$都不超过$2\sqrt2$，也取得到。要超过 2，就要${2\sqrt2\,w>2}$，${w>\frac1{\sqrt2}\approx0.707}$。

所以噪声占到三分之二，纠缠才完全没有了。可是噪声一过三成，这一种贝尔实验就查不出来。中间那一大段，是有货的，只是这把尺子量不出。

$w$在三分之一和 0.707 之间的，还修得好吗？修得好，只是办法要换。1996 年的那个办法，第 4 题去试。

## 常见误区

- 「一半的熵越大，纠缠就越多。」

  整体是纯态时才对。例 2 里，不管$w$是多少，每一半的熵都是 1 比特，到了顶。$w$小的那些，一点纠缠也没有。乱有两个来处，一个是和对方纠缠着，一个是掺进来的噪声，单看一半分不开。
- 「次品的$E$是 0.722，所以拿一对来修，有 72% 的机会修好。」

  一对最多只有四成。0.722 是许许多多对合在一起、平均每对摊到的份数。只有一对时，数不出「一共有几个 1」的好处来。
- 「碰上运气好，一对次品变成了一对:term[贝尔态]{id="physics.quantum-information.bell-state"}，可见打电话还是能让纠缠变多。」

  这一次是多了，别的时候全毁了，平均没有多。而且有一样东西，运气再好也多不了，就是施密特项数。从没有纠缠的出发，它是 1，永远是 1。
