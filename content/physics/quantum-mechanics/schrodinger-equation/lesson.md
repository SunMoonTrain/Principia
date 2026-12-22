---
id: physics.quantum-mechanics.schrodinger-equation
title: |
  薛定谔方程
goal: |
  会写出一维的含时薛定谔方程，并说明它为什么保持总概率不变。
prerequisites: [physics.quantum-mechanics.wavefunction]
minutes: 77
summary: |
  $V$取实数值、远处没有流出时，薛定谔方程$i\hbar\pdv\psi t=-\frac{\hbar^2}{2m}\pdv{^2\psi}{x^2}+V\psi$保持总概率不变。
status: reviewed
---

## 这一节要回答的问题

1925 年底，薛定谔（Erwin Schrödinger）在苏黎世的一次讨论会上介绍了德布罗意的波。据布洛赫（Felix Bloch）多年后回忆，德拜（Peter Debye）听完说，要谈波，就该有一个波动方程（wave equation）。几个星期以后，薛定谔说他找到了。

弦的波动方程里全是实数，他的方程里却有一个$i$。为什么非有它不可？:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）一直在变，在各处找到粒子的总概率却必须一直是 1，又是什么在保证？

## 讲解

### 给电子的波找一个方程

取一束动能确定的电子，沿$x$轴向右飞，不受力。由:term[德布罗意关系]{id="physics.quantum-mechanics.de-broglie-relations"}（de Broglie relations），${E=h\nu}$，${p=\frac h\lambda}$。换成角频率（angular frequency）${\omega=2\pi\nu}$和波数（wave number）${k=\frac{2\pi}\lambda}$，就是

$$
E=\hbar\omega,\qquad p=\hbar k .
$$

电子的速率远小于光速时，${E=\frac{p^2}{2m}}$。所以这列波的$\omega$和$k$要满足

$$
\hbar\omega=\frac{\hbar^2k^2}{2m} .
$$

弦上的简谐波（harmonic wave）满足的是[${\omega=vk}$](lesson:physics.oscillations-waves.harmonic-waves#thm-harmonic-wave)，两边都是一次。所以波动方程对时间、对位置求同样多次导数。

这里$\omega$是一次，$k$是二次。对$t$求一次导数，带出一个$\omega$。对$x$求两次导数，带出$k^2$，要找的方程就该这样求导。

先拿实数的波$\cos(kx-\omega t)$试。对$t$求一次导数，得到$\omega\sin(kx-\omega t)$。对$x$求两次导数，得到$-k^2\cos(kx-\omega t)$。一个是正弦，一个是余弦，各乘什么不为零的常数，也不会处处相等。

再拿复数的波${\psi=e^{i(kx-\omega t)}}$试。复指数求导，[只是乘上一个常数](lesson:math.complex-analysis.complex-exponential#thm-exp-derivative)。偏导数（partial derivative）也这样算，把另一个变量当常数就行：

$$
i\hbar\pdv\psi t=\hbar\omega\,\psi,\qquad
-\frac{\hbar^2}{2m}\pdv{^2\psi}{x^2}=\frac{\hbar^2k^2}{2m}\,\psi .
$$

右边的两个系数正好相等，所以左边的两个式子也相等。这就是不受力的粒子的方程。左边是能量乘$\psi$，右边是动能乘$\psi$。

粒子有势能$V$时，${E=\frac{p^2}{2m}+V}$。$V$是常数时照样试一遍，方程右边要多一项$V\psi$。$V$随位置变时，波不再是这样一列整齐的波，上面的算法用不上了。量子力学假设，这时右边也照样加上$V(x,t)\psi$。

### 薛定谔方程

::anchor{id="def-schrodinger-equation"}
假设：一维里有一个质量为$m$的粒子，速率远小于光速，势能$V(x,t)$取实数值。它的:term[波函数]{id="physics.quantum-mechanics.wave-function"}满足${i\hbar\pdv{\psi}{t}=-\frac{\hbar^2}{2m}\pdv{^2\psi}{x^2}+V(x,t)\,\psi}$。这个方程叫作（一维、含时的）:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（time-dependent Schrödinger equation）。

读法：右边第一项对应动能，来自$\psi$沿$x$弯曲的程度。第二项对应势能。两项加起来，定下每一处的$\psi$此刻变得多快、往哪个方向变。

为什么这样规定：:term[德布罗意关系]{id="physics.quantum-mechanics.de-broglie-relations"}和${E=\frac{p^2}{2m}+V}$是借来的。方程是照着它们凑出来的，不是推导出来的。

它对不对，要由实验检验。1926 年，薛定谔用它三维的、不含时间的形式，算出了氢原子的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）。结果和[玻尔模型](lesson:physics.quantum-mechanics.bohr-model#thm-bohr-levels)的一样（见[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)），后来的大量实验也和它相符。所以它和:term[玻恩规则]{id="physics.quantum-mechanics.born-rule"}（Born rule）一样，是量子力学的一条基本假设。

边界情况有三条：

- 速率接近光速时，${E=\frac{p^2}{2m}+V}$不对，这个方程也不能用（第 7 题）。
- $V$取实数值这个条件不能丢（第 5 题）。
- $V$在某一点有有限的跳跃时，$\pdv{^2\psi}{x^2}$在那里一般也有跳跃，这一点上不要求方程成立。方程里另外两项有界时，把方程跨过这点积分，可以推出$\psi$和$\pdv\psi x$在那里仍连续，见[束缚态的一般性质](lesson:physics.quantum-mechanics.bound-states)。

前面的领域把势能写作$U$，量子力学里习惯写$V$。[简谐波的复数形式](lesson:physics.oscillations-waves.harmonic-waves#thm-complex-wave)写的是$e^{i(\omega t-kx)}$，这里写$e^{i(kx-\omega t)}$，两者互为共轭（conjugate），都向右传播。

那里的位移是实数，复数只是记账，最后要取实部。这里不取实部，$\psi$本身就是复数。用哪一种写法是约定，把$i$全部换成$-i$，算出的$|\psi|^2$不变。

### 为什么非用复数不可

[波函数与概率诠释](lesson:physics.quantum-mechanics.wavefunction#def-wave-function)留下了这个问题。先看方程本身。

::anchor{id="thm-real-solution"}
定理：设$V$取实数值，$\psi$在一段时间里满足:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，又始终取实数值。那么在这段时间里，$\psi$不随时间变。

:::proof
**证明**：方程左边是$i$乘一个实数，右边是实数。两者相等，只能都是 0，所以${\pdv\psi t=0}$。
:::

读法：:term[波函数]{id="physics.quantum-mechanics.wave-function"}只要在变，就不能一直取实数值。

换一个方程，仍旧只用一个实函数，也不行，因为一个实函数装不下粒子的状态。向右飞和向左飞的两个电子，动量大小相同、方向相反，是两个不同的状态。

用实数的波来写，它们是$\cos(kx-\omega t)$和$\cos(kx+\omega t)$。${t=0}$时，两个都是$\cos kx$，一模一样。可是照[假设一](lesson:physics.quantum-mechanics.wavefunction#def-wave-function)，这一刻的$\psi$就该把状态说全。现在连电子往哪边飞都看不出来。

弦也是这样。只看此刻的形状，分不出波往哪边跑，还要知道各点的速度，所以弦的状态要两个实函数。粒子的状态也要两个，把它们记作$u$、$w$，令${\psi=u+iw}$。薛定谔方程两边的实部、虚部分开写，就是

$$
\hbar\pdv ut=-\frac{\hbar^2}{2m}\pdv{^2w}{x^2}+Vw,\qquad
\hbar\pdv wt=\frac{\hbar^2}{2m}\pdv{^2u}{x^2}-Vu .
$$

这组方程里没有$i$，算出的${|\psi|^2=u^2+w^2}$和原来一样。所以「非用复数不可」说准了是：一个实函数不够，每一处要有两个实数。一个复数正好是两个实数，把两个方程合成一个，写成复的$\psi$最省事。

回头看$e^{ikx}$和$e^{-ikx}$：同一时刻，它们已经是两个不同的函数。电子往哪边飞，就记在复数的辐角沿$x$怎样转里。

### 线性：波为什么能相加

::anchor{id="thm-schrodinger-linear"}
定理：设$\psi_1,\psi_2,\dots,\psi_n$满足同一个:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（$m$、$V$都相同），$c_1,c_2,\dots,c_n$是复常数。那么线性组合（linear combination）${c_1\psi_1+c_2\psi_2+\cdots+c_n\psi_n}$也满足这个方程。

:::proof
**证明**：求偏导数、乘$V$，都可以逐项做，常数可以提到外面。把$n$个方程各乘上对应的常数再相加，就得到要证的。
:::

读法：几列波各变各的，再加起来，和先加起来再变，结果一样。

波函数那一节的[假设二](lesson:physics.quantum-mechanics.wavefunction#def-two-paths)说，两条路都开着、又没有留下痕迹时，:term[波函数]{id="physics.quantum-mechanics.wave-function"}正比于${\psi_1+\psi_2}$。这句话要在每一刻都成立。$\psi_1$、$\psi_2$各自照方程变，它们的和也就照方程变，两条假设不打架。[一般的叠加](lesson:physics.quantum-mechanics.wavefunction#def-superposition)也一样。

要是方程里有$\psi^2$这样的项，两个解的和一般不再是解，假设二就不能每一刻都对。

边界情况：只有一项时，$c\psi$也是解。所以乘上:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）用的常数，或者乘上[常数相位](lesson:physics.quantum-mechanics.wavefunction#def-relative-phase)$e^{i\alpha}$，仍旧是解。

### 概率流

先看一束普通的粒子。每米有$n$个，都以速度$v$向右飞，每秒流过某一处的就有$nv$个。一段路里的粒子数会变，只因为一头流进来的和另一头流出去的不一样多。

一个电子的概率也这样流动吗？概率密度（probability density）是$|\psi|^2$，还缺一个量，说每秒流过某一处的概率有多少。

::anchor{id="def-probability-current"}
对:term[波函数]{id="physics.quantum-mechanics.wave-function"}$\psi(x,t)$，${j=\frac{\hbar}{2mi}\Bigl(\psi^*\pdv{\psi}{x}-\psi\pdv{\psi^*}{x}\Bigr)=\frac\hbar m\Im\Bigl(\psi^*\pdv{\psi}{x}\Bigr)}$叫作:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）。$V$取实数值、$\psi$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}时，$j(x,t)$就是时刻$t$每秒净流过$x$处的概率，向右为正。

读法：${j>0}$，概率在这一处向右流。${j<0}$，向左流。两个写法相等，因为一个复数减去它的共轭，等于$2i$乘它的虚部。$j$以$\mathrm{s^{-1}}$为单位，正是每秒多少概率。

为什么这样定义：它由$|\psi|^2$的变化率算出，见下面的证明。换一个写法，意思更清楚。在$\psi$不为零的地方，记$\theta$是它的辐角（argument），写成${\psi=|\psi|e^{i\theta}}$。代进去得

$$
j=|\psi|^2\cdot\frac\hbar m\pdv\theta x .
$$

这是密度乘速度的样子。把各处的复数画成箭头，沿$x$往右走，箭头逆时针转得越快，概率向右流得越快。

边界情况：某一刻$\psi$取实数值，那一刻的$j$处处是 0。实函数乘上一个常数相位，也是这样。

### 概率守恒

::anchor{id="thm-probability-conservation"}
定理（概率守恒，conservation of probability）：设$V$取实数值，$\psi$满足:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，$\psi$、$\pdv\psi t$、$\pdv\psi x$、$\pdv{^2\psi}{x^2}$都是$x$、$t$的连续函数。记${\rho=|\psi|^2}$，$j$是:term[概率流]{id="physics.quantum-mechanics.probability-current"}。那么处处有${\pdv\rho t+\pdv jx=0}$。对任意${a<b}$，又有${\dv{}{t}\int_a^b\rho\,\dd x=j(a,t)-j(b,t)}$。

读法：一段里的概率每秒增加多少，等于左端流进来的，减去右端流出去的。概率不会在一处凭空消失，同时在远处凭空冒出来。

:::proof
**证明**：$V$是实数。方程取共轭时，$\psi$换成$\psi^*$，$i$变号，别的不变：

$$
\pdv\psi t=\frac{i\hbar}{2m}\pdv{^2\psi}{x^2}-\frac i\hbar V\psi,\qquad
\pdv{\psi^*}t=-\frac{i\hbar}{2m}\pdv{^2\psi^*}{x^2}+\frac i\hbar V\psi^* .
$$

对${\rho=\psi^*\psi}$用乘积的求导法则，把两式代进去。两个含$V$的项大小相等、符号相反，正好抵消：

$$
\pdv\rho t=\psi^*\pdv\psi t+\psi\pdv{\psi^*}t
=\frac{i\hbar}{2m}\Bigl(\psi^*\pdv{^2\psi}{x^2}-\psi\pdv{^2\psi^*}{x^2}\Bigr).
$$

再对$j$求导。$\pdv{\psi^*}x\pdv\psi x$出现两次，一正一负，也抵消：

$$
\pdv jx=\frac\hbar{2mi}\Bigl(\psi^*\pdv{^2\psi}{x^2}-\psi\pdv{^2\psi^*}{x^2}\Bigr).
$$

因为${\frac1i=-i}$，两个结果正好差一个负号，第一个式子得证。

再看$[a,b]$上的积分。在任意一段有限的时间里，$\rho$和$\pdv\rho t$都是$(x,t)$的连续函数，所以求导可以移到积分号里面。它要的条件就是这两条，严格的证明见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)。于是

$$
\dv{}t\int_a^b\rho\,\dd x=\int_a^b\pdv\rho t\,\dd x=-\int_a^b\pdv jx\,\dd x=j(a,t)-j(b,t).
$$

最后一步是牛顿-莱布尼茨公式（Newton–Leibniz formula），$\pdv jx$连续，可以用。
:::

$V$在有限个点上有有限的跳跃时，在这些点把$[a,b]$断开，每一段上照样算。$\psi$和$\pdv\psi x$在断点连续，$j$也连续，中间各点的流一进一出抵消，结论不变。

现在让$a$、$b$走向两头。

::anchor{id="thm-total-probability"}
定理（总概率不变）：设$V$取实数值，$\psi$满足概率守恒定理的条件，某一时刻${\int_{-\infty}^{+\infty}|\psi|^2\,\dd x}$收敛。又设在所考虑的时间里，有一个不随$t$变的函数$g(x)$，使$|\psi|$和$\bigl|\pdv\psi x\bigr|$都不超过$g(x)$，并且${x\to\pm\infty}$时${g(x)\to0}$。那么这段时间里，每一时刻的${\int_{-\infty}^{+\infty}|\psi|^2\,\dd x}$都收敛，值都相同。

读法：$V$取实数值，远处又没有概率流走，总概率就不变。开头:term[归一化]{id="physics.quantum-mechanics.normalization"}一次，以后一直是归一化的。

:::proof
**证明**：设在时刻$t_0$收敛。把$[a,b]$里概率的变化率对时间积分，得

$$
\int_a^b\rho(x,t)\,\dd x-\int_a^b\rho(x,t_0)\,\dd x=\int_{t_0}^{t}\bigl(j(a,s)-j(b,s)\bigr)\,\dd s .
$$

由$j$的定义，${|j(x,s)|\le\frac\hbar mg(x)^2}$。所以右边的绝对值不超过${\frac\hbar m\bigl(g(a)^2+g(b)^2\bigr)|t-t_0|}$。让${a\to-\infty}$，${b\to+\infty}$，它趋于 0。左边第二项趋于$t_0$时刻的总概率，第一项也就趋于同一个数。
:::

$\psi$和$\pdv\psi x$趋于 0 要多快，这里没有要求，只要同一个$g$在这段时间里管得住。这是条件，不能由归一化推出来。以后几节用到的归一化:term[波函数]{id="physics.quantum-mechanics.wave-function"}，都默认满足它。

$V$像上面那样有跳跃时，这条定理照样成立，因为证明只用到$[a,b]$上的等式。一头或两头是无限高的墙（势能当成无穷大，粒子进不去）时，积分只算到墙为止。墙上要求${\psi=0}$，只要$\pdv\psi x$有界，那里的$j$就是 0。后面由它推出的唯一性也一样。

在$[a,b]$上的等式里只让${a\to-\infty}$，左端的流趋于 0。所以$j(b,t)$就是$b$左边的概率每秒减少多少，正是流过$b$的。

[波函数那一节](lesson:physics.quantum-mechanics.wavefunction#def-square-integrable)说，只要粒子不会消失，归一化了就一直是归一化的，理由就在这里。

由总概率不变还能推出，波函数的以后完全由现在定下。

::anchor{id="thm-initial-state"}
定理：设$\psi_1$、$\psi_2$满足同一个薛定谔方程，也都满足总概率不变的定理里的条件。如果${t=0}$时两者处处相等，那么以后也处处相等。

:::proof
**证明**：由线性，${\psi_1-\psi_2}$也是解，也满足同样的条件。它在${t=0}$时恒为零，总概率是 0，所以以后总概率一直是 0。$|\psi_1-\psi_2|^2$连续、不为负，积分又是 0，只能处处是 0。
:::

读法：给定此刻的$\psi(x,0)$，以后的$\psi$最多只有一个。$V$和$\psi(x,0)$都够好时，这样的解是存在的，这里不证。经典力学里要给出位置和速度两样，这里一个$\psi(x,0)$就够，因为方程对时间只求一次导数。

把$\rho$换成电荷密度，$j$换成电流密度，同样的式子说的就是电荷守恒，叫作:term[连续性方程]{id="physics.electromagnetism.continuity-equation"}（continuity equation），见[电流与欧姆定律](lesson:physics.electromagnetism.current-density#thm-continuity)。

### 平面波的概率流

$e^{i(kx-\omega t)}$就是一维的[平面波](lesson:physics.oscillations-waves.waves-in-3d#def-wavefront)（plane wave）。它不能:term[归一化]{id="physics.quantum-mechanics.normalization"}，$|\psi|^2$当不了概率密度，$j$也要另外解释。

::anchor{id="thm-two-wave-current"}
定理（两列平面波的:term[概率流]{id="physics.quantum-mechanics.probability-current"}）：设$k$是正数，$A$、$B$是复常数，${\psi=Ae^{i(kx-\omega t)}+Be^{i(-kx-\omega t)}}$。那么在每一处、每一时刻，概率流都是${j=\frac{\hbar k}m\bigl(|A|^2-|B|^2\bigr)}$。

:::proof
**证明**：时间因子$e^{-i\omega t}$的模是 1，和它的共轭相乘就消去了。所以

$$
\psi^*\pdv\psi x=ik\bigl(A^*e^{-ikx}+B^*e^{ikx}\bigr)\bigl(Ae^{ikx}-Be^{-ikx}\bigr).
$$

记${z=AB^*e^{2ikx}}$，展开得${ik\bigl(|A|^2-|B|^2+z-z^*\bigr)}$。$z-z^*$的实部是 0，乘$ik$以后是实数，对虚部没有贡献。取虚部，再乘$\frac\hbar m$，就得到要证的式子。
:::

只有一列时，${j=|A|^2\frac{\hbar k}m=|A|^2\frac pm}$，是密度乘速度。有两列时，$|\psi|^2$里有干涉项（interference term），一处大一处小。但两列的$\omega$相同，$|\psi|^2$不随时间变。流进每一段的就等于流出的，所以$j$处处一样。

没有归一化时，$j$可以这样读：

- 只看比值。向左的那一列带走的流，是向右那一列带来的$\frac{|B|^2}{|A|^2}$，和$\psi$前面乘什么常数无关。
- 按粒子数读。一束互不影响的粒子，都用这同一个$\psi$描述。选好常数，使$|A|^2$等于向右的那一列在单位长度里的粒子数。这时$j$就是每秒净向右通过的粒子数。

真实的一束粒子，波很长但有限，在它的中段，平面波是很好的近似。怎样叠出这样的波，见[自由粒子](lesson:physics.quantum-mechanics.free-particle)。

## 几何图像

![一条横轴，上面有两条同样大小的钟形曲线。实线是 t 时刻的概率密度，峰在 a 的左边不远处。虚线是过了一小会儿的概率密度，整个向右挪了一点。a、b 两处各有一条竖线，实线下面从 a 到 b 的部分涂了颜色，除了左端 a 处两条一样高，虚线在这一段里都比实线高。横轴下面有两支向右的箭头：长的一支指到 a 为止，表示流进来的 j(a)；短的一支从 b 出发，表示流出去的 j(b)，长度约是前一支的三成](interval-flow.svg)

这是一个向右飞的电子。每秒从$a$流进来的多，从$b$流出去的少，两支箭头的长短照$j$的比例画。过了一小会儿，$a$、$b$之间的概率就变大了。曲线其实还会变宽，这一小会儿里小到可以不计，图里没有画。

:::anim{component="function-plot"}
range: { x: [-1.5, 1.5], y: [-2.2, 2.2] }
functions:
  - expr: "cos(2*pi*(x - s)) + r*cos(2*pi*(x + s))"
    label: |
      $\Re\psi$
  - expr: "sin(2*pi*(x - s)) - r*sin(2*pi*(x + s))"
    label: |
      $\Im\psi$
  - expr: "sqrt(max(0, 1 + r^2 + 2*r*cos(4*pi*x)))"
    label: |
      $|\psi|$
sliders:
  - name: s
    min: 0
    max: 1
    step: 0.02
    default: 0.1
    label: |
      时间$t$（以周期为单位）
  - name: r
    min: 0
    max: 1
    step: 0.25
    default: 0
    label: |
      反射波的强弱$\frac BA$
:::

这是${\psi=Ae^{i(kx-\omega t)}+Be^{i(-kx-\omega t)}}$，取${A=1}$。横轴是位置（图上写作 x），以波长为单位，纵轴（图上写作 y）是各个量的值。

先让反射波是 0，拖动时间。实部、虚部都向右跑，$|\psi|$却一动不动，是一条水平线。

再把反射波加强，$|\psi|$有了起伏，起伏的位置仍不随时间动。两列一样强时，向左、向右的流抵消，实部和虚部只在原地涨落。

## 例题

### 例 1　两块晶体之间来回弹的中子

1990 年前后，有人把慢中子关在两块面对面的硅晶体之间。中子垂直射到晶体上，几乎全部弹回。

设每次反射，反射波的振幅是入射波的 0.995 倍，其余的中子穿过晶体或被吸收。每次反射损失多少中子？弹 100 次以后还剩多少？

**为什么想到这么做**：晶体前面既有射来的波，又有弹回的波，波数相同、方向相反。中子数的比是流的比，用两列平面波的:term[概率流]{id="physics.quantum-mechanics.probability-current"}来算。

**推导**：把一长串中子看成平面波，晶体在右边，它前面的波就是${Ae^{i(kx-\omega t)}+Be^{i(-kx-\omega t)}}$，${|B|=0.995|A|}$。净流进晶体的，占射来的

$$
\frac{|A|^2-|B|^2}{|A|^2}=1-0.995^2\approx0.0100 .
$$

每次剩下$0.995^2$，100 次以后剩${0.995^{200}\approx0.367}$。

振幅只差千分之五，中子却损失百分之一。这里的 0.995 是设的数。这样用平面波，要求中子的波比波长长得多，又没有长到前后两次反射叠在一起。

### 例 2　浮在液氦外面的电子

把一个电子放到液氦的表面外，它会浮在离液面十纳米上下的地方。取液面外为${x>0}$，它能量最低的:term[波函数]{id="physics.quantum-mechanics.wave-function"}很接近

$$
\psi(x,t)=Axe^{-x/b}e^{-iEt/\hbar}\quad(x\ge0),\qquad b=7.6\,\mathrm{nm},
$$

${x\le0}$处${\psi=0}$。设势能$V$只和$x$有关，在远处趋于 0。求液面外的$V(x)$和常数$E$。

**为什么想到这么做**：平常是知道$V$求$\psi$，这里反过来。${x>0}$处$\psi$不为零，代进:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}，就能把$V$解出来。

**推导**：先看时间，${i\hbar\pdv\psi t=E\psi}$。再看位置，对$xe^{-x/b}$求两次导数：

$$
\pdv{}x\bigl(xe^{-x/b}\bigr)=\Bigl(1-\frac xb\Bigr)e^{-x/b},\qquad
\pdv{^2}{x^2}\bigl(xe^{-x/b}\bigr)=\Bigl(\frac x{b^2}-\frac2b\Bigr)e^{-x/b} .
$$

第二个式子就是$xe^{-x/b}$乘$\frac1{b^2}-\frac2{bx}$。代进方程，约去$\psi$，得

$$
E=-\frac{\hbar^2}{2m_{\mathrm e}}\Bigl(\frac1{b^2}-\frac2{bx}\Bigr)+V(x) .
$$

在无穷远处，$V$和分母里有$x$的一项都趋于 0，就得到$E$。再把它代回去，求出势能：

$$
E=-\frac{\hbar^2}{2m_{\mathrm e}b^2},\qquad V(x)=-\frac{\hbar^2}{m_{\mathrm e}b\,x} .
$$

代入${\frac{\hbar^2}{2m_{\mathrm e}}\approx0.0381\,\mathrm{eV\cdot nm^2}}$，${E\approx-\frac{0.0381}{7.6^2}\,\mathrm{eV}\approx-0.66\,\mathrm{meV}}$。

$V$是负的，离液面越近越低，电子被液氦吸引。它使附近的氦原子微微极化，极化的氦又反过来吸引它。氦很难极化，所以吸得很弱：$0.66\,\mathrm{meV}$折合约 8 K，实验一般冷到 1 K 上下。

概率密度正比于$x^2e^{-2x/b}$，在${x=b}$处最大。实函数乘上只和$t$有关的因子，$j$处处是 0，概率不流动。

液面处的条件是模型。电子要挤进液氦，得付出约$1\,\mathrm{eV}$，是$0.66\,\mathrm{meV}$的一千多倍。所以把液面当成无限高的墙，${x\le0}$处取${\psi=0}$。

这样，$\pdv\psi x$在${x=0}$处有跳跃，方程只要求在${x>0}$成立。液面处${\psi=0}$，流过它的概率也是 0，总概率仍然不变。

真实的液面有零点几纳米厚的过渡层，$V$在很近处也不会一直低下去。实验测的是:term[能级]{id="physics.quantum-mechanics.energy-level"}之差，按这个模型算，只差百分之几（第 4 题）。

## 常见误区

- 「$|\psi|^2$处处不随时间变，就说明没有东西在流。」单独一列平面波就是反例。河里的水位不变，水也可以一直在流。
