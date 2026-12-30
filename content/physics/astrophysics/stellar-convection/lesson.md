---
id: physics.astrophysics.stellar-convection
title: |
  恒星里的对流
goal: |
  会判断恒星里的气体什么时候自己翻滚起来，估出翻得多快，并说明对流怎样决定一颗星能烧掉多少燃料。
prerequisites: [physics.astrophysics.mass-luminosity, physics.newtonian-mechanics.buoyancy]
minutes: 95
summary: |
  往上冷得比绝热上升的气团还快，气体就自己翻滚。
status: reviewed
---

## 这一节要回答的问题

1795 年，赫歇尔（William Herschel）说，太阳是一颗大行星。外面裹着一层发光的云，底下是并不热的地面，上面住着人。

外面热、里面凉，这样的一团气倒是稳当，谁也不会翻身。真的太阳反过来，里面热、外面凉。望远镜里，日面上满是一颗颗一千来千米宽的:term[米粒]{id="physics.astrophysics.granule"}（granule），几分钟就换一批，像一锅滚开的水。

可是翻滚的只有外面三成，再往里就静了。都是下面热、上面冷，凭什么有的地方翻，有的地方不翻？

## 讲解

### 两个「往上变冷」

太阳离中心八成半的地方，大约$97$万开。在那里圈出一团气，往上托 100 千米，再松手。它接着往上走，还是掉回来？

上面压强小，它会胀开。胀开要推四周的气，花的是自己的热，所以它变冷。它那么大，热一时漏不出去，可以当作绝热过程（adiabatic process）。

照马上要推的式子，它每升 1 千米冷 11 度，100 千米冷$1100$度。现在看四周。

- 四周要是每千米只冷 10 度，上面就比下面凉$1000$度。托上来的一团比四周还冷 100 度。一样的压强下，冷的密，它就往下掉。
- 四周要是每千米冷 12 度，上面就凉$1200$度。托上来的反而比四周热 100 度，也就轻，它接着往上走。

所以单说「下面热、上面冷」不够，要看冷得有多快。这里有两个「往上变冷」，最容易混。给它们各起一个短名字。

::anchor{id="def-two-lapses"}
往上每走 1 米，四周的气体平均冷几度，叫作「周围的」（environmental lapse rate），记作$\Gamma_{\text{周}}$。一团气往上走，不和外面换热，压强时时和四周相等，每走 1 米自己冷几度，叫作「它自己的」（adiabatic lapse rate），记作$\Gamma_{\text{自}}$。

读法：「周围的」是站着不动，一层一层量出来的。「它自己的」是跟着一团气走，沿路量出来的。

为什么分开：「周围的」要看热怎样送出去，可大可小。「它自己的」只看引力有多强、气体是什么。边界情况：越往上越热的地方，「周围的」是负的。开头那颗外面热、里面凉的太阳，云底下就是这样。

::anchor{id="thm-own-lapse"}
**定理（它自己的）**　四周的理想气体（ideal gas）处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}（hydrostatic equilibrium），光压不计。一团成分相同的气准静态地往上走一小段，温度和四周相差很小。那么${\Gamma_{\text{自}}=\frac g{c_p}}$，$g$是当地的引力加速度，$c_p$是每千克气体的定压热容（heat capacity at constant pressure）。

:::proof
**证明**：和[绝热过程](lesson:physics.thermal-physics.adiabatic-processes)第 4 题是同一笔账。$p^{1-\gamma}T^\gamma$不变，$\gamma$是比热容比（heat capacity ratio）。取$z$朝上，

$$
\dv Tz=\frac{\gamma-1}\gamma\cdot\frac Tp\dv pz .
$$

静力平衡给出${\dv pz=-\rho g}$。理想气体的${\rho=\frac{\bar mp}{\kB T}}$，$\bar m$是粒子的平均质量，$\kB$是玻尔兹曼常量（Boltzmann constant）。代进去，$T$和$p$都约掉，

$$
\dv Tz=-\frac{\gamma-1}\gamma\cdot\frac{\bar mg}{\kB} .
$$

每千克气体的${c_p=\frac\gamma{\gamma-1}\cdot\frac{\kB}{\bar m}}$，所以右边就是$-\frac g{c_p}$。
:::

读法：一千克气升高 1 米，重量那一头要$g$焦。这笔钱全从它自己的热里出，每冷 1 度出$c_p$焦。

太阳里面，氢和氦的电子都撞掉了，剩下单个的粒子，${\gamma=\frac53}$。平均每个粒子重$0.60$个原子质量单位（atomic mass unit），${c_p=\frac52\cdot\frac{\kB}{\bar m}\approx3.46\times10^4}$焦每千克每开。

离中心八成半处，$g$约$380\,\mathrm{m/s^2}$，除一下，每米$0.011$度。前面的 11 度就是这样来的。

边界情况：氢正在电离的地方，热大半花在撞下电子上，要冷 1 度得放出多得多的热。那里$c_p$大，「它自己的」就小，更容易翻滚。太阳最外面的一层正是这样。

### 谁比谁快

::anchor{id="thm-schwarzschild-criterion"}
**定理（:term[史瓦西判据]{id="physics.astrophysics.schwarzschild-criterion"}，Schwarzschild criterion）**　理想气体成分处处一样，静止，处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}，光压、黏性、导热都不计。${\Gamma_{\text{周}}>\Gamma_{\text{自}}}$的地方站不稳，一小团气稍稍离开原处，就越走越远，气体自己翻滚起来，叫作对流（convection）。${\Gamma_{\text{周}}<\Gamma_{\text{自}}}$的地方站得稳，离开的气团会给推回来。

:::proof
**证明**：气团往上挪了$\xi$，自己冷了$\Gamma_{\text{自}}\xi$，四周冷了$\Gamma_{\text{周}}\xi$。所以它比四周热${(\Gamma_{\text{周}}-\Gamma_{\text{自}})\xi}$。

压强和四周相等，成分也一样，密度就和温度成反比。气团的密度记作$\rho'$，四周的是$\rho$，四周的温度是$T$，

$$
\frac\rho{\rho'}=1+\frac{(\Gamma_{\text{周}}-\Gamma_{\text{自}})\xi}T .
$$

由[阿基米德原理](lesson:physics.newtonian-mechanics.buoyancy#thm-archimedes)，每千克气团受的浮力（buoyant force）是$g\frac\rho{\rho'}$，重量是$g$。推开前面的气也要一点力，这里不计。相减，

$$
\ddot\xi=\frac gT\,(\Gamma_{\text{周}}-\Gamma_{\text{自}})\,\xi .
$$

括号是正的，$\xi$和加速度同向，越走越快。括号是负的，加速度总指回原处。往下挪，$\xi$是负的，结论一样。
:::

读法：比四周冷得慢，就一路比四周热，一路往上浮。史瓦西（Karl Schwarzschild）1906 年写下它，为的就是问太阳的外层翻不翻。

略去的那点力，会让加速度小几成，不改正负，所以翻不翻不受影响。

拿两头试一试。外面热、里面凉，「周围的」是负数，稳得很。里外一样热，「周围的」是零，照样稳。连外面凉一些都不要紧，只要凉得不够快。

边界情况有两种。底下堆着更重的气体，例如烧出来的氦，托上去就比四周重，那就更稳，这条判据不够用。一薄层液体从底下加热，黏性和导热都要紧。温差还得再大一截才翻，见[对流：从不动到翻滚](lesson:physics.continuum-mechanics.rayleigh-benard)。

站得稳的地方也不是一动不动。证明末尾的式子，括号是负的，加速度和挪开的远近成正比，总指回原处，就是弹簧。

::anchor{id="thm-buoyancy-frequency"}
**定理（浮力频率，Brunt–Väisälä frequency）**　条件和[史瓦西判据](lesson:physics.astrophysics.stellar-convection#thm-schwarzschild-criterion)一样，${\Gamma_{\text{周}}<\Gamma_{\text{自}}}$。那么挪开得很少的气团沿竖直方向做[简谐运动](lesson:physics.oscillations-waves.simple-harmonic-motion#def-shm)（simple harmonic motion），角频率$N$满足${N^2=\frac gT(\Gamma_{\text{自}}-\Gamma_{\text{周}})}$。

读法：托上去的气团又冷又重，落回来，冲过头，又给顶上来。太阳半径一半的地方，照模型，一个来回约五十分钟。

真的气团还会漏热，还要推开别的气，起伏慢慢就停了。边界情况：两边正好相等，托到哪里就停在哪里。

### 光送不动的时候

「它自己的」好算。「周围的」由什么定？由热怎样送出去定。

静止的气体，只能靠光把热渗出去，这是:term[辐射扩散]{id="physics.astrophysics.radiative-diffusion"}（radiative diffusion）。要送的热越多，气体越挡光，里外就得差得越陡。陡过了「它自己的」，气体就不肯再静着。

::anchor{id="thm-convection-onset"}
**定理（光送不动的条件）**　球对称的星里，气体满足[史瓦西判据](lesson:physics.astrophysics.stellar-convection#thm-schwarzschild-criterion)和[辐射扩散](lesson:physics.astrophysics.radiative-transfer#thm-radiative-diffusion)的条件。半径$r$以内的质量是$m$，每秒有$L_r$的热穿过这一层往外走。气体静着、热全靠光送时，${\frac{\kappa L_r}m<\frac{16\pi acGT^3}{3\rho c_p}}$的地方站得稳，大于的地方站不稳。$\kappa$是:term[不透明度]{id="physics.astrophysics.opacity"}（opacity），$a$是黑体辐射的光能常量，$c$是光速。

:::proof
**证明**：由[亮度由漏光定](lesson:physics.astrophysics.radiative-transfer#thm-leak-luminosity)，全靠光送时，

$$
\Gamma_{\text{周}}=\frac{3\kappa\rho L_r}{16\pi acr^2T^3} .
$$

「它自己的」是${\frac g{c_p}=\frac{Gm}{r^2c_p}}$。两边相比，$r^2$约掉。
:::

读法：左边是难处，气体有多挡光，里面每千克要送出多少热。右边是光的本事，越热越稀的地方，光越送得动。

于是有两条路走到翻滚。一条是$\kappa$大，一条是$\frac{L_r}m$大。三种星，各有各的缘故：

| 星 | 哪里翻滚 | 光为什么送不动 |
| --- | --- | --- |
| 太阳 | 外面三成 | 凉下来的气体挡光，$\kappa$大 |
| 重的星 | 中间 | 火挤在中心一点，$\frac{L_r}m$大 |
| 小的星 | 从里到外 | 又凉又密，$\kappa$大，右边的$\frac{T^3}\rho$又小 |

下面逐个算。

**太阳走的是第一条。** 离中心$0.713$个半径的地方，约$220$万开，每立方米$187$千克，这两个数先当作已知。外面的气体很少，$m$几乎是整个太阳，${\frac{L_r}m\approx1.97\times10^{-4}}$瓦每千克。代进去，$\kappa$要过

$$
\frac{16\pi acGT^3}{3\rho c_p}\cdot\frac m{L_r}\approx2\,\mathrm{m^2/kg} .
$$

自由电子只有$0.034$，差六十倍。可是那里已经凉到一些重元素还留着几个电子，它们最会挡光。真的$\kappa$恰好就在 2 上下。

再往里更热，电子掉得更光，$\kappa$变小，光送得动，气体静着。再往外更凉，$\kappa$更大，气体就翻。

::anchor{id="def-convection-zone"}
恒星里，热主要靠气体翻滚着往外送的一层，叫作:term[对流区]{id="physics.astrophysics.convection-zone"}（convection zone）。热靠光往外渗、气体不翻滚的一层，叫作辐射区（radiative zone）。

读法：太阳的对流区厚二十万千米，占半径的三成，装的气体却只有全部的四十分之一。

边界情况：界线不是一堵墙。往下冲的气团到了界线还有速率，会冲过去一点才停。最外面看得见的那几百千米，气体又稀又透，热改由光送走，也不算对流区。

这条界线真的量到了。太阳整个在响，声音在里面走得多快，看各处多热。对流区里外，温度变化的快慢换了规矩，声速（speed of sound）的变化就拐一个弯。1991 年，由许多个音推出，拐弯在${0.713\pm0.003}$个太阳半径，见[太阳中微子与日震](lesson:physics.astrophysics.solar-neutrinos)。

**重的星走第二条。** 太阳中心的反应，快慢约和温度的 4 次方成正比。重的星换了一种烧法，次方约是 20，两个数都当作已知，见[质光关系与恒星的寿命](lesson:physics.astrophysics.mass-luminosity#thm-furnace-size)。温度往外降一点，火就灭了大半。

火挤得多紧，要一层一层用数值加出来，这里只当已知。同一种内部摆法，4 次方时，一半的光来自中间一成的质量。20 次方时，一半的光来自中间不到$3\%$。

所以重的星，中间每千克要送的热多出好几倍，光送不动，中间就翻滚起来。外面又热又透，反而静着。

太阳其实只差一点。当已知：它的中心$1550$万开，每立方米 15 万千克，每千克每秒放热约$0.0018$焦。那里氦多，$c_p$约$2.4\times10^4$焦每千克每开。

代进去，$\kappa$要过$0.15\,\mathrm{m^2/kg}$，真的约$0.12$。再重一两成的星，中心就翻了。

**小的星两边都吃亏。** 里面又凉又密，右边的$\frac{T^3}\rho$就小。凉了，重元素又留得住电子，左边的$\kappa$很大。每千克要送的热虽然少，光还是送不动。

计算说，不到约$0.35$个太阳重的:term[主序]{id="physics.astrophysics.main-sequence"}（main sequence）星，从里到外都在翻滚。[质光关系与恒星的寿命](lesson:physics.astrophysics.mass-luminosity)里，比邻星不照那条线走，原因就在这里。

2018 年，盖亚卫星的数据里，主序上正好在这附近露出一道星特别少的细缝，多半就是「全翻」和「不全翻」交界的痕迹。

### 只要热千万分之几

翻起来以后，有多猛？先列一笔账。热的往上，冷的往下，两边质量一样多。同样一千克，上去时带的热多，下来时带的热少，差的一份就是净送上去的。

取一个最简单的模型。一半地方往上，一半地方往下，速率都是$v$。往上的比四周热$\Delta T$，往下的比四周冷$\Delta T$。

气团由浮力推着走一段$H$，走完时才有这样的$v$和$\Delta T$，然后散开。$H$是压强变到$e$倍要走的深度。

为什么到这里就散？往上走这么远，气团的体积胀到原来的将近两倍。上面没有这么多地方，将近一半只好散开、掉头。

::anchor{id="thm-convective-speed"}
**定理（翻得多快，只估量级）**　单原子理想气体，热全靠翻滚送，每平方米每秒送$F$，升降各占一半地方，气团每走一段压强变到$e$倍的路才散开。那么升降的速率约是${v=\bigl(\frac{2F}{5\rho}\bigr)^{1/3}}$，气团和四周的温差$\Delta T$约由${\frac{\Delta T}T=\frac{\bar mv^2}{\kB T}}$给出。

:::proof
**证明**：每平方米里，往上的占一半，每秒过去$\frac12\rho v$千克，往下的也是这么多。两边相差$2\Delta T$，所以${F=\frac12\rho v\cdot c_p\cdot2\Delta T=\rho c_pv\,\Delta T}$。

气团和四周一样热起步，走完$H$时差$\Delta T$，一路平均差一半。每千克受的净力平均是$\frac{g\,\Delta T}{2T}$，乘上路程就是动能，

$$
\tfrac12v^2=\frac{g\,\Delta T}{2T}H .
$$

外层里算过${H=\frac{\kB T}{\bar mg}}$，见[辐射转移](lesson:physics.astrophysics.radiative-transfer)。代进去，$g$约掉，${v^2=\frac{\kB\,\Delta T}{\bar m}}$，这是第二式。

再用${c_p=\frac52\cdot\frac{\kB}{\bar m}}$，${c_p\,\Delta T=\frac52v^2}$。于是${F=\frac52\rho v^3}$。
:::

读法：$\frac{\kB T}{\bar m}$差不多是[声速](lesson:physics.oscillations-waves.gas-sound-speed)的平方。翻滚的速率要是声速的千分之一，温差就只有百万分之一上下。

它粗在哪里：走一段$H$是假设，气团一路漏热、互相搅，都没有算。所以数只准到几倍以内。开三次方有个好处，$F$估错八倍，$v$只错两倍。

代进太阳，见例 1：深处的气体只要热千万分之几，就把整个太阳的光扛了上来。

这一条有个很大的用处。温差这样小，「周围的」只要比「它自己的」陡百万分之一二就够了。所以在:term[对流区]{id="physics.astrophysics.convection-zone"}深处，不必细问热怎样送，两个数当作相等就行。

::anchor{id="thm-adiabatic-line"}
**定理（对流区里有多热）**　恒星外面有一层对流区，里面「周围的」等于「它自己的」，气体是单原子理想气体，$\bar m$处处一样。这一层的质量和表面的温度都略去。那么离中心$r$处${T=\frac25\cdot\frac{G\bar mM}{\kB}\bigl(\frac1r-\frac1R\bigr)}$，而且密度和$T^{3/2}$成正比。

:::proof
**证明**：${\dv Tr=-\frac g{c_p}=-\frac25\cdot\frac{\bar m}{\kB}\cdot\frac{GM}{r^2}}$，从表面往里积分。绝热时$p^{1-\gamma}T^\gamma$不变，这里${\gamma=\frac53}$。所以${p\propto T^{5/2}}$，密度正比于$\frac pT$。
:::

太阳的${\frac{G\bar mM}{\kB R}\approx1.38\times10^7}$开。${r=0.713R}$处，

$$
T=\tfrac25\times1.38\times10^7\times\Bigl(\frac1{0.713}-1\Bigr)\,\mathrm K\approx2.2\times10^6\,\mathrm K .
$$

细算的太阳模型说，对流区的底是$219$万开。没有问太阳多亮，也没有问$\kappa$。只要知道界线在哪里、太阳多重多大、由什么做成，就算准了。

边界情况：贴着表面不行。那里气体稀，$F$还是那么大，照式子要差两三千度才送得动，就不是「差不多相等」了。氢又在电离。好在这一层很薄，略去它，深处的数几乎不变。

### 翻滚的顶，看得见

::anchor{id="def-granule"}
日面上布满亮的小块，四周围着暗的细边，每一块叫作:term[米粒]{id="physics.astrophysics.granule"}（granule）。它是下面顶上来的一股热气，在表面散了热，再从边上沉下去。

读法：米粒一千千米上下宽，只活五到十分钟，亮暗平均差约一成半。边界情况：把日面抹平了看，它们就没有了。得有分得开一角秒上下的望远镜，空气又要稳。

凭什么说它在翻，不只是亮暗的花纹？看谱线。

米粒中间的线往蓝挪，气体朝我们来。暗边上的线往红挪，气体离我们去。由[多普勒效应](lesson:physics.oscillations-waves.doppler-effect#thm-doppler)（Doppler effect）读出来，是每秒一两千米。

照估算的式子，表面每平方米$6.3\times10^7$瓦，每立方米约$3\times10^{-4}$千克，得每秒四千米。大了两三倍，已经不错：那里有一大份热由光送、由电离带走。

深处就没有这样踏实。2012 年有人由太阳的声音推算，深处大片的流动比各种估计慢得多。2025 年有人重做，说强了许多。第二年他们自己改了口：功率的算法弄错了，改过以后只强一些。

另一种量法得到的却强得多。到 2026 年底，这件事还没有定论。

### 搅得匀，烧得多

翻滚还做一件事，搅。太阳:term[对流区]{id="physics.astrophysics.convection-zone"}里的气，几天到几十天就上下走一趟，成分搅得匀匀的。

一颗星烧得到自己几成的氢，就看火在不在搅得到的地方。

- 太阳：火在静的中间。火边的氢烧完就没有了，外面大把的氢送不进来，只烧得到一成多。
- 重的星：火就在翻滚的中间。照模型细算，十个太阳重的星，翻滚的中间约占三成质量，这一大团的氢都轮得到火边。它后来会缩小一些，所以算下来是两三成。
- 小的星：从里到外一锅搅。表面的氢迟早也到中心，几乎全部烧得到。

[能亮多久](lesson:physics.astrophysics.mass-luminosity#thm-stellar-lifetime)里的$q$，就这样有了着落。角宿一照太阳的比例只该活约$560$万年，模型却说它已经约$1250$万岁。$q$由一成多变成两三成，大致就补上了这两倍。小的星见例 2。

### 磁场按住的地方

::anchor{id="def-sunspot"}
日面上比四周暗的一块，叫作太阳:term[黑子]{id="physics.astrophysics.sunspot"}（sunspot）。那里的磁场（magnetic field）强，气体翻滚不开，上来的热少，所以比四周凉。

它为什么凉？1941 年，比尔曼（Ludwig Biermann）提出，是磁场按住了翻滚。这里只说思路，当已知的有两句。

一句是:term[磁冻结]{id="physics.continuum-mechanics.frozen-in-flux"}（frozen-in flux）。太阳外层导电极好，[同一根磁场线上的气体](lesson:physics.continuum-mechanics.frozen-flux#thm-frozen-field-line)一直在同一根线上。气体要翻个身，就得扯着线一起走。另一句是，磁场有:term[磁压强]{id="physics.continuum-mechanics.magnetic-pressure"}（magnetic pressure）$\frac{B^2}{2\mu_0}$，它也等于每立方米磁场的能量。

那就比谁有劲。表面翻滚的气，每立方米的动能$\frac12\rho v^2$约几百焦。黑子的磁场有零点几特斯拉，能量是它的几十倍。气体拽不动线，只能顺着线上下走一点。

边界情况：黑子不是不发光。它只是比四周凉一两千度，衬得黑。再往深处，气体越来越密，翻滚的劲越来越大，磁场就按不住了。底下究竟什么样，还在研究。

## 几何图像

![两栏。纵轴都是高度，从 0 到 100 千米，横轴是温度，越往左越冷。每栏从同一点往左上画两条线，实线是周围的，虚线是它自己的，虚线在两栏里一样斜，升 100 千米冷 1100 度。左栏标着站得稳，实线陡，只冷 700 度，虚线顶上的圆点落在实线左边，箭头朝下。右栏标着翻滚，实线斜得多，冷 1500 度，圆点落在实线右边，箭头朝上](parcel.svg)

圆点是托上去 100 千米的一团气，它沿虚线走。左栏里，它到了上面，比同一高度的四周冷，给压回来。右栏里，它比四周热，接着往上浮。

两栏的虚线完全一样，换掉的只是四周。翻不翻，就看圆点落在实线的哪一边。

![三个一样大的圆。左边是比邻星，整个圆涂着浅色，画着上下翻的弯箭头。中间是太阳，外面一圈涂浅色，画着小的弯箭头，里面 0.713 个半径以内是空白，写着靠光送热、不搅。右边是十个太阳重的星，只有中心一小块涂浅色，画着弯箭头，外面空白，也写着靠光送热、不搅](three-stars.svg)

涂色的是:term[对流区]{id="physics.astrophysics.convection-zone"}。三颗画成一样大，真的差几十倍。太阳的界线照比例画，右边那颗的中间只画个大概。太阳和重的星正好内外颠倒。

## 例题

### 例 1　扛起太阳的光，要热多少度

太阳:term[对流区]{id="physics.astrophysics.convection-zone"}的当中，离中心$0.85$个半径，每立方米$54$千克，约$97$万开。$g$约$380\,\mathrm{m/s^2}$。整个太阳的光都从这里过，几乎全靠翻滚送。

气体翻得多快？往上的比四周热几度？压强变到$e$倍的那一段，要走几天？

**为什么想到这么做**：每平方米要送多少，由太阳的:term[光度]{id="physics.astrophysics.luminosity"}（luminosity）除以球面就知道。有了它和密度，[翻得多快](lesson:physics.astrophysics.stellar-convection#thm-convective-speed)的估算就够用。

**推导**：${r=5.91\times10^8}$米，

$$
F=\frac{3.828\times10^{26}}{4\pi\times(5.91\times10^8)^2}\,\mathrm{W/m^2}\approx8.7\times10^7\,\mathrm{W/m^2} .
$$

速率是

$$
v=\Bigl(\frac{2\times8.7\times10^7}{5\times54}\Bigr)^{1/3}\,\mathrm{m/s}\approx86\,\mathrm{m/s} .
$$

温差由${F=\rho c_pv\,\Delta T}$，

$$
\Delta T=\frac{8.7\times10^7}{54\times3.46\times10^4\times86}\,\mathrm K\approx0.5\,\mathrm K .
$$

压强变到$e$倍要走${H=\frac{\kB T}{\bar mg}\approx3.5\times10^7}$米。除以$86\,\mathrm{m/s}$，约$4\times10^5$秒，四五天。

再看斜率。半度摊在三万五千千米上，每米$1.5\times10^{-8}$度。「它自己的」是每米$0.011$度。前者只有后者的百万分之一二，所以把两个数当作相等，一点不过分。

**白话**：九十七万度的气，只热了半度，也就是千万分之六。它用高速列车的快慢翻身，就把整个太阳的光送了上来。

### 例 2　比邻星能活多久

[质光关系与恒星的寿命](lesson:physics.astrophysics.mass-luminosity)照太阳的比例算，比邻星能亮八千亿年，还说「要长好几倍」。到底多长？它有$0.122$个太阳重，:term[光度]{id="physics.astrophysics.luminosity"}是太阳的$0.0016$倍，刚生下来时氢占七成。

**为什么想到这么做**：八千亿年，用的是太阳那样的$q$。比邻星从里到外都翻滚，表面的氢也轮得到，$q$该取 1。

**推导**：每千克氢放出$6.4\times10^{14}$焦。${M=2.43\times10^{29}}$千克，${L=6.1\times10^{23}}$瓦，

$$
t=\frac{1\times0.70\times6.4\times10^{14}\times2.43\times10^{29}}{6.1\times10^{23}}\,\mathrm s\approx1.8\times10^{20}\,\mathrm s ,
$$

约$5.6$万亿年，是八千亿年的七倍。

这里当作亮度一直不变。它其实会慢慢变亮，最后一点氢也烧不干净，所以只当量级。细算过的$0.1$个太阳重的星，寿命也是几万亿年。

**白话**：宇宙今年才一百三十八亿岁。和比邻星一样轻的星，不管多早出生，一辈子才过了不到千分之三，还没有一颗老死过。

## 常见误区

- 「下面热、上面冷，气体就一定翻滚。」太阳里面七成的半径，中心比界线热上千万度，照样静着。要紧的是冷得有多快，要快过「它自己的」。
- 「中心最热，所以中心翻得最凶。」翻不翻看光送不送得动，不看有多热。太阳的中心又热又透，光送得动，气体静着。翻滚的反而是凉的外层。
- 「翻滚把热送得这样多，上下的温差一定被搅平了。」翻滚搅匀的是成分，温度搅不成一样。搅到底，留下的是「它自己的」那条斜线：太阳的:term[对流区]{id="physics.astrophysics.convection-zone"}天天在搅，底下照样两百多万开，顶上不到一万开。
