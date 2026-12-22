---
id: physics.thermal-physics.microstates
title: |
  微观态与多重性
goal: |
  会区分宏观态和微观态，并数出两能级系统和爱因斯坦固体的微观态数。
prerequisites: [physics.thermal-physics.temperature, math.probability.classical-probability]
minutes: 68
summary: |
  多重性是宏观态的微观态数；孤立系统平衡时，可达微观态等可能。
status: reviewed
---

## 这一节要回答的问题

两块一样的小晶体挨在一起，和外面隔开。能量一份一份地在原子之间倒手，没有谁在指挥。等久了去看，两边多半分得差不多，这是为什么？能量全挤到一边的机会有多大？

## 讲解

### 四个小磁针

有些晶体里的原子像一个个小磁针，带着:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}（magnetic dipole moment）。设每个小磁针只能朝上或者朝下。这是模型的设定，来历见[自旋与泡利矩阵](lesson:physics.quantum-mechanics.spin)。

取 4 个小磁针，每一个都有 2 种朝向，一共有${2^4=16}$种情形。按朝上的个数归类：

| 朝上的个数 | 0 | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- | --- |
| 其中一种情形 | ↓↓↓↓ | ↑↓↓↓ | ↑↑↓↓ | ↑↑↑↓ | ↑↑↑↑ |
| 情形的个数 | 1 | 4 | 6 | 4 | 1 |

从外面看不见单个的原子，量得出的是整块晶体的磁性，也就是朝上的比朝下的多几个。

### 微观态与宏观态

::anchor{id="def-microstate"}
一个模型先规定系统（system）由哪些部分组成，每个部分能处在哪些状态。把每个部分各处在哪个状态都说清楚，这样的一种情形叫作系统的:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）。

读法：微观态是一张填满的清单，每个部分占一行。为什么这样定义：要数情形，得先说定什么算两种不同的情形。清单上有一行不同，就算两个微观态。

边界情况：说到多细，由模型定，小磁针的模型就不管原子怎样振动。只有 1 号朝上，和只有 2 号朝上，是两个微观态，因为原子各占一个格点，格点认得出。气体里的分子没有固定的位置，数法不同，见[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)。

::anchor{id="def-macrostate"}
先选定要看哪几个宏观量（macroscopic quantity）。这几个量各取什么值，合起来叫作系统的一个:term[宏观态]{id="physics.thermal-physics.macrostate"}（macrostate）。微观态定了，宏观量的值也就定了，所以每个微观态恰好属于一个宏观态。

读法：宏观态是一组读数，读数一样的微观态归在一起。为什么这样定义：仪器量得出的只有少数几个量。所以宏观态要看你量了什么，不是系统天生就分好的。

比如那 4 个小磁针，只量一共有几个朝上，有 5 个宏观态。左边两个、右边两个分开量，各有 0、1、2 三种读数，宏观态就有${3\times3=9}$个。微观态还是 16 个。

边界情况：宏观态不必是:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）。两块晶体刚碰上，「能量全在左边那一块」也是一个宏观态。

::anchor{id="def-multiplicity"}
一个宏观态包含的微观态的个数，叫作它的:term[多重性]{id="physics.thermal-physics.multiplicity"}（multiplicity），也叫微观态数，记作$\Omega$。

读法：$\Omega$越大，同一组读数背后的情形越多。4 个小磁针里，恰好 2 个朝上的宏观态${\Omega=6}$，全部朝上的${\Omega=1}$。为什么专门起名：一个宏观态常不常见，等一会儿就看它。

边界情况：没有一个微观态合得上的读数，${\Omega=0}$，不会出现。概率论的$\Omega$是样本空间（sample space），是一个集合。热学里的$\Omega$只表示多重性，是一个数。

### 等概率假设

哪一种情形容易出现，要另外规定。

::anchor{id="def-equal-probability"}
设一个系统和外界既不交换能量，也不交换粒子，体积也不变，总能量是给定的。等了足够久，到了:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}以后，它能到达的每一个:term[微观态]{id="physics.thermal-physics.microstate"}出现的机会都相等。这叫作:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}（fundamental postulate of statistical mechanics）。

这样和外界隔开的系统，叫作:term[孤立系统]{id="physics.thermal-physics.isolated-system"}（isolated system），见[熵变的计算与熵增原理](lesson:physics.thermal-physics.entropy-increase#def-isolated-system)。

读法：备好许多份同样的系统，等够了再去看，每个能到达的微观态出现的频率（relative frequency）会差不多。

它有三个条件。

- 总能量给定。一块晶体泡在水里，能量时多时少，就不能只对晶体用它。把晶体和水合起来，和外面隔开，才可以用。
- 等了足够久。两块晶体刚碰上，能量还全在左边那一块，这时各个微观态的机会不相等。要等多久，看能量倒手有多快，假设没有说。
- 能到达。有的微观态能量也对，可系统走不到，就不能算进去，见第 7 题。

它是假设，不是定理。力学说得出一个微观态接下来怎样变，却没有直接说等久了各个微观态会出现得一样多。有人对个别简单的模型证明过类似的结论，对一般的系统，至今没有这样的证明。

凭什么信它？提出它的理由，和[古典概型](lesson:math.probability.classical-probability#def-classical-model)（classical probability model）里规定骰子的六个面等可能一样：没有哪个微观态看起来特殊。这只够用来提出假设。

让人相信它的是实验。由它推出来的结果都能拿去和测量对照，比如[麦克斯韦速率分布](lesson:physics.thermal-physics.maxwell-speed-distribution)、[爱因斯坦固体与热容](lesson:physics.thermal-physics.einstein-solid)。第 5 题另有一条旁证。

::anchor{id="thm-macrostate-probability"}
**定理**　设等概率假设成立，系统能到达的微观态一共有$\Omega_{\text{总}}$个，是有限个。一个:term[宏观态]{id="physics.thermal-physics.macrostate"}的微观态都能到达，它的:term[多重性]{id="physics.thermal-physics.multiplicity"}是$\Omega$，那么它出现的概率（probability）是$\frac{\Omega}{\Omega_{\text{总}}}$。

:::proof
**证明**：把能到达的微观态当作样本点（sample point）。它们个数有限，机会相等，这就是古典概型。由[古典概型的定理](lesson:math.probability.classical-probability#thm-classical)，概率是两个个数之比。
:::

读法：各个微观态的机会都一样，哪个宏观态里的微观态多，哪个就常见。

### 两能级系统

::anchor{id="def-two-level-system"}
由$N$个一样的部分组成，每个部分只有两种状态可处，各部分之间牵连的能量不计，这样的系统叫作:term[两能级系统]{id="physics.thermal-physics.two-level-system"}（two-level system）。

读法：$N$个互不相干的开关，每个不是开就是关。为什么这样定义：只有两种状态，数起来最省事，磁场里的小磁针又近似是这样。

边界情况：名字里的「能级（energy level）」，指能量允许取的值。两种状态的能量也可以相同，没有外磁场的小磁针就是。能量不同时，给定了总能量，朝上的个数也就定了。别的个数走不到，不能再拿$\Omega$除以$2^N$当概率。

真实晶体里，相邻的小磁针多少会互相影响，模型把它略去了。原子隔得远、:term[温度]{id="physics.thermal-physics.temperature"}（temperature）不太低时，影响的能量比:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）的能量小得多，误差大约就是两者之比。铁里的影响很强，不能略去，见[伊辛模型与平均场近似](lesson:physics.thermal-physics.ising-model)。

::anchor{id="thm-two-state-multiplicity"}
**定理**　$N$个部分的两能级系统一共有$2^N$个:term[微观态]{id="physics.thermal-physics.microstate"}。恰有$n_1$个部分处在第一种状态的:term[宏观态]{id="physics.thermal-physics.macrostate"}，:term[多重性]{id="physics.thermal-physics.multiplicity"}是${\Omega=\binom N{n_1}}$，${0\le n_1\le N}$。

:::proof
**证明**：每个部分有 2 种状态，和别的部分怎样无关。由乘法原理（multiplication principle），一共有$2^N$个微观态。

挑出处在第一种状态的$n_1$个，其余的都处在第二种状态。不分先后的挑法有$\binom N{n_1}$种，这是[组合数](lesson:math.probability.counting#def-binomial-coefficient)（binomial coefficient）。
:::

读法：只知道有几个朝上，不知道是哪几个。有多少种可能，多重性就是多少。

### 爱因斯坦固体

要看能量怎样分，每个部分得装得下许多份。固体里的原子被邻居拉着，在平衡位置附近振动。振动可以沿三个互相垂直的方向，所以一个原子当作三个振子（oscillator）。

量子力学说，振子的能量只能一级一级地变，见[量子谐振子：升降算符](lesson:physics.quantum-mechanics.oscillator-ladder)。这里不去推它，当作模型的设定。

::anchor{id="def-einstein-solid"}
把固体当作$N$个一样的振子，一个原子算三个，振子之间牵连很弱，牵连的能量不计。从最低的能量算起，每个振子的能量只能是${0,\varepsilon,2\varepsilon,3\varepsilon,\dots}$。这里${\varepsilon>0}$，对各个振子都相同，叫作一份能量。这样的模型叫作:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"}（Einstein solid）。

读法：说清每个振子各有几份能量，就说清了一个:term[微观态]{id="physics.thermal-physics.microstate"}。份数可以是 0，没有上限。一共有$q$份时，总能量是$q\varepsilon$。为什么这样定义：能量一份一份的，就能数。

边界情况：振子之间不能一点牵连也没有，不然能量没法倒手。说牵连很弱，是说它的能量小到不必记账。

真实固体里，相邻的原子拉得很紧，各种振动的$\varepsilon$并不一样大，模型把这些略去了。:term[温度]{id="physics.thermal-physics.temperature"}不太低时，误差不大。温度很低时，它和实验差得明显，见[德拜模型](lesson:physics.thermal-physics.debye-model)。

先数一个小的，3 个振子一共有 2 份能量。两份都在一个振子上，有 3 种。分在两个振子上，也有 3 种。一共 6 种。

::anchor{id="thm-einstein-multiplicity"}
**定理**　$N$个振子的爱因斯坦固体一共有$q$份能量时，:term[多重性]{id="physics.thermal-physics.multiplicity"}是${\Omega(N,q)=\binom{q+N-1}q}$。这里$N$是正整数，$q$是非负整数。

:::proof
**证明**：把一个微观态画成一行。依次画各个振子，有几份能量就画几个圆点，相邻两个振子之间画一条竖线。

这一行有$q$个圆点、${N-1}$条竖线。反过来，任意排好这样的一行，竖线就把圆点隔成$N$段，有的段可以是空的。第$i$段有几个圆点，第$i$个振子就有几份能量。所以微观态和这样的行一一对应。

一行有${q+N-1}$个位置，挑出$q$个放圆点，其余的放竖线，有$\binom{q+N-1}q$种挑法。
:::

这和[排列与组合](lesson:math.probability.counting)第 5 题分糖果是同一种数法。

读法：能量的各份之间没有区别，要紧的只是每个振子有几份。${N=3}$、${q=2}$时，${\binom42=6}$，和刚才数的一样。边界情况：${q=0}$或${N=1}$时，只有 1 种分法，公式也给出 1。

### 两块晶体合起来

::anchor{id="thm-multiplicity-product"}
**定理**　系统 A、B 各处在一个:term[宏观态]{id="physics.thermal-physics.macrostate"}，:term[多重性]{id="physics.thermal-physics.multiplicity"}分别是$\Omega_{\mathrm A}$、$\Omega_{\mathrm B}$。A 处在哪个:term[微观态]{id="physics.thermal-physics.microstate"}，不限制 B 处在哪个。那么两者合起来，多重性是$\Omega_{\mathrm A}\Omega_{\mathrm B}$。

:::proof
**证明**：合起来的一个微观态，就是 A 的一个微观态配上 B 的一个微观态。由乘法原理，一共有$\Omega_{\mathrm A}\Omega_{\mathrm B}$种配法。
:::

读法：系统合起来，多重性相乘，不是相加。

现在让两块晶体接触，能量可以在两块之间倒手。A 分到几份，就是一个宏观态。

::anchor{id="thm-energy-sharing"}
**定理**　两块:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"} A、B 各有$N_{\mathrm A}$、$N_{\mathrm B}$个振子，$\varepsilon$相同。它们接触着，和外界隔开，一共有$q$份能量。设:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}成立，各种分法都能到达。那么 A 分到$j$份的概率是${P(j)=\frac{\Omega(N_{\mathrm A},j)\,\Omega(N_{\mathrm B},q-j)}{\Omega(N_{\mathrm A}+N_{\mathrm B},q)}}$，${j=0,1,\dots,q}$。

:::proof
**证明**：A 有$j$份，B 就有${q-j}$份。这时 A 怎样分自己的$j$份，不限制 B 怎样分。由多重性相乘的定理，这个宏观态的多重性就是分子。

两块合起来，是${N_{\mathrm A}+N_{\mathrm B}}$个振子分$q$份能量，一共有$\Omega(N_{\mathrm A}+N_{\mathrm B},q)$个微观态。两者相除，就是概率。
:::

读法：A 分到$j$份的机会，看 A、B 两边的分法配起来有多少种。

[温度与热平衡](lesson:physics.thermal-physics.temperature#def-thermal-equilibrium)说，两个系统接触，等到各自的:term[状态参量]{id="physics.thermal-physics.state-variable"}（state variable）都不再变化，就达到了:term[热平衡]{id="physics.thermal-physics.thermal-equilibrium"}（thermal equilibrium）。那里只描述了看到的事。从个数上说，等久了看到的多半是微观态很多的那些分法。能量沿途怎样变，等概率假设没有说。

到了热平衡，A 分到的份数仍会变来变去。晶体很大时，变动和总份数比非常小，看上去就是不变了，见[斯特林公式与大数统计](lesson:physics.thermal-physics.stirling-approximation)。最可能的分法在哪里，见第 6 题。

## 几何图像

![四百六十二个一样大的圆点排成七列，横的方向是晶体 A 分到几份能量，从 0 到 6。七列依次有 28、63、90、100、90、63、28 个圆点，每列上方写着个数。A 分到 2、3、4 份的三列用强调色，中间那一列最高](energy-sharing.svg)

两块晶体各有 3 个振子，一共 6 份能量。每个圆点是一个:term[微观态]{id="physics.thermal-physics.microstate"}，每一列是一个:term[宏观态]{id="physics.thermal-physics.macrostate"}，列里圆点的个数就是:term[多重性]{id="physics.thermal-physics.multiplicity"}。每个圆点的机会相等，落在中间三列的机会约是 0.61，算法见例 2。

:::anim{component="function-plot"}
range: { x: [-1.5, 61.5], y: [-0.004, 0.09] }
sequences:
  - expr: "prod(k, 1, n, (N - 1 + k)/k) * prod(k, 1, 60 - n, (N - 1 + k)/k) / prod(k, 1, 60, (2*N - 1 + k)/k)"
    n: [0, 60]
    label: |
      A 分到$n$份的概率
sliders:
  - name: N
    min: 2
    max: 40
    step: 1
    default: 6
    label: |
      每块晶体的振子数$N$
:::

两块晶体各有$N$个振子，一共 60 份能量。横轴（图上写作 n）是 A 分到的份数，纵轴是概率。${N=2}$时圆点铺得很开，全挤到 A 的概率约是$0.0015$。

把$N$拖大，圆点往中间收。${N=30}$时，A 分到的份数大多落在 30 上下十来份以内。全挤到 A 的概率约是$5\times10^{-12}$。

## 例题

### 例 1　没有外磁场的一小块磁性晶体

一小块晶体里有 10 个小磁针，彼此的影响不计。没有外磁场，朝上朝下能量一样。等久了去量它的磁性，恰好 5 个朝上的概率是多少？4 到 6 个朝上呢？

**为什么想到这么做**：每个:term[微观态]{id="physics.thermal-physics.microstate"}的能量都一样。设它们都能到达，就可以用:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}。「几个朝上」是:term[宏观态]{id="physics.thermal-physics.macrostate"}，数出它的:term[多重性]{id="physics.thermal-physics.multiplicity"}，再除以总数。

**推导**：微观态一共有${2^{10}=1024}$个。5 个朝上的有${\binom{10}5=252}$个，概率是${\frac{252}{1024}\approx0.246}$。

4 个朝上和 6 个朝上的，各有${\binom{10}4=\binom{10}6=210}$个。4 到 6 个朝上的概率是

$$
\frac{210+252+210}{1024}=\frac{672}{1024}\approx0.656 .
$$

最可能的宏观态是一半朝上，磁性正好抵消，可它的机会还不到四分之一。这么小的晶体，多半会量到一点磁性。

### 例 2　两块小晶体分能量

晶体 A、B 各有 3 个振子，小得不真实，为的是能数完。它们接触着，和外界隔开，一共有 6 份能量。等久了以后，两边平分、全挤到 A、挤到任意一边，概率各是多少？

**为什么想到这么做**：A 分到几份，是一个:term[宏观态]{id="physics.thermal-physics.macrostate"}，它的:term[多重性]{id="physics.thermal-physics.multiplicity"}是两边的多重性相乘。把 0 份到 6 份都算一遍。

**推导**：3 个振子有$j$份能量时，${\Omega(3,j)=\binom{j+2}2}$，依次是 1、3、6、10、15、21、28。B 有${6-j}$份，把这一行倒过来就是。总数是${\Omega(6,6)=\binom{11}6=462}$。

| A 的份数$j$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A 的多重性 | 1 | 3 | 6 | 10 | 15 | 21 | 28 |
| B 的多重性 | 28 | 21 | 15 | 10 | 6 | 3 | 1 |
| 相乘 | 28 | 63 | 90 | 100 | 90 | 63 | 28 |
| 概率 | 0.061 | 0.136 | 0.195 | 0.216 | 0.195 | 0.136 | 0.061 |

「相乘」那一行加起来正是 462。平分的概率是${\frac{100}{462}\approx0.216}$，全挤到 A 的概率是${\frac{28}{462}\approx0.061}$。挤到任意一边，两头相加，是${\frac{56}{462}\approx0.121}$。

没有什么东西把能量往中间推，462 个:term[微观态]{id="physics.thermal-physics.microstate"}的机会都一样。

振子和份数这么少，挤到一边也不稀奇，约八次里就有一次。

## 常见误区

- 「:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}说，每个:term[宏观态]{id="physics.thermal-physics.macrostate"}的机会相等。」不对，相等的是能到达的各个:term[微观态]{id="physics.thermal-physics.microstate"}。例 2 里，平分的机会是全挤到 A 的 3 倍多。
- 「能量平均分给每个振子的那种分法最可能，所以每个振子分到的都差不多。」不对，在例 2 里，每个振子恰好 1 份只是一个微观态，机会和「6 份全在第一个振子上」一样，都是$\frac1{462}$。其余 461 个微观态里，都至少有一个振子一份也没有。
