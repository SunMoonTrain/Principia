---
id: physics.astrophysics.jeans-instability
title: |
  金斯不稳定与恒星的诞生
goal: |
  会由带引力的声波求出多大的气体云会自己塌，说明推导里哪一步不老实，并估出最小的星有多重。
prerequisites: [physics.astrophysics.virial-theorem, physics.oscillations-waves.gas-sound-speed, physics.oscillations-waves.dispersion-relations, physics.electromagnetism.gauss-differential, physics.newtonian-mechanics.angular-momentum]
minutes: 115
summary: |
  气体云比金斯长度大，压强就挡不住自己的引力。
status: reviewed
---

## 这一节要回答的问题

在屋里喊一声，声音走开了，空气不会塌成一团。同样密的空气要是铺得很大很大，喊一声，声音就不走了。空气会越聚越紧，再也停不下来。要铺多大？

太阳就是这样开头的。四十六亿年前，一团又冷又稀的气体，忽然自己往里塌。它凭什么塌？塌出来的为什么是许多颗星，而且没有一颗像灰尘那么小？

## 讲解

### 牛顿的一句猜测

1692 年 12 月，牛顿给本特利（Richard Bentley）回信。本特利问他，物质要是均匀地撒开，引力会把它们变成什么。

牛顿说，空间要是有限，它们会全落到中间，聚成一个大球。空间要是无限，就聚不成一个。会这里聚起一团，那里聚起一团，彼此隔得很远。太阳和恒星也许就是这样来的。

他没有说一团该有多大。这个数等了两百多年。1902 年，金斯（James Jeans）把它算了出来。他用的东西，牛顿手里就有：万有引力，和空气里的声音。

### 挤密一点，会怎样

拿一团真的云来试。银河里有许多又冷又黑的气体云，里面大多是氢分子，掺着氦原子。一处常见的样子是，温度约$10\,\mathrm K$，每立方厘米约一万个粒子。实验室里极好的真空，也就是这么稀。

没有人去过，这两个数是读出来的。氢分子这么冷，几乎不发光。可是约每一万个氢分子里掺着一个一氧化碳，它在毫米波段发出很窄的谱线。线有多亮，就说出气体有多冷。

多密看尘埃。尘埃挡蓝光比挡红光多，隔着云看过去的星就又暗又红。暗多少、红多少，就说出路上有多少尘埃。再除以云的厚度，就知道多密。

照氢七成多、氦两成多算，平均每个粒子重${\bar m\approx2.33m_{\mathrm u}}$，$m_{\mathrm u}$是原子质量单位（atomic mass unit），$1.661\times10^{-27}\,\mathrm{kg}$。于是密度是${\rho\approx3.87\times10^{-17}\,\mathrm{kg/m^3}}$。

设想其中宽$L$的一段，碰巧被挤密了$1\%$。两件事同时发生。

- 压强（pressure）跟着高了$1\%$，气体要往外冲。理想气体（ideal gas）有${p=\rho\frac{\kB T}{\bar m}}$，$\kB$是玻尔兹曼常量（Boltzmann constant）。每千克受的推力，约是$\frac{\kB T}{\bar m}$的$1\%$除以$L$。
- 这一段多了$1\%$的质量，对两边的气体拉得更紧。把它看成一块平板，每平方米多出$0.01\rho L$。照[带电平面的电场](lesson:physics.electromagnetism.gauss-applications#thm-planar)换成引力，多出的引力约是$2\pi G$乘这个数，$G$是引力常量（gravitational constant）。

天上的距离用米写太长，换两个单位。日地距离（astronomical unit，AU）是$1.496\times10^{11}\,\mathrm m$。:term[秒差距]{id="physics.astrophysics.parsec"}（parsec，pc）是$3.086\times10^{16}\,\mathrm m$，约合$20.6$万个日地距离。离太阳最近的恒星有$1.3$个秒差距远。

代数进去，$\frac{\kB T}{\bar m}$约是$3.57\times10^4\,\mathrm{m^2/s^2}$。

| 挤密的一段多宽 | 往外推（$\mathrm{m/s^2}$） | 往里拉（$\mathrm{m/s^2}$） |
| --- | --- | --- |
| $0.01\,\mathrm{pc}$ | $1.2\times10^{-12}$ | $5\times10^{-14}$ |
| $1\,\mathrm{pc}$ | $1.2\times10^{-14}$ | $5\times10^{-12}$ |

小的一段，推的力是拉的二十多倍。大的一段，拉的力是推的四百多倍。

推的力和$L$成反比，因为同样的压强差摊在更长的一段上。拉的力和$L$成正比，因为更宽的一段里多出的质量更多。

所以中间有个长度，两边打平。比它小，疙瘩散开，就是声音。比它大，疙瘩越聚越紧。

### 给声波添上引力

现在算准它。取一列沿$x$方向起伏的小扰动。没有扰动时，气体静止，密度处处是$\rho_0$，温度处处是$T$。

和[声波](lesson:physics.oscillations-waves.sound-waves#thm-sound-equation)一节一样，原来在$x$处的一薄层气体，挪开的距离记作$\xi(x,t)$。

::anchor{id="thm-jeans-dispersion"}
**定理（带引力的声波）**　一团静止的理想气体，密度$\rho_0$、温度$T$处处一样，铺开的范围比所说的波长大得多。它只受压强和自己的引力，不转动，没有:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field），不计黏性（viscosity），没有扰动时的引力当作零。扰动很小，扰动时各处的温度一直不变。那么沿一个方向起伏、波数为$k$的扰动，满足${\omega^2=c_{\mathrm s}^2k^2-4\pi G\rho_0}$，其中${c_{\mathrm s}=\sqrt{\frac{\kB T}{\bar m}}}$是温度不变时的声速，$\bar m$是每个粒子的平均质量。

:::proof
**证明**：下面处处只留$\xi$的一次项。先看质量。原来厚$\dd x$的一层，现在厚${(1+\xi_x)\,\dd x}$，质量没有变。所以密度多了

$$
\rho'=-\rho_0\xi_x .
$$

再看压强。温度不变，压强和密度成正比，压强多了${p'=\frac{\kB T}{\bar m}\rho'=c_{\mathrm s}^2\rho'}$。每立方米受的推力是${-p'_x=\rho_0c_{\mathrm s}^2\xi_{xx}}$。

最后看引力。[高斯定律的微分形式](lesson:physics.electromagnetism.gauss-differential#thm-gauss-differential)（differential form of Gauss's law）只用到平方反比。换成引力，$\frac1{\varepsilon_0}$变成$-4\pi G$，电荷密度变成质量密度。多出的引力场$g'$沿$x$方向，满足

$$
\pdv{g'}x=-4\pi G\rho'=4\pi G\rho_0\xi_x .
$$

积一次，${g'=4\pi G\rho_0\xi}$。还可以添上一个处处相同的场。它带着整团气体一起走，改变不了疏密，取作零。这里说的只是多出来的那一份场，和「没有扰动时的引力当作零」是两件事。

三样放进牛顿第二定律（Newton's second law），${\rho_0\xi_{tt}=\rho_0c_{\mathrm s}^2\xi_{xx}+\rho_0g'}$，也就是

$$
\xi_{tt}=c_{\mathrm s}^2\xi_{xx}+4\pi G\rho_0\xi .
$$

代入$e^{i(\omega t-kx)}$。对时间求导两次，得到$-\omega^2\xi$。对位置求导两次，得到$-k^2\xi$。放回方程，约掉$\xi$，就是所求。
:::

读法：第一项是压强在往回推，要它振动。第二项是引力在帮倒忙，挪开多少，就再往外多拉一把。

${g'=4\pi G\rho_0\xi}$看得见是怎么来的。站在一处不动，让各层气体往右挪$\xi$。厚$\xi$的一片气体从你左边搬到了右边。右边多一片，左边少一片，两份各拉$2\pi G\rho_0\xi$，加起来正是它。

[色散关系](lesson:physics.oscillations-waves.dispersion-relations)（dispersion relation）例 2 有一根粘在海绵上的弦，${\omega^2=v^2k^2+\omega_{\mathrm c}^2}$。那里海绵把弦往回拉，后一项是加。这里引力往外送，后一项是减。一个负号，气体的命运就全变了。

密度的反差${\delta=\frac{\rho'}{\rho_0}=-\xi_x}$，满足同一个方程。以后说疙瘩有多密，就说$\delta$是多少。

三处要交代：

- 温度为什么不变。冷云里的尘埃会发远红外的光，把压出来的热很快散掉。地上的空气散不掉热，要用平常的声速，也就是[绝热](lesson:physics.oscillations-waves.gas-sound-speed#thm-gas-sound-speed)（adiabatic）的那一个。式子的样子不变。
- 起伏只沿一个方向，是不是太特殊？小扰动可以拆成许多个方向的波，各走各的。一般的流动怎样写质量守恒和运动方程，见[跟着一小块走：物质导数](lesson:physics.continuum-mechanics.material-derivative)，这里用不着。
- 「没有扰动时的引力当作零」这一句很可疑，后面专门算账。

### 长过一个长度，就不再回头

$k$很大，也就是波长很短时，引力的一项小得看不见，剩下平常的声音。$k$小下去，$\omega^2$越来越小，到某一处变成零，再往下就是负的。

$\omega^2$是负数时，不能再写成振动。令${\omega^2=-s^2}$，${s>0}$。方程的解里，和时间有关的部分成了$e^{st}$和$e^{-st}$。扰动不再来回，而是一去不返。

从静止开始的一个疙瘩，两样各占一半，密度的反差是

$$
\delta=\delta_0\cos kx\cdot\frac{e^{st}+e^{-st}}2 .
$$

开头几乎不动，过了一阵，就差不多每隔$\frac1s$变成$e$倍。

分界在${c_{\mathrm s}^2k^2=4\pi G\rho_0}$，用波长写，就是下面这个数。

::anchor{id="def-jeans-length"}
密度是$\rho$、声速是$c_{\mathrm s}$的均匀气体，${\lambda_{\mathrm J}=c_{\mathrm s}\sqrt{\frac\pi{G\rho}}}$叫作它的:term[金斯长度]{id="physics.astrophysics.jeans-length"}（Jeans length）。

::anchor{id="thm-jeans-instability"}
**定理（金斯不稳定，Jeans instability）**　条件和带引力的声波那条定理一样，即均匀、静止、等温，没有扰动时的引力当作零。波长$\lambda$比$\lambda_{\mathrm J}$短的小扰动一直来回振动。比$\lambda_{\mathrm J}$长的，按指数增长或者衰减，快慢是${s=\sqrt{4\pi G\rho_0\Bigl(1-\frac{\lambda_{\mathrm J}^2}{\lambda^2}\Bigr)}}$。波越长，长得越快，$s$以$\sqrt{4\pi G\rho_0}$为上限。

:::proof
**证明**：把${k=\frac{2\pi}\lambda}$和${c_{\mathrm s}^2=\frac{G\rho_0\lambda_{\mathrm J}^2}\pi}$代进带引力的声波的式子，得

$$
\omega^2=4\pi G\rho_0\Bigl(\frac{\lambda_{\mathrm J}^2}{\lambda^2}-1\Bigr) .
$$

${\lambda<\lambda_{\mathrm J}}$时它是正的，扰动来回振动。${\lambda>\lambda_{\mathrm J}}$时它是负的，${s^2=-\omega^2}$就是定理里的式子。
:::

读法：气体铺得比金斯长度小，声音来得及跑过去，把疙瘩推平。铺得比它大，声音还没有到，引力已经把气体聚拢了。

为什么这样定义：声音跑过$\lambda$要$\frac\lambda{c_{\mathrm s}}$那么久。引力聚拢气体，要的时间和$\frac1{\sqrt{G\rho}}$差不多。两个时间一样长，$\lambda$就和$\frac{c_{\mathrm s}}{\sqrt{G\rho}}$差不多。金斯长度就是它，$\sqrt\pi$是仔细算出来的。

边界情况：${\lambda=\lambda_{\mathrm J}}$时${\omega=0}$，推和拉正好打平。从静止放开的疙瘩，既不散，也不长大。真的气体不会这样巧，所以它只当分界用。

开头的问题现在能算了。地面上的空气要铺多大，留给第 1 题。

大小有了，再问多重。

::anchor{id="def-jeans-mass"}
密度是$\rho$的均匀气体里，直径等于金斯长度$\lambda_{\mathrm J}$的一个球，质量${M_{\mathrm J}=\frac\pi6\rho\lambda_{\mathrm J}^3}$，叫作:term[金斯质量]{id="physics.astrophysics.jeans-mass"}（Jeans mass）。

读法：同样冷、同样密的一团气体，比它重得多，就挡不住自己的引力。

为什么取球：金斯算的是一列波，不是一个球。要说多重，总得画个圈。拿一个波长当直径，只是一种约定。

有的书拿它当半径，那样的金斯质量是这里的$8$倍。看到别处的数差几倍，先查它画的是哪个圈。

边界情况：这条界线本来就只准到几成。$1.1$倍金斯质量的一团，和$0.9$倍的，不能说一个必塌、一个必不塌。差到几倍，才说得准。

由${\lambda_{\mathrm J}\propto\sqrt{\frac T\rho}}$，得${M_{\mathrm J}\propto\frac{T^{3/2}}{\rho^{1/2}}}$。越冷越密的气体，越容易成小团。这一条后面要用。

### 金斯跳过去的一步

回头看那句可疑的话。没有扰动时，气体静止，均匀，铺得无边无际。金斯说这时的引力是零。

::anchor{id="def-jeans-swindle"}
密度均匀、静止、铺得无边无际的气体，照高斯定律，引力的散度是$-4\pi G\rho_0$，不是零。硬把没有扰动时的引力当作零，这一步不成立，后人叫它金斯的骗局（Jeans swindle）。

引力要是真的处处是零，散度就是零，密度也就只能是零。气体可是明明在那里。

本特利当年也想过，四面八方拉得一样，所以引力抵消。毛病在哪里，见[用高斯定律求对称电场](lesson:physics.electromagnetism.gauss-applications)第 8 题。无限大的均匀物质该往哪边掉，光凭牛顿的引力说不出来。说得准的是，它静止不住。

那么:term[金斯长度]{id="physics.astrophysics.jeans-length"}还信得过吗？换一条完全不经过那一步的路来查。

真空里放一个均匀的气体球，直径$D$，静止着放手。气体就是一大群质点。分子会相撞，可是相撞时两个分子挨得极近，气体又稀，碰撞在这笔账里的一份小得可以不计。[维里定理](lesson:physics.astrophysics.virial-theorem#thm-virial-particles)那条的前一句，对每一刻都成立：

$$
\frac12\dv{^2I}{t^2}=2K+U_{\mathrm g}=3Mc_{\mathrm s}^2-\frac{6GM^2}{5D} .
$$

这里$K$是分子平动的动能，$U_{\mathrm g}$是引力势能（gravitational potential energy），照均匀球算。$I$说的是这团气体摊得多开。右边是负的，整团算起来就往里收。代进${M=\frac\pi6\rho D^3}$，分界是

$$
D=\sqrt{\frac{15}\pi}\,\frac{c_{\mathrm s}}{\sqrt{G\rho}}\approx1.23\lambda_{\mathrm J} .
$$

这里没有假装背景的引力是零，得到的和金斯的只差两成多。所以金斯长度信得过，信到几成的准头。

界线信得过，长得多快呢？先说结论：开头一样，过一会儿就分家。

拿一块很厚的均匀平板来看，左右有限，上下前后铺得很远。它静止着放手，压强先不计。离正中间$x$处的一层，外面的气体和对面同样远以外的一样多，拉力抵消。剩下中间厚$2x$的一块在拉它，每千克拉$4\pi G\rho_0x$。

只要各层没有互相穿过，中间这一块有多少气体一直不变，力也就一直不变。过了时间$t$，这一层落了$2\pi G\rho_0xt^2$。整块平板按比例靠拢，越来越密。

开头要是有一点疏密，就是原来在$x$处的一层，先挪到${x+\xi_1(x)}$再放手。它和正中间之间的气体还是那么多，落得和原来一样。所以原来相距$\dd x$的两层，现在相距${\bigl(1-2\pi G\rho_0t^2+\xi_1'(x)\bigr)\,\dd x}$。密度和它成反比，和没有疏密的平板比，反差是

$$
\delta=\frac{\delta_0}{1-2\pi G\rho_0t^2}\approx\delta_0\bigl(1+2\pi G\rho_0t^2\bigr),\qquad\delta_0=-\xi_1' .
$$

金斯的算法呢？没有压强时${s=\sqrt{4\pi G\rho_0}}$，反差长到的倍数展开是

$$
\frac{e^{st}+e^{-st}}2=1+\frac12s^2t^2+\cdots=1+2\pi G\rho_0t^2+\cdots .
$$

算到$t^2$这一项，完全一样。再往后就分家了：金斯的背景纹丝不动，真的背景已经塌了下去。所以什么时候骗得过去，可以说清楚：

- 波长比金斯长度短得多，骗得过去。声音来回许多次，背景还没来得及动。
- 波长长，只看开头，也骗得过去。
- 过了$\frac1{\sqrt{4\pi G\rho_0}}$这么久，骗不过去。背景自己落下去一大截，也正好要这么久。指数增长的式子这时只能当量级看。

最后，有没有一个世界，里面这一步是老实的？要有一种斥力，散度处处是$+4\pi G\rho_0$，正好抵掉均匀的气体给的$-4\pi G\rho_0$。这样的斥力不是处处一样大，隔得越远，推得越开。1917 年，爱因斯坦为了让宇宙静止，就添过这样一项，见[弗里德曼方程](lesson:physics.general-relativity.friedmann-equations)第 6 题。

真的宇宙不靠它。宇宙在膨胀，背景怎样动，算得一清二楚，不必假装它不动。只是疙瘩一边聚，四周一边散，长得就慢多了。那笔账见[膨胀宇宙里疏密的增长](lesson:physics.cosmology.perturbation-growth)。

### 没有压强，多久塌完

云比:term[金斯长度]{id="physics.astrophysics.jeans-length"}大得多时，压强帮不上什么忙。干脆把它去掉，看一团气体自己掉进自己，要多久。

::anchor{id="thm-free-fall-time"}
**定理（:term[自由落体时间]{id="physics.astrophysics.free-fall-time"}，free-fall time）**　一个均匀的球，密度是$\rho$，从静止开始，只在自己的引力下往里落，压强、转动都不计。各层同时落到中心，用的时间是${t_{\mathrm{ff}}=\sqrt{\frac{3\pi}{32G\rho}}}$。

:::proof
**证明**：看开头离中心$r_0$的一层，里面的质量是${m=\frac43\pi r_0^3\rho}$。由[球壳定理](lesson:physics.newtonian-mechanics.shell-theorem#thm-shell)（shell theorem），只有$m$在拉它。先假定各层不互相穿过，$m$就不变。由能量守恒，

$$
\frac12\Bigl(\dv rt\Bigr)^2=Gm\Bigl(\frac1r-\frac1{r_0}\Bigr) .
$$

令${r=r_0\cos^2\beta}$。落完全程，$\beta$从$0$走到$\frac\pi2$。右边变成$\frac{Gm}{r_0}\tan^2\beta$，左边变成${2r_0^2\cos^2\beta\sin^2\beta\Bigl(\dv\beta t\Bigr)^2}$。整理后开方，

$$
2\cos^2\beta\,\dv\beta t=\sqrt{\frac{2Gm}{r_0^3}}=\sqrt{\frac{8\pi G\rho}3} .
$$

两边从开头积起，得

$$
\beta+\sin\beta\cos\beta=\sqrt{\frac{8\pi G\rho}3}\,t .
$$

$r_0$不见了，所以在每一时刻，各层缩小的比例都一样，果然没有互相穿过。落到中心时${\beta=\frac\pi2}$，左边正好是$\frac\pi2$，解出$t$就是所求。
:::

读法：塌完要多久只看有多密，和多大、多重都没有关系。

拿太阳来试。它平均每立方米$1410\,\mathrm{kg}$。压强要是忽然没有了，$29$分半钟就塌完。这也说明，撑住它的压强一刻也离不开。

为什么有用：$t_{\mathrm{ff}}$是引力办事的钟。别的事要是比它慢，就来不及管。压强传得比它慢，云就塌。

边界情况：均匀两个字不能少。真的云往往中间密、外面稀，中间先塌完，外面的气体后来才陆续落上去。压强也不会真的是零，塌到中间越来越挤，它总要回来说话。

### 越塌越碎，碎到光出不去

一团几千个太阳重的云塌了，为什么没有塌成一颗几千个太阳重的星？

1953 年，霍伊尔（Fred Hoyle）想出一个道理。只要热散得掉，塌的时候温度就几乎不变，密度却一路涨。由${M_{\mathrm J}\propto\frac{T^{3/2}}{\rho^{1/2}}}$，密度涨一百倍，:term[金斯质量]{id="physics.astrophysics.jeans-mass"}就只剩十分之一。

原来一整团才塌得动，现在十分之一重的一块也能自己塌。于是大团里分出小团，小团里再分出更小的团。

这样一直分下去，会碎成灰尘吗？不会。前提是热散得掉，而热要变成光才能走。小团越分越小，表面越来越小，总有一刻，光来不及把热带走。

那时温度往上升，金斯质量不再变小，碎裂就到头了。

估一估到头时有多重。取正好一个金斯质量的一块，半径${R=\frac12\lambda_{\mathrm J}}$。由定义，

$$
M=\frac{\pi^2}3\cdot\frac{c_{\mathrm s}^2R}G,\qquad t_{\mathrm{ff}}=\sqrt{\frac38}\,\frac R{c_{\mathrm s}} .
$$

塌的时候，引力大约每过一个$t_{\mathrm{ff}}$，就放出和$\frac{3GM^2}{5R}$差不多的能量。要温度不变，这些能量得同时散掉。每秒要散的热就约是

$$
\frac{3GM^2}{5R\,t_{\mathrm{ff}}}\approx10.6\,\frac{c_{\mathrm s}^5}G .
$$

$R$整个约掉了。不管大块小块，每秒要散的热都一样多，只看气体多热。$10\,\mathrm K$时，约是$3.8\times10^{22}\,\mathrm W$，太阳光度的万分之一。

散得掉多少呢？温度是$T$的东西，每平方米每秒至多发出$\sigma T^4$的光，${\sigma=5.670\times10^{-8}\,\mathrm{W/(m^2\cdot K^4)}}$。这一条在这里当已知，出处见[光子气体与斯特藩-玻尔兹曼定律](lesson:physics.thermal-physics.photon-gas#thm-stefan-boltzmann)。所以这一块至多每秒散掉$4\pi R^2\sigma T^4$。

为什么只算表面？冷云发的是远红外的光。气体稀的时候，这种光从里面哪一处都能直接跑出去，可是总共发得很弱，离这个上限还远得很。

小块越小，每平方米表面后面叠着的气体反而越多。$M$和$R$成正比，表面积却和$R^2$成正比。半径只有一半的块，每平方米后面就叠着两倍的气体。

叠得够厚，里面发的光走不多远就被尘埃吃掉，再发出来，小块就不透光了。能直接走掉的只剩表面一层，发出的光也就接近上限。照后来的细算，碎到头的时候大致正是这样。

块越小，表面越小，要散的热却不少一点。两边相等时，就到头了：

$$
4\pi R^2\sigma T^4=10.6\,\frac{c_{\mathrm s}^5}G .
$$

取${T=10\,\mathrm K}$，得${R\approx15\,\mathrm{AU}}$。代回上面$M$的式子，约$4.1\times10^{27}\,\mathrm{kg}$，是木星的两倍。这时每立方厘米约有二百亿个粒子，是开头那团云的两百万倍。

所以一团冷云能碎出的最小的一块，约是两个木星重。这个数只到量级，不是准数。细算的人得到的比它大几倍，差在哪里，第 4 题来查。

碎到头的小块，不会就停在这个重量。它还埋在云里，四周的气体继续往上落，多半要长到几十倍、几百倍重。

热散不掉以后，压强终于追上引力，小块不再往下掉，处在:term[流体静力平衡]{id="physics.astrophysics.hydrostatic-equilibrium"}（hydrostatic equilibrium）。从此归:term[维里定理]{id="physics.astrophysics.virial-theorem"}（virial theorem）管：一边发光，一边慢慢缩，越缩越热。够重的，最后把自己点着，就是一颗恒星。

霍伊尔的故事有一处一直有人不服气。小团真的来得及在大团塌完以前塌好吗？第 6 题来算。

### 转着的云，先塌成一个盘

还差一关。天上的云多少都转一点。塌的时候只受中心的引力，每一小份气体对中心的角动量（angular momentum）不变。半径缩到百分之一，转动的速度就变成一百倍。

转得够快，就掉不下去了。离中心$r$处的气体，绕中心转的速度是$v$，每千克的角动量就是${j=rv}$。

::anchor{id="thm-centrifugal-radius"}
**定理（停在哪里）**　一小份气体，每千克的角动量是$j$，只受质量为$M$的中心的引力，${j}$不变。它在路上把多余的能量散掉，最后走圆轨道。这个圆的半径是${r_{\mathrm c}=\frac{j^2}{GM}}$。

:::proof
**证明**：[圆轨道](lesson:physics.newtonian-mechanics.gravitation#thm-circular-orbit)上${v^2=\frac{GM}r}$。代进${v=\frac jr}$，得${\frac{j^2}{r^2}=\frac{GM}r}$，解出$r$。
:::

读法：起先转得多快、离得多远，就定下了最后停在哪里。

气体不是一颗颗孤零零的石子。从上面落下来的和从下面落下来的，在中间撞上，上下的运动撞没了，变成热，变成光。绕着轴转的那一份却撞不掉，因为大家转的方向一样。

::anchor{id="def-protoplanetary-disk"}
围着一颗刚生出来的星、由气体和尘埃组成的一个扁平的转盘，叫作原行星盘（protoplanetary disk）。

读法：沿着轴的方向可以一直落到底，朝着轴的方向却停在半路，所以是扁的。行星就在这个盘里长出来。

为什么先有盘才有星：能直接落到星上的，只有几乎不转的那一点气体。例 2 会看到，照量到的转动，绝大部分气体都停得远远的。盘里的气要再往里走，得先把角动量交给外面的气，或者交给别的东西。它靠什么交，见[吸积盘与 X 射线双星](lesson:physics.astrophysics.accretion-disks)。

边界情况：一点也不转的云，${r_{\mathrm c}=0}$，没有盘。云在塌的路上，要是被:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）拖住，提前丢了角动量，盘也会比这里算的小。

这样的盘有人看见了。智利的阿塔卡马射电望远镜阵拍到了许多刚出生的星，周围真的有盘。2024 年公布的一次普查里，最年轻的一批，尘埃盘的半径约有一半在$26$到$68$个日地距离之间，也有更大的。气体铺得还要远些。

## 几何图像

![同样宽的两团气体，竖线是一层层气体，竖线挤的地方密。上面一团里起伏的波长是金斯长度的一半，有四处挤密。下面一团里波长是金斯长度的两倍，正中间一处挤密。各取疏密变化最陡的一层，画出压强往稀处推的箭头和引力往密处拉的箭头。上面推的箭头是拉的四倍长，下面拉的箭头是推的四倍长](push-and-pull.svg)

两团气体挤得一样狠，只是疙瘩的宽窄不同。箭头按同一个比例画。疙瘩宽到四倍，推的力变成四分之一，拉的力变成四倍，胜负就翻了过来。

:::anim{component="function-plot"}
range: { x: [0, 3], y: [-3, 8] }
functions:
  - expr: "cos(x*sqrt(max(0, 1/L^2 - 1)))*cosh(x*sqrt(max(0, 1 - 1/L^2)))"
    label: |
      密度的反差（开头算 1）
  - expr: "cosh(x)"
    label: |
      波长无限长时
sliders:
  - name: L
    min: 0.3
    max: 4
    step: 0.05
    default: 0.5
    label: |
      波长是金斯长度的几倍
:::

横轴是时间，以$\frac1{\sqrt{4\pi G\rho}}$为单位，图上写作 x。滑块小于$1$时，曲线来回摆，这是声音。慢慢拖大，摆得越来越慢。一过$1$，曲线就掉头往上，再也不回来。

橙线是最快的情形，再长的波也快不过它。背景照金斯的办法当作不动，所以曲线的后半截只当样子看。

## 例题

### 例 1　一团冷云要多大才塌

照讲解里那团云的数，${T=10\,\mathrm K}$，${\rho=3.87\times10^{-17}\,\mathrm{kg/m^3}}$，${\bar m=2.33m_{\mathrm u}}$。它的:term[金斯长度]{id="physics.astrophysics.jeans-length"}、:term[金斯质量]{id="physics.astrophysics.jeans-mass"}各是多少？真塌起来，大约要多久？

**为什么想到这么做**：讲解里的表说，界线在$0.01$和$1\,\mathrm{pc}$之间。要的三个量，都只看冷热和疏密，这两样是量得到的。

**推导**：温度不变时的声速是

$$
c_{\mathrm s}=\sqrt{\frac{1.381\times10^{-23}\times10}{2.33\times1.661\times10^{-27}}}\,\mathrm{m/s}\approx189\,\mathrm{m/s} .
$$

金斯长度是

$$
\lambda_{\mathrm J}=189\times\sqrt{\frac{\pi}{6.674\times10^{-11}\times3.87\times10^{-17}}}\,\mathrm m\approx6.6\times10^{15}\,\mathrm m ,
$$

合$0.21\,\mathrm{pc}$，也就是四万多个日地距离。金斯质量是${\frac\pi6\rho\lambda_{\mathrm J}^3\approx5.8\times10^{30}\,\mathrm{kg}}$，约$2.9$个太阳重。

:term[自由落体时间]{id="physics.astrophysics.free-fall-time"}是

$$
t_{\mathrm{ff}}=\sqrt{\frac{3\pi}{32\times6.674\times10^{-11}\times3.87\times10^{-17}}}\,\mathrm s\approx1.07\times10^{13}\,\mathrm s ,
$$

约$34$万年。

几个太阳重，正落在天上那些星的范围里。没有人告诉气体该做多大的星。十开的冷，每立方厘米一万个的稀，加上引力常量，就把这个数定了下来。

三十几万年，对一颗要亮一百亿年的星，只是一眨眼。所以天上正在塌的云，总比已经生好的星少见得多。

### 例 2　转得那么慢，盘却那么大

2019 年，有人在两片星云里量了十几个小云核。它们的半径大多在$0.04\,\mathrm{pc}$上下，质量约$0.4$个太阳。云核在转，一边朝我们来，一边离我们去，两边谱线的频率就错开一点，这是[多普勒效应](lesson:physics.oscillations-waves.doppler-effect)（Doppler effect）。

把每个云核当作均匀的球、整个一起转，就能由错开多少算出每千克气体的角动量。排在正中的一个，约是${j=4.0\times10^{16}\,\mathrm{m^2/s}}$。

设想这样一个云核塌下去，角动量一点没有丢。气体停在离中心多远的地方？要是硬把它塞进一颗太阳那么大的星，表面要转多快？

**为什么想到这么做**：气体塌下去时$j$不变，停在哪里只看$j$和$M$。星表面的气体也有个转得动的上限，超过$\sqrt{\frac{GM}R}$，引力就拉不住它。两个速度一比，就知道塞不塞得进去。

**推导**：中心的质量取$0.4$个太阳，${GM=5.31\times10^{19}\,\mathrm{m^3/s^2}}$。停下来的半径是

$$
r_{\mathrm c}=\frac{(4.0\times10^{16})^2}{5.31\times10^{19}}\,\mathrm m\approx3.0\times10^{13}\,\mathrm m ,
$$

约$200$个日地距离。

硬塞进半径$6.96\times10^8\,\mathrm m$的星里，转动的速度得是${\frac jR\approx5.7\times10^7\,\mathrm{m/s}}$，光速的五分之一。引力拉得住的上限是${\sqrt{\frac{GM}R}\approx2.8\times10^5\,\mathrm{m/s}}$。超了两百倍。

起先的云核，转一圈要几百万年，慢得几乎看不出来。可是它太大了。缩到一颗星，要缩小一百多万倍，这一点点转动就成了过不去的坎。

算出的两百个日地距离，和拍到的几十到上百个，是同一个量级，还偏大几倍。差在两处。真的云塌的时候，:term[磁场]{id="physics.electromagnetism.magnetic-field"}会拖走一部分角动量。最先落下去的，又是靠近中心、本来就转得少的气体。

这一批云核自己的引力其实不够，多半靠四周的压力才没有散开。让它塌下去，只是设想。

## 常见误区

- 「$\omega^2$是负的，$\omega$是虚数，说明算错了，或者没有意义。」没有算错。虚的$\omega$说的是，这个扰动不肯振动，它按指数长大或者变小。把$e^{i\omega t}$里的$i\omega$换成$\pm s$，就看清了。
- 「金斯有一步不老实，所以:term[金斯长度]{id="physics.astrophysics.jeans-length"}不能信。」不老实的一步，弄错的是长大得多快。界线在哪里，换一条完全老实的路去算，也只差两成多。
- 「塌完的时间和大小没有关系，说明大云小云落得一样快。」用的时间一样，走的路不一样。大云外层的气体要走远得多的路，落下去的速度也大得多。
