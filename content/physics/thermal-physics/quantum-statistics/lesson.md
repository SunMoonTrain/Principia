---
id: physics.thermal-physics.quantum-statistics
title: |
  费米-狄拉克分布与玻色-爱因斯坦分布
goal: |
  会由巨正则分布推出费米子和玻色子的平均占据数，并说明它们在高温下都趋于经典分布。
prerequisites: [physics.thermal-physics.grand-canonical, physics.quantum-mechanics.identical-particles, physics.thermal-physics.ideal-gas-partition-function]
minutes: 112
summary: |
  作用不计时，单粒子状态平均占$\frac1{e^{(\varepsilon-\mu)/\kB T}\pm1}$个，费米子取$+$，玻色子取$-$。
status: reviewed
---

## 这一节要回答的问题

氦有两种，氦-3 和氦-4。它们的电子一样，化学上没有分别，原子之间的力也几乎一样。

液态的氦-4 冷到约$2\,\mathrm K$，忽然能毫无阻力地钻过极细的缝。液态的氦-3 要再冷到千分之几开，才会这样。两种原子的差别，只在核里多不多一个中子。一个中子，怎么管得了整瓶液体？

## 讲解

### 换一个系统：不看粒子，看状态

先问这个中子改了什么。[数一数原子里的费米子](lesson:physics.quantum-mechanics.identical-particles#def-spin-statistics)（fermion），氦-4 有六个，是偶数，整个原子是玻色子（boson）。氦-3 少一个，整个原子是费米子。

[占据数定下状态的定理](lesson:physics.quantum-mechanics.identical-particles#thm-occupation-numbers)管的是合在一起的全同粒子（identical particles）。只要报出每个单粒子状态里有几个，整个状态就说清了。这个个数叫占据数（occupation number）。费米子的只能是 0 或 1，玻色子的可以是任何非负整数。

所以要问的是：一瓶气体里，能量是$\varepsilon$的一个状态，平均占几个粒子？

[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function#thm-ideal-gas-partition)绕开了这个问题。那里除以$N!$，只有各个原子占的状态都不同时才正好。气体稀薄时，盯住一个原子，难得有别人和它同占一个状态，摊到每个原子头上错得不多。现在要把它算准。

难处在于粒子总数固定。这个状态多占一个，别处就少一个，各个状态互相牵制。

办法是让气体接上一个:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}（particle reservoir），总数可以变。再换一个系统：不拿一个粒子当系统，拿一个单粒子状态当系统。别的状态合起来，就当它的粒子库。

先拿两个状态试一试，能量是$\varepsilon_1$、$\varepsilon_2$。里面有$n_1$个、$n_2$个粒子时，粒子之间的作用不计，总能量是${n_1\varepsilon_1+n_2\varepsilon_2}$。份量${e^{-(E-\mu N)/\kB T}}$就拆成两个因子，一个只含$n_1$，一个只含$n_2$。所以

$$
\sum_{n_1}\sum_{n_2}e^{-n_1(\varepsilon_1-\mu)/\kB T}\,e^{-n_2(\varepsilon_2-\mu)/\kB T}=\Bigl(\sum_{n_1}e^{-n_1(\varepsilon_1-\mu)/\kB T}\Bigr)\Bigl(\sum_{n_2}e^{-n_2(\varepsilon_2-\mu)/\kB T}\Bigr) .
$$

$n_1$取几，不影响$n_2$能取几，这一步才成立。总数固定时，它就不成立了。

::anchor{id="thm-xi-factorizes"}
**定理（各个状态分开算）**　设一种全同粒子和:term[温度]{id="physics.thermal-physics.temperature"}（temperature）为$T$、:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）为$\mu$的粒子库处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），合:term[巨正则分布]{id="physics.thermal-physics.grand-canonical-distribution"}（grand canonical distribution），粒子之间的相互作用不计，${T>0}$。取单粒子状态空间的一组正交规范基（orthonormal basis），自旋也算在内，一个不漏，每个都有确定的能量，依次是${\varepsilon_1,\varepsilon_2,\dots}$，能量相同的状态逐个列出，这些能量不随占了几个而变，又设单个粒子的:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function）${Z_1=\sum_se^{-\varepsilon_s/\kB T}}$有限，玻色子还要求$\mu$低于每一个$\varepsilon_s$。那么:term[巨配分函数]{id="physics.thermal-physics.grand-partition-function"}（grand partition function）是${\Xi=\prod_s\Xi_s}$，${\Xi_s=\sum_ne^{-n(\varepsilon_s-\mu)/\kB T}}$，费米子的$n$取 0、1，玻色子的$n$取$0,1,2,\dots$。各个状态的占据数互相独立，第$s$个状态里有$n$个的概率是$\frac1{\Xi_s}e^{-n(\varepsilon_s-\mu)/\kB T}$。

:::proof
**证明思路**：一串占据数对应一个:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）。它的能量是${\sum_sn_s\varepsilon_s}$，粒子数是${\sum_sn_s}$，所以:term[吉布斯因子]{id="physics.thermal-physics.gibbs-factor"}（Gibbs factor）是各个状态的因子相乘。

先只留$K$个状态。把${\Xi_1\Xi_2\cdots\Xi_K}$乘开，每一项正好是一串占据数的份量，不多也不少。

再让$K$增大。各项都是正的，换次序不要紧。$Z_1$有限保证乘积趋于有限的数。

某一串占据数的概率，是它的份量除以$\Xi$，也就是各个状态的概率相乘。这就是独立（independence）。
:::

读法：气体有多少个状态，就当作多少个互不相干的小系统。每个小系统只有一个问题：里面有几个粒子。

「作用不计」说的是能量：总能量等于各个粒子的能量之和。粒子仍偶尔碰一碰，在状态之间换来换去，这样才到得了平衡。

边界情况：

- 粒子总数固定时，占据数不独立。两个粒子、两个状态，知道一个里有几个，另一个就定了。
- 作用不能不计时，总能量不是一份一份相加，乘积就拆不开。第 3 题里有一个这样的例子。
- 状态要写全，自旋（spin）也算在内。一个能级（energy level）上自旋有两个取向，就是两个状态，各算各的。

### 费米子：占着的概率

费米子的一个状态，只有空着和占着两个:term[微观态]{id="physics.thermal-physics.microstate"}。空着的份量是 1，占着的份量是$e^{-(\varepsilon-\mu)/\kB T}$。所以${\Xi_s=1+e^{-(\varepsilon-\mu)/\kB T}}$，平均占的个数就是占着的概率：

$$
\frac{e^{-(\varepsilon-\mu)/\kB T}}{1+e^{-(\varepsilon-\mu)/\kB T}}=\frac1{e^{(\varepsilon-\mu)/\kB T}+1} .
$$

[巨正则分布](lesson:physics.thermal-physics.grand-canonical)第 1 题早就算过它。那里是固体表面的一个位置，至多吸住一个气体分子。位置只有一个空当，状态也只有一个空当，算法一模一样。

::anchor{id="thm-fermi-dirac"}
**定理（:term[费米-狄拉克分布]{id="physics.thermal-physics.fermi-dirac-distribution"}，Fermi–Dirac distribution）**　设一种全同的费米子和:term[温度]{id="physics.thermal-physics.temperature"}为$T$、:term[化学势]{id="physics.thermal-physics.chemical-potential"}为$\mu$的:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，粒子之间的作用不计，${T>0}$。能量是$\varepsilon$的一个单粒子状态，平均占的个数是${\langle n\rangle=\frac1{e^{(\varepsilon-\mu)/\kB T}+1}}$，$\varepsilon$和$\mu$从同一个零点算。

读法：$\langle n\rangle$总在 0 和 1 之间，能量越高越小。能量正好等于$\mu$的状态，平均占一半，不管温度是多少。

为什么叫分布：把各个状态按能量排开，它说出粒子怎样分布在上面。1926 年，费米（Enrico Fermi）和狄拉克（Paul Dirac）各自得到它。

温度低时，这条曲线很陡。取定$\mu$，让$T$趋于 0。比$\mu$低的状态，$\langle n\rangle$趋于 1。比$\mu$高的趋于 0。

曲线成了一级台阶，见下面的第二张图。温度升高，台阶的棱角磨圆。受影响的，主要是离$\mu$几个$\kB T$以内的状态。

边界情况：把能量的零点挪低，每个$\varepsilon$都加上同一个数。$\mu$也加上这个数，见[化学势与开放系统](lesson:physics.thermal-physics.chemical-potential)第 7 题。式子里只有${\varepsilon-\mu}$，所以什么也不变。只说「$\mu$是正的」没有意义，要看它和$\varepsilon$的差。

### 玻色子：放几个都行

玻色子的一个状态里，可以有$0,1,2,\dots$个。记${q=e^{-(\varepsilon-\mu)/\kB T}}$，多一个粒子，份量就乘一次$q$。

份量加起来是几何级数（geometric series）${1+q+q^2+\cdots}$。它要${q<1}$才有限，也就是${\mu<\varepsilon}$。这时${\Xi_s=\frac1{1-q}}$。

平均个数由[$\ln\Xi$对$\mu$求导](lesson:physics.thermal-physics.grand-canonical#thm-mean-number)得到。$q$对$\mu$的导数是$\frac q{\kB T}$，所以

$$
\langle n\rangle=-\kB T\pdv{}\mu\ln(1-q)=\frac q{1-q}=\frac1{e^{(\varepsilon-\mu)/\kB T}-1} .
$$

::anchor{id="thm-bose-einstein"}
**定理（:term[玻色-爱因斯坦分布]{id="physics.thermal-physics.bose-einstein-distribution"}，Bose–Einstein distribution）**　设一种全同的玻色子和:term[温度]{id="physics.thermal-physics.temperature"}为$T$、:term[化学势]{id="physics.thermal-physics.chemical-potential"}为$\mu$的:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，粒子之间的作用不计，${T>0}$，$\mu$低于每一个单粒子状态的能量。能量是$\varepsilon$的一个单粒子状态，平均占的个数是${\langle n\rangle=\frac1{e^{(\varepsilon-\mu)/\kB T}-1}}$，$\varepsilon$和$\mu$从同一个零点算。

读法：和费米子的只差一个正负号。${\varepsilon-\mu}$、$T$都相同时，玻色子占得多。能量离$\mu$越近占得越多，没有上限。

名字的来历：1924 年，玻色（Satyendra Nath Bose）为光子（photon）写下这种数法。爱因斯坦（Albert Einstein）随即把它用到原子上。

边界情况：

- $\mu$要低于最低的能级，不是低于平均的能量。它等于或高于某个状态的能量时，那个状态的份量一项也不减小，加起来是无穷大。这时气体和粒子库[到不了平衡](lesson:physics.thermal-physics.grand-canonical#def-grand-partition-function)，会一直收粒子。
- 零点挪动时，最低的能级和$\mu$一起挪，「谁低于谁」不变。把最低的能级取作 0，这个条件就是${\mu<0}$。
- ${\varepsilon-\mu}$比$\kB T$小得多时，分母约是$\frac{\varepsilon-\mu}{\kB T}$。这时${\langle n\rangle\approx\frac{\kB T}{\varepsilon-\mu}}$，是一个很大的数。

### 早就见过的$\frac1{e^x-1}$

这个式子已经出现过几次。[爱因斯坦固体](lesson:physics.thermal-physics.einstein-solid#thm-oscillator-mean-energy)里，频率为$\nu$的振子，平均有$\frac1{e^{h\nu/\kB T}-1}$份能量。[黑体辐射与普朗克定律](lesson:physics.thermal-physics.blackbody-radiation#thm-planck-law)说，空腔里的一个模式（mode），平均也有这么多个光子。那里还说：「这个式子以后还会看到。」

现在看得出为什么。这种振子的能级间隔都相等，有$n$份能量时，能量是$nh\nu$。这和「能量是$h\nu$的一个状态里有$n$个玻色子」是同一张清单，份量也相同。所以它就是${\varepsilon=h\nu}$、${\mu=0}$的:term[玻色-爱因斯坦分布]{id="physics.thermal-physics.bose-einstein-distribution"}。

:term[化学势]{id="physics.thermal-physics.chemical-potential"}为什么是 0：光子会被腔壁吸收，又会发出来，个数不守恒。理由写在[光子气体的那条定理](lesson:physics.thermal-physics.photon-gas#thm-photon-thermodynamics)里。瓶里的原子不会凭空多出来，它们的$\mu$一般不是 0。

### 化学势由粒子数定

一瓶原子没有接着谁，给定的是总数，不是$\mu$。那么$\mu$该取多少？

::anchor{id="thm-mu-from-number"}
**定理（由粒子数定$\mu$）**　设作用不计的一种全同粒子处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，:term[温度]{id="physics.thermal-physics.temperature"}$T$取定，${T>0}$，单粒子状态取一组正交规范基，有无穷多个，每个都有确定的能量，依次是${\varepsilon_1,\varepsilon_2,\dots}$，$\sum_se^{-\varepsilon_s/\kB T}$有限。费米子取:term[费米-狄拉克分布]{id="physics.thermal-physics.fermi-dirac-distribution"}，玻色子取:term[玻色-爱因斯坦分布]{id="physics.thermal-physics.bose-einstein-distribution"}。那么平均粒子数${N=\sum_s\langle n_s\rangle}$随:term[化学势]{id="physics.thermal-physics.chemical-potential"}$\mu$连续、严格地增大。任给一个正数$N$，恰好有一个$\mu$合得上，玻色子的这个$\mu$低于最低的能级。

:::proof
**证明思路**：每个$\langle n_s\rangle$都随$\mu$连续、严格地增大。$\mu$不超过某个数时，各项不超过一个收敛级数的项，所以和也连续。

$\mu$趋于负无穷，$N$趋于 0。费米子的$\mu$趋于正无穷，每一项都趋于 1，项数无穷，$N$没有上限。玻色子的$\mu$靠近最低的能级，单那一个状态就没有上限。中间的每个值都取得到，而且只取一次。
:::

读法：往瓶里加原子，$\mu$就升高。温度、体积、个数说定了，$\mu$就定了，不能再另外规定。

边界情况：状态只有有限个时，费米子的平均粒子数总小于状态的个数。给定的$N$等于或超过这个个数，就没有$\mu$合得上。

可是瓶里的总数并不变，凭什么用粒子数会变的算法？[巨正则分布](lesson:physics.thermal-physics.grand-canonical)第 8 题答过：总数虽说能变，起伏和总数比小得可以不计。所以大系统的压强、能量几乎没有差别。

这里可以把起伏说准。总数很大，又没有哪个状态独自装走总数里可观的一份，总数的相对起伏就很小，证明见第 5 题。只要总数很大，费米子就总是这样。玻色子冷到某个程度，后一个条件会不成立，见[玻色-爱因斯坦凝聚](lesson:physics.thermal-physics.bose-einstein-condensation)。

### 平均占得少，两种就没有分别

拿几个数比一比。中间一列是$e^{-(\varepsilon-\mu)/\kB T}$，也就是:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution）的样子。

| $\frac{\varepsilon-\mu}{\kB T}$ | 费米子 | $e^{-(\varepsilon-\mu)/\kB T}$ | 玻色子 |
| --- | --- | --- | --- |
| 1 | 0.269 | 0.368 | 0.582 |
| 2 | 0.119 | 0.135 | 0.157 |
| 5 | 0.00669 | 0.00674 | 0.00678 |

第一行差得远，到第三行，三个数相差不到百分之二。分母里的$\pm1$和一个大数加在一起，就看不出来了。

::anchor{id="thm-classical-limit"}
**定理（经典极限）**　设作用不计的一种全同粒子和:term[温度]{id="physics.thermal-physics.temperature"}为$T$、:term[化学势]{id="physics.thermal-physics.chemical-potential"}为$\mu$的:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，${T>0}$。单粒子状态取一组正交规范基，每个都有确定的能量$\varepsilon_s$，${Z_1=\sum_se^{-\varepsilon_s/\kB T}}$有限。如果${e^{(\varepsilon_s-\mu)/\kB T}\gg1}$对每一个状态都成立，那么不论费米子还是玻色子，${\langle n_s\rangle\approx e^{-(\varepsilon_s-\mu)/\kB T}}$，平均粒子数${N\approx e^{\mu/\kB T}Z_1}$，:term[巨配分函数]{id="physics.thermal-physics.grand-partition-function"}${\ln\Xi\approx e^{\mu/\kB T}Z_1}$。记$\delta$是最低的状态的$e^{-(\varepsilon_s-\mu)/\kB T}$，这三个式子的相对误差都不超过$\delta$。

:::proof
**证明**：记${q_s=e^{-(\varepsilon_s-\mu)/\kB T}}$，它不超过$\delta$。由两种分布，${\frac1{\langle n_s\rangle}=\frac1{q_s}\pm1}$，费米子取正，玻色子取负。两边乘$q_s$，

$$
\frac{q_s}{\langle n_s\rangle}=1\pm q_s .
$$

所以拿$q_s$代替$\langle n_s\rangle$，相对误差的大小正好是$q_s$。它不超过$\delta$。对各个状态相加，各项都是正的，总和的相对误差仍不超过$\delta$，这就是$N$的式子。

再看${\ln\Xi=\sum_s\ln\Xi_s}$，${\ln\Xi_s=\pm\ln(1\pm q_s)}$。写成积分，

$$
\ln\Xi_s=\int_0^{q_s}\frac{\dd t}{1\pm t} .
$$

被积的数在 1 和$\frac1{1\pm q_s}$之间，所以积分在$q_s$和$\frac{q_s}{1\pm q_s}$之间。拿$q_s$除以它，得数就在 1 和${1\pm q_s}$之间。

可见拿$q_s$代替$\ln\Xi_s$，相对误差也不超过$q_s$。各项仍是正的，相加以后不超过$\delta$。
:::

读法：$\delta$约是最挤的那个状态平均占的个数。它比 1 小得多时，盯住一个粒子，难得有别人来和它争同一个状态。平均到每个粒子，许不许同占就无关紧要了。

这正是除以$N!$的那套数法。取${Z_N=\frac{Z_1^N}{N!}}$，加起来是

$$
\sum_{N=0}^\infty e^{\mu N/\kB T}\,\frac{Z_1^N}{N!}=\exp\bigl(e^{\mu/\kB T}Z_1\bigr),
$$

取对数就是上面的$\ln\Xi$。可见$\frac1{N!}$不属于费米子，也不属于玻色子，是两种数法在稀薄时共同的近似。

边界情况：条件要对每一个状态都成立，也就是对最低的那个成立。只有高的状态满足时，高处照经典的算没有错，$N$和$\ln\Xi$却不能这样算。

### 界线不是温度高

条件里写的是$\mu$。对一瓶气体，可以改用密不密、冷不冷来说。

::anchor{id="thm-classical-gas"}
**定理（气体的经典条件）**　设体积为$V$的盒子里有$N$个全同的粒子，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，:term[温度]{id="physics.thermal-physics.temperature"}是$T$，作用不计，没有外力，速率远小于光速，盒子各处都比:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}（thermal wavelength）$\lambda_{\mathrm{th}}$宽得多。每个粒子的内部有$w$个能量相同的状态，能量从静止的粒子算起。那么「每个单粒子状态都满足${e^{(\varepsilon-\mu)/\kB T}\gg1}$」，等价于${\frac NV\lambda_{\mathrm{th}}^3\ll w}$。这时${e^{\mu/\kB T}\approx\frac{N\lambda_{\mathrm{th}}^3}{wV}}$，$\mu$是:term[化学势]{id="physics.thermal-physics.chemical-potential"}。

:::proof
**证明思路**：[数格子](lesson:physics.thermal-physics.ideal-gas-partition-function#thm-ideal-gas-partition)得${Z_1\approx\frac{wV}{\lambda_{\mathrm{th}}^3}}$。盒子宽，最低的能量和$\kB T$比几乎是 0，所以最低状态的$e^{-(\varepsilon-\mu)/\kB T}$约是${\delta=e^{\mu/\kB T}}$。

设每个状态都满足条件。由经典极限的定理，${N\approx\delta Z_1}$，所以${\frac{N\lambda_{\mathrm{th}}^3}{wV}\approx\delta\ll1}$。

反过来，设${\frac N{Z_1}\ll1}$。先看玻色子。每个$\langle n_s\rangle$都比$e^{-(\varepsilon_s-\mu)/\kB T}$大。所以${N\ge\delta Z_1}$，$\delta$很小。

再看费米子。${\delta\le1}$时，每个$\langle n_s\rangle$不小于$e^{-(\varepsilon_s-\mu)/\kB T}$的一半。所以${N\ge\frac12\delta Z_1}$，$\delta$仍旧很小。${\delta>1}$时$N$更大，不小于约$\frac12Z_1$，和假设矛盾。
:::

读法：每$\lambda_{\mathrm{th}}^3$那么大的一格里，平均的粒子数远少于内部状态的个数。左边和[理想气体那一节](lesson:physics.thermal-physics.ideal-gas-partition-function)量「稀不稀」的是同一个数。内部有几个状态，粒子就多几处可去，所以再除以$w$。

这个等价只对这样的气体成立。原子关在光阱（optical trap）里，密度处处不同。电子待在杂质旁边，状态没有几个。这时都要回到「每个状态」的条件。

高温下怎样？只看$\frac{\varepsilon-\mu}{\kB T}$，好像温度越高它越小，占得越多，越不像经典。错在把$\mu$当成不变。

粒子数和体积不变时，由上面的式子，${\frac\mu{\kB T}\approx-\ln\frac{wV}{N\lambda_{\mathrm{th}}^3}}$。温度升高，热波长变短，格子变多，$\frac\mu{\kB T}$降向负无穷。粒子摊到更多的状态上。

稀薄时，一个状态平均约占${e^{\mu/\kB T}e^{-\varepsilon/\kB T}}$个。前一个因子和$T^{-3/2}$成正比，随温度变小，后一个变大。温度稍升，能量比$\frac32\kB T$高的状态占得多了，比它低的占得少了。

最低的状态占得最多，它约占$e^{\mu/\kB T}$个，温度越高越少，降向 0。别的状态都不超过它。所以高温下两种分布都趋于经典的，前提是粒子没有同时越压越密。

反过来，温度低也不一定就要用量子的数法。同样冷，气体足够稀，仍旧是经典的。要看的始终是最挤的状态平均占几个，是不是比 1 小得多。

现在回到开头的氦。液氦里，热波长已经[比原子的间距长](lesson:physics.thermal-physics.ideal-gas-partition-function)，见那一节第 4 题。状态不够分，怎样数就要紧了。

氦-4 几个都能进同一个状态，氦-3 一个状态至多一个。一个中子几乎不改原子之间的力，改的是整瓶原子怎样数。

少一个中子，原子也轻了四分之一。可是温度相同时，热波长只因此长出一成半。单凭这一点，说不通两个温度为什么差到几百上千倍。

不过这里只说清了差别从哪里来。液体里的原子挨得很紧，作用不能不计，上面的式子不能直接拿来算它怎样流。

### 第一项偏离有多大

气体稀薄却不极端稀薄时，两种数法差多少？

[那条定理的证明](lesson:physics.thermal-physics.ideal-gas-partition-function#thm-ideal-gas-partition)估过，看的是平均有几对原子同在一个状态。平均每有一对，费米子的$\ln Z$约少 1，玻色子的约多 1。至于有几对，那里只说成「零点几倍」。现在把它算准。

一个粒子处在状态$s$的机会，是${\frac1{Z_1}e^{-\varepsilon_s/\kB T}}$。两个粒子同在一个状态的机会，是平方以后相加：

$$
\sum_s\Bigl(\frac{e^{-\varepsilon_s/\kB T}}{Z_1(T)}\Bigr)^2=\frac{Z_1\bigl(\frac T2\bigr)}{Z_1(T)^2} .
$$

指数加倍，等于:term[温度]{id="physics.thermal-physics.temperature"}减半。${Z_1=\frac{wV}{\lambda_{\mathrm{th}}^3}}$和$T^{3/2}$成正比，所以${Z_1\bigl(\frac T2\bigr)=2^{-3/2}Z_1(T)}$。那个「零点几」就是${2^{-3/2}\approx0.354}$。

$N$个粒子约有$\frac{N^2}2$对，每一对同在一个状态的机会是$2^{-3/2}\frac{\lambda_{\mathrm{th}}^3}{wV}$。乘起来，平均有$\frac{N^2\lambda_{\mathrm{th}}^3}{2^{5/2}wV}$对。

::anchor{id="thm-quantum-virial"}
**定理（第一项量子修正）**　设体积为$V$的盒子里有$N$个全同的粒子，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，温度是$T$，$N$很大，作用不计，没有外力，速率远小于光速，盒子各处都比:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}$\lambda_{\mathrm{th}}$宽得多。每个粒子的内部有$w$个能量相同的状态，${\frac NV\lambda_{\mathrm{th}}^3\ll w}$。那么压强$p$满足${\frac{pV}{N\kB T}\approx1\pm\frac1{2^{5/2}}\cdot\frac{N\lambda_{\mathrm{th}}^3}{wV}}$，费米子取正，玻色子取负，略去的主要有两份，一份和$\frac{N\lambda_{\mathrm{th}}^3}{wV}$的平方同量级或更小，一份来自盒壁，是$\frac{\lambda_{\mathrm{th}}}L$的量级，$L$是盒子最窄处的宽度。和$\frac{Z_1^N}{N!}$比，$\ln Z$的改变约是$\mp\frac{N^2\lambda_{\mathrm{th}}^3}{2^{5/2}wV}$，费米子的少，玻色子的多。

:::proof
**证明思路**：$\ln Z$的改变，就是刚才数出的对数。压强是${p=\kB T\pdvc{\ln Z}V{T,N}}$。${\ln\frac{Z_1^N}{N!}}$给出$\frac{N\kB T}V$。改变的那一份给出

$$
\kB T\pdv{}V\Bigl(\mp\frac{N^2\lambda_{\mathrm{th}}^3}{2^{5/2}wV}\Bigr)=\pm\frac{N^2\lambda_{\mathrm{th}}^3\kB T}{2^{5/2}wV^2} .
$$

加起来，除以$\frac{N\kB T}V$，就是结论。

「一对改 1」在那一节只是估计。不靠它的推导，由$\ln\Xi$展开到第二项，见第 6 题。
:::

读法：内部只有一个状态时，系数${2^{-5/2}\approx0.177}$。$\frac NV\lambda_{\mathrm{th}}^3$是百分之一时，压强只改约千分之二。自旋$\frac12$的粒子${w=2}$，再减半。两个粒子的自旋有一半机会不同，那时本来就不在同一个状态。

边界情况：真实的气体还有原子之间的作用，它也改压强，常常大得多。这里算的只是数法带来的那一份。

费米子的压强比经典的大，看上去像互相推。玻色子的小，看上去像互相拉。这只能当比方：能量里没有添哪一项。

同样的温度，费米子的一个状态不许重复占，粒子分到高处的多一些。平均的动能大一些，撞壁也就重一些。

### 同一个状态里的起伏

平均数一样，起伏却可以很不一样。

::anchor{id="thm-occupation-fluctuation"}
**定理（占据数的起伏）**　设作用不计的一种全同粒子和:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，玻色子的:term[化学势]{id="physics.thermal-physics.chemical-potential"}低于每一个单粒子状态的能量。一个单粒子状态的占据数是$n$。那么它的方差（variance）是${\langle n^2\rangle-\langle n\rangle^2=\langle n\rangle\bigl(1\mp\langle n\rangle\bigr)}$，费米子取减号，玻色子取加号。

费米子的一步就看得出：$n$只取 0 和 1，${n^2=n}$，所以${\langle n^2\rangle=\langle n\rangle}$。玻色子的见第 5 题。

拿什么来比？许多互不相干的粒子各走各的，每个落进来的机会都很小，落进来的个数就服从泊松分布（Poisson distribution）。稀薄气体的一小块就是这样，见[巨正则分布](lesson:physics.thermal-physics.grand-canonical)第 5 题第（2）问。泊松分布的[方差等于平均数](lesson:math.probability.poisson-distribution#thm-poisson-moments)，就是$\langle n\rangle$。

读法：费米子的个数比这齐整，差不多占满时几乎不起伏。玻色子的更乱，标准差（standard deviation）总比平均数还大。

玻色子为什么更乱，看份量就知道。同在一个状态里有两个时，编号再除以$2!$的数法，给它的份量是$\frac12q^2$。玻色子算足一份，是$q^2$。

三个时，$\frac16q^3$变成$q^3$。粒子越多的情形，份量加得越多，个数就更容易偏离平均。

[光子气体](lesson:physics.thermal-physics.photon-gas)第 7 题由另一条路，对一个模式的光得到过同样的式子。

## 几何图像

![左右两架梯子，各有八级，每一级是一个单粒子状态，越往上能量越高。左边写着费米子，每个状态至多一个：从下往上第 1、2、3、5、6、8 级各有一个圆点，第 4、7 级空着，标着 μ 的虚线在第 5、6 级之间。右边写着玻色子，几个都行：第 1 级有三个圆点，第 2、4、7 级各有一个，标着 μ 的虚线在第 1 级的下面。两边的第 4 级都用方框框住，写着系统：这个状态。两架梯子中间写着别的状态当粒子库](one-state-system.svg)

某一刻的样子，两边都是六个粒子。框住的那一级当作系统，别的各级当它的:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}。左边的:term[化学势]{id="physics.thermal-physics.chemical-potential"}可以落在各级中间，右边的必须在最低一级的下面。画的是示意，没有照哪个:term[温度]{id="physics.thermal-physics.temperature"}去算。

![横轴是状态的能量，从 0 到 2μ，纵轴是平均占几个，从 0 到 1。细实线是温度趋于 0 的台阶，能量低于 μ 时是 1，高于 μ 时是 0。蓝色实线是玻尔兹曼常量乘温度等于 0.05 μ，在 μ 附近很窄的一段里由几乎是 1 降到几乎是 0。蓝色虚线是它等于 0.15 μ，降得更缓。两条蓝线都经过能量等于 μ、平均占 0.5 的圆点](fermi-step.svg)

:term[费米-狄拉克分布]{id="physics.thermal-physics.fermi-dirac-distribution"}，三个温度，取定同一个$\mu$。温度越高，台阶磨得越圆，变的只是$\mu$上下几个$\kB T$的一段。

:::anim{component="function-plot"}
range: { x: [-1.5, 5], y: [-0.05, 2] }
functions:
  - expr: "1/(exp(x) + 1)"
    label: |
      费米子
  - expr: "exp(-x)"
    label: |
      经典的样子
  - expr: "1/(exp(max(x, 0.001)) - 1) + 0*sqrt(x - 0.001)"
    label: |
      玻色子
:::

横轴（图上写作 x）是$\frac{\varepsilon-\mu}{\kB T}$，纵轴（图上写作 y）是平均占几个。玻色子的曲线只画在右半边，因为它要${\varepsilon>\mu}$。

往右，三条线并到一起。往左，经典的一条夹在中间，玻色子的冲出画面，费米子的怎样也不超过 1。

## 例题

### 例 1　快要液化的氦气

1 标准大气压（standard atmosphere，$101\,325\,\mathrm{Pa}$）下，氦-4 在约$4.2\,\mathrm K$液化。$4.5\,\mathrm K$的氦气，能量最低的那些状态平均各占几个原子？$300\,\mathrm K$的呢？

当作作用不计的气体。一个原子的质量是$6.646\times10^{-27}\,\mathrm{kg}$，内部只有一个状态。

**为什么想到这么做**：盒子很宽，最低的能量几乎是 0，所以只差一个:term[化学势]{id="physics.thermal-physics.chemical-potential"}。压强和:term[温度]{id="physics.thermal-physics.temperature"}给出密度，密度定出$\mu$。

**推导**：氦-4 是玻色子。先照:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）估密度，${\frac NV\approx\frac p{\kB T}\approx1.631\times10^{27}\,\mathrm{m^{-3}}}$。:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}约是$0.4114\,\mathrm{nm}$，所以${\frac NV\lambda_{\mathrm{th}}^3\approx0.1135}$。

记${z=e^{\mu/\kB T}}$。最粗的估计是${z\approx0.11}$。

再准一步，把每个状态的平均数写成${\frac q{1-q}\approx q+q^2}$，${q=ze^{-\varepsilon/\kB T}}$。对各个状态相加，第一项给出$zZ_1$，第二项给出${z^2Z_1\bigl(\frac T2\bigr)=2^{-3/2}z^2Z_1}$。除以$Z_1$，

$$
0.1135\approx z+0.354\,z^2,\qquad z\approx0.109 .
$$

密度是照经典的式子估的。同样的压强，由[第一项量子修正](lesson:physics.thermal-physics.quantum-statistics#thm-quantum-virial)，玻色子的密度还要高出约百分之二。所以$z$是 0.11 上下，第三位说不准。

最低的那些状态，平均占$\frac z{1-z}$个，约八分之一。${\mu=\kB T\ln z}$，约是$-2.2\kB T$，离最低的能级已经很近。

$300\,\mathrm K$时，$\frac NV\lambda_{\mathrm{th}}^3$约是$3\times10^{-6}$。最低的状态平均也只占百万分之三个，$\mu$约是$-12.7\kB T$。

快要液化时，大约八个最低的状态里才有一个原子。经典的算法还没有全错，但已经差了一成左右。室温下，三种数法只差百万分之几。

真实的氦原子这么冷时互相吸引，密度比这里估的还大，这个例子只算数法的一份。

### 例 2　氦原子一对一对地来

2007 年，荷兰和法国的几个研究组合作，把冷的氦-4 原子团放开，让它落到下面的探测器上。探测器逐个记下原子到达的位置和时刻。接着换成氦-3，用同一台仪器再做一遍。

两种原子都处在寿命很长的激发态（excited state），每一团里的原子，内部状态全都相同。他们数有多少对原子几乎同时到达同一处。

再和各来各的、只靠碰巧凑成的对数相比。氦-4 的多了几个百分点，氦-3 的少了几个百分点。怎样解释？

**为什么想到这么做**：探测器上取极小的一块地方、极短的一段时间。小到一定程度，落进来的原子都来自同一个单粒子状态，这一步这里当作已知。于是问题成了：一个状态里，平均有几对原子？

**推导**：$n$个原子，按先后挑出两个，有$n(n-1)$种挑法。由占据数的起伏，

$$
\langle n(n-1)\rangle=\langle n^2\rangle-\langle n\rangle=\langle n\rangle^2\mp\langle n\rangle^2 .
$$

费米子取减号，是 0。玻色子取加号，是$2\langle n\rangle^2$。各来各的原子服从泊松分布，方差等于$\langle n\rangle$，得$\langle n\rangle^2$。所以和碰巧的相比，玻色子是 2 倍，费米子一对也没有。

实际的探测器分不了那么细。设它分辨的一小块盖住了$M$个状态，各占$\bar n$个，互相独立。总数是${N=M\bar n}$，方差是${M\bar n(1\mp\bar n)}$，照样算：

$$
\frac{\langle N(N-1)\rangle}{\langle N\rangle^2}=1\mp\frac1M .
$$

拿${M=25}$试算，玻色子是 1.04，费米子是 0.96。这个$M$是设的，量级和实测的几个百分点相当。探测器分得越粗，盖住的状态越多，两种就越像各来各的。

两种原子之间的力几乎一样，质量也只差四分之一，都说不出为什么一种多、一种少。换掉的只有一个中子，它改变的是一个状态里许放几个。

## 常见误区

- 「:term[化学势]{id="physics.thermal-physics.chemical-potential"}是费米子能量的上限。」

  只有:term[温度]{id="physics.thermal-physics.temperature"}趋于 0 时才像这样。温度不是 0，比$\mu$高的状态也有机会占着，高出$\kB T$的还占 0.27 个。真正不许越过某条线的，是玻色子的$\mu$：它不能到最低的能级。
- 「玻色子互相吸引，所以爱挤在一起。」

  推导里粒子之间的作用是不计的，挤仍旧发生。它来自份量怎样数，不来自力。真实的玻色子可以互相排斥，铷-87 原子就是，它们照样服从玻色子的数法。
