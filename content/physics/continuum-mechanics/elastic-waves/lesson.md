---
id: physics.continuum-mechanics.elastic-waves
title: |
  弹性波与地核
goal: |
  会由弹性常数求纵波、横波的速度，由两种波到达的时间差定出震中，并由地震波的影区估出地核有多大。
prerequisites: [physics.continuum-mechanics.elastic-constants, physics.oscillations-waves.waves-in-3d, physics.optics.reflection-refraction]
minutes: 111
summary: |
  固体里纵波快、横波慢。由时间差定震中，由影子量地核。
status: reviewed
---

## 这一节要回答的问题

人往地下打得最深的一口井，在俄罗斯的科拉半岛，深 12.3 公里。到地心的路，它只走了千分之二。

可是书上写着，地下 2890 公里处有一条界线。上面是石头，下面是铁水，各处的高低只差几公里。谁也没有下去看过，这个数是怎样来的？

## 讲解

### 同一块钢，三种声速

工厂里查钢板，用一只贴在表面的小探头。它往里敲一下，听回声。

拿一块 10 厘米厚的大钢块来试。探头正着往里推，回声约 34 微秒回来。换一只探头，贴住表面横着搓，回声约 63 微秒才回来。来回都是 20 厘米，前一种每秒走$5.9$公里，后一种只有$3.2$公里。

再拿一根细长的钢棒，敲它的一头。声音顺着棒走，每秒是$5.1$公里，这是[应变与两个弹性常数](lesson:physics.continuum-mechanics.elastic-constants)第 1 题的$\sqrt{\frac E\rho}$。

同一种钢，凭什么有三种声速？声音要走，得有东西把挪开的一层弹回来。所以要问：每一次，是哪一种形变在往回弹？

先看正着推。取$x$轴朝里，钢块很宽，同一深度的一层一起动。每一点的位移只有$x$方向，大小是$f(x,t)$。

旁边的钢也在被同样地推，谁也没有空地可以鼓出去。所以:term[应变]{id="physics.continuum-mechanics.strain-tensor"}（strain）只有一格不是零，${e_{xx}=\pdv fx}$。由[两个常数的定理](lesson:physics.continuum-mechanics.elastic-constants#thm-two-constants)，

$$
\sigma_{xx}=\lambda e_{xx}+2\mu e_{xx}=(\lambda+2\mu)\pdv fx .
$$

切下一层，厚$\Delta x$，看一平方米。它的质量是$\rho\,\Delta x$，受的力是两面:term[应力]{id="physics.continuum-mechanics.stress-tensor"}（stress）的差。两边除以$\Delta x$，再让它趋于零，

$$
\rho\,\pdv{^2f}{t^2}=\pdv{\sigma_{xx}}x=(\lambda+2\mu)\pdv{^2f}{x^2} .
$$

这正是[弦的波动方程](lesson:physics.oscillations-waves.wave-equation#def-wave-equation)（wave equation）那一条，只换了常数。波速是$\sqrt{\frac{\lambda+2\mu}\rho}$。

再看横着搓。位移只有$y$方向，大小是$g(x,t)$。每一层都没有变厚，只是一层对一层错开，直角歪掉了$\pdv gx$。由:term[剪切模量]{id="physics.continuum-mechanics.shear-modulus"}（shear modulus）的意思，${\sigma_{yx}=\mu\pdv gx}$，所以

$$
\rho\,\pdv{^2g}{t^2}=\mu\,\pdv{^2g}{x^2} .
$$

波速是$\sqrt{\frac\mu\rho}$。

代进钢的数：${\rho=7850}$千克每立方米，${\lambda+2\mu=266}$吉帕，${\mu=79.3}$吉帕。算出来是每秒$5.8$公里和$3.2$公里。和探头量到的$5.9$、$3.2$几乎一样。

细棒那一次，也是顺着走的方向推，为什么慢一些？因为棒的四周空着。推它一下，它短了，也往旁边鼓了一点。有路可让，就好推一些，管事的是:term[杨氏模量]{id="physics.continuum-mechanics.youngs-modulus"}（Young's modulus）$E$，204 吉帕。

大钢块里，横着不能缩也不能鼓，要硬得多，管事的是${\lambda+2\mu}$。[斯科普里小学的橡皮垫](lesson:physics.continuum-mechanics.elastic-constants)（第 4 题）夹了钢板以后，换上的也是同一个模量。

所以差别只在横着让不让。分界是波长：波长比棒的粗细大得多，棒来得及往旁边让，用$E$。波长比物体的粗细小得多，中间的料让不开，用${\lambda+2\mu}$。

### 朝哪边都行的方程

上面让每一层整齐地动。地震从一点往四面八方传，不会这样规矩。要一条不挑样子的方程。

::anchor{id="thm-elastic-wave-equation"}
**定理（弹性波的方程）**　设固体处处一样、没有方向，密度是$\rho$，:term[拉梅常数]{id="physics.continuum-mechanics.lame-constants"}（Lamé constants）是$\lambda$、$\mu$。它原来静止，$\boldsymbol\xi(\vb r,t)$是离开原来位置的位移，有连续的二阶偏导数。设:term[应变]{id="physics.continuum-mechanics.strain-tensor"}很小，各点的速度远小于波速，多出来的:term[应力]{id="physics.continuum-mechanics.stress-tensor"}是应变的一次式，体积力只有重力，每立方米的重量当作不变，只保留$\boldsymbol\xi$的一次项。则${\rho\pdv{^2\boldsymbol\xi}{t^2}=(\lambda+\mu)\nabla(\divg\boldsymbol\xi)+\mu\lap\boldsymbol\xi}$。

:::proof
**证明**：从[连续介质的运动方程](lesson:physics.continuum-mechanics.stress-tensor#thm-equation-of-motion)出发，${\rho\frac{\mathrm D\vb v}{\mathrm Dt}=\divg\sigma+\rho\vb g}$。没有波的时候，原来的应力正好抵住重力。两种情形相减，重力消掉，$\sigma$只剩下多出来的那一份。

速度是${\vb v=\pdv{\boldsymbol\xi}t}$。跟着走的加速度，比站着看多出$(\vb v\cdot\nabla)\vb v$，它是二次项，丢掉。左边就是$\rho\pdv{^2\boldsymbol\xi}{t^2}$。

右边第$i$个分量，把${\sigma_{ij}=\lambda e_{kk}\delta_{ij}+2\mu e_{ij}}$代进去。这里${e_{kk}=\divg\boldsymbol\xi}$，

$$
\sum_j\pdv{\sigma_{ij}}{x_j}=\lambda\pdv{}{x_i}(\divg\boldsymbol\xi)+\mu\sum_j\pdv{}{x_j}\Bigl(\pdv{\xi_i}{x_j}+\pdv{\xi_j}{x_i}\Bigr) .
$$

括号里的第一项给出$\lap\xi_i$。第二项交换两次求导的次序，给出$\pdv{}{x_i}(\divg\boldsymbol\xi)$，并进前面的$\lambda$。
:::

读法：一块料加速，靠两种回弹。一种看各处胀缩得不一样，一种看它和四周的平均差多少。

拿钢块对一下。位移只有$x$方向，只随$x$变，右边就是${(\lambda+\mu)\pdv{^2f}{x^2}+\mu\pdv{^2f}{x^2}}$，正是前面的那一条。

丢掉的有多小：$(\vb v\cdot\nabla)\vb v$和留下的加速度相比，大约是地面的速度比波速。很强的地震，地面每秒动 1 米，波每秒走 3 公里，只差几千分之一。

还丢了一样。一处胀开，那里每立方米就轻一点，重力没有完全抵消。这一份和留下的相比，约是$\frac g{\omega v}$，$\omega$是角频率，$v$是波速。

1 秒抖一次的波，只有万分之三。几分钟才抖一次的，就要另外算上。

边界情况：地球不是处处一样的，越往下越硬。只要在一个波长里$\lambda$、$\mu$、$\rho$几乎不变，每一小片上还能照这条方程算。碰到突然变样的界面，就要另外接起来。

### 只有两种走法

平面波（plane wave）写成${\boldsymbol\xi=\vb A\cos(\omega t-\vb k\cdot\vb r)}$，$\vb A$是一个常矢量，波矢（wave vector）$\vb k$指着走的方向。$\vb A$可以斜着吗，比如和走的方向成$45^\circ$？

::anchor{id="thm-two-waves"}
**定理（两种平面波）**　设固体处处一样、没有方向，:term[体积模量]{id="physics.oscillations-waves.bulk-modulus"}（bulk modulus）${K>0}$，:term[剪切模量]{id="physics.continuum-mechanics.shear-modulus"}${\mu>0}$，$\vb A$、$\vb k$都不为零，${\omega>0}$，记${k=|\vb k|}$。则${\boldsymbol\xi=\vb A\cos(\omega t-\vb k\cdot\vb r)}$满足弹性波的方程，当且仅当它是下面两种之一：$\vb A$平行于$\vb k$，${\frac\omega k=\sqrt{\frac{\lambda+2\mu}\rho}}$；或者$\vb A$垂直于$\vb k$，${\frac\omega k=\sqrt{\frac\mu\rho}}$。

:::proof
**证明**：记${\theta=\omega t-\vb k\cdot\vb r}$，则${\nabla\theta=-\vb k}$。逐项求导：

$$
\divg\boldsymbol\xi=(\vb A\cdot\vb k)\sin\theta,\qquad\nabla(\divg\boldsymbol\xi)=-(\vb A\cdot\vb k)\,\vb k\cos\theta,\qquad\lap\boldsymbol\xi=-k^2\vb A\cos\theta .
$$

代进方程，约去$-\cos\theta$，再移项，

$$
(\rho\omega^2-\mu k^2)\,\vb A=(\lambda+\mu)(\vb A\cdot\vb k)\,\vb k .
$$

${\lambda+\mu=K+\frac13\mu}$，是正的。分两种情形看。

$\vb A$垂直于$\vb k$时，右边是零。$\vb A$不是零，所以${\rho\omega^2=\mu k^2}$。

$\vb A$不垂直于$\vb k$时，右边不是零，而且沿着$\vb k$。左边沿着$\vb A$，所以两者平行。这时${(\vb A\cdot\vb k)\vb k=k^2\vb A}$，代回去得${\rho\omega^2=(\lambda+2\mu)k^2}$。倒过来代，两种都满足。
:::

读法：斜着振动的平面波，没有一个速度配得上它。它会拆成顺着的、横着的两份，各跑各的。

::anchor{id="def-p-s-waves"}
没有方向的固体里，每一点沿着传播方向来回振动的弹性波，叫作:term[P 波]{id="physics.continuum-mechanics.p-wave"}（P wave），波速是${v_{\mathrm P}=\sqrt{\frac{\lambda+2\mu}\rho}=\sqrt{\frac{K+\frac43\mu}\rho}}$。每一点垂直于传播方向振动的弹性波，叫作:term[S 波]{id="physics.continuum-mechanics.s-wave"}（S wave），波速是${v_{\mathrm S}=\sqrt{\frac\mu\rho}}$。

读法：P 波是固体里的纵波（longitudinal wave），S 波是固体里的横波（transverse wave）。P 是「第一个到」（primary），S 是「第二个到」（secondary）。

为什么由到达的先后起名：地震学家先在记录上看见两阵抖动，一先一后。后来才弄清它们是什么波。

边界情况：流体的${\mu=0}$。S 波不走，P 波的速度剩下$\sqrt{\frac K\rho}$，就是普通的声音。[声波](lesson:physics.oscillations-waves.sound-waves)那一节说过固体里还能传横波，那句话在这里算出来了。

地震从一点往外传，不是平面波，也不是一个频率。凭什么远处看见的是一先一后两阵，不是糊成一片？

::anchor{id="thm-div-curl-waves"}
**定理（胀缩和转动各跑各的）**　设$\boldsymbol\xi$满足弹性波的方程，有连续的三阶偏导数。则体积胀缩的比例$\divg\boldsymbol\xi$满足波速为$\sqrt{\frac{\lambda+2\mu}\rho}$的波动方程，旋度（curl）$\curl\boldsymbol\xi$的每个分量满足波速为$\sqrt{\frac\mu\rho}$的波动方程。

:::proof
**证明**：对方程两边取散度（divergence）。${\divg\nabla=\lap}$，右边是${(\lambda+\mu)\lap(\divg\boldsymbol\xi)+\mu\lap(\divg\boldsymbol\xi)}$，合起来是$\lambda+2\mu$倍。

再取旋度。[梯度的旋度是零](lesson:math.vector-calculus.vector-identities#thm-two-zeros)，右边只剩$\mu\lap(\curl\boldsymbol\xi)$。
:::

读法：断层猛地一错，周围又挤又拧，前头的石头被推，后头的被拉。胀缩的一份先跑到远处，拧的一份跟在后面。

会不会有一种固体，拧的一份反而先到？

::anchor{id="thm-p-first"}
**定理（P 波总是先到）**　没有方向的固体，只要${K>0}$，${\mu>0}$，就有${\frac{v_{\mathrm P}}{v_{\mathrm S}}=\sqrt{\frac K\mu+\frac43}>\sqrt{\frac43}\approx1.15}$。

读法：不论什么材料，P 波至少快一成半。${K>0}$、${\mu>0}$不是随便加的条件，[站得住的材料](lesson:physics.continuum-mechanics.elastic-constants#thm-poisson-range)都这样。

### 差几秒，就是多远

地震仪上先来一阵小抖动，过一会儿来一阵大的。两阵之间差的时间，就能当尺子。

::anchor{id="def-epicenter"}
地震开始的地方叫作震源（focus），它正上方的地面叫作震中（epicenter）。

读法：震源在地下，震中在地图上。人在地面上，先定得出的是震中。

边界情况：大地震的断层能一路裂开几百公里。震中只标最先裂开的那一处，不一定是晃得最凶的地方。

设震中离台站$D$。:term[P 波]{id="physics.continuum-mechanics.p-wave"}要走$\frac D{v_{\mathrm P}}$，:term[S 波]{id="physics.continuum-mechanics.s-wave"}要走$\frac D{v_{\mathrm S}}$。两个时间一减，就能解出$D$。

::anchor{id="thm-sp-distance"}
**定理（时间差定远近）**　设震源就在地面附近，两种波沿同一条直路走到台站，一路上的速度各是常数$v_{\mathrm P}$、$v_{\mathrm S}$，${v_{\mathrm P}>v_{\mathrm S}}$。S 波比 P 波晚到$\Delta t$，则震中离台站${D=\frac{v_{\mathrm P}v_{\mathrm S}}{v_{\mathrm P}-v_{\mathrm S}}\,\Delta t}$。

读法：晚到的秒数，乘一个只由石头定的数，就是远近。

地壳（crust）里的石头，每秒大约是 6 公里和$3.5$公里，乘的数是每秒$8.4$公里。日本的大森房吉由许多次地震的记录归纳出一条：秒数乘$7.42$，就是公里数。他说一千公里以内都能用。两个数差得不多，各地的石头本来就不一样。

不必知道地震几点钟发生，也不必和别的台站对表。自己一只钟，掐两个时刻就够了。

光凭时间差，一个台站只知道多远，震中在一个圆上。两个台站，两个圆，一般交在两点。第三个台站挑出其中一点，见例 1。

地震预警也靠这个先后。离震中最近的台站一收到 P 波，就用无线电喊话。无线电的速度是 S 波的八万多倍，远处的人能抢出几秒到几十秒。

边界情况：远过一千公里，路就不能当作直的，速度也越深越快。这时要查一张表，哪个距离上两种波各走几分钟。表是由许多次已经知道地点的地震攒出来的。

### 到了界面，一种变出两种

往地球深处走，波会碰到界面。光碰到水面，一部分反射，一部分折射。弹性波多一样花样：来的是一种，走的可以是两种。

为什么非要两种？界面两边粘在一起，位移要接得上，受的力也要对得上。一束斜着来的:term[P 波]{id="physics.continuum-mechanics.p-wave"}，在它走的那个竖直面里，位移有两个分量，力也有两个分量，一共四个条件。

只靠一列反射的 P 波、一列折射的 P 波，只有两个大小可以调，不够。再添两列:term[S 波]{id="physics.continuum-mechanics.s-wave"}，四个未知数对四个条件，才凑得齐。

::anchor{id="thm-seismic-snell"}
**定理（弹性波的折射）**　设两块没有方向的均匀固体沿一个平面粘牢，一列平面简谐波从一边射来。每一列有传播角度的反射波、折射波，都在入射面里，频率不变，和法线的夹角$\theta$满足${\frac{\sin\theta}v}$等于入射波的那个值，$v$取这一列自己的波速。

:::proof
**证明思路**：界面上每一点、每一时刻，几列波合起来都要接得上。所以它们顺着界面的起伏必须同样疏密，同样快慢。

顺着界面，一列波的波矢分量是$\frac{\omega\sin\theta}v$。$\omega$相同，$\frac{\sin\theta}v$就要相同。这和[折射定律](lesson:physics.optics.reflection-refraction#thm-snell)（Snell's law）里两个直角三角形共用一条斜边，是同一件事。
:::

读法：哪一种波走得慢，哪一种就更贴近法线。

比如石头里 P 波每秒 6 公里，S 波每秒$3.5$公里。P 波以$30^\circ$从下面射到地面，反射的 P 波还是$30^\circ$。反射的 S 波只有$17^\circ$，因为${\frac{3.5}6\sin30^\circ=0.29}$。

边界情况：正着射来，P 波不必变出 S 波，左右一样，没有往哪边搓的道理。算出来的${\sin\theta>1}$时，那一列就走不开，只贴着界面。

另一边是液体时，两边可以顺着界面滑，这条关系照样成立。液体里只有 P 波。可是固体里的 S 波斜着射到液面，仍能在液体里变出 P 波，从对面出去时又能变回 S 波。

几列波各分到多少能量，要解那四个条件，这里不算。

### 地核的影子

现在让波穿过整个地球，连中间的地核（core）也穿过去。先定一把尺：远的地震，不说公里，说角度。

::anchor{id="def-shadow-zone"}
从地心看，震中和台站之间张开的角，叫作震中距（epicentral distance）。地核使得没有反射过、没有变过种类的:term[P 波]{id="physics.continuum-mechanics.p-wave"}（或:term[S 波]{id="physics.continuum-mechanics.s-wave"}）几乎收不到的那一段震中距，叫作这种波的:term[影区]{id="physics.continuum-mechanics.shadow-zone"}（shadow zone）。

读法：站在影区里的台站，几乎等不到直接来的那一下，收到的多半是绕路来的。

为什么用角度：地球差不多是球，波走多久几乎只看这个角。一次地震换到别处，表还能接着用。

边界情况：影区不是什么都收不到。反射过的、半路变过种类的、贴着地面走的，照样会来。

先用最粗的模型：波速在地核外面处处一样，波走直线。画一条擦着地核过去的弦，它的中点离地心最近，那个距离正好是地核的半径。

::anchor{id="thm-shadow-chord"}
**定理（影子从哪里起，直线的估计）**　设地球是半径$R$的球，中间有一个同心的地核，半径是$r_{\mathrm c}$。震源在地面，地核外面的波速处处一样。则没有碰过地核的直接波，最远到震中距$\Delta$，${\cos\frac\Delta2=\frac{r_{\mathrm c}}R}$。

读法：影子的边有多远，和地核有多大，知道一个就知道另一个。地核越大，影子来得越早。

地核半径 3480 公里，地球半径 6371 公里，比是$0.546$，${\Delta=114^\circ}$。比$114^\circ$远的地方，直线都要穿过地核。

S 波到了这里就断了。它是搓着走的，外核（outer core），也就是地核靠外的一大层，一搓就流，不会弹回来。[简谐波](lesson:physics.oscillations-waves.harmonic-waves)第 8 题由此推出外核是液体。所以 S 波的影子一直黑到正对面。

P 波不一样，液体也传 P 波。它进得去，也出得来，怎么还会有影子？

因为它在边上拐了弯。包着地核的石头叫地幔（mantle），在它的底部，P 波每秒走$13.7$公里。进了地核，忽然只有$8.1$公里。钻进去的波更贴近法线，出来时再拐一次，都朝背面偏。

左右只差一点点的两条射线，一条擦边过去，一条擦边进去，出来就分得很开。分得多开，拿一个粗模型算：外面每秒 10 公里，地核里每秒 8 公里，波都走直线。

擦边过去的，落在$114^\circ$。擦边进去的，入射角几乎是$90^\circ$，折射角满足${\sin\theta=\frac8{10}}$，约$53^\circ$。它在核里是一条弦，和两头的半径各成$53^\circ$。从地心看，它在核里还要再跨过${180^\circ-2\times53^\circ=74^\circ}$。

一共跨过约$188^\circ$，已经绕过了正对面。瞄得再往里一些，落点就往回退，最近退到$155^\circ$，然后掉头，又往正对面去。$114^\circ$到$155^\circ$没有射线到，就是影子。

一颗透明的玻璃珠也这样。放在太阳底下，中间聚出一个亮点，四周一圈却是暗的。玻璃没有挡光，是把光折走了。

真的射线还是弯的。越往深处波越快，照折射定律，往下走的射线越来越偏离法线，偏到水平，又翻上来。所以它朝地心那一侧鼓出去。走深一些路长，可是快，[第一变分与欧拉-拉格朗日方程](lesson:math.calculus-of-variations.euler-lagrange)例 2 算过这样的路。

弯的射线比弦钻得深，更早碰到地核，影子也就开始得更早。各种书上的影子边对不上，因为有三个不同的数：

- $114^\circ$：波走直线，由弦的几何算出来。
- $98^\circ$：波走弯路。拿 1981 年的一张标准波速表，叫初步参考地球模型（Preliminary Reference Earth Model，PREM），一层一层地算，P 波在这里正好擦过地核。S 波的是$103^\circ$。
- 约$104^\circ$：书上常写的影子边，P 波的影子常写成$104^\circ$到$140^\circ$。波会绕着地核的边溜过去一点，越远越弱，所以记录上没有一刀切的边，这两个数都只是大约。远边照上面的波速表算是$145^\circ$，和$140^\circ$也差几度。

### 从地面往回推

开头的问题是反过来的：影子看得见，地核看不见。

先用直线推。影子从$104^\circ$起，${r_{\mathrm c}=R\cos52^\circ=0.616R}$，约 3920 公里。今天的数是 3480 公里。只凭一个角、一条弦，差了一成多。

差在哪里也说得出。直线钻得不够深，要把它挡在$104^\circ$，只好把地核想大一点。用射线真正开始擦边的$98^\circ$去推，反而更大，约 4180 公里。所以这点差不是量角的毛病，是把弯路当成了直路。

要更准，就把各个距离上的走时排成表，由表倒推每一层的波速，射线怎样弯也就定了。古登堡（Beno Gutenberg）1914 年这样得到地核在 2900 公里深处，和今天的 2890 公里只差 10 公里。

还有一个更直的办法，像敲钢板。:term[P 波]{id="physics.continuum-mechanics.p-wave"}直着下去，碰到地核弹回来，约$8.5$分钟。波速表已经有了，由回声就知道底在哪里。各处的回声早一点、晚一点，就是界线高一点、低一点。

所以谁也没有下去。地震把整个地球敲响，人只在地面上听。

地核里面还有一层。:term[影区]{id="physics.continuum-mechanics.shadow-zone"}里有些 P 波，强得说不过去。1936 年，丹麦的莱曼（Inge Lehmann）说，这是因为地核里面还有一个小核，波在那里跑得更快。

它今天叫内核（inner core），半径约 1220 公里。她凭的是什么，那些波又说不出什么，留给第 8 题。

同样的办法用在别处，见[阻尼振动](lesson:physics.oscillations-waves.damped-oscillations)第 5 题的月震，[费马原理](lesson:physics.optics.fermat-principle)第 3 题的地壳的底。

### 贴着地面走的波

远处来了一次浅地震，图上最大的一阵，常常既不是 P 也不是 S，来得还要晚。

::anchor{id="def-rayleigh-wave"}
沿着固体空着的表面传播，位移在传播方向和垂直于表面的方向合成的面里，并且往深处很快趋于零的弹性波，叫作瑞利波（Rayleigh wave）。

读法：它只占表面下大约一个波长厚的一层，再往下就几乎不动了。

为什么值得单独起名：无边无际的固体里，平面波只有:term[P 波]{id="physics.continuum-mechanics.p-wave"}、:term[S 波]{id="physics.continuum-mechanics.s-wave"}两种。有了一个空着的表面，才多出这一种。1885 年，瑞利（Lord Rayleigh）由上面的方程算出了它。第 6 题来推。

边界情况：流体的:term[剪切模量]{id="physics.continuum-mechanics.shear-modulus"}是零，这种波就没有了。水面上的长浪靠重力压平，不是它。

它为什么走得远还那么大？P 波、S 波往整个地下摊开，摊在球面上。瑞利波只在表面一层里摊开，摊在一个圈上，自然弱得慢。瑞利在那篇论文的末尾就猜，它在地震里大概很要紧，因为越远它越占上风。

贴着地面走的不止它一种。上面的石头软、下面的硬，就还会有一种只横着晃的，勒夫波（Love wave），这里不推。

毁房子的是哪一种，要看远近。离断层近的地方，最凶的往往是 S 波，它横着晃，房子最怕横着晃。离得远，或者底下是厚厚的软土，贴着地面走的波就占上风。它们晃得慢，高楼最容易跟着晃起来。

## 几何图像

![上下两幅钢块的网格图，波都往右走。上图标着 P 波，蓝色箭头是左右方向，竖线有的地方挤密，有的地方拉稀，横线仍是直的。下图标着 S 波，蓝色箭头是上下方向，横线起伏成波浪，竖线仍然竖直、间隔不变。下面写着：同一块钢，抖得一样快，P 波的波长是 S 波的 1.8 倍。](two-waves.svg)

同一块钢里的两种波。上面的:term[P 波]{id="physics.continuum-mechanics.p-wave"}，方格有的变窄、有的变宽，体积在变。下面的:term[S 波]{id="physics.continuum-mechanics.s-wave"}，方格只是歪了，体积没有变。振动都放大了许多。

![两幅地球的剖面图，震源都在顶上，中间颜色深的圆是地核，蓝线是往右半边走的 P 波射线，左半边一样，没有画。左图射线是折线，擦着地核过去的一条到 114°，穿过地核的几条在界面上拐弯，都落在 155° 以外，两者之间的地面涂成橙色，写着影子。右图射线是弯的，朝地心一侧鼓出，擦着地核的一条到 98°，穿过地核的几条落在 145° 以外，中间的橙色一段写着影子。](shadow.svg)

地核怎样投下:term[影区]{id="physics.continuum-mechanics.shadow-zone"}。左图里，外面每秒 10 公里，地核里每秒 8 公里，都当作处处一样，波就走直线，只在界面上拐弯。右图用今天的波速表，一层一层算出来。

橙色的一段没有射线到。两幅图里，都有波穿过地核，影子却照样在。里面的内核没有画。

## 例题

### 例 1　三个台站，一个震中

有三个地震台站，乙在甲的正东 126 公里，丙在甲的东边 252 公里、北边 168 公里。一次地震，:term[S 波]{id="physics.continuum-mechanics.s-wave"}比:term[P 波]{id="physics.continuum-mechanics.p-wave"}晚到的秒数，甲是 25，乙是 20，丙是 15。只有甲的钟是对准的，它收到 P 波是 8 点 10 分 35 秒。

取 P 波每秒$6.0$公里，S 波每秒$3.5$公里，震源当作就在地面。震中在哪里，地震是几点几分发生的？数是设的。

**为什么想到这么做**：时间差不管钟点，直接给出远近。三个远近就是三个圆，震中是它们共同的点。

**推导**：时间差每多一秒，震中就远${\frac{6.0\times3.5}{6.0-3.5}=8.4}$公里。所以震中离甲 210 公里，离乙 168 公里，离丙 126 公里。

取甲为原点，$x$轴朝东，$y$轴朝北，以公里为单位。甲、乙给出

$$
x^2+y^2=210^2,\qquad(x-126)^2+y^2=168^2 .
$$

相减，${252x=210^2-168^2+126^2=2\times126^2}$，${x=126}$，${y=\pm168}$。两个圆交在两点，一个在乙的正北，一个在乙的正南。

丙在$(252,168)$，离它 126 公里的是${(126,168)}$，离另一点有 359 公里。所以震中在甲的东边 126 公里、北边 168 公里。

P 波走到甲，用了${\frac{210}{6.0}=35}$秒。地震是 8 点 10 分整发生的。

三个人各掐一次表，就把一件没有人看见的事，地点和时刻都说清了。真的定震中，圆一般不会正好交在一点，因为石头有软有硬，震源也有深度。台站多一些，再找一个和大家都最合的点，连深度也定得出来。

### 例 2　奥尔德姆的十分之四

1906 年，英国的地质学家奥尔德姆（Richard Dixon Oldham）第一次由地震记录说，地球里有个核。他的理由有一半是这样的。

离震中$120^\circ$的台站，两种波仍然照原来的样子来，没有变慢。他认为，走到那里的波还没有碰到核。所以核的半径不超过地球半径的十分之四左右。

怎样由$120^\circ$得到十分之四？今天的数是$0.546$，他估小了，毛病在哪一步？

**为什么想到这么做**：先当直线，求弦钻到多深。再想射线往哪边弯，这一弯会让核更大还是更小。

**推导**：弦离地心最近的地方，是${R\cos60^\circ=0.5R}$。波要是没有碰到核，核的半径就不超过$0.5R$。

射线朝地心鼓出去，钻得比弦深，离地心就不到$0.5R$。核还要再小一些。小多少，他说得很粗，取了$0.4R$。

这几步都对。毛病在前提。照今天的波速表，直接穿过地幔的:term[P 波]{id="physics.continuum-mechanics.p-wave"}到$98^\circ$为止，:term[S 波]{id="physics.continuum-mechanics.s-wave"}到$103^\circ$为止。在$120^\circ$收到的，不管是哪一种，都已经不是没碰过核的波了。

绕路的办法很多：贴着核边溜过去的，穿过核、半路变过种类的。奥尔德姆自己也写道，$120^\circ$处第二种波的时间不太牢靠。那一带的记录，多半开头就记晚了，他把开头的那一下当作第二种波。那时一共只有十几次地震可以用。

拿对的前提，照他的步子再走一遍。没碰过核的波最远到$98^\circ$，核就不超过${R\cos49^\circ=0.66R}$。这句话是对的，$0.546$确实在它下面。

算法对，输入错，结论就错。可是地核真在那里，他的结论的那一半站住了。

## 常见误区

- 「S 波也能在水里走，只是慢一点。」它在水里走不了。水被搓开以后，没有东西把它拉回来。
- 「越往深处石头越密，所以波越慢。」密度在根号底下的分母里，只看它是这样。可是从地幔顶上到底部，密度变为$1.65$倍，$\lambda+2\mu$变为$4.7$倍。硬得更快，波就更快。
- 「声音在钢里只有一个速度。」细棒里是$\sqrt{\frac E\rho}$，大块里是$\sqrt{\frac{\lambda+2\mu}\rho}$，搓着走是$\sqrt{\frac\mu\rho}$。
- 「有影子，说明地核把波挡住了。」对:term[S 波]{id="physics.continuum-mechanics.s-wave"}是这样。:term[P 波]{id="physics.continuum-mechanics.p-wave"}穿得过去，影子是折出来的。
- 「时间差乘上波速，就是距离。」要乘的是$\frac{v_{\mathrm P}v_{\mathrm S}}{v_{\mathrm P}-v_{\mathrm S}}$，在石头里比两种波速都大。两种波都在往前跑，差距是慢慢拉开的。
