---
id: physics.thermal-physics.boltzmann-distribution
title: |
  玻尔兹曼分布与配分函数
goal: |
  会推出与热库接触的系统处在各个状态的概率正比于$e^{-E/\kB T}$，并写出配分函数。
prerequisites: [physics.thermal-physics.statistical-entropy, physics.thermal-physics.equipartition]
minutes: 79
summary: |
  和热库接触的系统，处在能量为$E$的微观态的概率是${\frac1Ze^{-E/\kB T}}$。
status: reviewed
---

## 这一节要回答的问题

厨房里有一条经验：温度高十度，食物坏得快一倍左右。许多化学反应也是这样。

由$25\,^\circ\mathrm C$升到$35\,^\circ\mathrm C$，气体分子的平均动能只多了约 3.4%。平均只多了这么一点，反应为什么会快这么多？

## 讲解

### 盯住一个小系统

[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy)里，系统的能量是给定的。屋里的一个空气分子却不是这样。它不停地和别的分子碰撞，能量时多时少。它处在各个:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）的机会，还相等吗？

先把四个词分清。

- 系统（system）：要盯住的东西。它可以是一个分子、一个原子，也可以是一整块晶体。
- :term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）：和系统接触、大得多的物体，拿走一点能量，:term[温度]{id="physics.thermal-physics.temperature"}（temperature）几乎不变。盯住一个分子时，屋里其余的空气就是热库。
- 微观态：这一节说到它，不另说明时，都指系统自己的微观态。第$i$个微观态的能量写成$E_i$。
- 能级（energy level）：系统的能量允许取的一个值。几个微观态的能量可以一样，它们就同属一个能级。

这一节常设原子、分子内部的能量是量子化（quantization）的，只能取一个个分开的值。能量最低的那一级叫基态（ground state），其余各级叫激发态（excited state）。这是量子力学的结论，见[量子谐振子：升降算符](lesson:physics.quantum-mechanics.oscillator-ladder)，这里当作模型的设定。

### 热库的分法少了多少

把系统和:term[热库]{id="physics.thermal-physics.heat-reservoir"}合起来，和外界隔开，总能量$E_{\text{总}}$不变。两者之间牵连很弱，刚够让能量倒手，牵连的能量不计。系统有能量$E_i$，热库就有${E_{\text{总}}-E_i}$。

合起来以后，就可以用:term[等概率假设]{id="physics.thermal-physics.equal-probability-postulate"}（fundamental postulate of statistical mechanics）。取定系统的一个:term[微观态]{id="physics.thermal-physics.microstate"}$i$，系统这一头就全说清了。没有定的，只是热库怎样分自己的能量。所以和$i$配得上的，有$\Omega_{\text{库}}(E_{\text{总}}-E_i)$个微观态。

系统拿走的能量越多，热库剩下的分法越少。少多少？

设屋里是$300\,\mathrm K$，${\kB T\approx0.0259\,\mathrm{eV}}$，$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）。一个分子多拿走$0.1\,\mathrm{eV}$，$\ln\Omega_{\text{库}}$就少${\frac{0.1}{0.0259}\approx3.9}$。热库的分法只剩约$\frac1{48}$。

对一屋子空气来说，$0.1\,\mathrm{eV}$微不足道。可分法是成倍地减少的。

::anchor{id="thm-boltzmann-distribution"}
**定理（:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}，Boltzmann distribution）**　设系统和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的热库接触，只交换能量，各自的体积、粒子数不变，之间牵连的能量不计。合起来和外界隔开，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），等概率假设成立，系统的微观态都能到达。热库很大时，系统处在能量为$E_i$的微观态$i$的概率（probability）${P_i\approx\frac1Ze^{-E_i/\kB T}}$，$Z$对各个微观态都相同，热库无限大时严格成立。这个分布也叫正则分布（canonical distribution）。

:::proof
**证明思路**：第一步，数微观态。和系统的微观态$i$配得上的有$\Omega_{\text{库}}(E_{\text{总}}-E_i)$个，由等概率假设，$P_i$和这个个数成正比。

第二步，取对数，在$E_{\text{总}}$处展开。热库的:term[玻尔兹曼熵]{id="physics.thermal-physics.boltzmann-entropy"}（Boltzmann entropy）是${S_{\text{库}}=\kB\ln\Omega_{\text{库}}}$。体积、粒子数不变时，它对能量的导数是$\frac1T$，这就是:term[统计温度]{id="physics.thermal-physics.statistical-temperature"}（statistical temperature）的定义。大系统的统计温度[等于热力学温度](lesson:physics.thermal-physics.statistical-entropy#thm-entropies-agree)，所以$T$就是温度计量出的那个。

再求一次导。热库的:term[定容热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}（heat capacity at constant volume）是$C_{\text{库}}$。能量多$\dd U$，温度就高$\frac{\dd U}{C_{\text{库}}}$，倒数$\frac1T$就减小。$\frac1T$对$T$的导数是$-\frac1{T^2}$，所以

$$
\pdvc{(1/T)}UV=-\frac1{T^2C_{\text{库}}} .
$$

由[泰勒公式](lesson:math.calculus.taylor-polynomial#thm-peano)（Taylor's formula），

$$
\ln\Omega_{\text{库}}(E_{\text{总}}-E_i)=\ln\Omega_{\text{库}}(E_{\text{总}})-\frac{E_i}{\kB T}-\frac{E_i^2}{2\kB T^2C_{\text{库}}}+\cdots .
$$

第三步，看大小。$E_i$和$\kB T$差不多大时，右边第二项约是 1，第三项约是$\frac{\kB}{2C_{\text{库}}}$。一间屋子的空气，$C_{\text{库}}$约是$2\times10^4\,\mathrm{J/K}$，第三项还不到$10^{-27}$。再往后的项更小得多。

从第三项起都略去，再取指数。第一项和$i$无关，并进$\frac1Z$，剩下的就是$e^{-E_i/\kB T}$。$T$不变、热库无限大时，$C_{\text{库}}$趋于无穷，略去的各项都趋于 0。
:::

读法：系统每多拿走一个$\kB T$，热库的分法就只剩原来的$\frac1e$，约 0.37。所以能量高一个$\kB T$的微观态，概率也只有原来的 0.37。

为什么先取对数再展开？直接展开$\Omega_{\text{库}}$，一次项和常数项之比是$-\frac{E_i}{\kB T}$。$E_i$和$\kB T$差不多大时，它一点也不小，往后许多项也都丢不得。$\Omega_{\text{库}}$随能量变得极快，它的对数却几乎是一条直线。

边界情况：略去的第三项直接加在指数上，所以要拿它和 1 比。用这间屋子当热库，$E_i$要大到约一万亿电子伏，第三项才到 1，一个分子远远够不着。牵连的能量也要比$\kB T$小得多，误差约是两者之比。

系统自己是一大块时，$E_i$本来就很大，得改在它的平均能量附近展开。这时要的是系统的:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）比热库的小得多。热库不够大时差多少，见第 6 题。

课本里常设想许多份同样的系统摆在一起，叫作系综（ensemble）。各份能量都给定的叫微正则系综（microcanonical ensemble），各份都和热库接触的叫正则系综（canonical ensemble）。本领域不用这几个词。

### 玻尔兹曼因子和配分函数

比较系统的两个:term[微观态]{id="physics.thermal-physics.microstate"}$i$、$k$，不必知道$Z$：

$$
\frac{P_i}{P_k}=e^{-(E_i-E_k)/\kB T} .
$$

::anchor{id="def-boltzmann-factor"}
系统和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，它的一个微观态能量是$E$。$e^{-E/\kB T}$叫作这个微观态的:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}（Boltzmann factor）。记${\beta=\frac1{\kB T}}$，它就写成$e^{-\beta E}$。

读法：它是一个微观态的份量，两个微观态的概率之比，就是份量之比。为什么专门起名：许多问题只要比两个微观态，用它就够了。

边界情况：它自己不是概率，能量取负值时就大于 1。能量的零点换一个取法，每个因子都跟着变，两个因子之比却不变。

要得到概率自己，就把各个份量加起来当分母。

::anchor{id="def-partition-function"}
把系统所有微观态的玻尔兹曼因子加起来，得到的${Z=\sum_ie^{-\beta E_i}}$叫作系统的:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function），其中${\beta=\frac1{\kB T}}$，$T$是热库的温度。这里的$i$跑遍每一个微观态，不是每一个能级。

为什么这样定义：系统总处在某一个微观态，各个$P_i$加起来是 1。所以:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}里的$Z$只能是这个和。$Z$随温度变。体积变了，有的系统各个$E_i$会变，$Z$也跟着变。

读法：能量从最低的那一级算起。最低那一级的微观态，每个算 1。能量比$\kB T$高出许多的，每个几乎算 0。要是高处的加起来也微不足道，$Z$大致就是这个温度下够得着的微观态有多少个。

不过高处的微观态要是多得惊人，每个几乎算 0，加起来也可以不小。这时$Z$只是份量之和，不能当个数读。

边界情况：每个能量都加上同一个常数$E_0$，$Z$就乘上$e^{-\beta E_0}$，各个概率不变。所以说「够得着多少个」以前，要先说定从哪里算起。

微观态有无穷多个时，这个和还要是有限的。氢原子单独放在无限大的空间里就不行。它的能级有无穷多个，见[原子光谱与玻尔模型](lesson:physics.quantum-mechanics.bohr-model)。从基态算起，它们却都低于电离（ionization）要的$13.6\,\mathrm{eV}$，所以因子不趋于 0。

实际上原子有邻居，电子离核很远的那些微观态保不住，加起来的只有有限多项。两个能级上的原子数之比用不到$Z$，所以例 1 照样能算。

### 微观态和能级

实验量得出的，常常是系统在哪个能级上，不是在哪个:term[微观态]{id="physics.thermal-physics.microstate"}。

::anchor{id="def-degeneracy"}
系统能量等于$E_j$的微观态一共有$g_j$个，$g_j$叫作能级$E_j$的:term[简并度]{id="physics.thermal-physics.degeneracy"}（degeneracy）。

为什么这样定义：同一个能级的微观态，:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}都一样，合起来只要乘上个数。:term[配分函数]{id="physics.thermal-physics.partition-function"}就有两种写法，

$$
Z=\sum_ie^{-\beta E_i}=\sum_jg_je^{-\beta E_j} .
$$

前一个求和是对微观态，后一个是对能级。系统处在能级$E_j$的概率是

$$
P(\text{能级 }j)=\frac{g_j}Ze^{-\beta E_j} .
$$

读法：一个能级常不常见，看每个微观态的份量，也看一共有几个。边界情况：${g_j=1}$时，这个能级只有一个微观态，两种问法才是一回事。本领域的简并度总带下标，不带下标的$g$是重力加速度。

设有许多一样的原子，互不影响。由[大数定律](lesson:math.probability.law-of-large-numbers#thm-bernoulli-lln)（law of large numbers），两个能级上的原子数之比，几乎就是概率之比：

$$
\frac{g_2}{g_1}e^{-(E_2-E_1)/\kB T} .
$$

所以每次写求和、写比值，先问一句：说的是微观态，还是能级？

### 连续的状态

经典力学（classical mechanics）里，位置和动量（momentum）连续地变。照[数气体微观态的办法](lesson:physics.thermal-physics.statistical-entropy)，把位置、动量分成小格，处处一样大，一格算一个:term[微观态]{id="physics.thermal-physics.microstate"}。格子取得很小，求和就成了积分，概率也要换成概率密度（probability density）。

::anchor{id="thm-boltzmann-density"}
**定理**　设:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}的条件成立，经典力学适用。系统的状态由一组位置坐标和动量分量说清。一格算一个微观态，格子在这些量上是均匀的。那么这些量的概率密度和$e^{-\beta E}$成正比，$E$是系统处在这个状态时的能量。

:::proof
**证明**：在这些量的范围里取一小块，小到块里的能量几乎不变，又装得下许多格。每格的概率和$e^{-\beta E}$成正比，格数和小块的体积成正比。两者相乘，再除以体积，就是概率密度。格子的大小只进了比例系数。
:::

读法：每个小格的份量照旧由能量定，各格的机会并不相等。格子均匀，说的是一样大的一块里格子一样多，所以密度只看能量。

例如，一颗颗粒受竖直向下的恒力$F$，高度$z$从容器底算起，能量里和位置有关的只有$Fz$。它在高度$z$处每单位体积里的概率，就和$e^{-Fz/\kB T}$成正比。

这样的颗粒很多、互不影响时，各处的疏密也照它变。这正是[布朗运动与扩散](lesson:physics.thermal-physics.brownian-motion)第 5 题直接用过的式子。颗粒换成空气分子，$F$取$mg$，就是[能量均分定理](lesson:physics.thermal-physics.equipartition)第 8 题里的大气。

### 平方项的平均能量

[能量均分定理](lesson:physics.thermal-physics.equipartition#thm-equipartition)说，经典力学适用时，每个平方项（quadratic term）平均分到$\frac12\kB T$。那里只给了思路，现在可以证明。

先说清「平均」。在[气体动理论](lesson:physics.thermal-physics.kinetic-theory)里，$\langle\ \rangle$是同一时刻对所有分子求平均。这里的$\langle\ \rangle$是按概率求的期望（expectation）：每个值乘上它的概率，再加起来。量连续地变时，概率换成概率密度，求和换成积分。

分子很多、互不影响时，由[大数定律](lesson:math.probability.law-of-large-numbers#thm-weak-lln-general)，两种平均几乎相等。

::anchor{id="thm-equipartition-proof"}
**定理**　设系统和:term[温度]{id="physics.thermal-physics.temperature"}为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，经典力学适用。系统的能量里有一项$au^2$，$a$是正的常数，其余的部分和$u$无关。$u$是说清状态的量之一，不论别的量取什么值，$u$都取遍全体实数，算作:term[微观态]{id="physics.thermal-physics.microstate"}的小格在$u$上都是均匀的。那么${\langle au^2\rangle=\frac12\kB T}$。

:::proof
**证明**：每格的概率和$e^{-\beta E}$成正比。$e^{-\beta E}$拆成两个因子相乘，一个是$e^{-\beta au^2}$，另一个不含$u$。格子在$u$上均匀，所以把别的量的各种取法加起来，后一个因子只给出一个和$u$无关的数。$u$的概率密度就和$e^{-\beta au^2}$成正比。

和[正态分布的密度](lesson:math.probability.normal-distribution#def-normal-distribution)比一比，它就是期望为 0、${2\sigma^2=\frac1{\beta a}}$的正态分布（normal distribution）。期望为 0 时，$\langle u^2\rangle$就是[方差](lesson:math.probability.normal-distribution#thm-normal-moments)（variance）$\sigma^2$，也就是$\frac1{2\beta a}$。所以

$$
\langle au^2\rangle=a\cdot\frac1{2\beta a}=\frac1{2\beta}=\frac12\kB T .
$$
:::

读法：$a$越大，$u$散得越窄，两者正好抵消。所以质量大小、弹簧软硬，都不影响分到多少。

位置坐标和动量分量，小格照规定就是均匀的。质量一定，速度分量和动量分量成正比，所以也均匀。能量是坐标的一次式时为什么分到$\kB T$，用的是同一个办法，见第 5 题。

分子转动的角速度，沿跟着分子一起转的几根轴取分量，也合条件，这里不证。原子排成一条直线的分子，像[能量均分定理](lesson:physics.thermal-physics.equipartition)一节那样，取垂直于这条直线的两根轴。别的分子取:term[惯量主轴]{id="physics.analytical-mechanics.principal-axes"}（principal axes of inertia）。换成固定在空间里的轴，一般就不合条件了。

边界情况：小格均匀这一条不能省。速率$v$也有$\frac12mv^2$，可速率越大，同样宽的一段里小格越多。这一项平均下来是$\frac32\kB T$，见[麦克斯韦速率分布](lesson:physics.thermal-physics.maxwell-speed-distribution)。能量只能一份一份地变时，$u$不能连续地取值，定理也不成立，见[爱因斯坦固体与热容](lesson:physics.thermal-physics.einstein-solid)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.5, 15.5], y: [-0.05, 1.05] }
sequences:
  - expr: "(1 - exp(-1/s))*exp(-n/s)"
    n: [0, 15]
    label: |
      第$n$级的概率
sliders:
  - name: s
    min: 0.2
    max: 5
    step: 0.1
    default: 1
    label: |
      $\frac{\kB T}\varepsilon$
:::

一个振子（oscillator）和:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，能级是${0,\varepsilon,2\varepsilon,\dots}$，每一级只有一个:term[微观态]{id="physics.thermal-physics.microstate"}。横轴$n$是第几级，从 0 数起，纵轴（图上写作 y）是振子处在这一级的概率。滑块调:term[温度]{id="physics.thermal-physics.temperature"}，单位是$\frac\varepsilon{\kB}$。

拖到 0.2，振子几乎总在最低一级。拖到 5，概率摊开到十几级上，可是仍然越高越小。往上一级，概率总是乘上同一个小于 1 的数，就是$e^{-\varepsilon/\kB T}$。

最低一级的:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}是 1，它的概率就是$\frac1Z$。滑块在 0.2 时${Z\approx1.0}$，在 5 时${Z\approx5.5}$。高处的份量加起来很小，这里可以照个数读。够得着的微观态，大约从一个变成五六个。

## 例题

### 例 1　太阳表面有多少氢原子在第二级

把太阳表面的一层气体当作$5772\,\mathrm K$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}。氢原子的第二个能级比基态高$10.2\,\mathrm{eV}$，见[原子光谱与玻尔模型](lesson:physics.quantum-mechanics.bohr-model)。

基态、第二级的:term[简并度]{id="physics.thermal-physics.degeneracy"}分别是 2 和 8，这是量子力学数出来的，这里当作已知。两个能级上的原子数之比是多少？取${\kB=8.617\times10^{-5}\,\mathrm{eV/K}}$。

**为什么想到这么做**：只比较两个能级，不用算:term[配分函数]{id="physics.thermal-physics.partition-function"}。问的是能级，不是单个的:term[微观态]{id="physics.thermal-physics.microstate"}，所以要乘上简并度之比。

**推导**：${\kB T\approx0.497\,\mathrm{eV}}$，${\frac{10.2}{0.497}\approx20.5}$，所以

$$
\frac82\,e^{-20.5}\approx4\times1.25\times10^{-9}\approx5.0\times10^{-9} .
$$

每十亿个基态的氢原子，才配上约五个在第二级的。太阳光谱里有几条可见光的暗线，属于巴耳末系（Balmer series）。它们正是第二级的氢原子吸收留下的。能吸收的只有这么一点原子，暗线照样清清楚楚。

这几条线在别的恒星上有多强，怎样由它们推算氢有多少，见第 7 题。

### 例 2　温度高十度，反应快一倍

一个反应要求两个相撞的分子有不少于$E_{\mathrm a}$的能量，合起来才能越过能量的门槛。$E_{\mathrm a}$叫作活化能（activation energy），设它是$0.55\,\mathrm{eV}$。由$25\,^\circ\mathrm C$升到$35\,^\circ\mathrm C$，反应大约快到几倍？取${\kB=8.617\times10^{-5}\,\mathrm{eV/K}}$。

**为什么想到这么做**：反应的快慢，要看够格的碰撞占多少，不看平均能量。把相撞的两个分子当作系统，够格的:term[微观态]{id="physics.thermal-physics.microstate"}能量都不低于$E_{\mathrm a}$。把它们的:term[玻尔兹曼因子]{id="physics.thermal-physics.boltzmann-factor"}加起来，再除以$Z$，大致就是这个比例。

**推导**：够格的每一项，能量都写成$E_{\mathrm a}$加上多出的部分，就可以提出公因子$e^{-E_{\mathrm a}/\kB T}$。剩下的和、分母$Z$，还有碰撞的次数，也都随:term[温度]{id="physics.thermal-physics.temperature"}变。

$Z$变大，比例就变小，和另外两样的作用相反。对两个小分子来说，升温十度，这三样合起来只变一成左右，或者更少，先不管。所以快慢大致和$e^{-E_{\mathrm a}/\kB T}$成正比。

两个温度是$298.15\,\mathrm K$和$308.15\,\mathrm K$，${\frac{E_{\mathrm a}}{\kB}\approx6383\,\mathrm K}$，两个因子之比是

$$
\exp\Bigl[6383\times\Bigl(\frac1{298.15}-\frac1{308.15}\Bigr)\Bigr]\approx e^{0.695}\approx2.0 .
$$

开头的问题有了答案。平均能量几乎没有变，变的是尾巴上那一小撮。$e^{-E_{\mathrm a}/\kB T}$由约$5\times10^{-10}$变成$1\times10^{-9}$，仍然极小，却多了一倍。够格的碰撞占的比例，也就大致多了一倍。

阿伦尼乌斯（Svante Arrhenius）1889 年用这样的指数式子，总结了反应快慢随温度变化的规律。不同的反应$E_{\mathrm a}$不同，倍数也不同，$1\,\mathrm{eV}$时约是 3.5 倍。

实际的反应还要看分子撞的方向，有没有催化剂，中间分几步。食物变坏多半是细菌在繁殖，更复杂。所以厨房里的那条经验只是大致的。

## 常见误区

- 「能量高的分子少，是因为能量不够分。」不对，一屋子空气的能量，让随便哪个分子多拿几个电子伏都绰绰有余。真正少掉的是分法：一个分子多拿走能量，其余空气能到达的:term[微观态]{id="physics.thermal-physics.microstate"}就成倍地减少。
- 「两个能级上的分子数之比，就是$e^{-\Delta E/\kB T}$。」只有:term[简并度]{id="physics.thermal-physics.degeneracy"}相同时才对。这个式子比的是两个微观态。例 1 漏掉简并度，就少算到四分之一。
- 「:term[配分函数]{id="physics.thermal-physics.partition-function"}是一个概率。」不对，它是各个份量之和，用来当分母。能量从最低一级算起时，它不会小于 1。能量的零点一换，它就变，概率却不变。
