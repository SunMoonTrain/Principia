---
id: physics.thermal-physics.partition-function
title: |
  由配分函数求热力学量
goal: |
  会由配分函数求平均能量、热容和自由能。
prerequisites: [physics.thermal-physics.boltzmann-distribution, physics.thermal-physics.thermodynamic-potentials]
minutes: 71
summary: |
  知道配分函数$Z(T,V)$，就有${F=-\kB T\ln Z}$，其余的量由$F$求导得到。
status: reviewed
---

## 这一节要回答的问题

正丁烷分子里，四个碳原子连成一条链。链绕着中间那根键扭转，有三种稳定的样子。其中两种的能量一样，每摩尔比第三种约高$3.8\,\mathrm{kJ}$。

只凭这几个数，算得出室温下扭转占了多少:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）、多少:term[熵]{id="physics.thermal-physics.entropy"}（entropy）吗？

## 讲解

### 平均能量藏在配分函数里

把一个正丁烷（butane）分子当作系统。三种样子各算一个:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）。能量最低的那种记作 0，另外两种都是$\Delta$。分子的别的运动，在三种样子里设为一样，先不管。

它和:term[温度]{id="physics.thermal-physics.temperature"}（temperature）为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution）。记${\beta=\frac1{\kB T}}$，$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function）是${Z=1+2e^{-\beta\Delta}}$。能量乘上概率（probability）再相加，平均能量是

$$
\langle E\rangle=\frac{2\Delta e^{-\beta\Delta}}Z .
$$

分子正好是$-\dv Z\beta$。求平均能量，竟然只要对$Z$求一次导。这不是碰巧。

::anchor{id="thm-mean-energy"}
**定理**　设系统和温度为$T$的热库接触，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），各个微观态的概率合玻尔兹曼分布。又设体积$V$、粒子数$N$不变时，各个微观态的能量$E_i$不随温度变，$Z$在这个温度附近处处有限。那么平均能量${\langle E\rangle=-\pdvc{\ln Z}\beta{V,N}=\kB T^2\pdvc{\ln Z}T{V,N}}$。

:::proof
**证明**：体积、粒子数不变，各个$E_i$就不变，变的是$\beta$。$e^{-\beta E_i}$对$\beta$的导数是$-E_ie^{-\beta E_i}$。逐项求导，再除以$-Z$，

$$
-\frac1Z\pdvc Z\beta{V,N}=\sum_iE_i\,\frac{e^{-\beta E_i}}Z=\langle E\rangle .
$$

左边就是$-\ln Z$对$\beta$的导数。$\beta$对$T$的导数是$-\frac1{\kB T^2}$，由链式法则（chain rule）得到第二个式子。

微观态有无穷多个时，逐项求导要有根据。$Z$在这个温度附近处处有限，就可以逐项求导，这里不证。
:::

读法：同一个温度下，$\ln Z$随温度涨得越快，平均能量越高。[矩母函数](lesson:math.probability.moment-generating-functions)第 7 题从概率论那边，对有限个状态证过同一个式子。

系统很大时，$\langle E\rangle$就当作:term[内能]{id="physics.thermal-physics.internal-energy"}$U$。大系统的能量通常集中在平均值附近，道理见[涨落](lesson:physics.thermal-physics.fluctuations)。系统只是一个分子时，它是许多同样的分子平均每个有多少能量。下面两种情形都写成$U$。

边界情况：$E_i$从哪里算起，$U$就从哪里算起。各个$E_i$自己随温度变时，求导会多出别的项，式子不成立。

### 机会不相等时的熵

:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}（Boltzmann entropy）${S=\kB\ln\Omega}$，管的是能量给定的系统。它的$\Omega$个:term[微观态]{id="physics.thermal-physics.microstate"}机会相等。和:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触的系统，各个微观态的机会不相等，没有现成的个数可以取对数。

概率论的[信息熵](lesson:math.probability.entropy#def-information-entropy)（information entropy）却不要求机会相等。照着它来规定。

::anchor{id="def-gibbs-entropy"}
设系统处在第$i$个微观态的概率是$P_i$，各个$P_i$加起来是 1。${S=-\kB\sum_iP_i\ln P_i}$叫作系统的:term[吉布斯熵]{id="physics.thermal-physics.gibbs-entropy"}（Gibbs entropy），${P_i=0}$的项按 0 算。这里的$i$跑遍每一个微观态，不是每一个能级（energy level）。

读法：它是信息熵的比特（bit）数，乘上$\kB\ln2$。知道了各个概率，平均还要补多少信息，才说得清系统处在哪个微观态，它就有多大。

为什么这样定义：$\Omega$个微观态机会相等时，每个$P_i$都是$\frac1\Omega$。代进去，它正好是$\kB\ln\Omega$。再看两个系统合起来，各处在哪个微观态相互独立（independent），两个吉布斯熵都有限。这时合起来的吉布斯熵[等于两者之和](lesson:math.probability.entropy#thm-entropy-additive)。

边界情况：已经确定系统处在哪个微观态，没有别的可能时，它是 0。微观态有无穷多个时，这个和还要是有限的。式子对哪一组概率都能用，不限于:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}。

能量给定的系统到了:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，两种熵是同一个数。和热库接触的大系统，吉布斯熵把各种能量的微观态都算了进去。它和按平均能量数出来的玻尔兹曼熵，差的那一点和熵本身比不用管，这里不证。

### 自由能就是$-\kB T\ln Z$

:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}里，${P_i=\frac1Ze^{-E_i/\kB T}}$。取对数，它就拆成简单的两项，:term[吉布斯熵]{id="physics.thermal-physics.gibbs-entropy"}里的求和立刻算得出来。

::anchor{id="thm-free-energy"}
**定理**　设系统和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，各个:term[微观态]{id="physics.thermal-physics.microstate"}的概率合玻尔兹曼分布。$U$是平均能量，$S$是吉布斯熵，两者都有限。那么${U-TS=-\kB T\ln Z}$。

:::proof
**证明**：由${\ln P_i=-\frac{E_i}{\kB T}-\ln Z}$，

$$
S=-\kB\sum_iP_i\ln P_i=\frac1T\sum_iP_iE_i+\kB\ln Z\sum_iP_i=\frac UT+\kB\ln Z .
$$

两边乘$T$，再移项。
:::

左边的样子，就是:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）${F=U-TS}$。可是热力学里的:term[熵]{id="physics.thermal-physics.entropy"}由:term[热量]{id="physics.thermal-physics.heat"}（heat）算出，这里的$S$由概率算出。两个$S$是不是一回事，还要证。

体积也会变，所以先说压强（pressure）。设系统一直留在微观态$i$，体积极慢地多出$\dd V$，能量$E_i$就跟着变。能量少了多少，它就对器壁做了多少功。所以它给器壁的压强是$-\pdv{E_i}V$，正像力等于势能对位置的导数，再添一个负号。

这是力学的结论，这里当作已知。压强计量到的，是各个微观态的压强按概率的平均。

::anchor{id="thm-gibbs-entropy-agrees"}
**定理**　设大系统和温度为$T$的热库接触，各个微观态的概率合玻尔兹曼分布。粒子数不变，系统只做体积变化的功，各个$E_i$只随体积变，压强${p=-\bigl\langle\pdv{E_i}V\bigr\rangle}$。$Z$对$T$、对$V$都可以逐项求导，那么${p=\kB T\pdvc{\ln Z}VT}$，并且吉布斯熵和热力学的熵只差一个和$T$、$V$都无关的常数。

:::proof
**证明**：上面证了${S=\frac UT+\kB\ln Z}$，看两项各变多少。

第一步，体积不变，温度多$\dd T$。由平均能量的定理，$\kB\ln Z$多出$\frac U{T^2}\,\dd T$。$\frac UT$多出${\frac{\dd U}T-\frac U{T^2}\,\dd T}$。两者相加，

$$
\dd S=\frac{\dd U}T .
$$

热力学那边，体积不变就不做功。沿:term[可逆过程]{id="physics.thermal-physics.reversible-process"}（reversible process）吸的热等于$\dd U$，所以热力学的熵也多$\frac{\dd U}T$。

第二步，温度不变，体积变。$Z$的每一项对$V$求导，

$$
\pdvc{\ln Z}VT=\frac1Z\sum_i\Bigl(-\beta\pdv{E_i}V\Bigr)e^{-\beta E_i}=-\beta\Bigl\langle\pdv{E_i}V\Bigr\rangle=\frac p{\kB T} .
$$

这就是$p$的式子。

第三步，温度、体积一起变。$\kB\ln Z$多出${\frac U{T^2}\,\dd T+\frac pT\,\dd V}$，比第一步只多后一项，所以

$$
\dd S=\frac{\dd U}T+\frac pT\,\dd V=\frac{\dd U+p\,\dd V}T .
$$

由[热力学基本方程](lesson:physics.thermal-physics.entropy#thm-fundamental-relation)（fundamental thermodynamic relation），热力学的熵也正好改变这么多。两者的改变处处相同，就只差一个常数。
:::

证明没有绕圈子。式子里的$T$是热库的温度，[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy#thm-entropies-agree)证过，它就是:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature）。$U$是平均能量，$p$由做功得来。三样都没有先借用这个系统的熵。

热力学的熵本来就只定到差一个常数。把两个熵取成相等，左边的$U-TS$就是热力学的$F$。从这里起，直接写

$$
F=-\kB T\ln Z .
$$

读法：同一个温度下，各个微观态的份量加起来越大，自由能越低。粒子数不变时，$F$的:term[自然变量]{id="physics.thermal-physics.natural-variables"}（natural variables）正是温度和体积。所以一个$Z(T,V)$里，存着这个系统全部的热力学量。

拿[热力学势](lesson:physics.thermal-physics.thermodynamic-potentials)第 5 题核对。那里有${U=-T^2\pdvc{(F/T)}TV}$，把${\frac FT=-\kB\ln Z}$代进去，就回到平均能量的定理。

边界情况：那个常数和$T$、$V$无关，却可以和粒子数有关。粒子数不变时看不出来，要变时就得当心，见[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)。

### 四步走完

由微观到宏观，照下面四步。

1. 列出:term[微观态]{id="physics.thermal-physics.microstate"}和各自的能量，看清哪些能量随体积变。
2. 把:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}（Boltzmann factor）加起来，得到$Z$。
3. 取对数，${F=-\kB T\ln Z}$。
4. 求导。粒子数都不变，下标里省去：

| 要求的量 | 怎样求 |
| --- | --- |
| :term[熵]{id="physics.thermal-physics.entropy"} | ${S=-\pdvc FTV}$ |
| 压强 | ${p=-\pdvc FVT}$ |
| :term[内能]{id="physics.thermal-physics.internal-energy"} | ${U=F+TS=\kB T^2\pdvc{\ln Z}TV}$ |
| :term[定容热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}（heat capacity at constant volume） | ${C_V=\pdvc UTV=T\pdvc STV}$ |

拿一个平方项（quadratic term）走一遍。气体分子沿一个方向的动能是$au^2$，$u$是速度分量，$a$是正的常数。$u$连续地变，求和换成积分，格子多大只给$Z$乘一个常数。令${y=\sqrt\beta\,u}$，

$$
Z\propto\int_{-\infty}^{+\infty}e^{-\beta au^2}\,\dd u=\frac1{\sqrt\beta}\int_{-\infty}^{+\infty}e^{-ay^2}\,\dd y .
$$

右边的积分和:term[温度]{id="physics.thermal-physics.temperature"}无关，所以${\ln Z=\frac12\ln T+\text{常数}}$。求导，${U=\kB T^2\cdot\frac1{2T}=\frac12\kB T}$，再求一次导，:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）是$\frac12\kB$。[平方项的平均能量](lesson:physics.thermal-physics.boltzmann-distribution#thm-equipartition-proof)又得到一次，这回连积分的值都不必知道。

难的通常是第 2 步。下面几条定理，让它好算一些。

### 互不影响的两部分

::anchor{id="thm-independent-product"}
**定理**　设系统和:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}，它由分得清的两部分组成。一部分处在哪个:term[微观态]{id="physics.thermal-physics.microstate"}，不限制另一部分，合起来的能量是两者之和。两部分的:term[配分函数]{id="physics.thermal-physics.partition-function"}是$Z_1$、$Z_2$，那么${Z=Z_1Z_2}$，系统的$F$、$U$、$S$、$C_V$都等于两部分之和。这样的部分有$N$个、配分函数都是$Z_1$时，${Z=Z_1^N}$。

:::proof
**证明**：两部分各处在哪个微观态说清了，系统的微观态就说清了，能量是${E_i+E'_j}$。所以

$$
Z=\sum_{i,j}e^{-\beta E_i}e^{-\beta E'_j}=\Bigl(\sum_ie^{-\beta E_i}\Bigr)\Bigl(\sum_je^{-\beta E'_j}\Bigr)=Z_1Z_2 .
$$

取对数，$\ln Z$相加。另外四个量都由它乘:term[温度]{id="physics.thermal-physics.temperature"}、求导得来，也就相加。有$N$个部分时，一个接一个地乘上去。
:::

读法：互不影响的东西可以分开算，最后加起来。「部分」可以是两个物体，也可以是同一个分子里互不影响的两种运动。开头只算扭转、把别的运动放在一边，靠的就是它。一个分子的$F$、$S$，就是许多这样的分子合成大系统以后，平均每个分到的一份。

边界情况：晶体里的原子各占一个格点，分得清。气体的分子分不清谁是谁，整个气体不能直接写成$Z_1^N$，见[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)。气体稀薄时，把一个分子的内部运动合成一份，各个分子的这一份仍可以相乘。这里当作已知。

### 加一个常数，乘一个倍数

::anchor{id="thm-energy-shift"}
**定理**　设系统和:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}。每个:term[微观态]{id="physics.thermal-physics.microstate"}的能量都加上同一个常数$E_0$，它和:term[温度]{id="physics.thermal-physics.temperature"}、体积都无关。那么$F$、$U$各多$E_0$，各个微观态的概率、$S$、$C_V$、$p$都不变。

::anchor{id="thm-degeneracy-factor"}
**定理**　设系统和热库接触，合玻尔兹曼分布。把系统的每个微观态都换成$w$个能量相同的，也就是每个能级的:term[简并度]{id="physics.thermal-physics.degeneracy"}（degeneracy）$g_j$都乘上$w$。$w$是正整数，和温度、体积都无关。那么$S$多$\kB\ln w$，$F$少$\kB T\ln w$，$U$、$C_V$、$p$都不变。

:::proof
**证明**：第一条，$Z$乘上$e^{-\beta E_0}$，:term[自由能]{id="physics.thermal-physics.helmholtz-free-energy"}就多出$E_0$。每个因子也乘上同一个数，概率不变。第二条，$Z$乘上$w$，自由能就少$\kB T\ln w$。其余的由求导得到。
:::

读法：能量从哪里算起，量:term[热容]{id="physics.thermal-physics.heat-capacity"}、量压强都看不出来。给原来的每个微观态都配上同样多个内部状态，能量又不变，就只添:term[熵]{id="physics.thermal-physics.entropy"}，不改:term[内能]{id="physics.thermal-physics.internal-energy"}和压强。边界情况：$E_0$随体积变时，$p$要多出$-\dv{E_0}V$。

第二条说的是整个系统的每个能级。设有$N$个分得清的粒子，每个都带$w$个能量相同的内部状态，和粒子别的运动互不影响。这时要乘的是$w^N$，系统的$S$多$N\kB\ln w$。

振子的个数乘 2、乘 3，是另一回事。以后会遇到这样的波，同一个频率有两种、三种振动方向，每种方向各算一个振子。各种方向的振子都一样时，由[互不影响的部分相乘](lesson:physics.thermal-physics.partition-function#thm-independent-product)那条定理，$\ln Z$变为 2 倍、3 倍。于是自由能、内能、熵、热容，全都变为 2 倍、3 倍。

### 能量和态数在争

按能级求和时，把:term[简并度]{id="physics.thermal-physics.degeneracy"}也写进指数：

$$
Z=\sum_jg_je^{-E_j/\kB T}=\sum_je^{-(E_j-\kB T\ln g_j)/\kB T} .
$$

${E_j-\kB T\ln g_j}$就是只算能级$j$时的:term[自由能]{id="physics.thermal-physics.helmholtz-free-energy"}，它越低，这个能级的概率越大。能量低占便宜，态数多也占便宜。:term[温度]{id="physics.thermal-physics.temperature"}低时能量要紧，温度高时态数要紧。[玻尔兹曼分布与配分函数](lesson:physics.thermal-physics.boltzmann-distribution)第 4 题的蛋白质受热展开，就是态数占了上风。

这个量随温度变，所以不能当作$E_i$，代进平均能量的定理。对$\beta$求导时，$E_j$和$g_j$要分开写。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 1.4], y: [-3.6, 1.3] }
functions:
  - expr: "g*exp(-1/max(x, 0.001))/(1 + g*exp(-1/max(x, 0.001)))"
    label: |
      $\frac U\varepsilon$
  - expr: "-x*log(1 + g*exp(-1/max(x, 0.001)))"
    label: |
      $\frac F\varepsilon$
points:
  - { x: "1/log(g)", y: "0.5" }
  - { x: "1/log(g)", y: "-log(2)/log(g)" }
sliders:
  - name: g
    min: 4
    max: 20
    step: 1
    default: 10
    label: |
      高能级的简并度
:::

一个系统有两个能级，能量是 0 和$\varepsilon$。低的只有一个:term[微观态]{id="physics.thermal-physics.microstate"}，高的有许多个，滑块调它的:term[简并度]{id="physics.thermal-physics.degeneracy"}。横轴（图上写作 x）是$\frac{\kB T}\varepsilon$，纵轴（图上写作 y）是:term[内能]{id="physics.thermal-physics.internal-energy"}和:term[自由能]{id="physics.thermal-physics.helmholtz-free-energy"}，都以$\varepsilon$为单位。

上面一条是$U$，下面一条是$F$，两条之间的距离是$\frac{TS}\varepsilon$。:term[温度]{id="physics.thermal-physics.temperature"}很低时，两条都贴着 0，系统几乎总在低能级。温度升高，$U$总也到不了 1，$F$却一直往下走。$F$往下的坡度就是:term[熵]{id="physics.thermal-physics.entropy"}，以$\kB$为单位。

两个圆点标在两个能级机会相等的温度，这时$U$正好是$\frac\varepsilon2$。拖动滑块，高能级的态数越多，圆点越靠左，也就是越早占上风。

## 例题

### 例 1　正丁烷的三种样子

正丁烷的四个碳原子排得最舒展的样子叫反式（anti），能量取作 0。另外两种叫旁式（gauche），互为镜像，每摩尔各高$3.8\,\mathrm{kJ}$。这个数和实验大致相合。

气体是$25\,^\circ\mathrm C$时，反式占多少？1 摩尔分子的扭转，占多少:term[内能]{id="physics.thermal-physics.internal-energy"}、:term[自由能]{id="physics.thermal-physics.helmholtz-free-energy"}和:term[熵]{id="physics.thermal-physics.entropy"}？每种样子算一个:term[微观态]{id="physics.thermal-physics.microstate"}，取${R=8.314\,\mathrm{J/(mol\cdot K)}}$。

**为什么想到这么做**：样子只有三种，:term[配分函数]{id="physics.thermal-physics.partition-function"}直接加得出来，别的量都由它来。各个分子的扭转互不影响，所以 1 摩尔的量就是一个分子的$N_{\mathrm A}$倍，$\kB$都换成$R$。

**推导**：${\frac{3800}{8.314\times298.15}\approx1.533}$，${e^{-1.533}\approx0.2159}$，所以${Z\approx1+2\times0.2159\approx1.432}$。反式占${\frac1Z\approx0.698}$，两种旁式各占约 0.151。于是

$$
\begin{aligned}
U&\approx2\times0.1508\times3.8\,\mathrm{kJ}\approx1.15\,\mathrm{kJ},\\
F&=-RT\ln Z\approx-0.890\,\mathrm{kJ},\\
S&=\frac{U-F}T\approx\frac{2036\,\mathrm J}{298.15\,\mathrm K}\approx6.83\,\mathrm{J/K} .
\end{aligned}
$$

再由:term[吉布斯熵]{id="physics.thermal-physics.gibbs-entropy"}核对。$-R\sum_iP_i\ln P_i$里，反式那一项约是$2.08\,\mathrm{J/K}$，两种旁式合起来约是$4.74\,\mathrm{J/K}$。相加再取整，也是 6.83。

开头的问题有了答案：只凭那几个数，就算得出来。从全是反式时算起，1 摩尔分子的扭转占内能$1.15\,\mathrm{kJ}$、熵$6.83\,\mathrm{J/K}$。

能量最低的样子占七成，不是全部。旁式添了内能，却由熵换回了约$2.04\,\mathrm{kJ}$，所以自由能比全是反式时低$0.89\,\mathrm{kJ}$。

### 例 2　空气分子的平均高度

一间屋子高$3\,\mathrm m$，:term[温度]{id="physics.thermal-physics.temperature"}处处是$20\,^\circ\mathrm C$。空气分子的平均高度比屋子的正中低多少？换成一段高$10\,\mathrm{km}$的空气柱，温度处处当作$15\,^\circ\mathrm C$，平均高度是多少？

把空气当作一种分子，:term[摩尔质量]{id="physics.thermal-physics.molar-mass"}（molar mass）${M=0.0290\,\mathrm{kg/mol}}$，重力加速度${g=9.8\,\mathrm{m/s^2}}$不随高度变。

**为什么想到这么做**：能量里和高度有关的只有$mgz$，它和别的部分互不影响，可以单独算。直接求平均要算两个积分，用:term[配分函数]{id="physics.thermal-physics.partition-function"}只要算一个，再求导。

**推导**：高度连续地变，[求和换成积分](lesson:physics.thermal-physics.boltzmann-distribution#thm-boltzmann-density)。格子的大小只给$Z$乘一个常数，取对数再求导就消掉了。设空气柱从 0 到$L$，

$$
Z\propto\int_0^Le^{-\beta mgz}\,\dd z=\frac{1-e^{-\beta mgL}}{\beta mg} .
$$

取对数，对$\beta$求导，再除以$mg$，

$$
\langle z\rangle=-\frac1{mg}\pdv{\ln Z}\beta=\frac{\kB T}{mg}-\frac L{e^{mgL/\kB T}-1} .
$$

$\frac{\kB T}{mg}$就是$\frac{RT}{Mg}$。屋里它约是$8.58\,\mathrm{km}$，后一项只比它小$1.4999\,\mathrm m$。所以平均高度比正中的$1.5\,\mathrm m$低约$0.09\,\mathrm{mm}$。屋子这点高度，重力几乎分不出疏密，分子上上下下几乎一样多。

高$10\,\mathrm{km}$时，第一项约是$8.43\,\mathrm{km}$，指数是 1.186，后一项约是$4.40\,\mathrm{km}$。平均高度约是$4.03\,\mathrm{km}$，比正中低了将近$1\,\mathrm{km}$，重力的作用很明显。真实的大气在这一段越高越冷，这里只取个大概。

$L$越来越大时，后一项趋于 0，每个分子平均有$\kB T$的重力势能。这正是[能量均分定理](lesson:physics.thermal-physics.equipartition)第 8 题的结果。对$T$求导，它给:term[热容]{id="physics.thermal-physics.heat-capacity"}添$\kB$，每摩尔添$R$。

## 常见误区

- 「$Z$翻倍，$F$也翻倍。」不对，$Z$翻倍时$F$只少$\kB T\ln2$。两个同样的系统合起来，$F$才翻倍，这时:term[配分函数]{id="physics.thermal-physics.partition-function"}变成$Z^2$。
- 「平均能量，就是系统最常有的能量。」不一定。例 1 里平均每摩尔是$1.15\,\mathrm{kJ}$，可没有哪个分子的扭转能量合这个数，只有 0 和$3.8\,\mathrm{kJ}$两种。
- 「把系统处在各个能级的概率，代进$-\kB\sum P\ln P$，就得到:term[熵]{id="physics.thermal-physics.entropy"}。」有:term[简并度]{id="physics.thermal-physics.degeneracy"}时不对。例 1 把两种旁式并成一级来算，只得到$5.09\,\mathrm{J/K}$，漏掉了「是哪一种旁式」这一份。
