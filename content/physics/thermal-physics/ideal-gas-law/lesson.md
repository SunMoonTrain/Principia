---
id: physics.thermal-physics.ideal-gas-law
title: |
  理想气体状态方程
goal: |
  会用状态方程$pV=nRT$求理想气体的状态参量。
prerequisites: [physics.thermal-physics.temperature]
minutes: 43
summary: |
  理想气体满足$pV=nRT=N\kB T$，$T$要用热力学温度。
status: reviewed
---

## 这一节要回答的问题

探空气球（weather balloon）放飞时，直径不到两米。升到三十公里高处，它能胀到好几米宽，最后胀破。

高空比地面冷得多。气体遇冷不是该缩吗，气球为什么反而越胀越大？

## 讲解

### 玻意耳定律与等温线

堵住注射器的口，慢慢推活塞，让空气的:term[温度]{id="physics.thermal-physics.temperature"}（temperature）保持室温。体积压到一半，压强（pressure）就变为原来的 2 倍。

::anchor{id="def-boyle"}
压强不太大、温度不太低时，一定质量的气体，温度不变，压强就和体积成反比，${pV=}$常数。这叫作:term[玻意耳定律]{id="physics.thermal-physics.boyles-law"}（Boyle's law）。

读法：体积挤到几分之一，压强就变为几倍。

为什么是反比：同样多的分子挤进一半的空间，每一小块器壁每秒挨的撞击加倍，见[气体动理论](lesson:physics.thermal-physics.kinetic-theory)。

边界情况：室温下的二氧化碳，压到约$6\times10^6\,\mathrm{Pa}$就液化了。没到这个压强，它已经明显偏离这条定律。

::anchor{id="def-isotherm"}
以$V$为横轴、$p$为纵轴的图，叫作:term[$p$-$V$图]{id="physics.thermal-physics.pv-diagram"}（$p$-$V$ diagram）。一定量气体的每个:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），是图上的一个点。温度不变时，这些点连成的曲线叫作:term[等温线]{id="physics.thermal-physics.isotherm"}（isotherm）。

读法：一个点是一个状态，一条等温线是这份气体在同一温度下的各个状态。

为什么这样定义：压强和体积怎样一起变，在图上一眼就看得出来。玻意耳定律说的就是，等温线是反比例函数${p=\frac CV}$的图像。边界情况：各处冷热不一的气体没有统一的温度，不是图上的点。

### 温度变化时

烈日下暴晒的轮胎容易爆胎。它的体积几乎不变，:term[温度]{id="physics.thermal-physics.temperature"}升高，压强就变大。到了冬天，同一个轮胎捏着又软了。

::anchor{id="def-charles-gay-lussac"}
压强不太大、温度不太低时，一定质量的气体：体积不变，压强就和:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}（thermodynamic temperature）成正比，${p\propto T}$，这叫作查理定律。压强不变，体积就和热力学温度成正比，${V\propto T}$，这叫作盖-吕萨克定律。

读法：热力学温度变为几倍，压强（或者体积）就变为几倍。

英文书常把两个名字对调：Charles's law 多指${V\propto T}$，Gay-Lussac's law 多指${p\propto T}$。

为什么是正比：$T$由[温度与热平衡](lesson:physics.thermal-physics.temperature#def-ideal-gas-scale)里的:term[理想气体温标]{id="physics.thermal-physics.ideal-gas-temperature-scale"}（ideal-gas temperature scale）确定。那里正是规定，体积不变的稀薄气体，读数和压强成正比。再用上玻意耳定律，压强不变时就有${V\propto T}$。

边界情况：用摄氏温度（Celsius temperature）时，压强只是它的一次函数，不成正比，$0\,^\circ\mathrm C$时压强并不是零。外推到压强为零，就是:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）。

::anchor{id="thm-pv-over-t"}
定理：在:term[玻意耳定律]{id="physics.thermal-physics.boyles-law"}、查理定律、盖-吕萨克定律都成立的范围里，一定质量的气体在各个:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}的$\frac{pV}T$都相同。

:::proof
**证明思路**：从$(p_1,V_1,T_1)$出发，分两步走到$(p_2,V_2,T_2)$。

- 先保持温度不变，把体积变到$V_2$，压强变为$\frac{p_1V_1}{V_2}$。
- 再保持体积不变，把温度变到$T_2$，压强再乘$\frac{T_2}{T_1}$。

走到的压强就是$p_2$，所以

$$
p_2=\frac{p_1V_1}{V_2}\cdot\frac{T_2}{T_1},\qquad \frac{p_2V_2}{T_2}=\frac{p_1V_1}{T_1} .
$$
:::

读法：同一份气体，压强、体积、温度各自怎么变，$\frac{pV}T$这个组合不变。

:term[等温线]{id="physics.thermal-physics.isotherm"}${p=\frac CV}$里的$C$也就正比于$T$。温度越高，曲线离原点越远。

### 物质的量

一杯$180\,\mathrm g$的水，约有$6\times10^{24}$个分子。这么多，按「份」来数才方便。

::anchor{id="def-amount-of-substance"}
表示含有多少个粒子的量，叫作:term[物质的量]{id="physics.thermal-physics.amount-of-substance"}（amount of substance），记作$n$，单位是摩尔（mole，mol）。$1\,\mathrm{mol}$含有的粒子数叫作:term[阿伏伽德罗常量]{id="physics.thermal-physics.avogadro-constant"}（Avogadro constant），也叫阿伏加德罗常数。它是规定的精确值，${N_{\mathrm A}=6.022\,140\,76\times10^{23}\,\mathrm{mol^{-1}}}$。$N$个分子的物质的量是${n=\frac N{N_{\mathrm A}}}$。

读法：把分子装箱，每箱$N_{\mathrm A}$个，$n$就是箱数。那杯水约有$10\,\mathrm{mol}$。

边界情况：它不是质量。同是$1\,\mathrm{mol}$，氢气约$2\,\mathrm g$，氧气约$32\,\mathrm g$。也不说「摩尔数」。

本领域的$n$只表示物质的量，单位体积的分子数写成$\frac NV$。[电流与欧姆定律](lesson:physics.electromagnetism.current-density)里的$n$却是后一种意思。

::anchor{id="def-molar-mass"}
$1\,\mathrm{mol}$物质的质量，叫作:term[摩尔质量]{id="physics.thermal-physics.molar-mass"}（molar mass），记作$M$，单位是$\mathrm{kg/mol}$。

读法：$M$是一箱的质量。物质的量为$n$时，质量是$nM$。一个分子的质量是${m=\frac M{N_{\mathrm A}}}$。

为什么这样定义：秤称的是质量，方程里用的是物质的量，要靠它换算。边界情况：空气是混合物，按平均算约$29\,\mathrm{g/mol}$，即$0.029\,\mathrm{kg/mol}$（见第 5 题）。

### 理想气体状态方程

两份一样的气体合在一起，$n$、$V$都加倍，压强和温度不变。可见$\frac{pV}T$正比于$n$。

化学里的阿伏伽德罗定律（Avogadro's law）又说：同温同压下，同体积的气体分子数相同，压强越低越准。所以气体很稀薄时，$\frac{pV}{nT}$对各种气体也相同。

::anchor{id="def-equation-of-state"}
一定量的物质处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}时，压强、体积、:term[温度]{id="physics.thermal-physics.temperature"}之间的关系，叫作:term[状态方程]{id="physics.thermal-physics.equation-of-state"}（equation of state）。有了它，这三个:term[状态参量]{id="physics.thermal-physics.state-variable"}（state variable）里，至多两个能自由取值。

为什么这样定义：上面三条定律说的都是这种关系，合成一个方程更方便。边界情况：不在平衡态的气体，各处的压强、温度可以不同，谈不上状态方程。

::anchor{id="def-ideal-gas"}
压强趋于零时，各种气体的$\frac{pV}{nT}$趋于同一个数。它记作$R$，${R\approx8.314\,\mathrm{J/(mol\cdot K)}}$，叫作:term[摩尔气体常量]{id="physics.thermal-physics.molar-gas-constant"}（molar gas constant），也叫气体常量、普适气体常量。由此写出的${pV=nRT}$，叫作:term[理想气体状态方程]{id="physics.thermal-physics.ideal-gas-law"}（ideal gas law），式中$T$是:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}。严格满足它的气体，叫作:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）。

读法：压强、体积、:term[物质的量]{id="physics.thermal-physics.amount-of-substance"}、温度，知道三个就能算出第四个，不必问是哪一种气体。

为什么这样定义：压强不太大、温度不太低时，实际气体（real gas）都近似满足它。边界情况：高压、低温时偏离明显（第 7 题），见[范德瓦耳斯气体与临界点](lesson:physics.thermal-physics.van-der-waals)。

::anchor{id="def-boltzmann-constant"}
把${n=\frac N{N_{\mathrm A}}}$代入，得${pV=N\kB T}$。其中${\kB=\frac R{N_{\mathrm A}}=1.380\,649\times10^{-23}\,\mathrm{J/K}}$叫作:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant），是规定的精确值。

读法：$R$按摩尔说话，$\kB$按单个分子说话，讲分子运动时用后一个方便。

$N_{\mathrm A}$、$\kB$都是精确的，所以${R=N_{\mathrm A}\kB=8.314\,462\,618\ldots\,\mathrm{J/(mol\cdot K)}}$也精确。边界情况：$N$是分子个数，$n$是物质的量，差一个因子$N_{\mathrm A}$，不能混用。

::anchor{id="def-number-density"}
单位体积里的分子数$\frac NV$，叫作:term[数密度]{id="physics.thermal-physics.number-density"}（number density）。理想气体的压强是${p=\frac NV\kB T}$，所以同温同压下，各种理想气体的数密度相同。

读法：温度一定时，压强只看分子有多密，不看是哪种分子。

这其实很怪。一个氧分子的质量是氢分子的 16 倍，撞在器壁上，压强怎么会一样？状态方程答不了，因为阿伏伽德罗定律已经写在它里面了。答案在分子的运动里：同一温度下，重的分子平均跑得慢，见[气体动理论](lesson:physics.thermal-physics.kinetic-theory)。

边界情况：几种气体混在一起时，总压强见第 5 题。

### 气体的密度

热空气往上升，因为同样的体积，它比周围的冷空气轻。轻多少，由${pV=nRT}$就能算。一份气体的质量是$nM$，所以密度（density）是

$$
\rho=\frac{nM}V=\frac{pM}{RT} .
$$

读法：压强一定时，密度和:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}成反比。[渐变折射率与光线弯曲](lesson:physics.optics.graded-index)例 1 用的就是这一点。

常用的是$0\,^\circ\mathrm C$、1 标准大气压（standard atmosphere）下的值。1 标准大气压约$1.013\times10^5\,\mathrm{Pa}$，见[静止流体中的压强](lesson:physics.newtonian-mechanics.fluid-statics#def-atmospheric-pressure)。这时：

- $1\,\mathrm{mol}$:term[理想气体]{id="physics.thermal-physics.ideal-gas"}的体积约$22.4\,\mathrm L$。
- 空气的密度约$1.29\,\mathrm{kg/m^3}$。
- 氦气（$4.0\,\mathrm{g/mol}$）的密度约$0.18\,\mathrm{kg/m^3}$。

后两个数，就是[浮力与阿基米德原理](lesson:physics.newtonian-mechanics.buoyancy)第 4 题用的。

[静止流体中的压强](lesson:physics.newtonian-mechanics.fluid-statics)第 5 题里，有一个约$8\,\mathrm{km}$的常量$H$。现在知道它是${\frac{RT}{Mg}=\frac{\kB T}{mg}}$，$15\,^\circ\mathrm C$时约$8.4\,\mathrm{km}$。本领域的$H$另有用处，留给:term[焓]{id="physics.thermal-physics.enthalpy"}（enthalpy）。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 40], y: [0, 300] }
functions:
  - expr: "8.314*T/x"
    label: |
      温度为$T$的等温线
  - expr: "8.314*273.15/x"
    label: |
      $0\,^\circ\mathrm C$的等温线
points:
  - { x: 22.41, y: 101.3 }
sliders:
  - name: T
    min: 100
    max: 600
    step: 10
    default: 400
    label: |
      热力学温度$T$（$\mathrm K$）
:::

图中是$1\,\mathrm{mol}$:term[理想气体]{id="physics.thermal-physics.ideal-gas"}的:term[等温线]{id="physics.thermal-physics.isotherm"}。横轴 x 是体积$V$，以$\mathrm L$为单位。纵轴 y 是压强$p$，以$\mathrm{kPa}$为单位。因为${1\,\mathrm{kPa\cdot L}=1\,\mathrm J}$，曲线就是${y=\frac{8.314\,T}x}$。

蓝线的:term[温度]{id="physics.thermal-physics.temperature"}由滑块调，橙线是$0\,^\circ\mathrm C$的。圆点是$0\,^\circ\mathrm C$、1 标准大气压下的状态。把滑块往右拖，蓝线就离原点越来越远。

## 例题

### 例 1　潜水气瓶

容积$12.0\,\mathrm L$的潜水气瓶里，空气的压强是$2.00\times10^7\,\mathrm{Pa}$，:term[温度]{id="physics.thermal-physics.temperature"}是$27\,^\circ\mathrm C$。空气的:term[摩尔质量]{id="physics.thermal-physics.molar-mass"}取$29\,\mathrm{g/mol}$，看成:term[理想气体]{id="physics.thermal-physics.ideal-gas"}。瓶里有多少千克空气？

**为什么想到这么做**：三个:term[状态参量]{id="physics.thermal-physics.state-variable"}都知道，由${pV=nRT}$求出:term[物质的量]{id="physics.thermal-physics.amount-of-substance"}，再乘摩尔质量。

**推导**：${T\approx300\,\mathrm K}$，

$$
n=\frac{pV}{RT}=\frac{2.00\times10^7\times12.0\times10^{-3}}{8.314\times300}\,\mathrm{mol}\approx96.2\,\mathrm{mol} .
$$

质量是${nM\approx2.79\,\mathrm{kg}}$。

潜水时把气用掉大半，气瓶就轻了两千克上下，人更容易往上浮，下水前就要算进配重里。压强到了$2\times10^7\,\mathrm{Pa}$，理想气体只是近似，对空气约差百分之几。

### 例 2　探空气球

探空气球在地面充气时，外面是$1.01\times10^5\,\mathrm{Pa}$、$15\,^\circ\mathrm C$。升到约$10\,\mathrm{km}$高处，外面是$2.65\times10^4\,\mathrm{Pa}$、$-50\,^\circ\mathrm C$。球皮很软，内外的压强、:term[温度]{id="physics.thermal-physics.temperature"}相同。体积变为原来的几倍？

**为什么想到这么做**：球里的:term[物质的量]{id="physics.thermal-physics.amount-of-substance"}不变，由讲解里的定理，$\frac{pV}T$不变。

**推导**：换成:term[热力学温度]{id="physics.thermal-physics.thermodynamic-temperature"}，${T_1\approx288\,\mathrm K}$，${T_2\approx223\,\mathrm K}$。所以

$$
\frac{V_2}{V_1}=\frac{p_1}{p_2}\cdot\frac{T_2}{T_1}\approx3.81\times0.774\approx2.95 .
$$

体积变为原来的约$2.95$倍。开头的问题也有了答案：变冷确实让气球缩，只剩$0.774$倍。可是外面的压强降得厉害得多，单这一项要让它胀到$3.81$倍，胀就占了上风。

再往上升，空气的压强还要低得多，气球就一直胀下去，直到胀破。
