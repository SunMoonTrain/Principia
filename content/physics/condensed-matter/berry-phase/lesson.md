---
id: physics.condensed-matter.berry-phase
title: |
  贝里相位与陈数
goal: |
  会求一个状态慢慢绕一圈带回来的相位，用球面上的面积算自旋的情形，并证明整个闭曲面上的总和是整数。
prerequisites: [physics.quantum-mechanics.aharonov-bohm, physics.quantum-mechanics.spin-precession, physics.quantum-mechanics.time-dependent-perturbation]
minutes: 117
summary: |
  慢慢绕一圈多出的相位只看路线；铺满闭曲面总和是$2\pi$的整数倍。
status: reviewed
---

## 这一节要回答的问题

磁场斜着指向上方，慢慢兜一圈，画出一个圆锥，又回到原处，一丝不差。一个中子（neutron）的自旋（spin）一路跟着磁场的方向，也回到了原处。可是它的状态上多了一个相位（phase）。

按能量和时间算得出来的那一份，扣掉。还剩一份，只要走得够慢，再慢多少、磁场多强，它都一样。1928 年就有人碰到过它，说它可以约掉，不用管。

1984 年，贝里（Michael Berry）算了一下，约不掉。这一份从哪里来，记下的又是什么？

## 讲解

### 一支箭头绕一圈，指反了

先看一个拿纸笔就能走完的例子。分子里，原子核比电子重得多，走得慢。核挪一挪，电子的能级（energy level）跟着变。

设有两级靠得很近，别的都离得远。$x$、$y$说的是核的两种变形各有多大，都换成了能量的单位。能量从两级的平均值量起，最简单的样子是

$$
\hat H=\begin{pmatrix}x&y\\y&-x\end{pmatrix} .
$$

写成${x=r\cos\varphi}$，${y=r\sin\varphi}$，两级的能量是$\pm r$。只有在原点，两级才碰上。上面一级的本征态（eigenstate）是

$$
u=\begin{pmatrix}\cos\frac\varphi2\\[2pt]\sin\frac\varphi2\end{pmatrix} .
$$

代进去验：第一行是${r\bigl(\cos\varphi\cos\frac\varphi2+\sin\varphi\sin\frac\varphi2\bigr)=r\cos\frac\varphi2}$，第二行同样。

两个数都是实的，把它画成平面里的一支箭头。$\varphi$转$90^\circ$，箭头只转$45^\circ$。绕原点走满一圈，箭头只转了半圈，正好指反。

$\hat H$完全回到了原样，状态却乘上了$-1$。中途没有哪一步跳过，每一步都是紧挨着前一步接下来的。

再走一圈小的，不把原点围进来。这时$\varphi$先增后减，回到出发时的数，箭头晃了晃，也回到原处。见几何图像的第一幅图。

所以变不变号，看的是圈里有没有两级相碰的点。那个点，核自己一次也没有去过。

::anchor{id="thm-real-sign"}
**定理（不碰就不变号）**　设状态空间是有限维的，$\hat H$在一组固定的基里总是实对称矩阵，随两个参数连续地变。有一条闭曲线，在它上面和它围住的整片里，某一级都不和别的级相碰。那么沿这条曲线走一圈，把这一级的实本征矢一步步连续地接下去，回来时不变号。

:::proof
**证明**：每一点上，归一化（normalization）的实本征矢只有两个，差一个负号。走一圈回来，乘上的数不是 1 就是$-1$。

把曲线在它围住的那一片里慢慢缩小，缩到一点。一路上这一级都不和别的级相碰，所以这个数随曲线连续地变。它只能取两个值，就只好一直不变。

曲线缩得极小时，$\hat H$几乎不动，箭头也几乎不动，回来时当然是 1。所以原来那一圈也是 1。
:::

读法：回来时变了号，圈里就一定藏着相碰的点。没有变号，却不能反过来断定圈里没有。

1958 年，朗盖-希金斯（Christopher Longuet-Higgins）等人在分子里碰到了这样的变号。五年以后，他和赫茨贝格（Gerhard Herzberg）把它讲成了一条一般的道理。

### 慢慢变，就留在同一级

箭头是我们拿笔接下去的。真的让$\hat H$随时间变，状态会不会一路跟着某一级走？

把$\hat H$随时间变的那几个量排成一个矢量$\vb R$，叫作参数。它可以是磁场的三个分量，也可以是上面的$x$、$y$。每一刻，$\hat H(\vb R)$有自己的一套本征态$\ket n$，能量是$E_n$。

先说结论。两级的能量差，对应一个角频率$\frac{|E_n-E_k|}\hbar$。$\hat H$变得比它慢得多，又不合着它的步调来回抖，状态就几乎都留在原来那一级。下面把漏掉多少估出来。

开始时在$\ket n$，漏到另一级$\ket k$去的有多少？先看每一刻的本征态自己变得多快。把${\hat H\ket n=E_n\ket n}$对$t$求导，再用$\bra k$去乘，得到

$$
\braket{k}{\dot n}=\frac{\mel{k}{\dv{\hat H}t}{n}}{E_n-E_k},\qquad k\ne n .
$$

再写${\ket\Psi=\sum_mc_m\,e^{-\frac i\hbar\int E_m\dd t}\ket m}$，代进薛定谔方程（Schrödinger equation）。能量那一项抵消，用$\bra k$去乘，剩下

$$
\dv{c_k}t=-\sum_mc_m\,e^{\frac i\hbar\int(E_k-E_m)\dd t}\,\braket{k}{\dot m} .
$$

照[含时微扰论](lesson:physics.quantum-mechanics.time-dependent-perturbation#thm-coefficient-equations)的办法只留一阶：右边只留${m=n}$一项，$c_n$的大小当作 1。指数以$\frac{E_k-E_n}\hbar$的角频率转。设乘在前面的量在它转一圈的工夫里几乎不变，也不来回抖。积出来就是除以这个角频率，再乘一个不超过 2 的数：

$$
|c_k|\lesssim\frac{2\hbar\,\Bigl|\mel{k}{\dv{\hat H}t}{n}\Bigr|}{(E_n-E_k)^2} .
$$

右边比 1 小得多，才谈得上慢。两级隔得越开，同样的变化就越算得上慢。这是只留一阶的估计，漏掉的概率就按它的平方算。

::anchor{id="thm-adiabatic"}
**定理（绝热定理，adiabatic theorem）**　设状态空间是有限维的，$\hat H$沿参数空间里一条固定的光滑路线变，走完要时间$T$，快慢的安排只随$T$整个拉长。这一级没有简并（degeneracy），一路上和别的级至少隔开一个固定的宽度。开始时状态在这一级，那么$T$越来越大时，中途任何时候离开这一级的概率都趋于 0。

这是定理，这里不证，上面的估计说了它为什么对。1928 年，玻恩（Max Born）和福克（Vladimir Fock）给出过证明。

::anchor{id="def-adiabatic-approximation"}
$\hat H$变得很慢时，把状态当作一直留在自己那一级里，只多出相位，叫作:term[绝热近似]{id="physics.condensed-matter.adiabatic-approximation"}（adiabatic approximation）。慢是说，对别的每一级$k$，上面估计式的右边都比 1 小得多。$\hat H$的变化也要比角频率$\frac{|E_n-E_k|}\hbar$慢得多，不合着它的步调来回抖。

为什么要它：$\hat H$随时间变时，一般解不出来。变得慢，就只剩一个相位要算。

边界情况：两级要是在路上碰了，再慢也不算慢，这个近似就不能用。[拉比公式](lesson:physics.quantum-mechanics.time-dependent-perturbation#thm-rabi)里的外力可以很弱，$\hat H$一直只变一点点。步调对上了，日子久了照样整个搬到另一级，也不算慢。

热学里的绝热说的是不传热，和这里是两回事。

### 走完一圈，还多一份

留在同一级，剩下的只有相位。设路线是闭的，走完时${\vb R(T)=\vb R(0)}$。

给路线上每一点挑好一个归一化的本征态$\ket{u(\vb R)}$，随$\vb R$光滑地变。绕一圈回来，还要是同一个，也就是单值的。前面的箭头不是单值的，要先改一改，后面就会看到怎样改。

::anchor{id="thm-berry-phase"}
**定理（走完一圈的相位）**　设满足绝热定理的条件，路线是闭曲线$\ell$，$\ket{u(\vb R)}$是这一级的本征态，归一化，在$\ell$上单值而光滑。开始时状态是$\ket{u(\vb R(0))}$。那么$T$很大时，走完一圈的状态近似是${e^{-\frac i\hbar\int_0^TE\,\dd t}\,e^{i\gamma}\ket{u(\vb R(0))}}$，${\gamma=i\oint_\ell\braket{u}{\nabla u}\cdot\dd\vb R}$，误差随$T$变大趋于 0。

:::proof
**证明**：在系数的方程里取${k=n}$，$\ket n$就用挑好的$\ket u$：

$$
\dv{c_n}t=-\braket{u}{\dot u}\,c_n-\sum_{m\ne n}(\cdots)c_m .
$$

后一堆里，把$\braket{n}{\dot m}$的大小从头加到$T$，总量只看路线，不随$T$变大。乘在上面的$c_m$，由绝热定理，处处趋于 0。所以这一堆加起来也趋于 0，可以丢掉。

由${\braket uu=1}$求导，得${2\Re\braket{u}{\dot u}=0}$。它的实部是 0，乘上$i$就是实数。于是${c_n=e^{i\gamma(t)}}$，${\dv\gamma t=i\braket{u}{\dot u}}$。

最后，${\ket{\dot u}=\nabla\ket u\cdot\dot{\vb R}}$，所以${\gamma=\int i\braket{u}{\nabla u}\cdot\dot{\vb R}\,\dd t}$。时间约掉了，剩下沿$\ell$的线积分。
:::

读法：第一个因子记的是时间，每一刻按能量转多少，走得越久越大。第二个因子里没有时间，也没有能量，只记走过的路线。

::anchor{id="def-berry-phase"}
设某一级沿闭曲线$\ell$处处不和别的级相碰，$\ket u$是它的归一化本征态，在$\ell$上单值而光滑。${\gamma(\ell)=i\oint_\ell\braket{u}{\nabla u}\cdot\dd\vb R}$叫作这一级绕$\ell$一圈的:term[贝里相位]{id="physics.condensed-matter.berry-phase"}（Berry phase），相差$2\pi$整数倍的算同一个。

正负号从此照这一条，后面几节都用它。$\nabla$是对$\vb R$求的，不是对电子的位置。

记号要留心。[磁场中的自旋](lesson:physics.quantum-mechanics.spin-precession)里，$\gamma$是旋磁比（gyromagnetic ratio），这一节的旋磁比写成$\gamma_{\mathrm n}$。[费米面与量子振荡](lesson:physics.condensed-matter.fermi-surfaces)里，它又是量子条件里的一个常数。

边界情况：沿原路退回来，两段积分抵消，${\gamma=0}$。同一圈倒着走，$\gamma$变号。

### 为什么约不掉

本征态乘上一个相位，还是本征态。所以挑$\ket u$时，每一点都可以再乘一个$e^{i\alpha(\vb R)}$，$\alpha$是实数，随便定。1928 年，福克的说法就靠这一点：总可以挑一个$\alpha$，让多出来的相位消失。

把${i\braket{u}{\nabla u}}$记作$\boldsymbol{\mathcal A}$。换成${\ket{u'}=e^{i\alpha}\ket u}$，求导时多出一项，于是

$$
\boldsymbol{\mathcal A}'=\boldsymbol{\mathcal A}-\nabla\alpha .
$$

这和[电磁势的规范变换](lesson:physics.quantum-mechanics.aharonov-bohm#thm-gauge-covariance)（gauge transformation）是一个样子。

路不闭合时，积分变成${\gamma-[\alpha(\text{终点})-\alpha(\text{起点})]}$。让$\alpha$沿路正好等于已经积出来的$\gamma$，它就处处是 0。所以这时的说法不错，约得掉。

路闭合时，终点就是起点。要$\ket{u'}$仍旧单值，$\alpha$绕一圈只能变$2\pi$的整数倍。$\gamma$也只变这么多，$e^{i\gamma}$一点也没有动。

毛病就在接头的地方。一段一段地约，每一段都约得掉。约到最后，状态和出发时的那一个接不上，差的正是$e^{i\gamma}$。

这也说清了前面的箭头。取实的$u$，${\braket{u}{\nabla u}=0}$，沿路一点相位也没有，可是它不单值。换成$e^{i\varphi/2}u$，绕一圈就接上了。

这时$\varphi$每走一份，积出来的是${i\cdot\frac i2=-\frac12}$份，绕一圈得${\gamma=-\pi}$。两种算法说的是同一个$-1$。

### 由一圈变成一片

$\boldsymbol{\mathcal A}$随挑法变，像矢势。矢势沿一圈的积分，等于穿过这一圈的磁通量（magnetic flux），磁场不随规范变。

这里照搬。参数取三个，磁场是三个分量时就这样。只有两个时，补一个不起作用的第三个。

::anchor{id="def-berry-curvature"}
设某一级在一块地方处处不和别的级相碰，$\ket u$是它的归一化本征态，在这里光滑。${\boldsymbol\Omega=\nabla\times\boldsymbol{\mathcal A}}$，${\boldsymbol{\mathcal A}=i\braket{u}{\nabla u}}$，叫作这一级的:term[贝里曲率]{id="physics.condensed-matter.berry-curvature"}（Berry curvature）。

读法：绕一个极小的圈，:term[贝里相位]{id="physics.condensed-matter.berry-phase"}等于$\boldsymbol\Omega$穿过这个圈的通量。它说每单位面积带回多少相位。

为什么要它：$\ket u$换成$e^{i\alpha}\ket u$，$\boldsymbol{\mathcal A}$只多一个梯度，旋度是 0。所以$\boldsymbol\Omega$和挑法无关，每一点有一个确定的数。

边界情况：实对称矩阵的$\ket u$可以挑成实的，$\boldsymbol{\mathcal A}$是 0，曲率处处是 0。箭头照样会指反，因为圈里有一点两级相碰，曲率在那里没有意义。

照定义算，要对$\ket u$求导。可是电脑在每一点上单独算出本征态，相位是随手给的，没法求导。下面这条式子只要矩阵元：每个状态都成对出现，一次在左，一次在右，随手给的相位就抵消了。

::anchor{id="thm-curvature-formula"}
**定理（用矩阵元算曲率）**　设状态空间是有限维的，$\hat H(\vb R)$光滑，$\ket n$这一级在$\vb R$处不和别的级相碰，$\ket m$、$E_m$是这一点的正交规范的本征态和能量。那么${\Omega_z=-2\,\Im\sum_{m\ne n}\frac{\mel{n}{\partial_x\hat H}{m}\mel{m}{\partial_y\hat H}{n}}{(E_n-E_m)^2}}$，$\partial_x$、$\partial_y$是对参数求偏导，另两个分量由$x$、$y$、$z$轮换得到。

:::proof
**证明**：照旋度的定义，二阶偏导数抵消，

$$
\Omega_z=i\bigl(\braket{\partial_xu}{\partial_yu}-\braket{\partial_yu}{\partial_xu}\bigr)=-2\,\Im\braket{\partial_xu}{\partial_yu} .
$$

中间插进全部的$\ket m\bra m$。${m=n}$的一项，是两个纯虚数相乘，是实数，没有贡献。

别的项，照前面对$t$求导的办法改成对参数求导，有${\braket{m}{\partial_yu}=\frac{\mel{m}{\partial_y\hat H}{n}}{E_n-E_m}}$。$\braket{\partial_xu}{m}$是同样一个式子取共轭。代进去就是要证的。
:::

读法：别的级凑得近的地方，曲率往往大。分母是能量差的平方，分子不变时，差减到一半，那一项就大到 4 倍。

::anchor{id="thm-patch-phase"}
**定理（一圈和一片）**　设状态空间是有限维的，$\hat H$随参数光滑地变。$\Sigma$是参数空间里一片有界的光滑曲面，边界是一条闭曲线$\ell$，$\ell$的绕向和法向$\uv n$照右手定则。某一级在整个$\Sigma$上，连同边界，不和别的级相碰。那么${e^{i\gamma(\ell)}=\exp\Bigl(i\iint_\Sigma\boldsymbol\Omega\cdot\uv n\,\dd a\Bigr)}$。

:::proof
**证明**：在一小片上，光滑的$\ket u$总挑得出来。不和别的级相碰时，投影到这一级的算符也随参数光滑地变，这一条当已知用。取片里某一点的本征态，投影到各点的这一级上。小片够小，投影过去就都不是 0，再归一化就行。

这样的小片上，[斯托克斯公式](lesson:math.vector-calculus.stokes-theorem)（Stokes' theorem）给出${\oint\boldsymbol{\mathcal A}\cdot\dd\vb R=\iint\boldsymbol\Omega\cdot\uv n\,\dd a}$。

用一张网把$\Sigma$剪成许多这样的小片。各片的$\ket u$是各挑各的，在公共的边上对不上，直接相加抵消不掉。

所以另外单在网线上挑一次，让相邻的两片用同一份：每个结点挑定一个状态，每条线上让相位均匀地接过去。照它算每一小片的边界，和这一片自己的挑法只差$2\pi$的整数倍，前面证过。

把各片加起来。里面的每条线，两边的小片各走一次，方向相反，抵消了。只剩外边界$\ell$。所以总通量和$\gamma(\ell)$只差$2\pi$的整数倍。
:::

读法：绕一圈带回的相位，等于圈里那一片的曲率加起来。状态从来没有进过圈里，它却记下了里面的事。

### 自旋二分之一：一半的面积

回到开头的磁场。让$\vb R$顺着磁场，长短正比于磁场的大小。两级是自旋顺着它和逆着它，能量差正比于$|\vb R|$。只有${\vb R=0}$时，两级才相碰。

::anchor{id="thm-spin-half-phase"}
**定理（自旋$\frac12$的:term[贝里相位]{id="physics.condensed-matter.berry-phase"}）**　设自旋$\frac12$的能量是${\hat H=\vb R\cdot\hat{\boldsymbol\sigma}}$，$\vb R$沿闭曲线$\ell$走一圈，不经过原点。从原点看$\ell$，它在单位球面上围出的面积记作$S$，从球外看逆时针绕的算正。那么自旋朝着$\vb R$的状态，贝里相位是$-\frac S2$，朝着$-\vb R$的是$+\frac S2$，都不计$2\pi$的整数倍。曲率依次是${\boldsymbol\Omega=\mp\frac{\uv R}{2R^2}}$。

:::proof
**证明**：设$\vb R$的方向角是$\theta$、$\varphi$。[朝这个方向的自旋](lesson:physics.quantum-mechanics.spin#thm-spin-direction)是${\cos\frac\theta2\ket\uparrow+e^{i\varphi}\sin\frac\theta2\ket\downarrow}$。转一转坐标轴，总可以让$\ell$躲开负$z$轴，这时它单值而光滑。

对$\theta$求导再作内积，两项抵消，是 0。对$\varphi$求导，只有第二项留下，${i\cdot i\sin^2\frac\theta2=-\frac{1-\cos\theta}2}$。所以

$$
\gamma=-\frac12\oint(1-\cos\theta)\,\dd\varphi .
$$

单位球面上，从北极到$\theta$、宽$\dd\varphi$的一瓣，面积是${\dd\varphi\int_0^\theta\sin\theta'\dd\theta'=(1-\cos\theta)\,\dd\varphi}$。绕一圈加起来就是$S$。

朝着$-\vb R$的状态取${\sin\frac\theta2\ket\uparrow-e^{i\varphi}\cos\frac\theta2\ket\downarrow}$，上面的正弦平方换成余弦平方。结果是${+\frac S2}$，外加$2\pi$的整数倍。

曲率由极小的圈读出来：面积$\dd a$的小片，从原点看，在单位球面上占${\frac{\uv R\cdot\uv n}{R^2}\dd a}$。乘上$\mp\frac12$，就是要证的。
:::

读法：不看磁场多强，也不看多快，只看磁场的方向在球面上围出多大一块，取一半。这块面积就是磁场的箭头张出的立体角（solid angle）。

$S$有两种读法：圈里那一块，或者圈外那一块反过来绕。两者差$4\pi$，一半差$2\pi$，不碍事。

箭头指反，也在里面了。开头那个实对称矩阵是${x\hat\sigma_z+y\hat\sigma_x}$，少了$\hat\sigma_y$一份，$\vb R$困在过原点的一个平面里。绕原点一圈，正好围出半个球面，${S=\pm2\pi}$，${e^{i\gamma}=-1}$。

曲率$\frac{\uv R}{2R^2}$的样子，和一个点电荷的电场一样。换成磁的说法，就是原点坐着一个磁单极子（magnetic monopole）。[电磁势与阿哈罗诺夫-玻姆效应](lesson:physics.quantum-mechanics.aharonov-bohm)第 8 题的狄拉克条件，这里取到了最小的一份。

它不是真的磁荷。它坐在参数的空间里，正是两级相碰的那一点。

**阿哈罗诺夫-玻姆也是一例。** 电荷$q$关在一只小盒子里，盒心在$\vb R$，盒里没有磁场。盒子绕着一根细磁通管慢慢搬一圈。由[局部的相位](lesson:physics.quantum-mechanics.aharonov-bohm#thm-local-phase)，盒里的状态是${e^{\frac{iq}\hbar\int_{\vb R}^{\vb r}\vb A\cdot\dd\vb l}\,w(\vb r-\vb R)}$，$w$取实数值。

对$\vb R$求导，指数给出$-\frac{iq}\hbar\vb A(\vb R)$。$w$是实的，它那一份是${-\int w\nabla w\,\dd^3r}$，也就是把$-\frac12w^2$的梯度积满整个盒子。盒壁上波函数是 0，所以这一份是 0。

剩下${\boldsymbol{\mathcal A}=\frac q\hbar\vb A(\vb R)}$，绕一圈${\gamma=\frac{q\Phi}\hbar}$，和[那条定理](lesson:physics.quantum-mechanics.aharonov-bohm#thm-ab-phase)一样，正负号也对得上。

**旁白：石墨烯的那个负号。** 石墨烯（graphene）的两带在[狄拉克点](lesson:physics.condensed-matter.tight-binding#def-dirac-point)相碰。那一点附近，矩阵里只有两份泡利矩阵，$\vb R$又困在过原点的一个平面里。

电子绕它一圈，围出半个球面，状态多一个$-1$。[费米面与量子振荡](lesson:physics.condensed-matter.fermi-surfaces)第 4 题欠的负号，就是它。

手臂兜一圈、手掌转了向，是它的亲戚，见[李代数与指数映射](lesson:math.representation-theory.lie-algebras)的开头。那里转的是一支箭，叫[平行移动](lesson:math.differential-geometry.covariant-derivative)（parallel transport）。这里转的是复数的相位。

### 铺满整个球面，就是整数

圈越张越大，张到把整个球面都铺满，总共是多少？自旋朝着$\vb R$的那一级，是${-\frac12\times4\pi=-2\pi}$，正好一整圈。这是巧合吗？

看看这一整圈藏在哪里。北半球用上面那个状态，记作$u_{\text{北}}$，它在北极好好的。到了南极就不行了：那里${\sin\frac\theta2=1}$，$e^{i\varphi}$却不知道该取多少。

南半球换一个，${u_{\text{南}}=e^{-i\varphi}u_{\text{北}}}$，它在南极好好的，到北极又坏了。

两张皮在赤道上缝起来。沿赤道往东走，两边差的相位是$-\varphi$，走满一圈，正好倒转一整圈。两边各自都是单值的，差的相位就只能转整数圈，不能转半圈。

写成一般的样子：缝上${u_{\text{南}}=e^{i\chi}u_{\text{北}}}$，绕一圈$\chi$增加$2\pi k$。北边一片给${\oint\boldsymbol{\mathcal A}_{\text{北}}\cdot\dd\vb R}$，南边一片的边界反着走，给${-\oint\boldsymbol{\mathcal A}_{\text{南}}\cdot\dd\vb R}$。两者相加是${\oint\nabla\chi\cdot\dd\vb R=2\pi k}$。

所以铺满球面的总和，数的就是缝上转了几圈。

::anchor{id="def-chern-number"}
设$\Sigma$是参数空间里有界的光滑闭曲面，没有边界，处处连续地选定了法向$\uv n$。某一级在整个$\Sigma$上不和别的级相碰。${C=\frac1{2\pi}\oiint_\Sigma\boldsymbol\Omega\cdot\uv n\,\dd a}$叫作这一级在$\Sigma$上的:term[陈数]{id="physics.condensed-matter.chern-number"}（Chern number）。

::anchor{id="thm-chern-integer"}
**定理（陈数是整数）**　设状态空间是有限维的，$\hat H$随参数光滑地变，$\Sigma$是有界的光滑闭曲面，连续地选定了法向，某一级在整个$\Sigma$上不和别的级相碰。那么这一级在$\Sigma$上的陈数是整数。

:::proof
**证明**：照[一圈和一片](lesson:physics.condensed-matter.berry-phase#thm-patch-phase)的证明，把$\Sigma$剪成小片。$\Sigma$没有边界，每条网线都被两片各走一次，方向相反，全部抵消。所以总通量和 0 只差$2\pi$的整数倍。
:::

读法：处处都是连续变的数，铺满了加起来，却只能是一份一份的。

证明里没有用到$\Sigma$是球面。首尾相接的一张方格，也就是:term[环面]{id="math.topology.torus"}（torus），同样没有边界，照样是整数。

二维晶体的:term[能带]{id="physics.quantum-mechanics.energy-band"}（energy band）里，$\vb k$就住在一张环面上。那里曲面本身就是参数的全部，曲率只有一个分量，证明照旧。[陈绝缘体与量子反常霍尔效应](lesson:physics.condensed-matter.chern-insulators)从这里接下去。

为什么值得起名字：$\hat H$连续地变一点，曲率跟着变一点，$C$却没有「变一点点」的余地。只要这一级一直不和别的级相碰，它就一动不动。

边界情况：$C$是 0，不等于曲率处处是 0，只是正负抵消。$C$不是 0，就别想在整个$\Sigma$上挑出一个处处单值、光滑的$\ket u$，因为那样的话，总和一步就算得 0。法向反过来取，$C$变号，所以正负号要连着法向说。

[能带中的电子与有效质量](lesson:physics.quantum-mechanics.bloch-electrons)说过，晶体里电子的状态可以选得随$k$光滑地变。在一条线上，这总做得到。在一整张闭曲面上，就不一定了。

### 记两笔正负号的账

主线到这里已经走完。这两笔账后面的节要用，用到时再回来查也行。

**许可面积里的常数。** [昂萨格的量子条件](lesson:physics.condensed-matter.fermi-surfaces#thm-onsager)里的$\frac12$，一般要换成$\frac12$减去:term[贝里相位]{id="physics.condensed-matter.berry-phase"}除以$2\pi$，再去掉整数。磁场朝着自己，贝里相位一律按逆时针绕算，不管电子往哪边绕。石墨烯取$\pi$，常数正好是 0。

那条定理为什么要晶体有中心对称、自己没有磁性，也清楚了。两样都有时，不和别的带相碰的地方，曲率处处是 0（自旋不计，这里不证）。去掉一样，曲率就可以不是 0，带回的相位随圈变，常数也就不必是$\frac12$。这时还有一份来自电子自己的磁矩，这里不讲。

**石墨烯的绕向。** 把波矢从$\vb K$量起，记作$\vb q$。$\vb K$附近，矩阵的对角是 0，右上角正比于${q_x+iq_y}$。把一个固定的相位并进基里，它就是${\hbar v(q_x\hat\sigma_x-q_y\hat\sigma_y)}$。

所以$\vb q$逆时针走一圈，$\vb R$顺时针走一圈。以后再给它加上一份$\hat\sigma_z$，曲率当作$\vb q$的函数来写，正负就和自旋$\frac12$的定理反过来。在$-\vb K$，两边绕向相同，不反。

## 几何图像

![左右两幅图，横轴 x，纵轴 y，原点画着一个实心圆点，标着相碰。左图一个圆把原点围在中心，圆上八处各画一支一样长的蓝箭头。最右边的一支朝右，逆时针走，箭头也逆时针慢慢转，走到最上边时朝右上方 45 度，走到最左边时朝正上方，走到最下边时朝左上方。回到最右边时，另画一支虚线的箭头，朝左。右图的圆在原点的右边，没有围住它，八支箭头都大致朝右，只上下晃了晃，回来时和出发时一样](arrow-loop.svg)

一支箭头绕一圈。左图围住了两级相碰的点，走一圈，箭头只转半圈，虚线是回来时的样子。右图没有围住，箭头晃了晃，又回到原处。箭头画在它所在的那一点上，长短一样。

![左图是一个球，竖直的轴向上。靠上的地方有一圈纬线，和轴夹 60 度，从球心有两支箭头指到这一圈上。这一圈以上的球冠涂成蓝色，标着面积 S。圈上的小箭头指着逆时针的方向。右图是从北极上空往下看的赤道，圆周上有八个小表盘，每个盘里一根指针。最右边的朝右，逆时针走到最上边时指针朝下，走到最左边时朝左，走到最下边时朝上，再回到朝右](sphere-seam.svg)

左图：磁场的方向绕轴走一圈，在球面上围出一块球冠。自旋$\frac12$带回的:term[贝里相位]{id="physics.condensed-matter.berry-phase"}，大小是它的面积$S$的一半。

右图：从北极上空看赤道这条缝，每个小表盘记的是$e^{-i\varphi}$，也就是南北两种挑法差的相位。往东，也就是逆时针走一圈，指针顺时针转满一圈。这一圈就是:term[陈数]{id="physics.condensed-matter.chern-number"}$-1$。

## 例题

### 例 1　一毫秒，够不够慢

中子在$1.00\,\mathrm{mT}$的磁场里。磁场和$z$轴夹$60^\circ$，绕着它匀速转一圈，用$1.00\,\mathrm{ms}$。中子的自旋开始时顺着磁场。取${\frac{|\gamma_{\mathrm n}|}{2\pi}=29.16\,\mathrm{MHz/T}}$，$\gamma_{\mathrm n}$是负的。

（1）这算不算慢？漏掉的概率大约多大？（2）走完一圈，:term[贝里相位]{id="physics.condensed-matter.berry-phase"}是多少？（3）和不作近似的解比一比。

**为什么想到这么做**：慢不慢，要拿自旋自己进动（precession）的快慢去比。面积公式只在足够慢时成立，所以先估第一问，再算第二问。磁场匀速转的情形恰好能准确地解，近似好不好可以当面对。

**推导**：（1）$\gamma_{\mathrm n}$是负的，自旋顺着磁场的能量高，${\hat H=\frac12\hbar\omega\,\uv n\cdot\hat{\boldsymbol\sigma}}$，$\omega$是在磁场里进动的角频率。每秒转$2.916\times10^4$圈，一毫秒里是${N=29.16}$圈。

$\uv n$的尖端走得多快？圆的半径是$\sin60^\circ$，角速度是${\frac{2\pi}T}$。所以两级之间$\dv{\hat H}t$的矩阵元，大小是${\frac12\hbar\omega\cdot\frac{2\pi}T\sin60^\circ}$。能量差是$\hbar\omega$，又有${\omega=\frac{2\pi N}T}$，代进估计的式子，

$$
|c|\lesssim\frac{2\hbar\cdot\frac12\hbar\omega\cdot\frac{2\pi}T\sin60^\circ}{(\hbar\omega)^2}=\frac{\sin60^\circ}N\approx0.030 .
$$

漏掉的概率至多约万分之九。一毫秒已经很慢了。

（2）围出的球冠面积是${S=2\pi(1-\cos60^\circ)=\pi}$。自旋顺着磁场，从上往下看，磁场逆时针转，所以${\gamma=-\frac S2=-\frac\pi2}$，也就是$-90^\circ$。

（3）站到跟着磁场转的架子上，磁场就不动了，代价是多出一份${-\frac{\hbar\pi}T\hat\sigma_z}$。这和[拉比公式](lesson:physics.quantum-mechanics.time-dependent-perturbation#thm-rabi)的证明里把指数平分到两边是一回事。于是有效的转动，一毫秒里是

$$
M=\sqrt{N^2-2N\cos60^\circ+1}=28.673\ \text{圈} .
$$

走完一圈，留在顺着磁场的状态上的系数是

$$
-\Bigl[\cos\pi M-i\,\frac{N-\cos60^\circ}M\sin\pi M\Bigr] .
$$

按能量算的那一份是$-\pi N$。扣掉它，剩下的相位是$-92.4^\circ$，漏掉的概率是$0.00067$。面积公式给$-90^\circ$。

要是慢 10 倍，$N$约 292，误差也小到约十分之一，只差$0.2^\circ$。反过来，磁场弱到一毫秒里只够自旋进动 2 圈，准确的数就是$-136^\circ$，还漏掉一成多。面积公式这时不能用了。

慢到够用以后，再慢，它不变，开头说的就是这个。每一圈进动只要三十几微秒，所以一毫秒对中子已经是很长的时间。

### 例 2　把相碰的点搬出去

2014 年，美国的一组人用一小块:term[超导]{id="physics.condensed-matter.superconductivity"}（superconductivity）电路做了一个人造的自旋$\frac12$。它的能量是${\hat H=\frac12\hbar\,\vb R\cdot\hat{\boldsymbol\sigma}}$，微波的强弱、步调和频率决定$\vb R$的三个分量。$\vb R$的尖端落在一个椭球面上：

$$
\vb R=(w\sin\theta\cos\varphi,\ w\sin\theta\sin\varphi,\ h\cos\theta+d) .
$$

${\frac h{2\pi}=30\,\mathrm{MHz}}$，${\frac w{2\pi}=10\,\mathrm{MHz}}$，这里的$h$不是普朗克常量。椭球绕$z$轴对称，所以他们只走一条经线，从上极走到下极。量出沿路的曲率，就知道低的一级在整个面上的总和。$d$从$-\frac h3$一次次加大到$2h$，每次都这样量一遍。

（1）算出来的:term[陈数]{id="physics.condensed-matter.chern-number"}，随$d$怎样变？法向朝外。（2）变的那一刻，电路里发生了什么？

**为什么想到这么做**：曲率是$\frac{\uv R}{2R^2}$那样的，和点电荷的电场一个样子。穿过闭曲面的总量，[高斯定律](lesson:physics.electromagnetism.gauss-law)（Gauss's law）早就教过怎样数。只看点电荷在里面还是外面，不必真去积分。

**推导**：（1）低的一级，自旋朝着$-\vb R$，${\boldsymbol\Omega=+\frac{\uv R}{2R^2}}$。原点在椭球里面时，每个方向穿出一次，总共${\frac12\times4\pi=2\pi}$，${C=1}$。原点在外面时，一进一出，正负抵消，${C=0}$。

椭球沿$z$轴从${d-h}$伸到${d+h}$。所以${|d|<h}$时，陈数是 1。${d>h}$时，陈数是 0。曲面可以挤扁、拉长，只要不扫过原点，这个数就不动。

（2）${d=h}$时，椭球的南极正好碰到原点，那里${\vb R=0}$，两级相碰。整数要变，只有这一条路。

量到的平均值，${d<h}$的一边是$0.980\pm0.008$，另一边是$-0.011\pm0.006$。和 1、0 差大约百分之一二。每一点的曲率都量得有误差，走得也不是无限慢，加起来就不会正好是整数。

$d$是一点点调的，整数却在两边各待着不动，中间跳了一下。它说的是相碰的点在里面还是外面。

## 常见误区

- 「相位可以随便选，所以绕一圈多出的相位没有意义。」每一点的相位随便选，绕一圈的$e^{i\gamma}$不随选法变。能选没的，是不闭合的那一段。
- 「单独一个中子绕完一圈，测它一次，就能读出:term[贝里相位]{id="physics.condensed-matter.berry-phase"}。」整个状态乘上一个相位，什么测量都看不出来。要有另一份来比，它才看得见，例如分成两路，让另一路不绕。
- 「既然是慢慢变，多出的相位就该很小，再慢一点就没有了。」慢到够用以后，它就停在一个只看路线的数上，不再变小。越走越慢时，趋于 0 的是漏到别的级去的概率。
