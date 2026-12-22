---
id: physics.quantum-mechanics.momentum-operator
title: |
  期望值与动量算符
goal: |
  会求位置和动量的期望值，并说明动量算符为什么是$-i\hbar\pdv{}{x}$。
prerequisites: [physics.quantum-mechanics.schrodinger-equation, math.calculus.integration-by-parts]
minutes: 79
summary: |
  动量的期望值是$\int\psi^*\hat p\psi\,\dd x$，其中$\hat p=-i\hbar\pdv{}x$，$\psi$是归一化的连续波函数。
status: reviewed
---

## 这一节要回答的问题

给一个飞着的电子脉冲拍照，$|\psi|^2$说得出电子多半在哪里。现在把$\psi$换成它的共轭$\psi^*$。$|\psi|^2$一点不变，向右飞的电子却成了向左飞的。

:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）里没有轨道，也就没有「每一刻的速度」。电子跑多快、动量（momentum）多大，藏在$\psi$的哪里，怎样读出来？

## 讲解

### 平均位置

有一类实验，用极短的电子脉冲去照晶体，看里面的原子怎样动。有时特意把脉冲弄得很弱，平均每个脉冲还不到一个电子。这样一个电子在哪里，只能说概率。

每个电子测一次位置，得到一个数。同样的脉冲放许多次，就得到许多个数。它们的疏密由$|\psi|^2$定，平均值也就由$|\psi|^2$定。

::anchor{id="def-expectation-value"}
设某一时刻的:term[波函数]{id="physics.quantum-mechanics.wave-function"}$\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），${\int_{-\infty}^{+\infty}|x||\psi|^2\,\dd x}$收敛。这时${\int_{-\infty}^{+\infty}x|\psi|^2\,\dd x}$叫作位置的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value），记作$\expval x$。更一般地，设实函数$f(x)$除有限个点外连续。${\int_{-\infty}^{+\infty}|f(x)||\psi|^2\,\dd x}$收敛时，记${\expval{f(x)}=\int_{-\infty}^{+\infty}f(x)|\psi|^2\,\dd x}$。

读法：准备许多个粒子，让它们都处在同样的状态。每个只测一次位置，再把结果取平均。说的不是盯着一个粒子反复测（第 7 题）。

为什么这样定义：$|\psi|^2$是概率密度（probability density），这就是概率论里的[数学期望](lesson:math.probability.continuous-distributions#def-continuous-expectation)（expectation）。物理里习惯叫期望值，用尖括号表示。每次测得位置以后算出$f(x)$，再取平均，就是后一个式子，概率论的那一节也写了它。

边界情况有三条：

- $\expval x$那个地方，可以几乎找不到粒子。波函数分成一样的两团，隔得很远，$\expval x$就在两团正中间。
- 收敛的条件不能省。$\psi$能归一化，${\int|x||\psi|^2\,\dd x}$仍然可以发散，例子见[波函数与概率诠释](lesson:physics.quantum-mechanics.wavefunction)第 6 题（2）。这时$\expval x$没有定义。
- $f(x)$可以在个别点附近无界，例如$\frac1{|x|}$。这时先挖掉那点附近的一小段再积分，然后让这一段缩到 0，极限存在才算收敛。$\psi$连续、${\psi(0)\ne0}$时，$\frac1{|x|}$的积分就发散。

下面的积分不写上下限时，都是从$-\infty$到$+\infty$。

### 平均位置移动得多快

$\psi$随时间变，$\expval x$也随时间变。单个粒子没有每一刻的速度，$\expval x$却是$t$的普通函数，可以求导。

求这个导数，要对整条直线积分，得管住远处。[总概率不变的定理](lesson:physics.quantum-mechanics.schrodinger-equation#thm-total-probability)只要求$|\psi|$和$\bigl|\pdv\psi x\bigr|$不超过一个趋于 0 的$g(x)$。这里被积函数多了一个因子$x$，这样的条件不够，要换一条更强的。

::anchor{id="thm-mean-velocity"}
定理（平均位置的速度）：设$V$取实数值，$\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，在一段有限的时间里（连同两端）满足[概率守恒](lesson:physics.quantum-mechanics.schrodinger-equation#thm-probability-conservation)（conservation of probability）定理的条件。又设有不随$t$变的正数$L$、$C$，使${|x|\ge L}$时$|\psi|$和$\bigl|\pdv\psi x\bigr|$都不超过$\frac C{x^2}$。那么这段时间里$\expval x$总是存在，并且${\dv{\expval x}t=\int j\,\dd x=\frac1m\int\psi^*\Bigl(-i\hbar\pdv\psi x\Bigr)\dd x}$，$j$是:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）。

读法：平均位置此刻移动得多快，由此刻的$\psi$就能算出，不必等到下一刻。它等于各处的概率流加起来。势能$V$不在式子里，它影响的是这个速度以后怎样变。

:::proof
**证明**：记${\rho=|\psi|^2}$。${|x|\ge L}$时，${|x|\rho\le\frac{C^2}{|x|^3}}$，右边在远处的积分收敛，所以$\expval x$存在。

第一步，只看有限的$[a,b]$。和概率守恒的证明一样，求导可以移到积分号里面，又有${\pdv\rho t=-\pdv jx}$。再用[分部积分](lesson:math.calculus.integration-by-parts#thm-parts-definite)（integration by parts）：

$$
\dv{}t\int_a^bx\rho\,\dd x=-\int_a^bx\pdv jx\,\dd x=a\,j(a,t)-b\,j(b,t)+\int_a^bj\,\dd x .
$$

第二步，让$a$、$b$走向两头。由$j$的定义，${|x|\ge L}$时${|j|\le\frac\hbar m\cdot\frac{C^2}{x^4}}$。所以边界上的$a\,j(a,t)$、$b\,j(b,t)$都趋于 0，最后一项趋于${J(t)=\int j\,\dd x}$。而且离极限还差多少，有一个和$t$无关、趋于 0 的上界。

极限和求导的次序不能随便换，所以先对时间积分，再取极限：

$$
\expval x(t)-\expval x(t_0)=\int_{t_0}^tJ(s)\,\dd s .
$$

$J$是$t$的连续函数。$[a,b]$上的那一段[随时间连续](lesson:math.analysis.parameter-integrals#thm-parameter-continuous)。两头剩下的部分，在这段时间里可以一齐小到任意小。于是两边对$t$求导，得${\dv{\expval x}t=J(t)}$。

第三步，把$j$里的两项合成一项。在$[a,b]$上再分部积分一次：

$$
\int_a^b\psi\pdv{\psi^*}x\,\dd x=|\psi|^2\Big|_a^b-\int_a^b\psi^*\pdv\psi x\,\dd x .
$$

两端的$|\psi|^2$不超过$\frac{C^2}{x^4}$，也趋于 0。代进$j$的定义，两项就合在一起：

$$
J=\frac\hbar{2mi}\int\Bigl(\psi^*\pdv\psi x-\psi\pdv{\psi^*}x\Bigr)\dd x=\frac\hbar{mi}\int\psi^*\pdv\psi x\,\dd x .
$$

用${\frac1i=-i}$，就是要证的式子。
:::

$\frac C{x^2}$这个条件比实际需要的强，好处是容易查。它是另加的条件，不能由归一化推出来。$|\psi|$和$\bigl|\pdv\psi x\bigr|$在这段时间里始终不超过同一个$Be^{-\kappa|x|}$，就满足它。这里$B$、$\kappa$是不随时间变的正数。

只查开头一刻不够。不受力的粒子，$\psi$开头在一段以外都是 0，过一会儿也会铺到远处，为什么见[自由粒子](lesson:physics.quantum-mechanics.free-particle)。开头的$\psi$在两头要是有尖角，$\bigl|\pdv\psi x\bigr|$在远处大约只按$\frac1{|x|}$减小，就不满足这个条件（这里不证）。

$V$在有限个点上有有限的跳跃，或者有无限高的墙时，结论也成立。道理和[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation#thm-total-probability)那一节说的一样，要逐段来算。断点处$j$和$|\psi|^2$都连续，两次分部积分的端点项在那里两两抵消。墙上${\psi=0}$，只要$\pdv\psi x$有界，$j$也是 0，端点项就都是 0。

### 动量算符

把两个结果并排写：

$$
\expval x=\int\psi^*\,\bigl(x\psi\bigr)\,\dd x,\qquad
m\dv{\expval x}t=\int\psi^*\Bigl(-i\hbar\pdv\psi x\Bigr)\dd x .
$$

样子完全相同。都是先对$\psi$做一个动作，再乘$\psi^*$，再积分。前一个动作是乘$x$，后一个是对$x$求导、再乘$-i\hbar$。

::anchor{id="def-operator"}
设规则$\hat A$把函数变成函数，并且对任意复常数$c_1$、$c_2$，都有${\hat A(c_1\psi_1+c_2\psi_2)=c_1\hat A\psi_1+c_2\hat A\psi_2}$。这样的$\hat A$叫作:term[算符]{id="physics.quantum-mechanics.operator"}（operator）。${\hat x\psi=x\psi}$定出的$\hat x$，叫作位置算符（position operator）。

读法：算符是一个动作，等着作用在右边的函数上，好比矩阵等着去乘一个列向量。字母戴上尖帽，提醒它不是一个数。

为什么要求它线性：:term[波函数]{id="physics.quantum-mechanics.wave-function"}可以:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）。线性保证了对叠加做动作，可以一项一项地做。

边界情况：把$\psi$变成$\psi^2$，不是算符。取共轭也不是。先把$\psi$乘上$i$，取共轭的结果却是乘上了$-i$。

::anchor{id="def-momentum-operator"}
${\hat p=-i\hbar\pdv{}x}$叫作:term[动量算符]{id="physics.quantum-mechanics.momentum-operator"}（momentum operator）。设$\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，处处连续，导数除有限个点外连续。动量的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}规定为${\expval p=\int\psi^*\hat p\psi\,\dd x}$，这里要求积分收敛。

读法：先对$x$求导，再乘上$-i\hbar$。把这个动作夹在$\psi^*$和$\psi$中间积分，得到的是许多个同样状态的粒子，各测一次动量的平均。

为什么是它，有两条理由：

- 平均位置的速度那条定理的条件满足时，${\expval p=m\dv{\expval x}t}$。单个粒子没有速度，可对平均值来说，动量仍然是质量乘速度。
- 它和:term[德布罗意关系]{id="physics.quantum-mechanics.de-broglie-relations"}（de Broglie relations）相符。波数为$k$的平面波（plane wave），动量是$\hbar k$。$\hat p$作用上去，正好乘上这个数：${\hat p\,e^{i(kx-\omega t)}=\hbar k\,e^{i(kx-\omega t)}}$。

第二条也说明了$-i$的用处。求导带出的是$ik$，乘上$-i$，就变回实数$k$。

哪些是推出来的，哪些是规定的，要分清：

- 平均位置的速度公式，是由:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）推出来的。
- 把$-i\hbar\pdv{}x$叫作动量算符，是定义。
- 实验里测得的动量，平均起来就等于这个$\expval p$，这是假设，由实验检验。撤去势能，让粒子自由飞很久，看它飞到哪里，就是测动量的一个办法。

开头的问题有了答案。把$\psi$换成$\psi^*$，各处的:term[概率流]{id="physics.quantum-mechanics.probability-current"}都变号，$\expval p$也就变号。方向记在复数的辐角（argument）沿$x$怎样转里，只看$|\psi|^2$，看不见它。

边界情况：单独一列平面波不能归一化，$\expval p$没有定义。$\hat p$照样可以作用在它上面。$\psi$有跳跃时，这个定义也不能用。逐段求导看不见跳跃，算出的可以不是实数。

### 别的物理量

::anchor{id="def-quantization-rule"}
假设：$Q(x,p)$是经典力学里由位置、动量算出的一个量。把式子里的$x$换成$\hat x$，$p$换成$\hat p$，就得到它的:term[算符]{id="physics.quantum-mechanics.operator"}$\hat Q$。对:term[归一化]{id="physics.quantum-mechanics.normalization"}、处处连续的$\psi$，这个量的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}是${\expval Q=\int\psi^*\hat Q\psi\,\dd x}$，这里要求积分收敛。这个换法叫作:term[量子化规则]{id="physics.quantum-mechanics.quantization-rule"}（quantization rule）。

读法：经典的式子照抄，凡是动量，一律换成求导再乘$-i\hbar$。最常用的两个是

$$
V(x)\ \to\ \text{乘上}V(x),\qquad
\frac{p^2}{2m}\ \to\ \hat K=\frac{\hat p^2}{2m}=-\frac{\hbar^2}{2m}\pdv{^2}{x^2} .
$$

$\hat p^2$是把$\hat p$连着作用两次。$K$表示动能（kinetic energy）。

为什么这样规定：:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}已经是这个样子，它现在可以写成${i\hbar\pdv\psi t=\hat K\psi+V\psi}$。右边正是经典的能量${\frac{p^2}{2m}+V}$照规则换出来的。只含$x$的量，得到的也就是前面的$\expval{f(x)}$。

边界情况有两条：

- 式子里有$x$和$p$相乘时，先写哪一个，结果不一样。单靠这条规则定不下来，见下面讲次序的一段。
- $\psi$有尖角时，$\psi''$在尖角处不存在，动能要另作规定，也见下面。

### 实数的波函数和动能

$\hat p$里有一个$i$，$\psi$又是复数。$\expval p$是测量结果的平均，却必须是实数。这要证明，先说清对$\psi$有什么要求。

::anchor{id="def-well-behaved"}
设某一时刻的:term[波函数]{id="physics.quantum-mechanics.wave-function"}$\psi(x)$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，处处连续，导数$\psi'$除有限个点外连续，在这些点处左、右极限都存在。又设有正数$L$、$C$，使${|x|\ge L}$时$|\psi|$和$|\psi'|$都不超过$\frac C{x^2}$。这时说$\psi$是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved）波函数。

读法：可以有尖角，不能有跳跃，在远处要降得够快。

为什么这样要求：为了分部积分。有尖角时逐段来做，$|\psi|^2$连续，中间各点的端点项就两两抵消，无穷远处的趋于 0。

边界情况：$\psi$在一段上是不为零的常数，在别处是 0。它能归一化，可是有跳跃，不算够好。下面动能的公式不能用在它上面。

::anchor{id="thm-real-wave-momentum"}
定理：设某一时刻的$\psi$是够好的波函数。（1）$\expval p$是实数；（2）$\psi$取实数值时，${\expval p=0}$。（3）又设$\psi'$处处连续，$\psi''$除有限个点外连续，在这些点处左、右极限都存在。那么${\expval K=\frac{\hbar^2}{2m}\int|\psi'|^2\,\dd x}$，它大于 0。

:::proof
**证明**：（1）$\expval p$减去它的共轭，得

$$
\expval p-\expval p^*=-i\hbar\int\bigl(\psi^*\psi'+\psi\,(\psi^*)'\bigr)\dd x=-i\hbar\int\bigl(|\psi|^2\bigr)'\dd x=0 .
$$

最后一步逐段用牛顿-莱布尼茨公式（Newton–Leibniz formula）。中间各点抵消，两头的$|\psi|^2$趋于 0。一个数等于自己的共轭，就是实数。

（2）$\psi$取实数值时，${\int\psi\psi'\,\dd x}$是实数。$\expval p$是它的$-i\hbar$倍，所以实部是 0。由（1）它又是实数，只能是 0。

（3）在$[a,b]$上分部积分，

$$
-\int_a^b\psi^*\psi''\,\dd x=-\psi^*\psi'\Big|_a^b+\int_a^b|\psi'|^2\,\dd x .
$$

$\psi''$有跳跃时逐段做，$\psi'$连续，中间各点抵消。远处${|\psi^*\psi'|\le\frac{C^2}{x^4}}$，两端的项趋于 0。两边乘$\frac{\hbar^2}{2m}$，就是要证的式子。

再看它为什么大于 0。要是右边的积分为 0，$\psi'$就处处是 0，$\psi$是常数，不能归一化。
:::

读法：实数的波函数不偏向左，也不偏向右，平均动量是 0。动能看的是$\psi$沿$x$变得有多快，和朝哪边飞无关。所以平均动量是 0 时，平均动能照样大于 0。

::anchor{id="def-kinetic-with-corners"}
够好的$\psi$有尖角时，$\psi''$在尖角处不存在，$\int\psi^*\hat K\psi\,\dd x$没法照原样算。这时规定${\expval K=\frac{\hbar^2}{2m}\int|\psi'|^2\,\dd x}$，${\expval{p^2}=\hbar^2\int|\psi'|^2\,\dd x}$。

为什么不能把各段的$\psi''$分别积分再相加：那样会漏掉$\psi$不为 0 处的尖角。见几何图像的第二幅图和例 2。

这样规定的$\expval K$同样大于 0。它要是 0，$\psi'$在每一段上都是 0，$\psi$又处处连续，就只能是常数，不能归一化。

边界情况：没有尖角，上面定理第（3）条的条件也满足时，两种算法得到同一个数。

### 次序不能随便换

先乘$x$再求导，和先求导再乘$x$，结果一样吗？拿$e^{ikx}$试一试。

$$
\hat x\hat p\,e^{ikx}=\hbar kx\,e^{ikx},\qquad
\hat p\hat x\,e^{ikx}=-i\hbar\,e^{ikx}+\hbar kx\,e^{ikx} .
$$

写在右边的先做，和矩阵相乘一样。两个结果差了$i\hbar e^{ikx}$。

::anchor{id="def-commutator"}
设$\hat A$、$\hat B$是:term[算符]{id="physics.quantum-mechanics.operator"}。${\comm{\hat A}{\hat B}=\hat A\hat B-\hat B\hat A}$叫作它们的:term[对易子]{id="physics.quantum-mechanics.commutator"}（commutator）。它作用在每个函数上都得 0 时，说$\hat A$和$\hat B$对易（commute）。

读法：两个动作换了先后，结果差多少。它本身也是一个算符。

为什么定义它：数相乘可以交换，[矩阵相乘](lesson:math.linear-algebra.matrices#thm-product-laws)一般不能，算符也不能。差多少，要有一个量来记。边界情况：每个算符和它自己对易。$\hat x$和乘上$V(x)$都是乘法，也对易。

::anchor{id="thm-canonical-commutator"}
定理：${\comm{\hat x}{\hat p}=i\hbar}$。意思是，对每个可导的函数$f$，都有${\hat x\hat pf-\hat p\hat xf=i\hbar f}$。

:::proof
**证明**：由乘积的求导法则，

$$
\hat p\hat xf=-i\hbar\,(xf)'=-i\hbar f-i\hbar xf',\qquad \hat x\hat pf=-i\hbar xf' .
$$

后一式减去前一式，得$i\hbar f$。
:::

读法：先后一换，差的总是原来的函数乘上$i\hbar$，和$f$是什么形状无关。

:term[量子化规则]{id="physics.quantum-mechanics.quantization-rule"}留下的问题，现在可以说清了。经典力学里$xp$和$px$是一回事，换成算符以后，却有两种写法，差$i\hbar$。这样的量该用哪一种，要另作规定（第 6 题）。以后常用的能量${\frac{p^2}{2m}+V}$里，$x$和$p$不相乘，没有这个问题。

经典力学里也有长得很像的式子。分析力学的:term[泊松括号]{id="physics.analytical-mechanics.poisson-bracket"}（Poisson bracket），$x$和$p$的正好是 1，见[泊松括号](lesson:physics.analytical-mechanics.poisson-brackets)第 7 题。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-0.1, 1.1], y: [-1.7, 1.7] }
functions:
  - expr: "sqrt(2)*max(0, sin(pi*x))*cos(2*pi*q*x)"
    label: |
      $\Re\psi$
  - expr: "sqrt(2)*max(0, sin(pi*x))*sin(2*pi*q*x)"
    label: |
      $\Im\psi$
  - expr: "sqrt(2)*max(0, sin(pi*x))"
    label: |
      $|\psi|$
sliders:
  - name: q
    min: -10
    max: 10
    step: 1
    default: 6
    label: |
      脉冲里的波长数（负的表示向左）
:::

这是例 1 那样的脉冲，${\psi=f(x)e^{ik_0x}}$。横轴是位置（图上写作 x），以脉冲的长度为单位，纵轴（图上写作 y）是各个量的值。例 1 的脉冲里有八百多个波长，画不下，这里最多画 10 个。

拖动滑块，$|\psi|$一动不动，变的是里面的波有多密。波越密，平均动量的大小越大。滑块变号，实部不变，虚部上下翻转，平均动量也变号。滑块在 0 处，$\psi$取实数值，平均动量是 0。

![上下三行，横轴都是位置，只画出尖角附近的一段。第一行是 ψ，左边直线上升，右边直线下降，尖角磨成了圆角。第二行是 ψ′，左边是正的常数，右边是负的常数，在圆角里从正降到负。第三行是 ψ″，只在圆角里不为零，是一个向下的方块。实线的圆角宽，虚线的圆角只有一半宽：虚线的方块窄一半、深一倍，两个方块的面积相等](rounded-corner.svg)

把尖角磨圆一点，$\psi''$就有了。它只在圆角里不为零，方块的面积等于斜率在那里一共变了多少，和圆角多宽无关。逐段求导看不见这个方块，只要尖角处$\psi$不是 0，$\int\psi^*\psi''\,\dd x$就漏掉一份。例 2 算出漏掉了多少。

## 例题

### 例 1　一个电子脉冲的动量和动能

设某一时刻，脉冲里一个电子的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是

$$
\psi(x)=f(x)\,e^{ik_0x},\qquad f(x)=\sqrt{\frac2a}\sin\frac{\pi x}a\quad(0\le x\le a),
$$

在别处是 0。脉冲长${a=100\,\mathrm{nm}}$，$k_0$由${\frac{\hbar^2k_0^2}{2m_{\mathrm e}}=100\,\mathrm{eV}}$定出。求$\expval p$和$\expval K$。

**为什么想到这么做**：$f$取实数值，管波的起伏有多大，叫作:term[包络]{id="physics.oscillations-waves.envelope"}（envelope）。波动都在$e^{ik_0x}$里。求一次导数，两部分就分开了。两端有尖角，动能用$|\psi'|^2$来算。

**推导**：$f$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}。求导得${\psi'=(f'+ik_0f)\,e^{ik_0x}}$，所以

$$
\psi^*\hat p\psi=\hbar k_0f^2-i\hbar ff',\qquad |\psi'|^2=(f')^2+k_0^2f^2 .
$$

$f$在两端是 0，${\int ff'\,\dd x=0}$。于是

$$
\expval p=\hbar k_0=\sqrt{2m_{\mathrm e}\times100\,\mathrm{eV}}\approx5.40\times10^{-24}\,\mathrm{kg\cdot m/s} .
$$

除以质量，平均位置每秒约走$5.93\times10^6\,\mathrm m$。再算动能。$f'$是余弦，${\int(f')^2\,\dd x=\frac{\pi^2}{a^2}}$，所以

$$
\expval K=\frac{\hbar^2k_0^2}{2m_{\mathrm e}}+\frac{\hbar^2\pi^2}{2m_{\mathrm e}a^2}\approx100\,\mathrm{eV}+3.8\times10^{-5}\,\mathrm{eV} .
$$

动量全由里面的波定下，包络一点也没有添。动能却多出一项，来自包络自己的起伏。这一项不到前一项的百万分之一。要是把脉冲压到$1\,\mathrm{nm}$，它会变成一万倍，约$0.38\,\mathrm{eV}$。

这个包络是为了好算取的，两头有尖角，不满足平均位置的速度那条定理的条件。真实的脉冲两头平滑地降到 0。包络换成平滑的，$\expval p$仍是$\hbar k_0$。上面除以质量那一步，说的是这样的脉冲。

100 eV 的电子，速率约是光速的五十分之一。$k_0$不变，计入相对论，第一项要少约 0.01 eV，只差万分之一。这个差别比第二项大得多，却几乎不影响第二项，包络使动能多出的仍约是$3.8\times10^{-5}\,\mathrm{eV}$。

### 例 2　原子核里的核子有多大的动能

中等大小的原子核，直径约$10\,\mathrm{fm}$（$1\,\mathrm{fm}=10^{-15}\,\mathrm m$）。质子、中子统称核子（nucleon），它们被关在里面。只看一个方向，设核子在${0\le x\le a}$里，${a=10\,\mathrm{fm}}$。

取一个最简单的$\psi$：两端是 0，中点最高，中间都是直线，是一个三角形。估计这个方向上的平均动能。核子的${\frac{\hbar^2}m\approx41.5\,\mathrm{MeV\cdot fm^2}}$。

**为什么想到这么做**：粒子出不去，$\psi$在两端就要降到 0，中间又不能处处是 0。它非得有升有降，斜率不能处处是 0，动能就不能是 0。三角形有尖角，动能照规定用$|\psi'|^2$来算。

**推导**：设中点的高度是$h_0$，两边的斜率是$\pm\frac{2h_0}a$。由:term[归一化]{id="physics.quantum-mechanics.normalization"}，

$$
\int\psi^2\,\dd x=\frac{h_0^2a}3=1,\qquad h_0^2=\frac3a .
$$

斜率的平方处处是$\frac{4h_0^2}{a^2}$，所以

$$
\int(\psi')^2\,\dd x=\frac{4h_0^2}{a^2}\cdot a=\frac{12}{a^2},\qquad
\expval K=\frac{\hbar^2}{2m}\cdot\frac{12}{a^2}=\frac{6\hbar^2}{ma^2}\approx2.5\,\mathrm{MeV} .
$$

要是逐段去算$\psi''$，每一段都是直线，${\psi''=0}$，动能就成了 0。这和它必须大于 0 矛盾，漏掉的正是中点的尖角。

把中点的尖角磨成宽$\varepsilon$的圆角来看。斜率在里面一共变了$-\frac{4h_0}a$，$\psi''$就约是它的$\frac1\varepsilon$倍。那里$\psi$约是$h_0$，于是

$$
-\int\psi\psi''\,\dd x\approx h_0\cdot\frac{4h_0}{a\varepsilon}\cdot\varepsilon=\frac{4h_0^2}a .
$$

它和$\varepsilon$无关，正好等于上面的$\int(\psi')^2\,\dd x$。两端也有尖角，不过那里${\psi=0}$，逐段算没有漏掉什么。

核子只要被关在这么小的地方，动能就是兆电子伏的量级。换成电子，关在原子那么大的$0.1\,\mathrm{nm}$里，同一个式子给出约$46\,\mathrm{eV}$。核反应的能量远远大于化学反应，由这里已经看得出来。

这只是估计。三角形是随手取的，有尖角，只能当作某一时刻的状态。宽度相同、两端为 0 的一切形状里，动能最低的那一个，也有三角形的八成多。见[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)。

真实的核里，核子的平均动能约二十兆电子伏。一是还有另外两个方向，二是它们不能都挤在动能最低的状态里，见[全同粒子](lesson:physics.quantum-mechanics.identical-particles)。

## 常见误区

- 「把$\hat p$作用在$\psi$上，就是测了一次动量。」$\hat p\psi$只是算$\expval p$的中间一步，得到的是另一个函数。测一次得到的是一个数，测过以后状态怎样变，见[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)。
- 「$\expval p$就是这个粒子此刻的动量。」它是许多次测量的平均，单独一次可以大，可以小。$\psi$取实数值时平均是 0，动能却大于 0，可见单独一次的结果不会都是 0。
- 「${\hat p}$写在$\psi^*\psi$的前面也一样。」那样算的是$-i\hbar\int(|\psi|^2)'\,\dd x$，对每个:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}$\psi$都是 0。$\hat p$只作用在$\psi$上，要夹在中间。
