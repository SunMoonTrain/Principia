---
id: physics.quantum-field-theory.chiral-anomaly
title: |
  手征反常
goal: |
  会用最低朗道能级算出左手、右手粒子数怎样被电磁场改变，说明规范理论为什么不许有反常，并由此解释原子为什么正好不带电。
prerequisites: [physics.quantum-field-theory.electroweak-theory]
minutes: 123
summary: |
  左右手的个数会被电磁场改变，规范理论要它正好抵消。
status: reviewed
---

## 这一节要回答的问题

一颗氢原子里，一个质子配一个电子，正负电荷正好抵消。2011 年有人拿一球气体去试，加上来回变的电场。质子和电子的电荷只要差了$10^{-21}$上下，气体就该被推得响起来。他们什么也没有听见。

质子由三个:term[夸克]{id="physics.quantum-field-theory.quark"}（quark）搭成，电子是轻子（lepton），两样东西毫不相干。照:term[规范原理]{id="physics.quantum-field-theory.gauge-principle"}（gauge principle），电荷取多少都行，[那一节](lesson:physics.quantum-field-theory.non-abelian-gauge-fields)的第 5 题说过。

那么是谁叫它们配得这样准？

答案要绕一段路。先看一本记了几十年、大家都以为不会错的账。

## 讲解

### 两本各管各的账

:term[狄拉克方程]{id="physics.quantum-field-theory.dirac-equation"}（Dirac equation）里，把左手、右手两份连起来的，只有质量。没有质量，连线断开，左右各走各的。

::anchor{id="def-chirality"}
旋量场（spinor field）是左手的$\psi_L$还是右手的$\psi_R$，叫作它的:term[手征]{id="physics.quantum-field-theory.chirality"}（chirality）。没有质量时，右手场的粒子自旋（spin）顺着动量，左手场的粒子自旋逆着动量，它们的:term[反粒子]{id="physics.quantum-field-theory.antiparticle"}（antiparticle）正好倒过来。

读法：左手还是右手，说的是哪一种场。没有质量时，看自旋和飞行方向就认得出来。

边界情况：有质量的粒子两份都有。它的自旋顺不顺着动量，追上去看就会反过来，所以那时不能拿自旋的方向当手征。

质量是 0，那么右手的个数和左手的个数，各自该不会变。放进电磁场也一样，因为光不管左右手。

::anchor{id="thm-classical-chirality"}
**定理（经典的账）**　没有质量、电荷是$q$的$\psi_R$和$\psi_L$在电磁场里满足各自的:term[外尔方程]{id="physics.quantum-field-theory.weyl-equation"}（Weyl equation，$\partial_\mu$换成${\partial_\mu+iqA_\mu}$），当作普通的复值函数。那么${\rho_R=\psi_R^\dagger\psi_R}$、${\vb j_R=\psi_R^\dagger\boldsymbol\sigma\psi_R}$满足${\pdv{\rho_R}t+\nabla\cdot\vb j_R=0}$，${\rho_L=\psi_L^\dagger\psi_L}$、${\vb j_L=-\psi_L^\dagger\boldsymbol\sigma\psi_L}$也满足同样的一条。

:::proof
**证明**：右手的方程写成${\pdv{\psi_R}t=-\boldsymbol\sigma\cdot(\nabla-iq\vb A)\psi_R-iq\varphi\psi_R}$。代进${\pdv{}t(\psi_R^\dagger\psi_R)}$，要加上它的共轭转置。

$\varphi$的两项一正一负，抵消。$\vb A$的两项也抵消，因为$\boldsymbol\sigma$是厄米矩阵。剩下${-\psi_R^\dagger\boldsymbol\sigma\cdot\nabla\psi_R-(\nabla\psi_R^\dagger)\cdot\boldsymbol\sigma\psi_R}$，正是${-\nabla\cdot\vb j_R}$。左手的只差一个正负号。
:::

读法：两本账，一本记右手，一本记左手，谁也不欠谁。电磁场推得动它们，可是不能让一个右手的变成左手的。

这个证明只求了几次导，看不出哪里会错。可是真去数粒子，数出来的不是这样。

### 压成一条线，亲手数一遍

拿最简单的来数。[一条直线上](lesson:physics.quantum-field-theory.dirac-equation#thm-line-dirac)，没有质量的粒子只有两种。朝右跑的，能量${E=p}$。朝左跑的，能量${E=-p}$。

在线上，左和右就是:term[手征]{id="physics.quantum-field-theory.chirality"}。

把线围成一圈，周长是$\ell$。波绕一圈要接得上，动量一格一格地排着，相邻两格差$\frac{2\pi}\ell$。画出来，是两条交叉的斜线，上面等距地排着座位。

负能的座位都坐满，正能的都空着。这就是一条线上的:term[狄拉克海]{id="physics.quantum-field-theory.dirac-sea"}（Dirac sea）。这时说右手的有 0 个，左手的也有 0 个，从这个水面往上数。

现在沿着圈加一个匀强电场，场强写花体$\mathcal E$。（圈里穿过慢慢变的磁通量，就有这样的电场。）粒子的电荷是$q$，先设${q\mathcal E>0}$。每个粒子受的力都是$q\mathcal E$，动量都以这个快慢往右走。

盯住右手的一条。每个电子的动量都多一点，能量${E=p}$也就高一点。整队人一起往上爬。

等动量走过一格，原来坐在水面下第一排的，就坐到水面上来了。右手的多出一个。

再看左手的一条。动量同样往右走，可是能量${E=-p}$，动量多了，能量反而低。整队人一起往下沉，水面下的第一排空了出来。左手的少了一个。

::anchor{id="thm-line-anomaly"}
**定理（一条线上的漏账）**　没有质量、电荷是$q$的粒子在周长是$\ell$的圈上，一个座位只坐一个，彼此没有作用。沿圈的匀强电场是$\mathcal E$，开始时负能的全满，正能的全空。从水面往上数，时间比走过一格长得多时，${\dv{N_R}t=\frac{q\mathcal E\ell}{2\pi}}$，${\dv{N_L}t=-\frac{q\mathcal E\ell}{2\pi}}$。所以${N_R+N_L}$不变，${\dv{}t(N_R-N_L)=\frac{q\mathcal E\ell}\pi}$。

:::proof
**证明**：电场里，动量满足${\dv pt=q\mathcal E}$。没有质量时，左右两条方程互不相连。所以电场再强，坐在哪一条线上，就一直在那一条线上。

时间$t$里，每个人的动量多出$q\mathcal Et$。一格是$\frac{2\pi}\ell$，所以越过零点的有$\frac{q\mathcal Et\,\ell}{2\pi}$个。右手的由下往上越过，左手的由上往下。${q\mathcal E<0}$时，两边对调，式子照旧。
:::

读法：电场推得越久，左右差得越多。总数不变，电荷也就没有凭空多出来。

多出来的那个右手粒子，是谁造的？没有谁。每个座位上的人都老老实实地挪了一格。没有人凭空出现，也没有人从左边跳到右边。

毛病出在水面以下。人数有限的一队，往上挪一格，最底下就空出一个座位，多一个必定少一个。海没有底。往上挪一格，上面多出一个，下面看不见少了谁。

经典的账没有写错。它只是管不到一片没有底的海。

真的世界里，海是不是真的没有底？第 6 题把粒子放到格子上，那里的能量有最低点，再看多出来的一个从哪里来。

边界情况：有质量时，两条线在交叉处断开，中间空出$2m$。电场很弱，往右上爬的走到交叉处，就拐过去变成往左跑的，上不来。质量这根连线，把左右又接上了。

### 加上磁场，三维就成了一维

空间里没有这样现成的两条斜线。右手粒子的自旋可以顺着任何方向的动量，能量是一个锥，不是一条线。

磁场能把它压成一条线。[狄拉克方程那一节](lesson:physics.quantum-field-theory.dirac-equation)的例 2 算过匀强磁场里的电子。最低一级没有质量时只剩${E^2=p_z^2}$，而且自旋只有一种，朝着$q\vb B$的方向。那里磁场朝上，电子的$q$是负的，所以说的是自旋朝下。

那里只求了$E^2$。右手的到底是${E=p_z}$，还是${E=-p_z}$？

右手的能量是$\boldsymbol\sigma\cdot\boldsymbol\pi$，${\boldsymbol\pi=-i\nabla-q\vb A}$。它分成两份，横着的一份，和沿$z$的一份$\sigma_zp_z$。

在最低一级上，横着的一份平方是 0，所以它自己就是 0。剩下$\sigma_zp_z$，自旋朝上是$p_z$，朝下是$-p_z$，只有一条斜线。左手的能量差一个负号，斜线反过来。

::anchor{id="thm-lowest-level"}
**定理（最低一级只有一条线）**　没有质量、电荷是$q$的粒子在沿$z$轴的匀强磁场$B$里，没有电场，${qB\ne0}$，记$qB$的正负号是$\epsilon$。最低的一级上，自旋顺着$q\vb B$，右手的能量是${E=\epsilon p_z}$，左手的是${E=-\epsilon p_z}$。每单位面积上，每个$p_z$有$\frac{|qB|}{2\pi}$个状态。其余各级是${E=\pm\sqrt{p_z^2+2n|qB|}}$，$n$取${1,2,\dots}$。

:::proof
**证明**：右手的能量算符平方，是${(\boldsymbol\sigma\cdot\boldsymbol\pi)^2=\boldsymbol\pi^2-q\boldsymbol\sigma\cdot\vb B}$，这在[磁矩的定理](lesson:physics.quantum-field-theory.dirac-equation#thm-dirac-moment)里算过。横着的${\pi_x^2+\pi_y^2}$是$|qB|$的${1,3,5,\dots}$倍，这和那一节例 1 一样。

自旋再减去或者添上一个$|qB|$，总数就是它的${0,2,4,\dots}$倍，记作$2n|qB|$。加上$p_z^2$，就是能量的平方。要${n=0}$，只能横着的取最小，自旋又顺着$q\vb B$。

在${n=0}$的状态$\chi$上，记横着的一份${\boldsymbol\sigma_\perp\cdot\boldsymbol\pi_\perp}$。它的平方作用在$\chi$上是 0，所以${(\boldsymbol\sigma_\perp\cdot\boldsymbol\pi_\perp)\chi}$的长度是 0，它自己就是 0。剩下${\sigma_zp_z=\epsilon p_z}$。左手的能量是$-\boldsymbol\sigma\cdot\boldsymbol\pi$，反号。

状态的个数，[阿哈罗诺夫-玻姆那一节](lesson:physics.quantum-mechanics.aharonov-bohm)第 6 题数过，每份磁通量$\frac h{|q|}$一个。${\hbar=1}$时${h=2\pi}$。那里只用到横着的运动，这里照样成立。
:::

读法：磁场像一捆细管子，每份磁通量是一根。在最低一级，每根管子里就是一条一维的线。这样的一级一级，叫:term[朗道能级]{id="physics.condensed-matter.landau-level"}（Landau level）。

边界情况：磁场一反向，两条线就对调。没有磁场，也就没有这些管子。

现在顺着磁场加电场。上面各级的能量有正负两支，中间隔着空档。填满的一支里，大家沿着自己的一支挪，挪完仍旧是满的。

电场很强时，会有人跳过空档，可是上面多一个，下面就空一个，净数还是 0。左手、右手的上面各级都这样，对左右之差没有贡献。

只剩最低一级，它就是一维的那本账。每根管子里，$z$方向每单位长度、每单位时间，越过零点的是$\frac{|q\mathcal E|}{2\pi}$个。每单位面积有$\frac{|qB|}{2\pi}$根管子，乘起来就行。

正负号也对得上。$q$变号，力反了，斜线也反了，右手的照样往上爬。所以不论电荷是正是负，电场顺着磁场时，都是右手的多出来。

::anchor{id="thm-chiral-anomaly"}
**定理（手征反常，chiral anomaly）**　没有质量、电荷是$q$的粒子，在匀强的电场$\boldsymbol{\mathcal E}$和磁场$\vb B$里，彼此没有作用，从空的状态开始。那么每单位体积里，${\dv{n_R}t=\frac{q^2}{4\pi^2}\boldsymbol{\mathcal E}\cdot\vb B}$，${\dv{n_L}t=-\frac{q^2}{4\pi^2}\boldsymbol{\mathcal E}\cdot\vb B}$，所以${\dv{}t(n_R-n_L)=\frac{q^2}{2\pi^2}\boldsymbol{\mathcal E}\cdot\vb B}$。场随地点变时，左边换成${\pdv\rho t+\nabla\cdot\vb j}$。

:::proof
**证明思路**：$\boldsymbol{\mathcal E}$顺着$\vb B$时，上面已经乘好。方向不同时，换一个惯性系。$\boldsymbol{\mathcal E}\cdot\vb B$在所有惯性系里相同，[电磁场张量](lesson:physics.special-relativity.field-tensor)第 5 题证过。${\pdv\rho t+\nabla\cdot\vb j}$也一样。

点积不是 0，总能沿${\boldsymbol{\mathcal E}\times\vb B}$的方向找到一个惯性系，两样在那里平行。点积是 0，能换到只剩一样，左右就都不多。（一样大又互相垂直的，看后面的边界情况。）

只剩磁场时，没有力去推。只剩电场时，横着的动量一直不变，几乎总不是 0，能量就有隔开的正负两支。那和上面各级一样，净数是 0。

照一下镜子，左右对调，左边反号。$\boldsymbol{\mathcal E}\cdot\vb B$照镜子也反号，两边合得上。

场变得缓时，一小块一小块地用。变得快时式子仍然成立，这里不证。
:::

读法：电场和磁场要有同方向的一份，左右才会差开。换回平常的单位，每一边是${\bigl(\frac qh\bigr)^2\boldsymbol{\mathcal E}\cdot\vb B}$。

这个数大得出奇。$1\,\mathrm{V/m}$的电场，$1\,\mathrm T$的磁场，桌上就摆得出来。$\bigl(\frac eh\bigr)^2$约是$5.8\times10^{28}$，所以每立方米每秒要翻出$5.8\times10^{28}$个。铜里能跑的电子，每立方米也不过$8.5\times10^{28}$个。

为什么平常看不见？电子有质量，两条线在交叉处断开，中间空着$2m$。这么弱的电场推不过去，走到那里就拐回来，左右几乎一个也不多。

有一类晶体叫外尔半金属（Weyl semimetal），里面的电子走起来像没有质量。顺着电场加磁场，导电该变好。2015 年前后，好几组人报告看到了。2021 年的一篇综述逐个查过，有几种经得起查，有几种多半是电流走歪造成的假象。

边界情况：一束光里电场和磁场互相垂直，点积是 0，所以光照不出左右之差。

### 不是算错了

第一个想法多半是：无穷大没有处理好。海里有无穷多个人，数法不讲究，当然会多出一个。换一种数法行不行？

真的可以换。在圈上，动量是${p=\frac{2\pi n}\ell-qA}$，$A$是沿圈的矢势，匀强时${\mathcal E=-\dv At}$。整数$n$是座位的号码，电场怎样推，号码都不变。

那就只认号码：右手的，$n$不大于 0 的算在海里。照这样数，$N_R$永远不变，账平了。

可是号码不是真的。换一次规范（gauge），$A$可以整个挪动${\frac{2\pi}{q\ell}}$，号码就全部改一号，粒子和场却什么也没有变。照号码数，换个约定，粒子就多出一个。

写成式子，不变的那个数是${N_R+\frac{q\ell A}{2\pi}}$。它守恒，可是带着$A$。从水面数的$N_R$不带$A$，可是不守恒。两样好处，一次只拿得到一样。

::anchor{id="def-anomaly"}
经典的理论里守恒的量，量子化以后不再守恒，而且换任何一种处理无穷大的办法，都不能既救回它又保住规范不变，这叫作:term[反常]{id="physics.quantum-field-theory.anomaly"}（anomaly）。上面左手、右手个数的这一种，叫手征反常。

读法：不是谁把方程弄错了，是两条都想要的规矩，在无穷多个状态上合不拢。

为什么不干脆丢掉规范不变：丢了它，$N_R$就随你怎样写$A$而变，没有东西可量。而且从水面数出来的那个数真的量得到，下面就是。

三维里也一样，不管怎样把很高的能量截断，都躲不开。这是定理，这里不证。

1949 年就有人碰到它：两种本该相等的算法，得数不一样。隔了二十年，阿德勒（Stephen Adler）才弄清楚它的来历。贝尔（John Bell）和贾基夫（Roman Jackiw）也独立地弄清楚了。两样只能保一样，谁也没有算错。

### 数得到的证据：π⁰ 变成两个光子

$\pi^0$介子（neutral pion）活不到$10^{-16}$秒，变成两个光子（photon）。这件事就靠:term[反常]{id="physics.quantum-field-theory.anomaly"}。1967 年还有人证明它不该这样，见第 7 题。

最轻的两种:term[夸克]{id="physics.quantum-field-theory.quark"}是上夸克 u（up quark）和下夸克 d（down quark），质量很小，先当作 0。那么左右两份之间，可以差开一个相位。

强作用的:term[真空]{id="physics.quantum-field-theory.vacuum"}（vacuum）把左手、右手的夸克配在一起，这里当已知。一配，相位差就定住了。它定在哪里都一样，像[酒瓶底](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking#thm-valley-modes)的一圈。

让 u 的相位差往一头转，d 的往另一头转，转得随地点慢慢起伏，这样的波就是$\pi^0$。它是[戈德斯通粒子](lesson:physics.quantum-field-theory.spontaneous-symmetry-breaking#thm-goldstone)（Goldstone boson），所以特别轻。

照反常的定理，数一数哪一本账会漏。u 的右手减左手，减去 d 的右手减左手，取一半，记作$n_5$。每种:term[颜色]{id="physics.quantum-field-theory.color-charge"}（color）都算一份，$N_{\mathrm c}$是颜色的种数。u、d 的电荷是$Q_{\mathrm u}e$、$Q_{\mathrm d}e$，那么

$$
\pdv{n_5}t+\nabla\cdot\vb j_5=\frac{e^2}{4\pi^2}\,S\,\boldsymbol{\mathcal E}\cdot\vb B,\qquad S=N_{\mathrm c}\bigl(Q_{\mathrm u}^2-Q_{\mathrm d}^2\bigr) .
$$

能量很低时，造不出夸克，能带着这本账走的只有$\pi^0$。它的场$\pi(x)$，量的是相位差转了多少。

相位差处处一样、又不随时间变时，还是一个真空，不该有流。所以能当这本账的不是$\pi(x)$自己，而是它的偏导数。最简单的取法是${n_5=f_\pi\pdv\pi t}$，${\vb j_5=-f_\pi\nabla\pi}$，$f_\pi$是常数。

u、d 差不多一样轻，所以带电的$\pi$也用同一个常数。它由带电的$\pi$变成 μ 子（muon）的快慢定出来，是$92.28\,\mathrm{MeV}$，当已知。（不少书的$f_\pi$是这里的$\sqrt2$倍，约$130\,\mathrm{MeV}$。）

代进上面的式子，用${\frac{e^2}{4\pi}=\alpha}$，得到$\pi^0$的场方程。右边是它的源：

$$
\partial_\mu\partial^\mu\pi=\frac{\alpha S}{\pi f_\pi}\,\boldsymbol{\mathcal E}\cdot\vb B .
$$

（右边分母里的$\pi$是圆周率。）夸克有一点质量时，左边再添一项$m_\pi^2\pi$，右边的源先当作不变。

拉格朗日密度里添一项「源乘场」，对场变分，方程右边就多出这个源。所以多出的一项是${\frac{\alpha S}{\pi f_\pi}\,\pi(x)\,\boldsymbol{\mathcal E}\cdot\vb B}$。一个$\pi^0$，连着两份电磁场，正好是一个变成两个光子。

::anchor{id="thm-pion-width"}
**定理（π⁰ 的宽度）**　设 u、d 的质量趋于 0，$\pi^0$和两个光子的联系只来自反常的那一项，只算到最低一次。那么静止的$\pi^0$变成两个光子的衰变率是${\Gamma=\frac{\alpha^2m_\pi^3}{64\pi^3f_\pi^2}\,S^2}$，${S=N_{\mathrm c}(Q_{\mathrm u}^2-Q_{\mathrm d}^2)}$，$m_\pi$是$\pi^0$的质量，取量到的值。

:::proof
**证明**：记系数${c=\frac{\alpha S}{\pi f_\pi}}$。每个光子的能量是${\omega=\frac{m_\pi}2}$，背对背飞，一个朝$+z$，一个朝$-z$。

光的每一种偏振，都像一个没有质量的:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field）。照[同样的归一](lesson:physics.quantum-field-theory.scalar-field-quantization#def-continuum-normalization)，一个光子的矢势就是大小为 1 的平面波，方向是偏振$\boldsymbol\epsilon$。所以它的电场大小是$\omega$，沿$\boldsymbol\epsilon$。磁场大小也是$\omega$，沿飞行方向叉乘$\boldsymbol\epsilon$。

$\boldsymbol{\mathcal E}\cdot\vb B$里，电场可以取第一个光子的、磁场取第二个的，也可以反过来。两份一样大：

$$
|\mathcal M|=2c\,\omega^2\,\bigl|\uv z\cdot(\boldsymbol\epsilon_1\times\boldsymbol\epsilon_2)\bigr| .
$$

两个偏振平行时是 0，垂直时是 1。偏振都沿$x$、$y$两个方向取，垂直的有两种配法。所以

$$
\sum|\mathcal M|^2=2\,(2c\,\omega^2)^2=\frac{c^2m_\pi^4}2 .
$$

代进[两体衰变率](lesson:physics.quantum-field-theory.decay-rates#thm-two-body-rate)，动量是$\frac{m_\pi}2$。两个光子分不清，对调算同一种结果，再乘$\frac12$：

$$
\Gamma=\frac12\cdot\frac{m_\pi/2}{8\pi m_\pi^2}\cdot\frac{c^2m_\pi^4}2=\frac{c^2m_\pi^3}{64\pi} .
$$

把$c$代回去，就是定理。
:::

读法：宽度里没有一个数要到$\pi^0$的衰变里去凑。$f_\pi$来自带电的$\pi$，$\alpha$来自静电。

三种颜色，$Q_{\mathrm u}=\frac23$，$Q_{\mathrm d}=-\frac13$，代进去$S$正好是 1。取${m_\pi=134.98\,\mathrm{MeV}}$，算出来是$7.75\,\mathrm{eV}$。

量到的呢？2020 年，美国的 PrimEx 组报了迄今最准的一个：$7.80\pm0.12\,\mathrm{eV}$，误差$1.5\%$。算的和量的只差$0.7\%$。

漏掉的那本账，就这样量到了。

边界情况：u、d 的质量不正好是 0，也不一样大。好几组人把这份修正算进去，得到$7.9$到$8.1\,\mathrm{eV}$，比量到的反倒高一到两个误差。这一点差别还没有定论。

### 有些账漏不得

左右之差漏了，没有关系。它不连着任何规范场，不守恒就不守恒。

电荷要是也漏，就出大事了。[带着电流的电磁场](lesson:physics.quantum-field-theory.non-abelian-gauge-fields#thm-maxwell-forced)满足${\partial_\mu F^{\mu\nu}=J^\nu}$。两边再求一次散度，左边的$F^{\mu\nu}$反对称，求出来必定是 0。所以右边的电流非守恒不可。

右边要是漏了，方程自己就和自己矛盾，一个解也没有。这不是预言不准，是理论不成立。

光子好办。电子左手、右手的电荷一样，右手多一个，左手就少一个，总电荷不变。

:term[弱超荷]{id="physics.quantum-field-theory.weak-hypercharge"}（weak hypercharge）就不同了。它也连着一种规范场，而左手、右手的份数不一样。[粒子表](lesson:physics.quantum-field-theory.electroweak-theory#def-standard-model)里，左手电子的$Y$是$-\frac12$，右手的是$-1$。

那就算一算漏多少。加上弱超荷的电场和磁场，每种粒子的「电荷」就是$g'Y$。右手的，每单位体积多出的个数正比于$Y^2$，每个又带着$Y$份。所以漏掉的弱超荷正比于$Y^3$，左手的取负号。

还可以换一种场去推。用$W^3$的电场和磁场，「电荷」是$gT_3$，漏掉的弱超荷正比于${YT_3^2}$。用:term[胶子]{id="physics.quantum-field-theory.gluon"}（gluon）的场，推的是红和绿，一正一负，漏的正比于$Y$，只有夸克有份。

$T_3$是:term[弱同位旋]{id="physics.quantum-field-theory.weak-isospin"}（weak isospin），成对的两个是$\pm\frac12$，平方都是$\frac14$。于是$YT_3^2$一笔，就是把左手成对的各种$Y$加起来。

::anchor{id="thm-gauge-anomaly-free"}
**定理（三笔账）**　规范场是:term[标准模型]{id="physics.quantum-field-theory.standard-model"}（Standard Model）的三种，粒子没有质量，每种粒子的左手、右手、颜色都分开数。各种规范场要都和守恒的荷相连，必须有：（1）左手成对的，每一对的$Y$加起来是 0；（2）有颜色的，左手的$Y$加起来，等于右手的$Y$加起来；（3）左手的$Y^3$加起来，等于右手的$Y^3$加起来。

:::proof
**证明**：右手粒子的「电荷」是几种荷各乘各的场，把手征反常定理的$q\boldsymbol{\mathcal E}$和$q\vb B$换成这样的和。漏掉的弱超荷，三种场各自一推，就是三笔账。这几种场都沿一个固定的方向取，互相对易，所以照电磁场的算法就行。

也可以用两种不同的场混着推，或者去查$T_3$和颜色自己漏不漏。每一种查法，都是从$Y$、$T_3$、颜色里任取三个荷相乘（可以重复），左手的加起来减去右手的。除了上面三笔，剩下的都自动是 0：

- $T_3$出现一次的，成对的两个一正一负，抵消。
- $T_3$出现三次的，也是一正一负。
- 颜色只出现一次的，几种颜色的荷加起来是 0。
- 颜色出现三次的，左手、右手的夸克一样多，相减是 0。
:::

读法：三种场，三笔账，每一笔都得平。这里用场的几个特别的方向推出必须有什么。三笔平了，别的方向也都平，这是定理，这里不证。

另外还有一条只数个数的规矩：只有左手的成对时，要凑成偶数对。那是威滕（Edward Witten）1982 年发现的。一代正好四对，合得上。这是定理，这里不证。

边界情况：一种粒子左手、右手的荷要是全都一样，它自己就平了，添多少都行。粒子后来由标量场得到质量，也不改这几笔账。账是照能量很高、质量可以不计时数的。

### 逐条消掉，看剩下什么

这三笔账管得住电荷吗？先不照表抄，把一代粒子的$Y$全当未知数。左手的轻子一对记作$Y_{\mathrm l}$，左手的:term[夸克]{id="physics.quantum-field-theory.quark"}一对记作$Y_{\mathrm q}$。右手的三种，电子、上夸克、下夸克，记作$Y_{\mathrm e}$、$Y_{\mathrm u}$、$Y_{\mathrm d}$。

五个未知数。先用质量消掉三个。

:term[希格斯机制]{id="physics.quantum-field-theory.higgs-mechanism"}（Higgs mechanism）用的那对:term[标量场]{id="physics.quantum-field-theory.scalar-field"}（scalar field）取${Y=\frac12}$，这只是定电荷的单位。[电子的质量](lesson:physics.quantum-field-theory.electroweak-theory#thm-fermion-mass)要由左手的一对、右手的电子和标量拼成，$Y$得正好抵消。下夸克也一样，上夸克配的是标量的共轭。于是

$$
Y_{\mathrm e}=Y_{\mathrm l}-\tfrac12,\qquad Y_{\mathrm d}=Y_{\mathrm q}-\tfrac12,\qquad Y_{\mathrm u}=Y_{\mathrm q}+\tfrac12 .
$$

剩两个。第（2）笔里，夸克的一对算两次，${2Y_{\mathrm q}-Y_{\mathrm u}-Y_{\mathrm d}=0}$，自动平了，没有新消息。第（1）笔里，夸克有三种:term[颜色]{id="physics.quantum-field-theory.color-charge"}：

$$
Y_{\mathrm l}+3Y_{\mathrm q}=0 .
$$

只剩$Y_{\mathrm l}$一个。最后一笔，三次方的。

::anchor{id="thm-charge-quantization"}
**定理（电荷是定死的）**　一代粒子照:term[标准模型]{id="physics.quantum-field-theory.standard-model"}排：左手的轻子一对、夸克一对，右手的电子、上夸克、下夸克各一个，夸克有三种颜色。又设中微子（neutrino）只有左手的，标量的${Y=\frac12}$，其余费米子（fermion）的质量都由标量给，三笔账都平。那么$Y$只有一种取法：${Y_{\mathrm l}=-\frac12}$，${Y_{\mathrm q}=\frac16}$，${Y_{\mathrm e}=-1}$，${Y_{\mathrm u}=\frac23}$，${Y_{\mathrm d}=-\frac13}$。

:::proof
**证明**：左手的减右手的，第（3）笔是

$$
2Y_{\mathrm l}^3+6Y_{\mathrm q}^3-Y_{\mathrm e}^3-3Y_{\mathrm u}^3-3Y_{\mathrm d}^3=0 .
$$

先收拾夸克。直接展开，

$$
\Bigl(Y_{\mathrm q}+\frac12\Bigr)^3+\Bigl(Y_{\mathrm q}-\frac12\Bigr)^3=2Y_{\mathrm q}^3+\frac32Y_{\mathrm q} .
$$

乘 3，和$6Y_{\mathrm q}^3$相减，三次方消掉，只剩$-\frac92Y_{\mathrm q}$。再用${Y_{\mathrm q}=-\frac13Y_{\mathrm l}}$，它是${\frac32Y_{\mathrm l}}$。

轻子的一份是${2Y_{\mathrm l}^3-\bigl(Y_{\mathrm l}-\frac12\bigr)^3=Y_{\mathrm l}^3+\frac32Y_{\mathrm l}^2-\frac34Y_{\mathrm l}+\frac18}$。两份相加，

$$
Y_{\mathrm l}^3+\frac32Y_{\mathrm l}^2+\frac34Y_{\mathrm l}+\frac18=\Bigl(Y_{\mathrm l}+\frac12\Bigr)^3=0 .
$$

所以${Y_{\mathrm l}=-\frac12}$，别的跟着定下。
:::

读法：五个数，看着毫无章法，其实一个也动不得。

把$T_3$加回去。中微子的电荷是 0，电子是$-1$，上夸克是$\frac23$，下夸克是$-\frac13$。质子是两个上夸克和一个下夸克：

$$
2\times\frac23-\frac13=1 .
$$

正好是电子的相反数。没有谁和谁商量过。只是配错一点，:term[弱超荷]{id="physics.quantum-field-theory.weak-hypercharge"}的账就不平，这个理论就不成立。

原子为什么不带电，道理竟落在弱作用头上。

### 话不能说满

定理的条件里，有两条要再看一眼。

那个三次方，偏偏凑成$\bigl(Y_{\mathrm l}+\frac12\bigr)^3$。右手的中微子要是有，它靠标量得到质量，$Y$就该是$Y_{\mathrm l}+\frac12$。所以剩下的那一项，正是缺了的那一位该填的数。

补上它，第（3）笔就永远是${0=0}$，管不住谁了。$Y_{\mathrm l}$可以离开$-\frac12$一点点，三笔账照样平。中微子就带上一点点电，别的粒子也跟着挪。

怎样跟着挪，原子还是不是中性，见第 3 题。

右手的中微子有没有？中微子有一点点质量，所以多半缺着什么。至今没有人知道。

还有一条出路。中微子要是[自己的反粒子](lesson:physics.quantum-field-theory.dirac-field)，像那一节第 6 题说的，它就不能带电，${Y_{\mathrm l}=-\frac12}$又锁死了。这也还没有查清。

另外，定理要一代自己就平。真要紧的只是三代合起来平，各代要是不一样，电荷又会松一点。三代样样相同，这里是照实验写进去的。颜色为什么是三种，它也没有说，见第 5 题。

所以该这样说：给定这一套粒子，电荷非这样配不可。为什么是这一套，还是一个问题。

## 几何图像

![两幅并排的图，横轴是动量，纵轴是能量，每幅里两条斜线在原点交叉，往右上的标着右，往左上的标着左。左幅里能量是负的座位都是实心圆点，正的都是空圈。右幅里，右的一条在水面上方多出一个蓝色的实心圆点，左的一条在水面下方空出一个红圈。两条斜线底下都有省略的点](sea-shift.svg)

实心的是坐着人的座位，空圈是空位。右幅里每个人的动量都多了一格。两幅的最底下一样满，因为再往下还有人补上来。图里取的矢势，让两边的第一个座位都离零点半格。

![横轴是沿磁场的动量，纵轴是能量。一条蓝色直线从左上往右下穿过原点，右下的一半画得粗，标着填满的一半。上下各有两条灰色的弯线，标着第 1 级、第 2 级，不穿过零点，下面的两条画得粗。原点旁边有一支红色箭头，沿着蓝线往左上，标着电场推着走](landau.svg)

这是没有质量的右手电子。磁场往右，电场也往右，电子受的力往左，所以箭头朝左上。只有蓝线穿过零点，能把水面下的人送上来。换成左手的，蓝线左右翻过来，人就往下沉。

## 例题

### 例 1　《一个轻子的模型》

1967 年，温伯格（Steven Weinberg）把弱作用和电磁合在一起，文章的题目就叫《一个轻子的模型》。里面只有电子和中微子，没有:term[夸克]{id="physics.quantum-field-theory.quark"}。

（1）三笔账平不平？（2）添上一代夸克，电荷照旧，:term[颜色]{id="physics.quantum-field-theory.color-charge"}要几种才平？

**为什么想到这么做**：每一笔都是加法，轻子一份，每种颜色一份。分开算好，再看要几份。

**推导**：（1）没有颜色，第（2）笔不用管。第（1）笔，左手只有一对，是$-\frac12$。第（3）笔，

$$
2\times\Bigl(-\frac12\Bigr)^3-(-1)^3=\frac34 .
$$

两笔都不平。

（2）夸克的一种颜色，第（1）笔是$\frac16$。第（3）笔是

$$
2\times\Bigl(\frac16\Bigr)^3-\Bigl(\frac23\Bigr)^3+\Bigl(\frac13\Bigr)^3=\frac1{108}-\frac{28}{108}=-\frac14 .
$$

第（1）笔要${\frac12\div\frac16=3}$种。第（3）笔要${\frac34\div\frac14=3}$种。第（2）笔自己就平。

**白话**：只有轻子的世界，写得下方程，却讲不通。两笔账要的都是三种颜色，不多不少。这不算两次巧合。中微子不带电，质量又都由标量给，那么第（3）笔只是第（1）笔的倍数，一笔平了，另一笔跟着平。

1972 年，三个人指出，轻子和夸克放在一起，漏洞就能补上。他们是布希亚（Claude Bouchiat）、伊利奥普洛斯（John Iliopoulos）和迈耶（Philippe Meyer）。

### 例 2　飞出半根头发丝

1985 年，欧洲核子研究中心的人直接去量$\pi^0$的寿命。高能的质子打在一片钨箔上，造出$\pi^0$，平均能量约$235\,\mathrm{GeV}$。后面不远处放第二片箔，光子穿过它会变成正负电子对。

照$7.75\,\mathrm{eV}$的宽度，$\pi^0$平均飞多远？两片箔该隔多远？

**为什么想到这么做**：宽度是能量，寿命是时间，差一个$\hbar$。飞得快，寿命拉长。

**推导**：静止的寿命是

$$
\tau=\frac\hbar\Gamma=\frac{6.582\times10^{-16}\,\mathrm{eV\cdot s}}{7.75\,\mathrm{eV}}=8.5\times10^{-17}\,\mathrm s .
$$

光在这段时间里走$2.55\times10^{-8}\,\mathrm m$，只有一百来个原子长。时间膨胀的倍数是${\frac{235}{0.135}=1741}$，速率几乎就是光速，所以

$$
1741\times2.55\times10^{-8}\,\mathrm m=4.4\times10^{-5}\,\mathrm m ,
$$

也就是$44$微米。两片箔要隔几十微米，再改变间隔，看正负电子对多出多少。

**白话**：头发丝的一半粗细，就量出了$10^{-16}$秒上下的寿命。他们得到的寿命是${(8.97\pm0.28)\times10^{-17}\,\mathrm s}$，比算的长一点，差不到两个误差。

2020 年的那一次倒过来做：让光子擦过原子核，和核的电场并成一个$\pi^0$，数它有多少。

## 常见误区

- 「:term[反常]{id="physics.quantum-field-theory.anomaly"}是无穷大没有减干净。」换别的办法去减，要么左右的账漏，要么规范不变没了，两样保不全。漏掉的那一份，在$\pi^0$的衰变里量得到。
- 「电场和磁场凭空造出了右手的粒子。」右手的多一个，左手的就少一个。电子的总数和电荷都没有变。
- 「有反常的理论都要不得。」要不得的，是连着规范场的荷漏了。左右个数之差不连着规范场，漏了没有矛盾。
- 「:term[手征]{id="physics.quantum-field-theory.chirality"}就是自旋顺不顺着动量。」没有质量时，两样说的是一回事，反粒子要倒过来。有质量时，自旋顺不顺着动量，要看你追不追得上它，手征却写在场里。
- 「原子不带电，证明了没有右手的中微子。」推的方向反了。没有右手的中微子，定理就把电荷定死。有的话，电荷只是没有被定死，正好取这些数也行。
