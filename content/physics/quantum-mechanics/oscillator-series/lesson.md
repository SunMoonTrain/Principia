---
id: physics.quantum-mechanics.oscillator-series
title: |
  量子谐振子：级数解法
goal: |
  会用幂级数解谐振子的定态方程，得到厄米多项式和能级量子化的条件。
prerequisites: [physics.quantum-mechanics.oscillator-ladder, physics.quantum-mechanics.parity-and-nodes, math.ode.series-solutions]
minutes: 79
summary: |
  级数不截断，$\psi$至少在一头飞涨；截断要${E=\bigl(n+\frac12\bigr)\hbar\omega}$。
status: reviewed
---

## 这一节要回答的问题

1996 年，美国的一组人把一个铍离子关在电极围成的阱里，让它沿一个方向振动。他们用激光把它一级一级往上送。照[升降算符](lesson:physics.quantum-mechanics.oscillator-ladder#thm-oscillator-levels)的结论，它停得住的能量是$\hbar\omega$的 0.5 倍、1.5 倍、2.5 倍……。别的都不行。

可是把 0.49 倍代进方程，计算机照样画得出一条曲线，0.51 倍也画得出来。只是一条的两头往上翘，一条的两头往下栽，偏偏 0.50 倍的两头都收得住。能量非取这几个值不可，是方程的要求，还是别的要求？

## 讲解

### 去掉单位

先把那个离子写成方程。铍离子的质量是$9.012\,\mathrm u$，每秒振动约$1.12\times10^7$次。它只在阱底附近动，势能近似是一条抛物线。所以它是一个:term[量子谐振子]{id="physics.quantum-mechanics.quantum-harmonic-oscillator"}（quantum harmonic oscillator），下面简称谐振子。

它的[特征长度](lesson:physics.quantum-mechanics.oscillator-ladder#def-oscillator-length)${\ell=\sqrt{\frac\hbar{m\omega}}}$约是$10\,\mathrm{nm}$。一份能量$\hbar\omega$约是$4.6\times10^{-8}\,\mathrm{eV}$。用米和焦耳去算，满纸都是 10 的负多少次方。

不如就拿$\ell$量长度，拿$\frac12\hbar\omega$量能量。记

$$
\xi=\frac x\ell,\qquad \varepsilon=\frac{2E}{\hbar\omega} .
$$

从这里起，$\psi$看成$\xi$的函数，撇号表示对$\xi$求导。对$x$求一次导，等于对$\xi$求一次导再除以$\ell$。所以动能那一项是${-\frac{\hbar^2}{2m\ell^2}\psi''=-\frac12\hbar\omega\,\psi''}$，势能那一项是$\frac12\hbar\omega\,\xi^2\psi$。

:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）两边约去$\frac12\hbar\omega$，就成了

$$
\psi''=(\xi^2-\varepsilon)\,\psi .
$$

$m$、$\omega$都不见了。铍离子、一氧化碳分子、冷到:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）的铝膜，满足的是同一个方程，解一次就够。剩下的只有一个数$\varepsilon$，它是以$\frac12\hbar\omega$为单位的能量。

### 剥掉远处的钟形

先看远处。那里$\xi^2$很大，$\varepsilon$和它比可以不计，方程近似是${\psi''=\xi^2\psi}$。试一试$e^{\pm\xi^2/2}$，求两次导数，得到${(\xi^2\pm1)e^{\pm\xi^2/2}}$。那个 1 也不要紧，所以两个在远处都近似合用。

设$V$在远处始终比$E$高出一截。这里的$V$往两头越升越高，没有止境，所以不论$E$多大，走得足够远都是这样。[远处的那条定理](lesson:physics.quantum-mechanics.bound-states#thm-far-decay)说，这时$\psi$只有两种结局：越飞越远，或者贴着横轴收下去。现在看出了两种结局大致的样子，一个像$e^{+\xi^2/2}$，一个像$e^{-\xi^2/2}$。

我们要的是收得住的。它既然总带着一个$e^{-\xi^2/2}$，就先把这个因子剥出来，写成

$$
\psi(\xi)=h(\xi)\,e^{-\xi^2/2} .
$$

这一步只是换元，没有丢掉任何解。随便给一个$\psi$，都可以取${h=\psi e^{\xi^2/2}}$，两者一一对应。飞涨的解也在里面，只是它的$h$涨得更快。

求导，代进方程：

$$
\psi''=\bigl[h''-2\xi h'+(\xi^2-1)h\bigr]e^{-\xi^2/2}=(\xi^2-\varepsilon)\,h\,e^{-\xi^2/2} .
$$

两边的$\xi^2h$抵消，钟形从不为 0，也可以约去。

::anchor{id="def-hermite-equation"}
设$\varepsilon$是常数。方程${h''-2\xi h'+(\varepsilon-1)h=0}$叫作厄米方程（Hermite equation）。${\psi=h(\xi)e^{-\xi^2/2}}$满足${\psi''=(\xi^2-\varepsilon)\psi}$，当且仅当$h$满足它。

读法：$h$是把钟形剥掉以后剩下的那个因子。原来的方程对$\psi$说了什么，它就对$h$说什么，一点不多，一点不少。

为什么要剥：不剥也能用幂级数。设${\psi=\sum c_j\xi^j}$，代进原来的方程，${j\ge2}$时得到

$$
(j+1)(j+2)\,c_{j+2}=c_{j-2}-\varepsilon\,c_j .
$$

一个式子里有三个系数。某一个碰巧是 0，后面的不会跟着都是 0，看不出什么时候停。连最简单的$e^{-\xi^2/2}$，写成级数也有无穷多项。剥掉以后，下面会看到，一个式子里只剩两个系数。

边界情况：${\varepsilon=1}$时，$h$取常数就是一个解，这时$\psi$正是:term[基态]{id="physics.quantum-mechanics.ground-state"}的钟形。数学书上常把方程写成${y''-2xy'+2\nu y=0}$，那里的$2\nu$就是这里的${\varepsilon-1}$。

### 代进幂级数

厄米方程的系数都是多项式，$h''$前面是 1，从不为 0。所以${\xi=0}$是[常点](lesson:math.ode.series-solutions#def-ordinary-point)（ordinary point），而且处处没有奇点。由[常点附近的幂级数解](lesson:math.ode.series-solutions#thm-series-solution)，每个解都是一个幂级数（power series），对每个$\xi$都收敛。

设${h=\sum_{j\ge0}a_j\xi^j}$，比较$\xi^j$的系数：

$$
(j+1)(j+2)\,a_{j+2}-2j\,a_j+(\varepsilon-1)\,a_j=0 .
$$

移项，得到递推公式（recurrence relation）

$$
a_{j+2}=\frac{2j+1-\varepsilon}{(j+1)(j+2)}\,a_j .
$$

下标每次跳 2，所以系数分成两串，各走各的。$a_0$定下全部偶次项，$a_1$定下全部奇次项。

${\psi(0)=a_0}$，${\psi'(0)=a_1}$，这两个数都可以随便给。

拿${E=\hbar\omega}$试一试，这时${\varepsilon=2}$。取${a_0=1}$，${a_1=0}$，

$$
a_2=\frac{1-2}{1\cdot2}=-\frac12,\qquad a_4=\frac{5-2}{3\cdot4}\,a_2=-\frac18,\qquad a_6=\frac{9-2}{5\cdot6}\,a_4=-\frac7{240} .
$$

以后分子都是正的，系数就一直是负的。这个$h$处处有确定的值，却越往两头越往下栽。

所以不论$E$是多少，方程总有两个独立的解，一个是偶函数，一个是奇函数。单看方程，它一点也不挑能量。

### 不停下来，就飞走

递推公式的分子是$2j+1-\varepsilon$。随着$j$增大，它一直变大，所以至多对一个$j$是 0。

${\varepsilon=2n+1}$，$n$是 0 或正整数时，它在${j=n}$处是 0。于是${a_{n+2}=0}$，这一串后面的全是 0，级数停在$\xi^n$，这叫作截断（termination）。不然就永远不停。

不停会怎样？$j$很大时，相邻两个系数之比约是$\frac2j$。拿它和一个熟悉的级数比：

$$
e^{\xi^2}=1+\xi^2+\frac{\xi^4}{2!}+\frac{\xi^6}{3!}+\cdots .
$$

它的$\xi^{j+2}$和$\xi^j$两项，系数之比是$\frac2{j+2}$。$j$很大时，这也约是$\frac2j$。所以$h$大致涨得和$e^{\xi^2}$一样快。乘上剥掉的$e^{-\xi^2/2}$，$\psi$大致还是像$e^{+\xi^2/2}$，飞走了。

这样的$\psi$不能要，原因不在收敛。级数处处收敛，每一点上$\psi$都有确定的值。毛病是这个值越往外越大，$|\psi|^2$的积分发散。

::anchor{id="thm-hermite-termination"}
定理：设$\varepsilon$是实数，${\psi=h(\xi)e^{-\xi^2/2}}$是${\psi''=(\xi^2-\varepsilon)\psi}$的不恒为零的解。（1）$\psi$能:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），当且仅当$h$的级数截断，也就是$h$是多项式。这只在${\varepsilon=2n+1}$，${n=0,1,2,\dots}$时做得到，这时$h$是只含$\xi^n$、$\xi^{n-2}$、$\xi^{n-4}$……的$n$次多项式，除了乘一个常数，只有一个。（2）$h$不是多项式时，$|\psi|$至少在一头趋于无穷大，$\psi$不是:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）。

:::proof
**证明思路**：$h$是多项式时，$\psi$是多项式乘钟形，在两头都趋于 0，能归一化。要证的是反过来的一半。

先把偶的一串和奇的一串分开：

$$
\psi_\pm(\xi)=\frac12\bigl[\psi(\xi)\pm\psi(-\xi)\bigr] .
$$

方程里把$\xi$换成$-\xi$，不变。所以$\psi_+$、$\psi_-$也都是解，一个只含偶次的一串，一个只含奇次的一串。

第一步，单独看一串，设它不恒为零，又不截断。相邻两个系数之比最后约是$\frac2j$。换一个涨得慢一些的$e^{3\xi^2/4}$来和偶的一串比，它相应的比约是$\frac3{2j}$，要小一些。所以从某一项起，$h$的系数同号，绝对值不小于那边相应系数的某个正数倍。

开头剩下的有限项只是一个多项式，涨得比$e^{3\xi^2/4}$慢。所以在足够远处，$|h|$不小于$e^{3\xi^2/4}$的某个正数倍。乘上钟形，至少还剩$e^{\xi^2/4}$的某个正数倍，$|\psi|$在两头都趋于无穷大。「大致一样快」怎样换成不等式，奇的一串怎样改，为什么不和$e^{\xi^2}$比，见第 5 题（1）。

第二步，两串混在一起。由远处的那条定理，$|\psi|$在每一头或者趋于无穷大，或者趋于 0。设它在两头都不趋于无穷大，$\psi$就在两头都趋于 0。

这时$\psi_+$、$\psi_-$在两头也都趋于 0。由第一步，每一串或者截断，或者恒为零。

第三步，${2j+1=\varepsilon}$至多对一个$j$成立，所以两串里至多有一串截断，另一串只能恒为零。剩下的这一串停在$\xi^n$，${\varepsilon=2n+1}$，$h$是多项式。各个系数由递推公式一个个定下，只剩一个公共的常数。

能归一化的$\psi$，在两头都趋于 0，由后两步，$h$是多项式。$h$不是多项式时，$|\psi|$至少在一头趋于无穷大。
:::

读法：每个能量上方程都有解。只有${\varepsilon=1,3,5,\dots}$时，才有一个解在两头都收得住。换回能量，就是

$$
E_n=\Bigl(n+\frac12\Bigr)\hbar\omega,\qquad n=0,1,2,\dots .
$$

为什么说「至少在一头」：偶的一串和奇的一串，在右头可以恰好抵消。可是奇函数翻到左边要变号，右头相减的，到左头就成了相加，飞得更快。${E=\hbar\omega}$时的情形，见几何图像。

定态的定义还收一种解，它不能归一化，却在整条直线上有界。这里没有这一种。不截断的$\psi$连有界也做不到。

边界情况有两个：

- ${\varepsilon=2n+1}$时，也只有一串截断。另一串照样不停，照样飞走，所以它的系数必须取 0。例如${E=\frac12\hbar\omega}$时，${a_1\ne0}$的解没有一个是定态。
- ${E\le0}$时，分子总是正的，两串都不停。这和[能量总高于势能的最低处](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)对得上。

开头的问题可以回答了。0.49 倍、0.51 倍，方程都答应。不答应的是:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）的意义：找到粒子的总概率要是 1，两头就都得收住。

数一数条件，也看得出能量为什么得配合。两头各要一个条件，一共两个。乘一个常数不算，解里能调的只有$a_0$和$a_1$之比，一个数。差的那一个，只好由$E$来凑。

### 厄米多项式

::anchor{id="def-hermite-polynomial"}
设$n$是 0 或正整数，${\varepsilon=2n+1}$。这时厄米方程${h''-2\xi h'+2nh=0}$的多项式解里，最高次项是$2^n\xi^n$的那一个，叫作$n$次厄米多项式（Hermite polynomial），记作$H_n$。

照递推公式算，再把最高次项的系数调成$2^n$，前五个是

$$
\begin{aligned}
&H_0=1,\qquad H_1=2\xi,\qquad H_2=4\xi^2-2,\\
&H_3=8\xi^3-12\xi,\qquad H_4=16\xi^4-48\xi^2+12 .
\end{aligned}
$$

读法：编号$n$的:term[波函数]{id="physics.quantum-mechanics.wave-function"}，除了钟形，就剩这个多项式。乘上钟形，才是波函数的形状。

为什么取$2^n$：多项式解乘常数仍是解，得挑定一个。这样取，系数全是整数。它又正好是:term[升算符]{id="physics.quantum-mechanics.ladder-operators"}（raising operator）一次次乘出来的那一个，每次多出的$\frac1{\sqrt2}$不算，下面就会看到。

边界情况：${n=0}$时它是常数 1。$H_n$只含和$n$同奇偶的幂，所以${H_n(-\xi)=(-1)^nH_n(\xi)}$。于是编号是偶数的状态，:term[宇称]{id="physics.quantum-mechanics.parity"}（parity）是偶的。编号是奇数的，宇称是奇的。

查书时留意，还有另一种约定。概率论里常用的，配的是$e^{-x^2/2}$，最高次项系数是 1，常记作$\mathrm{He}_n$。两者差一次伸缩：${H_n(\xi)=2^{n/2}\,\mathrm{He}_n(\sqrt2\,\xi)}$。

### 和梯子上的是同一套

级数和:term[升降算符]{id="physics.quantum-mechanics.ladder-operators"}（ladder operators），给出的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）一样。每个能级又只有一个状态，所以两边的:term[波函数]{id="physics.quantum-mechanics.wave-function"}至多差一个常数。这个常数也能定下来。

::anchor{id="thm-oscillator-wavefunctions"}
定理：谐振子:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[定态]{id="physics.quantum-mechanics.stationary-state"}${\psi_n=\frac1{\sqrt{n!}}\hat a_+^n\psi_0}$，就是${\psi_n(x)=\frac1{\sqrt{2^n\,n!\,\sqrt\pi\,\ell}}\,H_n(\xi)\,e^{-\xi^2/2}}$，${\xi=\frac x\ell}$，${n=0,1,2,\dots}$。而且${H_{n+1}=2\xi H_n-H_n'}$。

:::proof
**证明**：设$P$是多项式。[升降算符那一节](lesson:physics.quantum-mechanics.oscillator-ladder#thm-ladder-coefficients)算过，用$\xi$写出来就是

$$
\hat a_+(P\psi_0)=\frac1{\sqrt2}\bigl(2\xi P-P'\bigr)\psi_0 .
$$

取${P_0=1}$，${P_{n+1}=2\xi P_n-P_n'}$。从$\psi_0$起连着作用$n$次，得到${\hat a_+^n\psi_0=2^{-n/2}P_n\psi_0}$。

$P_n$是$n$次多项式。每作用一次，最高次项乘上$2\xi$，$P_n'$的次数低，影响不到它。所以$P_n$的最高次项是$2^n\xi^n$。

$\hat a_+^n\psi_0$是能量为$E_n$的定态。所以$P_n$满足${\varepsilon=2n+1}$的厄米方程。前面证过，这个方程的多项式解只差常数倍，最高次项又一样，所以${P_n=H_n}$。

最后，${\psi_0=\frac1{\sqrt{\sqrt\pi\,\ell}}\,e^{-\xi^2/2}}$。乘上$\frac1{\sqrt{n!}}$和$2^{-n/2}$，就是要证的式子。
:::

它已经归一化，证明在升降算符那一节的第 5 题（2）。

读法：两条路，一套状态。拿${n=2}$验一验递推的式子：${2\xi(4\xi^2-2)-8\xi=8\xi^3-12\xi}$，正是$H_3$。

两条路各有长处。梯子不用解方程，级与级之间的关系、归一化的系数都是现成的。级数直接看到了别的能量上发生了什么，也不靠谐振子特有的那种拆法，换一种势能还可以试。

$\psi_n$有几个:term[节点]{id="physics.quantum-mechanics.node"}（node）？[节点定理](lesson:physics.quantum-mechanics.parity-and-nodes#thm-nodes)的条件在这里都满足：$V$处处连续，两头都趋于$+\infty$，每个状态它都管得到。

那里从 1 编起，第$m$个状态有$m-1$个节点。这里从 0 编起，编号$n$的是从下往上第$n+1$个，所以恰有$n$个节点。钟形不为 0，节点就是$H_n$的零点，$H_n$正好有$n$个不同的实根。不引那条定理，也能直接证，见第 6 题。

### 编号大了，像不像经典的振子

弹簧上的小球来回振动，在不知道的时刻给它拍一张照片。它最常被拍到在哪里？

设振幅是$A$，周期是$T$。小球在$x$处的速率是$\omega\sqrt{A^2-x^2}$，每个周期经过两次。所以落在$x$附近$\dd x$这一小段的概率是

$$
\frac2T\cdot\frac{\dd x}{\omega\sqrt{A^2-x^2}}=\frac{\dd x}{\pi\sqrt{A^2-x^2}} .
$$

中间跑得快，被拍到的次数少。两头慢下来，次数就多。能量是$E_n$时，由${\frac12m\omega^2A^2=E_n}$，振幅是${A=\sqrt{2n+1}\,\ell}$。

:term[基态]{id="physics.quantum-mechanics.ground-state"}和它正相反，正中间最多。$n$变大，情形就变了。$|\psi_n|^2$有$n+1$个峰，一个挨一个，外面的比中间的高。

取${n=20}$，看离中心$4\ell$的地方。把一个峰那么宽的一段里的$|\psi_n|^2$平均一下，约是$\frac{0.065}\ell$。经典的式子在那里是$\frac{0.064}\ell$，差约百分之二。仪器要是分不清这么密的起伏，看到的就很像经典的分布。

靠近的只是平均。$n$再大，有两处也不一样：

- :term[节点]{id="physics.quantum-mechanics.node"}处的概率密度总是 0。经典的小球在$\pm A$之间没有这样的地方，哪里都可能被拍到。
- 经典的小球出不了$\pm A$。$|\psi_n|^2$在$\pm A$以外不是 0，只是随$x$很快变小。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-4, 4], y: [-2.2, 2.2] }
functions:
  - expr: "exp(-x^2/2)*sum(k, 0, 60, prod(j, 1, k, (4*j - 3 - 2*w)/((2*j - 1)*(2*j)))*x^(2*k))"
    label: |
      偶的解
  - expr: "exp(-x^2/2)*sum(k, 0, 60, prod(j, 1, k, (4*j - 1 - 2*w)/((2*j)*(2*j + 1)))*x^(2*k + 1))"
    label: |
      奇的解
sliders:
  - name: w
    min: 0
    max: 2.7
    step: 0.01
    default: 0.49
    label: |
      能量$E$（以$\hbar\omega$为单位）
:::

这是同一个能量上的两个解。偶的取${\psi(0)=1}$、${\psi'(0)=0}$。奇的取${\psi(0)=0}$、${\psi'(0)=1}$。级数各取前 61 项，再乘钟形，在画面里和准确的解分不出来。

横轴是$\xi$（图上写作 x），纵轴是$\psi$（图上写作 y）。

先看偶的一条。0.49 时两头往上翘，拖到 0.51，两头就往下栽，中间那一格正好收住。再拖到 1.5，收住的换成了奇的一条，偶的早已飞走。画面里没有哪一格，两条同时收住。

![左右两栏，横轴都是 ξ，从负 3 到 3。左栏有两条曲线。实线标着偶的，在正中间最高，两头都往下栽出画面。虚线标着奇的，过原点，右头往上飞出画面，左头往下栽出画面。左栏下面写着右头一个朝下，一个朝上。右栏标着两串相加，只有一条实线：右头从上面慢慢贴近横轴，旁边写着右头收住，左头往下栽出画面，旁边写着左头往下栽。右栏下面写着左头两个都朝下，加在一起](one-end.svg)

这是${E=\hbar\omega}$。奇的一串乘了约 1.48，正好让右头抵消。左头却是两个朝下的加在一起，在${\xi=-3}$处约是单独一条的两倍。能量不对时，顾得了一头，顾不了另一头。

:::anim{component="function-plot"}
range: { x: [-7.5, 7.5], y: [0, 0.6] }
functions:
  - expr: "exp(-x^2)/sqrt(pi)*prod(j, 1, N, j/2)*(sum(k, 0, floor(N/2), (-1)^k*(2*x)^(N - 2*k)/(prod(j, 1, k, j)*prod(m, 1, N - 2*k, m))))^2"
    label: |
      $|\psi_n|^2$
  - expr: "1/(pi*sqrt(2*N + 1 - x^2))"
    label: |
      经典的分布
sliders:
  - name: N
    min: 0
    max: 20
    step: 2
    default: 20
    label: |
      编号$n$（只取偶数）
:::

横轴是$\xi$（图上写作 x），纵轴（图上写作 y）是概率密度，以$\frac1\ell$为单位。经典的曲线只画在两个转折点（turning point）之间，两头升出了画面。

${n=0}$时，一条在中间最高，另一条在中间最低。把$n$加大，$|\psi_n|^2$的峰越来越密，经典的曲线从这些峰的半腰穿过去。每个:term[节点]{id="physics.quantum-mechanics.node"}处，$|\psi_n|^2$仍旧落到 0。两头各有一小截，伸到了经典的曲线以外。

## 例题

### 例 1　关在阱里的铍离子

开头那个实验里，铍离子的质量是$9.012\,\mathrm u$，沿一个方向每秒振动$1.12\times10^7$次。把它当作谐振子，送到${n=2}$的一级。

（1）用递推公式求它的:term[波函数]{id="physics.quantum-mechanics.wave-function"}。（2）哪里的概率密度是 0，哪里最常找到它？能量相同的经典振子在哪里掉头？

**为什么想到这么做**：能量给定，$\varepsilon$就给定，递推从头走几步就停。剩下的是看一个多项式乘钟形，在哪里是 0，在哪里最大。

**推导**：（1）${\varepsilon=2n+1=5}$。2 是偶数，截断的是偶的一串，奇的一串取 0。从${a_0=1}$起，

$$
a_2=\frac{1-5}{1\cdot2}=-2,\qquad a_4=\frac{5-5}{3\cdot4}\,a_2=0 .
$$

所以${h=1-2\xi^2}$，它是$H_2$的$-\frac12$倍。套:term[归一化]{id="physics.quantum-mechanics.normalization"}的式子，${2^n\,n!=8}$，

$$
\psi_2=\frac1{\sqrt{8\sqrt\pi\,\ell}}\,(4\xi^2-2)\,e^{-\xi^2/2}=\frac1{\sqrt{2\sqrt\pi\,\ell}}\,(2\xi^2-1)\,e^{-\xi^2/2} .
$$

（2）质量是$1.497\times10^{-26}\,\mathrm{kg}$，${\omega=2\pi\times1.12\times10^7\,\mathrm{s^{-1}}\approx7.04\times10^7\,\mathrm{s^{-1}}}$，所以

$$
\ell=\sqrt{\frac\hbar{m\omega}}\approx1.00\times10^{-8}\,\mathrm m=10.0\,\mathrm{nm} .
$$

${2\xi^2-1=0}$处概率密度是 0。这是${\xi=\pm\frac1{\sqrt2}}$，也就是${x\approx\pm7.1\,\mathrm{nm}}$。

再找峰。$(2\xi^2-1)e^{-\xi^2/2}$的导数是${\xi(5-2\xi^2)e^{-\xi^2/2}}$。它是 0 的地方，是${\xi=0}$和${\xi^2=\frac52}$。所以峰有三个，在正中间和${x\approx\pm15.8\,\mathrm{nm}}$处。

外面的峰和中间的峰，概率密度之比是${\bigl(2\cdot\frac52-1\bigr)^2e^{-5/2}=16e^{-5/2}\approx1.31}$。最常找到它的地方在外面。经典振子的掉头处是${\pm\sqrt5\,\ell\approx\pm22.4\,\mathrm{nm}}$，还在这两个峰的外面。

一个离子本身只有零点几纳米大，它的位置却散开几十纳米。在中间和外面都常找到它，离中心$7.1\,\mathrm{nm}$的那两处，概率密度却是 0。要是把它想成来回跑的小球，它总得经过那里，这就说不通了。

当年的实验量的是离子处在哪一级，最高送到了十几级。:term[节点]{id="physics.quantum-mechanics.node"}在哪里，是由方程推出来的，那次没有直接去看。

### 例 2　打靶法

真实的势能，多半没有现成的多项式可用。1928 年前后，哈特里（Douglas Hartree）这样算原子的:term[能级]{id="physics.quantum-mechanics.energy-level"}：先猜一个能量，把:term[波函数]{id="physics.quantum-mechanics.wave-function"}一步步推出去。两头接不上，就改了再推。这类办法叫打靶法（shooting method）。

拿答案已知的谐振子试一试。只找偶的状态，从${\xi=0}$、${\psi=1}$、${\psi'=0}$出发往右推。先猜${E=0.49\hbar\omega}$，再猜$0.51\hbar\omega$。

（1）推到${\xi=3}$和${\xi=4}$，$\psi$各是多少？（2）由这两次的结果，把能量估得更准。

**为什么想到这么做**：能量偏小，尾巴往上翘，偏大，尾巴往下栽。看尾巴在哪一边，就知道该往哪边改。

**推导**：（1）${E=0.49\hbar\omega}$时${\varepsilon=0.98}$，开头几个系数是

$$
a_2=\frac{1-0.98}{1\cdot2}=0.01,\qquad a_4=\frac{5-0.98}{3\cdot4}\,a_2=0.00335 .
$$

以后都是正的。加到第 40 项，数就不再变了，再乘$e^{-\xi^2/2}$。${\varepsilon=1.02}$时，$a_2$以后的系数全是负的。最后一行是准确的钟形，拿来对照。

| $E$ | $\psi(3)$ | $\psi(4)$ | 尾巴 |
| --- | --- | --- | --- |
| $0.49\hbar\omega$ | $0.299$ | $6.95$ | 往上翘 |
| $0.51\hbar\omega$ | $-0.269$ | $-6.72$ | 往下栽 |
| $0.50\hbar\omega$ | $0.011$ | $0.0003$ | 收住 |

不用级数，直接从${\xi=0}$起一小步一小步地推，得到的也是这些数。换成没有级数可用的势能，就只能这样推。

（2）尾巴从朝上翻到朝下，收得住的能量就夹在 0.49 和 0.51 之间。把$\psi(4)$看成随$E$按直线变，它变成 0 的地方是

$$
\frac E{\hbar\omega}\approx0.49+0.02\times\frac{6.95}{6.95+6.72}\approx0.5002 .
$$

只试了两次，能量就准到了万分之几。再拿 0.5002 附近的两个数去试，还能更准。

能量只差$0.01\hbar\omega$，在${\xi=1}$以内，曲线几乎分不开，到${\xi=4}$处已经差出近 7。推得越远，差别放得越大，所以不必推得很远，就看得出猜得对不对。

## 常见误区

- 「剥掉$e^{-\xi^2/2}$，用的是远处的近似，所以得到的:term[能级]{id="physics.quantum-mechanics.energy-level"}也是近似的。」远处的近似只用来猜该剥什么。剥本身是换元，厄米方程和原来的方程完全等价，后面没有一步是近似。剥错了因子，方程仍旧对，只是难解一些。
- 「:term[升降算符]{id="physics.quantum-mechanics.ladder-operators"}和级数，得到的是两套状态。」同一个能级上只有一个状态，两条路得到的只能是它。连前面的系数和正负号，照这里的规定也完全一样。
