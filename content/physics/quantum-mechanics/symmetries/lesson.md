---
id: physics.quantum-mechanics.symmetries
title: |
  对称性与守恒量
goal: |
  会把平移、转动和宇称写成算符，并说明它们和哈密顿量对易时对应的守恒量。
prerequisites: [physics.quantum-mechanics.time-evolution, physics.quantum-mechanics.angular-momentum, physics.quantum-mechanics.parity-and-nodes]
minutes: 120
summary: |
  任意平移、转动、翻转下不变，依次给出动量、角动量、宇称守恒。
status: reviewed
---

## 这一节要回答的问题

一整套实验，连同真空管、激光和原子，原样搬到隔壁房间再做一遍，结果一样。这话听上去像废话。

可是往下追问，就推得出动量守恒。凭什么？

## 讲解

### 把状态挪开

真空管里有一个原子，它的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function）是一个小包，峰在${x=0}$。把整套装置往右挪$a$，准备出来的小包，峰就在${x=a}$。新的波函数怎样写？

新曲线在$x$处的高度，就是老曲线在${x-a}$处的高度。所以新的波函数是$\psi(x-a)$。拿$e^{-x^2}$试一下，$e^{-(x-a)^2}$的确在${x=a}$处最高，减号没有写反。

::anchor{id="def-translation-operator"}
设$a$是实数。对直线上一个粒子的每个波函数$\psi$，规定${\bigl(\hat T(a)\psi\bigr)(x)=\psi(x-a)}$。$\hat T(a)$把状态整个往$x$的正方向挪$a$，叫作:term[平移算符]{id="physics.quantum-mechanics.translation-operator"}（translation operator）。三维里写成${\bigl(\hat T(\vb a)\psi\bigr)(\vb r)=\psi(\vb r-\vb a)}$，把状态挪开矢量$\vb a$。

读法：形状不变，只换了地方。

为什么把它当作:term[算符]{id="physics.quantum-mechanics.operator"}（operator）：两个状态:term[叠加]{id="physics.quantum-mechanics.superposition"}（superposition）以后再挪，和各自挪了再叠加，结果一样。它还有三条性质，都由定义直接看得出来：

- 接连挪两次，等于一次挪完，${\hat T(a)\hat T(b)=\hat T(a+b)}$。
- 挪过去还能挪回来，$\hat T(a)$的逆是$\hat T(-a)$。
- 两个状态一起挪，内积不变。在积分里把${x-a}$换成新的变量，就得到${\braket{\hat T\phi}{\hat T\psi}=\braket\phi\psi}$。

后两条合起来，有一个专门的名字。

::anchor{id="def-unitary-operator"}
设$\hat U$把状态空间里的每个矢量变成其中一个矢量，是线性的。如果它不改变任何两个矢量的内积，又有逆，就叫作:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}（unitary operator），物理书上常叫幺正算符。

读法：所有的状态一齐搬动，彼此的长短、夹角都不变。状态空间是有限维时，它在正交规范基（orthonormal basis）里的矩阵就是[酉矩阵](lesson:math.linear-algebra.hermitian-unitary#def-unitary)（unitary matrix）。

为什么要它：概率都由内积算出。内积不变，挪开以后的实验，才可能和原来的一模一样。

为什么要单独写「有逆」：无穷维时，内积不变推不出它。例如把第$n$个基矢变成第$n+1$个，内积都不变，可是没有谁变成第 1 个基矢。

$\hat T(a)$的边界情况有三个：

- 粒子关在:term[无限深方势阱]{id="physics.quantum-mechanics.infinite-square-well"}（infinite square well）里。小包一挪，就有一部分伸进墙里，这样的状态不在状态空间里。所以那里没有平移算符。
- 粒子在[周长是$C$的圆环](lesson:physics.quantum-mechanics.observables)上，$x$和${x+C}$是同一点。平移就是沿着环转过去，$\hat T(C)$什么也没有做。
- 把$\hat T(a)$从内积的一边挪到另一边，变成的是$\hat T(-a)$。所以它一般不是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），不对应能测的量。

### 一点一点挪，挪出动量

先看圆环，那里动量有真正的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），是${\psi_n=\frac1{\sqrt C}e^{ip_nx/\hbar}}$，${p_n=\frac{nh}C}$。把它挪开$a$：

$$
\hat T(a)\psi_n=\frac1{\sqrt C}\,e^{ip_n(x-a)/\hbar}=e^{-ip_na/\hbar}\,\psi_n .
$$

只多出一个相位。$|p_n|$越大，波长越短，同样挪一段，相位转得越多。

环上每个状态都能[按$\psi_n$展开](lesson:physics.quantum-mechanics.observables)。所以挪一个状态，就是给动量为$p$的每一份乘上$e^{-iap/\hbar}$。自然想把$\hat T(a)$写成$e^{-ia\hat p/\hbar}$。指数上面站着一个:term[算符]{id="physics.quantum-mechanics.operator"}，先要说清它是什么意思。

::anchor{id="def-generator"}
设$\hat G$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，状态空间有一组正交规范基$\ket n$，${\hat G\ket n=g_n\ket n}$。对实数$s$，规定$e^{-is\hat G/\hbar}$把${\sum_nc_n\ket n}$变成${\sum_nc_ne^{-isg_n/\hbar}\ket n}$。$G$的读数能连续地变时，求和换成积分。一族算符写成${\hat U(s)=e^{-is\hat G/\hbar}}$时，$\hat G$叫作这一族的:term[生成元]{id="physics.quantum-mechanics.symmetry-generator"}（generator）。

读法：$G$的读数离 0 越远，$s$每增加一点，那一份的相位就转得越多。

为什么这样规定：在本征态上，$\hat G$只是乘一个数，数的指数没有疑问。每一份只乘上模是 1 的数，所以每个$\hat U(s)$都是:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}。${s=0}$时什么也没有做，接连两次，两个$s$相加。

边界情况有两个：

- $\hat G$加上一个实数$c$，每个矢量都只多乘同一个相位$e^{-isc/\hbar}$，状态没有变。所以只看状态怎样动，生成元差一个常数是定不下来的。
- 指数的级数不能随便往$\psi$上套，见下面。

把指数形式上写成级数，${e^{-ia\hat p/\hbar}\psi}$就成了${\psi-a\psi'+\frac{a^2}2\psi''-\cdots}$。它正是$\psi(x-a)$的泰勒级数（Taylor series），看上去已经证完了。

可是取一个光滑的小包，只在 0 到 1 之间不是 0，把它往右挪 5。在${x=5.5}$处，$\psi$和它的各阶导数都是 0，级数加起来是 0。小包却真的到了那里。所以这里按展开来规定，不靠级数。

::anchor{id="thm-momentum-generates"}
**定理（动量生成平移）**　对圆环上或整条直线上的粒子，:term[动量算符]{id="physics.quantum-mechanics.momentum-operator"}（momentum operator）$\hat p$是平移的生成元，${\hat T(a)=e^{-ia\hat p/\hbar}}$。$\psi$可导时，还有${i\hbar\pdv{}a\hat T(a)\psi=\hat p\,\hat T(a)\psi}$。

:::proof
**证明**：圆环上，每个$\psi_n$乘上$e^{-iap_n/\hbar}$，前面已经算过。平移不改变长度，所以能逐项作用到级数上，这正是上面的规定。

直线上没有动量的本征态，要按[波数的成分](lesson:physics.quantum-mechanics.uncertainty-wave-packets#def-wavenumber-components)展开。由[傅里叶变换的性质](lesson:math.pde.fourier-transform#thm-fourier-properties)（1），函数挪开$a$，波数为$k$的成分就乘上$e^{-ika}$。${p=\hbar k}$，它就是$e^{-iap/\hbar}$。这对绝对可积的$\psi$成立，别的状态由它们逼近。

最后一式直接求导：${i\hbar\pdv{}a\psi(x-a)=-i\hbar\,\psi'(x-a)}$。右边正是$\hat p$作用在挪过的函数上。
:::

读法：状态随$a$变得多快，由动量说了算。$a$很小时，${\hat T(a)\psi\approx\psi-\frac{ia}\hbar\hat p\psi}$，挪一点点，多出来的一份正比于$\hat p\psi$。

它和:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}（Schrödinger equation）${i\hbar\dv{}t\ket\psi=\hat H\ket\psi}$一个样子。等一段时间，也是一种挪动，生成元是能量。[薛定谔绘景与海森伯绘景](lesson:physics.quantum-mechanics.heisenberg-picture)会细讲。

三维里每个方向各有一个，${\hat T(\vb a)=e^{-i\vb a\cdot\hat{\vb p}/\hbar}}$。

### 转动和角动量

转动照样办。氢原子之类的原子里，有的状态是${\psi=xf(r)}$，沿$x$轴有两瓣。绕$z$轴逆时针转$30^\circ$，两瓣就指向$30^\circ$的方向。

::anchor{id="def-rotation-operator"}
设$\uv n$是过原点的一根轴的方向，$\alpha$是实数。规定${\bigl(\hat R_{\uv n}(\alpha)\psi\bigr)(\vb r)=\psi(\vb r')}$，$\vb r'$是把$\vb r$绕这根轴倒转$\alpha$得到的点。$\hat R_{\uv n}(\alpha)$把状态绕这根轴转过$\alpha$，叫作:term[转动算符]{id="physics.quantum-mechanics.rotation-operator"}（rotation operator）。转向按右手定，拇指顺着$\uv n$，四指弯的方向是正的。

绕$z$轴的写作$\hat R_z(\alpha)$。读法：要知道新状态在$\vb r$处的值，就倒转回去，到老状态里查。

它也是:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}。转动不改变体积，内积就不变。倒转同样的角，就是它的逆。

边界情况：转动总是绕过原点的轴。原点挪开，轴就换了一根，下面的角动量也要对新的原点算。

用球坐标（spherical coordinates），绕$z$轴转，就是把$\varphi$换成${\varphi-\alpha}$。状态$RY_l^m$里，和$\varphi$有关的因子是$e^{im\varphi}$。所以

$$
\hat R_z(\alpha)\,RY_l^m=e^{-im\alpha}\,RY_l^m .
$$

::anchor{id="thm-angular-momentum-generates"}
**定理（角动量生成转动）**　对三维空间里的一个粒子，:term[角动量算符]{id="physics.quantum-mechanics.angular-momentum-operator"}（angular momentum operator）沿转轴的分量，是绕这根轴转动的:term[生成元]{id="physics.quantum-mechanics.symmetry-generator"}：${\hat R_z(\alpha)=e^{-i\alpha\hat L_z/\hbar}}$，${\hat R_{\uv n}(\alpha)=e^{-i\alpha\,\uv n\cdot\hat{\vb L}/\hbar}}$。

:::proof
**证明**：[${\frac{u_k}rY_l^m}$组成状态空间的正交规范基](lesson:physics.quantum-mechanics.angular-momentum#thm-orbital-basis)，每个都是$\hat L_z$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，读数是$m\hbar$。上面的式子说，转动给它乘上$e^{-i\alpha m\hbar/\hbar}$，正合生成元的规定。

$z$轴是随手取的。把$\uv n$取作新的$z$轴，另两根[照右手配好](lesson:physics.quantum-mechanics.angular-momentum#def-general-angular-momentum)，沿它的角动量是$\uv n\cdot\hat{\vb L}$，上面的话照样成立。
:::

读法：绕哪根轴转，归沿那根轴的角动量管。

符号可以拿两瓣的状态验。它转过$\alpha$，应当成为${(x\cos\alpha+y\sin\alpha)f(r)}$。转$90^\circ$，它变成$yf(r)$，两瓣沿着$y$轴。从$z$轴正方向看下去，是逆时针，正合右手。

边界情况：转满一圈，每一份乘上${e^{-2\pi im}=1}$。$m$是整数，所以状态回到原样。

### 转动的次序

[角动量算符](lesson:physics.quantum-mechanics.angular-momentum#thm-angular-commutators)那一节欠着一件事。拿一本书转两次，次序不同，停下来的样子就不同，见几何图像的第二幅图。由此也推得出三个分量的:term[对易]{id="physics.quantum-mechanics.commutator"}（commute）关系。

$90^\circ$太大，换成很小的角$\varepsilon$。先绕$y$轴转、再绕$x$轴转，和倒过来做，差一点点。算到$\varepsilon^2$为止，前一种做法，正好比后一种多绕$z$轴转了$\varepsilon^2$。这是空间里转动的几何，第 5 题用矩阵来验。

状态跟着转，写在右边的先做。取够光滑、在远处降得够快的$\psi$，准到$\varepsilon^2$就有

$$
\hat R_x(\varepsilon)\hat R_y(\varepsilon)-\hat R_y(\varepsilon)\hat R_x(\varepsilon)\approx\hat R_z(\varepsilon^2)-1 .
$$

把左边每个转动展开到平方项，例如${\hat R_x(\varepsilon)\approx1-\frac{i\varepsilon}\hbar\hat L_x-\frac{\varepsilon^2}{2\hbar^2}\hat L_x^2}$。相乘再相减，一次项和各自的平方项都抵消，只剩交叉的两项。右边只要展开到一次。于是

$$
-\frac{\varepsilon^2}{\hbar^2}\bigl(\hat L_x\hat L_y-\hat L_y\hat L_x\bigr)=-\frac{i\varepsilon^2}\hbar\hat L_z .
$$

比较两边的$\varepsilon^2$，得到${\comm{\hat L_x}{\hat L_y}=i\hbar\hat L_z}$。三根轴轮换，得到另外两个。

读法：角动量的三个分量不能换次序，因为空间里的转动不能换次序。

这里没有用到${\comm{\hat x}{\hat p}=i\hbar}$，也没有问$\hat{\vb L}$长什么样，只用了「它们生成转动」。:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）写不成$\hat{\vb r}\times\hat{\vb p}$，却守同样的规矩，道理就在这里，见[自旋与泡利矩阵](lesson:physics.quantum-mechanics.spin)。

### 对着原点翻转

[宇称与节点](lesson:physics.quantum-mechanics.parity-and-nodes#def-parity)把曲线左右翻转，看它变不变。这个动作也写成:term[算符]{id="physics.quantum-mechanics.operator"}。

::anchor{id="def-parity-operator"}
对三维的:term[波函数]{id="physics.quantum-mechanics.wave-function"}，规定${\bigl(\hat\Pi\psi\bigr)(\vb r)=\psi(-\vb r)}$，在直线上是${\bigl(\hat\Pi\psi\bigr)(x)=\psi(-x)}$。$\hat\Pi$叫作:term[宇称算符]{id="physics.quantum-mechanics.parity-operator"}（parity operator）。

读法：每个坐标都变号，整个状态对着原点翻转。

为什么要写成算符：写成算符以后，就能问它和$\hat H$能不能换次序，也能问它有什么读数。

::anchor{id="thm-parity-operator"}
**定理**　$\hat\Pi$既是:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}，又是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}。它的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）只有 1 和$-1$。每个状态或者是:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，或者是两种本征态之和。

:::proof
**证明**：在积分里把$\vb r$换成$-\vb r$，得${\braket\phi{\hat\Pi\psi}=\braket{\hat\Pi\phi}\psi}$，所以它是厄米的。翻两次还原，${\hat\Pi^2=1}$，它的逆就是自己。于是${\braket{\hat\Pi\phi}{\hat\Pi\psi}=\braket\phi{\hat\Pi^2\psi}=\braket\phi\psi}$，它又是酉的。

设${\hat\Pi\psi=c\psi}$，再翻一次得${c^2=1}$。所以$c$只能是 1 或$-1$。最后，${\psi=\frac12(\psi+\hat\Pi\psi)+\frac12(\psi-\hat\Pi\psi)}$。前一半翻转以后不变，后一半变号，其中一个可以是零矢量。
:::

读法：平移和转动的算符一般没有读数，翻转却有。所以:term[宇称]{id="physics.quantum-mechanics.parity"}（parity）自己就是一个:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable），读到 1 叫偶，读到$-1$叫奇。三维里也照这个说法。

$RY_l^m$的宇称是$(-1)^l$，和$m$没有关系。[$r^lY_l^m$是直角坐标的$l$次齐次多项式](lesson:math.pde.spherical-harmonics)（homogeneous polynomial），三个坐标一齐变号，每一项都多出$(-1)^l$。

再看翻转怎样改变别的算符。先翻转，乘上$x$，再翻回来，得到的是$-x\psi(\vb r)$。对$x$求导也多出一个负号。所以

$$
\hat\Pi\hat{\vb r}\hat\Pi=-\hat{\vb r},\qquad \hat\Pi\hat{\vb p}\hat\Pi=-\hat{\vb p},\qquad \hat\Pi\hat{\vb L}\hat\Pi=\hat{\vb L} .
$$

$\hat{\vb L}$是前两个的叉积，两个负号抵消。读法：翻转以后，位置和速度都反了向，角动量却没有反。

边界情况：

- 三维里的翻转没有「一点点」，只有翻和不翻两样。从不动开始慢慢地挪、慢慢地转，怎样也做不成它。
- 平常照的镜子只反一个方向，不是三个。对着$xy$平面照镜子，等于先绕$z$轴转$180^\circ$，再对着原点翻转。两者只差一次转动。

### 系统的对称性

一个不受力的粒子，先挪开再等一会儿，和先等一会儿再挪开，得到同一个状态矢量。在${x=0}$处放一个势阱，就不一样了：先挪开的那个，碰不到阱。

::anchor{id="def-symmetry"}
设$\hat U$是不随时间变的:term[酉算符]{id="physics.quantum-mechanics.unitary-operator"}，$\hat H$是系统的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）。如果在每一时刻，凡是$\hat H$能作用的状态，用$\hat U$变过以后$\hat H$仍能作用，并且${\hat U\hat H\ket\psi=\hat H\hat U\ket\psi}$，就说$\hat U$是这个系统的一种:term[对称性]{id="physics.quantum-mechanics.quantum-symmetry"}（symmetry），也说系统在$\hat U$下不变。状态空间是有限维时，就是要求$\hat U$和$\hat H$:term[对易]{id="physics.quantum-mechanics.commutator"}。

为什么这样定义，看下面这条就明白。

::anchor{id="thm-symmetry-solutions"}
**定理**　设$\hat U$是系统的一种对称性，$\ket{\psi(t)}$满足这个系统的一般的:term[薛定谔方程]{id="physics.quantum-mechanics.schrodinger-equation"}。那么$\hat U\ket{\psi(t)}$也满足同一个方程。

:::proof
**证明**：$\hat U$不随时间变，又不改变长度，求导可以穿过它。所以

$$
i\hbar\dv{}t\,\hat U\ket\psi=\hat U\hat H\ket\psi=\hat H\,\hat U\ket\psi .
$$
:::

读法：先变再等，和先等再变，得到同一个矢量。隔壁那套实验的每一刻，都是这边同一刻的原样照搬。仪器也一起搬了过去，内积不变，每个读数的概率就都不变。

一个粒子的能量是动能加势能时，只要查势能。平移、转动和翻转都不改变$\hat{\vb p}^2$，所以只要问：把每一点都挪过去，$V$还是不是原来的$V$。

边界情况有四个：

- 系统对称，不等于状态对称。圆的势能里，把沿$x$轴的两瓣转$90^\circ$，得到的是另一个状态，见[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)。
- 要的是同一个矢量。只差一个随时间转的相位，还不够，例 1 的（2）就是这样。
- 有的变换把每个内积变成它的共轭，概率也不变，叫作反酉的（antiunitary）。把运动倒着放就是这一类，这里不讲。
- 自然界到底有哪些对称，坐着想是定不下来的，要由实验来说。第 7 题就是一次出人意料的回答。

### 对称给出守恒量

::anchor{id="thm-symmetry-conservation"}
**定理（对称与守恒）**　设状态空间是有限维的，$\hat G$是不随时间变的:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}。下面两件事，由一件就推得出另一件。（1）对每个实数$s$，$e^{-is\hat G/\hbar}$都是系统的:term[对称性]{id="physics.quantum-mechanics.quantum-symmetry"}。（2）$\hat G$和每一时刻的$\hat H$:term[对易]{id="physics.quantum-mechanics.commutator"}，也就是$G$是:term[守恒量]{id="physics.quantum-mechanics.conserved-quantity"}（conserved quantity）。

:::proof
**证明**：先设（2）。取一个时刻，$\hat G$和$\hat H$有一组[共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}](lesson:physics.quantum-mechanics.generalized-uncertainty#thm-common-eigenbasis)组成的正交规范基。在每个基矢上，$e^{-is\hat G/\hbar}$和$\hat H$都只是乘一个数，次序无所谓。所以（1）成立。

再设（1）。$e^{-is\hat G/\hbar}$的每个:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}（matrix element），都是有限个$e^{-isg_n/\hbar}$的组合，可以对$s$求导。它在${s=0}$处的导数是$-\frac i\hbar\hat G$。把${e^{-is\hat G/\hbar}\hat H=\hat He^{-is\hat G/\hbar}}$的两边都在${s=0}$处求导，得${\hat G\hat H=\hat H\hat G}$。
:::

读法：一族能一点一点做的对称，配着一个守恒量。守恒的就是这一族的:term[生成元]{id="physics.quantum-mechanics.symmetry-generator"}。

状态空间是无穷维时，这里也这样用，严格的说法要泛函分析（functional analysis），这里不讲。这时看（1），比逐点看$\hat G$和$\hat H$交换不交换可靠。

势阱里的动量就是例子。那里[逐点交换，动量却不守恒](lesson:physics.quantum-mechanics.time-evolution#def-conserved-quantity)。现在一眼就看得出：状态一挪就伸进墙里，根本没有平移这一族对称。

::anchor{id="thm-parity-conserved"}
**定理**　设:term[宇称算符]{id="physics.quantum-mechanics.parity-operator"}$\hat\Pi$是系统的对称性，每一时刻$\hat H$的本征态又能组成状态空间的正交规范基。那么:term[宇称]{id="physics.quantum-mechanics.parity"}是守恒量。

:::proof
**证明**：取$\hat H$的一个:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}$E$。$\psi$属于$E$时，${\hat H\hat\Pi\psi=\hat\Pi\hat H\psi=E\,\hat\Pi\psi}$。所以$\hat\Pi\psi$也属于$E$，偶、奇两半${\frac12(\psi\pm\hat\Pi\psi)}$也就都是。

属于$E$的状态，就这样分成偶的和奇的两部分，彼此正交。在每一部分里各取一组正交规范基，再对每个$E$都这样做。合起来，就是$\hat H$和$\hat\Pi$共同的本征态组成的基。
:::

读法：读到偶、读到奇的[概率，都不随时间变](lesson:physics.quantum-mechanics.time-evolution#thm-conserved-distribution)。本征态不够用时，例如电子能飞走，也是这样。$\hat\Pi\ket\psi$也是方程的解，偶、奇两半就各是解，长度都不变。

反过来，本征态够用时，[宇称守恒](lesson:physics.quantum-mechanics.time-evolution#def-conserved-quantity)就有共同的基，$\hat\Pi$和$\hat H$对易，是对称性。

把常用的几种排在一起：

| 系统在什么下不变 | 守恒量 |
| --- | --- |
| 沿$x$方向挪任意一段 | 动量的$x$分量 |
| 绕$z$轴转任意角 | $L_z$ |
| 绕过原点的每一根轴转任意角 | $\hat{\vb L}$的三个分量，还有$L^2$ |
| 对着原点翻转 | 宇称 |
| 等任意一段时间（$\hat H$不随时间变） | 能量 |

第三行里，三个分量各自守恒，它们彼此却不:term[相容]{id="physics.quantum-mechanics.compatible-observables"}（compatible）。「守恒」说的只是和能量相容。$\hat L^2$是三个平方之和，也就和$\hat H$对易。

现在回答开头的问题。一个粒子在固定的势能里，挪哪一段都不变，$V$就只能是常数。搬实验的时候，却是每样东西一起搬。

拿两个粒子来看，它们沿直线运动，势能只看距离，是$V(x_1-x_2)$。两个一起挪$a$，:term[波函数]{id="physics.quantum-mechanics.wave-function"}变成${\Psi(x_1-a,\,x_2-a)}$。每个坐标各贡献一个动量，所以这一族平移的生成元是${\hat p_1+\hat p_2}$。

${x_1-x_2}$没有变，势能也就没有变。系统在每一个$a$下都不变，所以${p_1+p_2}$守恒。粒子再多也一样，守恒的是总动量。只挪其中一个，距离就变了，单独的$p_1$一般不守恒。

「搬到隔壁，结果一样」不是废话。有关的东西全搬过去，势能又只看相对位置，$\hat H$挪多少都不变，总动量守恒。只搬一部分，也会有结果一样、动量却不守恒的，见例 1 的（2）。

经典力学里，同样的道理叫:term[诺特定理]{id="physics.analytical-mechanics.noether-theorem"}（Noether's theorem），见[诺特定理](lesson:physics.analytical-mechanics.noether-theorem)。那里也有「生成元」这个词，指的是坐标往哪边挪。

### 只剩一部分对称

把一个原子放进沿$z$轴的弱电场，电子的势能成了${V(r)+Kz}$。电子逃出去的机会不计。原来的:term[守恒量]{id="physics.quantum-mechanics.conserved-quantity"}，还剩哪些？

不必算:term[对易子]{id="physics.quantum-mechanics.commutator"}，一样一样地动它就行：

- 绕$z$轴转，到原点的距离和高度都不变，所以$L_z$还守恒。
- 绕水平的轴转，高度会变，$L_x$、$L_y$不再守恒。
- 对着原点翻转，$z$变号，:term[宇称]{id="physics.quantum-mechanics.parity"}不再守恒。

$L^2$也不守恒，[角动量算符](lesson:physics.quantum-mechanics.angular-momentum)第 5 题（3）算过，它和$\hat z$不对易。

读法：外面加进来一样东西，看它在哪些动作下还不变。由平移、转动、翻转来的守恒量，还剩哪些就数得出来。

### 对称使能级重合

::anchor{id="thm-symmetry-degeneracy"}
**定理（对称与:term[简并]{id="physics.quantum-mechanics.degeneracy"}，degeneracy）**　设$\ket\psi$是$\hat H$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，能量是$E$。线性:term[算符]{id="physics.quantum-mechanics.operator"}$\hat A$、$\hat B$都和$\hat H$:term[对易]{id="physics.quantum-mechanics.commutator"}，可以在能量是$E$的本征态上反复作用，得到的或者是零矢量，或者仍是能量为$E$的本征态。如果${\hat A\hat B\ket\psi\ne\hat B\hat A\ket\psi}$，那么$E$是简并的。

:::proof
**证明**：假如$E$不简并，能量是$E$的只有$\ket\psi$的倍数。所以${\hat A\ket\psi=a\ket\psi}$，${\hat B\ket\psi=b\ket\psi}$。两种次序都得到$ab\ket\psi$，和条件矛盾。
:::

读法：两个守恒的算符，次序一换结果就不同，一个状态装不下它们。

用到:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential）上，取$\hat L_x$、$\hat L_y$。处在${m\ne0}$的$RY_l^m$里，两种次序相差${i\hbar\hat L_z\psi=im\hbar^2\psi}$，不是 0。所以${l\ge1}$的:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）一定简并，不必去解方程。

定理没有说几重。要数出几重，再看$\hat L_\pm$。它们也和$\hat H$对易，从一个$m$反复升降，就走遍${2l+1}$个，能量都一样。[解径向方程](lesson:physics.quantum-mechanics.central-potentials#thm-m-degeneracy)得到过同样的结论，现在知道它来自转动。

::anchor{id="thm-nondegenerate-symmetry"}
**推论**　设$\hat U$是系统的:term[对称性]{id="physics.quantum-mechanics.quantum-symmetry"}，$\ket\psi$是$\hat H$的本征态，它的能级不简并。那么$\hat U\ket\psi$只比$\ket\psi$多一个常数相位，是同一个状态。

:::proof
**证明**：$\hat U\ket\psi$也是能量为$E$的本征态，只能是$\ket\psi$的倍数。$\hat U$不改变长度，这个倍数的模是 1。
:::

取${\hat U=\hat\Pi}$，相位只能是 1 或$-1$，状态就有确定的:term[宇称]{id="physics.quantum-mechanics.parity"}。[一维束缚态的那条定理](lesson:physics.quantum-mechanics.parity-and-nodes#thm-parity)靠的就是它。

那里的例外也对得上。正中间立一堵无限高的墙，势能仍旧左右对称，可是能级简并了。只待在左边的状态，就没有确定的宇称。

边界情况：看到简并，不等于背后有一眼看得出的对称。立方盒子的[偶然简并](lesson:physics.quantum-mechanics.three-dimensional-box#def-accidental-degeneracy)，对调三条边解释不了。氢原子的 2s 和 2p 能量相同，靠的也不是转动，见[氢原子的能级](lesson:physics.quantum-mechanics.hydrogen-energy-levels)。这类多出来的对称怎样找，第 6 题做一个。

把一个系统的对称收在一起，再按它们给状态分类，是[群表示](lesson:math.representation-theory.representations)的事，这里不讲。

### 翻转变号的量

::anchor{id="thm-parity-selection"}
**定理（:term[宇称]{id="physics.quantum-mechanics.parity"}的:term[选择定则]{id="physics.quantum-mechanics.selection-rule"}，selection rule）**　设:term[算符]{id="physics.quantum-mechanics.operator"}$\hat Q$满足${\hat\Pi\hat Q\hat\Pi=-\hat Q}$，$\ket m$、$\ket n$是两个状态，$\hat Q$能作用在$\ket n$上。如果两者都有确定的宇称，而且相同，那么${\mel m{\hat Q}n=0}$。

:::proof
**证明**：两者翻转以后多出同一个因子$\eta$，${\eta=\pm1}$，${\eta^2=1}$。所以

$$
\mel m{\hat Q}n=\braket{\hat\Pi m}{\hat Q\hat\Pi n}=\mel m{\hat\Pi\hat Q\hat\Pi}n=-\mel m{\hat Q}n .
$$

一个数等于自己的相反数，只能是 0。
:::

读法：翻转以后变号的量，只能把偶的和奇的连起来。

位置$\hat{\vb r}$就是这样的量，电子的:term[电偶极矩]{id="physics.electromagnetism.dipole-moment"}（electric dipole moment）$-e\hat{\vb r}$也是。取${m=n}$，就知道宇称确定的状态里，它们的平均都是 0。原子吸收光时，哪两级之间不能直接跳，也从这里看起，见[原子的辐射跃迁与选择定则](lesson:physics.quantum-mechanics.radiative-transitions)。

边界情况：宇称不同，定理就什么也没说。:term[矩阵元]{id="physics.quantum-mechanics.matrix-element"}还可以因为别的缘故是 0。例如${l=0}$和${l=3}$一偶一奇，$\hat x$连它们的矩阵元仍旧是 0。

## 几何图像

![三格并排。左格是一条不对称的峰，虚线是原来的，蓝色实线是同样的形状，往右挪了 a，两个峰顶之间标着向右的箭头 a。中格是从 z 轴正方向看下去的 xy 平面，x 轴向右，y 轴向上，虚线的两瓣沿着 x 轴，蓝色的两瓣转过了 30 度，指向右上和左下，右上的一瓣标着加号，左下的一瓣标着减号，右边一小段弧形箭头标着逆时针的 30 度。右格的虚线是同一条不对称的峰，大半在 0 的右边，蓝色实线是它对着 0 左右翻转以后的样子，大半在左边](moves.svg)

虚线是原来的状态，蓝线是变过以后的状态。左边是:term[平移算符]{id="physics.quantum-mechanics.translation-operator"}，中间是绕$z$轴的:term[转动算符]{id="physics.quantum-mechanics.rotation-operator"}，右边是:term[宇称算符]{id="physics.quantum-mechanics.parity-operator"}。

![上下两行，每行三本书，中间用箭头连着。书竖着放时，蓝色的封面朝着看图的人，书顶朝上。上一行先绕 z 轴转 90 度，封面转到朝右，书顶仍朝上，再绕 x 轴转 90 度，封面仍朝右，书顶转到朝前。下一行先绕 x 轴转 90 度，封面转到朝下，书顶朝前，再绕 z 轴转 90 度，封面仍朝下，书顶转到朝右。左下角画着坐标轴，x 向右，z 向上，y 指向纸里](book.svg)

同一本书，同样的两次转动，只是换了次序。「前」是朝着看图的人。停下来时，上一行封面朝右，下一行封面朝下。每次的转向都按右手定。

![四格并排，每格里上下两个圆点是两个质子，z 轴竖直。第一格标着 1σg，一整团，全是加号，下面写着 m 的绝对值是 0，偶。第二格标着 1σu，上下各一团，上面加号，下面减号，中间一条水平的虚线，写着 0，奇。第三格标着 1πu，左右各一条竖长的瓣，右边加号，左边减号，中间一条竖直的虚线，写着 1，奇。第四格标着 1πg，四瓣，右上和左下是加号，左上和右下是减号，中间有水平和竖直两条虚线，写着 1，偶](h2plus.svg)

这是例 2 的四种状态，过两个质子的截面，$z$轴竖直。蓝色的地方$\psi$是正的，虚线围着的地方是负的，点线上${\psi=0}$。把一格对着两个质子的正中间翻转，正负不变的是 g，正负对调的是 u。形状由简单的式子拼成，只示意对称的样子。

## 例题

### 例 1　搬到隔壁，搬到楼上

真空管里有一个原子，质量是$m$，在地面附近下落，势能是$mgz$，$z$轴朝上。下面各查一查：换了地方以后，系统还是不是原来的系统，动量的哪一部分守恒。

（1）沿水平方向搬开$a$。（2）往楼上搬高$b$。（3）把地球也算进系统，和原子一起往上挪$b$。（4）换一个系统：晶体里的一个电子，沿$x$方向，势能每隔$d$重复一次。

**为什么想到这么做**：动能在平移下不变，只要看势能。先挪回来，乘上$V$，再挪过去，得到的是挪过的势能：${\hat T(a)V(x)\hat T(a)^{-1}=V(x-a)}$。

**推导**：（1）水平方向是$x$。$mgz$里没有$x$，不管搬多远都不变。所以水平动量守恒。

（2）沿$z$轴搬高$b$，

$$
\hat T(b)\,\hat H\,\hat T(b)^{-1}=\frac{\hat{\vb p}^2}{2m}+mg(z-b)=\hat H-mgb .
$$

多出一个常数，两者不:term[对易]{id="physics.quantum-mechanics.commutator"}，所以这不是:term[对称性]{id="physics.quantum-mechanics.quantum-symmetry"}，竖直动量不守恒。

它变多快，也在这个式子里。$b$很小时，把$\hat T(b)$写成${1-\frac{ib}\hbar\hat p_z}$。比较两边$b$的一次项，得${\frac i\hbar\comm{\hat H}{\hat p_z}=-mg}$。由[平均值的变化率](lesson:physics.quantum-mechanics.time-evolution#thm-expectation-rate)，$\expval{p_z}$每秒减少$mg$。

可是在楼上做实验，原子不是照样下落吗？的确，$\hat T(b)\ket{\psi(t)}$乘上$e^{-imgbt/\hbar}$，就满足方程。单独一套实验里，这个相位看不出来，楼上楼下的结果一样。

两处的状态:term[叠加]{id="physics.quantum-mechanics.superposition"}起来，它就看得出来。1975 年，有人把一束中子分成高低两路再合起来，看到强弱随高度差起伏，正是这个相位。

（3）地球的高度记作$z_{\mathrm E}$，势能只看${z-z_{\mathrm E}}$。两者一起挪，差不变，势能就不变。所以原子和地球在$z$方向的总动量守恒。原子每秒少掉的$mg$，都到了地球那里。

（4）只有挪$d$的整数倍，势能才处处和原来重合（假设没有更短的重复距离）。剩下的只是一格一格的平移，做不了一点点。所以推不出动量守恒，动量一般也确实不守恒。这样的对称还管着什么，见第 4 题。

光看「结果一样」，推不出守恒，要看$\hat H$是不是挪多少都不变。单看原子，水平搬不变，往上搬就多出一个常数。连地球一起搬，往哪边都不变。

### 例 2　氢分子离子的四种标记

两个质子共用一个电子，叫作氢分子离子（hydrogen molecular ion）。把两个质子当作不动，放在$z$轴上，正中间是原点。不计:term[自旋]{id="physics.quantum-mechanics.spin"}。光谱学家给电子的状态起名，例如$1\sigma_{\mathrm g}$、$1\pi_{\mathrm u}$。

希腊字母说的是$L_z$的读数$m\hbar$。σ 是${m=0}$，π 是${|m|=1}$。下标说的是:term[宇称]{id="physics.quantum-mechanics.parity"}，g 是偶（德文 gerade），u 是奇（ungerade）。前面的数，是同一种标记里按能量从低到高的编号。

（1）为什么用这两样来标，不用$l$？（2）σ 和 π 的:term[能级]{id="physics.quantum-mechanics.energy-level"}，各至少是几重？（3）两个质子离得远时，把每个质子旁边的状态相加、相减，得到的各该怎样标？

**为什么想到这么做**：方程不好解。可是标记只和对称有关，看势能在哪些动作下不变就够了。

**推导**：（1）势能只看电子到两个质子的距离$r_1$、$r_2$，两者对调也不变。

- 绕$z$轴转，两个距离都不变，所以$L_z$守恒。
- 对着原点翻转，两个距离对调，势能不变，所以宇称守恒。
- 绕$x$轴转一个小角，势能就变了，$L_x$不守恒。

$L^2$也不守恒。取只和$r$有关的$f(r)$，${\hat L^2f=0}$。乘上势能以后，$Vf$不再是圆的，${\hat L^2(Vf)\ne0}$。次序一换结果就不同，所以$l$不能用来编号。

$\hat\Pi$和$\hat L_z$可以交换，能量确定的状态就能选成两样都确定的，正好两个标记。

（2）再看一种动作：对着$yz$平面照镜子，把$x$变成$-x$，记作$\hat M$。$r_1$、$r_2$不变，它也是一种:term[对称性]{id="physics.quantum-mechanics.quantum-symmetry"}。镜子里，绕$z$轴的转向反了过来，所以${\hat M\hat L_z=-\hat L_z\hat M}$。

作用在${m\ne0}$的状态上，两种次序差一个负号，又都不是 0。由对称使能级重合的那条定理，π 的能级至少两重：$m$和$-m$的能量相同。${m=0}$时两种次序都得 0，定理什么也没说。所以 σ 只能说至少一重，可以不:term[简并]{id="physics.quantum-mechanics.degeneracy"}。

（3）每个质子旁边，取一个圆的函数$f(r_1)$、$f(r_2)$。翻转把两者对调。所以${f(r_1)+f(r_2)}$是偶的，是$\sigma_{\mathrm g}$。${f(r_1)-f(r_2)}$是奇的，是$\sigma_{\mathrm u}$，在正中间的平面上是 0。

再取沿$x$轴的两瓣，$xf(r_1)$、$xf(r_2)$。翻转除了把两者对调，$x$还要变号。所以相加的${x\bigl[f(r_1)+f(r_2)\bigr]}$是奇的，是$\pi_{\mathrm u}$。相减的反而是偶的，是$\pi_{\mathrm g}$。

$xf(r_1)$里，${m=1}$和${m=-1}$各占一半。把$x$换成${x\pm iy}$，就得到$L_z$确定的那两个。

没有解方程，四种状态已经分得清清楚楚。g 和 u 说的是翻转以后变不变号，不是相加还是相减，σ 和 π 正好相反。换成一头碳、一头氧的一氧化碳，两头不能对调，g 和 u 就没有了，σ 和 π 还能用。

## 常见误区

- 「:term[守恒量]{id="physics.quantum-mechanics.conserved-quantity"}越多，能同时确定的读数就越多。」守恒说的是各自和能量:term[相容]{id="physics.quantum-mechanics.compatible-observables"}，不是彼此相容。圆的势能里，$L_x$、$L_y$、$L_z$都守恒，有两个同时确定，就只能三个都是 0。
- 「:term[能级]{id="physics.quantum-mechanics.energy-level"}一:term[简并]{id="physics.quantum-mechanics.degeneracy"}，状态就没有确定的:term[宇称]{id="physics.quantum-mechanics.parity"}。」不简并保证有，简并不保证没有。圆的势能里，能级要是只有一个$l$，这一级的每个状态，宇称都是$(-1)^l$。
- 「系统的对称，会在能量最低的状态上原样看到。」能级不简并时是这样。氟原子的外层缺一个电子，能量最低的状态不只一个。单独拿一个来看，就可以不圆，见[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)第 7 题。
