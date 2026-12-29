---
id: physics.quantum-mechanics.hydrogen-energy-levels
title: |
  氢原子的能级
goal: |
  会解氢原子的径向方程，得到能级公式和量子数的取值规则。
prerequisites: [physics.quantum-mechanics.central-potentials, physics.quantum-mechanics.parity-and-nodes]
minutes: 96
summary: |
  氢原子$E_n\approx-\frac{13.6\,\mathrm{eV}}{n^2}$，不计自旋有$n^2$重简并，$l$从 0 到$n-1$。
status: reviewed
---

## 这一节要回答的问题

1913 年，玻尔（Niels Bohr）让电子绕着质子转圈，算出氢原子的能量是$-\frac{13.6\,\mathrm{eV}}{n^2}$。它和光谱对得上。后来人们知道，原子里没有这样的圆轨道。

图像是错的，公式为什么偏偏对？换成:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）来算，又多出了什么是玻尔没有的？

## 讲解

### 先说清算的是什么

氢原子由一个质子和一个电子组成。两个粒子的势能只看它们的距离时，[可以化成](lesson:physics.quantum-mechanics.central-potentials)一个粒子在:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）里的问题，见那一节第 5 题。整个原子怎样飞，另外算，这一节只管电子和质子的相对运动。

记$r$是电子到质子的距离，$m_{\mathrm e}$、$m_{\mathrm p}$是两者的质量。那个粒子的质量是约化质量（reduced mass）${\mu=\frac{m_{\mathrm e}m_{\mathrm p}}{m_{\mathrm e}+m_{\mathrm p}}}$，比电子的质量小约两千分之一。这一节的字母$\mu$都指它，和叫作$\mu$子的粒子没有关系。

把两者相距无穷远时的势能取作 0，那么

$$
V(r)=-\frac{e^2}{4\pi\varepsilon_0r} .
$$

这是一个模型，略去了三样东西：

- 质子有大小，半径约$0.84\,\mathrm{fm}$。这里把它当成一个点。:term[基态]{id="physics.quantum-mechanics.ground-state"}（ground state）的能量因此只差约$5\times10^{-9}\,\mathrm{eV}$。
- 电子和质子有:term[自旋]{id="physics.quantum-mechanics.spin"}（spin），带来磁的作用。电子又跑得很快，要有相对论的修正。两样合起来，约是能量的十万分之一，见[氢原子的精细结构](lesson:physics.quantum-mechanics.fine-structure)。
- 电子还和电磁场打交道。由此来的能量移动更小，只有百万分之几。可是原子会发光，靠的正是这一样，最后再说它。

由$\mu$、$\hbar$和$\frac{e^2}{4\pi\varepsilon_0}$，只凑得出一个长度，记作

$$
a_\mu=\frac{4\pi\varepsilon_0\hbar^2}{\mu e^2} .
$$

把质子当作不动，$\mu$就是$m_{\mathrm e}$。这时的$a_\mu$就是:term[玻尔半径]{id="physics.quantum-mechanics.bohr-radius"}（Bohr radius）${a_0\approx0.0529\,\mathrm{nm}}$。真实的$a_\mu$比$a_0$长约两千分之一。用它来写，${V=-\frac{\hbar^2}{\mu a_\mu r}}$。

每个状态写成$\frac{u(r)}rY_l^m$，$l$是:term[角量子数]{id="physics.quantum-mechanics.azimuthal-quantum-number"}（azimuthal quantum number），$m$是:term[磁量子数]{id="physics.quantum-mechanics.magnetic-quantum-number"}（magnetic quantum number）。[径向方程](lesson:physics.quantum-mechanics.central-potentials#def-radial-equation)整理以后是

$$
u''=\Bigl[-\frac2{a_\mu r}+\frac{l(l+1)}{r^2}-\frac{2\mu E}{\hbar^2}\Bigr]u .
$$

$rV$是常数，$V$在${r>0}$处连续，所以[那一节的定理](lesson:physics.quantum-mechanics.central-potentials#thm-radial-equation)能用。它说，$\frac urY_l^m$是:term[定态]{id="physics.quantum-mechanics.stationary-state"}（stationary state），当且仅当$u$做到三件事：

- 在${r>0}$处满足:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}（radial equation）；
- ${r\to0}$时${u\to0}$；
- 已经:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization），也就是${\int_0^\infty|u|^2\,\dd r=1}$。

${u\to0}$来自定态定义里的「有界」。${l=0}$时为什么不能放过另一种解，那一节第 6 题讲过，这里直接用。

### 能量不小于 0 的，一个也没有

::anchor{id="thm-hydrogen-negative"}
**定理**　设质量为$\mu$的粒子在${V=-\frac{e^2}{4\pi\varepsilon_0r}}$里。它的三维:term[定态]{id="physics.quantum-mechanics.stationary-state"}，能量都小于 0。

读法：能量够得上飞走的电子，不会一直待在质子附近。

为什么要单独证：[束缚态的一般性质](lesson:physics.quantum-mechanics.bound-states#thm-bound-below-far)里那条现成的定理，要求远处的$V$是常数。这里的$V$在远处一直在变。${E=0}$尤其要留心。换一个趋于 0 的势能，:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）的能量可以正好等于 0，那一节就有一个例子。

:::proof
**证明**：设$\psi$是定态，能量${E\ge0}$。用球谐函数去量它，记

$$
u_{lm}(r)=r\int_0^{2\pi}\!\!\int_0^\pi\psi\,\bigl(Y_l^m\bigr)^*\sin\theta\,\dd\theta\,\dd\varphi .
$$

照[证明没有漏掉别的状态](lesson:physics.quantum-mechanics.central-potentials#thm-central-complete)时的前半，$u_{lm}$满足:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}，${\int_0^\infty|u_{lm}|^2\,\dd r\le1}$。这一半没有用到${V\ge E}$。

下面证，${E\ge0}$时，径向方程不恒为零的解$u$，$|u|^2$的积分一定发散。实部、虚部分开看，可以设$u$是实的。把方程写成${u''=-qu}$，其中

$$
q=\frac{2\mu E}{\hbar^2}+\frac2{a_\mu r}-\frac{l(l+1)}{r^2} .
$$

取${R>a_\mu l(l+1)}$，只看${r\ge R}$。这时${q'<0}$，而且${q\ge\frac1{a_\mu r}>0}$。

记${F=u'^2+qu^2}$。由方程，${F'=q'u^2\le0}$。再求$\frac Fq$的导数，得

$$
\Bigl(\frac Fq\Bigr)'=\frac{F'}q-\frac{q'F}{q^2}=-\frac{q'u'^2}{q^2}\ge0 .
$$

所以${F\ge cq}$，${c=\frac{F(R)}{q(R)}}$。$u$和$u'$在一点上不会同时是 0，不然$u$恒为零。因此${c>0}$。而${q\ge\frac1{a_\mu r}}$，于是$F$的积分发散。

假如$u^2$的积分收敛，就有任意大的$X$，使${u(X)u'(X)\le1}$。不然${(u^2)'=2uu'>2}$一直成立，$u^2$会越来越大。对这样的$X$分部积分，

$$
\int_R^Xu'^2\,\dd r=uu'\Big|_R^X+\int_R^Xqu^2\,\dd r\le1-u(R)u'(R)+q(R)\int_R^\infty u^2\,\dd r .
$$

所以$u'^2$的积分也收敛，$F$的积分就收敛，矛盾。

这样，每个$u_{lm}$都恒为零。$\psi$在每个球面上[按球谐函数展开](lesson:math.pde.spherical-harmonics#thm-sh-expansion)，系数全是 0，$\psi$就处处是 0。这不是一个状态。
:::

所以往下只看${E<0}$。${E>0}$的电子从远处来，又飞向远处，归散射（scattering）管。

### 剥掉两头的样子

${E<0}$时，记

$$
\kappa=\frac{\sqrt{-2\mu E}}\hbar,\qquad \rho=\kappa r,\qquad \rho_0=\frac2{\kappa a_\mu} .
$$

$\kappa$的单位是长度的倒数，所以$\rho$是没有单位的半径。这个$\rho$只在这一节用，不是概率密度，概率密度写$|\psi|^2$。$\kappa$和$\rho_0$都由能量定，$E$是未知的，它们也是未知的。

对$\rho$求导时，:term[径向方程]{id="physics.quantum-mechanics.radial-equation"}变成

$$
u''=\Bigl[1-\frac{\rho_0}\rho+\frac{l(l+1)}{\rho^2}\Bigr]u .
$$

先看两头。

- $\rho$很大时，方括号趋于 1，${u''\approx u}$。解大致像$e^{-\rho}$或$e^{\rho}$，能:term[归一化]{id="physics.quantum-mechanics.normalization"}的只会是前一种。
- $\rho$很小时，由[原点附近的定理](lesson:physics.quantum-mechanics.central-potentials#thm-near-origin)，趋于 0 的解只有一种。它是$\rho^{l+1}$乘一个常数项不为 0 的幂级数，不计常数倍。

把两头的样子都剥下来，设

$$
u=\rho^{l+1}e^{-\rho}\,v(\rho),\qquad v=\sum_{j=0}^\infty c_j\rho^j,\qquad c_0\ne0 .
$$

这一步没有丢掉什么。$e^\rho$也是幂级数，乘到那个幂级数上，得到的$v$还是幂级数。剥掉以后，$v$只管中间怎样过渡。

代进方程，$\rho^{l+1}e^{-\rho}$约掉，剩下

$$
\rho v''+2(l+1-\rho)v'+\bigl[\rho_0-2(l+1)\bigr]v=0 .
$$

### 一项推出下一项

把$v$的级数代进去，收集$\rho^j$的系数。$\rho v''$和$2(l+1)v'$给出含$c_{j+1}$的项，留在左边。另两份给出含$c_j$的项，移到右边：

$$
(j+1)(j+2l+2)\,c_{j+1}=\bigl[2(j+l+1)-\rho_0\bigr]c_j .
$$

所以

$$
c_{j+1}=\frac{2(j+l+1)-\rho_0}{(j+1)(j+2l+2)}\,c_j,\qquad j=0,1,2,\dots
$$

知道了$c_0$，一项推一项，$v$就全定了。

${j\to\infty}$时，$\frac{c_{j+1}}{c_j}$趋于 0。由[比值判别法](lesson:math.calculus.ratio-root-tests#thm-ratio-test)（ratio test），级数对每个$\rho$都收敛。所以不论$E$是哪个负数，从${r=0}$出发、趋于 0 的解都已经写出来了，一直写到了无穷远。

剩下的问题只有一个：它在远处收不收得住？

### 级数非断不可

$j$很大时，${c_{j+1}\approx\frac2j\,c_j}$。$e^{2\rho}$的展开式里，相邻两项的系数之比是$\frac2{j+1}$，也是这个样子。所以级数要是不断，$v$大致像$e^{2\rho}$那样长。乘上$e^{-\rho}$，$u$还是大致像$e^{\rho}$，收不住。

出路只有一条：到某一项，分子正好是 0。那一项以后的系数全是 0，$v$成了多项式（polynomial）。

设最后一个不为 0 的系数是$c_N$，那么${\rho_0=2(N+l+1)}$。记${n=N+l+1}$，就是${\rho_0=2n}$。再由$\rho_0$和$\kappa$的定义，

$$
\kappa=\frac1{na_\mu},\qquad E=-\frac{\hbar^2\kappa^2}{2\mu}=-\frac{\hbar^2}{2\mu a_\mu^2n^2} .
$$

::anchor{id="thm-hydrogen-levels"}
**定理（氢原子的:term[能级]{id="physics.quantum-mechanics.energy-level"}，energy level）**　设质量为$\mu$的粒子在${V=-\frac{e^2}{4\pi\varepsilon_0r}}$里，记${E_n=-\frac{\mu e^4}{2(4\pi\varepsilon_0)^2\hbar^2n^2}}$，${a_\mu=\frac{4\pi\varepsilon_0\hbar^2}{\mu e^2}}$。（1）取定${l=0,1,2,\dots}$，形如$\frac urY_l^m$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，能量正好是${n=l+1,l+2,\dots}$的各个$E_n$。每个这样的$n$，$u$不计常数倍只有一个，是$r^{l+1}e^{-r/(na_\mu)}$乘$r$的$n-l-1$次多项式。（2）三维定态的能量一共就是这些$E_n$，${n=1,2,3,\dots}$，没有别的。

:::proof
**证明思路**：（1）能量是负的，$u$只能由递推式给出。级数不断时，从某一项起，系数的正负号都一样，而且$\frac{c_{j+1}}{c_j}$比$\frac{2-\delta}{j+1}$大，这里${0<\delta<1}$。

后者正是$e^{(2-\delta)\rho}$的系数之比。所以$|u|$趋于无穷大，不能:term[归一化]{id="physics.quantum-mechanics.normalization"}，完整的证明见第 5 题。级数必须断，$E$只能是${n\ge l+1}$的$E_n$。

反过来，设${n\ge l+1}$，${E=E_n}$。递推到${j=n-l-1}$，分子才第一次是 0，所以$v$是$n-l-1$次多项式。$u$在原点像$r^{l+1}$，趋于 0。

远处多项式压不过指数，$|u|^2$的积分收敛。乘一个常数，定态的要求就都满足了。

（2）定态的能量都是负的，而$V$趋于 0，所以足够远处都有${V\ge E}$。由[没有漏掉别的状态](lesson:physics.quantum-mechanics.central-potentials#thm-central-complete)那条定理，每个定态都由能量相同的$\frac urY_l^m$组合成。它的能量就在（1）的各个数里。
:::

读法：能量由尾巴有多长定下来。$n$大一级，$\kappa$小一点，尾巴$e^{-\kappa r}$就长一截，能量也离 0 更近。

代入数，${E_n\approx-\frac{13.6\,\mathrm{eV}}{n^2}}$。它和[玻尔的能级](lesson:physics.quantum-mechanics.bohr-model#thm-bohr-levels)是同一个式子，那里把原子核当作不动，$\mu$写成$m_{\mathrm e}$。用真实的$\mu$，${E_1\approx-13.598\,\mathrm{eV}}$，和实测的:term[电离能]{id="physics.quantum-mechanics.ionization-energy"}（ionization energy）相符。

最简单的几个可以写出来，常数倍都略去：

| $n$ | $l$ | $v$ | $u$ |
| --- | --- | --- | --- |
| 1 | 0 | 1 | $re^{-r/a_\mu}$ |
| 2 | 0 | $1-\rho$ | $r\bigl(1-\frac r{2a_\mu}\bigr)e^{-r/(2a_\mu)}$ |
| 2 | 1 | 1 | $r^2e^{-r/(2a_\mu)}$ |

前两个见过。液氦外面的电子，就是同一个方程，见[薛定谔方程](lesson:physics.quantum-mechanics.schrodinger-equation)例 2 和第 4 题。那里的$b$站在$a_\mu$的位置上，第二级也是最低一级的$\frac14$。

再拿能量最低的一个，对照[三维定态的定义](lesson:physics.quantum-mechanics.three-dimensional-box#def-stationary-3d)查一遍。这时$\frac ur$是常数乘$e^{-r/a_\mu}$。$Y_0^0$也是常数，所以$\psi$正比于$e^{-r/a_\mu}$。

- 它能归一化。原点以外，二阶偏导数都连续，方程成立。
- 原点处$|V|$趋于无穷大，那里不要求方程成立，只要求$\psi$有界。它确实有界。
- 走近原点时，梯度的大小趋于一个不为 0 的数，方向却总是指向质子。从左边来和从右边来，方向相反。所以$\psi$在原点有一个尖角，这是允许的。

### 主量子数

:term[节点]{id="physics.quantum-mechanics.node"}（node）数也跟着定了。取定$l$，把有效势（effective potential）当作一维的势能。${r=0}$当作一堵无限高的墙，因为$u$在那里趋于 0。这样，[节点定理](lesson:physics.quantum-mechanics.parity-and-nodes#thm-nodes)就能用，它的条件都满足：

- ${l\ge1}$时，有效势在${r=0}$旁边趋于$+\infty$，有下界。
- ${l=0}$时，$|V|$不超过常数除以$r$。
- 远处有效势趋于 0，能量都比 0 低。

那条定理说，从低到高第$k$个恰有$k-1$个节点，${r=0}$处的 0 不算。取定$l$，第$k$个就是${n=l+k}$的那一个。所以它的$u$有$n-l-1$个节点，正好是多项式的次数。这个多项式的根，一个不少都是正数，也都不重复。

::anchor{id="def-principal-quantum-number"}
设$\frac urY_l^m$是氢原子的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，$u$在${r>0}$处有$n_r$个节点。整数${n=n_r+l+1}$叫作它的:term[主量子数]{id="physics.quantum-mechanics.principal-quantum-number"}（principal quantum number）。$n$可以取${1,2,3,\dots}$，取定$n$以后，$l$可以取${0,1,\dots,n-1}$，$m$可以取${-l,\dots,l}$。

读法：$n_r$数$\psi$沿半径变号几次，$l$管它随方向起伏得多密。两样加起来再加 1，就是$n$。

为什么这样编：能量是$E_n$，只看$n_r+l$这个和，不看各是多少。用$n$编号，能量就一眼看出来了。

[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)里也有一个$n$，那是取定$l$以后，从 1 起数的第几级，等于$n_r+1$。这里再加上$l$，才是主量子数。

边界情况有三个：

- ${l=0}$时，两种编法一样。${l=2}$时，最低的一级就已经是${n=3}$。
- $n$没有上限。:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）有无穷多个，越往上越密，都挤在 0 的下面。
- 别的原子也借用这套编号，仍旧写${n=n_r+l+1}$。那时能量就不再只看$n$，见例 2。

::anchor{id="def-spectroscopic-letters"}
${l=0,1,2,3}$的状态，依次用字母 s、p、d、f 表示，前面写上主量子数。例如 1s 是${n=1}$、${l=0}$的状态，2p 是${n=2}$、${l=1}$的状态。

为什么用字母：这是光谱学（spectroscopy）留下的老习惯，写起来省事，这里只当记号。读法：看到 3d，就知道${n=3}$，${l=2}$，$u$没有节点。

边界情况：没有 1p，也没有 2d，因为$l$最多到$n-1$。f 往后接着是 g、h、i，跳过 j。

| 记号 | $n$ | $l$ | $n_r$ | $m$有几种 |
| --- | --- | --- | --- | --- |
| 1s | 1 | 0 | 0 | 1 |
| 2s | 2 | 0 | 1 | 1 |
| 2p | 2 | 1 | 0 | 3 |
| 3s | 3 | 0 | 2 | 1 |
| 3p | 3 | 1 | 1 | 3 |
| 3d | 3 | 2 | 0 | 5 |

### 一个能级，$n^2$个状态

::anchor{id="thm-hydrogen-degeneracy"}
**定理**　设质量为$\mu$的粒子在${V=-\frac{e^2}{4\pi\varepsilon_0r}}$里，不计:term[自旋]{id="physics.quantum-mechanics.spin"}。:term[能级]{id="physics.quantum-mechanics.energy-level"}$E_n$的:term[简并度]{id="physics.quantum-mechanics.degeneracy"}（degeneracy）正好是$n^2$。

:::proof
**证明**：${E_n<0}$，而$V$趋于 0，足够远处${V\ge E_n}$。所以[没有漏掉别的状态](lesson:physics.quantum-mechanics.central-potentials#thm-central-complete)那条定理能用：能量是$E_n$的:term[定态]{id="physics.quantum-mechanics.stationary-state"}，都是能量同样是$E_n$的$\frac urY_l^m$的线性组合。

再数这样的$\frac urY_l^m$有几个。由能级的定理，$l$只能是${0,1,\dots,n-1}$。每个$l$恰有一个$u$，不计常数倍。

同一个$u$，[换别的$m$能量不变](lesson:physics.quantum-mechanics.central-potentials#thm-m-degeneracy)。所以每个$l$有$2l+1$个，一共是

$$
\sum_{l=0}^{n-1}(2l+1)=1+3+5+\cdots+(2n-1)=n^2 .
$$

它们的$l$或$m$不同，角向的积分是 0，两两正交，所以线性无关。能量为$E_n$的定态又都由它们组合出来，最多就挑得出这$n^2$个。
:::

读法：${n=2}$有 4 个状态，2s 一个，2p 三个。知道能量是$E_2$，还不知道是哪一种样子。

电子还有自旋，每个状态要算两份，成了$2n^2$，见[自旋与泡利矩阵](lesson:physics.quantum-mechanics.spin)。这一节说的个数都不计自旋。

${n\ge2}$时，$n^2$比$2l+1$多，多在哪里？同一个能级里，$l$相同的有$2l+1$个，只有$m$不同。它们的能量相同，靠势能是圆的就够了。

取其中一个，把它转一下，能量不变，$l$也不变，得到的是各个$m$的组合。例如 2p 里${m=0}$的那个，两瓣沿着$z$轴。转到沿着$x$轴，它就成了${m=1}$和${m=-1}$两个的组合。

转动却换不了$l$。2s 是圆的，怎样转也变不成 2p。它们的能量相同，圆的势能保证不了。

保证它的，是势能正好是$\frac1r$。取定$n$，$l$大一点，$n_r$就小一点，两边的增减恰好抵消。这也不是数字碰巧相等，换哪个$n$都成立。

边界情况：稍微改一改势能，$l$不同的一般就分开，见第 6 题和例 2。不过，不是只有$\frac1r$才这样。${V\propto r^2}$的势能，也有$l$不同能量却相同的状态，[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)第 8 题就用到了。

### 和玻尔比一比

玻尔的算法叫作:term[玻尔模型]{id="physics.quantum-mechanics.bohr-model"}（Bohr model）。两边并排放着看：

| | 玻尔 | 薛定谔 |
| --- | --- | --- |
| 能量 | $-\frac{13.6\,\mathrm{eV}}{n^2}$ | $-\frac{13.6\,\mathrm{eV}}{n^2}$ |
| 电子在哪里 | 半径$n^2a_0$的圆上 | 只有概率密度$\lvert\psi\rvert^2$ |
| :term[基态]{id="physics.quantum-mechanics.ground-state"}的角动量 | $\hbar$ | 0，这时${l=0}$ |
| 一个$n$有几种状态 | 一种圆轨道 | $n^2$个 |

$l$怎样管着角动量，以后在[角动量算符](lesson:physics.quantum-mechanics.angular-momentum)里讲，表里先用了它的结果。

开头的问题可以回答了。玻尔只算了圆轨道，一个$n$一个。别的势能里，这样一般会漏掉许多:term[能级]{id="physics.quantum-mechanics.energy-level"}。$\frac1r$里却没有漏，因为同一个$n$的各种$l$能量全相同。

系数也有来历。$n$很大时，玻尔的能级差[和经典的转动频率接得上](lesson:physics.quantum-mechanics.bohr-model)（那一节第 5 题）。正确的理论在那里也得接上。两边又都严格正比于$\frac1{n^2}$，大$n$处对了，${n=1}$也就对了。

所以这是$\frac1r$给的便宜，不说明圆轨道是真的。换成钠，同样的办法就不灵了。

### 定态为什么不辐射

照经典电磁学，电子绕着质子转，会一直辐射。由:term[拉莫尔公式]{id="physics.electromagnetism.larmor-formula"}（Larmor formula）估计，约$1.6\times10^{-11}\,\mathrm s$就落到质子上，见[拉莫尔公式](lesson:physics.electromagnetism.larmor-formula)例 2。玻尔只好假定:term[定态]{id="physics.quantum-mechanics.stationary-state"}不辐射。现在能多说一点了。

定态的$|\Psi|^2$不随时间变，[三维里也一样](lesson:physics.quantum-mechanics.three-dimensional-box#def-stationary-3d)。把$-e|\Psi|^2$想成摊开的电荷，它就停在那里不动。${m\ne0}$的定态里，概率还绕着$z$轴流，可是这股流也是恒定的。没有来回晃动的电荷，就没有东西像天线那样往外发电磁波。

要有晃动，得把能量不同的两个定态:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）起来。概率密度[晃动的频率](lesson:physics.quantum-mechanics.stationary-states#thm-superposition-frequency)，正是:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}（frequency condition）给出的光的频率。

这只是一幅帮助想象的图，不是证明，有两处靠不住：

- 电子不是一团摊开的电荷。去找它，每次找到的都是一整个。
- 它说得太多了。照它说，2p 也是定态，也该永远不发光。真实的 2p 平均只活$1.6\,\mathrm{ns}$，就放出一个:term[光子]{id="physics.quantum-mechanics.photon"}（photon），掉到 1s。

第二处的毛病出在方程里。我们的势能只有静电吸引，没有把电磁场也算进来。在这个方程里，每个定态都永远不变。

把电磁场也照量子力学来处理，:term[激发态]{id="physics.quantum-mechanics.excited-state"}（excited state）才会自己发光。这一步见[光子场和自发辐射](lesson:physics.quantum-field-theory.photon-field)。自发的:term[跃迁]{id="physics.quantum-mechanics.transition"}（transition）有多快，哪些会发生，见[原子的辐射跃迁与选择定则](lesson:physics.quantum-mechanics.radiative-transitions)。

那么原子为什么不塌？辐射要带走能量，原子的能量就得降低。1s 已经是最低的:term[能级]{id="physics.quantum-mechanics.energy-level"}，没有更低的地方可去。

不只定态是这样。别的状态，平均能量也不比它低。

::anchor{id="thm-hydrogen-lower-bound"}
**定理**　设:term[归一化]{id="physics.quantum-mechanics.normalization"}的$\psi$在原点以外有连续的一阶偏导数，$\psi$、$\nabla\psi$在原点附近有界，大小在远处不超过常数乘$\frac1{r^2}$。取${V=-\frac{e^2}{4\pi\varepsilon_0r}}$，记${\expval H=\iiint\Bigl(\frac{\hbar^2}{2\mu}|\nabla\psi|^2+V|\psi|^2\Bigr)\dd^3r}$。那么${\expval H\ge E_1}$，$E_1$是氢原子最低的能级。

:::proof
**证明**：$\uv r$是从原点指向外的单位矢量。一个平方不会小于 0，所以

$$
0\le\iiint\Bigl|\nabla\psi+\frac1{a_\mu}\psi\,\uv r\Bigr|^2\dd^3r
=\iiint\Bigl(|\nabla\psi|^2+\frac{|\psi|^2}{a_\mu^2}+\frac1{a_\mu}\uv r\cdot\nabla|\psi|^2\Bigr)\dd^3r .
$$

最后一项用[散度定理](lesson:math.vector-calculus.divergence-theorem#thm-divergence)（divergence theorem）来换。$\uv r$的散度是$\frac2r$，所以

$$
\nabla\cdot\bigl(|\psi|^2\uv r\bigr)=\frac2r|\psi|^2+\uv r\cdot\nabla|\psi|^2 .
$$

在一个小球面和一个大球面之间积分。$|\psi|^2$在原点附近有界，小球面上的通量趋于 0。在远处它不超过常数乘$\frac1{r^4}$，大球面上的也趋于 0。所以左边积出来是 0，${\iiint\uv r\cdot\nabla|\psi|^2\,\dd^3r=-\iiint\frac2r|\psi|^2\,\dd^3r}$。

代回去，再用$\psi$归一化，

$$
\iiint\Bigl(|\nabla\psi|^2-\frac2{a_\mu r}|\psi|^2\Bigr)\dd^3r\ge-\frac1{a_\mu^2} .
$$

两边乘$\frac{\hbar^2}{2\mu}$，左边就是$\expval H$，右边就是$E_1$。
:::

读法：$V$在质子那里没有底，能量却有底。电子往质子那里挤，动能涨得比势能降得多。所以处在 1s 的原子，不受外界打扰时，没有能量可以交出去。

## 几何图像

![氢和钠的能级图，纵轴是能量，从 0 到 −5 多一点，单位 eV。每边都按 l = 0、1、2、3 分成四列，列的下面写着 m 的个数 1、3、5、7。左边氢：2s、2p 在同一高度 −3.40，3s、3p、3d 都在 −1.51，4s、4p、4d、4f 都在 −0.85，l = 0 一列往下有一个箭头，写着 1s 在 −13.6 eV。右边钠：3s 最低，约 −5.14，3p 约 −3.04，4s 约 −1.95，3d 约 −1.52，4p 约 −1.39，4d 和 4f 都约 −0.85。两条水平虚线从氢的 n = 3、n = 4 引过来，钠的 3d、4d、4f 几乎正落在虚线上，3s、3p、4s、4p 都在各自的虚线下面。一个箭头从钠的 3p 斜着指到 3s，写着黄光，590 nm](levels.svg)

左边是氢，每条线标着状态的名字，最下面是$m$有几个。同一个$n$的各列一样高，这就是$l$不同能量相同。

右边是钠的最外层电子，数是实测的。虚线从氢的${n=3}$和${n=4}$引过来，方便比较。

$l$越小，掉得越低。${l=2}$和${l=3}$几乎还在虚线上。原因见例 2。

:::anim{component="function-plot"}
range: { x: [0, 30], y: [-1.2, 1.2] }
functions:
  - expr: "x*exp(-x/v)*(1 + sum(k, 1, 40, prod(j, 1, k, 2*(j - v)/(j*(j + 1)))*(x/v)^k))"
    label: |
      ${l=0}$、${E=-\frac{13.6\,\mathrm{eV}}{\nu^2}}$时，从原点出发的$u$
sliders:
  - name: v
    min: 0.8
    max: 3.2
    step: 0.05
    default: 1.85
    label: |
      $\nu$（不必是整数）
:::

横轴是$r$，以$a_\mu$为单位，图上写作 x。纵轴是$u$，写作 y，在原点的斜率取成 1。曲线是${l=0}$时由递推式算出的，能量可以任意取。

拖动$\nu$。它停在 1、2、3 上时，级数断了，曲线在远处落回横轴。停在别处，曲线到头来总要飞走，有时往上，有时往下。

很靠近 3 时，它飞走得晚，图上只看得到开头。$\nu$每越过一个整数，飞走的方向就换一次，曲线也多穿过横轴一次。

## 例题

### 例 1　晶体里的巨大「氢原子」

砷化镓（gallium arsenide）是一种半导体。把晶体里的一个镓原子换成硅原子，外层电子就多出一个。成键用不着它，它却被硅多出的一个正电荷拉着。这样的杂质叫作:term[施主]{id="physics.condensed-matter.donor"}（donor）。

四周的原子会被电荷微微拉偏，把吸引力减弱到真空里的$\frac1{12.9}$。电子在晶体里又像换了一个质量，约是$0.067m_{\mathrm e}$，叫作:term[有效质量]{id="physics.quantum-mechanics.effective-mass"}（effective mass）。这两个数当已知。

把这个电子从:term[基态]{id="physics.quantum-mechanics.ground-state"}拉走，要多少能量？它的$a_\mu$有多长？

**为什么想到这么做**：一个负电荷被一个不动的正电荷吸引，势能仍是$\frac1r$的形状。方程和氢原子的一样，只有两个常数换了。所以不必重新解，看公式里这两个常数在哪里就行。

**推导**：吸引力弱了，$e^2$换成$\frac{e^2}{12.9}$。质量也换了，$\mu$换成$0.067m_{\mathrm e}$。能量正比于$\mu e^4$，长度反比于$\mu e^2$：

$$
|E_1|=13.6\,\mathrm{eV}\times\frac{0.067}{12.9^2}\approx5.5\,\mathrm{meV},\qquad
a_\mu=0.0529\,\mathrm{nm}\times\frac{12.9}{0.067}\approx10\,\mathrm{nm} .
$$

实测的约是$6\,\mathrm{meV}$，差不到一成。

先回头看这样算站不站得住。砷化镓每立方纳米约有 44 个原子，半径$10\,\mathrm{nm}$的球里有约二十万个。电子摊在这么多原子上，把它们当成均匀的一片，才说得过去。贴近硅原子的地方不行，好在电子很少在那里。

这个「氢原子」的半径是真的氢原子的近两百倍，结合得却松得多。室温下热运动的能量约$0.026\,\mathrm{eV}$，是$5.5\,\mathrm{meV}$的近 5 倍。所以室温下，掺得不太浓时，这些电子几乎都已经脱开，在晶体里到处跑。

掺进一点点硅，砷化镓就能导电，靠的就是它们。冷到几开，热运动的能量只有零点几$\mathrm{meV}$，电子又回到各自的硅原子上，导电就弱下去。

### 例 2　钠为什么和氢不一样

钠原子有 11 个电子。里面 10 个把低的状态占满了，剩下最外层的一个。把它拉走以后的能量取作 0，它的:term[能级]{id="physics.quantum-mechanics.energy-level"}测得是：

| 状态 | 钠（eV） | 氢（eV） |
| --- | --- | --- |
| 3s | $-5.14$ | $-1.51$ |
| 3p | $-3.04$ | $-1.51$ |
| 3d | $-1.52$ | $-1.51$ |

钠的三个为什么分开，而且 3s 最低、3d 几乎和氢一样？电子从 3p 跳到 3s，放出什么光？钠的 3p 其实是靠得很近的两级，这里取平均。

**为什么想到这么做**：最外层的电子，近似是在原子核和内层电子合成的:term[中心势]{id="physics.quantum-mechanics.central-potential"}里。它要是正好是$\frac1r$，三个能量就该一样。所以先找这个势能在哪里偏离了$\frac1r$，再看哪个状态去得了那里。

**推导**：原子核带$+11e$，内层电子带$-10e$，大多在离核百分之几$\mathrm{nm}$的范围里。电子在它们外面时，感到的只是一个$+e$，和氢一样。钻到里面，原子核没有被挡全，吸引就强得多。

所以$V$处处不高于氢的$V$，只在中间一小块里低很多。哪个状态的电子常到这一小块里，它的能量就低得多。

原点附近，$u$像$r^{l+1}$。$l$越大，$u$在那里越贴近 0。拿氢的 3s、3p、3d 来算，电子离核在$0.05\,\mathrm{nm}$以内的概率分别是

$$
9\times10^{-3},\qquad 1\times10^{-3},\qquad 4.5\times10^{-6} .
$$

这是数值算出的。真实的钠里数会变，次序和悬殊的程度可以拿来参考。

3s 去得最多，低了$3.6\,\mathrm{eV}$。3p 次之，低了$1.5\,\mathrm{eV}$。3d 几乎不去，它感到的势能就是$-\frac{e^2}{4\pi\varepsilon_0r}$，能量也就和氢的几乎一样。剩下的$0.01\,\mathrm{eV}$，一多半是因为它也会把内层电子微微拉偏。

从 3p:term[跃迁]{id="physics.quantum-mechanics.transition"}到 3s，由:term[频率条件]{id="physics.quantum-mechanics.frequency-condition"}，:term[光子]{id="physics.quantum-mechanics.photon"}的能量是${5.14-3.04=2.10\,\mathrm{eV}}$。由${hc=1240\,\mathrm{eV\cdot nm}}$，波长约$590\,\mathrm{nm}$，是黄光。老式的钠路灯发的就是它。

在氢里，单靠静电吸引，3p 到 3s 的能量差是 0，什么光也放不出。钠能发黄光，正是因为它的势能不是严格的$\frac1r$。

$n$相同、$l$小的能量低，多电子的原子大多这样。有时还会越过一级：钠的 4s 是$-1.95\,\mathrm{eV}$，比 3d 还低。元素周期表（periodic table）的排法就和这件事有关，见[多电子原子与元素周期表](lesson:physics.quantum-mechanics.atoms)。

## 常见误区

- 「$n$越大，$l$就越大。」$n$只给$l$划了上限。每个$n$都有${l=0}$的状态，30s 照样是圆的。它的$u$有 29 个:term[节点]{id="physics.quantum-mechanics.node"}，起伏全在沿半径的方向上。
- 「量子力学算出了玻尔的公式，可见电子确实在绕圈。」1s、2s 这些状态的$\psi$可以取成实函数，:term[概率流]{id="physics.quantum-mechanics.probability-current"}（probability current）处处是 0，什么也没有在转。${m\ne0}$的状态里，概率倒是绕着$z$轴流，却是整片地流，不在一条线上。
