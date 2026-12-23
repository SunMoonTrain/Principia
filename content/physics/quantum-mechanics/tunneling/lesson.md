---
id: physics.quantum-mechanics.tunneling
title: |
  势垒与隧穿
goal: |
  会求方势垒的透射系数，并解释隧穿效应。
prerequisites: [physics.quantum-mechanics.finite-well, physics.quantum-mechanics.scattering-states, math.calculus.hyperbolic-functions]
minutes: 82
summary: |
  能量低于方势垒的顶，$T$仍大于 0；垒厚时大致按$e^{-2\kappa a}$变小。
status: reviewed
---

## 这一节要回答的问题

扫描隧道显微镜（scanning tunneling microscope）有一根极尖的金属针。针尖离样品不到$1\,\mathrm{nm}$，中间是真空。电子的能量不够跳出金属，照经典力学，一个也到不了对面。可是加上一点电压，就有电流。

更奇怪的是，针尖再靠近$0.1\,\mathrm{nm}$，还不到半个原子的距离，电流就涨到八九倍。

电子是怎么过去的？为什么对距离这样敏感？

## 讲解

### 一堵有尽头的墙

电子在金属里势能低，到了真空里，势能高出一大截。要把它拿出金属，至少得补上[逸出功](lesson:physics.quantum-mechanics.photons#def-work-function)（work function），常见的金属是四五电子伏。

针尖和样品都是金属，中间一条缝是真空。从左到右，势能先低，再高，又低。最省事的模型是一个方块。

::anchor{id="def-potential-barrier"}
设$a$、$V_0$是正的常数。势能在${0<x<a}$里是$V_0$，在别处是 0。这样的势能叫作高$V_0$、宽$a$的方势垒（rectangular barrier）。一般地，中间高、两边低的一段势能，都叫作:term[势垒]{id="physics.quantum-mechanics.potential-barrier"}（potential barrier）。

读法：平地上立着一堵有厚度的墙，墙两边的地一样低。下面把势垒简称垒。

为什么这样取：只留下高和宽两个数，方程在每一段里都解得出来。真实的垒顶可以是斜的、圆的，后面再说怎样估。

边界情况有三个：

- $a$趋于无穷大，墙就没有了尽头。它变成往上的:term[势阶]{id="physics.quantum-mechanics.potential-step"}（potential step）。
- 面积$V_0a$取定，让$a$趋于 0，得到[极高又极薄的墙](lesson:physics.quantum-mechanics.delta-potential#def-delta-well)，也就是$\delta$势。那里写成$-\alpha\,\delta(x)$，墙的$\alpha$是负数，${\alpha=-V_0a}$。
- $V_0$换成负数，中间是一个坑，不叫势垒。可是算法一样，后面顺带得到它的结果。

现在让能量是$E$的粒子从左边射来，${0<E<V_0}$。照经典力学，它到墙边就掉头。墙里${V>E}$，正是:term[经典禁区]{id="physics.quantum-mechanics.classically-forbidden-region"}（classically forbidden region）。

量子力学要解:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）。记

$$
k=\frac{\sqrt{2mE}}\hbar,\qquad \kappa=\frac{\sqrt{2m(V_0-E)}}\hbar .
$$

墙里${\psi''=\kappa^2\psi}$，解是两个指数函数的组合：

$$
\psi=Fe^{-\kappa x}+Ge^{\kappa x},\qquad 0<x<a .
$$

:term[有限深方势阱]{id="physics.quantum-mechanics.finite-square-well"}（finite square well）里，右边的墙[一直延伸到无穷远](lesson:physics.quantum-mechanics.finite-well)，$e^{\kappa x}$会涨到无穷大，只好丢掉。这里的墙到$a$为止。在有限的一段里，$e^{\kappa x}$总是有限的，没有理由丢掉它。

不但不必丢，而且丢不得。墙右边只有往右走的波$Ce^{ikx}$，所以那里${\frac{\psi'}\psi=ik}$，是虚数。墙里要是只有$e^{-\kappa x}$，这个比就是$-\kappa$，是实数。两边在$a$处接不上。

能不能过去，这时已经看得出来了。在$a$处，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）和它的导数[都要连续](lesson:physics.quantum-mechanics.bound-states#thm-matching)，这就是:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}（matching conditions）。

要是${C=0}$，墙的右边缘上，$\psi$和$\psi'$就都是 0。往左解回去，$\psi$处处是 0，根本没有粒子射来。所以$C$不是 0，总有一份波到了墙的右边。

### 算出透射系数

过去多少，用:term[透射系数]{id="physics.quantum-mechanics.transmission-coefficient"}（transmission coefficient）$T$来说。:term[方势垒]{id="physics.quantum-mechanics.potential-barrier"}两边远处${V=0}$，中间只有有限的跳跃，没有无限高的墙。所以[从左边射来的状态](lesson:physics.quantum-mechanics.scattering-states#def-incident-state)、[$R$和$T$的定义](lesson:physics.quantum-mechanics.scattering-states#def-reflection-transmission)、[${R+T=1}$](lesson:physics.quantum-mechanics.scattering-states#thm-flux-conservation)，在这里都能用。

::anchor{id="thm-barrier-transmission"}
定理（方势垒的透射系数）：方势垒高$V_0$、宽$a$，质量为$m$的粒子从左边射来，质量在垒里垒外一样，能量${0<E<V_0}$。记${\kappa=\frac{\sqrt{2m(V_0-E)}}\hbar}$。那么${T=\Bigl[1+\frac{V_0^2\sinh^2\kappa a}{4E(V_0-E)}\Bigr]^{-1}}$，:term[反射系数]{id="physics.quantum-mechanics.reflection-coefficient"}（reflection coefficient）是${R=1-T}$。

:::proof
**证明思路**：$\sinh$是[双曲正弦](lesson:math.calculus.hyperbolic-functions#def-hyperbolic)（hyperbolic sine）。右边的波形式最简单，从那里往左推。

右边是$Ce^{ikx}$，它在$a$处的值和斜率都由$C$定。墙里的两个系数，就由$a$处的两个:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}定出来。再走到 0 处，又有两个条件，定出左边的$A$和$B$。

四个条件，解四个未知数和$C$的比。得到

$$
\Bigl|\frac AC\Bigr|^2=1+\frac14\Bigl(\frac k\kappa+\frac\kappa k\Bigr)^2\sinh^2\kappa a .
$$

两边的波数（wave number）都是$k$，所以${T=\frac{|C|^2}{|A|^2}}$。再把$k$、$\kappa$换成能量，就是要证的。一步一步的推导在第 5 题。
:::

读法：分母里 1 后面的一项越大，越难过去。它是两个因子的积。$\sinh^2\kappa a$管墙有多厚，厚度要和:term[穿透深度]{id="physics.quantum-mechanics.penetration-depth"}（penetration depth）$\frac1\kappa$比。$\frac{V_0^2}{4E(V_0-E)}$管能量在垒里的高低，它最小是 1，在${E=\frac{V_0}2}$处取到。

边界情况有四个：

- ${0<E<V_0}$时，后一项是有限的正数。所以$T$大于 0，也总小于 1，一定有一部分弹回。能量高于垒顶时不一定这样，见后面。
- $a$趋于无穷大，$\sinh\kappa a$也趋于无穷大，$T$趋于 0。这就回到:term[势阶]{id="physics.quantum-mechanics.potential-step"}：全部弹回。
- 垒取定，$E$趋于 0，$T$也趋于 0。再矮再薄的垒，也几乎把极慢的粒子全部弹回。
- $E$正好等于$V_0$时，式子成了$\frac00$的样子。这时的$T$既不是 0，也不是 1，见第 6 题。

::anchor{id="def-tunneling"}
设粒子的能量$E$低于势垒的顶，势垒两边又各有势能低于$E$的地方。粒子仍有机会从势垒的一边到另一边去，这种现象叫作:term[隧穿效应]{id="physics.quantum-mechanics.quantum-tunneling"}（quantum tunneling），简称隧穿。对方势垒，它说的就是${0<E<V_0}$时${T>0}$。

读法：粒子没有翻过墙，像是从墙里穿了过去。

为什么单独起个名字：照经典力学，这件事绝不发生。它不要求墙上有洞，只要求墙不是无限高，也不是无限厚。

边界情况有两个：

- 能量高于垒顶时，粒子也可能弹回一部分。过去的那一部分不叫隧穿。
- 电子伸进墙里，墙外却再没有势能低于$E$的地方，也不叫隧穿。它没有另一边可去，只有伸进去的一截。

第二条正是:term[有限深方势阱]{id="physics.quantum-mechanics.finite-square-well"}里的:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）。把它的墙改成有尽头的，墙外势能又降回阱底那么低，情形就变了。

束缚态的能量[要高于势能的最低处](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)，又[要低于远处的势能](lesson:physics.quantum-mechanics.bound-states#thm-bound-below-far)。现在两者一样低，一个束缚态也没有了。放在阱里的电子，等得够久总会跑掉。

跑得多快，可以粗略地估计：每撞一次墙，它有大约$T$的机会漏出去。这个估计这里不证。

墙很厚时$T$极小，电子可以待很久。原来的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）虽然只是近似，仍旧很有用。

### 垒厚的时候，指数说了算

针尖和样品之间，$\kappa a$在 6 上下。这时$\sinh\kappa a$几乎就是$\frac12e^{\kappa a}$，式子可以大大化简。

::anchor{id="thm-thick-barrier"}
定理（厚垒的近似）：:term[方势垒]{id="physics.quantum-mechanics.potential-barrier"}高$V_0$、宽$a$，质量为$m$的粒子从左边射来，质量在垒里垒外一样，能量${0<E<V_0}$，${\kappa=\frac{\sqrt{2m(V_0-E)}}\hbar}$。记${T_0=\frac{16E(V_0-E)}{V_0^2}\,e^{-2\kappa a}}$。那么${\frac1{(1+e^{-2\kappa a})^2}\le\frac T{T_0}\le\frac1{(1-e^{-2\kappa a})^2}}$。所以${\kappa a\gg1}$时${T\approx T_0}$，相对误差至多约$2e^{-2\kappa a}$。

:::proof
**证明**：记${\varepsilon=e^{-2\kappa a}}$，${g=\frac{16E(V_0-E)}{V_0^2}}$，那么${T_0=g\varepsilon}$。由${\sinh^2\kappa a=\frac{(1-\varepsilon)^2}{4\varepsilon}}$，:term[透射系数]{id="physics.quantum-mechanics.transmission-coefficient"}的式子成为

$$
\frac1T=1+\frac{(1-\varepsilon)^2}{g\varepsilon},\qquad
\frac{T_0}T=(1-\varepsilon)^2+g\varepsilon .
$$

$E(V_0-E)$在 0 和$\frac{V_0^2}4$之间，所以${0<g\le4}$。把 0 和 4 代进去，$\frac{T_0}T$就夹在$(1-\varepsilon)^2$和$(1+\varepsilon)^2$之间。
:::

读法：垒厚时，$T$是一个不大于 4 的系数，乘上一个很小的指数。垒每加厚$\frac1{2\kappa}$，$T$就变为原来的$\frac1e$。${\kappa a\ge2}$时，误差已经不到 4%。

最要紧的是指数。$\frac E{V_0}$在 0.07 到 0.93 之间时，前面的系数在 1 到 4 之间。能量再贴近 0，或者再贴近垒顶，系数才降到 1 以下。能量取定以后，垒再加厚，系数也不变，$e^{-2\kappa a}$却可以要多小有多小。

指数里有三样东西：

- 宽度$a$直接在指数上，不在根号里。按同样的百分比变，它对指数的影响比另外两样大。
- 垒顶高出能量多少，在根号里。
- 质量也在根号里。粒子越重，$\kappa$越大。日常的物体，$\kappa a$大得惊人，看不到:term[隧穿]{id="physics.quantum-mechanics.quantum-tunneling"}。

边界情况：条件是$\kappa a$大，不是$a$大。$E$贴近垒顶时$\kappa$很小，再宽的垒也未必算厚。

真实的垒顶常常不平。可以把垒切成许多竖的薄片，每一片差不多是方的，各有各的$\kappa$。过一片，$T$大约乘上$e^{-2\kappa\Delta x}$。所以整个垒的指数，大约是把$2\kappa\Delta x$沿途加起来。

这只是估计。片与片的接头上也会弹回，这里没有算。势能变得够缓时才靠得住，条件和做法见[WKB 近似](lesson:physics.quantum-mechanics.wkb-approximation)。

还有一件事要小心。算$T$用的是一列平面波（plane wave），代替的是真实的:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet）。[条件](lesson:physics.quantum-mechanics.free-particle#def-plane-wave-idealization)是波数的散布够小，$T$在用到的那一段波数里几乎不变。

$T$极小时，这个条件很苛刻。设算出${T=10^{-17}}$。波包里只要有十亿分之一的成分，能量高过垒顶，过去的就几乎全是它们。所以这样的$T$，说的是能量足够单一的理想情形。

### 两个谷之间的隧穿

:term[隧穿效应]{id="physics.quantum-mechanics.quantum-tunneling"}不只发生在射来的粒子身上。氨分子的势能有两个谷，中间隔着一道:term[垒]{id="physics.quantum-mechanics.potential-barrier"}。[宇称与节点](lesson:physics.quantum-mechanics.parity-and-nodes#thm-doublet)那一节证过，最低两个:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）的差是

$$
E_2-E_1=\frac{\hbar^2}{2m}\cdot\frac{\psi_1(0)\,\psi_2'(0)}I .
$$

它要$V$左右对称，这两级又都低于远处的势能。那里讲:term[宇称]{id="physics.quantum-mechanics.parity"}（parity）和:term[节点]{id="physics.quantum-mechanics.node"}（node）的两条定理，条件也都要满足。

$\psi_1$是偶的，$\psi_2$是奇的，两者都取实函数，在${x>0}$处都取正值。$I$是两者的积从正中间到右头的积分。各自:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）以后，它约是$\frac12$。

那里只说，垒加厚时差大致按指数变小。现在可以算了。设中间是一道方的垒，从$-\frac a2$到$\frac a2$，两级都低于垒顶，而且挨得很近，$\kappa$当作一样。

在垒里，偶的只能是$\cosh\kappa x$的倍数，奇的只能是$\sinh\kappa x$的倍数。$\cosh$是双曲余弦（hyperbolic cosine）。把正中间的值用垒边的值写出来：

$$
\psi_1(0)=\frac{\psi_1(\frac a2)}{\cosh\frac{\kappa a}2},\qquad
\psi_2'(0)=\frac{\kappa\,\psi_2(\frac a2)}{\sinh\frac{\kappa a}2} .
$$

$\kappa a$大时，两个分母都约是$\frac12e^{\kappa a/2}$，所以

$$
\psi_1(0)\,\psi_2'(0)\approx4\kappa\,\psi_1\bigl(\tfrac a2\bigr)\,\psi_2\bigl(\tfrac a2\bigr)\,e^{-\kappa a} .
$$

谷的样子不变，只把垒加厚。垒边的两个值和$\kappa$都几乎不动，各自趋于一个不为 0 的数。所以能级差大致正比于$e^{-\kappa a}$。

$T$按$e^{-2\kappa a}$变小，这里却是$e^{-\kappa a}$，指数差一倍。原因是两者不是同一种量。

让粒子开始时在左谷。照上面取的正负，它的状态是$\frac{\psi_1-\psi_2}{\sqrt2}$：两项在左边相加，在右边相消。$\psi_2$要是反过来取，在左谷的就成了带加号的那一个。

垒厚时，左谷和右谷的状态几乎不重叠。由[定态](lesson:physics.quantum-mechanics.stationary-states)那一节的例 2，时间$t$以后在右谷找到它的概率约是$\sin^2\frac{(E_2-E_1)t}{2\hbar}$。

$t$不长时，它约是$\bigl(\frac{(E_2-E_1)t}{2\hbar}\bigr)^2$，正比于能级差的平方，也就正比于$e^{-2\kappa a}$。机会对机会，指数就一样了。

所以能级差和振幅是同一级的量，$T$是振幅的平方。

### 能量高于垒顶

最后看${E>V_0}$。照经典力学，粒子在:term[垒]{id="physics.quantum-mechanics.potential-barrier"}上慢一些，但一定过得去。这里墙里的解不再是指数函数，是正弦和余弦。

::anchor{id="thm-above-barrier"}
定理：设${a>0}$，$V_0$是不为 0 的实数，可正可负。势能在${0<x<a}$里是$V_0$，在别处是 0。质量为$m$的粒子从左边射来，质量处处一样，能量${E>0}$，而且${E>V_0}$。记${k_2=\frac{\sqrt{2m(E-V_0)}}\hbar}$，那么${T=\Bigl[1+\frac{V_0^2\sin^2k_2a}{4E(E-V_0)}\Bigr]^{-1}}$，${R=1-T}$。

:::proof
**证明思路**：和${E<V_0}$时是同一个推导，只把$\kappa$换成$ik_2$。这时双曲余弦变成余弦，$\sinh\kappa a$变成$i\sin k_2a$，它的平方就是$-\sin^2k_2a$。${V_0-E}$也变号，两个负号抵消。
:::

读法：能量够高，也常常弹回一部分。弹回多少，随能量一起一伏。

$V_0$是负数时，中间是一个坑，两边没有墙。粒子从坑上面飞过，照样可能弹回。

::anchor{id="def-resonant-transmission"}
方势垒或:term[方阱]{id="physics.quantum-mechanics.finite-square-well"}宽$a$，中间一段的势能是$V_0$，两边是 0。粒子的能量$E$比中间和两边都高，${k_2=\frac{\sqrt{2m(E-V_0)}}\hbar}$。$k_2a$正好是$\pi$的正整数倍时，${T=1}$，一点也不弹回。这叫作共振透射（resonant transmission）。

读法：中间这一段，正好放得下整数个半波长。

为什么会这样：弹回的波来自两个边缘。从远处那个边缘弹回的，在中间多走了一个来回$2a$，正好是波长的整数倍。

可是两个边缘一上一下，[弹回的波](lesson:physics.quantum-mechanics.scattering-states#thm-potential-step)差一个负号。再算上在中间多来回几次的，合起来正好全部抵消。

边界情况有三个：

- 只有能量正好对上，$T$才是 1。能量偏开一些，$T$就降下来。
- 射来的是:term[波包]{id="physics.quantum-mechanics.wave-packet"}时，波数的散布要比共振的宽度小得多，波包也就得比多走的路长得多。太短的波包，前后两份碰不到一起，消不掉。[散射态](lesson:physics.quantum-mechanics.scattering-states)那一节第 6 题（3）就是这样的例子。
- 单独一道方势垒，能量低于垒顶时没有共振。两道同样的垒隔开一段，能量低于垒顶也可以有${T=1}$，这里不证。

## 几何图像

![上下两栏，中间一道窄的垒涂成浅灰，贯通两栏。上栏是势能，垒两边一样低，能量 E 画成水平虚线，比垒顶低两成。垒左边有往右的箭头，写着射来，振幅 1，还有往左的箭头，写着弹回，振幅 0.91。垒右边有一支短的往右的箭头，写着过去，振幅 0.41。下栏有两条曲线。细的是 Ψ 的绝对值：在左边起伏很大，最低处几乎碰到横轴，进了垒一路降下来，出来以后是一条水平线。粗的是 Ψ 的实部：左边的起伏大，垒里没有波纹，只是往下降，右边的起伏小得多。左右各标着一个波长，两段一样长](barrier.svg)

能量是垒高的$\frac45$，${T\approx0.17}$。能量、宽度、振幅和波长都按比例画。粗线是:term[波函数]{id="physics.quantum-mechanics.wave-function"}的实部在某一刻的样子。

左边的$|\Psi|$有起伏，是射来的和弹回的在干涉（interference）。右边只有一列波，所以是平的。:term[垒]{id="physics.quantum-mechanics.potential-barrier"}里没有波纹，$|\Psi|$一路变小，可是走到头还没有变成 0。

比较左右两边：起伏小了，波长却一样。波长由能量定，所以过去的粒子能量和原来一样，少的只是机会。

:::anim{component="function-plot"}
range: { x: [0, 3], y: [-0.04, 1.12] }
functions:
  - expr: "1/(1 + s^2*prod(k, 1, 12, cosh(s*sqrt(max(0,1-x))/2^k)*cos(s*sqrt(max(0,x-1))/2^k))^2/(4*x))"
    label: |
      $T$
  - expr: "max(0, sign(x-1)) + 0*sqrt(abs(x-1)-0.004)"
    label: |
      照经典力学
sliders:
  - name: s
    min: 1
    max: 5
    step: 0.5
    default: 3
    label: |
      $\kappa_0a$
:::

横轴是$\frac E{V_0}$（图上写作 x），纵轴（图上写作 y）是:term[透射系数]{id="physics.quantum-mechanics.transmission-coefficient"}。滑块上的${\kappa_0=\frac{\sqrt{2mV_0}}\hbar}$，不随能量变，所以$\kappa_0a$说的是垒有多宽、多高。

看 1 的左边。照经典力学，这里都是 0。$\kappa_0a$小时，低于垒顶的也有不少过得去。把它拖大，这一段就压到贴近横轴。

再看 1 的右边。$T$上下起伏，碰到 1 的地方是共振透射。$\kappa_0a$越大，共振挤得越密，也越靠近垒顶。滑块在 2 或更小时，第一个共振还在画面右边以外。

拖到最大，右边也没有变成平的一条线。方势垒的边是直上直下的，势能在那里突然一跳，除了共振的能量，总要弹回一些。

## 例题

### 例 1　扫描隧道显微镜看见多小的高低

1981 年，宾尼希（Gerd Binnig）和罗雷尔（Heinrich Rohrer）等人在苏黎世做出了扫描隧道显微镜。五年以后，两人合得了诺贝尔物理学奖的一半。

针尖和样品之间加很小的电压，从针尖到样品的电子和反过来的就不一样多，于是有电流。设两边的逸出功都是$4.5\,\mathrm{eV}$，取${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$。

（1）间隙加大$0.10\,\mathrm{nm}$，电流变成原来的几分之一？

（2）样品表面有一处高出$0.01\,\mathrm{nm}$，针尖从上面平着扫过，电流变多少？

（3）针尖上最靠前的原子，比旁边的原子突出$0.25\,\mathrm{nm}$。旁边那个原子分到的电流，约是它的几分之几？

**为什么想到这么做**：能导电的电子，能量比垒顶低约一个逸出功，所以$\kappa$是现成的。间隙不到$1\,\mathrm{nm}$，$\kappa a$却已经有好几，可以用厚垒的近似。同一个电子，前面的系数和间隙无关，比两次电流时消掉了。

**推导**：${V_0-E=4.5\,\mathrm{eV}}$，所以

$$
2\kappa=2\sqrt{\frac{4.5}{0.0381}}\,\mathrm{nm^{-1}}\approx21.7\,\mathrm{nm^{-1}} .
$$

（1）间隙加大$0.10\,\mathrm{nm}$，电流乘上${e^{-2.17}\approx0.114}$，变成原来的$\frac1{8.8}$。

（2）那一处的间隙小了$0.01\,\mathrm{nm}$，电流乘上${e^{0.217}\approx1.24}$，多出两成多。

（3）旁边的原子，间隙大$0.25\,\mathrm{nm}$，电流只有${e^{-5.4}\approx0.004}$，不到百分之一。

距离差一点点，电流就差好几倍。所以高低差百分之几纳米，也量得出来。电流又几乎全走针尖最前面的那一个原子，左右也就分得开。原子之间隔着零点几纳米，这样就一个个看得见了。

这里只用了指数。真实的针尖是立体的，电子也不只沿一条线走，系数和一维的:term[方势垒]{id="physics.quantum-mechanics.potential-barrier"}不同。垒顶也因为电压有一点斜。这些都没有算。

### 例 2　绝缘层能做多薄

晶体管里，一层二氧化硅（silicon dioxide）把硅和上面的电极隔开。芯片越做越小，这一层也越做越薄。

硅里的电子，能量在二氧化硅的垒顶下面约$3.1\,\mathrm{eV}$。它在二氧化硅里的:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}（effective mass）取$0.5m_{\mathrm e}$，在硅里是另一个数。${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$。

（1）厚$3.0\,\mathrm{nm}$和$1.2\,\mathrm{nm}$，$e^{-2\kappa a}$各是多少？

（2）有一类闪存（flash memory），把电子关在一小块硅里，四周都是绝缘层。最薄的一面是二氧化硅，厚约$8\,\mathrm{nm}$。关得住十年吗？

**为什么想到这么做**：里外质量不同，墙边的:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}要改，系数$\frac{16E(V_0-E)}{V_0^2}$就不能照用了。墙里的方程没有变，$\psi$仍旧按$e^{-\kappa x}$变小，$\kappa$用墙里的质量。所以只有指数能直接用，拿它看数量级。

**推导**：（1）质量减半，$\frac{\hbar^2}{2m}$加倍，

$$
\kappa=\sqrt{\frac{3.1}{0.0381/0.5}}\,\mathrm{nm^{-1}}\approx6.38\,\mathrm{nm^{-1}} .
$$

所以

$$
e^{-2\kappa\times3.0\,\mathrm{nm}}\approx2.4\times10^{-17},\qquad
e^{-2\kappa\times1.2\,\mathrm{nm}}\approx2.2\times10^{-7} .
$$

厚度减到四成，漏过去的机会涨到近一百亿倍。$1.2\,\mathrm{nm}$只有几个原子厚。

2007 年前后，厂家改用别的绝缘材料，主要是含铪的氧化物。它起同样的作用，却可以做得厚几倍。漏电是换材料的一个主要原因。

（2）厚$8\,\mathrm{nm}$，${2\kappa a\approx102}$，${e^{-102}\approx5\times10^{-45}}$。电子在小块硅里来回跑，每秒撞墙的次数往多里算，取$10^{15}$次。十年约是$3.2\times10^8$秒，一共撞约$3\times10^{23}$次。前面的系数不管，一个电子漏掉的机会约是

$$
3\times10^{23}\times5\times10^{-45}\approx1.5\times10^{-21} .
$$

照这个模型，十年里几乎肯定不漏。

照同样的估算，做到$5\,\mathrm{nm}$也够了。真的绝缘层里有缺陷，电子可以借着缺陷分几步过去，漏得比算出的多得多。反复写入又会添新的缺陷。所以厂家要多留一些厚度。

那么电子当初是怎样放进去的？写入时加上高电压，把:term[垒]{id="physics.quantum-mechanics.potential-barrier"}压得又斜又薄，:term[隧穿]{id="physics.quantum-mechanics.quantum-tunneling"}就快了。撤掉电压，垒又变厚。同一件事，一时要它快，一时要它慢，靠的都是指数。

## 常见误区

- 「粒子先向真空借一点能量，翻过墙，出来再还。」这一节的状态，能量从头到尾是同一个确定的$E$，没有哪一步高过垒顶。$T$是由方程和:term[衔接条件]{id="physics.quantum-mechanics.matching-condition"}算出来的，用不着借。也有人问，粒子在:term[垒]{id="physics.quantum-mechanics.potential-barrier"}里花了多少时间，这没有公认的答案，这里不讲。
- 「$T$很小，就可以当作 0。」要看撞了多少次。设${T=10^{-9}}$，电子每秒撞墙$10^{13}$次，每秒就有约一万次过去的机会，它一秒也待不住。例 2 的$8\,\mathrm{nm}$能当作 0，是因为乘上撞墙的次数以后，仍旧小得可以不计。
