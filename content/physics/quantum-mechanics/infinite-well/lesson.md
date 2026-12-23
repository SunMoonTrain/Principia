---
id: physics.quantum-mechanics.infinite-well
title: |
  无限深方势阱
goal: |
  会求无限深方势阱的能级和定态波函数，并把初始波函数按定态展开。
prerequisites: [physics.quantum-mechanics.stationary-states, math.analysis.parseval]
minutes: 72
summary: |
  阱里${E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}}$；连续、分段光滑、两端为 0 的波函数可按定态展开。
status: reviewed
---

## 这一节要回答的问题

胡萝卜为什么是橙色的？它的色素叫$\beta$-胡萝卜素（beta-carotene），分子里有一条长长的碳链。有一种链短得多的分子，叫丁二烯（butadiene），也有这样的碳链，却没有颜色。

胡萝卜这样的东西有颜色，是因为它吸收了一部分可见光。一条链的长短，怎么会决定它吸收什么光？

## 讲解

### 两堵墙之间

丁二烯分子里，四个碳原子连成一条短链。有 4 个电子不专属于哪个原子，能沿着整条链跑动。它们要离开分子，却得付出好几个电子伏。

最省事的模型，是把链当成一段平地，两头各立一堵翻不过去的墙。

::anchor{id="def-infinite-well"}
质量为$m$的粒子在一条直线上运动，势能$V$在${0<x<a}$里是 0，在别处是$+\infty$。这样的势能叫作宽$a$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）。规定${x\le0}$和${x\ge a}$处${\psi=0}$。:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）要处处连续，在${0<x<a}$里满足:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation），在两堵墙上$\psi'$可以有跳跃。

读法：粒子在阱里不受力，到了墙边又绝对出不去。

为什么阱外取${\psi=0}$：它是很高的墙的极限。墙高有限时，$\psi$会伸进墙里一点，很快衰减。墙越高，伸进去越浅，墙高趋于无穷大，伸进去的那一段就缩到 0。

这个极限到[有限深方势阱](lesson:physics.quantum-mechanics.finite-well)再算。在这一节里，阱外${\psi=0}$是规定，不是推出来的。

为什么许$\psi'$跳跃：$V$只有有限的跳跃时，$\psi'$是连续的。这里的$V$跳到无穷大，那条结论管不着。阱外${\psi'=0}$，阱里紧靠墙的地方，$\psi$却可以斜着降到 0。

边界情况：粒子的能量离真实的墙顶不远时，这个模型就不准了。要墙高比能量大得多，才能当成无穷高。

[物质波](lesson:physics.quantum-mechanics.matter-waves)第 6 题讲过同一个盒子，盒子的长那里写$\ell$，这里写$a$。

### 能级和定态

先找:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）。阱里${V=0}$，:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）是

$$
-\frac{\hbar^2}{2m}\psi''=E\psi,\qquad \psi(0)=\psi(a)=0 .
$$

令${\lambda=\frac{2mE}{\hbar^2}}$，它就是${-\psi''=\lambda\psi}$。解热方程（heat equation）时，已经解过这个[特征值问题](lesson:math.pde.separation-of-variables#def-eigen)（eigenvalue problem）。

那里按$\lambda$的正负分了三种情形。$\lambda$和$E$同号，结论照搬过来就是：

- ${E<0}$和${E=0}$：两端都要为 0，就只剩下恒为 0 的$\psi$，没有定态。
- ${E>0}$：$\lambda$只能取$\bigl(\frac{n\pi}a\bigr)^2$。这里$n$是正整数，$\psi$是$\sin\frac{n\pi x}a$的倍数。

定态的$E$本来就要求是实数，所以已经查全了。

::anchor{id="thm-infinite-well"}
定理：宽$a$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}里，质量为$m$的粒子的定态，能量只能是${E_n=\frac{n^2\pi^2\hbar^2}{2ma^2}}$，${n=1,2,3,\dots}$。能量为$E_n$的定态，:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）以后，:term[波函数]{id="physics.quantum-mechanics.wave-function"}在阱里是${\psi_n(x)=\sqrt{\frac2a}\sin\frac{n\pi x}a}$，阱外是 0。除了可以再乘一个常数相位，没有别的。

:::proof
**证明**：由${\frac{2mE}{\hbar^2}=\bigl(\frac{n\pi}a\bigr)^2}$，得到$E_n$。再把${\psi=C\sin\frac{n\pi x}a}$归一化：

$$
|C|^2\int_0^a\sin^2\frac{n\pi x}a\,\dd x=|C|^2\cdot\frac a2=1 .
$$

所以$C$是$\sqrt{\frac2a}$乘一个模是 1 的常数。反过来，$\psi_n$满足方程，两端为 0，又已归一化，的确是定态。
:::

读法：阱里正好装下$n$个半波。装不下整数个，两端就不能同时是 0。所以能量是一级一级的，$n$就是这些:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）的:term[量子数]{id="physics.quantum-mechanics.quantum-number"}（quantum number）。${n=1}$的定态能量最低，是:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）。

用${\hbar=\frac h{2\pi}}$换写，${E_n=\frac{n^2h^2}{8ma^2}}$。:term[物质波]{id="physics.quantum-mechanics.matter-wave"}（matter wave）那道题把电子的波当成两端固定的弦上的驻波，得到的正是它。那时是照弦类比，现在由:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}解了出来。

边界情况：${n=0}$给出的$\psi$处处是 0，描述不了粒子，不算。${n=-1}$给出$-\psi_1$，只差一个常数相位，和$\psi_1$是同一个状态。

### 从能级里读出什么

最低的能量不是 0。经典的小球可以停在盒子里不动，这里却不行。$\psi$在两端是 0，在中间又不能处处是 0，就得有升有降。有升有降，[动能就大于 0](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)，而阱里的能量全是动能。

阱越窄，升降越陡，能量越高，按$\frac1{a^2}$变。同一件事还有另一种说法，见[波包与不确定关系](lesson:physics.quantum-mechanics.uncertainty-wave-packets)。

:term[能级]{id="physics.quantum-mechanics.energy-level"}越往上，隔得越开。[氢原子](lesson:physics.quantum-mechanics.bohr-model#thm-bohr-levels)正好相反，越往上越密。可见能级怎样排，由势能的形状定。

处在一个:term[定态]{id="physics.quantum-mechanics.stationary-state"}里，在阱里各处找到粒子的机会并不均等。$\psi_n$在阱的内部有$n-1$个零点，紧靠零点的地方，几乎找不到粒子。$n$很大时，$|\psi_n|^2$起伏得极密。量位置的仪器分不清这么密的起伏，看上去就处处一样了（第 5 题）。

### 任意形状都能拆成定态

粒子开始时不一定处在:term[定态]{id="physics.quantum-mechanics.stationary-state"}里。[定态叠加的定理](lesson:physics.quantum-mechanics.stationary-states#thm-general-solution)说，先把开始时的:term[波函数]{id="physics.quantum-mechanics.wave-function"}拆成定态，再给每一项乘上时间因子。可是它只管有限多项。阱里的定态有无穷多个，要问的是：随便一个形状，都拆得开吗？

各个$\psi_n$的能量不同，所以[两两正交](lesson:physics.quantum-mechanics.stationary-states#thm-stationary-orthogonal)（orthogonal）。这也就是[正弦的正交性](lesson:math.analysis.fourier-series#thm-orthogonality)，只是周期由$2\pi$换成了$2a$。

::anchor{id="thm-well-expansion"}
定理（按定态展开）：设$\varphi(x)$在${0\le x\le a}$上连续、分段光滑（piecewise smooth），${\varphi(0)=\varphi(a)=0}$，在阱外是 0，已经:term[归一化]{id="physics.quantum-mechanics.normalization"}。记${c_n=\int_0^a\psi_n\varphi\,\dd x=\sqrt{\frac2a}\int_0^a\sin\frac{n\pi x}a\,\varphi(x)\,\dd x}$。那么：（1）$\sum|c_n|$收敛，级数$\sum c_n\psi_n(x)$在${0\le x\le a}$上一致收敛（uniform convergence）于$\varphi(x)$。（2）${\sum_{n=1}^\infty|c_n|^2=1}$。

:::proof
**证明**：写成${\varphi=u+iw}$，$u$、$w$取实数值，也都连续、分段光滑、两端为 0。先看$u$。

把$u$[奇延拓](lesson:math.pde.separation-of-variables#def-extension)（odd extension）到${-a\le x\le a}$，再按周期$2a$延到整条直线。因为${u(0)=u(a)=0}$，接头处没有跳跃，延拓后仍然连续、分段光滑。它的[傅里叶级数](lesson:math.analysis.fourier-series#def-fourier-series-2l)（Fourier series）只有正弦项，系数是

$$
b_n=\frac2a\int_0^au(x)\sin\frac{n\pi x}a\,\dd x .
$$

傅里叶级数的定理是对周期$2\pi$写的，令${x=\frac{at}\pi}$就换过来。由[一致收敛的那一条](lesson:math.analysis.fourier-convergence#thm-fourier-uniform)，$\sum b_n\sin\frac{n\pi x}a$一致收敛于$u$，那里的证明还给出$\sum|b_n|$收敛。

由[帕塞瓦尔等式](lesson:math.analysis.parseval#thm-parseval-continuous)（Parseval's identity），平方和是

$$
\sum_{n=1}^\infty b_n^2=\frac1a\int_{-a}^au^2\,\dd x=\frac2a\int_0^au^2\,\dd x .
$$

$w$也一样，系数记作$b_n'$。把${\varphi=u+iw}$代进$c_n$的定义，得${c_n=\sqrt{\frac a2}\,(b_n+ib_n')}$。所以$c_n\psi_n$就是${(b_n+ib_n')\sin\frac{n\pi x}a}$，两个级数合起来，得到（1）。

再把两个平方和相加，乘上$\frac a2$：

$$
\sum_{n=1}^\infty|c_n|^2=\int_0^a(u^2+w^2)\,\dd x=\int_0^a|\varphi|^2\,\dd x=1 .
$$
:::

读法：两端为 0 的形状，只要不太怪，都由正弦拼得出来。$c_n$就是$\varphi$在$\psi_n$上的:term[展开系数]{id="physics.quantum-mechanics.expansion-coefficient"}（expansion coefficient）。${\sum|c_n|^2=1}$好比说，一个单位长的箭头，各个分量的平方加起来是 1，只是现在有无穷多个分量。以后会看到，$|c_n|^2$是测能量时得到$E_n$的概率，见[测量与统计诠释](lesson:physics.quantum-mechanics.measurement)。

边界情况：$\varphi$有跳跃，或者在墙上不是 0，仍旧分段光滑。这时：

- ${\sum|c_n|^2=1}$照样成立。帕塞瓦尔等式[对每个可积的函数都成立](lesson:math.analysis.parseval)，那一节第 8 题讲了道理。
- 级数[平方平均收敛](lesson:math.analysis.parseval#def-mean-square)（convergence in mean square）于$\varphi$。在阱里$\varphi$连续的每一点，它的和也[还是$\varphi$的值](lesson:math.analysis.fourier-convergence#thm-dirichlet)。
- 一致收敛没有了。例如$\varphi$在阱里是常数，级数在墙上却总是 0，墙边的部分和还会冲过头。

### 让它随时间变

::anchor{id="thm-well-evolution"}
定理：设$\varphi$满足按:term[定态]{id="physics.quantum-mechanics.stationary-state"}展开的那条定理的条件，$c_n$是它的:term[展开系数]{id="physics.quantum-mechanics.expansion-coefficient"}，${\Psi(x,t)=\sum_{n=1}^\infty c_n\psi_n(x)e^{-iE_nt/\hbar}}$，$\Psi_N$是前$N$项之和。那么：（1）这个级数对${0\le x\le a}$和一切$t$一致收敛，$\Psi$连续，在墙上是 0，${t=0}$时等于$\varphi$。（2）每一时刻都有${\int_0^a|\Psi|^2\,\dd x=1}$。（3）每一时刻都有${\int_0^a|\Psi-\Psi_N|^2\,\dd x=\sum_{n>N}|c_n|^2}$，和$t$无关。

:::proof
**证明**：时间因子的模是 1，所以每一项的模都不超过$\sqrt{\frac2a}\,|c_n|$，而$\sum|c_n|$收敛。由[魏尔斯特拉斯判别法](lesson:math.analysis.function-series#thm-weierstrass-m-test)（Weierstrass M-test），级数对这些$x$、$t$一致收敛。每一项都连续，和也[连续](lesson:math.analysis.uniform-limit-theorems#thm-uniform-limit-continuous)。那条定理写的是一个变量，两个变量时证法一样。

一致收敛时，积分和极限[可以交换](lesson:math.analysis.uniform-limit-theorems#thm-integral-interchange)。由正交，${\int_0^a|\Psi_N|^2\,\dd x=\sum_{n\le N}|c_n|^2}$。让$N$趋于无穷，右边趋于 1，就是（2）。对从第$N+1$项起的和照样做一遍，就是（3）。
:::

读法：先拆开，每一项各转各的，再加起来。只取前$N$项来算，误差有多大，开头就定了，以后不会越积越大。

$\Psi$满足:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}吗？每个$\Psi_N$都严格满足。对无穷多项的和，还要能逐项求导。

求导让第$n$项多出一个因子，最多正比于$n^2$。所以$\sum n^2|c_n|$收敛时，可以[逐项求导](lesson:math.analysis.uniform-limit-theorems#thm-derivative-interchange)，$\Psi$也严格满足。那条定理也只写一个变量，用的时候固定另一个。

$\varphi$在阱里有尖角时，$|c_n|$大约只按$\frac1{n^2}$变小，这个条件就不满足。没有尖角也不保证，$\varphi$正比于$x(a-x)$就是一例。编号是奇数的$|c_n|$正比于$\frac1{n^3}$，乘上$n^2$再相加，仍旧发散。毛病出在墙上：那里$\varphi''$不是 0，奇延拓以后，$\varphi''$在墙上就有跳跃。

$\sum n^2|c_n|$不收敛时，都照物理的办法，把$\Psi$当作$\Psi_N$的极限来用。严格的说法要泛函分析（functional analysis），这里不讲。

### 能量的平均，和动能最低的形状

有限多项时，${\expval H=\sum|c_n|^2E_n}$。项数无穷时，$E_n$随$n^2$变大，这个和收不收敛，要另外查。

::anchor{id="thm-well-energy"}
定理：设$\varphi$满足按:term[定态]{id="physics.quantum-mechanics.stationary-state"}展开的那条定理的条件，$c_n$是它的:term[展开系数]{id="physics.quantum-mechanics.expansion-coefficient"}。那么$\sum|c_n|^2E_n$收敛，能量的:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）是${\expval H=\frac{\hbar^2}{2m}\int_0^a|\varphi'|^2\,\dd x=\sum_{n=1}^\infty|c_n|^2E_n}$。它不小于$E_1$，只有$\varphi$是$\psi_1$乘一个常数相位时才等于$E_1$。

:::proof
**证明**：阱里${V=0}$，能量全是动能。$\varphi$可以有尖角，动能照[有尖角时的规定](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)算，这就是第一个等号。

再看第二个。仍写${\varphi=u+iw}$。把$u'$偶延拓（even extension），它的傅里叶级数只有余弦项。分部积分（integration by parts），两端${u=0}$，中间各段的端点项因为$u$连续而抵消：

$$
\frac2a\int_0^au'\cos\frac{n\pi x}a\,\dd x=\frac{n\pi}a\cdot\frac2a\int_0^au\sin\frac{n\pi x}a\,\dd x=\frac{n\pi}a\,b_n .
$$

常数项正比于${u(a)-u(0)}$，是 0。$u'$可能有跳跃，不过帕塞瓦尔等式对可积的函数都成立，所以

$$
\frac2a\int_0^a(u')^2\,\dd x=\sum_{n=1}^\infty\frac{n^2\pi^2}{a^2}\,b_n^2 .
$$

$w$也一样。两式相加，乘上$\frac a2\cdot\frac{\hbar^2}{2m}$，右边正好是$\sum|c_n|^2E_n$。

最后，由${\sum|c_n|^2=1}$，

$$
\expval H-E_1=\sum_{n=1}^\infty|c_n|^2(E_n-E_1)\ge0 .
$$

要等于 0，${n\ge2}$的$c_n$就得全是 0，只剩下$\psi_1$。
:::

读法：两端为 0、连续、分段光滑的一切形状里，:term[基态]{id="physics.quantum-mechanics.ground-state"}的动能最低。别的形状里总掺着更高的定态，掺进一点，平均就高一点。

[期望值与动量算符](lesson:physics.quantum-mechanics.momentum-operator)例 2 估计核子的动能，用的是三角形，得到$\frac{6\hbar^2}{ma^2}$。现在知道最低能到多少：${E_1=\frac{\pi^2\hbar^2}{2ma^2}}$，是三角形的${\frac{\pi^2}{12}\approx0.82}$倍。随手取一个形状，估得已经不差。

以后的时刻，各项只乘上模是 1 的因子，$|c_n|^2$不变，这个和也不变。那时的$\Psi$不一定还分段光滑，$\expval H$就规定为这个和。所以它不随时间变，和有限多项时一样。

边界情况：$\varphi$有跳跃，或者在墙上不是 0 时，不能这样算。例如$\varphi$在阱里是常数。这时编号是奇数的$|c_n|^2$正比于$\frac1{n^2}$，再乘上$E_n$，各项一样大，加起来是无穷大。这样的形状只能当近似用，拿它算不出能量。

## 几何图像

![左右两栏，各是一个两壁竖直的深阱，阱底标 0 和 a。能量零点在阱底，四条虚线的高度是 E₁、4E₁、9E₁、16E₁，越往上隔得越开。左栏在每条虚线上画出波函数：n = 1 是一个拱，n = 2 先上后下，n = 3 有三个半波，n = 4 有四个半波，两端都落在虚线上。右栏在每条虚线上画出概率密度：n = 1 有一个峰，n = 2 有两个，n = 3 有三个，n = 4 有四个，各峰一样高，峰与峰之间降到 0](four-states.svg)

这是能量最低的四个:term[定态]{id="physics.quantum-mechanics.stationary-state"}。虚线的高度就是能量，按比例画。曲线以各自的虚线为 0，竖直方向的大小只表示$\psi$和$|\psi|^2$，不是能量。

:::anim{component="function-plot"}
range: { x: [0, 2], y: [-0.2, 2.4] }
functions:
  - expr: "(sqrt(0.5)*sin(pi*x)*cos(2*pi*s) + sum(k, 1, 20, 4*sqrt(2)/pi*(-1)^(k+1)/(4-(2*k-1)^2)*sin((2*k-1)*pi*x/2)*cos(pi*(2*k-1)^2*s/2)))^2 + (sqrt(0.5)*sin(pi*x)*sin(2*pi*s) + sum(k, 1, 20, 4*sqrt(2)/pi*(-1)^(k+1)/(4-(2*k-1)^2)*sin((2*k-1)*pi*x/2)*sin(pi*(2*k-1)^2*s/2)))^2"
    label: |
      $|\Psi|^2$
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.01
    default: 0
    label: |
      时间$t$（以$\frac h{E_1}$为单位）
:::

粒子原来处在宽$a$的阱的:term[基态]{id="physics.quantum-mechanics.ground-state"}，${t=0}$时右边的墙突然挪到$2a$。这是例 2 的情形，$E_1$是原来的基态能量。

横轴是位置（图上写作 x），以$a$为单位。纵轴（图上写作 y）是$|\Psi|^2$，以$\frac1a$为单位。算的时候只取了展开式的前二十来个不为 0 的项。

把时间往右拖。原来挤在左半边的一团涌向右边，碰到墙弹回来，和自己干涉，起伏得很乱。拖到 1，却又理出头绪：左右各有一团，形状和开始时一样，高度是一半。为什么会这样，见第 6 题。

## 例题

### 例 1　丁二烯吸收什么光

丁二烯$\mathrm{C_4H_6}$的碳链上，三段键依次是双键、单键、双键。双键长$0.135\,\mathrm{nm}$，单键照通常的长度取$0.154\,\mathrm{nm}$。电子还能跑到两端碳原子的外侧，再各加一个碳原子的半径$0.077\,\mathrm{nm}$。这样把链当作宽${a=0.578\,\mathrm{nm}}$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}。

链上有 4 个这样的电子，每个:term[能级]{id="physics.quantum-mechanics.energy-level"}至多放两个。这是:term[泡利不相容原理]{id="physics.quantum-mechanics.pauli-exclusion-principle"}（Pauli exclusion principle），见[全同粒子](lesson:physics.quantum-mechanics.identical-particles)，这里当已知。分子处在能量最低的状态时，它能吸收的光，最长的波长是多少？

**为什么想到这么做**：波长最长，就是:term[光子]{id="physics.quantum-mechanics.photon"}（photon）的能量最小。先把电子从低到高填好，再看把一个电子送到空的能级上，最少要多少能量。

**推导**：4 个电子填满${n=1}$和${n=2}$。最省的一步是从${n=2}$到${n=3}$：

$$
E_3-E_2=(9-4)E_1=\frac{5h^2}{8m_{\mathrm e}a^2}\approx5.63\,\mathrm{eV} .
$$

由:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}（frequency condition），${\frac{hc}\lambda=E_3-E_2}$，所以

$$
\lambda=\frac{8m_{\mathrm e}ca^2}{5h}\approx2.20\times10^{-7}\,\mathrm m=220\,\mathrm{nm} .
$$

这是紫外线，眼睛看不见，所以丁二烯没有颜色。实测约$217\,\mathrm{nm}$。

对得这么准，有运气的成分。电子之间的排斥根本没有算，链两头各加多少，也是估的。$a$要是长一成，$\lambda$就长两成。模型真正说清楚的是方向：链越长，能级越密，吸收的光波长越长。

链长了，电子也多，要填到更高、隔得更开的级上。单看这一条，波长反而变短。可是每多一个双键，填满的级多一个，链也长一节，两者按同样的倍数变大。要跳的两级的间隔，大约正比于前者，又反比于后者的平方，所以链长的影响更大。

胡萝卜的颜色就这样来。$\beta$-胡萝卜素的链上有 22 个这样的电子，链是丁二烯的五倍多长。它吸收的光移出了紫外区，到了可见光里，在$450\,\mathrm{nm}$上下，是蓝光。白光里少了蓝，剩下的看上去就是橙色。

不过$450\,\mathrm{nm}$这个数，照搬上面的算法得不到。模型漏了什么，见第 7 题。

### 例 2　光阱突然加长一倍

有的实验用很陡的光墙，把冷原子关在盒子形的光阱里。设一个铷-87 原子处在宽${a=30\,\mu\mathrm m}$的:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}的:term[基态]{id="physics.quantum-mechanics.ground-state"}，能量是$E_1$。右边的光墙突然从$a$挪到$2a$。

求这一刻的状态在新阱的头两个:term[定态]{id="physics.quantum-mechanics.stationary-state"}上的:term[展开系数]{id="physics.quantum-mechanics.expansion-coefficient"}的模平方，其余各项合起来又是多少？挪墙前后，$\expval H$变了吗？

**为什么想到这么做**：墙挪得极快，:term[波函数]{id="physics.quantum-mechanics.wave-function"}来不及变。这一刻它还是老样子，却不再是新阱的定态了。要知道以后怎样变，就按新阱的定态拆开。

多快才算突然，要和波函数自己变化的快慢比。这里${\frac h{E_1}\approx1.6\,\mathrm s}$，几毫秒里挪完，就够突然了。

**推导**：新阱宽$2a$，定态是${\phi_n=\sqrt{\frac1a}\sin\frac{n\pi x}{2a}}$，能量是${E_n'=\frac{n^2}4E_1}$。开始时的波函数，左半边是$\sqrt{\frac2a}\sin\frac{\pi x}a$，右半边是 0。它连续、分段光滑、两端为 0，可以展开。先看$\phi_2$，它在左半边正好也是$\sin\frac{\pi x}a$的倍数：

$$
c_2=\frac{\sqrt2}a\int_0^a\sin^2\frac{\pi x}a\,\dd x=\frac1{\sqrt2},\qquad |c_2|^2=\frac12 .
$$

再看$\phi_1$，用积化和差：

$$
c_1=\frac{\sqrt2}a\int_0^a\sin\frac{\pi x}a\sin\frac{\pi x}{2a}\,\dd x
=\frac{\sqrt2}a\cdot\frac{4a}{3\pi}=\frac{4\sqrt2}{3\pi},\qquad |c_1|^2=\frac{32}{9\pi^2}\approx0.360 .
$$

全部加起来是 1，所以其余各项合起来约是 0.140。

最后看能量。墙刚挪开时，$\varphi$在各处都没有变，$\int|\varphi'|^2\,\dd x$也就没有变。${x=a}$处现在是一个尖角，照上面的定理仍旧可以这样算。所以$\expval H$还是$E_1$。

占得最多的，不是新的基态，而是和原来的形状在左半边一模一样的$\phi_2$。墙一下子就抽走了，原子来不及推它，也就没有给出能量。此后原子在新阱里来回涌，$\expval H$一直是$E_1$，不会自己落到新的基态去。

这是一维的模型，墙当成无限高，也没有算原子之间的作用。

## 常见误区

- 「${n=2}$的状态，正中间找不到粒子，粒子就没法从左半边到右半边去。」这是把粒子想成沿轨道跑的小球。:term[定态]{id="physics.quantum-mechanics.stationary-state"}的概率密度不随时间变，里面没有「先在左边、后到右边」这回事。要看到它移动，得有几个定态的:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition），例如$\psi_1$加$\psi_2$，这时正中间的概率密度不是 0。
- 「定态的能量只能取$E_n$，所以$\expval H$总等于某一个$E_n$。」$\expval H$是平均值。把能量最低的两个定态各取一半叠加，它就在这两个:term[能级]{id="physics.quantum-mechanics.energy-level"}的正中间，哪一个也不是。
