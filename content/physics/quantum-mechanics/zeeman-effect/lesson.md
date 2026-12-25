---
id: physics.quantum-mechanics.zeeman-effect
title: |
  塞曼效应
goal: |
  会求弱磁场和强磁场下氢原子能级的分裂。
prerequisites: [physics.quantum-mechanics.fine-structure, physics.quantum-mechanics.radiative-transitions]
minutes: 121
summary: |
  磁场比自旋-轨道耦合弱得多时，能级移动$g_J\mu_{\mathrm B}m_jB$；强得多时约移动$\mu_{\mathrm B}B(m_l+2m_s)$。
status: reviewed
---

## 这一节要回答的问题

1908 年，黑尔（George Hale）把望远镜对准太阳黑子，去看黑子的光谱。有些谱线（spectral line）在别处是一条，到了黑子里分成了几条。他由此断定，黑子里有很强的磁场（magnetic field）。

太阳离我们一亿五千万千米，没有谁去那里放过磁针。一条谱线凭什么能当磁针？

磁场使谱线分开，是塞曼（Pieter Zeeman）1896 年在实验室里发现的。照最简单的算法，每条线都该分成 3 条。可是钠的两条黄线，一条分成 4 条，另一条分成 6 条。多出来的从哪里来？

## 讲解

### 磁场加在原子上

电子有两份磁矩（magnetic dipole moment）。绕着原子核转的一份是[$-\frac{\mu_{\mathrm B}}\hbar\hat{\vb L}$](lesson:physics.quantum-mechanics.spin#def-bohr-magneton)，$\mu_{\mathrm B}$是:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton）。:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）的一份是[$-g_{\mathrm e}\frac{\mu_{\mathrm B}}\hbar\hat{\vb S}$](lesson:physics.quantum-mechanics.spin#def-g-factor)，:term[g 因子]{id="physics.quantum-mechanics.g-factor"}（g-factor）$g_{\mathrm e}$约是 2.002，这里取 2。

磁矩在磁场里的势能是[${U=-\boldsymbol\mu\cdot\vb B}$](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-magnetic-energy)。取$z$轴沿着磁场，${\vb B=B\uv z}$，${B>0}$。两份各乘上$B$，再相加。

::anchor{id="def-zeeman-hamiltonian"}
假设：一个电子在:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）里，原子核不动，它自己的磁矩不计，电子的速率比光速低得多，外面加上沿$z$轴的匀强静磁场，大小是$B$，电子的 g 因子取 2，和$B^2$成正比的一项比$\mu_{\mathrm B}B$小得多，可以丢掉。那么:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）里多出${\hat H'_{\mathrm Z}=\frac{\mu_{\mathrm B}}\hbar\bigl(\hat L_z+2\hat S_z\bigr)B}$，电子带负电已经算在里面。

读法：角动量朝着磁场的，能量升高。电子带负电，磁矩和角动量反向，朝着磁场的角动量配着逆着磁场的磁矩。

原子里有好几个电子时，每个电子各有这样一项，加起来就是。

丢掉的是什么？在磁场里，动能的写法要改，$\hat{\vb p}$换成$\hat{\vb p}+e\vb A$。这里$\vb A$是矢势（vector potential），匀强磁场的可以取${\frac12\vb B\times\vb r}$。平方展开，$\vb A$的一次项就是轨道的那一份，二次项是

$$
\frac{e^2B^2}{8m_{\mathrm e}}(x^2+y^2) .
$$

这个写法这里当已知，它的来历见[电磁势与阿哈罗诺夫-玻姆效应](lesson:physics.quantum-mechanics.aharonov-bohm#def-charged-hamiltonian)。对氢的 1s，${x^2+y^2}$的平均是$2a_0^2$，$a_0$是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）。它和$\mu_{\mathrm B}B$之比是

$$
\frac{e^2B^2a_0^2}{4m_{\mathrm e}}\Big/\frac{e\hbar B}{2m_{\mathrm e}}=\frac{eBa_0^2}{2\hbar}\approx\frac B{4.7\times10^5\,\mathrm T} .
$$

所以对 1s 来说，磁场到了$10^5\,\mathrm T$的量级，才轮到它说话。实验室里的磁场，一般不到一百特斯拉，可以放心丢掉。电子离核远时就不同了，$n$大的状态，它出头要早得多，见第 4 题和第 8 题。

::anchor{id="def-zeeman-effect"}
把原子放进磁场，原来能量相同的几个状态能量分开，一条谱线也跟着分成靠得很近的几条，这叫作:term[塞曼效应]{id="physics.quantum-mechanics.zeeman-effect"}（Zeeman effect）。

读法：没有磁场时，空间里哪个方向都一样，朝向不同的状态只好一样高。磁场挑出了一个方向，朝向不同，能量就不同了。

为什么专门起名：分开多少，由磁场的强弱来定。所以量一量谱线，就知道发光的地方有多强的磁场，这就是黑尔的磁针。

边界情况：状态只有一个的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level），没有什么可分。氦的:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）就是这样，两个电子的角动量全部抵消，一阶的移动也是 0。

先看假如没有自旋会怎样。这时${\hat H'_{\mathrm Z}=\frac{\mu_{\mathrm B}}\hbar\hat L_zB}$。原来$l$相同的状态一样高，现在各移动$m\mu_{\mathrm B}B$，等间隔地分成$2l+1$级。

:term[磁量子数]{id="physics.quantum-mechanics.magnetic-quantum-number"}（magnetic quantum number）$m$的名字，就是这样来的。[中心势](lesson:physics.quantum-mechanics.central-potentials)那一节许诺过，加上磁场以后，$m$不同的状态能量会分开。这里兑现了。

1 特斯拉的磁场里，$\mu_{\mathrm B}B$约是$5.79\times10^{-5}\,\mathrm{eV}$，折成频率是$14.0\,\mathrm{GHz}$。一个可见光的:term[光子]{id="physics.quantum-mechanics.photon"}（photon）有两三个电子伏，它只有光子能量的十万分之几。可是谱线的波长量得很准，这么小的差也看得见。

### 和谁比

真的电子有:term[自旋]{id="physics.quantum-mechanics.spin"}，事情就多一层。没有外磁场时，:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}（spin–orbit coupling）已经把:term[能级]{id="physics.quantum-mechanics.energy-level"}分开了。那时:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}（good zeroth-order states）用$l$、$j$、$m_j$编号。$j$是:term[总角动量]{id="physics.quantum-mechanics.total-angular-momentum"}（total angular momentum）的编号，$J_z$读到$m_j\hbar$。

磁场也想挑状态，它挑的是$\hat L_z$、$\hat S_z$各自确定的那些。两样东西各拉各的，听谁的，要看谁大。

一边是$\mu_{\mathrm B}B$。另一边是同一个$l$的两级之差，[两级的移动](lesson:physics.quantum-mechanics.spin-orbit-coupling#thm-spin-orbit-splitting)那条定理给出$\bigl(l+\frac12\bigr)\zeta$。$\zeta$是那里的能量，说耦合有多强。

- 弱磁场：$\mu_{\mathrm B}B$远小于这个差。先照耦合挑状态，再加上磁场。
- 强磁场：$\mu_{\mathrm B}B$远大于这个差。先照磁场挑状态，再补上耦合。
- 中间：两样差不多大。谁也不能放在后面，要一起算。

令两者相等，就得到界线在哪里。氢的 2p 分裂$45.3\,\mu\mathrm{eV}$，界线约是$0.78\,\mathrm T$。钠的 3p 分裂$2.13\,\mathrm{meV}$，界线约是$37\,\mathrm T$。同样是$1\,\mathrm T$，对钠是弱磁场，对氢的 2p 已经在中间了。

这样的界线只是量级，不是一刀切。[自旋-轨道耦合](lesson:physics.quantum-mechanics.spin-orbit-coupling)那一节，把钠的分裂折成过原子内部的磁场。那里的折法不同，得到的也是十特斯拉的量级。外磁场盖不盖得过它，就是弱和强的分别。

${l=0}$时没有这样的两级，也就没有界线。

再看两头。磁场再强，$\mu_{\mathrm B}B$也要远小于$n$不同的能级之差。$\hat L_z$、$\hat S_z$不碰径向的部分，磁场的一次项连不起$n$不同的状态。连得起它们的是丢掉的$B^2$一项，磁场到了那样强，它也大了。

磁场再弱，则要当心前面没有算的小东西。

氢的零场能级，用[三项之和的定理](lesson:physics.quantum-mechanics.fine-structure#thm-fine-structure)。它的条件照抄如下：

- 原子核是不动的点电荷，不计它的自旋，没有外场。
- 电子的 g 因子取 2，电子和原子核之间只算静电吸引，电磁场不照量子力学来处理。
- 求动能修正的平均时，$\hat p^2$左右各分一个。耦合在离核极近处截平。
- 好的零级状态存在，只算一阶。

照它说，$2s_{1/2}$和$2p_{1/2}$正好重合。真实的氢原子里，:term[兰姆移位]{id="physics.quantum-mechanics.lamb-shift"}（Lamb shift）使前者高出$1057.8\,\mathrm{MHz}$，合$4.37\,\mu\mathrm{eV}$。磁场只有百分之几特斯拉时，$\mu_{\mathrm B}B$还不到这么大，就不能把两级当作重合。

磁场再弱，原子核的自旋也要算进来。氢的 1s 有[超精细结构](lesson:physics.quantum-mechanics.fine-structure#def-hyperfine)（hyperfine structure），间隔是$1.42\,\mathrm{GHz}$。1s 的两个自旋状态要分开得比它宽得多，磁场得远大于$0.05\,\mathrm T$。下面都不计原子核的自旋。

### 弱磁场：听耦合的

照着上面的次序做。把计入:term[精细结构]{id="physics.quantum-mechanics.fine-structure"}（fine structure）以后的全部能量当作$\hat H_0$，$\hat H'_{\mathrm Z}$当作微扰（perturbation）。看其中$l$、$j$取定的一级，它有$2j+1$个状态。

微扰换了，:term[好的零级状态]{id="physics.quantum-mechanics.good-states"}要重新挑。[挑状态的定理](lesson:physics.quantum-mechanics.degenerate-perturbation#thm-good-quantum-number)要一个帮手：:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），和$\hat H_0$、$\hat H'_{\mathrm Z}$都:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）。

$\hat J_z$合格，它是$\hat L_z$和$\hat S_z$之和，和两者都对易。它和:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}、和另外两项修正也都对易，[氢原子的精细结构](lesson:physics.quantum-mechanics.fine-structure)查过。$2j+1$个状态的$m_j$各不相同，矩阵已经是对角的。

氢的$2s_{1/2}$和$2p_{1/2}$靠在一起，再请$\hat L^2$来帮忙。它也合格。两级的$l$不同，彼此之间的:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element）就是 0。

所以不管两级重合不重合，磁场都不把它们混起来，各算各的就行。不重合时，改变的只是各从哪个高度量起，分裂的算法不变。

于是移动就是[在各个状态里求平均](lesson:physics.quantum-mechanics.degenerate-perturbation#thm-degenerate-perturbation)。那条定理的条件逐条看：

- $\hat H_0$和$\hat H'_{\mathrm Z}$都厄米。这一级的简并度有限，别的:term[能级]{id="physics.quantum-mechanics.energy-level"}隔开一段距离。
- $\hat L_z$、$\hat S_z$作用上去，只在有限个状态里打转，所以这些状态都在$\hat H'_{\mathrm Z}$的定义域里。
- 好的零级状态存在，这里当已知。
- 氢原子的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）组不成一组基。那一节说过，只算一阶用不到这一条，照样能算。

要算的是${\expval{L_z+2S_z}=\expval{J_z}+\expval{S_z}}$。前一个就是$m_j\hbar$，缺的只是后一个。

先看钠的 3s。${l=0}$，没有轨道的份，${\expval{S_z}=m_j\hbar}$。所以移动是$2m_j\mu_{\mathrm B}B$，那个 2 就是:term[自旋]{id="physics.quantum-mechanics.spin"}的 g 因子。

别的能级里，轨道和自旋都有份，这个数就要另算。先给它起个名字。

::anchor{id="def-lande-g-factor"}
不计原子核的自旋，取定原子的一级。它的:term[总角动量]{id="physics.quantum-mechanics.total-angular-momentum"}（total angular momentum）的编号是$j$，$j$不是 0，$J_z$读到$m_j\hbar$。沿$z$轴加上匀强静磁场$B$，弱到$\mu_{\mathrm B}B$远小于这一级和别的能级之差（磁场连不过去的能级不算），丢掉和$B^2$成正比的项，只算一阶。这时它的$2j+1$个状态，能量的移动都写得成${g_J\mu_{\mathrm B}m_jB}$，$g_J$和$m_j$无关，可正可负，也可以是 0，这个没有单位的数$g_J$叫作这一级的:term[朗德 g 因子]{id="physics.quantum-mechanics.lande-g-factor"}（Landé g-factor）。

读法：这一级像一根磁针，$g_J$说每份角动量配上几个:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton）。

为什么要它：分成几级，由$j$定，一共$2j+1$级，间隔相等。隔多宽，由$g_J$定。两个数就把一级在弱磁场里的样子说全了。

边界情况：它和电子自旋的 g 因子，规定不一样。[那里](lesson:physics.quantum-mechanics.spin#def-g-factor)取磁矩和角动量之比的大小，总是正的，负号写在外面。这里总以玻尔磁子为单位，电子带负电的那个负号，已经算在$\hat H'_{\mathrm Z}$里。余下的$g_J$照字面取，是正是负都可以。

好几个电子的原子里，$g_J$真的可以是 0，也可以是负的，见第 5 题。是 0 时，这一级在弱磁场里一阶不分开。只有一个外层电子时，下面的式子给出的$g_J$，最小是$\frac23$，最大是 2。

移动为什么总正比于$m_j$？一般的道理见第 5 题，更一般的见[维格纳-埃卡特定理](lesson:math.representation-theory.wigner-eckart#thm-projection)。一个电子的情形，可以直接算出来。

::anchor{id="thm-lande"}
**定理（一个电子的朗德 g 因子）**　设一个电子在:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）里，原子核不动，它的磁矩不计，沿$z$轴加上匀强静磁场$B$，电子的 g 因子取 2，丢掉和$B^2$成正比的项。看$l$、$j$取定的一级，没有磁场时它的$2j+1$个状态能量相同，$\mu_{\mathrm B}B$远小于它和$l$相同的别的能级之差，好的零级状态存在，只算一阶。那么$J_z$读到$m_j\hbar$的状态，能量移动${g_J\mu_{\mathrm B}m_jB}$，${g_J=1+\frac{j(j+1)+\frac34-l(l+1)}{2j(j+1)}}$。具体说，${j=l+\frac12}$时${g_J=1+\frac1{2l+1}}$，${l\ge1}$、${j=l-\frac12}$时${g_J=1-\frac1{2l+1}}$。

:::proof
**证明**：移动是${\frac{\mu_{\mathrm B}B}\hbar\bigl(m_j\hbar+\expval{S_z}\bigr)}$，只要求$\expval{S_z}$。

先设${l\ge1}$，${j=l+\frac12}$。[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta)第 5 题（4）把这个状态按乘积展开过。自旋朝上、朝下的概率，就是两个系数的平方：

$$
P_\uparrow=\frac{l+m_j+\frac12}{2l+1},\qquad P_\downarrow=\frac{l-m_j+\frac12}{2l+1} .
$$

所以${\expval{S_z}=\frac\hbar2(P_\uparrow-P_\downarrow)=\frac{m_j\hbar}{2l+1}}$。

再看${j=l-\frac12}$。$m_j$取定时，合用的乘积只有两个，两种$j$就是它们的两个正交的组合。所以两个概率正好对调，${\expval{S_z}=-\frac{m_j\hbar}{2l+1}}$。

${l=0}$时，状态就是自旋朝上或朝下，${\expval{S_z}=m_j\hbar}$，和前一个式子一样。这就是第二种写法。

最后核对第一种写法里的分式。${j=l+\frac12}$、${j=l-\frac12}$时，它依次是

$$
\frac{l+\frac32}{2\bigl(l+\frac12\bigr)\bigl(l+\frac32\bigr)}=\frac1{2l+1},\qquad
\frac{-\bigl(l-\frac12\bigr)}{2\bigl(l-\frac12\bigr)\bigl(l+\frac12\bigr)}=-\frac1{2l+1} .
$$
:::

读法：自旋和轨道偏向同一边时，自旋的一份双倍地加进来，$g_J$大于 1。偏向相反的两边时，自旋的一份倒扣，$g_J$小于 1。

常用的三个数是

$$
s_{1/2}:\ g_J=2,\qquad p_{1/2}:\ g_J=\tfrac23,\qquad p_{3/2}:\ g_J=\tfrac43 .
$$

式子里没有径向部分的事。钠的 3p 和氢的 2p 差得远，$g_J$却一样。

朗德（Alfred Landé）1923 年写出了$g_J$的一般式子。那时还没有人用电子的自旋去解释谱线，他是从量到的谱线里凑出来的。

边界情况有三条：

- $g_J$不是磁矩和角动量真的成正比。总磁矩是${-\frac{\mu_{\mathrm B}}\hbar(\hat{\vb J}+\hat{\vb S})}$，多出的$\hat{\vb S}$一般不和$\hat{\vb J}$同向。所以[平均自旋的方程](lesson:physics.quantum-mechanics.spin-precession#thm-mean-spin-torque)不能直接搬来，它要磁矩正比于角动量。
- 在弱磁场里只看取定的一级，沿磁场的平均磁矩才正比于$m_j$。换一级，比值就换。
- 离开弱磁场，这个定理就不管用了，见下面。

### 强磁场：听磁场的

磁场很强时，次序倒过来。$\hat H_0$里先不放:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}（spin–orbit coupling），第一步只加$\hat H'_{\mathrm Z}$。这时$\hat L_z$、$\hat S_z$都合帮手的条件。它们的编号$m_l$、$m_s$就是:term[好量子数]{id="physics.quantum-mechanics.good-quantum-number"}（good quantum number）。

::anchor{id="def-paschen-back"}
设一个电子在:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）里，$l$取定，${l\ge1}$，匀强静磁场$B$沿$z$轴。$\mu_{\mathrm B}B$远大于自旋-轨道耦合使$l$相同的两级分开的距离，又远小于到$n$不同的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）的距离，而且和$B^2$成正比的项仍可以丢掉。这时好量子数由$j$、$m_j$换成$m_l$、$m_s$，从没有耦合时的位置量起，能量约移动${\mu_{\mathrm B}B(m_l+2m_s)}$，能级和谱线的样子也跟着换掉。这叫作:term[帕邢-巴克效应]{id="physics.quantum-mechanics.paschen-back-effect"}（Paschen–Back effect）。

读法：外面的磁场盖过了原子里面的。轨道和:term[自旋]{id="physics.quantum-mechanics.spin"}各自对着外磁场，不再先互相牵着。

为什么单独起名：分开的样子和弱磁场完全两样。帕邢（Friedrich Paschen）和巴克（Ernst Back）1912 年看到，磁场加强以后，谱线复杂的花样会并回简单的几条。

耦合没有消失，只是退到第二步。再对它求平均：

$$
\frac\zeta{\hbar^2}\expval{\hat{\vb L}\cdot\hat{\vb S}}=\zeta m_lm_s .
$$

点积有三对。横着的两对都会改动这两个编号，平均是 0。只剩$z$方向的一对。

有一处要查。${m_l+2m_s}$可以碰巧相等，例如${m_l=1}$自旋朝下，和${m_l=-1}$自旋朝上，都是 0。这两个状态仍旧一样高，耦合会不会把它们混起来？

不会。两者的${m_j=m_l+m_s}$，一个是$\frac12$，一个是$-\frac12$。耦合和$\hat J_z$:term[对易]{id="physics.quantum-mechanics.commutator"}，$m_j$不同就连不起来。

别的$l$也一样。${m_l+2m_s}$相等的两个状态，$m_s$必定一上一下，$m_j$也就差 1。所以求平均就够了。

边界情况：

- 拿 2p 来数，六个状态的${m_l+2m_s}$，从大到小是 2、1、0、0、负 1、负 2。只有五个不同的数，间隔都是$\mu_{\mathrm B}B$。弱磁场里，却是一级分成 4 级，另一级分成 2 级。
- ${l=0}$时没有两级可比，不论强弱，移动都是$2m_s\mu_{\mathrm B}B$。
- 钠的 3p 要远超过$37\,\mathrm T$。今天实验室里能长时间保持的磁场，最强约$45\,\mathrm T$，还远远不够。氢、锂这样分裂小的，几特斯拉就行。

### 中间：两样一起算

两样差不多大时，把$l$取定的$2(2l+1)$个状态放在一起，两项都写进矩阵，[一次对角化](lesson:physics.quantum-mechanics.degenerate-perturbation#def-near-degenerate)。

矩阵看着大，其实很小。$\hat J_z$和两项都:term[对易]{id="physics.quantum-mechanics.commutator"}（commute），$m_j$从头到尾都是:term[好量子数]{id="physics.quantum-mechanics.good-quantum-number"}（good quantum number）。$m_j$取定时至多有两个状态，每块至多是$2\times2$的。

拿${l=1}$、${m_j=\frac12}$来做。两个状态是${\ket{1,0}\ket\uparrow}$和${\ket{1,1}\ket\downarrow}$，照这个次序写。磁场的一项是对角的，给出$\mu_{\mathrm B}B$和 0。耦合的一项，照点积在这两个状态里的矩阵，合起来是

$$
\begin{pmatrix}\mu_{\mathrm B}B&\frac\zeta{\sqrt2}\\[2pt]\frac\zeta{\sqrt2}&-\frac\zeta2\end{pmatrix} .
$$

点积的矩阵在[角动量的耦合](lesson:physics.quantum-mechanics.adding-angular-momenta)第 5 题（2）里。右上角也可以直接核对：${\hat L_-\ket{1,1}=\sqrt2\,\hbar\ket{1,0}}$，${\hat S_+\ket\downarrow=\hbar\ket\uparrow}$，再乘$\frac\zeta{2\hbar^2}$。

用[两能级的准确式子](lesson:physics.quantum-mechanics.perturbation-theory#thm-two-level-exact)，

$$
E_\pm=\frac{\mu_{\mathrm B}B}2-\frac\zeta4\pm\frac12\sqrt{\Bigl(\mu_{\mathrm B}B+\frac\zeta2\Bigr)^2+2\zeta^2} .
$$

两头各核一次。磁场弱时，根号约是${\frac32\zeta+\frac13\mu_{\mathrm B}B}$，所以

$$
E_+\approx\frac\zeta2+\frac23\mu_{\mathrm B}B,\qquad E_-\approx-\zeta+\frac13\mu_{\mathrm B}B .
$$

$\frac\zeta2$和$-\zeta$正是没有磁场时的两级。后面的系数该是$g_Jm_j$，上面一级是${\frac43\times\frac12=\frac23}$，下面一级是${\frac23\times\frac12=\frac13}$，都对上了。

磁场强时，根号约是${\mu_{\mathrm B}B+\frac\zeta2}$，所以${E_+\approx\mu_{\mathrm B}B}$，${E_-\approx-\frac\zeta2}$。前一个是${m_l=0}$、:term[自旋]{id="physics.quantum-mechanics.spin"}朝上，后一个是${m_l=1}$、自旋朝下。这和强磁场的式子加上$\zeta m_lm_s$一样。

一个式子管住了两头，中间没有断开。另外四级、六级之和、哪两级会相交，见第 6 题。

### 谱线分成几条

:term[能级]{id="physics.quantum-mechanics.energy-level"}分开了，再看光。原子从一级落到另一级，靠电偶极辐射的，都要合:term[选择定则]{id="physics.quantum-mechanics.selection-rule"}（selection rule）。

先抄下[电偶极跃迁的选择定则](lesson:physics.quantum-mechanics.radiative-transitions#thm-dipole-selection)的条件：

- 一个带电的粒子在:term[中心势]{id="physics.quantum-mechanics.central-potential"}里，$\vb r$从势的中心量起。
- 不计:term[自旋]{id="physics.quantum-mechanics.spin"}，初态、末态都已:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），各有确定的$l$和$m$。
- 光的作用合乎:term[电偶极近似]{id="physics.quantum-mechanics.electric-dipole-approximation"}（electric dipole approximation）。

结论是，:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}不是 0 时，$l$变化正好 1，$m$变化 0 或$\pm1$。

现在有了自旋，要补一步。电偶极矩只和电子的位置有关，不碰自旋，所以$m_s$不变。带自旋的状态，是几个这样的状态配上自旋合成的，每一份的$m_l$都只变 0 或$\pm1$。于是

$$
\Delta m_j=0,\ \pm1 .
$$

$j$的变化也不超过 1，道理在[氢原子的精细结构](lesson:physics.quantum-mechanics.fine-structure)例 2 里。光带走的角动量，相当于${l=1}$的一份，照角动量的耦合，$j$至多差 1。

$m$变多少，还管着光怎样振动。[那条定理](lesson:physics.quantum-mechanics.radiative-transitions#thm-dipole-selection)后面的两条讲过理由，结果是：

- $m_j$不变的，像一根顺着磁场的天线，电场沿$z$轴振动。顺着磁场看过去，收不到它。
- $m_j$变 1 的，电偶极矩的$x$、$y$分量一样大，相位差四分之一圈，合起来绕着磁场转。顺着磁场看，光的电场方向在转，这就是:term[圆偏振]{id="physics.optics.circular-polarization"}（circular polarization）。横着看，圆成了一条线段，电场垂直于磁场来回振动。

自旋不起作用时，结果最整齐。

::anchor{id="thm-normal-zeeman"}
**定理（正常塞曼效应，normal Zeeman effect）**　设原子核不动，它的磁矩不计，原子放在匀强静磁场$B$里，丢掉和$B^2$成正比的项，磁场的作用只算一阶，只看电偶极辐射。又设下面两种情形有一种成立：（1）上下两级里，各电子的:term[总自旋]{id="physics.quantum-mechanics.total-spin"}（total spin）都是 0，每一级是总的轨道角动量取定的一组状态；（2）只有一个电子，在中心势里，上下两级各取定$l$，磁场强到:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}（spin–orbit coupling）可以不计。那么没有磁场时频率是$\nu_0$的一条谱线，分成频率是$\nu_0$和${\nu_0\pm\frac{\mu_{\mathrm B}B}h}$的三条，和是哪两级无关。

:::proof
**证明**：情形（1），总自旋是 0，磁场的一项只剩$\frac{\mu_{\mathrm B}B}\hbar\hat L_z$，$\hat{\vb L}$是各电子的轨道角动量之和。$L_z$读到$m\hbar$的状态，移动$m\mu_{\mathrm B}B$。情形（2），移动是${\mu_{\mathrm B}B(m_l+2m_s)}$，而$m_s$在发光时不变。

所以两种情形里，光的频率都只移动$\frac{\mu_{\mathrm B}B}h$乘上$m$的变化。这里$m$说的是轨道的那一份。

再看$m$能变多少。对每个电子，[角动量算符](lesson:physics.quantum-mechanics.angular-momentum)第 5 题（1）证过${\comm{\hat L_z}{\hat z}=0}$，由另两式又得${\comm{\hat L_z}{\hat x\pm i\hat y}=\pm\hbar(\hat x\pm i\hat y)}$。把各个电子加起来，两式照旧。拿$L_z$读到$m\hbar$、$m'\hbar$的两个状态去夹，

$$
(m'-m)\,\mel{m'}{\hat z}m=0,\qquad (m'-m\mp1)\,\mel{m'}{\hat x\pm i\hat y}m=0 .
$$

所以$m$的变化只能是 0 或$\pm1$，至多三条。

三条是不是都在？没有磁场时，各个方向都一样，电偶极矩沿三个坐标轴振动的份一样大。由上面两式，沿$z$轴的一份来自$m$不变的，横着的两份来自$m$变 1 的，两种都有。

再把整个原子绕$x$轴转半圈。$z$轴掉了头，$m$全部变号，加 1 的就成了减 1 的。转过的和没转的一样多，加 1 的和减 1 的也就一样多。加上磁场，只算一阶，用的还是这些状态，三条一条也不缺。
:::

读法：上下两级各分成许多级，间隔却一样宽。落下来时，只要$m$的变化相同，频率就相同，全都叠在一起。

镉（cadmium）的红线$643.8\,\mathrm{nm}$，上下两级的总自旋都是 0，合情形（1）。不必等磁场很强，它就分成这三条。

每特斯拉隔开$14.0\,\mathrm{GHz}$，式子里没有原子自己的事。洛伦兹（Hendrik Lorentz）1896 年不知道有能级，用一个经典的电子去算，得到的三条线和这里一样。塞曼量出间隔，由它得到了那个带电粒子的电荷和质量之比。经典的算法怎么会对，见第 7 题。

横着磁场看，三条都在，中间一条的电场沿着磁场，两边的垂直于磁场。顺着磁场看，中间一条没有了，只剩两边的两条圆偏振光。

两边的两条，转的方向相反。设磁场朝着你，先看频率高的一条，它的上面一级$m$大 1。两级:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来，:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}（electron cloud）绕着轴怎样分布，只看${\varphi-\omega t}$，$\varphi$是方位角，所以整团云逆时针转。

频率低的那条，正好反过来。

磁场掉过头去，两条就对换。所以谱线不只说磁场有多强，还说它朝着我们还是背着我们。黑尔正是查了两条线的转向，才敢说那是磁场。黑子里的磁场后来量得很准，中间常有零点几特斯拉，是地面上的几千倍。

### 「反常」其实是常情

钠的黄线不合这个定理。3s 的$g_J$是 2，3p 的两级是$\frac23$和$\frac43$，都不一样。上下两级的间隔不同，$m_j$变化相同的线就不再叠在一起。

::anchor{id="def-anomalous-zeeman"}
磁场弱到上下两级都不和别的级混起来，谱线分成的条数或者间隔却和正常塞曼效应不同，叫作反常塞曼效应（anomalous Zeeman effect）。

读法：不是三条，或者是三条而间隔不对。

为什么会有：至少有一级的$g_J$不是 1，一般是:term[自旋]{id="physics.quantum-mechanics.spin"}有份。

边界情况：同一条谱线，磁场换了，叫法也会换。磁场强到出现:term[帕邢-巴克效应]{id="physics.quantum-mechanics.paschen-back-effect"}以后，又大致回到正常的三条。

大多数谱线都是「反常」的。1896 年还不知道有自旋，能算出的只有三条，多出来的就成了反常。

泡利（Wolfgang Pauli）1920 年代初为它苦恼。有人见他在哥本哈根街上闷闷不乐，问他怎么了。他说，想着反常塞曼效应的人，怎么高兴得起来。

## 几何图像

![左右两栏。左栏是钠的 589.6 nm 一条，上面的 3p 1/2 分成靠得近的两级，下面的 3s 1/2 分成隔得远的两级，四支箭头从上往下连着它们。右栏是 589.0 nm 一条，上面的 3p 3/2 分成等间隔的四级，下面同样是 3s 1/2 的两级，六支箭头。每支箭头正下方是一根短线，画在频率的横轴上。左栏的短线在负三分之四、负三分之二、三分之二、三分之四处，右栏的在负三分之五、负一、负三分之一、三分之一、一、三分之五处。竖的点线标着没有磁场时的位置](sodium.svg)

钠的两条黄线在弱磁场里，见例 1。每一级旁边写着$m_j$，同一栏里级与级的距离都按同一比例画，3p 到 3s 的距离没有按比例。横轴是频率的移动，以$\frac{\mu_{\mathrm B}B}h$为单位。

蓝色的箭头$m_j$不变，短线画在横轴上方，电场沿着磁场。绿色的$m_j$变 1，画在下方。短线的长短不表示亮暗。遮去上方的，就是顺着磁场看到的样子。

:::anim{component="function-plot"}
range: { x: [0, 3], y: [-6, 7] }
functions:
  - expr: "x/2 - 0.25 + 0.5*sqrt((x+0.5)^2 + 2)"
    label: |
      $m_j=\frac12$，上
  - expr: "0.5 + 2*x"
    label: |
      $m_j=\frac32$
  - expr: "x/2 - 0.25 - 0.5*sqrt((x+0.5)^2 + 2)"
    label: |
      $m_j=\frac12$，下
  - expr: "0.5 - 2*x"
    label: |
      $m_j=-\frac32$
  - expr: "-x/2 - 0.25 + 0.5*sqrt((x-0.5)^2 + 2)"
    label: |
      $m_j=-\frac12$，上
  - expr: "-x/2 - 0.25 - 0.5*sqrt((x-0.5)^2 + 2)"
    label: |
      $m_j=-\frac12$，下
:::

${l=1}$的六级，从弱磁场一直到强磁场。横轴（图上写作 x）是$\frac{\mu_{\mathrm B}B}\zeta$，纵轴（图上写作 y）是能量，以$\zeta$为单位，从没有:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}（spin–orbit coupling）时的位置量起。

最左边是两级，在$\frac12$和$-1$。刚离开左边时，上面一级散成四条，斜率是$\pm2$和$\pm\frac23$。下面一级散成两条，斜率是$\pm\frac13$。

到了右边，最上、最下两条照旧，中间四条的斜率渐渐变成 1、0、0 和负 1。六条线在最右边从上往下排，$m_j$依次是

$$
\tfrac32,\quad \tfrac12,\quad -\tfrac12,\quad \tfrac12,\quad -\tfrac12,\quad -\tfrac32 .
$$

氢的 2p，横轴上的 1 约是$0.52\,\mathrm T$。

## 例题

### 例 1　钠的 4 条和 6 条

1890 年代末，分光镜做得更好了。人们看清，钠的两条黄线在磁场里，$589.6\,\mathrm{nm}$的一条分成 4 条，$589.0\,\mathrm{nm}$的一条分成 6 条。前一条来自$3p_{1/2}$，后一条来自$3p_{3/2}$，都落到$3s_{1/2}$。磁场约$1\,\mathrm T$。

（1）各条的频率移动多少？是不是正好 4 条和 6 条？

（2）顺着磁场看，各剩几条？

（3）$1\,\mathrm T$时，每一组从头到尾铺开多少$\mathrm{nm}$？和两条黄线的间隔$0.597\,\mathrm{nm}$比一比。取${\mu_{\mathrm B}=5.79\times10^{-5}\,\mathrm{eV/T}}$，${hc=1240\,\mathrm{eV\cdot nm}}$。

**为什么想到这么做**：$1\,\mathrm T$比$37\,\mathrm T$小得多，是弱磁场，用$g_J$就行。每条线的移动，是上面一级的移动减去下面一级的。把合规矩的$m_j$一对一对列出来，再看有没有重合。

**推导**：（1）以$\mu_{\mathrm B}B$为单位，各级在$g_Jm_j$处：

| 哪一级 | $g_J$ | 分成的各级在哪里 |
| --- | --- | --- |
| $3s_{1/2}$ | 2 | $\pm1$ |
| $3p_{1/2}$ | $\frac23$ | $\pm\frac13$ |
| $3p_{3/2}$ | $\frac43$ | $\pm\frac23$，$\pm2$ |

先列$3p_{1/2}$的。${\Delta m_j=0,\pm1}$全都许可，两级配两级，一共 4 对：

| 上面的$m_j$ | 下面的$m_j$ | 移动 | $m_j$，下减上 |
| --- | --- | --- | --- |
| $\frac12$ | $\frac12$ | ${\frac13-1=-\frac23}$ | 0 |
| $-\frac12$ | $-\frac12$ | ${-\frac13+1=\frac23}$ | 0 |
| $\frac12$ | $-\frac12$ | ${\frac13+1=\frac43}$ | $-1$ |
| $-\frac12$ | $\frac12$ | ${-\frac13-1=-\frac43}$ | 1 |

再列$3p_{3/2}$的。四级配两级有 8 对。其中最上面的一级配下面的$-\frac12$，最下面的一级配$\frac12$，$m_j$都变了 2，不许。剩下 6 对：

| 上面的$m_j$ | 下面的$m_j$ | 移动 | $m_j$，下减上 |
| --- | --- | --- | --- |
| $\frac12$ | $\frac12$ | ${\frac23-1=-\frac13}$ | 0 |
| $-\frac12$ | $-\frac12$ | ${-\frac23+1=\frac13}$ | 0 |
| $\frac32$ | $\frac12$ | ${2-1=1}$ | $-1$ |
| $-\frac32$ | $-\frac12$ | ${-2+1=-1}$ | 1 |
| $\frac12$ | $-\frac12$ | ${\frac23+1=\frac53}$ | $-1$ |
| $-\frac12$ | $\frac12$ | ${-\frac23-1=-\frac53}$ | 1 |

每张表里，移动各不相同，所以正好 4 条和 6 条。原来的位置上，一条也没有剩下。

（2）$m_j$不变的收不到。前一组去掉$\pm\frac23$，剩 2 条。后一组去掉$\pm\frac13$，剩 4 条。

（3）移动一个单位，波长约变${\frac{\lambda^2}{hc}\mu_{\mathrm B}B}$。取${\lambda=589\,\mathrm{nm}}$，

$$
\frac{589^2\times5.79\times10^{-5}}{1240}\,\mathrm{nm}\approx0.0162\,\mathrm{nm} .
$$

前一组铺开$\frac83$个单位，约$0.043\,\mathrm{nm}$。后一组铺开$\frac{10}3$个，约$0.054\,\mathrm{nm}$。

两组都不到黄线间隔的十分之一。所以磁场只是把每条线各自化成一小簇，两簇隔得远远的。1896 年塞曼的分光镜还分不开这一小簇，他看到的只是两条线都变宽了。

### 例 2　关在磁场里的反氢

反氢（antihydrogen）由反质子和正电子组成，要用磁场关住，磁场约$1\,\mathrm T$。[氢原子的精细结构](lesson:physics.quantum-mechanics.fine-structure)例 1 说，量它的:term[能级]{id="physics.quantum-mechanics.energy-level"}时，要把磁场的影响扣掉。现在来看这份影响有多大。

（1）先看氢的 2p，${m_j=\frac12}$的两级。磁场是$0.1$、$1$、$3\,\mathrm T$时，各在哪里？弱磁场、强磁场的式子各差多少？取${\zeta=30.2\,\mu\mathrm{eV}}$，${\mu_{\mathrm B}=57.88\,\mu\mathrm{eV/T}}$。

（2）换成反氢，2p 的六级会不会不同？

**为什么想到这么做**：界线是$0.78\,\mathrm T$，三个磁场正好在它的下面、附近和上面。准确的$E_\pm$有现成的式子，拿它当标准去量两个近似。

**推导**：（1）能量以$\mu\mathrm{eV}$为单位，从没有:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}时的位置量起。$1\,\mathrm T$时${\mu_{\mathrm B}B=57.9}$，

$$
\begin{aligned}
E_\pm&=\frac{57.9}2-\frac{30.2}4\pm\frac12\sqrt{(57.9+15.1)^2+2\times30.2^2}\\
&\approx21.4\pm42.3 .
\end{aligned}
$$

得$-20.9$和$63.7$。两个近似，用讲解里两头各核一次时的式子，三个磁场都算出来：

| $B$ | 准确 | 照弱磁场 | 照强磁场 |
| --- | --- | --- | --- |
| $0.1\,\mathrm T$ | $-28.4$，$19.1$ | $-28.3$，$19.0$ | $-15.1$，$5.8$ |
| $1\,\mathrm T$ | $-20.9$，$63.7$ | $-10.9$，$53.7$ | $-15.1$，$57.9$ |
| $3\,\mathrm T$ | $-17.5$，$176.0$ | $27.7$，$130.9$ | $-15.1$，$173.6$ |

$0.1\,\mathrm T$时弱磁场的式子只差$0.1$。$3\,\mathrm T$时强磁场的式子只差二点几。$1\,\mathrm T$时两个都差得多，弱的差 10，强的差约 6。

（2）正电子带正电，磁矩和角动量同向，$\hat H'_{\mathrm Z}$变一个负号。自旋-轨道耦合只看$V$和两份角动量，不变。

变号，等于把磁场掉个头。把$z$轴也掉个头，$m_j$全部变号，就回到氢的情形。所以六级的能量一个也不差，只是氢里标着$m_j$的一级，在反氢里标着$-m_j$。

$1\,\mathrm T$对 2p 来说不强也不弱，移动有几十微电子伏，和:term[精细结构]{id="physics.quantum-mechanics.fine-structure"}（fine structure）自己一样大。拿这时的反氢和没有磁场的氢直接比，差出来的主要是这份移动。要么把氢也放进同样的磁场，要么先把这份移动扣掉。要扣，两个近似都不够用，得老老实实地对角化。

从表里还看得出，没有哪个磁场是两套标号突然交班的地方。随着磁场加强，一个式子慢慢变坏，另一个慢慢变好。

## 常见误区

- 「谱线分成了几条，就说明上面那一级分成了几级。」钠的 4 条，来自 2 级配 2 级，6 条来自 4 级配 2 级。[正常塞曼效应](lesson:physics.quantum-mechanics.zeeman-effect#thm-normal-zeeman)里，上面一级哪怕分成 5 级、7 级，线也只有三条。条数由上下两级和:term[选择定则]{id="physics.quantum-mechanics.selection-rule"}一起定。
- 「磁场把原子撕成了几份，每份发一条线。」一个原子一次只放一个:term[光子]{id="physics.quantum-mechanics.photon"}，频率是几条里的一条。几条线都看见，是因为有许多原子，各从各的状态落下来。
- 「强磁场里，:term[自旋-轨道耦合]{id="physics.quantum-mechanics.spin-orbit-coupling"}没有了。」它还在，只是比外磁场的作用小。$m_l$不是 0 的各级上，还留着$\zeta m_lm_s$，磁场加强，这一份也不变小。
