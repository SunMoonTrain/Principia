---
id: physics.condensed-matter.electrical-resistivity
title: |
  金属的电阻与准粒子
goal: |
  会说明低温下电子为什么能走上一毫米不撞，并由杂质、声子和电子互撞推出电阻随温度怎样变。
prerequisites: [physics.condensed-matter.phonons, physics.thermal-physics.fermi-gas, physics.quantum-mechanics.bloch-electrons, physics.quantum-mechanics.fermi-golden-rule, physics.electromagnetism.poisson-equation]
minutes: 115
summary: |
  电子难得互撞，因为没有空位；电阻来自杂质和格子的抖动。
status: reviewed
---

## 这一节要回答的问题

1965 年，有人把一块极纯的铜单晶（single crystal）冷到 4 开，量它的电阻（resistance）。由量到的数倒推，里面的电子平均要走将近一毫米，才被拦下一次。

一毫米的路上，排着三百多万个铜原子。每个原子边上，还有一个和它一样乱跑的电子。

原子挡在面前，它不撞。别的电子迎面冲来，它也不撞。凭什么？

## 讲解

### 挪动的是整个费米球

1900 年，德鲁德（Paul Drude）说，电子像弹珠，撞在一个个离子上，电阻就是这样来的。这幅图有三处对不上：

- 走得太远。室温的铜里，电子一次能穿过一百七十来个原子，见[平均自由程](lesson:physics.thermal-physics.mean-free-path)第 7 题。
- 该收的热没有收。电子的热容（heat capacity）只有经典答案的几十分之一，见[简并费米气体](lesson:physics.thermal-physics.fermi-gas)。
- 霍尔电势差有时反号，见[能带中的电子与有效质量](lesson:physics.quantum-mechanics.bloch-electrons)。

可是他的${\sigma=\frac{ne^2\tau}m}$一直好用。这是[电导率](lesson:physics.electromagnetism.current-density#def-ohm)（electrical conductivity），$n$是每单位体积里能跑的电子数。图是错的，式子为什么对？

加上电场，到底是全体电子慢慢地漂，还是薄薄一层全速地跑？要回答，先把$\tau$说准。

::anchor{id="def-relaxation-time"}
金属里每个电子的平均动量（momentum）是$\vb p$，它偏离了 0。撤去电场以后，碰撞使它照${\dv{\vb p}t=-\frac{\vb p}\tau}$减小，$\tau$就叫作:term[弛豫时间]{id="physics.condensed-matter.relaxation-time"}（relaxation time）。碰撞的作用只用这一个数来代表：每个状态上多出、缺少的电子，也都照同一个$\tau$消掉。这叫作弛豫时间近似（relaxation-time approximation）。

读法：每过$\tau$这么久，剩下的定向动量只有原来的$\frac1e$。

为什么这样定义：电阻管的是定向的动量丢得多快，不管撞了几次。拐角是$\theta$的一次碰撞，原来方向上的动量平均丢掉${1-\cos\theta}$那么大的一份。拐角很小时，要许多次才抵得上一次大拐弯。

边界情况：要是每次碰撞都把方向打得全乱，$\tau$就是两次碰撞之间的平均时间。这正是德鲁德的说法。碰撞要是一点也不改变总动量，次数再多，$\tau$也是无穷大。

::anchor{id="thm-shifted-sphere"}
**定理（费米球的挪动）**　设自由电子气体每单位体积有$n$个电子，碰撞的作用用弛豫时间近似，处在不随时间变的匀强电场$\boldsymbol{\mathcal E}$里，电场很弱。那么稳定以后，平均动量是$-e\tau\boldsymbol{\mathcal E}$，费米球（Fermi sphere）近似地整个挪开了$-\frac{e\tau\boldsymbol{\mathcal E}}\hbar$，电导率是${\sigma=\frac{ne^2\tau}m}$。

:::proof
**证明**：电场使每个波矢都以$-\frac{e\boldsymbol{\mathcal E}}\hbar$的快慢挪，[标号受力](lesson:physics.quantum-mechanics.bloch-electrons#thm-crystal-momentum-force)就是这样变的。全体齐步走，球的形状不变。碰撞使多出、缺少的电子都照同一个$\tau$消掉，电场弱时，等于把整个球往回拉。平均动量满足

$$
\dv{\vb p}t=-e\boldsymbol{\mathcal E}-\frac{\vb p}\tau .
$$

稳定时左边是 0，${\vb p=-e\tau\boldsymbol{\mathcal E}}$，除以$\hbar$就是球挪开的距离。电流密度（current density）是$n(-e)\frac{\vb p}m$，等于$\frac{ne^2\tau}m\boldsymbol{\mathcal E}$。
:::

读法：$\tau$越长，球挪得越开，电流越大。

铜导线里的电场约$0.02\,\mathrm{V/m}$，$\tau$约$2.5\times10^{-14}\,\mathrm s$。球只挪了$0.8\,\mathrm{m^{-1}}$，是它半径的一百八十亿分之一，见下面的图。

![左右两幅。左边是两个一样大的圆，虚线圆写着没有电场，实线圆写着有电场，整个往右挪了一点，和电子受的力同向。两圆不重合的地方是左右两个月牙，右边的涂了浅色，左边的空着。右边月牙里有一根很短的黑箭头，写着只偏一点；一根长的蓝箭头从右边月牙指到左边月牙，写着拐个大弯。右边是一个直角三角形，横轴是一个电子撞完高出费米能多少，纵轴是另一个高出多少，两条直角边都是 ε，三角形里写着许可，斜边外面写着合起来超过 ε、能量不够](shift.svg)

看左边一幅。球里面照旧占满，变了的只是两个月牙：前沿多了一层电子，后沿空出一层。碰撞就是把电子从前沿搬回后沿。这一层贴着:term[费米面]{id="physics.condensed-matter.fermi-surface"}（Fermi surface），速率约是费米速率$v_{\mathrm F}$。

只算这一层，对不对得上？费米能（Fermi energy）$\varepsilon_{\mathrm F}$处，每单位体积、每单位能量的状态数是${g=\frac{3n}{2\varepsilon_{\mathrm F}}}$，见[费米能的定理](lesson:physics.thermal-physics.fermi-gas#thm-fermi-energy)。和力成$\theta$角处，月牙的厚度折成能量是$e\mathcal E\tau v_{\mathrm F}\cos\theta$，电子顺着力的速度是$v_{\mathrm F}\cos\theta$。$\cos^2\theta$的平均是$\frac13$，所以电导率是

$$
\frac13e^2v_{\mathrm F}^2\tau\,g=\frac13e^2v_{\mathrm F}^2\tau\cdot\frac{3n}{mv_{\mathrm F}^2}=\frac{ne^2\tau}m .
$$

两种说法是同一笔电流。德鲁德照头一种算，所以式子活了下来。

::anchor{id="def-electron-mean-free-path"}
${\ell=v_{\mathrm F}\tau}$叫作金属里电子的平均自由程（mean free path）。它是电子走多远，定向的动量才丢掉大半。

为什么拿它来说：路程可以直接和原子的间距、样品的粗细比。边界情况：丝比$\ell$还细时，电子先碰到丝的表面，这时电阻率还和粗细有关。下面都设样品够粗。

室温的铜里，$\ell$约$39\,\mathrm{nm}$。为什么这样长？把可能挡路的一个个查过去。

### 整齐的格子不挡路

第一个是离子。离子排得整整齐齐时，电子处在布洛赫态（Bloch state）。这是定态（stationary state），[平均速度一直不变](lesson:physics.quantum-mechanics.bloch-electrons#thm-bloch-velocity)。几百万个原子，它一个也没有「撞」。

所以离子这一头，挡得住它的只有不整齐的地方：杂质，还有格子的抖动。这两样放到后面。

剩下的难题是别的电子。铜里相邻两个电子约隔$0.23\,\mathrm{nm}$，排斥能约$6\,\mathrm{eV}$，和它们的动能一样大。这可不是小麻烦。

### 第一道保护：排斥传不远

护着电子的有两道。头一道只救得了一半，先看它能救多少。

别的电子会让路。一个电子走到哪里，周围的电子就被推开一点，露出后面的正电。远处看，它的电荷就被抵消了。

::anchor{id="thm-thomas-fermi-screening"}
**定理（:term[托马斯-费米屏蔽]{id="physics.condensed-matter.thomas-fermi-screening"}，Thomas–Fermi screening）**　设自由电子气体处在均匀的正电底子上，合起来不带电，温度比费米温度低得多。${\lambda_{\mathrm{TF}}=\sqrt{\frac{2\varepsilon_0\varepsilon_{\mathrm F}}{3ne^2}}}$叫作托马斯-费米长度。设电子很密，$\lambda_{\mathrm{TF}}$比费米波长$\frac{2\pi}{k_{\mathrm F}}$长得多，放进的点电荷$Q$大小和$e$差不多。那么从离它一个费米波长以外，到几个$\lambda_{\mathrm{TF}}$远，电势（electric potential）近似是${\varphi=\frac Q{4\pi\varepsilon_0r}e^{-r/\lambda_{\mathrm{TF}}}}$。

:::proof
**证明**：把每一小块地方各当作一盒电子。平衡时，各处填到的总能量一样高，不然电子会从高处流到低处。

电势是$\varphi$的地方，电子的势能是$-e\varphi$。总能量填到同一个高度，动能就能填到${\varepsilon_{\mathrm F}+e\varphi}$。多出的电子每单位体积有$ge\varphi$个，电荷密度（charge density）是${\rho=-e^2g\varphi}$。由泊松方程（Poisson's equation），

$$
\nabla^2\varphi=-\frac\rho{\varepsilon_0}=\frac{e^2g}{\varepsilon_0}\varphi=\frac\varphi{\lambda_{\mathrm{TF}}^2} ,\qquad g=\frac{3n}{2\varepsilon_{\mathrm F}} .
$$

这正是[被屏蔽的点电荷](lesson:physics.electromagnetism.poisson-equation)那道例 2 里的方程。

每一小块要比费米波长宽，里面的电势又要差不多，$|e\varphi|$还得比$\varepsilon_{\mathrm F}$小得多。离点电荷不到一个费米波长的地方，这样算不成立。

可是那一块比$\lambda_{\mathrm{TF}}$小得多，里面多出的电子很少，挡不掉多少。所以往里走，电势要接上$\frac Q{4\pi\varepsilon_0r}$。远处要趋于 0。这样定下来的解就是要证的。
:::

读法：走开几个$\lambda_{\mathrm{TF}}$，就感觉不到这个电荷了。[德拜屏蔽](lesson:physics.electromagnetism.poisson-equation#def-debye)（Debye screening）里，是热运动不让电荷贴得太紧。这里是泡利不相容原理（Pauli exclusion principle）不让。

铜的$\lambda_{\mathrm{TF}}$是$0.055\,\mathrm{nm}$，不到相邻电子间距的四分之一。

边界情况：平常的金属都没有这样密。铜的费米波长是$0.46\,\mathrm{nm}$，比$\lambda_{\mathrm{TF}}$还长。所以这个数只说得出量级。

够了吗？把别的电子都看成半径$0.055\,\mathrm{nm}$的圆片，一片的面积是$\pi\lambda_{\mathrm{TF}}^2$。走过的路上，每米要碰上$n\pi\lambda_{\mathrm{TF}}^2$片。这样算，$1.2\,\mathrm{nm}$就撞一次，离$39\,\mathrm{nm}$还差三十多倍，更别说一毫米。

### 第二道保护：撞完没有空位

剩下的要靠泡利。先冷到绝对零度。球里填满了，球外是空的。有一个电子的能量比$\varepsilon_{\mathrm F}$高出$\varepsilon$，它去撞球里的一个。

撞完以后，两个电子都得有空位去，所以都要落在球外。可是能量一共只多出$\varepsilon$，撞的是哪一个、撞完落在哪里，都没有多少余地。

先数一个小的。设能量是一级一级的，0 级和往下的全满，1 级和往上的全空。一个电子坐在第 4 级，搭档从 0 级或更低处来。撞完两个电子都至少在 1 级，加起来不超过 4 级。

把两个电子撞完各在第几级写成一对，许可的结局是

$$
(1,1),\quad(1,2),\quad(2,1),\quad(1,3),\quad(2,2),\quad(3,1) ,
$$

一共 6 种。结局定了，搭档从哪一级来也就定了。换别的级数去数：

| 起先坐在第几级 | 1 | 2 | 4 | 8 | 16 |
| --- | --- | --- | --- | --- | --- |
| 结局有几种 | 0 | 1 | 6 | 28 | 120 |

级数加倍，结局差不多变成四倍，越往后越准。只高出一级的，一种结局也没有，它撞不成。

::anchor{id="thm-no-empty-states"}
**定理（互撞的机会）**　设自由电子气体在绝对零度，再添一个能量是${\varepsilon_{\mathrm F}+\varepsilon}$的电子，${0<\varepsilon\ll\varepsilon_{\mathrm F}}$。电子之间的作用够弱，互撞的速率可以照黄金规则算，:term[费米面]{id="physics.condensed-matter.fermi-surface"}附近矩阵元的大小只看方向，几乎不随能量变。那么它每秒撞上别的电子的机会，和$\varepsilon^2$成正比。

:::proof
**证明思路**：能量都从$\varepsilon_{\mathrm F}$量起。搭档原来在$-y$，撞完两个电子在$\varepsilon_1$、$\varepsilon_2$，三个数都是正的。能量守恒给出${\varepsilon_1+\varepsilon_2=\varepsilon-y}$，所以

$$
\varepsilon_1>0,\qquad\varepsilon_2>0,\qquad\varepsilon_1+\varepsilon_2<\varepsilon .
$$

拿$\varepsilon_1$、$\varepsilon_2$当两根轴，这是一个直角三角形，就是图的右边一幅。两条直角边都是$\varepsilon$，面积是$\frac12\varepsilon^2$。每取一点，搭档的$y$也就定了。

末态按$\varepsilon_1$、$\varepsilon_2$分成小块，照[分组求和](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule-groups)相加。$\varepsilon$很小，状态挤得多密，方向有多少种选法，在三角形里几乎处处一样。三维里，动量守恒只限制方向，给一个趋于常数的因子。所以总的速率和面积成正比。
:::

读法：高出的能量减半，撞的机会只剩四分之一。贴着费米面的电子，绝对零度时一次也撞不成。

和不理会泡利相比，搭档只剩薄薄一层能用，落脚的地方也只剩薄薄一层。两处各打一个$\frac\varepsilon{\varepsilon_{\mathrm F}}$的折扣。所以机会大约变为$\bigl(\frac\varepsilon{\varepsilon_{\mathrm F}}\bigr)^2$，前面可以差几倍。

温度不是 0 时，费米面上下几个$\kB T$之内都有空位。搭档要在这一层里找，落脚的地方也要在这一层里找，各给一个$\kB T$，合起来就是$(\kB T)^2$。把占据的机会仔细平均进去，对正在费米面上的电子，$\varepsilon^2$要换成$\frac12(\pi\kB T)^2$，约五个$(\kB T)^2$（这里不证）。所以它互撞的次数和$T^2$成正比。

室温的铜里，$\frac{\kB T}{\varepsilon_{\mathrm F}}$是$0.0037$，打折以后只剩一万五千分之一。$1.2\,\mathrm{nm}$变成了约$20\,\mathrm{\mu m}$。

### 可以一个个地数

电子彼此的作用这样大，却难得互撞一次。于是仍旧可以把它们一个个地数，这件事值得起个名字。

::anchor{id="def-quasiparticle"}
许多有相互作用的费米子（fermion）冷到极低时，可以有这样的激发：带着确定的波矢，能量比费米能高出$\varepsilon$，或者是球里的空位，缺了$\varepsilon$。它的寿命$\tau$比$\frac\hbar\varepsilon$长得多，可以一个一个地数。这样的激发叫作:term[准粒子]{id="physics.condensed-matter.quasiparticle"}（quasiparticle）。

读法：它带着周围让路的一群一起走，走得够久，就当它是一个东西。

为什么拿$\frac\hbar\varepsilon$来比：活了$\tau$的状态，能量只准到[能级宽度](lesson:physics.quantum-mechanics.fermi-golden-rule#def-level-width)（level width）$\frac\hbar\tau$。它要比$\varepsilon$小得多，说「能量高出$\varepsilon$」才有意思。别的系统里，活得久、可以一个个数的激发，也常叫准粒子，能量从哪里量起，到那里再说。

拿铜来算。高出$0.1\,\mathrm{eV}$的电子，照上面的折扣，$\frac\hbar\tau$约$2\times10^{-4}\,\mathrm{eV}$，差了几百倍。$\varepsilon$越小，$\frac\hbar\tau$按平方变小，比得越悬殊。越靠近:term[费米面]{id="physics.condensed-matter.fermi-surface"}，它越像一个粒子。

可是$\varepsilon^2$那条定理设了作用够弱，铜里的排斥却和动能一样大。折扣还算数吗？

通常还算数。折扣不靠作用弱，靠的是没有空位。只要费米面还在，撞的强弱在它附近也不忽然变大，平方就不变。作用强，改的只是前面的系数。

1956 年，朗道（Lev Landau）由此说明，相互作用很强也不要紧。准粒子和不带作用的粒子一个对一个。电荷、自旋（spin）不变，一个状态仍至多放一个，费米球的体积也不变。

变的只是几个数，头一个是质量。周围的电子要跟着让路，它推起来就更费劲。这里只叙述，不推。

液态氦-3 里，不加压时，准粒子的质量约是一个氦-3 原子的 3 倍。有的铈化合物里，电子重到上千倍，见第 8 题。

边界情况：离费米面远了，寿命就不够长。电子之间要是有一点吸引，也会出事，它们会成对，变成:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity）。

铜氧化物里，准粒子还说不说得通，没有定，见[还没有答案的超导](lesson:physics.condensed-matter.unconventional-superconductors)。

从这里起，说金属里的「电子」，指的都是准粒子。

### 互撞为什么几乎不算电阻

互撞还有一条，更要紧。两个电子撞来撞去，总动量不变。自由电子气体的电流正好是总动量乘$-\frac em$，所以互撞再多，电流也不减。

晶体里守恒的不是动量，是晶体动量（crystal momentum）。[电子的](lesson:physics.quantum-mechanics.band-structure#def-crystal-momentum)和:term[声子]{id="physics.condensed-matter.phonon"}（phonon）[的](lesson:physics.condensed-matter.phonons#def-crystal-momentum)都是$\hbar$乘波矢。两处是同一种账，都只对到差一个倒格矢（reciprocal lattice vector）$\vb G$为止。

两个电子互撞，前后的$\vb k$之和差一个不为 0 的$\vb G$，也叫[翻转过程](lesson:physics.condensed-matter.phonons#def-umklapp)（umklapp process）。这时动量才交得出去，由格子接住。这样的互撞给电阻添一份，和$T^2$成正比。铜里它很小，冷到几开才量得出。

### 挡路的一：杂质

现在回头看不整齐的东西。混进一个别的原子，电子到了那里就会偏开。

杂质很重，电子撞它，能量几乎不变，只换方向。泡利这回挡不挡？

设一个状态占着的机会是$f$，能量相同的另一个是$f'$。从前一个去后一个的快慢正比于$f(1-f')$，回来的正比于$f'(1-f)$。两者相减是${f-f'}$。「有没有空位」的因子自己约掉了，和一个电子单独走一样。

所以撞杂质的机会里没有温度。冷到底，它也不减少。

每单位体积有$n_{\mathrm i}$个杂质，每个的有效截面（cross section）是$\sigma_{\mathrm i}$，那么走$\frac1{n_{\mathrm i}\sigma_{\mathrm i}}$才撞上一次。设铜里一千个原子换掉一个，$\sigma_{\mathrm i}$约是一个原子大小，$0.05\,\mathrm{nm^2}$。电子冷到底也只走得了$240\,\mathrm{nm}$左右。要走一毫米，杂质大约得少到几百万分之一。

### 挡路的二：格子在抖

离子挪开平衡位置$\vb u$，那里的势能就变了一点，小的时候和$\vb u$成正比。矩阵元和位移成正比，速率就和位移的平方成正比。所以问题变成：[原子抖得多厉害](lesson:physics.condensed-matter.phonons#thm-mean-square-displacement)？

::anchor{id="thm-high-temperature-resistivity"}
**定理（高温的电阻率）**　设晶体由一种原子组成，满足抖动那条定理的条件，电子只因格子的抖动而散射，只算到位移的一次项，${\theta_{\mathrm D}\ll T\ll T_{\mathrm F}}$，$\theta_{\mathrm D}$是德拜温度（Debye temperature）。体积不随温度变时，电阻率（resistivity）和$T$成正比。

:::proof
**证明思路**：一份:term[声子]{id="physics.condensed-matter.phonon"}的能量至多$\kB\theta_{\mathrm D}$，比$\kB T$小得多。电子收放一份，能量几乎不变，和撞杂质一样。

速率里，每个简正模（normal mode）各出一份，正比于它的位移的平方平均。温度够高时，每个简正模平均有$\kB T$的能量，其中势能占一半。所以位移的平方平均和$T$成正比。各份加起来，$\frac1\tau$和$T$成正比，${\rho=\frac m{ne^2\tau}}$也一样。
:::

读法：绝对温度加倍，抖动的平方加倍，电子走得只剩一半远。

估一估大小。把每个离子当作一个圆片，半径就是它往旁边抖开的方均根距离，面积约$2\pi\expval{u_x^2}$。铜的$\theta_{\mathrm D}$取$343\,\mathrm K$，室温时一个方向抖$7.6\,\mathrm{pm}$。这样算，电子走$32\,\mathrm{nm}$撞一次。

量到的是$39\,\mathrm{nm}$。这样粗的估算，合得这么好有几分运气。可是它说明了路为什么长：挡路的圆片，半径不到原子的十分之一。

冷下来，声子冻住，电阻掉得更快。

::anchor{id="thm-low-temperature-resistivity"}
**定理（低温的电阻率）**　设:term[费米面]{id="physics.condensed-matter.fermi-surface"}是球面，声子合德拜模型（Debye model），处在平衡。电子一次只收或放一个声子，没有翻转过程，散射的强弱只看格子伸缩了百分之几，不看整块挪了多少。${T\ll\theta_{\mathrm D}}$，这时醒着的声子，波矢都比$k_{\mathrm F}$短得多。那么格子的抖动给出的电阻率和$T^5$成正比。

:::proof
**证明思路**：只数幂次，分两头数。碰撞的次数给$T^3$，每次的效力给$T^2$。

醒着的声子能量约是$\kB T$，波矢约是${K=\frac{\kB T}{\hbar v_{\mathrm s}}}$，$v_{\mathrm s}$是声速。所以$K$和$T$成正比。

电子收放一个声子，自己的波矢就挪开$K$左右。先数次数，它有两个因子。

第一，有多少地方可去。电子的能量变得极少，它只能从费米面上的一点，挪到面上相隔$K$左右的另一点。那是面上的一小块圆，面积正比于$K^2$，给$T^2$。

第二，每一处有多容易去。波长很长时，相邻的格子几乎一起挪，伸缩只有位移的$Ka$倍上下，$a$是格子的长。平方以后有$K^2$。

位移的平方有多大？设这种声子的角频率是$\omega$，平均有$\bar n$个，能量是$\bar n\hbar\omega$。势能占其中一半，它又正比于$\omega^2$乘位移的平方。所以位移的平方平均正比于$\frac{\bar n}\omega$。

醒着的声子，$\bar n$约是 1，$\omega$正比于$K$。和上面的$K^2$合起来，正比于$K$，给$T$。两个因子相乘，次数是$T^3$。

再看效力，就是每次丢多少动量。拐角约是${\theta=\frac K{k_{\mathrm F}}}$，丢掉的一份是${1-\cos\theta\approx\frac{\theta^2}2}$，又给$T^2$。

空位的机会、放声子的一份，也都只看$\frac{\hbar\omega}{\kB T}$。换成以它为变量去求和，$T$的幂整个提得出来，剩下一个和温度无关的数。次数乘效力，是$T^5$。
:::

读法：冷下来，不但撞得少，每撞一次还只偏一点。

铜在$10\,\mathrm K$时，$\frac K{k_{\mathrm F}}$约是$0.04$，这样的声子使电子偏两度。能量高几倍的声子也有不少，照德拜模型一起算进去，平均偏六七度。大约要撞一百次，定向的动量才丢掉大半。

边界情况：真的费米面不是球，翻转过程也多少有一些。声子也不全处在平衡，它们会被电子带着一起走。所以量到的幂次在 5 上下，各种金属不全一样。

布洛赫（Felix Bloch）1930 年推出了这个幂次。系数要算一个积分，这里不写。

### 两样加在一起

十九世纪中叶，电报线用的铜有好有坏，差别在杂质。1864 年，马西森（Augustus Matthiessen）和沃格特（Carl Vogt）发表了一张表。里面有五根不纯的铜丝，量的是冰点和沸点的导电本领，以冰点的硬拉银丝为 100：

| 铜丝 | $0\,^\circ\mathrm C$ | $100\,^\circ\mathrm C$ |
| --- | --- | --- |
| 含微量锡 | 92.912 | 66.863 |
| 含微量锌 | 86.719 | 63.786 |
| 商品铜一 | 78.467 | 59.351 |
| 商品铜二 | 79.155 | 59.633 |
| 商品铜三 | 95.294 | 68.324 |

好铜跌得多，坏铜跌得少，每根都不一样。现在取倒数，换成电阻率。以$10^4$除以表里的数，冰点到沸点各涨了

$$
41.9,\qquad41.5,\qquad41.0,\qquad41.4,\qquad41.4 .
$$

五根丝，涨的几乎一样多。热带来的那一份，不管你原来有多脏。

::anchor{id="thm-matthiessens-rule"}
**定理（:term[马西森定则]{id="physics.condensed-matter.matthiessens-rule"}，Matthiessen's rule）**　设杂质少，不改变能带和格子的振动。电子撞杂质、撞:term[声子]{id="physics.condensed-matter.phonon"}互不相干，两种速率在:term[费米面]{id="physics.condensed-matter.fermi-surface"}上又各自处处相同。那么${\frac1\tau=\frac1{\tau_{\mathrm i}}+\frac1{\tau_{\mathrm{ph}}}}$，电阻率是${\rho=\rho_0+\rho_{\mathrm{ph}}(T)}$，$\rho_0$只看杂质，和温度无关，$\rho_{\mathrm{ph}}$和杂质无关。

:::proof
**证明**：撞杂质和收放声子，走到不同的末态。照[分组求和](lesson:physics.quantum-mechanics.fermi-golden-rule#thm-golden-rule-groups)，速率相加。${\rho=\frac m{ne^2}\cdot\frac1\tau}$，所以电阻率也相加。
:::

读法：两样挡路的各挡各的，电阻率相加。相加的是电阻率，不是电导率。

边界情况：两种速率在费米面上分布得不一样时，相加就不准。真的金属常差百分之几，上面的五个数也不全相同。

::anchor{id="def-residual-resistivity"}
一块不:term[超导]{id="physics.condensed-matter.superconductivity"}的金属冷到接近绝对零度，声子的一份没有了。剩下的电阻率$\rho_0$叫作:term[剩余电阻率]{id="physics.condensed-matter.residual-resistivity"}（residual resistivity）。室温的电阻和液氦温度的电阻之比，叫作剩余电阻比（residual resistivity ratio）。

读法：$\rho_0$是杂质和排错的位置留下的底。为什么要用比：同一根丝两次相除，长短粗细都约掉了，不用尺子就知道有多纯。

边界情况：少数杂质和温度有关，见第 5 题。

### 拿一根铜丝来对

1959 年，有人把一根纯度$99.999\%$的铜丝从$295\,\mathrm K$一路量到$15\,\mathrm K$，画在下面「几何图像」里。先减去杂质的一份，再看剩下的涨得多快：

| 从哪里到哪里 | 量到的 | 照$T^5$ | 照$T$ |
| --- | --- | --- | --- |
| $20\,\mathrm K$到$30\,\mathrm K$ | 7.9 倍 | 7.6 倍 | 1.5 倍 |
| $200\,\mathrm K$到$295\,\mathrm K$ | 1.60 倍 | 7.0 倍 | 1.48 倍 |

冷的一头合五次方，热的一头合一次方。热的一头差了一成，主要因为$200\,\mathrm K$还没有比德拜温度高，那时抖得最快的一些振动没有全醒。铜热了会胀，离子拴得松一些，也添一点。

中间没有简单的幂次。从$50\,\mathrm K$到$100\,\mathrm K$涨到 7 倍，这时有的:term[声子]{id="physics.condensed-matter.phonon"}醒了，有的还冻着。

### 哪些是推的，哪些是估的

- $\varepsilon^2$、$T^2$、$T^5$这些幂次是数出来的，条件都写在定理里。
- 屏蔽的长度、$1.2\,\mathrm{nm}$、打几折，只是量级，差几倍不奇怪。1958 年起有人仔细算过铜这样密的电子气，互撞的寿命和这里估的同一量级。
- 电子当作自由的，对钠、铜还行。换成过渡金属，式子里的$n$、$m$都要另外定。

## 几何图像

讲解里费米球的那幅再看一眼。短箭头从前面的月牙到前面的月牙，电流几乎没有少，冷的:term[声子]{id="physics.condensed-matter.phonon"}就是这样。长箭头从前面搬到后面，一次就把动量反了过来，杂质和室温的声子多半是这样。右边的三角形，边长减半，面积只剩四分之一。

下面是 1959 年的那根铜丝。

![两轴都是对数的图。横轴是温度，从 10 到 400 开；纵轴是电阻率，从 0.0001 到 1 多，单位是 10 的负 8 次方欧姆米。实心点是量到的：15 开到 20 开几乎贴着一条水平的点线，写着杂质的一份，约 0.0027；往右越来越陡，再往后变缓。空心圈是减去杂质以后的，从 15 开到 40 开，落在一条很陡的蓝色虚线附近，写着和 T 的五次方成正比。150 开以上的实心点落在一条较缓的蓝色虚线附近，写着和 T 成正比](copper.svg)

在对数的轴上，幂次就是斜率。两条蓝线的斜率是 5 和 1，各只对准了一个点。空心圈是实心点减去同一个数，温度更高时两者几乎重合，就不再画。

换一根更脏的铜丝，水平的点线抬高，蓝线不动。

## 例题

### 例 1　将近一毫米

铜在$20\,^\circ\mathrm C$的电导率是$5.96\times10^7\,\mathrm{S/m}$。每立方米有$8.5\times10^{28}$个能跑的电子，费米速率是$1.57\times10^6\,\mathrm{m/s}$。

1965 年的那块单晶，室温（$300\,\mathrm K$）和$4\,\mathrm K$的电阻之比是 23000。几何图像里 1959 年的那根铜丝，室温的电阻率是$1.70$，冷到底剩$0.0027$，单位都是$10^{-8}\,\Omega\,\mathrm m$。两块铜的原料，标的都是$99.999\%$。

电子在室温走多远？冷到底，在这两块里各走多远？

**为什么想到这么做**：$\sigma$里只有$\tau$不知道，可以由它反推，再乘$v_{\mathrm F}$就是路程。冷下来，电子的密度、质量、费米速率都不变。所以电阻变为几分之一，$\ell$就变为几倍。

**推导**：室温时

$$
\tau=\frac{m_{\mathrm e}\sigma}{ne^2}=\frac{9.11\times10^{-31}\times5.96\times10^7}{8.5\times10^{28}\times(1.60\times10^{-19})^2}\,\mathrm s\approx2.5\times10^{-14}\,\mathrm s .
$$

${\ell=v_{\mathrm F}\tau\approx39\,\mathrm{nm}}$。铜原子平均相隔$0.23\,\mathrm{nm}$，这是一百七十来个。

单晶里，${\ell\approx23000\times39\,\mathrm{nm}\approx0.9\,\mathrm{mm}}$。沿着原子挨得最紧的方向，每$0.256\,\mathrm{nm}$一个，路过约三百五十万个。1959 年的铜丝，比是${\frac{1.70}{0.0027}\approx630}$，${630\times39\,\mathrm{nm}\approx0.025\,\mathrm{mm}}$。

标的纯度一样，电子走的路差了三十多倍。室温时，两块几乎分不出来。电子走一毫米，用$0.6$纳秒。在那以前，它不知道晶体里还有毛病。

### 例 2　同一个电子，两种对手

室温的铜里，一个电子隔多久和别的电子互撞一次？和碰:term[声子]{id="physics.condensed-matter.phonon"}比，差多少倍？冷到$4\,\mathrm K$呢？开头那一毫米里，拦它的是谁？

不理会泡利时，电子走$1.2\,\mathrm{nm}$撞一次。铜的费米能是$7.05\,\mathrm{eV}$。$300\,\mathrm K$时，$\kB T$是$0.0259\,\mathrm{eV}$。

**为什么想到这么做**：先当泡利不管事，再打一个折。折扣讲解已经有了，是$\frac12\bigl(\frac{\pi\kB T}{\varepsilon_{\mathrm F}}\bigr)^2$。

**推导**：室温的折扣是

$$
\frac12\Bigl(\frac{3.14\times0.0259}{7.05}\Bigr)^2\approx6.7\times10^{-5} .
$$

所以要走${\frac{1.2\,\mathrm{nm}}{6.7\times10^{-5}}\approx18\,\mathrm{\mu m}}$，除以$v_{\mathrm F}$，约$11\,\mathrm{ps}$才互撞一次。碰声子只隔$0.025\,\mathrm{ps}$。前者稀少得多，约是后者的五百分之一。

冷到$4\,\mathrm K$，折扣再变为$\frac1{5600}$，路程就有约$0.1\,\mathrm m$。这个数差上几倍也不要紧，它比一毫米长得多。

声子呢？拿那根铜丝在$20\,\mathrm K$的数，按$T^5$推到$4\,\mathrm K$，声子的一份不到室温的百万分之一。单靠它，电子能走几十厘米。

所以那一毫米里，拦住电子的是几百万分之一的杂质和排错的位置。挤在它身边的别的电子，几乎当它不在。

## 常见误区

- 「铜里的电子多半互不碰面，是因为中间很空。」不理会泡利，$1.2\,\mathrm{nm}$就该撞一次，一点也不空。撞不成，是因为撞完没有地方去。
- 「原子冷到绝对零度还在抖，所以再纯的金属也有剩下的电阻。」零点的抖动不挡路。抖动要拦住电子，得给它一个:term[声子]{id="physics.condensed-matter.phonon"}，或者收走一个。绝对零度时，晶体没有声子可给，电子也没有多余的能量去放，剩下的电阻来自杂质和排错的位置。
- 「每撞一次，电流就断一截。」要看拐了多大的弯，也要看动量交给了谁。只偏几度的不算什么，两个电子互撞，总动量还在它们手里。
