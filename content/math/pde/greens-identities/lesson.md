---
id: math.pde.greens-identities
title: |
  格林恒等式
goal: |
  会由散度定理推出格林恒等式，并用它证明狄利克雷问题的解唯一、诺伊曼问题的解只差一个常数。
prerequisites: [math.pde.laplace-equation]
minutes: 25
summary: |
  $V$有界、连成一块：狄利克雷问题解唯一，诺伊曼问题解只差常数。
status: reviewed
---

## 这一节要回答的问题

[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation)一节用:term[极值原理]{id="math.pde.maximum-principle"}（maximum principle）证明了：$V$有界时，边界上给定$u$，解至多一个。铁板四周给定的如果不是温度，而是每处流进流出多少热量，里面的温度还定得下来吗？一元的:term[分部积分]{id="math.calculus.integration-by-parts"}（integration by parts）把求导从一个函数挪到另一个函数上，在一块区域上怎样挪？

## 讲解

### 法向导数

球$|\vb r|<a$的球面上，外法向（outward normal）是$\vb n=\frac{\vb r}a$。记$r=|\vb r|$，$u=r^2$时$\nabla u=2\vb r$，球面上$\nabla u\cdot\vb n=2a$，正是$r^2$在$r=a$处的导数。

::anchor{id="def-normal-derivative"}
设$V$的边界$\partial V$分片光滑（piecewise smooth），$\vb n$是$\partial V$上的单位外法向，$u$的偏导数（partial derivative）在$V$连同边界上连续。$\nabla u\cdot\vb n$叫作$u$的:term[法向导数]{id="math.pde.normal-derivative"}（normal derivative），记作$\pdv un$；平面上的$D$同样，$\vb n$在平面里。

为什么这样定义：它是$u$沿$\vb n$的[方向导数](lesson:math.vector-calculus.gradient#def-directional-derivative)（directional derivative），从$V$里面量，即往外走到边界时$u$变得多快。$u$是温度时，由:term[傅里叶定律]{id="math.pde.fouriers-law"}（Fourier's law），每秒从单位面积流出的热量是$-\kappa\pdv un$（$\kappa$是:term[热导率]{id="math.pde.thermal-conductivity"}，thermal conductivity；[热方程的推导](lesson:math.pde.heat-equation#def-boundary-conditions)里的$\nabla u\cdot\vb n$就是$\pdv un$）。

边界情况：立方体的棱上$\vb n$没有定义，可棱的面积是零，不影响曲面积分（surface integral）。「在$V$连同边界上连续」指在$V$里连续、能连续地延到边界上；说二阶偏导数（second-order partial derivative）连续，一阶的也在内。

### 格林恒等式

一元时，$(vu')'=vu''+v'u'$从$a$积到$b$，得$\int_a^b(vu''+v'u')\,\dd x=\bigl[vu'\bigr]_a^b$：求导从$u'$挪到$v$上，留下端点的值。区域上的[乘积法则](lesson:math.vector-calculus.vector-identities#thm-product-rules)（product rule）是$\divg(v\nabla u)=v\Delta u+\nabla v\cdot\nabla u$，${\Delta u=\divg(\nabla u)}$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2u$。

::anchor{id="thm-first-identity"}
**定理 1（:term[格林第一恒等式]{id="math.pde.greens-identities"}，Green's first identity）**　设$V$有界，边界分片光滑，在$V$连同边界上$u$的二阶偏导数连续、$v$的偏导数连续，则$\iiint_V(v\Delta u+\nabla v\cdot\nabla u)\,\dd V=\oint_{\partial V}v\pdv un\,\dd a$；平面上是$\iint_D(v\Delta u+\nabla v\cdot\nabla u)\,\dd A=\oint_{\partial D}v\pdv un\,\dd s$。

:::proof
**证明**：照上面的乘积法则，对$v\nabla u$用散度定理（divergence theorem）。平面上用[格林公式](lesson:math.vector-calculus.greens-theorem#thm-green-flux)（Green's theorem）的通量（flux）形式。
:::

::anchor{id="thm-second-identity"}
**定理 2（格林第二恒等式，Green's second identity）**　设$V$有界，边界分片光滑，在$V$连同边界上$u$、$v$的二阶偏导数连续，则$\iiint_V(v\Delta u-u\Delta v)\,\dd V=\oint_{\partial V}\bigl(v\pdv un-u\pdv vn\bigr)\dd a$；平面上同样。

:::proof
**证明**：定理 1 里对调$u$、$v$，两式相减，$\nabla v\cdot\nabla u$抵消。
:::

为什么有用：求导从$u$挪到了$v$上，$v$可以任意挑。取$v=1$，$\iiint_V\Delta u\,\dd V=\oint_{\partial V}\pdv un\,\dd a$，所以调和函数（harmonic function）的$\nabla u$穿过$\partial V$的通量是零；取$v=u$，左边出现不小于零的$|\nabla u|^2$，下面两条唯一性都靠它。变分法证:term[狄利克雷原理]{id="math.calculus-of-variations.dirichlet-principle"}（Dirichlet principle）时[消去的中间一项](lesson:math.calculus-of-variations.multivariable-functionals#thm-dirichlet-principle)，用的就是平面上的定理 1。

边界情况：$u$、$v$在$V$里要处处光滑。$V$是以原点为球心的球，$u=\frac1r$、$v=1$时，右边是$-4\pi$，左边照原点以外算却是$0$。

### 狄利克雷问题的解唯一

::anchor{id="thm-dirichlet-unique"}
**定理 3**　设$V$有界，边界分片光滑，$u_1$、$u_2$是同一个:term[狄利克雷问题]{id="math.pde.dirichlet-problem"}（Dirichlet problem）$-\Delta u=f$、$\partial V$上$u=g$的解，二阶偏导数都在$V$连同边界上连续，则$u_1=u_2$。平面上同样。

:::proof
**证明**：$w=u_1-u_2$在$V$里满足$\Delta w=0$，在$\partial V$上是$0$。定理 1 里$u$、$v$都取$w$，

$$
\iiint_V|\nabla w|^2\,\dd V=\oint_{\partial V}w\pdv wn\,\dd a-\iiint_Vw\Delta w\,\dd V=0 .
$$

$|\nabla w|^2$连续、不小于零，只能处处为零，所以$\nabla w=\vb0$。从$V$里任一点沿一条射线走，$w$不变；$V$有界，总会碰到$\partial V$，那里$w=0$，所以这一点也是$w=0$。
:::

比起:term[极值原理]{id="math.pde.maximum-principle"}，这里要$u$一直光滑到边界；好处是边界上改为给定$\pdv un$时，同一个办法还能用。电磁学[唯一性定理与镜像法](lesson:physics.electromagnetism.images-uniqueness)第 6 题用的就是它。

### 诺伊曼问题

铁板四周包上保温材料，边界上知道的就不是$u$，而是$\pdv un=0$。

::anchor{id="def-neumann-problem"}
设$V$的边界分片光滑。给定$V$里的$f$和$\partial V$上的$h$，求$u$：二阶偏导数在$V$连同边界上连续，$V$里$-\Delta u=f$，$\partial V$上$\pdv un=h$。这个:term[边值问题]{id="math.pde.boundary-value-problem"}（boundary value problem）叫作:term[诺伊曼问题]{id="math.pde.neumann-problem"}（Neumann problem），平面上同样。

为什么这样定义：给定表面每处流出多少热量，就是给定$\pdv un$，绝热（insulated）时$h=0$。边界情况：$u$加上一个常数，$\Delta u$和$\pdv un$都不变，所以解最多唯一到差一个常数。

::anchor{id="thm-neumann"}
**定理 4**　设$V$有界，边界分片光滑。（1）诺伊曼问题有解时，一定有$\oint_{\partial V}h\,\dd a=-\iiint_Vf\,\dd V$，这叫作相容条件（compatibility condition）。（2）如果$V$里任意两点都能用落在$V$里的折线连起来（$V$连成一块），任意两个解就只差一个常数。平面上同样，相容条件是$\oint_{\partial D}h\,\dd s=-\iint_Df\,\dd A$。

:::proof
**证明**：（1）定理 1 取$v=1$，$\oint_{\partial V}h\,\dd a=\iiint_V\Delta u\,\dd V=-\iiint_Vf\,\dd V$。（2）两个解的差$w$满足$\Delta w=0$、$\pdv wn=0$，照定理 3 的证明得$\nabla w=\vb0$，由[方向导数与梯度](lesson:math.vector-calculus.gradient)第 6 题，$w$是常数。
:::

相容条件的意思：温度不再变化时，里面产生的热量正好等于从表面流出的。一维的情形是[偏微分方程与分类](lesson:math.pde.pde-basics)第 8 题，那里写$u''=f$，和这里差一个号。反过来，$V$连成一块，$f$、$h$和边界足够光滑时，相容条件成立就有解，这里不证。

边界情况：$V$是两个分开的球时，相容条件要在每个球上各自成立，解在两个球里可以各差各的常数。常数要靠别的条件定：连成一块的均匀物体表面绝热、没有热源时，最后的温度是初温的平均值（average value，见[热方程的推导](lesson:math.pde.heat-equation)第 5 题），:term[稳态]{id="math.pde.steady-state"}（steady state）差的就是它。

## 几何图像

![两幅图并排，画的是平面上同一块形状不规则的区域 D，边界是 ∂D。左图的 D 里有八条灰色的圆弧，是 u 的等值线，越往右越密；边界上取三个圆点，每个圆点画一支绿色箭头，是朝外的单位外法向 n，三支一样长，再画一支蓝色箭头，是 ∇u。右上的圆点处，从 ∇u 的末端向 n 所在的直线画一条垂直的虚线，n 上从圆点到垂足的一段画成半透明的蓝色粗线，旁边写着 ∂u/∂n > 0；下面的圆点处 ∇u 和 n 垂直，写着 ∂u/∂n = 0；左边的圆点处 ∇u 指向 D 里面，它在 n 所在直线上的一段画成橙色粗线，落在 D 里，写着 ∂u/∂n < 0。右图沿边界每隔同样的弧长画一根线段，右边和上下的是蓝色，朝外，写着 ∂u/∂n > 0，左边的是橙色，朝里，写着 ∂u/∂n < 0；蓝色的又多又长，橙色的又少又短。](normal-derivative.svg)

平面的情形。左图的灰色圆弧是$u$的等值线（level curve），$\nabla u$和它垂直；:term[法向导数]{id="math.pde.normal-derivative"}就是$\nabla u$在$\vb n$方向上的分量，即粗线的长度带上正负号：和$\vb n$同向（蓝色）是正的，$u$往外变大，反向（橙色）是负的，$\nabla u$贴着边界时是零。$\vb n$画得一样长，和$\nabla u$的长短不按同一比例。

右图沿边界等距地画出各处的$\pdv un$，长短按同一比例，是左图的一半。蓝色的总长超过橙色的，因为$\oint_{\partial D}\pdv un\,\dd s=\iint_D\Delta u\,\dd A$（定理 1 取$v=1$），而图里$\Delta u$处处是同一个正数。

## 例题

### 例 1　相容条件定出一个常数

考虑:term[诺伊曼问题]{id="math.pde.neumann-problem"}：单位球$|\vb r|<1$里$\Delta u=1$，球面上$\pdv un=c$，$c$是常数。$c$取多少才有解？求出所有的解。

**为什么想到这么做**：先用相容条件定$c$。方程和边界条件都只和$r=|\vb r|$有关，猜一个只依赖$r$的解，由定理 4（2），别的解只差常数。

**推导**：$f=-1$，相容条件是$4\pi c=\frac43\pi$，$c=\frac13$，别的$c$都没有解。$\Delta(r^2)=6$，试$u=\frac{r^2}6$：$\Delta u=1$，球面上$\pdv un=\frac r3=\frac13$。所有的解是$\frac{r^2}6+C$，$C$是任意常数。

### 例 2　乘积的积分为零

$V$、$u$、$v$满足定理 2 的条件，$\partial V$上$u=v=0$，$V$里$-\Delta u=\lambda u$、$-\Delta v=\mu v$，$\lambda$、$\mu$是不相等的常数。证明$\iiint_Vuv\,\dd V=0$。

**为什么想到这么做**：要比较$\lambda uv$和$\mu uv$，就让$\Delta u$乘$v$、$\Delta v$乘$u$；相减就是定理 2 左边的被积函数（integrand），边界值为零，右边消失。

**推导**：由定理 2，$0=\iiint_V(v\Delta u-u\Delta v)\,\dd V=(\mu-\lambda)\iiint_Vuv\,\dd V$，$\mu\ne\lambda$，所以积分是$0$。例如立方体$0<x<\pi$、$0<y<\pi$、$0<z<\pi$里的$\sin x\sin y\sin z$（$\lambda=3$）和$\sin2x\sin y\sin z$（$\mu=6$）；$u$、$v$不恒为零时，这样的$\lambda$、$\mu$以后叫:term[特征值]{id="math.pde.eigenvalue"}（eigenvalue）。

## 常见误区

- 「外法向总是背着原点，球面上的$\pdv un$就是$u$对$r$的导数。」$V$是球壳$1<|\vb r|<2$时，里面那个球面上$\vb n$要指到$V$的外面，也就是指向原点，那里$\pdv un=-\pdv ur$。
- 「给了$-\Delta u=f$，边界上的$u$和$\pdv un$还可以各给一个函数。」$V$有界时，边界上的$u$一给定，解至多一个，$\pdv un$也就跟着定了，再任意给一个，一般就没有解。
