---
id: physics.thermal-physics.fluctuations
title: |
  涨落
goal: |
  会由配分函数求能量的涨落，并说明为什么大系统的相对涨落很小。
prerequisites: [physics.thermal-physics.partition-function, physics.thermal-physics.phase-transitions]
minutes: 81
summary: |
  和热库接触的系统${\sigma_E^2=\kB T^2C_V}$，大系统的相对涨落通常和$\frac1{\sqrt N}$成正比。
status: reviewed
---

## 这一节要回答的问题

厚玻璃管里封着二氧化碳，上面是气，下面是液，都清澈透明。装的量挑得正好，让整管的平均密度等于:term[临界点]{id="physics.thermal-physics.critical-point"}（critical point）的密度。慢慢加热到$31\,^\circ\mathrm C$附近，它忽然变得一片乳白。再热一点，又清了。

里面没有杂质，也没有气泡。白色从哪里来？一管空气、一杯水里，为什么看不到？

## 讲解

### 平衡了，也还在晃

把一瓶水盖紧，在屋里放上一天。温度计的读数不再变，水到了:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state）。

可是空气分子还在不停地撞瓶子。这一下送来一点能量，那一下又拿走一点。所以水的能量不是一个定死的数，它一直在平均值附近晃。晃得有多大？

::anchor{id="def-fluctuation"}
系统处在平衡态时，它的一个量$X$仍可以在平均值$\langle X\rangle$附近不停地起伏，这叫作$X$的:term[涨落]{id="physics.thermal-physics.fluctuation"}（fluctuation）。涨落的大小用标准差（standard deviation）${\sigma_X=\sqrt{\langle(X-\langle X\rangle)^2\rangle}}$来量。${\langle X\rangle\ne0}$时，$\frac{\sigma_X}{|\langle X\rangle|}$叫作相对涨落（relative fluctuation）。

读法：$\sigma_X$说的是，$X$通常离平均值多远。这里的$\langle\ \rangle$是按概率（probability）求的期望（expectation），$\sigma_X^2$就是概率论里的[方差](lesson:math.probability.variance#def-variance)（variance）。

起伏是随时间说的，标准差却按概率定。看得足够久，对时间求的标准差就和按概率算的相等，这里当作已知。

为什么这样定义：偏离有正有负，直接求平均总是 0，所以先平方。相对涨落再除以平均值，因为同样晃一焦耳，对一个分子大得离谱，对一瓶水微不足道。

边界情况：和外界完全隔开的系统，总能量不变，它的标准差是 0。它里面的每一小块，能量仍在晃。涨落也不是仪器不准，仪器再好，量到的数照样起伏。

别的书常把能量的标准差写成$\Delta E$。本领域的$\Delta$表示改变量，所以这里写$\sigma_E$。

### 能量晃多少，热容说了算

先看一个分子。一氧化氮（nitric oxide）分子里的电子，最低的两组能级（energy level）靠得很近。高的一组比低的高${\varepsilon\approx0.015\,\mathrm{eV}}$，两组的:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）一样多。只看这一份能量，它不是 0，就是$\varepsilon$。

分子和:term[温度]{id="physics.thermal-physics.temperature"}（temperature）为$T$的:term[热库]{id="physics.thermal-physics.heat-reservoir"}（heat reservoir）接触，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution）。能量是$\varepsilon$的概率记作$P$，$\kB$是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant），那么

$$
P=\frac1{1+e^{\varepsilon/\kB T}},\qquad\langle E\rangle=\varepsilon P,\qquad\langle E^2\rangle=\varepsilon^2P .
$$

方差是平方的平均减去平均的平方：

$$
\sigma_E^2=\varepsilon^2P-\varepsilon^2P^2=\varepsilon^2P(1-P) .
$$

再看另一件事：温度升高一点，平均能量多多少？求导，

$$
\dv{\langle E\rangle}T=\varepsilon\dv PT=\frac{\varepsilon^2}{\kB T^2}P(1-P) .
$$

右边又出现了$\varepsilon^2P(1-P)$。所以$\sigma_E^2$正好是$\kB T^2$乘这个导数。这不是碰巧。

$300\,\mathrm K$时，${P\approx0.36}$。平均能量约$0.0054\,\mathrm{eV}$，标准差约$0.0072\,\mathrm{eV}$，比平均值还大。对一个分子，不能说它的能量「差不多就是平均值」。

::anchor{id="thm-energy-fluctuation"}
**定理**　设系统和温度为$T$的热库接触，只交换能量，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，各个微观态的概率合玻尔兹曼分布。又设体积$V$、粒子数$N$不变时，各个微观态的能量$E_i$不随温度变，:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function）$Z$在这个温度附近处处有限。那么能量的方差${\sigma_E^2=\langle E^2\rangle-\langle E\rangle^2=\kB T^2C_V}$，其中${C_V=\pdvc{\langle E\rangle}T{V,N}}$是系统的:term[定容热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}（heat capacity at constant volume）。

:::proof
**证明**：记${\beta=\frac1{\kB T}}$，${w_i=e^{-\beta E_i}}$。体积、粒子数不变，各个$E_i$就不变。所以$w_i$对$\beta$的导数是$-E_iw_i$。

平均能量是两个和相除，${\langle E\rangle=\frac{\sum_iE_iw_i}Z}$，${Z=\sum_iw_i}$。由商的求导法则，

$$
\pdvc{\langle E\rangle}\beta{V,N}=-\frac{\sum_iE_i^2w_i}Z+\Bigl(\frac{\sum_iE_iw_i}Z\Bigr)^2=-\bigl(\langle E^2\rangle-\langle E\rangle^2\bigr)=-\sigma_E^2 .
$$

微观态有无穷多个时，要能逐项求导。$Z$在这个温度附近处处有限就够了，和[求平均能量](lesson:physics.thermal-physics.partition-function#thm-mean-energy)时一样，这里不证。

$\beta$对$T$的导数是$-\frac1{\kB T^2}$。由链式法则（chain rule），

$$
C_V=\pdvc{\langle E\rangle}T{V,N}=\frac{\sigma_E^2}{\kB T^2} .
$$
:::

读法：温度一样时，:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）越大的系统，自己的能量晃得越厉害。热容本来要加热才量得出，:term[涨落]{id="physics.thermal-physics.fluctuation"}却是放着不动也有的。同一个数，两种看法。

[矩母函数](lesson:math.probability.moment-generating-functions)第 7 题（3）从概率论那边，对有限个状态得到过同一个式子。这里只是放宽到无穷多个微观态。

因为${\langle E\rangle=-\pdvc{\ln Z}\beta{V,N}}$，再求一次导，方差就是$\ln Z$对$\beta$的二阶导数。

边界情况：$E_i$自己随温度变时，求导会多出别的项，式子不成立。系统和外界隔开时，能量根本不晃，这条定理也管不到。

::anchor{id="thm-heat-capacity-nonnegative"}
**定理**　满足能量涨落那条定理的条件的系统，${C_V\ge0}$。等号当且仅当各个微观态的能量全都相同。

:::proof
**证明**：方差是平方的平均，不会是负的，所以${C_V=\frac{\sigma_E^2}{\kB T^2}\ge0}$。每个微观态的概率都大于 0，方差是 0 就要求每个$E_i$都等于平均值。
:::

读法：体积、粒子数不变，又和热库平衡时，温度高一点，平均能量不会反而变少。

有的东西却是:term[负热容]{id="physics.astrophysics.negative-heat-capacity"}（negative heat capacity）。像太阳这样靠炽热的气体撑住自己的恒星，总能量少了就收缩，[里面反而更热](lesson:physics.astrophysics.virial-theorem#thm-negative-heat-capacity)。[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy)第 4 题的:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）也这样，越吸收能量越冷。这和${C_V\ge0}$矛盾吗？

不矛盾，它们不能和大热库稳定地接触。设想一颗这样的恒星和热库温度一样。它碰巧多得一点能量，就变冷一点，热库便接着给它能量，它更冷。碰巧少一点，就一路丢下去。

几十万颗星挤成的星团真的会这样，越丢越热，见[星团怎样老去](lesson:physics.astrophysics.cluster-relaxation#def-gravothermal-catastrophe)。

它停不在平衡态，也就不合玻尔兹曼分布，能量涨落那条定理的条件不满足。

### 大系统为什么几乎不晃

由能量:term[涨落]{id="physics.thermal-physics.fluctuation"}的定理，:term[温度]{id="physics.thermal-physics.temperature"}一样时，:term[热容]{id="physics.thermal-physics.heat-capacity"}变为 100 倍，$\sigma_E$变为 10 倍。可是粒子多到 100 倍时，平均能量也多到 100 倍左右。

::anchor{id="thm-relative-fluctuation"}
**定理**　设系统满足能量涨落那条定理的条件，有$N$个粒子，平均能量是$U$。温度和平均每个粒子占的体积取定，$N$改变时，设${U=Nu}$，${C_V=Nc}$，$u$、$c$都和$N$无关，${u\ne0}$。那么能量的相对涨落${\frac{\sigma_E}{|U|}=\frac1{\sqrt N}\cdot\frac{\sqrt{\kB T^2c}}{|u|}}$，和$\frac1{\sqrt N}$成正比。

:::proof
**证明**：${\sigma_E=\sqrt{\kB T^2\cdot Nc}}$，除以$N|u|$就是。
:::

读法：粒子多到 100 倍，相对涨落缩到十分之一。拿单原子:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）来说，${u=\frac32\kB T}$，${c=\frac32\kB}$，相对涨落是$\sqrt{\frac2{3N}}$。$10^{22}$个原子，约是$8\times10^{-12}$。

两个条件都要看一眼。大块均匀的物质，热容差不多和粒子数成正比。表面上那一层处境不同，占的份额大致和$N^{-1/3}$成正比。$10^{22}$个原子的一块，表面只占千万分之几，这里略去，误差大约也这么大。

${U=Nu}$还要求能量的零点取得合适，每个粒子算起的地方都一样。零点要是取得让$U$碰巧等于 0，相对涨落就没有意义。

还有一条路，看得出$\sqrt N$从哪里来。设系统由$N$个分得清、互不影响的相同部分组成。晶体里的原子各守一个格点，当作互不影响时就是这样。

每个部分能量的标准差记作$\sigma_1$。:term[配分函数]{id="physics.thermal-physics.partition-function"}[拆成乘积](lesson:physics.thermal-physics.partition-function#thm-independent-product)，概率也就相乘，各部分的能量相互独立（independent）。独立时[和的方差等于方差之和](lesson:math.probability.covariance#thm-variance-of-sum)，所以${\sigma_E=\sqrt N\,\sigma_1}$。

概率论那边只对离散型的量证了$N$个相加的情形，能量连续时照样成立，这里不证。道理很朴素：有的部分偏高，有的部分偏低，大半抵消掉了。

### 通常在平均值附近，也有例外

[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function)把大系统的平均能量当作:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）。它说，能量通常集中在平均值附近。现在可以说清了。

由[切比雪夫不等式](lesson:math.probability.inequalities#thm-chebyshev-inequality)（Chebyshev's inequality），离平均值$k$个标准差以上的概率，至多是$\frac1{k^2}$。上面那份气体，能量偏离百万分之一就是约$1.2\times10^5$个标准差。这样的机会不到一百亿分之一，实际上还小得多。

所以，跟:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触的大系统，能量说是能变，其实几乎不变。把它的能量当作给定的来算，压强、:term[温度]{id="physics.thermal-physics.temperature"}、平均能量几乎一样。用哪一种算，看哪一种省事。

这话只对相对:term[涨落]{id="physics.thermal-physics.fluctuation"}很小的系统说。单看一个一氧化氮分子，就得先问清它有没有接着热库。粒子很多的系统，也有例外。

- 拉链：[由配分函数求热力学量](lesson:physics.thermal-physics.partition-function)第 5 题的拉链有$N$节。在温度$T_{\mathrm c}$，打开 0 节、1 节一直到$N$节，机会全都相等。$N$再大，能量的相对涨落也在 0.58 上下，不会变小。这时:term[热容]{id="physics.thermal-physics.heat-capacity"}大致和$N^2$成正比，不合相对涨落那条定理要的${C_V=Nc}$。
- 两:term[相]{id="physics.thermal-physics.phase"}（phase）共存：冰水混合物放在$0\,^\circ\mathrm C$、1 标准大气压下，冰多一点、水多一点都是平衡的。压强和温度[定不下两相各占多少](lesson:physics.thermal-physics.phase-transitions#def-phase-diagram)，能量也就能差出许多。这里不变的是压强，体积能变，能量涨落的定理管不到。

两个例子的道理一样：能量能差出许多，自由能却几乎不变，哪一种样子都不占便宜。拉链多开一节要能量，冰化成水要吸:term[潜热]{id="physics.thermal-physics.latent-heat"}（latent heat），都由热库供给。可是能量多了，:term[熵]{id="physics.thermal-physics.entropy"}（entropy）也跟着多。

拉链的体积不变，看的是:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）${F=U-TS}$。只有在$T_{\mathrm c}$，多开一节，$U$和$TS$多出的才正好一样。冰水的压强不变，看的是:term[吉布斯自由能]{id="physics.thermal-physics.gibbs-free-energy"}（Gibbs free energy）${G=U-TS+pV}$。两相的:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）相等，分子由冰挪到水里，$G$不变。

### 数一小格里的分子

不只能量会晃。在屋里的空气中，想象划出一个小格子，不装壁，让分子自由进出。格子里的分子数，时多时少。

::anchor{id="thm-density-fluctuation"}
**定理**　体积为$V$的容器里有$N_0$个分子，每个分子处在哪里互不影响，落在容器各处的机会均匀。其中一小格的体积是$v$，${0<v<V}$，格里的分子数记作$N$。那么$N$服从二项分布（binomial distribution），${\langle N\rangle=N_0\frac vV}$，${\sigma_N^2=\langle N\rangle\bigl(1-\frac vV\bigr)}$。$v$比$V$小得多时，相对:term[涨落]{id="physics.thermal-physics.fluctuation"}${\frac{\sigma_N}{\langle N\rangle}\approx\frac1{\sqrt{\langle N\rangle}}}$。

:::proof
**证明**：每个分子落在格里的概率是${P=\frac vV}$，$N_0$个分子互不影响，这正是$N_0$次独立试验。由[二项分布的方差](lesson:math.probability.variance#thm-binomial-variance)，方差是$N_0P(1-P)$，也就是${\langle N\rangle\bigl(1-\frac vV\bigr)}$。

$v$比$V$小得多时，括号当作 1，标准差约是$\sqrt{\langle N\rangle}$。略去它，标准差的相对误差约是$\frac v{2V}$。
:::

读法：小格比容器小得多时，格里平均有几个分子，起伏大约就是它的平方根。[斯特林公式与大数统计](lesson:physics.thermal-physics.stirling-approximation)第 6 题的光子数也这样，那里用的是泊松分布（Poisson distribution）。机会很多、每次都很小时，二项分布就[接近泊松分布](lesson:math.probability.poisson-distribution#thm-poisson-limit)。

边界情况：小格就是整个容器时，分子一个也跑不掉，方差是 0。

分子挤在一起时，「互不影响」不成立。常温常压的空气很稀，差得很少。水却不行：分子一个挨一个，这里很难再塞进一个，那里也很难空出一块。水的密度起伏，比这个式子算出的小得多。

空气的起伏看得见吗？其实天天看得见。[电偶极辐射](lesson:physics.electromagnetism.dipole-radiation)说过，空气分子把阳光向四面八方散开，这叫散射（scattering），天空才是蓝的。那里是一个分子一个分子算的，还可以换一个说法。

假如空气处处一样密，各个小格向旁边散射的光会互相抵消，侧面就看不到光。正因为有的格子密一点、有的稀一点，才抵消不干净。分子的位置互不影响时，两种算法结果一样。这里只说侧面的光为什么抵消不掉，有多强不推。

### 什么时候看得见

相对:term[涨落]{id="physics.thermal-physics.fluctuation"}要大，有两条路。一条是系统小，例如格子里平均只有几个分子。另一条是系统很容易被推动，改变许多，自由能也几乎不多出来。

:term[临界点]{id="physics.thermal-physics.critical-point"}附近就是第二条。实验发现，那里的流体极容易压缩，压强只要加一点点，密度就变许多。这里当作已知。

所以一处密一点、旁边稀一点，整管流体的:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}几乎不多出来。:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）自己就能把密度推来推去。第 6 题会证明：越容易压缩，密度晃得越厉害。

这时不能用上面数分子的定理。分子互相吸引，一处密了，旁边的分子也更容易聚过来，不再互不影响。第 6 题走的是另一条路，看密度变一点，自由能多出多少。[巨正则分布](lesson:physics.thermal-physics.grand-canonical)第 5 题让粒子数自己变，得到同样的结论。

开头的问题有了答案。离临界点还远时，密一点、稀一点的地方都很小，差别也很小，光几乎直着穿过去。靠近临界点，差别越来越大。

实验还看到，密的、疏的地方自己也越长越大，这一点也当作已知。大到能和可见光的波长相比，各种颜色的光就都被强烈地散射，看上去一片乳白。

这叫临界乳光（critical opalescence），[范德瓦耳斯气体与临界点](lesson:physics.thermal-physics.van-der-waals)第 8 题提到过它。再热一点，流体又变得不那么容易压缩，起伏小下去，管子就清了。

一管空气、一杯水，起伏也一直都在，只是太小。空气要厚到几千米，散射的光才成了蓝天。

## 几何图像

![左右两幅折线图，纵轴是小格里的分子数除以平均值，都从 0.4 到 1.6。左边平均 25 个，折线在 1 上下大幅跳动，最低约 0.52，最高约 1.44，两条水平虚线在 0.8 和 1.2。右边平均 2500 个，折线几乎贴着 1，两条水平虚线在 0.98 和 1.02](cell-counts.svg)

这是计算机模拟的，不是实验数据。每个分子落在小格里的机会都是千分之一，互不影响。左边一共放 25000 个分子，右边放 2500000 个，各数 48 次，每次重新随便放。纵轴是个数除以平均值，两幅用同一把尺子。

模拟做了四组，两组左边的平均偏低约 7%。这里挑了一组，两边的平均都接近 1。

虚线画在平均值上下各一个标准差的地方，左边是 20%，右边是 2%。折线多半落在两条虚线之间，也常常跑出去。左边最多只差 12 个，右边常常差出几十个，看上去却平得多。

## 例题

### 例 1　一克水和一粒纳米金

1 克水放在屋里，和$300\,\mathrm K$的空气接触，:term[热容]{id="physics.thermal-physics.heat-capacity"}取$4.18\,\mathrm{J/K}$。它的能量的标准差是多少？让它升温多少，要的能量才有这么多？

换成直径$3\,\mathrm{nm}$的金颗粒，看成球。金的密度取$1.93\times10^4\,\mathrm{kg/m^3}$，一个原子的质量取$3.27\times10^{-25}\,\mathrm{kg}$，每个原子给热容添$3\kB$。能量从最低处算起，它的相对:term[涨落]{id="physics.thermal-physics.fluctuation"}是多少？取${\kB=1.381\times10^{-23}\,\mathrm{J/K}}$。

**为什么想到这么做**：两样东西都和:term[热库]{id="physics.thermal-physics.heat-reservoir"}接触，知道热容，就知道能量的标准差。标准差除以热容，得到的是一个温度差，好和平常的经验去比。

水和金的热容，这里不分定容还是定压。它们受热时体积几乎不变，两种热容只差百分之几。金原子的$3\kB$来自[杜隆-珀蒂定律](lesson:physics.thermal-physics.equipartition#thm-dulong-petit)（Dulong–Petit law）。

这样小的颗粒，约四成原子在表面，被拉得松一些。能量均分只数平方项，不问拉得多紧。只要仍在原位附近小幅振动，经典力学又适用，每个也约添$3\kB$。$300\,\mathrm K$的金大致合这两条。

**推导**：先算水，

$$
\sigma_E=\sqrt{\kB T^2C}=\sqrt{1.381\times10^{-23}\times300^2\times4.18}\,\mathrm J\approx2.28\times10^{-9}\,\mathrm J .
$$

除以$4.18\,\mathrm{J/K}$，约是$5.5\times10^{-10}\,\mathrm K$。

再算金颗粒。体积约$1.41\times10^{-26}\,\mathrm{m^3}$，质量约$2.73\times10^{-22}\,\mathrm{kg}$，合约 830 个原子。热容是$2500\kB$上下，所以${\sigma_E=\kB T\sqrt{\frac C{\kB}}\approx50\kB T}$。平均能量约是$2500\kB T$，相对涨落约是${\frac{50}{2500}=2\%}$。

照样除以热容，${\frac{\sigma_E}C\approx\frac{300\,\mathrm K}{50}=6\,\mathrm K}$。

水的能量晃的那一点，只够让它升温二十亿分之一度，哪支温度计也看不出。金颗粒的能量，却常常多出或少掉够它升降$6\,\mathrm K$的一份。水的$\sigma_E$其实大得多，约是金颗粒的$10^{10}$倍。只是它的热容更大，摊下来就看不见了。

### 例 2　光波那么大的一格空气

空气是$15\,^\circ\mathrm C$、1 标准大气压（$101325\,\mathrm{Pa}$）。取一个每边$0.50\,\mu\mathrm m$的小格，和可见光的波长差不多大。

里面平均有多少个分子？个数的相对:term[涨落]{id="physics.thermal-physics.fluctuation"}是多少？每边$1.0\,\mathrm{mm}$的一格呢？取${\kB=1.381\times10^{-23}\,\mathrm{J/K}}$。

**为什么想到这么做**：空气很稀，当作:term[理想气体]{id="physics.thermal-physics.ideal-gas"}，分子的位置互不影响。格子又比整间屋子小得多，数分子的定理就用得上，只要先求出平均个数。

**推导**：由:term[理想气体状态方程]{id="physics.thermal-physics.ideal-gas-law"}（ideal gas law），:term[数密度]{id="physics.thermal-physics.number-density"}（number density）是

$$
\frac p{\kB T}=\frac{101325}{1.381\times10^{-23}\times288.15}\,\mathrm{m^{-3}}\approx2.55\times10^{25}\,\mathrm{m^{-3}} .
$$

小格的体积是$1.25\times10^{-19}\,\mathrm{m^3}$，平均有约$3.2\times10^6$个分子，相对涨落是${\frac1{\sqrt{3.2\times10^6}}\approx5.6\times10^{-4}}$。

每边$1.0\,\mathrm{mm}$的一格，体积是$1.0\times10^{-9}\,\mathrm{m^3}$。平均有约$2.5\times10^{16}$个，相对涨落约$6.3\times10^{-9}$。

光波那么大的一格，密度通常偏离平均约万分之六。很小，却不是零。到了一粒沙子那么大，起伏还不到一亿分之一，空气就像处处均匀的东西。平时把空气当作连续的流体来算，道理就在这里。

## 常见误区

- 「到了:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，就一切都不动了。」不对，不变的是平均值。
- 「系统越大，:term[涨落]{id="physics.thermal-physics.fluctuation"}越小。」要说清是哪一种。均匀的物质块越大，相对涨落越小。能量的标准差自己却和$\sqrt N$成正比，块越大，晃的焦耳数越多。
- 「水的:term[热容]{id="physics.thermal-physics.heat-capacity"}大，:term[温度]{id="physics.thermal-physics.temperature"}稳，所以能量也稳。」正好反过来。能量偏了，要靠温度差拉回来。热容大，偏掉同样多的能量，温度差反而小，也就拉得轻。
