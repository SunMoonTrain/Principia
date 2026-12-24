---
id: math.pde.greens-identities
title: |
  格林恒等式
goal: |
  会由散度定理推出格林恒等式，并用它证明狄利克雷问题的解唯一、诺伊曼问题的解只差一个常数。
prerequisites: [math.pde.laplace-equation]
minutes: 41
summary: |
  $V$有界、连成一块：狄利克雷问题解唯一，诺伊曼问题解只差常数。
status: reviewed
---

## 这一节要回答的问题

一块铁板平放着，上下两面绝热，里面没有热源，各处的温度不再变化。四周的每一处每秒流进、流出多少热量，都量好记在一张表上。只凭这张表，算得出板中心是多少度吗？万一抄表时抄错了一个数，看得出来吗？

四周给定的如果是温度，[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation)一节用:term[极值原理]{id="math.pde.maximum-principle"}（maximum principle）证明过：板有界，里面的温度至多一种。现在知道的是热流，边上的温度反而不知道，得另想办法。

## 讲解

### 法向导数

看半径为$a$、球心在原点的球。球面上朝外的单位法向量，也就是外法向（outward normal），是${\vb n=\frac{\vb r}a}$。记${r=|\vb r|}$，取${u=r^2}$，它的梯度（gradient）是$2\vb r$。所以球面上

$$
\nabla u\cdot\vb n=\frac{2\vb r\cdot\vb r}a=2a .
$$

这正是$r^2$对$r$的导数在${r=a}$处的值。

::anchor{id="def-normal-derivative"}
设$V$的边界$\partial V$分片光滑（piecewise smooth），$\vb n$是$\partial V$上的单位外法向，$u$的偏导数（partial derivative）在$V$连同边界上连续。$\nabla u\cdot\vb n$叫作$u$的:term[法向导数]{id="math.pde.normal-derivative"}（normal derivative），记作$\pdv un$；平面上的$D$同样，$\vb n$在平面里。

读法：从里面往外走，正对着边界穿出去。走到边界的那一刻，$u$每走单位长度变多少，就是$\pdv un$。正的是在变大，负的是在变小。

为什么这样定义：它是$u$沿$\vb n$的[方向导数](lesson:math.vector-calculus.gradient#def-directional-derivative)（directional derivative）。边界外面不一定有$u$，所以从$V$里面量。

$u$是温度时，它管着穿过边界的热流。由:term[傅里叶定律]{id="math.pde.fouriers-law"}（Fourier's law），每秒从单位面积流出的热量是$-\kappa\pdv un$，$\kappa$是:term[热导率]{id="math.pde.thermal-conductivity"}（thermal conductivity）。[热方程的推导](lesson:math.pde.heat-equation#def-boundary-conditions)里的$\nabla u\cdot\vb n$就是它。

边界情况有两种：

- 立方体的棱上，$\vb n$没有定义。棱的面积是零，不影响曲面积分（surface integral）。
- 「在$V$连同边界上连续」，指在$V$里连续，并且能连续地延到边界上。本节说二阶偏导数（second-order partial derivative）连续时，$u$和一阶的也在内。

### 格林恒等式

一元的:term[分部积分]{id="math.calculus.integration-by-parts"}（integration by parts）把求导从一个函数挪到另一个函数上。它来自${(vu')'=vu''+v'u'}$，从$a$积到$b$，

$$
\int_a^b(vu''+v'u')\,\dd x=\bigl[vu'\bigr]_a^b .
$$

求导从$u'$挪到了$v$上，代价是多出端点的值。

在一块区域上怎样挪？照样从[乘积法则](lesson:math.vector-calculus.vector-identities#thm-product-rules)（product rule）开始：

$$
\divg(v\nabla u)=v\Delta u+\nabla v\cdot\nabla u .
$$

${\Delta u=\divg(\nabla u)}$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2u$。

::anchor{id="thm-first-identity"}
**定理 1（:term[格林第一恒等式]{id="math.pde.greens-identities"}，Green's first identity）**　设$V$有界，边界分片光滑，在$V$连同边界上$u$的二阶偏导数连续、$v$的偏导数连续，则$\iiint_V(v\Delta u+\nabla v\cdot\nabla u)\,\dd V=\oint_{\partial V}v\pdv un\,\dd a$；平面上是$\iint_D(v\Delta u+\nabla v\cdot\nabla u)\,\dd A=\oint_{\partial D}v\pdv un\,\dd s$。

读法：求导从$\nabla u$挪到$v$上，留下边界上的一项。一元时边界是两个端点，这里是整个$\partial V$。

:::proof
**证明**：对向量场（vector field）$v\nabla u$用散度定理（divergence theorem）。它的偏导数在$V$连同边界上连续，条件满足。

照上面的乘积法则，它的散度（divergence）是左边的被积函数（integrand）。在边界上，${v\nabla u\cdot\vb n=v\pdv un}$，就是右边。

平面上改用[格林公式](lesson:math.vector-calculus.greens-theorem#thm-green-flux)（Green's theorem）的通量（flux）形式。
:::

::anchor{id="thm-second-identity"}
**定理 2（格林第二恒等式，Green's second identity）**　设$V$有界，边界分片光滑，在$V$连同边界上$u$、$v$的二阶偏导数连续，则$\iiint_V(v\Delta u-u\Delta v)\,\dd V=\oint_{\partial V}\bigl(v\pdv un-u\pdv vn\bigr)\dd a$；平面上同样。

读法：两次求导整个从$u$挪到$v$上，差出来的全在边界上。

:::proof
**证明**：定理 1 里对调$u$、$v$，再和原来的式子相减，$\nabla v\cdot\nabla u$抵消。
:::

为什么有用：$v$可以任意挑。

- 取${v=1}$，得${\iiint_V\Delta u\,\dd V=\oint_{\partial V}\pdv un\,\dd a}$。所以对调和函数（harmonic function），只要它满足定理的条件，$\nabla u$穿过$\partial V$的通量就是零。
- 取${v=u}$，左边出现$|\nabla u|^2$，它不小于零。下面两条唯一性都靠它。

变分法证:term[狄利克雷原理]{id="math.calculus-of-variations.dirichlet-principle"}（Dirichlet principle）时，[展开平方得到的中间一项](lesson:math.calculus-of-variations.multivariable-functionals#thm-dirichlet-principle)化成了零。那里用的就是平面上的定理 1。

边界情况：$V$里哪怕只有一点不光滑，定理也可能不成立。例如$V$是以原点为球心的球，${u=\frac1r}$，${v=1}$。在原点以外${\Delta u=0}$，照这个算，左边是$0$，右边却是$-4\pi$。

### 狄利克雷问题的解唯一

::anchor{id="thm-dirichlet-unique"}
**定理 3**　设$V$有界，边界分片光滑，$u_1$、$u_2$是同一个:term[狄利克雷问题]{id="math.pde.dirichlet-problem"}（Dirichlet problem）$-\Delta u=f$、$\partial V$上$u=g$的解，二阶偏导数都在$V$连同边界上连续，则$u_1=u_2$。平面上同样。

读法：源和边界值都给定，里面就只有一种可能。

:::proof
**证明**：记${w=u_1-u_2}$。它在$V$里调和，在$\partial V$上是$0$。定理 1 里$u$、$v$都取$w$，

$$
\iiint_V|\nabla w|^2\,\dd V=\oint_{\partial V}w\pdv wn\,\dd a-\iiint_Vw\Delta w\,\dd V=0 .
$$

$|\nabla w|^2$连续、不小于零，积分又是零，只能处处为零。所以${\nabla w=\vb0}$。

任取$V$里一点，从它出发沿一条射线走。$V$有界，总会碰到$\partial V$。从出发到头一次碰到$\partial V$，$w$一直不变。在$\partial V$上${w=0}$，所以出发的那一点也是${w=0}$。
:::

同一个结论，:term[极值原理]{id="math.pde.maximum-principle"}证过一次。那里只要$u$本身连续到边界，这里二阶偏导数也要。换来的好处是：边界上改为给定$\pdv un$时，同一个办法还能用。电磁学[唯一性定理与镜像法](lesson:physics.electromagnetism.images-uniqueness)第 6 题用的就是它。

### 诺伊曼问题

给铁板四周包上保温材料。这时边上的温度不知道，只知道没有热流穿过，也就是${\pdv un=0}$。开头那张表记的是热流。知道铁的:term[热导率]{id="math.pde.thermal-conductivity"}$\kappa$，除以$-\kappa$，给的也是$\pdv un$。

::anchor{id="def-neumann-problem"}
设$V$的边界分片光滑。给定$V$里的$f$和$\partial V$上的$h$，求$u$：二阶偏导数在$V$连同边界上连续，$V$里$-\Delta u=f$，$\partial V$上$\pdv un=h$。这个:term[边值问题]{id="math.pde.boundary-value-problem"}（boundary value problem）叫作:term[诺伊曼问题]{id="math.pde.neumann-problem"}（Neumann problem），平面上同样。

读法：里面的热源给定，边上每一处的热流也给定，求温度。

为什么这样定义：给定表面每处流出多少热量，就是给定$\pdv un$。绝热（insulated）时${h=0}$。

边界情况：给$u$加上一个常数，$\Delta u$和$\pdv un$都不变。所以解一有就不止一个，最多唯一到差一个常数。

::anchor{id="thm-neumann"}
**定理 4**　设$V$有界，边界分片光滑。（1）诺伊曼问题有解时，一定有$\oint_{\partial V}h\,\dd a=-\iiint_Vf\,\dd V$，这叫作相容条件（compatibility condition）。（2）如果$V$里任意两点都能用落在$V$里的折线连起来（$V$连成一块），任意两个解就只差一个常数。平面上同样，相容条件是$\oint_{\partial D}h\,\dd s=-\iint_Df\,\dd A$。

读法：边上的热流不能随便给，总量要和里面的源对得上。$V$连成一块、又有解时，里面的温度就定到只差一个常数。

:::proof
**证明**：先证（1）。定理 1 取${v=1}$，得

$$
\oint_{\partial V}h\,\dd a=\iiint_V\Delta u\,\dd V=-\iiint_Vf\,\dd V .
$$

再证（2）。设$w$是两个解的差，它在$V$里调和，在边界上${\pdv wn=0}$。照定理 3 的证明，那个式子的右边仍是$0$，所以${\nabla w=\vb0}$。$V$连成一块，由[方向导数与梯度](lesson:math.vector-calculus.gradient)第 6 题，$w$是常数。
:::

相容条件的意思是：温度不再变化时，里面每秒产生的热量，正好等于每秒从表面流出的。一维的情形是[偏微分方程与分类](lesson:math.pde.pde-basics)第 8 题。那里的方程写成${u''=f}$，和这里差一个号。

反过来也对。$V$有界、连成一块，$f$、$h$和边界都足够光滑时，相容条件成立就有解。这里不证。

现在回答开头的问题。只凭那张表，算不出板中心是多少度：整块板都升高 10 度，四周的热流一点也不变。知道铁的热导率，能定下来的是任意两处的温度差。再拿一支温度计，随便在板上哪一处量一下，全板的温度就都定了。

抄错一个数，却看得出来。没有热源时，流进的总量要等于流出的总量，只错一个数，总量就对不上。不过看不出错的是哪一个。几个数一起错，又正好抵消时，也看不出来。

边界情况：

- $V$是两个分开的球时，相容条件要在每个球上各自成立。两个解的差，在每个球里各是一个常数，两个常数可以不同。
- 常数要靠别的条件定。例如一个均匀的物体连成一块，表面绝热，里面没有热源。它的:term[稳态]{id="math.pde.steady-state"}（steady state）可以是任何一个常数。最后停在哪一个，由初温定：是初温的平均值（average value），见[热方程的推导](lesson:math.pde.heat-equation)第 5 题。

## 几何图像

![两幅图并排，画的是平面上同一块形状不规则的区域 D，边界是 ∂D。左图的 D 里有八条灰色的圆弧，是 u 的等值线，越往右越密；边界上取三个圆点，每个圆点画一支绿色箭头，是朝外的单位外法向 n，三支一样长，再画一支蓝色箭头，是 ∇u。右上的圆点处，从 ∇u 的末端向 n 所在的直线画一条垂直的虚线，n 上从圆点到垂足的一段画成半透明的蓝色粗线，旁边写着 ∂u/∂n > 0；下面的圆点处 ∇u 和 n 垂直，写着 ∂u/∂n = 0；左边的圆点处 ∇u 指向 D 里面，它在 n 所在直线上的一段画成橙色粗线，落在 D 里，写着 ∂u/∂n < 0。右图沿边界每隔同样的弧长画一根线段，右边和上下的是蓝色，朝外，写着 ∂u/∂n > 0，左边的是橙色，朝里，写着 ∂u/∂n < 0；蓝色的又多又长，橙色的又少又短。](normal-derivative.svg)

这是平面的情形。左图的灰色圆弧是$u$的等值线（level curve），$\nabla u$和它垂直。:term[法向导数]{id="math.pde.normal-derivative"}是$\nabla u$在$\vb n$方向上的分量，也就是粗线的长度带上正负号：

- 右上的点，粗线和$\vb n$同向（蓝色），是正的，$u$往外变大。
- 左边的点，粗线和$\vb n$反向（橙色），是负的，$u$往外变小。
- 下面的点，$\nabla u$贴着边界，是零。

三支$\vb n$画得一样长，和$\nabla u$的长短不按同一比例。

右图沿边界等距地画出各处的$\pdv un$，长短按同一比例，是左图的一半。蓝色的总长超过橙色的。这是因为图里的$\Delta u$处处是同一个正数，而定理 1 取${v=1}$，得

$$
\oint_{\partial D}\pdv un\,\dd s=\iint_D\Delta u\,\dd A .
$$

## 例题

### 例 1　相容条件定出一个常数

看单位球上的一个:term[诺伊曼问题]{id="math.pde.neumann-problem"}：球里${\Delta u=1}$，球面上${\pdv un=c}$，$c$是常数。$c$取多少才有解？求出所有的解。

**为什么想到这么做**：先用相容条件定$c$。方程和边界条件都只和${r=|\vb r|}$有关，所以猜一个只依赖$r$的解。球连成一块，由定理 4（2），别的解和它只差常数。

**推导**：这里${f=-1}$，球的体积是$\frac43\pi$，球面的面积是$4\pi$。相容条件是${4\pi c=\frac43\pi}$，所以${c=\frac13}$。别的$c$都没有解。

再找一个解。${\Delta(r^2)=6}$，试${u=\frac{r^2}6}$。它满足${\Delta u=1}$，在球面上${\pdv un=\frac r3=\frac13}$，正合要求。所以所有的解是$\frac{r^2}6+C$，$C$是任意常数。

$f$是负的，说明球里处处在吸热。要让温度不变，表面就得处处往里送热。每单位面积该送多少，由体积和面积之比定，这个比正是$\frac13$。

### 例 2　乘积的积分为零

$u$、$v$满足定理 2 的条件，边界上${u=v=0}$。在$V$里

$$
-\Delta u=\lambda u,\qquad-\Delta v=\mu v ,
$$

$\lambda$、$\mu$是不相等的常数。证明${\iiint_Vuv\,\dd V=0}$。

**为什么想到这么做**：头一个方程乘$v$，后一个乘$u$，右边就都是$uv$的倍数。两者相减，左边差一个负号，正是定理 2 左边的被积函数。边界值是零，右边就消失了。

**推导**：由定理 2，

$$
0=\iiint_V(v\Delta u-u\Delta v)\,\dd V=(\mu-\lambda)\iiint_Vuv\,\dd V .
$$

${\mu\ne\lambda}$，所以积分是$0$。

例如$V$是立方体，三个坐标都在$0$和$\pi$之间。取

$$
\begin{aligned}
u&=\sin x\sin y\sin z,&\lambda&=3,\\
v&=\sin2x\sin y\sin z,&\mu&=6 .
\end{aligned}
$$

它们在六个面上都是零，所以乘积的积分是零。这里没有真的去算积分，只用了方程和边界值。一维的样子是${\int_0^\pi\sin x\sin2x\,\dd x=0}$。

函数不恒为零时，这样的$\lambda$、$\mu$以后叫:term[特征值]{id="math.pde.eigenvalue"}（eigenvalue）。

## 常见误区

- 「外法向总是背着原点，球面上的$\pdv un$就是$u$对$r$的导数。」$V$是球壳${1<|\vb r|<2}$时，边界有两个球面。在里面那个球面上，$\vb n$要指到$V$的外面，也就是指向原点。那里${\pdv un=-\pdv ur}$。
- 「给了${-\Delta u=f}$，边界上的$u$和$\pdv un$还可以各给一个函数。」$V$有界时，边界上的$u$一给定，解至多一个，$\pdv un$也就跟着定了。再任意给一个，一般就没有解。
