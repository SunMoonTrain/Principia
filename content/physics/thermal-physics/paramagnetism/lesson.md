---
id: physics.thermal-physics.paramagnetism
title: |
  两能级系统与顺磁性
goal: |
  会用配分函数求顺磁体的磁化强度，并分析它在高温和低温下的行为。
prerequisites: [physics.thermal-physics.partition-function, physics.thermal-physics.third-law, math.calculus.hyperbolic-functions, physics.electromagnetism.magnetization]
minutes: 80
summary: |
  互不影响的磁矩排齐多少，只看磁能和热能之比$\frac{\mu_{\mathrm B}B}{\kB T}$。
status: reviewed
---

## 这一节要回答的问题

做磁共振成像（magnetic resonance imaging）时，人躺在$1.5\,\mathrm T$的磁场里，信号来自身体里氢核的磁矩。:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）把它们打得很乱。每一百万个里，顺着磁场的只比逆着的多约 5 个。

差额这么小，图像为什么还能清清楚楚？换成一块含铜的盐，例如硫酸铜钾，同样的磁场，冷到$1\,\mathrm K$，磁矩却能排齐一大半。排齐多少，由什么决定？

## 讲解

### 磁能和热能的比

硫酸铜钾这类盐里，铜离子被别的离子和水分子隔开，每个带着一个磁矩（magnetic dipole moment）。磁矩的大小约是一个:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton），${\mu_{\mathrm B}\approx9.27\times10^{-24}\,\mathrm{J/T}}$。这一节的$\mu_{\mathrm B}$总是磁矩，不是:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）。

加上磁场$B$。设磁矩沿磁场方向的分量只能取两个值，$+\mu_{\mathrm B}$和$-\mu_{\mathrm B}$。这是量子力学的结论，见[自旋与泡利矩阵](lesson:physics.quantum-mechanics.spin)，这里当作模型的设定。磁矩可以指向任何方向的经典模型，见第 6 题。

磁矩在磁场里的[势能](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-magnetic-energy)是$-\vb m\cdot\vb B$。所以顺着磁场时能量是$-\mu_{\mathrm B}B$，逆着时是$+\mu_{\mathrm B}B$。许多这样的磁矩互不影响，就是一个:term[两能级系统]{id="physics.thermal-physics.two-level-system"}（two-level system）。

磁场不变时，两个能级（energy level）也不变。磁矩翻个身，能量全从:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）来，或者交给热库。这时磁场就像不变的体积，[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function)里的定理照用。

::anchor{id="thm-two-level-partition"}
**定理**　体积$V$里有$N$个磁矩，各占一个格点，互不影响，和:term[温度]{id="physics.thermal-physics.temperature"}（temperature）为$T$的热库接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution）。匀强磁场$B$取定，每个磁矩沿磁场的分量只能是$\pm\mu_{\mathrm B}$。记${x=\frac{\mu_{\mathrm B}B}{\kB T}}$，那么一个磁矩的:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function）是${Z_1=2\cosh x}$，沿磁场的平均分量是$\mu_{\mathrm B}\tanh x$，磁化强度（magnetization）是${M=\frac NV\mu_{\mathrm B}\tanh x}$。

:::proof
**证明**：两个:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）的能量是$\mp\mu_{\mathrm B}B$，:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}（Boltzmann factor）是$e^x$和$e^{-x}$。加起来，${Z_1=e^x+e^{-x}=2\cosh x}$。

顺着磁场的概率是$\frac{e^x}{Z_1}$，逆着的是$\frac{e^{-x}}{Z_1}$。所以平均分量是

$$
\mu_{\mathrm B}\,\frac{e^x-e^{-x}}{e^x+e^{-x}}=\mu_{\mathrm B}\tanh x .
$$

磁化强度是[每单位体积的磁矩](lesson:physics.electromagnetism.magnetization#def-magnetization)，再乘上$\frac NV$。
:::

读法：$\tanh x$是顺着、逆着的磁矩占的比例之差。它是 0，两种一样多。它是 1，全都顺着磁场。磁场和温度只通过$x$起作用，$x$就是磁能和热能的比。

磁矩和热库保持平衡时，磁化强度和磁场同向，磁场撤到 0，它也降到 0。这正是[顺磁性](lesson:physics.electromagnetism.magnetization#def-para-dia)（paramagnetism）。

拿数看。磁场是$1\,\mathrm T$、温度是$300\,\mathrm K$时，${x\approx0.0022}$，每一千个磁矩里只净多出两个顺着磁场的。冷到$1\,\mathrm K$，${x\approx0.67}$，净多出的占 59%。

边界情况：定理略去了三样东西。

- 磁矩之间的影响。硫酸铜钾这类盐里，它约相当于百分之几特斯拉的磁场。外加的磁场比它强得多时，误差大约不超过两者之比。
- 每种物质都有的抗磁性（diamagnetism）。硫酸铜钾在室温时，它约是顺磁性的一成多，冷下去就更不要紧。
- 离子的别的能级。铜离子再往上的能级高出约$1\,\mathrm{eV}$，室温下也几乎到不了。有的离子磁矩更大，在磁场里分成不止两个能级，式子就要重算。

铜离子的磁矩沿磁场的分量，实际比$\mu_{\mathrm B}$大一成左右，随磁场的方向也有些不同。把式子里的$\mu_{\mathrm B}$都换成实际的值，定理照用。

普通的蓝色硫酸铜晶体，上面第一条就过不了关。约一半铜离子和相邻的铜离子有交换作用（exchange interaction），它在这里让相邻的磁矩反着排。交换作用比磁矩之间的磁力强得多，见[磁化与束缚电流](lesson:physics.electromagnetism.magnetization#def-exchange-interaction)。$1\,\mathrm T$的磁场里，冷到$4.2\,\mathrm K$，换上实际的分量，磁化强度也比定理算的约小一成多，再冷差得更多。

### 居里定律

$x$很小时，$\tanh x$和$x$几乎一样，式子就简单了。

::anchor{id="thm-curie-law"}
**定理（:term[居里定律]{id="physics.thermal-physics.curies-law"}，Curie's law）**　设$N$个磁矩合上面的模型：各占一个格点，互不影响，沿磁场的分量只能是$\pm\mu_{\mathrm B}$，和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）。${\mu_{\mathrm B}B\ll\kB T}$时，磁化强度${M\approx\frac NV\cdot\frac{\mu_{\mathrm B}^2B}{\kB T}}$，和磁场成正比，和:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature）成反比。记${x=\frac{\mu_{\mathrm B}B}{\kB T}}$，这个近似值偏大，多出的不到它自己的$\frac{x^2}3$。

:::proof
**证明**：$\tanh x$的导数是${1-\tanh^2x}$。${x>0}$时它小于 1，从 0 积起就有${0<\tanh x<x}$。于是导数又大于${1-x^2}$，再从 0 积起，

$$
x-\frac{x^3}3<\tanh x<x .
$$

把$\tanh x$换成$x$，多出的不到$\frac{x^3}3$。除以近似值$x$，就是$\frac{x^2}3$。
:::

读法：磁场加倍，排齐的多一倍。温度加倍，排齐的少一半。

[磁化与束缚电流](lesson:physics.electromagnetism.magnetization)说过，居里（Pierre Curie）1895 年测出，许多顺磁物质的磁化和绝对温度成反比。他总结的是实验。现在由两个能级就推出了它，连系数也有了。

误差有多大？${x=0.17}$时约 1%，${x=0.55}$时约 10%。对$\mu_{\mathrm B}$这样大的磁矩、$1\,\mathrm T$的磁场，冷到$4\,\mathrm K$，误差才到 1%。室温下，误差不到百万分之二。

边界情况：铁的相邻磁矩互相拉得很紧，不合这条定律。它在高温下是另一个样子，见[伊辛模型与平均场近似](lesson:physics.thermal-physics.ising-model)。

### 冷到底，磁化有上限

照:term[居里定律]{id="physics.thermal-physics.curies-law"}一直冷下去，磁化强度会没有上限。这不可能，磁矩一共就这么多。

::anchor{id="def-saturation"}
磁矩各占一个格点，互不影响，沿磁场的分量只能是$\pm\mu_{\mathrm B}$，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}。${x=\frac{\mu_{\mathrm B}B}{\kB T}}$比 1 大得多时，$\tanh x$几乎是 1，磁化强度几乎到了上限$\frac NV\mu_{\mathrm B}$。这时再加强磁场，或者再降温，磁化强度几乎不再增加，叫作磁化饱和（saturation）。

读法：差不多都顺着磁场了，没有多少磁矩可以再翻过来。为什么专门起名：低磁场下，磁化强度既看磁矩有多少，也看有多冷。到了饱和，它只看磁矩有多少，所以可以拿来数磁矩。

边界情况：饱和是渐渐靠近的，没有一个准确的分界。${x=2}$时，净多出的已占 96%。室温下要${x=2}$，磁场得有约$900\,\mathrm T$，远远超过实验室里能长久维持的磁场。所以要看到饱和，主要靠降温。

### 热容中间有一个峰

磁场不变，一个磁矩的平均能量是$-\mu_{\mathrm B}B\tanh x$。$N$个互不影响，加起来就是:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）。这里只算磁矩在磁场里的势能。

::anchor{id="thm-two-level-heat-capacity"}
**定理**　设$N$个磁矩各占一个格点，互不影响，沿磁场的分量只能是$\pm\mu_{\mathrm B}$，和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，${x=\frac{\mu_{\mathrm B}B}{\kB T}}$。那么${U=-N\mu_{\mathrm B}B\tanh x}$，磁场不变时的:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）${C_B=\pdvc UTB=N\kB\,\frac{x^2}{\cosh^2x}}$。

:::proof
**证明**：由平均分量的式子得到$U$。磁场不变时，${\dv xT=-\frac xT}$。又由[双曲函数的导数](lesson:math.calculus.hyperbolic-functions#thm-hyperbolic-derivatives)，$\tanh x$的导数是$\frac1{\cosh^2x}$。所以

$$
C_B=-N\mu_{\mathrm B}B\cdot\frac1{\cosh^2x}\cdot\Bigl(-\frac xT\Bigr)=N\kB\,\frac{x^2}{\cosh^2x} .
$$
:::

读法：两个能级相差$2\mu_{\mathrm B}B$。温度很低时，$\kB T$比它小得多，几乎没有磁矩翻得上去，加热也吸不了多少热。

温度很高时，$x$很小，$C_B$约是$N\kB x^2$，也趋于 0。这时两个能级已经差不多一样多。再加热，最多也只是更接近一样多，吸不进多少热。

两头都趋于 0，中间就有一个峰。$1\,\mathrm T$的磁场里，它在$1\,\mathrm K$以下。

::anchor{id="def-schottky-anomaly"}
:term[两能级系统]{id="physics.thermal-physics.two-level-system"}的能级差取定、不为 0 时，热容随温度先升后降，两头趋于 0。中间的这个峰叫作肖特基峰（Schottky anomaly）。

读法：在峰的附近，$\kB T$和能级差差不多大，加一点热，就有许多磁矩翻上去。为什么专门起名：英文名的意思是「反常」。晶体的振动在低温下热容一路变小，曲线上却鼓起一个包。看见这样的包，常常就能猜到有一对靠得很近的能级。

边界情况：没有磁场时，两个能级重合，$U$总是 0，热容也总是 0，没有峰。有磁场时，热容只由$\frac BT$决定。所以磁场加倍，峰的高度不变，位置移到两倍的温度去，宽度也变成两倍。峰在哪里、有多高，见第 5 题。

温度趋于:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）时，$C_B$按指数趋于 0，合[热力学第三定律的推论](lesson:physics.thermal-physics.third-law#thm-heat-capacity-zero)。

### 磁场变了，熵怎样算

现在让磁场也变。能级跟着变，外界就要做功了。顺磁的样品会被拉向磁场强的地方。把一块盐慢慢送进磁铁，它会往里拽你的手，对你做功。

[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function#thm-gibbs-entropy-agrees)里，证明两种:term[熵]{id="physics.thermal-physics.entropy"}（entropy）合得上时，只许做体积变化的功。换成磁场，证法不变，把话重新说一遍。

先说清:term[内能]{id="physics.thermal-physics.internal-energy"}算到哪里。$U$是各个$-\vb m\cdot\vb B$的总和。磁场由外面的磁铁维持，磁场自己的能量不算在内。有的书把这份势能归给磁铁，式子的样子就不同。

::anchor{id="thm-magnetic-entropy"}
**定理**　设体积为$V$的大系统和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}。体积、粒子数不变，各个:term[微观态]{id="physics.thermal-physics.microstate"}的能量$E_i$只随匀强磁场$B$变，这个微观态沿磁场的总磁矩是$-\dv{E_i}B$。$Z$对$T$、对$B$都可以逐项求导，$U$是$E_i$的平均值，不含磁场自己的能量。那么总磁矩的平均值${MV=\kB T\pdvc{\ln Z}BT}$，:term[吉布斯熵]{id="physics.thermal-physics.gibbs-entropy"}（Gibbs entropy）${S=\frac UT+\kB\ln Z}$的改变是${\dd S=\frac{\dd U+MV\,\dd B}T}$，它和热力学的熵只差一个和$T$、$B$都无关的常数。

:::proof
**证明**：磁场不变、温度变时，和体积不变时一字不差，${\dd S=\frac{\dd U}T}$。

温度不变、磁场变时，$Z$的每一项对$B$求导，

$$
\pdvc{\ln Z}BT=\frac1Z\sum_i\Bigl(-\frac1{\kB T}\dv{E_i}B\Bigr)e^{-E_i/\kB T}=\frac{MV}{\kB T} .
$$

所以两样都变时，$S$的两项各多出

$$
\dd\Bigl(\frac UT\Bigr)=\frac{\dd U}T-\frac U{T^2}\,\dd T,\qquad \dd(\kB\ln Z)=\frac U{T^2}\,\dd T+\frac{MV}T\,\dd B .
$$

加起来就是$\dd S$的式子。

再看热力学那边。磁场慢慢多出$\dd B$，系统留在微观态$i$时，能量的改变是$\dv{E_i}B\,\dd B$，这是外界做的功。按概率平均，外界做功$-MV\,\dd B$。

由:term[热力学第一定律]{id="physics.thermal-physics.first-law"}（first law of thermodynamics），可逆地变时吸的:term[热量]{id="physics.thermal-physics.heat"}（heat）是${\dd U+MV\,\dd B}$。除以$T$，正是热力学的熵的改变。
:::

读法：磁场代替了体积，总磁矩代替了压强。只是符号要当心：气体被压小，外界做正功。顺磁的样品进强磁场，外界做负功。

边界情况：体积也跟着变时，还要添上$p\,\dd V$。固体的体积变化很小，这里不计。

把它用到两能级的磁矩上。$N$个互不影响，${\ln Z=N\ln(2\cosh x)}$，而${\frac UT=-N\kB\,x\tanh x}$，两项相加就是熵。

::anchor{id="thm-paramagnet-entropy"}
**定理**　$N$个磁矩各占一个格点，互不影响，沿磁场的分量只能是$\pm\mu_{\mathrm B}$，和温度为$T$的热库处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，${x=\frac{\mu_{\mathrm B}B}{\kB T}}$。那么${S=N\kB\bigl[\ln(2\cosh x)-x\tanh x\bigr]}$，它只由$x$决定。$x$从 0 增大到无穷，$S$从$N\kB\ln2$一路减小，趋于 0。

:::proof
**证明**：方括号里对$x$求导，${\tanh x-\tanh x-\frac x{\cosh^2x}=-\frac x{\cosh^2x}}$，${x>0}$时是负的。${x=0}$时方括号是$\ln2$。

$x$很大时，${\ln(2\cosh x)=x+\ln(1+e^{-2x})}$，而${x\tanh x=x-\frac{2x}{e^{2x}+1}}$。相减，剩下的两项都趋于 0。
:::

读法：没有磁场时，每个磁矩顺着、逆着机会各半，$N$个就有$2^N$个机会相等的微观态。磁场很强或者很冷时，几乎只剩全都顺着的那一个。

### 绝热去磁降多少

[热力学第三定律](lesson:physics.thermal-physics.third-law)里说过，等温、绝热交替可以降温，顺磁的盐就这样用。现在算得出每一级降多少。

::anchor{id="thm-adiabatic-demagnetization"}
**定理**　顺磁盐的磁矩各占一个格点，互不影响，沿磁场的分量只能是$\pm\mu_{\mathrm B}$，盐的别的:term[热容]{id="physics.thermal-physics.heat-capacity"}都不计。让盐和外界隔热，磁场可逆地由$B_1$减到$B_2$，${B_1>B_2>0}$。那么:term[温度]{id="physics.thermal-physics.temperature"}由$T_1$降到${T_2=\frac{B_2}{B_1}T_1}$。这样降温叫作绝热去磁（adiabatic demagnetization）。

:::proof
**证明**：:term[可逆过程]{id="physics.thermal-physics.reversible-process"}（reversible process）里隔着热，:term[熵]{id="physics.thermal-physics.entropy"}就不变。熵只由$x$决定，$x$越大，熵越小，没有两个不同的$x$给出同一个熵。所以熵不变，$x$就不变，也就是$\frac BT$不变。
:::

读法：两个能级上的磁矩个数都没有变，能级却靠拢了。同样的个数之比，配上小得多的能级差，说的就是低得多的温度。

不只两个能级时也这样。只要各个:term[微观态]{id="physics.thermal-physics.microstate"}的能量都和$B$成正比，又不全相等，概率就只由$\frac BT$决定，熵也是。磁场不变时，升温要吸热，熵增大，所以$\frac BT$越大，熵越小。于是熵不变，$\frac BT$就不变，$T$照样和$B$成比例地降。

「别的热容不计」靠得住吗？晶体里原子振动的热容，在$1\,\mathrm K$上下每摩尔约千分之几焦每开。磁矩的热容能到每摩尔几焦每开，差了约一千倍。所以要先用别的办法冷到几开以下，再来去磁。

边界情况：定理要求${B_2>0}$。照定理，磁场减得越接近 0，温度也越接近 0，要多低有多低，但总在 0 以上。

照模型往下推，就出了毛病。磁场减到正好是 0，熵还要不变，温度就只能是 0 K。这不合[绝对零度不能达到](lesson:physics.thermal-physics.third-law#thm-unattainability)。

没有磁场时，模型的熵不论多冷都是$N\kB\ln2$。有磁场时，温度趋于:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}，熵却趋于 0。两条曲线挨不到一起，模型就不合[能斯特表述](lesson:physics.thermal-physics.third-law#thm-nernst)。

真的盐里，相邻的磁矩多少有些影响。冷到够低，它们自己也会排出次序，没有外加的磁场，熵也要降到 0。两条曲线又挨到一起，所以磁场撤到 0，温度也停在 0 以上。

停在哪里，有一个粗略的模型：当作磁矩总处在一个撤不掉的剩余磁场里。外加的磁场撤到 0，磁矩感到的还有剩余磁场。怎样由实验推出它有多强，见第 4 题。

## 几何图像

![两幅图并排。左图横轴是 x，从 0 到 3，纵轴是磁化强度，全排齐时算 1。蓝色实线从原点升起，越来越平，贴向高为 1 的点线。虚线是从原点出发的直线，标着居里定律，起初和蓝线重合，后来一直往上走。右图横轴是 x 的倒数，从 0 到 5，纵轴是热容。绿色曲线起初贴着 0，然后很快升到一个峰，再慢慢降下来](magnetization-heat.svg)

左图里，$x$小的一头，曲线和:term[居里定律]{id="physics.thermal-physics.curies-law"}的直线贴在一起。$x$大的一头，两条线分开，曲线贴向全排齐的点线。

右图是同样的磁矩，磁场不变，横轴改成和:term[温度]{id="physics.thermal-physics.temperature"}成正比的$\frac1x$。鼓起的包就是肖特基峰。左边落得很急，按指数变小。右边落得慢，拖着一条长尾巴。

![横轴是温度，从 0 到 5 K，纵轴是熵。最上面一条水平的虚线高 ln 2，标着没有磁场。下面两条实线标着 1 T 和 5 T，都从原点升起，越来越靠近虚线，5 T 的一条更低。4.2 K 处有一个蓝色箭头，从虚线竖直向下指到 5 T 的曲线，写着等温加磁场。再有一个绿色箭头，从那里水平向左，指到 1 T 的曲线上约 0.84 K 处，写着隔热撤磁场](demagnetization.svg)

这是一次降温，数取自例 2。竖直的一步，磁矩把:term[热量]{id="physics.thermal-physics.heat"}交给:term[热库]{id="physics.thermal-physics.heat-reservoir"}，:term[熵]{id="physics.thermal-physics.entropy"}减少。水平的一步，熵不变，温度降低。虚线一直不往下弯，这就是模型不合第三定律的地方。

## 例题

### 例 1　磁共振的信号从哪里来

氢核就是质子（proton），它的磁矩沿磁场的分量也只有两个值，大小是${\mu_{\mathrm p}=1.41\times10^{-26}\,\mathrm{J/T}}$。人体的:term[温度]{id="physics.thermal-physics.temperature"}是$37\,^\circ\mathrm C$。

1. 磁场是$1.5\,\mathrm T$和$7\,\mathrm T$时，顺着磁场的各净多出多少？
2. 一立方毫米的水里约有$6.7\times10^{19}$个氢核。$1.5\,\mathrm T$时净多出多少个？它们的磁化强度多大？

**为什么想到这么做**：质子也是只有两个分量的磁矩，式子一样，只要把$\mu_{\mathrm B}$换成$\mu_{\mathrm p}$。先看$x$的大小，再定能不能用:term[居里定律]{id="physics.thermal-physics.curies-law"}。定理要磁矩各占一个格点，为的是分得清。水里的氢核会跟着分子跑，磁矩朝哪边却几乎和位置无关，这一份可以单独算。

**推导**：

1. $1.5\,\mathrm T$时，

   $$
   x=\frac{\mu_{\mathrm p}B}{\kB T}=\frac{1.41\times10^{-26}\times1.5}{1.381\times10^{-23}\times310.15}\approx4.9\times10^{-6} .
   $$

   它极小，$\tanh x$就是$x$。每一百万个里净多出约 5 个。$7\,\mathrm T$时按比例增加，约是$2.3\times10^{-5}$，每一百万个里约 23 个。

2. 净多出${6.7\times10^{19}\times4.9\times10^{-6}\approx3.3\times10^{14}}$个。乘上$\mu_{\mathrm p}$，再除以$10^{-9}\,\mathrm{m^3}$，磁化强度约是$4.7\times10^{-3}\,\mathrm{A/m}$。

开头的问题有了答案。比例虽小，氢核却多得惊人，一立方毫米里就净多出三百多万亿个。铜离子的磁矩约是氢核的 660 倍，硫酸铜钾冷到$1\,\mathrm K$，温度又约是人体的$\frac1{310}$。同在$1.5\,\mathrm T$里，它的$x$约是 1，净多出的占 76%。

磁化强度仍然很小。$1.5\,\mathrm T$时，水的抗磁性约是$-10\,\mathrm{A/m}$，是它的两千多倍。直接去量，它就淹没了。

仪器的办法是，用射频波（radio-frequency wave）把这份磁矩拨歪。它就绕着磁场转，每秒约六千四百万圈。它在旁边的线圈里引起同一频率的电压。抗磁的那一份不跟着转，就分开了。

### 例 2　给一块盐降温

一块硫酸铜钾里有 1 摩尔铜离子。磁矩沿磁场的分量都当作$\pm\mu_{\mathrm B}$，互不影响，盐的别的:term[热容]{id="physics.thermal-physics.heat-capacity"}不计。它泡在$4.2\,\mathrm K$的液氦里，磁场由 0 慢慢加到$5.0\,\mathrm T$。

1. 排齐了多少？能用:term[居里定律]{id="physics.thermal-physics.curies-law"}吗？
2. 磁矩向液氦放热多少？
3. 然后把盐和液氦隔开，磁场慢慢减到$1.0\,\mathrm T$。:term[温度]{id="physics.thermal-physics.temperature"}降到多少？

取${\frac{\mu_{\mathrm B}}{\kB}=0.6717\,\mathrm{K/T}}$，${R=8.314\,\mathrm{J/(mol\cdot K)}}$。

**为什么想到这么做**：三问都先看$x$。等温、可逆时，放的热等于$T$乘:term[熵]{id="physics.thermal-physics.entropy"}的减少，不必去管磁场怎样加上去。隔热以后熵不变，$\frac BT$就不变。

**推导**：

1. ${x=\frac{0.6717\times5.0}{4.2}\approx0.800}$，${\tanh x\approx0.664}$，净多出的占 66%。居里定律给出 80%，偏大两成，不能用。

2. 没有磁场时，熵是${R\ln2\approx5.763\,\mathrm{J/K}}$。加到$5.0\,\mathrm T$，

   $$
   S=R\bigl[\ln(2\cosh x)-x\tanh x\bigr]\approx8.314\times0.4528\,\mathrm{J/K}\approx3.765\,\mathrm{J/K} .
   $$

   放热${4.2\times(5.763-3.765)\,\mathrm J\approx8.4\,\mathrm J}$。

3. 磁场减到五分之一，温度也降到五分之一，是$0.84\,\mathrm K$。

放给液氦的，正是熵减少的那一份。:term[内能]{id="physics.thermal-physics.internal-energy"}少得更多，由 0 变到${-RTx\tanh x\approx-18.5\,\mathrm J}$。另外约$10.1\,\mathrm J$没有变成热，是磁场拽着磁矩时对外界做的功。

## 常见误区

- 「磁场越强，磁化强度就按比例越大。」只在$x$很小时才近似成立。例 2 的盐，$4.2\,\mathrm K$时把磁场由$5\,\mathrm T$加到$10\,\mathrm T$，磁化强度只变为约 1.4 倍。
- 「越冷:term[热容]{id="physics.thermal-physics.heat-capacity"}越小，所以越冷越容易升温。」两能级的磁矩要看在峰的哪一边。比峰热的一边，越冷热容反而越大。到了比峰冷的一边，热容才随着降温很快变小。
- 「隔热以后:term[温度]{id="physics.thermal-physics.temperature"}降了，说明能量少了。」例 2 的第 3 问里，温度降到五分之一，:term[内能]{id="physics.thermal-physics.internal-energy"}却由$-18.5\,\mathrm J$升到$-3.7\,\mathrm J$。盐要从强磁场里往外拉，外界在做正功。温度低了，是因为能级差缩小，而:term[熵]{id="physics.thermal-physics.entropy"}没有变。
