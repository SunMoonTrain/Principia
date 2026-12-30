---
id: physics.general-relativity.gravitational-wave-sources
title: |
  引力波的产生与双星并合
goal: |
  会用四极公式求双星发出的引力波的振幅和带走的能量，并由频率变化的快慢求双星的啁啾质量。
prerequisites: [physics.general-relativity.gravitational-waves, physics.electromagnetism.dipole-radiation, physics.newtonian-mechanics.two-body-problem]
minutes: 129
summary: |
  圆轨道双星辐射引力波，频率是轨道的两倍，啁啾质量定它升多快。
status: reviewed
---

## 这一节要回答的问题

1974 年，赫尔斯（Russell Hulse）和泰勒（Joseph Taylor）发现了一对互相绕着转的:term[中子星]{id="physics.astrophysics.neutron-star"}（neutron star）。其中一颗是:term[脉冲星]{id="physics.astrophysics.pulsar"}（pulsar），脉冲准得像钟，把轨道的样子一点一点报告过来。它们每 7 小时 45 分绕一圈。

往后几十年，绕一圈的时间一直在变短，轨道每年缩小约$3.5$米。周围没有什么东西拖住它们。轨道的能量去了哪里？

由:term[场方程]{id="physics.general-relativity.einstein-field-equations"}（field equations）能推出一条公式，算这对星该缩得多快。算出的和量到的，只差千分之几。这条公式是怎样来的？

## 讲解

### 有源的波动方程怎样解

[引力波](lesson:physics.general-relativity.gravitational-waves)那一节，讲的是波到了以后的事，周围是真空。现在回到波出发的地方，源不能丢掉。

记号照那一节。${h_{\mu\nu}=g_{\mu\nu}-\eta_{\mu\nu}}$很小。:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}（strain）取它的反号，${H_{ij}=-h_{ij}}$，正数表示距离变长。取${\Lambda=0}$，在引力的:term[洛伦茨规范]{id="physics.general-relativity.lorenz-gauge-gravity"}（Lorenz gauge）下，[线性化的场方程](lesson:physics.general-relativity.linearized-gravity#thm-linearized-equation)是

$$
\Box\bar h_{\mu\nu}=-\frac{16\pi G}{c^4}\,T_{\mu\nu},\qquad
\bar h_{\mu\nu}=h_{\mu\nu}-\tfrac12\eta_{\mu\nu}h .
$$

十个分量，十条带源的波动方程。电磁学里解过同样的一条。洛伦茨规范下的电势满足${\Box\varphi=\frac{\rho_{\text e}}{\varepsilon_0}}$，$\rho_{\text e}$是电荷密度，它的解是[推迟势](lesson:physics.electromagnetism.retarded-potentials#thm-retarded-potentials)（retarded potentials）。

把电势换成$\bar h_{\mu\nu}$，把$\frac{\rho_{\text e}}{\varepsilon_0}$换成$-\frac{16\pi G}{c^4}T_{\mu\nu}$，数学上还是同一条方程。所以解可以照抄：

$$
\bar h_{\mu\nu}(t,\vb x)=-\frac{4G}{c^4}\int\frac{T_{\mu\nu}\bigl(t-\frac Rc,\vb x'\bigr)}R\,\dd V',\qquad R=|\vb x-\vb x'| .
$$

读法：把源切成小块，每一块按$\frac1R$减弱，消息晚到$\frac Rc$。

条件也要照抄过来：

- 源只占有限的一块地方。
- 除了它自己发出的波，没有别的波从远处射来。
- 场处处很弱，源里面也弱。
- ${\partial^\mu T_{\mu\nu}=0}$。有了它，这样写出的$\bar h_{\mu\nu}$才合乎洛伦茨规范。

拿静止的源核一遍。${\int T_{00}\,\dd V'=Mc^2}$，在远处得${\bar h_{00}=-\frac{4GM}{c^2R}}$，正是$\frac{4\Phi}{c^2}$，和[静止弱源的度规](lesson:physics.general-relativity.linearized-gravity#thm-weak-static-metric)对得上。

收波的人离得很远，源又比波长小得多时，式子还能简单许多。设距离是$D$，和[电偶极辐射](lesson:physics.electromagnetism.dipole-radiation#def-radiation-zone)（electric dipole radiation）里一样，作两步近似：

- $D$远大于源的大小。源里各处的$\frac1R$都当作$\frac1D$，提到积分外面。
- 源的大小远小于波长，波长就是源变一轮的时间里光走的路。光穿过源的时间，就远小于源变一轮的时间。各处的推迟都当作$\frac Dc$。

第二条里，光说各处的速率远小于$c$还不够。设想一块三十厘米长的晶片，各处一齐颤。厚薄每秒变十亿次，振幅一纳米。表面每秒走不到十米，波长却约有三十厘米。

沿着长边望过去，各处的份到得有早有晚，合起来几乎抵消干净。把推迟都当作一样，算出来的却不是零。

两颗星沿圆轨道互相绕转，就没有这层麻烦。速率远小于$c$时，转一圈的时间里光走的路比轨道长得多，间距自然远小于波长。

用上这两步，剩下的是

$$
\bar h_{ij}(t)\approx-\frac{4G}{c^4D}\int T^{ij}\Bigl(t-\frac Dc\Bigr)\dd V' .
$$

$T_{ij}$写成了$T^{ij}$，因为两个空间指标各添一个负号，正好抵消。两步近似丢掉的，和留下的相比，是源的大小比$D$，以及源的大小比波长。

为什么只写空间分量？让$z$轴从源指向收波的人。$D$又远大于波长，到了那里，一小片波可以当作平面波。

平面波在:term[横向无迹规范]{id="physics.general-relativity.transverse-traceless-gauge"}（transverse–traceless gauge）里只剩两个数。照[那条定理](lesson:physics.general-relativity.gravitational-waves#thm-tt-gauge)，它们是$\frac12(h_{11}-h_{22})$和$h_{12}$。

迹的那一份在这两个数里都不出现，所以把$h$换成$\bar h$也一样。我们要的，只是$x$、$y$方向上的几个$\int T^{ij}\,\dd V'$。

那条定理要求波到来以前$h_{\mu\nu}$是零。这里$\bar h_{00}$里有一份$-\frac{4GM}{c^2D}$，从来就在。它是静止的:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）。在比$D$小得多的一片里它几乎是常数，不带弯曲，先把它去掉就行。

### 不用知道里面的应力

$\int T^{ij}\,\dd V$不好算。看两个小球，用一根轻弹簧连着，沿$x$方向来回振。$T^{11}$里有两份：小球带着动量在走，弹簧里还有拉力和压力。谁会去量弹簧里每一处的应力？

好在能量和动量是守恒的。应力推着动量走，动量带着质量走。所以应力有多大，在质量怎样挪动里看得出来。先给「质量铺开的样子」起个名字。

::anchor{id="def-quadrupole-moment"}
设源在惯性系的直角坐标里，密度${\rho=\frac{T^{00}}{c^2}}$，只在有限的区域里不是零。${I_{ij}=\int\rho\,x_ix_j\,\dd V}$叫作它的质量二阶矩（second mass moment），$x_1$、$x_2$、$x_3$就是$x$、$y$、$z$。去掉迹以后的${Q_{ij}=I_{ij}-\frac13\delta_{ij}\,(I_{11}+I_{22}+I_{33})}$，叫作四极矩（quadrupole moment）。

读法：$I_{11}$说质量沿$x$方向铺得多开，$I_{12}$说它是不是斜着铺。$Q_{ij}$只说各个方向铺得一样不一样。

旁白：电磁学里也有四极矩，见[多极展开](lesson:physics.electromagnetism.multipole-expansion)。那里:term[电四极矩]{id="physics.electromagnetism.quadrupole-moment"}（electric quadrupole moment）的定义多乘一个$3$，式子的系数也就跟着不同。

拿那两个小球算。质量都是$m$，在${x=\pm\ell}$处，${I_{11}=2m\ell^2}$，别的都是零。去掉迹以后，

$$
Q_{11}=\tfrac43m\ell^2,\qquad Q_{22}=Q_{33}=-\tfrac23m\ell^2 .
$$

为什么要去掉迹：后面会看到，各个方向一起胀、一起缩的那一份，不发:term[引力波]{id="physics.general-relativity.gravitational-wave"}（gravitational wave）。去掉它，剩下的才是有用的。

边界情况：

- 球对称的天体，原点取在球心时，$I_{ij}$是$\delta_{ij}$的倍数，$Q_{ij}$全是零。
- 密度均匀的椭球，原点也取在中心，三根轴不全一样长时，$Q_{ij}$就不是零。
- 原点换一个地方，$I_{ij}$会变。总质量、总动量都不变时，多出来的最多是$t$的一次函数，$\ddot I_{ij}$不变。

::anchor{id="thm-source-virial"}
**定理（应力的总和）**　设在平直时空的惯性系里，$T^{\mu\nu}$是源的全部能量、动量和应力，光滑，任何时刻都只在同一个有限区域里不为零，并且处处${\partial_\mu T^{\mu\nu}=0}$。记${\rho=\frac{T^{00}}{c^2}}$。则${\int T^{ij}\,\dd V=\frac12\dv{^2}{t^2}\int\rho\,x_ix_j\,\dd V=\frac12\ddot I_{ij}}$。

:::proof
**证明思路**：$x^0$是$ct$，守恒的式子拆成两条，

$$
\frac1c\pdv{T^{00}}t+\partial_kT^{k0}=0,\qquad \frac1c\pdv{T^{0l}}t+\partial_kT^{kl}=0 .
$$

第一条再对$t$求导，用第二条换掉$T^{0k}$，得${\pdv{^2\rho}{t^2}=\partial_k\partial_lT^{kl}}$。两边乘$x_ix_j$，在整个空间积分：

$$
\ddot I_{ij}=\int x_ix_j\,\partial_k\partial_lT^{kl}\,\dd V .
$$

分部积分两次，把两个偏导数挪到$x_ix_j$上。每一次都留下一个面积分，面取成把整个源包在里面的大球面。那里$T^{kl}$和它的导数都是零，所以两个面积分都是零。

剩下的被积函数是${T^{kl}\,\partial_k\partial_l(x_ix_j)=2T^{ij}}$。逐步写开见第 5 题。
:::

读法：不必打听里面的应力。看质量铺开的样子，对时间求两次导，再取一半。

边界情况：「全部」两个字不能丢。只算两个小球，漏了弹簧，等式就不成立，见第 5 题（1）。

### 靠引力绑着的双星

两颗星靠引力互相绕转，应力总和的定理能用吗？照字面不能。

${\partial_\mu T^{\mu\nu}=0}$里是平常的偏导数。[线性化引力](lesson:physics.general-relativity.linearized-gravity)说过，它的意思是源不受引力影响。照这一阶，两颗星互不理睬，谁也不绕谁转。

硬套会差多少？设两颗星沿圆轨道转。只把星的动量算进去，$\int T^{ij}\,\dd V$里随时间起伏的那一份，恰好只有$\frac12\ddot I_{ij}$的一半。写下轨道以后就能核。

差的另一半，相当于弹簧里的那份拉力。这里拉着两颗星的是引力，所以:term[引力场]{id="physics.general-relativity.gravitational-field"}自己的应力也得算进源里。它是$h_{\mu\nu}$的二次项，只留一次项时被丢掉了。

补上它，等式又平了。源走得慢，比波长小得多，彼此的引力也弱时，远处的波仍由$\ddot I_{ij}$定。$\rho$照旧只算星的质量。

这是定理，这里不证。要证，得把:term[场方程]{id="physics.general-relativity.einstein-field-equations"}算到二次项。

于是对双星分两头走。轨道怎样走，由牛顿引力另外给出。波有多强，再由这条轨道的$\ddot I_{ij}$算。

:term[中子星]{id="physics.astrophysics.neutron-star"}、:term[黑洞]{id="physics.general-relativity.black-hole"}（black hole）自己跟前的引力并不弱。可是只要两个天体隔得比自己的大小远得多，走得又慢，结论照样成立。$m$取由轨道量出的质量。这也是定理，这里不证。

### 哪一份先不为零

[电偶极辐射](lesson:physics.electromagnetism.dipole-radiation#thm-dipole-fields)里，打头的是电偶极矩的二阶导数$\ddot{\vb p}$。引力里也按$\rho$乘上几个坐标，一份一份数过去。

- 一个坐标也不乘，${\int\rho\,\dd V}$是总质量。能量守恒，慢的源里总质量几乎不变，这一份不起伏。
- 乘一个坐标，${\int\rho\,x_i\,\dd V}$是总质量乘质心的位置。它的导数是总动量。[动量守恒](lesson:physics.newtonian-mechanics.momentum-conservation#thm-cm-motion)，所以二阶导数是零。
- 乘两个坐标，得$I_{ij}$。没有哪条守恒定律管着它的二阶导数。

头一个不为零的，就是四极的这一份。

它后面还有更高阶的份。它们的功率，一般要再乘上速率与$c$之比的平方，或者源的大小与波长之比的平方。两个比都很小，这里不算。

电为什么有偶极辐射？因为各种东西每千克带的电荷不一样多，还有正有负。总动量不变，$\ddot{\vb p}$照样可以不是零。

引力里，每千克物质受的引力都一样多，这是:term[等效原理]{id="physics.general-relativity.equivalence-principle"}（equivalence principle）。质量既管引力，又管动量，偶极的那一份就让动量守恒管死了。

::anchor{id="thm-quadrupole-strain"}
**定理（:term[四极公式]{id="physics.general-relativity.quadrupole-formula"}，quadrupole formula）**　设${\Lambda=0}$，场处处很弱，源只占有限的区域，大小远小于波长，里面各处的速率都远小于$c$，应力都远小于$\rho c^2$，没有别的波射来。$z$轴从源指向收波的地方，距离$D$远大于源的大小和波长，源到那里都是真空。则在:term[横向无迹规范]{id="physics.general-relativity.transverse-traceless-gauge"}里，:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}是${h_+=\frac G{c^4D}\bigl(\ddot I_{11}-\ddot I_{22}\bigr)}$，${h_\times=\frac{2G}{c^4D}\,\ddot I_{12}}$，右边取${t-\frac Dc}$时刻的值。也就是说，$H_{ij}$是$\frac{2G}{c^4D}\ddot I_{ij}$的横向无迹的部分。

:::proof
**证明思路**：前面已经有${\bar h_{ij}\approx-\frac{4G}{c^4D}\int T^{ij}\,\dd V}$。由应力的总和，

$$
\bar h_{ij}\approx-\frac{2G}{c^4D}\,\ddot I_{ij} .
$$

换成横向无迹规范，只留${\frac12(\bar h_{11}-\bar h_{22})}$和$\bar h_{12}$。再添上反号，${h_+=-\frac12(\bar h_{11}-\bar h_{22})}$，${h_\times=-\bar h_{12}}$，就是要证的。

源靠引力绑着时，应力的总和不能直接引，要用前面说的那条不证的定理。
:::

定理末一句的「横向无迹的部分」这样取。带$z$的分量全去掉，只留$x$、$y$两个方向的。再从$11$和$22$两个分量里，各减去两者之和的一半。

读法：远处的伸缩，看的是从那个方向望过去，源铺开的样子变得有多急。

它按$\frac1D$减弱，不按$\frac1{D^2}$。干涉仪读的是应变，不是能量。所以灵敏度提高一倍，就能听到两倍远，能听的体积就是原来的八倍。

由它看出，有两类东西不发:term[引力波]{id="physics.general-relativity.gravitational-wave"}：

- 球对称地一胀一缩的天体。${\ddot I_{11}=\ddot I_{22}}$，${\ddot I_{12}=0}$，哪个方向都是零。旁白：不用近似也一样。这样的天体再怎样胀缩，外面的:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）都不变，见:term[伯克霍夫定理]{id="physics.general-relativity.birkhoff-theorem"}（Birkhoff's theorem）[那一节](lesson:physics.general-relativity.schwarzschild-solution#thm-birkhoff)。
- 绕对称轴匀速转的圆盘。每一块都在加速，可是走了一块，后一块就补上来。$I_{ij}$一直不变。

系数$\frac{2G}{c^4}$只有$1.65\times10^{-44}\ \mathrm{s^2/(kg\cdot m)}$。$\ddot I_{ij}$的大小，又大致是源里动能的几倍。所以要让地面上的干涉仪听见，得有天体那么重的东西，以光速的几成挪动。

### 带走多少能量

:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}知道了，能量就能算。每平方米送来的功率，由[能流的式子](lesson:physics.general-relativity.gravitational-waves#thm-gw-flux)给出：

$$
F=\frac{c^3}{16\pi G}\bigl\langle\dot h_+^2+\dot h_\times^2\bigr\rangle .
$$

它的条件是背景平直，波弱，近似是平面波，取:term[横向无迹规范]{id="physics.general-relativity.transverse-traceless-gauge"}，并且对几个波长取平均。远处的波都合乎。这条式子在那一节只给出，没有证，所以下面的定理也靠着它。

绕着源作一个大球面，把各个方向的$F$加起来，就是源送出的总功率。

::anchor{id="thm-quadrupole-power"}
**定理（功率的:term[四极公式]{id="physics.general-relativity.quadrupole-formula"}）**　设源满足[四极公式](lesson:physics.general-relativity.gravitational-wave-sources#thm-quadrupole-strain)的条件，四周都是真空，$Q_{ij}$是它的四极矩。则它发出的:term[引力波]{id="physics.general-relativity.gravitational-wave"}，总的平均功率是${P=\frac G{5c^5}\sum_{i,j}\bigl\langle\dddot Q_{ij}\,\dddot Q_{ij}\bigr\rangle}$，$i$、$j$各取遍$1$、$2$、$3$，尖括号表示对几个周期取平均。

每个方向上$F$含$\ddot I$的导数的平方，加起来自然是三阶导数的平方。系数$\frac15$从对方向的积分来，一般的积分这里不做。对双星，这个积分很短，第 5 题（3）直接算一遍，结果相同。

读法：照这条公式，四极矩光是不为零不够，光是在变也不够，它的三阶导数得不是零。

为什么写$Q_{ij}$而不写$I_{ij}$：各向一样的那一份哪个方向都收不到，不该算进功率。双星转起来时迹恰好不变，两种写法就没有分别。

源的能量按这个功率减少吗？对靠引力绑着的源，这又是一条定理，这里不证。二十世纪五十年代，物理学家还为它争论过，见第 7 题。

系数小得惊人。$\frac{c^5}G$约是$3.6\times10^{52}$瓦，它在分母里。拿两个各一吨重的铁球，装在两米长的杆子两头，每秒转十圈。它送出的功率只有$4\times10^{-35}$瓦。

1918 年，爱因斯坦写出了这个公式，系数差了一个$2$。1922 年，爱丁顿（Arthur Eddington）把它改正过来。那时看不出有什么办法量到这样的波。

### 圆轨道的双星

现在算双星。先写下轨道，它归牛顿引力管。

质量$m_1$、$m_2$，相距$a$，绕质心转圆圈。记${M=m_1+m_2}$，约化质量（reduced mass）${\mu=\frac{m_1m_2}M}$。由[引力下的二体问题](lesson:physics.newtonian-mechanics.two-body-problem#thm-two-body-gravity)，角速度$\Omega$满足

$$
\Omega^2=\frac{GM}{a^3} .
$$

两颗星到质心的距离是$\frac{m_2}Ma$和$\frac{m_1}Ma$，总在质心两侧。取轨道在$xy$平面里，${\varphi=\Omega t}$是连线转过的角。把两颗星的份加起来，正好只剩约化质量：

$$
I_{11}=\mu a^2\cos^2\varphi=\tfrac12\mu a^2(1+\cos2\varphi),\qquad
I_{22}=\tfrac12\mu a^2(1-\cos2\varphi),\qquad
I_{12}=\tfrac12\mu a^2\sin2\varphi .
$$

式子里出现的是$2\varphi$，不是$\varphi$。双星转半圈，两颗星对调了位置，连线又回到原来那条直线上，质量铺开的样子就复原了。两颗星不一样重也是如此，因为$x_ix_j$在${\vb x\to-\vb x}$时不变。

前面说硬套应力的总和会少一半，现在可以核了。只算星的动量，和应有的一比：

$$
\int T^{11}\,\dd V=\mu a^2\Omega^2\sin^2\varphi=\tfrac12\mu a^2\Omega^2(1-\cos2\varphi),\qquad
\tfrac12\ddot I_{11}=-\mu a^2\Omega^2\cos2\varphi .
$$

起伏的那一份，左边果然只有右边的一半。

::anchor{id="thm-binary-radiation"}
**定理（圆轨道双星怎样辐射）**　设${\Lambda=0}$，没有别的波射来，四周都是真空，质量$m_1$、$m_2$的两个天体，相距$a$，照牛顿引力沿圆轨道绕转，周期是$T$，$a$远大于它们自己的大小，也远大于$\frac{G(m_1+m_2)}{c^2}$。则它们发出的:term[引力波]{id="physics.general-relativity.gravitational-wave"}频率是${f=\frac2T}$。在正对轨道面、距离$D$处，$D$远大于波长，两种:term[偏振]{id="physics.general-relativity.gravitational-wave-polarization"}（polarization）一样强，步调差四分之一个周期，:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}的振幅都是${h=\frac{4G^2m_1m_2}{c^4aD}}$。总的平均功率是${P=\frac{32G^4}{5c^5}\cdot\frac{m_1^2m_2^2(m_1+m_2)}{a^5}}$。

:::proof
**证明思路**：对$t$求导，每求一次出一个$2\Omega$。代进:term[四极公式]{id="physics.general-relativity.quadrupole-formula"}，

$$
h_+=-\frac{4G\mu a^2\Omega^2}{c^4D}\cos2\varphi,\qquad
h_\times=-\frac{4G\mu a^2\Omega^2}{c^4D}\sin2\varphi .
$$

一个是余弦，一个是正弦，振幅相同。再代进${\mu a^2\Omega^2=\frac{Gm_1m_2}a}$，得到$h$。

求功率要三阶导数：

$$
\dddot I_{11}=-\dddot I_{22}=4\mu a^2\Omega^3\sin2\varphi,\qquad
\dddot I_{12}=-4\mu a^2\Omega^3\cos2\varphi .
$$

迹不变，所以$\dddot Q_{ij}$就是$\dddot I_{ij}$。$I_{12}$和$I_{21}$各算一次，平方和是

$$
2\,(4\mu a^2\Omega^3)^2(\sin^22\varphi+\cos^22\varphi)=32\,\mu^2a^4\Omega^6 .
$$

乘上$\frac G{5c^5}$，再代进${\Omega^2=\frac{GM}{a^3}}$，就是$P$。
:::

读法：双星转一圈，波起伏两次。越重、靠得越近，波越强。$a$缩到一半，功率是原来的 32 倍。

[引力波](lesson:physics.general-relativity.gravitational-waves)例 1 把「一样强、差四分之一周期」当作已知，来历就在这里。那里算过，这样的波叫圆偏振（circular polarization），一圈粒子成了椭圆，椭圆匀速转动。

现在还看得出它朝哪边转。${\varphi=0}$时两颗星沿$x$轴排开。这时$h_+$是负的，$x$方向最短。所以椭圆的短轴总和双星的连线平行，跟着连线一起转，只是晚了$\frac Dc$。

换一个方向看，$I_{ij}$的投影变了，两种偏振就不再一样强。从侧面看过去是什么样子，见第 5 题（2）。

### 越转越快

能量被带走以后，轨道会怎样？由[两体的能量](lesson:physics.newtonian-mechanics.two-body-problem#thm-two-body-energy)，质心系里动能是$\frac12\mu a^2\Omega^2$，也就是$\frac{Gm_1m_2}{2a}$。势能是$-\frac{Gm_1m_2}a$。加起来

$$
E=-\frac{Gm_1m_2}{2a} .
$$

$E$减少，$a$就变小，$\Omega$反而变大。双星丢了能量，不是越转越慢，是越靠越近，越转越快。因为往里掉时，势能的减少是动能增加的两倍，多出来的一半给了:term[引力波]{id="physics.general-relativity.gravitational-wave"}。

什么样的双星才缩得快？功率按$\frac1{a^5}$变，得靠得很近才行。太阳那样的恒星，自己就有一百多万千米宽，靠到那么近，早就碰上了。

::anchor{id="def-compact-binary"}
两个致密的天体，也就是:term[白矮星]{id="physics.thermal-physics.white-dwarf"}（white dwarf）、:term[中子星]{id="physics.astrophysics.neutron-star"}或者:term[黑洞]{id="physics.general-relativity.black-hole"}，靠彼此的引力互相绕转，这样的一对叫作致密双星（compact binary）。

读法：个头小，分量重，能贴得很近还没有碰上。

为什么单给它起名：天体自己比间距小得多，就可以当作质点。前面的式子，因此管得到很近的地方。发得出听得见的波的双星，也主要是这一种。

边界情况：地球和太阳也在发引力波，它们不是致密双星，见第 1 题。同是致密的，个头也差得多。白矮星和地球差不多大，两颗碰上以前，波的频率到不了一赫，地面上的干涉仪听不见。

::anchor{id="def-merger"}
两个互相绕转或互相撞上的天体合成一个，这个过程叫作:term[并合]{id="physics.general-relativity.merger"}（merger）。

读法：原来是两个，后来是一个。

为什么单说它：致密双星一直在发引力波，丢掉轨道的能量。彼此不倒物质，也没有别的东西改动轨道时，它们就越靠越近，最后并合。

边界情况：

- 气体、尘埃一点点落到天体上，叫:term[吸积]{id="physics.general-relativity.accretion"}（accretion），不叫并合。
- 有的白矮星双星，轻的一颗把气体一点点交给重的一颗，轨道反而慢慢变宽。照这样下去，它们不会并合。
- 并合从哪一刻算起，没有严格的界线。

缩得多快？波的频率最好量，所以把快慢写成频率的变化率$\dot f$。算的时候会发现，两个质量总以同一种搭配出现。

::anchor{id="def-chirp-mass"}
质量为$m_1$、$m_2$的双星，${\mathcal M=\frac{(m_1m_2)^{3/5}}{(m_1+m_2)^{1/5}}}$叫作它的:term[啁啾质量]{id="physics.general-relativity.chirp-mass"}（chirp mass）。

读法：两个质量合成的一个数，量纲仍是质量。啁啾是鸟叫，音调越来越高，和这种波很像。

为什么这样定义：缩得慢的时候，双星的质量只以这一个数进到频率的变化里。照这一阶的式子，从频率怎样升，看不出$m_1$、$m_2$各是多少，只看得出$\mathcal M$。

边界情况：两颗一样重，都是$m$时，${\mathcal M=2^{-1/5}m\approx0.87m}$。一颗比另一颗重得多时，$\mathcal M$介于两者之间。它不是总质量，也不是约化质量。

::anchor{id="thm-chirp"}
**定理（频率升得多快）**　设双星合乎[圆轨道双星怎样辐射](lesson:physics.general-relativity.gravitational-wave-sources#thm-binary-radiation)的条件，轨道的能量按辐射的平均功率减少，没有别的得失，每转一圈$a$只变一点点。则引力波的频率$f$满足${\dot f=\frac{96}5\,\pi^{8/3}\Bigl(\frac{G\mathcal M}{c^3}\Bigr)^{5/3}f^{11/3}}$，$\mathcal M$是啁啾质量。

:::proof
**证明思路**：${\dot E=\frac{Gm_1m_2}{2a^2}\dot a=-P}$，代进$P$，

$$
\dot a=-\frac{64}5\cdot\frac{G^3m_1m_2M}{c^5a^3} .
$$

${f=\frac\Omega\pi}$，$\Omega$正比于$a^{-3/2}$，所以

$$
\frac{\dot f}f=-\frac32\cdot\frac{\dot a}a=\frac{96}5\cdot\frac{G^3m_1m_2M}{c^5a^4} .
$$

再代进${a^3=\frac{GM}{(\pi f)^2}}$。质量的搭配成了${m_1m_2M^{-1/3}}$，恰好是$\mathcal M^{5/3}$。
:::

读法：频率越高，升得越急。啁啾质量越大，在同一个频率上也升得越快。

这条式子的用处很大。$f$和$\dot f$都由波形直接读出，两个数就定出$\mathcal M$，不必知道它有多远。正对着的振幅也只看$\mathcal M$：

$$
h=\frac{4\,(G\mathcal M)^{5/3}(\pi f)^{2/3}}{c^4D} .
$$

所以再量出振幅，距离也有了。平常量天体的距离，难在不知道它本来有多亮。双星会自己报出来。

边界情况：

- 旁白：宇宙在膨胀。源很远时，波长拉长到${1+z}$倍，频率变低，过程变慢，见:term[宇宙学红移]{id="physics.general-relativity.cosmological-redshift"}（cosmological redshift）[那一节](lesson:physics.general-relativity.cosmological-redshift#thm-cosmological-redshift)。这时波形里读出的是$(1+z)\mathcal M$，要另外知道$z$，才能除回去。
- 两颗星要是在互相倒物质，或者潮汐很强，轨道还会因此改变，$\dot f$就不全归引力波管。

### 轨道不圆，和最后几圈

轨道是扁的椭圆时，两颗星每圈有一次靠得特别近。功率按距离的高次方变，那一小段就占了大头。

半长轴一样时，平均功率要乘上一个只看偏心率（eccentricity）的数。赫尔斯和泰勒的那一对，偏心率是$0.617$，这个数约是$11.8$。这是彼得斯（Philip Peters）和马修斯（Jon Mathews）1963 年用:term[四极公式]{id="physics.general-relativity.quadrupole-formula"}沿椭圆积分得来的，这里当已知。

靠得很近时送出的能量多，远处那一头就缩得多，轨道慢慢变圆。椭圆轨道的波也不再只有$\frac2T$一个频率。

另一处不能照搬的，是最后几圈。这时两个天体的相对速率到了光速的几成，四极公式里丢掉的那些修正已经不小。离得又近，彼此的引力也不弱。前面的式子就只能看个量级。

要算准，只能把整个:term[爱因斯坦场方程]{id="physics.general-relativity.einstein-field-equations"}（Einstein field equations）交给计算机。这件事做了几十年，程序总是跑到一半就坏掉。2005 年，普雷托里乌斯（Frans Pretorius）头一次算完了两个:term[黑洞]{id="physics.general-relativity.black-hole"}绕转、:term[并合]{id="physics.general-relativity.merger"}、平静下来的全过程。几个月后，另外两个组用别的办法也算通了。

算出的波形是这样：频率和振幅一起升，并合时最强，随后很快弱下去，像敲过一下的钟。

## 几何图像

![自上而下三行，横着是时间，从左到右是双星转一圈，分成五个时刻：0、四分之一圈、半圈、四分之三圈、一圈。第一行画双星：重的一颗在小圆上，轻的一颗在大圆上，分在圆心两侧，逆时针转。0 时轻的在右，四分之一圈时在上，半圈时在左，四分之三圈时在下，一圈时回到右边。第二行画一圈粒子：0、半圈、一圈时竖着拉长，四分之一圈、四分之三圈时横着拉长。第三行是两条应变曲线：实线是加号偏振，0、半圈、一圈时在最低点，四分之一圈、四分之三圈时在最高点；虚线是叉号偏振，在这五个时刻都是零，比实线晚八分之一圈。](two-waves.svg)

我们正对着轨道面，双星朝逆时针转。重的一颗质量是轻的两倍。下面两行说的是波到了我们这里的样子，已经扣掉路上的时间。:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}夸大了许多倍。

双星转一圈，曲线起伏两次，椭圆的长轴也转了一圈。两颗星沿横着的方向排开时，椭圆竖着拉长。

实线和虚线差八分之一圈，正好是波的四分之一个周期。

:::anim{component="function-plot"}
range: { x: [-1, 0], y: [0, 300] }
functions:
  - expr: "134.1*(1.21/m)^0.625*max(0.0001, -x)^(-0.375)"
    label: |
      引力波的频率（赫）
sliders:
  - name: m
    min: 5
    max: 60
    step: 1
    default: 15
    label: |
      啁啾质量，以太阳质量为单位
:::

横轴是时间，以秒为单位，$0$是照圆轨道的式子算出的:term[并合]{id="physics.general-relativity.merger"}时刻$t_{\text c}$。纵轴是频率。曲线是把$\dot f$的式子积分得来的，$f$正比于${(t_{\text c}-t)^{-3/8}}$，积分见例 2。

起初升得很慢，末了几乎竖直地冲上去。把:term[啁啾质量]{id="physics.general-relativity.chirp-mass"}调大，同样离并合还有这么久，频率反而低。所以重的双星，只在最后一瞬间才进到地面干涉仪听得见的频段。

曲线末尾冲到无穷大，那是式子不管用了。真的频率升到某个数就停住。

## 例题

### 例 1　每年缩短 76 微秒

赫尔斯和泰勒的那一对，两颗星的质量是$1.44M_\odot$和$1.39M_\odot$，$M_\odot$是太阳的质量。周期${T=7.752}$小时，偏心率$0.617$。偏心率带来的倍数当已知，取$11.84$。

取${\frac{GM_\odot}{c^3}=4.926\times10^{-6}}$秒，${GM_\odot=1.327\times10^{20}\ \mathrm{m^3/s^2}}$，一年是$3.156\times10^7$秒。

(1) 照:term[四极公式]{id="physics.general-relativity.quadrupole-formula"}，周期每秒缩短多少？每年呢？

(2) 轨道的半长轴有多长，每年缩多少？

(3) 从某一刻起，拿一只按原来周期走的钟和它比。三十年以后，它提前多少？

**为什么想到这么做**：$\dot f$的式子已经有了。先当圆轨道算，${f=\frac2T}$，所以$T$和$f$变的比例相同，方向相反。再乘偏心率的倍数。

**推导**：(1) :term[啁啾质量]{id="physics.general-relativity.chirp-mass"}是${1.2316M_\odot}$，${\frac{G\mathcal M}{c^3}=6.067\times10^{-6}}$秒。角速度${\Omega=\frac{2\pi}T=2.251\times10^{-4}\ \mathrm{s^{-1}}}$，也就是$\pi f$。圆轨道时

$$
\dot T=-T\,\frac{\dot f}f=-\frac{96}5\cdot2\pi\Bigl(\frac{G\mathcal M}{c^3}\,\Omega\Bigr)^{5/3}\approx-2.03\times10^{-13} .
$$

乘$11.84$，得${\dot T\approx-2.40\times10^{-12}}$。它没有单位，是每秒缩短这么多秒。一年下来是$76$微秒。

(2) 由${a^3=\frac{GMT^2}{4\pi^2}}$，得${a\approx1.95\times10^9}$米，不到太阳半径的三倍。$a$正比于$T^{2/3}$，所以

$$
\dot a=\frac23\cdot\frac aT\,\dot T .
$$

乘一年，约是$-3.5$米。

(3) 周期匀速缩短，提前的时间就按平方累积。过了时间$t$，转了约$\frac tT$圈，这些圈平均每圈短$\frac12|\dot T|t$，合起来提前

$$
\frac{|\dot T|\,t^2}{2T}\approx39\ \mathrm s .
$$

每年$76$微秒，听着小得没法量。可是三万多圈攒下来，就是大半分钟，:term[脉冲星]{id="physics.astrophysics.pulsar"}的脉冲又能定到远比这细的时刻。

实际就是这样量的。量到的周期变化，先要扣掉一小份。这对星和太阳都绕着银河系转，加速度不同，周期就看着在变，约占百分之一。

扣掉以后是$-2.398\times10^{-12}$，和算出的$-2.40\times10^{-12}$只差千分之几。1993 年，两人因为发现这对星得了诺贝尔物理学奖。

开头那一问有了答案。轨道的能量，由:term[引力波]{id="physics.general-relativity.gravitational-wave"}带走了。[线性化引力](lesson:physics.general-relativity.linearized-gravity)第 7 题说过，这时轨道是变小，不是变大，也就是这件事。

### 例 2　听出两个黑洞有多重

2015 年 9 月 14 日的那列波，后来编号 GW150914。公布的波形里，频率在约$0.2$秒里从$35$赫升到$150$赫，那时振幅最大。

(1) 照$\dot f$的式子，:term[啁啾质量]{id="physics.general-relativity.chirp-mass"}约是多少个太阳？

(2) 两个天体合起来至少有多重？频率到$150$赫时，它们相距多远？

(3) 凭什么说它们是:term[黑洞]{id="physics.general-relativity.black-hole"}？

(4) 从相距很远到这一刻，它们一共送出了多少能量？

黑洞的边界当已知：质量是$M$、不自转的，可以记成半径$\frac{2GM}{c^2}$的球面，见[史瓦西半径](lesson:physics.general-relativity.schwarzschild-solution#def-schwarzschild-radius)。一个太阳的质量对应$2.95$千米。

**为什么想到这么做**：频率变化太大，不能当作$\dot f$不变，要积分。有了$\mathcal M$，由定义就能估总质量。轨道的大小再由牛顿引力和频率定。

**推导**：(1) 对$f^{-8/3}$求导，$f$全消掉了：

$$
\dv{}t f^{-8/3}=-\frac83f^{-11/3}\dot f=-\frac{256}5\,\pi^{8/3}\Bigl(\frac{G\mathcal M}{c^3}\Bigr)^{5/3} .
$$

右边是常数。从$f_1$升到$f_2$用的时间就是

$$
\Delta t=\frac5{256}\,\pi^{-8/3}\Bigl(\frac{G\mathcal M}{c^3}\Bigr)^{-5/3}\bigl(f_1^{-8/3}-f_2^{-8/3}\bigr) .
$$

把两个频率和$0.2$秒代进去，得${\frac{G\mathcal M}{c^3}\approx1.33\times10^{-4}}$秒。一个太阳是$4.926\times10^{-6}$秒，相除约是$27$个太阳。

$0.2$秒只是从图上读的，末尾一段式子又不准。拿整段波形去对，公布的结果约是$30$个太阳。往下用$30$。

(2) $\mathcal M$给定时，两个一样重，总质量最小。这是因为${m_1m_2\le\frac14M^2}$，代进定义得${\mathcal M\le4^{-3/5}M}$，所以

$$
M\ge4^{3/5}\mathcal M\approx2.30\times30M_\odot\approx69M_\odot .
$$

频率是$150$赫，每秒绕$75$圈，${\Omega=\pi f\approx471\ \mathrm{s^{-1}}}$。于是

$$
a=\Bigl(\frac{GM}{\Omega^2}\Bigr)^{1/3}\approx3.5\times10^5\ \mathrm m .
$$

合起来七十个太阳那么重的两个东西，相距只有三百五十千米，还在一圈圈地转。这已是最后几圈，牛顿引力只能算个大概，这个间距也就只是粗估。

(3) 白矮星和地球差不多大，恒星更大，早就碰上了。:term[中子星]{id="physics.astrophysics.neutron-star"}够小，可是最重也只有两三个太阳，凑不出$\mathcal M$是$30$，除非另一个重得出奇。

真要这样凑，拿$3$个太阳的中子星算，另一个得有约$950$个太阳重。它只能是黑洞，光它自己的边界，半径就有约$2800$千米。照上面的式子，频率到$150$赫时两者只该相距约$830$千米。中子星早就掉进去了，频率到不了这么高。

两个都是黑洞，各约$35$个太阳重，两个半径加起来约$200$千米，还装得下。已知的天体里，只有黑洞能这么重，又这么小。

(4) 相距很远时，轨道的能量是零。到了${a\approx3.5\times10^5}$米，两个各$34.5M_\odot$，照牛顿引力，

$$
\frac{Gm_1m_2}{2a}\approx2.5\,M_\odot c^2 .
$$

这时相对速率约是光速的一半，牛顿引力的式子只能看量级。公布的结果，连:term[并合]{id="physics.general-relativity.merger"}带平静下来，一共约$3.0M_\odot c^2$，也就是$5\times10^{47}$焦，量级对得上。

三个太阳的质量不见了，变成了时空的起伏。大部分是在最后不到一秒里送出去的。太阳一百亿年里发的光，总共还不到自己质量的千分之一。

旁白：这列波走了十几亿年，路上宇宙在膨胀，读出的质量都是真的${1+z}$倍，$z$约是$0.09$。除回去以后，公布的两个质量约是$36$和$29$个太阳，剩下的黑洞约是$62$个太阳。

$\dot f$的式子只给出$\mathcal M$，两个质量怎样分开？靠的是最后几圈的波形。那时式子要添上修正，修正里还有两个质量之比。怎样由波形定出来，这里不讲。

## 常见误区

- 「物体一加速，就发:term[引力波]{id="physics.general-relativity.gravitational-wave"}。」一个均匀的飞轮绕自己的轴匀速转，每一小块都在加速，整个却不发。照:term[四极公式]{id="physics.general-relativity.quadrupole-formula"}，要看全部质量铺开的样子，四极矩的三阶导数不是零才行。
- 「引力波每秒起伏几次，双星就每秒转几圈。」圆轨道时起伏的次数是圈数的两倍。
- 「两个:term[黑洞]{id="physics.general-relativity.black-hole"}:term[并合]{id="physics.general-relativity.merger"}时放出的能量，来自相撞生的热。」那里没有别的物质可以撞热。能量是轨道的能量，两者越靠近它就越低，少掉的由引力波带走。合成的黑洞，质量就比原来两个之和小。
