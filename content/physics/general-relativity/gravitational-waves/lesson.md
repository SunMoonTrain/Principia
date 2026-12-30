---
id: physics.general-relativity.gravitational-waves
title: |
  引力波
goal: |
  会求引力波的两种偏振，并说明它怎样使一圈自由粒子伸缩、干涉仪怎样量出它。
prerequisites: [physics.general-relativity.linearized-gravity, physics.optics.michelson-interferometer]
minutes: 117
summary: |
  弱引力波有两种偏振，横着一伸一缩，由光走来回的时间量出。
status: reviewed
---

## 这一节要回答的问题

2015 年 9 月 14 日，一列:term[引力波]{id="physics.general-relativity.gravitational-wave"}（gravitational wave）穿过地球。激光干涉引力波天文台（Laser Interferometer Gravitational-Wave Observatory，LIGO）的两条臂各长四千米。那一刻，两臂的长度差变了约$4\times10^{-18}$米，是质子直径的几百分之一。

可是引力波伸缩的是空间本身。尺子会不会跟着伸，光的波长会不会跟着变？要是样样都一起变，又怎么量得出来？

## 讲解

### 真空里的波动方程

源在很远的地方。到了这里，周围是真空（vacuum），场也弱得很。弱场怎样算，[线性化引力](lesson:physics.general-relativity.linearized-gravity)那一节已经备好了。记号照旧：

$$
g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu},\qquad |h_{\mu\nu}|\ll1,\qquad \bar h_{\mu\nu}=h_{\mu\nu}-\tfrac12\eta_{\mu\nu}h .
$$

这里的$h_{\mu\nu}$是${g_{\mu\nu}-\eta_{\mu\nu}}$。后面说的:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}（strain）取它的反号，让正数表示距离变长。

取${\Lambda=0}$，只留一次项，坐标取在引力的:term[洛伦茨规范]{id="physics.general-relativity.lorenz-gauge-gravity"}（Lorenz gauge）下，也就是${\partial^\mu\bar h_{\mu\nu}=0}$。真空里${T_{\mu\nu}=0}$，[线性化的场方程](lesson:physics.general-relativity.linearized-gravity#thm-linearized-equation)就成了

$$
\Box\bar h_{\mu\nu}=0,\qquad \Box=\frac1{c^2}\frac{\partial^2}{\partial t^2}-\nabla^2 .
$$

这是速度为$c$的波动方程（wave equation），十个分量各有一条。

波从一处发出，走远了。在一小块地方看，波阵面（wavefront）几乎是平的，见[平面波与球面波](lesson:physics.oscillations-waves.waves-in-3d)第 7 题。让$z$轴指着波走的方向。这时十个分量都只随一个数变：

$$
u=ct-z .
$$

拿$f(u)$代进去。${\partial_0f=f'}$，${\partial_3f=-f'}$，求两次导，两份正好抵消，${\Box f=0}$。$f$是什么形状都行。取成余弦，就是[平面简谐波](lesson:physics.oscillations-waves.waves-in-3d#thm-plane-wave)。

### 哪些起伏是真的

方程有解，不等于真有波。$h_{\mu\nu}$里混着坐标的份。

设想一片平直的时空，什么也没有。有人偏要把坐标格子改成会抖的，把$z$换成${z'=z+F(ct-z)}$，$F$是很小的起伏。用新坐标去写，$h_{\mu\nu}$就不是零，它也以$c$朝前跑。

可是没有哪只钟、哪把尺会觉察到什么。抖的只是格子。

分得清两者的，是黎曼曲率张量（Riemann curvature tensor）。坐标怎样挪，线性化的黎曼张量都不变。[线性化引力](lesson:physics.general-relativity.linearized-gravity)第 5 题还证过，真空里它自己也满足波动方程，${\Box R_{\rho\sigma\mu\nu}=0}$。所以拿它来定义。

::anchor{id="def-gravitational-wave"}
:term[时空的弯曲]{id="physics.general-relativity.spacetime-curvature"}（spacetime curvature）有了起伏，在真空里以光速$c$传开，这种起伏叫作:term[引力波]{id="physics.general-relativity.gravitational-wave"}（gravitational wave）。弱场里最简单的一种，是平面引力波（plane gravitational wave）：在一片真空里取得到坐标，使${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${|h_{\mu\nu}|\ll1}$，各个$h_{\mu\nu}$只随${u=ct-z}$变，而线性化的黎曼张量不处处为零。它朝$+z$方向走。

读法：传过来的是弯曲，不是坐标格子的抖动。

为什么要写黎曼张量不处处为零：不写，那片抖着格子的平直时空也算有波了。

边界情况：

- 静止的地球外面也有弯曲，可是它不随时间变，没有什么在传。它不是波。
- 月亮从头顶走过，潮汐也跟着变。这是近处的场随着源在挪，和源的远近关系很大，也不叫波。要离源比波长远得多，起伏才成了自己往前走的波。
- 真的引力波一路上穿过星系，背景不是平直的。只看一小片，就可以把背景当作平直的。

### 横向无迹规范

十个分量里，有多少是真的？分两步去掉假的。

第一步，用上:term[洛伦茨规范]{id="physics.general-relativity.lorenz-gauge-gravity"}。${\partial^\mu\bar h_{\mu\nu}=0}$写开，是${\partial_0\bar h_{0\nu}-\partial_3\bar h_{3\nu}=0}$。各分量只随$u$变，所以$\bar h_{0\nu}$和$\bar h_{3\nu}$的导数之和是零。波到来以前它们都是零，于是

$$
\bar h_{3\nu}=-\bar h_{0\nu},\qquad \nu=0,1,2,3 .
$$

四个等式，十个数剩下六个。

第二步，用上剩余的自由。洛伦茨规范没有把坐标定死。[规范选得到](lesson:physics.general-relativity.linearized-gravity#thm-lorenz-reachable)那条定理后面说过，还可以再作一次:term[规范变换]{id="physics.general-relativity.gravity-gauge-transformation"}（gauge transformation）。只要${\Box\xi_\nu=0}$，$\xi_\nu$又同样够小，洛伦茨规范照样成立。

只随$u$变的$\xi_\nu$正好都满足${\Box\xi_\nu=0}$。这样的函数有四个，可以随意挑，又能去掉四个数。六个剩下两个。

::anchor{id="thm-tt-gauge"}
**定理（:term[横向无迹规范]{id="physics.general-relativity.transverse-traceless-gauge"}，transverse–traceless gauge）**　设一片真空里${\Lambda=0}$，${g_{\mu\nu}=\eta_{\mu\nu}+h_{\mu\nu}}$，${|h_{\mu\nu}|\ll1}$，只算到一次项，$h_{\mu\nu}$处在引力的洛伦茨规范下，光滑，只随${u=ct-z}$变，在长度$\ell$上显出变化，波到来以前全是零，整列波的长度远小于$\frac\ell{|h_{\mu\nu}|}$。则可以取只随$u$变的$\xi_\mu$作规范变换，使新的$h'_{\mu\nu}$仍处在洛伦茨规范下，并且${h'_{0\mu}=h'_{3\mu}=0}$，${h'_{11}+h'_{22}=0}$。剩下的是${h'_{11}=-h'_{22}=\frac12(h_{11}-h_{22})}$和${h'_{12}=h_{12}}$。带$0$、$3$的分量全是零、迹也是零的规范，叫作横向无迹规范。

:::proof
**证明思路**：$\xi_\mu$只随$u$变时，规范变换把$\bar h_{\mu\nu}$的几个分量改成

$$
\begin{aligned}
\bar h'_{01}&=\bar h_{01}-\xi_1' ,\qquad \bar h'_{02}=\bar h_{02}-\xi_2' ,\\
\bar h'_{00}&=\bar h_{00}-(\xi_0'-\xi_3') ,\\
\bar h'_{11}+\bar h'_{22}&=\bar h_{11}+\bar h_{22}-2(\xi_0'+\xi_3') ,
\end{aligned}
$$

右边$\xi$上的撇号是对$u$求导。四个$\xi'$各自挑好，就使左边全是零。

别的带$0$、$3$的分量，由第一步的四个等式，也跟着是零。这时迹是零，$h'_{\mu\nu}$和$\bar h'_{\mu\nu}$就没有分别。完整的计算见第 5 题。
:::

读法：「横向」是说，沿时间、沿波前进的方向，一个分量也不剩。「无迹」是说，$x$、$y$两个方向一正一负，加起来是零。

整列波的长度为什么有限制？$\xi_\mu$是把$\bar h_{\mu\nu}$沿$u$积分得来的。波太长，它就可能积得太大，不合乎规范变换「够小」的条件。:term[引力波]{id="physics.general-relativity.gravitational-wave"}的$|h_{\mu\nu}|$只有$10^{-21}$上下，连着起伏$10^{18}$次也不要紧。

这个条件够用，却不是非要不可。一列波要是一直按正弦起伏，$\bar h_{\mu\nu}$一正一负，积起来互相抵消，$\xi_\mu$就始终够小，多长都行。这样的波没有「到来以前」，可是平均是零，第一步的四个等式照样成立。

剩下的两个数，第二步其实没有碰过。横着的分量要变，得靠$\xi_\mu$对$x$或$y$求导。例如$h_{11}$要添上的是${-2\,\partial_1\xi_1}$。可是$\xi_\mu$只随$u$变，这些导数都是零。

定理里为什么写成$h_{11}$、$h_{22}$之差的一半，见第 5 题（2）。

这两个数，换坐标也消不掉。照线性化黎曼张量的式子，${R^1{}_{010}=\frac12\partial_0^2h_{11}}$，${R^2{}_{010}=\frac12\partial_0^2h_{12}}$。黎曼张量不随规范变，所以它们的二阶导数只要不是零，就是真的弯曲。

边界情况：条件里的真空不能省。有物质的地方，$\bar h_{00}$就去不掉，见第 5 题（4）。

### 应变

往下都用:term[横向无迹规范]{id="physics.general-relativity.transverse-traceless-gauge"}，撇号不再写。

$x$方向上隔开$\dd x$的两点，距离的平方是${-g_{11}\,\dd x^2=(1-h_{11})\,\dd x^2}$。$h_{11}$是正的，距离反而变短。这个负号是号差（signature）带来的。说「伸长」时总带一个负号，容易弄错，所以换一个记号。

::anchor{id="def-gw-strain"}
设朝$+z$走的弱平面:term[引力波]{id="physics.general-relativity.gravitational-wave"}取了横向无迹规范，${h_{\mu\nu}=g_{\mu\nu}-\eta_{\mu\nu}}$。${H_{ij}=-h_{ij}}$（$i$、$j$取$1$、$2$）叫作它的:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}（strain）。它对称，迹是零，所以只有两个独立的数：${h_+=H_{11}=-H_{22}}$，${h_\times=H_{12}=H_{21}}$，都只随${u=ct-z}$变。

读法：$h_+$是正的，就是$x$方向变长、$y$方向变短。

线元写出来是

$$
\dd s^2=c^2\,\dd t^2-(1+h_+)\,\dd x^2-(1-h_+)\,\dd y^2-2h_\times\,\dd x\,\dd y-\dd z^2 .
$$

拿$x$方向的一对粒子核一遍。同一$t$时，它们的距离是${\sqrt{1+h_+}\,\dd x\approx(1+\frac12h_+)\,\dd x}$。$h_+$为正，确实变长。变长的比例是$h_+$的一半，因为:term[度规]{id="physics.general-relativity.spacetime-metric"}（metric）管的是距离的平方。

应变没有单位。2015 年的那一列，最大时约$10^{-21}$。

::anchor{id="def-gw-polarization"}
朝$+z$走的弱平面引力波，在横向无迹规范里${h_\times=0}$的，叫作加号偏振（plus polarization）；${h_+=0}$的，叫作叉号偏振（cross polarization）。它们是:term[引力波的偏振]{id="physics.general-relativity.gravitational-wave-polarization"}（polarization of gravitational waves）的两种。弱场里方程是线性的，任何这样的波都是两种之和。

读法：一列波要写两条曲线才说得全，一条是$h_+(u)$，一条是$h_\times(u)$。

为什么这样分：两份各自独立，互不牵扯。它们的名字，来自一圈粒子伸缩的样子，后面就看得到。

边界情况：「加号」「叉号」是相对$x$、$y$轴说的。把轴转一转，同一列波的两份就重新分配，见第 6 题。

### 松手的粒子不动

一列:term[引力波]{id="physics.general-relativity.gravitational-wave"}经过，飘在空中的粒子会怎样？

::anchor{id="thm-free-particles-tt"}
**定理（自由粒子的坐标不变）**　设时空的线元是${\dd s^2=c^2\dd t^2-(1+h_+)\dd x^2-(1-h_+)\dd y^2-2h_\times\dd x\,\dd y-\dd z^2}$，$h_+$、$h_\times$很小，只随${u=ct-z}$变，波到来以前是零。一个粒子只受引力，合乎:term[测地线假设]{id="physics.general-relativity.geodesic-principle"}（geodesic principle）的条件，波到来以前在这套坐标里静止。则它的$x$、$y$、$z$一直不变，它的钟的读数就是$t$。这样的两个粒子，只有$x$坐标不同，相差$L$，同一$t$时隔开的:term[固有距离]{id="physics.general-relativity.proper-distance"}（proper distance）准到一次项是${(1+\frac12h_+)L}$；只有$y$坐标不同的，是${(1-\frac12h_+)L}$；只有$z$坐标不同的，一直是$L$。

:::proof
**证明**：粒子静止时，测地线方程（geodesic equation）里只碰到$\Gamma^\mu_{00}$，

$$
\Gamma^\mu_{00}=\tfrac12g^{\mu\lambda}\bigl(2\,\partial_0g_{\lambda0}-\partial_\lambda g_{00}\bigr) .
$$

${g_{00}=1}$，${g_{0i}=0}$，都是常数，所以$\Gamma^\mu_{00}$全是零。于是「坐标不变、${\tau=t}$」是一条测地线。它在波到来以前，和粒子的位置、速度都相同。[初值定下测地线](lesson:math.differential-geometry.geodesics-on-manifolds#thm-geodesic-ivp)，粒子走的就是它。

固有距离是$\sqrt{-g_{ij}\,\dd x^i\,\dd x^j}$沿连线加起来。沿$x$、沿$y$的连线上，$u$处处相同，被积的数是常数，展开到一次项就是要证的。沿$z$的那一项系数是$1$。
:::

读法：标签一动不动，尺量出来的距离却在变。

[固有距离](lesson:physics.general-relativity.spacetime-metric#def-proper-distance)原来是在:term[静态坐标]{id="physics.general-relativity.static-spacetime"}（static coordinates）里说的，这里的:term[度规]{id="physics.general-relativity.spacetime-metric"}随$t$变。好在${g_{00}=1}$，${g_{0i}=0}$。每一处静止的钟都照$t$走，相邻两处$t$相同，在当地看来就是同时。所以同一$t$时，仍可以用短尺一段段接过去。

坐标不动，不等于没有事。换一样谁都赖不掉的读数来看：让光走一个来回，用一只钟计时。

两个粒子沿$x$隔开$L$，$L$远小于波长。光满足${\dd s^2=0}$，所以${c\,\dd t=\sqrt{1+h_+}\,\dd x}$。这一趟很快，$h_+$还来不及变，来回用的时间就是

$$
T=\frac{2L}c\Bigl(1+\tfrac12h_+\Bigr) .
$$

这是一只钟量出的数，换哪套坐标都一样。它随$h_+$变，可见真的有事发生。

那么坐标为什么不变？因为这套格子就钉在自由粒子身上。粒子到哪里，格子跟到哪里。变的是格子之间的距离。

边界情况：

- 粒子要是由弹簧连着，或者是一把硬尺的一部分，就不只受引力，坐标会变。
- 波到来以前，粒子在这套坐标里要是已经在动，$\Gamma^\mu_{00}$以外的分量也要用上。波经过时，它的速度一般会变。
- $L$和波长差不多大时，光还在路上，$h_+$就变了。上面的$T$要改成沿路一点点加。

### 一圈粒子

在$xy$平面里摆一圈粒子，圆心也放一个，半径$\ell$远小于波长。方向$\varphi$上的那一个，离圆心${\dd x=\ell\cos\varphi}$，${\dd y=\ell\sin\varphi}$。代进线元，距离的平方是

$$
\ell^2\bigl[1+h_+(\cos^2\varphi-\sin^2\varphi)+2h_\times\sin\varphi\cos\varphi\bigr] .
$$

用倍角公式，再开方。

::anchor{id="thm-ring-deformation"}
**定理（一圈自由粒子怎样变形）**　弱平面:term[引力波]{id="physics.general-relativity.gravitational-wave"}朝$+z$走，:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}是$h_+$、$h_\times$。$xy$平面里有一圈只受引力的粒子，圆心处还有一个，波到来以前它们都静止，圆的半径$\ell$远小于波长。则准到应变的一次项，方向$\varphi$（从$x$轴朝$y$轴量）上的粒子，到圆心的:term[固有距离]{id="physics.general-relativity.proper-distance"}变了${\delta\ell=\frac12\ell\,(h_+\cos2\varphi+h_\times\sin2\varphi)}$。整圈成了一个椭圆，围的面积不变。

:::proof
**证明**：第一句刚刚算过。再看形状。用尺去量各个粒子的位置，记作$(X,Y)$，原来的坐标是$(x,y)$。取

$$
X=x+\tfrac12(h_+x+h_\times y),\qquad Y=y+\tfrac12(h_\times x-h_+y) .
$$

任意两个粒子的坐标差是$\dd x$、$\dd y$，由上式算出的${\dd X^2+\dd Y^2}$，准到一次项就是线元给的距离平方。所以$(X,Y)$确实是用尺画出来的样子。

它是$(x,y)$的线性变换，把圆变成椭圆。面积乘上行列式（determinant）${1-\frac14(h_+^2+h_\times^2)}$，只差二次项。
:::

读法：一个方向伸长多少，和它垂直的方向就缩短多少。

由这个式子，还能读出几件事：

- 只有$h_+$时，伸缩最厉害的是$x$、$y$两个方向，像一个加号。${\varphi=45^\circ}$的方向上不伸不缩。
- 只有$h_\times$时，最厉害的是${\varphi=\pm45^\circ}$的方向，像一个叉号。样子和加号的一样，只是整个转了$45^\circ$。
- $\varphi$加上$180^\circ$，什么都不变。

末一条值得记住。旁白：:term[电磁波]{id="physics.electromagnetism.em-wave"}（electromagnetic wave）的:term[偏振]{id="physics.electromagnetism.wave-polarization"}（polarization）由电场的方向说。电场是一支箭，转$180^\circ$就反了，转满$360^\circ$才复原，两种偏振相差$90^\circ$。引力波的「箭」有两头，转$180^\circ$就复原，两种:term[偏振]{id="physics.general-relativity.gravitational-wave-polarization"}只差$45^\circ$。

### 和潮汐对一遍

换一套说法再算一次。圆心处的粒子带着一间小舱，舱里的人用尺和钟，看别的粒子怎样动。这就是:term[测地偏离方程]{id="physics.general-relativity.geodesic-deviation-equation"}（geodesic deviation equation）管的事：

$$
\ddot\xi^i=-c^2R^i{}_{0j0}\,\xi^j ,
$$

见[潮汐就是曲率](lesson:physics.general-relativity.geodesic-deviation#thm-tidal-riemann)的 (1)。那条定理的 (2) 只管:term[静态]{id="physics.general-relativity.static-spacetime"}的场，这里不能用。

(1) 要一组沿路平行、和自己内积为负一的基。取坐标轴的方向作基，和它只差:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}的一次项。黎曼张量本身已经是一次的，所以差别不计。照前面的分量和${H_{ij}=-h_{ij}}$，

$$
c^2R^i{}_{0j0}=\tfrac12\ddot h_{ij}=-\tfrac12\ddot H_{ij},\qquad
\ddot\xi^i=\tfrac12\ddot H_{ij}\,\xi^j .
$$

右边的$\xi^j$用起初的值就够了。积分两次，得${\delta\xi^i=\frac12H_{ij}\xi^j}$，正是一圈粒子的式子。拿$x$方向的一对核正负号。$h_+$为正时，$\delta\xi^1$和$\xi^1$同号，距离变长，对得上。

所以:term[引力波]{id="physics.general-relativity.gravitational-wave"}送来的，就是一阵起伏的:term[潮汐力]{id="physics.general-relativity.tidal-force"}（tidal force）。

它和月亮的潮汐有一点不同。球形天体旁边，一圈小球竖直方向拉长 2 份，水平方向压扁 1 份。引力波来时，伸长和压扁是$1$比$1$。

不同在哪里？真空里${R_{\mu\nu}=0}$，见[真空场方程的条件](lesson:physics.general-relativity.einstein-field-equations#def-vacuum-equations)。所以三个方向的$R^i{}_{0i0}$加起来是零。

天体旁边，三个方向都有份，是拉长 2 份、压扁 1 份、再压扁 1 份。引力波沿自己前进的方向不伸也不缩，账就只能在横着的两个方向上抵平。

### 光怎样量出它

回到开头。LIGO 每条臂末端的镜子用细丝吊着，每秒摆不到一次。:term[引力波]{id="physics.general-relativity.gravitational-wave"}每秒起伏一两百次，细丝来不及去拉。所以在水平方向上，镜子就像松了手的粒子。

先看最简单的情形：波从正上方来，$x$、$y$轴沿两条臂，只有$h_+$。光在两条臂里各走一个来回，用的时间差

$$
\Delta T=\frac{2L}c\Bigl(1+\tfrac12h_+\Bigr)-\frac{2L}c\Bigl(1-\tfrac12h_+\Bigr)=\frac{2h_+L}c .
$$

一条臂长了$\frac12h_+L$，另一条短了$\frac12h_+L$，两臂相差$h_+L$。[迈克耳孙干涉仪](lesson:physics.optics.michelson-interferometer#thm-michelson-opd)（Michelson interferometer）的光程差（optical path difference）是臂长差的两倍，就是$2h_+L$，和$c\,\Delta T$正好一样。

那么「光的波长也跟着变」呢？这话没有错。波来的时候，已经在臂里的光，波峰之间的距离确实和臂按同样的比例拉长。

可是要比的不是臂里装得下几个波。激光器一直在按自己的钟发出新的波峰，每秒发多少个，引力波管不着。每个波峰在当地都以$c$走，路长了，就回来得晚。探测器比的，是两臂送回来的波峰谁先谁后。

只走一个来回的话，臂里的旧光也留不住。一个来回只要$27$微秒。2015 年那列波最强时，周期约$7$毫秒，是它的二百五十倍。$h_+$还没有变多少，旧光就走光了，臂里装的都是新发出的光。

那把尺呢？尺由原子连成，原子之间的力管着它的长短。一米长的钢尺，自己颤一下不到千分之一秒，比引力波快得多。波刚要拉长它，它就弹回来了，几乎不伸长。

所以量得出来，靠的是两样东西：镜子是自由的，光走的快慢处处是$c$。这么小的差别怎样从光强里读出来，见[迈克耳孙干涉仪](lesson:physics.optics.michelson-interferometer)第 7 题。

那道题说，光在臂里来回约三百趟才出来。前面有两句话，一句说$h_+$来不及变，一句说旧光很快走光。它们都只对一个来回说，现在要重新想过。

一趟是$27$微秒，三百趟是$8$毫秒，比那一刻的周期还长。这段时间里，$h_+$先正后负，已经变了一轮。旧光也还留在臂里，跟着臂一伸一缩。

可是量得出来的理由没有变。前面比的，本来就是波峰回来的先后，和臂里装着旧光还是新光没有关系。每个波峰一路上都以$c$走，路上花了多久，照样算得出来。

趟数多了，时间差要沿路加起来。光在臂里一共待了$T_{\text s}$，两臂的时间差是

$$
\int_{t-T_{\text s}}^{t}h_+(t')\,\dd t' .
$$

$T_{\text s}$远小于周期时，它约是$h_+T_{\text s}$，趟数加倍，信号也加倍。波按正弦起伏时，$T_{\text s}$长到一整个周期，正的一半和负的一半就互相抵消了。

真的仪器里，光不是走满三百趟一起出来，是每一趟漏出一点。各份待的时间不同，不会抵得干净。可是道理一样：频率高到周期和$8$毫秒差不多，信号就要打折扣。

所以臂不能无限折叠下去，光待的时间有个限度。在这段时间里，臂越长，光碰镜子的次数越少，镜子自己的抖动混进来的也越少。臂还得真的造长。

### 波带着能量

伸缩这么小，它有没有力气？1950 年代，这样的波带不带能量，大家还在争。有人怀疑，它只是坐标的起伏，什么也推不动。

费曼（Richard Feynman）1957 年在一次会上讲过一个设想。一根硬棍上套着两个珠子，可以滑，稍微有点摩擦。棍子和波前进的方向垂直，顺着一个伸缩的方向放。

波来了，棍子被原子之间的力撑着，长短几乎不变。珠子却想照自由粒子的样子，一会儿离远，一会儿靠近。珠子就在棍子上来回磨，磨出热来。

热是能量，原则上温度计就量得出，换哪套坐标都赖不掉。棍子和珠子起初都静止，又没有别的东西来推，这份能量只能是波给的。

边界情况：摩擦一点也没有，珠子只是滑来滑去，不发热。摩擦大到珠子滑不动，也磨不出热。

波给了多少？难就难在「这里有多少」问不出答案。[弯曲时空中的能量-动量张量](lesson:physics.general-relativity.stress-energy-curved)第 8 题说过，引力自己的能量没有当地的密度。

平常的波，一处的能量由一阶导数的平方算。可是取一间自由下落的小舱，舱心处的:term[度规]{id="physics.general-relativity.spacetime-metric"}就和平直的一样，一阶导数也是零。照这样算，那一处的能量就成了零。舱里剩下的只有潮汐，舱越小它越弱。

一处可以这样抹掉，好几个波长宽的一片却不行。没有哪套坐标，能使度规的一阶导数在整列波里处处是零。要是处处是零，$\Gamma$就处处是零，黎曼张量也处处是零，那里就没有波了。对几个波长取平均，得到的数才有意义。

::anchor{id="thm-gw-flux"}
**定理（能流的式子）**　真空里，背景平直，一列弱平面:term[引力波]{id="physics.general-relativity.gravitational-wave"}取:term[横向无迹规范]{id="physics.general-relativity.transverse-traceless-gauge"}，:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}是$h_+$、$h_\times$，波长远小于这片地方的长宽。则单位时间里垂直穿过单位面积的能量，也就是能流（energy flux），是${F=\frac{c^3}{16\pi G}\,\bigl\langle\dot h_+^2+\dot h_\times^2\bigr\rangle}$，点表示对$t$求导，尖括号表示对几个波长（或几个周期）取平均。

读法：能量看应变变得多快，两种:term[偏振]{id="physics.general-relativity.gravitational-wave-polarization"}各算各的，再加起来。

这是定理，这里不证。能量在应变里是二次的，而[线性化引力](lesson:physics.general-relativity.linearized-gravity)一开头就把二次项丢掉了。要推出它，得把:term[场方程]{id="physics.general-relativity.einstein-field-equations"}（field equations）算到二次项，再说清平均怎样取。

它的样子倒不奇怪。平常的波，能流也是正比于振动速度的平方。系数的单位也对得上：$\frac{c^3}G$是每秒若干千克，乘上$\dot h^2$的每二次方秒，就是瓦每平方米。

系数大得吓人：${\frac{c^3}{16\pi G}\approx8.0\times10^{33}\ \mathrm{kg/s}}$。应变再小，波送来的能量也不小，见例 2。

边界情况：应变停在一个不变的数上，不管多大，能流都是零。不变的$h_+$和$h_\times$，把坐标轴重新拉伸一下就消掉了，那里没有弯曲。

### 三个频段

探测器挑频率，就像收音机。

地面上的干涉仪听几十到上千赫。再低就听不见了。地面总在抖，附近的空气一流动，引力也跟着变，这些都盖过了信号。

要听毫赫的，得离开地面。计划中的激光干涉空间天线（Laser Interferometer Space Antenna，LISA）是三艘飞船，互相隔开二百五十万千米，跟在地球后面绕太阳转。每艘里面都飘着只受引力的金属块，当作镜子用。毫赫的波，波长约三亿千米，是臂长的一百多倍，所以这么长的臂也还算「远小于波长」。

更低的，一个周期就是几年、十几年，得用散在银河系里的天体当仪器。:term[脉冲星]{id="physics.astrophysics.pulsar"}（pulsar）的脉冲准得像钟。波经过时，脉冲有的早到，有的晚到。2023 年 6 月，几个国际团队同时报告，他们在纳赫频段看到了这种波的证据。

谁会发出这些波、发多少，见[引力波的产生与双星并合](lesson:physics.general-relativity.gravitational-wave-sources)。

## 几何图像

![两排图，每排五幅，依次是一个周期里的五个时刻，标着 0、四分之一、二分之一、四分之三、一个周期。每幅都是十二个小圆点连成的一圈。上排标着加号偏振：先是圆，然后横着拉长、竖着压扁，再回到圆，然后竖着拉长、横着压扁，最后又回到圆。下排标着叉号偏振：先是圆，然后沿右上到左下的方向拉长，再回到圆，然后沿左上到右下的方向拉长，最后又回到圆。拉长和压扁的几幅里，虚线画出原来的圆。](rings.svg)

$x$轴朝右，$y$轴朝上，波朝着读者射来。长轴和短轴一个长了三成，一个短了三成，这是夸大了的。真的:term[引力波]{id="physics.general-relativity.gravitational-wave"}，只变$10^{-21}$上下。

下排每一幅，都是上排那一幅转过$45^\circ$的样子。每排第二幅和第四幅，长轴和短轴正好对调。

![左右两幅俯视图，画的是同一台干涉仪。激光从左边射到分束器上，分成两路，一路朝右，一路朝上，各由一面镜子反射回来，再到下面的探测器。左图标着「应变为正的一刻」：右边的镜子在虚线外侧，沿 x 的臂变长；上面的镜子在虚线内侧，沿 y 的臂变短。右图标着「半个周期以后」：右边的镜子在虚线内侧，沿 x 的臂变短；上面的镜子在虚线外侧，沿 y 的臂变长。](interferometer.svg)

波也是朝着读者射来的，只有:term[加号偏振]{id="physics.general-relativity.gravitational-wave-polarization"}。虚线是镜子原来的地方，挪动夸大了许多倍。图上的位置是用尺从分束器（beam splitter）量出的，照坐标说，镜子一直没有动。

真的 LIGO 在每条臂靠近分束器的一头还有一面镜子，好让光反复来回，图里没有画。

## 例题

### 例 1　正对着双星的一圈粒子

两颗星互相绕着转，我们正好对着它们的轨道面。这样收到的:term[引力波]{id="physics.general-relativity.gravitational-wave"}，两种:term[偏振]{id="physics.general-relativity.gravitational-wave-polarization"}一样强，步调差四分之一个周期。为什么是这样，归[引力波的产生与双星并合](lesson:physics.general-relativity.gravitational-wave-sources)，这里当已知：

$$
h_+=A\cos\omega t,\qquad h_\times=A\sin\omega t,\qquad A=1.0\times10^{-21} .
$$

$xy$平面里有一圈自由粒子，半径$1$米。

(1) ${t=0}$和四分之一个周期以后，这一圈各是什么样子？

(2) 这中间和以后，它怎样变？

(3) 盯住其中一个粒子，它怎样走？

**为什么想到这么做**：一圈的样子，全在$\delta\ell$随$\varphi$怎样变里。把两份合成一个余弦，就看得出长轴指着哪里。

**推导**：(1) ${t=0}$时只有$h_+$。横着的半径长了${\frac12A\times1\ \mathrm m=5\times10^{-22}\ \mathrm m}$，竖着的短了一样多。四分之一周期以后只有$h_\times$，长轴转到了${\varphi=45^\circ}$，长短不变。

(2) 合起来，

$$
\delta\ell=\tfrac12\ell A(\cos\omega t\cos2\varphi+\sin\omega t\sin2\varphi)=\tfrac12\ell A\cos(2\varphi-\omega t) .
$$

任何时刻都是同一个椭圆。长轴在${\varphi=\frac12\omega t}$处，匀速转动，角速度是$\frac12\omega$。波过一个周期，长轴转过$180^\circ$，椭圆恰好复原。

(3) 起初在$(x,y)$处的粒子，挪开

$$
\delta X=\tfrac12A(x\cos\omega t+y\sin\omega t),\qquad \delta Y=\tfrac12A(x\sin\omega t-y\cos\omega t) .
$$

平方相加是$\frac14A^2\ell^2$，不随时间变。所以每个粒子都在自己的地方画小圆，半径$5\times10^{-22}$米，波过一个周期画一圈。

椭圆在转，粒子却没有绕着大圈转。好比体育场里的人浪，浪绕场跑，人只在自己的座位上起落。这种两份一样强、差四分之一周期的波，叫作圆偏振（circular polarization）的波。

### 例 2　比月光还亮一点的引力波

2015 年 9 月 14 日的那列波，后来编号 GW150914。它最强的时候，LIGO 读出的:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}约$1.0\times10^{-21}$，频率约$150$赫。

(1) 按一种:term[偏振]{id="physics.general-relativity.gravitational-wave-polarization"}、正弦的起伏来算，那一刻的能流是多少？和满月照到地面的光（约$3\times10^{-3}$瓦每平方米）比一比。

(2) 真的能流比这个数大还是小？

(3) 声音要有这样的能流，空气会来回动多少？取空气的密度$1.2\ \mathrm{kg/m^3}$，声速$343\ \mathrm{m/s}$。

声波（sound wave）的能流当已知，是${\frac12\rho v\,\omega^2a^2}$。其中$\rho$是空气的密度，$v$是声速，$a$是振幅。它是这样来的：每立方米空气的动能和压缩的能量，平均起来一共是${\frac12\rho\,\omega^2a^2}$，以声速送过去。

**为什么想到这么做**：能流的式子要的是$\dot h$。正弦的起伏，$\dot h$的振幅是$\omega h$，平方的平均是一半。

**推导**：(1) ${\omega=2\pi\times150\ \mathrm{s^{-1}}\approx942\ \mathrm{s^{-1}}}$。

$$
F=\frac{c^3}{16\pi G}\cdot\tfrac12\omega^2h^2\approx8.03\times10^{33}\times\tfrac12\times(942\times1.0\times10^{-21})^2\ \mathrm{W/m^2}\approx3.6\times10^{-3}\ \mathrm{W/m^2} .
$$

和满月的光差不多，还稍强一点。

(2) 不会更小。干涉仪读出的，是两种偏振各乘一个数再相加，两个数的平方和不超过$1$，这里当已知。所以${h_+^2+h_\times^2}$不会小于读数的平方。波斜着射来，或者带着读不到的那种偏振，真的能流就可能大出几倍。

(3) 由${\frac12\rho v\,\omega^2a^2=3.6\times10^{-3}\ \mathrm{W/m^2}}$，

$$
a=\frac1{942}\sqrt{\frac{2\times3.6\times10^{-3}}{1.2\times343}}\ \mathrm m\approx4.4\times10^{-6}\ \mathrm m .
$$

这样响的声音约$96$分贝（decibel），像站在开着的割草机旁边。

一样的能流，空气来回动几微米，相隔一米的两个自由粒子却只挪开$5\times10^{-22}$米。时空像一块硬得出奇的东西，要费极大的能量，才让它弯一点点。那一刻，全世界的人身上都有月光那么强的波穿过去，却没有一个人觉察到。

## 常见误区

- 「:term[引力波]{id="physics.general-relativity.gravitational-wave"}来了，把镜子推开。」没有东西推它。用自由粒子的坐标说，镜子不动，用尺从分束器量，它却在挪，这是潮汐。两种说法算出的光的来回时间相同。
- 「引力波往前走，就在前进的方向上一伸一缩。」那是声波的样子。弱的引力波是横的，伸缩都在和前进方向垂直的平面里。正对着它的来路放一条臂，臂长不变。
- 「:term[应变]{id="physics.general-relativity.gravitational-wave-strain"}只有$10^{-21}$，这列波一定弱得没有什么能量。」应变小，是因为时空硬，不是因为能量少。例 2 的那列波，每平方米送来的功率不比满月的光少。