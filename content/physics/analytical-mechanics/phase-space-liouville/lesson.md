---
id: physics.analytical-mechanics.phase-space-liouville
title: |
  相空间与刘维尔定理
goal: |
  会在相空间里画出轨道，并用刘维尔定理说明相空间的体积守恒。
prerequisites: [physics.analytical-mechanics.hamiltons-equations, math.vector-calculus.curl-divergence, math.linear-algebra.determinant]
minutes: 60
summary: |
  哈密顿系统的状态在相空间里流动，任何一块区域的体积都不变。
status: reviewed
---

## 这一节要回答的问题

加速器里有一束质子，有点粗，也有点散。有的偏左，有的偏右。有的正往左飘，有的正往右飘。

沿途可以摆上一串磁铁，把偏开的质子推回来。磁铁摆几块、摆在哪里、调多强，都随你。

磁铁足够多，调得足够好，能不能把这束质子变得又细又齐，要多细有多细，要多齐有多齐？

## 讲解

### 相空间与相轨道

先看例子。一维谐振子（harmonic oscillator）的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}（Hamiltonian）是${H=\frac{p^2}{2m}+\frac12kq^2}$。它每一时刻的状态，是$(q,p)$平面上的一点。

$H$不显含时间，[所以守恒](lesson:physics.analytical-mechanics.hamiltons-equations#thm-hamiltonian-conservation)。这一点始终留在曲线

$$
\frac{p^2}{2m}+\frac12kq^2=E
$$

上。这是一个椭圆，横向的半轴是$\sqrt{2E/k}$，竖向的半轴是$\sqrt{2mE}$。

:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}（Hamilton's canonical equations）给出${\dot q=\frac{p}{m}}$。上半平面里${p>0}$，点向右走。以$q$为横轴、$p$为纵轴，它就沿椭圆顺时针转。

::anchor{id="def-phase-space"}
$n$个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}（degrees of freedom）的系统，以$q_1,\dots,q_n,p_1,\dots,p_n$为坐标的$2n$维空间叫作:term[相空间]{id="physics.analytical-mechanics.phase-space"}（phase space），其中的每一点代表系统的一个状态，叫作相点（phase point）。系统的一个运动在相空间里画出的曲线叫作:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}（phase trajectory）。

读法：一个点就把系统此刻的样子说完了，在哪里、动得怎样，都在里面。时间一走，这个点画出一条线。

为什么这样定义：:term[位形空间]{id="physics.analytical-mechanics.configuration-space"}（configuration space）里只有$q$。同一个位置上可以有不同的速度，所以经过同一点的运动有很多条。它们画出的曲线会交叉。

相空间里不一样。正则方程在每一点都给出确定的速度

$$
(\dot q,\dot p)=\Bigl(\frac{\partial H}{\partial p},\ -\frac{\partial H}{\partial q}\Bigr) .
$$

这一节总设$H$的二阶偏导数连续。这时从一个状态出发的[运动只有一种](lesson:math.ode.existence-uniqueness#thm-systems)。$H$不显含时间时，经过每一点的相轨道就只有一条，不同的相轨道不相交。

边界情况：$H$可以显含时间，例如受周期驱动的单摆。这时同一点在不同时刻的速度不同，$(q,p)$平面上的相轨道可以交叉。把$t$也当作一个坐标，在$(q,p,t)$空间里，它们又不相交了。

### 一个自由度：沿着等值线走

设系统只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}，$H(q,p)$不显含时间。$H$守恒，:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}就落在等值线（level curve）${H(q,p)=E}$上。

所以先画$H$的等值线，再用:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}标上方向，就得到相图（phase portrait）。一条等值线上可以有好几条相轨道。

相点不动的地方是平衡点（equilibrium point）。那里$H$的两个偏导数都是零，所以它们就是$H$的驻点（critical point）。

::anchor{id="def-center-saddle"}
对$H=\frac{p^2}{2m}+V(q)$，平衡点就是$p=0$、$V'(q)=0$的点。$V$在$q_0$取严格的极小值，附近又没有别的平衡点时，平衡点$(q_0,0)$周围是一圈套一圈的闭曲线，相点绕着它转，叫作中心（center）。$V$在$q_0$取极大值，而且$V''(q_0)<0$时，经过$(q_0,0)$的等值线交叉成「×」形，这样的平衡点叫作鞍点（saddle point）。

读法：势能的谷底对应中心，势能的山顶对应鞍点。

道理可以从$H$在平衡点附近的样子看出来。在谷底附近，沿$q$走、沿$p$走，$H$都变大。它像一只碗，等高线是一圈一圈的。

在山顶附近，记${x=q-q_0}$，${V''(q_0)=-k}$。这时

$$
H\approx V(q_0)+\frac{p^2}{2m}-\frac12kx^2 .
$$

令${H=V(q_0)}$，近似得到${p=\pm\sqrt{mk}\,x}$，这是两条交叉的直线。

边界情况：${V=-q^4}$在${q=0}$处也取极大值，那里的$V''$却是零。经过$(0,0)$的等值线是${p=\pm\sqrt{2m}\,q^2}$。两条抛物线在那里相切，不是「×」形。

::anchor{id="def-separatrix"}
经过鞍点的等值线，也就是组成那个「×」的几条曲线，叫作分界线（separatrix）。

为什么单独起名：分界线常常把不同类型的运动隔开，例 1 就是这样。

### 刘维尔定理

::anchor{id="def-phase-flow"}
把每个相点都沿着它的:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}走$t$时间，得到的映射$g_t$叫作:term[相流]{id="physics.analytical-mechanics.phase-flow"}（phase flow）：一块区域$D_0$里的所有状态，$t$时间以后占据区域$D_t=g_t(D_0)$。

读法：对所有状态同时喊「走」，过$t$时间再同时喊「停」。$g_t$说的是每个状态停在哪里。

为什么这样定义：一束粒子有许多个状态，在:term[相空间]{id="physics.analytical-mechanics.phase-space"}里铺成一片。只有一个系统时，它的初始状态也往往只知道个大概。要关心的是这一整片怎样移动，不是某一条轨道。

相点的速度是相空间里的一个向量场（vector field），

$$
\vb{v}=\Bigl(\frac{\partial H}{\partial p},\ -\frac{\partial H}{\partial q}\Bigr) .
$$

相轨道是它的流线（streamline），相流像流体一样，被它带着走。

边界情况有两种：

- $H$显含时间时，速度场随时间变。走同样长的时间，停在哪里还和出发的时刻$t_0$有关，要写成$g_{t_0,t}$。
- 有的运动在有限的时间里就跑到无穷远，例如${V=-q^4}$时。对这样的初始状态，时间一长，$g_t$就没有定义了。

::anchor{id="thm-liouville"}
:term[刘维尔定理]{id="physics.analytical-mechanics.liouville-theorem"}（Liouville's theorem）：设$H$的二阶偏导数连续，从区域$D_0$出发的运动都能进行到$t$时刻。那么哈密顿系统的相流保持相空间的体积不变，$D_0$随运动变成$D_t$，$D_t$的体积等于$D_0$的体积。$H$显含时间时也成立。

读法：相空间里的状态像一种压不缩的液体。形状可以随便变，占的地方一点不多，一点不少。只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}时，「体积」就是$(q,p)$平面上的面积。

:::proof
**证明**：第一步，算速度场$\vb{v}$的散度（divergence）。$n$个自由度时，

$$
\nabla\cdot\vb{v}=\sum_j\Bigl[\frac{\partial}{\partial q_j}\Bigl(\frac{\partial H}{\partial p_j}\Bigr)+\frac{\partial}{\partial p_j}\Bigl(-\frac{\partial H}{\partial q_j}\Bigr)\Bigr]=0 .
$$

$H$的二阶偏导数连续，混合偏导数和求导的次序无关，所以两两相消。$H$显含时间时，每一时刻的散度也照样是零。

第二步，说明散度为零时体积不变。先看一个自由度。在某一时刻取一个很小的平行四边形，两条边是$\vb{a}$、$\vb{b}$。它的面积带上正负号，是

$$
A=a_qb_p-a_pb_q .
$$

经过很短的时间$\dd t$，每个顶点移动$\vb{v}\,\dd t$。一条边两头的速度稍有不同，所以边$\vb{a}$变成

$$
\vb{a}+\Bigl(a_q\frac{\partial\vb{v}}{\partial q}+a_p\frac{\partial\vb{v}}{\partial p}\Bigr)\dd t .
$$

边$\vb{b}$同理。把两条新边代进面积公式，只留$\dd t$的一次项。含$\frac{\partial v_q}{\partial p}$、$\frac{\partial v_p}{\partial q}$的项两两相消，剩下

$$
\dv{A}{t}=\Bigl(\frac{\partial v_q}{\partial q}+\frac{\partial v_p}{\partial p}\Bigr)(a_qb_p-a_pb_q)=(\nabla\cdot\vb{v})\,A .
$$

散度为零，小平行四边形的面积就不变。任何一块区域都能切成许多小平行四边形。切得越来越细，加起来取极限，这就是[重积分的换元](lesson:math.vector-calculus.change-of-variables)。所以整块区域的面积也不变。

$2n$维时，换成以$\vb{a}_1,\dots,\vb{a}_{2n}$为棱的小平行多面体。它的体积是[以这些棱为列的行列式](lesson:math.linear-algebra.determinant#thm-det-volume)（determinant），也带正负号。

记$J$为速度场的偏导数排成的矩阵，每一列对应一个坐标。经过$\dd t$，棱$\vb{a}_k$变成${\vb{a}_k+J\vb{a}_k\,\dd t}$。每条棱都经过同一个线性变换${I+J\,\dd t}$，$I$是单位矩阵。所以体积乘上$\det(I+J\,\dd t)$。

行列式对每一列都是线性的。逐列展开，$\dd t$的一次项是$2n$个行列式之和，每一个都只把单位矩阵的一列换成$J$的同一列。换第$k$列的那个，正好等于$J_{kk}$。于是

$$
\det(I+J\,\dd t)=1+\sum_kJ_{kk}\,\dd t+O(\dd t^2)=1+(\nabla\cdot\vb{v})\,\dd t+O(\dd t^2) .
$$

体积的变化率同样是散度乘体积。散度为零，体积不变。
:::

第二步没有用到:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}。所以别的方程组也可以这样算：小块面积的变化率，等于散度乘面积。

反例：有阻力时，面积就不守恒了。取${m=l=g=1}$的单摆，再加上阻力$-bp$，方程是

$$
\dot\theta=p,\qquad \dot p=-\sin\theta-bp .
$$

这时${\nabla\cdot\vb{v}=-b}$，处处一样。所以${\dv{A}{t}=-bA}$，也就是${A=A_0e^{-bt}}$。最低点附近的一小块状态，会一直缩向最低点。哈密顿系统里能不能有这种事，见第 5 题。

### 一束质子能不能又细又齐

回到开头，只看左右这一个方向，设它和上下互不牵连。质子偏开的距离是$q$，横向的动量是$p$。质子飞到哪一块磁铁，就受哪一块的推力，所以推力和$q$有关，也和时间有关。质子之间的推斥不计，横向运动的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}就是

$$
H=\frac{p^2}{2m}+V(q,t) .
$$

它显含时间，:term[刘维尔定理]{id="physics.analytical-mechanics.liouville-theorem"}照样管用。

每个质子是$(q,p)$平面上的一点，一束质子铺成一片，面积记作$A$。设位置分布在宽$\Delta q$的范围里，动量分布在宽$\Delta p$的范围里。这一片就装在一个矩形里，所以

$$
\Delta q\,\Delta p\ge A .
$$

$A$始终不变。束变细，$\Delta q$变小，$\Delta p$的下限$\frac{A}{\Delta q}$就变高。所以办不到：足够细了，就一定不够齐。

原来那一片要是又斜又弯，磁铁可以先把它理顺，让两样都小一些。可是面积$A$是一条底线，磁铁再多也越不过去。

想越过去，就得用上不满足:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}的作用。例如电子在环形的加速器里转弯时会发光，丢掉能量，作用和阻力相像。那一片的面积，才真的缩小了。

## 几何图像

![单摆的相轨道，横轴是 θ，纵轴是 p。中间几条闭曲线是来回摆，最外面上下两条是转圈，虚线是分界线，在 −π 和 π 两处交叉。蓝色的小圆 D₀ 在原点上方，绿色的弯带 D_t 绕着原点，面积和小圆一样](pendulum-phase-flow.svg)

取${m=l=g=1}$，${H=\frac{p^2}{2}-\cos\theta}$。细线是:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}。中间的闭曲线是来回摆，上下两条是绕悬点转圈，虚线是分界线（例 1）。

蓝色的圆$D_0$是一团初始状态。时间以$\sqrt{l/g}$为单位，经过${t=25}$，它变成绿色的$D_t$。外圈的状态能量大、周期长，落在后面，所以这一团被拉成一条弯带。它的面积却和$D_0$一样，数值算出来都是$0.1963$。

:::anim{component="phase-portrait"}
system: { theta: "p", p: "-sin(theta) - b*p" }
range: { theta: [-3.3, 3.3], p: [-2.2, 2.2] }
dt: 0.01
initial:
  - [0.25, 1.1]
  - [0.217, 1.225]
  - [0.125, 1.317]
  - [0, 1.35]
  - [-0.125, 1.317]
  - [-0.217, 1.225]
  - [-0.25, 1.1]
  - [-0.217, 0.975]
  - [-0.125, 0.883]
  - [0, 0.85]
  - [0.125, 0.883]
  - [0.217, 0.975]
sliders:
  - name: b
    min: 0
    max: 0.5
    step: 0.05
    default: 0
    label: |
      阻尼系数$b$
:::

12 个点一开始排在$D_0$的边界上。横轴是$\theta$（图上写作 theta），纵轴是$p$。${b=0}$时，它们沿着各自的相轨道顺时针转，越转越错开，正是图上那条弯带。

拖动阻尼系数$b$，这 12 个点就都螺旋着落向原点。它们围成的面积按$e^{-bt}$缩小，这时已经不是哈密顿系统了。

## 例题

### 例 1　单摆的相图

单摆的摆长是$l$，质量是$m$。它的:term[哈密顿量]{id="physics.analytical-mechanics.hamiltonian"}是${H=\frac{p^2}{2ml^2}-mgl\cos\theta}$，其中${p=ml^2\dot\theta}$。

找出平衡点，说明相图的样子，并求分界线。摆球在最低点的角速度多大时，能转过最高点？

**为什么想到这么做**：只有一个:term[自由度]{id="physics.analytical-mechanics.degrees-of-freedom"}，$H$不显含时间，:term[相轨道]{id="physics.analytical-mechanics.phase-trajectory"}就在等值线${H=E}$上。先找$H$的驻点作为平衡点，再让$E$从小到大，看等值线的形状怎么变。形状突然改变的地方，就在鞍点的能量上。

**推导**：先找平衡点。

$$
\frac{\partial H}{\partial p}=\frac{p}{ml^2}=0,\qquad \frac{\partial H}{\partial\theta}=mgl\sin\theta=0 .
$$

$\theta$只看一圈，平衡点是$(0,0)$和$(\pm\pi,0)$。后两个是同一个位置，摆球竖直朝上。

- 在$(0,0)$处，$H$取最小值$-mgl$，它是中心。
- 在$(\pm\pi,0)$处，${H=mgl}$。沿$\theta$方向$H$取极大，沿$p$方向取极小，它是鞍点。

再看等值线

$$
\frac{p^2}{2ml^2}=E+mgl\cos\theta .
$$

右边不能小于零。除了停在最低点不动，有三种情形：

- ${-mgl<E<mgl}$：$\theta$只能在${\cos\theta\ge-\frac{E}{mgl}}$的范围里。相轨道是闭曲线，摆球来回摆。
- ${E>mgl}$：任何$\theta$都可以，$p$永远不为零。等值线分成上下两条波浪线，摆球绕悬点转圈，一条顺着转，一条倒着转。
- ${E=mgl}$：等值线经过两边的鞍点，它就是分界线。

最后一种情形，用${1+\cos\theta=2\cos^2\frac\theta2}$化简：

$$
p^2=2m^2gl^3(1+\cos\theta)=4m^2gl^3\cos^2\frac{\theta}{2},\qquad p=\pm2ml^2\sqrt{\frac{g}{l}}\cos\frac{\theta}{2}.
$$

它把来回摆和转圈隔开。在最低点，它对应的角速度是

$$
\dot\theta=\frac{p}{ml^2}=2\sqrt{\frac gl} .
$$

比它大就转过最高点，比它小就来回摆。恰好等于它时，相点落在分界线上，见第 8 题。

摆长 1 米时，这个角速度约是$6.3\,\mathrm{rad/s}$。摆球经过最低点时，每秒要跑 6 米多才翻得过去。整张相图一次就画出了所有的运动，没有解过一个微分方程。

### 例 2　直接验证面积守恒

相平面上有一个矩形，${q_0\le q\le q_0+a}$，${p_0\le p\le p_0+b}$。在下面两种情形下，它经过时间$t$变成什么区域，面积多大？

（1）质点受恒力$F$作直线运动，${H=\frac{p^2}{2m}-Fq}$。

（2）质点在直线上运动，只受阻力$-\gamma\dot q$，${\gamma>0}$。

**为什么想到这么做**：两种运动都能直接解出来，而且$q(t)$、$p(t)$都是初始值的一次函数。所以矩形变成平行四边形，用两条边的叉积（cross product）就能算出面积。

**推导**：（1）:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}是${\dot q=\frac{p}{m}}$、${\dot p=F}$。从$(q_0,p_0)$出发，

$$
p=p_0+Ft,\qquad q=q_0+\frac{p_0t}{m}+\frac{Ft^2}{2m} .
$$

矩形沿$q$方向的边$(a,0)$没有变。沿$p$方向的边$(0,b)$变成$\bigl(\frac{bt}{m},\ b\bigr)$。面积是

$$
a\cdot b-0\cdot\frac{bt}{m}=ab .
$$

矩形被推斜成平行四边形，因为动量大的状态跑得快。面积却一点没变。

（2）方程是${\dot q=\frac{p}{m}}$、${\dot p=-\frac{\gamma}{m}p}$，这不是正则方程。解是

$$
p=p_0e^{-\gamma t/m},\qquad q=q_0+\frac{p_0}{\gamma}\bigl(1-e^{-\gamma t/m}\bigr) .
$$

边$(a,0)$还是不变。边$(0,b)$变成$\bigl(\frac{b}{\gamma}(1-e^{-\gamma t/m}),\ be^{-\gamma t/m}\bigr)$。所以面积是$abe^{-\gamma t/m}$，按指数缩小。

这和前面的式子${\dv{A}{t}=(\nabla\cdot\vb{v})A}$一致，这里的散度是

$$
\nabla\cdot\vb{v}=\frac{\partial}{\partial p}\Bigl(-\frac{\gamma}{m}p\Bigr)=-\frac{\gamma}{m} .
$$

各个状态的动量都在往零靠，这一片也就越来越扁。

## 常见误区

- 「:term[刘维尔定理]{id="physics.analytical-mechanics.liouville-theorem"}说的是能量守恒。」它对显含时间的$H$也成立。受周期驱动的单摆，能量在变，:term[相空间]{id="physics.analytical-mechanics.phase-space"}的面积照样不变。它靠的是:term[正则方程]{id="physics.analytical-mechanics.hamiltons-equations"}的特殊形式，速度场的散度为零。
- 「面积不变，形状也就差不多不变。」形状可以被拉得又长又细，几何图像里的$D_t$就是这样。不变的只是面积。
- 「在$(q,\dot q)$平面上，面积也总是守恒。」刘维尔定理说的是$(q,p)$。例如${L=\frac12a(q)\dot q^2}$，动量是$a(q)\dot q$。换到$(q,\dot q)$平面，小块的面积要乘上$\frac{1}{a(q)}$，区域移到$a$不同的地方，这个倍数就变了。
- 「有阻力时刘维尔定理照样成立，只是能量不守恒。」有阻力时，运动不满足正则方程，面积会缩小（例 2）。
