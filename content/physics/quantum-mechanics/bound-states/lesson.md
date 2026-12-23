---
id: physics.quantum-mechanics.bound-states
title: |
  束缚态的一般性质
goal: |
  会用衔接条件和能量的下界判断一维束缚态的样子，并说明能级为什么分立、为什么不简并。
prerequisites: [physics.quantum-mechanics.infinite-well]
minutes: 112
summary: |
  直线上势能有下界，束缚态能量高于它；中间没有墙，能级不简并。
status: reviewed
---

## 这一节要回答的问题

乒乓球落到桌面上会弹起来。松手的地方低一点，就弹得低一点，要多低有多低。

2002 年，法国格勒诺布尔的一组人让极慢的中子（neutron）在水平的镜面上弹跳。镜面上方隔一道缝，放一块会吸收中子的板。缝窄到十几微米以下，就几乎没有中子漏得过去。

缝里什么也没有，中子为什么不能弹得再低一些？不去解方程，能不能先看出事情非这样不可？

## 讲解

这一节只讲一维。势能$V(x)$取实数值，不随时间变，而且分段连续。分段连续是说：在每一段有限的区间里，$V$至多在有限个点上不连续。在这些点上，它也只有有限的跳跃。

有无限高的墙时，只对粒子能到的地方这样要求。$V$贴着墙可以没有界，要用到有界的地方另外写明。

### 束缚态和散射态

电子被原子核吸住，总在核的附近。给它足够的能量，它就飞走，不再回来。这两种状态，从:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）上怎样分？

::anchor{id="def-bound-state"}
设势能$V(x)$取实数值，不随时间变。能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）叫作:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）。

读法：区间取得足够长，在里面找到粒子的概率就要多接近 1 有多接近 1，而且一直如此。

为什么要求是定态：定态的概率密度不随时间变。粒子现在待在这一带，以后也待在这一带。别的状态没有这个保证。没有势能时，挤在一处的波函数会越散越开，见[自由粒子](lesson:physics.quantum-mechanics.free-particle)。

边界情况有两个：

- :term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）里，定态在阱外都是 0，全是束缚态。
- 处处${V=0}$、又没有墙时，一个束缚态也没有。这时:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）的解有三种。${E>0}$时是正弦和余弦的组合，${E=0}$时是一次函数，${E<0}$时是指数函数的组合。哪一种都不能归一化。

::anchor{id="def-scattering-state"}
设势能$V(x)$至少在一头趋于一个有限的数。一个定态不能归一化，它的能量$E$又高于这个数，就叫作:term[散射态]{id="physics.quantum-mechanics.scattering-state"}（scattering state）。两头都趋于有限的数时，$E$高于其中一个就算。

读法：在$V$低于$E$的那一头，粒子到得了任意远的地方。

为什么叫这个名字：粒子从远处射来，碰到$V$有起伏的一段，又飞向远处，这叫散射。算散射就用这种状态，见[散射态：反射与透射](lesson:physics.quantum-mechanics.scattering-states)。

边界情况有两个：

- 处处${V=0}$时，平面波（plane wave）$e^{ikx}$也算散射态，虽然没有什么东西在散射它。这里$k$是不为 0 的实数。
- 有的定态不能归一化，也不叫散射态，两个名字都不用。一种是$E$恰好等于远处的$V$，两头不一样高时，是等于较低的那个。例如${V=0}$、${E=0}$时，$\psi$处处是同一个常数。

  另一种，是粒子能远去的每一头，$V$都不趋于有限的数。例如匀强电场里的${V=-Fx}$，往右一直降低，没有止境。又如$V$在远处一直周期地起伏，见[能带](lesson:physics.quantum-mechanics.band-structure)。

### $V$跳跃的地方怎样接上

电子从一种材料走进另一种，势能在几个原子的距离里变了一截。:term[波函数]{id="physics.quantum-mechanics.wave-function"}要是在这么短的距离里几乎不变，就可以把这一截当成$V$在一点上的跳跃。跳跃两边各有各的解，怎样接起来？

::anchor{id="thm-matching"}
定理（:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}，matching conditions）：设$\psi$满足:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}。（1）$V$在$x_0$有有限的跳跃，这个跳跃是一段越来越陡的变化的极限，变的途中$|V|$始终不超过同一个数。那么$\psi$和$\psi'$在$x_0$都连续。（2）$x_0$处是无限高的墙时，要求${\psi(x_0)=0}$，$\psi'$在墙上可以有跳跃。

:::proof
**证明**：（1）设$V$在$[x_0,x_0+\varepsilon]$里由左边的值变到右边的值，${|V|\le M}$。取定左端的$\psi$、$\psi'$，往右解。这一小段里方程处处成立，两边积分：

$$
\psi'(x_0+\varepsilon)-\psi'(x_0)=\frac{2m}{\hbar^2}\int_{x_0}^{x_0+\varepsilon}(V-E)\,\psi\,\dd x .
$$

设$B$是这一段里$|\psi|$的最大值，记${D=\frac{2m}{\hbar^2}(M+|E|)}$。积分只取到这一段里的某一点，右边的模也不超过$DB\varepsilon$。所以在这一段里，${|\psi'|\le|\psi'(x_0)|+DB\varepsilon}$。

$\psi$的变化，不超过$|\psi'|$的最大值乘$\varepsilon$。所以

$$
B\le|\psi(x_0)|+\varepsilon|\psi'(x_0)|+DB\varepsilon^2 .
$$

$D$和$\varepsilon$无关。取$\varepsilon$足够小，使${D\varepsilon^2\le\frac12}$，${\varepsilon|\psi'(x_0)|\le\frac12}$。把含$B$的一项移到左边，得${B\le2|\psi(x_0)|+1}$。这个界和$\varepsilon$无关。

于是$\psi'$最多变$DB\varepsilon$，它随$\varepsilon$趋于 0。$|\psi'|$也就有了和$\varepsilon$无关的界，$\psi$的变化同样趋于 0。两者在极限里都没有跳跃。

（2）墙外规定${\psi=0}$，$\psi$又要连续，所以墙上${\psi=0}$。墙的高度没有上界$M$，（1）的估计用不上。$\psi'$的确可以跳：:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}里的正弦，在墙内一侧斜率不是 0，在墙外是 0。
:::

读法：$V$跳一下，$\psi''$一般也跟着跳，曲线弯得突然不一样了。可是曲线没有断，也没有折出尖角。

[定态薛定谔方程的定义](lesson:physics.quantum-mechanics.stationary-states#def-stationary-schrodinger)里，在$V$跳跃的点上不要求方程成立，只要求$\psi$、$\psi'$连续。这条定理说的是为什么该这样要求。$V$变得再陡，只要高低有限，方程给出的就是这个结果。

$\psi'$连续靠的是$V$有界，不是因为波函数本来就该光滑。墙就是反例。

用的时候，常常把两条合成一条。${\psi(x_0)\ne0}$时，$\frac{\psi'}\psi$在$x_0$两边相等。$\psi$前面乘什么常数，在这个比值里都消掉了。

边界情况有两个：

- $V$在一点上极窄又极深，不能用同一个$M$管住，这时$\psi'$可以跳，见[δ 势阱](lesson:physics.quantum-mechanics.delta-potential)。
- 这里只证了:term[定态]{id="physics.quantum-mechanics.stationary-state"}的方程。一般的$\Psi(x,t)$，方程里还有$i\hbar\pdv\Psi t$。要另加条件，设它在$x_0$附近有界，上面的证明才照样成立。

### 弯向横轴，弯离横轴

把:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}改写成

$$
\psi''=\frac{2m}{\hbar^2}\,(V-E)\,\psi .
$$

[二阶导数的正负](lesson:math.calculus.concavity#thm-convex-second-derivative)，说的是曲线往哪边弯。先看取实数值的$\psi$，它画得出来。$\psi$取复数值时，实部、虚部各自满足这个方程，分开来看就行。

- ${E>V}$的地方，$\psi''$和$\psi$异号。${\psi>0}$时曲线向下弯，${\psi<0}$时向上弯，都是弯向横轴。$E$比$V$高出一截，这样的地方又够长，曲线就一次次被拉回来，有了起伏。
- ${E<V}$的地方，$\psi''$和$\psi$同号。${\psi>0}$时曲线向上弯，${\psi<0}$时向下弯，都是弯离横轴。
- $\psi$穿过横轴的那一点，${\psi''=0}$，曲线在那里不弯。一整段里都有${E=V}$时，$\psi$在这一段是直线。

弯得多厉害，正比于$E$和$V$差多少，也正比于$\psi$离横轴多远。

![左右两栏，各有一条水平的横轴。左栏标着 E 大于 V，弯向横轴：横轴上方是一条拱形的曲线，下方是一条碗形的曲线，都落在各自的虚线切线靠横轴的一侧。右栏标着 E 小于 V，弯离横轴：横轴上方是一条向右降低、越来越贴近横轴的曲线，下方是一条中间离横轴最近、两边远离的曲线，都落在各自的虚线切线背着横轴的一侧](bending.svg)

虚线是切线。弯向横轴，就是曲线落在切线靠横轴的那一侧。弯离横轴，就是落在另一侧。

「弯离」说的是往哪边弯，不是离横轴越来越远。右栏上面那条是$e^{-\kappa x}$的样子，它一路弯离横轴，却越来越贴近横轴。

经典的粒子只能待在${E\ge V}$的地方，到了转折点（turning point）就掉头。$\psi$在${E<V}$的地方却一般不是 0，只是换了一种弯法，往里伸多深见[有限深方势阱](lesson:physics.quantum-mechanics.finite-well)。这种弯法要是一直延伸到无穷远，$V$又始终比$E$高出一截，结果只有两种。

::anchor{id="thm-far-decay"}
定理：设${x\ge L}$时${V-E\ge c}$，$c$是正的常数，记${\kappa=\frac{\sqrt{2mc}}\hbar}$。定态薛定谔方程不恒为零的解$\psi$，在${x\to+\infty}$时只有两种可能：（甲）${|\psi|\to\infty}$；（乙）${|\psi(x)|\le|\psi(L)|e^{-\kappa(x-L)}}$，$|\psi'|$也不超过$e^{-\kappa x}$的常数倍。能:term[归一化]{id="physics.quantum-mechanics.normalization"}的、有界的$\psi$都属于（乙）。${x\to-\infty}$的那一头也一样。

:::proof
**证明**：记${u=|\psi|^2}$，它的导数是${u'=2\Re(\psi^*\psi')}$。再求一次导数，把方程代进去：

$$
u''=2|\psi'|^2+\frac{4m}{\hbar^2}(V-E)|\psi|^2\ge2|\psi'|^2+2\kappa^2|\psi|^2\ge4\kappa|\psi||\psi'|\ge2\kappa|u'| .
$$

所以$u'$一直不减。只要在某一处${u'>0}$，以后$u$就至少按直线上升，趋于无穷大，这是（甲）。

不然，处处${u'\le0}$，$u$一直不增。$u$的极限要是不为 0，由${u''\ge2\kappa^2u}$，$u'$会变成正的，矛盾。所以${u\to0}$，$u'$也趋于 0。

把${u''\ge-2\kappa u'}$从$x$积分到无穷远，得${-u'(x)\ge2\kappa u(x)}$。这就是${(ue^{2\kappa x})'\le0}$。从$L$算起，得到（乙）里的第一个式子。

再看$\psi'$。$|\psi'|^2$的导数是${\frac{2m}{\hbar^2}(V-E)u'\le0}$，它也不增。所以它在$x+1$处的值，不超过它从$x$到$x+1$的积分。由${2|\psi'|^2\le u''}$，这个积分不超过$-\frac12u'(x)$。

$-u'$也不增。同样的办法用在前一段上，${x\ge L+1}$时${-u'(x)\le u(x-1)}$。两步连起来，${|\psi'(x+1)|^2\le\frac12u(x-1)}$，按同样的快慢变小。
:::

读法：远处的$V$始终比$E$高出一截时，曲线要么越飞越远，要么恰好贴着横轴收下去。没有第三种。

两头都满足这个条件时，能归一化的$\psi$就是:term[够好的波函数]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved wave function）。有无限高的墙时，$V$在每堵墙边都要有界，是墙的那一头就不必查。因为$\psi$在墙上是 0，$\psi''$在墙边有界，$\psi'$就有极限。[定态](lesson:physics.quantum-mechanics.stationary-states#thm-stationary)那一节的几条定理，对它都能用。

$V$在两头都趋于$+\infty$时，例如弹簧的势能，不论$E$多大，足够远处总满足这个条件。:term[定态]{id="physics.quantum-mechanics.stationary-state"}能归一化或有界，所以两头都属于（乙），全是:term[束缚态]{id="physics.quantum-mechanics.bound-state"}。

常见的另一种，是$V$在一段以外不再变化。

::anchor{id="thm-bound-below-far"}
定理：设${x\le-L}$时$V$是常数$V_-$，${x\ge L}$时$V$是常数$V_+$，中间没有无限高的墙。能量为$E$的定态是束缚态，当且仅当$E$比$V_-$、$V_+$都低。有一头是无限高的墙，或者在那一头${V\to+\infty}$时，那一头不必查。

:::proof
**证明**：$E$比两边都低时，由上面的定理，定态在两头都按指数变小，能归一化。

反过来，设${E\ge V_+}$。右边远处的$\psi$，在${E>V_+}$时是正弦和余弦的组合，在${E=V_+}$时是一次函数。

$\psi$在那里不会恒为零。不然由解的唯一性，它一直到左边都是 0，这里用到了中间没有墙。所以$|\psi|^2$的积分发散。左边同理。
:::

读法：设$V$在远处不再变化，中间又没有墙。这时看一个定态关不关得住，拿$E$和远处的$V$比就行。$E$只要高于其中一边，它就是:term[散射态]{id="physics.quantum-mechanics.scattering-state"}。

能不能归一化，和$E$是不是低于两边远处的$V$，一般却不是一回事。定理要求$V$在远处是常数，这个条件不能随便丢。取${\psi=\frac1{1+x^2}}$，长度用某个单位。求两次导数就知道，它在${E=0}$时满足方程，只要

$$
V=\frac{\hbar^2}{2m}\cdot\frac{6x^2-2}{(1+x^2)^2} .
$$

这个$V$在远处趋于 0，$\psi$能归一化，$E$却没有低于 0，正好等于它。所以束缚态的定义用的是能不能归一化。$V$在远处不停地起伏时，更要小心，见第 8 题。

### 为什么只有特别的$E$才凑得上

上面那条定理，是先有了一个:term[定态]{id="physics.quantum-mechanics.stationary-state"}，再问它关不关得住。给定一个低于两边的$E$，不一定真有定态。取一个中间低、两边高的势能，两边的$V$是常数，一边高些，一边低些。几何图像里画的就是它。

从左边远处画起。左边要收得住，就只能取（乙）那样的$\psi$，它除了乘一个常数，没有别的选择。进到中间，${E>V}$，曲线弯向横轴。再往右，又弯离横轴。

到了右边，已经没有什么可以调。曲线进来时的$\frac{\psi'}\psi$，由$E$定死了。

设这时${\psi>0}$。降得不够陡，曲线会往上翘，飞走。降得太陡，曲线就穿过横轴，往另一边飞走。只有恰好合适，才收得住。

慢慢加大$E$，中间就弯得更厉害，右边的尾巴会从往上翘变成往下栽。两者之间有一个$E$，正好收住。再加大，曲线在中间多弯一段，尾巴又翻一次，又碰到一个。能量就这样成了一级一级的，每一级是一个:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）。

这里面，有的是证了的，有的是看出来的：

- 证了的有两件。右边不是飞走就是收住。对每个$E$，左边收得住的解只差常数倍，右边的也是（见这一节的最后一条定理）。
- 由此推出，$E$要满足一个等式。在中间取一点，左右两个解的$\frac{\psi'}\psi$在那里相等，才接成一个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}。两个解在那里都是 0，也算接上。
- 看图看出来的：尾巴随$E$怎样翻，这个等式只在一个个分开的$E$上成立。

一个未知数，一个等式，通常只有一些孤立的解，但这不是证明。$V$在远处是常数时，低于两边的能级的确彼此分开，证明见第 6 题。

$V$在某一边不再变化，$E$又比它高时，情形就变了。那一边不论怎样接，$\psi$都有界，不必凑。所以这样的:term[散射态]{id="physics.quantum-mechanics.scattering-state"}，能量可以连续地变。分立不是方程自己的要求，它来自两头都要收住。

### 能量比势能的最低处高

::anchor{id="thm-energy-above-minimum"}
定理：设粒子能到的地方处处有${V(x)\ge V_{\min}}$，$V_{\min}$是常数。那么:term[束缚态]{id="physics.quantum-mechanics.bound-state"}的能量${E>V_{\min}}$，不会相等。$\psi$:term[归一化]{id="physics.quantum-mechanics.normalization"}以后，$\int|\psi'|^2\,\dd x$收敛，${E=\expval K+\expval V}$，其中${\expval K=\frac{\hbar^2}{2m}\int|\psi'|^2\,\dd x>0}$。

:::proof
**证明**：先证$\int|\psi'|^2\,\dd x$收敛。仍记${u=|\psi|^2}$，由${V\ge V_{\min}}$，

$$
u''=2|\psi'|^2+\frac{4m}{\hbar^2}(V-E)u\ge2|\psi'|^2-Au ,
$$

$A$是某个不为负的常数。从一点$L$积分到$b$，得

$$
2\int_L^b|\psi'|^2\,\dd x\le u'(b)-u'(L)+A\int_L^bu\,\dd x .
$$

$\int u\,\dd x$收敛。左边要是随$b$趋于无穷大，$u'(b)$也得趋于无穷大。$u$就越来越大，它的积分不会收敛，矛盾。

右边那一头要是墙，$u$到了墙上得是 0，也不能越来越大。所以右边那一头收敛，左边那一头同理。

再把方程乘上$\psi^*$，在$[a,b]$上分部积分（integration by parts）：

$$
E\int_a^b|\psi|^2\,\dd x=-\frac{\hbar^2}{2m}\psi^*\psi'\Big|_a^b+\int_a^b\Bigl(\frac{\hbar^2}{2m}|\psi'|^2+V|\psi|^2\Bigr)\dd x .
$$

由:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}，$\psi'$在$V$跳跃的点上连续，中间没有漏掉什么。${|\psi\psi'|\le\frac12(|\psi|^2+|\psi'|^2)}$，它的积分收敛，所以可以挑一列越来越远的$a$、$b$，使端点项趋于 0。

沿着这一列，$\int_a^bV|\psi|^2\,\dd x$也就有极限。$(V-V_{\min})|\psi|^2$不为负，区间变长，它的积分只增不减。所以整个积分收敛，这就得到${E=\expval K+\expval V}$。

$\expval K$要是 0，$\psi$就是常数，不能归一化，这和[动能大于 0 的那条定理](lesson:physics.quantum-mechanics.momentum-operator#thm-real-wave-momentum)（3）是同一个道理。所以${E>\expval V\ge V_{\min}}$。

有无限高的墙时，那里的端点项要另看，因为$\psi'$在墙边不一定有界。$\psi$从墙上的 0 变起。所以离墙$s$处，$\frac{|\psi|}s$不超过$|\psi'|$从墙到这一点的平均。[平均的平方不超过平方的平均](lesson:math.probability.variance#thm-variance-formula)，于是

$$
|\psi|^2\le s\int|\psi'|^2\,\dd x ,
$$

积分从墙算到这一点。$s|\psi'|^2$又不会在墙边一直大于某个正数，不然$\int|\psi'|^2\,\dd x$发散。

所以可以挑一列越来越靠近墙的点，使$s|\psi'|^2$趋于 0。上面的式子两边乘$|\psi'|^2$，右边是$s|\psi'|^2$乘一个有界的数，也趋于 0。所以端点项$\psi^*\psi'$趋于 0。$\psi$在墙上一般有尖角，$\expval K$照[有尖角时的规定](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)，仍是这个式子，仍大于 0。
:::

读法：粒子不能躺在谷底不动，动能的平均值总要占去一份。

看弯法也得到同样的结论。${E\le V_{\min}}$时，曲线没有一处弯向横轴。它从一头贴着横轴出来，就再也回不去。

边界情况有两个：

- 定理只说$E$更高，没说高多少。最低的:term[能级]{id="physics.quantum-mechanics.energy-level"}高出多少，要看$V$的形状。
- $V$没有下界时，它什么也没说。例如[液氦外面的电子](lesson:physics.quantum-mechanics.schrodinger-equation)（那一节的例 2），模型里的$V$越靠近液面越低，没有止境。那里求出的能量是有限的，但不能从这条定理看出来。

### 一个能量只有一个束缚态

::anchor{id="thm-nondegenerate"}
定理：设粒子能到的地方是一整段区间，$V$在里面分段连续。又设至少有一头，或者是无限高的墙，而且$V$在墙边有界，或者伸到无穷远，而且$V$在足够远的地方不低于某个数。那么：（1）能量相同的两个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，:term[波函数]{id="physics.quantum-mechanics.wave-function"}只差一个常数倍。（2）束缚态的波函数是一个实函数乘一个复常数，所以总可以取成实函数。

:::proof
**证明**：（1）设$\psi_1$、$\psi_2$的能量都是$E$，取它们的[朗斯基行列式](lesson:math.ode.second-order-linear#def-wronskian)（Wronskian）

$$
W=\psi_1\psi_2'-\psi_1'\psi_2,\qquad W'=\psi_1\psi_2''-\psi_1''\psi_2=0 .
$$

代入方程，后一式里含${V-E}$的两项抵消。所以$W$在$V$连续的每一段上是常数，这也就是[阿贝尔公式](lesson:math.ode.second-order-linear#thm-abel)（Abel's formula）。$V$跳跃时，$\psi_1$、$\psi_2$和它们的导数都连续，各段的常数是同一个。

再到满足条件的那一头去看$W$。它是墙时，两个解在墙上都是 0，在墙边就有界。$V$在墙边也有界，由方程，两个解的二阶导数有界。所以$\psi_1'$、$\psi_2'$在墙边也有界。

$\psi_1$、$\psi_2$在墙边又都趋于 0，所以越靠近墙，$W$越接近 0。它是常数，只能${W=0}$。

它伸到无穷远时，$V$在那一头有下界。上一条定理证明的第一步照样能用，$|\psi_1'|^2$、$|\psi_2'|^2$在那一头的积分收敛。而

$$
|W|\le\tfrac12\bigl(|\psi_1|^2+|\psi_2'|^2+|\psi_1'|^2+|\psi_2|^2\bigr),
$$

右边在这一头的积分收敛。$W$是常数，要是不为 0，积分就发散。所以${W=0}$。

取$V$连续的一点$x_1$。${W=0}$说明，两个解在$x_1$处的值和导数成比例。每个解的值和导数又不会同时是 0，不然由[存在唯一性](lesson:math.ode.second-order-linear#thm-existence-linear)，它恒为零。那条定理是对实的解写的，这里对实部、虚部分开用。

所以有常数$C$，使${\psi_2-C\psi_1}$在$x_1$处的值和导数都是 0。它在这一段上恒为零，越过跳跃的点，值和导数仍是 0。粒子能到的地方是一整段区间，这样一段段接下去，它处处为零。

（2）$V$、$E$都是实数，$\psi$的实部、虚部也满足同一个方程，也都能:term[归一化]{id="physics.quantum-mechanics.normalization"}，或者恒为零。取不恒为零的一个，由（1），$\psi$是它的常数倍。
:::

读法：在一条直线上，中间又没有墙，说出能量，束缚态就定了。这叫作不简并（nondegenerate）。几个互不成比例的状态能量相同，叫:term[简并]{id="physics.quantum-mechanics.degeneracy"}（degeneracy），见[三维势箱与简并](lesson:physics.quantum-mechanics.three-dimensional-box)。

证明只用了满足条件的那一头。所以在那一头收得住的解，本身就只差常数倍，不管它在另一头怎样。前面画图时，左边用的正是这一句。

波函数既然:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}（square-integrable），为什么不直接说$W$趋于 0？因为$W$里还有$\psi'$，平方可积只管$\psi$，管不住它。这里靠$V$有下界，才把$\psi'$管住。

边界情况有五个：

- 中间有一堵无限高的墙，把直线隔成两段，定理就不能用。例如两边各放一个一样的阱，在左边和在右边的两个状态能量相同，波函数却不成比例。证明断在最后一步：$\psi'$在墙上可以跳，左边的$C$管不到右边。每一边单独看，仍旧不简并。
- $V$在墙边没有界时，墙那一头的证法用不上，就看另一头。例如液氦外面的电子，$V$贴着液面没有下界，远处却趋于 0，定理照样成立。
- 两头都不满足条件时，定理可能不成立。例如两头的$V$都很快地趋于$-\infty$，像$-x^4$那样（这里不证）。
- 又如两头是墙，墙边的$V$像$-\frac C{s^2}$那样趋于$-\infty$。这里$s$是离墙的距离，$C$是正的常数。这时不论$E$取多少，每个解都在两堵墙上趋于 0，都是束缚态（这里不证）。
- :term[散射态]{id="physics.quantum-mechanics.scattering-state"}不归它管。${V=0}$时，$e^{ikx}$和$e^{-ikx}$能量相同，就不成比例。

## 几何图像

![一条势能折线：左边是高的平台 V₋，中间是底在 0 的方阱，右边是较低的平台 V₊。阱里从下到上有三条水平虚线，标着 E₁、E、E₂，都低于 V₊。E₁ 上的实线从左边贴着横虚线升起，在阱里是一个拱，到右边又贴回横虚线。E₂ 上的实线在阱里先上后下，穿过横虚线一次，到右边从下面贴回去。中间 E 上的曲线画成粗虚线，从左边贴着横虚线下垂，在阱里往上穿过它，到右边没有贴回去，越来越陡地往上飞，画到半路为止。E₁、E₂ 旁写着凑得上，E 旁写着凑不上。图的下面，左右两段标着弯离横轴、E 小于 V，中间一段标着弯向横轴、E 大于 V](states.svg)

这是一个不对称的有限深的阱。细虚线的高度是能量，按比例画。三条曲线都由方程数值解出，各以自己的细虚线为横轴，左边都收得住。

看两道阱壁：曲线在那里没有尖角，弯的方向却突然变了。

再看右边。$E_1$、$E_2$的曲线贴回横轴，是两个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}。中间那个$E$也低于两边，曲线却飞走了，这个能量上没有束缚态。这个阱里的束缚态，一共就这两个。

## 例题

### 例 1　重力场里的中子

开头那个实验里，只看竖直方向。镜面在${z=0}$，上方${V=mgz}$。镜面对这么慢的中子，像一道约$100\,\mathrm{neV}$高的墙。下面会看到，这是中子能量的几万倍，所以当成无限高。

2005 年，同一组人发表了更仔细的结果。他们由漏过的中子数推得，中子在最低的状态里，能到的高度约$12.2\,\mu\mathrm m$，误差约$2\,\mu\mathrm m$。这个高度指$\frac{E_1}{mg}$，也就是同样能量的小球弹起的高度。

（1）中子有没有:term[散射态]{id="physics.quantum-mechanics.scattering-state"}？（2）最低两个状态的:term[波函数]{id="physics.quantum-mechanics.wave-function"}大致是什么样子？（3）由测得的高度，求最低的能量，再和理论值$1.41\,\mathrm{peV}$（$1\,\mathrm{peV}=10^{-12}\,\mathrm{eV}$）比较。

**为什么想到这么做**：$V$一头是墙，一头趋于无穷大，只看这两头，就知道有哪几种状态。样子由弯法定，不必写出解来。

**推导**：（1）没有。${z\to+\infty}$时${V\to+\infty}$，任何一个:term[定态]{id="physics.quantum-mechanics.stationary-state"}在那一头都按指数变小。所以全是:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，两头都要收住，能量是一级一级的。${V\ge0}$，所以每一级都高于 0。

（2）从墙上${\psi=0}$画起。${z<\frac E{mg}}$时弯向横轴，再往上弯离横轴。能量最低时，$\psi$升起来，弯一次，刚好贴着横轴收下去，是一个拱。

第二个状态的能量高些，弯向横轴的一段也长些。它和第一个[正交](lesson:physics.quantum-mechanics.stationary-states#thm-stationary-orthogonal)（orthogonal），两个实函数相乘，积分是 0。第一个处处不变号，第二个就一定要变号，它得穿过横轴。

![横轴是离镜面的高度 z，从 0 到 40 微米，纵轴是能量，单位 peV。z = 0 处是一堵竖直的墙，一条斜线从原点向右上升，标着 V = mgz。两条水平虚线的高度是 1.41 和 2.46。下面一条上的曲线从墙上的 0 升起，是一个拱，越过斜线以后慢慢贴回虚线。上面一条上的曲线先升后降，在约 10 微米处穿过虚线，到下面弯过来，越过斜线以后也贴回虚线](neutron.svg)

图上是数值解出的两条曲线，各以自己的虚线为横轴。斜线和虚线相交的地方，就是同样能量的小球弹到的最高点。能量更高的状态怎样穿过横轴，有一般的规律，见[宇称与节点](lesson:physics.quantum-mechanics.parity-and-nodes)。

（3）中子的质量是$1.675\times10^{-27}\,\mathrm{kg}$，

$$
E_1=mg\times12.2\,\mu\mathrm m\approx2.00\times10^{-31}\,\mathrm J\approx1.25\,\mathrm{peV} .
$$

理论值$1.41\,\mathrm{peV}$对应的高度是$13.7\,\mu\mathrm m$，和测得的差$1.5\,\mu\mathrm m$，在误差以内。

开头的问题有了答案。中子的能量不能降到 0，最低也有$1\,\mathrm{peV}$多，波函数总要铺开十几微米。缝比这还窄，它就碰上那块板，被吸收了。

这个能量小得惊人，只有室温下热运动能量的两百亿分之一。实验里中子沿水平方向还在飞，每秒几米。那个方向可以分开来算，这里当已知。

### 例 2　把电子挤到半根线里

2002 年前后，有人长出了成分一段一段变化的半导体细线，叫作纳米线（nanowire）。设想这样一根线，电子只沿线运动，能到的一段长$40\,\mathrm{nm}$，两头当成无限高的墙。左半段${V=0}$，右半段换了成分，${V=V_1>0}$。

想让处在:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）的电子多待在左半段。$V_1$至少要多高，基态的$\psi$在右半段才处处弯离横轴？在刚好够高的时候，电子在右半段的概率有多大？

晶体里的电子像是换了一个质量，叫:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}（effective mass），取$0.023m_{\mathrm e}$，两段一样。这时${\frac{\hbar^2}{2m}\approx1.66\,\mathrm{eV\cdot nm^2}}$。

**为什么想到这么做**：弯离横轴，就是${E<V_1}$。分界在${E=V_1}$，这时右半段${\psi''=0}$，$\psi$是一条直线，最容易衔接。

**推导**：记${a=20\,\mathrm{nm}}$。左半段从墙上的 0 出发，$\psi$正比于$\sin kx$，${E=\frac{\hbar^2k^2}{2m}}$。右半段是直线，在${x=2a}$处降到 0，所以在${x=a}$处${\frac{\psi'}\psi=-\frac1a}$。两边的$\frac{\psi'}\psi$相等：

$$
\frac{k\cos ka}{\sin ka}=-\frac1a,\qquad\text{即}\ \tan ka=-ka .
$$

最小的正根是${ka\approx2.029}$，所以

$$
V_1=E=\frac{\hbar^2}{2m}\Bigl(\frac{2.029}{20\,\mathrm{nm}}\Bigr)^2\approx17\,\mathrm{meV} .
$$

还要查「至少」。基态的$\psi$和例 1 里最低的状态一样，是一个拱，可以取成处处为正。这也是由弯法看出来的，没有证，一般的说法见[宇称与节点](lesson:physics.quantum-mechanics.parity-and-nodes)。

设${E<V_1}$。$\psi$在右半段弯离横轴，一直落到墙上的 0，曲线就在弦的下面，开头比弦陡：${-\frac{\psi'}\psi>\frac1a}$。

左半段要配上它，$ka$就得大于 2.029，于是${V_1>E>17\,\mathrm{meV}}$。${E>V_1}$时，不等号全部反过来，${V_1<E<17\,\mathrm{meV}}$。所以$17\,\mathrm{meV}$正是分界，比它高才行。

再看概率。左、右两段里$\psi^2$的积分之比，是下面两个数之比：

$$
\int_0^a\sin^2kx\,\dd x=\frac a2-\frac{\sin2ka}{4k}\approx0.598a,\qquad \frac a3\sin^2ka\approx0.268a .
$$

电子在右半段的概率是${\frac{0.268}{0.598+0.268}\approx0.31}$。

换成小球，结论正相反。它的能量刚好够爬上台阶，到了右半段就几乎停住，大部分时间该耗在那里。电子却有七成机会在左边。

真实的线，两头的墙大约高$0.6\,\mathrm{eV}$，:term[波函数]{id="physics.quantum-mechanics.wave-function"}会伸进去一点。算进这一点，分界约是$14.5\,\mathrm{meV}$，当成无限高时偏大近两成。两种材料里的有效质量若不同，方程跨过接头时要另写，连续的就不再是$\psi'$本身。

## 常见误区

- 「:term[束缚态]{id="physics.quantum-mechanics.bound-state"}的能量是负的。」能量的正负看零点选在哪里。$V$在某一段以外处处是 0，中间又没有无限高的墙时，束缚态的能量一定是负的。:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}把阱底选作 0，束缚态的能量全是正的。
