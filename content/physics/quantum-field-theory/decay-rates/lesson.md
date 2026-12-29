---
id: physics.quantum-field-theory.decay-rates
title: |
  相互作用和衰变率
goal: |
  会把演化写成编时的级数，用相对论不变的相空间算衰变率，并由此说明带电 π 介子为什么几乎不变成电子。
prerequisites: [physics.quantum-field-theory.dirac-field, physics.quantum-mechanics.fermi-golden-rule]
minutes: 112
summary: |
  衰变率由振幅的平方和末态的多少定，带电 π 介子卡在振幅上。
status: reviewed
---

## 这一节要回答的问题

带电的 π 介子（pion）平均只活 26 纳秒。它可以变成一个 μ 子（muon）加一个中微子（neutrino），也可以变成一个电子加一个中微子。

电子比 μ 子轻得多，变成电子，多出来的能量也多得多，照理更容易。可是停下一万个 π 介子，只有一个变成电子。

1950 年代，先后几个组专门去找，一个也没有找到。刚提出来的弱作用理论说它该有，眼看就要垮。多出来的能量都不要，π 介子到底嫌电子什么？

## 讲解

### 场和场碰在一起，粒子才会变

自由的场里，每个振子各管各的。:term[量子]{id="physics.quantum-field-theory.field-quantum"}（quantum of the field）有几个，就一直是几个。粒子会变成别的，是因为场和场之间有作用。

π 介子变出来的轻子有自旋，算式绕一些。先拿没有自旋的替身把整条路走一遍，回到 π 介子时，只要换掉一个振幅。

先造一个最省事的世界。里面有一种不带电的粒子$\phi$，质量是$M$。还有一种带电的$\chi$，它的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）记作$\bar\chi$。这两种的质量都是$m$，${M>2m}$。

三种都没有自旋，都是:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field）的量子。用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units）。

自由的能量记作$\hat H_0$。再添一份，把三个场在同一点上乘起来：

$$
\hat W=g\int\hat\phi\,\hat\chi^\dagger\hat\chi\,\dd^3x .
$$

$g$是一个小的常数，说这份作用有多强。逐个看这三个场会做什么：

- $\hat\phi$取走一个$\phi$，或者造一个。
- $\hat\chi^\dagger$造一个$\chi$，或者取走一个$\bar\chi$。
- $\hat\chi$取走一个$\chi$，或者造一个$\bar\chi$。

三件事里各挑一件：取走$\phi$，造出$\chi$，造出$\bar\chi$。这就是一次衰变（decay），$\phi$变成了一对。剩下的事是算它多久发生一次。

### 一次一次地代进去

先说好：这一节自己算的数，都只用「碰一次」那一项。碰两次、碰三次的，归[费曼图那一节](lesson:physics.quantum-field-theory.feynman-diagrams)。这里先看清它们排成什么样，才知道扔掉的是什么。

$\hat H_0$让每个状态的相位自己转，这部分没有新东西。照[相互作用绘景](lesson:physics.quantum-mechanics.time-dependent-perturbation#def-interaction-picture)（interaction picture），把它扣掉，状态的变化就只来自$\hat W$。

[系数的方程](lesson:physics.quantum-mechanics.time-dependent-perturbation#thm-coefficient-equations)合成一条：

$$
i\dv{}t\ket{\Psi(t)}=\hat W(t)\ket{\Psi(t)},\qquad\hat W(t)=e^{i\hat H_0t}\,\hat W\,e^{-i\hat H_0t} .
$$

左右两个指数的意思很简单：$\hat W$里的场，照自由时的样子随时间走，${\hat\phi(\vb x)}$换成$\hat\phi(\vb x,t)$。

从 0 时刻的$\ket i$出发，两边积分：

$$
\ket{\Psi(t)}=\ket i-i\int_0^t\hat W(t_1)\ket{\Psi(t_1)}\,\dd t_1 .
$$

右边还有不知道的$\ket{\Psi(t_1)}$。不要紧，它也满足这个式子，只是终点换成$t_1$。代进去：

$$
\ket{\Psi(t)}=\ket i-i\int_0^t\!\hat W(t_1)\,\dd t_1\ket i+(-i)^2\!\int_0^t\!\dd t_1\!\int_0^{t_1}\!\dd t_2\,\hat W(t_1)\hat W(t_2)\ket i+\cdots
$$

第一项什么也没发生，第二项碰了一次，第三项碰了两次。再代，就有三次、四次。

看第三项。里面的积分只到$t_1$，所以$t_2$在先，$t_1$在后。后发生的写在左边，因为算符从右往左作用。

次序要紧吗？拿一本书，绕竖直的轴转 90 度，再绕左右的轴转 90 度。换个次序再做一遍，封面朝的方向不一样。$\hat W$也是这样，不同时刻的一般不对易（commute），不能随便换。

可是积分的上限一层套一层，很不好用。能不能都从 0 积到$t$？

两个时刻画成一个方块，上面的积分只占一半，是${t_1>t_2}$的三角形。另一半是${t_2>t_1}$，那里该写成$\hat W(t_2)\hat W(t_1)$。换个名字，它和前一半是同一个积分。所以

$$
\int_0^t\!\dd t_1\!\int_0^{t_1}\!\dd t_2\,\hat W(t_1)\hat W(t_2)=\frac12\int_0^t\!\dd t_1\!\int_0^t\!\dd t_2\;T\,\hat W(t_1)\hat W(t_2) .
$$

$T$就是一句吩咐：哪个时刻晚，哪个写在左边。[传播子那一节](lesson:physics.quantum-field-theory.propagators#def-propagator)对两个场这样做过，现在推广到许多个。

::anchor{id="def-time-ordering"}
把一串各带时刻的算符，按时刻从晚到早、由左往右重新排好，叫作:term[编时]{id="physics.quantum-field-theory.time-ordering"}（time ordering），记作$T$。排的时候，费米子的场每对调一次，多乘一个$-1$。

读法：先发生的先作用，所以站在最右边。

为什么费米子要变号：它们对调本来就差一个负号。成对拼起来的$\hat W$，搬一次要对调偶数回，负号就看不见了。

边界情况：两个时刻相同时，次序没有说。$\hat W$和它自己对易，写哪样都一样。

::anchor{id="thm-dyson-series"}
**定理（编时的级数）**　设状态空间是有限维的，$\hat W(t)$随时间连续地变。那么满足${i\dv{}t\ket{\Psi(t)}=\hat W(t)\ket{\Psi(t)}}$、从$\ket i$出发的解是${\ket{\Psi(t)}=\sum_{n=0}^\infty\frac{(-i)^n}{n!}\int_0^t\!\dd t_1\cdots\int_0^t\!\dd t_n\,T\,\hat W(t_1)\cdots\hat W(t_n)\ket i}$，常简写成${T\exp\bigl(-i\int_0^t\hat W\,\dd t'\bigr)\ket i}$。

:::proof
**证明**：代$n$次，得到的是${t_1>t_2>\cdots>t_n}$那一块上的积分，前面是$(-i)^n$。整个$n$维方块按次序切成$n!$块。编时以后，每一块换个名字都和这一块相同，所以这一块是整个的$\frac1{n!}$。

设$K$使$\hat W(t)$作用一次，长度至多变为$K$倍。第$n$项就不超过$\frac{(Kt)^n}{n!}$，加起来收敛。逐项求导，每一项给出前一项乘$-i\hat W(t)$，正好满足方程。
:::

读法：什么也没碰，碰一次，碰两次，全部加起来。

$\hat W$在不同时刻都对易时，$T$可以丢掉，那就是普通的指数。

:term[量子场]{id="physics.quantum-field-theory.quantum-field"}（quantum field）的状态有无穷多，上面那个收敛的理由用不上。这里把它当作按$g$的次数一级一级往下算的办法，算到哪一级准，由$g$有多小定。这个级数叫戴森级数（Dyson series），戴森（Freeman Dyson）1949 年拿它把:term[量子电动力学]{id="physics.quantum-field-theory.quantum-electrodynamics"}（quantum electrodynamics）理了一遍。

实验里没有人盯着碰的那一刻。粒子从很远的地方来，跑到很远的地方去，只有头尾两次看得见。

::anchor{id="def-s-matrix"}
从碰以前很久到碰过以后很久，把前后两个状态连起来的算符${\hat S=T\exp\bigl(-i\int_{-\infty}^\infty\hat W(t)\,\dd t\bigr)}$，叫作:term[散射矩阵]{id="physics.quantum-field-theory.s-matrix"}（scattering matrix）。${\mel f{\hat S}i}$是从$\ket i$出发、最后看到$\ket f$的振幅。

读法：中间发生了什么，一概不问。只要头尾两张照片。

边界情况：π 介子这样会衰变的粒子，等不到「很久以后」，等到那时它早没了。对它，时间要取有限的一段，后面就这样做。

### 在一点上碰头，四维动量就守恒

算$\phi$变成一对，只留碰一次的那一项，也就是$g$的一次方。衰变以前的四维动量（four-momentum）是$P$，造出的两个是$p_1$、$p_2$。

单粒子的状态，照[箱子放大以后的取法](lesson:physics.quantum-field-theory.scalar-field-quantization#def-continuum-normalization)，乘着$\sqrt{2E}$。这样取的好处现在看得见：场取走一个粒子，正好留下$e^{-iP\cdot x}$。造一个粒子，留下$e^{+ip\cdot x}$。

前面一个多余的数也没有。三个场各出一个指数，乘在一起，对整个时空积分：

$$
\mel f{(\hat S-1)}i=-ig\int\dd^4x\;e^{-i(P-p_1-p_2)\cdot x}=-ig\,(2\pi)^4\delta^4(P-p_1-p_2) .
$$

右边是四个$\delta$函数相乘，能量一个，动量三个。守恒没有另外规定，它自己出来了。

为什么？$\hat W$在每一处、每一刻都一样，所以每一点都贡献一份，大小相同，只是相位不同。${P=p_1+p_2}$时相位处处相同，加得起来。对不上时，转来转去，抵消干净。

凡是作用写在一点上、处处相同的，都有这个因子。把它拿出去，剩下的才是要算的。

::anchor{id="def-invariant-amplitude"}
单粒子态都乘$\sqrt{2E}$，$P_i$、$P_f$是始、末总的四维动量。写成${\mel f{(\hat S-1)}i=i(2\pi)^4\delta^4(P_i-P_f)\,\mathcal M}$，这样定出的$\mathcal M$叫作:term[不变振幅]{id="physics.quantum-field-theory.invariant-amplitude"}（invariant amplitude）。

读法：除去「守恒」这件人人都有的事，$\mathcal M$说这一个过程自己有多容易。

为什么叫不变：两边别的因子换惯性系都不变，所以没有自旋的粒子，$\mathcal M$也不变。有自旋时，把各种自旋的$|\mathcal M|^2$加起来，和不变。

在这个小世界里，${\mathcal M=-g}$，是一个常数。

碰两次的那些项里，会出现$\phi$变成一对又变回来，还有一个粒子放出$\phi$、另一个收下。算它们要把许多场的乘积理清楚，这里不算。

### δ 函数的平方是什么

要机会，就得把振幅平方。可是振幅里有一个$\delta$函数，它的平方是什么？在守恒的地方，是无穷大乘无穷大。

毛病不在式子，在问法。我们把空间取成无穷大，时间也取成无穷长，再问「一共发生了多少次」。到处都能发生，永远都在发生，答案当然是无穷大。

所以退回去：箱子体积是$V$，时间只有$t$这么长。先平方，再放大。

**空间。** 箱子里的动量是一格一格的。对箱子积分，得数只有两种：动量对得上是$V$，对不上是 0。平方以后，对得上的是$V^2$。

两个$V$，各说一件事。一个说动量守恒，箱子放大时变成$(2\pi)^3\delta^3$。另一个就是体积，它说「处处都能发生」。

**时间。** 记${\Delta=E_f-E_i}$。从 0 积到$t$，再平方：

$$
\Bigl|\int_0^te^{i\Delta t'}\,\dd t'\Bigr|^2=\frac{4\sin^2(\Delta t/2)}{\Delta^2} .
$$

这个峰是老相识，推[黄金规则](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule)（golden rule）时一模一样。它高$t^2$，宽约$\frac{2\pi}t$，面积正好是$2\pi t$。

时间加倍，面积也加倍。所以$t$大了，它就是$t$乘上$2\pi\delta(\Delta)$。这个$t$说的是「一直都能发生」，和刚才的体积是一样的意思。

放在一起看：

| | 振幅里 | 平方以后 |
| --- | --- | --- |
| 空间 | $(2\pi)^3\delta^3$ | $V$乘$(2\pi)^3\delta^3$ |
| 时间 | $2\pi\delta$ | $t$乘$2\pi\delta$ |

平方以后，$\delta$函数还是一个，照旧管守恒。多出来的是$V$和$t$。除以$t$，就是单位时间里的机会。$V$会和归一化里的$V$约掉。

$t$取多长？要长到峰里$|\mathcal M|^2$和末态的密度几乎不变，又要短到粒子大多还没有衰变。这正是[黄金规则的时间窗口](lesson:physics.quantum-mechanics.fermi-golden-rule#def-golden-rule-window)。

拿 π 介子看看。它变成 μ 子时放出 34 MeV，所以$t$要比${\frac h{34\,\mathrm{MeV}}\approx1.2\times10^{-22}\,\mathrm s}$长得多。它的平均寿命（mean lifetime）是$2.6\times10^{-8}\,\mathrm s$，$t$要比这短得多。中间隔着十四个数量级，挑当中的一个，误差就小得看不见。

### 三种归一化，一张表

π 介子变成电子，能走的路到底多出多少？要回答，得会数末态，现在就差这一步。麻烦在于，单粒子的状态，站里已经用过三种大小。列出来：

| | 箱子里 | [动量空间那一节](lesson:physics.quantum-mechanics.momentum-space#def-delta-normalization-3d) | 这里 |
| --- | --- | --- | --- |
| ${\braket{\vb p}{\vb p'}}$ | $\delta_{\vb p\vb p'}$ | $\delta^3(\vb p-\vb p')$ | $2E(2\pi)^3\delta^3(\vb p-\vb p')$ |
| 每单位体积有几个 | $\frac1V$ | $\frac1{(2\pi)^3}$ | $2E$ |
| 场取走它，留下 | $\frac1{\sqrt{2EV}}e^{-ip\cdot x}$ | $\frac1{\sqrt{(2\pi)^32E}}e^{-ip\cdot x}$ | $e^{-ip\cdot x}$ |
| 把末态数一遍 | $\sum_{\vb p}$，即$\int\frac{V\dd^3p}{(2\pi)^3}$ | $\int\dd^3p$ | $\int\frac{\dd^3p}{(2\pi)^32E}$ |

每一列自己配成一套。状态写大了，数末态时就少算同样多，乘起来都一样。只要不把两列混着用，挑哪一列，算出来的快慢都是同一个数。

挑最右一列，因为$\frac{\dd^3p}{(2\pi)^32E}$[换惯性系不变](lesson:physics.quantum-field-theory.propagators#thm-invariant-measure)，不必再问站在哪里数。每个末态粒子一份，乘上守恒的$\delta$函数：

::anchor{id="def-invariant-phase-space"}
总四维动量是$P$，末态有$n$个粒子，四维动量是${p_1,\dots,p_n}$，能量是${E_1,\dots,E_n}$。${\dd\Phi_n=(2\pi)^4\delta^4(P-p_1-\cdots-p_n)\prod_{j=1}^n\frac{\dd^3p_j}{(2\pi)^32E_j}}$叫作:term[不变相空间]{id="physics.quantum-field-theory.invariant-phase-space"}（Lorentz-invariant phase space）的一小份。

读法：在守恒许可的范围里，末态有多少种分法。

边界情况：分析力学把坐标、动量合起来，叫作:term[相空间]{id="physics.analytical-mechanics.phase-space"}（phase space）。那不是一回事，那里没有$2E$，也没有$\delta$函数。

放出的能量刚好是 0 时，粒子都得停在原地，没有别的分法，总的$\Phi_n$就缩成 0。

::anchor{id="thm-decay-rate"}
**定理（衰变率）**　质量是$M$的粒子，作用很弱，只算到最低的一次，时间取在黄金规则的时间窗口里。它变成某一组$n$个互不相同的粒子，:term[不变振幅]{id="physics.quantum-field-theory.invariant-amplitude"}是$\mathcal M$。粒子的能量是$E$时，单位时间里衰变的机会叫作衰变率（decay rate），是${\frac1{2E}\int|\mathcal M|^2\,\dd\Phi_n}$。粒子静止时，这个数记作${\Gamma=\frac1{2M}\int|\mathcal M|^2\,\dd\Phi_n}$。

:::proof
**证明**：在箱子里算，照上表第一列。始态和每个末态粒子各出一个$\frac1{\sqrt{2EV}}$，$\int\dd^3x$出一个$V$。所以动量对得上时，$\hat W$的矩阵元大小是

$$
|W_{fi}|=\frac V{\sqrt{2EV}}\prod_{j=1}^n\frac1{\sqrt{2E_jV}}\;|\mathcal M| .
$$

黄金规则说，单位时间里的机会是${2\pi|W_{fi}|^2}$，对末态求和，能量上带一个$\delta$函数。总动量由$n-1$个动量定下最后一个，所以只对$n-1$个求和，每个出一个$\frac{V\dd^3p_j}{(2\pi)^3}$。

数一数$V$。矩阵元的平方里是$V^2$除以$V^{n+1}$，求和出$V^{n-1}$。乘起来正好没有了。

最后一个动量也写成积分，用$(2\pi)^3\delta^3$把它定住。它和能量上的$2\pi\delta$合成$(2\pi)^4\delta^4$。剩下的每个粒子一份$\frac{\dd^3p_j}{(2\pi)^32E_j}$，前面是$\frac1{2E}$。
:::

读法：一个粒子衰变得多快，看两样。$|\mathcal M|^2$说每条路有多好走，$\Phi_n$说有多少条路。

用的时候记住几条：

- :term[自然单位]{id="physics.quantum-field-theory.natural-units"}里，$\Gamma$又是速率又是[能级宽度](lesson:physics.quantum-mechanics.fermi-golden-rule#def-level-width)（level width）。平均寿命是$\frac1\Gamma$，换回秒就是$\frac\hbar\Gamma$。
- 好几条路都能走时，速率相加，寿命由总的$\Gamma$定。
- 末态有$k$个一模一样的，对调以后还是同一个末态，要除以$k!$。
- 不去量末态的自旋，就把各种自旋加起来。始态有自旋又没有挑过，就取平均。

那个$\frac1{2E}$不是摆设。积分里的$|\mathcal M|^2$和$\dd\Phi_n$，换惯性系都不变。所以飞着的粒子，速率是静止时的$\frac ME$倍，寿命长到$\frac EM$倍。这正是$\gamma$，[时间延缓](lesson:physics.special-relativity.time-dilation#thm-time-dilation)（time dilation）自己跑了出来。

### 两个末态粒子

末态只有两个时，能量、动量把一切都定死，剩下能变的只有方向。积分一步就做完。

::anchor{id="thm-two-body-rate"}
**定理（两体衰变率）**　静止的粒子，质量是$M$，变成两个不同的粒子，$M$大于它们的质量之和。两个动量的大小都是$|\vb p|$，$|\mathcal M|^2$和方向无关。那么${\Gamma=\frac{|\vb p|}{8\pi M^2}\,|\mathcal M|^2}$。

:::proof
**证明**：$\delta^3$定下${\vb p_2=-\vb p_1}$。剩下$\vb p_1$，换成球坐标，记${p=|\vb p_1|}$：

$$
\int\dd\Phi_2=\int\frac{4\pi p^2\,\dd p}{(2\pi)^3\,2E_1\,2E_2}\;2\pi\,\delta(M-E_1-E_2) .
$$

由${E_j^2=p^2+m_j^2}$，${\dv{}p(E_1+E_2)=\frac p{E_1}+\frac p{E_2}=\frac{pM}{E_1E_2}}$，最后一步用了${E_1+E_2=M}$。照$\delta$函数换变量，要除以它，得${\frac{4\pi p^2}{(2\pi)^2\,4E_1E_2}\cdot\frac{E_1E_2}{pM}=\frac p{4\pi M}}$。乘上$\frac{|\mathcal M|^2}{2M}$就是结论。
:::

读法：$\mathcal M$不变时，飞得越快，路越多，衰变越快。

$|\vb p|$由三个质量定，[相对论碰撞那一节](lesson:physics.special-relativity.relativistic-collisions#thm-two-body-decay)算过。一个产物质量是$m$、另一个没有质量时，${|\vb p|=\frac{M^2-m^2}{2M}}$。

小世界里，${\Gamma=\frac{g^2|\vb p|}{8\pi M^2}}$。${M=2m}$时，${|\vb p|=0}$，$\Gamma$也是 0：能量刚够，没有地方可去。

### π 介子嫌电子什么

照这个式子，变成电子时$|\vb p|$是 69.8 MeV，变成 μ 子时只有 29.8 MeV。电子的路多。那么卡住它的，只能是$\mathcal M$。

1957 年，吴健雄等人的实验说明，弱作用（weak interaction）不认空间反射。[对称性那一节](lesson:physics.quantum-mechanics.symmetries)第 7 题讲过，这里只用结论。

电子、μ 子和中微子合称轻子（lepton）。后来弄清楚，在这一类弱作用里，轻子只有左手的两个分量$\psi_L$参加。这一条当已知。

看${\pi^-\to\ell^-+\bar\nu}$，$\ell$代表电子或 μ 子，$\bar\nu$是反中微子（antineutrino）。π 介子的自旋是 0，静止时，能写出的作用是

$$
\hat W=C\int(\partial_t\hat\pi)\;\hat\ell_L^\dagger\,\hat\nu_L\,\dd^3x+(\text{共轭}) .
$$

$C$是同一个常数，弱作用对电子和 μ 子一视同仁。

为什么要对时间求一次导，不直接写$\hat\pi\,\hat\ell_L^\dagger\hat\nu_L$？因为$\hat\ell_L^\dagger\hat\nu_L$是一个四维矢量的时间分量，单独写不合相对论，要拿另一个四维矢量来配。π 介子没有自旋，手里现成的只有它的四个偏导数。

所以动起来的 π 介子，还有对空间求导的三项。静止时那三项是 0，只剩对时间的这一项。

这个导数不改变电子和 μ 子的比较，它对两边都给出同一个$m_\pi$。

先看自旋。取飞行的那条直线作轴。两个产物背对背，轨道角动量沿这条线没有分量。总的又是 0，所以两个自旋沿这条线必须相反。

反中微子几乎没有质量，当作 0。[狄拉克场](lesson:physics.quantum-field-theory.dirac-field#def-dirac-field)里，:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}的左手一份是$\sqrt{E-\boldsymbol\sigma\cdot\vb p}\,\eta$。没有质量时${E=|\vb p|}$，所以只有${\boldsymbol\sigma\cdot\vb p\,\eta=-|\vb p|\,\eta}$的那一种不为 0。

光看$\eta$，它像是逆着运动。可是反粒子的编号是反的。以它飞的方向为上，$\eta$朝下，自旋就朝上。所以这个反中微子的自旋，顺着自己的运动方向。

于是另一个也定了：$\ell^-$往反方向飞，自旋也反过来，所以也顺着自己的运动方向。

糟就糟在这里。左手的电子，自旋偏爱逆着运动。没有质量的，只能逆着。π 介子却逼它顺着。

有质量的还有一线机会。自旋顺着运动时，[平面波](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-plane-waves)左手一份的大小是$\sqrt{E-|\vb p|}$，平方以后在全部$2E$里占

$$
\frac{E-|\vb p|}{2E}=\frac12(1-v) .
$$

洛伦兹群的表示[第 3 题](lesson:math.representation-theory.lorentz-representations)由推进算过同一个数。越快，这一份越小。电子轻，飞得快，偏偏最吃亏。

::anchor{id="thm-helicity-suppression"}
**定理（质量的代价）**　自旋是 0、质量是$m_\pi$的静止粒子，经上面那种只碰左手分量的作用，变成质量是$m$的带电轻子和没有质量的反中微子，${0\le m<m_\pi}$。那么${|\mathcal M|^2=2C^2m_\pi m^2|\vb p|}$，${\Gamma=\frac{C^2m^2|\vb p|^2}{4\pi m_\pi}}$，其中${|\vb p|=\frac{m_\pi^2-m^2}{2m_\pi}}$。

:::proof
**证明**：$\partial_t$作用在$e^{-im_\pi t}$上，给出$m_\pi$。轻子左手一份的平方是$E-|\vb p|$。反中微子的是${E_\nu+|\vb p|=2|\vb p|}$。

两个自旋沿同一条轴正好配上，${|\xi^\dagger\eta|=1}$。乘起来，${|\mathcal M|^2=C^2m_\pi^2\,(E-|\vb p|)\,2|\vb p|}$。

能量守恒说${E+|\vb p|=m_\pi}$，又有${(E+|\vb p|)(E-|\vb p|)=m^2}$，所以

$$
E-|\vb p|=\frac{m^2}{m_\pi} .
$$

代回去就是$|\mathcal M|^2$，再用两体衰变率。别的自旋取法，振幅都是 0。
:::

读法：速率里有一个轻子质量的平方。电子的质量是 μ 子的二百分之一，这一项就差了四万多倍。它多出来的那些路，远远补不回来。

边界情况：重也不是越重越好。$m$接近$m_\pi$时，$|\vb p|$缩到 0，速率又掉下去。最快的在${m=\frac{m_\pi}{\sqrt3}\approx81\,\mathrm{MeV}}$，μ 子离它不远。

所以 π 介子不是嫌电子轻，是嫌它太快。弱作用要左手的，角动量守恒要自旋顺着飞的，电子快到几乎不能两样都占。

### 只看单位，看出五次方

别的弱衰变，多半没有这道坎。那时快慢由什么定？有一条，不用积分就看得出来。

μ 子变成一个电子、一个中微子、一个反中微子。四种粒子都是费米子，:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}（Dirac field）有四个，写在一点上：

$$
\hat W=G\int(\text{四个场相乘})\,\dd^3x .
$$

数单位。:term[自然单位]{id="physics.quantum-field-theory.natural-units"}里，长度是能量的倒数。$\int\psi^\dagger\psi\,\dd^3x$是个数，没有单位，所以每个$\psi$是能量的$\frac32$次方，四个是 6 次方。

左边的$\hat W$是能量，1 次方。右边的积分占去$-3$次方。两边要一样，$G$就得是能量的$-2$次方。

$\Gamma$正比于振幅的平方，也就是$G^2$，这是$-4$次方。$\Gamma$自己是能量，1 次方。差的 5 次方，得由别的量补上。

::anchor{id="thm-fifth-power"}
**定理（五次方）**　设静止的粒子衰变，只由一个常数$G$的作用在最低的一次引起，$G$的单位是能量的$-2$次方。衰变的粒子质量是$m$，产物的质量都略去不计，没有别的带单位的量。那么${\Gamma=c\,G^2m^5}$，$c$是没有单位的常数。

读法：质量加倍，活的时间缩到三十二分之一。

对 μ 子，$c$算出来是$\frac1{192\pi^3}$，要做三体的积分，这里不推。代进通用的${G=1.1664\times10^{-5}\,\mathrm{GeV^{-2}}}$，寿命是 2.187 微秒。

量到的是 2.197 微秒。差的千分之五，主要来自光子的修正，电子质量的那一份小得多。不过这算不上检验，因为$G$就是拿 μ 子的寿命定出来的。要检验，得换一种粒子。

中子放出电子和反中微子，用的是同一个$G$。它比质子只重 1.293 MeV，能用的就是这一点。μ 子能用的是 105.7 MeV，约是它的 82 倍，五次方是$3.6\times10^9$倍。

μ 子活 2.2 微秒，那么中子该活约八千秒。真的约是 880 秒。隔着九个数量级，只差 9 倍。

剩下的 9 倍有来头，两样东西一推一拉。中子衰变时，边上还留着一个重的质子。它几乎不分走能量，$c$就不是同一个数，约是 μ 子的 18 倍。

电子的质量和 1.293 MeV 相比又略不得，把速率压掉一半多。两样合起来是八倍多，剩下的一点来自质子的电场和光子。

1933 年，加拿大的萨金特（Bernice Weldon Sargent）画过一张对数图，横竖是电子的最大能量和衰变的快慢。各种放射性核的点，多半落在两条线附近，也有几个不合群的。第二年费米的理论出来，这张图就是最早支持它的证据之一。

## 几何图像

![左边是一个正方形，横轴是 t₂，竖轴是 t₁，都从 0 到 t。虚的对角线从左下到右上，把它分成两个三角形。左上的一半涂了蓝色，写着 t₁ 晚，W(t₁)W(t₂)。右下的一半写着 t₂ 晚，W(t₂)W(t₁)。右边是一条朝右的时间轴，轴上有两个点，先的在左，后的在右。从两个点往下各引一条线，两条线交叉，后的连到左边的 W(后)，先的连到右边的 W(先)](time-square.svg)

图里的$W$不戴帽子。左：反复代入只给出涂色的一半，:term[编时]{id="physics.quantum-field-theory.time-ordering"}把它补成整个方块，再除以 2。右：时间往右走，算符的次序却从右往左，所以两条线交叉。

![上下两行。上面一行，中间的圆点是 π⁻，μ⁻ 朝右飞，反中微子朝左飞，两支运动的箭头一样长。下面各有一支粗的蓝箭头表示自旋，都和自己的运动同向。右边一个长条，左边约三分之一涂蓝，写着 36%。下面一行，电子朝右，反中微子朝左，运动的箭头长得多，自旋箭头照样顺着运动。右边的长条是空的，写着十万分之 1.3，画不出来](pion-spins.svg)

细箭头的长短按动量的比例画。长条是自旋顺着运动时，左手一份占的比例$\frac12(1-v)$。电子得到的动量多，这一份却几乎没有。

## 例题

### 例 1　希格斯粒子和 τ 子有多亲

:term[希格斯粒子]{id="physics.quantum-field-theory.higgs-boson"}（Higgs boson）是什么，见[自发对称破缺和希格斯机制](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking#def-higgs-boson)。这里只当已知：它没有自旋，不带电，质量是$125.2\,\mathrm{GeV}$。它的场$h$每高一点，费米子的质量就按同样的比例多一点：$m$变成$m(1+\frac h{v_0})$。常数${v_0=246.2\,\mathrm{GeV}}$，是从别的实验知道的。

τ 子（tau lepton）是电子、μ 子之外的第三种带电轻子，质量是$1.777\,\mathrm{GeV}$。静止的希格斯粒子变成一对$\tau^+\tau^-$，$\Gamma$是多少？

**为什么想到这么做**：:term[狄拉克场]{id="physics.quantum-field-theory.dirac-field"}（Dirac field）的能量里，质量那一项是$m\hat{\bar\psi}\hat\psi$。这可以从[狄拉克方程](lesson:physics.quantum-field-theory.dirac-equation#def-dirac-equation)（Dirac equation）看出来，把它解成$i\pdv\psi t$等于什么，$m$带着$\gamma^0$。质量一变，多出来的就是作用。末态两个粒子背对背，直接代平面波就行。

**推导**：记${y=\frac m{v_0}}$，作用是${\hat W=y\int\hat h\,\hat{\bar\psi}\hat\psi\,\dd^3x}$，所以${\mathcal M=-y\,\bar u(\vb p)v(-\vb p)}$。照狄拉克场那一节的写法，$\tau^-$的左右两份是$\sqrt{E\mp\boldsymbol\sigma\cdot\vb p}\,\xi$。$\tau^+$往反方向飞，$\vb p$要变号。它的左手一份是$\sqrt{E+\boldsymbol\sigma\cdot\vb p}\,\eta$，右手一份是$-\sqrt{E-\boldsymbol\sigma\cdot\vb p}\,\eta$。

$\gamma^0$把左右对调，所以是左乘右，加上右乘左：

$$
\bar uv=u_L^\dagger v_R+u_R^\dagger v_L=-\xi^\dagger(E-\boldsymbol\sigma\cdot\vb p)\eta+\xi^\dagger(E+\boldsymbol\sigma\cdot\vb p)\eta=2\,\xi^\dagger\,\boldsymbol\sigma\cdot\vb p\,\eta .
$$

两个$E$一减一加，消掉了，只剩动量。两边的自旋各有互相垂直的两种，平方以后全加起来就是迹（trace）。也就是${\sum|\xi^\dagger\boldsymbol\sigma\cdot\vb p\,\eta|^2=\tr(\boldsymbol\sigma\cdot\vb p)^2=2|\vb p|^2}$，所以${\sum|\mathcal M|^2=8y^2|\vb p|^2}$。

每个 τ 子分到一半能量，${|\vb p|=\frac12m_H\beta}$，$\beta$是它的速率。代进两体衰变率：

$$
\Gamma=\frac{|\vb p|}{8\pi m_H^2}\,8y^2|\vb p|^2=\frac{y^2m_H}{8\pi}\,\beta^3 .
$$

${y=0.00722}$，${\beta^3=0.9988}$，得${\Gamma=2.6\times10^{-4}\,\mathrm{GeV}=0.26\,\mathrm{MeV}}$。

理论算出它全部的$\Gamma$加起来约是$4.1\,\mathrm{MeV}$，所以约百分之六变成 τ 子。变成:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）的要再乘 3，因为每种夸克有三份，[量子电动力学的树图](lesson:physics.quantum-field-theory.qed-processes#thm-r-ratio)去数。

**白话**：希格斯粒子跟谁亲近，看谁重。对撞机上量到的次数，和这个数相差在一成左右，误差也约一成。

速率里有三个$\beta$，一个来自路的多少，两个来自振幅。振幅为什么带动量？一个费米子配一个反费米子，空间反射时多一个负号，得靠轨道角动量是 1 补回来。慢的时候，这样的状态不容易造。

### 例 2　一万个里有一个

（1）照讲解的办法，变成电子的和变成 μ 子的，速率之比$R$是多少？取${m_\pi=139.570}$，${m_\mu=105.658}$，${m_e=0.5110}$，都是 MeV。

（2）和实验比。

（3）μ 子随后也会变成电子。混在一起，怎样认出直接从 π 介子来的？

**为什么想到这么做**：$C$和$m_\pi$两边一样，一除就没有了。$C$里藏着 π 介子内部的事，算不准，比值却躲开了它。

**推导**：（1）${\Gamma\propto m^2|\vb p|^2}$，先算动量：

$$
|\vb p_e|=\frac{139.570^2-0.5110^2}{2\times139.570}=69.78\,\mathrm{MeV},\qquad|\vb p_\mu|=29.79\,\mathrm{MeV} .
$$

$$
R=\Bigl(\frac{0.5110\times69.78}{105.658\times29.79}\Bigr)^2=1.283\times10^{-4} .
$$

（2）带电的轻子还和光子（photon）打交道，有时顺带放出一个。这一份对电子和 μ 子不一样大，算上以后$R$少约 3.8%，成了$1.235\times10^{-4}$。这一份修正这里不推。加拿大的 PIENU 实验 2015 年报告

$$
R=(1.2344\pm0.0023\pm0.0019)\times10^{-4} ,
$$

两个误差，一个来自事例有限，一个来自仪器。差不到千分之一，在误差以内。

（3）看能量。两体衰变，电子的能量是定的，约一半的$m_\pi$，$69.8\,\mathrm{MeV}$。μ 子变成三个粒子，电子有多有少，最多是一半的$m_\mu$，$52.8\,\mathrm{MeV}$。高出那一截的，才是要找的。

**白话**：能量给得再足也没有用。电子要想出来，得先有自旋顺着运动的左手那一份，那一份只有十万分之一点三。

这个比值里没有一个调出来的数。它靠三个质量，再靠两句话：弱作用对电子和 μ 子一视同仁，并且只认一只手。光子的那一点修正也算得出来。所以 1950 年代没有找到它，才叫人那样着急，见第 3 题。

## 常见误区

- 「放出的能量越多，衰变就越快。」末态的路多了，振幅却可能变小。带电 π 介子就是反例。五次方那一条，比的是没有别的坎、产物都很轻的衰变。
- 「$\delta$函数的平方是无穷大，后面的数都是凑出来的。」无穷大是因为先取了无穷大的空间和时间。在有限的箱子、有限的时间里，每一步都是有限的数。放大以前先除以时间，体积自己约掉。
- 「$T$乘积只是记号，写不写都一样。」$\hat W$在不同时刻不对易时，次序换了，得数就换了。只有第一次的那一项，里面就一个$\hat W$，才用不着排。
- 「弱作用只认左手，所以造出的电子自旋一定逆着运动。」只对没有质量的才对。有质量的电子，自旋顺着运动时，左手一份很小，却不是 0。静止的$\pi^-$变出的电子，自旋偏偏全是顺着的。
