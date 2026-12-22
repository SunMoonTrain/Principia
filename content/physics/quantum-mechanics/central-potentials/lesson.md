---
id: physics.quantum-mechanics.central-potentials
title: |
  中心势与径向方程
goal: |
  会在球坐标下分离变量，把中心势问题化成径向方程和球谐函数。
prerequisites: [physics.quantum-mechanics.bound-states, physics.quantum-mechanics.three-dimensional-box, math.pde.spherical-harmonics, math.ode.frobenius]
minutes: 105
summary: |
  中心势的定态可取${\psi=\frac urY_l^m}$，$u$满足带离心项的一维方程，${u(0)=0}$。
status: reviewed
---

## 这一节要回答的问题

把一个电子射进液氦，它会把四周的氦原子推开，给自己撑出一个直径约$4\,\mathrm{nm}$的空泡，住在里面。这叫电子泡（electron bubble）。

泡是圆的。可是电子在里面的状态，有的圆，有的像两瓣的花生。圆的势里，怎么会有不圆的状态？这些状态又为什么要用三个数来编号？

## 讲解

### 只看离中心多远的势能

氦原子会排斥外来的电子。对泡里的电子，四周的液体像一堵墙。墙在哪里，只看离泡心多远，不看是哪个方向。

原子核对电子的吸引也是这样，势能只和距离有关。

::anchor{id="def-central-potential"}
设粒子的势能取实数值，不随时间变，而且只和它到原点的距离$r$有关，写成$V(r)$。这样的势能叫作:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）。

读法：在以原点为心的球面上随便走，势能不变。

为什么单独讲它：:term[三维势箱]{id="physics.quantum-mechanics.three-dimensional-box"}（three-dimensional box）里，每面墙只和一个直角坐标有关，方程能拆成三个方向。$V(r)$里的${r=\sqrt{x^2+y^2+z^2}}$把三个坐标缠在一起，那样拆不开。改用球坐标，$V$又只含一个坐标了。

边界情况有三个：

- 墙也可以算进来。里面${V=0}$，从半径$a$起往外${V=+\infty}$，这叫无限深球形势阱。
- 立方盒子不算。从中心出发，朝着面走和朝着棱走，碰到墙的距离不同。
- 一个电子受两个原子核吸引，也不算。找不到一个点，使势能只和到它的距离有关。

从这里起，粒子的质量写$\mu$，把$m$留给后面的一个整数。写$\mu$还有一个理由。两个粒子的势能只看它们的距离时，[经典力学](lesson:physics.newtonian-mechanics.two-body-problem#def-reduced-mass)把相对运动化成一个粒子的运动，质量换成约化质量（reduced mass）$\mu$。量子力学里照样能化，见第 5 题。

### 在球坐标里分开

[球坐标](lesson:math.vector-calculus.cylindrical-spherical#def-spherical)（spherical coordinates）写成$(r,\theta,\varphi)$。$\theta$从$z$轴正方向量起，$\varphi$绕着这根轴转。[拉普拉斯算子](lesson:math.pde.associated-legendre#def-spherical-laplacian)（Laplacian）拆成两份：

$$
\lap\psi=\frac1{r^2}\pdv{}r\Bigl(r^2\pdv\psi r\Bigr)+\frac1{r^2}\Delta_S\psi .
$$

$\Delta_S$只对$\theta$、$\varphi$求导，叫作球面拉普拉斯算子（spherical Laplacian）。

照[分离变量法](lesson:math.pde.separation-of-variables#def-separation-of-variables)（separation of variables），先找写成乘积的解，设${\psi=R(r)\,Y(\theta,\varphi)}$。把它代进:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state）的方程${-\frac{\hbar^2}{2\mu}\lap\psi+V\psi=E\psi}$。在乘积不为 0 的地方，两边乘上$-\frac{2\mu r^2}{\hbar^2RY}$，移项得

$$
\frac{(r^2R')'}R-\frac{2\mu r^2}{\hbar^2}(V-E)=-\frac{\Delta_SY}Y .
$$

左边只含$r$，右边只含方向。单独挪动$r$，右边不变，左边也就不变。所以两边是同一个常数，记作$\lambda$。

右边成了${\Delta_SY=-\lambda Y}$，里面没有$V$，也没有$E$。所以不论是哪一个:term[中心势]{id="physics.quantum-mechanics.central-potential"}，方向这一半都一样。

这个方程已经解过。再把$Y$拆成$\theta$的函数乘$\varphi$的函数。绕$z$轴一圈要接得上，在两极又要有界。[符合的解](lesson:math.pde.associated-legendre#thm-associated-solution)只在${\lambda=l(l+1)}$时有，$l$是${0,1,2,\dots}$。

把它们:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），就是[球谐函数](lesson:math.pde.spherical-harmonics#def-spherical-harmonic)（spherical harmonic）$Y_l^m$。整数$m$从$-l$取到$l$。

::anchor{id="def-angular-quantum-numbers"}
设中心势里的一个定态能写成${\psi=R(r)\,Y_l^m(\theta,\varphi)}$，$Y_l^m$是球谐函数。${l=0,1,2,\dots}$叫作它的:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}（azimuthal quantum number）。整数$m$满足${-l\le m\le l}$，叫作它的:term[磁量子数]{id="physics.quantum-mechanics.magnetic-quantum-number"}（magnetic quantum number）。

读法：$l$说的是$\psi$随方向起伏得有多密，$l$越大，起伏越密。$m$说的是绕$z$轴走一圈，$\psi$的相位转几圈，正负号管往哪边转。

它们为什么是整数，可以说得很具体：

- 先看$m$。$\varphi$加上$2\pi$，回到同一个点，$e^{im\varphi}$就要回到原来的值。
- 再看$l$。换成别的数，$\theta$方向的解总会在某一极冲到无穷大。

两条都和$V$无关。

这样编号，是因为角向的函数由这两个数定死。把$V$换掉，要重解的只有$R$。

名字里的「磁」，说的是加上磁场以后，$m$不同的状态能量会分开，见[塞曼效应](lesson:physics.quantum-mechanics.zeeman-effect)。以后会看到，$l$和$m$还管着角动量的大小和它在$z$轴上的分量，见[角动量算符](lesson:physics.quantum-mechanics.angular-momentum)。这里用不到。

边界情况有三个：

- ${l=0}$时只有${m=0}$，${Y_0^0=\frac1{\sqrt{4\pi}}}$是常数。这样的$\psi$和方向无关，是圆的。
- $z$轴是随手取的。换一根$z$轴，$l$不变，$m$却跟着轴走，见[球谐函数](lesson:math.pde.spherical-harmonics)。
- 有的定态没有确定的$l$、$m$，例如两个能量相同、$m$不同的状态相加。

### 径向方程

左边那一半也等于$l(l+1)$。整理一下，得

$$
-\frac{\hbar^2}{2\mu}\cdot\frac1{r^2}(r^2R')'+\Bigl[V+\frac{\hbar^2l(l+1)}{2\mu r^2}\Bigr]R=ER .
$$

第一项里有一阶导数，不好看。令${u=rR}$，也就是${R=\frac ur}$。那么${r^2R'=ru'-u}$，再求一次导得$ru''$，于是${\frac1{r^2}(r^2R')'=\frac{u''}r}$。一阶导数没有了。

::anchor{id="def-radial-equation"}
设$V(r)$是:term[中心势]{id="physics.quantum-mechanics.central-potential"}，$l$是:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}，$\mu$是粒子的质量，$E$是能量。方程${-\frac{\hbar^2}{2\mu}u''+\Bigl[V(r)+\frac{\hbar^2l(l+1)}{2\mu r^2}\Bigr]u=Eu}$（${r>0}$）叫作:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}（radial equation），其中${u=rR}$。方括号里的式子叫作有效势（effective potential），记作$V_{\mathrm{eff}}(r)$，它的后一项叫作离心项（centrifugal term）。

读法：它和一维的:term[定态薛定谔方程]{id="physics.quantum-mechanics.time-independent-schrodinger-equation"}（time-independent Schrödinger equation）一模一样。位置换成$r$，势能换成有效势，:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）换成$u$。

为什么用$u$，不用$R$：除了少一项，还有概率。球坐标里的[体积元](lesson:math.vector-calculus.cylindrical-spherical#thm-spherical)是${\dd^3r=r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi}$，而$|Y_l^m|^2$在单位球面上的积分[是 1](lesson:math.pde.spherical-harmonics#thm-sh-orthonormal)。所以

$$
\iiint|\psi|^2\,\dd^3r=\int|R|^2r^2\,\dd r=\int|u|^2\,\dd r .
$$

多出来的$r^2$正好收进$u$里，$u$的:term[归一化]{id="physics.quantum-mechanics.normalization"}也和一维的一样。

「有效势」「离心」都是从经典力学借来的名字。那里的[有效势](lesson:physics.newtonian-mechanics.central-forces#def-effective-potential)是${V+\frac{L^2}{2\mu r^2}}$，$L$是角动量的大小。绕着中心转的质点，离中心越近转得越快，要的能量也越多，好像有东西把它往外推。这里，$l(l+1)\hbar^2$站在$L^2$的位置上。

边界情况：${l=0}$时没有离心项。经典的质点${L=0}$时沿直线冲过中心。量子的$u$在中心却仍是 0，下面就讲。

### 原点附近的两种样子

:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}是二阶的。不论$E$取什么数，它都有两个线性无关的解。哪些能用，先看它们在原点附近的样子。

电子和原子核之间的${V=-\frac Cr}$，在原点没有值，趋于负无穷大。弹簧的${V\propto r^2}$、平底的势阱，在原点是连续的。这两类有一个共同点：$rV(r)$在${r=0}$附近能写成收敛的幂级数。

::anchor{id="thm-near-origin"}
定理：设$rV(r)$在${r=0}$附近能写成收敛的幂级数。那么对每个$E$、每个${l=0,1,2,\dots}$，径向方程有一个解${u_1=r^{l+1}(1+c_1r+c_2r^2+\cdots)}$，括号里的幂级数在原点附近收敛。不是$u_1$的常数倍的解$u_2$，在${r\to0}$时，$r^lu_2$趋于一个不为 0 的数。

:::proof
**证明**：把方程写成${u''+Q(r)u=0}$，那么

$$
r^2Q=-l(l+1)-\frac{2\mu}{\hbar^2}\bigl(r\cdot rV-r^2E\bigr) .
$$

由条件，它是幂级数，常数项是$-l(l+1)$。

如果 0 是奇点，它就是[正则奇点](lesson:math.ode.frobenius#def-regular-singular-point)（regular singular point）。[指标方程](lesson:math.ode.frobenius#def-frobenius)（indicial equation）是${s(s-1)=l(l+1)}$，两个根是$l+1$和$-l$。由[弗罗贝尼乌斯定理](lesson:math.ode.frobenius#thm-frobenius)，较大的根给出$u_1$。

只在${l=0}$、$rV$在原点又是 0 时，$Q$自己就是幂级数，0 是常点。[幂级数解法](lesson:math.ode.series-solutions#thm-series-solution)里取${u(0)=0}$，${u'(0)=1}$，得到的也是$u_1$。

再看另一个解，先设它是实的。朗斯基行列式（Wronskian）${w=u_1u_2'-u_1'u_2}$的导数是 0，所以$w$是常数。两个解线性无关，它不是 0。于是

$$
\Bigl(\frac{u_2}{u_1}\Bigr)'=\frac w{u_1^2},\qquad u_1^2=r^{2l+2}(1+\cdots) .
$$

拿$\frac{u_2}{u_1}$和${-\frac w{2l+1}r^{-(2l+1)}}$比。两者的导数之比趋于 1，后者又趋于无穷大。由[洛必达法则](lesson:math.calculus.lhopital#thm-lhopital)（L'Hôpital's rule），两者自己的比也趋于 1。乘回$u_1$，$r^lu_2$趋于$-\frac w{2l+1}$，它不是 0。

复的解是$u_1$和一个这样的实解的组合，乘上$r^l$以后，$u_1$那一份趋于 0，结论照样成立。
:::

读法：贴近中心时，$V$比$\frac1{r^2}$弱得多，解长什么样只看$l$。一种像$r^{l+1}$，趋于 0。另一种像$r^{-l}$，${l\ge1}$时冲到无穷大，${l=0}$时停在一个不为 0 的数上。

换回${\psi=\frac urY_l^m}$，第一种像$r^l$，有界。第二种像$r^{-(l+1)}$，不论$l$是几，都冲到无穷大。

边界情况：$V$在原点附近像$-\frac C{r^2}$时，$rV$不是幂级数，定理不能用。这时$V$和离心项一样强，指标就不再只由$l$定，这里不讲。

### 哪些解算数

::anchor{id="thm-radial-equation"}
定理：设$V(r)$是:term[中心势]{id="physics.quantum-mechanics.central-potential"}，在${r>0}$处分段连续，$rV$在${r=0}$附近能写成收敛的幂级数。在${r=a}$处可以有一堵无限高的墙，这时$V$在墙边有界。那么$\frac{u(r)}rY_l^m$是能量为$E$的三维:term[定态]{id="physics.quantum-mechanics.stationary-state"}，当且仅当$u$满足四条：（1）在$V$连续的地方，$u$满足:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}为$l$的:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}；（2）在$V$跳跃的地方，$u$、$u'$连续；（3）${r\to0}$时${u\to0}$，有墙时还有${u(a)=0}$；（4）${\int|u|^2\,\dd r=1}$，从 0 积到墙，或者积到无穷远。

第（3）条的前一半常写成${u(0)=0}$。

:::proof
**证明**：先设$\psi$是定态，照[三维定态的定义](lesson:physics.quantum-mechanics.three-dimensional-box#def-stationary-3d)推出四条。

（1）和（4）上面已经算过。在$V$跳跃的球面上，$\psi$、$\nabla\psi$连续，这就是（2）。墙上${\psi=0}$，所以${u(a)=0}$。

剩下${u\to0}$，分两种情形。

- $rV$在原点趋于 0。这时$V$在原点连续，那里不是例外的地方。定义要求$\psi$在原点有连续的二阶偏导数，它在原点附近就有界。
- $rV$在原点趋于一个不为 0 的数。这时$|V|$趋于无穷大。定义不要求方程在原点成立，却写明$\psi$要有界。

两种情形里，$R$在原点附近都有界，所以${u=rR}$趋于 0。

反过来，设四条都成立。由（3）和上一条定理，$u$只能是$u_1$的常数倍。所以在原点附近

$$
\psi=C\,(1+c_1r+c_2r^2+\cdots)\cdot r^lY_l^m .
$$

$r^lY_l^m$是直角坐标的[多项式](lesson:math.pde.spherical-harmonics#thm-harmonic-polynomials)。

原点以外逐项来看。$V$连续的地方，$u$的二阶导数连续，$\psi$就有连续的二阶偏导数，也满足方程。跳跃的球面上，由（2），$\psi$、$\nabla\psi$连续。

墙边$V$有界，由方程，$u''$有界，$u'$也就有界。所以$\psi$的一阶、二阶偏导数在墙边都有界。

最后看原点。$|V|$趋于无穷大时，只要求$\psi$有界，上式满足。

$V$在原点连续时，还要查二阶偏导数和方程。把级数代进径向方程，比较$r^l$的系数，得

$$
2(l+1)c_1=\frac{2\mu}{\hbar^2}\lim_{r\to0}rV=0 .
$$

所以括号里没有$r$的一次项，$r^2$是多项式。$r^3$和更高的各项合起来，是$r^3$乘一个收敛的幂级数。它的二阶偏导数在原点是 0，在原点附近大小不超过常数乘$r$，所以在原点连续。

乘上多项式$r^lY_l^m$，二阶偏导数仍连续，$\psi$就符合要求。方程两边都连续，在原点以外处处相等，在原点也就相等。
:::

读法：三维的问题，化成了半条直线上的一维问题。${r=0}$处好像也立着一堵墙。

这堵「墙」不是势能立的，${l=0}$时连离心项也没有。它来自$\psi$不许冲到无穷大：$u$在原点要是不为 0，除以$r$就发散了。

那么不许发散，是不是:term[归一化]{id="physics.quantum-mechanics.normalization"}的要求？${l\ge1}$时是。$u_2$像$r^{-l}$，$|u_2|^2$在原点附近的积分发散，本来就不能归一化。

${l=0}$时却不是。$u_2$趋于一个数，$|u_2|^2$在原点附近的积分收敛。$\psi$像$\frac Cr$那样发散，照样可能归一化。

赶走它的是定态的定义。定义为什么要这样立，见第 6 题。

由$u_1$还能读出$\psi$在原点的值。${l\ge1}$时，$\psi$像$r^l$，在原点是 0。${l=0}$时，它在原点不是 0。

### 一维的结论，哪些能搬过来

:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}的样子和一维一样，[束缚态的一般性质](lesson:physics.quantum-mechanics.bound-states)里的结论却不能整个搬来。那里在墙边常要求势能有界。这里的方括号在${r=0}$旁边，一般没有界。要逐条看条件。

- [不简并](lesson:physics.quantum-mechanics.bound-states#thm-nondegenerate)：能用。那条定理只要一头合条件，看$r$大的那一头就行。有墙时，方括号在${r=a}$旁边有界，没有墙时，要$V$在远处不低于某个数。取定$l$，一个能量就只对应一个$u$，不计常数倍，它还可以取成实函数。
- [能量高于势能的下界](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)：有效势有下界时能用。例如处处${V\ge V_{\min}}$，离心项又不为负，就有${E>V_{\min}}$。${V=-\frac Cr}$、${l=0}$时没有下界，这条定理什么也没说。
- :term[够好的波函数]{id="physics.quantum-mechanics.well-behaved-wave-function"}（well-behaved wave function）：[束缚态的一般性质](lesson:physics.quantum-mechanics.bound-states#thm-far-decay)里说过，远处两头的$V$都比$E$高出一截时，能:term[归一化]{id="physics.quantum-mechanics.normalization"}的解就够好。径向方程有一头是${r=0}$，这句话不能照搬。要用到它时，得另查$u$在原点附近的样子。

能量为什么一级一级的，道理也相同。${r\to0}$的一头，$u$要收到 0。另一头，它要收在墙上，或者在远处收住。两头都要合，只有特别的$E$才凑得上。

取定$l$，把这些能量从低到高排好，用第三个数${n=1,2,3,\dots}$编号。这就是要三个数的来历。空间有三个方向，$r$、$\theta$、$\varphi$各给出一个。

$n$怎样编，各本书、各个问题的习惯不同。[氢原子](lesson:physics.quantum-mechanics.hydrogen-energy-levels)就另有编法，用的时候先看清。

### 「距离的波函数」

$|u|^2$还有一个直接的意思。对方向积分以后，粒子到原点的距离落在$r_1$和$r_2$之间的概率是${\int_{r_1}^{r_2}|u|^2\,\dd r}$。所以$u$就是「距离的:term[波函数]{id="physics.quantum-mechanics.wave-function"}」。

[波函数与概率诠释](lesson:physics.quantum-mechanics.wavefunction)的例 2 欠着一笔账。那里说，两个氦原子离得远时，距离的波函数近似是$Ae^{-r/L}$，${L=10.4\,\mathrm{nm}}$。现在可以说清了：它是$u$，不是$\psi$。

三维的$\psi$在远处像$\frac1re^{-r/L}$。它平方以后，还要乘上球面的面积$4\pi r^2$，才是距离的概率密度。例 2 直接对$r$积分，就是因为这个因子已经收进$u$里了。

这个式子也有了来历。结合着的这一对，处在${l=0}$的状态。离得远时${V\approx0}$，:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}成了${-\frac{\hbar^2}{2\mu}u''=Eu}$。收得住的解正是$e^{-r/L}$，这时

$$
E=-\frac{\hbar^2}{2\mu L^2} .
$$

$\mu$是约化质量，等于半个氦原子的质量，算出来是$-97\,\mathrm{neV}$。它只有室温下热运动能量的二十几万分之一，所以稍微一热，这一对就散了。

例 2 的式子在${r=0}$处是$A$，不是 0，可是$u(0)$必须是 0。所以它只在远处管用。真实的$u$从 0 起头，在近处被两个原子的排斥压得几乎是 0，过了这一段才升起来，接上那条指数的尾巴。

### 没有漏掉别的状态

分离变量只是找解的办法。会不会有的:term[定态]{id="physics.quantum-mechanics.stationary-state"}写不成乘积，带来了别的能量？乘积以外的定态是有的，别的能量却没有。

::anchor{id="thm-central-complete"}
定理：设:term[中心势]{id="physics.quantum-mechanics.central-potential"}$V(r)$在${r>0}$处分段连续，$rV$在${r=0}$附近能写成收敛的幂级数。$\psi$是能量为$E$的三维定态。又设粒子被${r=a}$处的无限高的墙围住，$V$在墙边有界；或者没有墙，在足够远处都有${V\ge E}$。那么$\psi$是有限个$\frac{u_l(r)}rY_l^m$的线性组合，它们都是能量为$E$的定态。

:::proof
**证明**：取一个球面，$V$在它附近连续。用球谐函数去量$\psi$在这个球面上的值：

$$
f_{lm}(r)=\int_0^{2\pi}\!\!\int_0^\pi\psi\,\bigl(Y_l^m\bigr)^*\sin\theta\,\dd\theta\,\dd\varphi,\qquad u_{lm}=r\,f_{lm} .
$$

先看$u_{lm}$满足什么。把$\psi$的方程乘上$\bigl(Y_l^m\bigr)^*$，对方向积分。对$r$的导数可以移到[积分号外面](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)，因为$\psi$的二阶偏导数连续。

$\Delta_S$可以从$\psi$挪到球谐函数上，这是球面上的分部积分，见[球谐函数](lesson:math.pde.spherical-harmonics)第 6 题（1）。它作用在球谐函数上，就是乘$-l(l+1)$。所以$u_{lm}$满足:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}。

在跳跃的球面上，$\psi$和$\nabla\psi$连续，$u_{lm}$和它的导数也就连续。墙上它是 0。$\psi$在原点附近有界，所以${r\to0}$时${u_{lm}\to0}$。

由柯西-施瓦茨不等式（Cauchy–Schwarz inequality），$|f_{lm}|^2$不超过$|\psi|^2$在单位球面上的积分。乘$r^2$再对$r$积分，得${\int|u_{lm}|^2\,\dd r\le1}$。所以$u_{lm}$不恒为零时，乘一个常数就满足上一条定理的四条。

再证$l$足够大时，$u_{lm}$恒为零。在原点附近，$rV$有界。往外一直到墙，或者到${V\ge E}$的远处，$V$有下界。所以找得到正数$D$，处处有${V-E\ge-\frac D{r^2}}$。

$\frac{\hbar^2l(l+1)}{2\mu}$超过$D$时，有效势就处处不低于$E$。它要是有:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state），[能量必须高于这个下界](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)，不会等于$E$。所以这样的$l$一个也没有。

最后，$\psi$在每个球面上都能[按球谐函数展开](lesson:math.pde.spherical-harmonics#thm-sh-expansion)，系数正是$f_{lm}$。现在只剩有限项，所以${\psi=\sum\frac{u_{lm}}rY_l^m}$。在$V$跳跃的球面上，由连续性也成立。

上面说过，取定$l$，一个能量只对应一个$u$，不计常数倍。所以$l$相同的各个$u_{lm}$，都是同一个$u_l$的常数倍。
:::

证明里用到的展开定理，那一节也没有证，这里照用。

读法：要找全:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level），对${l=0,1,2,\dots}$各解一遍径向方程就够了。写不成乘积的定态，都由能量相同的乘积组合出来。

边界情况：没有墙、$E$又比远处的$V$高时，条件不满足。这种能量上，一般只有不能:term[归一化]{id="physics.quantum-mechanics.normalization"}的解，要到散射（scattering）里才用得着，见[散射截面](lesson:physics.quantum-mechanics.cross-sections)。

### 能量和$m$无关

:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}里有$l$，没有$m$。

::anchor{id="thm-m-degeneracy"}
定理：设$V(r)$是:term[中心势]{id="physics.quantum-mechanics.central-potential"}，在${r>0}$处分段连续，$rV$在${r=0}$附近能写成收敛的幂级数；在${r=a}$处可以有一堵无限高的墙，这时$V$在墙边有界。又设$\frac{u(r)}rY_l^m$是能量为$E$的三维:term[定态]{id="physics.quantum-mechanics.stationary-state"}，$m$是某一个:term[磁量子数]{id="physics.quantum-mechanics.magnetic-quantum-number"}。那么$u$不变，把$m$换成$-l$到$l$的任何一个整数，仍是能量为$E$的定态。所以这个:term[能级]{id="physics.quantum-mechanics.energy-level"}的:term[简并度]{id="physics.quantum-mechanics.degeneracy"}（degeneracy）至少是$2l+1$。

:::proof
**证明**：这里对$V$的条件，和写出[四条要求](lesson:physics.quantum-mechanics.central-potentials#thm-radial-equation)的那条定理一样。四条里都没有$m$，所以换了$m$，四条照样成立。

再看这$2l+1$个状态是不是线性无关。$m$不同时，

$$
\iiint\Bigl(\frac urY_l^m\Bigr)^*\frac urY_l^{m'}\,\dd^3r=\int|u|^2\,\dd r\cdot\int_0^{2\pi}\!\!\int_0^\pi\bigl(Y_l^m\bigr)^*Y_l^{m'}\sin\theta\,\dd\theta\,\dd\varphi=0 .
$$

后一个因子是 0，因为球谐函数[正交](lesson:math.pde.spherical-harmonics#thm-sh-orthonormal)（orthogonal）。两两正交、又都不恒为零的，就[线性无关](lesson:math.linear-algebra.gram-schmidt#thm-orthogonal-independent)。照[简并度的定义](lesson:physics.quantum-mechanics.three-dimensional-box#def-degeneracy)，它至少是$2l+1$。
:::

读法：知道$l$和能量，还不知道电子朝哪边。$2l+1$个状态能量一样。

为什么说「至少」：不同的$l$也可能给出同一个能量，那时还要加上另一个$l$的几个。氢原子就是这样，见[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)。

正交这件事，可以顺手说全：

- $l$不同，或者$m$不同。角向的积分是 0，两个状态正交。$u$是什么样、能量相不相同，都不用管。
- $l$、$m$都相同，能量不同。这时要引[三维定态的正交](lesson:physics.quantum-mechanics.three-dimensional-box#thm-stationary-3d)。它对原点的要求总能满足，因为$\psi$在那里是幂级数乘多项式，$\nabla\psi$有界。没有墙时，还要查$\psi$和$\nabla\psi$在远处变小得够快。

最后这一种正交化成径向的式子，就是${\int u_1^*u_2\,\dd r=0}$。

### 圆的势，不圆的状态

现在回答开头的问题。$V$是圆的，说的是：把整个空间绕中心转一下，$V$和原来一样。所以把一个:term[定态]{id="physics.quantum-mechanics.stationary-state"}转一下，得到的仍是定态，能量也不变。

圆只保证了这么多。它没有说，转过以后还是原来那个状态。

$Y_1^0$正比于$\cos\theta$，也就是$\frac zr$。它有两瓣，沿着$z$轴。转一下，它可以变成$\frac xr$，两瓣沿着$x$轴。

这是另一个状态，能量相同。沿哪个方向的都有，一个也不比别的特殊。

所以势的圆，体现在能量相同的状态的全体上，不体现在每一个状态上。$Y_1^0$转出来的那些状态，能量都和它相同，这就是上面那条定理里的:term[简并]{id="physics.quantum-mechanics.degeneracy"}。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 16], y: [-1.2, 0.8] }
functions:
  - expr: "-2/x"
    label: |
      势能$V=-\frac2r$
  - expr: "-2/x + L*(L + 1)/x^2"
    label: |
      有效势$V_{\mathrm{eff}}$
sliders:
  - name: L
    min: 0
    max: 3
    step: 1
    default: 1
    label: |
      角量子数$l$
:::

横轴是$r$，图上写作 x，纵轴是能量，写作 y。单位取得使${\frac{\hbar^2}{2\mu}=1}$，势能是${V=-\frac2r}$。拖动$l$：${l=0}$时两条线重合，靠近原点一路往下，没有底。

${l\ge1}$时，离心项在原点附近压过了吸引，有效势翘了上去，中间留下一个谷。$l$越大，谷越浅，也离中心越远。

![左右两幅，横轴都是 r，从 0 到 a。左幅标着 l = 0，蓝色实线 u 从 0 升起，在正中间最高，到 a 降回 0，虚线 R 在 r = 0 处最高，一路降到 a 处的 0。右幅标着 l = 1，u 从 0 出发，开头几乎贴着横轴，在 0.6a 附近最高，到 a 降回 0，R 也从 0 出发，开头像一条直线，在 0.46a 附近最高，到 a 降回 0](radial.svg)

这是例 1、例 2 的两个状态，实线是$u$，虚线是${R=\frac ur}$。看左端：两条$u$都从 0 出发，${l=0}$时像直线，${l=1}$时像抛物线。$R$却不同，${l=0}$时在中心不是 0，${l=1}$时是 0。两种线的单位不同，高矮不能互相比。

![三个并排的圆，是泡过中心、含 z 轴的截面，z 轴朝上，颜色越浓概率密度越大。左边 l = 0，颜色是一圈套一圈的同心圆，中心最浓。中间 l = 1、m = 0，上下各有一瓣，水平的一条直径附近没有颜色。右边 l = 1、m = 1 或负 1，左右各有一瓣，z 轴附近没有颜色](density.svg)

这是同样两个能量的状态在泡里的截面，浓淡表示$|\psi|^2$，三幅用同一个标准。外圈是泡壁。绕$z$轴转一圈，就得到立体的样子：中间是上下两瓣，右边是一个套在$z$轴上的环。

## 例题

### 例 1　泡里的电子

把电子泡看成半径${a=1.9\,\mathrm{nm}}$的无限深球形势阱，泡里${V=0}$。取${\frac{\hbar^2}{2m_{\mathrm e}}=0.0381\,\mathrm{eV\cdot nm^2}}$，$m_{\mathrm e}$是电子的质量。

求${l=0}$的各个:term[能级]{id="physics.quantum-mechanics.energy-level"}和$\psi$。这个电子的:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）是哪一个？

**为什么想到这么做**：势能只看$r$，用:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}。${l=0}$、${V=0}$时，方括号里什么也没有，方程最简单。两头的条件是${u(0)=0}$，${u(a)=0}$。

**推导**：方程是${-\frac{\hbar^2}{2m_{\mathrm e}}u''=Eu}$，两头为 0。这正是宽$a$的[一维无限深方势阱](lesson:physics.quantum-mechanics.infinite-well#thm-infinite-well)，答案照抄：

$$
u_n=\sqrt{\frac2a}\,\sin\frac{n\pi r}a,\qquad E_n=\frac{n^2\pi^2\hbar^2}{2m_{\mathrm e}a^2},\qquad n=1,2,3,\dots
$$

除以$r$，再乘${Y_0^0=\frac1{\sqrt{4\pi}}}$，得

$$
\psi_n=\frac1{\sqrt{2\pi a}}\cdot\frac{\sin\frac{n\pi r}a}r .
$$

它和方向无关。${r\to0}$时，它趋于${\frac{n\pi}{a\sqrt{2\pi a}}}$，不是 0，也没有发散。

最低的是${n=1}$，${E_1=\frac{\pi^2\times0.0381}{1.9^2}\,\mathrm{eV}\approx0.104\,\mathrm{eV}}$。

还要查${l\ge1}$里有没有更低的。[能量等于动能和有效势的平均值之和](lesson:physics.quantum-mechanics.bound-states#thm-energy-above-minimum)，而离心项是正的。所以

$$
E>\frac{\hbar^2}{2m_{\mathrm e}}\int_0^a|u'|^2\,\dd r .
$$

$u$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}，在两头是 0，从头到尾$u$和$u'$都连续。一维势阱里证过，这样的形状，右边[最小就是$E_1$](lesson:physics.quantum-mechanics.infinite-well#thm-well-energy)。所以${l\ge1}$的能量都比$E_1$高。基态是${l=0}$、${n=1}$的这一个。

它是圆的，在泡心最浓，到泡壁降为 0。能量约是室温下热运动能量的 4 倍，而液氦只有几开。所以平时电子就在基态。

这份能量全是动能。泡越大，它越小，所以电子把泡壁往外顶。泡为什么是这么大，见第 3 题。

### 例 2　花生形的状态

还是这个泡，吸收了光的电子会跳到${l=1}$的状态。求${l=1}$里最低的能量。从:term[基态]{id="physics.quantum-mechanics.ground-state"}跳上去，要吸收波长多少的光？跳上去以后，电子是什么形状？

**为什么想到这么做**：${l=1}$时离心项不是 0，正弦、余弦单独都不是解。原点附近$u$要像$r^2$。可以试着用$\frac{\sin kr}{kr}$和$\cos kr$相减，把常数项消掉。

**推导**：试${u=\frac{\sin x}x-\cos x}$，${x=kr}$。对$x$求导，

$$
u'=\frac{\cos x}x-\frac{\sin x}{x^2}+\sin x,\qquad u''=\cos x-\frac{\sin x}x+\frac2{x^2}\Bigl(\frac{\sin x}x-\cos x\Bigr) .
$$

也就是${u''=-u+\frac2{x^2}u}$。换成对$r$求导，就是${-u''+\frac2{r^2}u=k^2u}$。它正是${l=1}$、${V=0}$的:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}，能量是${E=\frac{\hbar^2k^2}{2m_{\mathrm e}}}$。在原点附近${u\approx\frac{x^2}3}$，趋于 0，合用。

泡壁上${u(a)=0}$，得${\tan ka=ka}$。最小的正根是${ka\approx4.493}$，比$\pi$大，比$\frac{3\pi}2$小。所以

$$
E=\frac{4.493^2\times0.0381}{1.9^2}\,\mathrm{eV}\approx0.213\,\mathrm{eV} .
$$

和基态差${0.213-0.104\approx0.109\,\mathrm{eV}}$。由${hc=1240\,\mathrm{eV\cdot nm}}$，波长约$11\,\mu\mathrm m$，是红外光。

实验测到的吸收，也在$0.1\,\mathrm{eV}$上下。这里把墙当成无限高，真实的墙约高$1\,\mathrm{eV}$，电子会渗出去一点。半径不变，只把墙换成这么高，差会降到约$0.09\,\mathrm{eV}$。

可是墙低了，电子往外顶得也轻了，泡会缩小一点，又把差抬回来。墙取这么高，照第 3 题的办法重新定出泡的大小，再算一遍，差只比$0.109\,\mathrm{eV}$低百分之几。两个变化大部分抵消了。

再看形状。角向可以是$Y_1^0$、$Y_1^1$、$Y_1^{-1}$，能量都一样，光的偏振定下跳到哪一个或哪种组合。设跳到了$Y_1^0$。同一个球面上，$|\psi|^2$正比于$\cos^2\theta$，沿$z$轴有两瓣，在赤道面上是 0。

开头说的花生就是它。吸收光的时间极短，泡来不及变形，所以算能量时用的还是原来的半径。过后，电子在两头顶着泡壁，在腰上几乎不碰，泡才慢慢被撑长，腰也细下去。那时势能已经不圆，这一节的办法就不能照用了。

## 常见误区

- 「${l=0}$的电子是不动的。」例 1 的:term[基态]{id="physics.quantum-mechanics.ground-state"}就是${l=0}$，它有$0.104\,\mathrm{eV}$的能量，全是动能。${l=0}$只说$\psi$不随方向起伏。它随$r$还有起伏，动能就从这里来。
- 「${l=0}$时:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}和一维的一样，所以半径$a$的球形势阱，最低能量等于宽$2a$的一维势阱的。」方程一样，条件不一样。这里多一条${u(0)=0}$，相当于宽$a$的势阱，最低能量是宽$2a$的 4 倍。宽$2a$的势阱里，最低的状态在正中间恰好最大，不合这一条。
