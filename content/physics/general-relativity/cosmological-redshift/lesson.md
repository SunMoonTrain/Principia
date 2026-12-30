---
id: physics.general-relativity.cosmological-redshift
title: |
  宇宙学红移
goal: |
  会推出宇宙学红移和尺度因子的关系，并区分几种宇宙学距离。
prerequisites: [physics.general-relativity.flrw-metric, physics.general-relativity.gravitational-redshift]
minutes: 110
summary: |
  光的波长随宇宙一起拉长。说「多远」，要先说清怎样量、哪一刻。
status: reviewed
---

## 这一节要回答的问题

2024 年公布，韦布望远镜（James Webb Space Telescope）用光谱确认了一个极远的星系。它的光在路上走了一百三十多亿年。它现在离我们有多远？不是一百三十多亿光年，是三百多亿光年。

光一年只走一光年，怎么走出了这么远的路？

## 讲解

### 谱线变成十五倍长

这个星系的编号是 JADES-GS-z14-0。2025 年公布的一次观测里，智利的 ALMA 射电望远镜阵（Atacama Large Millimeter/submillimeter Array）收到了它里面氧离子发的一条谱线（spectral line）。氧离子发出时，这条线的波长是$88.36$微米。收到时，是$1341$微米。

相除得$15.18$。一个星系的各条谱线，不论原来是长是短，拉长的倍数都相同。所以记一个数就够了。

::anchor{id="def-redshift-z"}
光发出时的波长$\lambda_{\text{发}}$由跟着光源走的人量，收到时的波长$\lambda_{\text{收}}$由接收的人量。${z=\frac{\lambda_{\text{收}}-\lambda_{\text{发}}}{\lambda_{\text{发}}}}$叫作这束光的红移（redshift），也就是${1+z=\frac{\lambda_{\text{收}}}{\lambda_{\text{发}}}}$。

读法：${1+z}$是波长变为原来的几倍。上面那个星系，$z$是$14.18$。

红移本来是一种现象的名字，见[多普勒效应](lesson:physics.oscillations-waves.doppler-effect#def-doppler)（Doppler effect）。天文学里也拿它称呼这个数。为什么减去$1$：波长没有变时，$z$正好是$0$。

边界情况：波长变短时，$z$是负的。仙女座星系（Andromeda Galaxy）正朝我们来，它的$z$约是$-0.001$。

这个定义只管量到什么，不管为什么变。$15.18$这个倍数，量的是宇宙的什么？

### 数两个相邻的波峰

[引力红移](lesson:physics.general-relativity.gravitational-redshift)那一节数过波峰。发出一个，过一会儿再发一个，看它们到达时隔多久。现在照样做一遍，只是:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）换成了:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}（Friedmann–Lemaître–Robertson–Walker metric），$a(t)$一直在变。

::anchor{id="thm-cosmological-redshift"}
**定理（:term[宇宙学红移]{id="physics.general-relativity.cosmological-redshift"}，cosmological redshift）**　设在 FLRW 度规里，$t$是:term[宇宙时]{id="physics.general-relativity.cosmic-time"}（cosmic time），$a(t)$是连续的:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}（scale factor），光源和接收的人都是共动的（comoving），以接收的人为原点的:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}（comoving coordinates）$(r,\theta,\varphi)$盖住光走过的路。光在$t_{\text{发}}$发出，在真空里一路不受阻挡，在$t_{\text{收}}$收到，它的周期远小于$a$明显改变所要的时间。则${1+z=\frac{a(t_{\text{收}})}{a(t_{\text{发}})}}$。这样来的红移，叫作宇宙学红移。

读法：宇宙里的大距离变为几倍，光的波长就变为几倍。

:::proof
**证明**：接收的人在原点。朝他来的光沿半径走，因为从原点看，各个方向都一样，光没有理由往哪一边偏。所以${\dd\theta=\dd\varphi=0}$。

光走的世界线上${\dd s^2=0}$，$r$在减小，于是

$$
c\,\dd t=-a(t)\,\frac{\dd r}{\sqrt{1-kr^2}} ,\qquad
\int_{t_{\text{发}}}^{t_{\text{收}}}\frac{c\,\dd t}{a(t)}=\int_0^{r_1}\frac{\dd r}{\sqrt{1-kr^2}} .
$$

$k$是今天的空间的曲率，$r_1$是光源的坐标。光源是共动的，$r_1$一直不变，所以右边是一个不随时间变的数。

下一个波峰，在${t_{\text{发}}+\delta t_{\text{发}}}$发出，在${t_{\text{收}}+\delta t_{\text{收}}}$收到。它走过的坐标一样，右边还是同一个数。两个波峰的式子相减，中间共同的一段消掉，剩下

$$
\int_{t_{\text{收}}}^{t_{\text{收}}+\delta t_{\text{收}}}\frac{c\,\dd t}{a(t)}=\int_{t_{\text{发}}}^{t_{\text{发}}+\delta t_{\text{发}}}\frac{c\,\dd t}{a(t)} .
$$

一个周期里，$a$几乎没有变，可以提到积分号外面：

$$
\frac{\delta t_{\text{收}}}{a(t_{\text{收}})}=\frac{\delta t_{\text{发}}}{a(t_{\text{发}})} .
$$

两头的人都是共动的，手里的钟读的就是$t$。所以$\delta t_{\text{发}}$、$\delta t_{\text{收}}$正是各自量到的周期。在各自身边，光速都是$c$，波长是$c$乘上周期。于是波长之比就是$a$之比。
:::

把$a$提出来，差多少？

一个周期里，$a$改变的比例约是:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}（Hubble parameter）$H$乘上周期。今天的$\frac1H$约是$4\times10^{17}$秒，可见光的周期约$10^{-15}$秒。误差因此只有$10^{-33}$上下。早期的$H$大得多，误差照样小得不必管。

拿它和:term[静态]{id="physics.general-relativity.static-spacetime"}（static）的:term[引力场]{id="physics.general-relativity.gravitational-field"}（gravitational field）对照，差别就清楚了。

| | 两个波峰相隔的$t$ | 两头的钟 | 频率为什么变 |
| --- | --- | --- | --- |
| 静态的引力场 | 两头相同，因为度规不随$t$变 | 走得不一样快 | 钟不同 |
| 膨胀的宇宙 | 两头不同，因为$a(t)$在变 | 读的都是$t$ | 间隔不同 |

那里路上的波峰不会越积越多。这里会：在同一段宇宙时里，发出的多，收到的少，剩下的都还在路上。

证明里其实没有用到「波」。把两个波峰换成两次闪光、钟的两次跳动，只要相隔的时间里$a$变得很少，式子照样成立。所以远处的钟、远处的爆炸，在我们看来都是慢放，每件事花的时间拉长到${1+z}$倍。

定理是理想的情形，真的星系有三处不同。

- 两头都有:term[本动速度]{id="physics.general-relativity.peculiar-velocity"}（peculiar velocity）。各带来一份普通的多普勒频移，和上面的倍数相乘。每秒几百千米，使波长只变千分之一上下。$z$很小的星系，这一份却可以盖过宇宙学的一份。
- 路上的星系团有疏密。光掉进去又爬出来，剩下的影响一般只有十万分之一上下。
- 星系自己的引力，也让光损失一点频率。一般只有百万分之一上下。

边界情况：宇宙要是在收缩，${a(t_{\text{收}})<a(t_{\text{发}})}$，波长变短，$z$就是负的。

### 动量按 1/a 减小

波长只管光。扔出去的石头、飞出去的质子，在膨胀的宇宙里会怎样？

::anchor{id="thm-momentum-redshift"}
**定理（动量随膨胀减小）**　在:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}里，设质点只受引力、不自转，沿测地线（geodesic）走，真空里传播的光也算在内。$p(t)$是:term[宇宙时]{id="physics.general-relativity.cosmic-time"}$t$时，它身边共动的人量到的动量大小。则$a(t)\,p(t)$一路不变。光的能量${E=pc}$，所以光的能量也和$a$成反比。

读法：宇宙里的大距离变为两倍，自由飞的东西，动量就只剩一半。

:::proof
**证明思路**：想象沿途密密地站着共动的人，一个接一个地量。相邻两个人相距$\dd\ell$，后一个相对前一个以${\dd u=H\,\dd\ell}$退开，$H$是:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}。

两人挨得极近，可以共用一个:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}（local inertial frame），照狭义相对论换算。东西顺着$\dd u$的方向走，能量是$E$，由四维动量（four-momentum）的洛伦兹变换（Lorentz transformation），只保留一阶，

$$
\dd p=-\frac E{c^2}\,\dd u .
$$

它的速度是${v=\frac{pc^2}E}$，走过$\dd\ell$用了${\dd t=\frac{\dd\ell}v}$。代进去：

$$
\dd p=-\frac pv\,H\,v\,\dd t=-H\,p\,\dd t=-p\,\frac{\dd a}a .
$$

所以${\dd(ap)=0}$。$v$约掉了，石头和光得到同一个结果。
:::

由测地线方程直接推，不用接力，见第 5 题。

读懂它的关键在「谁来量」。每一站换了一个人，后一个人总比前一个人退得快一点，追着东西跑，量到的动量就小一点。东西自己没有受到推拉。

用到慢的东西上：${p=mv}$，速度也和$a$成反比。所以没有束缚住的东西，:term[本动速度]{id="physics.general-relativity.peculiar-velocity"}会慢慢消掉。真的星系还受邻居的引力，一边消，一边又被拉快。

边界情况：速度接近光速时，减小的仍是动量，速度要由动量另算。质量$m$不变，所以能量里${mc^2}$的一份不跟着减小。

光的那一半，和前面的:term[宇宙学红移]{id="physics.general-relativity.cosmological-redshift"}接得上。能量正比于频率，见[光子与光电效应](lesson:physics.quantum-mechanics.photons#def-photon)，频率又和波长成反比。波长变为${1+z}$倍，能量就变为$\frac1{1+z}$。

少掉的能量去了哪里？没有谁拿走它。能量守恒来自规律不随时间变，而这里$a(t)$一直在变。[诺特定理](lesson:physics.analytical-mechanics.noether-theorem)第 8 题说过，这时本来就没有一个不变的总能量。

每一小块地方，能量和动量的账照样是平的，见[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved)。那里说，:term[度规]{id="physics.general-relativity.spacetime-metric"}不随时间变时，可以救回一个总数。膨胀的宇宙里，这一个也没有。

### 和多普勒频移、引力红移比

:term[引力红移]{id="physics.general-relativity.gravitational-redshift"}（gravitational redshift）那一节的误区里说过，天体的红移不都是引力红移，远方星系的多半是:term[宇宙学红移]{id="physics.general-relativity.cosmological-redshift"}。现在可以说清三者怎样分。

它不是引力红移。引力红移要有高处和低处，两头静止的钟快慢不同。均匀的宇宙里没有哪里更高，两头共动的钟读的都是$t$。

它和多普勒频移的关系要细说。先看近处。光走的时间很短时，${a(t_{\text{发}})\approx1-H_0\,(t_{\text{收}}-t_{\text{发}})}$，$H_0$是:term[哈勃常数]{id="physics.general-relativity.hubble-constant"}（Hubble constant）。这段路长约${D=c\,(t_{\text{收}}-t_{\text{发}})}$，所以

$$
z\approx\frac{H_0D}c ,\qquad z\ll1 .
$$

$H_0D$是:term[退行速度]{id="physics.general-relativity.recession-velocity"}（recession velocity）。多普勒的一阶式子也是${z\approx\frac vc}$，两者一样。哈勃当年把谱线读成速度，靠的就是这一条。

这不是碰巧。离得近，两头可以放进同一个:term[局部惯性系]{id="physics.general-relativity.local-inertial-frame"}。在那里，共动的两个人就是互相远离的两个人，一阶上非得一样不可。

离得远就不行了。:term[时空弯曲]{id="physics.general-relativity.spacetime-curvature"}（spacetime curvature）时，没有一个惯性系能盖住两头，「光源相对我们的速度」没有现成的意思。[相对论多普勒效应](lesson:physics.special-relativity.relativistic-doppler#def-doppler-types)的式子，要的恰好是同一个惯性系里的速度。

硬把${z=14.18}$代进去，得到$0.991c$。可是照观测定的膨胀历史（参数见例 2 末尾），这个星系发光那一刻的退行速度约是$5.1c$，今天约是$2.4c$。$0.991c$哪一个也不是，它不代表什么。所以$z$大的时候，不要把它换算成速度。

不过，可以说成许多次小的多普勒频移。上面那条动量定理的推导，正是一站一站地换人，每一站只用一阶的式子。站数很多，每站的频移乘起来，就是$\frac{a(t_{\text{收}})}{a(t_{\text{发}})}$。站不住的，是只用一个速度、一步走到底。

边界情况：时空要是平直的，两种说法可以都对。[宇宙学原理与 FLRW 度规](lesson:physics.general-relativity.flrw-metric)的误区里有一个例子，${k<0}$，${a=\sqrt{-k}\,ct}$。

它是平直的时空换了坐标，有一个惯性系盖住两头，光源在里面有真正的速度$v$。代进多普勒的式子，得到的${1+z}$和$a$之比相同。不过$v$仍不是退行速度，它总小于$c$，退行速度却可以超过$c$。

### 现在多远，当时多远

光源离我们多远，先要问哪一刻。

::anchor{id="def-comoving-distance"}
在:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}里，今天的:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}取$1$。以我们为原点，共动的光源的:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}是$r$。${\chi=\int_0^r\frac{\dd s}{\sqrt{1-ks^2}}}$叫作它的:term[共动距离]{id="physics.general-relativity.comoving-distance"}（comoving distance），$k$是今天的空间的曲率。它就是光源今天离我们的:term[固有距离]{id="physics.general-relativity.proper-distance"}（proper distance）。

读法：沿途的人约好在今天同时去量，一段段接起来，量到的就是$\chi$。

为什么单给它起名：光源是共动的，$\chi$就一直不变。[宇宙时$t$的固有距离](lesson:physics.general-relativity.flrw-metric#def-distance-at-cosmic-time)是$a(t)\,\chi$，会随$t$变。所以拿$\chi$给星系编排远近最方便。

边界情况：$\chi$和$r$不是一回事。${k=0}$时两者相等。${k>0}$时，$\chi$比$r$大。${k<0}$时，$\chi$比$r$小。

::anchor{id="thm-light-distance"}
**定理（由红移求共动距离）**　条件和:term[宇宙学红移]{id="physics.general-relativity.cosmological-redshift"}的定理相同，光在今天$t_0$收到，今天的$a$取$1$。又设从$t_{\text{发}}$到$t_0$，$a$对$t$的导数连续，并且处处大于零，所以$a$一直在增大。则光源的共动距离${\chi=\int_{t_{\text{发}}}^{t_0}\frac{c\,\dd t}{a(t)}=c\int_0^z\frac{\dd z'}{H(z')}}$，其中$H(z')$是红移为$z'$的光发出那一刻的:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}。

:::proof
**证明**：前一个等号，就是数波峰时光走的那个式子。$a$一直在增大，所以可以换用${1+z'=\frac1{a(t)}}$作变量。两边微分，

$$
\dd z'=-\frac{\dot a}{a^2}\,\dd t=-\frac Ha\,\dd t ,
$$

所以${\frac{\dd t}a=-\frac{\dd z'}H}$。从发光到今天，$z'$由$z$降到$0$。把上下限对调，负号就消掉了。
:::

读法：光每走一小段${c\,\dd t}$，这一小段后来又跟着宇宙变长，到今天是$\frac{c\,\dd t}a$。把今天的长度全加起来，就是今天的距离。

开头的谜就这样解开了。光在自己身边，任何时候都以$c$前进，没有走得更快。是它身后走过的路，在它走开以后还一直在长。

所以，同一个星系至少有三个「多远」。

- 今天离我们多远：$\chi$。
- 发光时离我们多远：${a(t_{\text{发}})\,\chi=\frac\chi{1+z}}$。
- 光走了多久，乘上$c$：${c\,(t_0-t_{\text{发}})}$。

一直在膨胀的宇宙里，三个数有固定的大小次序。路上$a$总在$\frac1{1+z}$和$1$之间。所以每一小段路，后来都变长了，又都不到${1+z}$倍。于是发光时的距离最短，今天的距离最长，光走的时间乘$c$夹在中间。

$z$很小时，三个数都约是$\frac{cz}{H_0}$，不必分。

### 由亮度定的距离

上面的距离，没有人真能去量。天文学家手里有的是一点亮光。

一盏灯每秒发出的能量是知道的，看上去越暗，就离得越远。平直、不变的空间里，距离$D$处的球面有$4\pi D^2$大，光平摊在上面。把这条关系倒过来，就可以当距离的定义。

::anchor{id="def-luminosity-distance"}
设光源朝各个方向发光一样强，光在路上不被吸收、不被散射。跟着光源的人量到，它每单位时间发出的能量是$L$，叫作:term[光度]{id="physics.astrophysics.luminosity"}（luminosity）。我们收到的:term[能流]{id="physics.oscillations-waves.energy-flux"}（energy flux）是$F$，也就是每单位时间、每单位正对着光的面积收到的能量，两者都把各种波长全算上。则${D_L=\sqrt{\frac L{4\pi F}}}$叫作它的:term[光度距离]{id="physics.general-relativity.luminosity-distance"}（luminosity distance）。

读法：它有多暗，就像放在平直、不变的空间里$D_L$那么远处一样暗。

为什么这样定义：$F$量得到，$L$能由光源的种类估出来。两者一除，$D_L$就到手，不用先知道$a(t)$。

反例：探照灯只朝一边发光，隔着尘埃看的星又被挡掉一些。照这个式子算，得到的都不是它的光度距离。

::anchor{id="thm-luminosity-distance"}
**定理（光度距离和红移）**　在:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}里，光源和我们都是共动的，满足光度距离定义里的条件和:term[宇宙学红移]{id="physics.general-relativity.cosmological-redshift"}定理的条件，光在今天收到。以我们为原点，光源的:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}是$r$，今天的$a$取$1$。则${D_L=(1+z)\,r}$。${k=0}$时，$r$就是:term[共动距离]{id="physics.general-relativity.comoving-distance"}$\chi$。

:::proof
**证明思路**：三件事合起来。

- 光摊在一层球面上。以光源为心，今天这层球面的:term[面积半径]{id="physics.general-relativity.areal-radius"}（areal radius）是${a(t_0)\,r=r}$，面积是$4\pi r^2$。
- 每一小包光，能量只剩$\frac1{1+z}$，由动量定理。
- 每一小包光，原来在$\delta t$里发出，现在要$(1+z)\,\delta t$才收完，由数波峰的办法。

所以

$$
F=\frac L{4\pi r^2\,(1+z)^2} ,
$$

和定义一比，就得到${D_L=(1+z)\,r}$。
:::

细致的推导见第 6 题。

读法：远处的灯比「照距离算」的还要暗，多除了两个${1+z}$。一个是因为每一份光变弱了，一个是因为光来得稀了。用:term[光子]{id="physics.quantum-mechanics.photon"}（photon）来说，就是每个能量变小，每秒到的个数也变少。

球面多大，由$r$定，不由$\chi$定。${k>0}$的空间里，同样远的球面比平直的小，灯看着反而亮些。

### 由张角定的距离

换一种办法。一样东西的大小知道了，看上去越小，就离得越远。

[宇宙学原理与 FLRW 度规](lesson:physics.general-relativity.flrw-metric)第 4 题算过，横在视线上、张角为$\delta$的东西，大小是$a(t_{\text{发}})\,r\,\delta$。张角在发光那一刻就定下了，因为光沿半径走，方向一路不变。

::anchor{id="def-angular-diameter-distance"}
光源横着量的大小是$\ell$，由它身边的人在发光时量。我们看它，张角是$\delta$，用弧度计，${\delta\ll1}$。则${D_A=\frac\ell\delta}$叫作它的:term[角直径距离]{id="physics.general-relativity.angular-diameter-distance"}（angular diameter distance）。

读法：它看着有多大，就像放在平直、不变的空间里$D_A$那么远处一样大。

为什么这样定义：在那样的空间里，大小就是距离乘上张角。张角量得到，大小能由光源的种类估出来，相除就得到距离。

边界情况：大小要用发光时的。早期宇宙里一片跟着膨胀的斑，今天已经大得多，拿今天的大小去除，得到的就不是$D_A$。

::anchor{id="thm-angular-diameter-distance"}
**定理（角直径距离和红移）**　在:term[FLRW 度规]{id="physics.general-relativity.flrw-metric"}里，光源和我们都是共动的，满足:term[宇宙学红移]{id="physics.general-relativity.cosmological-redshift"}定理的条件，光在今天收到。以我们为原点，光源的:term[共动坐标]{id="physics.general-relativity.comoving-coordinates"}是$r$，今天的$a$取$1$。则${D_A=\frac r{1+z}}$。光源又满足:term[光度距离]{id="physics.general-relativity.luminosity-distance"}定义里的条件时，${D_L=(1+z)^2D_A}$。

证明只要一步：${\ell=a(t_{\text{发}})\,r\,\delta}$，而${a(t_{\text{发}})=\frac1{1+z}}$。

读法：${k=0}$时，$D_A$正好等于发光那一刻的:term[固有距离]{id="physics.general-relativity.proper-distance"}。东西看着多大，由光出发时它离我们多远来定，后来退到哪里都不相干。

所以同一个星系，按亮度算和按大小算，会差出$(1+z)^2$倍。${z=14.18}$时，这是两百多倍。两个数都没有错，问的不是一件事。

$z$变大时，$r$越来越大，除数${1+z}$也越来越大。谁长得快，要看$a(t)$。很多宇宙里，$D_A$先变大，后来反而变小，几何图像的第二张图就是一例。这意味着什么，见第 3 题。

把几种「多远」排在一起，都设$a$一直在增大。

| 哪一种 | 谁来量，怎样量 | 哪一刻 | ${k=0}$时 |
| --- | --- | --- | --- |
| 今天的固有距离 | 沿途共动的人同时接力 | 今天 | $\chi$ |
| 发光时的固有距离 | 沿途共动的人同时接力 | 发光时 | $\frac\chi{1+z}$ |
| 光走的时间乘$c$ | 两头各看一次:term[宇宙时]{id="physics.general-relativity.cosmic-time"} | 从发光到今天 | 夹在上面两个之间 |
| 光度距离 | 我们量能流，:term[光度]{id="physics.astrophysics.luminosity"}要另外知道 | 今天收到时 | $(1+z)\,\chi$ |
| 角直径距离 | 我们量张角，大小要另外知道 | 今天收到时 | $\frac\chi{1+z}$ |

前三种里，前两种谁也没法真去量，第三种要先知道$a(t)$才算得出。真能量的是后两种，再由它们反推$a(t)$。

### 离得不太远时

$z$比$1$小得多，又没有小到可以只留一阶时，$a(t)$不必全知道，知道今天变得多快、变快还是变慢就够了。

::anchor{id="def-deceleration-parameter"}
${q_0=-\frac{\ddot a\,a}{\dot a^2}}$，右边取今天的值，叫作减速参数（deceleration parameter）。$a$是:term[尺度因子]{id="physics.general-relativity.cosmic-scale-factor"}，点表示对:term[宇宙时]{id="physics.general-relativity.cosmic-time"}求导，今天的$\dot a$不为零。

读法：${q_0>0}$，今天的膨胀在变慢。${q_0<0}$，在变快。${q_0=0}$，这一刻不快不慢。

为什么带负号：起名的年代，大家以为膨胀当然在变慢，负号使这个数是正的。除以$\dot a^2$再乘$a$，是为了约掉单位，也约掉「今天的$a$取多少」这条规定。

::anchor{id="thm-second-order-distance"}
**定理（二阶式子）**　条件和${D_L=(1+z)\,r}$的定理相同，$a(t)$在今天附近有连续的三阶导数，:term[哈勃常数]{id="physics.general-relativity.hubble-constant"}${H_0>0}$，减速参数是$q_0$。则$z$从正的一边趋于$0$时，:term[光度距离]{id="physics.general-relativity.luminosity-distance"}${D_L=\frac c{H_0}\bigl[z+\frac12(1-q_0)\,z^2\bigr]}$，只差$z^3$量级的项。

:::proof
**证明**：令${x=H_0(t_0-t)}$，由泰勒公式（Taylor's formula），

$$
a=1-x-\tfrac12q_0x^2+\cdots .
$$

取倒数，${1+z=\frac1a}$，得

$$
z=x+\bigl(1+\tfrac12q_0\bigr)x^2+\cdots ,\qquad
x=z-\bigl(1+\tfrac12q_0\bigr)z^2+\cdots .
$$

再求:term[共动距离]{id="physics.general-relativity.comoving-distance"}：

$$
\chi=\int\frac{c\,\dd t}a=\frac c{H_0}\bigl(x+\tfrac12x^2+\cdots\bigr)
=\frac c{H_0}\bigl[z-\tfrac12(1+q_0)z^2+\cdots\bigr] .
$$

$r$和$\chi$只差$k\chi^3$量级的一项，这里不用管。乘上${1+z}$，$z^2$前面的系数是${1-\frac12(1+q_0)=\frac12(1-q_0)}$。
:::

读法：画$D_L$随$z$变的线，第一项只看今天的快慢，是一条直线。加速还是减速，藏在第二项里，要看线离开直线时弯得多厉害。

把$H_0$取定，只看$z$足够小的地方。$q_0$越小，$D_L$越大。所以同样的$z$、同样的灯，膨胀在加速的宇宙里，看着比在减速的宇宙里更暗。$k$要到第三阶才露面，混不进来。

不要只看线往哪边弯。${q_0=0}$时，方括号里$z^2$前面的系数是$\frac12$，线已经向上弯。就拿这条线当标尺。

系数比$\frac12$大，线在原点附近高过它，今天的膨胀在变快。系数比$\frac12$小，线在那里低过它，今天的膨胀在变慢。

例 1 的宇宙一直在减速，${q_0=\frac12}$，系数是$\frac14$。它的线照样向上弯，见几何图像第二张图里「光度距离」那一条。

这就给出一个办法：找许多:term[光度]{id="physics.astrophysics.luminosity"}相同的灯，量它们的$z$和亮度，看线弯了多少。再和${q_0=0}$的那条比，是高还是低。用什么灯、看到了什么，见[宇宙的膨胀历史](lesson:physics.general-relativity.cosmic-expansion-history)。

边界情况：$z$到了$1$，这个式子就不准了。下面例 1 的宇宙里，它在${z=0.1}$处只偏千分之一，在${z=1}$处偏了约百分之七。这时要回到积分去算。

## 几何图像

![横轴是共动距离，越往上越晚，高度是 c dt / a 加起来的数。左边一条竖直的粗线标着「我们」，右边一条标着「星系」。两条互相平行的强调色斜线，都是 45 度，从星系的线出发，往左上走到我们的线。三条水平的细线从下到上标着 a = 1/2、a = 3/4、a = 1，今天。星系的线上，两条斜线的起点隔开一小段，标着「发出的间隔，钟走 1 份」。我们的线上，终点隔开同样高的一段，标着「收到的间隔，钟走 2 份」。](light-lines.svg)

横轴是:term[共动距离]{id="physics.general-relativity.comoving-distance"}，星系不动，所以它的线竖直。高度不是$t$，是把$\frac{c\,\dd t}a$加起来的数。这样一画，光走的线都成了$45^\circ$的直线。

相邻的两个波峰，因此是两条平行线，在两头隔开同样的高度。可是同样的高度，$a$越大，合的时间越长。这里$a$从$\frac12$变到$1$，我们的钟走过的就是发光处的两倍。图上的间隔画得极大，间隔取得足够小时，两倍才是准的。

![横轴是红移 z，从 0 到 5。竖轴的单位是亿光年，从 0 到 250。四条曲线都从原点出发。最高的一条标着「光度距离」，很快冲出画面。第二条强调色，标着「今天的距离」，一直在升，越来越平。第三条标着「光走的时间乘 c」，也越来越平。最低的一条标着「发光时的距离，也是角直径距离」，先升后降。z = 1 处有一条竖直的虚线，和四条曲线的交点从上到下标着 164、82、60、41。](distances.svg)

例 1 的那个宇宙里，几种「多远」随$z$怎样变。在原点附近，四条线贴在一起。$z$到了$1$，最大的已经是最小的四倍。最低的一条先升后降。

## 例题

### 例 1　四篇报道，四个数

一个星系的红移是$1$。四篇报道都写了它离我们多远，按亿光年计，依次是

$$
41,\qquad 60,\qquad 82,\qquad 164 .
$$

谁写错了？设空间平直，${k=0}$，${a(t)=\bigl(\frac t{t_0}\bigr)^{2/3}}$，$t_0$是今天。取${H_0=70\,\mathrm{km/(s\cdot Mpc)}}$，于是${\frac c{H_0}\approx139.7}$亿光年。

**为什么想到这么做**：$a(t)$已经给定，今天的距离只要算一个积分。再由${1+z}$，就换成发光时的距离和:term[光度距离]{id="physics.general-relativity.luminosity-distance"}。光走的时间直接由$a(t)$读出来。

这个$a(t)$只是拿来当例子。它为什么合理、什么时候合理，见[弗里德曼方程](lesson:physics.general-relativity.friedmann-equations)和[宇宙的膨胀历史](lesson:physics.general-relativity.cosmic-expansion-history)。

**推导**：先求:term[哈勃参数]{id="physics.general-relativity.hubble-parameter"}。${\frac{\dot a}a=\frac2{3t}}$，所以${t_0=\frac2{3H_0}}$。又因为${t\propto a^{3/2}}$，所以${H=H_0\,(1+z)^{3/2}}$。

今天的距离，用:term[共动距离]{id="physics.general-relativity.comoving-distance"}的积分：

$$
\chi=\frac c{H_0}\int_0^z\frac{\dd z'}{(1+z')^{3/2}}=\frac{2c}{H_0}\Bigl(1-\frac1{\sqrt{1+z}}\Bigr) .
$$

${z=1}$时，括号里是$0.2929$，所以${\chi=0.5858\times139.7\approx82}$亿光年。

- 发光时的距离：${\frac\chi{1+z}\approx41}$亿光年。
- 光走的时间：发光时${t=2^{-3/2}\,t_0}$，所以走了${t_0\,(1-2^{-3/2})}$。${t_0\approx93.1}$亿年，得约$60$亿年。
- 光度距离：${(1+z)\,\chi\approx164}$亿光年。
- :term[角直径距离]{id="physics.general-relativity.angular-diameter-distance"}：空间平直，和发光时的距离相同，也是$41$亿光年。

谁也没有写错。$82$说的是今天，$41$说的是光出发的时候。$60$说的是光走了多少年，$164$说的是它有多暗。四篇都少写了一句：说的是哪一种。

报道里最常见的是光走的时间，写成「离我们六十亿光年」，读者就会当成今天的距离。

换一个$a(t)$，四个数都会变。只写$z$，才是量到什么说什么。

### 例 2　三百多亿光年从哪里来

回到开头的星系，${z=14.18}$。先用例 1 的宇宙，求它今天多远、光走了多少年。再说明，为什么光走过的路，会比它走的时间乘$c$还长。

**为什么想到这么做**：例 1 的式子只要换一个$z$。可是只得到两个数，还看不出差别是怎样攒起来的。把光走的路切成一段一段，看每一段后来变成多长，就看出来了。

**推导**：${\frac{2c}{H_0}\approx279.4}$亿光年，${1+z=15.18}$，所以

$$
\chi=279.4\Bigl(1-\frac1{\sqrt{15.18}}\Bigr)\approx208\text{ 亿光年}.
$$

发光时${t=15.18^{-3/2}\,t_0\approx1.57}$亿年，光走了${93.1-1.6\approx92}$亿年。

现在只看头一亿年，$t$由$1.57$亿年到$2.57$亿年。这期间，$\sqrt a$由$0.2567$变到$0.3024$。${\int\frac{c\,\dd t}a=\frac{2c}{H_0}\sqrt a}$，所以这一段到今天是

$$
279.4\times(0.3024-0.2567)\approx13\text{ 亿光年}.
$$

光在这一亿年里，只走了一亿光年。可是那时$a$还很小，走过的路后来跟着变长，今天是十三亿光年。最后一亿年走的一亿光年，还来不及变，今天仍约是一亿光年。

一段段加起来，$92$亿年走出了$208$亿光年，平均每走一光年，今天合两光年多。光始终没有超过$c$。

真的宇宙膨胀得不一样。取今天的能量里三成是物质、七成归:term[宇宙学常数]{id="physics.general-relativity.cosmological-constant"}（cosmological constant），$H_0$仍取$70$，空间仍取平直的。数值积分得，它今天离我们约$330$亿光年，光走了约$132$亿年。发光时，它离我们约$22$亿光年。

这几个参数都是取整的，差一点，得数也差百分之几。算法见[弗里德曼方程](lesson:physics.general-relativity.friedmann-equations)。

所以「看到一百三十多亿年前的星系」是对的，「它在一百三十多亿光年以外」就不对了。今天它在三百多亿光年外，光出发时却只有二十几亿光年。

## 常见误区

- 「${z=\frac vc}$，所以${z=1}$的星系以光速离去。」这个式子只在${z\ll1}$时可用。照例 2 末尾的参数算，${z=1}$的星系，今天的:term[退行速度]{id="physics.general-relativity.recession-velocity"}约是$0.77c$，发光时约是$0.68c$。狭义相对论的式子给出$0.6c$，也不是其中任何一个。
- 「宇宙约$138$亿岁，所以看得见的最远的东西在$138$亿光年以外。」$138$亿光年是年龄乘光速。早早出发的光，走过的路后来长了许多。照例 2 末尾的参数算，今天看得见的东西，最远的今天约在$460$亿光年以外。
