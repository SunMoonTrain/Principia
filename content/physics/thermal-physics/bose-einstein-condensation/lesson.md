---
id: physics.thermal-physics.bose-einstein-condensation
title: |
  玻色-爱因斯坦凝聚
goal: |
  会求理想玻色气体的凝聚温度，并说明为什么要把能量最低的状态单独拿出来。
prerequisites: [physics.thermal-physics.quantum-statistics, physics.thermal-physics.density-of-states]
minutes: 124
summary: |
  理想玻色气体激发态的容量由温度、体积定，装不下的落进基态。
status: reviewed
---

## 这一节要回答的问题

1995 年，人们用磁场托住一团稀薄的铷原子，冷到一千万分之一开上下。原子在这样的磁阱里来回振动，每秒约一百次。它的能级一级一级分开，最低两级的能量差折合成:term[温度]{id="physics.thermal-physics.temperature"}（temperature），只有几个十亿分之一开。

照:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}（Boltzmann distribution），原子该摊在近万个状态上，最低的那个只分到约万分之一。照片拍出来，却有一大半原子挤在这一个状态里。:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）的能量明明是级差的二十来倍，原子为什么不摊开？

## 讲解

### 往下冷，化学势往上爬

先认一认这种原子。铷-87 原子有 37 个质子、50 个中子、37 个电子，一共 124 个费米子（fermion）。[个数是偶数](lesson:physics.quantum-mechanics.identical-particles#def-spin-statistics)，整个原子是玻色子（boson）。

把一个原子当成一个粒子，那一节列了两个条件，这里都满足。原子彼此隔着几百纳米，自身还不到一纳米。碰撞的能量又太小，远不够把里面激发起来。

所以它们合:term[玻色-爱因斯坦分布]{id="physics.thermal-physics.bose-einstein-distribution"}（Bose–Einstein distribution）。[那条定理](lesson:physics.thermal-physics.quantum-statistics#thm-bose-einstein)有几个条件。

粒子之间的作用不计，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），${T>0}$。:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）$\mu$低于每一个单粒子状态的能量。这时能量是$\varepsilon$的一个状态，平均占的个数是

$$
\langle n\rangle=\frac1{e^{(\varepsilon-\mu)/\kB T}-1} .
$$

原子的总数$N$是固定的，[$\mu$由它来定](lesson:physics.thermal-physics.quantum-statistics#thm-mu-from-number)。现在把气体往下冷，看$\mu$怎样变。

先让$\mu$不动，只降:term[温度]{id="physics.thermal-physics.temperature"}。每个状态的$\frac{\varepsilon-\mu}{\kB T}$都变大，$\langle n\rangle$都变小，加起来就不够$N$个了。要凑回$N$，$\mu$只好升高。

可是$\mu$有一条越不过去的线，就是最低的状态的能量$\varepsilon_0$。它越爬越近，总到不了。

盯住别的状态，它们的能量都比$\varepsilon_0$高。能量是$\varepsilon_s$的那个，因为${\mu<\varepsilon_0}$，总有

$$
\langle n_s\rangle<\frac1{e^{(\varepsilon_s-\varepsilon_0)/\kB T}-1} .
$$

右边没有$\mu$，也没有$N$。温度一定，每个状态至多装多少，就是一个定死的数。

只有最低的那个没有上限。$\mu$离$\varepsilon_0$越近，它占得越多，要多少有多少。

::anchor{id="def-condensation-excited-states"}
作用不计的一种粒子，能量最低的单粒子状态叫作基态（ground state），平均占的个数记作$N_0$。其余的单粒子状态合起来，叫作激发态（excited state），平均占的总个数记作$N_{\text{激}}$。

读法：把全部状态分成两堆，一堆只有一个，另一堆是剩下的全部。

为什么这样分：上面看到，后一堆的每一个都有上限，前一堆没有。

边界情况：最低的能级要是有几个状态，就都算前一堆。下面的箱和阱里，最低的都只有一个。

剩下的问题是：把激发态的上限全加起来，是有限的，还是无穷大？

### 激发态至多装多少

::anchor{id="thm-excited-capacity"}
**定理（激发态的容量）**　设一只长方体的箱子，体积是$V$，墙无限高，里面没有外力。箱里有一种全同的玻色子，内部只有一个状态，作用不计，速率远小于光速，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，:term[温度]{id="physics.thermal-physics.temperature"}是$T$，${T>0}$。三条边长短差不多，都比:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}（thermal wavelength）$\lambda_{\mathrm{th}}$长得多。那么每个激发态平均占的个数，都有一个和总数无关的上限，这些上限加起来就是激发态的容量，记作$N_{\text{激}}^{\max}$，${N_{\text{激}}^{\max}\approx2.612\,\frac V{\lambda_{\mathrm{th}}^3}}$，不论箱里一共有多少个粒子，激发态平均占的总个数都不超过它。

:::proof
**证明**：前面推过，能量是$\varepsilon_s$的激发态，上限是$\frac1{e^{(\varepsilon_s-\varepsilon_0)/\kB T}-1}$，和总数无关。剩下的是把它们加起来。箱子很宽，$\varepsilon_0$和$\kB T$比几乎是 0，能量就从它算起。

再用:term[态密度]{id="physics.thermal-physics.density-of-states"}（density of states）把求和换成积分。这一步靠不靠得住，下一小节再查。[箱里粒子的态密度](lesson:physics.thermal-physics.density-of-states#thm-dos-particle)和$\sqrt\varepsilon$成正比，令${x=\frac\varepsilon{\kB T}}$，

$$
N_{\text{激}}^{\max}\approx\int_0^\infty\frac{g(\varepsilon)\,\dd\varepsilon}{e^{\varepsilon/\kB T}-1}=\frac V{4\pi^2}\Bigl(\frac{2m\kB T}{\hbar^2}\Bigr)^{3/2}\int_0^\infty\frac{\sqrt x}{e^x-1}\,\dd x .
$$

积分展开来算。几何级数（geometric series）取前$M$项，剩下的写在后面：

$$
\frac1{e^x-1}=e^{-x}+e^{-2x}+\cdots+e^{-Mx}+\frac{e^{-Mx}}{e^x-1} .
$$

第$n$项乘上$\sqrt x$来积分。令${x=\frac{t^2}n}$，分部积分一次，再用高斯积分（Gaussian integral），

$$
\int_0^\infty\sqrt x\,e^{-nx}\,\dd x=\frac2{n^{3/2}}\int_0^\infty t^2e^{-t^2}\,\dd t=\frac{\sqrt\pi}{2n^{3/2}} .
$$

剩下的一项是正的。因为${e^x-1\ge x}$，它的积分不超过

$$
\int_0^\infty\frac{e^{-Mx}}{\sqrt x}\,\dd x=\sqrt{\frac\pi M} .
$$

$M$越大，它越靠近 0。各项又都是正的，前$M$项的和一路增大，正好逼近整个积分。所以可以一项一项地积，

$$
\int_0^\infty\frac{\sqrt x}{e^x-1}\,\dd x=\frac{\sqrt\pi}2\Bigl(1+\frac1{2^{3/2}}+\frac1{3^{3/2}}+\cdots\Bigr)\approx\frac{\sqrt\pi}2\times2.612 .
$$

最后理一理系数。${\hbar=\frac h{2\pi}}$，${\frac{2m\kB T}{\hbar^2}=4\pi\cdot\frac{2\pi m\kB T}{h^2}=\frac{4\pi}{\lambda_{\mathrm{th}}^2}}$，所以

$$
\frac V{4\pi^2}\cdot\frac{(4\pi)^{3/2}}{\lambda_{\mathrm{th}}^3}\cdot\frac{\sqrt\pi}2=\frac V{\lambda_{\mathrm{th}}^3} .
$$

乘上 2.612，就是结论。
:::

读法：把箱子切成边长一个热波长的小格，激发态平均每格至多装 2.6 个。越冷，热波长越长，格子越少，装得下的也越少。容量和$T^{3/2}$成正比。

这个上限里没有粒子的总数。往箱里再加原子，激发态并不会因此多装。

边界情况：

- 内部有$w$个能量一样的状态时，每个内部状态各有一份这么大的容量，合起来是$w$倍。
- 有一条边特别长时，沿这个方向有许多级挨得极近，每级都能装很多，这个式子就不准。所以要三条边差不多。
- 费米子没有这样的上限。它的$\mu$可以一直升高，总有更高的状态可填。

### 为什么要把最低的状态单独拿出来

现在有两句话，像是对不上。

[由粒子数定$\mu$的定理](lesson:physics.thermal-physics.quantum-statistics#thm-mu-from-number)说，任给一个$N$，总有一个$\mu$合得上。可是照上面的积分，${\mu\le\varepsilon_0}$时加不过$2.612\frac V{\lambda_{\mathrm{th}}^3}$个。箱里的原子比这还多时，积分式子里没有$\mu$合得上。

爱因斯坦 1925 年的论文用的是积分。1927 年，乌伦贝克（George Uhlenbeck）质疑过它：逐个状态去加，总凑得够$N$个，哪有什么装不下？

没有错的是求和。定理说的是逐个状态去加，最低的状态也在里面。积分把它丢了。这件事分三句说。

第一，换成积分时丢了它。$g(\varepsilon)$和$\sqrt\varepsilon$成正比，在能量为 0 处是 0，等于说那里没有状态。[态密度那一节](lesson:physics.thermal-physics.density-of-states#def-density-of-states)提醒过：积分看不见单独一个状态，要把它另外加上。平时丢了它不要紧，它平均只占几个、几十个，总数却有上千万个。

第二，凝聚时，它占的份额不能再不计。$N_0$很大时，${\varepsilon_0-\mu}$一定比$\kB T$小得多，由分布的式子，

$$
N_0\approx\frac{\kB T}{\varepsilon_0-\mu},\qquad\varepsilon_0-\mu\approx\frac{\kB T}{N_0} .
$$

$\mu$只要爬到离$\varepsilon_0$这么近的地方，这一个状态就装下$N_0$个，可以是总数的一大半。漏掉它，账当然对不上。

第三，别的低能级不用单独拿。它们也装得多，但是有上限，和总数比仍是极小的一份。拿边长为$L$的立方箱来估。

由[势箱的能级](lesson:physics.quantum-mechanics.three-dimensional-box#thm-box-levels)，第一激发能级比基态高${\Delta=\frac{3h^2}{8mL^2}}$，也就是$\frac{3\pi}4\cdot\frac{\lambda_{\mathrm{th}}^2}{L^2}$个$\kB T$。${e^x-1>x}$，所以那里每个状态至多装

$$
\frac{\kB T}\Delta=\frac{4L^2}{3\pi\lambda_{\mathrm{th}}^2}
$$

个。激发态装不下全部粒子时，${N>2.612\frac{L^3}{\lambda_{\mathrm{th}}^3}}$，也就是${\frac{L^2}{\lambda_{\mathrm{th}}^2}<\bigl(\frac N{2.612}\bigr)^{2/3}}$。所以它不超过约$0.22N^{2/3}$个，更高的状态装得更少。

$N$是一千万时，这至多是一万个，占千分之一。$N$再变成一千倍，占的份额又降到十分之一。

低处的几级合起来，也只是几份$N^{2/3}$。要凑够总数的一个固定比例，得加上极多个状态。那时能量已经和$\kB T$同一个量级，积分在那里准得很。

所以积分照旧管用，只补一个$N_0$就行。这一步的证明见第 6 题第（1）问。

拿一个实在的例子看。边长$100\,\mu\mathrm m$的立方箱里有一千万个铷-87 原子，下面的数都是逐个状态求和、不用积分算的。照积分的式子，激发态的容量在约$86\,\mathrm{nK}$时正好等于$N$，这个:term[温度]{id="physics.thermal-physics.temperature"}记作$T_{\mathrm c}$。

| $\frac T{T_{\mathrm c}}$ | 基态装几个 | 第一激发能级，每个状态装几个 |
| --- | --- | --- |
| 2 | 2.0 | 2.0 |
| 1.2 | 30 | 30 |
| 0.8 | $3.1\times10^6$ | $8.3\times10^3$ |
| 0.5 | $6.6\times10^6$ | $5.2\times10^3$ |

前两行里，基态没有什么特别，和邻居一样。后两行，它忽然是邻居的几百倍、上千倍。激发态装得下的越来越少，多出来的都到了它那里。

### 凝聚温度

::anchor{id="def-bose-einstein-condensation"}
大量全同的玻色子处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，如果有一个单粒子状态平均占的个数和总数同一个量级，就说发生了:term[玻色-爱因斯坦凝聚]{id="physics.thermal-physics.bose-einstein-condensation"}（Bose–Einstein condensation）。「同一个量级」是说，让粒子越来越多而:term[温度]{id="physics.thermal-physics.temperature"}、密度不变，这个状态占的比例也不趋于 0。占着这个状态的那些粒子，合起来叫凝聚体（Bose–Einstein condensate）。

读法：几十万、几百万个状态随便占，却有一大份粒子落在同一个里。

为什么要说「越来越多」：个数很少时，比例谈不上有意义。三个粒子里有一个在基态，就已经占了三成。

边界情况：

- 冷到$\kB T$比最低两级的间隔小得多时，各选各的粒子也几乎都挤在最低一级，不必是玻色子的数法。温度不变，箱子一放大，间隔变小，它们占的比例就掉下去。这不算凝聚。
- 激光里也有大量光子在同一个状态，可是它靠外面不断供能，不在平衡态，这里也不算。

对箱里的气体，激发态装不下时就凝聚。装得下和装不下的分界，由容量等于$N$来定。

::anchor{id="thm-condensation-temperature"}
**定理**　设体积为$V$、三条边长短差不多的长方体箱里，有$N$个全同的玻色子，质量是$m$，内部只有一个状态，作用不计，没有外力，速率远小于光速，处在平衡态，$N$很大。记${T_{\mathrm c}=\frac{h^2}{2\pi m\kB}\Bigl(\frac N{2.612V}\Bigr)^{2/3}}$，叫作:term[凝聚温度]{id="physics.thermal-physics.condensation-temperature"}（condensation temperature），这时${\frac NV\lambda_{\mathrm{th}}^3=2.612}$。那么基态占的比例$\frac{N_0}N$，在${0<T<T_{\mathrm c}}$时约是${1-\Bigl(\frac T{T_{\mathrm c}}\Bigr)^{3/2}}$，在${T>T_{\mathrm c}}$时几乎是 0。密度、$\frac T{T_{\mathrm c}}$和箱子的形状不变，让$N$趋于无穷，误差趋于 0。

:::proof
**证明思路**：容量和$T^{3/2}$成正比，在$T_{\mathrm c}$处正好是$N$。所以${N_{\text{激}}^{\max}\approx N\bigl(\frac T{T_{\mathrm c}}\bigr)^{3/2}}$。

${T<T_{\mathrm c}}$时，激发态不超过这个数，余下的只能在基态。于是$N_0$和$N$同一个量级。$\mu$只比$\varepsilon_0$低约$\frac{\kB T}{N_0}$。

第一激发能级比基态高出的$\Delta$和$\frac{\kB T}{N^{2/3}}$同一个量级，比它大得多。所以对每个激发态来说，$\mu$已经等于$\varepsilon_0$，装到了上限。${N_0\approx N-N_{\text{激}}^{\max}}$，就是要证的。

${T>T_{\mathrm c}}$时，容量比$N$大。积分式子里就有一个$\mu$合得上，它比$\varepsilon_0$低出$\kB T$的一个固定的比例。基态只占有限的几个，除以$N$趋于 0。
:::

读法：先看容量剩几成，余下的全是凝聚体。温度趋于 0，凝聚体的比例趋于 1。

$T_{\mathrm c}$只看密度和质量。粒子越密、越轻，凝聚得越早，也就是在越高的温度。

拿:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}来说更直白。每个原子平均占体积$\frac VN$，间距是它的立方根。$T_{\mathrm c}$处，热波长约是间距的 1.4 倍。

[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)第 1 题算过一千万分之一开的铷原子。它的热波长约是$592\,\mathrm{nm}$，追上了原子的间距。那里问「这时会发生什么」，答案是：热波长再长一些，比间距长出几成时，气体就凝聚。

边界情况：两段式子在$T_{\mathrm c}$接成一个尖角，这只在$N$趋于无穷时才有。$N$有限时，$N_0$是逐个状态加出来的，随温度平滑地变，没有真正的突变。

差多少，看原子有多少。上面表里那只箱子，式子和逐个求和差不到 4 个百分点，$T_{\mathrm c}$处差得最多。

一千个原子的磁阱（三个方向一样松紧）就差得多。降到$0.9T_{\mathrm c}$，基态只占 9%，后面的极限式子却说 27%。换成一百万个原子，是 25%。原子越多，拐弯越急。

乌伦贝克后来也接受了：突变要到这个极限里才看得见。

还有一笔旧账。用粒子数会变的算法代替总数固定的气体，[要求没有哪个状态独自装走可观的一份](lesson:physics.thermal-physics.quantum-statistics#thm-mu-from-number)。凝聚以后，基态正好装走了可观的一份，这个条件不成立了。

照[占据数的起伏](lesson:physics.thermal-physics.quantum-statistics#thm-occupation-fluctuation)来算，基态个数的标准差（standard deviation）和$N_0$自己差不多大。总数也就跟着大起大落。

真实的气体总数固定，没有这样的起伏。那么上面的平均数还能用吗？

能用。换一个角度：只拿激发态当系统，基态当它的:term[粒子库]{id="physics.thermal-physics.particle-reservoir"}（particle reservoir）。基态里原子极多，拿走或者放回一个，要付的能量都是$\varepsilon_0$，正像一个${\mu=\varepsilon_0}$的粒子库。

所以激发态照旧装到上限，$N_0$是总数减去它。这里只说道理，不细证。

要记住的是：$N_0$的平均数，可以照前面的式子算。它的起伏，不能照占据数的起伏那条定理算，那里的总数是会变的。

### 不是冷到只剩一级

凝聚常被说成「太冷了，原子只好待在最低一级」。照前面的数看，差得很远。

在$T_{\mathrm c}$处，$\frac{\kB T_{\mathrm c}}\Delta$约是$0.22N^{2/3}$。一千万个原子，它约是一万。原子完全有能量待在上面的许多级里。

例子里的箱子，最低两级只差$8\,\mathrm{pK}$，就是千亿分之一开都不到。$T_{\mathrm c}$却有$86\,\mathrm{nK}$。

逼原子下来的不是缺能量，是数法。能量从基态算起，激发态里已经有$M$个原子，再添一个。先用粗略的数法：[编了号，再除以$M!$](lesson:physics.thermal-physics.ideal-gas-partition-function#thm-ideal-gas-partition)。激发态的份量由$\frac{Z_1^M}{M!}$变成$\frac{Z_1^{M+1}}{(M+1)!}$，约乘上$\frac{Z_1}M$。

$Z_1$就是格子的个数$\frac V{\lambda_{\mathrm{th}}^3}$。$M$比它小，这一步使份量变大。$M$超过它，份量反倒变小。

把这个原子放进基态呢？那里不管有几个，都只算一种:term[微观态]{id="physics.thermal-physics.microstate"}（microstate），能量也不添，份量不变。所以激发态装到格子数上下，再添就不如放进基态。粗略的数法给出每格 1 个，准确的是 2.612 个。

照开头的算法，每个原子各选各的状态，和别人无关。那等于给原子编了号。这时从基态送一个上去，挑哪一个都算不同的情形。

一共$N$个原子，基态里还有${N-M}$个，就有${N-M}$种挑法。先送谁、后送谁不算不同，仍要除以$M$。所以份量约乘上$\frac{(N-M)Z_1}M$，不是$\frac{Z_1}M$。

基态里的个数只要比$\frac M{Z_1}$多，再送一个上去，份量就变大。送到最后，基态平均只剩总数的约$\frac1{Z_1}$。

差错出在基态的那一份。基态里的原子没有分别，挑哪一个送上去，得到的都是同一个微观态，不该算成${N-M}$种。整个再除以$N!$也救不回来。不论几个在上面，除的都是同一个数，谁多谁少一点没有变。

### 压不出压强

${T<T_{\mathrm c}}$的气体有一个怪脾气：:term[温度]{id="physics.thermal-physics.temperature"}不变时压缩它，压强不升。

凝聚体的能量几乎是 0，:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）$U$全在激发态里。激发态已经装满，每单位体积里有多少原子、能量怎样分，都只由温度定。所以$\frac UV$只和温度有关。

动能的气体又有${pV=\frac23U}$，见[费米-狄拉克分布与玻色-爱因斯坦分布](lesson:physics.thermal-physics.quantum-statistics)第 5 题第（3）问。所以压强$p$也只和温度有关，和体积、和原子的个数都无关。

温度不变时把体积压小，容量跟着变小。多出来的原子落进基态，不再出力，压强就不变。准确的式子见第 5 题。

照这样说，推活塞做的功，抵的全是激发态里那些原子的压强。凝聚体自己几乎没有压强，压成多小都行。

这是不计作用才有的假象。真实的铷原子靠近了互相排斥，凝聚体自己也有压强，靠它撑住大小。

反过来，锂-7 的原子在通常情形下互相吸引。它的凝聚体里，原子多过一定个数就会塌下去。

### 平面上的箱子装得下任意多

激发态的上限是有限的，靠的是什么？再看那个积分。$x$很小时，$\frac1{e^x-1}$约是$\frac1x$，很大。幸亏$g(\varepsilon)$在那里很小，乘起来是$\frac1{\sqrt x}$，积分收敛（convergent）。

低处的状态多一些，就可能收不住。二维的箱子正是这样。

::anchor{id="thm-no-2d-condensation"}
**定理（匀强的二维箱不凝聚）**　设边长为$L$的正方形箱里有$N$个全同的玻色子，内部只有一个状态，作用不计，没有外力，速率远小于光速，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}。取定:term[温度]{id="physics.thermal-physics.temperature"}${T>0}$和每单位面积的个数$\frac N{L^2}$，让$L$趋于无穷。那么基态平均占的个数趋于一个有限的数${e^{N\lambda_{\mathrm{th}}^2/L^2}-1}$，占总数的比例趋于 0，不发生:term[玻色-爱因斯坦凝聚]{id="physics.thermal-physics.bose-einstein-condensation"}。粒子关在一维的线段里、每单位长度的个数取定时，也不凝聚。

:::proof
**证明**：二维的:term[态密度]{id="physics.thermal-physics.density-of-states"}是常数，见[态密度](lesson:physics.thermal-physics.density-of-states)第 4 题。内部只有一个状态时，它是$\frac{mL^2}{2\pi\hbar^2}$，乘上$\kB T$正好是$\frac{L^2}{\lambda_{\mathrm{th}}^2}$。记${z=e^{(\mu-\varepsilon_0)/\kB T}}$，

$$
N\approx\frac{L^2}{\lambda_{\mathrm{th}}^2}\int_0^\infty\frac{\dd x}{e^x/z-1}=-\frac{L^2}{\lambda_{\mathrm{th}}^2}\ln(1-z) .
$$

积分算得出来，是因为被积的数正好是$\ln(1-ze^{-x})$对$x$的导数。

$z$从 0 升到 1，右边从 0 升到无穷大。所以任给一个$\frac N{L^2}$，都有一个比 1 小的$z$合得上，它和$L$无关。基态占的个数是${\frac z{1-z}=e^{N\lambda_{\mathrm{th}}^2/L^2}-1}$，是有限的。$N$却趋于无穷。

前面说过，换成积分会丢掉最低的状态，这里为什么不要紧？$z$比 1 小，又和$L$无关，每个状态至多占$\frac z{1-z}$个。丢掉一个状态，只差这么几个，和$N$比可以不计。

$L$越大，能级又挨得越近，相邻的状态占的个数几乎一样，求和就越来越接近积分。所以逐个状态去加定出的$z$，也趋于积分给出的这个值。

一维的$g(\varepsilon)$和$\frac1{\sqrt\varepsilon}$成正比，低处的状态更多。$z$趋于 1 时，积分同样趋于无穷大，后面的话照旧成立。
:::

读法：平面上，低能量的状态太多，激发态有多少装多少。没有谁装不下，也就没有谁被挤到基态。

边界情况：说的是无穷大的箱、${T>0}$、不计作用。三样少了一样，结论就要另看。

有限的平面箱里，基态照样能占一大份。取${\frac{N\lambda_{\mathrm{th}}^2}{L^2}=10}$，逐个状态去加。一万个原子时，基态占 42%，十万个时占 21%，一百万个时占 4%。箱子越大，这一份越淡。

真实的原子有作用，二维的气体[还会有另一种转变](lesson:physics.condensed-matter.quantized-vortices)，这里不讲。

### 磁阱里的气体

1995 年的原子不在箱子里，在磁阱里。阱底附近，势能近似是

$$
V(\vb r)=\tfrac12m\bigl(\omega_x^2x^2+\omega_y^2y^2+\omega_z^2z^2\bigr),
$$

沿三个方向各是一个[谐振子](lesson:physics.quantum-mechanics.oscillator-ladder#thm-oscillator-levels)（harmonic oscillator）。

和势箱一样，三个方向各取一个定态（stationary state），波函数（wave function）相乘，能量相加。这样得到的状态有没有漏，这里不证。从最低的状态算起，能量是${\hbar(\omega_xn_x+\omega_yn_y+\omega_zn_z)}$，三个编号都从 0 起。

::anchor{id="thm-trap-condensation"}
**定理（谐振子阱里的凝聚）**　设$N$个全同的玻色子，内部只有一个状态，作用不计，速率远小于光速，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}，关在上面这样的三维谐振子阱里。三个角频率的几何平均记作${\bar\omega=(\omega_x\omega_y\omega_z)^{1/3}}$，$N$很大，使${N^{1/3}\hbar\bar\omega}$比$\hbar\omega_x$、$\hbar\omega_y$、$\hbar\omega_z$都大得多。各个激发态平均占的个数的上限加起来，是激发态的容量，它正好等于$N$的:term[温度]{id="physics.thermal-physics.temperature"}叫作:term[凝聚温度]{id="physics.thermal-physics.condensation-temperature"}，记作$T_{\mathrm c}$。那么${\kB T_{\mathrm c}\approx\hbar\bar\omega\Bigl(\frac N{1.202}\Bigr)^{1/3}\approx0.941\,\hbar\bar\omega N^{1/3}}$，基态占的比例$\frac{N_0}N$，在${0<T<T_{\mathrm c}}$时约是${1-\Bigl(\frac T{T_{\mathrm c}}\Bigr)^3}$，在${T>T_{\mathrm c}}$时几乎是 0。

:::proof
**证明思路**：先数状态。

能量不超过$\varepsilon$的编号，都落在一个四面体（tetrahedron）里。它的三条直角边长是$\frac\varepsilon{\hbar\omega_x}$、$\frac\varepsilon{\hbar\omega_y}$、$\frac\varepsilon{\hbar\omega_z}$。每个编号配一个体积是 1 的小方格，个数约等于体积$\frac{\varepsilon^3}{6(\hbar\bar\omega)^3}$。求导就是:term[态密度]{id="physics.thermal-physics.density-of-states"}：

$$
g(\varepsilon)=\frac{\varepsilon^2}{2(\hbar\bar\omega)^3} .
$$

和箱子一样，把每个激发态的上限加起来，

$$
N_{\text{激}}^{\max}\approx\frac12\Bigl(\frac{\kB T}{\hbar\bar\omega}\Bigr)^3\int_0^\infty\frac{x^2}{e^x-1}\,\dd x .
$$

照样一项一项地积，第$n$项给出$\frac2{n^3}$，积分是${2\bigl(1+\frac1{2^3}+\frac1{3^3}+\cdots\bigr)\approx2\times1.202}$。所以容量是$1.202\bigl(\frac{\kB T}{\hbar\bar\omega}\bigr)^3$，和$T^3$成正比。它等于$N$的温度就是$T_{\mathrm c}$。

三个方向松紧差不多时，第一激发能级的每个状态，至多装$N^{1/3}$的量级，占的份额也趋于 0。低处的许多级合起来也是这样，算法见第 6 题第（3）问。其余和箱子的推导相同。
:::

读法：阱越紧、原子越多，$T_{\mathrm c}$越高。原子变为一千倍，$T_{\mathrm c}$也只变为 10 倍。

阱里的密度处处不同。凝聚的定义里说的「密度不变」，在这里是取定$N\bar\omega^3$。原子越多，阱放得越松，$T_{\mathrm c}$就不变，冷到$T_{\mathrm c}$时阱心的密度也不变。

凝聚以后，阱心就不同了。凝聚体挤在那里的一小块。不计作用时，温度不变，照这样越放越大，那一块会越来越密。

阱和箱有三处不同：

- 容量的幂不同，一个是$T^{3/2}$，一个是$T^3$。刚冷过$T_{\mathrm c}$时，阱里的凝聚体涨得更快。
- 箱里的凝聚体铺满整个箱子，和别的原子混在一处。阱里的不同，基态只铺开约一个[特征长度](lesson:physics.quantum-mechanics.oscillator-ladder#def-oscillator-length)，热的原子铺得宽得多。所以照片上，阱心会冒出一个尖峰。
- 平面的阱里可以凝聚。二维的谐振子阱，$g(\varepsilon)$和$\varepsilon$成正比，低处的状态少，积分收敛。所以不能只说「二维不凝聚」，要连着「匀强的箱」一起说。

### 这套算法管到哪里

上面的每一条都不计原子之间的作用。真实的东西差多远，分开来看。

- 稀薄的铷、钠气体很合用。在磁阱里，排斥使$T_{\mathrm c}$低百分之几。它对凝聚体的大小影响却大，十万、百万个原子的凝聚体，常被撑到理想的几倍宽。
- 液氦-4 里，原子一个挨着一个，作用太强。这里的式子只能拿来估一估量级，见第 7 题和[超流](lesson:physics.condensed-matter.superfluidity)。
- 空腔里的光子（photon）也是玻色子，却不这样凝聚。它们的个数不守恒，[$\mu$总是 0](lesson:physics.thermal-physics.photon-gas#thm-photon-thermodynamics)。冷下去时，多余的光子被腔壁吸收，不会攒到能量最低的状态里。2010 年，波恩的一个组设法让光子的个数几乎不变，才看到光子的凝聚。

还有一件事。这么冷的铷，真正的:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}是一块固体。气体太稀，三个原子碰到一起才结得成分子，这种机会很少，所以能撑上几十秒。这段时间里，气体自己已经达到平衡，讲解说的是这个。

## 几何图像

![三列图，上面一排是激发态的架子，下面一排是最低的状态。架子的高表示容量，蓝色的高表示装了多少原子，同一个比例尺，原子总数是 100。左列标着 T 等于 1.5 倍凝聚温度：架子高 184，蓝色到 100，上面空着一截，写着还有空位，最低的状态里空着。中列标着 T 等于凝聚温度：架子高 100，写着正好装满，最低的状态里空着。右列标着 T 等于 0.4 倍凝聚温度：架子高 25，装满了，写着只剩这么高，最低的状态里堆着 75 高的蓝色，写着装不下的落到这里。最低的状态画成上面敞口的盒子](capacity-shelves.svg)

箱里原子的总数不变，越往右越冷。架子按$T^{3/2}$缩小，蓝色的总高在三列里都相同。最低的状态画成敞口的，因为它没有上限。左、中两列里，最低的状态也有原子，只是太少，画不出来。

:::anim{component="function-plot"}
range: { x: [0, 1.5], y: [0, 1.1] }
functions:
  - expr: "max(0, 1 - max(x, 0)^1.5)"
    label: |
      匀强的箱
  - expr: "max(0, 1 - max(x, 0)^3)"
    label: |
      谐振子阱
:::

横轴（图上写作 x）是$\frac T{T_{\mathrm c}}$，纵轴（图上写作 y）是$\frac{N_0}N$，都取$N$趋于无穷。两条线各用自己的:term[凝聚温度]{id="physics.thermal-physics.condensation-temperature"}。在 1 处，两条都有一个尖角。阱的那一条拐得更陡，中间一直在上面。

## 例题

### 例 1　一百万个铷原子

一百万个铷-87 原子关在磁阱里，内部状态全都相同，作用不计。三个方向振动频率的几何平均是$100\,\mathrm{Hz}$。一个原子的质量是$1.443\times10^{-25}\,\mathrm{kg}$。

（1）冷到多少开始凝聚？（2）它是能级间隔的几倍，间隔按$\hbar\bar\omega$算？（3）这时阱心的原子有多密，和室温的空气比呢？

**为什么想到这么做**：前两问直接用阱的定理。第三问里密度处处不同，箱子的定理不能整个套上去。可是阱很宽缓，可以在阱心切出一小块。它的边长比:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}长得多，里面的势能又几乎不变，就像一只匀强的小箱。

**推导**：（1）间隔折合成:term[温度]{id="physics.thermal-physics.temperature"}，

$$
\frac{\hbar\bar\omega}{\kB}=\frac{6.626\times10^{-34}\times100}{1.381\times10^{-23}}\,\mathrm K\approx4.798\,\mathrm{nK} .
$$

$N^{1/3}$正好是 100。系数多取一位，${T_{\mathrm c}\approx0.9405\times100\times4.798\,\mathrm{nK}\approx451\,\mathrm{nK}}$。

（2）倍数是${0.941N^{1/3}\approx94}$。

（3）在$T_{\mathrm c}$处，:term[化学势]{id="physics.thermal-physics.chemical-potential"}正好爬到阱底的能量。对阱心的小箱来说，激发态恰好装满，密度就是$\frac{2.612}{\lambda_{\mathrm{th}}^3}$。这时热波长约是$279\,\mathrm{nm}$，

$$
\frac{2.612}{(2.79\times10^{-7}\,\mathrm m)^3}\approx1.2\times10^{20}\,\mathrm{m^{-3}} .
$$

室温、1 标准大气压（standard atmosphere）的空气，每立方米约$2.4\times10^{25}$个分子，是它的二十万倍。

切小箱站不站得住？这时热的原子铺开的宽度约是${\sqrt{\frac{\kB T}m}\cdot\frac1{\bar\omega}\approx10\,\mu\mathrm m}$，是热波长的三十多倍。所以中间能切出这样的一块，只是个不差的近似。

九十多倍说的是，原子凝聚时离「只够占最低一级」还早得很。密度说的是另一件事：要凝聚，不必把气体压得多密。密度只有空气的二十万分之一，够冷就行。也正因为稀，原子才没有先结成固体。

### 例 2　从照片量出凝聚了几成

怎样知道原子凝聚了？1995 年 6 月，康奈尔（Eric Cornell）和维曼（Carl Wieman）的组关掉磁阱，让铷原子团飞散开，再拍下影子。几个月后，克特勒（Wolfgang Ketterle）的组用钠原子也做到了。三人得了 2001 年的诺贝尔物理学奖。

设用例 1 的那只阱、那一百万个原子。关掉阱，过$25.0\,\mathrm{ms}$拍照。照片上有宽宽的一团，中间冒着一个窄的尖峰。

宽的一团，外缘的亮度按$e^{-x^2/(2s^2)}$减弱，${s=140\,\mu\mathrm m}$。数一数，尖峰里约有五成八的原子。这些数是设的。

原子原来多冷？理论说几成凝聚了？照匀强箱的式子算又是几成？

**为什么想到这么做**：外缘的原子是阱里跑得最快的那些。它们的能量比:term[化学势]{id="physics.thermal-physics.chemical-potential"}高出许多个$\kB T$，[两种数法没有分别](lesson:physics.thermal-physics.quantum-statistics#thm-classical-limit)，合:term[玻尔兹曼分布]{id="physics.thermal-physics.boltzmann-distribution"}。所以由外缘就能读出:term[温度]{id="physics.thermal-physics.temperature"}。

**推导**：动量沿$x$的分量是$p_x$的原子，份量和$e^{-p_x^2/(2m\kB T)}$成正比。飞了时间$t$，它到了${x=\frac{p_xt}m}$处，原来在阱里的位置只差十来微米，略去。代进去，亮度和$e^{-mx^2/(2\kB Tt^2)}$成正比，所以${s=t\sqrt{\frac{\kB T}m}}$，

$$
T=\frac m{\kB}\Bigl(\frac st\Bigr)^2=\frac{1.443\times10^{-25}}{1.381\times10^{-23}}\times(5.60\times10^{-3})^2\,\mathrm K\approx328\,\mathrm{nK} .
$$

${\frac T{T_{\mathrm c}}=\frac{328}{451}\approx0.727}$。阱里凝聚的比例是${1-0.727^3\approx0.62}$。照匀强箱的式子，是${1-0.727^{3/2}\approx0.38}$。

数出来的五成八，和阱的式子相近，和箱的差得远。少的几个百分点，正是有限个原子和原子之间的排斥会带来的那种偏差。

尖峰还有一个记号。三个方向松紧不同的阱，热的一团飞开以后仍是圆的，因为它的动量朝各个方向一样。凝聚体的原子处在同一个状态。阱紧的方向，波函数窄，由[不确定关系](lesson:physics.quantum-mechanics.uncertainty-wave-packets#thm-uncertainty)（uncertainty relation），动量的范围就大。

所以在阱里扁的方向，飞开以后反而长。1995 年的照片上看到了这种样子，单靠「冷」解释不了它。

## 常见误区

- 「凝聚就是气体变成了液体。」

  名字像，事情不同。变成液体，是原子靠吸引聚成密的一团。凝聚的原子仍是稀薄的气体，箱里的凝聚体还和别的原子占着同一片地方。它们聚在一个状态里，不是聚在一处。
- 「凝聚以后，原子都停在同一点上不动了。」

  同一个状态不是同一个点。基态的波函数有宽度，箱里铺满整个箱子，阱里也有一微米上下。按不确定关系，动量也不会正好是 0。
