---
id: physics.thermal-physics.fermi-gas
title: |
  简并费米气体
goal: |
  会求费米能和简并压，并说明金属里的电子为什么几乎不分担热容。
prerequisites: [physics.thermal-physics.quantum-statistics, physics.thermal-physics.density-of-states]
minutes: 109
summary: |
  大块费米气体，${T\ll T_{\mathrm F}}$、密度不变、作用不计时，热容近似和$T$成正比。
status: reviewed
---

## 这一节要回答的问题

铜里大约每个原子交出一个能到处跑的电子。照:term[能量均分定理]{id="physics.thermal-physics.equipartition-theorem"}（equipartition theorem），1 摩尔这样的电子该给铜的:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）添上$\frac32R$，是原子振动那一份的一半。室温下，实际只有它的六十分之一，见[德拜模型](lesson:physics.thermal-physics.debye-model)第 8 题。

这些电子并不懒。跑得最快的，每秒约一千六百千米，是室温下:term[热运动]{id="physics.thermal-physics.thermal-motion"}（thermal motion）该有的速率的十几倍。跑得这么快，为什么却几乎不收热？

## 讲解

### 先把铜当成一盒电子

铜离子排成晶体（crystal），能跑的电子在中间穿来穿去。每个电子受所有离子的拉，又受所有别的电子的推。照实去算，谁也算不了。先大胆地省掉这两样。

::anchor{id="def-free-electron-model"}
把金属里能跑的电子看作关在盒子里的自由粒子（free particle）。盒子就是整块金属，墙无限高，里面势能处处是 0，离子的作用、电子彼此的作用都不计。这叫作自由电子模型（free electron model）。

为什么这样定义：电子彼此的作用不计，总能量才等于各个电子的能量之和。离子的作用也不计，单粒子状态就和空盒子里一个粒子的一样。

这样就能用上两件现成的工具。一件是:term[态密度]{id="physics.thermal-physics.density-of-states"}（density of states），数出有多少个状态。一件是[费米-狄拉克分布的定理](lesson:physics.thermal-physics.quantum-statistics#thm-fermi-dirac)（Fermi–Dirac distribution），说出每个状态平均占几个。

读法：一块铜，就是一盒互不理睬的电子。

大胆在哪里？铜里两个相邻的电子约隔$0.23\,\mathrm{nm}$，隔这么远，静电的排斥能约是$6\,\mathrm{eV}$。下面会算出，电子的动能也只有几个$\mathrm{eV}$。所以省掉的并不是小量。

它为什么还管用一半？离子排得整齐，就[挡不住电子](lesson:physics.quantum-mechanics.band-structure)。电子周围，别的电子会让开一些，露出正离子，远一点看，两样差不多抵消。

对铜、钠这样的金属，照它算出的电子的:term[热容]{id="physics.thermal-physics.heat-capacity"}，和实测只差几成。换一些金属，可以差得很远。

边界情况：真的铜没有墙，电子跑不出来，是离子拉着。模型拿墙代替了这份拉力，所以「电子为什么不飞出去」，在模型里问不出答案。

### 绝对零度时，填到哪里

电子是费米子（fermion），自旋（spin）是$\frac12$。由泡利不相容原理（Pauli exclusion principle），一个单粒子状态至多放一个电子。

先看能量最低的情形，也就是:term[温度]{id="physics.thermal-physics.temperature"}（temperature）趋于:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）时的样子。[全同粒子](lesson:physics.quantum-mechanics.identical-particles)第 5 题第（3）问证过：总能量要最低，就从最低的状态起，一个状态放一个，一路往上填。

那里用到一个条件：粒子之间的作用不计。有作用时，总能量不是一份一份相加，这样填不一定最低。

::anchor{id="def-fermi-energy"}
设许多个全同的费米子彼此作用不计，关在盒子里，盒子里势能是 0，能量从静止的粒子算起。整个系统处在能量最低的状态时，占着的单粒子状态里，最高的那个的能量叫作:term[费米能]{id="physics.thermal-physics.fermi-energy"}（Fermi energy），记作$\varepsilon_{\mathrm F}$。

为什么这样定义：它把状态分成两边。能量比$\varepsilon_{\mathrm F}$低的都占着，比它高的都空着。谁占着、谁空着，一个数就说清了。

读法：往杯子里倒水，水从低处往上填。$\varepsilon_{\mathrm F}$是水面的高度，这里的高低指能量，不指电子在金属里的位置。

边界情况：

- 能量正好等于$\varepsilon_{\mathrm F}$的状态可能有好几个，没有全占满。这时最低的填法不止一种，$\varepsilon_{\mathrm F}$却仍是同一个数。
- 温度不是 0 时，没有这样一条整齐的界线。$\varepsilon_{\mathrm F}$照旧指整个系统能量最低时的那个数，不随温度变。
- 它和:term[化学势]{id="physics.thermal-physics.chemical-potential"}（chemical potential）$\mu$不是一回事。取定$\mu$、让$T$趋于 0，占据数（occupation number）[成了一级台阶](lesson:physics.thermal-physics.quantum-statistics)，台阶就在$\mu$处。盒子很大时，相邻的能级（energy level）挨得极近，所以$T$趋于 0 时$\mu$趋于$\varepsilon_{\mathrm F}$，差的可以不计。有的书把随温度变的$\mu$叫作:term[费米能级]{id="physics.condensed-matter.fermi-level"}（Fermi level），读到时要分清。

### 水面有多高

填到哪里，要数状态。盒子里粒子的每个状态，是:term[波数空间]{id="physics.thermal-physics.k-space"}（k-space）里的一个点。[数点的定理](lesson:physics.thermal-physics.density-of-states#thm-counting-k)说，波数（wave number）不超过$K$的约有$\frac{VK^3}{6\pi^2}$个。

每个点又配两种自旋，[个数乘 2](lesson:physics.thermal-physics.density-of-states#thm-dos-multiplicity)，是$\frac{VK^3}{3\pi^2}$。它等于粒子的个数时，就填到头了。

::anchor{id="thm-fermi-wavenumber"}
**定理（填到多大的波数）**　设体积为$V$的盒子里有$N$个自旋$\frac12$的全同费米子，$N$很大，彼此作用不计，没有外力，两种自旋的能量相同，一个粒子的能量只由波数$k$决定，$k$越大能量越高。整个系统处在能量最低的状态，占着的状态里最大的波数叫作:term[费米波数]{id="physics.thermal-physics.fermi-wavenumber"}（Fermi wavenumber），记作$k_{\mathrm F}$。盒子处处都比$\frac1{k_{\mathrm F}}$宽得多时，${k_{\mathrm F}\approx\Bigl(3\pi^2\frac NV\Bigr)^{1/3}}$。

:::proof
**证明**：能量随$k$增大，所以从低往高填，就是从小的$k$往大的$k$填。填到$k_{\mathrm F}$，占着的状态约有$\frac{Vk_{\mathrm F}^3}{3\pi^2}$个。每个状态放一个粒子，令它等于$N$，解出$k_{\mathrm F}$。
:::

读法：$k_{\mathrm F}$由:term[数密度]{id="physics.thermal-physics.number-density"}（number density）$\frac NV$决定，和盒子多大无关。粒子平均相隔$\bigl(\frac VN\bigr)^{1/3}$，波长最短的那些，波长$\frac{2\pi}{k_{\mathrm F}}$约是它的 2 倍。挤得越紧，波长就得越短。

边界情况：

- 这里没有用到能量怎样随波数变，只要求越来越高。粒子的速率接近光速时，它照样能用，:term[白矮星]{id="physics.thermal-physics.white-dwarf"}（white dwarf）里[就要这样用](lesson:physics.thermal-physics.white-dwarfs)。
- 粒子内部有$w$个能量相同的状态时，$3\pi^2$换成$\frac{6\pi^2}w$。两种自旋的个数不一样、又不能互相翻转时，要当作两种气体，各取${w=1}$，各填各的。

::anchor{id="def-fermi-surface"}
在波数空间里，以原点为球心、$k_{\mathrm F}$为半径的球叫作费米球（Fermi sphere），球面叫作费米面（Fermi surface）。作用不计、能量只由$k$决定、整个系统的能量最低时，点在球里的状态都占着，点在球外的都空着。

为什么这样定义：填到头的状态有许多，朝哪个方向的都有，它们合起来是一个面。以后会看到，加热时有动静的，就在这个面的附近。

读法：:term[费米能]{id="physics.thermal-physics.fermi-energy"}说的是水面多高，费米面说的是水面上有哪些状态。

边界情况：

- 墙无限高的盒子，点只出现在三个坐标都是正数的八分之一里，占着的是八分之一个球。改用[态密度](lesson:physics.thermal-physics.density-of-states)第 8 题的:term[周期性边界条件]{id="physics.quantum-mechanics.periodic-boundary-condition"}（periodic boundary condition），点就散布到各个方向，间隔加倍。这时占着的才是整个球。两种数法的$k_{\mathrm F}$相同。
- 真实的金属里，离子的作用使能量还和方向有关，费米面就不是正圆的球面。铜的大体像球，有几处鼓出来，像短短的脖子，见[费米面与量子振荡](lesson:physics.condensed-matter.fermi-surfaces#def-crystal-fermi-surface)。

现在换成能量。速率远小于光速时，${\varepsilon=\frac{\hbar^2k^2}{2m}}$，把$k_{\mathrm F}$代进去。

::anchor{id="thm-fermi-energy"}
**定理（费米能）**　设体积为$V$的盒子里有$N$个自旋$\frac12$、质量为$m$的全同费米子，$N$很大，彼此作用不计，没有外力，两种自旋的能量相同，速率远小于光速，盒子处处都比$\Bigl(\frac VN\Bigr)^{1/3}$宽得多。那么${\varepsilon_{\mathrm F}\approx\frac{\hbar^2}{2m}\Bigl(3\pi^2\frac NV\Bigr)^{2/3}}$，在$\varepsilon_{\mathrm F}$处按能量的:term[态密度]{id="physics.thermal-physics.density-of-states"}（density of states）是${g(\varepsilon_{\mathrm F})\approx\frac{3N}{2\varepsilon_{\mathrm F}}}$，两种自旋都算在内。

:::proof
**证明**：第一式就是$\frac{\hbar^2k_{\mathrm F}^2}{2m}$。

再看第二式。能量不超过$\varepsilon$的状态，[个数和$\varepsilon^{3/2}$成正比](lesson:physics.thermal-physics.density-of-states#thm-dos-particle)。到$\varepsilon_{\mathrm F}$为止正好$N$个，所以个数是$N\bigl(\frac\varepsilon{\varepsilon_{\mathrm F}}\bigr)^{3/2}$。对$\varepsilon$求导，再取${\varepsilon=\varepsilon_{\mathrm F}}$，得$\frac{3N}{2\varepsilon_{\mathrm F}}$。
:::

读法：挤得越紧，费米能越高。粒子越轻，费米能也越高。电子又轻又密，两样都占了。

边界情况：速率接近光速时，动能不是$\frac{\hbar^2k^2}{2m}$，这两个式子都要重推，$k_{\mathrm F}$却不用改。

### 冷不冷，和什么比

能量除以$\kB$，单位就是:term[温度]{id="physics.thermal-physics.temperature"}的单位。填到多高，于是给出一把量冷热的尺子。

::anchor{id="def-fermi-temperature"}
设质量为$m$的全同费米子彼此作用不计，:term[费米能]{id="physics.thermal-physics.fermi-energy"}是$\varepsilon_{\mathrm F}$。${T_{\mathrm F}=\frac{\varepsilon_{\mathrm F}}{\kB}}$叫作:term[费米温度]{id="physics.thermal-physics.fermi-temperature"}（Fermi temperature）。速率远小于光速时，${v_{\mathrm F}=\frac{\hbar k_{\mathrm F}}m}$叫作费米速率（Fermi velocity），$k_{\mathrm F}$是填到的最大波数。

为什么这样定义：拿真实的温度和$T_{\mathrm F}$比，就知道$\kB T$在$\varepsilon_{\mathrm F}$面前算大算小。

读法：$v_{\mathrm F}$是整个系统能量最低时，跑得最快的粒子的速率。$T_{\mathrm F}$是一把尺子上的刻度。

边界情况：$T_{\mathrm F}$不是哪样东西的温度。例 1 会算出，铜的$T_{\mathrm F}$约八万开，而桌上的铜块，电子和离子都是室温。

::anchor{id="def-degenerate-gas"}
一种全同的费米子，作用不计，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}（equilibrium state），温度$T$比费米温度$T_{\mathrm F}$低得多，${T\ll T_{\mathrm F}}$，这样的气体叫作:term[简并费米气体]{id="physics.thermal-physics.degenerate-fermi-gas"}（degenerate Fermi gas）。

为什么这样定义：这时占据数差不多就是:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}的样子。气体的能量、压强、收热的本领，都和经典气体很不一样。

读法：铜在室温，$\frac T{T_{\mathrm F}}$约是千分之四。到了熔点，也不到百分之二。拿这把尺去量，烧红的铜里，电子也冷得很。

「简并」这个词，到这里有了三个意思：

- [能级是简并的](lesson:physics.quantum-mechanics.three-dimensional-box#def-degeneracy)，说一个能级上有不止一个线性无关的状态。
- [简并度](lesson:physics.thermal-physics.boltzmann-distribution#def-degeneracy)（degeneracy）$g_j$，数的是整个系统的一个能级上有几个:term[微观态]{id="physics.thermal-physics.microstate"}（microstate）。
- 气体是简并的，说它够冷、够密，一个状态放几个成了大事。它不管哪个能级上有几个状态。

边界情况：

反过来，$T$比$T_{\mathrm F}$高得多，气体就回到经典的样子。[气体的经典条件](lesson:physics.thermal-physics.quantum-statistics#thm-classical-gas)写的是${\frac NV\lambda_{\mathrm{th}}^3\ll w}$，$\lambda_{\mathrm{th}}$是:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}（thermal wavelength），电子的${w=2}$。把$T_{\mathrm F}$代进去，

$$
\frac{N\lambda_{\mathrm{th}}^3}{2V}=\frac4{3\sqrt\pi}\Bigl(\frac{T_{\mathrm F}}T\Bigr)^{3/2}\approx0.75\,\Bigl(\frac{T_{\mathrm F}}T\Bigr)^{3/2} .
$$

所以两个条件其实是同一个。[铜里的电子](lesson:physics.thermal-physics.ideal-gas-partition-function)一格要挤几千个，升到约十万开，一格才降到一个上下，说的就是这件事。那里没有计自旋的 2。

$T$和$T_{\mathrm F}$差不多时，两头的近似都不准，要拿:term[费米-狄拉克分布]{id="physics.thermal-physics.fermi-dirac-distribution"}（Fermi–Dirac distribution）去算数值。

简并也不等于摸上去冷，铜里的电子靠的是又轻又密。稀薄的冷原子气体，每立方米只有约$10^{19}$个原子，$T_{\mathrm F}$是百万分之一开的量级，那就得靠冷。

### 冷到零开，还在跑

平均每个粒子有多少能量？

::anchor{id="thm-fermi-ground-energy"}
**定理（整个系统的最低能量）**　设体积为$V$的盒子里有$N$个自旋$\frac12$的全同费米子，$N$很大，彼此作用不计，没有外力，两种自旋的能量相同，速率远小于光速，盒子处处都比$\Bigl(\frac VN\Bigr)^{1/3}$宽得多。整个系统处在能量最低的状态时，总能量是${U_0\approx\frac35N\varepsilon_{\mathrm F}}$，平均每个粒子$\frac35\varepsilon_{\mathrm F}$，$\varepsilon_{\mathrm F}$是:term[费米能]{id="physics.thermal-physics.fermi-energy"}。

:::proof
**证明**：把粒子从低往高编号。能量不超过$\varepsilon$的有$N\bigl(\frac\varepsilon{\varepsilon_{\mathrm F}}\bigr)^{3/2}$个。反过来，第$n$个的能量是$\varepsilon_{\mathrm F}\bigl(\frac nN\bigr)^{2/3}$。粒子很多，求和换成积分：

$$
U_0\approx\int_0^N\varepsilon_{\mathrm F}\Bigl(\frac nN\Bigr)^{2/3}\dd n=\frac35N\varepsilon_{\mathrm F} .
$$
:::

读法：平均超过一半，因为越高的地方状态越多。铜里平均每个电子约有$4.2\,\mathrm{eV}$，是室温的$\frac32\kB T$的一百多倍。

所以:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}时，电子并不停下来。慢的状态都有了主，剩下的只好去占快的。以为冷到头就一切静止，是经典力学的想法，那里动能可以一直降到 0。

原子核里也是这样。[全同粒子](lesson:physics.quantum-mechanics.identical-particles)例 1 的核，每立方飞米有$0.1375$个核子（nucleon），质子、中子各占一半，各填各的。盒子取得很大，照这里的式子，费米能约是$33\,\mathrm{MeV}$，平均约$20\,\mathrm{MeV}$，正是那里说的数。

真实的重核，中间更密一点，每立方飞米约$0.16$个。费米能约是$37\,\mathrm{MeV}$，平均约$22\,\mathrm{MeV}$。两组数不同，是因为密度不同。

边界情况：速率接近光速时，个数和能量的关系变了，$\frac35$也要改。

### 冷到零开，还在推

把盒子压小一点。每个状态的波长跟着变短，能量跟着变高。能量要由压盒子的人来给，所以他感到一股推力。

::anchor{id="thm-degeneracy-pressure"}
**定理（:term[简并压]{id="physics.thermal-physics.degeneracy-pressure"}，degeneracy pressure）**　设体积为$V$的盒子里有$N$个自旋$\frac12$、质量为$m$的全同费米子，$N$很大，彼此作用不计，没有外力，两种自旋的能量相同，速率远小于光速，盒子处处都比$\Bigl(\frac VN\Bigr)^{1/3}$宽得多，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}。:term[温度]{id="physics.thermal-physics.temperature"}趋于 0 时，压强不趋于 0，而是趋于${p\approx\frac25\frac NV\varepsilon_{\mathrm F}=\frac{(3\pi^2)^{2/3}\hbar^2}{5m}\Bigl(\frac NV\Bigr)^{5/3}}$。这个压强叫作简并压。

:::proof
**证明**：压强是:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）的偏导数（partial derivative），${p=-\pdvc FV{T,N}}$。$T$趋于 0 时，${F=U-TS}$就是$U_0$。

粒子数不变时，$\varepsilon_{\mathrm F}$和$V^{-2/3}$成正比，$U_0$也一样。所以

$$
p=-\pdvc{U_0}VN=\frac{2U_0}{3V}=\frac25\,\frac NV\,\varepsilon_{\mathrm F} .
$$

再把$\varepsilon_{\mathrm F}$代进去，就是后一式。
:::

它和${pV=\frac23U}$对得上，那个关系不看温度。证明见[费米-狄拉克分布与玻色-爱因斯坦分布](lesson:physics.thermal-physics.quantum-statistics)第 5 题第（3）问。

[一维无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)第 8 题数过一排电子，墙受的推力和$N^3$成正比，这里是三维的同一件事。

读法：密度变为 8 倍，压强变为 32 倍。

这股推力从哪里来，先排除两样：

- 不来自热。式子里没有温度。
- 不来自静电。式子里没有电荷，不带电的中子、氦-3 原子也有。

它也不是泡利不相容原理添了一种力。[费米气体的压强](lesson:physics.thermal-physics.quantum-statistics#thm-quantum-virial)那里说过，能量里没有多出哪一项。有的只是动能，动能大，撞墙就重。

边界情况：

- 温度不是 0 时，压强还要大一点。${T\ll T_{\mathrm F}}$时，大出的比例是$\bigl(\frac T{T_{\mathrm F}}\bigr)^2$的量级，由下面的:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）和$\frac23U$就算得出来。铜在室温，它不到万分之一。
- 电子压得越密，反而越像没有作用。间距缩短时，静电能大致和间距成反比，动能和间距的平方成反比，动能长得更快。普通的气体正相反，越稀才越像[理想气体](lesson:physics.thermal-physics.ideal-gas-law#def-ideal-gas)（ideal gas）。
- 密到速率接近光速，$\frac53$这个幂不再成立。:term[白矮星]{id="physics.thermal-physics.white-dwarf"}靠电子的简并压撑着，它[能有多重](lesson:physics.thermal-physics.white-dwarfs)，就看这时幂变成了几。

### 谁收得下一点热

现在加热。一个电子和周围交换能量，一次大约只有$\kB T$那么多。

看深处的一个电子，它的能量比$\varepsilon_{\mathrm F}$低几个$\mathrm{eV}$。室温的$\kB T$只有$0.026\,\mathrm{eV}$。它往上挪这么一点，那里的状态早有人占着，于是挪不动。

只有离$\varepsilon_{\mathrm F}$几个$\kB T$以内的电子，上面才有空位。这样的电子，个数大约是:term[态密度]{id="physics.thermal-physics.density-of-states"}乘$\kB T$，约是全部的$\frac T{T_{\mathrm F}}$：

$$
g(\varepsilon_{\mathrm F})\,\kB T=\frac32N\,\frac T{T_{\mathrm F}} .
$$

每个多得约$\kB T$，所以多出的:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）约是$N\kB\frac{T^2}{T_{\mathrm F}}$。对$T$求导，:term[热容]{id="physics.thermal-physics.heat-capacity"}（heat capacity）约是$N\kB\frac T{T_{\mathrm F}}$，前面差一个几倍的系数。

开头的问题有了答案。电子跑得快，不是因为热，是因为低处填满了。它们不收热，也是因为低处填满了。能收热的只有水面上薄薄的一层，铜在室温时，不过千分之几。

:term[温度]{id="physics.thermal-physics.temperature"}升高，这一层就变厚。所以这份热容和$T$成正比，不像:term[能量均分定理]{id="physics.thermal-physics.equipartition-theorem"}给的那样是个常数。

### 把系数算准

粗估给出了样子，系数要用:term[费米-狄拉克分布]{id="physics.thermal-physics.fermi-dirac-distribution"}来算。算以前，有一件事要说清。

[那张台阶图](lesson:physics.thermal-physics.quantum-statistics)取定的是:term[化学势]{id="physics.thermal-physics.chemical-potential"}$\mu$，一块铜取定的却是粒子数$N$。[化学势由粒子数定出来](lesson:physics.thermal-physics.quantum-statistics#thm-mu-from-number)，$T$变了，$\mu$也要跟着挪一点。${T\ll T_{\mathrm F}}$时挪得很少，和$\varepsilon_{\mathrm F}$比只差$\bigl(\frac T{T_{\mathrm F}}\bigr)^2$的量级，见第 6 题。

::anchor{id="thm-electron-heat-capacity"}
**定理（低温的:term[热容]{id="physics.thermal-physics.heat-capacity"}）**　设体积为$V$的盒子里有$N$个自旋$\frac12$的全同费米子，$N$很大，彼此作用不计，没有外力，两种自旋的能量相同，速率远小于光速，盒子处处都比$\Bigl(\frac VN\Bigr)^{1/3}$宽得多，处在:term[平衡态]{id="physics.thermal-physics.equilibrium-state"}。:term[温度]{id="physics.thermal-physics.temperature"}${T\ll T_{\mathrm F}}$，可是$\varepsilon_{\mathrm F}$附近宽$\kB T$的一段能量里仍有很多个状态，多到可以当作连成一片。那么:term[定容热容]{id="physics.thermal-physics.constant-volume-heat-capacity"}（heat capacity at constant volume）是${C_V\approx\frac{\pi^2}3\kB^2T\,g(\varepsilon_{\mathrm F})=\frac{\pi^2}2N\kB\frac T{T_{\mathrm F}}}$，相对误差主要有两份，一份是$\Bigl(\frac T{T_{\mathrm F}}\Bigr)^2$的量级，一份来自盒壁，是$\frac1{k_{\mathrm F}L}$的量级，$L$是盒子最窄处的宽度，$k_{\mathrm F}$是:term[费米波数]{id="physics.thermal-physics.fermi-wavenumber"}（又长又细的丝很冷时会更大，见后面的边界情况）。$g(\varepsilon_{\mathrm F})$是$\varepsilon_{\mathrm F}$处按能量的:term[态密度]{id="physics.thermal-physics.density-of-states"}，两种自旋都算在内。

:::proof
**证明思路**：记${x=\frac{\varepsilon-\mu}{\kB T}}$，一个状态平均占${f=\frac1{e^x+1}}$个。再记${h(x)=\frac{e^x}{(e^x+1)^2}}$，它是$-\dv fx$。

升温时，$x$里的$T$、$\mu$都在变，所以

$$
\dv fT=h(x)\Bigl(\frac xT+\frac1{\kB T}\dv\mu T\Bigr) .
$$

体积、粒子数不变。${N=\int gf\,\dd\varepsilon}$对$T$求导，得 0。${U=\int\varepsilon gf\,\dd\varepsilon}$对$T$求导，得$C_V$。从后一式减去$\mu$乘前一式，

$$
C_V=\int(\varepsilon-\mu)\,g(\varepsilon)\,\dv fT\,\dd\varepsilon .
$$

换成对$x$积分，${\varepsilon-\mu=\kB Tx}$，${\dd\varepsilon=\kB T\,\dd x}$，

$$
C_V=\kB^2T\int g\,x^2h\,\dd x+\kB T\dv\mu T\int g\,xh\,\dd x .
$$

$h$是偶函数，在两边按$e^{-|x|}$减小，要紧的只有$|x|$在十以内的一段。能量在这一段里离$\mu$至多十个$\kB T$，比$\varepsilon_{\mathrm F}$小得多。$g$几乎不变，就取$g(\varepsilon_{\mathrm F})$。积分的下限本来是$-\frac\mu{\kB T}$，换成$-\infty$，差的只有$e^{-T_{\mathrm F}/T}$的量级。

于是第二个积分里，被积的$xh$是奇函数，积出来是 0。剩下第一个：

$$
C_V\approx\kB^2T\,g(\varepsilon_{\mathrm F})\int_{-\infty}^\infty x^2h(x)\,\dd x .
$$

略去了什么？在要紧的一段里，$g$的斜率带来的相对变化是$\frac T{T_{\mathrm F}}$的量级。在第一个积分里，这一份是奇的，也积成 0。第二个积分因它不再是 0，可是前面的$\dv\mu T$本身又是$\kB\frac T{T_{\mathrm F}}$的量级。

两个小数相乘，就是$\bigl(\frac T{T_{\mathrm F}}\bigr)^2$。$g$的弯曲、$\mu$和$\varepsilon_{\mathrm F}$的差，带来的也是这个量级。盒壁的一份不在这里面，它来自数状态的式子。求和换成积分也有误差，状态多到连成一片时可以不计。

最后算这个积分。它是右半边的 2 倍。${h=-\dv fx}$，分部积分一次，

$$
\int_{-\infty}^\infty x^2h\,\dd x=2\int_0^\infty x^2h\,\dd x=4\int_0^\infty\frac x{e^x+1}\,\dd x .
$$

${x>0}$时，$\frac1{e^x+1}$是几何级数（geometric series）${e^{-x}-e^{-2x}+e^{-3x}-\cdots}$。逐项积分，${\int_0^\infty xe^{-nx}\,\dd x=\frac1{n^2}}$。只加前$M$项，差的不超过$e^{-(M+1)x}$，积出来不超过$\frac1{(M+1)^2}$，所以可以逐项积：

$$
\int_0^\infty\frac x{e^x+1}\,\dd x=1-\frac1{2^2}+\frac1{3^2}-\cdots .
$$

这个级数由傅里叶级数（Fourier series）得到。[傅里叶级数的收敛](lesson:math.analysis.fourier-convergence)第 3 题展开过$[-\pi,\pi]$上的$x^2$：

$$
x^2=\frac{\pi^2}3+4\sum_{n=1}^\infty\frac{(-1)^n\cos nx}{n^2} .
$$

按周期延拓以后，它连续、分段光滑（piecewise smooth）。由[狄利克雷定理](lesson:math.analysis.fourier-convergence#thm-dirichlet)（Dirichlet's theorem），两边在每一点都相等。取${x=0}$，左边是 0，级数就是$\frac{\pi^2}{12}$。乘 4，得$\frac{\pi^2}3$。
:::

读法：能挪动的约有$g(\varepsilon_{\mathrm F})\kB T$个，每个给热容添上约三个$\kB$。水有多深不要紧，热容只看水面那里状态有多挤。反过来，作用不计时，量出这份热容，就量出了$\varepsilon_{\mathrm F}$处的态密度。

::anchor{id="def-sommerfeld-expansion"}
比$T_{\mathrm F}$冷得多时，费米气体的各个平均值可以按$\frac T{T_{\mathrm F}}$的幂一项一项地展开，这叫作索末菲展开（Sommerfeld expansion）。

为什么要它：积分算不出封闭的式子，前一两项却已经很准。1928 年，索末菲（Arnold Sommerfeld）就这样算了金属里的电子。读法：水面上的薄层越薄，要的项数越少。这里只取了热容的第一项，一般的展开不证。

边界情况：

- $T$和$T_{\mathrm F}$相近时，展开不能用。${T=0.2\,T_{\mathrm F}}$时，第一项已经比准确的热容大近两成。
- 盒子太小、又太冷时也不能用。直径 3 纳米的一粒铜，约有一千二百个能跑的电子。照态密度算，$\varepsilon_{\mathrm F}$附近每个状态平均占$4\,\mathrm{meV}$，合四十多开。冷到几开，宽$\kB T$的一段里常常一个状态也没有，热容就不再和$T$成正比。
- 又长又细的丝，很冷时也要小心。十几到三十纳米粗的铜丝，在$1\,\mathrm K$时，热容随粗细忽大忽小，会比这个式子高出或低下百分之几。照$\frac1{k_{\mathrm F}L}$估，本来不到百分之一。到了室温，宽$\kB T$的一段够宽，这些起伏就抹平了。
- 金属的热容还有原子振动的一份。室温时，电子的一份淹没在里面。冷下去，振动的那一份按$T^3$减小，掉得更快。铜冷到几开以下，电子的反倒大了，这份热容就要在那里去量。

## 几何图像

![两个圆盘，都画在波数平面上，横轴是 k_x，纵轴是 k_y。点排成方格，每个点是一个状态。左边写着温度趋于 0：半径 k_F 的圆里涂了浅色，圆里的点全是实心的，圆外的全是空心的。右边写着温度不是 0：圆边上有一圈涂了浅色的薄层，跨在圆的里外两侧。薄层围住的点仍全是实心的，薄层里，圆内有十二个点变成空心，圆外有十二个点变成实心，其余的和左边一样](fermi-sphere.svg)

费米球的一个切面，用的是:term[周期性边界条件]{id="physics.quantum-mechanics.periodic-boundary-condition"}，所以各个方向都有点。为了看得清，只画了一种自旋。实心的占着，空心的空着，两边占着的一样多。

右边是:term[温度]{id="physics.thermal-physics.temperature"}不是 0 的某一刻。有动静的只有边上的一圈，中间的点一个也没有动。这一圈画得比铜在室温时厚了许多倍。

:::anim{component="function-plot"}
range: { x: [0, 1.8], y: [-0.05, 1.4] }
functions:
  - expr: "sqrt(max(x, 0))"
    label: |
      有多少状态
  - expr: "sqrt(max(x, 0))/(exp((x - 1 + 0.822467*s^2 + 1.217614*s^4)/s) + 1)"
    label: |
      占着多少
sliders:
  - name: s
    min: 0.01
    max: 0.2
    step: 0.01
    default: 0.05
    label: |
      $\frac T{T_{\mathrm F}}$
:::

横轴（图上写作 x）是$\frac\varepsilon{\varepsilon_{\mathrm F}}$，纵轴（图上写作 y）以$g(\varepsilon_{\mathrm F})$为单位。一条线是:term[态密度]{id="physics.thermal-physics.density-of-states"}$g(\varepsilon)$，另一条是$g(\varepsilon)$乘:term[费米-狄拉克分布]{id="physics.thermal-physics.fermi-dirac-distribution"}，每单位能量里占着几个。

拖动滑块，粒子数不变，:term[化学势]{id="physics.thermal-physics.chemical-potential"}照第 6 题的式子跟着挪，还多算了一项。滑块小的时候，左边的一大片和$g(\varepsilon)$贴在一起，磨圆的只是右边的棱角。拉到 0.2，两条线从中间就分开了，这时已经说不上${T\ll T_{\mathrm F}}$。铜在室温时约是 0.004，比滑块的最左端还陡。

## 例题

### 例 1　铜里最快的电子

铜每立方米约有$8.5\times10^{28}$个能跑的电子。照自由电子模型，求:term[费米能]{id="physics.thermal-physics.fermi-energy"}、:term[费米温度]{id="physics.thermal-physics.fermi-temperature"}、费米速率和:term[简并压]{id="physics.thermal-physics.degeneracy-pressure"}。真的铜块里，压强这样大，电子为什么不冲出来？

**为什么想到这么做**：四个量都由密度定。先求$k_{\mathrm F}$，别的依次代进去。

**推导**：:term[费米波数]{id="physics.thermal-physics.fermi-wavenumber"}是

$$
k_{\mathrm F}=\bigl(3\pi^2\times8.5\times10^{28}\bigr)^{1/3}\,\mathrm{m^{-1}}\approx1.36\times10^{10}\,\mathrm{m^{-1}} .
$$

由它得到

$$
\varepsilon_{\mathrm F}=\frac{\hbar^2k_{\mathrm F}^2}{2m_{\mathrm e}}\approx1.13\times10^{-18}\,\mathrm J\approx7.05\,\mathrm{eV},\qquad T_{\mathrm F}\approx8.2\times10^4\,\mathrm K .
$$

费米速率是

$$
v_{\mathrm F}=\frac{\hbar k_{\mathrm F}}{m_{\mathrm e}}\approx1.57\times10^6\,\mathrm{m/s} .
$$

[平均自由程](lesson:physics.thermal-physics.mean-free-path)第 7 题用过约$1.6\times10^6\,\mathrm{m/s}$，说它「来自量子力学」，来历就在这里。它约是光速的二百分之一，用$\frac{\hbar^2k^2}{2m_{\mathrm e}}$没有问题。照经典的:term[热运动]{id="physics.thermal-physics.thermal-motion"}，$300\,\mathrm K$只该有$1.2\times10^5\,\mathrm{m/s}$。

简并压是

$$
p=\frac25\times8.5\times10^{28}\times1.13\times10^{-18}\,\mathrm{Pa}\approx3.8\times10^{10}\,\mathrm{Pa} .
$$

这是三十多万个大气压。桌上的铜块里，电子一直这样往外推。

最后一问要离开模型来答，模型里是墙挡着。真的铜块没有墙。电子往外一走，就离开了正离子，静电把它们拉回来。

铜块的大小，正是往外推的和往里拉的打平的地方。所以金属不用谁在外面压着。

### 例 2　六十分之一

几开以下，铜的:term[摩尔热容]{id="physics.thermal-physics.molar-heat-capacity"}（molar heat capacity）里有一份和$T$成正比，来自电子，写作$\gamma_{\mathrm e}T$。实测${\gamma_{\mathrm e}\approx0.69\,\mathrm{mJ/(mol\cdot K^2)}}$。

自由电子模型给的$\gamma_{\mathrm e}$是多少？都用到$300\,\mathrm K$，算的和测的各是能量均分的$\frac32R$的几分之几？

**为什么想到这么做**：每个原子给一个电子，1 摩尔铜就有 1 摩尔电子，$N\kB$就是$R$。[低温热容的定理](lesson:physics.thermal-physics.fermi-gas#thm-electron-heat-capacity)直接给出系数。

**推导**：

$$
\gamma_{\mathrm e}=\frac{\pi^2}2\cdot\frac R{T_{\mathrm F}}=\frac{4.93\times8.31}{8.18\times10^4}\,\mathrm{J/(mol\cdot K^2)}\approx0.50\,\mathrm{mJ/(mol\cdot K^2)} .
$$

$300\,\mathrm K$时，$\frac T{T_{\mathrm F}}$约是$0.0037$。算出的:term[热容]{id="physics.thermal-physics.heat-capacity"}和$\frac32R$之比是

$$
\frac{\frac{\pi^2}2R\frac T{T_{\mathrm F}}}{\frac32R}=\frac{\pi^2}3\cdot\frac T{T_{\mathrm F}}\approx1.2\% .
$$

再看实测的，把几开以下量到的$\gamma_{\mathrm e}$用到$300\,\mathrm K$。这时$\gamma_{\mathrm e}T$约是$0.21\,\mathrm{J/(mol\cdot K)}$。它占$\frac32R$的$1.7\%$，就是六十分之一。

经典的答案是实测的六十倍。换成自由电子模型，实测的只是它的 1.4 倍。

这 1.4 倍来自模型省掉的东西：离子的拉，电子彼此的推，还有离子跟着电子一起动。合起来，它们使铜在:term[费米能]{id="physics.thermal-physics.fermi-energy"}附近的状态更挤一些。

密度不变时，热容和$g(\varepsilon_{\mathrm F})$成正比，$g(\varepsilon_{\mathrm F})$又和质量成正比。所以常说，铜里的电子像是重了四成。由热容定出的这个质量，也常叫:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}（effective mass）。它和[有限深方势阱](lesson:physics.quantum-mechanics.finite-well#def-effective-mass)里由运动定的那个同名，数不一定相同。

## 常见误区

- 「:term[费米能]{id="physics.thermal-physics.fermi-energy"}是电子:term[热运动]{id="physics.thermal-physics.thermal-motion"}的能量。」

  它的式子里没有:term[温度]{id="physics.thermal-physics.temperature"}，冷到零开，一点也不少。定它大小的是电子有多密，不是有多热。
- 「铜里的电子不怎么收热，是因为它们难得碰一次，热传不过去。」

  室温下，它们每秒要和离子的振动碰几十万亿次。平常加热时，电子和离子一样热。温度升得同样多，电子需要的能量本来就少，因为多数电子没有空位可去。
