---
id: physics.quantum-mechanics.hydrogen-wavefunctions
title: |
  氢原子的波函数
goal: |
  会写出氢原子低能级的波函数，并画出电子的概率分布。
prerequisites: [physics.quantum-mechanics.hydrogen-energy-levels]
minutes: 93
summary: |
  1s 的$|\psi|^2$在质子处最大，电子到质子的距离却最可能是$a_\mu\approx0.053\,\mathrm{nm}$。
status: reviewed
---

## 这一节要回答的问题

玻尔（Niels Bohr）说，氢原子能量最低时，电子在半径约$0.053\,\mathrm{nm}$的圆上绕着质子转。换成:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）来算，$|\psi|^2$最大的地方却正是质子所在的那一点。

那么电子最常在哪里？离质子多远？

## 讲解

### 只差一个常数

[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)已经把:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）写成了$\frac urY_l^m$。$u$也解出来了，只差前面的常数。这一节先给最低的两个:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）补上常数，写出完整的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function），再看电子在哪里。

模型照旧。质子当作一个点，只算静电吸引，不计:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）和相对论的修正。$r$是电子到质子的距离，$\mu$是两者的约化质量（reduced mass）。

长度的单位也照旧用$a_\mu$。把质子当作不动时，它就是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）$a_0$。两者只差约两千分之一，取三位有效数字都是$0.0529\,\mathrm{nm}$。这一节的式子里一律写$a_\mu$。

记${R_{nl}=\frac ur}$，它是定态里只和$r$有关的那一半。$n$是:term[主量子数]{id="physics.quantum-mechanics.principal-quantum-number"}（principal quantum number），$l$是:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}（azimuthal quantum number）。$|Y_l^m|^2$对所有方向的积分已经是 1，所以:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）只剩一个条件：${\int_0^\infty|u|^2\,\dd r=1}$。

有一个积分要反复用。$k$是 0 或正整数，${b>0}$时，

$$
\int_0^\infty r^ke^{-br}\,\dd r=\frac{k!}{b^{k+1}} .
$$

它靠[分部积分](lesson:math.calculus.integration-by-parts#thm-parts-definite)（integration by parts）一步步得到。${k\ge1}$时，每做一次，$k$就降 1，前面多出一个$\frac kb$，两头的项都是 0。降到${k=0}$，剩下的积分是$\frac1b$。

::anchor{id="thm-hydrogen-radial-functions"}
**定理（氢原子前两个能级的径向波函数）**　设${\psi_{nlm}=R_{nl}(r)Y_l^m}$是氢原子归一化的定态，质子当作点电荷，不计自旋和相对论的修正，${a_\mu=\frac{4\pi\varepsilon_0\hbar^2}{\mu e^2}}$。不计常数相位，${R_{10}=\frac2{a_\mu^{3/2}}\,e^{-r/a_\mu}}$，${R_{20}=\frac1{\sqrt2\,a_\mu^{3/2}}\Bigl(1-\frac r{2a_\mu}\Bigr)e^{-r/(2a_\mu)}}$，${R_{21}=\frac1{2\sqrt6\,a_\mu^{3/2}}\,\frac r{a_\mu}\,e^{-r/(2a_\mu)}}$。

:::proof
**证明**：[能级的定理](lesson:physics.quantum-mechanics.hydrogen-energy-levels#thm-hydrogen-levels)说，取定$n$、$l$，$u$不计常数倍只有一个。那一节的表里，1s 的是$re^{-r/a_\mu}$。2s 的是$r\bigl(1-\frac r{2a_\mu}\bigr)e^{-r/(2a_\mu)}$，2p 的是$r^2e^{-r/(2a_\mu)}$。平方以后积分：

$$
\int_0^\infty r^2e^{-2r/a_\mu}\,\dd r=\frac{2!\,a_\mu^3}{2^3}=\frac{a_\mu^3}4,
$$

$$
\int_0^\infty\Bigl(r^2-\frac{r^3}{a_\mu}+\frac{r^4}{4a_\mu^2}\Bigr)e^{-r/a_\mu}\,\dd r=(2-6+6)\,a_\mu^3=2a_\mu^3,
$$

$$
\int_0^\infty r^4e^{-r/a_\mu}\,\dd r=4!\,a_\mu^5=24a_\mu^5 .
$$

各除以积分的平方根，再除以$r$，就是三个$R_{nl}$。
:::

读法：每个$R_{nl}$都由三样东西相乘。$r^l$管它在原点附近怎样起头，多项式（polynomial）管它变不变号，指数管它在远处收得多快。

2s、2p 的尾巴是$e^{-r/(2a_\mu)}$，长度是 1s 的$e^{-r/a_\mu}$的 2 倍，所以铺得开。

乘上[球谐函数](lesson:math.pde.spherical-harmonics#def-spherical-harmonic)（spherical harmonic），就得到完整的波函数。用${r\cos\theta=z}$，${r\sin\theta\,e^{\pm i\varphi}=x\pm iy}$，它们写成：

| 状态 | $m$ | $\psi_{nlm}$ |
| --- | --- | --- |
| 1s | 0 | ${\frac1{\sqrt{\pi a_\mu^3}}\,e^{-r/a_\mu}}$ |
| 2s | 0 | ${\frac1{\sqrt{8\pi a_\mu^3}}\Bigl(1-\frac r{2a_\mu}\Bigr)e^{-r/(2a_\mu)}}$ |
| 2p | 0 | ${\frac1{\sqrt{32\pi a_\mu^5}}\;z\,e^{-r/(2a_\mu)}}$ |
| 2p | ${\pm1}$ | ${\mp\frac1{\sqrt{64\pi a_\mu^5}}\,(x\pm iy)\,e^{-r/(2a_\mu)}}$ |

$n$更大的，照那一节的递推式写出多项式，再同样归一化就行。查书时会遇到它们的一个名字。

::anchor{id="def-laguerre-polynomials"}
把$R_{nl}$里的$r^l$和$e^{-r/(na_\mu)}$剥掉，剩下的$n-l-1$次多项式，不计常数倍，叫作连带拉盖尔多项式（associated Laguerre polynomial），记作$L_{n-l-1}^{2l+1}$，自变量取$\frac{2r}{na_\mu}$。

为什么要知道它：现成的表和软件都按它列。读法：下标是次数，上标跟着$l$走。例如照通行的写法，${L_1^1(x)=2-x}$。取${x=\frac r{a_\mu}}$，它就是 2s 里$1-\frac r{2a_\mu}$的两倍。

边界情况有两个。能级那一节的${\rho=\frac r{na_\mu}}$只有这个自变量的一半，对照公式时别混。前面的常数各本书取法也不同，用以前先拿归一化查一遍。

### 离质子多远

先看 1s。由上面的表，

$$
|\psi_{100}|^2=\frac1{\pi a_\mu^3}\,e^{-2r/a_\mu} .
$$

它在${r=0}$处最大，往外一路变小。拿一个很小的盒子去等电子，放在质子那里，等到的机会最大。搬到离质子$a_\mu$的地方，机会只剩$e^{-2}$，约 14%。

可是「离质子多远」问的不是这个。到质子的距离是$r$的点，不止一个，它们铺满一整张球面。

半径$r$、厚$\dd r$的一层薄球壳，体积约是$4\pi r^2\,\dd r$。这是把[球坐标的体积元](lesson:math.vector-calculus.cylindrical-spherical#thm-spherical)（volume element）对两个角积分得到的。壳越大，装得下的小盒子越多。

所以有两个因素相争。往外走，每个小盒子的机会变小，盒子的个数却变多。把两者乘起来，才是距离的规律。

::anchor{id="def-radial-probability-density"}
设粒子的状态是:term[归一化]{id="physics.quantum-mechanics.normalization"}的$\psi$，$r$是它到中心的距离。函数${D(r)=r^2\int_0^{2\pi}\!\!\int_0^\pi|\psi|^2\sin\theta\,\dd\theta\,\dd\varphi}$叫作:term[径向概率密度]{id="physics.quantum-mechanics.radial-probability-density"}（radial probability density）。距离落在$r_1$和$r_2$之间的概率是${\int_{r_1}^{r_2}D\,\dd r}$。状态是$\frac urY_l^m$时，${D=|u|^2=r^2|R_{nl}|^2}$。

读法：$D(r)\,\dd r$是粒子在那一层薄球壳里的机会，不管它在哪个方向。

[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)里已经见过它，那里把$u$叫作「距离的:term[波函数]{id="physics.quantum-mechanics.wave-function"}」。这里给$|u|^2$起了名字。

为什么乘$r^2$：$|\psi|^2$是每单位体积的机会，$D$是每单位距离的机会。从体积换到距离，要乘上球面的面积。

边界情况有三条：

- 状态和方向无关时，${D=4\pi r^2|\psi|^2}$。和方向有关时，同一张球面上$|\psi|^2$各处不同，要先取平均。
- $|\psi|^2$在质子附近有界，所以${D(0)=0}$。这只因为${r=0}$处的球面缩成了一点，不是说电子不到质子那里去。
- 两者的单位不同，$|\psi|^2$是每立方米，$D$是每米，大小不能直接比。

### 基态：两种「最多」

::anchor{id="def-most-probable-radius"}
使$D(r)$取最大值的$r$，叫作这个状态的最概然半径（most probable radius）。

读法：取许多同样状态的原子，各测一次距离。同样厚的球壳里，这个半径上的一层收到的次数最多。

为什么要它：$D$铺在很宽的一段上，要有一个数说出它大致在哪里。边界情况：它不是平均距离，也不是「一半机会在里面」的那个半径。下面就看到，1s 的平均距离要大一半。

::anchor{id="thm-ground-state-radius"}
**定理**　设氢原子处在:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）1s，质子当作点电荷，不计:term[自旋]{id="physics.quantum-mechanics.spin"}和相对论的修正。那么${D(r)=\frac{4r^2}{a_\mu^3}\,e^{-2r/a_\mu}}$。（1）$D$只在${r=a_\mu}$处取最大值。（2）${\expval r=\frac32a_\mu}$，${\expval{r^2}=3a_\mu^2}$，$r$的标准差（standard deviation）是${\sigma_r=\frac{\sqrt3}2a_\mu}$。

:::proof
**证明**：${D=r^2R_{10}^2}$，代入$R_{10}$就是上面的式子。

（1）求导，

$$
D'(r)=\frac{8r}{a_\mu^3}\Bigl(1-\frac r{a_\mu}\Bigr)e^{-2r/a_\mu} .
$$

${0<r<a_\mu}$时它是正的，${r>a_\mu}$时是负的。所以$D$先升后降，最大值只在${r=a_\mu}$处。

（2）距离是一个随机变量（random variable），概率密度是$D$。:term[期望值]{id="physics.quantum-mechanics.expectation-value"}（expectation value）照[定义](lesson:math.probability.continuous-distributions#def-continuous-expectation)来算：

$$
\expval r=\frac4{a_\mu^3}\int_0^\infty r^3e^{-2r/a_\mu}\,\dd r=\frac4{a_\mu^3}\cdot\frac{3!\,a_\mu^4}{2^4}=\frac32a_\mu ,
$$

$$
\expval{r^2}=\frac4{a_\mu^3}\int_0^\infty r^4e^{-2r/a_\mu}\,\dd r=\frac4{a_\mu^3}\cdot\frac{4!\,a_\mu^5}{2^5}=3a_\mu^2 .
$$

${\sigma_r^2=\expval{r^2}-\expval r^2=\frac34a_\mu^2}$，开平方就是结论。
:::

读法：距离最可能在$0.053\,\mathrm{nm}$上下，平均却是$0.079\,\mathrm{nm}$。右边有一条长尾巴，少数很远的次数把平均拉大了。

开头的问题可以回答了。「最常在哪里」有两种问法，答案不同，两个都对。

- 问哪一点附近最密，每单位体积来比：质子那里最密。
- 问离质子多远，每单位距离来比：离质子$a_\mu$的那一层最多。

拿数来看。边长$0.001\,\mathrm{nm}$的小盒子，放在质子处，电子在里面的机会约是$2.2\times10^{-6}$。放在别处，还不到这么多。

离质子$a_\mu$的地方，取厚$0.001\,\mathrm{nm}$的一层球壳。里面装得下约三万五千个这样的小盒子。每个的机会少一些，合起来却约有 1%。

### 没有轨道，剩下什么

玻尔的半径没有白算。${n=1}$的轨道半径，正是 1s 的最概然半径。变了的是它的意思。

- 距离不是一个定数。1s 的$\sigma_r$约是$\expval r$的 58%，散布和自己差不多大。在玻尔那里，散布是 0。
- 1s 里没有东西在转。$\psi$可以取成实函数，:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）处处是 0。

[物质波](lesson:physics.quantum-mechanics.matter-waves)那一节画过一幅图，电子的波绕着圆轨道，一圈正好$n$个波长。那里说，这只是一幅图像，电子并不沿轨道走。现在可以说清楚了。

正确的$\psi$里，还留着一点相像的东西，就是$e^{im\varphi}$。绕$z$轴走一圈，相位正好转$|m|$圈，首尾接得上。

可是$|m|$最多是$n-1$，不是$n$。1s 里它是 0，一圈也没有转。这个波也不在一条线上，它铺满了整个空间。

「不沿轨道走」是说：一个状态给出的只有$\psi$。由$\psi$算得出每次测位置，各种结果的机会有多大。算不出电子此刻在哪里、下一刻经过哪里。照这套理论，这样的一条路线根本没有，不是有而我们还没查出来。

轨道的样子也不是全无来历。${l=n-1}$的状态，$D$只有一个峰，正好在玻尔的半径$n^2a_\mu$上。$n$越大，这个峰相对来说越窄。它和玻尔的图像究竟有多像，见第 5 题。

### 电子云和原子轨道

三维的$|\psi|^2$画不成一条曲线，常用点的疏密来画。

::anchor{id="def-electron-cloud"}
用点的疏密或颜色的浓淡，把电子的概率密度$|\psi|^2$画出来，这样的图叫作:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}（electron cloud）。$|\psi|^2$在空间里的这种分布，也叫电子云。

读法：设想有许多同样状态的原子，每个只测一次电子的位置，把结果点在同一张图上。点密的地方，就是机会大的地方。

为什么不画成一颗小球：:term[波函数]{id="physics.quantum-mechanics.wave-function"}说不出电子在哪一点，只说得出各处的机会。

边界情况有两条：

- 云里的每一点都是一整个电子的落点。一个电子只给一个点，不是一团碎片。
- $|\psi|^2$在远处趋于 0，却没有一个半径，出了它就处处是 0。所以云没有边。化学书里外形清楚的哑铃，一般是一张等值面（isosurface），里面圈住九成左右的机会。

$\psi$本身也有一个名字。

::anchor{id="def-atomic-orbital"}
把原子里的一个电子看作在一个:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）里运动，它的三维:term[定态]{id="physics.quantum-mechanics.stationary-state"}的波函数$\psi(\vb r)$叫作:term[原子轨道]{id="physics.quantum-mechanics.atomic-orbital"}（atomic orbital）。

读法：1s 轨道、2p 轨道，说的就是状态$\psi_{100}$和${n=2}$、${l=1}$的那些状态。

为什么另起名字：1932 年，马利肯（Robert Mulliken）把单个电子的波函数叫作 orbital，和行星轨道的 orbit 分开。中文都译成「轨道」，容易误会。原子轨道是一个函数，不是一条路线。

边界情况有两条：

- 能量相同的几个原子轨道组合起来，[仍是定态](lesson:physics.quantum-mechanics.three-dimensional-box#thm-same-energy-combination)，照定义也是原子轨道。1s 加 2p 能量不同，不是定态，就不算。
- 原子里有好几个电子时，它们互相排斥，一个电子的势能并不真的只看$r$。这时原子轨道是近似，见[多电子原子与元素周期表](lesson:physics.quantum-mechanics.atoms)。

### 三个 2p

2p 有三个状态，${m=0}$、1、$-1$。表里${m=0}$的正比于$z$，:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}沿$z$轴上下各有一瓣。

${m=\pm1}$的正比于$x\pm iy$，模的平方正比于$x^2+y^2$。绕着$z$轴转，它处处一样，所以电子云是套在$z$轴上的一个环，两个状态的环还一模一样。

化学书上却画着三个哑铃，分别沿$x$、$y$、$z$轴。哪一种对？

::anchor{id="def-real-p-orbitals"}
设${\psi_{21m}=R_{21}Y_1^m}$是氢原子:term[归一化]{id="physics.quantum-mechanics.normalization"}的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，$R_{21}$取正实数，$Y_1^m$的相位照[球谐函数的定义](lesson:math.pde.spherical-harmonics#def-spherical-harmonic)，也就是$Y_1^{\pm1}$等于${\mp\frac{x\pm iy}r}$乘一个正数。记${p_z=\psi_{210}}$，${p_x=\frac1{\sqrt2}\bigl(\psi_{2,1,-1}-\psi_{2,1,1}\bigr)}$，${p_y=\frac i{\sqrt2}\bigl(\psi_{2,1,-1}+\psi_{2,1,1}\bigr)}$。这三个叫作实的 2p 轨道（real 2p orbitals）。

把表里的式子代进去，得

$$
p_x=\frac{x}{\sqrt{32\pi a_\mu^5}}\,e^{-r/(2a_\mu)},\qquad
p_y=\frac{y}{\sqrt{32\pi a_\mu^5}}\,e^{-r/(2a_\mu)} .
$$

它们和$p_z$的式子一样，只是坐标$z$换成了另外两个。所以是同一个哑铃，换了方向。

为什么可以这样组合：三个状态的能量都是$E_2$，组合以后仍是定态。系数里的$\frac1{\sqrt2}$使它们仍旧归一化。

读法：躺倒的两个哑铃里，${m=\pm1}$的两个状态各占一半，所以没有确定的$m$。三个哑铃里，只有$p_z$有确定的$m$，它是 0。

两种画法都对。一种是「一个哑铃、两个环」，每个都有确定的$m$。一种是「三个哑铃」，每个都是实函数。它们张成同一批状态，任何一组都能由另一组组合出来。

边界情况：没有外界的影响时，哪一组也不比另一组特殊。原子挨着别的原子时，旁边的原子定下了方向，用哑铃方便。这也是化学书爱画哑铃的原因。

### 节面

2s 的$1-\frac r{2a_\mu}$在${r=2a_\mu}$处是 0。在三维里，这是一整张球面，上面的$|\psi|^2$处处是 0。

::anchor{id="def-nodal-surface"}
设氢原子的:term[定态]{id="physics.quantum-mechanics.stationary-state"}$\psi$已经取成实函数。使${\psi=0}$的点连成的曲面，叫作它的节面（nodal surface）。

读法：节面两侧，$\psi$的正负相反。它是一维的:term[节点]{id="physics.quantum-mechanics.node"}（node）在三维里的样子。

为什么要取实函数：$e^{im\varphi}$的模处处是 1，不会是 0。${m\ne0}$时，直接拿复的$\frac urY_l^m$来数，过$z$轴的平面一张也没有。这样就少数了$|m|$张。例如${m=1}$的 2p，只在$z$轴这一条线上是 0，它一个节面也没有。

::anchor{id="thm-nodal-surfaces"}
**定理**　质子当作点电荷。设氢原子的定态是$\frac{u(r)}r$乘上$Y_l^m$的实部或虚部，不恒为零，:term[主量子数]{id="physics.quantum-mechanics.principal-quantum-number"}是$n$。它的节面有三种：以质子为心的球面，$n-l-1$个；$\theta$等于定值的面，$l-|m|$个；过$z$轴的平面，$|m|$个。一共$n-1$个，彼此不同。

:::proof
**证明思路**：$\psi$是三个函数的乘积，每个只看一个球坐标。哪一个因子是 0，$\psi$就是 0。

- $u$在${r>0}$处有$n-l-1$个节点，这是由[主量子数的定义](lesson:physics.quantum-mechanics.hydrogen-energy-levels#def-principal-quantum-number)来的。每个节点对应一张球面。
- $\theta$的因子是$P_l^{|m|}(\cos\theta)$。它在两极之间恰有$l-|m|$个零点，见[连带勒让德函数](lesson:math.pde.associated-legendre)第 6 题（2）。每个零点对应一个$\theta$。${\theta=\frac\pi2}$时，这张面是平面${z=0}$，别的是锥面。
- $\varphi$的因子是$\cos m\varphi$或$\sin m\varphi$。绕一圈有$2|m|$个零点，两两相对，拼成$|m|$张平面。

加起来是${(n-l-1)+(l-|m|)+|m|=n-1}$。
:::

读法：同一个$n$，节面的总数一样，只是分法不同。2s 把唯一的一张用在球面上，三个哑铃各用在一张平面上。

边界情况：1s 没有节面，处处同号。${l\ge1}$时，$\psi$在${r=0}$处也是 0。那只是一个点，不另算。

### 电子在质子里面的机会

质子不是一个点，半径约$0.84\,\mathrm{fm}$。[原子光谱与玻尔模型](lesson:physics.quantum-mechanics.bohr-model)第 6 题（3）说，绕核的粒子有一定的机会出现在质子内部。这个机会，大致和玻尔算出的距离的立方成反比。现在来看为什么。

::anchor{id="thm-inside-nucleus"}
**定理**　设氢原子的:term[定态]{id="physics.quantum-mechanics.stationary-state"}是:term[归一化]{id="physics.quantum-mechanics.normalization"}的${\psi=\frac{u(r)}rY_l^m}$，质子当作点电荷。电子到质子的距离小于$b$的概率记作$P(b)$，取定状态，让${b\to0}$。（1）${l=0}$时，${\psi(0)\ne0}$，$P(b)$和${\frac{4\pi}3b^3|\psi(0)|^2}$之比趋于 1。（2）${l\ge1}$时，${\psi(0)=0}$，$P(b)$和$b^{2l+3}$之比趋于一个正数。

:::proof
**证明**：由[原点附近的定理](lesson:physics.quantum-mechanics.central-potentials#thm-near-origin)，${u=Cr^{l+1}(1+c_1r+\cdots)}$，${C\ne0}$。所以$\psi$在原点附近像$r^l$。${l=0}$时它趋于一个不为 0 的数，${l\ge1}$时趋于 0。

再看概率，${P(b)=\int_0^b|u|^2\,\dd r}$。${r\to0}$时，被积函数和$|C|^2r^{2l+2}$之比趋于 1。积分以后，$P(b)$和$\frac{|C|^2b^{2l+3}}{2l+3}$之比也趋于 1。这就是（2）。

${l=0}$时，${|\psi(0)|^2=\frac{|C|^2}{4\pi}}$，代进去就是（1）。
:::

读法：小球很小，里面的$|\psi|^2$几乎是常数。概率就是「密度乘体积」。只有 s 状态在质子那里有密度，别的状态到了质子跟前都要让开。

1s 的${|\psi(0)|^2=\frac1{\pi a_\mu^3}}$，所以${b\ll a_\mu}$时，

$$
P(b)\approx\frac43\Bigl(\frac b{a_\mu}\Bigr)^3 .
$$

立方就是这样来的。原子缩小到十分之一，$\psi$就挤进千分之一的体积里去，质子处的密度是原来的一千倍。

代进质子的半径，约是$5\times10^{-15}$。:term[基态]{id="physics.quantum-mechanics.ground-state"}的电子，两百万亿次里才有一次在质子里面被找到。

$\mu$子氢（muonic hydrogen）里，绕着质子的是重得多的$\mu$子。$a_\mu$的下标仍指约化质量，和$\mu$子的名字无关。那道题算出，这时的$a_\mu$只有约$285\,\mathrm{fm}$，约是普通氢原子的$\frac1{186}$。质子还是那么大，机会就成了普通氢原子的约 640 万倍。

这里略去了两样。${e^{-2r/a_\mu}}$当成了 1，相对误差约$\frac{3b}{2a_\mu}$。质子又不是点电荷，里面的吸引弱一些，$\psi$会稍稍改变，相对的改动也约是$\frac b{a_\mu}$。普通氢原子里它们只有十万分之几，$\mu$子氢里也不到百分之一。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 5], y: [0, 1.05] }
functions:
  - expr: "exp(-2*x)"
    label: |
      $|\psi|^2$，以质子处的值为 1
  - expr: "4*x^2*exp(-2*x)"
    label: |
      $D$，以$\frac1{a_\mu}$为单位
:::

这是 1s。横轴是$r$，以$a_\mu$为单位，图上写作 x，纵轴写作 y。

一条在质子处最高，一路往下。另一条从 0 起头，在${r=a_\mu}$处最高。它们单位不同，高矮不能互相比，只看各自的形状。

:::anim{component="function-plot"}
range: { x: [0, 14], y: [0, 0.6] }
functions:
  - expr: "4*x^2*exp(-2*x)"
    label: |
      1s 的$D$
  - expr: "x^2*(1 - x/2)^2*exp(-x)/2"
    label: |
      2s 的$D$
  - expr: "x^4*exp(-x)/24"
    label: |
      2p 的$D$
:::

三条曲线下的面积都是 1，横轴、纵轴的单位和上一幅的$D$一样。${n=2}$的两条矮而宽，伸到远得多的地方。2s 分成里外两块，中间在${r=2a_\mu}$处碰到 0，那就是球形的节面。2p 只有一个峰。

![四个方框，里面是撒的点，每框是过质子、含 z 轴的截面，质子在正中，z 轴朝上。左上 1s，点聚成一团，正中最密，往外越来越稀，下面的短线标着 1 个 a_μ。右上 2s，正中一小团很密，外面隔着一圈空白，再外面是一个宽而稀的圆环，短线标着 5 个 a_μ。左下 2p、m 等于 0，上下各一瓣，中间隔着一条水平的空带，短线标着 5 个 a_μ。右下 3d、m 等于 0，上下两瓣较密，左右两边各有一小片较稀的点，之间是空的，短线标着 10 个 a_μ](clouds.svg)

这四幅是:term[电子云]{id="physics.quantum-mechanics.electron-cloud"}的截面，不是照片。点用随机数撒，疏密照截面上的$|\psi|^2$算，每幅 1500 个。各幅的比例尺不同，看右下角的短线，1s 其实最小。

3d 的式子是$\bigl(3z^2-r^2\bigr)e^{-r/(3a_\mu)}$乘一个常数。它的两张节面都是锥面，在图上看是交叉的两条直线。左右那两小片是同一个环被切开的样子。

截面和整个空间的投影不同。投影会把前后的点叠在一起，2s 里那一圈空白就看不清了。又因为只切了薄薄一片，图上点的多少不能直接当作$D$。

![三个方框，每框是过质子、垂直于 z 轴的截面，z 轴朝着读者，x 轴朝右，y 轴朝上。左框标着 2p、m 等于 1 或负 1，点围成一个圆环，各个方向一样，正中很稀。中框标着 2p 下标 x，左右各一瓣，中间一条竖直的空带。右框标着 2p 下标 y，上下各一瓣，中间一条水平的空带。右下角的短线标着 5 个 a_μ](top-view.svg)

这是从$z$轴上方往下看${z=0}$的截面，每幅 1200 个点，撒法和上一幅一样。左边是有确定$m$的状态，是一个环。右边两个是它们组合出来的$p_x$、$p_y$，是哑铃。同一个:term[能级]{id="physics.quantum-mechanics.energy-level"}，挑的那一组状态不同，云的样子就不同。

## 例题

### 例 1　原子有没有边

氢原子的能量是$-13.6\,\mathrm{eV}$。照经典力学，这样的电子最远能到离质子多远？量子力学里，1s 的电子在这个距离以外的概率是多少？

**为什么想到这么做**：经典的电子动能不能是负的，走到势能等于总能量的地方就得回头。这个距离由能量定。概率要用距离的密度$D$，从那里积到无穷远。

**推导**：势能写成${V=-\frac{\hbar^2}{\mu a_\mu r}}$，能量是${E_1=-\frac{\hbar^2}{2\mu a_\mu^2}}$。两者相等时，${r=2a_\mu}$，约$0.106\,\mathrm{nm}$。

再算概率。令${s=\frac{2r}{a_\mu}}$，${r=2a_\mu}$对应${s=4}$。

$$
\int_{2a_\mu}^\infty\frac{4r^2}{a_\mu^3}\,e^{-2r/a_\mu}\,\dd r=\frac12\int_4^\infty s^2e^{-s}\,\dd s .
$$

$s^2e^{-s}$的原函数是${-(s^2+2s+2)e^{-s}}$，所以

$$
\frac12\,(16+8+2)\,e^{-4}=13e^{-4}\approx0.238 .
$$

每测 100 个这样的原子，约有 24 次在经典电子到不了的地方找到它。这不是稀罕事。

是不是测到了负的动能？没有。能量确定的是测量以前的状态，它没有确定的位置。把位置测准，状态就变了，能量也不再确定。

所以原子没有一条清楚的边。要圈住九成的机会，照同样的办法算，半径得取约$2.66a_\mu$，也就是$0.14\,\mathrm{nm}$。说氢原子「有多大」，先要讲好用的是哪一种量法。

### 例 2　钻得进去，就离得近吗

[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)例 2 说，钠的:term[能级]{id="physics.quantum-mechanics.energy-level"}按$l$分开，是因为$l$小的状态钻得进内层。那么$l$小的状态，本来就离原子核近吗？

先拿氢的 2s 和 2p 来查，它们能量相同，比的只是形状。两个状态的$D$在哪里最大？平均距离各是多少？最后再回到钠。

**为什么想到这么做**：「钻得进去」说的是离核很近的一小块。「离得近」说的是全体的平均。这是两件事，有了$D$都算得出来。

**推导**：先看 2s，${D=u^2}$，$u$正比于$\bigl(r-\frac{r^2}{2a_\mu}\bigr)e^{-r/(2a_\mu)}$。${u=0}$处$D$最小，峰在${u'=0}$处。求导，去掉不为 0 的因子，得

$$
1-\frac{3r}{2a_\mu}+\frac{r^2}{4a_\mu^2}=0,\qquad r=(3\pm\sqrt5)\,a_\mu .
$$

两个峰约在$0.76a_\mu$和$5.24a_\mu$。把$R_{20}$代进去，高度约是$\frac{0.052}{a_\mu}$和$\frac{0.191}{a_\mu}$。外面的高得多，最概然半径是$5.24a_\mu$。

再看 2p，$u$正比于$r^2e^{-r/(2a_\mu)}$。${u'=0}$给出${r=4a_\mu}$，只有这一个峰。它正是玻尔第二条轨道的半径。

平均距离用$D$来积分：

$$
\expval r_{2\mathrm s}=\frac1{2a_\mu^3}\int_0^\infty\Bigl(r^3-\frac{r^4}{a_\mu}+\frac{r^5}{4a_\mu^2}\Bigr)e^{-r/a_\mu}\,\dd r=\frac{6-24+30}2\,a_\mu=6a_\mu ,
$$

$$
\expval r_{2\mathrm p}=\frac1{24a_\mu^5}\int_0^\infty r^5e^{-r/a_\mu}\,\dd r=5a_\mu .
$$

2s 平均反而更远，$0.32\,\mathrm{nm}$对$0.26\,\mathrm{nm}$。它把概率分成里外两份。里面的一小份贴近原子核，外面的大份比 2p 还靠外。

所以「钻得进去」不等于「离得近」。氢的这两个状态能量相同，2s 钻得进去，平均却更远。

钠里又不同。内层里吸引强得多，去得少也很要紧。3s 去得比 3p、3d 多，能量就低得多。[尾巴的长短和能量连在一起](lesson:physics.quantum-mechanics.hydrogen-energy-levels#thm-hydrogen-levels)：能量低，尾巴就短，整个状态跟着收拢。

本站用近似的势能算过，3s、3p、3d 的平均距离约是 0.2、0.3、0.55 nm。这三个状态里，$l$小的倒是近了。

先后要分清。3s 不是因为离得近，能量才低。是钻得进去使能量变低，能量低了，才收得拢。

## 常见误区

- 「节面上的概率是 0，电子就过不去，2s 的电子只能一直待在里面或者外面。」这句话默认电子有一条路线，要从里面走到外面。可是状态给出的只有$\psi$，它同时铺在两边：许多同样的 2s 原子各测一次，有的在里面，有的在外面。节面也不是一堵墙，那里的势能没有什么特别。

  再说，任何一张没有厚度的面，电子正好落在上面的概率都是 0。1s 里随便画一张球面也是这样，没有谁因此说电子过不去。
- 「2p 的电子沿着 8 字形绕圈。」哑铃是机会大的地方的形状，不是路线。$p_z$的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是实函数，:term[概率流]{id="physics.quantum-mechanics.probability-current"}处处是 0，什么也没有在绕。
