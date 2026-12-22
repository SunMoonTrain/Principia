---
id: physics.quantum-mechanics.wavefunction
title: |
  波函数与概率诠释
goal: |
  会用玻恩规则由波函数求粒子出现在某个区间的概率，并把波函数归一化。
prerequisites: [physics.quantum-mechanics.matter-waves, math.probability.continuous-distributions]
minutes: 74
summary: |
  归一化波函数的模的平方$|\psi|^2$，就是测量粒子位置时的概率密度。
status: reviewed
---

## 这一节要回答的问题

1989 年，外村彰（Akira Tonomura）等人发表了一个电子干涉（interference）实验。电子一个一个地穿过装置，每个只在屏上留下一个亮点。亮点看上去东一个西一个，攒到几万个，却排成了明暗相间的条纹。每次只有一个电子，它和谁干涉？

## 讲解

### 一个一个来的电子

外村彰用五万伏的电势差加速电子，再让它们穿过电子双棱镜（electron biprism）。双棱镜是一根带正电的细丝，左右两边各有一块接地的平板。电子从细丝的左边或右边绕过去，都被拉向中间，在屏上重叠，作用和双缝一样。

电子每秒至多来一千个左右，平均隔千分之一秒以上才来一个。电子飞过一米多长的装置，只要约十纳秒。所以装置里绝大部分时间一个电子也没有，几乎不会同时有两个。后一个还没有出发，前一个早已落在屏上了。

屏上看到两件事。第一，每个电子只打出一个亮点。电子总是整个地被找到，从来没有哪次是左边半个、右边半个。

第二，亮点落在哪里事先说不准，攒多了却排成条纹。装置取定后，条纹的疏密由:term[德布罗意波长]{id="physics.quantum-mechanics.de-broglie-wavelength"}（de Broglie wavelength）决定，和[双光束干涉](lesson:physics.optics.two-beam-interference#thm-young)是一个道理。

可见有规律的不是「这一个电子落在哪里」，而是「落在各处的机会有多大」。机会的大小用概率（probability）来说。把同样的实验做许多次，落在某一段里的次数占的比例，稳定在某个数附近。

[物质波](lesson:physics.quantum-mechanics.matter-waves)那一节留下两个问题。:term[物质波]{id="physics.quantum-mechanics.matter-wave"}（matter wave）描述的是什么？强度为什么按合振幅的平方算？

量子力学用下面三条基本假设一起回答。它们不是推导出来的，靠的是算出的结果和实验相符。

### 波函数

::anchor{id="def-wave-function"}
假设一：一维里一个粒子在时刻$t$的状态，由一个取复数值的函数$\psi(x,t)$描述。这个函数叫作粒子的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function），$x$是位置。只看某一个时刻时，把它简写成$\psi(x)$。

读法：波函数给每个位置配上一个复数。复数的模说波在这里有多强，辐角（argument）说波在这里振动到了哪一步，也就是相位（phase）。

为什么取复数值：两列波先相加、后算强弱，每一处就要记住振幅和相位两个数。一个复数正好装下这两个数，[复数表示与旋转矢量](lesson:physics.oscillations-waves.phasors#def-complex-amplitude)里的复振幅（complex amplitude）就是这样用的。

只用实数会碰到麻烦。动量确定的一束电子，沿途各处的电子一样密。实数的波$\cos kx$却有许多零点，平方以后自己就带着条纹。复数的波$e^{ikx}$没有这个毛病，它的模处处是 1。

光学里用实数的波，是因为光强还要对时间取平均，下面的规则里却没有这一步。方程里为什么非出现复数不可，见[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)。

边界情况：波函数描述的是一个粒子。一个电子也有完整的波函数，不必等许多电子凑在一起才有。

::anchor{id="def-two-paths"}
假设二：设电子有两条路可走，两路传来的波分别是$\psi_1$、$\psi_2$，只开一条路时，波函数正比于那一路的波。两条路都开着，又没有留下能分清走了哪条路的痕迹时，波函数正比于${\psi_1+\psi_2}$。

读法：先把两路的波相加，再去算概率。每个电子的波函数里都有$\psi_1$和$\psi_2$两部分，所以一次只来一个电子，条纹照样出现。开头的问题就有了答案：是这一个电子的波函数里，两部分互相干涉。

为什么这样假设：波就是这样相加的，实验里的条纹也正好对得上。相加时，两路的强弱要按实际的来，不能各自先调成一样大。同样多的电子射来，哪一路单独开着时到得多，那一路的波就强。

边界情况：留下了能分清的痕迹时，条纹会消失，不能再这样加（第 7 题）。

::anchor{id="def-superposition"}
更一般地，取同一个粒子、同一时刻的有限多个波函数，各乘一个复常数，再相加，得到${c_1\psi_1+c_2\psi_2+\cdots+c_n\psi_n}$。这叫作波函数的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。只要得到的函数不恒为零，它就正比于粒子可以处在的一个状态的波函数。这也是假设二的一部分。

读法：两条路的情形就是两项相加。常数的模管这一项的强弱，辐角让它各处的相位一齐多转一个角。

为什么允许任意的复常数：两路的强弱和相位都可以单独调。调过以后，仍是电子可以处在的状态。以后常把好几个状态这样加起来，见[定态](lesson:physics.quantum-mechanics.stationary-states)。

边界情况：${\psi+(-1)\psi}$恒为零，在哪里都找不到粒子，所以要除去恒为零的情形。

### 玻恩规则

::anchor{id="def-born-rule"}
假设三：在时刻$t$测量粒子的位置，结果落在${a\le x\le b}$里的概率是${\int_a^b|\psi(x,t)|^2\,\dd x}$。总概率是 1，所以这里的$\psi$要取成满足${\int_{-\infty}^{+\infty}|\psi(x,t)|^2\,\dd x=1}$的。这条规则叫作:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}（Born rule）。

读法：$|\psi|^2$就是[概率论](lesson:math.probability.continuous-distributions#def-continuous-random-variable)里的概率密度（probability density），随机变量（random variable）是测得的位置。在$x$附近长$\dd x$的一小段里找到粒子的概率，约是${|\psi(x,t)|^2\,\dd x}$。模的平方用共轭复数（complex conjugate）来算，${|\psi|^2=\psi^*\psi}$。共轭写成$\psi^*$，和[复数与复平面](lesson:math.complex-analysis.complex-numbers#def-conjugate)里的$\bar\psi$是一回事。

为什么这样规定：概率不能是负数，更不能是复数，$\psi$本身当不了概率。取模的平方，就和波的强度接上了。1926 年玻恩（Max Born）提出这个诠释时，论文的正文只说概率由振幅决定。校样时他加了一条脚注，更正成正比于振幅的平方。

前面留下的第一个问题有了答案：:term[物质波]{id="physics.quantum-mechanics.matter-wave"}就是粒子的:term[波函数]{id="physics.quantum-mechanics.wave-function"}。它描述的不是电子走的路线，也不是电子摊开的样子。它的模的平方，说的是在各处附近找到电子的机会有多大。

现在可以回答[物质波](lesson:physics.quantum-mechanics.matter-waves#thm-row-diffraction)留下的第二个问题。电子束的强度，就是每秒落在单位长度上的电子数。每个电子落在那里的概率密度都是$|\psi|^2$，电子一多，电子数就正比于$|\psi|^2$。

$\psi$又是各路的波之和，所以强度要先相加、再平方。平方这一步来自玻恩规则，它本身是假设。

边界情况有两条。第一，正好落在某一个点上的概率是 0，见概率论的[定理 1](lesson:math.probability.continuous-distributions#thm-density)。有意义的是落在一段里的概率。第二，$|\psi|^2$的值可以大于 1，它是每单位长度上的概率。

再看单位。${|\psi|^2\,\dd x}$是概率，没有单位，所以一维的$|\psi|^2$以$\mathrm{m^{-1}}$为单位。开平方，$\psi$以$\mathrm{m^{-1/2}}$为单位，原子尺度上常用$\mathrm{nm^{-1/2}}$。

概率论的[定理 1](lesson:math.probability.continuous-distributions#thm-density)要求概率密度除有限个点外连续，在这些点处左、右极限都存在。这一节和后面几节用到的一维波函数，$|\psi|^2$都满足这个要求。

### 归一化

::anchor{id="def-normalization"}
:term[波函数]{id="physics.quantum-mechanics.wave-function"}满足${\int_{-\infty}^{+\infty}|\psi(x,t)|^2\,\dd x=1}$时，说它是归一化的（normalized）。给一个函数乘上适当的常数，使它满足这个等式，叫作:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）。

读法：粒子总在某个地方，在整条直线上找到它的概率是 1。这不是新的假设。:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}既然说$|\psi|^2$是概率密度，它的总积分就必须是 1。

::anchor{id="def-square-integrable"}
如果${\int_{-\infty}^{+\infty}|\phi(x)|^2\,\dd x}$收敛，就说函数$\phi$是:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}（square-integrable）的。$\phi$平方可积、积分值$N$又大于 0 时，$\frac1{\sqrt N}\phi$是归一化的，这时说$\phi$可以归一化。

为什么除以$\sqrt N$：模的平方会把常数也平方，${\int_{-\infty}^{+\infty}\frac{|\phi|^2}N\,\dd x=\frac NN=1}$。所以求波函数常分两步走，先定出形状，再定前面的常数。

边界情况：不为零的常数函数和$e^{ikx}$都不能归一化。它们的模处处一样大，在整条直线上的积分发散，粒子在哪一段里的概率也说不出来。动量完全确定的波正是$e^{ikx}$，它是理想化，该怎样用见[自由粒子](lesson:physics.quantum-mechanics.free-particle)。处处为 0 的函数也不行，它不描述任何粒子。

$\psi$随时间变，这一刻归一化了，过一会儿还是归一化的吗？只要粒子不会消失，就仍然是。理由要等知道了$\psi$怎样随时间变，见[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)。

### 常数相位和相对相位

::anchor{id="def-relative-phase"}
设$\alpha$是实数。整个:term[波函数]{id="physics.quantum-mechanics.wave-function"}乘上$e^{i\alpha}$，这个因子叫作常数相位（overall phase）。设${\psi=\psi_1+\psi_2}$。在$\psi_1$、$\psi_2$都不为零的地方，$\psi_2$的辐角减去$\psi_1$的辐角，叫作两项的:term[相对相位]{id="physics.quantum-mechanics.relative-phase"}（relative phase），记作$\delta$。

读法：把各处的复数画成箭头，常数相位让所有箭头一齐转过同一个角。相对相位是同一处的两支箭头，从第一支转到第二支的角。

为什么要分开：常数相位看不出来。${|e^{i\alpha}|=1}$，所以${|e^{i\alpha}\psi|^2=|\psi|^2}$，落在每一段里的概率都不变。以后算别的物理量，这个因子也同样消去，所以约定$e^{i\alpha}\psi$和$\psi$描述同一个状态。反过来，两个:term[归一化]{id="physics.quantum-mechanics.normalization"}的波函数不只差一个常数相位时，描述的是不同的状态。

相对相位却看得出来，条纹就是它造成的。

::anchor{id="thm-interference-term"}
定理（干涉项）：对任意两个取复数值的函数，${|\psi_1+\psi_2|^2=|\psi_1|^2+|\psi_2|^2+2\Re(\psi_1^*\psi_2)}$。在两者都不为零的地方，${2\Re(\psi_1^*\psi_2)=2|\psi_1||\psi_2|\cos\delta}$，$\delta$是相对相位。

读法：波函数正比于${\psi_1+\psi_2}$时，概率密度正比于这三项之和，不只是前两项。多出来的第三项叫作干涉项（interference term），可正可负。两支箭头同向时它最大，反向时它最小。

:::proof
**证明**：由${|z|^2=z^*z}$，展开得

$$
(\psi_1^*+\psi_2^*)(\psi_1+\psi_2)=|\psi_1|^2+|\psi_2|^2+\psi_1^*\psi_2+\psi_1\psi_2^*.
$$

最后两项互为共轭，相加等于$2\Re(\psi_1^*\psi_2)$。两者都不为零时，写成${\psi_1=|\psi_1|e^{i\varphi_1}}$、${\psi_2=|\psi_2|e^{i\varphi_2}}$。于是${\psi_1^*\psi_2=|\psi_1||\psi_2|e^{i(\varphi_2-\varphi_1)}}$，实部是${|\psi_1||\psi_2|\cos\delta}$。
:::

这和[两个旋转矢量相加](lesson:physics.oscillations-waves.phasors#thm-phasor-sum)、[两束光叠加](lesson:physics.optics.two-beam-interference#thm-two-beam)是同一个式子，意思却换了。那里的平方是振幅的平方或光强，这里的平方正比于一个电子落在各处的概率密度。

在屏上，$\delta$随位置变，干涉项一处正、一处负，于是有了明暗相间的条纹。给第二路单独乘上$e^{i\alpha}$，$\delta$处处多出$\alpha$，条纹就整体挪一段。同一个因子，乘在整个波函数上看不出来，只乘在一项上就看得出来。

边界情况：两路的波没有重叠的地方，$\psi_1$、$\psi_2$总有一个是 0，干涉项也是 0。那里的概率密度正比于${|\psi_1|^2+|\psi_2|^2}$，看不到条纹。${\psi_1+\psi_2}$一般也不再是归一化的，算概率之前要重新归一化。

### 哪些是假设，哪些是推出来的

这一节的假设有三条：状态由:term[波函数]{id="physics.quantum-mechanics.wave-function"}描述，波函数可以:term[叠加]{id="physics.quantum-mechanics.superposition"}，概率密度是$|\psi|^2$。分不清的几条路，波就是这样相加的。

推出来的有四条：

- $|\psi|^2$的总积分必须是 1；
- 正好落在一个点上的概率是 0；
- 整个波函数乘上常数相位，位置的概率不变；
- 两路叠加，$|\psi_1+\psi_2|^2$里多出干涉项。

哪些波函数算同一个状态，是约定，不在这四条里。

:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}只管一次位置测量的结果落在哪里。对同一个电子接着再测，结果会怎样，见[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)。屏上的每个电子只用一次，条纹是许多个同样准备的电子各测一次攒出来的。

## 几何图像

![四个同样大小的方框，里面是电子打在屏上的亮点。(a) 10 个电子，点散在各处，看不出规律。(b) 200 个电子，点有疏有密，隐约排成竖直的带子。(c) 2000 个电子，竖直的条纹已经清楚。(d) 10000 个电子，七条竖直的亮纹等距排开，两条亮纹之间几乎没有点](buildup.svg)

这四格是用随机数模拟的示意图，不是实验的照片。四格各自从头模拟，后一格不是在前一格上接着加的。每个亮点的水平位置独立抽取，概率密度正比于${1+\cos\delta}$，竖直位置是均匀的。点少时像是乱撒的，点多了，$|\psi|^2$的形状才显出来。

:::anim{component="function-plot"}
range: { x: [-2.5, 2.5], y: [-0.2, 4.4] }
functions:
  - expr: "1 + b^2 + 2*b*cos(2*pi*x + al*pi/180)"
    label: |
      $|\psi_1+\psi_2|^2$
  - expr: "1 + b^2"
    label: |
      $|\psi_1|^2+|\psi_2|^2$
sliders:
  - name: b
    min: 0
    max: 1
    step: 0.25
    default: 1
    label: |
      两路的模之比$b=\frac{|\psi_2|}{|\psi_1|}$
  - name: al
    min: -180
    max: 180
    step: 15
    default: 0
    label: |
      第二路多转的角$\alpha$（度）
:::

横轴是屏上的位置（图上写作 x），以一个条纹间距为单位。纵轴（图上写作 y）以$|\psi_1|^2$为 1，总积分没有调成 1。蓝线减去橙线就是干涉项，它一半地方是正的，一半地方是负的。

把$b$调小，蓝线的起伏变小。${b=0}$时只剩一路，两条线重合，没有条纹。拖动$\alpha$，条纹整体左右移动，起伏的大小不变。

## 例题

### 例 1　亮的一半收走多少电子

外村彰的屏上，中央附近两路来的波一样强。取一个条纹间距那么宽的一条，亮纹在正中。电子已经落在这一条里，它落在中间一半宽度里的概率是多少？

**为什么想到这么做**：先由干涉项写出$|\psi|^2$的形状。题目说电子已经落在这一条里，所以只要把这一条的总概率定成 1。整个屏上的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是什么样，不必知道。

**推导**：几条条纹的范围内，两路的强弱几乎不变，可以取${|\psi_1|=|\psi_2|}$，都当成常数。离中央越远，这个近似越差。由干涉项的定理，$|\psi|^2$正比于${1+\cos\delta}$。横向走过一个条纹间距，$\delta$均匀地增加$2\pi$，所以可以拿$\delta$当横坐标。

整条对应${-\pi\le\delta\le\pi}$，中间一半对应${-\frac\pi2\le\delta\le\frac\pi2}$。两个积分是

$$
\int_{-\pi}^{\pi}(1+\cos\delta)\,\dd\delta=2\pi,\qquad
\int_{-\pi/2}^{\pi/2}(1+\cos\delta)\,\dd\delta=\pi+2 .
$$

要求的概率是${\frac{\pi+2}{2\pi}=\frac12+\frac1\pi\approx0.818}$。就算较弱一路的模只有另一路的七成，同样算下来，结果也只降到约 0.799。

一半的宽度收走了八成多的电子。平均每 100 个电子，约 82 个落在亮的一半，约 18 个落在暗的一半。只来了 10 个电子时，差别会被偶然的起伏盖住。来了几万个，条纹就一清二楚。

### 例 2　两个氦原子离得有多远

两个氦原子之间的吸引极弱。直到 1990 年代，实验才看到它们能结成一对，叫作氦二聚体（helium dimer）。

把两个原子的距离$r$当作一维的位置，${r\ge0}$。离得远时，$r$的:term[波函数]{id="physics.quantum-mechanics.wave-function"}近似是$Ae^{-r/L}$，取${L=10.4\,\mathrm{nm}}$。这是由测得的平均距离约$5.2\,\mathrm{nm}$定出的。

设这个式子对一切${r\ge0}$都成立，把它:term[归一化]{id="physics.quantum-mechanics.normalization"}。再求两个原子相距超过$0.70\,\mathrm{nm}$的概率。在这个距离上，吸引势能的大小只剩最深处的约百分之一。

**为什么想到这么做**：归一化就是让总概率等于 1，由此定出$A$。概率再照:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}积分。距离不会是负数，积分从 0 开始。

**推导**：常数相位不影响状态，取$A$是正数。$e^{-2r/L}$的原函数是${-\frac L2e^{-2r/L}}$，所以

$$
\int_0^{+\infty}A^2e^{-2r/L}\,\dd r=\frac{A^2L}2=1,\qquad A=\sqrt{\frac2L}\approx0.439\,\mathrm{nm^{-1/2}} .
$$

相距超过$r_0$的概率是

$$
\int_{r_0}^{+\infty}\frac2Le^{-2r/L}\,\dd r=e^{-2r_0/L} .
$$

代入${r_0=0.70\,\mathrm{nm}}$，得${e^{-1.40/10.4}\approx0.874}$。

每测 100 次距离，约有 87 次比$0.70\,\mathrm{nm}$还远。普通分子里，相邻的两个原子通常只隔零点一到零点三纳米。

这是只看远处的近似。原子近到约$0.25\,\mathrm{nm}$以内会强烈地互相排斥，真实的波函数在那里几乎是 0，所以这个式子把近处的概率算多了。按较真实的势能数值计算，结果是九成三左右，比这里多不到一成。

原子其实在三维空间里，「距离的波函数」该怎样从三维折算过来，见[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)。

## 常见误区

- 「很多电子同时在装置里，互相干涉，才有条纹。」电子一个一个地来，条纹照样攒得出来。相加的是同一个电子的:term[波函数]{id="physics.quantum-mechanics.wave-function"}的两部分。
- 「$|\psi|^2$铺开在很宽的一片上，说明电子被摊薄了，每处各有一点。」每次测到的都是一整个电子，质量和电荷一点不少。铺开的是找到它的概率。
