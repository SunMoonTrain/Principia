---
id: physics.thermal-physics.grand-canonical
title: |
  巨正则分布
goal: |
  会写出能和外界交换粒子的系统的吉布斯因子和巨配分函数。
prerequisites: [physics.thermal-physics.boltzmann-distribution, physics.thermal-physics.chemical-potential]
minutes: 80
summary: |
  和粒子库接触的系统，微观态的概率是${\frac1\Xi e^{-(E-\mu N)/\kB T}}$。
status: reviewed
---

## 这一节要回答的问题

空气里有五分之一是氧气。混进千分之一的一氧化碳，人在里面待上几个小时，就可能昏迷，甚至死亡。

等到平衡，血液里运氧的位置有一半以上被一氧化碳占着。千分之一的东西，凭什么抢得过五分之一的？

## 讲解

### 一个位置，占还是不占

红细胞里的血红蛋白（hemoglobin）是运氧的蛋白质。一个血红蛋白分子有四个位置，每个位置能结合一个氧分子。

盯住其中一个位置。它有时空着，有时占着一个氧分子。氧分子从周围的血液里来，松开以后又回到血液里去。

[玻尔兹曼分布与配分函数](lesson:physics.thermal-physics.boltzmann-distribution)里的系统，只和:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）交换能量。这个位置还和周围交换粒子，是一个:term[开放系统]{id="physics.thermal-physics.open-system"}（open system）。固体表面上能吸住气体分子的一个位置，一屋子空气里划出的一小块，也都是这样。

::anchor{id="def-particle-reservoir"}
和系统接触、既交换能量又交换粒子、大得多的物体，拿走一点能量、几个粒子，:term[温度]{id="physics.thermal-physics.temperature"}（temperature）和:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）都几乎不变。它叫作:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}（particle reservoir），同时也是热库。

为什么这样规定：库的$T$和$\mu$都不变，这两个数就足以代表它。$\mu$照[化学势与开放系统](lesson:physics.thermal-physics.chemical-potential#def-chemical-potential)的约定，按每个粒子算。

边界情况：把一滴血封在小瓶里，水里溶着的氧就当不了粒子库。氧绝大部分结合在血红蛋白上，溶着的很少，多占上几成位置，它就明显变少。

:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）仍指系统自己的。现在清单上还要写明有几个粒子：第$i$个微观态有$N_i$个粒子，能量是$E_i$。

粒子是同一种，认不出谁是谁，两个调换一下，不算另一个微观态。这是量子力学的结论，这里当作已知，见[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)。所以清单上只写有几个、各在什么状态，不写是哪几个。

### 粒子库的分法怎样变

把系统和:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}合起来，和外界隔开。总能量$E_{\text{总}}$、总粒子数$N_{\text{总}}$都不变。系统处在:term[微观态]{id="physics.thermal-physics.microstate"}$i$时，库还有能量${E_{\text{总}}-E_i}$、粒子${N_{\text{总}}-N_i}$个。和$i$配得上的，就有$\Omega_{\text{库}}(E_{\text{总}}-E_i,\,N_{\text{总}}-N_i)$个微观态。

氧分子占上位置，放出能量。能量归了库，库的分法变多。可库也少了一个分子，分法又变少。两笔账要合起来算。

能量那一笔，:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution）已经算过。粒子这一笔，要看库的:term[熵]{id="physics.thermal-physics.entropy"}（entropy）怎样随粒子数变。粒子数能变时，:term[热力学基本方程]{id="physics.thermal-physics.fundamental-relation"}（fundamental thermodynamic relation）是${\dd U=T\dd S-p\,\dd V+\mu\,\dd N}$。把$\dd S$解出来，

$$
\dd S=\frac{\dd U+p\,\dd V-\mu\,\dd N}T,\qquad\pdvc SN{U,V}=-\frac\mu T .
$$

读法：能量、体积不变，多一个粒子，熵就多出$-\frac\mu T$。

热力学的熵只定到差一个常数，这个常数还可以随粒子数变。这一节把$S$取成:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}（Boltzmann entropy）$\kB\ln\Omega$，$\mu$也就跟着定下来。系统和库的微观态照同一套办法数，能量从同一个零点算。

::anchor{id="thm-grand-canonical"}
**定理（:term[巨正则分布]{id="physics.thermal-physics.grand-canonical-distribution"}，grand canonical distribution）**　设系统和:term[温度]{id="physics.thermal-physics.temperature"}为$T$、:term[化学势]{id="physics.thermal-physics.chemical-potential"}为$\mu$的粒子库接触，交换能量和一种粒子，各自的体积不变，之间牵连的能量不计。合起来和外界隔开，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}（fundamental postulate of statistical mechanics）成立，系统的微观态都能到达。粒子库很大时，系统处在能量为$E_i$、粒子数为$N_i$的微观态$i$的概率（probability）${P_i\approx\frac1\Xi e^{-(E_i-\mu N_i)/\kB T}}$，$\Xi$对各个微观态都相同，粒子库无限大时严格成立。

:::proof
**证明思路**：第一步，数微观态。由等概率假设，$P_i$和$\Omega_{\text{库}}(E_{\text{总}}-E_i,\,N_{\text{总}}-N_i)$成正比。

第二步，取对数，分两次拿。先拿走能量$E_i$，粒子数不变。照[玻尔兹曼分布的证明](lesson:physics.thermal-physics.boltzmann-distribution#thm-boltzmann-distribution)，$\ln\Omega_{\text{库}}$少了$\frac{E_i}{\kB T}$。

再拿走$N_i$个粒子，能量不变。$\ln\Omega_{\text{库}}$就是库的熵除以$\kB$，由上面的偏导数（partial derivative），它多出$\frac{\mu N_i}{\kB T}$。合起来，

$$
\ln\Omega_{\text{库}}(E_{\text{总}}-E_i,\,N_{\text{总}}-N_i)\approx\ln\Omega_{\text{库}}(E_{\text{总}},N_{\text{总}})-\frac{E_i-\mu N_i}{\kB T} .
$$

第三步，看略去的项。只拿能量时有多大，那个证明里估过。拿粒子又多出几个二阶项，它们来自拿的途中$\frac1T$和$\frac\mu T$的改变。

这两个都是:term[强度量]{id="physics.thermal-physics.intensive-quantity"}（intensive quantity）。库大到十倍，拿走同样多的能量和粒子，它们的改变只有原来的十分之一。所以这些二阶项和库的大小成反比。

例如库是 1 摩尔单原子:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas），只拿走一个粒子，二阶项约是$10^{-24}$。略去它们，再取指数，和$i$无关的因子并进$\frac1\Xi$，就得到结论。
:::

读法：和玻尔兹曼分布比，指数里的能量换成了${E_i-\mu N_i}$。每多一个粒子，就从能量里扣掉一个$\mu$。库的化学势越高，粒子多的微观态越占便宜。

例如库是理想气体，温度不变，压强（pressure）减半。它的化学势就[低了$\kB T\ln2$](lesson:physics.thermal-physics.chemical-potential)。拿有一个粒子的微观态和空着的比，概率之比就减半。有两个粒子的，减到四分之一。

边界情况：

- 粒子数不能变时，$e^{\mu N_i/\kB T}$对各个微观态都一样，并进分母，就回到玻尔兹曼分布。
- 交换几种粒子时，$\mu N_i$换成各种粒子的「化学势乘个数」之和。推导一样，每种粒子各拿一次。
- 分子和它占的位置结合得很紧，这份能量已经算进$E_i$，不在略去的牵连里。
- 系统自己是一大块时，要改在平均值附近展开，它还要比库小得多。道理和玻尔兹曼分布一样。

### 吉布斯因子和巨配分函数

::anchor{id="def-gibbs-factor"}
系统和:term[温度]{id="physics.thermal-physics.temperature"}为$T$、:term[化学势]{id="physics.thermal-physics.chemical-potential"}为$\mu$的:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}接触，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}。系统的一个:term[微观态]{id="physics.thermal-physics.microstate"}能量是$E$，有$N$个粒子。$e^{-(E-\mu N)/\kB T}$叫作它的:term[吉布斯因子]{id="physics.thermal-physics.gibbs-factor"}（Gibbs factor）。

读法：它是一个微观态的份量，概率之比就是份量之比。为什么另起一个名字：粒子数不同时，只比:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}（Boltzmann factor），就漏掉了库少了粒子的那一笔。边界情况：粒子数相同的两个微观态，两种因子之比是一样的。

课本里说的巨正则系综（grand canonical ensemble），来自吉布斯（Josiah Willard Gibbs）1902 年的书。

::anchor{id="def-grand-partition-function"}
把系统所有微观态的吉布斯因子加起来，得到的${\Xi=\sum_ie^{-(E_i-\mu N_i)/\kB T}}$叫作系统的:term[巨配分函数]{id="physics.thermal-physics.grand-partition-function"}（grand partition function），$T$、$\mu$是粒子库的。这里的$i$跑遍每一种粒子数的每一个微观态，没有粒子的那个也在内。

为什么这样定义：各个$P_i$加起来是 1，所以:term[巨正则分布]{id="physics.thermal-physics.grand-canonical-distribution"}里的$\Xi$只能是这个和。它随$T$、$\mu$变。体积变了，有的系统各个$E_i$会变，它也跟着变。

读法：它是各种粒子数、各种状态的总份量。求和时可以先把粒子数相同的归到一起，

$$
\Xi=\sum_{N=0}^\infty e^{\mu N/\kB T}Z_N .
$$

$Z_N$是恰好有$N$个粒子时的:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function），只对有$N$个粒子的那些微观态求和。没有粒子时只有一个微观态，能量取作 0，所以${Z_0=1}$。

也可以把能量、粒子数都相同的微观态合成一项，乘上它们的个数，也就是:term[简并度]{id="physics.thermal-physics.degeneracy"}（degeneracy）$g_j$：

$$
\Xi=\sum_jg_je^{-(E_j-\mu N_j)/\kB T} .
$$

这时$j$跑遍的是各组「能量和粒子数」，不是单个的微观态。

边界情况：粒子数没有上限时，这个和还要是有限的，做不做得到要看模型。第 5 题的:term[理想气体]{id="physics.thermal-physics.ideal-gas"}，$\mu$多高它都有限。有的模型里，$\mu$高过某个数，$N$越大，$e^{\mu N/\kB T}Z_N$反而越大，加起来就是无穷大。这时系统和库到不了平衡，它会一直收粒子。

### 平均有几个粒子

许多时候，只想知道系统里平均有几个粒子。平均是按概率求的期望（expectation），${\langle N\rangle=\sum_iN_iP_i}$，仍然对每一个:term[微观态]{id="physics.thermal-physics.microstate"}求和。

::anchor{id="thm-mean-number"}
**定理**　设系统合:term[巨正则分布]{id="physics.thermal-physics.grand-canonical-distribution"}，:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}的:term[化学势]{id="physics.thermal-physics.chemical-potential"}取$\mu$和比它稍高的值时，:term[巨配分函数]{id="physics.thermal-physics.grand-partition-function"}都有限。那么平均粒子数${\langle N\rangle=\kB T\pdvc{\ln\Xi}\mu{T,V}}$。

:::proof
**证明**：体积不变，各个$E_i$就不变。每一项对$\mu$求导，都多出一个因子$\frac{N_i}{\kB T}$，所以

$$
\pdvc\Xi\mu{T,V}=\frac1{\kB T}\sum_iN_ie^{-(E_i-\mu N_i)/\kB T}=\frac{\Xi\langle N\rangle}{\kB T} .
$$

两边除以$\Xi$，再乘$\kB T$，就是结论。

粒子数没有上限时，项数无穷多。按粒子数归拢以后，$\Xi$是$e^{\mu/\kB T}$的幂级数（power series）。$\mu$稍高一点它仍收敛，所以现在是在收敛半径（radius of convergence）以内，[可以逐项求导](lesson:math.calculus.power-series-calculus#thm-termwise)。
:::

读法：把库的化学势稍稍调高，看$\ln\Xi$增大得多快，就知道系统里平均有几个粒子。

### 巨势

::anchor{id="def-grand-potential"}
系统和:term[温度]{id="physics.thermal-physics.temperature"}为$T$、:term[化学势]{id="physics.thermal-physics.chemical-potential"}为$\mu$的:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，:term[巨配分函数]{id="physics.thermal-physics.grand-partition-function"}是$\Xi$。${\Phi_{\mathrm G}=-\kB T\ln\Xi}$叫作系统的:term[巨势]{id="physics.thermal-physics.grand-potential"}（grand potential）。

别的书常把巨势记作$\Omega$。本领域的$\Omega$是:term[多重性]{id="physics.thermal-physics.multiplicity"}（multiplicity），所以换一个记号。

为什么这样定义：库定下了$T$和$\mu$，容器定下了$V$，巨势正好是这三个量的函数。由平均粒子数的定理，${\langle N\rangle=-\pdvc{\Phi_{\mathrm G}}\mu{T,V}}$。系统很大时，它还能用热力学的量写出来。

::anchor{id="thm-grand-potential"}
**定理**　设系统很大，它的能量、粒子数几乎总在平均值$U$、$N$附近。那么${\Phi_{\mathrm G}\approx U-TS-\mu N}$，$S$是系统能量为$U$、粒子数为$N$时的:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}。要是系统又是均匀的，只有一种粒子，不计重力，只做体积变化的功，表面的影响也可以不计，那么${\Phi_{\mathrm G}\approx-pV}$。

:::proof
**证明思路**：第一步，把$\Xi$里的项归拢。能量按宽容度分成一档一档，粒子数相同、能量在同一档的合成一项。这一项有$\Omega$个:term[微观态]{id="physics.thermal-physics.microstate"}，份量约是

$$
\Omega\,e^{-(E-\mu N)/\kB T}=e^{S/\kB}\,e^{-(E-\mu N)/\kB T} .
$$

系统几乎总在平均值附近，所以份量最大的一项也在那里，能量约是$U$。

第二步，比较。设概率几乎全落在平均值附近的$M$项里。它们之和不小于最大的那一项，也不超过它的$M$倍，取了对数至多差$\ln M$。[比较两种总熵](lesson:physics.thermal-physics.statistical-entropy#thm-equal-temperature)时，用的也是这个办法。

所以

$$
\ln\Xi\approx\frac S{\kB}-\frac{U-\mu N}{\kB T} .
$$

乘上$-\kB T$就是第一式。粒子有$10^{24}$个时，$\ln M$不过一百上下。右边通常大得多：气体的和粒子数差不多，常压下液态的水也有粒子数的约万分之七。所以误差可以不计。

第三步，在份量最大处，$S-\frac{E-\mu N}T$对能量、粒子数的偏导数都是零。可见系统自己的温度、化学势和库的相等。

系统均匀等条件都成立时，由[${G=\mu N}$那条定理](lesson:physics.thermal-physics.chemical-potential#thm-g-mu-n)，${U=TS-pV+\mu N}$。代进第一式，剩下的就是$-pV$。那条定理要求，温度、压强不变时$S$和粒子数成正比。对气体来说，这靠的是认不出谁是谁。
:::

读法：第一式说，巨势就是:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）${F=U-TS}$再减去$\mu N$。第二式可以写成${pV\approx\kB T\ln\Xi}$。所以求出了巨配分函数，压强也就有了。

边界情况：一个位置这样的小系统，$\Xi$和$\Phi_{\mathrm G}$照样有定义。可它的粒子数时有时无，不会总在平均值附近，这条定理管不到。

### 占着的比例

固体表面上有许多能吸住气体分子的位置。压强给定时，有多少被占着？

::anchor{id="thm-langmuir"}
**定理（朗缪尔等温式，Langmuir isotherm）**　设位置很多，互不影响，每个至多占一个粒子，占着时只有一个:term[微观态]{id="physics.thermal-physics.microstate"}，能量是$\varepsilon$，空着时能量是 0。粒子来自:term[温度]{id="physics.thermal-physics.temperature"}为$T$、压强为$p$的:term[理想气体]{id="physics.thermal-physics.ideal-gas"}，已经处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}。那么占着的位置的比例${\theta=\frac p{p+p_{1/2}}}$。对给定的位置和气体，$p_{1/2}$只和温度有关。

:::proof
**证明**：盯住一个位置，它只有两个微观态。空着的份量是 1，占着的份量是$e^{-(\varepsilon-\mu)/\kB T}$，所以${\Xi=1+e^{-(\varepsilon-\mu)/\kB T}}$。

$\mu$是气体的:term[化学势]{id="physics.thermal-physics.chemical-potential"}。取定一个参考压强$p_0$，由[理想气体的化学势](lesson:physics.thermal-physics.chemical-potential)，${\mu=\mu(T,p_0)+\kB T\ln\frac p{p_0}}$。代进去，占着的份量是

$$
\frac p{p_0}\,e^{-(\varepsilon-\mu(T,p_0))/\kB T}=\frac p{p_{1/2}},\qquad p_{1/2}=p_0\,e^{(\varepsilon-\mu(T,p_0))/\kB T} .
$$

$p_0$已经取定，$p_{1/2}$里会变的就只剩$T$。占着的概率是占着的份量除以$\Xi$，

$$
\frac{p/p_{1/2}}{1+p/p_{1/2}}=\frac p{p+p_{1/2}} .
$$

位置很多、互不影响，由[大数定律](lesson:math.probability.law-of-large-numbers#thm-bernoulli-lln)（law of large numbers），占着的比例几乎就是这个概率。
:::

读法：$p_{1/2}$是恰好占着一半时的压强，所以和$p_0$怎样取无关。压强比它小得多时，$\theta$几乎和压强成正比。比它大得多时，差不多占满。$\theta$在这里是比例，不是角度。

朗缪尔（Irving Langmuir）1918 年用这个式子，说明气体怎样吸附（adsorption）在玻璃、云母和铂的表面。

边界情况：

- 只铺一层。压强高时，真实的表面上常常会铺第二层，式子就不准了。
- 互不影响。挨着的分子互相吸引或排斥时，占着的机会还要看邻居占没占。
- 占着时不止一个微观态也行。份量换成几个:term[吉布斯因子]{id="physics.thermal-physics.gibbs-factor"}之和，$p_{1/2}$跟着变，仍然只和温度有关。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 4.5], y: [0, 1.05] }
functions:
  - expr: "x/(1 + x)"
    label: |
      一个位置
  - expr: "(x/sqrt(a) + x^2)/(1 + 2*x/sqrt(a) + x^2)"
    label: |
      两个互相帮忙的位置
points:
  - { x: 1, y: 0.5 }
sliders:
  - name: a
    min: 1
    max: 50
    step: 1
    default: 20
    label: |
      帮忙的倍数$\alpha$
:::

横轴（图上写作 x）是气体的压强，每条曲线都以自己占到一半时的压强为 1。纵轴（图上写作 y）是占着的位置的比例。:term[温度]{id="physics.thermal-physics.temperature"}不变。

第一条是朗缪尔等温式，越往后越平。第二条说的是成对的位置：两个都占着时，这个:term[微观态]{id="physics.thermal-physics.microstate"}的份量，是互不影响时的$\alpha$倍。

滑块在 1，两个位置互不影响，两条曲线重合。$\alpha$拖大，第二条的左边压低，右边抬高，中间变陡。圆点处两条都占着一半，所以总在那里相交。

## 例题

### 例 1　一氧化碳怎样抢位置

血红蛋白的一个位置，能占一个氧分子，或者占一个一氧化碳分子，不能两个都占。把四个位置当作互不影响的。

氧气的分压（partial pressure）$p_{\mathrm{O_2}}$是大气压（atmospheric pressure）的 0.21，一氧化碳的$p_{\mathrm{CO}}$是大气压的千分之一。平衡时，占着一氧化碳的位置和占着氧的位置，个数之比是多少？

**为什么想到这么做**：一个位置有三种情形：空着、占氧、占一氧化碳。只比后两种，不用求:term[巨配分函数]{id="physics.thermal-physics.grand-partition-function"}，看份量之比就行。

**推导**：溶在血里的气体和外面的气体平衡时，每一种的:term[化学势]{id="physics.thermal-physics.chemical-potential"}[两边各自相等](lesson:physics.thermal-physics.chemical-potential#thm-mu-flow)。所以$\mu$可以照外面的气体算，用的是各自的分压。

照朗缪尔等温式的证明，占着某种气体的份量，是它的分压除以它自己的$p_{1/2}$。所以个数之比是

$$
\frac{N_{\mathrm{CO}}}{N_{\mathrm{O_2}}}=M\,\frac{p_{\mathrm{CO}}}{p_{\mathrm{O_2}}},\qquad M=\frac{p_{1/2}(\mathrm{O_2})}{p_{1/2}(\mathrm{CO})} .
$$

:term[温度]{id="physics.thermal-physics.temperature"}取定时，$M$是一个常数。20 世纪初起就有人测量它，人的血红蛋白多在 200 到 250 之间，这里取 230。于是

$$
\frac{N_{\mathrm{CO}}}{N_{\mathrm{O_2}}}\approx230\times\frac{0.001}{0.21}\approx1.10 .
$$

占着的位置里，约有 52% 是一氧化碳。它的分压只有氧的二百分之一，每一份分压却顶得上 230 份。

$M$由什么定？看$p_{1/2}$的式子，指数里有两样东西，两种分子都不同。一样是结合以后的能量。另一样是气体在同一温度、同一压强下的化学势。

后一样又和分子的质量、怎样转动、最低的能级有几个:term[微观态]{id="physics.thermal-physics.microstate"}有关。所以由 230 不能直接读出两种结合的能量差多少。体温约$310\,\mathrm K$，${\kB T\ln230\approx0.15\,\mathrm{eV}}$。两样合起来只差这么一点，放在指数上，就成了二百多倍。

这个估计有几处粗略。肺泡里氧的分压只有约$13\,\mathrm{kPa}$，比外面低，真到平衡时，一氧化碳占的还要多。接近平衡要好几个小时，所以有多危险，既看浓度，也看待了多久。

四个位置其实互相影响，见第 6 题。要是两种分子占上以后，对别的位置影响一样，两种个数之比仍是上面的式子。

### 例 2　一克粉末有多大的表面

1.0 克多孔的粉末放在一种气体里，:term[温度]{id="physics.thermal-physics.temperature"}不变。压强是$1.0\,\mathrm{kPa}$时，它吸住$1.0\,\mathrm{mmol}$气体。压强是$3.0\,\mathrm{kPa}$时，吸住$2.0\,\mathrm{mmol}$。这些数是设的。

设吸附合朗缪尔等温式，每个位置占$0.16\,\mathrm{nm^2}$。粉末的表面有多大？压强到$9.0\,\mathrm{kPa}$，该吸住多少？

**为什么想到这么做**：吸住的量和$\theta$成正比。不知道的只有两个，占满时的量$a$和$p_{1/2}$，两次测量正好定下它们。第三个压强可以拿来检验。

**推导**：压强以$\mathrm{kPa}$为单位，量以$\mathrm{mmol}$为单位，

$$
1.0=\frac{1.0\,a}{1.0+p_{1/2}},\qquad2.0=\frac{3.0\,a}{3.0+p_{1/2}} .
$$

两式相除，消去$a$，得${2(3.0+p_{1/2})=3(1.0+p_{1/2})}$。解出${p_{1/2}=3.0}$，代回去${a=4.0}$。

占满时有$4.0\times10^{-3}\,\mathrm{mol}$，约$2.41\times10^{21}$个分子，也就是这么多个位置。乘上每个的面积，表面约是$3.9\times10^2\,\mathrm{m^2}$，差不多有一个篮球场大。

压强到$9.0\,\mathrm{kPa}$，吸住的是${4.0\times\frac{9.0}{12.0}=3.0\,\mathrm{mmol}}$。压强变为九倍，吸住的只变为三倍：空位越来越少，越往后越难占。

第三次测出来，要是和这个数差得超出了三次测量的误差，就说明假定里有哪一条不成立。实际测表面积，用的多是把后面几层也算进去的式子。

## 常见误区

- 「粒子数越多的:term[微观态]{id="physics.thermal-physics.microstate"}概率越小，因为能量高。」不对，要看的是${E-\mu N}$。多收一个粒子，能量的变化要是比$\mu$小，概率反而更大。
- 「平衡时，每个位置里的粒子数都等于平均值。」不对，平均值是 0.6，说的是十个位置里平均有六个占着。单看至多占一个粒子的位置，任何时刻都只有 0 个或 1 个。平衡时分子仍在不停地占上、松开。
