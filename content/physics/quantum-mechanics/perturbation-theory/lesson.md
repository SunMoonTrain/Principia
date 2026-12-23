---
id: physics.quantum-mechanics.perturbation-theory
title: |
  定态微扰论
goal: |
  会用非简并微扰论求能级的一阶、二阶修正和态的一阶修正。
prerequisites: [physics.quantum-mechanics.measurement, physics.quantum-mechanics.oscillator-ladder]
minutes: 115
summary: |
  能级不简并、微扰弱时，一阶修正是$H'_{nn}$，二阶来自别的能级的推挤。
status: reviewed
---

## 这一节要回答的问题

一束绿光照进碘（iodine）蒸气，蒸气发出荧光（fluorescence）。用光谱仪拆开，它是一长串谱线，几乎等间隔。离原来的绿光越远，线越密一点点。

这些线，是分子从同一个高的状态，落到低处一级一级的振动能级上发出的。所以线的间隔，就是振动能级的间隔。照[谐振子](lesson:physics.quantum-mechanics.oscillator-ladder#thm-oscillator-levels)，它们该完全相等。

真实的势能，在谷底的一边陡、一边缓，比抛物线多出一个三次项。三次项在左右两边大小一样、正负相反，平均下来正好是 0。平均是 0 的东西，怎么也能挪动能级？

## 讲解

### 两个能级互相推开

真正解得出的系统没有几个。常见的情形是：有一个解得出的系统，再添上一点别的东西。先看一个最小的例子，它添上以后仍旧能准确解出来。

[希尔伯特空间与狄拉克符号](lesson:physics.quantum-mechanics.hilbert-space#def-two-level-system)那一节说过两个紧挨着的量子点（quantum dot）。电子守在左边的状态记作$\ket1$，守在右边的记作$\ket2$，当作正交规范基（orthonormal basis）。

两边互不相通时，能量各是$E_1$、$E_2$。用电压可以把其中一边抬高或者压低。两边其实是通的，电子去得了另一边。所以在$\ket1$、$\ket2$之间，能量还有一个不为 0 的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element），记作$W$。

::anchor{id="thm-two-level-exact"}
定理：设一个:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}（two-level system）的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator），在正交规范基$\ket1$、$\ket2$下的矩阵是${\begin{pmatrix}E_1&W\\W^*&E_2\end{pmatrix}}$，$E_1$、$E_2$是实数，${E_1\le E_2}$，$W$是复数。记${\Delta=E_2-E_1}$。那么准确的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）是${E_\pm=\frac{E_1+E_2}2\pm\sqrt{\Bigl(\frac\Delta2\Bigr)^2+|W|^2}}$。

:::proof
**证明**：能级是这个矩阵的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue），满足

$$
(E_1-E)(E_2-E)-|W|^2=0 .
$$

这是$E$的二次方程，两根之和是$E_1+E_2$，两根之积是$E_1E_2-|W|^2$。所以

$$
E=\frac{E_1+E_2}2\pm\frac12\sqrt{(E_1+E_2)^2-4E_1E_2+4|W|^2} .
$$

根号里的前两项合起来是$(E_2-E_1)^2$，也就是$\Delta^2$。把$\frac12$乘进去，就是要证的式子。
:::

读法：两级的正中间没有动。原来隔着$\Delta$，现在隔着$\sqrt{\Delta^2+4|W|^2}$。${W\ne0}$时就更宽，两级从中间往两头退。

::anchor{id="def-level-repulsion"}
在两能级系统里，两个状态的能量是${E_1\le E_2}$，它们之间的矩阵元${W\ne0}$。那么准确的两级满足${E_-<E_1}$，${E_+>E_2}$：低的更低，高的更高。这种现象叫作:term[能级排斥]{id="physics.quantum-mechanics.level-repulsion"}（level repulsion）。这时两级的间隔不会小于$2|W|$。

读法：不管怎样用电压调$E_1$、$E_2$，两级都碰不到一起。眼看就要相交，它们又各自弯开。

为什么这样叫：两条线画在图上，像互相推开。推开的是能级，不是说有两个粒子在相斥。这里从头到尾只有一个电子。

边界情况有两条：

- ${W=0}$时，两级各是$E_1$、$E_2$，谁也不推谁，可以穿过去。
- 不止两级时，夹在中间的那一级，上面有的压它，下面有的托它。它最后往哪边动，要加起来才知道。

再看推开了多少。这要分两头。

两级离得远，${|W|\ll\Delta}$时，用${\sqrt{1+u}\approx1+\frac u2}$：

$$
\sqrt{\Bigl(\frac\Delta2\Bigr)^2+|W|^2}=\frac\Delta2\sqrt{1+\frac{4|W|^2}{\Delta^2}}\approx\frac\Delta2+\frac{|W|^2}\Delta .
$$

低的一级约降$\frac{|W|^2}\Delta$，高的一级升同样多。移动和$W$的平方成正比，又被$\Delta$压小。

两级对齐，${\Delta=0}$时，移动是$\pm|W|$，和$W$的一次方成正比。

拿数来看。[那一节](lesson:physics.quantum-mechanics.hilbert-space#def-two-level-system)的两个量子点，对齐时两级相差$20\,\mu\mathrm{eV}$，所以${|W|=10\,\mu\mathrm{eV}}$，每级移动$10\,\mu\mathrm{eV}$。用电压错开到${\Delta=100\,\mu\mathrm{eV}}$，每级就只移动约$1\,\mu\mathrm{eV}$了。

近似式什么时候够用？${\Delta=3|W|}$时，它给出$0.333|W|$，准确的是$0.303|W|$，多算了约一成。${\Delta=10|W|}$时，只多算约百分之一。

### 解得出的，加上一点

系统有许多级时，准确解多半写不出来。可是上面「离得远」的那一头，提示了一条路：添上去的东西弱，就按它的一次方、二次方逐项去算。

::anchor{id="def-perturbation"}
设${\hat H=\hat H_0+\lambda\hat H'}$，$\hat H_0$、$\hat H'$都是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），都不随时间变，$\lambda$是实数。$\hat H_0$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate）和:term[能级]{id="physics.quantum-mechanics.energy-level"}已经知道。从它们出发，按$\lambda$的一次方、二次方……逐项求出$\hat H$的本征态和能级，这种办法叫作:term[微扰论]{id="physics.quantum-mechanics.perturbation-theory"}（perturbation theory），这里是其中的定态微扰论（time-independent perturbation theory）。$\hat H'$叫作微扰（perturbation）。

读法：$\hat H_0$是解得出的那部分，$\hat H'$是添上的那一点。$H'$的撇只是记号，不是求导。

为什么放一个$\lambda$：它是记账用的。带$\lambda$的项来自一个$\hat H'$，带$\lambda^2$的项来自两个。逐项算完，取${\lambda=1}$，就回到要解的问题。

边界情况：

- 怎样拆成两部分，由我们挑。挑得好，$\hat H'$就弱。给$\hat H_0$加一个常数，再从$\hat H'$里减去，拆法不同，$\hat H$却没有变。
- $\hat H'$随时间变时，例如光照上去，$\hat H$没有不变的能级可求。那要换一套算法，见[含时微扰论](lesson:physics.quantum-mechanics.time-dependent-perturbation)。

记$\hat H_0$的本征态为$\ket1,\ket2,\dots$，它们组成正交规范基，能量是$E_1,E_2,\dots$。:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}记作

$$
H'_{mn}=\mel m{\hat H'}n .
$$

只看其中一级$E_n$。要求它不:term[简并]{id="physics.quantum-mechanics.degeneracy"}（degeneracy）：能量是$E_n$的本征态，除了$\ket n$，就只有它的常数倍。

### 按$\lambda$的次数一项一项比

设$\lambda$从 0 变起，$\ket n$和$E_n$跟着慢慢变。把变了以后的状态和能量，按$\lambda$的次数写开：

$$
\ket n+\lambda\ket{n^{(1)}}+\lambda^2\ket{n^{(2)}}+\cdots,\qquad
E_n+\lambda E_n^{(1)}+\lambda^2E_n^{(2)}+\cdots .
$$

右上角的$(1)$、$(2)$标出是几阶的修正，不是乘方。

状态可以乘一个常数，还没有定死。趁此规定：它和$\ket n$的内积正好是 1。$\lambda$很小时，这个内积离 1 不远，不是 0，所以除一下就办得到。规定以后，$\ket{n^{(1)}}$、$\ket{n^{(2)}}$都和$\ket n$正交。

把两串式子代进${(\hat H_0+\lambda\hat H')\ket\psi=E\ket\psi}$，两边比较$\lambda$的同次项。零次的一项就是${\hat H_0\ket n=E_n\ket n}$。一次方、二次方的是

$$
\hat H_0\ket{n^{(1)}}+\hat H'\ket n=E_n\ket{n^{(1)}}+E_n^{(1)}\ket n ,
$$

$$
\hat H_0\ket{n^{(2)}}+\hat H'\ket{n^{(1)}}=E_n\ket{n^{(2)}}+E_n^{(1)}\ket{n^{(1)}}+E_n^{(2)}\ket n .
$$

要的东西都在这两个方程里。拿不同的基矢和它们作内积，就一样一样取得出来。

::anchor{id="thm-first-order"}
定理（能量的一阶修正）：设$\hat H_0$、$\hat H'$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，$\hat H_0$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}$\ket1,\ket2,\dots$组成正交规范基，都在$\hat H'$的定义域里，能量是$E_1,E_2,\dots$。设$E_n$不:term[简并]{id="physics.quantum-mechanics.degeneracy"}，别的:term[能级]{id="physics.quantum-mechanics.energy-level"}和$E_n$的差，都不小于某个取定的正数。又设$\lambda$趋于 0 时，$\hat H_0+\lambda\hat H'$有一个本征态趋于$\ket n$，它和它的能量都能展开到$\lambda^2$，余下的除以$\lambda^2$以后趋于 0，展开式又能逐项代进本征方程。那么这个能量里，$\lambda$的系数是${E_n^{(1)}=H'_{nn}=\mel n{\hat H'}n}$。

:::proof
**证明**：用$\bra n$和一次方的方程作内积。$\hat H_0$是厄米的，可以挪到左边，

$$
\mel n{\hat H_0}{n^{(1)}}=E_n\braket n{n^{(1)}} .
$$

它和右边的第一项相同，两边消去。剩下${\mel n{\hat H'}n=E_n^{(1)}\braket nn=E_n^{(1)}}$。
:::

读法：拿旧的状态，去求添上的那一点能量的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）。状态的改变，在这一阶还用不上。

看一看证明用了哪些条件。挪$\hat H_0$，靠的是它厄米，$\ket n$是它的本征态。$\hat H'\ket n$要有意义，所以$\ket n$要在$\hat H'$的定义域里。一次方的方程来自逐项代入，最后一步用了$\ket n$的长度是 1。

「组成正交规范基」这一条，证明里没有用到。所以本征态不够组成基时，只要别的条件都满足，一阶修正照样是$H'_{nn}$。

例如氢原子，:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）不组成基，能量还有连续的一段。对其中不简并的一级，展开的条件又满足时，这个式子就能用。简并的级要另外处理，见后面的边界情况。

下面两条不一样。它们都要把$\ket{n^{(1)}}$按$\hat H_0$的本征态展开，离不开「组成正交规范基」。本征态不够时，只对它们求和，一般会漏掉一部分。

::anchor{id="thm-first-order-state"}
定理（状态的一阶修正）：设[能量一阶修正的定理](lesson:physics.quantum-mechanics.perturbation-theory#thm-first-order)的条件都满足：$\hat H_0$的本征态组成正交规范基，$E_n$不简并，别的能级离它有一段距离，状态和能量能展开到$\lambda^2$。规定修正以后的状态和$\ket n$的内积是 1。那么状态里$\lambda$的系数是${\ket{n^{(1)}}=\sum_{m\ne n}\frac{H'_{mn}}{E_n-E_m}\ket m}$。求和取遍除了$\ket n$以外的所有基矢。

:::proof
**证明**：把$\ket{n^{(1)}}$按$\ket m$展开。它和$\ket n$正交，所以只要${m\ne n}$的那些系数，${c_m=\braket m{n^{(1)}}}$。用$\bra m$和一次方的方程作内积，右边最后一项是 0，

$$
E_mc_m+H'_{mn}=E_nc_m,\qquad c_m=\frac{H'_{mn}}{E_n-E_m} .
$$

$E_n$不简并，所以分母不是 0。

还要看这些系数的模的平方加起来是不是有限。$H'_{mn}$是矢量$\hat H'\ket n$的分量，$|H'_{mn}|^2$加起来有限。每个分母的大小，又都不小于某个取定的正数。所以除过以后，加起来仍旧有限。
:::

读法：添上微扰以后，$\ket n$里混进了一点别的状态。$H'_{mn}$越大，混进的越多。能量离$E_n$越远，混进的越少。

::anchor{id="thm-second-order"}
定理（能量的二阶修正）：设[能量一阶修正的定理](lesson:physics.quantum-mechanics.perturbation-theory#thm-first-order)的条件都满足：$\hat H_0$的本征态组成正交规范基，$E_n$不简并，别的能级离它有一段距离，状态和能量能展开到$\lambda^2$。那么能量里，$\lambda^2$的系数是${E_n^{(2)}=\sum_{m\ne n}\frac{|H'_{mn}|^2}{E_n-E_m}}$。求和取遍除了$\ket n$以外的所有基矢。

:::proof
**证明**：用$\bra n$和二次方的方程作内积。和前面一样，含$\hat H_0$的一项和右边第一项消去。右边第二项里，$\ket{n^{(1)}}$和$\ket n$正交，是 0。剩下

$$
E_n^{(2)}=\mel n{\hat H'}{n^{(1)}} .
$$

$\hat H'$是厄米的，可以挪到左边，再按基展开：

$$
\mel n{\hat H'}{n^{(1)}}=\sum_{m\ne n}\braket{\hat H'n}m\braket m{n^{(1)}}=\sum_{m\ne n}H'^{\,*}_{mn}\,\frac{H'_{mn}}{E_n-E_m} .
$$

分子就是$|H'_{mn}|^2$。这是两个矢量的内积，所以级数收敛。
:::

读法：到了二阶，能量才用到状态的改变。$\hat H'$先把别的状态混进来，再由它们带回到$\ket n$，所以每一项里$H'_{mn}$出现两次。

三条定理合起来，取${\lambda=1}$，就是平时用的式子：

$$
E\approx E_n+H'_{nn}+\sum_{m\ne n}\frac{|H'_{mn}|^2}{E_n-E_m} .
$$

拿:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}对一遍，设${\Delta>0}$。$\hat H'$只有$W$、$W^*$两个数，主对角元（diagonal element）是 0。低的一级没有一阶修正，二阶是${\frac{|W|^2}{E_1-E_2}=-\frac{|W|^2}\Delta}$，和准确解的「离得远」那一头一样。

边界情况有三条：

- 别的能级里有简并没有关系，$E_n$自己不简并就行。求和是对状态求的，同一个能量有几个状态，就各算一项。
- $E_n$自己简并，就有一项分母是 0，式子没有意义。那时连「该从哪个状态出发」都要重新挑，见[简并微扰论](lesson:physics.quantum-mechanics.degenerate-perturbation)。
- 微扰里有时还有更弱的一档，${\hat H=\hat H_0+\lambda\hat H'+\lambda^2\hat H''}$。这时二次方的方程左边多出$\hat H''\ket n$，$\lambda^2$的系数里就多出$\mel n{\hat H''}n$。所以，弱一档的东西的一阶修正，和强一档的东西的二阶修正一样大，要一起算。例 2 就是这样。

### 两个修正各说了什么

先看一阶。$E_n+H'_{nn}$就是$\mel n{\hat H_0+\hat H'}n$。它是拿旧的状态，去求新的能量的平均。

对:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state），这个数不会低于准确的最低能量。因为[平均是各个读数乘概率再相加](lesson:physics.quantum-mechanics.measurement#thm-measurement-average)，不会比最小的读数还小。这里假定$\hat H$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}也组成正交规范基。拿许多个状态来试，取其中最低的平均，就是[变分法](lesson:physics.quantum-mechanics.variational-method)的想法。

一阶修正还有一个用处。量子阱（quantum well）是夹在别的晶体当中的一薄层，电子被关在这一层里。往里面再插进很薄的一层别的晶体，厚$b$，那里的势能高出$U$。$\psi_n$在这一小层里几乎不变，所以

$$
H'_{nn}=\int U|\psi_n|^2\,\dd x\approx Ub\,|\psi_n(x_0)|^2 ,
$$

$x_0$是薄层的位置。:term[能级]{id="physics.quantum-mechanics.energy-level"}抬高多少，看的就是粒子出现在那里的机会。[δ 势阱](lesson:physics.quantum-mechanics.delta-potential)第 6 题把薄层放在正中间，由准确的方程得到同样的结果，又说放在别处也一样。现在理由有了：只要插进的一层够弱，$x_0$可以在阱里任何地方。

再看二阶。每一项都是一次:term[能级排斥]{id="physics.quantum-mechanics.level-repulsion"}：

- ${E_m>E_n}$时，分母是负的，$\ket m$把$E_n$往下压。
- ${E_m<E_n}$时，分母是正的，$\ket m$把$E_n$往上顶。

基态下面没有别的能级，只有上面的来压，所以它的二阶修正不会大于 0。夹在中间的能级，上下都有，要逐项加起来。

一阶修正是 0，只说明平均下来没有推动。只要和别的状态之间有:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}不是 0，状态就会变，二阶就有东西可算。开头的三次项正是这样。

### 级数可信到哪里

用起来先看这一条：混进去的份额要小，也就是

$$
|H'_{mn}|\ll|E_n-E_m| ,
$$

对和$\ket n$有关系的那些$\ket m$都要成立。实际做的时候，看最大的一两个比值。

可是比值小，不等于一阶一阶往下加，总会越来越准。这要分两种情形说。

状态空间是有限维时，$E_n$不:term[简并]{id="physics.quantum-mechanics.degeneracy"}，$|\lambda|$足够小，$\lambda$的幂级数就真的收敛，和就是准确的能量。前面那些「能展开」的条件，自动满足。这是定理，这里不证。

「足够小」是多小，:term[两能级系统]{id="physics.quantum-mechanics.two-level-system"}里看得见。准确解的根号里是${1+\frac{4\lambda^2|W|^2}{\Delta^2}}$。$\sqrt{1+u}$的展开式在${|u|<1}$时收敛，${|u|>1}$时发散。所以界线是${|\lambda W|=\frac\Delta2}$，也就是上面那个比值到了一半。

状态空间是无穷维时，没有这样的保证。能不能逐项展开，要一个一个地查。这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。

常见的情形是这样：取定算到第几阶，让$\lambda$趋于 0，误差比留下的最后一次方小得多。反过来，取定$\lambda$，一阶一阶加下去，却不一定靠近准确值。

看一个算得清的例子。取$\hbar$、$\omega$和粒子的质量都是 1，给谐振子加上一个四次项：

$$
\hat H=\frac{\hat p^2}2+\frac{\hat x^2}2+g\hat x^4,\qquad g>0 .
$$

最低一级的展开式，前几项是（高阶的系数由递推算出，这里不推）

$$
E=\frac12+\frac34g-\frac{21}8g^2+\frac{333}{16}g^3-\cdots .
$$

一阶的$\frac34$，例 2 会算到。系数的大小越往后越大，比任何一个数的乘方涨得都快。所以${g>0}$时，不管$g$多小，这个级数都发散。这是定理，这里不证。

把前面几项加起来看：

| 算到几阶 | ${g=0.1}$ | ${g=0.01}$ |
| --- | --- | --- |
| 0 | 0.500 | 0.500000 |
| 1 | 0.575 | 0.507500 |
| 2 | 0.549 | 0.507238 |
| 3 | 0.570 | 0.507258 |
| 4 | 0.545 | 0.507256 |
| 5 | 0.581 | 0.507256 |
| 6 | 0.517 | 0.507256 |
| 准确值 | 0.559 | 0.507256 |

${g=0.1}$时，先靠近，后来越晃越远。${g=0.01}$时，算到三阶，已经对到小数点后五位。再往后加很多项，它也会走远，只是表里还看不到。

所以发散的级数，头几项照样好用。$g$越小，能信的位数越多。

最后看:term[能级]{id="physics.quantum-mechanics.energy-level"}很近的情形。分母很小，二阶修正就大得离谱。那不表示能级真的飞走了，是「离得远」的式子用错了地方。

靠得近的几级，要像两能级系统那样放在一起，准确地解那个小矩阵。做法见[简并微扰论](lesson:physics.quantum-mechanics.degenerate-perturbation)。

### 让一个参数动一点点

一阶修正说的是，$\lambda$从 0 动一点，能量怎样变。从别的$\lambda$动起，也有同样的话，而且是准确的。

::anchor{id="thm-hellmann-feynman"}
定理（:term[赫尔曼-费曼定理]{id="physics.quantum-mechanics.hellmann-feynman-theorem"}，Hellmann–Feynman theorem）：设$\hat H(\lambda)$随实参数$\lambda$光滑地变，对每个$\lambda$都是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，定义域不随$\lambda$变。$\ket{\psi(\lambda)}$是它的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，对每个$\lambda$都已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），能量是$E(\lambda)$。又设$\ket{\psi(\lambda)}$和$E(\lambda)$对$\lambda$可导，$\ket{\psi(\lambda)}$的导数仍在定义域里。那么${\dv E\lambda=\mel\psi{\pdv{\hat H}\lambda}\psi}$。

:::proof
**证明**：由归一化，${E=\mel\psi{\hat H}\psi}$。$\lambda$出现在三处：左边的状态，中间的$\hat H$，右边的状态。记${\ket\chi=\dv{}\lambda\ket\psi}$，照乘积的求导法则，

$$
\dv E\lambda=\mel\chi{\hat H}\psi+\mel\psi{\pdv{\hat H}\lambda}\psi+\mel\psi{\hat H}\chi .
$$

右边第一项里，$\hat H$作用在$\ket\psi$上，得$E\ket\psi$。第三项里，$\hat H$是厄米的，挪到左边也得$E$。所以这两项合起来是

$$
E\bigl(\braket\chi\psi+\braket\psi\chi\bigr)=E\,\dv{}\lambda\braket\psi\psi .
$$

$\braket\psi\psi$一直是 1，导数是 0。剩下的只有中间一项。
:::

读法：状态也在随$\lambda$变，可是算能量的变化时，不必知道它怎样变。只要知道$\hat H$里的参数在哪里。

条件满足时，它对每个$\lambda$都准确，不是近似。取${\hat H=\hat H_0+\lambda\hat H'}$，设条件在${\lambda=0}$附近满足。那么在${\lambda=0}$处用它，得到的就是一阶修正$H'_{nn}$。

为什么有用：有的平均不好积分，能量却早已知道。把能量对一个参数求导，平均就出来了。

拿谐振子试一试，参数取$\omega$。${\omega>0}$时条件都满足，$\omega$取多少，定义域都一样。这时

$$
E_n=\Bigl(n+\frac12\Bigr)\hbar\omega,\qquad \pdv{\hat H}\omega=m\omega\hat x^2 .
$$

定理给出${\bigl(n+\frac12\bigr)\hbar=m\omega\expval{x^2}}$，所以${\expval{x^2}=\bigl(n+\frac12\bigr)\frac\hbar{m\omega}}$。[升降算符](lesson:physics.quantum-mechanics.oscillator-ladder)那一节例 2 用两次$\hat x$算出过同一个数。氢原子里有几个平均，以后也要靠这个办法。

[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)第 8 题里，墙受的力是${-\dv{E_n}a}$。那是同一类话：能量随一个参数怎样变，说的是一个力的平均。那里的结论由做功得到，不能直接套这条定理。墙一挪，粒子能到的区间跟着变，定义域不是固定的。

硬套就错了：阱里的$\hat H$，式子里没有$a$，右边会得 0，左边却不是 0。要套，先把区间缩放成固定的。取${x=as}$，$s$总是从 0 到 1。这样$a$就进了$\hat H$的式子：

$$
\hat H=-\frac{\hbar^2}{2ma^2}\dv{^2}{s^2},\qquad \pdv{\hat H}a=-\frac2a\hat H .
$$

以$s$为变量，函数在两头必须是 0，这个要求和$a$无关，定义域就固定了。内积也改成对$s$积分，照它归一化。定理给出${\dv{E_n}a=-\frac{2E_n}a}$，和那里得到的一样。

边界情况：两级相交时要留神。例如

$$
\hat H=\lambda\begin{pmatrix}0&W\\W&0\end{pmatrix},\qquad W>0 .
$$

:term[能级]{id="physics.quantum-mechanics.energy-level"}是$\pm\lambda W$，在${\lambda=0}$处相交。在那一点，每个状态都是本征态。随手取$\ket1$，得到${\mel1{\pdv{\hat H}\lambda}1=0}$，而两条线的斜率是$\pm W$。

$\ket1$不行，因为它不在随$\lambda$光滑变化的那一串本征态里。跟着同一条线走，状态一直是${\frac1{\sqrt2}\bigl(\ket1\pm\ket2\bigr)}$，用它们就对了。总盯着「最低的一级」也不行：它是$-|\lambda|W$，在交点处有一个尖角，没有导数。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [-2.4, 2.4] }
functions:
  - expr: "sqrt((x/2)^2 + w^2)"
    label: |
      $E_+$，准确
  - expr: "-sqrt((x/2)^2 + w^2)"
    label: |
      $E_-$，准确
  - expr: "-abs(x)/2"
    label: |
      ${W=0}$时低的一级
  - expr: "-abs(x)/2 - w^2/abs(x) + 0*sqrt(2.3 - abs(x)/2 - w^2/abs(x))"
    label: |
      低的一级，算到二阶
sliders:
  - name: w
    min: 0.2
    max: 1
    step: 0.2
    default: 0.6
    label: |
      $|W|$
:::

两个量子点的能量。横轴（图上写作 x）是用电压调出来的能量差，右边一点的减去左边一点的。纵轴（图上写作 y）是能量，从两边的正中间量起。两条轴和$|W|$用同一个能量单位，取多大随意。

准确的两条线，在正中间隔着$2|W|$，不相交。往两头走，低的一条贴向${W=0}$时的直线。高的一条也有这样的直线，图上没有画。

算到二阶的那条，离得远时和准确的$E_-$几乎重合。靠近正中间，它一头往下栽，画到图边就不画了。拖大$|W|$，它不能用的那一段跟着变宽。

![左上是一条不对称的谷，左边陡，右边缓，慢慢升到一条水平的虚线，标着断开。谷里有六条横线，标着 n 从 0 到 5，越往上越密。旁边用虚线画着一条抛物线，在谷底和它贴在一起，往上比它窄。右上是同样高的六条横线，上方另有一条长横线，标着高的电子状态。一支向上的粗箭头从 n 等于 0 画到长横线，标着绿光。六支向下的箭头从长横线画到六条横线，标着荧光。下方是一根标着光子能量的轴，上面有六条竖线，最右边的一条标着和绿光一样，往左一条比一条靠得近](fluorescence.svg)

碘的荧光。左边是电子在低的状态时，两个原子之间的势能。虚线是只留平方项的抛物线。右边画出同样的几级，分子先吸收绿光升上去，再落到其中一级。

下方是发出的光。落得越高，:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的能量越小，线越靠左。线的间隔，正是右边横线的间隔。图里间隔缩小得很快，是夸大了画的，真实的碘每级只少百分之零点六左右。

:::anim{component="function-plot"}
range: { x: [-4, 9], y: [-2, 8] }
functions:
  - expr: "x^2/2"
    label: |
      只有平方项
  - expr: "x^2/2 - c*x^3"
    label: |
      再加三次项
  - expr: "x^2/2 - c*x^3 + 7*c^2*x^4/6"
    label: |
      再加四次项
  - expr: "(1 - exp(-2*c*x))^2/(8*c^2)"
    label: |
      莫尔斯的曲线
sliders:
  - name: c
    min: 0.06
    max: 0.14
    step: 0.02
    default: 0.1
    label: |
      三次项的系数$c$
:::

例 2 用的势能。横轴（图上写作 x）是偏离谷底的距离，以$\ell$为单位。纵轴（图上写作 y）是势能，以$\hbar\omega$为单位。

四条线在谷底附近贴在一起。只加到三次项的那条，往右翻过一个坡，就一直往下掉，没有底。再加上四次项，两头才都往上走。

## 例题

### 例 1　用电压调光

一片砷化镓（gallium arsenide）的量子阱，厚${a=10\,\mathrm{nm}}$，电子的:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}（effective mass）是$0.067m_{\mathrm e}$。

沿厚度方向加上电场，场强的大小${\mathcal E=5.0\times10^6\,\mathrm{V/m}}$。把阱当作:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well），求电子最低一级移动多少。取${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$。

**为什么想到这么做**：没有电场时，[能级和波函数](lesson:physics.quantum-mechanics.infinite-well#thm-infinite-well)都知道，每级也不:term[简并]{id="physics.quantum-mechanics.degeneracy"}。加上电场，势能多出按直线变的一项。只要它的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}比:term[能级]{id="physics.quantum-mechanics.energy-level"}的间隔小得多，就可以逐阶算。

**推导**：坐标从正中间量起，$x$从$-\frac a2$到$\frac a2$。取$x$的正方向，使微扰是${\hat H'=e\mathcal E\hat x}$。

先看有多强。最低一级和间隔是

$$
E_1=\frac{\pi^2}{(10\,\mathrm{nm})^2}\cdot\frac{0.0381\,\mathrm{eV\cdot nm^2}}{0.067}\approx56\,\mathrm{meV},\qquad E_2-E_1=3E_1\approx168\,\mathrm{meV} .
$$

从一堵墙到另一堵墙，微扰一共改变${e\mathcal Ea=50\,\mathrm{meV}}$。

一阶：$|\psi_1|^2$左右对称，$x$左负右正，所以${H'_{11}=e\mathcal E\expval x=0}$。

二阶：要用$x$在$\psi_m$和$\psi_1$之间的矩阵元。改从左墙量起，$x$只多一个常数，而$\psi_m$、$\psi_1$正交，常数的积分是 0。所以可以用从左墙量的正弦：

$$
x_{21}=\frac2a\int_0^ax\sin\frac{\pi x}a\sin\frac{2\pi x}a\,\dd x=\frac1a\int_0^ax\Bigl(\cos\frac{\pi x}a-\cos\frac{3\pi x}a\Bigr)\dd x .
$$

分部积分，$k$是奇数时${\int_0^ax\cos\frac{k\pi x}a\,\dd x=-\frac{2a^2}{k^2\pi^2}}$。所以

$$
x_{21}=-\frac{2a}{\pi^2}\Bigl(1-\frac19\Bigr)=-\frac{16a}{9\pi^2}\approx-0.180a .
$$

微扰的矩阵元约是$9.0\,\mathrm{meV}$，只有间隔$168\,\mathrm{meV}$的二十分之一，可以用:term[微扰论]{id="physics.quantum-mechanics.perturbation-theory"}。这一项给出

$$
\frac{(e\mathcal E)^2x_{21}^2}{E_1-E_2}=-\frac{0.0324}3\cdot\frac{(e\mathcal Ea)^2}{E_1}\approx-0.0108\,\frac{(e\mathcal Ea)^2}{E_1} .
$$

再看别的各级。同样的积分给出，$m$是 3、5 这些奇数时，矩阵元是 0。$m$是偶数时，${|x_{m1}|=\frac{8ma}{\pi^2(m^2-1)^2}}$。${m=4}$的一项只有${m=2}$的千分之一多，后面的更小。

加起来，系数仍约是$-0.0108$，所以

$$
E_1^{(2)}\approx-0.0108\times\frac{(50\,\mathrm{meV})^2}{56\,\mathrm{meV}}\approx-0.48\,\mathrm{meV} .
$$

电场把电子往一边拉，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）偏过去，能量就降下来。降得不多，但是跟着电压走，快慢只看电压变得多快。

量子阱吸收光，:term[光子]{id="physics.quantum-mechanics.photon"}的能量至少要够把电子从低处填满的能级送到这一级。两头的能级都被电场挪动，能吸收的最长波长也就跟着变。1984 年，贝尔实验室的人在量子阱里看到了这个效应。光纤通信用的一类调制器（modulator），就靠它用电压开关光。

这里只算了电子。真的器件里，低处留下的空位也要挪动，它等效的质量大，$E_1$小，挪得更多。墙不是无限高，电子和空位还互相吸引，这些也都没有算。

### 例 2　碘的荧光

两个碘原子沿连线的振动，以$x$表示距离比谷底的长多少。约化质量（reduced mass）是$\mu$。谷底附近，势能展开到四次：

$$
V=\frac12\mu\omega^2x^2-cx^3+dx^4,\qquad c>0,\ d>0 .
$$

1929 年，莫尔斯（Philip Morse）提出用一条曲线来表示这种势能，谷底取作 0：

$$
V=D\bigl(1-e^{-ax}\bigr)^2 .
$$

$D$是谷底到两个原子远远分开时的高度。$c$、$d$怎样取，照这条曲线来。这是一个选定的模型，不是推出来的。

求:term[能级]{id="physics.quantum-mechanics.energy-level"}，准到$\frac{(\hbar\omega)^2}D$这一阶。再取${\hbar\omega=214.5\,\mathrm{cm^{-1}}}$，${D=1.25\times10^4\,\mathrm{cm^{-1}}}$，求相邻两级的间隔。这里把$\mathrm{cm^{-1}}$当作能量的单位，$1\,\mathrm{cm^{-1}}$约是$1.24\times10^{-4}\,\mathrm{eV}$。

**为什么想到这么做**：抛物线的一份是解得出的$\hat H_0$，另外两项是微扰。三次项强一些，但它的一阶修正是 0，要算到二阶。四次项弱一档，一阶就有。前面说过，这两份可能一样大，所以不能只算一份。

单独一个$-cx^3$不能当问题来解。往右走得够远，势能一直往下掉，没有底，也就没有:term[基态]{id="physics.quantum-mechanics.ground-state"}，方程也挑不出一级一级的能级。有四次项托住，两头都往上走，才谈得上能级移动多少。

**推导**：先把莫尔斯的曲线展开到四次：

$$
D\bigl(1-e^{-ax}\bigr)^2=Da^2x^2-Da^3x^3+\frac7{12}Da^4x^4-\cdots .
$$

所以${\frac12\mu\omega^2=Da^2}$，${c=Da^3}$，${d=\frac7{12}Da^4}$。多一次方，就多一个$a$。$x$的大小约是${\ell=\sqrt{\frac\hbar{\mu\omega}}}$，而

$$
a^2\ell^2=\frac{\hbar\omega}{2D}\approx0.0086 .
$$

$a\ell$约是 0.09，它就是这里的$\lambda$。三次项带一个，四次项带两个，正是「强一档、弱一档」。题目要的那一阶，正好是带两个$a\ell$的。

五次项带三个，一阶修正又是 0。它和三次项合起来的二阶修正，共带四个。六次项的一阶也带四个，更高次的更多。所以五次以上的项都略去。

四次项的一阶。用:term[升降算符]{id="physics.quantum-mechanics.ladder-operators"}（ladder operators），${\hat x=\frac\ell{\sqrt2}(\hat a_++\hat a_-)}$，作用两次：

$$
\hat x^2\psi_n=\frac{\ell^2}2\Bigl[\sqrt{(n+1)(n+2)}\,\psi_{n+2}+(2n+1)\psi_n+\sqrt{n(n-1)}\,\psi_{n-2}\Bigr] .
$$

$\expval{x^4}$是$\hat x^2\psi_n$的长度的平方，把三个系数平方相加：

$$
\expval{x^4}=\frac{\ell^4}4\bigl[(n+1)(n+2)+(2n+1)^2+n(n-1)\bigr]=\frac34\ell^4(2n^2+2n+1) .
$$

记${\varepsilon=\frac{(\hbar\omega)^2}{4D}}$。代入$d$，四次项的一阶修正是$\frac7{16}\varepsilon(2n^2+2n+1)$，往上推。

三次项的一阶。$\hat x^3\psi_n$再作用一次就得到：

$$
\begin{aligned}
\hat x^3\psi_n=\Bigl(\frac\ell{\sqrt2}\Bigr)^3\Bigl[&\sqrt{(n+1)(n+2)(n+3)}\,\psi_{n+3}+3(n+1)^{3/2}\,\psi_{n+1}\\
&{}+3n^{3/2}\,\psi_{n-1}+\sqrt{n(n-1)(n-2)}\,\psi_{n-3}\Bigr] .
\end{aligned}
$$

里面没有$\psi_n$，所以一阶修正是 0。

三次项的二阶。四个系数平方，各除以能量差$E_n-E_m$。照上式的次序，能量差是 −3、−1、1、3 份$\hbar\omega$，所以方括号里的四项给出

$$
-\frac{(n+1)(n+2)(n+3)}3-9(n+1)^3+9n^3+\frac{n(n-1)(n-2)}3=-(30n^2+30n+11) .
$$

乘上${\frac{c^2\ell^6}{8\hbar\omega}=\frac\varepsilon{16}}$，三次项的二阶修正是$-\frac\varepsilon{16}(30n^2+30n+11)$，往下压。

两份合起来：

$$
\frac\varepsilon{16}\bigl[7(2n^2+2n+1)-(30n^2+30n+11)\bigr]=-\varepsilon\Bigl(n+\frac12\Bigr)^2 .
$$

所以能级和间隔是

$$
E_n\approx\Bigl(n+\frac12\Bigr)\hbar\omega-\varepsilon\Bigl(n+\frac12\Bigr)^2,\qquad
E_{n+1}-E_n\approx\hbar\omega-2\varepsilon(n+1) .
$$

代入碘的数，${\varepsilon\approx0.92\,\mathrm{cm^{-1}}}$。头几个间隔约是 212.7、210.8、209.0，单位是$\mathrm{cm^{-1}}$，每往上一级少约 1.8。实测每级约少 1.2。方向对，大小只对到这个程度，因为真实的势能不正好是莫尔斯的曲线。

只算四次项，会以为间隔往上变大，方向都错了。只算三次项，每级会少约 3.5，是两份合算的近两倍。

开头的问题可以回答了。三次项平均是 0，那是拿旧的状态去平均。它同时把别的状态混进来，使状态偏到右边势能低的一侧，能量就降了。级越高，状态铺得越宽，降得越多，所以间隔越往上越小。

反过来，看到间隔变小，不能断定势能不对称。[量子谐振子：级数解法](lesson:physics.quantum-mechanics.oscillator-series)第 8 题（3）问的就是这件事。那里的例子没有三次项，四次项前面是负号，间隔也往上变小。上面的$\expval{x^4}$给出了理由：$n$越大，它每升一级涨得越多。

真实的谱线还有两件事没有画进来。分子还在转动，所以每一条线细看是靠得很近的两条。各条线有强有弱，有的弱得看不见。

## 常见误区

- 「微扰小，就是说$\hat H'$这个:term[算符]{id="physics.quantum-mechanics.operator"}（operator）小。」$x^4$在远处要多大有多大，没有一个数管得住它。要小的是:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}$H'_{mn}$，和:term[能级]{id="physics.quantum-mechanics.energy-level"}的间隔$|E_n-E_m|$比。

  就谐振子加$x^4$来说，低的几级，:term[波函数]{id="physics.quantum-mechanics.wave-function"}在远处几乎是 0，矩阵元就小。级越高，波函数铺得越宽，同一个微扰就越不能算小。
- 「修正以后，$\ket n$里混进了一点$\ket m$，所以粒子有时处在$E_m$那一级，在两级之间跳来跳去。」添上微扰以后，$E_n$、$E_m$已经不是能级。混好了的状态，是$\hat H_0+\hat H'$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）。

  去测总能量，每次都得到同一个数，等多久都一样。写成许多个$\ket m$的组合，只是因为我们用旧的基来写新的状态。
