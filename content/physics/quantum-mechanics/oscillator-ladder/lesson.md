---
id: physics.quantum-mechanics.oscillator-ladder
title: |
  量子谐振子：升降算符
goal: |
  会用对易子和升降算符求谐振子的能级和定态，并说明零点能从哪里来。
prerequisites: [physics.quantum-mechanics.bound-states, math.probability.normal-distribution]
minutes: 98
summary: |
  谐振子能级是$\bigl(n+\frac12\bigr)\hbar\omega$，$n$从 0 起；$\frac12\hbar\omega$来自$\hat x$、$\hat p$不对易。
status: reviewed
---

## 这一节要回答的问题

一氧化碳（carbon monoxide）分子像两个小球，中间连着一根弹簧。拿红外光去照它，它几乎只吸收波长约$4.7\,\mu\mathrm m$的那一种，别的都放过去。

再设想把它冷到:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）。两个原子的动能仍旧不是 0，怎么也停不下来。它为什么这样挑剔，又为什么停不下来？

## 讲解

### 谷底附近都像一根弹簧

先看这根「弹簧」是什么。碳、氧两个原子离得太近会相斥，离得远一点会相吸。中间有一个距离，势能最低。

设一维的势能$V(x)$在$x_0$处最低，${V''(x_0)>0}$。在谷底附近作[泰勒展开](lesson:math.calculus.taylor-polynomial#thm-peano)（Taylor expansion）：

$$
V(x)=V(x_0)+\frac12V''(x_0)\,(x-x_0)^2+\cdots .
$$

谷底的${V'(x_0)=0}$，所以没有一次项。偏离很小时，后面的项比平方项小得多，可以略去。

把谷底选作原点，势能也从谷底算起，就剩下$\frac12kx^2$，${k=V''(x_0)}$。这正是弹簧的势能。所以[稳定平衡](lesson:physics.newtonian-mechanics.energy-diagrams#thm-stability)附近的微小振动，只要${V''(x_0)>0}$，都近似是这一个问题。

::anchor{id="def-quantum-oscillator"}
质量为$m$的粒子沿直线运动，势能是${V=\frac12m\omega^2x^2}$，$m$、$\omega$都是正的常数。这样的系统叫作:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}（quantum harmonic oscillator），下面简称谐振子。它的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）是${\hat H=\frac{\hat p^2}{2m}+\frac12m\omega^2\hat x^2}$。

读法：一根理想的弹簧，拉多远都不会断。劲度系数（spring constant）是${k=m\omega^2}$。

为什么用$\omega$、不用$k$来写：经典的振子（oscillator）正好以[角频率${\omega=\sqrt{k/m}}$](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)（angular frequency）来回振动。它每秒振动${\nu=\frac\omega{2\pi}}$次，$\nu$是频率。两个量别混。${\hbar\omega=h\nu}$，带横线的$\hbar$配角频率，$h$配频率。

边界情况有两个：

- 真实的分子，拉得够远就会断开，势能不再升高。平方的近似只管谷底附近，也就是能量低的那几个状态。
- ${V=x^4}$在谷底的二阶导数是 0，偏离再小，也不像弹簧。

::anchor{id="def-oscillator-length"}
对质量为$m$、角频率为$\omega$的谐振子，${\ell=\sqrt{\frac\hbar{m\omega}}}$叫作它的特征长度（characteristic length，也叫 oscillator length）。

读法：粒子越重、弹簧越硬，$\ell$越短。后面会看到，它量的是能量最低的状态铺开多大。

为什么单独记它：问题里只有$\hbar$、$m$、$\omega$三个常数。不计前面的倍数，由它们只拼得出这一个长度。用它作单位，式子就干净了。

边界情况：弹簧越来越软，$\omega$趋于 0，$\ell$就趋于无穷大。没有弹簧的:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}（free particle），没有这样一个长度。

### 把哈密顿算符拆成两个因子

::anchor{id="def-ladder-operators"}
对质量为$m$、角频率为$\omega$的谐振子，记${\hat a_+=\frac1{\sqrt{2\hbar m\omega}}(m\omega\hat x-i\hat p)}$，${\hat a_-=\frac1{\sqrt{2\hbar m\omega}}(m\omega\hat x+i\hat p)}$。它们分别叫作升算符（raising operator）和降算符（lowering operator），合称:term[升降算符]{id="physics.quantum-mechanics.ladder-operators"}（ladder operators）。

读法：代入${\hat p=-i\hbar\dv{}x}$，它们就是两个很简单的动作：

$$
\hat a_+=\frac1{\sqrt2}\Bigl(\frac x\ell-\ell\dv{}x\Bigr),\qquad
\hat a_-=\frac1{\sqrt2}\Bigl(\frac x\ell+\ell\dv{}x\Bigr) .
$$

把函数乘上$\frac x\ell$，再减去或加上$\ell$乘它的导数。$i$不见了，实函数变成的仍是实函数。

为什么这样定义：对普通的数，有${u^2+v^2=(u-iv)(u+iv)}$。谐振子的能量正是两个平方之和，${\frac1{2m}\bigl[(m\omega x)^2+p^2\bigr]}$。照样拆开，两个因子就是${m\omega x\mp ip}$。前面的系数，是为了让它们没有单位。

边界情况：这两个:term[算符]{id="physics.quantum-mechanics.operator"}（operator）只是计算的工具。${m\omega x\pm ip}$一般不是实数，不像位置、能量那样能测出一个值来。

数可以这样拆，算符还可以吗？乘出来看一看。

::anchor{id="thm-ladder-product"}
定理：作用在有连续的二阶导数的函数上，${\hat a_-\hat a_+=\frac{\hat H}{\hbar\omega}+\frac12}$，${\hat a_+\hat a_-=\frac{\hat H}{\hbar\omega}-\frac12}$。所以${\comm{\hat a_-}{\hat a_+}=1}$，${\hat H=\hbar\omega\Bigl(\hat a_+\hat a_-+\frac12\Bigr)}$。

:::proof
**证明**：直接乘开，保持先后次序。写在右边的先作用。

$$
\hat a_-\hat a_+=\frac1{2\hbar m\omega}(m\omega\hat x+i\hat p)(m\omega\hat x-i\hat p)
=\frac1{2\hbar m\omega}\Bigl[m^2\omega^2\hat x^2+\hat p^2-im\omega(\hat x\hat p-\hat p\hat x)\Bigr] .
$$

前两项合起来是$2m\hat H$，除以$2\hbar m\omega$，得$\frac{\hat H}{\hbar\omega}$。最后一项里是[对易子](lesson:physics.quantum-mechanics.momentum-operator#thm-canonical-commutator)${\comm{\hat x}{\hat p}=i\hbar}$，所以它是

$$
\frac{-im\omega\cdot i\hbar}{2\hbar m\omega}=\frac12 .
$$

$\hat a_+\hat a_-$里，两个因子换了次序，$\comm{\hat x}{\hat p}$这一项变号，所以是$-\frac12$。两式相减，得${\comm{\hat a_-}{\hat a_+}=1}$。后一式移项，就得到$\hat H$。
:::

读法：算符也拆得开，只是多出一个$\frac12$。它完全来自$\hat x$、$\hat p$的:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）。$\hat x$、$\hat p$要是可以随便交换，这个$\frac12$就没有了。先记住它，「停不下来」就从这里来。

### 能量升一份，降一份

拆开有什么用？拿它去作用一个已知的解，会得到另一个解。

::anchor{id="thm-ladder"}
定理：设$\psi$满足谐振子的:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）${\hat H\psi=E\psi}$。那么${\hat H(\hat a_+\psi)=(E+\hbar\omega)\,\hat a_+\psi}$，${\hat H(\hat a_-\psi)=(E-\hbar\omega)\,\hat a_-\psi}$。

:::proof
**证明**：先看求导够不够用。方程说，$\psi''$等于$\psi$乘一个多项式。$\psi$有二阶导数，右边就能再求两次导，于是$\psi$有四阶导数。这样一次次推下去，$\psi$有任意阶的导数，下面每一步都有意义。

由前一条定理，$\hat H$有两种写法：${\hbar\omega\bigl(\hat a_+\hat a_-+\frac12\bigr)}$和${\hbar\omega\bigl(\hat a_-\hat a_+-\frac12\bigr)}$。升的时候用前一种：

$$
\hat H\hat a_+\psi=\hbar\omega\Bigl(\hat a_+\hat a_-\hat a_++\frac12\hat a_+\Bigr)\psi
=\hbar\omega\,\hat a_+\Bigl(\hat a_-\hat a_++\frac12\Bigr)\psi
=\hat a_+\bigl(\hat H+\hbar\omega\bigr)\psi .
$$

最后一步用了${\hat a_-\hat a_+=\frac{\hat H}{\hbar\omega}+\frac12}$。${\hat H\psi=E\psi}$，所以右边是$(E+\hbar\omega)\,\hat a_+\psi$。

降的时候用后一种，把$\hat a_-$提到左边：

$$
\hat H\hat a_-\psi=\hbar\omega\,\hat a_-\Bigl(\hat a_+\hat a_--\frac12\Bigr)\psi=\hat a_-\bigl(\hat H-\hbar\omega\bigr)\psi=(E-\hbar\omega)\,\hat a_-\psi .
$$
:::

读法：手里有一个解，不必再解方程，就能造出能量高一份、低一份的解。一份总是$\hbar\omega$。名字里的「升」「降」就是这个意思。

边界情况：这条定理只说方程仍旧成立。得到的函数会不会恒为 0，能不能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），它都没有说。两件事要另外查，不然不知道得到的算不算一个状态。

::anchor{id="thm-ladder-bound-state"}
定理：谐振子的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）全是:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state），归一化以后都是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved）:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）。设$\psi$是能量为$E$的定态。那么（1）$\hat a_+\psi$不恒为 0，是能量为$E+\hbar\omega$的束缚态。（2）$\hat a_-\psi$或者恒为 0，或者是能量为$E-\hbar\omega$的束缚态。

:::proof
**证明**：先看远处。${V=\frac12m\omega^2x^2}$在两头都趋于$+\infty$。不论能量$E$多大，走得足够远，$V$都会高过它。取$L$足够大，${|x|\ge L}$时，$V-E$就不小于某个正的常数。

于是[远处的那条定理](lesson:physics.quantum-mechanics.bound-states#thm-far-decay)的条件在两头都满足。定态能归一化，或者有界。所以$\psi$和它的导数，模在两头都不超过$e^{-\kappa|x|}$的常数倍，$\kappa$是正的常数。

这样的$\psi$能归一化，是束缚态。它没有尖角，降得又比$\frac1{x^2}$快，归一化以后就是够好的。

再看$\hat a_\pm\psi$，它等于${\frac1{\sqrt2}\bigl(\frac x\ell\psi\mp\ell\psi'\bigr)}$，处处连续。在远处，它的模不超过$|x|e^{-\kappa|x|}$的常数倍，所以模的平方可以积分。它又满足能量为$E\pm\hbar\omega$的方程。所以只要它不恒为 0，就能归一化，是束缚态。

最后看$\hat a_+\psi$会不会恒为 0。要是恒为 0，就有${\psi'=\frac x{\ell^2}\psi}$。这时$\psi e^{-x^2/(2\ell^2)}$的导数是

$$
\Bigl(\psi'-\frac x{\ell^2}\psi\Bigr)e^{-x^2/(2\ell^2)}=0 .
$$

所以${\psi=Ce^{x^2/(2\ell^2)}}$，它在远处飞涨。$\psi$能归一化，只能${C=0}$，$\psi$就恒为 0，不是定态，矛盾。
:::

读法：往上升，总得到一个新的状态，可以一直升下去。往下降，得到的或者是状态，或者什么也没有。得到的函数还没有归一化，前面要补多少，后面再算。

它又是定态，所以可以接着用这条定理，一次接一次地升降。下面就靠这一点。

### 梯子有底

往下降，能量每次少$\hbar\omega$。可是势能处处不小于 0，能量[总高于 0](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)。所以降了有限次，就得停。弄清停在哪里，就知道了全部的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）。

::anchor{id="thm-oscillator-ground"}
定理：满足${\hat a_-\psi=0}$、又不恒为 0 的函数，只有${Ce^{-x^2/(2\ell^2)}}$，${C\ne0}$。它是能量为$\frac12\hbar\omega$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}。:term[归一化]{id="physics.quantum-mechanics.normalization"}以后，不计常数相位，它是${\psi_0(x)=\Bigl(\frac{m\omega}{\pi\hbar}\Bigr)^{1/4}e^{-x^2/(2\ell^2)}}$。

:::proof
**证明**：${\hat a_-\psi=0}$就是${\psi'=-\frac x{\ell^2}\psi}$，这是一阶的方程。看$\psi e^{x^2/(2\ell^2)}$的导数：

$$
\Bigl(\psi'+\frac x{\ell^2}\psi\Bigr)e^{x^2/(2\ell^2)}=0 .
$$

导数处处是 0，它就是一个常数$C$。所以${\psi=Ce^{-x^2/(2\ell^2)}}$，没有别的解。反过来，这个函数代进去，的确满足方程。

它的能量不必求二阶导数。由${\hat H=\hbar\omega\bigl(\hat a_+\hat a_-+\frac12\bigr)}$，$\hat a_-$先作用，得 0，所以${\hat H\psi=\frac12\hbar\omega\,\psi}$。

归一化用[钟形曲线下的面积](lesson:math.probability.normal-distribution#thm-bell-area)。$e^{-x^2/\ell^2}$就是${\mu=0}$、${\sigma=\frac\ell{\sqrt2}}$的钟形。它的面积是${\sqrt{2\pi}\,\sigma=\sqrt\pi\,\ell}$。所以${|C|^2=\frac1{\sqrt\pi\,\ell}=\Bigl(\frac{m\omega}{\pi\hbar}\Bigr)^{1/2}}$。
:::

读法：梯子的最下面一级是一条钟形曲线，在正中间最高，处处不为 0。

$|\psi_0|^2$正是[正态分布](lesson:math.probability.normal-distribution#def-normal-distribution)（normal distribution）$N\bigl(0,\frac{\ell^2}2\bigr)$的密度。所以${\expval x=0}$，位置的标准差（standard deviation）是

$$
\sigma_x=\frac\ell{\sqrt2}=\sqrt{\frac\hbar{2m\omega}} .
$$

::anchor{id="thm-oscillator-levels"}
定理（谐振子的能级）：质量为$m$、角频率为$\omega$的谐振子，定态的能量只能是${E_n=\bigl(n+\frac12\bigr)\hbar\omega}$，${n=0,1,2,\dots}$，每一个都取得到。能量为$E_n$的定态，:term[波函数]{id="physics.quantum-mechanics.wave-function"}都是$\hat a_+^n\psi_0$的常数倍，$\hat a_+^n$是把$\hat a_+$连着作用$n$次。

:::proof
**证明**：第一步，每一个都取得到。$\psi_0$是能量为$\frac12\hbar\omega$的定态。前面证过，$\hat a_+$作用在定态上不会得 0，得到的又是定态，能量高$\hbar\omega$。作用$n$次，得到能量为$\bigl(n+\frac12\bigr)\hbar\omega$的定态。

第二步，没有别的能量。随便取一个定态$\psi$，能量是$E$，先不对$E$作任何假定。对它连着用$\hat a_-$，得到一串函数

$$
\psi,\quad \hat a_-\psi,\quad \hat a_-^2\psi,\quad\dots
$$

只要还没有得到恒为 0 的函数，每一个就都是定态，能量依次是${E,\ E-\hbar\omega,\ E-2\hbar\omega,\dots}$。势能的最小值是 0，所以:term[束缚态]{id="physics.quantum-mechanics.bound-state"}的能量[都大于 0](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)。

要是一直不出现 0，降的次数足够多时，能量就小于 0，矛盾。所以有限次以后，一定得到恒为 0 的函数。

设第一次得到 0 之前，已经降了$n$次，记${\chi=\hat a_-^n\psi}$。$\chi$不恒为 0，而${\hat a_-\chi=0}$。由最低一级的那条定理，$\chi$是$\psi_0$的常数倍，能量是$\frac12\hbar\omega$。

可是$\chi$的能量又是$E-n\hbar\omega$。两者相等，得${E=\bigl(n+\frac12\bigr)\hbar\omega}$。

第三步，每个能量只有一个状态。谐振子的粒子能到整条直线，$V$处处连续，又不低于 0。所以[不简并的那条定理](lesson:physics.quantum-mechanics.bound-states#thm-nondegenerate)的条件满足，能量相同的两个束缚态只差常数倍。第一步已经找到一个，就是$\hat a_+^n\psi_0$，别的都是它的常数倍。
:::

读法：能量是一级一级的，像一架梯子，级与级一样高，都是$\hbar\omega$。最低的一级不在地上，离地有半级。

为什么敢说没有漏掉。第二步的起点是任意一个定态，没有先假定它在梯子上。它往下降，必定停住，而停的地方只有$\psi_0$这一处。要是另有一架梯子，它的最低一级也得满足${\hat a_-\psi=0}$，可是这个方程没有第二个解。

编号从 0 起，和[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)从 1 起不同。最低的是${n=0}$，它是:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）。第三个能级是${n=2}$，不是${n=3}$。这样编号，$n$正好是基态以上的能量有几份。

换成频率，${E_n=\bigl(n+\frac12\bigr)h\nu}$。[爱因斯坦固体与热容](lesson:physics.thermal-physics.einstein-solid)里，振子的一份能量是$h\nu$，每一级只有一个状态。那里当作模型的设定，现在证明了。

等间隔是谐振子的特点。:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）里，越往上隔得越开，氢原子越往上越密。能级怎样排，看的是势能的形状。

边界情况：$E$取别的值时，方程也有解。只是每个不恒为 0 的解，都至少在一头飞涨，不是定态。直接解方程来看这件事，见[量子谐振子：级数解法](lesson:physics.quantum-mechanics.oscillator-series)。

### 归一化的一套波函数

$\hat a_+^n\psi_0$还没有:term[归一化]{id="physics.quantum-mechanics.normalization"}。前面该乘多少，不必去算积分。

::anchor{id="thm-ladder-coefficients"}
定理：规定${\psi_n=\frac1{\sqrt{n!}}\hat a_+^n\psi_0}$，${n=0,1,2,\dots}$。它们都取实数值，已经归一化，两两正交。而且${\hat a_+\psi_n=\sqrt{n+1}\,\psi_{n+1}}$。往下降，${n\ge1}$时${\hat a_-\psi_n=\sqrt n\,\psi_{n-1}}$，最低一级${\hat a_-\psi_0=0}$。

:::proof
**证明思路**：$\psi_0$取实数值，$\hat a_+$又不把实函数变成复函数，所以$\psi_n$都取实数值。能量各不相同，由[定态正交的定理](lesson:physics.quantum-mechanics.stationary-states#thm-stationary-orthogonal)，它们两两正交（orthogonal）。

升的式子就是规定本身：${\hat a_+\psi_n=\frac1{\sqrt{n!}}\hat a_+^{n+1}\psi_0=\sqrt{n+1}\,\psi_{n+1}}$。

降的式子由${\hat a_-\hat a_+=\frac{\hat H}{\hbar\omega}+\frac12}$得到。$\psi_{n-1}$的能量是$\bigl(n-\frac12\bigr)\hbar\omega$，所以

$$
\hat a_-\psi_n=\frac1{\sqrt n}\,\hat a_-\hat a_+\psi_{n-1}=\frac1{\sqrt n}\,n\,\psi_{n-1}=\sqrt n\,\psi_{n-1} .
$$

剩下归一化。要证的是${\int|\hat a_+\psi_n|^2\,\dd x=(n+1)\int|\psi_n|^2\,\dd x}$。办法是用分部积分（integration by parts），把左边的一个$\hat a_+$搬到另一边，变成$\hat a_-$，再用同一个乘积式。完整的证明是第 5 题（1）（2）。
:::

读法：升一次、降一次，除了换级，还多出一个倍数。升到第$n+1$级，倍数是$\sqrt{n+1}$。从第$n$级往下降，倍数是$\sqrt n$。两种情形里，根号下都是较高那一级的编号。

拿${n=1}$试一试。${\ell\psi_0'=-\frac x\ell\psi_0}$，所以

$$
\psi_1=\hat a_+\psi_0=\frac1{\sqrt2}\Bigl(\frac x\ell\psi_0-\ell\psi_0'\Bigr)=\sqrt2\,\frac x\ell\,\psi_0 .
$$

它在正中间是 0，左边是负的，右边是正的。

再往上，都是多项式乘$\psi_0$。设$P(x)$是$n$次多项式，照乘积的求导法则算，

$$
\hat a_+(P\psi_0)=\frac1{\sqrt2}\Bigl(\frac{2x}\ell P-\ell P'\Bigr)\psi_0 .
$$

括号里是$n+1$次多项式。所以$\psi_n$是$n$次多项式乘$\psi_0$。这些多项式有现成的写法，叫厄米多项式（Hermite polynomials），见[量子谐振子：级数解法](lesson:physics.quantum-mechanics.oscillator-series)。

这个形状有一个好处。钟形降得比任何一次方涨得都快，所以$\psi_n$和它的导数，乘上$x$的几次方，在远处都趋于 0。对它们分部积分，两端的项总是 0。

### 停不下来，是因为什么

::anchor{id="def-zero-point-energy"}
设粒子的势能有最小值$V_{\min}$，粒子又有能量最低的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，它是:term[束缚态]{id="physics.quantum-mechanics.bound-state"}。这个最低的能量比$V_{\min}$高出的那一份，叫作:term[零点能]{id="physics.quantum-mechanics.zero-point-energy"}（zero-point energy）。角频率为$\omega$、频率为$\nu$的:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}，零点能是${\frac12\hbar\omega=\frac12h\nu}$。

读法：把能量能拿走的全拿走，剩下的那一份。名字里的「零点」指:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}，不指势能的零点。

为什么从$V_{\min}$量起：势能的零点可以随便选，整条曲线抬高，能量也跟着抬高。两者之差才和选法无关。它一定大于 0，因为束缚态的能量[总高于$V_{\min}$](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)。

边界情况：:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}的阱底是 0，零点能就是$E_1$，不带$\frac12$。处处${V=0}$、又没有墙时，没有束缚态，也就说不上零点能。

谐振子的这半份从哪里来？从算式看，它就是乘开时多出的$\frac12$，来自${\comm{\hat x}{\hat p}=i\hbar}$。两者要是对易，$\hat H$就正好是$\hbar\omega\,\hat a_+\hat a_-$。满足${\hat a_-\psi=0}$的状态，能量就是 0。

再换一条路，直接看能量由哪两部分组成。这一次不限于定态。

::anchor{id="thm-oscillator-minimum"}
定理：设$\psi$是任意一个:term[够好的波函数]{id="physics.quantum-mechanics.well-behaved-wave-function"}，$\expval K$、$\expval V$是它的动能和谐振子势能的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）。那么${\expval K+\expval V=\frac12\hbar\omega+\frac12\hbar\omega\int\Bigl|\ell\psi'+\frac x\ell\psi\Bigr|^2\dd x\ge\frac12\hbar\omega}$。取等号，当且仅当$\psi$是$\psi_0$乘一个常数相位。

:::proof
**证明**：把势能写成${\frac12\hbar\omega\cdot\frac{x^2}{\ell^2}}$，把$\frac{\hbar^2}{2m}$写成$\frac12\hbar\omega\,\ell^2$，就有

$$
\expval K+\expval V=\frac12\hbar\omega\int\Bigl(\ell^2|\psi'|^2+\frac{x^2}{\ell^2}|\psi|^2\Bigr)\dd x .
$$

$\psi$是够好的，在远处，它和它的导数，模都不超过$\frac C{x^2}$。所以这个积分收敛。再把右边凑成平方。展开

$$
\Bigl|\ell\psi'+\frac x\ell\psi\Bigr|^2=\ell^2|\psi'|^2+\frac{x^2}{\ell^2}|\psi|^2+x\bigl(|\psi|^2\bigr)' .
$$

最后一项用分部积分。$\psi$有尖角时逐段做，$x|\psi|^2$处处连续，中间各点抵消。在远处，${|x||\psi|^2\le\frac{C^2}{|x|^3}}$，端点项趋于 0：

$$
\int x\bigl(|\psi|^2\bigr)'\,\dd x=-\int|\psi|^2\,\dd x=-1 .
$$

所以平方项的积分，等于括号里那两项的积分减去 1。移项，乘上$\frac12\hbar\omega$，就是要证的式子。

取等号时，平方项的积分是 0，所以每一段上都有${\ell\psi'+\frac x\ell\psi=0}$。这正是${\hat a_-\psi=0}$，每一段上${\psi=Ce^{-x^2/(2\ell^2)}}$。$\psi$又处处连续，各段的$C$相同，所以它是$\psi_0$乘一个常数相位。
:::

读法：不管粒子处在什么状态，动能和势能的平均值加起来，不会低于$\frac12\hbar\omega$。

要紧的是那个$-1$。换什么形状，它都不变，所以动能、势能不能一起压到 0。它和${\comm{\hat x}{\hat p}=i\hbar}$出自同一处，都来自$x$乘函数再求导时多出的那一项。

用钟形来看，更清楚。先看$\psi_0$本身，${\expval V=\frac12m\omega^2\cdot\frac{\ell^2}2=\frac14\hbar\omega}$。总和是$\frac12\hbar\omega$，剩下的一半就是$\expval K$。

现在把$\psi_0$横向拉宽到$s$倍，再:term[归一化]{id="physics.quantum-mechanics.normalization"}。$\expval{x^2}$变成$s^2$倍，斜率的平方平均起来变成$\frac1{s^2}$倍，所以

$$
\expval V=\frac{s^2}4\hbar\omega,\qquad \expval K=\frac1{4s^2}\hbar\omega .
$$

想减小势能，就要把粒子挤到谷底，$s$要小。可是挤得越窄，曲线越陡，动能越大。$s$减半，势能剩下四分之一，动能却变成 4 倍，总和从$\frac12\hbar\omega$涨到约$1.06\hbar\omega$。最省的是${s=1}$，两者各占一半。

位置挤得窄，动量就散得宽。这不是谐振子特有的，和势能是什么也无关，对每个:term[波函数]{id="physics.quantum-mechanics.wave-function"}都成立。它叫:term[不确定关系]{id="physics.quantum-mechanics.uncertainty-principle"}（uncertainty principle），准确的说法见[波包与不确定关系](lesson:physics.quantum-mechanics.uncertainty-wave-packets)。

## 几何图像

![一条开口向上的抛物线，标着 V。从抛物线的最低点往上，四条水平虚线一样地隔开，依次标着 E₀ = 0.5 ħω、E₁ = 1.5 ħω、E₂ = 2.5 ħω、E₃ = 3.5 ħω。每条虚线上画着一条曲线，两头都贴回虚线。最下面一条是一个钟形，往上依次穿过虚线一次、两次、三次，都伸到抛物线外面一点。抛物线最低点到最下面的虚线之间有一个双向箭头，标着零点能。右边是一架四级的梯子，和四条虚线一样高，相邻两级之间有一个向上的箭头标着升，一个向下的箭头标着降。最下面一级往下还有一个短箭头，标着再降，恒为 0](ladder.svg)

虚线的高度是能量，按比例画。四条曲线是$\psi_0$到$\psi_3$，各以自己的虚线为横轴，竖直方向的大小只表示$\psi$，不是能量。横向没有标数。

右边的梯子说明:term[升降算符]{id="physics.quantum-mechanics.ladder-operators"}做的事。级与级的高度都是$\hbar\omega$，最低一级离抛物线的谷底是半级。

画出的这四个，从下往上，依次穿过虚线 0、1、2、3 次。一般的规律见[宇称与节点](lesson:physics.quantum-mechanics.parity-and-nodes)。

:::anim{component="function-plot"}
range: { x: [0.3, 2.6], y: [0, 2] }
functions:
  - expr: "1/(4*x^2)"
    label: |
      $\expval K$
  - expr: "x^2/4"
    label: |
      $\expval V$
  - expr: "1/(4*x^2) + x^2/4"
    label: |
      $\expval K+\expval V$
:::

这是把$\psi_0$横向拉宽到$s$倍以后的能量。横轴（图上写作 x）是$s$，纵轴（图上写作 y）是能量，以$\hbar\omega$为单位。

往左，粒子挤在谷底，势能小了，动能猛涨。往右，动能小了，粒子又爬到了抛物线的高处。总和的最低点在${s=1}$，高度是$\frac12$。另两条线正好在它的正下方相交，高度是$\frac14$。

## 例题

### 例 1　一氧化碳的「弹簧」

一氧化碳分子吸收红外光，波数（每厘米里的波长数）是$2143\,\mathrm{cm^{-1}}$。把两个原子的相对运动当作谐振子。求$\hbar\omega$、「弹簧」的劲度系数、:term[零点能]{id="physics.quantum-mechanics.zero-point-energy"}，和:term[基态]{id="physics.quantum-mechanics.ground-state"}里两原子距离的标准差。

碳、氧原子的约化质量（reduced mass）取${\mu=1.1385\times10^{-26}\,\mathrm{kg}}$。

另外有一条已知。设势能是一条抛物线，分子的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）又随两原子的距离按直线变。那么用很弱的红外光照它，一次只会升一级或降一级。

这叫:term[选择定则]{id="physics.quantum-mechanics.selection-rule"}（selection rule），见[原子的辐射跃迁与选择定则](lesson:physics.quantum-mechanics.radiative-transitions)。例题里先当已知用，由来见第 5 题（4）。

**为什么想到这么做**：两个质点只受彼此的力，相对运动就像[一个质量为$\mu$的粒子](lesson:physics.newtonian-mechanics.two-body-problem#thm-two-body)。升一级要的能量是$\hbar\omega$。由:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}（frequency condition），它等于:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的能量，所以光的频率就是分子振动的频率。有了$\omega$，别的都算得出。

**推导**：$\frac1\lambda$就是波数，

$$
\hbar\omega=\frac{hc}\lambda\approx1.240\times10^{-4}\,\mathrm{eV\cdot cm}\times2143\,\mathrm{cm^{-1}}\approx0.266\,\mathrm{eV} .
$$

角频率和劲度系数是

$$
\omega=\frac{2\pi c}\lambda\approx4.04\times10^{14}\,\mathrm{s^{-1}},\qquad k=\mu\omega^2\approx1.86\times10^3\,\mathrm{N/m} .
$$

零点能是${\frac12\hbar\omega\approx0.133\,\mathrm{eV}}$。最后，

$$
\sigma_x=\sqrt{\frac\hbar{2\mu\omega}}\approx3.4\times10^{-12}\,\mathrm m=3.4\,\mathrm{pm} .
$$

这根弹簧并不特别硬。挂上约两千克的东西，它会伸长一厘米，五金店里买得到这样的弹簧。分子振动得这样快，每秒六十四万亿次，是因为原子太轻。

开头的两个问题都有了答案。先看它为什么挑剔。:term[能级]{id="physics.quantum-mechanics.energy-level"}等间隔，一次又只升一级，不论从哪一级升起，要的能量都是$\hbar\omega$。所以只有一种波长合用，就是$\frac1{2143}\,\mathrm{cm}$，约$4.67\,\mu\mathrm m$。

单凭等间隔推不出这一点。从基态也可以想象一次升两级，那就还该吸收波长减半的光。单凭「一次升一级」也不够，间隔要是不等，从各级升起，要的能量就不同。

再看它为什么停不下来。室温下，:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）的能量约$0.026\,\mathrm{eV}$，只有$\hbar\omega$的十分之一。照:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution），三万个分子里约有一个不在基态。这里当已知，见[玻尔兹曼分布与配分函数](lesson:physics.thermal-physics.boltzmann-distribution)。

所以室温下，几乎每个分子的振动都已经在最低一级。再怎么冷，这$0.133\,\mathrm{eV}$也拿不走。两原子的距离仍旧散开约$3\,\mathrm{pm}$，是平均距离$113\,\mathrm{pm}$的百分之三。

真实的分子和这个模型有三处不同：

- 能级的间隔越往上越小，第二个间隔比第一个小约百分之一。把间隔的变化也算进去，能更准地定出$k$和零点能。和那样定出的数比，这里的$k$小百分之二三，零点能小约百分之一。
- 势能不正好是抛物线，电偶极矩也不正好按直线变，所以选择定则只是近似的。一次升两级的吸收也有，只是弱得多。
- 分子还在转动，转动的能量也是一级一级的。所以$4.67\,\mu\mathrm m$附近其实是密密的一排谱线，2143 是这一排的中心。

### 例 2　冷到基态的一片铝膜

2011 年，美国的一个实验组把一片小铝膜的振动冷到接近:term[基态]{id="physics.quantum-mechanics.ground-state"}。膜重约$48\,\mathrm{pg}$（$1\,\mathrm{pg}=10^{-15}\,\mathrm{kg}$），像鼓面一样上下振动，每秒$1.056\times10^7$次。把它当作质量$48\,\mathrm{pg}$的谐振子。

（1）对每个$\psi_n$，求$\expval{x^2}$，再证明${\expval V=\expval K=\frac{E_n}2}$。（2）膜在基态时，位置的标准差是多少？

**为什么想到这么做**：$\psi_n$是多项式乘钟形，直接积分，每个$n$要重算一遍。换成:term[升降算符]{id="physics.quantum-mechanics.ladder-operators"}，它们把$\psi_n$变成别的$\psi$，再用正交，积分就不用算了。

**推导**：（1）把$\hat a_+$和$\hat a_-$的定义相加，$\hat p$抵消，

$$
\hat x=\frac\ell{\sqrt2}\bigl(\hat a_++\hat a_-\bigr),\qquad
\hat x^2=\frac{\ell^2}2\bigl(\hat a_+^2+\hat a_+\hat a_-+\hat a_-\hat a_++\hat a_-^2\bigr) .
$$

作用在$\psi_n$上，再乘$\psi_n$积分。$\hat a_+^2\psi_n$是$\psi_{n+2}$的倍数，和$\psi_n$正交，积分是 0。$\hat a_-^2\psi_n$是$\psi_{n-2}$的倍数，或者恒为 0，积分也是 0。

中间两项合起来，是两个乘积式之和：${\hat a_+\hat a_-+\hat a_-\hat a_+=\frac{2\hat H}{\hbar\omega}}$。它作用在$\psi_n$上，得$(2n+1)\psi_n$。$\psi_n$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，所以

$$
\expval{x^2}=\frac{\ell^2}2(2n+1)=\Bigl(n+\frac12\Bigr)\ell^2 .
$$

代入${\ell^2=\frac\hbar{m\omega}}$，

$$
\expval V=\frac12m\omega^2\expval{x^2}=\frac12\Bigl(n+\frac12\Bigr)\hbar\omega=\frac{E_n}2 .
$$

[束缚态的能量等于$\expval K+\expval V$](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)，所以$\expval K$也是$\frac{E_n}2$。

（2）取${n=0}$，${\expval{x^2}=\frac{\ell^2}2}$。基态的${\expval x=0}$，所以${\sigma_x=\frac\ell{\sqrt2}}$，和前面由正态分布读出的一样。${\omega=2\pi\nu\approx6.635\times10^7\,\mathrm{s^{-1}}}$，

$$
\sigma_x=\sqrt{\frac\hbar{2m\omega}}=\sqrt{\frac{1.0546\times10^{-34}}{2\times4.8\times10^{-14}\times6.635\times10^7}}\,\mathrm m\approx4.07\times10^{-15}\,\mathrm m .
$$

一万亿个左右的原子一起动，铺开的宽度却只有几飞米，两三个质子排起来那么长。$\omega$相同时，东西越重，$\ell$越短。平时看不出位置的这种散开，这是一个原因。

每份$\hbar\omega$只有约$4.4\times10^{-8}\,\mathrm{eV}$。实验里，膜比基态平均只多出约 0.34 份。所以它多半已在基态，有时还在上面几级。

动能和势能各占一半，在经典力学里也成立，说的是一个周期里的平均。这里不同的是：:term[定态]{id="physics.quantum-mechanics.stationary-state"}的概率密度不随时间变，不用对时间取平均，每一刻都各占一半。

## 常见误区

- 「:term[零点能]{id="physics.quantum-mechanics.zero-point-energy"}是:term[热运动]{id="physics.thermal-physics.thermal-motion"}的残余，再冷一些就没有了。」不对。它是最低一级自己的能量，和温度无关。冷却只能把振子从上面的级送到最低一级，再往下没有状态可去。
- 「处在:term[基态]{id="physics.quantum-mechanics.ground-state"}的振子，正以频率$\nu$来回摆动。」基态是:term[定态]{id="physics.quantum-mechanics.stationary-state"}，概率密度一直不变，没有什么在来回摆。「停不下来」说的是平均动能不是 0，位置也不会只在一点上。要看到来回摆动，得把能量不同的定态:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来，见第 6 题。
- 「把$\hat a_+$作用上去，就是给振子加热。」$\hat a_+$是由一个解写出另一个解的办法，不是对振子做的一件事。真的让振子升一级，要有光、有推力，要解含时间的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）。加热也不会只送到某一级，它使许多级各有一点机会。
