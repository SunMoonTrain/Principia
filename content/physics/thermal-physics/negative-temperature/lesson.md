---
id: physics.thermal-physics.negative-temperature
title: |
  负温度
goal: |
  会由两能级系统的熵说明负温度是什么意思，并判断负温度的系统和别的系统接触时热量往哪边流。
prerequisites: [physics.thermal-physics.statistical-entropy, physics.thermal-physics.entropy-increase]
minutes: 79
summary: |
  能量增加、熵反而减少时，温度为负；它比任何正温度都热。
status: reviewed
---

## 这一节要回答的问题

1951 年，珀塞尔（Edward Purcell）和庞德（Robert Pound）报告了一个实验。他们把一块氟化锂晶体先放在强磁场里，再拿到弱磁场里。让弱磁场突然反向以后，又把晶体放回强磁场。此后的几分钟里，晶体中的原子核处在:term[负温度]{id="physics.thermal-physics.negative-temperature"}（negative temperature）。

它们比:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）还冷吗？设想让它们和一块烧红的铁交换能量，:term[热量]{id="physics.thermal-physics.heat"}（heat）往哪边流？

## 讲解

### 一座拱

许多原子核有:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），带着:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}（magnetic dipole moment），像一个个小磁针。设每个核只有两种状态，磁矩顺着磁场，或者逆着磁场。这是模型的设定，来历见[自旋与泡利矩阵](lesson:physics.quantum-mechanics.spin)。

顺着磁场时[能量低](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-magnetic-energy)，取作 0。逆着磁场时能量高，记作$\varepsilon$。核和核牵连的能量不计，这就是一个:term[两能级系统]{id="physics.thermal-physics.two-level-system"}（two-level system）。它有低、高两个能级（energy level）。

$\varepsilon$由磁场的强弱定。先设磁场不变，磁场变了怎样，讲核自旋的实验时再说。

设一共有$N$个核，高能级上有${n_2=xN}$个，低能级上有${n_1=(1-x)N}$个。总能量是${U=xN\varepsilon}$。总能量给定，两个能级上各有几个也就定了，不知道的只是哪几个在高能级。

所以:term[多重性]{id="physics.thermal-physics.multiplicity"}（multiplicity）就是挑出$n_2$个核的挑法数。它的对数[已经求过](lesson:physics.thermal-physics.stirling-approximation#thm-binary-multiplicity)，乘上$\kB$，:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}（Boltzmann entropy）是

$$
S\approx N\kB\,h(x),\qquad h(x)=-x\ln x-(1-x)\ln(1-x) .
$$

误差不超过$2\kB\ln N$。拿${N=10^{22}}$来看，高能级上占一成到九成时，$S$至少是$3\times10^{21}\kB$。误差不到$102\kB$，可以不计。

从${x=0}$起，一份一份地加能量。起先每送一个核到高能级，挑法就多出许多。送到一半，挑法最多。

再往上送，挑法反而变少，全都到了高能级，又只剩一种。熵随能量变化的曲线是一座拱，见几何图像。

### 拱的右半边

:term[统计温度]{id="physics.thermal-physics.statistical-temperature"}（statistical temperature）的[定义](lesson:physics.thermal-physics.statistical-entropy#def-statistical-temperature)是${\frac1T=\pdvc SU{V,N}}$，看的正是这座拱的斜率。这一节的$T$都照它算。

::anchor{id="thm-two-level-temperature"}
**定理**　$N$个部分的:term[两能级系统]{id="physics.thermal-physics.two-level-system"}，每个部分的能量是 0 或$\varepsilon$，${\varepsilon>0}$取定。低能级上有$n_1$个，高能级上有$n_2$个，都很大，也不相等，熵取${S=N\kB\,h\bigl(\frac{n_2}N\bigr)}$。则${\frac1T=\frac{\kB}\varepsilon\ln\frac{n_1}{n_2}}$，也就是${\frac{n_2}{n_1}=e^{-\varepsilon/(\kB T)}}$。

:::proof
**证明**：记${x=\frac{n_2}N}$。直接求导，

$$
h'(x)=-\ln x-1+\ln(1-x)+1=\ln\frac{1-x}x=\ln\frac{n_1}{n_2} .
$$

${U=xN\varepsilon}$，能量多一点，$x$就多它的$\frac1{N\varepsilon}$。所以

$$
\frac1T=\pdvc SU{V,N}=\frac{N\kB\,h'(x)}{N\varepsilon}=\frac{\kB}\varepsilon\ln\frac{n_1}{n_2} .
$$

两边乘$\frac\varepsilon{\kB}$，再取指数，就是第二个式子。
:::

读法：两个能级上的个数之比，定下了:term[温度]{id="physics.thermal-physics.temperature"}（temperature）。个数差得越悬殊，$\frac1T$离 0 越远。

$S$的误差很小，并不保证斜率也准。第 5 题不用近似式，直接数多送一个核时多出几种挑法，得到同样的结果。两个个数都很大时，两种算法的$\frac\varepsilon{\kB T}$只差约$\frac1{n_2}$。

| | 低能级上的多 | 一样多 | 高能级上的多 |
| --- | --- | --- | --- |
| 加一点能量，熵 | 增加 | 几乎不变 | 减少 |
| $\frac1T$ | 正 | 0 | 负 |
| $T$ | 正 | 没有值 | 负 |

一样多时斜率是 0，统计温度的定义要求斜率不为 0，所以这一点上没有$T$。从两边靠近它时，$|T|$要多大有多大，习惯上就说温度是无穷大。$\frac1T$在这里平平常常地经过 0。

::anchor{id="def-negative-temperature"}
设系统的体积$V$、粒子数$N$不变，:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}$S$随能量$U$的增加而减少，${\pdvc SU{V,N}<0}$。这时它的统计温度小于 0，叫作:term[负温度]{id="physics.thermal-physics.negative-temperature"}（negative temperature）。

读法：给负温度的系统加一小份能量，它的熵不增反减。

为什么这样定义：这不是另加的规定。照统计温度的定义往下算，斜率是负的，$T$自然就是负的。

边界情况：统计温度等于:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature）的那条[定理](lesson:physics.thermal-physics.statistical-entropy#thm-entropies-agree)，只管统计温度为正的系统。所以负温度的意思要重新问：它算冷，还是算热？

### 谁比谁热

::anchor{id="thm-negative-is-hotter"}
**定理**　设大系统 A、B 的:term[统计温度]{id="physics.thermal-physics.statistical-temperature"}满足${\frac1{T_{\mathrm A}}<\frac1{T_{\mathrm B}}}$，让它们接触，只交换能量，合起来和外界隔开，各自的体积和粒子数不变。设总熵随 A 的能量变化时只有一个峰，开始时离峰还远。那么到了:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），几乎总是 A 净放热，B 净吸热。特别地，:term[负温度]{id="physics.thermal-physics.negative-temperature"}的系统和正温度的系统接触，放热的是负温度的一边。

:::proof
**证明**：设 A 放出一小份能量$\dd U$，B 得到它。总熵的改变是

$$
\dd S_{\text{总}}=\Bigl(\frac1{T_{\mathrm B}}-\frac1{T_{\mathrm A}}\Bigr)\dd U .
$$

它和[熵变的计算与熵增原理](lesson:physics.thermal-physics.entropy-increase)里算两个物体传热的式子一个样。那里的:term[温度]{id="physics.thermal-physics.temperature"}都是正的。这里的式子由统计温度的定义得来，$T$取负值也一样成立。

括号里是正数。所以从开始的地方起，A 的能量变少，总熵就升高，A 的能量变多，总熵就降低。总熵只有一个峰，降下去就不会再升回来。于是 A 的能量比开始时多的那些分法，总熵都比开始时小。

由:term[熵增原理]{id="physics.thermal-physics.entropy-increase-principle"}（principle of entropy increase），到了平衡，总熵不会比开始时小。所以 A 的能量只能比开始时少，它净放热。

熵增原理原来只对正温度证过。这里用的是它的[统计含义](lesson:physics.thermal-physics.statistical-entropy)。开始时离峰还远，所以总熵比开始时还小的那些分法，:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）只占极小的一份。它们不是被禁止，只是几乎等不到，定理里说「几乎总是」就为这个。

$\frac1{T_{\mathrm A}}$是负数、$\frac1{T_{\mathrm B}}$是正数时，前者总比后者小，这就是最后一句。
:::

读法：平时说谁更热，就是说接触时谁净放热。照这个意思，$\frac1T$小的更热，负温度比任何正温度都热。铁烧得再红，也是:term[核自旋]{id="physics.quantum-mechanics.spin"}把:term[热量]{id="physics.thermal-physics.heat"}交给铁。

「只有一个峰」并不苛刻。上面的拱，还有气体、:term[爱因斯坦固体]{id="physics.thermal-physics.einstein-solid"}（Einstein solid）的熵，斜率都随能量增加而变小。两条这样的曲线合起来，总熵的斜率也一路变小，只能有一个峰。

边界情况：$\frac1T$相等时，谁也不净放热。两边同号时，仍是$T$大的更热，一正一负时才颠倒过来。这份别扭，只是取倒数带来的。

改看$-\frac1T$就顺了，它越大越热。给核自旋一路加能量，温度由正的 0 附近升到$300\,\mathrm K$，再到无穷大。接着是$-300\,\mathrm K$，最后从负的一边靠近 0。

正的 0 和负的 0 在两个尽头。一头的核几乎全在低能级，一头几乎全在高能级，是相隔最远的两种状态。

### 哪些系统能有负温度

要有:term[负温度]{id="physics.thermal-physics.negative-temperature"}，得有一段能量，在那里加能量，:term[微观态]{id="physics.thermal-physics.microstate"}反而变少。:term[核自旋]{id="physics.quantum-mechanics.spin"}做得到，因为每个核的能量到$\varepsilon$就封顶了，高能级上的多了，能往上送的就少了。

这里数的是能量就在$U$附近的微观态。要是把能量不超过$U$的都算进来，$U$越大，个数只会越多。核自旋也这样，就看不出差别了。

平常见到的东西往往做不到，看两个例子。

- 一瓶单原子:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）。分子的动能没有上限。能量在$U$附近、宽容度取成固定的小量时，微观态的个数和$U^{3N/2-1}$成正比，能量越多就越多。
- 一块晶体的振动。每个振子能装的能量没有上限，[爱因斯坦固体](lesson:physics.thermal-physics.statistical-entropy)的${\frac1T=\frac{\kB}\varepsilon\ln\bigl(1+\frac1{\bar q}\bigr)}$。$\bar q$是平均每个振子的份数，右边总是正数。

要看的始终是斜率，单凭能量没有上限还下不了结论。1949 年，昂萨格（Lars Onsager）研究了一块有限大的平面流体里的许多个漩涡。那个模型的能量没有上限，却也有负温度。漩涡能待的地方就这么大，能量很高时，同向的漩涡只好挤成一团，可选的样子反而少。

核自旋和振动在同一块晶体里。让它们一直交换能量，等到平衡，两边的$\frac1T$相等，而振动那边总是正的。所以整块晶体到了平衡，:term[温度]{id="physics.thermal-physics.temperature"}一定是正的。要看到负温度，得赶在这以前。

### 核自旋怎样做到

氟化锂的实验里，:term[核自旋]{id="physics.quantum-mechanics.spin"}可以暂时单独当作一个系统。靠的是两个快慢差得很远的过程。

- 核自旋彼此交换能量很快，约十万分之一秒就够。所以它们自己很快到达:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，这才谈得上:term[温度]{id="physics.thermal-physics.temperature"}。
- 核自旋和晶格（crystal lattice）交换能量很慢，室温下、强磁场里约要 5 分钟。晶格指排列整齐的原子，它的能量就是上面说的振动。几秒钟里漏掉的能量只有百分之几，可以不计。

第二条只在时间短时成立。隔了几分钟再看，核自旋就不能单独算了。

还有一处近似，是不计核和核牵连的能量。强磁场约$0.6\,\mathrm T$，相邻的核产生的磁场约是它的千分之一，所以能量的误差也约是千分之一。弱磁场约$0.01\,\mathrm T$，误差大一些，有百分之几。

现在看怎样反转。在强磁场里放久了，核自旋和晶格同温，约是$300\,\mathrm K$，低能级上的略多一些。

第一步，拿到弱磁场里。核自旋绕着磁场转圈，磁场越弱转得越慢，在弱磁场里几微秒转一圈。用手搬动晶体，核每转一圈，磁场只变一点点。核跟得上磁场，留在原来的能级上，两个能级上的个数不变。

$\varepsilon$却随磁场变小，约是原来的六十分之一。个数之比不变，由${\frac1T=\frac{\kB}\varepsilon\ln\frac{n_1}{n_2}}$，$T$也按同样的比例变小，约是$5\,\mathrm K$。这样算的条件是，磁场变得够慢，核自旋仍处在平衡态，弱磁场也比核之间的磁场强得多。

第二步，让弱磁场反向。这只用了不到一微秒，比核转一圈的时间短得多，核来不及跟着转。强磁场里核转得太快，磁场反不了那么快，所以要到弱磁场里做。

原来顺着磁场的，现在逆着磁场，两个能级上的个数就对调了。$\varepsilon$的大小没有变，$\frac1T$变号，温度约是$-5\,\mathrm K$。

第三步，放回强磁场。磁场又是慢慢变的，个数仍然不变。$\varepsilon$变回原来的大小，温度就是$-300\,\mathrm K$上下。

核自旋和晶格换能量，在弱磁场里比在强磁场里快。所以这几步要赶紧做完，免得晶格改变了个数。搬动的时间按秒算，和核转一圈的几微秒比，仍然慢得很。

这时去测，信号倒了过来。平时，核自旋从射频波（radio-frequency wave）里净吸收能量，这时却净放出能量。它们随后慢慢把能量交给晶格，几分钟以后，信号又转回平时的样子。

同在强磁场里，核自旋比反转以前多出的能量，主要来自搬动晶体时对它们做的功。顺着磁场的多时，要往外拉才拿得出强磁场。逆着磁场的多了，要往里推才放得回去。反向的那一下，线圈只给了不到百分之二。

磁场变时，低能级自己的能量也在变，不能一直取作 0。所以这里只比同在强磁场里的始末。

这些能量都不是加热得来的。拿一块铁去碰核自旋，不管铁有多烫，等到平衡，两边的$\frac1T$相等，都是正的。这时高能级上的个数超不过低能级。

### 激光里的说法

[激光原理](lesson:physics.optics.lasers)里，高能级上的原子比低能级上的多，叫作:term[粒子数反转]{id="physics.optics.population-inversion"}（population inversion）。照上面的定理把个数之比换算成:term[温度]{id="physics.thermal-physics.temperature"}，也得到负数，所以常听人说激光介质处在:term[负温度]{id="physics.thermal-physics.negative-temperature"}。

这只是借用。激光介质靠外界不断供能，才维持得住反转，并没有到达:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}。它的原子还有别的能级，拿另外两个能级的个数去换算，多半得到另一个数。没有哪一个温度管得住整个介质。

那一节还说，:term[热平衡]{id="physics.thermal-physics.thermal-equilibrium"}（thermal equilibrium）时不会反转。那里说的是温度为正的热平衡。能单独当一个系统的:term[核自旋]{id="physics.quantum-mechanics.spin"}，反转以后自己仍在平衡态里。

[卡诺定理与热力学温标](lesson:physics.thermal-physics.carnot-theorem)第 7 题说明，任何两个:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）的:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}同号，取正是规定。那里用到一步，:term[热机]{id="physics.thermal-physics.heat-engine"}（heat engine）一定要向低温热库放热。有了负温度的热库，这一步还成不成立，见第 7 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.03, 1.03], y: [-0.05, 0.95] }
functions:
  - expr: "-x*log(max(x, 1e-9)) - (1 - x)*log(max(1 - x, 1e-9)) + 0*sqrt(x*(1 - x))"
    label: |
      $\frac S{N\kB}$
  - expr: "-a*log(a) - (1 - a)*log(1 - a) + (x - a)*log((1 - a)/a) + 0*sqrt(0.15^2 - (x - a)^2)"
    label: |
      切线
points:
  - { x: "a", y: "-a*log(a) - (1 - a)*log(1 - a)" }
sliders:
  - name: a
    min: 0.1
    max: 0.9
    step: 0.1
    default: 0.3
    label: |
      高能级上占的比例
:::

横轴$x$是高能级上占的比例，和能量成正比。纵轴（图上写作 y）是:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}除以$N\kB$。切线的斜率是$\frac\varepsilon{\kB T}$。

把滑块往右拖，圆点从左坡走到右坡。在左坡，切线朝右上方，:term[温度]{id="physics.thermal-physics.temperature"}为正。到了顶上，切线是平的。在右坡，切线朝右下方，温度为负。

![一条水平的数轴，表示负的 T 分之一，左端写着冷，右端写着热，箭头朝右。从左到右依次标着 150 K、300 K、600 K、无穷大、−600 K、−300 K、−150 K，关于正中的无穷大左右对称。左半边是蓝色，右半边是绿色。一条弧形箭头从 −300 K 指向 300 K，写着接触时热量往左流。两端下方写着正的 0 K 在左边无穷远处，负的 0 K 在右边无穷远处](hotness-axis.svg)

各个温度按$-\frac1T$的大小排在数轴上，越往右越热。两个大系统接触，:term[热量]{id="physics.thermal-physics.heat"}净流向靠左的那一个。

## 例题

### 例 1　磁场里的质子

水里的氢原子核就是质子（proton）。在$1.0\,\mathrm T$的磁场里，它的两个能量相差${\varepsilon=2.82\times10^{-26}\,\mathrm J}$。

1. 质子的:term[自旋]{id="physics.quantum-mechanics.spin"}处在$300\,\mathrm K$时，两个能级上的个数相差多少？
2. 设想磁场突然反向，大小不变，快得让质子来不及跟着转。反向以后，自旋的:term[温度]{id="physics.thermal-physics.temperature"}是多少？

**为什么想到这么做**：温度和个数之比由:term[两能级系统]{id="physics.thermal-physics.two-level-system"}的那条定理连着。第 1 问由温度求比，第 2 问先看比怎样变，再求温度。

**推导**：

1. ${\frac\varepsilon{\kB}\approx2.04\times10^{-3}\,\mathrm K}$，除以$300\,\mathrm K$，${\frac\varepsilon{\kB T}\approx6.8\times10^{-6}}$。这个数很小，所以

   $$
   \frac{n_1}{n_2}=e^{\varepsilon/(\kB T)}\approx1+6.8\times10^{-6} .
   $$

   高能级上每有一百万个，低能级上约有一百万零七个。

2. 反向以后，两个能级上的个数对调，$\frac{n_1}{n_2}$变成原来的倒数，它的对数变号。$\varepsilon$没有变，所以$\frac1T$也只变号，${T=-300\,\mathrm K}$。

第 1 问说明，核磁共振（nuclear magnetic resonance）的信号为什么那么弱。两边吸收和放出的能量几乎抵消，只有多出的百万分之几在起作用。

第 2 问里，温度从$300\,\mathrm K$变成$-300\,\mathrm K$，看着天差地远，其实每一百万个质子里只差几个。按$\frac\varepsilon{\kB T}$来量，这两个温度都离拱顶极近，从拱顶的一侧迈到了另一侧。

这一问只是设想。$1.0\,\mathrm T$的磁场里，质子每秒绕磁场转约四千万圈，磁场实际上反不了那么快。

### 例 2　两群核自旋混合

氟化锂里有锂核和氟核。1958 年，阿布拉加姆（Anatole Abragam）和普罗克特（Warren Proctor）报告了一组实验。他们让这两群:term[核自旋]{id="physics.quantum-mechanics.spin"}交换能量，看它们怎样到达同一个:term[温度]{id="physics.thermal-physics.temperature"}。

取一个简化的模型。两群自旋一样多，都是$N$个，$\varepsilon$也相同，和别的东西隔开。真的锂核大多是锂 7，有四个能级，$\varepsilon$也和氟核不同。

开始时，甲群有$0.40$在高能级，乙群有$0.70$在高能级。接触到平衡以后，温度是多少？谁放了热？

**为什么想到这么做**：能量守恒，总能量看高能级上一共有几个。到了平衡，两边[导数相等](lesson:physics.thermal-physics.statistical-entropy#thm-equal-temperature)，也就是$\frac1T$相等。$\varepsilon$相同，两群在高能级上占的比例就相同。

**推导**：高能级上一共有${0.40N+0.70N=1.10N}$个。平衡时两群占的比例相同，都是$0.55$。下表里，$T$以$\frac\varepsilon{\kB}$为单位，最后一列以$\frac{\kB}\varepsilon$为单位：

| | 高能级上占的比例 | $\frac{n_1}{n_2}$ | $T$ | $-\frac1T$ |
| --- | --- | --- | --- | --- |
| 甲，开始时 | 0.40 | 1.50 | 2.47 | −0.405 |
| 乙，开始时 | 0.70 | 0.429 | −1.18 | 0.847 |
| 平衡以后 | 0.55 | 0.818 | −4.98 | 0.201 |

乙群在高能级上的由$0.70N$减到$0.55N$，放出$0.15N\varepsilon$的:term[热量]{id="physics.thermal-physics.heat"}，正好由甲群吸去。

放热的是:term[负温度]{id="physics.thermal-physics.negative-temperature"}的乙，和定理说的一样。末了的$-4.98$，不在开始时的两个温度之间。看$-\frac1T$这一列，它却好好地落在中间。把两个温度加起来除以 2，得到的$0.64$没有意义，守恒的是能量，不是温度。

两群的:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}之和也查得出来。开始时是$1.284N\kB$，平衡以后是$1.376N\kB$，增加了。

## 常见误区

- 「要到:term[负温度]{id="physics.thermal-physics.negative-temperature"}，得先冷到:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}，再穿过去。」不对，正温度和负温度是在无穷大那里接上的。例 1 里，质子从$300\,\mathrm K$到$-300\,\mathrm K$，两个能级上的个数始终几乎一样多，离全在低能级的 0 K 远得很。
- 「:term[温度]{id="physics.thermal-physics.temperature"}说的是分子平均动能的大小，动能不会是负的，所以没有负温度。」用平均动能说温度，管的是:term[理想气体]{id="physics.thermal-physics.ideal-gas"}这样的系统。:term[核自旋]{id="physics.quantum-mechanics.spin"}的能量不是动能，它的温度由${\frac1T=\pdvc SU{V,N}}$来定，说的是加一份能量能换来多少熵。
- 「拿温度计去碰那块氟化锂，会读出负的度数。」不会，处在负温度的只是核自旋。晶格仍在室温，温度计主要和晶格交换能量，读出的就是室温。
