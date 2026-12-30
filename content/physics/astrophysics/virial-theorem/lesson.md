---
id: physics.astrophysics.virial-theorem
title: |
  维里定理与恒星的负热容
goal: |
  会写出恒星的平衡方程，由维里定理估出太阳中心多热，并说明恒星丢了能量为什么反而更热。
prerequisites: [physics.newtonian-mechanics.shell-theorem, physics.thermal-physics.adiabatic-processes, physics.oscillations-waves.simple-harmonic-motion]
minutes: 116
summary: |
  靠自己的热撑住的气体星，丢掉一份能量，反而多一份热。
status: reviewed
---

## 这一节要回答的问题

一杯热水放着，越来越凉。一颗还没有燃料可烧的恒星放着，越来越热，直到把自己点着。两样都在往外丢能量，凭什么倒过来？

恒星里面没有人去过，温度计也伸不进去。可是知道了太阳多重、多大，几行算式就说得出，它里面是几百万开。这又是凭什么？

## 讲解

### 手里只有三个数

关于太阳，从地球上量得最准的是三样：张开的角度，地球绕一圈的时间，晒到地球的光。再知道日地距离是$1.496\times10^{11}\,\mathrm m$，就推得出三个数。

- 质量（mass）。地球绕太阳一圈要一年，由[圆轨道的周期](lesson:physics.newtonian-mechanics.gravitation#thm-circular-orbit)，得${M_\odot=1.989\times10^{30}\,\mathrm{kg}}$。
- 半径。日面的直径平均张开约$1919$角秒（arcsecond），$3600$角秒是$1$度。乘上距离，得${R_\odot=6.957\times10^8\,\mathrm m}$。
- 每秒放出的能量，叫作光度（luminosity）。地球大气层顶上，正对太阳的每平方米每秒收到$1361\,\mathrm J$。乘上以日地距离为半径的球面，得${L_\odot=3.828\times10^{26}\,\mathrm W}$。

下标$\odot$表示太阳。三个数说的都是外面。里面怎样，只能靠推理，推理要从一件平常的事开始：太阳没有在塌。

### 一层气体凭什么不掉下去

在太阳里面，离中心$r$的地方，取薄薄一层气体。里面的东西都在拉它，它却没有往里掉。

托住它的是压强（pressure）差。下面的气体往外推得重一点，上面的气体往里压得轻一点，多出来的那一点正好抵住引力（gravitation）。

水池里的一层水也是这样托住的。[静止流体中的压强](lesson:physics.newtonian-mechanics.fluid-statics#thm-depth)给出${\dv pz=-\rho g}$，$z$朝上，$\rho$是密度（density）。搬到星里，「朝上」换成「朝外」，只有$g$要重新算。

由球壳定理（shell theorem），外面的一层层球壳不拉它。起作用的只有半径$r$以内的质量，记作$m(r)$，所以${g=\frac{Gm}{r^2}}$，$G$是引力常量（gravitational constant）。

::anchor{id="def-hydrostatic-equilibrium"}
一团流体处处静止，每一处的压强差都正好抵住那里的引力，就说它处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}（hydrostatic equilibrium）。

::anchor{id="thm-hydrostatic"}
**定理（恒星的平衡方程）**　一团静止的流体，密度$\rho$、压强$p$只和到中心的距离$r$有关。它只受压强和自己各部分之间的引力，引力照万有引力定律（law of universal gravitation）算。$m(r)$是半径$r$以内的质量，那么${\dv pr=-\frac{Gm\rho}{r^2}}$，${\dv mr=4\pi r^2\rho}$。

:::proof
**证明**：在离中心$r$处取一小块，底面积$A$，厚$\dd r$，两个底面都和半径垂直。

它的质量是$\rho A\,\dd r$。由[球壳定理](lesson:physics.newtonian-mechanics.shell-theorem#thm-shell)，引力指向中心，大小是${\frac{Gm}{r^2}\rho A\,\dd r}$。

再看压力（pressure force）。侧面沿着半径，往外稍稍张开，它们受的压力合起来朝外，是${p\cdot2A\frac{\dd r}r}$。外侧的底面比内侧的大，多受的朝里的压力正好也是这么多，两样抵消。剩下的朝外的净推力是$-A\,\dd p$。

静止就要两者相等，${-A\,\dd p=\frac{Gm}{r^2}\rho A\,\dd r}$，除以$A\,\dd r$就是第一式。

再看半径$r$处厚$\dd r$的一层球壳。它的体积是$4\pi r^2\,\dd r$，质量是${\dd m=4\pi r^2\rho\,\dd r}$，就是第二式。
:::

读法：往外走一层，压强就少掉托住这一层要用的那一份。

为什么这样定义：里面的压强看不见，质量和大小看得见。流体静力平衡用一条式子把两边连了起来。

边界情况：定理没有算转动和:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）。太阳约$25$天转一圈，赤道上的离心作用只有引力的十万分之二，可以略去。转得很快的星会变扁，就不能略去。

这个平衡有多准？设想压强差少了百分之一，每层气体就以约$0.01g$的加速度往里掉。太阳表面的$g$约是$274\,\mathrm{m/s^2}$，照这个加速度，六个多小时就掉完一整个半径。太阳亮了几十亿年，所以这条式子在它里面成立得极准。

### 不看里面，也知道中心压得多紧

平衡方程只有两条，$p$、$\rho$、$m$却是三个没有见过的函数。好像还差一条，什么也算不出。

可是有一件事已经定了。把两条式子相除，密度就消掉了：

$$
\dv pm=-\frac{Gm}{4\pi r^4} .
$$

从中心走到表面，压强一共降了多少，只看$r$。而不管哪一层，$r$都不超过$R$。

::anchor{id="thm-central-pressure"}
**定理（中心压强的下限）**　满足恒星平衡方程的一个球，质量是$M$，半径是$R$，表面的压强不是负的。那么中心的压强${p_{\mathrm c}>\frac{GM^2}{8\pi R^4}}$，不管里面的物质怎样分布。

:::proof
**证明**：从中心积到表面，表面的压强记作$p_{\mathrm s}$，

$$
p_{\mathrm c}-p_{\mathrm s}=\int_0^M\frac{Gm}{4\pi r^4}\,\dd m .
$$

表面以内每一层都有${r<R}$，所以$\frac1{r^4}$换成$\frac1{R^4}$就变小：

$$
p_{\mathrm c}-p_{\mathrm s}>\frac G{4\pi R^4}\int_0^Mm\,\dd m=\frac{GM^2}{8\pi R^4} .
$$

再由${p_{\mathrm s}\ge0}$就得到结论。
:::

拿太阳的数代进去，${p_{\mathrm c}>4.4\times10^{13}\,\mathrm{Pa}}$。标准大气压（standard atmosphere）是$1.013\times10^5\,\mathrm{Pa}$，所以中心至少是$4.4$亿个大气压。

读法：只要它没有在塌，里面不论怎样摆，中心都得有这么大的压强。

边界情况：这是下限，不是估计。细算的太阳模型给出$2.5\times10^{16}\,\mathrm{Pa}$，是下限的五百多倍。差在证明里把每一层的$r$都换成了$R$。里面那些层的$r$小得多，$\frac1{r^4}$也就大得多。

### 两颗星互相绕

要问温度，先把气体放一放，做一个能用手算的。两颗一样重的星，质量都是$m$，相距$d$，绕着正中间转圈。

每颗星走的圆，半径是$\frac d2$。引力当向心力（centripetal force），

$$
\frac{Gm^2}{d^2}=\frac{mv^2}{d/2},\qquad v^2=\frac{Gm}{2d} .
$$

两颗星的动能（kinetic energy）加起来是${K=mv^2=\frac{Gm^2}{2d}}$。引力势能（gravitational potential energy）取相距无穷远时是$0$，写成${U_{\mathrm g}=-\frac{Gm^2}d}$。两个数一比，

$$
2K+U_{\mathrm g}=0 .
$$

两颗星靠得近也好，离得远也好，这笔账总是这样。总能量是${E=K+U_{\mathrm g}=-K}$。

所以想叫它们靠近一点，得从它们身上拿走能量。拿走以后，它们反而转得更快。

轨道要是扁的，靠近时飞得快，远离时飞得慢，$2K+U_{\mathrm g}$就时正时负。对一整圈平均，它还是不是零？星要是有三颗、五十万颗呢？

### 任意多个质点

平衡说的是力，账里要的是能量，力乘上距离才是能量。所以要找一个量，它求导以后会冒出力乘位置。

位置对时间求导两次是加速度，乘上质量就是力。那就拿质量乘位置的平方，对它求导两次。各个质点的质量是$m_i$，位置矢量是$\vb r_i$，速度是$\vb v_i$，原点固定。设

$$
I=\sum_im_ir_i^2 .
$$

它说的是这一团摊得多开。一团东西长期既不散也不塌，$I$就长期在一个范围里来回。现在求导两次。第一次得${\dv It=2\sum_im_i\vb r_i\cdot\vb v_i}$，再求一次，

$$
\frac12\dv{^2I}{t^2}=\sum_im_iv_i^2+\sum_i\vb F_i\cdot\vb r_i=2K+\sum_i\vb F_i\cdot\vb r_i .
$$

$\vb F_i$是第$i$个质点受的合力（net force）。右边的后一项，看上去和原点取在哪里有关，其实没有关系。把力成对地看就知道了。

第$i$个和第$j$个相距$r_{ij}$，两个力大小相等，方向相反。它们在后一项里合起来是

$$
-\frac{Gm_im_j}{r_{ij}^3}(\vb r_i-\vb r_j)\cdot(\vb r_i-\vb r_j)=-\frac{Gm_im_j}{r_{ij}} .
$$

这恰好就是这一对的引力势能。所有的对加起来，后一项就是整团的$U_{\mathrm g}$。

::anchor{id="thm-virial-particles"}
**定理（:term[维里定理]{id="physics.astrophysics.virial-theorem"}，virial theorem，质点版）**　惯性系里有一群质点，只受彼此之间的万有引力，速度都比光速小得多，也没有撞在一起。$K$是动能之和，$U_{\mathrm g}$是引力势能之和，全都相距无穷远时取$0$。那么${\frac12\dv{^2I}{t^2}=2K+U_{\mathrm g}}$。要是各个质点的位置和速度一直不超过某个界限，$2K+U_{\mathrm g}$对时间的平均，在时间取得越来越长时趋于$0$。

:::proof
**证明**：第一句上面已经算出来了。

再看平均。对时间$t$从$0$到$\tau$平均，由微积分基本定理（fundamental theorem of calculus），

$$
\frac1\tau\int_0^\tau(2K+U_{\mathrm g})\,\dd t=\frac1{2\tau}\Bigl[\dv It(\tau)-\dv It(0)\Bigr] .
$$

${\dv It=2\sum_im_i\vb r_i\cdot\vb v_i}$。位置和速度都不超过某个界限，它也就不超过某个界限。方括号里的数是有限的，除以越来越大的$\tau$，趋于$0$。
:::

读法：一团靠自己的引力聚着、长期不散也不塌的东西，平均说来，动能的两倍正好等于引力势能的大小。

为什么有用：它能拿来称重。把$K$写成$\frac12M\langle v^2\rangle$。$M$是总质量，$\langle v^2\rangle$是照质量平均的速度平方。速度从这一团的:term[质心]{id="physics.newtonian-mechanics.center-of-mass"}（center of mass）量起，质心就是位置照质量平均得到的那一点。

再把$U_{\mathrm g}$写成$-\frac{GM^2}{R_{\mathrm g}}$，$R_{\mathrm g}$和这一团的大小相当。代进去就是

$$
M=\frac{\langle v^2\rangle R_{\mathrm g}}G .
$$

只要量出里面的东西跑得多快、铺得多大，就知道一共有多重，看不见的那一份也算在里面。[星系的转动与暗物质](lesson:physics.astrophysics.galaxy-rotation)要靠它称星系团（galaxy cluster）。

边界情况有四种：

- 只看一瞬间，等式一般不成立。只有$I$对时间的二阶导数恰好是零，那一刻才成立。团里的星多得数不清、样子又长期不变，每一刻就都差不多成立，不必等着平均。
- 一团正在散开的东西不满足条件，它的$I$一直涨下去。
- 整团在往一边飞时，先扣掉整团的速度。不扣的话，位置没有界限，定理的条件就不满足。
- 旁边还有别的东西在拉、外面有东西压着，都要另外添项。

这条定理的一般样子，是克劳修斯（Rudolf Clausius）1870 年研究热的时候写下来的。他从拉丁文的 vis（力）造出 virial 一词，用来叫和各个力有关的那一项。「维里」是它的音译。

### 换成一团气体

恒星里的粒子多得追不了，也不必追。把压强换进来就行。

平衡方程说的是一处一处的力，想得到的是一整颗星的总账。刚才把每个力乘上它的位置，加起来就成了势能。

这里照样做。半径$r$处的一层，面积是$4\pi r^2$。平衡方程乘上面积，说的就是整整一层球壳每米厚受的力。再乘位置$r$，一共乘$4\pi r^3$，然后从中心加到表面。

::anchor{id="thm-virial-gas"}
**定理（:term[维里定理]{id="physics.astrophysics.virial-theorem"}，气体版）**　满足恒星平衡方程的一个球，半径是$R$，表面的压强是$p_{\mathrm s}$，引力势能是$U_{\mathrm g}$，物质全都分散到无穷远时取$0$。那么${3\int p\,\dd V-4\pi R^3p_{\mathrm s}=-U_{\mathrm g}}$，积分遍及整个球。外面没有东西压着，${p_{\mathrm s}=0}$，就是${3\int p\,\dd V=-U_{\mathrm g}}$。

:::proof
**证明**：由乘积的求导法则，

$$
\dv{}{r}\bigl(4\pi r^3p\bigr)=3p\cdot4\pi r^2+4\pi r^3\dv pr .
$$

从$0$积到$R$。左边是$4\pi R^3p_{\mathrm s}$。右边第一项里，$4\pi r^2\,\dd r$是薄球壳的体积$\dd V$，所以它是$3\int p\,\dd V$。右边第二项用平衡方程换掉$\dv pr$：

$$
\int_0^R4\pi r^3\Bigl(-\frac{Gm\rho}{r^2}\Bigr)\dd r=-\int_0^M\frac{Gm}r\,\dd m .
$$

它就是$U_{\mathrm g}$。设想由里往外，把球一层一层从无穷远搬来。里面已经有$m$时，搬来的一层$\dd m$停在半径$r$处。由球壳定理，里面的$m$拉它，和集中在中心时一样，势能添了$-\frac{Gm\,\dd m}r$。

势能只看现在的样子，和怎样搬来的无关。这一层自己各部分之间的势能，和$(\dd m)^2$成正比，层分得越薄越不要紧。移项就是定理。
:::

读法：左边是里面的气体一共有多想往外胀，右边是引力一共有多想往里收。

证明没有问压强是哪里来的。要接上温度，得说清里面是什么。单原子理想气体（ideal gas）的压强，是单位体积里分子动能的三分之二（[气体动理论](lesson:physics.thermal-physics.kinetic-theory#thm-pressure)），所以$3\int p\,\dd V$正好是$2K$。

::anchor{id="thm-virial-ideal-gas"}
**定理（气体星的能量）**　一个球满足恒星的平衡方程，外面没有东西压着，全由单原子理想气体组成，粒子的速度都比光速小得多。$K$是所有粒子的动能，也就是这团气体的内能（internal energy）。那么${2K+U_{\mathrm g}=0}$，总能量${E=K+U_{\mathrm g}=-K}$。

读法：一颗气体星，总能量是负的，大小正好等于它里面全部的热。

它和质点版说的是一回事。气体也是一大群粒子，只是样子长期不变，不必等着平均。

边界情况：钢瓶里的气体，几十年也没有变，可是${2K+U_{\mathrm g}=0}$对它差得远。它自己的引力小得可以不计，关住它的是瓶壁，也就是${p_{\mathrm s}\ne0}$。所以「外面没有东西压着」不能省。

真的恒星里，原子撞得太狠，电子大多给撞了下来。原子核和电子各飞各的，正好当作单原子理想气体。光也有一点压强，在太阳里不到总数的千分之一，这里略去。质量很大的星略不得，见[辐射压强与最重的星](lesson:physics.astrophysics.eddington-limit#thm-light-share)。

### 太阳里面多热

现在可以把温度计伸进去了。设每个粒子的平均质量是$\bar m$，星里一共有${N=\frac M{\bar m}}$个粒子。平均每个的动能是$\frac32\kB T$，$\kB$是玻尔兹曼常量（Boltzmann constant）。所以${K=\frac32N\kB\bar T}$，$\bar T$是照粒子数平均的温度。

还差$U_{\mathrm g}$。先当作密度处处一样，${m=M\frac{r^3}{R^3}}$，${\dd m=\frac{3Mr^2}{R^3}\,\dd r}$，刚才的积分只有一行：

$$
U_{\mathrm g}=-\int_0^M\frac{Gm}r\,\dd m=-\frac{3GM^2}{R^6}\int_0^Rr^4\,\dd r=-\frac{3GM^2}{5R} .
$$

::anchor{id="thm-mean-temperature"}
**定理（气体星的平均温度）**　满足[气体星的能量](lesson:physics.astrophysics.virial-theorem#thm-virial-ideal-gas)那条定理的星，质量$M$，半径$R$，密度处处一样，每个粒子的平均质量$\bar m$也处处一样。那么照粒子数平均的温度$\bar T$满足${\kB\bar T=\frac{GM\bar m}{5R}}$。

:::proof
**证明**：由${2K=-U_{\mathrm g}}$，${3\cdot\frac M{\bar m}\kB\bar T=\frac{3GM^2}{5R}}$，两边除以$\frac{3M}{\bar m}$。
:::

读法：又重又小的星，里面热。温度只看$\frac MR$，和它靠什么发光没有关系。

$\bar m$是多少？太阳大约$71\%$的质量是氢，$27\%$是氦，剩下的是更重的元素。这是由光谱（spectrum）和太阳的模型得来的，这里当已知。

电子撞下来以后，一个氢原子变成两个粒子。一个氦原子有四个氢原子重，变成三个粒子。

${m_{\mathrm u}=1.661\times10^{-27}\,\mathrm{kg}}$是原子质量单位（atomic mass unit），和一个氢原子差不多重。每一个$m_{\mathrm u}$重的氢给$2$个粒子，氦给$\frac34$个，更重的元素约给半个。照质量合起来，

$$
0.71\times2+0.27\times\tfrac34+0.02\times\tfrac12\approx1.63 .
$$

每$m_{\mathrm u}$分成$1.63$个粒子，倒过来，${\bar m\approx0.61m_{\mathrm u}}$。代入，

$$
\bar T=\frac{6.674\times10^{-11}\times1.989\times10^{30}\times0.61\times1.661\times10^{-27}}{5\times6.957\times10^8\times1.381\times10^{-23}}\,\mathrm K\approx2.8\times10^6\,\mathrm K .
$$

约$280$万开。没有人进去过，用到的只是多重、多大、由什么做成。

这个数可信到哪一步？它只到量级。细算的太阳模型，中心是$1570$万开，是它的五六倍。

差在三处。真的太阳质量往中间堆，东西离得更近，引力势能更深，就要更多的热来撑。中心又比平均热。中心的氢还烧掉了一半左右，变成氦，粒子更重也更少，要更热才给得出同样的压强。

还有一个数，是从太阳里面传出来的。太阳像一口钟一样在振动，由振动的频率，算得出声音在里面平均跑多快，折合一百五十多万开。声音在冷的外层走得慢，待得最久，所以这个数偏低，量级却相同。怎样听这口钟，见[太阳中微子与日震](lesson:physics.astrophysics.solar-neutrinos)。

### 丢了能量，反而更热

回到开头。一颗没有燃料的气体星，一直在往外发光。它的总能量在减少，而总能量是$-K$。

::anchor{id="thm-negative-heat-capacity"}
**定理（越丢越热）**　一颗满足[气体星的能量](lesson:physics.astrophysics.virial-theorem#thm-virial-ideal-gas)那条定理的星，粒子的个数$N$不变。它慢慢地变，时时都处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}。那么它每放出$1\,\mathrm J$，气体的动能就增加$1\,\mathrm J$，引力势能减少$2\,\mathrm J$。${\dv E{\bar T}=-\frac32N\kB<0}$。

:::proof
**证明**：变的时候处处都平衡，所以始终有${E=-K}$、${U_{\mathrm g}=-2K}$。于是${\dd K=-\dd E}$，${\dd U_{\mathrm g}=2\,\dd E}$。放出$1\,\mathrm J$就是${\dd E=-1\,\mathrm J}$，代入得前一句。再把${K=\frac32N\kB\bar T}$代进${E=-K}$，对$\bar T$求导，得后一句。
:::

::anchor{id="def-negative-heat-capacity"}
一个系统丢掉能量，温度反而升高，就说它有:term[负热容]{id="physics.astrophysics.negative-heat-capacity"}（negative heat capacity）。

读法：引力掏出两份。一份变成光走了，一份留在家里，把气体烧得更热。

一步步看，是这样发生的。气体先丢了一点热，压强就差了一点，撑不住上面的重量，整颗星往里缩。缩的时候引力做功，把气体压热。要重新撑住，光补回原来那么热还不够，因为缩小以后引力更强了。

一杯水不是这样。它自己的引力小得可以不计，托住它的是杯子，不是它自己的热。它丢了热，没有引力来补，丢多少就凉多少。

为什么这样定义：热容（heat capacity）平时是正的，加热就升温。这里两件事的方向反了过来，值得单独起个名字。

边界情况：负的是整颗星的热容。从里面舀出一瓶气体，它的定容热容（heat capacity at constant volume）照样是正的。没有引力和收缩来补，它丢了热就变凉。

这样的星，和一个大热库（heat reservoir）放在一起是稳不住的，道理见[涨落](lesson:physics.thermal-physics.fluctuations#thm-heat-capacity-nonnegative)那条定理后面的一段。被稀薄的空气拖着，反而越飞越快的卫星，记的也是这样一笔账（[引力势能与逃逸速度](lesson:physics.newtonian-mechanics.gravitational-potential)第 7 题）。

恒星就是这样把自己点着的。一团气体发着光，慢慢缩，越缩越热。只要够重，它就热到里面的核反应（nuclear reaction）放出的能量够抵上发光，才停下来。光靠收缩能亮多久，开尔文（Lord Kelvin）算过，见[质能关系](lesson:physics.special-relativity.mass-energy)第 4 题。

定理里的「理想气体」不能少。这条规律会不会到头，在第 6 题里追。

### 是两颗星，还是一颗

仙王座 δ（δ Cephei）每$5.366$天亮暗一次，1784 年就有人看见了。这类星叫造父变星（Cepheid variable）。起初许多人说，那是两颗星在互相绕。

用今天的数查一查。它的质量约是太阳的$5$倍，半径约是$44$倍。贴着它的表面转一圈，算出来要$15$天。离得越远转得越慢，所以$5.366$天转一圈的伴星，得跑在它的肚子里面。

算下来，两颗星只相距$22$个太阳半径，伴星要是一样重，也只有$28$个。1914 年，沙普利（Harlow Shapley）否定双星的说法，这就是一条要紧的理由。

那就是一颗星自己在胀缩，它凭什么会这样喘气？要问两件事。压小一点，它弹得回来吗？弹一个来回，又要多久？

### 一道坎：三分之四

先问第一件。上面说的是慢慢缩，这回是突然从四面八方把一颗星压小一点点，来不及散热。

气体是绝热（adiabatic）压缩的，$pV^\gamma$不变，$\gamma$是比热容比（heat capacity ratio，见[绝热过程](lesson:physics.thermal-physics.adiabatic-processes#thm-adiabatic)）。设每一层的半径都变成原来的$\lambda$倍，体积就是$\lambda^3$倍，压强变成$\lambda^{-3\gamma}$倍。

看其中一层，原来的半径是$r_0$，里面的质量是$m$。每千克气体受两个力：

- 引力是$\frac{Gm}{r^2}$，变成$\lambda^{-2}$倍。
- 压强的托力是${-\frac1\rho\dv pr}$。体积变了，$\frac1\rho$变成$\lambda^3$倍。压强变了，厚度$\dd r$也变成$\lambda$倍。三样合起来，托力变成$\lambda^{2-3\gamma}$倍。

原来两者一样大，都是${g_0=\frac{Gm}{r_0^2}}$。现在每千克受的净力，朝外为正，是

$$
g_0\bigl(\lambda^{2-3\gamma}-\lambda^{-2}\bigr) .
$$

压小时${\lambda<1}$。要弹回来，净力就得朝外，要${2-3\gamma<-2}$，也就是${\gamma>\frac43}$。

::anchor{id="thm-four-thirds"}
**定理（三分之四的坎）**　一颗处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}的星，外面没有东西压着，气体的$\gamma$处处一样、不变。把每一层的半径都绝热地缩成原来的$\lambda$倍，${\lambda<1}$。除了正中心，${\gamma>\frac43}$时，每一层受的净力都朝外；${\gamma<\frac43}$时，都朝里；${\gamma=\frac43}$时，净力是零。

读法：压小一点，压强涨得比重量快，就弹回来。涨得比重量慢，就一路塌下去。

为什么是这个数：引力变成$\lambda^{-2}$倍，气体的托力变成$\lambda^{2-3\gamma}$倍，两者打平就在${\gamma=\frac43}$。

单原子气体的${\gamma=\frac53}$，在坎的上面，所以太阳站得稳。

坎的下面也有东西。气体正在电离（ionization）时，压缩给的功大半拿去拆原子，升温很少，$\gamma$就掉到$\frac43$以下。刚开始成形的星要过这一关。

边界情况：这里只试了一种压法，每层缩同样的比例。压法有千万种，别的压法都弹得回来，才叫稳。这里不去证它。

### 一胀一缩要多久

弹回来会冲过头，再被引力拉回去，整颗星就一胀一缩。现在问第二件，来回一次要多久。

密度处处一样的星最好算。这时${m=\frac43\pi r_0^3\rho}$，${\frac{g_0}{r_0}=\frac43\pi G\rho}$，每一层都一样。于是所有的层能踏着同一个拍子，按同样的比例胀缩。

::anchor{id="thm-pulsation-period"}
**定理（胀缩的周期）**　一颗处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}的星，外面没有东西压着，密度$\rho$处处一样，气体的$\gamma$处处一样、不变，${\gamma>\frac43}$。它绝热地、每层按同样的比例做小幅的胀缩，周期是${P=\sqrt{\frac{3\pi}{(3\gamma-4)G\rho}}}$。

:::proof
**证明**：第$r_0$层的位置是$\lambda r_0$，由牛顿第二定律（Newton's second law），每千克

$$
r_0\dv{^2\lambda}{t^2}=g_0\bigl(\lambda^{2-3\gamma}-\lambda^{-2}\bigr) .
$$

设${\lambda=1+x}$，$x$很小。由泰勒公式（Taylor's formula）只留一次项，括号里是${(2-3\gamma)x+2x=-(3\gamma-4)x}$。除以$r_0$，

$$
\dv{^2x}{t^2}=-(3\gamma-4)\cdot\frac43\pi G\rho\,x .
$$

$r_0$消掉了，各层满足同一个方程。这是[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#thm-shm-solution)（simple harmonic motion），角频率的平方是${\omega^2=(3\gamma-4)\frac43\pi G\rho}$，${P=\frac{2\pi}\omega}$就是所求。
:::

读法：周期只看密度。星越稀，一口气喘得越长。大小、质量都不单独出现。

${\gamma=\frac53}$时，${P=\sqrt{\frac{3\pi}{G\rho}}}$。这正好也是贴着星面转一圈要的时间，把${M=\frac43\pi R^3\rho}$代进圆轨道的周期就看得出来。

回到仙王座 δ。它平均每立方米只有$0.083\,\mathrm{kg}$，是屋里空气的十几分之一，稀成这样，难怪一口气要喘几天。可是照均匀的球算，胀缩的周期也是$15$天，和量到的差了将近三倍。

原因还是质量往中间堆。里头的平均密度比整颗星的大得多，照那里的密度喘气，就快得多。整颗星又得踏着同一个拍子，外面的层就被里头带快了。用电脑照一个中心很密的常用模型再算一遍，是$5.0$天。

所以均匀球给的周期，只该信它怎样随密度变：${P\propto\frac1{\sqrt\rho}}$。同一类的星，里面堆得差不多，这个比例就好用。又大又亮的造父变星更稀，喘得就更慢。这正是它能拿来量距离的原因，见[恒星的距离：视差与造父变星](lesson:physics.astrophysics.stellar-distances)。

## 几何图像

![左边是恒星的剖面，半径 r 处画出一薄层，里面涂色的部分质量是 m，整颗星的半径是 R。右边把这一层放大，朝外画成朝上。下面的压强往外推的箭头最长，上面的压强往里压的箭头短一些，里面的质量拉它的引力箭头最短，后两支加起来和第一支一样长](layer.svg)

三支箭头按同一个比例画，往外推的一支，正好等于往里的两支之和。这就是:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}。拉这一层的，只有左图里涂色的那一部分。

![一颗气体星收缩前后的能量。收缩前动能是加 1，势能是减 2，总和是减 1。发光带走 0.5 以后，半径缩到三分之二，动能是加 1.5，势能是减 3，总和是减 1.5。柱子的长短按比例画](ledger.svg)

能量以收缩前的动能为一份。总和低了，动能却高了，这就是:term[负热容]{id="physics.astrophysics.negative-heat-capacity"}。两边各自看，势能的柱子都是动能的两倍长，这是:term[维里定理]{id="physics.astrophysics.virial-theorem"}。

:::anim{component="function-plot"}
range: { x: [0.8, 1.25], y: [-0.25, 0.4] }
functions:
  - expr: "x^(2 - 3*g) - x^(-2)"
    label: |
      每千克受的净力（以$g_0$为单位，朝外为正）
points:
  - { x: 1, y: 0 }
sliders:
  - name: g
    min: 1.2
    max: 1.67
    step: 0.01
    default: 1.6
    label: |
      气体的$\gamma$
:::

横轴是$\lambda$（图上写作 x），圆点是平衡的位置。曲线往右下走时，压小了往外推，胀大了往里拉，星会回到圆点。把$\gamma$往小里拖，过了$1.33$，曲线翻成往右上走，稍稍一碰就再也回不来。

## 例题

### 例 1　比太阳小的星，中心是松还是紧

离太阳最近的恒星是比邻星（Proxima Centauri），一颗又小又暗的红色的星。它的质量约是太阳的$0.122$倍，每秒放出的光只有太阳的千分之一二。半径各次量得不一，从约$\frac17$到$0.162$个太阳半径都有，这里取$0.154$。

和太阳比，它中心的压强下限大还是小？里面热还是冷？

**为什么想到这么做**：它离得那么远，里面更加看不见。可是压强下限和平均温度，都只用质量和半径写得出来。和太阳比，常量全约掉，只剩两个比值。

**推导**：压强下限和$\frac{M^2}{R^4}$成正比，

$$
\frac{0.122^2}{0.154^4}\approx26 .
$$

太阳的下限是$4.4$亿个大气压，所以比邻星中心至少有约$117$亿个大气压。

平均温度和$\frac MR$成正比。两颗星的成分差不多，$\bar m$当作一样，

$$
\frac{0.122}{0.154}\approx0.79 .
$$

照均匀的球估，太阳是$280$万开，比邻星就是约$220$万开。这个数只到量级。细算的模型里，这样重的星中心约$500$万开，是它的两倍多。

星小了，中心反而压得更紧。它的半径也小，东西挤在一起，平均密度是太阳的$33$倍。

照这条式子，质量差了八倍，里面只凉两成。真的中心差得多一些，比邻星约是太阳的三分之一。太阳的质量往中间堆得厉害，比邻星堆得松，同一条式子低估的倍数就不同。

可是比起质量差的八倍，温度还是差得少。靠烧氢发光的星大致都这样，$\frac MR$差得远比质量少。所以越重的大致也越大。

亮度差了六百多倍，温度的式子里却没有它。这也说明，里面多热是由引力定的，不是由它发多少光定的。

## 常见误区

- 「恒星靠核反应顶住引力，火一灭，它马上就塌。」顶住引力的是气体的压强，压强靠的是已经在里面的热。火灭了，热还在。它只是没有了新的能量去抵发光，于是一边发光一边慢慢缩，而且越缩越热。
- 「${2K+U_{\mathrm g}=0}$，动能和势能抵消，所以总能量是零。」抵消的是两倍的动能。总能量是$K+U_{\mathrm g}$，等于$-K$，是负的。所以这一团散不开，要拆散它，得从外面补进$K$这么多的能量。
- 「气体的热容是负的。」:term[负热容]{id="physics.astrophysics.negative-heat-capacity"}说的是整颗星，引力的账也算在里面。单拿一份气体，体积不变时，它丢了热就变凉。
