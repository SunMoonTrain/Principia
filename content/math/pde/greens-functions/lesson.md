---
id: math.pde.greens-functions
title: |
  格林函数
goal: |
  会写出泊松方程的基本解，并用镜像法求半空间的格林函数。
prerequisites: [math.pde.greens-identities, math.vector-calculus.delta-3d]
minutes: 49
summary: |
  $V$有界时，$-\Delta u=f,\ u|_{\partial V}=g$的光滑解是$\iiint_VGf\dd V'-\oint_{\partial V}g\pdv G{n'}\dd a'$，$G$是格林函数；半空间的$G$用镜像求。
status: reviewed
---

## 这一节要回答的问题

西伯利亚的永久冻土上，许多房子架在桩上，地板和地面之间留着空，让冷风吹过去。要是把房子直接盖在地上，屋里的热会把下面的冻土化开。设地板是半径 10 米的圆，紧贴着地，一直是 20 度，四周的地面长年是零下 6 度。很多年以后，温度不再变化，地板正中的下方，冻土化到多深？

先问一个简单的：一个点上不断发热，周围的温度最后是什么样子？知道了一个点的影响，任意分布的热源、边界上给定的温度，能不能一点一点加出来？

## 讲解

### 基本解

原点处有一个总量为$1$的点源（point source），写成三维$\delta$函数（three-dimensional delta function）$\delta^3(\vb r)$。记${r=|\vb r|}$。[三维 δ 函数与点源](lesson:math.vector-calculus.delta-3d#thm-laplacian-inverse-r)一节说

$$
\Delta\frac1r=-4\pi\delta^3(\vb r) .
$$

$\Delta$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2$。两边除以$-4\pi$，得${-\Delta\frac1{4\pi r}=\delta^3(\vb r)}$。平面上由那一节第 5 题，同样有${-\Delta\bigl(-\frac1{2\pi}\ln r\bigr)=\delta(x)\delta(y)}$。

::anchor{id="def-fundamental-solution"}
空间里的$\Phi(\vb r)=\frac1{4\pi|\vb r|}$、平面上的$\Phi(\vb r)=-\frac1{2\pi}\ln|\vb r|$，叫作:term[泊松方程]{id="math.pde.poisson-equation"}（Poisson's equation）的:term[基本解]{id="math.pde.fundamental-solution"}（fundamental solution）；它满足$-\Delta\Phi=\delta^3(\vb r)$，平面上右边是$\delta(x)\delta(y)$。

读法：原点处放一个总量是$1$的源，别处没有源，也没有边界，$\Phi$就是它在各处的影响。在空间里，设原点一直发热，很远处的温度是零。最后各处的温度就是$\Phi$的常数倍，离原点两倍远，温度减半。

为什么这样定义：点源怎么转都一样，所以它的影响只依赖$r$。原点以外没有源，它在那里是调和函数（harmonic function）。这样的函数只有$A+\frac Br$，平面上是$A+B\ln r$，见[向量微分恒等式与拉普拉斯算子](lesson:math.vector-calculus.vector-identities)第 8 题。

$B$由穿出去的总量定。空间里看球面，要${-4\pi r^2\Phi'=1}$。平面上看圆，要${-2\pi r\Phi'=1}$。$A$取$0$。

边界情况：平面上${r\to\infty}$时${\Phi\to-\infty}$，不能以无穷远为零点。[磁矢势](lesson:physics.electromagnetism.vector-potential)例 1 的长直导线，碰到的也是这件事。

::anchor{id="thm-whole-space"}
**定理 1**　设$f$有连续的一阶偏导数（partial derivative），在一个有界的范围以外为零。则$u(\vb r)=\iiint\Phi(\vb r-\vb r')f(\vb r')\,\dd V'$（对整个空间积分）的二阶偏导数（second-order partial derivative）连续，$-\Delta u=f$，$|\vb r|\to\infty$时$u\to0$；这样的$u$只有这一个。

读法：把源切成许多小块，每一小块当成一个点源。各块的影响加起来，就是整个源的影响。

:::proof
**证明思路**：记${R=|\vb r-\vb r'|}$。

第一步，求导。$R$很小时，$\Phi$的大小像$\frac1R$。求一次导，像$\frac1{R^2}$。乘上球面积$4\pi R^2$，两者都有界，所以积分收敛，求一次导可以移进积分号，这里不细证。

两次求导都落在$\Phi$上却不行，$\frac1{R^3}$的积分发散。

所以让一次落在$f$上，一次落在$\Phi$上。先换元，把$u$写成${\iiint\Phi(\vb s)f(\vb r-\vb s)\,\dd V_s}$，求一次导，落在$f$上。再换回来，第二次导落在$\Phi$上，得

$$
\Delta u=-\iiint\nabla'\Phi\cdot\nabla'f\,\dd V' ,
$$

$\nabla'$是对$\vb r'$求导。

第二步，挖掉以$\vb r$为球心、$\varepsilon$为半径的球，记作$B_\varepsilon(\vb r)$。它里面的那一份积分，随$\varepsilon$趋于零。在它外面${\Delta'\Phi=0}$，$f$在远处为零。用:term[格林第一恒等式]{id="math.pde.greens-identities"}（Green's first identity），右边只剩小球面上的$-\oint f\pdv\Phi{n'}\,\dd a'$。

第三步，算小球面上的一项。区域在小球外面，外法向（outward normal）就指向$\vb r$，所以${\pdv\Phi{n'}=\frac1{4\pi\varepsilon^2}}$。小球面的面积是$4\pi\varepsilon^2$，这一项正是$-f$在小球面上的平均值（average value）。它趋于$-f(\vb r)$，所以${\Delta u=-f}$。

第四步，看远处和唯一。远处$\Phi$趋于零，所以${u\to0}$。

两个解之差在整个空间里调和，在远处趋于零。由:term[极值原理]{id="math.pde.maximum-principle"}（maximum principle），它在大球里的最大值和最小值都能在球面上取到，那里接近零。球可以任意大，所以差是$0$。
:::

这就是[三维 δ 函数与点源](lesson:math.vector-calculus.delta-3d)一节没证的那一步。条件一样，只是字母不同：那里的$f$是这里的$u$。那里的密度$\rho$是这里的$f$。

边界情况：

- $f$只是连续还不够，$u$的二阶偏导数可能不存在。
- 平面上换成$-\frac1{2\pi}\ln R$，${-\Delta u=f}$照样成立，只是$u$不一定趋于零。

### 表示公式

定理 1 管的是整个空间。$V$有边界时，它给出的$u$在边界上取什么值，由不得我们。先看边界上的值怎样进到式子里来。

::anchor{id="thm-representation"}
**定理 2（格林表示公式，Green's representation formula）**　设$V$有界，边界分片光滑（piecewise smooth），$u$的二阶偏导数在$V$连同边界上连续，则对$V$里的$\vb r$，$u(\vb r)=\iiint_V\Phi\,(-\Delta'u)\,\dd V'+\oint_{\partial V}\bigl(\Phi\pdv u{n'}-u\pdv\Phi{n'}\bigr)\dd a'$，其中$\Phi$都是$\Phi(\vb r-\vb r')$，带撇的求导都对$\vb r'$。

读法：里面一点的值，由三样东西合起来定出：里面的源，边界上的$u$，边界上的$\pdv un$。

:::proof
**证明思路**：挖掉$B_\varepsilon(\vb r)$。在$V$剩下的部分，对$u$和$\Phi(\vb r-\vb r')$用:term[格林第二恒等式]{id="math.pde.greens-identities"}（Green's second identity）。那里${\Delta'\Phi=0}$。小球面上有两项，都让$\varepsilon$趋于零：

- 含$\pdv u{n'}$的一项趋于零。${\Phi=\frac1{4\pi\varepsilon}}$，而面积只有$4\pi\varepsilon^2$。
- 含$u$的一项趋于$-u(\vb r)$。和定理 1 一样，${\pdv\Phi{n'}=\frac1{4\pi\varepsilon^2}}$，这一项是$-u$在小球面上的平均值。

移项就是结论。
:::

边界上的$u$和$\pdv un$都要用到，可是两样不能都随便给。给定源和边界上的$u$，解就至多一个，见[格林恒等式](lesson:math.pde.greens-identities#thm-dirichlet-unique)的定理 3。所以$\pdv un$得从式子里去掉。

### 格林函数

先看最简单的情形：$V$是球${|\vb r'|<a}$，${\vb r=\vb0}$。这时$\Phi$在球面上是常数$\frac1{4\pi a}$。从$\Phi$里减掉它，球面上就是零，含$\pdv un$的项就没了。[格林恒等式](lesson:math.pde.greens-identities)第 6 题就是这样做的。

一般的$V$，$\Phi$在边界上不是常数。那就给$\Phi$加一个调和函数，让两者的和在边界上为$0$。

::anchor{id="def-greens-function"}
固定$V$里的$\vb r$。如果$v(\vb r')$的二阶偏导数在$V$连同边界上连续，$V$里$\Delta'v=0$，$\vb r'\in\partial V$时$\Phi(\vb r-\vb r')+v(\vb r')=0$，就把$G(\vb r,\vb r')=\Phi(\vb r-\vb r')+v(\vb r')$叫作$V$上:term[狄利克雷问题]{id="math.pde.dirichlet-problem"}（Dirichlet problem）的:term[格林函数]{id="math.pde.greens-function"}（Green's function）；$V$无界时再要求$|\vb r'|\to\infty$时$G\to0$。

读法：在$\vb r$处放一个单位点源，边界一直保持为零，$G$就是这时各处的影响。$v$是边界带来的修正。

为什么这样定义：点源全在$\Phi$里，$v$不带源。所以${-\Delta'G=\delta^3(\vb r'-\vb r)}$，边界上又有${G=0}$。

两个位置还可以对调：${G(\vb r,\vb r')=G(\vb r',\vb r)}$。$V$有界时见第 5 题，半空间的看下面的式子。所以边界保持为零时，$G$也是$\vb r'$处的单位点源在$\vb r$处引起的响应（response）。

常微分方程（ordinary differential equation）的:term[冲激响应]{id="math.ode.impulse-response"}（impulse response）是同一种想法。[热核与无界区域上的热方程](lesson:math.pde.heat-kernel)的点热源也是。

边界情况：$v$至多一个。$V$有界时，这由:term[极值原理]{id="math.pde.maximum-principle"}得到。$V$无界时，见[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation)第 6 题（1）。一般的$V$有没有$G$，这里不证。

::anchor{id="thm-green-solution"}
**定理 3**　设$V$有界，边界分片光滑，有格林函数$G$，$u$的二阶偏导数在$V$连同边界上连续，$V$里$-\Delta u=f$，$\partial V$上$u=g$，则对$V$里的$\vb r$，$u(\vb r)=\iiint_VG(\vb r,\vb r')f(\vb r')\,\dd V'-\oint_{\partial V}g(\vb r')\pdv G{n'}\,\dd a'$。

读法：解分成两份。头一份是里面的源，每一处的源乘上它的响应，再加起来。后一份是边界值，按权重$-\pdv G{n'}$加起来。

:::proof
**证明**：对$u$、$v$用:term[格林第二恒等式]{id="math.pde.greens-identities"}。${\Delta'v=0}$，所以

$$
\iiint_Vv\,(-\Delta'u)\,\dd V'+\oint_{\partial V}\Bigl(v\pdv u{n'}-u\pdv v{n'}\Bigr)\dd a'=0 .
$$

把它加到定理 2 上，$\Phi$都换成了${\Phi+v=G}$。$G$在边界上是$0$，含$\pdv u{n'}$的项就没了。
:::

开头问能不能一点一点加出来。$V$有格林函数时，答案是能，热源和边界值各是一份。任意的源都是许多点源叠加，

$$
f(\vb r)=\iiint f(\vb r')\,\delta^3(\vb r-\vb r')\,\dd V' ,
$$

响应也跟着叠加。换成别的方程还能不能这样做，见第 8 题。

### 半空间

房子下面的地往四面、往下都伸得很远，可以当成半空间（half-space）。取${z>0}$的一半，边界是平面${z=0}$。

${\vb r'=(x',y',z')}$处有一个点源。在对称的${\vb r'^*=(x',y',-z')}$处，放一个相反的（星号不是共轭）。平面上每一点到两者一样远，影响处处抵消。

::anchor{id="def-image-method"}
在$V$外面放上点源，使它们和$V$里的点源合起来的影响在边界上为$0$，这样求:term[格林函数]{id="math.pde.greens-function"}的办法叫作镜像法（method of images），放上去的点叫作镜像点（image point）。

读法：想要边界上是零，就在边界外面添上点源，去抵消里面的那一个。

为什么这样定义：外面的点源，在$V$里的影响是调和的，正好当$v$。

边界情况：不能放在$V$里面。那样就给$V$多添了一个源。

于是半空间的格林函数是

$$
G(\vb r,\vb r')=\Phi(\vb r-\vb r')-\Phi(\vb r-\vb r'^*) .
$$

照定义核对，再看对不对称：

- ${z'=0}$时，镜像点就是$\vb r'$自己，所以${G=0}$。
- $|\vb r-\vb r'^*|$也是$\vb r'$到$(x,y,-z)$的距离。那一点不在半空间里，所以后一项对$\vb r'$调和。
- $\vb r'$走到远处时${G\to0}$。
- 对调$\vb r$和$\vb r'$，两个距离都不变，所以$G$也不变。

外法向是$-z$方向。权重就是

$$
\begin{aligned}
-\pdv G{n'}&=\pdv G{z'}\Big|_{z'=0}\\
&=\frac1{4\pi}\Bigl[\frac{z-z'}{|\vb r-\vb r'|^3}+\frac{z+z'}{|\vb r-\vb r'^*|^3}\Bigr]_{z'=0}\\
&=\frac z{2\pi|\vb r-\vb r'|^3} .
\end{aligned}
$$

::anchor{id="thm-half-space"}
**定理 4**　设$g$在平面$z=0$上连续，在一个有界的范围以外为零。则${u(\vb r)=\iint\frac z{2\pi|\vb r-\vb r'|^3}\,g(x',y')\,\dd x'\dd y'}$（$\vb r'=(x',y',0)$，对整个平面积分）在$z>0$里调和，$\vb r$趋于平面上的点时$u$趋于那里的$g$，$|\vb r|\to\infty$时$u\to0$；这样的$u$只有这一个。$\frac z{2\pi|\vb r-\vb r'|^3}$叫作半空间的泊松核（Poisson kernel）。

读法：$u$是边界值的加权平均，核就是权重。正下方的边界值权重最大，越远的越小。

:::proof
**证明思路**：$V$无界，不能用定理 3，要直接验证。

先看调和。核是$-\frac1{2\pi}\pdv{}z\frac1{|\vb r-\vb r'|}$，${z>0}$时光滑、对$\vb r$调和。$g$连续，只在有界的范围里不为零，所以求导可以移进积分号，$u$也调和。区间上的情形见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)，这里同理。

再看远处。$\vb r$走到很远时，核在$g$不为零的范围里处处趋于零，所以${u\to0}$。

再看边界值。核是正的。以$\vb r$的垂足为极点，用极坐标（polar coordinates），它在平面上的积分是

$$
\int_0^\infty\frac{zs}{(s^2+z^2)^{3/2}}\,\dd s=1 .
$$

离垂足超过$\rho$的部分只占$\frac z{\sqrt{\rho^2+z^2}}$，${z\to0}$时趋于零。权重都集中到垂足附近，$g$又连续、有界，所以${u\to g}$。

最后看唯一。两个解之差在平面上为$0$，在远处趋于零。由[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation)第 6 题（1），它处处是$0$。
:::

边界情况：${g=1}$时，公式给出${u=1}$，它在远处不趋于零。这时$1+z$也调和，也取到同样的边界值，解就不止一个。

## 几何图像

![示意图。一条水平的横线是平面 z = 0，上方涂成浅蓝色，写着 V（z > 0）。横线上方有一个蓝色圆圈，里面是加号，标着点源 r′；正下方、横线另一侧同样远处有一个虚线圆圈，里面是减号，标着镜像点，名字是 r′ 右上角加星号，两个圆圈由一条和横线垂直的点线连着。横线左边的圆点 Q 到两个圆圈各连一条蓝线，两条蓝线上画着等长的记号，旁边写着等长、影响抵消、G = 0。右上方的圆点 r 到两个圆圈各连一条虚线，分别标着 r 到点源、到镜像点的距离。横线右边画着一支朝下的绿色箭头，标着 n。](image-point.svg)

这是半空间${z>0}$的竖直截面，浅色的是$V$。$\vb r'$处是点源，$\vb r'^*$处是镜像点，一正一负，关于平面对称。

平面上任取一点$Q$，它到两者的蓝线一样长，影响抵消。所以边界上:term[格林函数]{id="math.pde.greens-function"}是$0$。$V$里的$\vb r$到两者的距离，是两条虚线。$G(\vb r,\vb r')$就是$\frac1{4\pi}$乘它们的倒数之差。

绿箭头是外法向$\vb n$，朝$V$的外面，即$-z$方向。

电磁学的:term[镜像法]{id="physics.electromagnetism.method-of-images"}是同一个办法，见[唯一性定理与镜像法](lesson:physics.electromagnetism.images-uniqueness#def-method-of-images)。那里放上去的是:term[镜像电荷]{id="physics.electromagnetism.image-charge"}（image charge），接地的导体平面就是这里的边界。

:::anim{component="function-plot"}
range: { x: [-3, 3], y: [0, 1.05] }
functions:
  - expr: "h/(2*pi*(x^2 + h^2)^1.5)"
    label: |
      泊松核$\frac h{2\pi(s^2+h^2)^{3/2}}$
sliders:
  - name: h
    min: 0.4
    max: 1
    step: 0.05
    default: 0.5
    label: |
      $\vb r$的高度$h$
:::

这是半空间的泊松核在平面上的样子，$h$是$\vb r$的高度。在平面上取一条过$\vb r$的垂足的直线。横轴（图上写作 x）是直线上的点离垂足的距离$s$，往两边走带正负号。纵轴（图上写作 y）是核的大小。

- $h$越小，峰越高越窄。$\vb r$处的值几乎只看正下方的边界值。
- $h$越大，远处的边界值也有份。

权重的总和是$1$，指的是在整个平面上积分，不是曲线下的面积。

点电荷$q$放在接地的导体平面前，高$h$处，平面上会有:term[感应电荷]{id="physics.electromagnetism.induced-charge"}（induced charge）。它的面密度除以$-q$，正是这条曲线，见[唯一性定理与镜像法](lesson:physics.electromagnetism.images-uniqueness#thm-plane-image)。

上半平面${y>0}$的泊松核是$\frac y{\pi((x-x')^2+y^2)}$。在半条$x$轴上积分，就是[用共形映射解平面调和问题](lesson:math.complex-analysis.conformal-applications#thm-half-plane-step)一节的台阶。在一条线段上积分，是线段张的角除以$\pi$，见那一节例 1。

## 例题

### 例 1　圆盘上的边界值

边界平面上有一个圆盘${x^2+y^2<a^2}$。圆盘里${g=1}$，外面${g=0}$。$u$由定理 4 的公式给出。求圆心正上方、高$h$处的$u$。

**为什么想到这么做**：在圆心正上方，核只依赖到圆心的距离$s$，用极坐标就能积出来。

$g$在圆周上跳跃，不满足定理 4 的条件。[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation#def-dirichlet-problem)一节说过，这时要改成只要求在别处连续，再要求有界。

公式给出的$u$合这个要求。它仍然调和，在$g$连续的点取到边界值，这里不证。它是$0$和$1$的加权平均，所以有界。

**推导**：$-\frac h{\sqrt{s^2+h^2}}$对$s$求导是$\frac{hs}{(s^2+h^2)^{3/2}}$，所以

$$
u=\int_0^a\frac h{2\pi(s^2+h^2)^{3/2}}\,2\pi s\,\dd s=1-\frac h{\sqrt{a^2+h^2}} .
$$

$h$比$a$小得多时，它接近$1$，几乎只受圆盘的影响。$h$比$a$大得多时，它约是$\frac{a^2}{2h^2}$，高一倍，圆盘的影响就只剩四分之一。它正是圆盘在那一点张的:term[立体角]{id="physics.electromagnetism.solid-angle"}（solid angle）除以$2\pi$。

现在回到开头的房子。把地当成半空间，$h$从地面往下量，设热只靠传导，各处的土导热一样。

四周是$-6$度，地板比四周高$26$度，所以地下的温度是$-6+26u$。冻土化到哪里，那里就是$0$度，也就是${26u=6}$。取${a=10}$，得

$$
\frac h{\sqrt{10^2+h^2}}=1-\frac6{26}=\frac{10}{13},\qquad h\approx12 .
$$

冻土会化到地下约 12 米，比地板的半径还深。两处的温度不变时，深度和地板的半径成正比：房子越大，化得越深。

这是理想的估算。真实的冻土，化开前后导热不一样，地底下还有热往上来，地面的温度随季节变。要化到这么深，也得等很多年。

## 常见误区

- 「$\Phi$在${R=0}$处趋于无穷。那里$f$不为零时，积分$\iiint\Phi f\,\dd V'$就没有意义。」$\frac1R$乘球面积$4\pi R^2$趋于零，积分收敛。求一次导出来的$\frac1{R^2}$，乘$4\pi R^2$仍有界，也可积。

  电磁学[磁矢势](lesson:physics.electromagnetism.vector-potential#thm-vector-potential-integral)一节说的「奇点可积」就是这件事。由积分公式推出电势满足:term[泊松方程]{id="math.pde.poisson-equation"}，用的是定理 1。:term[磁矢势]{id="physics.electromagnetism.vector-potential"}（magnetic vector potential）的每个直角坐标分量也一样。两处的密度都要满足定理 1 的条件。
- 「定理 3 证明了：$V$有:term[格林函数]{id="math.pde.greens-function"}时，任给的$f$、$g$都有解。」定理 3 先假定光滑的解$u$已经有了，只说它等于右边。右边满不满足方程、取不取到边界值，要另外验证，像定理 4 那样。
- 「$V$无界时，$G$在边界上为$0$就定下来了。」半空间的$G$加上$z'$，在边界上还是$0$，加上去的也调和。要求${|\vb r'|\to\infty}$时${G\to0}$，才排除了它。
