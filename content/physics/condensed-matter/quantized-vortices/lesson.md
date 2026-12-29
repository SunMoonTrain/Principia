---
id: physics.condensed-matter.quantized-vortices
title: |
  量子涡旋与二维的相变
goal: |
  会推出超流的环流是一份一份的，算出转动的液氦里有多少条涡旋，并说明薄膜怎样靠涡旋成对散开而失去超流。
prerequisites: [physics.condensed-matter.superfluidity, physics.condensed-matter.landau-theory]
minutes: 125
summary: |
  绕芯子一圈的环量是$\frac hm$的整数倍，薄膜靠涡旋成对散开失去超流。
status: reviewed
---

## 这一节要回答的问题

拿一桶水，让桶转起来。过一会儿，水跟着转，水面中间低、四周高，成了一个抛物面。

液氦（helium）冷过转变点，有一份不受桶壁拖。照理，桶转它的，这一份停着不动，液面就该浅得多。1950 年，奥斯本（D. V. Osborne）去量，液面却和普通的液体一样深。

后面会看到，这一份还有一条更硬的规矩：处处不许打转。它到底转没转？

## 讲解

### 相位拧着，原子就在流

先问:term[超流]{id="physics.condensed-matter.superfluidity"}（superfluidity）的那一份，流速是由什么定的。

看稀薄的气体。几乎所有原子共用一个[凝聚体波函数](lesson:physics.condensed-matter.superfluidity#def-condensate-wave-function)（condensate wave function），写成${\phi=\sqrt n\,e^{i\theta}}$。$n$是原子的数密度，$\theta$是相位（phase）。

[概率流](lesson:physics.quantum-mechanics.schrodinger-equation#def-probability-current)（probability current）那里算过，一个原子沿$x$方向的概率流是${|\psi|^2\cdot\frac\hbar m\pdv\theta x}$。三个方向各有一条，合起来就是梯度（gradient）。

现在许多原子共用一个状态，把$|\psi|^2$换成$n$。每秒流过每平方米的原子数，就是${n\cdot\frac\hbar m\nabla\theta}$。流量等于密度乘速度，速度就读出来了。

::anchor{id="thm-superfluid-velocity"}
**定理（超流的速度）**　质量是$m$的原子共用一个状态，它的密度处处不是 0，相位是$\theta(\vb r)$，随位置变得很慢。那么超流部分的速度是${\vb v_{\mathrm s}=\frac\hbar m\nabla\theta}$。

读法：相位在哪个方向上拧得最急，原子就往哪边流。处处一样的相位，就是不流。

拿一个数来看。流速是每秒 1 厘米，相位隔多远转满一圈？${\frac h{mv}\approx10\,\mu\mathrm m}$。隔 1 厘米，它转了一千圈。

液氦里只有约一成原子在最低的状态，这个式子还管用吗？

:::proof
**证明思路**：设整个液体静止时，波函数（wave function）是$\Psi$。让它整体以速度$\vb v$平移，每个原子的动量都多出$m\vb v$。于是波函数对每个原子各乘上一个$e^{im\vb v\cdot\vb r_j/\hbar}$，$\vb r_j$是第$j$个原子的位置。

原子之间怎样推挤，只和相对的位置有关，这一步不受影响。大家共用的那个状态，也就乘上$e^{im\vb v\cdot\vb r/\hbar}$。它的相位多出${\frac{m\vb v\cdot\vb r}\hbar}$，梯度正是$\frac{m\vb v}\hbar$。

流速慢慢变时，在每一小块里都当作匀速，式子照旧。
:::

边界情况：这里的$m$是一个原子的质量，和有几成原子在最低的状态无关。带着流动走的质量，却是整个超流部分的密度$\rho_{\mathrm s}$，不是那一成。

### 绕一圈，相位要接得上

梯度的旋度（curl）是 0。所以在相位处处说得清的地方，${\nabla\times\vb v_{\mathrm s}=\vb 0}$。

跟着桶整块转的水不是这样。它的速率是$\Omega r$，旋度处处是$2\Omega$。要液氦像水那样转，每一小块都得打转，而它每一小块都不许打转。

出路在「处处」两个字。要是液体里有一根细线，线上没有相位可说，绕着线的圈就不受这条管。

::anchor{id="thm-quantized-circulation"}
**定理（环量的量子化，quantization of circulation）**　质量是$m$的原子共用一个状态。在液体里取一条闭曲线，线上处处密度不是 0。那么$\vb v_{\mathrm s}$沿它绕一圈的环量（circulation，也叫环流）是${\oint\vb v_{\mathrm s}\cdot\dd\vb l=N\frac hm}$，$N$是整数。

:::proof
**证明**：代入[超流的速度](lesson:physics.condensed-matter.quantized-vortices#thm-superfluid-velocity)，积分就是$\frac\hbar m$乘上$\Delta\theta$。$\Delta\theta$是绕一圈下来，$\theta$一共变了多少。

绕完一圈回到原处，那个状态的波函数得是同一个数，所以${e^{i\Delta\theta}=1}$，${\Delta\theta=2\pi N}$。于是环量是${\frac\hbar m\cdot2\pi N=N\frac hm}$。
:::

读法：绕一圈，相位可以多转一整圈、两整圈，不能多转半圈。所以环量是一份一份的。

一份记作${\kappa=\frac hm}$。氦-4 是

$$
\kappa=\frac{6.626\times10^{-34}}{6.646\times10^{-27}}\,\mathrm{m^2/s}\approx9.97\times10^{-8}\,\mathrm{m^2/s} .
$$

这个数没有一处和温度、桶的大小有关。普朗克常量平常管的是原子，这里却管着看得见的一桶液体。

顺便说一句。电子绕着磁通走一圈，相位也要接得上，这是[阿哈罗诺夫-玻姆效应](lesson:physics.quantum-mechanics.aharonov-bohm)里的事。读过的可以对照，这里用不着它。

圈里要是全是液体，圈缩得很小会怎样？处处有相位，圈就能一路缩成一点，环量只好是 0。$N$不是 0，圈里就藏着一处密度是 0 的地方。

::anchor{id="def-quantized-vortex"}
超流体里有一根细线，线上那个共用状态的密度是 0，绕它一圈的环量是$N\frac hm$，$N$是不为 0 的整数，线外的旋度处处是 0。这样的流动叫作一条:term[量子涡旋]{id="physics.condensed-matter.quantized-vortex"}（quantized vortex）。那根线连同它周围密度明显变小的一圈，叫作涡旋的芯子（vortex core），半径记作$a$。

读法：原子绕着一根看不见的线转圈，每一小块却不自转。像摩天轮的座舱，绕着轴走，朝向始终不变。

为什么要有芯子：直的涡旋周围，流动是一圈圈的同心圆，${2\pi rv=N\kappa}$，所以${v=\frac{N\kappa}{2\pi r}}$。离线越近流得越快，没有上限。那样太贵，不如让芯子里空出来。

取${N=1}$，看几个数：

| 离芯子 | $1\,\mathrm{mm}$ | $1\,\mu\mathrm m$ | $1\,\text{Å}$ |
| --- | --- | --- | --- |
| 流速 | $0.016\,\mathrm{mm/s}$ | $16\,\mathrm{mm/s}$ | $160\,\mathrm{m/s}$ |

芯子有多粗？稀薄的气体算得出。${N=1}$时，离线$r$处每个原子的动能是${\frac12mv^2=\frac{\hbar^2}{2mr^2}}$。它和排斥能$gn$一样大的地方，就是芯子的边，解出来是${r=\frac\hbar{\sqrt{2mgn}}}$。

[魏茨曼的铷原子团](lesson:physics.condensed-matter.superfluidity)里，这是$0.17\,\mu\mathrm m$。

液氦的原子一个挨一个，那条[格罗斯-皮塔耶夫斯基方程](lesson:physics.condensed-matter.superfluidity#def-gross-pitaevskii)管不着它。半径约$1\,\text{Å}$，整根不过一个原子粗，是量出来的，办法见第 3 题。

边界情况：线不能在液体中间断掉。它要么两头搭在壁上、液面上，要么自己首尾相接，成一个圈，叫作涡旋环（vortex ring）。

::anchor{id="thm-vortex-energy"}
**定理（涡旋的能量）**　半径为$R$的圆筒里，正中间有一条直的涡旋，环量是$N\kappa$，芯子的半径${a\ll R}$。芯子外面，超流部分的密度$\rho_{\mathrm s}$是常数。那么芯子外面的动能，每单位长度是${\frac{\rho_{\mathrm s}(N\kappa)^2}{4\pi}\ln\frac Ra}$。

:::proof
**证明**：看$r$到${r+\dd r}$的一圈。每单位长度的质量是$2\pi r\rho_{\mathrm s}\,\dd r$，流速是$\frac{N\kappa}{2\pi r}$。动能加起来是

$$
\int_a^R\frac12\rho_{\mathrm s}\Bigl(\frac{N\kappa}{2\pi r}\Bigr)^2 2\pi r\,\dd r=\frac{\rho_{\mathrm s}(N\kappa)^2}{4\pi}\int_a^R\frac{\dd r}r=\frac{\rho_{\mathrm s}(N\kappa)^2}{4\pi}\ln\frac Ra .
$$
:::

读法：离芯子 1 埃到 10 埃的一圈，和离芯子 1 毫米到 1 厘米的一圈，能量一样多。每远十倍，都再添同样的一份。能量不在芯子里，铺在整个桶里。

有多大？接近绝对零度，${\rho_{\mathrm s}=145\,\mathrm{kg/m^3}}$。取${R=1\,\mathrm{mm}}$，每 1 埃长的涡旋折合约$13\,\mathrm K$。液氦里$1\,\mathrm K$的热运动，连一段原子那么长的涡旋也难凭空造出。

能量和$N^2$成正比。一条${N=2}$的，要四份能量。两条${N=1}$的隔得很远，只要两份。所以液氦里的涡旋几乎都是一份的，两份的会自己分开。

边界情况：芯子自己的能量没有算进来，它只改动$\ln$后面的一个常数。

### 桶里排满涡旋

现在回到转着的桶。每一小块不许打转，可是桶里可以插许多条涡旋。

设每平方米有$n_{\mathrm v}$条，转向都和桶一样，铺得很匀。以桶的轴为圆心画一个半径$r$的圈，圈里有$n_{\mathrm v}\pi r^2$条，环量就是$n_{\mathrm v}\pi r^2\kappa$。沿着圈平均的流速，是它除以$2\pi r$，

$$
\bar v=\frac{n_{\mathrm v}\kappa}2\,r .
$$

它和$r$成正比，正是整块转动的样子。

::anchor{id="thm-vortex-density"}
**定理（费曼的规则，Feynman's rule）**　桶以角速度$\Omega$匀速转动，:term[超流]{id="physics.condensed-matter.superfluidity"}的液体在里面达到平衡，桶比涡旋的间距大得多。那么离开桶壁，每平方米的涡旋有${n_{\mathrm v}=\frac{2\Omega}\kappa}$条，每条的环量都是$\kappa$。

:::proof
**证明思路**：平衡时，液体里不再有东西互相拖。普通部分有:term[黏度]{id="physics.thermal-physics.viscosity"}（viscosity），早已跟着桶整块转，速率是$\Omega r$。

普通部分由一群元激发（elementary excitation）组成，它们撞在涡旋的芯子上，就拖着涡旋走。

没有东西推它时，涡旋跟着四周的超流部分走。换到和四周一起走的参考系里看，四周停着，只剩涡旋自己一圈圈的流动。哪个方向都一样，它没有理由往哪边挪。

要三样都不再相对滑动，超流部分平均的流速也得是$\Omega r$。令${\frac{n_{\mathrm v}\kappa}2=\Omega}$就得到结论。

也可以用能量来说，见第 6 题。
:::

读法：转一圈，每一小块本该打转一次。这份打转没有铺在各处，全收进了一根根细线里。

再答开头的问题。比方说冷到$1.6\,\mathrm K$，普通部分只占 16%。超流部分要是停着，液面就只该凹下去全深的 16%。奥斯本看到的，却是和普通的液体一样深。

隔远了看，它在转，和水一样。凑近了看，每一处又都没有打转。两句话都对。涡旋的间距不到 1 毫米，他的液面看不出来。

1949 年，昂萨格（Lars Onsager）在一次会上插话，说超流的环量该以$\frac hm$为一份，没有几个人听懂。1955 年，费曼（Richard Feynman）自己又想到，还算出了转动的桶里该有多少条。

边界情况：

- 桶转得太慢，或者太细，一条涡旋也进不来。见第 5 题。
- 桶很小的时候，规则会差得很远。见第 6 题。
- 稀薄的原子气体用激光搅动，也排得出上百条涡旋，和液氦是同一回事。

### 为什么先冒出来的是涡旋

[超流](lesson:physics.condensed-matter.superfluidity)那一节留了一笔账。照:term[旋子]{id="physics.condensed-matter.roton"}（roton）算，液氦流到每秒$58\,\mathrm m$才有阻力，平常在每秒几厘米到几米就有了。那里说，因为先冒出了涡旋。现在把账算出来。

[朗道判据](lesson:physics.condensed-matter.superfluidity#thm-landau-criterion)（Landau criterion）看的是能量和动量之比$\frac EP$的最小值。涡旋环也能带走能量和动量，把它也列进去。

能量先粗估。半径为$R$的环，长$2\pi R$，它的流动大约铺到$R$那么远。拿每单位长度的能量去乘，

$$
E\approx2\pi R\cdot\frac{\rho_{\mathrm s}\kappa^2}{4\pi}\ln\frac Ra=\frac12\rho_{\mathrm s}\kappa^2R\ln\frac Ra .
$$

动量呢？想象把静止的液体猛推一下，造出这只环。猛推的一瞬间，压强（pressure）极大，时间极短。

把压强对时间积分，记作$I$。推动每一小块的是压强的差，由牛顿第二定律，流速就是${\vb v=-\frac1{\rho_{\mathrm s}}\nabla I}$。

和${\vb v=\frac\hbar m\nabla\theta}$一比，$I$只是相位换了个单位。穿过环围着的圆片，相位差一整圈$2\pi$，$I$就差${\rho_{\mathrm s}\frac\hbar m\cdot2\pi=\rho_{\mathrm s}\kappa}$。

所以要推的就是这张圆片。每平方米给$\rho_{\mathrm s}\kappa$，一共

$$
P=\rho_{\mathrm s}\kappa\cdot\pi R^2 .
$$

这里说的动量，就是造它时要给的冲量。判据要算的，也是这笔账。

两式相除，密度消掉了：

$$
\frac EP\approx\frac\kappa{2\pi R}\ln\frac Ra .
$$

环越大，能量按$R$长，动量按$R^2$长，比值就越小。芯子跟着整块转的模型算得更细，把$\ln\frac Ra$换成${\ln\frac{8R}a-\frac74}$，这里不推。取${a=1\,\text{Å}}$，照细的算：

| 环的半径 | $10\,\mathrm{nm}$ | $1\,\mu\mathrm m$ | $0.1\,\mathrm{mm}$ |
| --- | --- | --- | --- |
| $\frac EP$ | $7.8\,\mathrm{m/s}$ | $0.15\,\mathrm{m/s}$ | $2.2\,\mathrm{mm/s}$ |

比旋子的 58 小得多。所以判据没有错，漏掉的是涡旋。

环最大能有多大？管子有多粗，环至多就多大。于是:term[朗道临界速度]{id="physics.condensed-matter.landau-critical-velocity"}（Landau critical velocity）跟着管子变：越粗的管子，容得下越大的环，界限越低。例 2 拿它去对实验。

### 一层薄膜，相位慢慢地走样

把液氦铺成几个原子厚的膜。厚的方向上来不及变，相位只沿着膜变，这就是二维的:term[超流]{id="physics.condensed-matter.superfluidity"}。

膜的厚薄不好说准，改用面密度：每平方米膜里超流部分的质量，记作$\sigma_{\mathrm s}$。相位拧着要花的能量，就是流动的动能

$$
\frac12\sigma_{\mathrm s}\int|\vb v_{\mathrm s}|^2\,\dd A=\frac{\sigma_{\mathrm s}\hbar^2}{2m^2}\int|\nabla\theta|^2\,\dd A .
$$

温度不是 0，相位就到处起伏。问题是：离得很远的两处，相位还对得上吗？

::anchor{id="def-long-range-order"}
两处相距$r$，相位的差是${\theta(\vb r)-\theta(\vb 0)}$。对热运动取平均，如果$r$趋于无穷大时，$\expval{\cos[\theta(\vb r)-\theta(\vb 0)]}$趋于一个大于 0 的数，就说相位有长程次序（long-range order）。

读法：隔多远都大致朝一个方向，就有长程次序。为什么用$\cos$：差一整圈等于没有差，$\cos$正好分不出。

边界情况：趋于 0，只说明很远的两处对不上。它没有说近处乱不乱，也没有说是多快对不上的。

三维里，[朗道理论](lesson:physics.condensed-matter.landau-theory#def-correlation-length)那一节说过，方向的起伏按$\frac1r$变小，很远处仍然对得上。二维就不同了。

先用白话记一笔账。相位的起伏由长长短短的波叠成。波越长，拧得越缓，越便宜，热运动就把它激得越大。可是波越长，合用的波也越少。

在二维，一增一减正好抵消。每大十倍的波长，都给相位差的平方添上同样的一份。比$r$长得多的波，两处一起动，不算数。所以相位差的平方跟着$\ln r$长，慢得很，却没有上限。

::anchor{id="thm-phase-power-law"}
**定理**　无限大的平面薄膜，温度${T>0}$。能量只有相位拧着的一份${\frac{\sigma_{\mathrm s}\hbar^2}{2m^2}\int|\nabla\theta|^2\,\dd A}$，比$a$更短的起伏不计，也没有涡旋。那么$r$比$a$大得多时，$\expval{\cos[\theta(\vb r)-\theta(\vb 0)]}$和$r^{-\eta}$成正比，${\eta=\frac{m^2\kB T}{2\pi\sigma_{\mathrm s}\hbar^2}}$。

:::proof
**证明**：办法和[一维的晶体](lesson:physics.condensed-matter.phonons)第 5 题一样，把起伏拆成一道道波。取边长为$L$的一块，对边首尾相接，

$$
\theta=\sum_{\vb k}\bigl(A_{\vb k}\cos\vb k\cdot\vb r+B_{\vb k}\sin\vb k\cdot\vb r\bigr) ,
$$

$\vb k$和$-\vb k$只取一个。记${K=\frac{\sigma_{\mathrm s}\hbar^2}{m^2}}$，代进能量，每道波各管各的，一共是${\sum\frac14Kk^2L^2(A_{\vb k}^2+B_{\vb k}^2)}$。照能量均分（equipartition），每个平方项平均是$\frac12\kB T$，

$$
\expval{A_{\vb k}^2}=\expval{B_{\vb k}^2}=\frac{2\kB T}{Kk^2L^2} .
$$

相位差的平方，每道波添上${\expval{A_{\vb k}^2}(\cos\vb k\cdot\vb r-1)^2+\expval{B_{\vb k}^2}\sin^2\vb k\cdot\vb r}$，也就是${\expval{A_{\vb k}^2}\cdot2(1-\cos\vb k\cdot\vb r)}$。$L$很大时，求和换成积分。只取一半的$\vb k$，所以前面有$\frac12$：

$$
\expval{[\theta(\vb r)-\theta(\vb 0)]^2}=\frac12\int\frac{L^2\,\dd^2k}{(2\pi)^2}\cdot\frac{4\kB T}{Kk^2L^2}(1-\cos\vb k\cdot\vb r) .
$$

波长比$r$长得多的波，两处一起动，${1-\cos}$很小，不算数。波长比$r$短的，$\cos$各处有正有负，平均是 0。所以$k$大致由$\frac1r$积到$\frac1a$。一圈一圈地加，${\dd^2k=2\pi k\,\dd k}$，

$$
\expval{[\theta(\vb r)-\theta(\vb 0)]^2}\approx\frac{\kB T}{\pi K}\int_{1/r}^{1/a}\frac{\dd k}k=\frac{\kB T}{\pi K}\ln\frac ra .
$$

两头截得粗，只给它添一个和$r$无关的常数。

相位差是许多互相独立的小份相加，每份都是正态分布（normal distribution），总和$X$也是，平均是 0。这时${\expval{\cos X}=e^{-\expval{X^2}/2}}$。它的算法和[正态分布的矩母函数](lesson:math.probability.moment-generating-functions#thm-normal-mgf)一样，指数上配方，只是把$t$换成$i$。

代进去，就是$\frac ra$的${-\frac{\kB T}{2\pi K}}$次方，前面乘一个常数。
:::

读法：隔得越远，对得越差，一直差到 0，所以二维没有长程次序。可是差得极慢。比方说${\eta=0.2}$，距离每大十倍，还剩下原来的六成多。

「没有长程次序」最容易听成「乱」。下面两幅图，离得远的箭头都对不上，样子却完全不同。

![左右两幅箭头图，每幅 9 列 7 行，箭头的方向表示那里的相位。左幅标着乱的，相邻的箭头朝哪里的都有，毫无关系。右幅标着慢慢拧的，相邻的箭头几乎平行，从最左边朝右，一列一列慢慢转，到最右边已经朝左上方](arrows.svg)

左边，隔一格就认不出了，对得上的程度按$e^{-r/\xi}$变小，有一个:term[关联长度]{id="physics.condensed-matter.correlation-length"}（correlation length）$\xi$管着。右边，处处看着都很齐，只是走得远了，慢慢地偏了方向。它按$r$的一个次方变小，没有一个长度管着它。

右边画成一路朝一边拧，是为了看得清。真的起伏时左时右，合起来没有往哪边流。

右边的膜照样能超流。流动靠的是相位的梯度，近处齐，梯度就说得清。要停下来，得把一整圈一整圈的相位解开，光靠慢慢地偏，解不开。

那么膜里的原子还算共用一个状态吗？整张大膜不算，隔得远了相位对不上。可是每一小块里算，相位在那里说得清，一块接一块慢慢变过去。速度、环量两条定理，只用到圈上每一处的相位说得清、接得上，所以在膜上照样能用。

### 成对的涡旋散开了

那么膜热到什么时候才不:term[超流]{id="physics.condensed-matter.superfluidity"}？上面的定理说「没有涡旋」。把涡旋放回来，就有答案。

先看一对:term[量子涡旋]{id="physics.condensed-matter.quantized-vortex"}（quantized vortex），一条往左转，一条往右转，隔着$d$。绕着两条画一个大圈，环量是 0，所以远处几乎不动。

![左右两幅箭头图，每幅 9 列 7 行，箭头的方向表示那里的相位。左幅标着单独一条，圆点在正中间，箭头绕着它排成一圈圈，一直到边上，每个方向都有。右幅标着一正一反，一个实心圆点和一个空心圆点左右相隔两格，两点之间的箭头朝左，越往外越平行，到最外一圈大致都朝右，偏得最多的也不到四十度](pair.svg)

箭头画的是相位，不是流动的方向。左幅里，不管圈画多大，绕一圈箭头都转满一周。膜有多大，它就搅到多远。

右幅里，绕着实心点走一圈，箭头转一周。绕着空心点走一圈，箭头倒着转一周。把两个点一起围住，正好抵消。所以最外一圈的箭头大致都朝右，再往外就和没有涡旋时分不出了。

一对涡旋的流动，只铺到$d$那么远，能量约是

$$
2\cdot\frac{\sigma_{\mathrm s}\kappa^2}{4\pi}\ln\frac da .
$$

膜再大，它也不会变贵。只要$T$不是 0，热运动就会不断造出这样的小对，又让它们消掉。

单独一条就不同了。它的能量是${\frac{\sigma_{\mathrm s}\kappa^2}{4\pi}\ln\frac Ra}$，$R$是膜的大小。膜越大越贵，好像永远轮不到它。

可是它能待的地方也多。膜上每一块$a^2$都是一个去处，约有$\frac{R^2}{a^2}$处，熵（entropy）就是${\kB\ln\frac{R^2}{a^2}=2\kB\ln\frac Ra}$。巧在这里：熵也和$\ln\frac Ra$成正比。放进一条单独的涡旋，自由能（free energy）改变

$$
\Delta F=\Bigl(\frac{\sigma_{\mathrm s}\kappa^2}{4\pi}-2\kB T\Bigr)\ln\frac Ra .
$$

膜很大时，$\ln\frac Ra$想多大就多大，胜负全看括号里的正负号。冷时是正的，单独的涡旋一条也放不进来。热过

$$
\kB T=\frac{\sigma_{\mathrm s}\kappa^2}{8\pi} ,
$$

它变成负的，涡旋纷纷离开自己的伴，满膜乱跑。1973 年，科斯特利茨（Michael Kosterlitz）和索利斯（David Thouless）就写下了这一行。

涡旋满膜跑，流动为什么就停了？设膜里的液体由左往右流，左右两头的相位差着好几圈。从左头到右头画两条路，一条在涡旋上面，一条在涡旋下面。两条路合起来正好绕涡旋一圈，所以各自数出的相位差，不多不少差一整圈。

涡旋从膜的下边进来，那时每一条路都在它上面。它横穿过去，从上边出去，每一条路就都在它下面。这样一来，两头的相位差就变了一整圈。画出来见后面的几何图像。

变多还是变少，看它的转向和走的方向。变少的一种，流动慢下来，省了能量，所以总的算下来它占上风。一条一条地穿，流动很快就停了。成对的两条绑在一起，穿过去的一圈和退回来的一圈抵消，伤不着流动。

::anchor{id="def-kt-transition"}
二维的超流薄膜，冷时涡旋一正一反绑成对，流得很慢时，流动不受阻。热过某个温度，成对的散开，出现可以跑到任何远处的单个涡旋，膜就失去超流。这叫作:term[科斯特利茨-索利斯转变]{id="physics.condensed-matter.kosterlitz-thouless-transition"}（Kosterlitz–Thouless transition）。

读法：不是超流部分热光了，是涡旋松绑了。

为什么单独起一个名：平常的相变，跨过去时:term[序参量]{id="physics.condensed-matter.order-parameter"}（order parameter）由 0 变成不是 0。这里两边都没有长程次序，变的是对不上的快慢。冷的一侧按$r$的次方，热的一侧按指数。

边界情况：膜有限大时，$\ln\frac Ra$不是无穷大，转变就抹开一点。1970、1971 年，别列津斯基（Vadim Berezinskii）更早写过相近的想法，也有人把名字连起来叫 BKT。

前面的一行里，$\sigma_{\mathrm s}$是哪一个温度的？小的涡旋对混在膜里，流动时它们会跟着让一让，使$\sigma_{\mathrm s}$比没有涡旋时小。所以该用的，是大尺度上真的量得到的那个数，取在转变点上。这样一代，左右就都是量得到的东西。

::anchor{id="thm-universal-jump"}
**定理（普适的跳变，universal jump）**　氦-4 的薄膜很大，均匀，里面的涡旋一份环量一条，转变靠成对的涡旋散开发生在$T_{\mathrm c}$。那么从冷的一侧靠近$T_{\mathrm c}$时，大尺度上的超流面密度$\sigma_{\mathrm s}$满足${\frac{\sigma_{\mathrm s}}{T_{\mathrm c}}\to\frac{8\pi\kB}{\kappa^2}=\frac{2m^2\kB}{\pi\hbar^2}}$。热过$T_{\mathrm c}$，大尺度上的$\sigma_{\mathrm s}$是 0。

:::proof
**证明思路**：把$\Delta F$变号的条件解出来就是它。能量与熵的一行只是估计：它一次只放一条涡旋，没有算大的对里还套着小的对。

要算全，得从小往大，一层一层把小的对并进$\sigma_{\mathrm s}$里去，这正是[重整化群](lesson:physics.condensed-matter.real-space-renormalization)（renormalization group）的做法。1977 年，纳尔逊（David Nelson）和科斯特利茨这样算完，得到的仍是同一个式子。这一步这里不推。
:::

读法：膜由几层原子铺成，衬在什么上面，都不在式子里。只有原子的质量、普朗克常量和玻尔兹曼常量。对氦-4，

$$
\frac{\sigma_{\mathrm s}}{T_{\mathrm c}}=\frac{8\pi\times1.381\times10^{-23}}{(9.97\times10^{-8})^2}\approx3.49\times10^{-8}\,\frac{\mathrm{kg}}{\mathrm{m^2\cdot K}} .
$$

一大罐液氦里，超流部分热到转变点时慢慢减到 0。膜里不许这样。$\sigma_{\mathrm s}$减到这条线上，涡旋就散开，剩下的一下子全没了。

折成厚度看看。要在$1\,\mathrm K$还能超流，膜里每平方米至少要有$3.49\times10^{-8}\,\mathrm{kg}$的超流部分。照密度$145\,\mathrm{kg/m^3}$铺开，只有$2.4\,\text{Å}$厚，不到一层原子。

边界情况：转变点上${\eta=\frac14}$，把$\frac{\sigma_{\mathrm s}}{T_{\mathrm c}}$代进前面的式子就是。所以整个冷的一侧，$\eta$都不超过$\frac14$。

### 量到的数

桶里的涡旋，1979 年在伯克利拍到了排得整齐的照片，见第 6 题。2022 年，格勒诺布尔的人又换了一个办法，往液氦里撒冻成细屑的氢。屑粘在涡旋上，一条涡旋就成了一串竖着的珠子。

转得越快，珠串越密。他们从每分钟 1 转量起，拿间距去和费曼的规则比。格子朝哪边摆，会使看到的间距差一点，除此以外没有一个数可以调，合得上。

薄膜的数，1978 年由毕晓普（David Bishop）和雷皮（John Reppy）给出。他们把一卷塑料膜吊起来扭，卷里每一面都铺着薄薄的氦。氦里有了:term[超流]{id="physics.condensed-matter.superfluidity"}部分，这一份不跟着扭，周期便短一点。由短了多少，就读出超流部分有多少。

来回扭有快慢，转变点附近的曲线会抹开，看不到一刀切下的跳。跳掉多少，是照一套随频率变的理论，从曲线里定出来的。

他们把自己的点和另外三家用别的办法量的点画在一张图上，横轴是$T_{\mathrm c}$，纵轴是跳掉的$\sigma_{\mathrm s}$。膜厚不同，转变点从约$0.3\,\mathrm K$到约$1.9\,\mathrm K$都有。

照上面的式子，这些点该在一条过原点的直线上，每热 1 开，高$3.49\times10^{-8}\,\mathrm{kg/m^2}$，一个数也不能调。点散落在直线两旁，多数差在一两成以内。温度差了六倍，斜率没有变。

### 这些结果管到哪里

- 环量一份一份，只要求原子共用一个状态、相位说得清。液氦-4、稀薄的原子气体都行。原子先结成对的，$m$要换成一对的质量。
- 涡旋的$\ln\frac Ra$一路铺到边上，要粒子不带电才行。带电的:term[超导]{id="physics.condensed-matter.superconductivity"}体（superconductor）另有一套，见[金兹堡-朗道理论与磁通涡旋](lesson:physics.condensed-matter.ginzburg-landau)。
- 散开的办法不只管液氦膜。凡是二维、次序由一个能转整圈的角度来说的，都可能这样转变。压成一片的原子气体里也看到过。角度多一个自由会怎样，见第 7 题。

## 几何图像

![上下三条横着的膜，每条 15 列 5 行箭头，箭头的方向表示那里的相位，最左和最右的箭头都朝右。第一条，圆点在膜的下边外面，每一行箭头由左到右都转满一周。第二条，圆点在膜的正中间，上面两行由左到右转满一周，下面两行先往右上方偏，在中间回到朝右，再往右下方偏，最后又回到朝右，没有转满过一周。第三条，圆点在膜的上边外面，箭头全都朝右](crossing.svg)

三条膜是同一张膜的先后三个样子，圆点是一条涡旋。箭头仍是相位，左右两头的箭头一直没有动。

由左往右数，箭头转了几周，就是两头的相位差着几圈。涡旋进来以前，哪一行都转一周。

它走到一半，上面的两行还转一周，下面的两行偏过去又偏回来，等于没有转。它从上边出去以后，哪一行都不转，流动也就没有了。

两头的箭头动也没有动，一整圈相位却解开了。单靠慢慢地偏做不到这件事，要一条涡旋从一边穿到另一边才行。

## 例题

### 例 1　每分钟十圈的液氦

格勒诺布尔的装置里，液氦装在一根方柱形的透明管子里，截面$2\,\mathrm{cm}$见方，绕竖直的轴每分钟转 10 圈。

（1）相邻两条涡旋大约隔多远？管子里一共有多少条？

（2）离轴$0.8\,\mathrm{cm}$处，液氦平均流得多快？单看一条涡旋，离它$0.1\,\mathrm{mm}$处，它自己带出的流速是多少？两个数为什么差这么多？

**为什么想到这么做**：每平方米的条数由[费曼的规则](lesson:physics.condensed-matter.quantized-vortices#thm-vortex-density)定。每条分到的面积开平方，就是间距。第二问比较「一条」和「全体」。

**推导**：（1）${\Omega=\frac{2\pi\times10}{60}\,\mathrm{rad/s}\approx1.05\,\mathrm{rad/s}}$，

$$
n_{\mathrm v}=\frac{2\times1.05}{9.97\times10^{-8}}\,\mathrm{m^{-2}}\approx2.1\times10^7\,\mathrm{m^{-2}} .
$$

每条分到$4.8\times10^{-8}\,\mathrm{m^2}$，边长约$0.22\,\mathrm{mm}$。截面是$4\,\mathrm{cm^2}$，约有八千四百条。靠壁处另有出入，这里不计。

（2）平均的流速是${\Omega r\approx0.84\,\mathrm{cm/s}}$。一条涡旋在$0.1\,\mathrm{mm}$处是${\frac\kappa{2\pi r}\approx0.16\,\mathrm{mm/s}}$，只有前者的五十几分之一。

离轴$0.8\,\mathrm{cm}$的地方，流动不是身边那一条带出来的。圈里约四千二百条，每条都推一点，加在一起才有每秒 8 毫米多。身边的一条只在这上面添一点波纹。

所以隔远了看，它和一桶水没有分别。要看出它不是水，得看到零点几毫米以下。

### 例 2　管子越细，流得越快

两根管子，一根粗$0.1\,\mathrm{mm}$，一根粗$1\,\mu\mathrm m$，里面是接近绝对零度的液氦。设管子里能容下的最大的涡旋环，直径等于管子的粗细。环的能量用细的式子${E=\frac12\rho_{\mathrm s}\kappa^2R\bigl(\ln\frac{8R}a-\frac74\bigr)}$，${a=1\,\text{Å}}$。

（1）照涡旋环算，两根管子的界限各是多少？

（2）粗管子里，液氦以每秒 1 厘米流着，已经超过了界限。半径多小的环，放出来反而要倒贴能量？要翻过去，得先凑出多少能量？

**为什么想到这么做**：（1）就是[朗道判据](lesson:physics.condensed-matter.superfluidity#thm-landau-criterion)，$\frac EP$在最大的环上最小。（2）判据只比了头和尾。环要从小长到大，一路上每一步都得付得起，所以要看$E-vP$怎样随$R$变。

**推导**：（1）${\frac EP=\frac\kappa{2\pi R}\bigl(\ln\frac{8R}a-\frac74\bigr)}$。粗管子${R=50\,\mu\mathrm m}$，得$4.3\,\mathrm{mm/s}$。细管子${R=0.5\,\mu\mathrm m}$，得$0.28\,\mathrm{m/s}$。管子的粗细变为原来的百分之一，界限约是原来的 66 倍。

（2）跟着液体一起走着看，管壁是以速率$v$穿过液体的物体。[朗道判据](lesson:physics.condensed-matter.superfluidity#thm-landau-criterion)的证明里算过，物体放出动量$P$，动能就少掉$vP$，管壁很重，余下的一项不计。环自己要$E$，还差${E-vP}$。

前一项大致按$R$长，后一项按$R^2$长。$R$小时前一项大，要倒贴。

${v=1\,\mathrm{cm/s}}$时，${\frac EP=v}$在${R\approx20\,\mu\mathrm m}$处。比它小的环都要倒贴。坡顶处导数是 0，数值解出${R\approx10\,\mu\mathrm m}$，那里要倒贴约$250\,\mathrm{eV}$，折合近三百万开。

热运动凑不出这么多。所以粗管子里的涡旋，不是从没有到有冒出来的。多半是冷过转变点时留在壁上的旧涡旋，被流动拉长了。

量到的怎样？有人把许多家的数据画在一起。较宽的管道里，临界速度平均起来跟着这条界限走，越细越快，可是散得很开。

很小的孔里是另一种情形，约每秒 5 到 10 米，还随温度变。那里的涡旋真的是一条一条新长出来的。两种都远低于:term[旋子]{id="physics.condensed-matter.roton"}的 58。

## 常见误区

- 「:term[超流]{id="physics.condensed-matter.superfluidity"}不许打转，所以转着的桶里它停着不动。」不许打转，说的是每一小块。插满涡旋以后，绕着轴的大圈照样在流。转得很慢时是另一回事，见第 5 题。
- 「二维没有长程次序，所以薄膜是乱的，不会超流。」对不上的快慢有两种。按$r$的次方慢慢变，近处仍然很齐，膜照样超流。
- 「薄膜失去超流，是因为超流部分热到没有了。」到了转变点，超流部分还没有减到 0。涡旋一散开，剩下的才一起没了。
- 「涡旋的能量在芯子里。」每远十倍，添上的能量一样多，芯子只占一小份。所以同一条涡旋，放在大桶里更贵。
