---
id: physics.quantum-mechanics.angular-momentum
title: |
  角动量算符
goal: |
  会用角动量的对易关系和升降算符求$L^2$和$L_z$的本征值。
prerequisites: [physics.quantum-mechanics.generalized-uncertainty, physics.quantum-mechanics.central-potentials]
minutes: 120
summary: |
  $J^2$、$J_z$的读数是$j(j+1)\hbar^2$、$m\hbar$，$m$从$-j$到$j$隔 1 取；轨道的$j$是整数。
status: reviewed
---

## 这一节要回答的问题

原子里的一个电子，处在${l=1}$、${m=1}$的状态。它的角动量在$z$轴上的分量是$\hbar$，这已经是${l=1}$时最大的了。

照理说，分量取到最大，角动量就该整个指着$z$轴。可是它的大小是$\sqrt2\,\hbar$，比这个分量还长出四成。它为什么总不肯指准一个方向？

## 讲解

### 把角动量写成算符

经典力学里，质点对原点的角动量（angular momentum）是[${\vb L=\vb r\times m\vb v}$](lesson:physics.newtonian-mechanics.angular-momentum#def-angular-momentum)。没有磁场时，$m\vb v$就是动量$\vb p$。照[叉积的定义](lesson:math.linear-algebra.cross-product#def-cross-product)（cross product），它沿$z$轴的分量是${xp_y-yp_x}$。

照:term[量子化规则]{id="physics.quantum-mechanics.quantization-rule"}（quantization rule），把动量换成求导，就得到一个:term[算符]{id="physics.quantum-mechanics.operator"}（operator）。拿它作用在${\psi=(x+iy)f(r)}$上看一看。$r$是到原点的距离，$f$只和$r$有关。

先看$f(r)$这个因子。${\pdv fx=\frac xrf'}$，${\pdv fy=\frac yrf'}$，所以${x\pdv fy-y\pdv fx=0}$。求导只碰得到${x+iy}$：

$$
-i\hbar\Bigl(x\pdv{}y-y\pdv{}x\Bigr)(x+iy)f=-i\hbar\,(ix-y)f=\hbar\,(x+iy)f .
$$

得到的还是原来的$\psi$，只多了一个$\hbar$。所以在这个状态里，角动量的$z$分量是确定的，就是$\hbar$。没有解方程，也没有问$f$是什么。

::anchor{id="def-angular-momentum-operator"}
设一个粒子在三维空间里运动，$\hat{\vb r}$是乘上它的坐标，${\hat{\vb p}=-i\hbar\nabla}$是:term[动量算符]{id="physics.quantum-mechanics.momentum-operator"}（momentum operator）。${\hat{\vb L}=\hat{\vb r}\times\hat{\vb p}}$叫作它对原点的:term[角动量算符]{id="physics.quantum-mechanics.angular-momentum-operator"}（angular momentum operator）。三个分量是${\hat L_x=\hat y\hat p_z-\hat z\hat p_y}$，${\hat L_y=\hat z\hat p_x-\hat x\hat p_z}$，${\hat L_z=\hat x\hat p_y-\hat y\hat p_x}$。角动量大小的平方，算符是${\hat L^2=\hat L_x^2+\hat L_y^2+\hat L_z^2}$。

读法：三个式子照${x\to y\to z\to x}$的次序轮换，由一个就能写出另两个。

为什么这样定义：式子照抄经典力学。换成算符时要担心的是，先乘后导和先导后乘常常不一样。这里不用担心。相乘的两个因子总是不同方向的，例如$\hat y$和$\hat p_z$，它们[可以交换](lesson:physics.quantum-mechanics.three-dimensional-box#def-momentum-3d)，所以没有第二种写法。

$\hat L_x$、$\hat L_y$、$\hat L_z$是:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}（Hermitian operator），靠的也是这一点。拿其中一项来看：

$$
\braket\phi{\hat y\hat p_z\psi}=\braket{\hat y\phi}{\hat p_z\psi}=\braket{\hat p_z\hat y\phi}\psi=\braket{\hat y\hat p_z\phi}\psi .
$$

最后一步交换了次序。中间把$\hat p_z$挪到左边，用的是分部积分。

边界情况有三个：

- 角动量总是对某一点说的。换一个原点，它一般就变了，和经典力学里一样。
- 被作用的函数要够光滑，它和它的各阶偏导数在远处又要降得够快。这样分部积分没有端点项，几个算符也能接着作用。这里照物理的办法用，严格的说法要泛函分析（functional analysis），这里不讲。
- 原子的:term[波函数]{id="physics.quantum-mechanics.wave-function"}（wave function），在原子核处可以有尖角。后面会看到，这几个算符只对方向求导，这一点不碍事。

### 三个分量不能随便换次序

拿${\psi=xf(r)}$来试。把上面的算法照搬到另两个分量，$f(r)$仍旧像常数一样。于是

$$
\hat L_x(xf)=0,\qquad \hat L_y(xf)=-i\hbar\,zf,\qquad \hat L_x(zf)=-i\hbar\,yf .
$$

先$\hat L_y$后$\hat L_x$，得到${(-i\hbar)^2yf=-\hbar^2yf}$。先$\hat L_x$后$\hat L_y$，得到 0。次序一换，结果就不同。

差出来的$-\hbar^2yf$是什么？${\hat L_z(xf)=i\hbar\,yf}$，再乘$i\hbar$，正好就是它。

::anchor{id="thm-angular-commutators"}
**定理（角动量的对易关系，commutation relations）**　对:term[角动量算符]{id="physics.quantum-mechanics.angular-momentum-operator"}$\hat{\vb L}$，作用在三阶偏导数都连续的函数上时，有${\comm{\hat L_x}{\hat L_y}=i\hbar\hat L_z}$，${\comm{\hat L_y}{\hat L_z}=i\hbar\hat L_x}$，${\comm{\hat L_z}{\hat L_x}=i\hbar\hat L_y}$。$\hat L^2$和每个分量都:term[对易]{id="physics.quantum-mechanics.commutator"}（commute），${\comm{\hat L^2}{\hat L_x}=\comm{\hat L^2}{\hat L_y}=\comm{\hat L^2}{\hat L_z}=0}$。

:::proof
**证明**：对易子（commutator）对两个位置都是线性的。所以

$$
\comm{\hat L_x}{\hat L_y}=\comm{\hat y\hat p_z}{\hat z\hat p_x}-\comm{\hat y\hat p_z}{\hat x\hat p_z}-\comm{\hat z\hat p_y}{\hat z\hat p_x}+\comm{\hat z\hat p_y}{\hat x\hat p_z} .
$$

不同方向的都能交换，$\hat p_z$和自己、$\hat z$和自己也能。所以中间两项是 0。首尾两项里，$\hat z$和$\hat p_z$碰到了一起。由[${\comm{\hat z}{\hat p_z}=i\hbar}$](lesson:physics.quantum-mechanics.momentum-operator#thm-canonical-commutator)，

$$
\comm{\hat y\hat p_z}{\hat z\hat p_x}=\hat y\,\comm{\hat p_z}{\hat z}\,\hat p_x=-i\hbar\,\hat y\hat p_x,\qquad
\comm{\hat z\hat p_y}{\hat x\hat p_z}=\hat x\,\comm{\hat z}{\hat p_z}\,\hat p_y=i\hbar\,\hat x\hat p_y .
$$

加起来就是$i\hbar\hat L_z$。把$x$、$y$、$z$轮换，得到另两个式子。

再看$\hat L^2$。用${\comm{\hat A^2}{\hat B}=\hat A\comm{\hat A}{\hat B}+\comm{\hat A}{\hat B}\hat A}$，展开就能验。于是

$$
\comm{\hat L_x^2}{\hat L_z}=-i\hbar\bigl(\hat L_x\hat L_y+\hat L_y\hat L_x\bigr),\qquad
\comm{\hat L_y^2}{\hat L_z}=i\hbar\bigl(\hat L_y\hat L_x+\hat L_x\hat L_y\bigr) .
$$

两者抵消。$\hat L_z^2$和$\hat L_z$当然对易，所以${\comm{\hat L^2}{\hat L_z}=0}$。另两个分量同样轮换得到。
:::

读法：两个分量，先后一换，差出来的是第三个。角动量的大小，却和每个分量都相安无事。

算式里，它全部来自${\comm{\hat x}{\hat p}=i\hbar}$。几何上也有来历：空间里的转动不能随便换次序。

拿一本书，先绕竖直的轴转$90^\circ$，再绕左右向的轴转$90^\circ$。换个次序再做一遍，书停下来的样子不同。由这件事也推得出这三个式子，见[对称性与守恒量](lesson:physics.quantum-mechanics.symmetries)。

边界情况：右边带着一个$\hbar$。一只转着的陀螺，角动量是$\hbar$的$10^{31}$倍上下，这点差别完全看不出来。所以日常的东西，三个分量可以当作同时有确定的值。

### 两个分量同时确定，只有一种情形

:term[一般的不确定关系]{id="physics.quantum-mechanics.generalized-uncertainty-relation"}（generalized uncertainty relation）马上用得上，[条件](lesson:physics.quantum-mechanics.generalized-uncertainty#thm-generalized-uncertainty)是两种次序都能作用：

$$
\sigma_{L_x}\sigma_{L_y}\ge\frac\hbar2\,\bigl|\expval{L_z}\bigr| .
$$

$L_z$的平均不是 0，$L_x$、$L_y$就一个也不能确定。可是$L_z$的平均是 0 时，它什么也没说。下面这条说得更死。

::anchor{id="thm-two-components"}
**定理**　设:term[归一化]{id="physics.quantum-mechanics.normalization"}（normalization）的$\ket\psi$可以让$\hat L_x$、$\hat L_y$、$\hat L_z$接连作用。它同时是其中某两个分量的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}（eigenstate），当且仅当三个分量作用在它上面都得零矢量。

:::proof
**证明**：设${\hat L_x\ket\psi=a\ket\psi}$，${\hat L_y\ket\psi=b\ket\psi}$。那么

$$
i\hbar\hat L_z\ket\psi=\hat L_x\hat L_y\ket\psi-\hat L_y\hat L_x\ket\psi=(ba-ab)\ket\psi=0 .
$$

所以$\ket\psi$又是$\hat L_z$的本征态，所属的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）是 0。

现在它是三个分量共同的本征态。对$\hat L_y$、$\hat L_z$照样算，得${\hat L_x\ket\psi=0}$。对$\hat L_z$、$\hat L_x$照样算，得${\hat L_y\ket\psi=0}$。开始时换成另外两个分量，算法一样。

反过来，三个都得零矢量，它就是三个分量共同的本征态，本征值都是 0。
:::

读法：除非三个分量全是 0，不然不会有两个分量同时确定。

这个例外是真有的。只和$r$有关的函数，前面算过，三个分量作用上去都得 0。所以「不:term[对易]{id="physics.quantum-mechanics.commutator"}」不能说成「一定不能同时确定」。

开头的问题，可以答一半了。角动量真要整个指着$z$轴，$L_x$、$L_y$就都确定是 0。由这条定理，$L_z$也只能是 0，那就没有角动量可指了。$z$轴可以取在任何方向，所以只要角动量不是 0，它哪个方向也指不准。

另一半是：差多少？要知道$L^2$和$L_z$能读出哪些数。

### 只用对易关系

上一条证明里，没有用到$\hat{\vb L}$长什么样，只用了三个:term[对易子]{id="physics.quantum-mechanics.commutator"}。求$L^2$和$L_z$的读数，也只要这三个。所以把对象放宽。

::anchor{id="def-general-angular-momentum"}
设$\hat J_x$、$\hat J_y$、$\hat J_z$是同一个状态空间里的三个:term[厄米算符]{id="physics.quantum-mechanics.hermitian-operator"}，满足${\comm{\hat J_x}{\hat J_y}=i\hbar\hat J_z}$、${\comm{\hat J_y}{\hat J_z}=i\hbar\hat J_x}$、${\comm{\hat J_z}{\hat J_x}=i\hbar\hat J_y}$。状态空间是有限维时，三个式子对每个状态成立。是无穷维时，要求有一批状态，线性组合也在内，三个算符作用以后仍在这一批里，三个式子对它们成立，而且每个状态都能用它们逼近到任意近。这样的三个算符叫作一组:term[角动量算符]{id="physics.quantum-mechanics.angular-momentum-operator"}，合写成$\hat{\vb J}$，并记${\hat J^2=\hat J_x^2+\hat J_y^2+\hat J_z^2}$。

读法：不问它们从哪里来，只问交换起来守不守这三条规矩。

为什么这样定义：由这三条推出的结论，凡是守规矩的都能用，不必一个一个重证。电子还有一种角动量，写不成$\hat{\vb r}\times\hat{\vb p}$，却守同样的规矩，叫作:term[自旋]{id="physics.quantum-mechanics.spin"}（spin）。

$\hat L^2$和各个分量对易，证明里也只用了这三条。所以$\hat J^2$和三个分量都对易。

拿几个例子对一遍：

- $\hat L_x$、$\hat L_y$、$\hat L_z$是一组。三个都是零算符，也算一组。
- $\hat x$、$\hat y$、$\hat z$两两对易，右边却不是 0，所以不算。
- 三个分量一齐变号，也不算。左边两个负号抵消，右边却变了号。

无穷维时，逼近这一条不能省。不然随便三个厄米算符，只要有一个状态让三个都得零矢量，取它的倍数，三个式子就成立。三维空间里的粒子，可以取各阶偏导数都连续、离原点够远处都是 0 的函数。它们能逼近每个状态，这里不证。

$z$轴是随手取的。取两根互相垂直的新轴，方向是单位矢量$\uv a$、$\uv b$。把对易子展开，按叉积合起来，得

$$
\comm{\uv a\cdot\hat{\vb J}}{\uv b\cdot\hat{\vb J}}=i\hbar\,(\uv a\times\uv b)\cdot\hat{\vb J} .
$$

第三根新轴取成${\uv a\times\uv b}$。三根轴轮换以后，前两根的叉积仍是第三根，所以沿新轴的三个分量照样是一组。第三根取反，差一个负号，一般不算一组。

三个新分量的平方和仍是$\hat J^2$。展开时，$\hat J_x\hat J_y$和$\hat J_y\hat J_x$这样的一对，系数相同。所以和普通矢量换轴一样，交叉项消掉。下面对$\hat J_z$说的话，对沿别的方向的分量也成立。

谐振子那里，把两个平方之和[拆成两个因子](lesson:physics.quantum-mechanics.oscillator-ladder#def-ladder-operators)，就得到升降能量的算符。这里把${\hat J_x^2+\hat J_y^2}$也这样拆。

::anchor{id="def-angular-ladder"}
设$\hat J_x$、$\hat J_y$、$\hat J_z$是一组角动量算符。${\hat J_+=\hat J_x+i\hat J_y}$叫作角动量的升算符，${\hat J_-=\hat J_x-i\hat J_y}$叫作角动量的降算符，合称角动量的升降算符（ladder operators）。

读法：它们把$\hat J_x$、$\hat J_y$合成两个。要用$\hat J_x$时，再由${\hat J_x=\frac12(\hat J_++\hat J_-)}$换回来。对轨道运动，写成$\hat L_+$、$\hat L_-$。

为什么这样定义：下面会看到，它们一次把$J_z$升高或降低一个$\hbar$，$J^2$却不动。

边界情况：它们一般不是厄米算符，不对应能测的量。两个分量是厄米的，$i$挪过内积却要变号，所以${\braket\phi{\hat J_+\chi}=\braket{\hat J_-\phi}\chi}$。挪过去，升变成降。

::anchor{id="thm-angular-ladder-rules"}
**定理**　对一组角动量算符，有${\comm{\hat J_z}{\hat J_\pm}=\pm\hbar\hat J_\pm}$，${\comm{\hat J^2}{\hat J_\pm}=0}$，${\hat J_\mp\hat J_\pm=\hat J^2-\hat J_z^2\mp\hbar\hat J_z}$。每个式子里，上面的符号一起取，下面的符号一起取。

:::proof
**证明**：第一式，

$$
\comm{\hat J_z}{\hat J_x\pm i\hat J_y}=i\hbar\hat J_y\pm i(-i\hbar\hat J_x)=\pm\hbar\bigl(\hat J_x\pm i\hat J_y\bigr) .
$$

第二式，$\hat J^2$和$\hat J_x$、$\hat J_y$都对易。第三式，直接乘开，

$$
\bigl(\hat J_x\mp i\hat J_y\bigr)\bigl(\hat J_x\pm i\hat J_y\bigr)=\hat J_x^2+\hat J_y^2\pm i\comm{\hat J_x}{\hat J_y}=\hat J^2-\hat J_z^2\mp\hbar\hat J_z .
$$
:::

读法：前两式说升降改了什么、没改什么。第三式把「升一次再降一次」换成$\hat J^2$和$\hat J_z$，它们作用在自己的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}上，只是乘一个数。

### 梯子两头都有头

谐振子的梯子有底没有顶。这里$J_z$不能比整个角动量还长，所以两头都该停住。「该停住」还不是证明，下面老老实实地推。

::anchor{id="thm-angular-spectrum"}
**定理（$J^2$、$J_z$能取的值）**　设$\hat{\vb J}$是一组:term[角动量算符]{id="physics.quantum-mechanics.angular-momentum-operator"}，:term[归一化]{id="physics.quantum-mechanics.normalization"}的$\ket\psi$满足${\hat J^2\ket\psi=\lambda\hbar^2\ket\psi}$、${\hat J_z\ket\psi=m\hbar\ket\psi}$。又设$\hat J_\pm$可以在它上面反复作用，得到的矢量始终留在三个分量厄米、对易关系成立的那批状态里。那么（1）${\lambda=j(j+1)}$，$2j$是非负整数，$m$是$-j$、$-j+1$、……、$j$这$2j+1$个数中的一个。（2）从$\ket\psi$出发反复升降，不计倍数，除零矢量以外正好得到$2j+1$个状态，它们都是$\hat J^2$、$\hat J_z$共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，前者的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}同是$j(j+1)\hbar^2$，后者的从$-j\hbar$到$j\hbar$，隔$\hbar$一个，各出现一次。

:::proof
**证明**：先看升一次变成什么。$\hat J_z$穿过$\hat J_+$，多出一个$\hbar\hat J_+$，所以

$$
\hat J_z\bigl(\hat J_+\ket\psi\bigr)=\bigl(\hat J_+\hat J_z+\hbar\hat J_+\bigr)\ket\psi=(m+1)\hbar\,\hat J_+\ket\psi .
$$

$\hat J^2$和$\hat J_+$对易，$\lambda$不变。降一次同样，$m$换成${m-1}$。升降得到的只要不是零矢量，就仍是两者共同的本征态，可以接着升降。

第一步，长度不能是负的。把$\hat J_\pm$挪过内积，

$$
\bigl\lVert\hat J_\pm\ket\psi\bigr\rVert^2=\mel\psi{\hat J_\mp\hat J_\pm}\psi=\hbar^2\bigl(\lambda-m^2\mp m\bigr)\ge0 .
$$

升的时候，条件是${\lambda\ge m(m+1)}$。这对梯子上每个不是零矢量的级都成立，$m$换成那一级的数就行。

第二步，往上总会停。设连着升$k$次，还没有得到零矢量。那一级的数是${m+k}$，所以${\lambda\ge(m+k)(m+k+1)}$。

$k$越来越大时，右边要多大有多大，$\lambda$却是定死的数。所以升有限次，一定得到零矢量。这里没有先假定有最高的一级，它是推出来的。

设升$p$次还不是零矢量，再升一次就是，记${m_1=m+p}$。往下条件是${\lambda\ge m(m-1)}$，照样推。设降$q$次还不是零矢量，再降一次就是，记${m_2=m-q}$。

第三步，两头定出$\lambda$。在最高的一级，再升长度是 0。在最低的一级，再降长度是 0。由第一步的式子，

$$
\lambda=m_1(m_1+1)=m_2(m_2-1) .
$$

相减，${(m_1+m_2)(m_1-m_2+1)=0}$。${m_1\ge m_2}$，后一个因子不小于 1，所以${m_2=-m_1}$。

记${j=m_1}$，就有${\lambda=j(j+1)}$。$2j$等于${m_1-m_2=p+q}$，是非负整数。从最低到最高，每升一次加 1，正好$2j+1$级，$m$是其中一级。

最后看有没有岔路。同一级升一次再降一次，由$\hat J_-\hat J_+$，只是乘上一个数。先降后升也是。所以不管按什么次序升降，回到同一级，得到的只差倍数。
:::

读法：$J^2$读得到的数，都是$j(j+1)\hbar^2$的样子，$j$是非负的整数，或者这样的整数加一半。取定$j$，$J_z$最高读到$j\hbar$，最低是它的相反数。中间隔$\hbar$一个。

为什么没有漏掉别的：起点是任意一个共同的本征态，没有先假定它在哪架梯子上。

开头的问题，另一半也有了答案。角动量的大小是$\sqrt{j(j+1)}\,\hbar$，$J_z$最大只到$j\hbar$。${j>0}$时，前者总要大一些。${j=1}$时，就是$\sqrt2$和 1。

差的那一点在哪里？${J_x^2+J_y^2}$等于${J^2-J_z^2}$。在${m=j}$的状态里，它的平均是${j(j+1)\hbar^2-j^2\hbar^2=j\hbar^2}$。这一份就是$J_x$、$J_y$的起伏占去的，怎样也去不掉。

边界情况有四个：

- ${j=0}$时只有一级，三个分量都是 0。
- 定理没有说每个$j$都会出现。哪些$j$真有，要看是什么系统。
- 定理也没有说，$j$、$m$取定以后只有一个状态。同一个状态空间里可以有许多架一样的梯子，下面讲轨道角动量时就会碰到。
- 定理从一个共同的本征态出发，没有说它一定有。状态空间是有限维时，$\hat J^2$、$\hat J_z$对易，[共同的本征态组成一组基](lesson:physics.quantum-mechanics.generalized-uncertainty#thm-common-eigenbasis)。这时那批状态就是整个空间，反复作用的条件总满足。无穷维时那条定理管不到，要另外去找。

### 升降一次，多出多少倍

第一步的式子，顺手给出了倍数的大小。

::anchor{id="thm-angular-ladder-coefficients"}
**定理**　设$\hat{\vb J}$是一组:term[角动量算符]{id="physics.quantum-mechanics.angular-momentum-operator"}，$\ket{j,m}$（${m=-j,-j+1,\dots,j}$）是由同一个状态升降得到的$2j+1$个:term[归一化]{id="physics.quantum-mechanics.normalization"}的状态，$\hat J^2$、$\hat J_z$的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}是$j(j+1)\hbar^2$、$m\hbar$。那么可以把它们的相位配好，使${\hat J_\pm\ket{j,m}=\hbar\sqrt{j(j+1)-m(m\pm1)}\,\ket{j,m\pm1}}$。${m=j}$时再升，${m=-j}$时再降，右边的系数是 0，得零矢量。

:::proof
**证明**：从最低的$\ket{j,-j}$起，一级一级往上规定。有了$\ket{j,m}$，${m<j}$时，就取

$$
\ket{j,m+1}=\frac{\hat J_+\ket{j,m}}{\hbar\sqrt{j(j+1)-m(m+1)}} .
$$

由上面算过的长度，它是归一化的。升的式子就是这个规定。

再看降。${\hat J_-\hat J_+}$作用在$\ket{j,m}$上，是乘$\hbar^2\bigl[j(j+1)-m(m+1)\bigr]$。所以

$$
\hat J_-\ket{j,m+1}=\hbar\sqrt{j(j+1)-m(m+1)}\,\ket{j,m} .
$$

把这里的${m+1}$改记成$m$，就是降的式子。
:::

读法：倍数在梯子的中段大，两头小，到顶再升、到底再降，正好是 0。后面的图标出了${j=2}$的四个倍数。

「系数取正」是约定。每一级本来可以各乘一个相位，规定了系数为正，就只剩整架梯子共同的一个。相位没有配好时，倍数的模仍旧是这个数。

### 回到波函数

现在看轨道运动。先把角动量写成[球坐标](lesson:math.vector-calculus.cylindrical-spherical#def-spherical)（spherical coordinates）的样子。

::anchor{id="thm-orbital-spherical"}
**定理**　用球坐标$(r,\theta,\varphi)$，在$z$轴以外，作用在二阶偏导数都连续的函数上时，${\hat L_z=-i\hbar\pdv{}\varphi}$，${\hat L_\pm=\hbar e^{\pm i\varphi}\Bigl(\pm\pdv{}\theta+i\,\frac{\cos\theta}{\sin\theta}\pdv{}\varphi\Bigr)}$，${\hat L^2=-\hbar^2\Delta_S}$。$\Delta_S$是球面拉普拉斯算子（spherical Laplacian）。

:::proof
**证明**：${x=r\sin\theta\cos\varphi}$，${y=r\sin\theta\sin\varphi}$，${z=r\cos\theta}$。由[链式法则](lesson:math.vector-calculus.multivariable-chain-rule#thm-chain-rule-partial)（chain rule），

$$
\pdv{}\varphi=x\pdv{}y-y\pdv{}x,\qquad
\pdv{}\theta=z\Bigl(\cos\varphi\pdv{}x+\sin\varphi\pdv{}y\Bigr)-r\sin\theta\pdv{}z .
$$

第一式乘$-i\hbar$，就是$\hat L_z$。

再看$\hat L_+$。由定义，把$\hat L_x$和$i\hat L_y$合起来，

$$
\hat L_+=\hbar\Bigl[z\Bigl(\pdv{}x+i\pdv{}y\Bigr)-(x+iy)\pdv{}z\Bigr] .
$$

从右往左验。$e^{i\varphi}\pdv{}\theta$给出含$\pdv{}z$的一项${-(x+iy)\pdv{}z}$，另加

$$
ze^{i\varphi}\Bigl(\cos\varphi\pdv{}x+\sin\varphi\pdv{}y\Bigr) .
$$

$ie^{i\varphi}\frac{\cos\theta}{\sin\theta}\pdv{}\varphi$给出

$$
ze^{i\varphi}\Bigl(-i\sin\varphi\pdv{}x+i\cos\varphi\pdv{}y\Bigr) .
$$

两份相加，用${\cos\varphi-i\sin\varphi=e^{-i\varphi}}$和${\sin\varphi+i\cos\varphi=ie^{-i\varphi}}$，得

$$
z\Bigl(\pdv{}x+i\pdv{}y\Bigr) .
$$

连同前面含$\pdv{}z$的一项，正是$\hat L_+$。$\hat L_-$同样验。

最后，${\hat L^2=\hat L_-\hat L_++\hat L_z^2+\hbar\hat L_z}$。记${c=\frac{\cos\theta}{\sin\theta}}$，代进去展开。求导时，$c$和$e^{i\varphi}$也要一起求：

$$
\hat L_-\hat L_+=-\hbar^2\Bigl(\pdv{^2}{\theta^2}+c\,\pdv{}\theta+c^2\pdv{^2}{\varphi^2}-i\pdv{}\varphi\Bigr) .
$$

加上${\hat L_z^2+\hbar\hat L_z=-\hbar^2\Bigl(\pdv{^2}{\varphi^2}+i\pdv{}\varphi\Bigr)}$，一次的项抵消，${c^2+1=\frac1{\sin^2\theta}}$。剩下的正是[$-\hbar^2\Delta_S$](lesson:math.pde.associated-legendre#def-spherical-laplacian)。
:::

读法：四个式子里都没有对$r$的导数。角动量只管$\psi$随方向怎样变，和$r$有关的因子像常数一样穿过去。

拿最简单的试一次。$Y_1^0$是${\sqrt{\frac3{4\pi}}\cos\theta}$，和$\varphi$无关，

$$
\hat L_+Y_1^0=\hbar e^{i\varphi}\pdv{}\theta\sqrt{\frac3{4\pi}}\cos\theta=-\hbar\sqrt{\frac3{4\pi}}\sin\theta\,e^{i\varphi}=\sqrt2\,\hbar\cdot\Bigl(-\sqrt{\frac3{8\pi}}\sin\theta\,e^{i\varphi}\Bigr) .
$$

括号里就是$Y_1^1$，连负号也在内。系数$\sqrt2\,\hbar$是正的，和${\sqrt{1\times2-0}\,\hbar}$对得上。

::anchor{id="thm-orbital-angular-momentum"}
**定理（轨道角动量的本征函数）**　设$Y_l^m$是[球谐函数](lesson:math.pde.spherical-harmonics#def-spherical-harmonic)（spherical harmonic），带康登-肖特利相位，$R(r)$只和$r$有关，$RY_l^m$已经:term[归一化]{id="physics.quantum-mechanics.normalization"}。那么${\hat L^2RY_l^m=l(l+1)\hbar^2\,RY_l^m}$，${\hat L_zRY_l^m=m\hbar\,RY_l^m}$，${\hat L_\pm RY_l^m=\hbar\sqrt{l(l+1)-m(m\pm1)}\,RY_l^{m\pm1}}$，其中${l=0,1,2,\dots}$，$m$从$-l$到$l$。${m=l}$时升，${m=-l}$时降，都得 0。

:::proof
**证明**：$R$穿得过去，只看$Y_l^m$。前两式，由${\Delta_SY_l^m=-l(l+1)Y_l^m}$和${\pdv{}\varphi Y_l^m=imY_l^m}$，见[球谐函数的那条定理](lesson:math.pde.spherical-harmonics#thm-sh-eigen)。

第三式先看升、${m\ge0}$。照球谐函数的定义，

$$
\begin{aligned}
Y_l^m&=(-1)^mN_m\sin^m\theta\,g(\cos\theta)\,e^{im\varphi},\\
g(s)&=\dv{^m}{s^m}P_l(s),\qquad N_m=\sqrt{\frac{2l+1}{4\pi}\,\frac{(l-m)!}{(l+m)!}} .
\end{aligned}
$$

$\hat L_+$里，对$\varphi$求导给出$-m\frac{\cos\theta}{\sin\theta}$。它正好消掉对$\sin^m\theta$求导的一项，剩下${-\sin^{m+1}\theta\,g'(\cos\theta)}$，它就是换成$m+1$的那个函数，带一个负号。这个负号并进$(-1)^m$，得

$$
\hat L_+Y_l^m=\hbar\,\frac{N_m}{N_{m+1}}Y_l^{m+1}=\hbar\sqrt{(l-m)(l+m+1)}\;Y_l^{m+1} .
$$

根号里正是${l(l+1)-m(m+1)}$。${m=l}$时，$g$是常数，${g'=0}$，得 0。

再看从${m+1}$降到$m$，${0\le m<l}$。$\hat L_-\hat L_+$作用在$Y_l^m$上，是乘一个已知的数，除以升的系数，就得到降的系数。

剩下的是升降$Y_l^{-m}$，${m\ge0}$。它等于${(-1)^m\bigl(Y_l^m\bigr)^*}$。由球坐标的式子，${\hat L_\mp f^*=-\bigl(\hat L_\pm f\bigr)^*}$。拿降来写，

$$
\hat L_-Y_l^{-m}=(-1)^m\hat L_-\bigl(Y_l^m\bigr)^*=(-1)^{m+1}\bigl(\hat L_+Y_l^m\bigr)^*=\hbar\sqrt{l(l+1)-m(m+1)}\;Y_l^{-(m+1)} .
$$

取了共轭，升和降对调，多一个负号，凑成$Y_l^{-(m+1)}$要的$(-1)^{m+1}$。${m=l}$时得 0。升$Y_l^{-m}$（${m\ge1}$）同样算。所以系数仍是正的，大小照旧。
:::

读法：[中心势](lesson:physics.quantum-mechanics.central-potentials#def-angular-quantum-numbers)那里，$l$和$m$只是角向函数的两个编号。现在知道它们管什么了：角动量的大小是$\sqrt{l(l+1)}\,\hbar$，沿$z$轴的分量是$m\hbar$。

康登-肖特利相位里的$(-1)^m$也有了来历。有了它，每升一次，系数都是正的，和梯子的约定一致。

边界情况：${l=0}$时大小是 0。氢原子能量最低的状态就是这样，它没有轨道角动量。

::anchor{id="thm-orbital-basis"}
**定理**　设$u_1(r),u_2(r),\dots$是${r>0}$上:term[平方可积]{id="physics.quantum-mechanics.square-integrable"}（square-integrable）的函数的一组正交规范基（orthonormal basis）。那么全部${\frac{u_k(r)}rY_l^m}$（${k=1,2,\dots}$，${l=0,1,2,\dots}$，$m$从$-l$到$l$）是一个粒子的三维:term[波函数]{id="physics.quantum-mechanics.wave-function"}的状态空间的正交规范基，每个都是$\hat L^2$、$\hat L_z$共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}。所以对这样的粒子测$L^2$，读数只能是$l(l+1)\hbar^2$，测$L_z$，读数只能是整数乘$\hbar$。

:::proof
**证明思路**：共同的本征态，由轨道角动量的本征函数得到。体积元是${r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi}$，$r^2$和两个$\frac1r$抵消。所以两个这样的函数的内积，是径向的内积乘[球谐函数的内积](lesson:math.pde.spherical-harmonics#thm-sh-orthonormal)，它们正交规范。

够展开，分两步。取定$r$，把$\psi$当作方向的函数，[按$Y_l^m$展开](lesson:math.pde.spherical-harmonics#thm-sh-expansion)。系数$f_{lm}$只和$r$有关。再把$rf_{lm}$按各个$u_k$展开。

对够好的$\psi$可以这样做，一般的由它们逼近，严格的证明这里不讲。

读数只能是:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}，见[测量值的假设](lesson:physics.quantum-mechanics.observables#def-measured-values)。
:::

读法：不管粒子受什么力，它的波函数都能拆成一份一份，每一份的$L^2$、$L_z$都确定。照[那里的定义](lesson:physics.quantum-mechanics.generalized-uncertainty#def-compatible-observables)，$L^2$和$L_z$是:term[相容的]{id="physics.quantum-mechanics.compatible-observables"}（compatible）。

为什么要直接写出基：$l$、$m$取定以后，$u_k$还可以随便挑。所以每个:term[本征空间]{id="physics.quantum-mechanics.eigenspace"}（eigenspace）都是无穷维的。有限维时，由交换就推得出共同的基，那条定理在这里用不上。

### 半整数为什么没有出现

梯子许可${j=\frac12}$、$\frac32$，轨道运动里却只有整数。原因在$\hat L_z$。它的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}都含$e^{im\varphi}$，绕$z$轴走一圈回到同一点，要接得上，$m$就得是整数。$l$是最大的$m$，也是整数。

可是有人会问：$m$是$\frac12$时，转一圈$\psi$只变一个正负号。粒子在哪里出现，只看$|\psi|^2$，它照样回到原来的值。凭什么不许？

第一层回答是规矩。[三维的波函数](lesson:physics.quantum-mechanics.three-dimensional-box#def-schrodinger-3d)是位置的函数，空间里一个点只有一个值。$\hat{\vb r}$、$\hat{\vb p}$也只作用在这样的函数上。转一圈变号的，不在这个状态空间里。

这样回答有一个漏洞：规矩能不能放宽？单看$\hat L_z$，约定所有的函数转一圈都变号，也说得通。

所以还要第二层：三个分量要合起来是一组:term[角动量算符]{id="physics.quantum-mechanics.angular-momentum-operator"}。放宽以后，${l=\frac12}$还是放不进来，第 6 题会把它一步一步算出来。

半整数的梯子并没有白白多出来，自然界里确实用上了，见[自旋与泡利矩阵](lesson:physics.quantum-mechanics.spin)。

### 给原子里的状态编号

现在回头看[径向方程](lesson:physics.quantum-mechanics.central-potentials#def-radial-equation)（radial equation）。粒子的质量在那里写$\mu$。动能里含方向的那一份，是${-\frac{\hbar^2}{2\mu r^2}\Delta_S}$，换成角动量，就是$\frac{\hat L^2}{2\mu r^2}$。

这正是经典力学里离心项的样子。那里说$l(l+1)\hbar^2$「站在$L^2$的位置上」，原来它就是$L^2$的读数。

有的分子里，两个原子核的距离几乎不变，这时可以只看这一项。

::anchor{id="def-rigid-rotor"}
两个质点的距离当作不变的$r_0$，约化质量（reduced mass）是$\mu$，相对运动只剩下绕质心的转动，这样的系统叫作刚性转子（rigid rotor）。它的:term[哈密顿算符]{id="physics.quantum-mechanics.hamiltonian-operator"}（Hamiltonian operator）是$\frac{\hat L^2}{2\mu r_0^2}$，所以:term[能级]{id="physics.quantum-mechanics.energy-level"}（energy level）是${E_l=\frac{\hbar^2l(l+1)}{2\mu r_0^2}}$，${l=0,1,2,\dots}$。

读法：长度不变的一根哑铃，只会转，不会伸缩。

为什么可以这样近似：略去的是两核的来回振动，和转得快时键被拉长。振动一份的能量比转动的大得多时，$l$不大的几级可以略去它们。氢分子最低的几级，误差在百分之一上下，见例 2。

边界情况：两核的方向由$l$、$m$两个编号定，每个能级有$2l+1$个状态。最低的一级是 0，不像谐振子那样还剩半份能量。这时${l=0}$，三个分量都确定是 0，方向却完全不确定。

再看三个编号。[对易可观测量的完全集](lesson:physics.quantum-mechanics.generalized-uncertainty#def-complete-set)（complete set of commuting observables）讲过怎样用几个读数给状态编号，那里只管有限维。

::anchor{id="def-complete-set-infinite"}
状态空间是无穷维时，设几个:term[可观测量]{id="physics.quantum-mechanics.observable"}（observable）有一组共同的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}，组成状态空间的正交规范基。如果这组基里任意两个基矢，至少有一个量的:term[本征值]{id="physics.quantum-mechanics.eigenvalue"}（eigenvalue）不同，就仍说这几个量组成一个对易可观测量的完全集。

读法：每个基矢还是有自己的一组编号。不同的是，「有共同的基」写成了条件，不指望由交换推出来。

$L^2$和$L_z$还不够。读到$l$、$m$，径向的函数仍可以随便。

再添上能量，就够了。设势能是:term[中心势]{id="physics.quantum-mechanics.central-potential"}（central potential），它和能量又满足[「没有漏掉别的状态」那条定理的条件](lesson:physics.quantum-mechanics.central-potentials#thm-central-complete)。那么这个能量的状态，都由有限个$\frac urY_l^m$组合出来。$l$也取定，径向的$u$不计倍数就只有一个。

所以粒子被关在圆的势里，能级都分立、能量的本征态够用时，能量、$L^2$、$L_z$组成完全集。取定$l$，把能量从低到高编号，就有了第三个数$n$。氢原子的$n$另有编法，道理一样。

边界情况：原子里的电子还可以被打飞，那时能量连续地变。所以$n$、$l$、$m$只给:term[束缚态]{id="physics.quantum-mechanics.bound-state"}（bound state）编号。电子又有:term[自旋]{id="physics.quantum-mechanics.spin"}，还得添一个读数。

最后和 1913 年的玻尔（Niels Bohr）比一比。他[假设圆轨道的角动量是$n\hbar$](lesson:physics.quantum-mechanics.bohr-model)，$n$从 1 起，这叫:term[玻尔量子化条件]{id="physics.quantum-mechanics.bohr-quantization-condition"}（Bohr quantization condition）。照这一节，能量最低的状态${l=0}$，轨道角动量是 0，不是$\hbar$。

${l\ge1}$的状态里，大小也从来不是$\hbar$的整数倍。$l(l+1)$夹在$l^2$和$(l+1)^2$中间，开方开不出整数。测沿一根轴的分量，读数才是$\hbar$的整数倍。

所以「角动量的:term[量子化]{id="physics.quantum-mechanics.quantization"}」（quantization of angular momentum）说的是前面证明的事。大小和分量，都只读得到一级一级的数。它不是玻尔那个条件的别名。

## 几何图像

![z 轴竖直向上，上面标着 2ħ、ħ、0、负 ħ、负 2ħ 五个等间隔的高度。五个高度上各有一个扁的椭圆，表示水平的圆，原点到每个圆的左右两端各连一条斜线，围成圆锥。上下两头的圆小，中间的大。中间高度 0 的圆锥摊平成一张圆盘。所有斜线一样长，末端都落在一个虚线的大圆上，标着斜线都长根号 6 乘 ħ。右边对着五个高度，标着 m = 2、1、0、负 1、负 2](cones.svg)

这是${l=2}$的五个状态，按比例画。斜线的长是角动量的大小$\sqrt6\,\hbar$，锥口的高度是$L_z$的读数。${m=\pm2}$的锥最尖，可是仍旧张着口，没有哪个锥收成一条贴着$z$轴的线。

锥口的圆只表示：$L_z$确定，$L_x$、$L_y$铺开，哪个水平方向都不特殊。图上没有画什么东西在转，也没有说角动量其实停在圆上的某一处。

![三架并排的梯子，横档的高度表示 J z 的读数，左边标着 2ħ、ħ、0、负 ħ、负 2ħ。左边一架标着 j = 0，只有高度 0 的一根横档。中间一架标着 j = 1，有三根横档，在 ħ、0、负 ħ。右边一架标着 j = 2，有五根横档，从 2ħ 到负 2ħ。同一架梯子相邻的横档之间有一个向上的箭头和一个向下的箭头。箭头旁标着倍数，j = 1 的两段都是根号 2 乘 ħ，j = 2 的四段从下往上是 2ħ、根号 6 乘 ħ、根号 6 乘 ħ、2ħ。j = 2 的顶上写着再升得 0，底下写着再降得 0](ladders.svg)

角动量的升降算符做的事。向上的箭头是$\hat J_+$，向下的是$\hat J_-$，旁边是乘上的倍数，升、降用同一个数。箭头只在同一架梯子里走，换不到另一个$j$去。这里只画了$j$是整数的前三架。

## 例题

### 例 1　化学课本里的$p_x$轨道

化学课本把$p_x$轨道画成两瓣，沿着$x$轴一左一右。它的:term[波函数]{id="physics.quantum-mechanics.wave-function"}是${\psi=\frac xrR(r)}$，已经:term[归一化]{id="physics.quantum-mechanics.normalization"}。

（1）测$L_z$，会读到哪些数，概率各是多少？（2）测$L_x$呢？（3）测$L^2$呢？

**为什么想到这么做**：$L_z$的:term[本征态]{id="physics.quantum-mechanics.eigenstate"}含$e^{im\varphi}$，所以先把$\cos\varphi$拆成两份。至于$L_x$，直接拿:term[算符]{id="physics.quantum-mechanics.operator"}去作用，看是不是本征态。

**推导**：（1）${\frac xr=\sin\theta\cos\varphi}$。对照${Y_1^{\pm1}=\mp\sqrt{\frac3{8\pi}}\sin\theta\,e^{\pm i\varphi}}$，得

$$
\frac xr=\sqrt{\frac{2\pi}3}\,\bigl(Y_1^{-1}-Y_1^1\bigr),\qquad
\psi=\sqrt{\frac{2\pi}3}\,R\,Y_1^{-1}-\sqrt{\frac{2\pi}3}\,R\,Y_1^1 .
$$

两项系数的模相等，又没有$Y_1^0$的一项。所以读数是$\hbar$、$-\hbar$，各有$\frac12$的概率，绝不会读到 0。

（2）记${f=\frac Rr}$，${\psi=xf(r)}$。讲解里算过，${\hat L_x(xf)=0}$。所以一定读到 0。

（3）两项都是${l=1}$，所以一定读到$2\hbar^2$。

核对一下。$L_x$是 0，$L_z^2$总是$\hbar^2$。从$2\hbar^2$里减去它，剩下的$\hbar^2$就是$L_y^2$的平均。$y$和$z$的地位一样，正该如此。

所以两瓣沿着$x$轴，不是说电子绕着$x$轴转。恰好相反，绕$x$轴的轨道角动量一点也没有。它的轨道角动量不是 0，却全在另外两个方向上，而且朝哪一边各占一半。

### 例 2　木星上的氢分子

木星的大气大部分是氢分子。它的红外光谱里，有氢分子转动时发出的几条线。这样的线里，波长最长的三条是$28.22$、$17.03$、$12.28\,\mu\mathrm m$。每发一次光，$l$减少 2，这里当已知。

（1）这三条是哪几次:term[跃迁]{id="physics.quantum-mechanics.transition"}（transition）？只看波长的比，能不能看出角动量的平方是$l(l+1)\hbar^2$，不是$l^2\hbar^2$？

（2）由第一条求两个原子核的距离。质子的质量取$1.673\times10^{-27}\,\mathrm{kg}$，电子的质量不计。

**为什么想到这么做**：两个核的距离几乎不变，用刚性转子。每条线的频率是两级能量之差除以$h$。取频率的比，$\mu$、$r_0$全部约掉，只剩由$l$定的整数。

**推导**：（1）从$l$跳到${l-2}$，放出的能量正比于${l(l+1)-(l-2)(l-1)=4l-2}$。$l$至少是 2，依次是 6、10、14。能量越小，波长越长，所以三条线是 2 到 0、3 到 1、4 到 2。

要是角动量的平方是$l^2\hbar^2$，差就是${l^2-(l-2)^2=4l-4}$，依次是 4、8、12。把第一条的频率当作 1，比一比：

| | 第一条 | 第二条 | 第三条 |
| --- | --- | --- | --- |
| 照$l(l+1)$算 | 1 | 1.667 | 2.333 |
| 照$l^2$算 | 1 | 2 | 3 |
| 由波长算 | 1 | 1.657 | 2.298 |

照$l(l+1)$，差在百分之二以内。照$l^2$，差了两三成。木星的光认的是前一个。

（2）两个质量同是$m_{\mathrm p}$，约化质量是${\mu=\frac{m_{\mathrm p}}2\approx8.365\times10^{-28}\,\mathrm{kg}}$。第一条线的能量是${\frac{6\hbar^2}{2\mu r_0^2}=\frac{hc}\lambda}$，${\hbar=\frac h{2\pi}}$，所以

$$
r_0=\sqrt{\frac{3h\lambda}{4\pi^2\mu c}}\approx7.53\times10^{-11}\,\mathrm m=0.0753\,\mathrm{nm} .
$$

实验室里测到的平均距离，约是$0.075\,\mathrm{nm}$。

隔着几亿千米，由一条红外线就量出了氢分子里两个核相距多远。[中心势与径向方程](lesson:physics.quantum-mechanics.central-potentials)第 4 题里，射电望远镜对 CN 分子做的是同一件事。

从第二条线起，量出来的总比照$l(l+1)$算的小一点，越往后差得越多。这不是测得不准。分子转得越快，两个核被甩得越开，$r_0$其实慢慢变长，:term[能级]{id="physics.quantum-mechanics.energy-level"}就升得慢一些。刚性转子略去的正是这一点。

## 常见误区

- 「${l=0}$的状态没有角动量，所以电子沿一条直线来回，穿过原子核。」经典的质点，角动量是 0 就只能沿直线走。那条直线却有一个方向，${l=0}$的$\psi$朝哪边都一样，挑不出这个方向。

  电子在各个方向上都有份，不是在走某一条路。轨道角动量是 0，说的是$\psi$不随方向变。
- 「测出$L_z$是$\hbar$，角动量就被转到$z$轴上去了。」设原来${l=1}$。测完$L_z$，$L^2$的读数还是$2\hbar^2$，因为两者:term[相容]{id="physics.quantum-mechanics.compatible-observables"}。$L_z^2$只占$\hbar^2$，另一半仍旧在另外两个分量上。

  测量定下的只是一个分量。这时角动量不是 0，另外两个分量就都是不确定的，没有变成 0。
