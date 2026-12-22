---
id: physics.quantum-mechanics.uncertainty-wave-packets
title: |
  波包与不确定关系
goal: |
  会用波包说明位置和动量不能同时确定，并用不确定关系做数量级估计。
prerequisites: [physics.quantum-mechanics.momentum-operator, physics.oscillations-waves.group-velocity, math.probability.normal-distribution]
minutes: 75
summary: |
  同一个状态里，位置和动量的标准差满足$\sigma_x\sigma_p\ge\frac\hbar2$，只有高斯波包取等号。
status: reviewed
---

## 这一节要回答的问题

质子吸引电子，离得越近，势能越低。电子为什么不干脆落到质子上，让能量低到底？

[玻尔模型](lesson:physics.quantum-mechanics.bohr-model#def-quantization-condition)靠规定轨道，算出氢原子的半径约是$0.05\,\mathrm{nm}$。可是:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）里没有轨道。氢原子究竟为什么是这么大？

## 讲解

### 用平面波拼出一团

氢原子里的电子，多半在离质子$0.1\,\mathrm{nm}$以内。:term[德布罗意关系]{id="physics.quantum-mechanics.de-broglie-relations"}（de Broglie relations）说的平面波（plane wave）$e^{ikx}$正好相反。它的动量是确定的$\hbar k$，它的模却处处一样大，铺满整条直线。

把许多列波数（wave number）不同的平面波:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来，就能拼出只占一小段的波。它们在这一段里步调一致，到了远处互相抵消。每一列要用多少，由[傅里叶变换](lesson:math.pde.fourier-transform#def-fourier-transform)（Fourier transform）给出。

::anchor{id="def-wavenumber-components"}
设:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的:term[波函数]{id="physics.quantum-mechanics.wave-function"}$\psi(x)$绝对可积（absolutely integrable）。记${\tilde\psi(k)=\frac1{\sqrt{2\pi}}\int\psi(x)e^{-ikx}\,\dd x}$，它说的是$\psi$里波数为$k$的成分有多强、相位是多少。$\psi$是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved）波函数时，处处有${\psi(x)=\frac1{\sqrt{2\pi}}\int\tilde\psi(k)e^{ikx}\,\dd k}$。

读法：后一个式子把$\psi$写成许多平面波之和，$\tilde\psi(k)$管每一列的强弱和相位。不写上下限的积分，都是从$-\infty$到$+\infty$。

和数学那边的换算：那里的$\hat\psi$前面没有系数，逆变换前面有$\frac1{2\pi}$，所以${\tilde\psi=\frac{\hat\psi}{\sqrt{2\pi}}}$。那里的$\xi$就是这里的$k$，指数的符号也一样。把系数匀到两边，是为了让$|\tilde\psi|^2$的总积分也是 1，下面就证。

为什么够好的$\psi$能拼回来：它连续、分段光滑，在远处不超过$\frac C{x^2}$，所以绝对可积。[反演公式](lesson:math.pde.fourier-inversion#thm-inversion)（Fourier inversion formula）的条件都满足。对$k$的积分照那里的办法理解：先在$[-R,R]$上积，再让$R$趋于无穷。

边界情况：$\psi$有跳跃时，拼回来的在跳跃处是左右极限的平均。单独一列$e^{ikx}$不绝对可积，没有这样的$\tilde\psi$。

::anchor{id="def-wave-packet"}
只在有限的一段里明显不为零的波函数，叫作:term[波包]{id="physics.quantum-mechanics.wave-packet"}（wave packet）。它由许多波数不同的平面波叠加成。

为什么要它：平面波不能归一化，真实的粒子总在某个范围里。要让粒子有一个大致的位置，就得用上许多波数。

边界情况：这里不要求波包里面有快速的振荡。一个取实数值的钟形$\psi$，波数集中在 0 附近，也是波包。[振动与波](lesson:physics.oscillations-waves.group-velocity#def-wave-packet)里波包的定义更严，还要求波数散开的范围远小于中心的波数。「明显」也没有定出界线，它只用来描述，下面的定理都不靠它。

波数散开得不多时，波包整体前进的速度是[群速度](lesson:physics.oscillations-waves.group-velocity#def-group-velocity)（group velocity）$\dv\omega k$。由德布罗意关系，它也就是$\dv Ep$。:term[自由粒子]{id="physics.quantum-mechanics.free-particle"}（free particle）的波包走多快、怎样变宽，见[自由粒子](lesson:physics.quantum-mechanics.free-particle)。

### $|\tilde\psi|^2$像什么

::anchor{id="thm-wavenumber-distribution"}
定理：设$\psi$是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}:term[波函数]{id="physics.quantum-mechanics.wave-function"}。那么（1）${\int|\tilde\psi|^2\,\dd k=1}$；（2）${\expval{p^2}=\hbar^2\int k^2|\tilde\psi|^2\,\dd k}$；（3）${\expval p=\hbar\int k|\tilde\psi|^2\,\dd k}$。右边的积分都收敛。

:::proof
**证明思路**：够好的$\psi$和它的$\psi'$在有限的一段上都有界，在远处都不超过$\frac C{x^2}$。所以两者都绝对可积，也都:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}（square-integrable）。[普朗歇尔定理](lesson:math.pde.fourier-inversion#thm-plancherel)（Plancherel theorem）对两者都能用。

（1）普朗歇尔定理说${\int|\psi|^2\,\dd x=\frac1{2\pi}\int|\hat\psi|^2\,\dd k}$，右边正是$\int|\tilde\psi|^2\,\dd k$。

（2）$\psi$连续，和$\psi'$都绝对可积，所以[求导就是乘上$ik$](lesson:math.pde.fourier-transform#thm-fourier-derivative)。$\psi'$的成分就是$ik\tilde\psi$。对它用普朗歇尔定理，得

$$
\int|\psi'|^2\,\dd x=\int k^2|\tilde\psi|^2\,\dd k .
$$

左边乘$\hbar^2$就是$\expval{p^2}$。没有尖角时，这是[动能的公式](lesson:physics.quantum-mechanics.momentum-operator#thm-real-wave-momentum)。有尖角时，它是[规定](lesson:physics.quantum-mechanics.momentum-operator#def-kinetic-with-corners)。

（3）设$t$是实数，对${\psi+it\psi'}$用普朗歇尔定理。它的成分是${(1+it\cdot ik)\tilde\psi=(1-tk)\tilde\psi}$，所以

$$
\int|\psi+it\psi'|^2\,\dd x=\int(1-tk)^2|\tilde\psi|^2\,\dd k .
$$

${|k|\le\frac{1+k^2}2}$，由（1）（2），$\int k|\tilde\psi|^2\,\dd k$收敛，右边可以逐项积分。两边都是$t$的二次多项式，对一切$t$相等，一次项的系数就相等。

左边的是${-2\int\Im(\psi^*\psi')\,\dd x}$，右边的是${-2\int k|\tilde\psi|^2\,\dd k}$。$\expval p$是实数，所以${\expval p=\hbar\int\Im(\psi^*\psi')\,\dd x}$，正好得到（3）。
:::

（3）里的$i$不能省。换成${\psi+t\psi'}$，两边的一次项都是 0，什么也得不到。

读法：$|\tilde\psi|^2$不是负数，总积分是 1。把它当成波数的概率密度（probability density），算$\hbar k$的平均和平方的平均，得到的正是$\expval p$和$\expval{p^2}$。所以说，它像波数的概率密度。

它确实是，这要到[动量表象](lesson:physics.quantum-mechanics.momentum-space)才说得清。这一节的定理都不靠这句话，证明里用的是上面三条。

边界情况：$\psi$有跳跃时，不能再用${\hbar^2\int|\psi'|^2\,\dd x}$算$\expval{p^2}$。逐段求导看不见跳跃，$\tilde\psi$却看得见（第 6 题）。

### 高斯波包

::anchor{id="def-gaussian-packet"}
设${\sigma>0}$，$x_0$、$k_0$是实数。${\psi(x)=\frac1{(2\pi\sigma^2)^{1/4}}\,e^{-(x-x_0)^2/(4\sigma^2)}\,e^{ik_0x}}$叫作:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}（Gaussian wave packet）。

读法：一口钟，中心在$x_0$，里面的波以$k_0$为波数。

为什么指数里写$4\sigma^2$：取模的平方，得${|\psi|^2=\frac1{\sqrt{2\pi}\,\sigma}e^{-(x-x_0)^2/(2\sigma^2)}}$。它正是[正态分布](lesson:math.probability.normal-distribution#def-normal-distribution)（normal distribution）$N(x_0,\sigma^2)$的密度。所以$\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，位置的平均是$x_0$，标准差（standard deviation）[正好是$\sigma$](lesson:math.probability.normal-distribution#thm-normal-moments)。

边界情况：${k_0=0}$时，$\psi$取实数值，平均动量是 0。

::anchor{id="thm-gaussian-packet"}
定理：高斯波包的$|\tilde\psi|^2$是$N\bigl(k_0,\frac1{4\sigma^2}\bigr)$的密度。所以${\expval p=\hbar k_0}$，$|\tilde\psi|^2$的标准差是$\frac1{2\sigma}$。它和$|\psi|^2$的标准差$\sigma$相乘，总是$\frac12$。

:::proof
**证明思路**：先看$x_0$、$k_0$都是 0 的。由[高斯函数的变换](lesson:math.pde.fourier-inversion#thm-gaussian-transform)，取${a=\frac1{4\sigma^2}}$，$\tilde\psi$正比于$e^{-\sigma^2k^2}$。平方以后正比于$e^{-2\sigma^2k^2}$，这是方差为$\frac1{4\sigma^2}$的钟形。总积分又是 1，前面的系数也就对了。

再平移。由[傅里叶变换的性质](lesson:math.pde.fourier-transform#thm-fourier-properties)，$\psi$挪动$x_0$，$\tilde\psi$只乘上模为 1 的因子。再乘上$e^{ik_0x}$，$\tilde\psi$就整个挪动$k_0$。两样都不改变宽窄。
:::

读法：高斯:term[波包]{id="physics.quantum-mechanics.wave-packet"}在位置上收窄到一半，波数就散开到两倍。想得到很短的波包，就得用上很宽的一段波数。

前面几节量宽窄的办法不一样。[波包与群速度](lesson:physics.oscillations-waves.group-velocity)和[傅里叶反演公式](lesson:math.pde.fourier-inversion)量的是函数的模，降到峰高的$\frac1e$为止。[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)第 2 题的解答里也有一个，那里的$d$量的是开始时的$|\psi|^2$，也降到$\frac1e$为止。对同一个高斯波包，换算是：

| 量什么 | 位置这一边 | 波数这一边 | 乘积 |
| --- | --- | --- | --- |
| $\lvert\psi\rvert$、$\lvert\tilde\psi\rvert$降到$\frac1e$的半宽 | $2\sigma$ | $\frac1\sigma$ | $2$ |
| $\lvert\psi\rvert^2$、$\lvert\tilde\psi\rvert^2$降到$\frac1e$的半宽 | $\sqrt2\,\sigma$ | $\frac1{\sqrt2\,\sigma}$ | $1$ |
| $\lvert\psi\rvert^2$、$\lvert\tilde\psi\rvert^2$的标准差 | $\sigma$ | $\frac1{2\sigma}$ | $\frac12$ |

以后都用标准差。它不要求分布是钟形的。

### 不确定关系

::anchor{id="def-position-momentum-spread"}
设$\psi$是:term[归一化]{id="physics.quantum-mechanics.normalization"}、绝对可积的:term[波函数]{id="physics.quantum-mechanics.wave-function"}。${\sigma_x=\sqrt{\expval{x^2}-\expval x^2}}$叫作位置的标准差，${\sigma_p=\sqrt{\expval{p^2}-\expval p^2}}$叫作动量的标准差。$\expval p$、$\expval{p^2}$都用$|\tilde\psi|^2$的积分来算。$\expval{x^2}$或$\expval{p^2}$的积分发散时，把对应的标准差算作$+\infty$。

读法：准备许多个同样状态的粒子。一半各测一次位置，另一半各测一次动量。两组数各自散开多少，就是$\sigma_x$和$\sigma_p$。

为什么这样定义：它们就是概率论里的[标准差](lesson:math.probability.continuous-distributions#def-continuous-expectation)，$\sigma_p$是$|\tilde\psi|^2$的标准差乘$\hbar$。$\psi$:term[够好]{id="physics.quantum-mechanics.well-behaved-wave-function"}时，$\expval p$、$\expval{p^2}$和原来算的一样，两个标准差都有限。

$\psi$不够好时，例如有跳跃，原来的算法不一定能用。这时仍说$\sigma_p$是测出来的散开程度，就是先把$|\tilde\psi|^2$当成了波数的概率密度。理由同样留到动量表象。

边界情况：两者都不会是 0。概率密度不可能把概率全放在一个点上，$|\tilde\psi|^2$也一样。

::anchor{id="thm-uncertainty"}
定理（:term[不确定关系]{id="physics.quantum-mechanics.uncertainty-principle"}，uncertainty principle）：设$\psi$是够好的波函数。那么${\sigma_x\sigma_p\ge\frac\hbar2}$。等号成立，当且仅当$\psi$是:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}，或者它乘上一个常数相位。

:::proof
**证明思路**：先平移。令${\phi(x)=\psi(x+\expval x)\,e^{-i\expval px/\hbar}}$。位置的分布整个挪了$\expval x$，波数的分布整个挪了$\frac{\expval p}\hbar$，散开多少都不变。所以只要对$\phi$来证。

它的两个平均值都是 0，于是${\sigma_x^2=\int x^2|\phi|^2\,\dd x}$，${\sigma_p^2=\hbar^2\int|\phi'|^2\,\dd x}$。对每个实数$s$，$\int|x\phi+s\phi'|^2\,\dd x$都不是负数。展开以后，$s$的一次项是${s\int x\bigl(|\phi|^2\bigr)'\,\dd x}$。

对这一项分部积分（integration by parts），做法和[期望值与动量算符](lesson:physics.quantum-mechanics.momentum-operator)第 6 题（2）一样。端点项是$x|\phi|^2$，在远处不超过$\frac1{|x|^3}$乘一个常数，趋于 0。只留下${-s\int|\phi|^2\,\dd x=-s}$，于是

$$
\sigma_x^2-s+\frac{\sigma_p^2}{\hbar^2}\,s^2\ge0\qquad\text{对一切实数}s\text{成立}.
$$

二次式总不是负数，判别式就不大于 0，这就是要证的不等式。取等号时，有一个$s$使积分正好是 0，这个$s$是正数。那么处处有${s\phi'=-x\phi}$，解出来是一口钟。各步的细节是第 5 题。
:::

读法：同一个状态里，位置和动量的分布不能都很窄。两个宽窄的乘积有一个下限，只由$\hbar$定，和粒子的质量、受什么力都无关。

中间的$-s$是关键，没有它就得不出下限。它和${\comm{\hat x}{\hat p}=i\hbar}$同出一源：对乘积求导时，$x$这个因子也要求导。有些别的物理量，两两之间也有这样的关系，见[一般的不确定关系](lesson:physics.quantum-mechanics.generalized-uncertainty)。

边界情况有三条：

- 有一个标准差是$+\infty$时，另一个大于 0，不等式算自然成立。
- $\psi$不够好、两个标准差却都有限时，不等式也成立，这里不证。
- 日常的东西看不出它。1 克的砝码，位置散开$0.1\,\mu\mathrm m$，速度的标准差只要不小于约${5\times10^{-25}\,\mathrm{m/s}}$就行。

### 它说的是什么

:term[不确定关系]{id="physics.quantum-mechanics.uncertainty-principle"}说的是一个状态，和这个状态里的两个分布。每个粒子只测一次，有的测位置，有的测动量。没有哪个粒子既测位置又测动量。

它和仪器粗不粗无关。定理的条件和证明里都没有仪器。换上再好的仪器，两组数散开的程度也还是$\sigma_x$、$\sigma_p$。

它也没有说，先测一个粒子的位置，再测它的动量，会怎么样。1927 年海森伯（Werner Heisenberg）讲它时，用的却是另一幅图像：用光去看电子，光就把电子碰歪。两种说法是什么关系，留给第 7 题。

### 用来估算

::anchor{id="thm-confinement-energy"}
推论：设粒子的质量是$m$，$\psi$是:term[够好的]{id="physics.quantum-mechanics.well-behaved-wave-function"}:term[波函数]{id="physics.quantum-mechanics.wave-function"}。那么平均动能${\expval K\ge\frac{\hbar^2}{8m\sigma_x^2}}$。

:::proof
**证明**：由:term[不确定关系]{id="physics.quantum-mechanics.uncertainty-principle"}，${\expval{p^2}=\sigma_p^2+\expval p^2\ge\sigma_p^2\ge\frac{\hbar^2}{4\sigma_x^2}}$。各项除以$2m$就行。
:::

读法：关得越紧，动能的下限越高。$\sigma_x$减半，下限变成 4 倍。质量越小，下限也越高。

边界情况：动能写成$\frac{p^2}{2m}$，要求粒子的速率远小于光速。不确定关系本身没有用到动能，不受这个限制。

三维里，$x$、$y$、$z$三个方向各有一个这样的不等式。证明照搬，积分换成对三个坐标积。三个方向的标准差都是$\sigma$时，平均动能至少是$\frac{3\hbar^2}{8m\sigma^2}$。

只求数量级时，常常更粗一些，取${p\sim\frac\hbar r}$。$r$是粒子活动的范围有多大，$p$是动量的大小一般有多大。$\sim$表示数量级相同，前面的系数不管。这是估计，不是定理，算出的数也只能信到数量级。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-9, 9], y: [-1.2, 1.7] }
functions:
  - expr: "(2*pi*w^2)^(-0.25)*exp(-x^2/(4*w^2))*cos(q*x)"
    label: |
      $\Re\psi$
  - expr: "sqrt(2/pi)*w*exp(-2*w^2*(x-q)^2)"
    label: |
      $|\tilde\psi|^2$
sliders:
  - name: w
    min: 0.3
    max: 2
    step: 0.1
    default: 1
    label: |
      位置的标准差$\sigma$
  - name: q
    min: -4
    max: 4
    step: 0.5
    default: 3
    label: |
      中心的波数$k_0$
:::

这是${x_0=0}$的:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}。两条线共用一条横轴（图上写作 x），对$\Re\psi$是位置，对$|\tilde\psi|^2$是波数。位置用任意取定的一个长度作单位，波数用它的倒数作单位。纵轴（图上写作 y）是两个函数各自的值。

拖动$\sigma$，一条变窄，另一条就变宽。拖动$k_0$，$|\tilde\psi|^2$整个左右挪动，宽窄不变。这时$\psi$里的波变密或变疏，外面那口钟不变。

${k_0=0}$时，$\psi$就是一口钟，里面没有波。$k_0$变号，$\Re\psi$一点不变，$|\tilde\psi|^2$却挪到了另一边。所以单看实部，看不出平均动量朝哪边。

## 例题

### 例 1　氢原子为什么有这么大

电子受质子吸引，势能是$-\frac{e^2}{4\pi\varepsilon_0r}$。估计电子能量最低时离质子多远，能量是多少。取${\frac{\hbar^2}{2m_{\mathrm e}}\approx0.0381\,\mathrm{eV\cdot nm^2}}$，${\frac{e^2}{4\pi\varepsilon_0}\approx1.44\,\mathrm{eV\cdot nm}}$。

**为什么想到这么做**：离质子越近，势能越低。可是电子挤在大小为$r$的范围里，动量就要散开，动能升高。一个降，一个升，总能量会在某个$r$处最低。这里只求数量级，用${p\sim\frac\hbar r}$。

**推导**：质子重得多，当作不动。总能量约是

$$
E(r)=\frac{\hbar^2}{2m_{\mathrm e}r^2}-\frac{e^2}{4\pi\varepsilon_0r} .
$$

求导，令它等于 0，得到

$$
r=\frac{4\pi\varepsilon_0\hbar^2}{m_{\mathrm e}e^2}\approx0.053\,\mathrm{nm},\qquad
E=-\frac{e^2}{8\pi\varepsilon_0r}\approx-13.6\,\mathrm{eV} .
$$

这时动能约$13.6\,\mathrm{eV}$，势能约$-27.2\,\mathrm{eV}$。让$r$再减半，势能降到$-54.4\,\mathrm{eV}$，动能却升到$54.4\,\mathrm{eV}$，总能量反而升到 0。再往里缩，动能涨得比势能降得快。电子落不到质子上，原因就在这里。

算出的$r$正好是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius），能量也正好对，是因为${p\sim\frac\hbar r}$的系数取得巧。改取${p\sim\frac{2\hbar}r}$，$r$就是 4 倍，能量是$-3.4\,\mathrm{eV}$。能信的是：原子的大小在$0.1\,\mathrm{nm}$的量级，能量在十电子伏的量级。

这也不是证明。${\sigma_x\sigma_p\ge\frac\hbar2}$只管整个分布的宽窄。单靠它，排除不了有一小份概率离质子极近，把平均势能压得很低。

要证明能量有下限，得用更强的不等式，证明见[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels#thm-hydrogen-lower-bound)。准确的能量也在那一节。

### 例 2　液氦为什么不结冰

1908 年，昂内斯（Heike Kamerlingh Onnes）第一次把氦变成液体。他接着冷到约$1\,\mathrm K$，氦还是液体。在常压下，冷到离:term[绝对零度]{id="physics.thermal-physics.absolute-zero"}（absolute zero）再近，它也不结冰。

氦原子之间的吸引很弱。把能量除以:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant），就能用$\mathrm K$作单位。接近绝对零度时，液体里平均每个原子的动能约$14\,\mathrm K$，分到的势能约$-21\,\mathrm K$。这个势能主要来自吸引，近处的排斥也算在里面，下面就叫它吸引势能。

相邻原子平均相距约$0.36\,\mathrm{nm}$，近到约$0.26\,\mathrm{nm}$就强烈地排斥。氦的${\frac{\hbar^2}m\approx0.121\,\mathrm{K\cdot nm^2}}$。

设想密度不变，让每个原子守住自己的一格，排成固体。估计动能至少要多大，和吸引势能比一比，说明氦为什么难结冰。

**为什么想到这么做**：接近绝对零度时，能量低的那一种状态才稳定。密度不变，先当作吸引势能也不变，要比的就是动能。守住一格就是位置散开得小，动能有下限。

**推导**：先看一格有多大。左右两个邻居各在$0.36\,\mathrm{nm}$外，靠近到$0.26\,\mathrm{nm}$就挨上了。把邻居当作不动，原子左右各能挪约$0.10\,\mathrm{nm}$。

就算它在这$0.20\,\mathrm{nm}$里处处机会一样，[标准差](lesson:math.probability.continuous-distributions#thm-uniform-moments)也只有${\frac{0.20}{\sqrt{12}}\approx0.058\,\mathrm{nm}}$。挨近邻居的机会其实更小，先取${\sigma=0.05\,\mathrm{nm}}$。三个方向合起来，

$$
\expval K\ge\frac{3\hbar^2}{8m\sigma^2}\approx\frac{3\times0.121}{8\times0.05^2}\,\mathrm K\approx18\,\mathrm K .
$$

再比总能量。液体里是${-21+14=-7\,\mathrm K}$，从液体里拉出一个原子，就要付出这$7\,\mathrm K$。照上面的数，固体里至少是${-21+18=-3\,\mathrm K}$，比液体高，氦就该留在液体里。

不能拿$18\,\mathrm K$直接去和$7\,\mathrm K$比，因为$7\,\mathrm K$是已经扣掉动能以后的数。

这个估计有多牢？$-7\,\mathrm K$可以由蒸发时吸的热量得很准，$-21$和$14$是数值计算给的约数。最不牢的是$\sigma$。邻居其实会让开，$\sigma$可以比$0.05\,\mathrm{nm}$大。

另一头，$18\,\mathrm K$只是下限，要正好取到它，$\psi$得是:term[高斯波包]{id="physics.quantum-mechanics.gaussian-wave-packet"}。实际的$\psi$一碰到邻居，就要降到几乎是 0，动能比下限高，高多少由形状定。试两种简单的形状：把原子关在壁不动的球里、方盒里，取动能最低的状态。$\sigma$相同时，动能分别是下限的 1.24 倍、1.29 倍，这里不算。

| $\sigma$ | 下限 | 关在球里 | 关在方盒里 |
| --- | --- | --- | --- |
| $0.050\,\mathrm{nm}$ | $18\,\mathrm K$ | $23\,\mathrm K$ | $23\,\mathrm K$ |
| $0.055\,\mathrm{nm}$ | $15\,\mathrm K$ | $19\,\mathrm K$ | $19\,\mathrm K$ |
| $0.060\,\mathrm{nm}$ | $13\,\mathrm K$ | $16\,\mathrm K$ | $16\,\mathrm K$ |
| $0.065\,\mathrm{nm}$ | $11\,\mathrm K$ | $13\,\mathrm K$ | $14\,\mathrm K$ |

表里的数都是算完才取整的。不管取哪个数，守住一格的动能都和吸引的$21\,\mathrm K$同一个量级，这一点能信。它是不是高过液体里的$14\,\mathrm K$，却要看$\sigma$。$\sigma$到了$0.065\,\mathrm{nm}$，三个数就都不比$14\,\mathrm K$高。

氖就不同。氖原子的质量约是氦的 5 倍，同样散开$0.05\,\mathrm{nm}$，下限只有约$3.6\,\mathrm K$。它的吸引势能的大小，却是氦的十倍以上。

真实的氖原子守得更紧，动能约有$40\,\mathrm K$，也还不到吸引的两成。上面那些出入，改不了氖的结论。常压下，氖冷到约$25\,\mathrm K$就结冰了。

氦原子轻，吸引又弱，没有这样的富余。1926 年，凯索姆（Willem Keesom）把液氦加压到二十几个大气压以上，才得到固体的氦。压强大时，占地方小的一方有利。固体排得比液体密，这笔账就反过来了。

由这个压强可以反推，固体的能量只比液体高约$1\,\mathrm K$，不是上面的$4\,\mathrm K$。除了$\sigma$，密度不变这个假定也靠不住。照上面的办法，密度只变一成，原子两边的空当就变一成多，下限跟着变四五$\mathrm K$。真实的固体排得更密，吸引更强，动能也更高，这里都没有算。

所以固体比液体高，这个方向和实验相符，却不是单靠这个估计定得下来的。到底高几$\mathrm K$，它更说不准。

## 常见误区

- 「$\sigma_p$大，说明动量每次都测不准。」单独测一次动量，原则上要多准有多准。$\sigma_p$大，说的是许多个同样准备的粒子，各测一次，结果彼此差得多。
- 「知道$\sigma_x$，用${\sigma_p=\frac\hbar{2\sigma_x}}$就能算出$\sigma_p$。」这样算出的只是下限。把一个:term[波包]{id="physics.quantum-mechanics.wave-packet"}分成同样宽的两团，离得很远，$\sigma_x$变得很大，$\sigma_p$却几乎不变。
