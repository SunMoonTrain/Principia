---
id: physics.quantum-mechanics.delta-potential
title: |
  δ 势阱
goal: |
  会求$\delta$势阱的束缚态，并说明波函数的导数在$\delta$势处怎样跳变。
prerequisites: [physics.quantum-mechanics.bound-states, math.calculus.dirac-delta]
minutes: 84
summary: |
  $\delta$势阱恰有一个束缚态；$\psi$连续，$\psi'$在$\delta$处跳$-\frac{2m\alpha}{\hbar^2}\psi$。
status: reviewed
---

## 这一节要回答的问题

两个质子都带正电，互相排斥。让它们共用一个电子，却能结成一个整体，叫作氢分子离子（hydrogen molecular ion），写作$\mathrm{H_2^+}$。一个电子，怎么能把两个质子拉在一起？

真的去解它，三个方向都要算。先把每个质子的吸引压缩到一点上，问题就小到可以手算。可是势能只在一点上才有，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）碰到它会怎样？

## 讲解

### 压缩到一点上的吸引

一个中性的氢原子，还能再抓住一个电子，成为负离子（negative ion）$\mathrm{H^-}$。中性原子对外来电子的吸引，只在很近的地方才强，离远了很快就没有了。这个电子又抓得很松，:term[波函数]{id="physics.quantum-mechanics.wave-function"}铺开得比这个范围远。

最省事的模型，是宽$w$、深$V_0$的:term[方阱]{id="physics.quantum-mechanics.finite-square-well"}（finite square well）。$w$比波函数的尺度小得多时，$\psi$在阱里几乎不变。这时阱起多大作用，只看宽和深的乘积，也就是方阱的面积。这一点到后面再验证。

既然只看面积，就干脆让$w$缩到 0，面积保持不变。

::anchor{id="def-delta-well"}
设$\alpha$是正的常数。取一列方阱，${|x|<\frac w2}$时${V=-\frac\alpha w}$，别处${V=0}$。它们在${w\to0}$时的极限记作${V(x)=-\alpha\,\delta(x)}$，叫作:term[$\delta$势阱]{id="physics.quantum-mechanics.delta-potential-well"}（delta potential well）。$\alpha$是每个方阱的面积，叫作它的强度，单位是能量乘长度。

读法：阱越来越窄，也越来越深，宽乘深不变。这里的$\delta(x)$就是[狄拉克 δ 函数](lesson:math.calculus.dirac-delta#def-dirac-delta)（Dirac delta function），它是面积为 1 的尖峰的极限。

为什么这样定义：吸引的范围比波函数的尺度小得多时，阱的形状无关紧要。用$\alpha$一个数，就能代替整条$V(x)$曲线。

边界情况有三条：

- 只说「在一点上是$-\infty$」，说不清是哪一个阱。$\alpha$加倍以后，那一点上还是$-\infty$，却是另一个阱。
- $\alpha$是负数时，它不是阱，是一道极高又极薄的墙。它和[无限深方势阱](lesson:physics.quantum-mechanics.infinite-well)两头的墙不同，那种墙又高又厚，面积没有限度。
- 有一个常数也习惯写$\alpha$，叫作:term[精细结构常数]{id="physics.quantum-mechanics.fine-structure-constant"}（fine-structure constant）。它是纯数，和这里的强度没有关系。

### 斜率在那一点上跳多少

:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）写成${\psi''=\frac{2m}{\hbar^2}(V-E)\psi}$，说的是曲线弯得多厉害。在很深的阱里，曲线弯得极厉害，可是只弯$w$这么长一段。

斜率一共变多少？弯的程度约是$-\frac{2m}{\hbar^2}\cdot\frac\alpha w\,\psi$，乘上长度$w$，$w$正好消掉。阱缩成一点以后，斜率就在这一点上跳一下。

::anchor{id="thm-derivative-jump"}
定理（导数的跳跃）：设$x_0$附近的势能是${U(x)-\alpha\,\delta(x-x_0)}$。$U$取实数值，有界，分段连续；$\alpha$是实数，可正可负。把$\delta$照定义看成宽$w$的:term[方阱]{id="physics.quantum-mechanics.finite-square-well"}（或方墙）的极限，$E$取定。那么在极限里，定态薛定谔方程的解$\psi$满足：（1）$\psi$在$x_0$连续；（2）$\psi'$在$x_0$有跳跃，${\psi'(x_0^+)-\psi'(x_0^-)=-\frac{2m\alpha}{\hbar^2}\,\psi(x_0)}$。

这里$x_0^+$、$x_0^-$表示从右边、从左边趋近$x_0$时的极限。

:::proof
**证明**：让方阱左边缘处的值和斜率取定，记作$\psi_1$、$\psi_1'$，往右解。阱里的势能有限，方程照常成立，两边积分。对阱里的任一点$x$，

$$
\psi'(x)-\psi_1'=\frac{2m}{\hbar^2}\int_{x_0-w/2}^{x}\Bigl(-\frac\alpha w+U-E\Bigr)\psi\,\dd s .
$$

设${|U|\le M}$，$B$是阱里$|\psi|$的最大值。右边的模不超过$GB$，其中

$$
G=\frac{2m}{\hbar^2}\bigl(|\alpha|+(M+|E|)w\bigr) .
$$

阱虽然越来越深，$G$却始终有界，因为深和宽乘在一起。所以阱里${|\psi'|\le|\psi_1'|+GB}$。

$\psi$在阱里的变化，不超过$|\psi'|$的最大值乘$w$，于是

$$
B\le|\psi_1|+w|\psi_1'|+wGB .
$$

$w$足够小时，${wG\le\frac12}$，得${B\le2|\psi_1|+2w|\psi_1'|}$。所以$B$有和$w$无关的界，$|\psi'|$也有。$\psi$在阱里的变化就随$w$趋于 0，这是（1）。

再让$x$取阱的右边缘。含$U-E$的一项不超过$wB$的常数倍，趋于 0。剩下的一项是

$$
-\frac{2m\alpha}{\hbar^2}\cdot\frac1w\int_{x_0-w/2}^{x_0+w/2}\psi\,\dd s .
$$

它里面是$\psi$在阱里的平均值。由（1），这个平均值趋于$\psi(x_0)$，这是（2）。
:::

读法：曲线没有断，只是折了一个角。折多少，正比于阱的强度，也正比于$\psi$在那里的大小。$\alpha$是正数时，角尖背着横轴。

形式上，把$-\alpha\,\delta(x-x_0)$代进方程，两边在$x_0$附近积分，用[筛选性质](lesson:math.calculus.dirac-delta#thm-sifting)（sifting property），立刻也得到（2）。可是筛选性质里和$\delta$相乘的函数是取定的，这里的$\psi$却跟着$w$变。证明里先管住$B$，就是为了补上这一步。

证明能管的，比定理写的宽一些。左边缘处的值和斜率，连同$E$，可以随$w$变，只要都趋于有限的数，每一步照样成立。窄方阱的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）就是这样，它的能量随$w$变。$w$趋于 0 时，它的能量和:term[波函数]{id="physics.quantum-mechanics.wave-function"}要是有极限，极限也满足（1）和（2）。

阱换成别的形状，结论也一样。要求是宽趋于 0，势能分段连续，积分趋于$-\alpha$，绝对值的积分不超过同一个数$A$。$G$里的$|\alpha|$换成$A$，仍旧有界，后面照样走。$\psi$在阱里几乎不变，势能乘$\psi$的积分便趋于$-\alpha\,\psi(x_0)$。

:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}（matching conditions）说$\psi'$[连续](lesson:physics.quantum-mechanics.bound-states#thm-matching)，和这里不矛盾。那里要求$V$变的途中$|V|$不超过同一个数。这里的深度$\frac\alpha w$没有界，那条定理管不到。

极限里，$\psi''$在$x_0$处不存在，方程在这一点上就没有意思了。所以要另作规定。

::anchor{id="def-delta-equation"}
势能里有$-\alpha\,\delta(x-x_0)$一项时，说$\psi$满足定态薛定谔方程，指的是：在$x_0$以外，它照原来的意思满足方程；在$x_0$处，$\psi$连续，$\psi'$的跳跃是${-\frac{2m\alpha}{\hbar^2}\,\psi(x_0)}$。有几个$\delta$，每一处都这样要求。

读法：一个$\delta$就是一个接头，接头上有自己的衔接办法。

为什么这样规定：它是很窄的方阱在极限里给出的结果。:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）、束缚态的定义都照旧，只是把方程换成这个意思。

边界情况：${\alpha=0}$时没有$\delta$，$\psi'$的跳跃是 0。规定就回到原来的衔接条件。

### 恰有一个束缚态

现在解${V=-\alpha\,\delta(x)}$。0 的两边都是${V=0}$，解都是现成的，只差在 0 处接起来。

::anchor{id="thm-delta-bound"}
定理：设${V(x)=-\alpha\,\delta(x)}$，${\alpha>0}$，记${\kappa=\frac{m\alpha}{\hbar^2}}$。质量为$m$的粒子恰有一个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}，能量是${E=-\frac{\hbar^2\kappa^2}{2m}=-\frac{m\alpha^2}{2\hbar^2}}$。:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）以后，除了可以乘一个常数相位，:term[波函数]{id="physics.quantum-mechanics.wave-function"}是${\psi(x)=\sqrt\kappa\,e^{-\kappa|x|}}$。

:::proof
**证明**：先看${E\ge0}$，只看${x>0}$的一边。${E>0}$时，$\psi$在这一边是正弦和余弦的组合。${E=0}$时，它是一次函数。它只要不恒为零，$|\psi|^2$在这一边的积分就发散。

所以能归一化的$\psi$，在${x>0}$处只能是 0。${x<0}$的一边同理，0 处又要连续，$\psi$就处处是 0。没有束缚态。

再看${E<0}$，记${q=\frac{\sqrt{-2mE}}\hbar}$，${q>0}$。右边的解是$e^{-qx}$和$e^{qx}$的组合，要能归一化，只剩$Ae^{-qx}$。左边只剩$Ce^{qx}$。

$\psi$在 0 处连续，所以${C=A}$，$A$不能是 0。$\psi'$在 0 的左边趋于$qA$，在右边趋于$-qA$，由跳跃的条件

$$
-qA-qA=-\frac{2m\alpha}{\hbar^2}A,\qquad q=\frac{m\alpha}{\hbar^2}=\kappa .
$$

$q$只有这一个值，能量也就只有一个。反过来，这个$\psi$满足所有的要求。最后归一化：${|A|^2\int e^{-2\kappa|x|}\,\dd x=\frac{|A|^2}\kappa=1}$，所以$|A|=\sqrt\kappa$。
:::

读法：两边的曲线都要往外收住，斜率由能量定。在 0 处要折的角，由强度定。只有一个能量，使两者正好对上。

$\psi$左右对称，这没有事先假定。它是两头都收住、中间又连续的结果。

从结果里可以读出三件事：

- 吸引再弱，也有一个束缚态。吸引再强，也只有一个。吸引弱时，$\kappa$小，波函数铺得很开。三维里不是这样，范围有限的吸引太弱时就抓不住粒子（这里不证）。
- $\frac1\kappa$是$\psi$降到中点的$\frac1e$的距离。$\alpha$越大，它越短。
- 除了 0 这一点，处处${E<V=0}$。照经典力学，粒子哪里也去不了。可是找到它的地方，恰恰就是这些地方。

再看能量怎样分。$|\psi|^2$是连续的，由筛选性质，势能的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）是

$$
\expval V=\int-\alpha\,\delta(x)\,|\psi|^2\,\dd x=-\alpha|\psi(0)|^2=-\alpha\kappa=2E .
$$

势能在一点上没有底，它的期望值却是有限的，因为后者只看$\alpha$和$|\psi(0)|^2$。$\psi$有尖角，动能要照[有尖角时的规定](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)算。${|\psi'|=\kappa|\psi|}$，所以

$$
\expval K=\frac{\hbar^2}{2m}\int|\psi'|^2\,\dd x=\frac{\hbar^2\kappa^2}{2m}=-E .
$$

两份加起来正好是$E$。$E$是负数，动能占去$|E|$。势能要低到$-2|E|$，抵掉动能以后才剩下$-|E|$。

### 方阱多窄才算窄

回头验证「只看面积」。设:term[方阱]{id="physics.quantum-mechanics.finite-square-well"}宽$w$、深$V_0$，中点在 0。阱外的$\psi$按$e^{-\kappa|x|}$变小，$\kappa$现在由方阱的能量定。阱很窄时，$\psi$在阱里几乎不变。

把方程在阱里积分一次。阱两边的斜率是$\pm\kappa\psi(0)$，所以

$$
2\kappa\,\psi(0)\approx\frac{2m}{\hbar^2}\,(V_0-|E|)\,w\,\psi(0) .
$$

$|E|$比$V_0$小得多时，它可以略去，得${\kappa\approx\frac{mV_0w}{\hbar^2}}$。这正是强度为$V_0w$的:term[$\delta$势阱]{id="physics.quantum-mechanics.delta-potential-well"}的结果，只有宽和深的乘积留了下来。

什么时候可以略？把结果代回去，${\frac{|E|}{V_0}\approx\frac{\kappa w}2}$。所以条件是${\kappa w\ll1}$，也就是阱宽远小于$\frac1\kappa$。

略去以后误差多大？把方阱解准了再比，束缚能的大小比$\delta$势阱的小一点，相对的差约是$\frac23\kappa w$（这里不证）。方阱怎样解准，见[有限深方势阱](lesson:physics.quantum-mechanics.finite-well)。

### 前面的定理还能用吗

前面几节的定理，大多要求$V$分段连续，有的还要有下界。:term[$\delta$势阱]{id="physics.quantum-mechanics.delta-potential-well"}两样都不满足。好在只要算一次跳跃，多数定理就又能用了。

::anchor{id="thm-delta-cancel"}
定理：设${V(x)=U(x)-\sum_i\alpha_i\,\delta(x-x_i)}$，$\delta$的个数有限，$\alpha_i$都是实数，$U$取实数值，分段连续。粒子能到的地方是一整段区间，两头各是无穷远或无限高的墙，$U$在墙边有界，$x_i$不在墙上。那么：（1）:term[定态]{id="physics.quantum-mechanics.stationary-state"}的:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）$j$处处相等；（2）能量不同的两个定态，:term[波函数]{id="physics.quantum-mechanics.wave-function"}都是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved）时，两者正交；（3）两头里至少有一头是墙，或者在足够远处$U$不低于某个数时，能量相同的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}只差一个常数倍，总可以取成实函数。

:::proof
**证明**：记${c_i=-\frac{2m\alpha_i}{\hbar^2}}$，它是实数。设$f$、$g$在每一个接头处都连续，导数的跳跃都是函数值的$c_i$倍。那么${fg'-f'g}$的跳跃是

$$
f(x_i)\cdot c_ig(x_i)-c_if(x_i)\cdot g(x_i)=0 .
$$

所以${fg'-f'g}$过$x_i$时不变。$c_i$是实数，所以$\psi$有这样的跳跃时，$\psi^*$也有。

（1）取${f=\psi^*}$，${g=\psi}$，这就是$j$，只差一个常数倍。定态的$E$是实数，由方程，$j$在每一段上是常数。过$x_i$时它又不变，所以处处相等。

（2）取${f=\psi_m^*}$，${g=\psi_n}$。[原来的证明](lesson:physics.quantum-mechanics.stationary-states#thm-stationary-orthogonal)分段来做，中间各点的端点项仍旧抵消。

（3）取${f=\psi_1}$，${g=\psi_2}$，这是[朗斯基行列式](lesson:math.ode.second-order-linear#def-wronskian)（Wronskian）。它在整段区间上是同一个常数。[原来的证明](lesson:physics.quantum-mechanics.bound-states#thm-nondegenerate)在一头看出它是 0，那里没有$\delta$，照样成立。

证明的最后一步，说的是解由一点上的值和导数定死。跨过$x_i$时，值不变，导数的跳跃由值定出，所以这一步也成立。$\psi$的实部、虚部各自满足同一个方程，取实函数的道理不变。
:::

读法：概率流处处相等、正交、一个能量只有一个束缚态，靠的都是两项相减。$\delta$给两项添的一样多，减掉就没有了。

边界情况：这里只说能量相同时至多一个束缚态，没说一共有几个。几个$\delta$合在一起有几个，要逐个去算，例 2 就是两个$\delta$的情形。

没有两项相减的地方，$\delta$就留下一份，能量的平均就是这样。

::anchor{id="thm-delta-energy"}
定理：设${V(x)=U(x)-\sum_i\alpha_i\,\delta(x-x_i)}$，$\delta$的个数有限，$\alpha_i$都是实数，$U$取实数值，分段连续，在无限高的墙边有界。设$\psi$是[够好的波函数](lesson:physics.quantum-mechanics.momentum-operator#def-well-behaved)，满足能量为$E$的:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}，先不假定$E$是实数。那么$E$一定是实数，而且${E=\frac{\hbar^2}{2m}\int|\psi'|^2\,\dd x+\int U|\psi|^2\,\dd x-\sum_i\alpha_i|\psi(x_i)|^2}$。

:::proof
**证明**：把方程乘上$\psi^*$，分段作分部积分（integration by parts）。两头的端点项趋于 0，在墙上是 0。中间各点的端点项现在不抵消，合起来是

$$
\frac{\hbar^2}{2m}\sum_i\psi^*(x_i)\cdot\Bigl(-\frac{2m\alpha_i}{\hbar^2}\Bigr)\psi(x_i)=-\sum_i\alpha_i|\psi(x_i)|^2 .
$$

它是实数，$\int|\psi|^2\,\dd x$又是 1，所以$E$是实数，等于要证的式子。
:::

读法：最后一个和，不多不少，就是各个$\delta$的势能的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}。所以它说的仍是${E=\expval K+\expval V}$，动能照有尖角时的规定算。

边界情况：$\psi$不能:term[归一化]{id="physics.quantum-mechanics.normalization"}时，这些积分发散，这个式子没有意义。

其余几条逐个看：

- 设两边远处$V$是常数，中间没有无限高的墙。这时[定态是束缚态，当且仅当$E$比两边的$V$都低](lesson:physics.quantum-mechanics.bound-states#thm-bound-below-far)。有一头是无限高的墙，或者在那一头${V\to+\infty}$时，那一头不必查。

  这条仍旧能用。它的证明只看远处，外加「解由一点上的值和导数定死」。后一句刚才已经补上。
- [够好的定态，$\expval p$是 0](lesson:physics.quantum-mechanics.stationary-states#thm-stationary)，仍旧成立。上面证了，定态的$j$处处相等。$\psi$够好，$j$在远处趋于 0，在墙上是 0，所以它处处是 0。

  $\psi$有尖角时，[$\expval p$也是实数](lesson:physics.quantum-mechanics.momentum-operator#thm-real-wave-momentum)。它等于$\psi^*\hat p\psi$的实部的积分，也就是${m\int j\,\dd x=0}$。
- [能量高于势能的最低处](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)，要$V$有下界。只要有一个$\delta$势阱，$V$就没有下界，这条用不上。能量究竟有没有下限，见常见误区。
- [总概率不变](lesson:physics.quantum-mechanics.schrodinger-equation#thm-total-probability)，说的是一般的$\Psi(x,t)$。设它的条件在$x_i$以外照旧，又设$\pdv\Psi t$在$x_i$附近有界。这时每一刻的$\pdv\Psi x$都有同样的跳跃，$j$在$x_i$连续，原来的证明照样能走。

除了几个$\delta$，别处都是${V=0}$时，${E>0}$的定态不能归一化，它们是:term[散射态]{id="physics.quantum-mechanics.scattering-state"}（scattering state）。粒子碰到$\delta$势会弹回多少、穿过多少，见[散射态：反射与透射](lesson:physics.quantum-mechanics.scattering-states)。

## 几何图像

![三栏，每栏上面是势能，下面是波函数。左栏的方阱宽 1.2、深 1.67，中栏的宽 0.4、深 5.00，右栏画成一支从 0 向下的箭头，写着宽趋于 0。每栏有一条水平虚线标着 E，依次在 −0.574、−0.795、−1，越往右越低。左栏的波函数中间是圆顶，中栏的圆顶窄得多，右栏在正中间折成一个尖角。三条曲线都向两边贴近横轴](narrowing.svg)

三个阱的面积相同，都是$\alpha$。长度以$\frac1\kappa$为单位，${\kappa=\frac{m\alpha}{\hbar^2}}$。能量以:term[$\delta$势阱]{id="physics.quantum-mechanics.delta-potential-well"}的$|E|$为单位。

前两栏由:term[方阱]{id="physics.quantum-mechanics.finite-square-well"}的方程数值解出，阱深和能量按比例画。右栏的箭头表示深度没有限度，它的长短没有意思。

从左往右，圆顶越来越窄，最后缩成尖角。能量也趋于$-1$。中栏的${\kappa w=0.4}$，还不算很小，能量已经只差两成。

:::anim{component="function-plot"}
range: { x: [-4.5, 4.5], y: [-0.08, 1.05] }
functions:
  - expr: "(exp(-(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*1.1))))))))))))))))*abs(x+d/2))+exp(-(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*1.1))))))))))))))))*abs(x-d/2)))/sqrt(2*(1+d*exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*1.1)))))))))))))))))"
    label: |
      $\psi$
  - expr: "exp(-(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*1.1))))))))))))))))*abs(x+d/2))/sqrt(2*(1+d*exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*1.1)))))))))))))))))"
    label: |
      左边质子的一份
  - expr: "exp(-(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*1.1))))))))))))))))*abs(x-d/2))/sqrt(2*(1+d*exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*(1+exp(-d*1.1)))))))))))))))))"
    label: |
      右边质子的一份
sliders:
  - name: d
    min: 0.5
    max: 5
    step: 0.1
    default: 2
    label: |
      两个质子的距离（以$\frac1{\kappa_0}$为单位）
:::

这是例 2 里两个质子共用一个电子时，能量最低的状态。横轴是位置（图上写作 x），以$\frac1{\kappa_0}$为单位。纵轴（图上写作 y）是:term[波函数]{id="physics.quantum-mechanics.wave-function"}的值，以$\sqrt{\kappa_0}$为单位。$\kappa_0$是只有一个质子时的$\kappa$。

$\psi$是两份的和，每一份只在自己那个质子处有尖角。把距离拖大，两份各管各的。把距离拖小，每个质子那里，另一份伸过来的尾巴越来越高。

## 例题

### 例 1　多抓住一个电子的氢原子

从$\mathrm{H^-}$里拿走一个电子，要$0.754\,\mathrm{eV}$。取一个一维的模型：这个电子沿直线运动，中性的氢原子在${x=0}$处，对它的吸引当成:term[$\delta$势阱]{id="physics.quantum-mechanics.delta-potential-well"}。

求$\kappa$和强度$\alpha$，再求电子离原子中心超过$0.10\,\mathrm{nm}$的概率。取${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$。

**为什么想到这么做**：题目只给了一个能量。$\delta$势阱也只有一个参数，一个能量就把它定下来了。

**推导**：由${|E|=\frac{\hbar^2\kappa^2}{2m_{\mathrm e}}}$，

$$
\kappa=\sqrt{\frac{0.754}{0.0381}}\,\mathrm{nm^{-1}}\approx4.45\,\mathrm{nm^{-1}},\qquad
\alpha=\frac{\hbar^2\kappa}{m_{\mathrm e}}=2\times0.0381\times4.45\,\mathrm{eV\cdot nm}\approx0.339\,\mathrm{eV\cdot nm} .
$$

记${b=0.10\,\mathrm{nm}}$，两边的尾巴一样大，

$$
2\int_b^\infty\kappa e^{-2\kappa x}\,\dd x=e^{-2\kappa b}=e^{-0.89}\approx0.41 .
$$

$0.10\,\mathrm{nm}$约是两个:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）。有四成的机会，电子还在这以外。原子的吸引只到近处，抓住的电子却常常不在近处，这就是抓得松。

模型和真的差多少？真的$\mathrm{H^-}$是三维的，两个电子也分不出谁是「多出来的」。精确的计算说，它们到质子的平均距离约$0.143\,\mathrm{nm}$。模型给的是${\expval{|x|}=\frac1{2\kappa}\approx0.112\,\mathrm{nm}}$，小了两成多。

$\kappa$比较可靠。远处已经没有吸引，尾巴降得多快只由能量定，三维里不过再乘一个$\frac1r$（这里不证）。$\alpha$是一维模型里的数，真的原子里没有一个量和它对应。

### 例 2　两个质子，一个电子

把$\mathrm{H_2^+}$也压成一维。两个质子放在${x=\pm\frac d2}$，各是一个强度为$\alpha$的:term[$\delta$势阱]{id="physics.quantum-mechanics.delta-potential-well"}：

$$
V(x)=-\alpha\,\delta\Bigl(x+\frac d2\Bigr)-\alpha\,\delta\Bigl(x-\frac d2\Bigr) .
$$

选$\alpha$，使单独一个阱里电子的能量是${E_0=-13.6\,\mathrm{eV}}$，和氢原子一样。

能量最低的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}满足什么方程？${d=0.106\,\mathrm{nm}}$时，电子的能量是多少？这正是实测的两个质子的距离。$d$变小时，能量怎样变？

**为什么想到这么做**：质子的质量是电子的一千八百多倍，动得慢。先把它们钉住，求出电子的能量，再看它怎样随$d$变。每个$\delta$只让$\psi$折一个角，所以试着把$\psi$拆成两份，每份各折一个。

**推导**：远处${V=0}$，束缚态的${E<0}$，记${\kappa=\frac{\sqrt{-2m_{\mathrm e}E}}\hbar}$。最左、最右两段都只剩往外变小的指数函数，中间一段是两个指数函数的组合。

中间一段总可以写成${C_1e^{-\kappa(x+d/2)}+C_2e^{\kappa(x-d/2)}}$。$\psi$连续，两边的两段也就由它定死。合起来，任何束缚态都是

$$
\psi(x)=C_1e^{-\kappa|x+d/2|}+C_2e^{-\kappa|x-d/2|} .
$$

记${\kappa_0=\frac{m_{\mathrm e}\alpha}{\hbar^2}}$。在${x=-\frac d2}$处，只有第一份有尖角，斜率跳$-2\kappa C_1$。$\psi$在那里的值是${C_1+C_2e^{-\kappa d}}$。所以

$$
2\kappa C_1=2\kappa_0\bigl(C_1+C_2e^{-\kappa d}\bigr) .
$$

另一处照样写。整理成

$$
\Bigl(\frac\kappa{\kappa_0}-1\Bigr)C_1=e^{-\kappa d}\,C_2,\qquad
\Bigl(\frac\kappa{\kappa_0}-1\Bigr)C_2=e^{-\kappa d}\,C_1 .
$$

$C_1$、$C_2$只要有一个是 0，另一个也是 0。所以两个都不是 0，把两式相乘，得${\frac\kappa{\kappa_0}-1=\pm e^{-\kappa d}}$。取正号时${C_2=C_1}$，取负号时${C_2=-C_1}$。束缚态只有这两种，没有用到:term[对称性]{id="physics.quantum-mechanics.quantum-symmetry"}（symmetry），也没有漏掉别的。

取负号时${\kappa<\kappa_0}$，取正号时${\kappa>\kappa_0}$，所以能量最低的是取正号的那一种：

$$
\frac\kappa{\kappa_0}=1+e^{-\kappa d} .
$$

$\kappa$从 0 变大时，左边从 0 一直升，右边从 2 一直降，所以正好有一个解。取负号的那一种留到第 5 题。

再代进数字，由$13.6\,\mathrm{eV}$得${\kappa_0\approx18.9\,\mathrm{nm^{-1}}}$，${\kappa_0d\approx2.00}$。记${y=\frac\kappa{\kappa_0}}$，解${y=1+e^{-2y}}$。从${y=1}$起，反复代进右边，依次得 1.135、1.103、1.110、1.109，不再变。所以

$$
E=y^2E_0\approx1.23\times(-13.6\,\mathrm{eV})\approx-16.7\,\mathrm{eV} .
$$

再看距离。$d$变小，右边对每个$\kappa$都变大，两边相等的地方就移到更大的$\kappa$。所以两个阱越靠近，电子的能量越低。

道理在图上看得见。每个质子那里，另一份伸过来的尾巴把$\psi$抬高了。$\psi$高，要折的角就大，而折角全靠自己的那一份。它只好变得更陡，也就是$\kappa$更大，能量更低。

质子要是慢慢地挪，电子的能量$E(d)$就像两个质子之间的一份势能。它随$d$变小而降低，所以电子把两个质子往一起拉。拉力看的是$E$随$d$变得多快，不是$E$本身的大小。

开头的问题答了一半：电子的确在拉。它拉不拉得过质子之间的排斥，这里还没有算。

更准的计算说，在这个距离上，真的电子能量约是$-30\,\mathrm{eV}$，比$-16.7\,\mathrm{eV}$低得多。差在哪里，和质子的排斥一起，见第 7 题。

## 常见误区

- 「$V$在一点上是$-\infty$，能量就可以要多低有多低。」拿${\sqrt q\,e^{-q|x|}}$去试，:term[波函数]{id="physics.quantum-mechanics.wave-function"}越挤，$q$越大，${\expval K+\expval V=\frac{\hbar^2q^2}{2m}-\alpha q}$里的动能迟早盖过势能。平均能量在${q=\frac{m\alpha}{\hbar^2}}$处最低，正是那个:term[束缚态]{id="physics.quantum-mechanics.bound-state"}的能量。换成别的:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}$\psi$，也不会更低（这里不证）。
- 「0 的两边${V=0}$，在那里分别算$-\frac{\hbar^2}{2m}\int\psi^*\psi''\,\dd x$，加起来就是动能。」两边都有${\psi''=\kappa^2\psi}$，这样算出的动能是$-|E|$，成了负数。漏掉的是尖角，它那一份是$2|E|$，补上以后才是$|E|$。
