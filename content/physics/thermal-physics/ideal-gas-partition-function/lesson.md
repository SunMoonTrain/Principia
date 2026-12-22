---
id: physics.thermal-physics.ideal-gas-partition-function
title: |
  理想气体的配分函数
goal: |
  会求单原子理想气体的配分函数，并用全同粒子的$N!$消除吉布斯佯谬。
prerequisites: [physics.thermal-physics.partition-function, physics.thermal-physics.chemical-potential, physics.quantum-mechanics.matter-waves]
minutes: 91
summary: |
  稀薄的单原子理想气体，求自由能时可取${Z\approx\frac1{N!}\bigl(\frac V{\lambda_{\mathrm{th}}^3}\bigr)^N}$，同种原子不编号。
status: reviewed
---

## 这一节要回答的问题

两瓶气体挨着，体积、:term[温度]{id="physics.thermal-physics.temperature"}（temperature）、原子数都一样，中间隔一块板。装的是两种气体时，抽掉板，它们混在一起，:term[熵]{id="physics.thermal-physics.entropy"}（entropy）增加。装的是同一种气体时，抽掉板，什么也没有变，熵不该增加。

可是数一数就怪了。板一抽，每个原子能去的地方都多了一倍，不管旁边是不是同类。熵怎么会不增加？

## 讲解

### 一条线上的原子

[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy)留下一个问题。原子的位置和动量（momentum）连续地变，要分成小格来数，格子该多大？量子力学不用人来分格，原子的状态本来就一个一个分开。

先看一个方向。质量为$m$的原子关在相距$L$的两堵墙之间，别的力不计。它的物质波（matter wave）要在两墙之间成驻波（standing wave），两头都是波节（node）。

[物质波](lesson:physics.quantum-mechanics.matter-waves)第 6 题对盒子里的电子推过，换成原子也一样。$L$要装下整数个半波长，波长是$\frac{2L}n$。德布罗意关系（de Broglie relations）说，动量的大小是普朗克常量（Planck constant）$h$除以波长，也就是$\frac{nh}{2L}$。所以动能是

$$
\varepsilon_n=\frac1{2m}\Bigl(\frac{nh}{2L}\Bigr)^2=\frac{n^2h^2}{8mL^2},\qquad n=1,2,3,\dots
$$

这里的$n$是驻波的编号，不是:term[物质的量]{id="physics.thermal-physics.amount-of-substance"}（amount of substance）。每个$n$算原子的一个:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）。

这幅图像把物质波当成两头固定的弦。:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）给出的能量也是这些，见[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)。

### 求和换成积分

原子和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）接触。一条线上的:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function），是各个$e^{-\varepsilon_n/\kB T}$之和，$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。

$L$不太小时，相邻两项几乎一样大，求和就可以换成积分。由[高斯积分](lesson:math.vector-calculus.polar-double-integrals#thm-gaussian)（Gaussian integral），$e^{-ax^2}$从 0 积到无穷是$\frac12\sqrt{\frac\pi a}$。所以

$$
Z_{\text{线}}\approx\int_0^\infty e^{-n^2h^2/(8mL^2\kB T)}\,\dd n=\frac{L\sqrt{2\pi m\kB T}}h .
$$

$Z_{\text{线}}$没有单位，所以右边是两个长度之比。给另一个长度起个名字。

::anchor{id="def-thermal-wavelength"}
质量为$m$的粒子，温度为$T$时，${\lambda_{\mathrm{th}}=\frac h{\sqrt{2\pi m\kB T}}}$叫作它的:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}（thermal wavelength），$h$是普朗克常量。

为什么这样定义：一条线上的配分函数就写成$\frac L{\lambda_{\mathrm{th}}}$。它也有大小上的意思。以:term[方均根速率]{id="physics.thermal-physics.rms-speed"}（root-mean-square speed）飞的原子，德布罗意波长（de Broglie wavelength）是$\frac h{\sqrt{3m\kB T}}$，约是热波长的 1.45 倍。

读法：粒子越轻，温度越低，热波长越长。边界情况：动能照$\frac{(\text{动量})^2}{2m}$算才有这个式子，粒子快到接近光速时不能用。

换成积分，错了多少？各项随$n$递减，所以直接加比积分小，小的不超过 1。$L$比热波长长得多时，约小$\frac12$。

拿$300\,\mathrm K$的氦来看，热波长约是$0.050\,\mathrm{nm}$。$L$只有$1\,\mathrm{nm}$时，直接加是 19.35，积分是 19.85。$L$是$1\,\mathrm{cm}$时，积分约是$2\times10^8$，差的这一点不用管。

### 格子有多大

盒子是长方体时，原子沿三个方向各成驻波，能量是三份之和。沿一个方向是第几号，不限制另外两个方向。所以[配分函数相乘](lesson:physics.thermal-physics.partition-function#thm-independent-product)，三条边长相乘就是体积$V$：

$$
Z_1=\frac V{\lambda_{\mathrm{th}}^3} .
$$

读法：把盒子切成边长一个:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}的小格，$Z_1$就是格子的个数。大致说，一个原子够得着的:term[微观态]{id="physics.thermal-physics.microstate"}，每格算一个。$300\,\mathrm K$、一升的盒子，对氦约有$8\times10^{27}$格。

盒子是别的形状，只要处处比热波长宽得多，也只看体积，这里不证。

位置和动量都分格时，格子该多大，也有了答案。沿一个方向，位置的范围乘动量的范围，每一个$h$算一格。这样用经典力学（classical mechanics）来加，得到的也是$\frac L{\lambda_{\mathrm{th}}}$。三个方向一起怎样数，见[态密度](lesson:physics.thermal-physics.density-of-states)。

### 编了号，就数多了

盒子里有$N$个同种原子，彼此的作用不计。能不能写成$Z_1^N$？

这样写，等于给原子编了号。「1 号在甲格、2 号在乙格」和「2 号在甲格、1 号在乙格」，算成了两个:term[微观态]{id="physics.thermal-physics.microstate"}。量子力学却说，两个同种原子交换一下，得到的不是新的微观态。这里把它当作已知的事实，道理见[全同粒子](lesson:physics.quantum-mechanics.identical-particles)。

所以微观态的清单上，只写每一格有几个原子，不写是哪几个。$N$个原子各在不同的格子里时，编号有$N!$种编法。$Z_1^N$把同一个微观态数了$N!$遍，该除以$N!$。

两个原子同在一格时，对调编号还是原样，编法没有那么多。这时再除以$N!$，就除过头了。这样的情形有多少？

格数$\frac V{\lambda_{\mathrm{th}}^3}$比$N$大得多时，盯住一个原子，有别人和它同格的机会约是$\frac NV\lambda_{\mathrm{th}}^3$。$300\,\mathrm K$、1 标准大气压（standard atmosphere）的氦，它约是$3\times10^{-6}$。

可是原子实在多。照各格机会相同来估，同格的平均有$\frac N2\cdot\frac NV\lambda_{\mathrm{th}}^3$对，除以 2 是因为一对里有两个原子。1 摩尔氦里，这仍约有$10^{18}$对，全都错开的情形反而几乎没有。所以不能说「同格的情形少见，丢掉就行」。

::anchor{id="thm-ideal-gas-partition"}
**定理**　设体积为$V$的盒子里有$N$个同种原子，和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution）。原子之间的作用不计，每个原子只算平动，内部只有一个状态，交换两个原子不算新的微观态。又设$N$很大，${\frac NV\lambda_{\mathrm{th}}^3\ll1}$，盒子最窄处的宽度$L$也比:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}长得多。那么求$\frac1N\ln Z$时，可以取${Z\approx\frac1{N!}\Bigl(\frac V{\lambda_{\mathrm{th}}^3}\Bigr)^N}$，$\frac1N\ln Z$的误差不超过$\frac NV\lambda_{\mathrm{th}}^3$、$\frac{\lambda_{\mathrm{th}}}L$这样的量级。

:::proof
**证明思路**：原子全都错开的微观态，除以$N!$以后正好算一遍。有一对同格的，编法只有$\frac{N!}2$种，除完只算了半遍。

它该算几遍，要看是哪种粒子。[古典概型](lesson:math.probability.classical-probability)第 8 题列过两种规定：有的粒子算一遍，有的粒子根本不许同格。要比的，是全部微观态加起来以后，$\ln Z$错多少。

格数记作${M=\frac V{\lambda_{\mathrm{th}}^3}}$，各格的机会当作相同，$Z$就和微观态的个数成正比。三种数法各得

$$
\frac{M(M-1)\cdots(M-N+1)}{N!},\qquad\frac{M^N}{N!},\qquad\frac{M(M+1)\cdots(M+N-1)}{N!} .
$$

左边不许同格，是$\binom MN$。中间是编了号随便放，再除以$N!$。右边许同格、各算一遍，是$\binom{M+N-1}N$，和[爱因斯坦固体的多重性](lesson:physics.thermal-physics.microstates#thm-einstein-multiplicity)是同一种数法。格子对应那里的振子，原子对应那里的一份份能量。

三个式子，分母都是$N!$，上面都是$N$个数相乘，中间那个式子的每个数都是$M$。第${i+1}$个数，左边是${M-i}$，右边是${M+i}$。和中间的比，多乘了${1\mp\frac iM}$。

${i<N}$，而${N\ll M}$，所以$\frac iM$很小。取对数，这一个数就约改了$\mp\frac iM$。

再看编了号随便放。放第${i+1}$个时，前面已有$i$个，各有$\frac1M$的机会和它同格。所以它平均正好凑成$\frac iM$对。

凑成的对、对数的改变，都从第一个加到第$N$个。平均约有$\frac{N^2}{2M}$对同格，$\ln Z$约差$\mp\frac{N^2}{2M}$。所以平均每有一对，不许同格的约少 1，各算一遍的约多 1。

$\frac{N^2}{2M}$就是$\frac N2\cdot\frac NV\lambda_{\mathrm{th}}^3$。除以$N$，每个原子只错约$\frac12\cdot\frac NV\lambda_{\mathrm{th}}^3$。

上面把各格的机会当作相同。其实能量低的微观态更容易占，能量是$\varepsilon$的，机会是$\frac1{Z_1}e^{-\varepsilon/\kB T}$。两个原子处在同一个微观态的机会，就是把各个机会平方，再加起来。

平方使指数加倍，好比温度减半。所以加出来的，是$Z_1$在温度$\frac T2$时的值，除以它在$T$时的值的平方。$Z_1$和温度的幂成正比，温度减半，它只乘上一个零点几的数。

它在$T$时的值就是$M$，所以这个机会是$\frac1M$的零点几倍，量级不变。$\ln Z$改多少，仍看平均有几对，这里不证。这一步是估计大小，不是严格的证明。

再加上求和换成积分的误差。每个方向少$\frac12$，和$\frac L{\lambda_{\mathrm{th}}}$比，相对误差约是$\frac{\lambda_{\mathrm{th}}}{2L}$。三个方向加起来，每个原子的$\ln Z_1$错的就是$\frac{\lambda_{\mathrm{th}}}L$的量级。
:::

读法：准的是每个原子分到的$\frac1N\ln Z$，不是$Z$自己。1 摩尔氦的$\ln Z$约是$8\times10^{24}$，照上面的估法，错的约$10^{18}$，只占千万分之一。$Z$自己却要错到约$e^{10^{18}}$倍。

自由能和由它求导得来的各个量，用的都是$\ln Z$。可是一个量错得少，它的导数不一定也错得少，要看错的那一点变得快不快。

这里错的那一点，主要有两份，一份来自同格，一份来自求和换成积分。盒子的形状不变时，两份都只含$T$、$V$、$N$的幂。其中一个改百分之一，每份至多改约百分之二，变得很平缓。

所以求导以后，错的仍是这个量级，各个量都可以放心用，这里不证。

边界情况：$\frac NV\lambda_{\mathrm{th}}^3$不小时，同格的怎样数就要紧了，除以$N!$不再管用，见[费米-狄拉克分布与玻色-爱因斯坦分布](lesson:physics.thermal-physics.quantum-statistics)。

### 稀不稀，拿热波长去量

每个原子平均占体积$\frac VN$，它的立方根就是原子的间距。所以${\frac NV\lambda_{\mathrm{th}}^3\ll1}$说的是，:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}比间距短得多。

拿两样东西试一试，都取$300\,\mathrm K$。一样是 1 标准大气压的空气，分子都当作氮分子。另一样是铜里能跑动的电子，每立方米约有$8.5\times10^{28}$个。

| | 热波长 | 间距 | $\frac NV\lambda_{\mathrm{th}}^3$ |
| --- | --- | --- | --- |
| 空气的分子 | $0.019\,\mathrm{nm}$ | $3.4\,\mathrm{nm}$ | $1.7\times10^{-7}$ |
| 铜里的电子 | $4.3\,\mathrm{nm}$ | $0.23\,\mathrm{nm}$ | $6.8\times10^3$ |

空气远远合得上。电子轻得多，又密得多，一个小格里要挤几千个，这套数法完全不能用。要让这个数降到 1，得把:term[温度]{id="physics.thermal-physics.temperature"}升到约十万开，铜早就不是固体了。金属里的电子怎样数，见[简并费米气体](lesson:physics.thermal-physics.fermi-gas)。

判断分子整体的运动能不能用经典力学算，也看它，再加上盒子比热波长宽得多。它不管分子内部的转动和振动。它也不管分子之间的作用，那要另外看分子之间离得够不够远。

### 压强、内能和熵

$N$很大，由:term[斯特林公式]{id="physics.thermal-physics.stirling-approximation"}（Stirling's formula），${\ln N!\approx N\ln N-N}$。所以:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）是

$$
F=-\kB T\ln Z\approx-N\kB T\Bigl[\ln\frac V{N\lambda_{\mathrm{th}}^3}+1\Bigr] .
$$

对$V$求导，${p=-\pdvc FV{T,N}=\frac{N\kB T}V}$，正是:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）的:term[状态方程]{id="physics.thermal-physics.equation-of-state"}（equation of state）。

再看能量。$\lambda_{\mathrm{th}}^3$和$T^{-3/2}$成正比。所以$\ln Z$里和:term[温度]{id="physics.thermal-physics.temperature"}有关的，只有$\frac{3N}2\ln T$。:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）是${U=\kB T^2\cdot\frac{3N}{2T}=\frac32N\kB T}$，也和[气体动理论](lesson:physics.thermal-physics.kinetic-theory#thm-temperature-ke)一样。

两个结果里都没有$h$，格子多大不影响它们。$h$留在:term[熵]{id="physics.thermal-physics.entropy"}里。

::anchor{id="thm-sackur-tetrode"}
**定理（:term[萨克尔-泰特罗德公式]{id="physics.thermal-physics.sackur-tetrode-equation"}，Sackur–Tetrode equation）**　设单原子理想气体有$N$个同种原子，${\frac NV\lambda_{\mathrm{th}}^3\ll1}$，$N$很大，盒子各处都比:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}宽得多。每个原子的内部只算一个状态，交换两个原子不算新的:term[微观态]{id="physics.thermal-physics.microstate"}。那么它在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）的熵是${S\approx N\kB\Bigl[\ln\frac V{N\lambda_{\mathrm{th}}^3}+\frac52\Bigr]}$。

:::proof
**证明**：${S=\frac{U-F}T}$。前一项给出$\frac32N\kB$，后一项给出$N\kB\Bigl[\ln\frac V{N\lambda_{\mathrm{th}}^3}+1\Bigr]$，相加就是。
:::

读法：$\frac V{N\lambda_{\mathrm{th}}^3}$是平均每个原子有几个格子。格子越宽裕，熵越大。

把$\lambda_{\mathrm{th}}$代进去，含温度的一项是$\frac32N\kB\ln T$，含体积的一项是$N\kB\ln V$。[克劳修斯不等式与熵](lesson:physics.thermal-physics.entropy)里，由:term[热量]{id="physics.thermal-physics.heat"}（heat）算出的也是这两项，后面跟着一个定不下来的常数。现在常数定下来了。

萨克尔（Otto Sackur）和泰特罗德（Hugo Tetrode）在 1912 年前后各自得到它，那时量子力学还没有建立。

边界情况：$T$趋于 0 时，式子给出负无穷。这不要紧。温度越低，$\lambda_{\mathrm{th}}$越长，还没有到 0，稀薄的条件就已经不成立了。[热力学第三定律](lesson:physics.thermal-physics.third-law)第 7 题说经典的式子不能外推到$T\to0$，这里看得出从哪里起不能用。

压得太密也一样。$\frac NV\lambda_{\mathrm{th}}^3$到了约 12，式子给出的熵才变成负的，那时条件早已不成立。

### 两瓶气体合起来

回到开头。每瓶有$N$个原子，体积是$V$，每个原子平均有$\frac V{N\lambda_{\mathrm{th}}^3}$个格子。

两瓶是不同的气体时，抽掉板，每种原子仍是$N$个，体积成了$2V$。两种原子认得出彼此，各除各的$N!$。每种的:term[熵]{id="physics.thermal-physics.entropy"}多$N\kB\ln2$，一共多$2N\kB\ln2$。

两瓶是同种气体时，抽掉板，$2N$个原子共有体积$2V$。平均每个原子的格子数没有变，熵也就不增加。每个原子能去的地方确实多了一倍，可是和它分地方的同类也多了一倍。

要是给原子编号，用$Z_1^N$来算，熵里就只有$\ln\frac V{\lambda_{\mathrm{th}}^3}$，没有除以$N$。这时同种气体合起来，每个原子也多$\kB\ln2$，一共也多$2N\kB\ln2$。

再把板插回去，两瓶又各照$Z_1^N$算，熵就降回原来的数。一抽一插，气体没有变样，熵却来回变。这和热力学矛盾。

::anchor{id="def-gibbs-paradox"}
两瓶:term[理想气体]{id="physics.thermal-physics.ideal-gas"}各有$N$个原子，同温同压，抽掉中间的隔板。只要是两种气体，不论多么相像，熵都多$2N\kB\ln2$。要是同一种气体，熵就不增加，可是给原子编号、每瓶各照$Z_1^N$算，也得到$2N\kB\ln2$，$Z_1$是一个原子的:term[配分函数]{id="physics.thermal-physics.partition-function"}。这叫作:term[吉布斯佯谬]{id="physics.thermal-physics.gibbs-paradox"}（Gibbs paradox）。

为什么叫佯谬：矛盾不出在热力学，出在$Z_1^N$的数法。它给同种原子编了号，又当作说得出每瓶装的是哪几号。

插回板以后，就算原子真有号，哪几号在左边也说不出来。把$2N$个号平分给两瓶，有$\frac{(2N)!}{(N!)^2}$种分法，机会都一样。各照$Z_1^N$算，只算了其中一种。熵就少了$\kB\ln\frac{(2N)!}{(N!)^2}$，约是$2N\kB\ln2$，正是降掉的那一份。

边界情况：只看一瓶气体、原子数不变时，这个矛盾显不出来。除不除以$N!$，熵只差$\kB\ln N!$。$N$不变，它就是常数，压强、:term[内能]{id="physics.thermal-physics.internal-energy"}、熵变都看不出来。

[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function#thm-gibbs-entropy-agrees)说，由概率算的熵和热力学的熵只差一个常数，它可以和粒子数有关。$\kB\ln N!$就是这样的常数。

粒子数一变，它就不能随便取。两瓶合起来，$\ln(2N)!$比$2\ln N!$约多$2N\ln2$。这正好是各照$Z_1^N$算时多出的那一份。

定下它的，是:term[微观态]{id="physics.thermal-physics.microstate"}的数法。:term[吉布斯熵]{id="physics.thermal-physics.gibbs-entropy"}（Gibbs entropy）${-\kB\sum_iP_i\ln P_i}$里，$i$跑遍的是不编号的微观态。编了号，一个微观态拆成约$N!$个，各分到$\frac1{N!}$的概率，熵就白白多出$\kB\ln N!$。

:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}（Boltzmann entropy）$\kB\ln\Omega$也一样，$\Omega$数的是不编号的。两种熵这样数，大系统得到的是同一个公式。

### 分子内部的运动

氮分子还会转动、振动。气体不能写成$Z_1^N$，为什么[内部的那一份却可以逐个分子相乘](lesson:physics.thermal-physics.partition-function#thm-independent-product)？那里当作已知，现在说得出理由。

气体稀薄时，一个分子和别人同格的机会极小。于是格子可以替分子当记号。「第 17 格里的那个分子转得快」，这句话说得清楚，不用知道它是几号分子。

所以清单分两半写。前一半写哪些格子里有分子，编号会数重，要除以$N!$。后一半写每个有分子的格子里，那个分子内部怎样，一个分子一行，没有数重。于是

$$
Z\approx\frac1{N!}\Bigl(\frac V{\lambda_{\mathrm{th}}^3}\Bigr)^NZ_{\text{内}}^N ,
$$

$Z_{\text{内}}$是一个分子内部运动的:term[配分函数]{id="physics.thermal-physics.partition-function"}，$\lambda_{\mathrm{th}}$里的$m$是整个分子的质量。

除了$N$很大，条件有三条。

- 气体稀薄，${\frac NV\lambda_{\mathrm{th}}^3\ll1}$，盒子各处都比:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}宽得多。
- 分子之间的作用不计。
- 分子内部处在哪个:term[微观态]{id="physics.thermal-physics.microstate"}，和它的平动互不限制，能量相加，内部的能量也不随体积变。

三条都合时，压强仍是$\frac{N\kB T}V$，:term[内能]{id="physics.thermal-physics.internal-energy"}和:term[熵]{id="physics.thermal-physics.entropy"}各添上内部的一份。

### 气体的化学势是负的

:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）是[$F$对$N$的导数](lesson:physics.thermal-physics.chemical-potential#thm-mu-free-energy)。和$N$有关的常数已经定好，现在可以求了。

::anchor{id="thm-ideal-gas-mu"}
**定理**　设单原子:term[理想气体]{id="physics.thermal-physics.ideal-gas"}合:term[萨克尔-泰特罗德公式]{id="physics.thermal-physics.sackur-tetrode-equation"}的条件。能量从静止的原子算起，:term[熵]{id="physics.thermal-physics.entropy"}取那个公式的值。那么${\mu=\pdvc FN{T,V}\approx-\kB T\ln\frac V{N\lambda_{\mathrm{th}}^3}}$。因为${\frac NV\lambda_{\mathrm{th}}^3\ll1}$，它是负的。

:::proof
**证明**：$F$里，$N$前面的方括号给出$-\kB T\Bigl[\ln\frac V{N\lambda_{\mathrm{th}}^3}+1\Bigr]$。方括号里的$-\ln N$求导，再乘$-N\kB T$，给出$+\kB T$。两者相加就是。
:::

读法：:term[温度]{id="physics.thermal-physics.temperature"}、体积不变，多放进一个原子，自由能反而降低。它带来$\frac32\kB T$的能量，可是能选的格子极多，带来的熵更要紧。

[化学势与开放系统](lesson:physics.thermal-physics.chemical-potential)第 7 题说，单说化学势是正是负没有意义，要先约定两个零点。这里约定好了：静止的原子能量为 0，熵照不编号的:term[微观态]{id="physics.thermal-physics.microstate"}数出来。常温常压的气体，化学势是负的，说的就是这套约定。

也可以和那一节的例 1 对一对。把${\frac VN=\frac{\kB T}p}$代进去，

$$
\mu=\kB T\ln\frac{p\lambda_{\mathrm{th}}^3}{\kB T} .
$$

温度不变时，压强从$p_0$变到$p$，它就多$\kB T\ln\frac p{p_0}$，正是那里的式子。那里定不下来的$\mu(T,p_0)$，现在也有了值。

边界情况：分子有内部运动时，$\mu$再添一项$-\kB T\ln Z_{\text{内}}$。内部的能量从最低一级算起，${Z_{\text{内}}\ge1}$，所以这一项不会是正的。

## 几何图像

![左图：相距 L 的两堵墙之间，从下往上画着四个驻波，标着 n = 1、2、3、4，两头都不动，依次装下 1、2、3、4 个半波长，每个驻波画了实线和虚线两个时刻。右图分左右两列，左列写着给原子编号，右列写着微观态，都是并排的甲、乙、丙三个格子。上面一组：1 号在甲、2 号在乙，和 2 号在甲、1 号在乙，两条线并到右边同一个微观态，甲、乙各有一个圆点，下面写着两种编号，一个微观态：除以 2 正好。下面一组：1 号、2 号同在甲格，箭头指向甲格里有两个圆点的微观态，下面写着同在一格，只有一种编号：不该再除以 2](states-and-labels.svg)

左：相距$L$的两堵墙之间，编号最小的四个驻波，实线和虚线是相隔半个周期的两个时刻。编号每加 1，就多装下半个波长。

右：两个原子，三个格子。分在两格时，两种编号说的是同一个:term[微观态]{id="physics.thermal-physics.microstate"}。

## 例题

### 例 1　氪气的熵

$298.15\,\mathrm K$、$1.00\times10^5\,\mathrm{Pa}$时，1 摩尔氪气（krypton）的:term[熵]{id="physics.thermal-physics.entropy"}是多少？氪是单原子气体，:term[摩尔质量]{id="physics.thermal-physics.molar-mass"}（molar mass）是$83.80\,\mathrm{g/mol}$。

**为什么想到这么做**：公式里要的是每个原子有几个格子。压强和:term[温度]{id="physics.thermal-physics.temperature"}定了，每个原子占的体积就是$\frac{\kB T}p$，再除以$\lambda_{\mathrm{th}}^3$。

**推导**：一个原子的质量约是$1.392\times10^{-25}\,\mathrm{kg}$，:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}约是$1.104\times10^{-11}\,\mathrm m$。所以

$$
\frac V{N\lambda_{\mathrm{th}}^3}\approx\frac{4.116\times10^{-26}\,\mathrm{m^3}}{(1.104\times10^{-11}\,\mathrm m)^3}\approx3.06\times10^7 .
$$

稀薄的条件合得上。它的对数约是 17.235，1 摩尔的$N\kB$就是$R$，

$$
S\approx8.314\times(17.235+2.5)\,\mathrm{J/K}\approx164.1\,\mathrm{J/K} .
$$

每个原子有约三千万个格子可选，熵就是这样来的。

还有一条完全不同的路。从接近:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）的固体氪起，一点一点量吸的热，除以温度加起来，再加上熔化、汽化两步的熵变。

这样得到的，只是和绝对零度时的熵之差。把绝对零度时的熵取作 0，才能和公式比，见[热力学第三定律](lesson:physics.thermal-physics.third-law)。量出来的约是$163.9\,\mathrm{J/K}$，误差零点几（暂找不到来源）。

一边只用量热器和温度计，一边只用$h$、$\kB$和原子的质量，两个数对上了。天然的氪混着几种同位素（isotope），混合多出的熵，两边都没有算。

拿手册上的数来核对时要当心。稀有气体的熵，手册上多半就是用这个公式算的，那样只是自己核对自己。

### 例 2　氮气的化学势

$300\,\mathrm K$、1 标准大气压（$101\,325\,\mathrm{Pa}$）的氮气，只算平动，每个分子的:term[化学势]{id="physics.thermal-physics.chemical-potential"}是多少？算上转动呢？加压到 100 倍，它会不会变成正的？

一个氮分子的质量取$4.65\times10^{-26}\,\mathrm{kg}$。分子转动的:term[配分函数]{id="physics.thermal-physics.partition-function"}约是 52，从最低的转动能级算起。

**为什么想到这么做**：先算$\frac NV\lambda_{\mathrm{th}}^3$，取对数再乘$\kB T$。转动是内部运动，只添一项。压强变了，用$\kB T\ln\frac p{p_0}$。

**推导**：空气那一行已经算过，${\frac NV\lambda_{\mathrm{th}}^3\approx1.7\times10^{-7}}$，对数约是$-15.6$。${\kB T\approx0.02585\,\mathrm{eV}}$，所以只算平动时，${\mu\approx-0.403\,\mathrm{eV}}$。

转动再添${-\kB T\ln52\approx-0.102\,\mathrm{eV}}$，一共约$-0.505\,\mathrm{eV}$。振动在这个:term[温度]{id="physics.thermal-physics.temperature"}几乎冻住，配分函数几乎是 1，不用再添。

加压到 100 倍，多出${\kB T\ln100\approx0.119\,\mathrm{eV}}$，仍约是$-0.386\,\mathrm{eV}$。这时把氮气当:term[理想气体]{id="physics.thermal-physics.ideal-gas"}已经有些粗，但影响不了正负。

化学势约是$-20\kB T$，离 0 很远。压强藏在对数里，变 100 倍也只挪动几个$\kB T$。

## 常见误区

- 「除以$N!$，是为了凑出对的答案。」不对。历史上确实先由:term[熵]{id="physics.thermal-physics.entropy"}该和原子数成正比，想到要除以它。后来量子力学说明了理由：编号不同、别的都一样，说的本来就是同一个:term[微观态]{id="physics.thermal-physics.microstate"}。
- 「:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}就是每个原子的德布罗意波长。」不对。原子有快有慢，德布罗意波长各不相同，还随碰撞改变。热波长说的是，这群原子的波长大致有多长。
