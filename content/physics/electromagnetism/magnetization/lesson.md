---
id: physics.electromagnetism.magnetization
title: |
  磁化与束缚电流
goal: |
  会由磁化强度求束缚电流，并区分顺磁、抗磁和铁磁。
prerequisites: [physics.electromagnetism.magnetic-dipole, physics.electromagnetism.polarization]
minutes: 60
summary: |
  磁化强度的旋度和切向分量，就是磁介质里的束缚电流。
status: reviewed
---

## 这一节要回答的问题

一块直径两厘米、厚一厘米的强磁铁，表面正中的:term[磁场]{id="physics.electromagnetism.magnetic-field"}（magnetic field）约有$0.4\,\mathrm T$。想用同样大小的线圈做出同样的磁场，绕着它流的:term[电流]{id="physics.electromagnetism.electric-current"}（electric current）总共得有约一万安。可是磁铁里没有导线，这一万安在哪里流？

磁铁能吸起铁钉，却吸不动铜片和木块。铁和它们差在哪里？

## 讲解

### 磁介质和磁化

原子里的电子绕核运动，相当于一个小电流环。电子本身还有:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），也带着:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}（magnetic dipole moment）。所以许多原子、分子带着一个磁矩。它的大小和:term[玻尔磁子]{id="physics.quantum-mechanics.bohr-magneton"}（Bohr magneton）${\mu_{\mathrm B}\approx9.27\times10^{-24}\,\mathrm{J/T}}$同一个量级，见[电流受到的磁力](lesson:physics.electromagnetism.magnetic-force-on-currents)例 2。

在多数物质里，没有:term[外磁场]{id="physics.electromagnetism.magnetic-field"}时，这些磁矩的方向杂乱，平均起来抵消。放进磁场以后，会发生两件事：

- 原有的磁矩受力矩$\vb m\times\vb B$，倾向于转到顺着磁场的方向，见[电流受到的磁力](lesson:physics.electromagnetism.magnetic-force-on-currents#thm-torque)。
- 加上磁场的过程中，每个原子里电子的轨道运动都稍稍改变。于是多出一个和磁场反向的小磁矩。这要用到:term[电磁感应]{id="physics.electromagnetism.electromagnetic-induction"}（electromagnetic induction），见[感生电场](lesson:physics.electromagnetism.induced-electric-field)。

两件事的结果，都是一块物质里出现了总的磁矩。

::anchor{id="def-magnetic-material"}
物质放进磁场里，原子的磁矩转向磁场，或者产生新的磁矩，这种现象叫作磁化（magnetization）。从磁化的角度看，物质叫作:term[磁介质]{id="physics.electromagnetism.magnetic-material"}（magnetic material）。

读法：磁介质不是一类特殊的物质，只是看物质的一个角度。

为什么这样定义：任何物质都会被磁化，只是程度相差极大。

边界情况：:term[电介质]{id="physics.electromagnetism.dielectric"}（dielectric）只指:term[绝缘体]{id="physics.electromagnetism.insulator"}（insulator）。磁介质却包括:term[导体]{id="physics.electromagnetism.conductor"}（conductor），铜、铝也会被磁化。真空里没有原子，不会被磁化。

::anchor{id="def-magnetization"}
在磁介质里取一小块体积$\Delta V$，它比原子大得多，又比我们关心的尺度小得多。其中所有原子的磁矩之和除以$\Delta V$，叫作那里的:term[磁化强度]{id="physics.electromagnetism.magnetization"}（magnetization）$\vb M$，单位是$\mathrm{A/m}$。

读法：$\vb M$是磁矩的密度，体积$\dd V$里的磁矩就是$\vb M\,\dd V$。

为什么这样定义：和:term[极化强度]{id="physics.electromagnetism.polarization"}（polarization density）一样，不必逐个原子去算。

边界情况：每立方米有$n$个原子，磁矩都是$\vb m$时，${\vb M=n\vb m}$。磁矩的方向杂乱、加起来抵消时，原子虽然有磁矩，$\vb M$仍是零。

它的单位${\mathrm{A\,m^2/m^3}=\mathrm{A/m}}$，正好和:term[面电流密度]{id="physics.electromagnetism.current-density"}（surface current density）的相同。下面会看到，这不是巧合。

### 束缚电流

把磁化的:term[磁介质]{id="physics.electromagnetism.magnetic-material"}分成许多小块，每一小块的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}$\vb M\,\dd V$，都可以看成一个小电流环。

- $\vb M$均匀时，相邻两个环挨着的那一段，:term[电流]{id="physics.electromagnetism.electric-current"}一个朝这边，一个朝那边，正好抵消。只有表面上剩下没有抵消的一圈，见几何图像。
- $\vb M$不均匀时，相邻两环的电流大小不同，体内也剩下一些。

这些电流在原子尺度上流动，不能用导线引出来。它们产生的:term[磁场]{id="physics.electromagnetism.magnetic-field"}，却和导线里的电流产生的一样。

::anchor{id="def-bound-current"}
磁化的磁介质里，由原子的磁矩合起来、在体内或表面上流动的电流，叫作:term[束缚电流]{id="physics.electromagnetism.bound-current"}（bound current）。它的:term[体电流密度]{id="physics.electromagnetism.current-density"}（volume current density）记作$\vb J_{\mathrm b}$，面电流密度记作$\vb K_{\mathrm b}$。除此以外的电流，例如导线里传导的电流，叫作:term[自由电流]{id="physics.electromagnetism.free-current"}（free current），记作$\vb J_{\mathrm f}$、$\vb K_{\mathrm f}$、$I_{\mathrm f}$。

读法：导线里的自由电流，是电子一路跑过去。束缚电流里没有电子跑远，它是许多小电流环合起来的总账。

为什么分成两种：自由电流可以用电源控制，束缚电流由磁化定。求磁场时，两种都要算进去。这一节只讨论它们都不随时间变的情形。

::anchor{id="thm-bound-current"}
定理（束缚电流与:term[磁化强度]{id="physics.electromagnetism.magnetization"}）：真空中一块磁化强度为$\vb M$的磁介质，体内的束缚电流密度是${\vb J_{\mathrm b}=\curl\vb M}$，表面上的束缚面电流密度是${\vb K_{\mathrm b}=\vb M\times\uv n}$，$\uv n$是表面向外的法线方向。磁介质在外面和里面（在比原子大的尺度上平均）产生的磁场，就是这些束缚电流的磁场。

:::proof
**证明思路**：体积$\dd V'$里的磁矩是$\vb M\,\dd V'$，它在$\vb r$处的:term[磁矢势]{id="physics.electromagnetism.vector-potential"}（magnetic vector potential）见[磁偶极子](lesson:physics.electromagnetism.magnetic-dipole#def-magnetic-dipole)。各块相加：

$$
\vb A=\frac{\mu_0}{4\pi}\int\frac{\vb M\times(\vb r-\vb r')}{|\vb r-\vb r'|^3}\dd V' .
$$

$\nabla'$表示对$\vb r'$求导，${\nabla'\frac{1}{|\vb r-\vb r'|}=\frac{\vb r-\vb r'}{|\vb r-\vb r'|^3}}$。由[向量微分恒等式](lesson:math.vector-calculus.vector-identities)，

$$
\vb M\times\nabla'\frac{1}{|\vb r-\vb r'|}=\frac{\nabla'\times\vb M}{|\vb r-\vb r'|}-\nabla'\times\frac{\vb M}{|\vb r-\vb r'|}.
$$

对整块磁介质积分。第一项正是体电流密度为$\nabla'\times\vb M$的电流产生的磁矢势，见[磁矢势的积分公式](lesson:physics.electromagnetism.vector-potential#thm-vector-potential-integral)。

第二项用高斯公式（divergence theorem）的一个推论：

$$
\int_V\curl\vb F\,\dd V=\oint_S\uv n\times\vb F\,\dd a .
$$

它这样来：对任一常矢量$\vb c$，${\vb c\cdot\curl\vb F=\divg(\vb F\times\vb c)}$，两边积分，右边用高斯公式。于是第二项变成

$$
\frac{\mu_0}{4\pi}\oint_S\frac{\vb M\times\uv n}{|\vb r-\vb r'|}\dd a' ,
$$

正是面电流密度为$\vb M\times\uv n$的面电流产生的磁矢势。

场点在磁介质里面时，紧挨着它的几块不能当作远处的:term[磁偶极子]{id="physics.electromagnetism.magnetic-dipole"}（magnetic dipole）。平均以后结论仍然成立，这里不证。
:::

读法：磁化强度打转的地方，体内有电流。磁化强度贴着表面的分量有多大，表面上每米宽就流着多少电流。

边界情况：$\vb M$垂直于表面时，${\vb M\times\uv n=\vb 0}$，这块表面上没有束缚电流。例如条形磁铁的两个端面，见例 1。

束缚电流不会在哪里积累:term[电荷]{id="physics.electromagnetism.electric-charge"}（electric charge）。体内${\divg\vb J_{\mathrm b}=\divg(\curl\vb M)=0}$，流到表面的，又由表面上的电流接走。

拿它和[电介质与极化](lesson:physics.electromagnetism.polarization#thm-bound-charge)对照：

| :term[电介质]{id="physics.electromagnetism.dielectric"} | 磁介质 |
| --- | --- |
| :term[极化强度]{id="physics.electromagnetism.polarization"}$\vb P$ | 磁化强度$\vb M$ |
| 体内${\rho_{\mathrm b}=-\divg\vb P}$ | 体内${\vb J_{\mathrm b}=\curl\vb M}$ |
| 表面${\sigma_{\mathrm b}=\vb P\cdot\uv n}$ | 表面${\vb K_{\mathrm b}=\vb M\times\uv n}$ |

:term[电偶极子]{id="physics.electromagnetism.electric-dipole"}（electric dipole）挨着排起来，表面上露出电荷。电流环挨着排起来，表面上露出电流。

### 顺磁性和抗磁性

::anchor{id="def-para-dia"}
放进:term[磁场]{id="physics.electromagnetism.magnetic-field"}以后，:term[磁化强度]{id="physics.electromagnetism.magnetization"}和磁场同向，磁场撤去后磁化随即消失，这种性质叫作:term[顺磁性]{id="physics.electromagnetism.paramagnetism"}（paramagnetism）。磁化强度和磁场反向的，叫作:term[抗磁性]{id="physics.electromagnetism.diamagnetism"}（diamagnetism）。

读法：顺磁的物质顺着磁场磁化，抗磁的物质逆着磁场磁化。

为什么分成两种，是因为来源不同：

- 顺磁性多半来自原子原有的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}。磁场要它们转过来，热运动又不断把它们打乱，所以磁化很弱，温度越高越弱。1895 年，居里（Pierre Curie）在博士论文里测出，许多顺磁物质的磁化和绝对温度成反比。
- 抗磁性来自磁场改变电子的轨道运动。每种物质都有，在有原子磁矩的物质里，通常被顺磁性盖过。

边界情况：

- 室温下，常见的物质里两者都极弱。磁场是一特斯拉时，铝的磁化强度约为$18\,\mathrm{A/m}$，水约为$-7\,\mathrm{A/m}$，铋约为$-130\,\mathrm{A/m}$。
- 铝的顺磁性主要来自能在金属里跑动的电子，几乎不随温度变。所以「和绝对温度成反比」不是对每一种都成立。
- 超导体（superconductor）的抗磁性极强，能把不太强的磁场完全挡在外面。

抗磁的物质在不均匀的磁场里，被推向磁场弱的地方。顺磁的物质相反，因为磁矩和磁场同向时，被拉向磁场强的地方，见[磁偶极子](lesson:physics.electromagnetism.magnetic-dipole)第 6 题。

1845 年，法拉第（Michael Faraday）发现，强电磁铁的磁极会推开一块重玻璃（heavy glass）。铋也一样。磁场足够强时，这个推力能托住整个物体。1997 年，盖姆（Andre Geim）等人在约$16\,\mathrm T$的磁场里，让一只活青蛙悬浮了起来。

### 铁磁性

::anchor{id="def-ferromagnetism"}
铁、钴、镍和它们的许多合金里，相邻原子的磁矩会自发地排成同一个方向，在不太强的磁场里就能磁化到接近饱和，撤去磁场后还会留下一部分磁化，这种性质叫作:term[铁磁性]{id="physics.electromagnetism.ferromagnetism"}（ferromagnetism）。磁矩排齐的一个个小区域叫作:term[磁畴]{id="physics.electromagnetism.magnetic-domain"}（magnetic domain）。温度超过一定值，热运动把自发的排列打乱，铁磁性消失，变成:term[顺磁性]{id="physics.electromagnetism.paramagnetism"}，这个温度叫作:term[居里温度]{id="physics.electromagnetism.curie-temperature"}（Curie temperature）。

读法：顺磁的物质里，每个原子各自为政。铁磁的物质里，一大群原子的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}先结成一队，:term[磁场]{id="physics.electromagnetism.magnetic-field"}只要调动整队就行。

为什么单独起名：它比顺磁性强得太多。铁磁化到饱和时，${M\approx1.7\times10^6\,\mathrm{A/m}}$，大约是上面铝的十万倍。这就是磁铁吸得起铁钉、吸不动铜片和木块的原因。铜和木头是抗磁的，只受到极弱的推力。

::anchor{id="def-exchange-interaction"}
[让相邻磁矩排齐的](lesson:physics.condensed-matter.spin-waves)，不是它们之间的磁力（那太弱了），而是量子力学的:term[交换作用]{id="physics.electromagnetism.exchange-interaction"}（exchange interaction）。

既然自发排齐，为什么铁钉平常不是磁铁？1907 年，外斯（Pierre Weiss）提出：没有磁化的铁分成许多磁畴，方向各不相同，平均起来抵消。后来知道，加上磁场时，顺着磁场的磁畴长大，别的磁畴转向。

边界情况：铁的居里温度约为$1043\,\mathrm K$（$770\,^\circ\mathrm C$）。烧到这个温度以上的铁，磁铁就吸不起来了。

铁磁性物质的磁化，还和它以前经历过的磁场有关，所以能做成永磁铁。怎样描述这种「记忆」，见[磁场强度与线性磁介质](lesson:physics.electromagnetism.magnetic-intensity#def-hysteresis)。

## 几何图像

![左：均匀磁化的磁介质截面，每一小块是一个小电流环，相邻两环挨着的电流互相抵消；右：只剩下沿表面流动的一圈束缚电流](bound-currents.svg)

左图是一块均匀磁化的:term[磁介质]{id="physics.electromagnetism.magnetic-material"}的横截面，$\vb M$垂直纸面向外。每个小方块代表一小块体积的:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}，画成一个逆时针的小电流环。

相邻两个方块挨着的边上，两股:term[电流]{id="physics.electromagnetism.electric-current"}大小相等、方向相反，互相抵消。沿外边界的电流没有伙伴，连成一圈。这就是右图里的:term[束缚电流]{id="physics.electromagnetism.bound-current"}${\vb K_{\mathrm b}=\vb M\times\uv n}$。

右手四指沿这圈电流弯曲，拇指指向$\vb M$，和电流环的磁矩一样。

## 例题

### 例 1　条形磁铁

圆柱形磁铁长为$L$，半径为$a$，${L\gg a}$。它沿轴均匀磁化，:term[磁化强度]{id="physics.electromagnetism.magnetization"}为${\vb M=M\uv z}$。求:term[束缚电流]{id="physics.electromagnetism.bound-current"}，以及磁铁中段里的:term[磁场]{id="physics.electromagnetism.magnetic-field"}。

**为什么想到这么做**：$\vb M$均匀，${\curl\vb M=\vb 0}$，体内没有束缚电流，只要看表面。侧面的法线是$\uv s$，两个端面的法线是$\pm\uv z$，分别算$\vb M\times\uv n$。

**推导**：

- 侧面上，${\vb K_{\mathrm b}=M\uv z\times\uv s=M\uv\psi}$。
- 两个端面上，${M\uv z\times(\pm\uv z)=\vb 0}$。

所以这块磁铁等于一个长:term[螺线管]{id="physics.electromagnetism.solenoid"}（solenoid）：:term[电流]{id="physics.electromagnetism.electric-current"}绕着侧面流，每单位长度是$M$，相当于${nI=M}$。中段的磁场沿轴，大小是$\mu_0M$，见[安培环路定理](lesson:physics.electromagnetism.ampere-law#thm-solenoid)。

强的永磁铁，$M$约为$1.0\times10^6\,\mathrm{A/m}$，这时${\mu_0M\approx1.3\,\mathrm T}$。:term[磁场线]{id="physics.electromagnetism.magnetic-field-line"}（magnetic field line）从$\vb M$指向的那一端（N 极）出来，在外面绕到另一端（S 极）进去。

开头那块磁铁也是这样，只是短得多。它的$M$也约为$1.0\times10^6\,\mathrm{A/m}$，厚一厘米，侧面上的束缚电流就是

$$
1.0\times10^6\,\mathrm{A/m}\times0.010\,\mathrm m=1.0\times10^4\,\mathrm A .
$$

一万安就在磁铁的侧面上流。没有哪个电子绕着磁铁跑完一圈，它是无数个原子的磁矩合起来的。

把它看成一圈圈圆线圈，磁场加起来，表面正中约为$0.4\,\mathrm T$。它没有$\mu_0M$那么大，因为磁铁短，那里又是端面。

### 例 2　均匀磁化的球

半径为$R$的球均匀磁化，${\vb M=M\uv z}$。求:term[束缚电流]{id="physics.electromagnetism.bound-current"}、球的总:term[磁矩]{id="physics.electromagnetism.magnetic-moment"}和球心的:term[磁场]{id="physics.electromagnetism.magnetic-field"}。

**为什么想到这么做**：$\vb M$均匀，只有表面电流${\vb K_{\mathrm b}=\vb M\times\uv r}$。它绕着$z$轴流动，可以分成许多同轴的圆:term[电流]{id="physics.electromagnetism.electric-current"}。各自在轴上的磁场，用[圆线圈轴线上的磁场](lesson:physics.electromagnetism.biot-savart#thm-loop-axis)求出，再相加。

**推导**：设$\theta$是$\uv r$和磁化方向的夹角，${\vb K_{\mathrm b}=M\uv z\times\uv r=M\sin\theta\,\uv\psi}$。

取$\theta$到$\theta+\dd\theta$的一圈。它宽$R\,\dd\theta$，所以电流是${\dd I=MR\sin\theta\,\dd\theta}$。它的半径是$R\sin\theta$，圈上每一点到球心都是$R$。它在球心产生的磁场沿$\vb M$，大小是

$$
\frac{\mu_0\,\dd I\,(R\sin\theta)^2}{2R^3}=\frac{\mu_0M}{2}\sin^3\theta\,\dd\theta .
$$

各圈相加，用到${\int_0^\pi\sin^3\theta\,\dd\theta=\frac43}$，球心的磁场就是$\frac23\mu_0\vb M$。

总磁矩是各小块的磁矩之和，$\frac43\pi R^3\vb M$。所以远处看，它就是磁矩这么大的一个:term[磁偶极子]{id="physics.electromagnetism.magnetic-dipole"}。

球心的磁场比长磁铁中段的$\mu_0M$小，同样是因为球不够长。球里别处、球外近处的磁场怎样，见第 5 题。

这个积分以前算过，见[磁偶极子](lesson:physics.electromagnetism.magnetic-dipole)第 5 题。转动的带电球面，面电流也正比于$\sin\theta$。把那里的$\sigma\omega R$换成$M$，就是这里的球。

## 常见误区

- 「:term[束缚电流]{id="physics.electromagnetism.bound-current"}是假想的，不产生:term[磁场]{id="physics.electromagnetism.magnetic-field"}。」它们是原子的磁矩合起来的效果，不能用导线引出来。它们的磁场，却和导线里的:term[电流]{id="physics.electromagnetism.electric-current"}产生的一样真实。
- 「均匀磁化的物体里没有电流，所以它不产生磁场。」体内的束缚电流确实抵消了，表面上却有一圈。条形磁铁的磁场就来自它（例 1）。
- 「所有物质都会被磁铁吸引。」:term[抗磁性]{id="physics.electromagnetism.diamagnetism"}的物质被推开，只是推力通常极小。:term[顺磁性]{id="physics.electromagnetism.paramagnetism"}的物质被吸引的力通常也很小。平常能被磁铁明显吸起来的，是:term[铁磁性]{id="physics.electromagnetism.ferromagnetism"}和性质相近的物质，例如铁和磁铁矿。
- 「:term[磁化强度]{id="physics.electromagnetism.magnetization"}的单位和磁场一样。」$\vb M$的单位是$\mathrm{A/m}$，和:term[面电流密度]{id="physics.electromagnetism.current-density"}相同。$\mu_0\vb M$才和磁场同单位（例 1）。
