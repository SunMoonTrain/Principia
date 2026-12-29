---
id: physics.quantum-field-theory.propagators
title: |
  传播子、因果和力
goal: |
  会算标量场的传播子，说明光锥外的关联为什么传不了信号，并由交换粒子推出同号的电荷相斥、同号的标量源相吸。
prerequisites: [physics.quantum-field-theory.scalar-field-quantization, physics.quantum-mechanics.born-approximation, physics.special-relativity.covariant-maxwell, math.complex-analysis.jordan-lemma]
minutes: 116
summary: |
  光锥外有关联，没有影响；传标量场同号相吸，传电磁场同号相斥。
status: reviewed
---

## 这一节要回答的问题

氦原子核里有两个质子，相隔约$2\,\mathrm{fm}$。它们都带正电，互相推开的力约$58\,\mathrm N$，提得起一只六公斤的西瓜。可是核没有散，另有一种力把它们拉在一起。

手一松，书往地上掉。地球也在拉。

推的一种，拉的两种，讲法都一样：力是靠场传过去的。场都是一堆振子，算法也差不多。那么是谁定下来，这一种推，那一种拉？

## 讲解

### 这里放一个，那里收到它

先还一笔旧账。[克莱因佯谬那一节](lesson:physics.quantum-field-theory.klein-paradox)说，只用正根的波，粒子会漏到:term[光锥]{id="physics.special-relativity.light-cone"}（light cone）外面，漏得按指数变少。那里没有推。

用:term[自然单位]{id="physics.quantum-field-theory.natural-units"}（natural units），${\hbar=c=1}$。时空里的一点写成${x=(t,\vb x)}$，${p\cdot x=Et-\vb p\cdot\vb x}$，${x^2=t^2-|\vb x|^2}$。

拿一个实的:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field）$\hat\phi$，质量是$m$，处在:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）$\ket0$里。让$\hat\phi(0)$作用上去。湮灭算符（annihilation operator）那一半得 0，剩下产生算符（creation operator）的一半，它在原点放进一个粒子。

再问：这个状态，和「在$x$处放一个」的状态，有几分像？算的是

$$
D(x)=\mel0{\hat\phi(x)\hat\phi(0)}0 .
$$

读法：这里放一个，那里收到它的振幅。

把[箱子放大后的展开式](lesson:physics.quantum-field-theory.scalar-field-quantization#def-continuum-normalization)代进去。中间只剩$\hat a_{\vb p}\hat a_{\vb q}^\dagger$一种项，它的平均是${(2\pi)^3\delta^3(\vb p-\vb q)}$，于是

$$
D(x)=\int\frac{\dd^3p}{(2\pi)^3\,2E_p}\,e^{-ip\cdot x},\qquad E_p=\sqrt{|\vb p|^2+m^2} .
$$

这里按动量$\vb p$积分，动量换个惯性系就变。两个人算出来的$D$，会不会不一样？

::anchor{id="thm-invariant-measure"}
**定理（不变的一小份动量）**　设${m\ge0}$，${E_p=\sqrt{|\vb p|^2+m^2}>0}$。做转动，或者换到匀速运动的惯性系时，$\frac{\dd^3p}{E_p}$不变，$\frac{\dd^3p}{(2\pi)^32E_p}$也就不变。

:::proof
**证明**：转动不改$E_p$，也不改体积。换到沿$z$轴以速度$v$运动的惯性系，横向的两个分量不变，

$$
p_z'=\gamma(p_z-vE_p),\qquad E'=\gamma(E_p-vp_z) .
$$

横向的分量取定，只让$p_z$变。${\pdv{E_p}{p_z}=\frac{p_z}{E_p}}$，所以

$$
\pdv{p_z'}{p_z}=\gamma\Bigl(1-\frac{vp_z}{E_p}\Bigr)=\frac{E'}{E_p} .
$$

所以${\dd^3p'=\frac{E'}{E_p}\dd^3p}$，两边除以$E'$就是结论。别的方向，先转到$z$轴。
:::

读法：换个惯性系，$\dd^3p$变为原来的几倍，$E_p$也变为原来的几倍，正好相抵。

边界情况：${m=0}$时要除去${\vb p=0}$这一点，它不影响积分。

$p\cdot x$也不变，所以$D$是人人算来一样的数。

现在看光锥外。设$x$和原点相隔类空（spacelike），也就是连光也来不及到。这时[总有一个惯性系](lesson:physics.special-relativity.spacetime-interval#thm-interval-classification)，两件事在其中同时。就到那里去算，只剩一个距离${r=\sqrt{-x^2}}$。

::anchor{id="thm-spacelike-decay"}
**定理（光锥外的尾巴）**　自由的实标量场，${m>0}$，处在真空里。$x$和原点相隔类空，${r=\sqrt{-x^2}}$，那么${D(x)=\frac m{4\pi^2r}\int_0^\infty\cosh u\;e^{-mr\cosh u}\,\dd u}$。它是正数。$mr$很大时，它按$e^{-mr}$变小，前面只多一个变得很慢的系数，像$r^{-3/2}$。

:::proof
**证明**：取两件事同时的惯性系。对$\vb p$的方向积分，得

$$
D=\frac1{4\pi^2r}\int_0^\infty\frac{p\sin pr}{E_p}\,\dd p=-\frac1{4\pi^2r}\dv{}r\int_0^\infty\frac{\cos pr}{E_p}\,\dd p .
$$

中间那个积分在大动量处来回摆，不收敛。真的仪器有大小，读的是一小块里的平均，大动量自己就抹掉了。也就是先乘一个慢慢变小的因子$e^{-\eta p}$，算完再让$\eta$趋于 0。把求导提到外面，得到的是同一个数。

令${p=m\sinh u}$，那么${E_p=m\cosh u}$，${\frac{\dd p}{E_p}=\dd u}$。右边的积分成了

$$
K=\frac12\int_{-\infty}^\infty e^{imr\sinh u}\,\dd u .
$$

被积函数处处解析。把整条路线往上挪$\frac{i\pi}2$，${\sinh\bigl(u+\frac{i\pi}2\bigr)=i\cosh u}$，

$$
K=\frac12\int_{-\infty}^\infty e^{-mr\cosh u}\,\dd u .
$$

对$r$求导，就得到结论里的式子。把$e^{-mr}$提出来。$mr$很大时，起作用的只有$u$很小的一段。那里${\cosh u\approx1+\frac{u^2}2}$，剩下的积分约是${\sqrt{\frac\pi{2mr}}}$。

还欠一笔：路线凭什么可以挪。两头各要添一小段竖直的路，${u=U+i\theta}$，被积函数的模是${e^{-mr\cosh U\sin\theta}}$。由[若尔当不等式](lesson:math.complex-analysis.jordan-lemma#thm-jordan-inequality)，每一段的积分不超过${\frac\pi{2mr\cosh U}}$。$U$趋于正、负无穷时，它趋于 0。
:::

读法：指数里的尺子，就是:term[约化康普顿波长]{id="physics.quantum-field-theory.reduced-compton-wavelength"}（reduced Compton wavelength）$\frac1m$。距离由一把尺子变成两把，$D$就只剩原来的$0.12$倍左右。

拿电子的质量来说，尺子是$386\,\mathrm{fm}$。隔开一个氢原子那么远，约$0.05\,\mathrm{nm}$，指数已经是$e^{-137}$。所以拿电子来说，平常感觉不到它。

欠的账还上了：指数从挪动积分路线来。$D$和「电子出现在那里的振幅」差一个慢变的系数，指数是同一个。

边界情况：${m=0}$时没有这把尺子，也没有指数，尾巴拖得长得多。

### 有关联，不等于有影响

$D$不是 0。那么在这里动一动，光还没到，那里就知道了吗？

先看一件平常的事。一副手套拆开，各装一盒寄走。拆开这边是左手，那边必定是右手。两边有关联，却没有谁影响谁。

$D$说的是关联：两处的读数放在一起比，不是各管各的。要问影响，得换一个量。两个可观测量要是对易（commute），先量哪一个，都不改变另一个的读数分布。所以该看${\comm{\hat\phi(x)}{\hat\phi(0)}}$。

::anchor{id="thm-microcausality"}
**定理（相隔类空就对易）**　自由的实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}，${m\ge0}$。${\comm{\hat\phi(x)}{\hat\phi(0)}=D(x)-D(-x)}$是一个数，不是算符。$x$和原点相隔类空时，它等于 0。

:::proof
**证明**：$\hat\phi$是产生、湮灭算符的一次式，两个的对易子是数。一个数，等于它自己在:term[真空]{id="physics.quantum-field-theory.vacuum"}里的平均。平移不改变真空，所以${\mel0{\hat\phi(0)\hat\phi(x)}0=D(-x)}$，第一条就有了。

相隔类空时，换到两件事同时的惯性系。那里${x=(0,\vb x)}$，${-x=(0,-\vb x)}$，转半圈就能互换。转动不改$D$，所以${D(x)=D(-x)}$。
:::

读法：从这里到那里的振幅，和从那里到这里的，在:term[光锥]{id="physics.special-relativity.light-cone"}外正好抵消。

相隔类时就不能这样做。先后人人看来一样，没有哪种转动、哪个惯性系能把「以后」换成「以前」。那里对易子一般不是 0，影响就从那里走。

::anchor{id="def-microcausality"}
取两小块时空，一块里的每一点和另一块里的每一点都相隔类空。在这一块里量得到的可观测量，和在那一块里量得到的，个个对易，这个性质叫作:term[微观因果]{id="physics.quantum-field-theory.microcausality"}（microcausality）。

读法：光还来不及到，两处就互不妨碍。

为什么这样定：谁先谁后，这时各个惯性系说法不同。量的次序不许影响结果，理论才不会自相矛盾。

边界情况：它只管量得到的东西，也不说两处没有关联。费米子（fermion）的场，自己在光锥外并不对易。成对拼出的可观测量才对易，[狄拉克场](lesson:physics.quantum-field-theory.dirac-field)里会用到。

$\hat\phi$、$\dot{\hat\phi}$和它们的乘积，都由$\hat\phi$在那一小块里拼出来，所以自由的标量场合微观因果。

复的标量场更有意思。$\hat\phi$里带着$\hat a$和$\hat b^\dagger$，一种粒子，一种:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）。照样算，

$$
\comm{\hat\phi(x)}{\hat\phi^\dagger(0)}=D_a(x)-D_b(-x) .
$$

前一份是粒子从 0 走到$x$，后一份是反粒子从$x$走到 0。

只留粒子，后一份没有了，$D_a$孤零零地剩在光锥外。两种粒子不一样重，也抵不干净。所以相对论加上因果，要的正是一个一样重的反粒子。

### 先推一只振子

影响怎样一步步传开？场是一堆振子，先推一只看看。

质量取 1，频率是$\omega_0$，外力是$J(t)$：${\ddot x+\omega_0^2x=J}$。力按$e^{-i\omega t}$变时，

$$
x=\frac J{\omega_0^2-\omega^2} .
$$

一般的力由各种频率拼成。在${t=0}$敲一下，响应就是

$$
G(t)=\int_{-\infty}^\infty\frac{\dd\omega}{2\pi}\,\frac{e^{-i\omega t}}{\omega_0^2-\omega^2} .
$$

坏了：${\omega=\pm\omega_0}$就在积分的路上，分母是 0。[格林函数那一节](lesson:math.pde.greens-functions)第 8 题碰过同样的事：方程自己挑不出解，要另说一句话。

真的振子会告诉我们这句话。它总有一点阻尼：${\ddot x+2\varepsilon\dot x+\omega_0^2x=J}$，${\varepsilon>0}$很小。分母变成${\omega_0^2-\omega^2-2i\varepsilon\omega}$，两个根约是${\pm\omega_0-i\varepsilon}$，都掉到了实轴（real axis）下面。

现在可以合拢路线，用留数定理（residue theorem）。

- ${t<0}$，还没有敲。$e^{-i\omega t}$在上半平面变小，往上合拢。里面没有极点（pole），得 0。
- ${t>0}$，敲过了。往下合拢，圈住两个，得${\frac{\sin\omega_0t}{\omega_0}}$。

没有敲就不动，敲了才动。极点放在哪边，说的就是谁先谁后。这叫推迟的（retarded）响应。

量子力学还有另一问。振子在最低一级，先在 0 时刻放进一份，再在$t$时刻收回来。${t<0}$时次序反过来，总是先放后收。

放和收都用位置${\hat x=\frac1{\sqrt{2\omega_0}}(\hat a+\hat a^\dagger)}$，两头各带一个$\frac1{\sqrt{2\omega_0}}$。中间多出一份能量$\omega_0$，相位就转$e^{-i\omega_0|t|}$。两种情形合起来，振幅是

$$
\frac{e^{-i\omega_0|t|}}{2\omega_0} .
$$

它也写得成同样的积分，只是绕法不同：

$$
\frac{e^{-i\omega_0|t|}}{2\omega_0}=\int_{-\infty}^\infty\frac{\dd\omega}{2\pi}\,\frac{i\,e^{-i\omega t}}{\omega^2-\omega_0^2+i\varepsilon} .
$$

验一验。分母的根约在${\omega_0-i\varepsilon}$和${-\omega_0+i\varepsilon}$（各处的$\varepsilon$差一个正的倍数，不必分），一个在下，一个在上。

${t>0}$往下合拢，圈住$\omega_0$，路线顺时针，多一个负号：

$$
-2\pi i\cdot\frac i{2\pi}\cdot\frac{e^{-i\omega_0t}}{2\omega_0}=\frac{e^{-i\omega_0t}}{2\omega_0} .
$$

${t<0}$往上合拢，圈住另一个，得${\frac{e^{i\omega_0t}}{2\omega_0}}$。两边都和左边对上。

这个$i\varepsilon$也有它的意思。它等于把$\omega_0$换成${\omega_0-i\varepsilon}$，于是$e^{-i\omega_0|t|}$随时间慢慢变弱。放进的一份隔得越久才收，越不算数，等到无穷久就回到最低一级。

推迟的那种，说的是阻尼。这一种，说的是头尾都停在最低一级。

所以$i\varepsilon$不是耍把戏。它是一句话的缩写，说清问的是哪一个问题。

### 场的传播子

场是许多只振子，每个动量一只，频率是$E_p$。照抄就行。

::anchor{id="def-propagator"}
自由的实:term[标量场]{id="physics.quantum-field-theory.scalar-field"}，${D_{\mathrm F}(x)=\mel0{T\hat\phi(x)\hat\phi(0)}0}$叫作它的:term[传播子]{id="physics.quantum-field-theory.propagator"}（propagator），也叫费曼传播子。$T$是:term[编时]{id="physics.quantum-field-theory.time-ordering"}（time ordering）：两个算符里，时刻晚的写在左边。复的场，第二个换成$\hat\phi^\dagger(0)$。

读法：不管哪一头先，总是先放后收。

为什么要编时：相互作用一步步发生，后面的作用在前面的结果上。算碰撞时，冒出来的都是这样排好的乘积。

边界情况：相隔类空时，谁先谁后没有定论。好在那里两个$\hat\phi$对易，写哪个在左都一样。

::anchor{id="thm-feynman-propagator"}
**定理（动量里的传播子）**　自由的实标量场，${m>0}$，$x$不在原点的:term[光锥]{id="physics.special-relativity.light-cone"}上，${p^2=(p^0)^2-|\vb p|^2}$，四个分量都从负无穷积到正无穷，${\varepsilon>0}$最后趋于 0。那么${D_{\mathrm F}(x)=\int\frac{\dd^4p}{(2\pi)^4}\,\frac i{p^2-m^2+i\varepsilon}\,e^{-ip\cdot x}}$。复的标量场也是这个式子。

:::proof
**证明**：先积$p^0$。${p^2-m^2=(p^0)^2-E_p^2}$，所以这正是上面振子的那个积分，只把$\omega_0$换成$E_p$。得数是${\frac{e^{-iE_p|t|}}{2E_p}}$，剩下

$$
\int\frac{\dd^3p}{(2\pi)^32E_p}\,e^{-iE_p|t|+i\vb p\cdot\vb x} .
$$

${t>0}$时，它就是$D(x)$。${t<0}$时，积分变量$\vb p$换个正负号，它就是$D(-x)$。这正是编时的意思。

复的场，$\hat a$和$\hat b$的质量相同，两份各是一样的$D$，结果不变。
:::

读法：$p$是线上带着的能量和动量。真的粒子${p^2=m^2}$。线上的$p$四个分量各自随便取，不必满足它。越接近满足，振幅越大。

::anchor{id="def-virtual-particle"}
传播子这样一条线，带的$p$一般不满足${p^2=m^2}$，常叫作虚粒子（virtual particle）。

读法：它是振幅里的一个因子，不是探测器响一下能数到的东西。

为什么给它名字：画图算碰撞时，每条中间的线都是它。边界情况：${p^2}$很接近$m^2$时，它可以走得很远，和真粒子就分不清了。

另一种绕法管影响，也写成场的。

::anchor{id="thm-retarded-response"}
**定理（源怎样推场）**　给自由的实标量场的拉格朗日密度（Lagrangian density）加上$j\hat\phi$，$j(x)$是外面给定的实函数，只在有限的时间里、有限的地方不是 0。那么场方程（field equation）是${\ddot{\hat\phi}-\nabla^2\hat\phi+m^2\hat\phi=j}$，解是${\hat\phi(x)=\hat\phi_0(x)+\int D_{\mathrm R}(x-y)\,j(y)\,\dd^4y}$。$\hat\phi_0$是没有源时的场。${D_{\mathrm R}(x)=i\comm{\hat\phi_0(x)}{\hat\phi_0(0)}}$（${t>0}$），${t<0}$时是 0。

:::proof
**证明**：每个动量是一只受推的振子，响应是上面的$\frac{\sin E_pt}{E_p}$。另一方面，由$D$的式子，对易子里这个动量的一份是

$$
\frac{e^{-iE_pt}-e^{iE_pt}}{2E_p}=-i\,\frac{\sin E_pt}{E_p} ,
$$

乘上$i$，两者一样。对所有动量求和就是$D_{\mathrm R}$。
:::

读法：推一下，多出来的那一份由对易子管。光锥外它是 0，所以影响跑不过光。关联归$D$，影响归对易子，两本账。

边界情况：这里的$j$是给定的函数。源自己也是量子的，式子还成不成立，留给第 5 题。

::anchor{id="def-iepsilon"}
分母${p^2-m^2}$有两个根${p^0=\pm E_p}$，每个可以往下挪，也可以往上挪，一共四种绕法。传播子取$+E_p$往下、$-E_p$往上的一种，写成${\frac i{p^2-m^2+i\varepsilon}}$，$i$在分子上。这里度规取${(+,-,-,-)}$，指数取$e^{-ip\cdot x}$。

读法：分母里的${+i\varepsilon}$，说的就是绕哪边。这个领域说传播子，不加别的字，都指这一种。

为什么要写明：分母会等于 0，不说绕哪边，积分就没有定下来。推迟的响应分母一样，两个根都往下挪，得数就不同。还有两种，这一节用不到：两个都往上挪的叫超前的（advanced），$+E_p$往上、$-E_p$往下的叫反编时的。

边界情况：分母碰不到 0 时，怎样绕都一样。下面不动的源就是这样。

别的书写法不同，要先对一对。表里的$\theta(t)$，${t>0}$是 1，${t<0}$是 0。

| 书上的写法 | 和这里的差别 |
| --- | --- |
| ${\frac1{p^2-m^2+i\varepsilon}}$ | 把$i$另放，乘上$i$就是 |
| ${\frac{-i}{p^2+m^2-i\varepsilon}}$ | 度规取${(-,+,+,+)}$，$p^2$差一个负号，数一样 |
| ${D_{\mathrm R}=\theta(t)\comm{\hat\phi(x)}{\hat\phi(0)}}$ | 这里的$D_{\mathrm R}$多乘一个$i$，分式是${\frac{-1}{p^2-m^2}}$，两个根都往下 |

### 一个不动的源

现在来看力。把一个很重的粒子钉在原点，它是场的源，${j=g\,\delta^3(\vb x)}$，$g$是实数，说的是它推场的劲有多大。场不随时间变，方程只剩

$$
-\nabla^2\phi+m^2\phi=g\,\delta^3(\vb x) .
$$

::anchor{id="thm-static-source"}
**定理（静止的源）**　设${m>0}$，$g$是实数。上面的方程在远处趋于 0 的解是${\phi(r)=\frac g{4\pi r}\,e^{-mr}}$。

:::proof
**证明**：作傅里叶变换，${\tilde\phi=\frac g{|\vb p|^2+m^2}}$。变回来，先对方向积分：

$$
\phi=\frac g{4\pi^2ir}\int_{-\infty}^\infty\frac{p\,e^{ipr}}{p^2+m^2}\,\dd p .
$$

[若尔当引理那一节](lesson:math.complex-analysis.jordan-lemma#thm-fourier-type)管这种积分。上半平面只有一个极点$im$，留数是${\frac12e^{-mr}}$，乘$2\pi i$就得到结论。

解只有一个，因为两个解之差满足${\nabla^2u=m^2u}$，又在远处趋于 0。它要是有正的最大值，那里${\nabla^2u\le0}$，右边却是正的。负的最小值也一样不行。
:::

读法：近处像$\frac1r$，出了$\frac1m$就很快没有了。

这就是[汤川势](lesson:physics.quantum-mechanics.born-approximation#def-yukawa-potential)（Yukawa potential）。${\frac1{|\vb p|^2+m^2}}$也见过，[玻恩近似](lesson:physics.quantum-mechanics.born-approximation#thm-born-yukawa)里写作$\frac1{q^2+\kappa^2}$。

它又是:term[传播子]{id="physics.quantum-field-theory.propagator"}的老样子。源不动，给不出能量，所以${p^0=0}$：

$$
\frac i{p^2-m^2}\ \to\ \frac{-i}{|\vb p|^2+m^2} .
$$

所谓「交换一个粒子」，算的就是这条线。

### 两个不动的源

再钉上第二个。能量会不会随距离变？越靠近越低，就是拉。越靠近越高，就是推。

先看一只振子，质量、频率都取 1。用恒定的力$f$推它，能量是${\frac12\Pi^2+\frac12\Theta^2-f\Theta}$，配方就是${\frac12\Pi^2+\frac12(\Theta-f)^2-\frac12f^2}$。振子照旧，只是停的地方挪了$f$，整个能量降低${\frac12f^2}$。

两个源各出一份力，大小都是 1。同向时${f=2}$，能量降低 2。各推各的，一共只降低 1。合在一起多降了 1。

反向时${f=0}$，一点也不降，比各推各的高出 1。

场是许多只这样的振子。隔得近，两个源对多数振子推得同向。隔得远，就有的同向，有的反向，互相抵消。

::anchor{id="thm-scalar-attraction"}
**定理（同号相吸）**　实的:term[标量场]{id="physics.quantum-field-theory.scalar-field"}，${m>0}$，拉格朗日密度里和源有关的一项是$j\hat\phi$。两个钉住的源，${j=g_1\delta^3(\vb x-\vb x_1)+g_2\delta^3(\vb x-\vb x_2)}$，相距$R$。那么最低的能量里，随$R$变的一份是${U(R)=-\frac{g_1g_2}{4\pi R}\,e^{-mR}}$。$g_1$、$g_2$同号时相吸，异号时相斥。

:::proof
**证明**：能量是自由的场的能量，减去${\int j\hat\phi\,\dd^3x}$。放进箱子，照${\frac1{\sqrt V}e^{i\vb k\cdot\vb x}}$拆开。$\hat\phi$、$\hat\pi$的系数仍记作$\hat\Phi_{\vb k}$、$\hat P_{\vb k}$，$j$的系数记作$J_{\vb k}$。每个$\vb k$是一只受着恒力的振子，配方：

$$
\begin{aligned}
&\tfrac12\hat P_{\vb k}^\dagger\hat P_{\vb k}+\tfrac12\omega_k^2\hat\Phi_{\vb k}^\dagger\hat\Phi_{\vb k}-\tfrac12\bigl(J_{\vb k}^*\hat\Phi_{\vb k}+J_{\vb k}\hat\Phi_{\vb k}^\dagger\bigr)\\
&=\tfrac12\hat P_{\vb k}^\dagger\hat P_{\vb k}+\tfrac12\omega_k^2\Bigl|\hat\Phi_{\vb k}-\frac{J_{\vb k}}{\omega_k^2}\Bigr|^2-\frac{|J_{\vb k}|^2}{2\omega_k^2} .
\end{aligned}
$$

平衡位置挪了一挪，档距一点不变。所以每一级都降低${\frac{|J_{\vb k}|^2}{2\omega_k^2}}$。全部加起来，${\omega_k^2=|\vb k|^2+m^2}$，正是上一条定理里的那个分母。变回距离，

$$
\Delta E=-\frac12\iint j(\vb x)\,\frac{e^{-m|\vb x-\vb x'|}}{4\pi|\vb x-\vb x'|}\,j(\vb x')\,\dd^3x\,\dd^3x' .
$$

代进两个点源。各自对自己的两份和$R$无关。交叉的有两份，乘上$\frac12$，就是$U(R)$。
:::

读法：两个源一起推同一片振子，靠得越近，推得越齐，能量降得越多。

边界情况：各自对自己的那一份是无穷大。[产生与湮灭算符](lesson:physics.quantum-mechanics.second-quantization)第 7 题（4）用一只振子见过它：「推自己」和「互相推」是从同一个平方里一起出来的。钉住的源，它不随$R$变，不产生力。会动的电子就躲不开了，见[兰姆移位](lesson:physics.quantum-field-theory.lamb-shift)。

这个算法没有用近似，也没有哪一步先借后还。整个系统安安静静地停在最低的定态上，什么都不随时间变。

所以[时间演化与守恒量](lesson:physics.quantum-mechanics.time-evolution)第 7 题批评过的「借能量」，在这里用不着。力就是最低的能量随距离变，力程是$\frac1m$，因为场自己只伸得出那么远。

### 换成光，正负号反了过来

照这个算法，两个电子该相吸。实际上它们相斥。差在哪里？

电磁学再取${\varepsilon_0=\mu_0=1}$。电子钉住不动，没有电流，矢势（vector potential）取 0，只剩标势$A^0$。把两种场静止时的拉格朗日密度并排写：

$$
\begin{aligned}
\text{标量}&:\quad-\tfrac12|\nabla\phi|^2-\tfrac12m^2\phi^2+j\phi ,\\
\text{电磁}&:\quad+\tfrac12|\nabla A^0|^2-\rho A^0 .
\end{aligned}
$$

第二行的前一半是${\frac12(|\boldsymbol{\mathcal E}|^2-|\vb B|^2)}$，[场的拉格朗日表述](lesson:physics.analytical-mechanics.field-lagrangian)第 8 题用过。后一半是电荷和场的作用$-J_\mu A^\mu$，$J^\mu$是四维电流（four-current）。写得对不对，拿$A^0$变分就知道：得出${-\nabla^2A^0=\rho}$，正是高斯定律（Gauss's law）。

先不看质量的一项，两行正好差一个总的负号，力的正负号也就跟着反。

::anchor{id="thm-vector-repulsion"}
**定理（同号相斥）**　电荷$q_1$、$q_2$钉在相距$R$的两处，四周没有别的电荷和电流。取库仑规范（Coulomb gauge），那么静止的场的能量里，随$R$变的一份是${U(R)=+\frac{q_1q_2}{4\pi R}}$，同号相斥。拉格朗日密度再加上${\frac12m^2A_\mu A^\mu}$，有质量，${m>0}$，电荷又守恒时，是${U(R)=+\frac{q_1q_2}{4\pi R}\,e^{-mR}}$。

:::proof
**证明**：能量等于各个动量乘速度的总和，减去拉格朗日量。什么都不动时，前一份是 0，能量就是拉格朗日量添一个负号。

$A^0$也照这样算。它对时间的导数从不出现，动量是 0，本来就不往总和里添东西。它由自己的方程定下来：对$A^0$变分，得${-\nabla^2A^0+m^2A^0=\rho}$。这和静止的$\phi$满足的方程一样，没有质量时取${m=0}$。

把解代进能量。场自己的一份是${-\frac12\int(|\nabla A^0|^2+m^2(A^0)^2)\,\dd^3x}$，梯度的一项分部积分，用上方程，等于${-\frac12\int\rho A^0\,\dd^3x}$。电荷和场的作用是${+\int\rho A^0\,\dd^3x}$，大小是它的两倍，正负号相反。

合起来，能量是${+\frac12\int\rho A^0\,\dd^3x}$。:term[标量场]{id="physics.quantum-field-theory.scalar-field"}照样算，是${-\frac12\int j\phi\,\dd^3x}$。$A^0$和$\phi$的解长得一样，交叉的一份只差正负号。没有质量时，这就是[库仑定律](lesson:physics.electromagnetism.coulomb-law)（Coulomb's law）。
:::

读法：标量场是「顺着源挪一挪，能量就降」。$A^0$自己没有动能，不是一只可以降下去的振子，它被电荷死死定住。

只有静止的一份在这里推全了。有质量的矢量场为什么这样写，只给思路：$\frac12m^2A_\mu A^\mu$是换惯性系不变的最简单的一项。它破坏规范变换，$A^\mu$不能再随意改。

加上它以后，场方程成了${\partial_\mu F^{\mu\nu}+m^2A^\nu=J^\nu}$。两边取散度，左边只剩$m^2\partial_\nu A^\nu$，右边是$\partial_\nu J^\nu$。电荷守恒，右边是 0，所以${\partial_\nu A^\nu=0}$。四个分量里去掉一个，剩三个。

为什么$A^0$偏偏反号？矢量场有四个分量，三个空间的，一个时间的。空间的分量里才有真的振子（有质量时三个，光只有两个）。它们的能量必须是正的，和标量场同号。

相对论把四个分量配成${A_\mu A^\mu=(A^0)^2-|\vb A|^2}$，时间的一个只好反过来。

电荷密度正好推$A^0$，所以同号相斥。电流推的是空间的分量，又怎样？取恒定的电流，库仑规范，把$|\vb B|^2$分部积分，拉格朗日量是

$$
\int\Bigl(-\tfrac12\sum_i|\nabla A_i|^2+\vb J\cdot\vb A\Bigr)\dd^3x ,
$$

$i$取三个空间的方向。这和没有质量的标量场那一行一个样，矢势$A_i$代替了$\phi$，电流代替了$j$。所以电流给定时，随距离变的能量也和标量场同号，同向的电流相吸。这份能量里，连电流和场的作用$-\vb J\cdot\vb A$也算上了。

高中就见过的两件事，是同一个度规的两面。

:term[传播子]{id="physics.quantum-field-theory.propagator"}也只差这一处。守恒的电流之间，这条线写成${\frac{-i\,g_{\mu\nu}}{p^2-m^2+i\varepsilon}}$，光子取${m=0}$。$g_{00}$是$+1$，比标量场多一个负号。这里不证。

下面几行正负号，是给[维克定理和费曼图](lesson:physics.quantum-field-theory.feynman-diagrams)备的，第一遍可以跳过。那里线的两头各乘一个因子。

- 作用的一项写成$+g\phi$，像这里，每头乘$ig$。写成$-g\phi$，每头乘$-ig$，两头相乘不变。
- 电荷的一项是$-J_\mu A^\mu$，每头乘$-iq$。

静止时，整条线乘出来是${-i\tilde U}$，$\tilde U$是作用能的傅里叶变换：

$$
\begin{aligned}
(ig_1)(ig_2)\,\frac{-i}{|\vb p|^2+m^2}&=-i\Bigl(-\frac{g_1g_2}{|\vb p|^2+m^2}\Bigr) ,\\
(-iq_1)(-iq_2)\,\frac{+i}{|\vb p|^2+m^2}&=-i\Bigl(+\frac{q_1q_2}{|\vb p|^2+m^2}\Bigr) .
\end{aligned}
$$

一负一正，和两条定理对得上。

引力的源是能量密度（energy density），它带两个时间的指标。反两次，又成了相吸。这里也不证。

| 中介的自旋（spin） | 静止时推场的是 | 同号的源 | 例子 |
| --- | --- | --- | --- |
| 0 | 标量的密度 | 相吸 | 核力里中等距离的一部分（近似的说法） |
| 1 | 电荷密度 | 相斥 | 电 |
| 2 | 能量密度 | 相吸 | 引力 |

开头的问题就有了答案。两个静止的源，推还是拉，由传力的场带几个时间的指标来定。带偶数个，同号相吸，带奇数个，同号相斥。

「同号」两个字不能丢。标量场的源也可以一正一负，那就相斥。真的核力更麻烦，$\pi$介子（pion）的源还牵着自旋，推还是拉要看两个核子怎样摆。氦核里净的结果是拉。

### 力伸多远，粒子就有多重

力程是$\frac1m$。换回国际单位，是${\frac\hbar{mc}}$，用${\hbar c=197.327\,\mathrm{MeV\cdot fm}}$一除就行。

$\pi$介子的质量约$138\,\mathrm{MeV}$，力程约$1.4\,\mathrm{fm}$。弱作用的$W$粒子约$80.4\,\mathrm{GeV}$，只伸得出$0.0025\,\mathrm{fm}$。电力和引力一直伸到天边，光子就是没有质量，或者轻得还没有人看出来。

反过来用更有意思。量一量力在哪里开始走样，就知道有没有一种没见过的粒子，不必真的把它打出来。

边界情况：这要求传力的粒子能单独走远。传强作用的:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon）就不能。它没有质量，力却伸不出核子。道理不在这里，见[格点上的场和夸克禁闭](lesson:physics.quantum-field-theory.quark-confinement)。

## 几何图像

![两幅并排的频率平面，横轴是实轴，积分的路线沿着它朝右走。左幅标题是推迟，两个叉都在横轴下面，左边一个标着负 E，右边一个标着正 E。右幅标题是编时，右边标着正 E 的叉在横轴下面，左边标着负 E 的叉在横轴上面。左幅下方写着敲了以后才动，右幅下方写着总是先放后收](poles.svg)

叉是分母的根。路线没有变，变的是叉往哪边让。挪动的一点点画大了，实际上最后趋于 0。

![横轴是位置 x，纵轴是时间 t，两条斜线从原点出发，是光锥。上下两块浅蓝，写着对易子可以不是 0，影响走这里。左右两块贴着光锥是深灰色，往外一层层变淡，写着关联 D 不是 0，对易子是 0。右边光锥外有一个圆点 x](light-cone.svg)

灰色是关联，离光锥越远越淡。同一层的边上，${r=\sqrt{-x^2}}$一样大。颜色只示意，淡到看不见的地方也不是 0。影响只在浅蓝的里面和光锥上走。

:::anim{component="function-plot"}
range: { x: [0.05, 4], y: [-3, 3] }
functions:
  - expr: "exp(-m*x)/x"
    label: |
      传矢量场
  - expr: "-exp(-m*x)/x"
    label: |
      传标量场
sliders:
  - name: m
    min: 0
    max: 3
    step: 0.25
    default: 1
    label: |
      中介的质量$m$
:::

两个同号的源，作用能随距离变，除去了共同的系数。横轴是距离（图上写作 x），纵轴是能量（图上写作 y）。

上面一条越近越高，是推。下面一条越近越低，是拉。$m$往大拖，两条都缩到近处。

## 例题

### 例 1　谁先谁后，各占几成

两个核子擦身而过，当中传了一个$\pi$介子，${m=138\,\mathrm{MeV}}$。它带走动量$200\,\mathrm{MeV}$，没有带走能量。

（1）「甲先放，乙后收」和「乙先放，甲后收」，两种次序在振幅里各占几成？

（2）换到沿着这个动量、以$0.6$倍光速走的惯性系，再算一遍。

**为什么想到这么做**：:term[传播子]{id="physics.quantum-field-theory.propagator"}把两种次序并成了一个。要拆开，就回到时间里，把${t>0}$和${t<0}$的两半分别积。

**推导**：动量说定以后，振幅是${\frac{e^{-iE|t|}}{2E}}$，${E=\sqrt{|\vb q|^2+m^2}}$。传过去的能量是$q^0$，就乘上$e^{iq^0t}$对时间积分。两半各添一点衰减，得

$$
\frac i{2E}\,\frac1{q^0-E}\qquad\text{和}\qquad\frac i{2E}\,\frac1{-q^0-E} .
$$

相加，通分，正好是${\frac i{(q^0)^2-E^2}=\frac i{q^2-m^2}}$。两种次序合成了一个传播子。

（1）${E=\sqrt{200^2+138^2}\approx243\,\mathrm{MeV}}$，${q^0=0}$，两份一样，各占一半。

（2）新的惯性系里，动量是${1.25\times200=250\,\mathrm{MeV}}$，能量是${-1.25\times0.6\times200=-150\,\mathrm{MeV}}$。${E\approx285.6\,\mathrm{MeV}}$。

能量是负的，意思是照这个人看，能量其实从乙到了甲。所以「乙先放」的一份该更大。两份之比是

$$
\frac1{E-q^0}:\frac1{E+q^0}=\frac1{435.6}:\frac1{135.6} ,
$$

各占约$24\%$和$76\%$。

加起来呢？${(q^0)^2-E^2}$在前一处是${-243.0^2}$，约$-5.90\times10^4\,\mathrm{MeV^2}$。后一处是${150^2-285.6^2}$，还是它。

占几成说的是振幅，不是机会。两种次序分不出来，也没有哪一种单独发生过。

所以谁先谁后、各占几成，各人有各人的说法，总的振幅却人人一样。单看一种次序，不是相对论认账的东西。这就是为什么算碰撞只画一条线，不去分先后。

### 例 2　$52$微米以内有没有新的力

有人猜空间藏着卷起来的方向，有人猜有一种极轻的粒子。两种猜法都说，引力在极短的距离上会走样。2020 年，西雅图的人用扭秤（torsion balance）去量，两片金属最近时只隔$52\,\mathrm{\mu m}$，和一根头发差不多，没有看到走样。

假如另有一种:term[标量场]{id="physics.quantum-field-theory.scalar-field"}传的力，强度和引力一样，两块质量间的作用能是

$$
U=-\frac{Gm_1m_2}r\bigl(1+e^{-r/\lambda}\bigr) .
$$

他们的结论是，力程$\lambda$不超过$38.6\,\mathrm{\mu m}$（九成五的把握）。

（1）传这种力的粒子，至少多重？

（2）取$\lambda$就是$38.6\,\mathrm{\mu m}$，把两块当作点，相隔$52\,\mathrm{\mu m}$时，总的力比牛顿的大几成？隔$1\,\mathrm{mm}$呢？

**为什么想到这么做**：力程一定，质量就定了，用$\hbar c$一换。力是能量的斜率，要对$r$求导，别忘了$\frac1r$和指数都随$r$变。

**推导**：（1）${\hbar c=0.1973\,\mathrm{eV\cdot\mu m}}$，

$$
mc^2=\frac{\hbar c}\lambda\ge\frac{0.1973}{38.6}\,\mathrm{eV}\approx5.1\,\mathrm{meV} .
$$

（2）求导，新的力和牛顿的力之比是

$$
\Bigl(1+\frac r\lambda\Bigr)e^{-r/\lambda} .
$$

${r=52\,\mathrm{\mu m}}$时，${\frac r\lambda\approx1.35}$，比是$0.61$，大六成。${r=1\,\mathrm{mm}}$时，比只有$1.5\times10^{-10}$。

真的金属片不是点，要把各处的贡献积起来，数会小一些。道理不变：隔一毫米，精度再高也看不见，挪到几十微米才显形。

$5.1\,\mathrm{meV}$只有电子:term[静能]{id="physics.special-relativity.rest-energy"}（rest energy）的一亿分之一。这样轻的粒子，对撞机不缺能量，缺的是劲，它和物质的作用只有引力那么弱。一只慢慢扭的秤，倒管得了它。

## 常见误区

- 「交换粒子就像两个人站在冰上抛球，抛过去只能把人推开。」照这个比方，相吸就讲不通。传力的线上没有一只飞着的球，推还是拉，看作用能随距离增还是减。
- 「虚粒子靠借能量存在，一会儿就得还。」:term[传播子]{id="physics.quantum-field-theory.propagator"}的每一头，能量、动量都守恒。它不满足的是${p^2=m^2}$，不是守恒。
- 「$i\varepsilon$是为了躲开无穷大，随便放哪边都行。」放哪边，问的就是哪个问题。放错了，会算出还没敲就先响的振子。
