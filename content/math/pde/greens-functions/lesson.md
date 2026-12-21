---
id: math.pde.greens-functions
title: |
  格林函数
goal: |
  会写出泊松方程的基本解，并用镜像法求半空间的格林函数。
prerequisites: [math.pde.greens-identities, math.vector-calculus.delta-3d]
minutes: 29
summary: |
  $V$有界时，$-\Delta u=f,\ u|_{\partial V}=g$的光滑解是$\iiint_VGf\dd V'-\oint_{\partial V}g\pdv G{n'}\dd a'$，$G$是格林函数；半空间的$G$用镜像求。
status: reviewed
---

## 这一节要回答的问题

一个点上不断发热，周围的温度最后是什么样子？知道了一个点的影响，任意分布的热源、边界上任意给定的温度，它们的影响能不能一点一点加出来？

## 讲解

### 基本解

原点处总量为$1$的点源（point source）写成三维$\delta$函数（three-dimensional delta function）$\delta^3(\vb r)$。[三维 δ 函数与点源](lesson:math.vector-calculus.delta-3d#thm-laplacian-inverse-r)一节说$\Delta\frac1r=-4\pi\delta^3(\vb r)$（$r=|\vb r|$，$\Delta$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2$），所以$-\Delta\frac1{4\pi r}=\delta^3(\vb r)$；平面上由那一节第 5 题，$-\Delta\bigl(-\frac1{2\pi}\ln r\bigr)=\delta(x)\delta(y)$。

::anchor{id="def-fundamental-solution"}
空间里的$\Phi(\vb r)=\frac1{4\pi|\vb r|}$、平面上的$\Phi(\vb r)=-\frac1{2\pi}\ln|\vb r|$，叫作:term[泊松方程]{id="math.pde.poisson-equation"}（Poisson's equation）的:term[基本解]{id="math.pde.fundamental-solution"}（fundamental solution）；它满足$-\Delta\Phi=\delta^3(\vb r)$，平面上右边是$\delta(x)\delta(y)$。

为什么这样定义：它是原点处单位点源的影响，如空间里原点一直发热，最后的温度是它的常数倍。点源怎么转都一样，影响只依赖$r$，在原点以外是调和函数（harmonic function），这样的函数只有$A+\frac Br$，平面上是$A+B\ln r$（[向量微分恒等式与拉普拉斯算子](lesson:math.vector-calculus.vector-identities)第 8 题）；$B$由穿出球面（圆）的总量$-4\pi r^2\Phi'=1$（$-2\pi r\Phi'=1$）定出，$A$取$0$。边界情况：平面上$r\to\infty$时$\Phi\to-\infty$，不能以无穷远为零点（对照[磁矢势](lesson:physics.electromagnetism.vector-potential)例 1）。

::anchor{id="thm-whole-space"}
**定理 1**　设$f$有连续的一阶偏导数（partial derivative），在一个有界的范围以外为零。则$u(\vb r)=\iiint\Phi(\vb r-\vb r')f(\vb r')\,\dd V'$（对整个空间积分）的二阶偏导数（second-order partial derivative）连续，$-\Delta u=f$，$|\vb r|\to\infty$时$u\to0$；这样的$u$只有这一个。

:::proof
**证明思路**：记$R=|\vb r-\vb r'|$。$R\to0$时$\Phi$、$\nabla\Phi$像$\frac1R$、$\frac1{R^2}$，乘上球面积$4\pi R^2$仍有界，积分收敛，求一次导可以移进积分号（不细证）；两次都落在$\Phi$上，$\frac1{R^3}$的积分就发散了。所以一次落在$f$上（$u=\iiint\Phi(\vb s)f(\vb r-\vb s)\,\dd V_s$），一次落在$\Phi$上，得$\Delta u=-\iiint\nabla'\Phi\cdot\nabla'f\,\dd V'$，$\nabla'$对$\vb r'$求导。

挖掉以$\vb r$为球心、$\varepsilon$为半径的球$B_\varepsilon(\vb r)$，这一块的积分随$\varepsilon$趋于零；在外面用:term[格林第一恒等式]{id="math.pde.greens-identities"}（Green's first identity），$\Delta'\Phi=0$，$f$在远处为零，只剩小球面上的$-\oint f\pdv\Phi{n'}\,\dd a'$。外法向（outward normal）指向$\vb r$，$\pdv\Phi{n'}=\frac1{4\pi\varepsilon^2}$，这个积分就是$-f$在小球面上的平均值（average value），趋于$-f(\vb r)$，所以$\Delta u=-f$。远处$\Phi\to0$，所以$u\to0$。唯一：两个解之差调和，由:term[极值原理]{id="math.pde.maximum-principle"}（maximum principle），它在大球里的最值都能在球面上取到，而远处趋于零，所以差是$0$。
:::

定理 1 就是[三维 δ 函数与点源](lesson:math.vector-calculus.delta-3d)一节没证的那一步（那里的$f$、$\rho$是这里的$u$、$f$，条件照定理 1）。平面上换成$-\frac1{2\pi}\ln R$，$-\Delta u=f$照样成立，只是$u$不一定趋于零。

### 表示公式

定理 1 的$u$在边界上取什么值，由不得我们。

::anchor{id="thm-representation"}
**定理 2（格林表示公式，Green's representation formula）**　设$V$有界，边界分片光滑（piecewise smooth），$u$的二阶偏导数在$V$连同边界上连续，则对$V$里的$\vb r$，$u(\vb r)=\iiint_V\Phi\,(-\Delta'u)\,\dd V'+\oint_{\partial V}\bigl(\Phi\pdv u{n'}-u\pdv\Phi{n'}\bigr)\dd a'$，其中$\Phi$都是$\Phi(\vb r-\vb r')$，带撇的求导都对$\vb r'$。

:::proof
**证明思路**：挖掉$B_\varepsilon(\vb r)$，在$V$剩下的部分对$u$和$\Phi(\vb r-\vb r')$用:term[格林第二恒等式]{id="math.pde.greens-identities"}（Green's second identity），那里$\Delta'\Phi=0$。小球面上$\Phi=\frac1{4\pi\varepsilon}$，面积$4\pi\varepsilon^2$，$\varepsilon\to0$时含$\pdv u{n'}$的项趋于零；$\pdv\Phi{n'}=\frac1{4\pi\varepsilon^2}$，含$u$的项是$-u$的平均值，趋于$-u(\vb r)$，移项就是结论。
:::

里面的值由源和边界上的$u$、$\pdv un$定出。可是给定源和边界上的$u$，解就至多一个（[格林恒等式](lesson:math.pde.greens-identities#thm-dirichlet-unique)的定理 3），$\pdv un$不能再给，得去掉它。

### 格林函数

$V$是球$|\vb r'|<a$、$\vb r=\vb0$时，$\Phi$在球面上是常数$\frac1{4\pi a}$，从$\Phi$里减掉它，含$\pdv un$的项就没了（[格林恒等式](lesson:math.pde.greens-identities)第 6 题）。一般的$V$，给$\Phi$加一个调和函数，让和在边界上为$0$。

::anchor{id="def-greens-function"}
固定$V$里的$\vb r$。如果$v(\vb r')$的二阶偏导数在$V$连同边界上连续，$V$里$\Delta'v=0$，$\vb r'\in\partial V$时$\Phi(\vb r-\vb r')+v(\vb r')=0$，就把$G(\vb r,\vb r')=\Phi(\vb r-\vb r')+v(\vb r')$叫作$V$上:term[狄利克雷问题]{id="math.pde.dirichlet-problem"}（Dirichlet problem）的:term[格林函数]{id="math.pde.greens-function"}（Green's function）；$V$无界时再要求$|\vb r'|\to\infty$时$G\to0$。

为什么这样定义：$-\Delta'G=\delta^3(\vb r'-\vb r)$，边界上$G=0$。又有$G(\vb r,\vb r')=G(\vb r',\vb r)$（$V$有界时见第 5 题，半空间的看下面的式子），所以边界保持为$0$时，$G$也是$\vb r'$处的单位点源在$\vb r$处引起的响应（response）。常微分方程（ordinary differential equation）的:term[冲激响应]{id="math.ode.impulse-response"}（impulse response）、[热核与无界区域上的热方程](lesson:math.pde.heat-kernel)的点热源是同一种想法。

边界情况：由:term[极值原理]{id="math.pde.maximum-principle"}，$v$至多一个（$V$无界时照定理 1 证）；一般的$V$有没有$G$，这里不证。

::anchor{id="thm-green-solution"}
**定理 3**　设$V$有界，边界分片光滑，有格林函数$G$，$u$的二阶偏导数在$V$连同边界上连续，$V$里$-\Delta u=f$，$\partial V$上$u=g$，则对$V$里的$\vb r$，$u(\vb r)=\iiint_VG(\vb r,\vb r')f(\vb r')\,\dd V'-\oint_{\partial V}g(\vb r')\pdv G{n'}\,\dd a'$。

:::proof
**证明**：对$u$、$v$用:term[格林第二恒等式]{id="math.pde.greens-identities"}，$\Delta'v=0$，得$\iiint_Vv\,(-\Delta'u)\,\dd V'+\oint_{\partial V}\bigl(v\pdv u{n'}-u\pdv v{n'}\bigr)\dd a'=0$，加到定理 2 上。$\Phi+v=G$在边界上是$0$，含$\pdv u{n'}$的项就没了。
:::

解是点源的响应乘上源、再积分，加上边界值按权重$-\pdv G{n'}$的积分。道理不靠这一个方程：任意的源是许多点源叠加，$f(\vb r)=\iiint f(\vb r')\,\delta^3(\vb r-\vb r')\,\dd V'$，只要方程是线性的，响应叠加就是一个解。

### 半空间

半空间（half-space）$z>0$里，$\vb r'=(x',y',z')$处有一个点源，在对称的$\vb r'^*=(x',y',-z')$（星号不是共轭）处放一个相反的，平面$z=0$上每一点到两者等远，影响处处抵消。

::anchor{id="def-image-method"}
在$V$外面放上点源，使它们和$V$里的点源合起来的影响在边界上为$0$，这样求:term[格林函数]{id="math.pde.greens-function"}的办法叫作镜像法（method of images），放上去的点叫作镜像点（image point）。

为什么这样定义：外面的点源在$V$里的影响是调和的，正好当$v$。边界情况：放在$V$里面，就给$V$多添了一个源。

于是$G(\vb r,\vb r')=\Phi(\vb r-\vb r')-\Phi(\vb r-\vb r'^*)$：$z'=0$时$\vb r'^*=\vb r'$，$G=0$；$|\vb r-\vb r'^*|$也是$\vb r'$到$(x,y,-z)$的距离，后一项对$\vb r'$也调和，远处$G\to0$。外法向是$-z$方向，所以

$$
-\pdv G{n'}=\pdv G{z'}\Big|_{z'=0}=\frac1{4\pi}\Bigl[\frac{z-z'}{|\vb r-\vb r'|^3}+\frac{z+z'}{|\vb r-\vb r'^*|^3}\Bigr]_{z'=0}=\frac z{2\pi|\vb r-\vb r'|^3} .
$$

::anchor{id="thm-half-space"}
**定理 4**　设$g$在平面$z=0$上连续，在一个有界的范围以外为零。则${u(\vb r)=\iint\frac z{2\pi|\vb r-\vb r'|^3}\,g(x',y')\,\dd x'\dd y'}$（$\vb r'=(x',y',0)$，对整个平面积分）在$z>0$里调和，$\vb r$趋于平面上的点时$u$趋于那里的$g$，$|\vb r|\to\infty$时$u\to0$；这样的$u$只有这一个。$\frac z{2\pi|\vb r-\vb r'|^3}$叫作半空间的泊松核（Poisson kernel）。

:::proof
**证明思路**：$V$无界，不能用定理 3，直接验证。核是$-\frac1{2\pi}\pdv{}z\frac1{|\vb r-\vb r'|}$，$z>0$时光滑、对$\vb r$调和；$g$连续、只在有界的范围里不为零，求导可以移进积分号（区间上见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)，这里同理），所以$u$调和，远处$u\to0$。核是正的，用极坐标（polar coordinates），它在平面上的积分是$\int_0^\infty\frac{zs}{(s^2+z^2)^{3/2}}\,\dd s=1$；$z\to0$时，离垂足超过$\rho$的部分只有$\frac z{\sqrt{\rho^2+z^2}}\to0$，权重集中到垂足，所以$u\to g$。唯一：差在平面上为$0$、在远处趋于零，在越来越大的半球上用:term[极值原理]{id="math.pde.maximum-principle"}。
:::

$u$是边界值的加权平均，核就是权重。边界情况：$g=1$时公式给出$u=1$，在远处不趋于零，$1+z$也取到同样的边界值。

## 几何图像

![示意图。一条水平的横线是平面 z = 0，上方涂成浅蓝色，写着 V（z > 0）。横线上方有一个蓝色圆圈，里面是加号，标着点源 r′；正下方、横线另一侧同样远处有一个虚线圆圈，里面是减号，标着镜像点，名字是 r′ 右上角加星号，两个圆圈由一条和横线垂直的点线连着。横线左边的圆点 Q 到两个圆圈各连一条蓝线，两条蓝线上画着等长的记号，旁边写着等长、影响抵消、G = 0。右上方的圆点 r 到两个圆圈各连一条虚线，分别标着 r 到点源、到镜像点的距离。横线右边画着一支朝下的绿色箭头，标着 n。](image-point.svg)

半空间$z>0$的竖直截面，浅色的是$V$。$\vb r'$处是点源，$\vb r'^*$处是镜像点，一正一负、关于平面对称：平面上任一点$Q$到两者的蓝线一样长，影响抵消，所以边界上:term[格林函数]{id="math.pde.greens-function"}是$0$。$V$里的$\vb r$到两者的距离是两条虚线，$G(\vb r,\vb r')$就是$\frac1{4\pi}$乘它们的倒数之差。绿箭头是外法向$\vb n$，朝$V$的外面，即$-z$方向。

电磁学的:term[镜像法]{id="physics.electromagnetism.method-of-images"}是同一个办法，放上去的是:term[镜像电荷]{id="physics.electromagnetism.image-charge"}（image charge），接地的导体平面就是这里的边界（[唯一性定理与镜像法](lesson:physics.electromagnetism.images-uniqueness#def-method-of-images)）。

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

半空间的泊松核在平面上的样子。横轴图上写作 x，是过$\vb r$的垂足的一条直线上，离垂足的距离$s$（往两边走，带正负号），纵轴图上写作 y，$h$是$\vb r$的高度。$h$越小，峰越高越窄，$\vb r$处的值几乎只看正下方的边界值；$h$越大，远处的边界值也有份。权重的总和是$1$，指的是在整个平面上积分，不是曲线下的面积。

点电荷$q$放在接地的导体平面前（高$h$处），平面上:term[感应电荷]{id="physics.electromagnetism.induced-charge"}（induced charge）的面密度除以$-q$，正是这条曲线（[唯一性定理与镜像法](lesson:physics.electromagnetism.images-uniqueness#thm-plane-image)）。上半平面$y>0$的泊松核是$\frac y{\pi((x-x')^2+y^2)}$，在半条$x$轴上积出来，就是[用共形映射解平面调和问题](lesson:math.complex-analysis.conformal-applications#thm-half-plane-step)一节的台阶；在线段上积出来，是线段张的角除以$\pi$（那一节例 1）。

## 例题

### 例 1　圆盘上的边界值

平面$z=0$上，圆盘$x^2+y^2<a^2$里$g=1$，外面$g=0$，$u$由定理 4 的公式给出。求圆心正上方、高$h$处的$u$。

**为什么想到这么做**：$g$在圆周上跳跃，不满足定理 4 的条件，可公式仍给出调和函数，在边界值连续的点取到边界值，这里不证。在圆心正上方，核只依赖到圆心的距离$s$，用极坐标就能积出来。

**推导**：$-\frac h{\sqrt{s^2+h^2}}$对$s$求导是$\frac{hs}{(s^2+h^2)^{3/2}}$，所以

$$
u=\int_0^a\frac h{2\pi(s^2+h^2)^{3/2}}\,2\pi s\,\dd s=1-\frac h{\sqrt{a^2+h^2}} .
$$

$h$比$a$小得多时它接近$1$，大得多时约$\frac{a^2}{2h^2}$。它正是圆盘在那一点张的:term[立体角]{id="physics.electromagnetism.solid-angle"}（solid angle）除以$2\pi$。

## 常见误区

- 「$\frac1R$在$R=0$处趋于无穷，$f(\vb r)\ne0$时$\iiint\Phi f\,\dd V'$就没有意义。」$\frac1R$乘球面积$4\pi R^2$趋于零，积分收敛，求一次导出来的$\frac1{R^2}$乘$4\pi R^2$仍有界，也可积。电磁学[磁矢势](lesson:physics.electromagnetism.vector-potential#thm-vector-potential-integral)一节说的「奇点可积」就是这件事；由积分公式推出电势满足:term[泊松方程]{id="math.pde.poisson-equation"}，:term[磁矢势]{id="physics.electromagnetism.vector-potential"}（magnetic vector potential）的每个直角坐标分量也一样，用的是定理 1，密度要满足它的条件。
- 「定理 3 证明了：$V$有:term[格林函数]{id="math.pde.greens-function"}时，任给的$f$、$g$都有解。」定理 3 先假定光滑的解$u$已经有了，只说它等于右边；右边满不满足方程、取不取到边界值，要另外验证，像定理 4 那样。
- 「$V$无界时，$G$在边界上为$0$就定下来了。」半空间的$G$加上$z'$，在边界上还是$0$，加上去的也调和；要求$|\vb r'|\to\infty$时$G\to0$，才排除了它。
