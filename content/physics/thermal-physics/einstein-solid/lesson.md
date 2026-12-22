---
id: physics.thermal-physics.einstein-solid
title: |
  爱因斯坦固体与热容
goal: |
  会用量子化的振子求固体的热容，并说明低温下能量均分为什么失效。
prerequisites: [physics.thermal-physics.partition-function, physics.quantum-mechanics.photons]
minutes: 72
summary: |
  从最低级算起，频率为$\nu$的振子平均能量是${\frac{h\nu}{e^{h\nu/\kB T}-1}}$；${\kB T\ll h\nu}$时热容接近零。
status: reviewed
---

## 这一节要回答的问题

由:term[能量均分定理]{id="physics.thermal-physics.equipartition-theorem"}（equipartition theorem），一种原子组成的固体，:term[摩尔热容]{id="physics.thermal-physics.molar-heat-capacity"}（molar heat capacity）都该约是$3R$，也就是$24.9\,\mathrm{J/(mol\cdot K)}$。室温下，铜和铅差不多真是这样。

金刚石在室温下却只有约$6.1\,\mathrm{J/(mol\cdot K)}$，不到四分之一，冷下去还要小得多。同样是原子在平衡位置附近振动，能量均分错在哪里？

## 讲解

### 一份能量有多大

1900 年，普朗克（Max Planck）研究:term[热辐射]{id="physics.thermal-physics.thermal-radiation"}（thermal radiation）时，设想振子（oscillator）的能量只能一份一份地变。频率为$\nu$的振子，一份是$h\nu$，$h$是普朗克常量（Planck constant）。1905 年，爱因斯坦（Albert Einstein）把光也看成一份一份的，频率为$\nu$的[光子](lesson:physics.quantum-mechanics.photons#def-photon)（photon）能量正是$h\nu$。

1907 年，他又往前走了一步：固体里原子的振动，也该这样算。

模型就是[微观态与多重性](lesson:physics.thermal-physics.microstates#def-einstein-solid)里的:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"}（Einstein solid）。一个原子照旧算三个振子。振子之间牵连很弱，牵连的能量不计。这里只补一条：一份能量$\varepsilon$就是$h\nu$，$\nu$是振子每秒振动的次数。

振动越快，一份就越大。简谐运动（simple harmonic motion）的频率是${\frac1{2\pi}\sqrt{\frac km}}$，$k$是劲度系数（spring constant）。原子轻，把它拉回去的力又硬，频率就高。金刚石两样都占了。

能级（energy level）间隔相等，每一级只有一个:term[微观态]{id="physics.thermal-physics.microstate"}（microstate），这是量子力学的结论，见[量子谐振子：升降算符](lesson:physics.quantum-mechanics.oscillator-ladder)。这里当作模型的设定。

那里还会得到，最低一级的能量不是 0，是$\frac12h\nu$，叫作:term[零点能]{id="physics.quantum-mechanics.zero-point-energy"}（zero-point energy）。每个微观态的能量都加上同一个常数，[热容和熵都不变](lesson:physics.thermal-physics.partition-function#thm-energy-shift)。所以下面从最低一级算起，把它当作 0。

### 一个振子平均有多少能量

先不管整块固体，只盯住一个振子。能量要一整份才收得下，它平均拿得到多少？

::anchor{id="thm-oscillator-mean-energy"}
**定理**　设频率为$\nu$的一个振子和:term[温度]{id="physics.thermal-physics.temperature"}（temperature）为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution）。从最低一级算起，它的能量只能是${0,h\nu,2h\nu,3h\nu,\dots}$，每一级只有一个:term[微观态]{id="physics.thermal-physics.microstate"}。那么它平均有${\langle n\rangle=\frac1{e^{h\nu/\kB T}-1}}$份能量，平均能量是${\langle\varepsilon\rangle=\frac{h\nu}{e^{h\nu/\kB T}-1}}$。$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。

:::proof
**证明**：记${\beta=\frac1{\kB T}}$，${q=e^{-\beta h\nu}}$，${0<q<1}$。有$n$份能量的那一级，:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}（Boltzmann factor）是$q^n$。加起来是[几何级数](lesson:math.calculus.series#thm-geometric-series)（geometric series），所以:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function）是

$$
Z_1=\sum_{n=0}^\infty q^n=\frac1{1-q}=\frac1{1-e^{-\beta h\nu}} .
$$

它在每个温度都是有限的，$\nu$又是取定的数，[平均能量的定理](lesson:physics.thermal-physics.partition-function#thm-mean-energy)用得上：

$$
\langle\varepsilon\rangle=-\dv{\ln Z_1}\beta=\dv{}\beta\ln\bigl(1-e^{-\beta h\nu}\bigr)=\frac{h\nu\,e^{-\beta h\nu}}{1-e^{-\beta h\nu}}=\frac{h\nu}{e^{\beta h\nu}-1} .
$$

一份是$h\nu$，除以它就是平均份数。
:::

读法：平均有几份，只看一份能量$h\nu$是$\kB T$的多少倍。拿两头各算一个数：

| $\frac{h\nu}{\kB T}$ | 平均几份 | 平均能量占$\kB T$的 |
| --- | --- | --- |
| 0.1 | 9.5 | 95% |
| 5 | 0.0068 | 3.4% |

一份很小时，振子拿得到许多份，合起来接近$\kB T$。一份是$\kB T$的 5 倍时，约一百五十个振子才摊到一份。

这个结果和[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy)例 1 对得上。那里的固体能量给定，由数微观态得到${\frac1T=\frac{\kB}\varepsilon\ln\bigl(1+\frac1{\bar q}\bigr)}$，$\bar q$是平均每个振子的份数。解出$\bar q$，正是${\frac1{e^{\varepsilon/\kB T}-1}}$。一个给定能量，一个给定温度，固体很大时，两条路走到同一处。

边界情况：能级要等间隔，振动幅度大了就不严格。每一级也只能有一个微观态。同一个频率有两种、三种振动方向时，算作两个、三个振子，每个各用一次定理。

### 振子的热容

平均能量随:term[温度]{id="physics.thermal-physics.temperature"}变得多快，就是这个振子给:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）添的一份。

::anchor{id="thm-oscillator-heat-capacity"}
**定理**　设频率为$\nu$的一个振子和温度为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}，能级是${0,h\nu,2h\nu,\dots}$，每一级只有一个:term[微观态]{id="physics.thermal-physics.microstate"}。$\nu$不随温度变。记${x=\frac{h\nu}{\kB T}}$，它的平均能量是$\langle\varepsilon\rangle$，那么${\dv{\langle\varepsilon\rangle}T=\kB\frac{x^2e^x}{(e^x-1)^2}}$。

:::proof
**证明**：$x$随$T$变，${\dv xT=-\frac xT}$。对${\langle\varepsilon\rangle=\frac{h\nu}{e^x-1}}$求导，由链式法则（chain rule），

$$
\dv{\langle\varepsilon\rangle}T=-\frac{h\nu\,e^x}{(e^x-1)^2}\cdot\Bigl(-\frac xT\Bigr)=\frac{h\nu}T\cdot\frac{x\,e^x}{(e^x-1)^2} .
$$

$\frac{h\nu}T$就是$\kB x$，代进去即得。
:::

读法：能量均分会给每个振子$\kB$，后面那个分数是打的折扣。折扣多大，也只看$x$。

### 一摩尔固体

固体里的振子频率都是$\nu$。把$\frac{h\nu}{\kB}$单独起个名字，式子就更干净。

::anchor{id="def-einstein-temperature"}
设:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"}里每个振子的频率都是$\nu$。${\theta_{\mathrm E}=\frac{h\nu}{\kB}}$叫作它的:term[爱因斯坦温度]{id="physics.thermal-physics.einstein-temperature"}（Einstein temperature）。

读法：一份能量，折合成:term[温度]{id="physics.thermal-physics.temperature"}是多少开。

为什么这样定义：:term[热容]{id="physics.thermal-physics.heat-capacity"}打的折扣里，$h$、$\nu$、$\kB$只以这一个组合出现。${x=\frac{\theta_{\mathrm E}}T}$，一种固体就只剩这一个数。横轴画$\frac T{\theta_{\mathrm E}}$，照模型，各种固体的热容曲线会重合成一条。

边界情况：它是模型的参数，通常由热容的数据凑出来，温度计量不到它。真的固体不严格合这个模型，用不同温度的数据，凑出的$\theta_{\mathrm E}$会差一些。

::anchor{id="thm-einstein-heat-capacity"}
**定理**　把一种原子组成的固体当作爱因斯坦固体，一个原子算三个振子，振子之间牵连的能量不计。振子的频率都是$\nu$，从最低一级算起，能级是${0,h\nu,2h\nu,\dots}$，每一级只有一个:term[微观态]{id="physics.thermal-physics.microstate"}。固体和温度为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}，体积不变，$\nu$也不变。记${x=\frac{h\nu}{\kB T}=\frac{\theta_{\mathrm E}}T}$，它的:term[定容摩尔热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}（molar heat capacity at constant volume）是${C_{V,\mathrm m}=3R\frac{x^2e^x}{(e^x-1)^2}}$。

:::proof
**证明**：一摩尔固体有$3N_{\mathrm A}$个振子，$N_{\mathrm A}$是:term[阿伏伽德罗常量]{id="physics.thermal-physics.avogadro-constant"}（Avogadro constant）。原子各占一个格点，振子分得清。一个振子处在哪一级，不限制别的振子。牵连的能量不计，总能量就是各自之和。

所以[配分函数相乘](lesson:physics.thermal-physics.partition-function#thm-independent-product)，热容相加。每个振子的一份已经求出，乘上$3N_{\mathrm A}$，${3N_{\mathrm A}\kB=3R}$。
:::

读法：$3R$是能量均分给的答案，后面的分数是打的折扣。实验多半在压强不变时量热容，它比定容的稍大。室温下，铜约大百分之三，金刚石差得更少，这里不去分。

### 高温和低温

把折扣在两头看清楚。

::anchor{id="thm-oscillator-limits"}
**定理**　设频率为$\nu$的一个振子和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}，$\nu$不随温度变。从最低一级算起，能级是${0,h\nu,2h\nu,\dots}$，每一级只有一个:term[微观态]{id="physics.thermal-physics.microstate"}，记${x=\frac{h\nu}{\kB T}}$。$x$很小时，平均能量是${\langle\varepsilon\rangle=\kB T-\frac12h\nu+\frac{(h\nu)^2}{12\kB T}+\cdots}$，:term[热容]{id="physics.thermal-physics.heat-capacity"}是${\kB\bigl(1-\frac{x^2}{12}+\cdots\bigr)}$，略去的项都含$x$更高的次方。$x$很大时，热容近似是$\kB x^2e^{-x}$，相对误差约$2e^{-x}$。

:::proof
**证明**：先看$x$很小。平均能量是$\kB T$乘$\frac x{e^x-1}$。给后者加上$\frac x2$，通分，分子、分母再同乘$e^{-x/2}$，

$$
\frac x{e^x-1}+\frac x2=\frac x2\cdot\frac{e^x+1}{e^x-1}=\frac x2\cdot\frac{e^{x/2}+e^{-x/2}}{e^{x/2}-e^{-x/2}} .
$$

把$x$换成$-x$，右边不变，所以展开后只有偶次项。用[指数函数的展开](lesson:math.calculus.taylor-series#thm-exp-sin-cos-series)，分子是${2\bigl(1+\frac{x^2}8+\cdots\bigr)}$，分母是${x\bigl(1+\frac{x^2}{24}+\cdots\bigr)}$。右边就是${1+\frac{x^2}8-\frac{x^2}{24}+\cdots=1+\frac{x^2}{12}+\cdots}$。

减去$\frac x2$，再乘$\kB T$，得到平均能量的展开。这是$x$的幂级数，$x$不大时可以逐项对$T$求导。第一项给出$\kB$，第二项是常数，什么也不给，第三项给出$-\frac{\kB x^2}{12}$。

再看$x$很大。${(e^x-1)^2=e^{2x}(1-e^{-x})^2}$，所以准确地有

$$
\frac{x^2e^x}{(e^x-1)^2}=\frac{x^2e^{-x}}{(1-e^{-x})^2} .
$$

$x$很大时分母接近 1，$\frac1{(1-e^{-x})^2}$约是${1+2e^{-x}}$。
:::

高温的读法：第一项是能量均分给的$\kB T$。后面少掉的半份，来自能量的零点。能级从 0 算起，平均能量就比$\kB T$少约半份。要是把最低一级记作$\frac12h\nu$，每一级都抬高半份，这一项正好抵消。

只写到这一项，误差约是$\frac x{12}$份。热容里连半份也不见了，它是常数，求导就没有了。

温度是$\theta_{\mathrm E}$的 2 倍时，热容只比$3R$少约 2%，[杜隆-珀蒂定律](lesson:physics.thermal-physics.equipartition#thm-dulong-petit)（Dulong–Petit law）回来了。铜和铅的$\theta_{\mathrm E}$比室温低，所以室温下就接近$3R$。

低温的读法：$x^2$涨得再快，也敌不过$e^{-x}$。温度降到$\theta_{\mathrm E}$的$\frac1{10}$，热容只剩$3R$的约 0.45%。再降一半，就不到百万分之一。

别把近似和极限混在一起。$\kB x^2e^{-x}$是低温时热容的近似，温度越低，两者之比越接近 1。热容自己的极限是 0。

边界情况：真的固体热得厉害时，振动的幅度大了，势能里不再只有平方项。热容往往会略超出$3R$，这个模型管不到。

### 能量均分错在哪里

:term[能量均分定理]{id="physics.thermal-physics.equipartition-theorem"}的[证明](lesson:physics.thermal-physics.boltzmann-distribution#thm-equipartition-proof)要求经典力学（classical mechanics）适用。平方项里的$u$取遍全体实数，小格在$u$上是均匀的。于是$u$的概率密度（probability density）和$e^{-\beta au^2}$成正比，再求平均，每个平方项得到$\frac12\kB T$。

振子有动能、势能两个平方项，照这样算就是$\kB T$。错在一开头：位置和速度可以随意取值，能量也就能随意取值。真的振子只有一级一级的能量，没有那些中间的状态可数。后面求平均的一步没有算错，是前提不成立。

错得要不要紧，看一份有多大。$h\nu$比$\kB T$小得多时，能级很密，一级一级地加和连续地积分差不多。能量均分是很好的近似，但仍是近似，从最低一级算起，每个振子还是差着约半份。

$h\nu$比$\kB T$大得多时，就全错了。振子要么一份不收，要么收下一整份。至少有一份能量的概率（probability），是除了最低一级以外各级的概率之和：

$$
\frac{q+q^2+q^3+\cdots}{Z_1}=q=e^{-h\nu/\kB T} .
$$

它极小时，振子几乎总停在最低一级。:term[温度]{id="physics.thermal-physics.temperature"}升高一点，它仍旧几乎总在那里，也就几乎不收能量。平时说这种振动被冻住了，就是这个意思。

室温的金刚石，$\frac{h\nu}{\kB T}$约是 4.4，见例 1。一百个振子里，只有一个多点不在最低一级。冻和醒之间没有一道界线，温度升高，振子是慢慢醒过来的。

### 分子的振动和转动

双原子分子（diatomic molecule）的两个原子沿键来回振动，也是一个振子。振动幅度不大时，能级近似等间隔。气体稀薄，振动和分子别的运动互不影响，就可以[单独算](lesson:physics.thermal-physics.partition-function#thm-independent-product)。频率为$\nu$的一种振动，给:term[定容摩尔热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}添上

$$
R\,\frac{x^2e^x}{(e^x-1)^2},\qquad x=\frac{h\nu}{\kB T} .
$$

一个分子只有一个这样的振子，所以是$R$，不是$3R$。氮分子的$\frac{h\nu}{\kB}$约是$3.39\times10^3\,\mathrm K$，是室温的十一倍多。室温下它的振动冻住了，:term[热容]{id="physics.thermal-physics.heat-capacity"}就只有平动和转动的$\frac52R$。

转动的能量也是一级一级的，可间隔不相等，越往上越宽，上面几条定理用不上。能级的式子这里不推。下面几个能量差由它算出，当作已知。

另外还借用两件事。分子的转动惯量（moment of inertia）越小，间隔越宽。同一个分子，间隔比$\kB T$宽得多时，转动照样冻住。

氮分子最低两级只差约${\kB\times6\,\mathrm K}$，还没冷到那里，氮气早已液化。氢分子轻得多，最低两级差约${\kB\times170\,\mathrm K}$。

不过氢有两种，正氢（orthohydrogen）和仲氢（parahydrogen）。相邻两级各归一种，见[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function)第 7 题。所以同一种氢要往上跳，得隔过一级。从各自最低的一级起，仲氢要约${\kB\times510\,\mathrm K}$，正氢要约${\kB\times850\,\mathrm K}$。

冷到五十开以下，两种氢都几乎跳不上去。它们的$C_{V,\mathrm m}$都降到约$\frac32R$，和单原子气体一样。:term[温度]{id="physics.thermal-physics.temperature"}在一百开上下时，仲氢已经醒了不少，正氢还几乎冻着，两种氢的热容差得很明显。

### 低温的实验说了什么

再看固体。模型说，低温的:term[热容]{id="physics.thermal-physics.heat-capacity"}大致按$e^{-x}$减小。照它算，1 摩尔金刚石冷到约$23\,\mathrm K$，全部振子加起来，平均只剩一份能量。

实测没有这么快。许多晶体在几开以下，热容和$T^3$成正比，见[热力学第三定律](lesson:physics.thermal-physics.third-law)。$T^3$也趋于零，却比$e^{-x}$慢得多。

毛病在「频率都一样」这一条。真的原子一个拉着一个，不是各振各的。许多原子可以一起慢慢地动，这样的振动频率很低，一份能量很小。

冷到几开，:term[热库]{id="physics.thermal-physics.heat-reservoir"}仍给得起这样小的一份。频率低的振动各有多少，怎样由它得到$T^3$，见[德拜模型](lesson:physics.thermal-physics.debye-model)。

低温时份数很少，还有一处要当心。两块一样的固体分能量，每块有$N$个振子，平均每个有$\bar q$份。$\bar q$很小时，[峰的相对宽度](lesson:physics.thermal-physics.stirling-approximation#thm-energy-sharing-peak)约是$\frac1{\sqrt{N\bar q}}$，不是$\frac1{\sqrt N}$。

照模型，1 摩尔金刚石在$100\,\mathrm K$时，$\bar q$约是$2\times10^{-6}$。算出的宽度约是$5\times10^{-10}$，仍然极窄。到了一共只剩一份能量的时候，起伏就和能量自己一样大。这时说这块固体有多少能量，只能指平均。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 12.5], y: [-1, 27] }
functions:
  - expr: "24.94*(s/(200*max(x, 0.02))/sinh(s/(200*max(x, 0.02))))^2"
    label: |
      爱因斯坦模型
  - expr: "24.94 + 0*x"
    label: |
      $3R$
points:
  - { x: "2.98", y: "6.1" }
sliders:
  - name: s
    min: 100
    max: 1500
    step: 10
    default: 500
    label: |
      爱因斯坦温度$\theta_{\mathrm E}$（K）
:::

横轴（图上写作 x）是:term[温度]{id="physics.thermal-physics.temperature"}，以$100\,\mathrm K$为单位。纵轴（图上写作 y）是:term[摩尔热容]{id="physics.thermal-physics.molar-heat-capacity"}，单位是$\mathrm{J/(mol\cdot K)}$。水平线是能量均分给的$3R$，圆点是金刚石在$25\,^\circ\mathrm C$的实测值。

每条曲线都从零起步，先贴着横轴，再升起来，慢慢靠近水平线。拖动滑块，曲线只是左右拉伸，样子不变。$\theta_{\mathrm E}$越大，升起来得越晚。拖到 1310，曲线正好穿过圆点。

## 例题

### 例 1　用一个数，预言一条曲线

金刚石在$25\,^\circ\mathrm C$的:term[摩尔热容]{id="physics.thermal-physics.molar-heat-capacity"}是$6.1\,\mathrm{J/(mol\cdot K)}$。把它当作:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"}，$\theta_{\mathrm E}$是多少？再预言它在$1000\,\mathrm K$和$100\,\mathrm K$的摩尔热容。取${R=8.314\,\mathrm{J/(mol\cdot K)}}$。

**为什么想到这么做**：模型里只有$\theta_{\mathrm E}$一个数不知道，一个数据就把它定下来了。往后再没有可以调的，别的:term[温度]{id="physics.thermal-physics.temperature"}全是预言，对不对由实验说了算。

**推导**：打的折扣是${\frac{6.1}{24.94}\approx0.2446}$，要解${\frac{x^2e^x}{(e^x-1)^2}=0.2446}$。它解不出现成的式子，就代数进去试：

| $x$ | 4.0 | 4.5 | 4.4 | 4.39 |
| --- | --- | --- | --- | --- |
| 折扣 | 0.3041 | 0.2300 | 0.2436 | 0.2450 |

所以${x\approx4.393}$，${\theta_{\mathrm E}\approx4.393\times298.15\,\mathrm K\approx1.31\times10^3\,\mathrm K}$。

$1000\,\mathrm K$时，${x=1.31}$，折扣约是 0.868，摩尔热容约是$21.7\,\mathrm{J/(mol\cdot K)}$。

$100\,\mathrm K$时，${x=13.1}$，折扣约是${x^2e^{-x}\approx3.5\times10^{-4}}$。摩尔热容只有约$0.009\,\mathrm{J/(mol\cdot K)}$。

高温这一头，预言是对的。19 世纪 70 年代，韦伯（Heinrich Friedrich Weber）把金刚石加热到约$1260\,\mathrm K$。它的:term[热容]{id="physics.thermal-physics.heat-capacity"}升到了$3R$的约 92%，模型算得约 91%。爱因斯坦 1907 年正是拿韦伯的数据来检验模型。

这也间接检验了:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}（fundamental postulate of statistical mechanics）。:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}是由它推出来的，这里的每一个数又都从玻尔兹曼分布算出。

低温这一头，方向对，快慢不对。$100\,\mathrm K$的实测值也小得可怜，却是$0.009$的二三十倍（暂找不到来源）。

### 例 2　氮气越热，热容越大

氮分子振动的$\frac{h\nu}{\kB}$取$3390\,\mathrm K$。:term[温度]{id="physics.thermal-physics.temperature"}是 300、1000、2000 K 时，振动各给氮气的$C_{V,\mathrm m}$添多少？平动和转动照$\frac52R$算，总共是多少？

再核对[能量均分定理](lesson:physics.thermal-physics.equipartition)例 1 的一句话：室温下，二氧化碳的两种弯曲振动各添约$0.45R$。弯曲振动的$\frac{h\nu}{\kB}$取$960\,\mathrm K$，温度取$300\,\mathrm K$。

**为什么想到这么做**：每种振动是一个振子，只要算出$x$，就知道它醒了几成。平动和转动在这些温度早已醒透，不用重算。

**推导**：逐个代进$\frac{x^2e^x}{(e^x-1)^2}$。

| $T$ | $x$ | 振动添的 | 总共 |
| --- | --- | --- | --- |
| $300\,\mathrm K$ | 11.3 | $0.0016R$ | $2.50R$ |
| $1000\,\mathrm K$ | 3.39 | $0.41R$ | $2.91R$ |
| $2000\,\mathrm K$ | 1.695 | $0.79R$ | $3.29R$ |

二氧化碳的弯曲振动，${x=\frac{960}{300}=3.2}$，算出约$0.454R$，和那句话对得上。

$300\,\mathrm K$时，不在最低一级的只占${e^{-11.3}\approx1.2\times10^{-5}}$。约八万个氮分子里才有一个。所以室温的氮气，:term[热容]{id="physics.thermal-physics.heat-capacity"}里几乎没有振动的份。到了上千开，每升高一度，就要多给不少热。

手册上的$C_{V,\mathrm m}$，后两个温度分别约是$2.93R$和$3.33R$，和算出的只差百分之一上下。多出的一点，来自模型略去的事：振动幅度大了，能级不再等间隔，转动也会把键拉长。

## 常见误区

- 「:term[温度]{id="physics.thermal-physics.temperature"}趋于:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）时，原子就停在平衡位置不动了。」不对，振子停在最低一级，那一级仍有$\frac12h\nu$的能量。这样的能量拿不走，原子的位置仍旧散开，平均动能也不是 0。:term[热容]{id="physics.thermal-physics.heat-capacity"}趋于零，说的是它几乎不再多收能量，不是它没有能量。
- 「到了$\theta_{\mathrm E}$，固体会忽然变样。」不对，热容在$\theta_{\mathrm E}$附近变得很平缓，没有哪个量跳一下。$\theta_{\mathrm E}$只告诉我们，温度比它高得多还是低得多时，该用哪一头的近似。
