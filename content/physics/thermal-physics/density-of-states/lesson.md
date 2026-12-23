---
id: physics.thermal-physics.density-of-states
title: |
  态密度
goal: |
  会在波数空间里数态，求出三维盒子里粒子的态密度。
prerequisites: [physics.thermal-physics.ideal-gas-partition-function, physics.quantum-mechanics.three-dimensional-box]
minutes: 101
summary: |
  盒子远大于波长、只算一种内部方式时，${g(k)=\frac{Vk^2}{2\pi^2}}$，由数点得来。
status: reviewed
---

## 这一节要回答的问题

在浴室里哼歌，有几个低音会忽然特别响，因为它们正好和浴室里的空气:term[共振]{id="physics.oscillations-waves.resonance"}（resonance）。大教室里的空气一样会共振，为什么听不出哪个音特别响？

一间教室长 8 米、宽 6.25 米、高 4 米。从 440 赫兹到 441 赫兹，它有多少种共振的方式？数气体的分子、数光、数固体里的振动，都会碰到同一个问题：一小段能量或者频率里，一共有多少个状态？

## 讲解

### 一个状态，一个点

先数气体分子的状态，回头再数教室里的声音。

[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)把一个原子的全部状态加起来，三个方向各加一次就够了。现在问得细一些：能量在某个值附近的状态有几个？能量由三个方向一起定，只看一个方向不行了。

设一个粒子关在长方体盒子里，质量是$m$。盒子的边长是$a$、$b$、$c$。体积记作$V$，墙无限高，里面势能处处是 0。粒子的速率远小于光速，内部只算一个状态。

[三维势箱](lesson:physics.quantum-mechanics.three-dimensional-box#thm-box-levels)（three-dimensional box）的定理给出了全部定态（stationary state）。每一组正整数$(n_x,n_y,n_z)$定下一个，它的波矢（wave vector）和能量是

$$
\vb k=\Bigl(\frac{n_x\pi}a,\ \frac{n_y\pi}b,\ \frac{n_z\pi}c\Bigr),\qquad\varepsilon=\frac{\hbar^2k^2}{2m},\qquad k=|\vb k| .
$$

这里的$n_x$、$n_y$、$n_z$是编号，不是:term[物质的量]{id="physics.thermal-physics.amount-of-substance"}（amount of substance）。$k$是波数（wave number），不是:term[玻尔兹曼常量]{id="physics.thermal-physics.boltzmann-constant"}（Boltzmann constant）$\kB$。

能量相同的定态还可以叠加出别的定态，要数的是线性无关（linearly independent）的有几个。[它正好等于正整数组的个数](lesson:physics.quantum-mechanics.three-dimensional-box#thm-box-degeneracy)。所以下面说一个状态，指的就是一组编号。

::anchor{id="def-k-space"}
以波矢的三个分量$k_x$、$k_y$、$k_z$为坐标的空间，叫作:term[波数空间]{id="physics.thermal-physics.k-space"}（k-space）。盒子里粒子的每个状态，是其中的一个点。

为什么这样定义：能量只和$k$有关，而$k$就是这个点到原点的距离。「能量不超过某个值的状态有几个」，就变成了「球里有几个点」。

读法：沿三个方向，相邻的点各隔$\frac\pi a$、$\frac\pi b$、$\frac\pi c$。盒子越大，点排得越密。

边界情况：它不是粒子活动的地方，点的位置不说粒子在哪里。编号是正整数，所以点只出现在三个坐标都是正数的八分之一里。

### 数球里的点

盒子不太小时，点极多，不可能一个一个地数。给每个点配一个小方格，数点就变成量体积。

::anchor{id="thm-counting-k"}
**定理**　设粒子关在长方体盒子里，体积是$V$，最短的边长是$L$，墙无限高，里面势能是 0，内部只算一个状态。波数不超过$K$的状态个数记作$\mathcal N(K)$。那么${KL\gg1}$时，${\mathcal N(K)\approx\frac{VK^3}{6\pi^2}}$。实际个数不会比右边多，少的不超过右边的$\frac{17}{KL}$倍。

:::proof
**证明**：过每个点，朝原点那一侧画一个小方格，三条边长是$\frac\pi a$、$\frac\pi b$、$\frac\pi c$。这个点是方格上离原点最远的一个角。方格一个挨一个，互不重叠，体积都是$\frac{\pi^3}V$。

先看不会多。一个点在半径为$K$的球里，它的方格里别的点离原点更近，所以整个方格也在球里。这些方格都挤在球的八分之一里，

$$
\mathcal N(K)\cdot\frac{\pi^3}V\le\frac18\cdot\frac43\pi K^3=\frac{\pi K^3}6 .
$$

两边乘$\frac V{\pi^3}$，就得到${\mathcal N(K)\le\frac{VK^3}{6\pi^2}}$。

再看少多少。方格的对角线长记作$D$，先设${K\ge D}$。在这八分之一里任取一处，离原点不超过${K-D}$。它落在某个方格里，那个方格的状态点和它的距离不超过$D$，所以离原点不超过$K$。

可见，半径为${K-D}$的球的八分之一，已经被数到的方格盖满了：

$$
\mathcal N(K)\cdot\frac{\pi^3}V\ge\frac{\pi(K-D)^3}6 .
$$

所以少的比例不超过${1-\bigl(1-\frac DK\bigr)^3}$。记${t=\frac DK}$，它是${3t-3t^2+t^3}$。${t\le1}$时${t^3\le3t^2}$，所以它不超过$3t$。${K<D}$时，$3t$已经比 1 大，结论自然成立。

最后，三条边都不比$L$短，${D\le\frac{\sqrt3\,\pi}L}$。于是${3t\le\frac{3\sqrt3\,\pi}{KL}}$，而$3\sqrt3\,\pi$约是 16.3，小于 17。
:::

读法：每个状态在:term[波数空间]{id="physics.thermal-physics.k-space"}里占一格，体积是$\frac{\pi^3}V$。球的八分之一里装得下几格，就约有几个状态。

误差从哪里来，证明里也看得见：数漏的地方都在球面下边，是厚度不超过$D$的一层，来自球面切到的方格。球比方格大得多时，这样的方格，个数大致和球面积成正比，也就是和$K^2$成正比。状态的总数却大致和$K^3$成正比。所以球越大，误差占的比例大致越小。

拿立方盒子数一数。三条边都是$L$，$\frac{KL}\pi$就是以格为单位的半径：

| $\frac{KL}\pi$ | 一个一个数 | $\frac{VK^3}{6\pi^2}$ | 少了 |
| --- | --- | --- | --- |
| 10 | 410 | 524 | 22% |
| 30 | 13100 | 14137 | 7.3% |
| 100 | 511776 | 523599 | 2.3% |

半径变为 10 倍，误差的比例约变为十分之一。定理里的$\frac{17}{KL}$是保险的上限，这里实际只有它的约四成。怎样估得更准，见第 5 题。

边界情况：

- $KL$不大时不能用。例如盒子有一条边极短，能量又不够高，那个方向的编号只能是 1。点就全排在一个平面上，要改成在平面上数，见第 4 题。
- 盒子不是长方体，只要处处都比波长宽得多，个数照样约是$\frac{VK^3}{6\pi^2}$，形状不要紧。这是定理，这里不证，道理见第 7 题。

### 每一小段里有多少

$\mathcal N(K)$是从头累计的。要问$k$附近有多少，就数一个薄球壳。球壳半径是$k$，厚$\dd k$，它的八分之一体积是${\frac18\cdot4\pi k^2\,\dd k}$。除以每格的$\frac{\pi^3}V$，得$\frac{Vk^2}{2\pi^2}\,\dd k$。

::anchor{id="def-density-of-states"}
波数落在$k$到${k+\dd k}$之间的状态约有$g(k)\,\dd k$个，$g(k)$叫作按波数的:term[态密度]{id="physics.thermal-physics.density-of-states"}（density of states）。换成能量$\varepsilon$、频率$\nu$这样的量也一样，例如能量落在$\varepsilon$到${\varepsilon+\dd\varepsilon}$之间的状态约有$g(\varepsilon)\,\dd\varepsilon$个。这一小段要窄到$g$几乎不变，又要宽到里面有很多个状态。粒子关在体积为$V$的长方体盒子里，墙无限高，里面势能是 0，内部只算一个状态，$k$和最短边长的乘积远大于 1 时，${g(k)=\frac{Vk^2}{2\pi^2}}$。

读法：$g(\varepsilon)$说的是，每单位能量里挤着多少个状态，单位是$\mathrm{J^{-1}}$。

为什么这样定义：许多平均值都要对全部状态求和。加的量$f$只和能量有关、在相邻的能级之间几乎不变时，

$$
\sum_{\text{状态}}f(\varepsilon)\approx\int g(\varepsilon)f(\varepsilon)\,\dd\varepsilon .
$$

三个编号的求和，变成了一个一元积分。盒子有多大、状态怎样排，都收进了$g(\varepsilon)$。

记号要当心。$g(k)$和$g(\varepsilon)$是两个不同的函数，靠括号里的字母来分。带括号的$g$也不是重力加速度，不是:term[简并度]{id="physics.thermal-physics.degeneracy"}（degeneracy）$g_j$。$g_j$数的是正好在能级$j$上的状态，$g(\varepsilon)$是一小段能量里的个数除以这一段的宽度。

一小段要多宽才够？球壳比小方格厚得多就行，这时切到的方格只占一小部分。

拿一升的立方盒子来看，边长 10 厘米，一格约是$31\,\mathrm{m^{-1}}$。室温下氮分子的$k$约是$2\times10^{11}\,\mathrm{m^{-1}}$。取它的百万分之一当$\dd k$，球壳仍有几千格厚。

边界情况：态密度是把一个一个分开的能级抹平以后的说法。下面两种情形，光看它不够。

- 要看的一小段太窄，里面状态不多。这时$g(\varepsilon)\,\dd\varepsilon$不能当作真实的个数，只能当作附近的平均。真实的个数忽多忽少，例 2 会碰到。
- 有一个状态单独就很要紧。:term[温度]{id="physics.thermal-physics.temperature"}（temperature）极低时，有的气体会有大批原子挤进能量最低的那个状态，见[玻色-爱因斯坦凝聚](lesson:physics.thermal-physics.bose-einstein-condensation)。积分看不见单独一个状态，要把它另外加上。

### 换成能量

把$k$换成能量，状态还是那些状态，只是换了一把尺去量。$k$和$\varepsilon$一一对应，同一批状态用两把尺数，个数相等：

$$
g(\varepsilon)\,\dd\varepsilon=g(k)\,\dd k,\qquad g(\varepsilon)=g(k)\,\dv k\varepsilon .
$$

最后的导数不能漏。它说的是，一单位的能量在$k$的尺上有多宽。换成随$k$增大而减小的量，例如波长，导数是负的，要取绝对值。

::anchor{id="thm-dos-particle"}
**定理**　设质量为$m$、速率远小于光速的粒子关在长方体盒子里，体积是$V$，最短的边长是$L$，墙无限高，里面势能是 0，内部只算一个状态。能量$\varepsilon$高到${\frac{\sqrt{2m\varepsilon}}\hbar L\gg1}$时，按能量的:term[态密度]{id="physics.thermal-physics.density-of-states"}是${g(\varepsilon)=\frac V{4\pi^2}\Bigl(\frac{2m}{\hbar^2}\Bigr)^{3/2}\sqrt\varepsilon}$，能量不超过$\varepsilon$的状态约有$\frac V{6\pi^2}\Bigl(\frac{2m\varepsilon}{\hbar^2}\Bigr)^{3/2}$个。

:::proof
**证明**：由${\varepsilon=\frac{\hbar^2k^2}{2m}}$，得${k=\frac{\sqrt{2m\varepsilon}}\hbar}$。它和$\sqrt\varepsilon$成正比，所以${\dv k\varepsilon=\frac k{2\varepsilon}}$。于是

$$
g(\varepsilon)=\frac{Vk^2}{2\pi^2}\cdot\frac k{2\varepsilon}=\frac{Vk^3}{4\pi^2\varepsilon} .
$$

把$k$代进去就是第一式。第二式是把这个$k$当作$K$，代进数点的定理。
:::

读法：能量越高，状态越挤，和$\sqrt\varepsilon$成正比。能量高了，同样宽的一段能量，对应的球壳薄一些。可是球面积大得更多，合起来还是变多。

边界情况：能量很低、只够得着几个状态时不能用。它也不含内部的状态，内部有几个就乘几，后面会讲。

### 换成波

教室里的声音也这样数。设空气里压强的起伏是$\psi$，起伏很小，黏性不计。它满足[三维的波动方程](lesson:physics.oscillations-waves.waves-in-3d)（wave equation）${\psi_{tt}=v^2\nabla^2\psi}$，$v$是:term[声速]{id="physics.oscillations-waves.speed-of-sound"}（speed of sound）。三个方向各取一列[驻波](lesson:physics.oscillations-waves.standing-waves#def-standing-wave)（standing wave），相乘来试：

$$
\psi=\cos k_xx\,\cos k_yy\,\cos k_zz\,\cos\omega t .
$$

对坐标各求两次导数，带出${-(k_x^2+k_y^2+k_z^2)}$，就是$-k^2$。对时间求两次，带出$-\omega^2$。所以方程成立，正好要求${\omega=vk}$。

把$\cos\omega t$换成$\sin\omega t$，方程照样成立。那只是起振早晚差了四分之一个周期，空间的样子没有变，不另算一种。所以数驻波，数的是空间的样子，几种样子频率相同时，只数线性无关的。对空气里的声音，一种样子就是一个振子（oscillator）。

粒子那边不用另作这个规定。定态的时间因子由能量定死了。把计时的起点挪一挪，整个波函数（wave function）只多乘一个常数，本来就是同一个状态。

$k_x$取哪些值，由墙来定。墙是硬的，贴着墙的空气不能朝墙里动，也不能离开。那里的压强要是沿垂直于墙的方向还在变，空气就会被推动。所以在墙上，$\psi$沿法向的偏导数（partial derivative）是 0。

${x=0}$的一面，余弦已经合适。${x=a}$的一面要求${\sin k_xa=0}$，所以${k_x=\frac{n_x\pi}a}$，另两个方向一样。格点和势箱的相同。

有一处不同：编号可以取 0。正弦的编号取 0，处处是 0，不算一个状态。余弦的编号取 0，是常数 1，压强只是沿这个方向不变，照样是驻波。只有三个编号全是 0 不算，那是均匀的压强，不是波。

所以硬墙的屋子里，坐标面、坐标轴上也有点。坐标面上的点数和$K^2$成正比，和前面数漏的那一层同一个量级。$KL$很大时，两样都不用管。

::anchor{id="thm-dos-wave"}
**定理**　设体积为$V$的长方体盒子里，波用一个实数量$\psi$描述，满足波动方程，波速$v$和频率无关。六面墙上都是${\psi=0}$，或者都是$\psi$沿法向的偏导数为 0。驻波写成${\psi=u(\vb r)\cos(\omega t+\varphi)}$，只按空间的样子$u$来数，数线性无关的$u$有几个，$\varphi$不同的不另算。波长比最短的边短得多时，这样数出的驻波，按角频率的:term[态密度]{id="physics.thermal-physics.density-of-states"}是${g(\omega)=\frac{V\omega^2}{2\pi^2v^3}}$，按频率的是${g(\nu)=\frac{4\pi V\nu^2}{v^3}}$。

:::proof
**证明思路**：第一种墙，$u$是三个正弦相乘，编号是正整数，和势箱一样。第二种墙，$u$是三个余弦相乘，编号还可以取 0。

第二种的点，把方格改画在背离原点的一侧。照数点的定理再推一遍，这些方格盖满半径为$K$的球的八分之一，又不超出半径${K+D}$的球。所以${KL\gg1}$时，两种都是${g(k)=\frac{Vk^2}{2\pi^2}}$。

${k=\frac\omega v}$，${\dv k\omega=\frac1v}$，由此得到第一式。再用${\omega=2\pi\nu}$，

$$
g(\nu)=2\pi\,g(\omega)=2\pi\cdot\frac{V(2\pi\nu)^2}{2\pi^2v^3}=\frac{4\pi V\nu^2}{v^3} .
$$

取定一个频率，别的样子都由这个频率的几个$u$叠加出来，所以没有漏数。道理和势箱里定态查全的证明一样。余弦的情形，把奇延拓换成偶延拓（even extension）。这里不细写。
:::

读法：频率加倍，每赫兹里驻波的种数变为 4 倍。波跑得慢，同样的频率波长就短，盒子里装得下的样子就多。

边界情况：波速随频率变时，$\dv k\omega$不再是$\frac1v$。要用两者的真实关系重新换。频率低到波长和盒子差不多时，两种墙数出来差得很远，要一个一个地数。

### 同一个样子，还有几种方式

到这里数的，是波在空间里有几种样子。有时同一个样子还能配上几种内部方式。

光的电场可以朝两个互相垂直的方向振动，这叫光的:term[偏振]{id="physics.electromagnetism.wave-polarization"}（polarization）。

固体里的:term[声波]{id="physics.oscillations-waves.sound-wave"}（sound wave），振动可以顺着波传播的方向，这是纵波（longitudinal wave）。也可以垂直于它，这是横波（transverse wave），又有两个互相垂直的方向。

::anchor{id="thm-dos-multiplicity"}
**定理**　设体积为$V$的盒子处处都比波长宽得多（粒子的波长指$\frac{2\pi}k$），空间的每一种样子都能配上$w$种互相独立的内部方式。选哪一种，和样子互不限制，也不改变频率（能量）和波数的关系。那么:term[态密度]{id="physics.thermal-physics.density-of-states"}是只算一种内部方式时的$w$倍。要是各种方式的波速不同，是$v_1$到$v_w$，都和频率无关，就分别数再相加，${g(\omega)=\frac{V\omega^2}{2\pi^2}\Bigl(\frac1{v_1^3}+\cdots+\frac1{v_w^3}\Bigr)}$。

:::proof
**证明**：说清一个状态或者一种驻波，要说清样子和方式这两样。样子有几种，每种又配$w$种方式，个数就相乘。波速不同时，每一种方式自成一类波，各有${g(\omega)=\frac{V\omega^2}{2\pi^2v_i^3}}$，不同类的个数相加。
:::

常用的几种：

| 数什么 | 内部方式 | 乘几 |
| --- | --- | --- |
| 光 | 两个互相垂直的偏振 | 2 |
| 固体里的声波 | 一个纵的，两个横的 | 3，波速不同要分别数 |
| 空气里的声波 | 只有纵的 | 1 |
| 电子 | :term[自旋]{id="physics.quantum-mechanics.spin"}（spin）的两个取向 | 2 |
| 氦-4 原子（内部能量最低） | 没有别的方式 | 1 |

光为什么是两种，见[真空中的电磁波](lesson:physics.electromagnetism.em-waves)。电子为什么是两种，见[自旋](lesson:physics.quantum-mechanics.spin)。这里都当作已知。

读法：乘的是能独立选的方式有几个。

对波来说，一种样子配上一种内部方式，各处的起伏随时间都按同一个$\cos(\omega t+\varphi)$变，相当于一个振子。乘$w$，是振子的个数变为$w$倍，每个振子自己的能级没有添。它们互不影响，[配分函数相乘](lesson:physics.thermal-physics.partition-function#thm-independent-product)，:term[亥姆霍兹自由能]{id="physics.thermal-physics.helmholtz-free-energy"}（Helmholtz free energy）、:term[内能]{id="physics.thermal-physics.internal-energy"}（internal energy）都变为$w$倍。这和[每个微观态换成$w$个](lesson:physics.thermal-physics.partition-function#thm-degeneracy-factor)不是一回事，那样内能不变。

对粒子来说，乘$w$才是一个粒子的每个能级上，状态的个数变为$w$倍。

边界情况：有墙、有表面时，样子和方式配得没有这么整齐。先看光，设盒子是长方体，壁是金属，损耗不计。

电场沿着墙面的分量，在墙上是 0。垂直于墙面的分量，沿法向的偏导数是 0。这两条这里都当作已知。

所以电场的每个分量，在六面墙上不是同一种条件，要正弦、余弦混着乘。可是格点的间隔仍和势箱的一样，只是编号可以取 0。三个编号都不是 0 的，有两种偏振。恰有一个是 0 的只剩一种，有两个是 0 的一种也没有。

再看固体里的声波。它碰到表面，纵波和横波会互相转化，两种波就不能完全分开来数。

把某个频率以下的全数出来，这两处改动的个数，至多大致和表面积、频率的平方成正比。总数大致和体积、频率的三次方成正比。所以盒子处处比波长宽得多时，改动只占极小的一份，可以不管。

结论照旧：光乘 2，固体里的声波按三种方式分别数，再相加。这是定理，这里不证。

### 和以前的结果对一对

第一件，[理想气体的配分函数](lesson:physics.thermal-physics.ideal-gas-partition-function)里，三个方向分开加，得到${Z_1=\frac V{\lambda_{\mathrm{th}}^3}}$，$\lambda_{\mathrm{th}}$是:term[热波长]{id="physics.thermal-physics.thermal-wavelength"}（thermal wavelength）。现在按$k$加一遍。记${\alpha=\frac{\hbar^2}{2m\kB T}}$，

$$
Z_1=\int_0^\infty\frac{Vk^2}{2\pi^2}\,e^{-\alpha k^2}\,\dd k .
$$

$k$很小的一段，$g(k)$不准，为什么也能从 0 积起？盒子处处比热波长宽得多时，积分主要来自$k$和$\frac1{\lambda_{\mathrm{th}}}$同量级的地方，那里式子准得很。$k$很小的一段只占极小的一份，不用管。

分部积分一次，${\int_0^\infty k^2e^{-\alpha k^2}\,\dd k=\frac1{2\alpha}\int_0^\infty e^{-\alpha k^2}\,\dd k}$，右边的[高斯积分](lesson:math.vector-calculus.polar-double-integrals#thm-gaussian)（Gaussian integral）是$\frac12\sqrt{\frac\pi\alpha}$。所以

$$
Z_1=\frac V{8\pi^{3/2}\alpha^{3/2}}=V\Bigl(\frac{m\kB T}{2\pi\hbar^2}\Bigr)^{3/2}=V\Bigl(\frac{2\pi m\kB T}{h^2}\Bigr)^{3/2}=\frac V{\lambda_{\mathrm{th}}^3} .
$$

两条路得到同一个结果。一条先分方向，一条先分能量，加的是同一批状态。

第二件，位置和动量（momentum）都分成小格时，格子该多大？动量的大小是$\hbar k$。动量不超过$\hbar K$的状态，约有

$$
\frac{VK^3}{6\pi^2}=\frac{V\cdot\frac43\pi(\hbar K)^3}{h^3}
$$

个，因为${h=2\pi\hbar}$。分子上，$V$是位置的范围，后面是整个球，朝哪边飞的动量都算在里面。

所以三个方向合起来，位置的体积乘动量的体积，每$h^3$算一个状态。前面只用了球的八分之一，这里却用整个球，为什么？盒子里的驻波沿每个方向都是一来一回两列波，朝八个方向飞的动量合成一个状态。所以整个球里仍是那么多个，每个状态分到的体积是原来的 8 倍。

[玻尔兹曼熵与统计温度](lesson:physics.thermal-physics.statistical-entropy)问过格子该多大，对一个粒子的三维运动，答案就是$h^3$。

## 几何图像

![两幅图画的都是波数平面的第一象限，横轴是 k_x，纵轴是 k_y。左图标着：波数不超过 K 的状态。点排成方格，相邻两点隔 π/L，坐标轴上没有点。以原点为圆心画了半径 K 的四分之一圆，圆里的点涂成蓝色，圆外的是灰色。每个蓝点左下方的小方格都涂了浅色，合起来是阶梯形，整个在圆里，圆弧下边留着一些没有涂到的缝。里面还有一条虚线的四分之一圆，它圈住的地方全涂满了。右图标着：盒子边长加倍，波数在 k 到 k + dk 之间的状态。点的间隔是左图的一半。两条同心的圆弧之间是一条浅色的环带，环带里的点是蓝色](counting-states.svg)

只画了$k_x$、$k_y$两个方向，盒子的这两条边一样长。左：每个点配它左下方的一格。涂色的方格都在圆里，所以格数不会比四分之一圆装得下的多。虚线圆的半径比$K$少一条对角线，里面全涂满，所以也少不了太多。

右：盒子的边长是左边的 2 倍，点的间隔减半，尺子没有变。涂色的环带相当于三维里的薄球壳，球壳里的点数除以$\dd k$，就是$g(k)$。

## 例题

### 例 1　一升氮气有多少个状态可占

一升氮气，$300\,\mathrm K$，1 标准大气压（$101\,325\,\mathrm{Pa}$），装在立方盒子里。能量不超过$\frac32\kB T$的平动状态有多少个，平均每个分子摊到几个？有没有两个分子处在同一个平动状态？一个氮分子的质量取$4.65\times10^{-26}\,\mathrm{kg}$。

**为什么想到这么做**：$\frac32\kB T$是分子的:term[平均平动动能]{id="physics.thermal-physics.mean-translational-kinetic-energy"}（mean translational kinetic energy），常见的分子能量都在它上下。状态累计有多少个，按能量的那条定理直接给出。

**推导**：能量是$\frac32\kB T$时，波数是

$$
k=\frac{\sqrt{3m\kB T}}\hbar\approx2.28\times10^{11}\,\mathrm{m^{-1}} .
$$

盒子的边长是$0.10\,\mathrm m$，$kL$约是$2.3\times10^{10}$，误差不到十亿分之一。所以

$$
\frac{Vk^3}{6\pi^2}\approx2.0\times10^{29} .
$$

分子的个数是${\frac{pV}{\kB T}\approx2.45\times10^{22}}$。平均每个分子摊到约$8.2\times10^6$个状态。

:term[理想气体]{id="physics.thermal-physics.ideal-gas"}（ideal gas）的:term[配分函数]{id="physics.thermal-physics.partition-function"}（partition function）数的是另一个数，格数$\frac V{\lambda_{\mathrm{th}}^3}$约是$1.4\times10^{29}$。这里数到$\frac32\kB T$为止，每个状态都算 1。那里不管能量多高都数，每个只算$e^{-\varepsilon/\kB T}$。两个数量级相同，不必相等。

状态这样宽裕。盯住一个分子，另有分子和它同在一个平动状态的机会，约是一千万分之一。

可是分子有$2.45\times10^{22}$个，机会再小也有许多对碰上。个数乘机会，一对里有两个分子，再除以 2，同一时刻有$10^{15}$对上下。所以不能说「没有两个分子处在同一个状态」。能说的是，这样的分子只占极小的一部分，所以求每个分子的$\frac1N\ln Z$时，除以$N!$靠得住。

### 例 2　教室里的共振

把开头的教室当作六面都是硬墙的长方体盒子，长$8\,\mathrm m$，宽$6.25\,\mathrm m$，高$4\,\mathrm m$。:term[声速]{id="physics.oscillations-waves.speed-of-sound"}取$343\,\mathrm{m/s}$。$440\,\mathrm{Hz}$附近，平均每赫兹有几种驻波？$100\,\mathrm{Hz}$以下一共有几种？

**为什么想到这么做**：空气里的声波只有纵的，乘 1。先看$KL$大不大，再决定能不能用式子。

**推导**：体积是$200\,\mathrm{m^3}$。$440\,\mathrm{Hz}$的波数约是$8.1\,\mathrm{m^{-1}}$，乘上最短的边约是 32。式子大致能用：

$$
g(\nu)=\frac{4\pi\times200\times440^2}{343^3}\,\mathrm{Hz^{-1}}\approx12\,\mathrm{Hz^{-1}} .
$$

也可以把编号从 0 起逐个列出来，算出频率再数。$400$到$480\,\mathrm{Hz}$，平均每赫兹约 13.3 种，式子少算了约一成。

这是平均。$430$到$450\,\mathrm{Hz}$，一赫兹一赫兹地数，少的一段只有 5 种，多的一段有 25 种。开头问的$440$到$441\,\mathrm{Hz}$，正好是 10 种。一赫兹宽的球壳比小方格还薄得多，个数就忽多忽少。

再看$100\,\mathrm{Hz}$以下。把$g(\nu)$从 0 积到$100\,\mathrm{Hz}$，约得 21 种。逐个列出来数，却有 38 种，差了近一半。这时$K$乘最短的边只有 7，式子不能用。

38 种里，三个编号都不是 0 的有 10 种。其余 28 种都在坐标面和坐标轴上，有一两个方向上根本没有起伏。

声音会被墙吸收，每一种驻波都有几赫兹宽。教室里分得最清的，是最低的三种，在 21、27、35 赫兹上下，彼此隔着六七赫兹。再往上，大体上越来越挤，有的还正好重合。例如长是高的 2 倍，只沿长装两个半波的，和只沿高装一个半波的，都约是 43 赫兹。

平常哼歌的音，比最低的三种高得多。到了 100 赫兹上下，平均每赫兹已经有一种左右，每一种又宽几赫兹，常有几种叠在一起。到了$440\,\mathrm{Hz}$，几十种叠在一起，哪一种也突出不了。

浴室小得多。按长 2.5 米、宽 1.8 米、高 2.4 米来数，$150\,\mathrm{Hz}$以下只有 9 种，教室却有 105 种。哼低音时，碰上的往往就是一两种，所以特别响。真实的屋子有门窗、有家具，墙也不全是硬的，这里只是模型。

## 常见误区

- 「:term[态密度]{id="physics.thermal-physics.density-of-states"}大的能量上，粒子就多。」不一定，$g(\varepsilon)$只说有多少个状态可占。粒子有多少，还要乘上每个状态占着的机会。室温的气体里，平动动能是$20\kB T$处的$g(\varepsilon)$，约是$\kB T$处的 4.5 倍，那里却几乎没有分子。
- 「把$g(k)$里的$k$用$\varepsilon$写出来，就是按能量的态密度。」不对，还差一个$\dv k\varepsilon$。直接代，得到的和$\varepsilon$成正比，单位也不对，它仍是每单位波数里的个数。
