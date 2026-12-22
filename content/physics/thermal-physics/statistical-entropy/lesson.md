---
id: physics.thermal-physics.statistical-entropy
title: |
  玻尔兹曼熵与统计温度
goal: |
  会用$S=\kB\ln\Omega$求熵，并由$\frac{1}{T}=\pdv{S}{U}$定义温度。
prerequisites: [physics.thermal-physics.stirling-approximation, physics.thermal-physics.entropy, math.probability.entropy]
minutes: 78
summary: |
  平衡态的熵${S=\kB\ln\Omega}$；体积、粒子数不变时，$\frac1T$是$S$对$U$的导数。
status: reviewed
---

## 这一节要回答的问题

[克劳修斯不等式与熵](lesson:physics.thermal-physics.entropy)里的:term[熵]{id="physics.thermal-physics.entropy"}（entropy），由:term[热量]{id="physics.thermal-physics.heat"}（heat）除以:term[温度]{id="physics.thermal-physics.temperature"}（temperature）算出来，单位是$\mathrm{J/K}$。

维也纳中央公墓里，玻尔兹曼（Ludwig Boltzmann）的墓碑上却刻着${S=k\log W}$。$\log$在这里是自然对数，$W$只是一个个数。数一数有多少种情形，怎么会和量热量得到同一样东西？

## 讲解

### 把相乘变成相加

取两块一样的铅，各自和外界隔开，每块能到达的:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）有$\Omega$个。合起来看，:term[多重性]{id="physics.thermal-physics.multiplicity"}（multiplicity）[要相乘](lesson:physics.thermal-physics.microstates#thm-multiplicity-product)，是$\Omega^2$。

热力学的:term[熵]{id="physics.thermal-physics.entropy"}却是相加的：两块各沿自己的:term[可逆过程]{id="physics.thermal-physics.reversible-process"}（reversible process）算，合起来是两份之和。要由多重性得到熵，就得把相乘变成相加。对数正好做得到，${\ln\Omega^2=2\ln\Omega}$。

::anchor{id="def-boltzmann-entropy"}
设系统（system）处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），能量$U$、体积$V$、粒子数$N$都给定。符合这些条件、又能到达的微观态有$\Omega$个，${\Omega\ge1}$。${S=\kB\ln\Omega}$叫作它的:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}（Boltzmann entropy），也叫统计熵。$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。

读法：数出微观态的个数，取自然对数，再乘玻尔兹曼常量。墓碑上的$W$，就是这里的$\Omega$。玻尔兹曼 1877 年说清了熵和微观态数的关系，写成这个样子的是普朗克（Max Planck）。

为什么这样定义：取对数，合起来的熵就等于各自之和。乘$\kB$，是为了和按:term[热量]{id="physics.thermal-physics.heat"}算的熵对上，下面会证明。这里的能量$U$就是:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）。

边界情况：${\Omega=1}$时${S=0}$。微观态一个一个数得清时，玻尔兹曼熵有天然的零点。热力学的熵却只定到差一个常数，在:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）把它取作零是约定，见[热力学第三定律](lesson:physics.thermal-physics.third-law#thm-nernst)。

别的宏观量也给定时，例如一条链的长度，数的就是也符合它的微观态。系统不在平衡态时，这个定义管不到。

### 连续的系统怎样数

气体分子的位置和动量（momentum）连续地变。能量正好等于$U$的:term[微观态]{id="physics.thermal-physics.microstate"}，谈不上有几个。数以前先做两个规定。

- 能量不必正好是$U$，落在$U$到${U+\delta U}$之间就算。$\delta U$是能量的宽容度。
- 位置和动量都分成小格，落在同一格里的算同一个微观态。格子要小到格里的状态看不出差别。

宽容度和格子的大小都是人定的，:term[熵]{id="physics.thermal-physics.entropy"}会不会跟着变？

先看宽容度。拿 1 摩尔单原子:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）来算，${N\approx6.0\times10^{23}}$。能量不超过$U$的微观态，个数和$U^{3N/2}$成正比，见第 5 题。$U$多出百万分之一，个数的对数只多

$$
\frac{3N}2\times10^{-6}\approx9\times10^{17} .
$$

常温的气体，格子照量子力学来定，$\ln\Omega$约是$10^{25}$。所以宽容度放宽到能量的百万分之一，$\ln\Omega$也只变约千万分之一。

宽容度比一个分子的能量还小得多时，$\Omega$和$\delta U$近似成正比，相对误差约是两者之比。这时$\delta U$放大 10 倍，$\ln\Omega$只多${\ln10\approx2.3}$。宽容度也不能太小，$U$到${U+\delta U}$之间总要装得下许多格。

再看格子。把每个格子都切成两半，每个分子可选的格子就加倍，$\Omega$变为$2^N$倍。熵多出$N\kB\ln2$，这可不小。

不过多出的这一份和$U$、$V$都无关。粒子数不变时求熵变，或者看熵随能量变得多快，它都消掉了。

所以格子没有定下来以前，气体的:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}也只定到差一个常数。量子力学定出了格子该多大，见[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)。气体稀薄时，同种分子认不认得出，也只影响这个常数，见那一节。

分析力学的[浸渐不变量](lesson:physics.analytical-mechanics.adiabatic-invariants)第 7 题说，熵由系统能到达的:term[相空间]{id="physics.analytical-mechanics.phase-space"}（phase space）体积决定。那个体积除以一格的大小，就是这样数出的$\Omega$。

### 两块物体接触

A、B 两块物体接触，只交换能量，合起来和外界隔开。总能量$U$不变，各自的体积和粒子数也不变，两块之间牵连的能量不计。

A 有能量$U_{\mathrm A}$时，B 有${U-U_{\mathrm A}}$。两边怎样分自己的能量，互不限制，所以:term[多重性]{id="physics.thermal-physics.multiplicity"}相乘。由:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}（fundamental postulate of statistical mechanics），等久了以后，[出现这种分法的概率](lesson:physics.thermal-physics.microstates#thm-macrostate-probability)和:term[微观态]{id="physics.thermal-physics.microstate"}数成正比：

$$
P(U_{\mathrm A})\propto\Omega_{\mathrm A}(U_{\mathrm A})\,\Omega_{\mathrm B}(U-U_{\mathrm A}) .
$$

右边取对数，再乘$\kB$，就是${S_{\mathrm A}(U_{\mathrm A})+S_{\mathrm B}(U-U_{\mathrm A})}$，两块各自的:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}之和。把它叫作总熵。最可能的分法，就是总熵最大的分法。

这个峰很窄。两块一样大的:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"}（Einstein solid），[斯特林公式与大数统计](lesson:physics.thermal-physics.stirling-approximation#thm-energy-sharing-peak)已经算过。每块有$N$个振子，平均每个振子的能量不太少时，峰的宽度约占一块能量的$\frac1{\sqrt N}$。

别的大系统，可以这样估计。设总熵在最大处附近像一条开口朝下的抛物线。从一块挪走一定比例的能量，总熵就减少一些，减少的量和$N$成正比。概率是总熵除以$\kB$再取指数，所以挪动的比例到了$\frac1{\sqrt N}$上下，概率就明显变小。

这一步不严格。它假定了熵和粒子数大致成正比，抛物线真的朝下弯，更高次的项可以略去。在峰的宽度以内，略去这些项的相对误差约是$\frac1{\sqrt N}$。一般的情形这里不证。

::anchor{id="thm-equal-temperature"}
**定理**　系统 A、B 接触，只交换能量，合起来和外界隔开，各自的体积和粒子数不变。设$S_{\mathrm A}$、$S_{\mathrm B}$都是自己能量的可导函数，总熵在能量允许的范围内部取到最大值。那么在最大值处，${\pdvc{S_{\mathrm A}}{U_{\mathrm A}}{V,N}=\pdvc{S_{\mathrm B}}{U_{\mathrm B}}{V,N}}$。

:::proof
**证明**：总熵是$U_{\mathrm A}$的一元函数，${f(U_{\mathrm A})=S_{\mathrm A}(U_{\mathrm A})+S_{\mathrm B}(U-U_{\mathrm A})}$。它在范围内部取到最大值，又可导，由[费马定理](lesson:math.calculus.local-extrema#thm-fermat)（Fermat's theorem），那里的导数是零。

A 的能量多一点，B 就少同样多，所以

$$
f'(U_{\mathrm A})=\pdvc{S_{\mathrm A}}{U_{\mathrm A}}{V,N}-\pdvc{S_{\mathrm B}}{U_{\mathrm B}}{V,N}=0 .
$$
:::

读法：分法最好的时候，再挪一小份能量，一边少掉的熵正好等于另一边多出的。

边界情况：两边相等只是最大的必要条件，总熵最小的地方导数也是零。一边很小时，最大值还可能在能量全归另一边的那一头。这时两边的导数不必相等，见[微观态与多重性](lesson:physics.thermal-physics.microstates)第 6 题。

总熵和「两块合起来当作一个系统」的玻尔兹曼熵，严格说不是一个数。后者把每种分法的微观态都数进去。能量连续时，就按宽容度分档。

设有$M$种分法，个数的总和不小于最多的那一种，也不超过它的$M$倍，取了对数至多差$\ln M$。${M=10^{24}}$时，这只有 55，和$10^{24}$那样大的$\ln\Omega$比不用管。

### 统计温度

没到平衡时，能量往哪边走？A 多得一小份$\dd U$，总熵就多出$\dd U$乘上两边导数之差。所以往导数大的那一边挪，总熵就升高，不管导数是正是负。

到了:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，能量几乎总在总熵最大处附近，这由:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}得来。从不平衡走过去，沿途每一刻往哪边挪，假设没有说。

不过等得够久，能量几乎总会到那附近，总账也就定了。设总熵只有一个峰，开始时离峰还远。那么能量几乎总是净流向开始时$\pdvc SU{V,N}$大的那一边，沿途可以来回倒手。

平时说，能量由热的流向冷的。可见这个导数大，就是冷。

::anchor{id="def-statistical-temperature"}
设系统的体积$V$、粒子数$N$不变，:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}$S$是能量$U$的可导函数，导数不为零。由${\frac1T=\pdvc SU{V,N}}$规定的$T$，叫作系统的:term[统计温度]{id="physics.thermal-physics.statistical-temperature"}（statistical temperature）。

读法：:term[温度]{id="physics.thermal-physics.temperature"}说的是，加进一小份能量能换来多少熵。$T$为正时，同样一小份能量，冷的系统熵多得多，热的系统熵多得少。

为什么这样定义：两个大系统接触到平衡，两边的导数相等，统计温度也就相等。这正是温度该有的性质。取倒数，$T$为正时，冷的$T$就小，热的$T$就大。

边界情况：能量一份一份地变时，系统要够大，才能把$S$当作光滑的曲线求导。还有的系统，能量多了，:term[微观态]{id="physics.thermal-physics.microstate"}反而少了，算出的$T$是负的，见[负温度](lesson:physics.thermal-physics.negative-temperature)（negative temperature）。下面只说$T$为正的情形。

### 它就是热力学温度

证明以前，先把两种:term[温度]{id="physics.thermal-physics.temperature"}分开写：:term[统计温度]{id="physics.thermal-physics.statistical-temperature"}写成$T_{\text{统}}$，$T$留给:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature）。

::anchor{id="thm-entropies-agree"}
**定理**　考虑一类大系统，单原子:term[理想气体]{id="physics.thermal-physics.ideal-gas"}也在内。设它们两两接触时，:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}和两边导数相等的定理都用得上，等久了能量总停在总熵最大处附近，统计温度都为正。那么，它们的统计温度等于热力学温度。体积、粒子数不变时，:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}和热力学的:term[熵]{id="physics.thermal-physics.entropy"}只差一个常数。

:::proof
**证明思路**：第一步，统计温度是热力学温度的函数。取两个热力学温度相同的系统，让它们接触。由[温度的定义](lesson:physics.thermal-physics.temperature#def-temperature)，它们处于:term[热平衡]{id="physics.thermal-physics.thermal-equilibrium"}（thermal equilibrium），能量的分法不再变。

等久了还不变的分法，就是总熵最大的分法，所以两边的统计温度也相等。这就是说，在这一类系统里，热力学温度相同，统计温度就相同。于是有同一个函数$\varphi$，对各个系统都有${T_{\text{统}}=\varphi(T)}$。

第二步，拿单原子理想气体定出$\varphi$。由第 5 题，它的$\Omega$和$V^NU^{3N/2}$成正比。宽容度取成固定的小量时，指数少一个 1，可以略去，温度的相对误差约是$\frac2{3N}$。所以$S$等于$\frac32N\kB\ln U$加上和$U$无关的项，求导得

$$
\frac1{T_{\text{统}}}=\frac{3N\kB}{2U} .
$$

[气体动理论](lesson:physics.thermal-physics.kinetic-theory#thm-temperature-ke)给出${U=\frac32N\kB T}$，代进去就是${T_{\text{统}}=T}$。$\varphi$对各个系统是同一个函数，所以别的系统也这样。

第三步，比较两种熵。体积、粒子数不变时，玻尔兹曼熵的微小改变是${\dd S=\frac{\dd U}T}$。由[热力学基本方程](lesson:physics.thermal-physics.entropy#thm-fundamental-relation)（fundamental thermodynamic relation），取${\dd V=0}$，热力学的熵也是这样变。两者的微小改变处处相同，就只差一个常数。
:::

读法：开头的问题有了答案。数:term[微观态]{id="physics.thermal-physics.microstate"}得到的熵变，和量:term[热量]{id="physics.thermal-physics.heat"}得到的熵变，是同一个数。

证明的第一步用的是热平衡和等概率假设。第二步的${U=\frac32N\kB T}$由压强和:term[状态方程]{id="physics.thermal-physics.equation-of-state"}（equation of state）得来，没有用到熵。所以证明没有绕圈子。

第二步也说明了系数为什么取$\kB$。要是把熵规定成$c\ln\Omega$，得到的${T_{\text{统}}=\frac{\kB}cT}$，和温度计差一个倍数。

边界情况：体积也变时，理想气体的${\pdvc SV{U,N}=\frac{N\kB}V}$，由${pV=N\kB T}$，它就是$\frac pT$。这和基本方程里$\dd V$前面的系数一样，所以体积变了，两种熵仍对得上。一般的系统也对得上，这里不证。只有几个部分的小系统，这个证明管不到。

### 三个熵

概率论里还有一个[信息熵](lesson:math.probability.entropy#def-information-entropy)（information entropy），单位是比特（bit）。三个放在一起看：

| | 怎样得到 | 说的是什么 | 哪里是零 |
| --- | --- | --- | --- |
| 热力学的:term[熵]{id="physics.thermal-physics.entropy"} | 沿:term[可逆过程]{id="physics.thermal-physics.reversible-process"}把$\frac{\delta Q}T$加起来 | :term[平衡态]{id="physics.thermal-physics.equilibrium-state"} | 只定到差一个常数 |
| :term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"} | $\kB\ln\Omega$ | 能量、体积、粒子数给定的平衡态 | 只有一个:term[微观态]{id="physics.thermal-physics.microstate"}时 |
| 信息熵 | $-\sum_kp_k\log_2p_k$ | 一个概率分布 | 结果早已确定时 |

后两个怎样接起来？和外界隔开的系统到了平衡态，$\Omega$个微观态机会相等。这个分布的信息熵是${H=\log_2\Omega}$比特，所以

$$
S=\kB\ln\Omega=(\kB\ln2)\,H .
$$

读法：知道了能量、体积、粒子数，还要$H$比特的信息，才说得清系统处在哪个微观态。1 比特合${\kB\ln2\approx9.57\times10^{-24}\,\mathrm{J/K}}$。

由[信息熵最大的定理](lesson:math.probability.entropy#thm-max-entropy)，$\Omega$个微观态上的各种分布里，机会相等的那一种信息熵最大。所以:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}也可以这样读：除了给定的几个量，别的什么都不知道。微观态的机会不相等时，熵怎样写，见[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function)。

### 熵为什么增加

1 摩尔:term[理想气体]{id="physics.thermal-physics.ideal-gas"}向真空[自由膨胀](lesson:physics.thermal-physics.first-law#def-free-expansion)（free expansion），体积加倍。能量没有变，每个分子可选的位置格子多了一倍，$\Omega$变为$2^N$倍：

$$
\Delta S=\kB\ln2^N=N\kB\ln2=nR\ln2 .
$$

由:term[热量]{id="physics.thermal-physics.heat"}算出的[理想气体的熵](lesson:physics.thermal-physics.entropy)里有一项$nR\ln V$，体积加倍，多出的也是这么多。

反过来，分子全在左半边的:term[微观态]{id="physics.thermal-physics.microstate"}还在，只占全部的$\frac1{2^N}$。力学不禁止气体走到那里，只是它们太少，等不到。所以:term[熵增原理]{id="physics.thermal-physics.entropy-increase-principle"}（principle of entropy increase）说的方向，来自大量分子的统计规律。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 10], y: [-1, 8] }
functions:
  - expr: "k*log(max(x, 1e-9))"
    label: |
      A 的熵
  - expr: "log(max(10 - x, 1e-9))"
    label: |
      B 的熵
  - expr: "k*log(max(x, 1e-9)) + log(max(10 - x, 1e-9))"
    label: |
      总熵
points:
  - { x: "10*k/(1 + k)", y: "k*log(10*k/(1 + k))" }
  - { x: "10*k/(1 + k)", y: "log(10/(1 + k))" }
  - { x: "10*k/(1 + k)", y: "k*log(10*k/(1 + k)) + log(10/(1 + k))" }
sliders:
  - name: k
    min: 0.5
    max: 3
    step: 0.1
    default: 2
    label: |
      A 的分子数是 B 的几倍
:::

A、B 是两份单原子:term[理想气体]{id="physics.thermal-physics.ideal-gas"}，一共有 10 份能量。横轴（图上写作 x）是 A 的能量。纵轴（图上写作 y）是:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}，单位取${\frac32N_{\mathrm B}\kB}$，$N_{\mathrm B}$是 B 的分子数。和能量无关的常数略去不画。

A 的熵越往右越高，B 的熵越往右越低。三个圆点画在总熵最高的地方。在这里，两条曲线一条上坡、一条下坡，一样陡，两边的:term[统计温度]{id="physics.thermal-physics.statistical-temperature"}相等。

拖动滑块，A 的分子多了，最高点就往右移，A 分到的能量也多。在圆点左边，A 那条更陡，能量流给 A，总熵就升高。

## 例题

### 例 1　数出一块铅的熵

把 1 摩尔铅当作:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"}，每份能量${\varepsilon=1.0\times10^{-21}\,\mathrm J}$。这个数是设的，和铅大致相合。

1. 平均每个振子有 3.6 份能量时，它的:term[温度]{id="physics.thermal-physics.temperature"}是多少？:term[熵]{id="physics.thermal-physics.entropy"}是多少？
2. 温度高，每个振子都分到许多份时，能量和温度有什么关系？

**为什么想到这么做**：:term[多重性]{id="physics.thermal-physics.multiplicity"}的对数已经有[现成的式子](lesson:physics.thermal-physics.stirling-approximation#thm-einstein-multiplicity-large)，乘上$\kB$就是熵。把它写成能量的函数，求导就得到温度。

**推导**：

1. 设有$N$个振子，平均每个有$\bar q$份，能量从最低算起是${U=N\bar q\varepsilon}$。由那条定理，

   $$
   S=N\kB\bigl[(1+\bar q)\ln(1+\bar q)-\bar q\ln\bar q\bigr] .
   $$

   方括号对$\bar q$求导，得$\ln\frac{1+\bar q}{\bar q}$。$U$多一点，$\bar q$多它的$\frac1{N\varepsilon}$，所以

   $$
   \frac1T=\frac{\kB}\varepsilon\ln\Bigl(1+\frac1{\bar q}\Bigr)=\frac{\kB}\varepsilon\ln\Bigl(1+\frac{N\varepsilon}U\Bigr) .
   $$

   ${\frac\varepsilon{\kB}\approx72.4\,\mathrm K}$，${\ln\bigl(1+\frac1{3.6}\bigr)\approx0.245}$，相除，${T\approx295\,\mathrm K}$。

   一个原子算三个振子，${N\kB=3R\approx24.9\,\mathrm{J/K}}$。方括号约是 2.41，乘起来，${S\approx60\,\mathrm{J/K}}$。

2. $\bar q$很大时，${\ln\bigl(1+\frac1{\bar q}\bigr)\approx\frac1{\bar q}}$，相对误差约是$\frac1{2\bar q}$。于是${\frac1T\approx\frac{\kB}{\bar q\varepsilon}}$，也就是${U\approx N\kB T}$。平均每个振子有$\kB T$，每个原子有$3\kB T$。

第 1 问的温度就是室温。实验室里从极低的温度起，一点一点量铅吸的:term[热量]{id="physics.thermal-physics.heat"}，除以温度再加起来。这样得到，1 摩尔铅在$25\,^\circ\mathrm C$的熵约是$64.8\,\mathrm{J/K}$。

两边都从:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}算起。在那里，模型只有一个:term[微观态]{id="physics.thermal-physics.microstate"}，量热的那边也把熵取作零。

一个是数出来的，一个是量热得来的，只差约百分之七。同样的温度下，$\varepsilon$取小一成，算出的熵就多约$2.6\,\mathrm{J/K}$。模型很粗，真的铅里各种振动的一份能量并不一样大，能对到这个地步已经不错。

第 2 问的式子要求温度高。温度低时能量和温度的关系，见[爱因斯坦固体与热容](lesson:physics.thermal-physics.einstein-solid)。

### 例 2　硬盘里的熵

一块$1\,\mathrm{TB}$的硬盘写满了数据，一共$8\times10^{12}$个 0 或 1。设各位互不相干，0 和 1 的机会各半。

这些数据的信息熵，换成$\mathrm{J/K}$是多少？在$300\,\mathrm K$，硬盘要吸多少:term[热量]{id="physics.thermal-physics.heat"}，:term[熵]{id="physics.thermal-physics.entropy"}才增加这么多？

**为什么想到这么做**：每一位的信息熵是 1 比特，互不相干时[信息熵相加](lesson:math.probability.entropy#thm-entropy-additive)。1 比特合多少$\mathrm{J/K}$，前面已经算出。

**推导**：信息熵一共是$8\times10^{12}$比特，换成热学的单位，

$$
8\times10^{12}\times9.57\times10^{-24}\,\mathrm{J/K}\approx7.7\times10^{-11}\,\mathrm{J/K} .
$$

吸的热这样少，:term[温度]{id="physics.thermal-physics.temperature"}几乎不变，${Q=T\Delta S\approx300\times7.7\times10^{-11}\,\mathrm J\approx2.3\times10^{-8}\,\mathrm J}$。

这点热量，连让硬盘升温十亿分之一度都不够。一块几百克的硬盘，热力学的熵有几百$\mathrm{J/K}$，是数据那一份的几万亿倍。两个熵算法一样，数的东西不一样。数据只管每一小块磁性朝哪边，热力学的熵还要数清所有原子怎样振动。

## 常见误区

- 「:term[熵]{id="physics.thermal-physics.entropy"}就是混乱程度，看着越整齐，熵越小。」不对，熵数的是:term[微观态]{id="physics.thermal-physics.microstate"}，能量怎样分也算在内。$25\,^\circ\mathrm C$时，1 摩尔铅的熵约$64.8\,\mathrm{J/K}$，1 摩尔铍只有约$9.5\,\mathrm{J/K}$，两块晶体的原子却都排得整整齐齐。铅的每份振动能量小，同样的:term[温度]{id="physics.thermal-physics.temperature"}下分到的份数多，分法也就多得多。
- 「能量流向冷的物体，是因为冷的物体缺能量。」不对，要看的是$\pdvc SU{V,N}$，不是能量有多少。一杯热茶放进冷的湖里，湖的能量比茶多得多，能量照样由茶流向湖。
- 「信息熵乘上$\kB\ln2$，就是热力学的熵。」不一定，要看那是谁的概率分布。一场比赛谁夺冠，也有几比特的信息熵，和哪个物体吸热都没有关系。要是说的是:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}的系统处在哪个微观态，换算出来的才是热力学的熵。
