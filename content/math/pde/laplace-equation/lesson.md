---
id: math.pde.laplace-equation
title: |
  拉普拉斯方程与调和函数
goal: |
  会证明调和函数的平均值性质和极值原理，并用极值原理证明拉普拉斯方程和泊松方程的狄利克雷问题的解唯一。
prerequisites: [math.pde.pde-basics, math.vector-calculus.divergence-theorem, math.vector-calculus.vector-identities, math.vector-calculus.greens-theorem]
minutes: 42
summary: |
  $V$有界、$u$连同边界连续、$\Delta u=0$：边界上取得到最值，边界值定出$u$。
status: reviewed
---

## 这一节要回答的问题

一块铁板里没有热源，上下两面绝热，四周的温度固定不变，过很久，板里各处的温度不再变化。最热的地方会在板的正中间吗？四周的温度给定以后，里面的温度是不是也就定了？

## 讲解

### 拉普拉斯方程与泊松方程

平面上，$x^2-y^2$满足${u_{xx}+u_{yy}=0}$。空间里，$\frac1r$在原点以外也类似，这里${r=|\vb r|}$。先对$x$求两次偏导数：

$$
\Bigl(\frac1r\Bigr)_{xx}=-\frac1{r^3}+\frac{3x^2}{r^5} .
$$

$y$、$z$两项同样。三项加起来是

$$
-\frac3{r^3}+\frac{3(x^2+y^2+z^2)}{r^5}=-\frac3{r^3}+\frac3{r^3}=0 .
$$

$u_{xx}+u_{yy}+u_{zz}$就是[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)（Laplacian）$\nabla^2u$，这里写成$\Delta u$。平面上只有前两项。

::anchor{id="def-laplace-equation"}
方程$\Delta u=0$叫作:term[拉普拉斯方程]{id="math.pde.laplace-equation"}（Laplace's equation），它的二阶偏导数（second-order partial derivative）连续的解就是[调和函数](lesson:math.vector-calculus.vector-identities#def-harmonic)（harmonic function）；方程$-\Delta u=f$（$f$是给定的函数）叫作:term[泊松方程]{id="math.pde.poisson-equation"}（Poisson's equation）。

读法：$\Delta u$比较一点和它周围很小一圈的平均值。拉普拉斯方程说两者不差什么，泊松方程说差多少由$f$给定。

为什么这样定义：它们描述不随时间变化的状态。没有热源时，不再变化的温度满足${\Delta u=0}$。有热源时满足${-\Delta u=f}$，$f$和发热的强弱成正比。条件见[热方程的推导](lesson:math.pde.heat-equation)。

方程里带上负号，正的$f$就是源。静电学的[泊松方程](lesson:physics.electromagnetism.poisson-equation#thm-poisson)是${\nabla^2\varphi=-\frac\rho{\varepsilon_0}}$，这时${f=\frac\rho{\varepsilon_0}}$。有的书写${\Delta u=f}$，差一个号。

边界情况：同一个式子，在平面上调和，在空间里不一定。以$\ln r$为例，

$$
(\ln r)_{xx}=\frac1{r^2}-\frac{2x^2}{r^4} .
$$

平面上两项相加是$0$，它在原点以外调和。空间里三项相加是$\frac1{r^2}$，不调和。

### 狄利克雷问题

铁板的问题，是已知四周的$u$，求里面的$u$。

::anchor{id="def-dirichlet-problem"}
设空间的一块$V$不含边界$\partial V$，每一点周围都有一个小球整个在$V$里。给定$V$里的$f$和$\partial V$上连续的$g$，求$u$：在$V$里二阶偏导数连续、$-\Delta u=f$，在$V$连同边界上连续，$\partial V$上$u=g$。这个:term[边值问题]{id="math.pde.boundary-value-problem"}（boundary value problem）叫作:term[狄利克雷问题]{id="math.pde.dirichlet-problem"}（Dirichlet problem）；平面上写$D$，球换成圆盘。

读法：里面处处满足方程，边上取给定的值，从里面走到边上没有跳跃。

为什么这样定义：最后一条不能少。$u$不连到边界的话，随便取一个满足方程的函数，在边界上另外规定成$g$就算解，$g$等于没给。

边界情况有两种：

- $V$伸到无穷远时，解可以不止一个。取半空间（half-space）${z>0}$，里面没有源，边界值是零。${u=0}$和${u=z}$都是解。
- 边界值有跳跃，例如铁板的四周一段热、一段冷。这时$u$没法一直连续到跳跃的点。要改成只要求在别处连续，再要求$u$有界，见[用共形映射解平面调和问题](lesson:math.complex-analysis.conformal-applications#thm-uniqueness)。

### 平均值性质

[拉普拉斯算子](lesson:math.vector-calculus.vector-identities#def-laplacian)的定义说过，平面上半径$r$的小圆周上，$u$的平均值（average value）约是圆心的值加$\frac{r^2}4\Delta u$。$u$调和时，后一项是零。这时不论圆多大，只要整个圆盘都在$u$调和的范围里，两者就恰好相等。

::anchor{id="thm-mean-value"}
**定理 1（:term[平均值性质]{id="math.pde.mean-value-property"}，mean value property）**　设$u$在$V$里调和，$B_a(\vb r_0)$是以$\vb r_0$为球心、$a$为半径的球，连同球面$\partial B_a(\vb r_0)$都在$V$里。则球心的值等于球面上的平均值，$u(\vb r_0)=\frac1{4\pi a^2}\oint_{\partial B_a(\vb r_0)}u\,\dd a$；平面上换成圆周，$u(\vb r_0)=\frac1{2\pi a}\oint u\,\dd s$。

读法：球心的值就是球面上的平均。球大球小都一样。

:::proof
**证明思路**：记$m(\rho)$是$u$在球面$\partial B_\rho(\vb r_0)$上的平均值。要证它不随$\rho$变。

第一步，换到单位球面上。球面上的点写成$\vb r_0+\rho\vb n$，$\vb n$是单位向量。面积放大$\rho^2$倍，正好和分母里的约掉：

$$
m(\rho)=\frac1{4\pi}\oint_{|\vb n|=1}u(\vb r_0+\rho\vb n)\,\dd a .
$$

第二步，对$\rho$求导。$u$的偏导数（partial derivative）连续，求导可以移进积分号。区间上的情形见[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)，球面上同理。由链式法则（chain rule），被积函数（integrand）变成$\nabla u\cdot\vb n$。

第三步，$\vb n$正是球面的外法向（outward normal），由散度定理（divergence theorem）

$$
m'(\rho)=\frac1{4\pi\rho^2}\oint_{\partial B_\rho(\vb r_0)}\nabla u\cdot\dd\vb a=\frac1{4\pi\rho^2}\iiint_{B_\rho(\vb r_0)}\Delta u\,\dd V=0 .
$$

所以$m$在${0<\rho\le a}$上不变。${\rho\to0}$时它趋于$u(\vb r_0)$，因此一直等于$u(\vb r_0)$。

平面上改用[格林公式](lesson:math.vector-calculus.greens-theorem#thm-green-flux)（Green's theorem）的通量（flux）形式。
:::

${\Delta u\ne0}$时，第三步的式子也有用。$\rho$很小时，

$$
m'(\rho)\approx\frac\rho3\Delta u(\vb r_0),\qquad m(\rho)\approx u(\vb r_0)+\frac{\rho^2}6\Delta u(\vb r_0).
$$

为什么重要：[调和函数](lesson:math.vector-calculus.vector-identities#def-harmonic)「在每一点都等于周围的平均值」，说的就是它。电磁学的[电势](lesson:physics.electromagnetism.poisson-equation#thm-mean-value)、复分析的[平面情形](lesson:math.complex-analysis.maximum-modulus#thm-mean-value)各有证法。

边界情况：球要整个在$V$里，只有球面在$V$里不够。例如$\frac1{|\vb r-\vb p|}$在$\vb p$以外调和。看半径$a$的球面，结果见[球壳定理](lesson:physics.newtonian-mechanics.shell-theorem#thm-shell)一节：

- 球面不围着$\vb p$时，平均值等于球心的值。
- 球面围着$\vb p$时，平均值是$\frac1a$，和球心的值对不上。

### 极值原理

看$x^2-y^2$在圆盘${x^2+y^2\le1}$上的值。最大是$1$，最小是$-1$，都在圆周上取到。

::anchor{id="thm-maximum-principle"}
**定理 2（:term[极值原理]{id="math.pde.maximum-principle"}，maximum principle）**　设$V$（平面上是$D$）有界，$u$在$V$连同边界上连续、在$V$里调和，则$u$在$V$连同边界上的最大值和最小值都能在$\partial V$上取到。

读法：要找最高和最低的值，只看边上就够了。

:::proof
**证明思路**：由[最值定理](lesson:math.vector-calculus.multivariable-limits#thm-extreme-value)（extreme value theorem，空间里同理），$u$取到最大值$M$。如果是在$\partial V$上取到，就证完了。所以设它在$V$里的一点$P$取到。

记$d$是$P$到边界的距离，取${0<\rho<d}$。球$B_\rho(P)$连同球面都在$V$里。球面上处处${u\le M}$，由定理 1，平均值却是$M$。

$M-u$连续，不小于$0$，在球面上的平均值是$0$，只能处处为零。每个这样的$\rho$都行，所以$B_d(P)$里处处${u=M}$。

$\partial V$上离$P$最近的点，就在$B_d(P)$的球面上。由连续性，那里也是$M$。最小值看$-u$。
:::

取$V$为小球，说的就是[没有坑、没有包](lesson:math.vector-calculus.vector-identities#def-harmonic)。

回到铁板。不管四周的温度怎样给，最热、最冷的地方都能在四周找到，板的里面不会比四周都热。

最大、最小都管，所以叫极值原理。电磁学[波导](lesson:physics.electromagnetism.waveguides#thm-no-tem)一节用的是平面的情形。

边界情况：$V$要有界。半空间里${u=z}$在边界上是$0$，里面却要多大有多大。

::anchor{id="thm-strong-maximum"}
**定理 3（强极值原理，strong maximum principle）**　设$V$（平面上是$D$）里任意两点都能用落在$V$里的折线连起来，$u$在$V$里调和，并在$V$里某一点取到最大值或最小值，则$u$在$V$里是常数。

读法：$V$连成一整块时，最热的地方只要有一处在里面，整块就一样热。所以铁板四周的温度不全相同时，正中间一定比四周最热的地方凉。

:::proof
**证明思路**：设最大值$M$在$P$取到，最小值看$-u$。任取$V$里一点$Q$，用折线把它和$P$连起来。要证$Q$处也是$M$。

折线上的点到$\partial V$的距离连续变化，处处为正。由[最值定理](lesson:math.calculus.closed-interval-properties#thm-extreme-value)，它不小于某个${d_0>0}$（没有边界时$d_0$任取）。

取${0<a<d_0}$。沿折线取一串点$P_0,P_1,\dots,P_N$，头一个是$P$，末一个是$Q$。让相邻两点相距小于$a$（几何图像）。

照定理 2 的论证，$B_a(P_0)$里处处${u=M}$。$P_1$在这个球里，所以${u(P_1)=M}$。再对$P_1$用同样的论证。一个球接一个球，最后推到$Q$。
:::

边界情况：$V$要连成一块。设$V$是两个分开的球，在一个里令${u=0}$，在另一个里令${u=1}$。它处处调和，也取到最大值，却不是常数。

### 唯一与比较

::anchor{id="thm-dirichlet-unique"}
**定理 4**　设$V$（平面上是$D$）有界，$u_1$、$u_2$是同一个$f$、边界值分别为$g_1$、$g_2$的:term[狄利克雷问题]{id="math.pde.dirichlet-problem"}的解。则$V$里处处$|u_1-u_2|\le\max_{\partial V}|g_1-g_2|$；特别地，边界值也相同时，解至多一个。

读法：边界值相同，里面就处处相同。边界值改一点，解处处至多改那么一点。

:::proof
**证明**：记${w=u_1-u_2}$。由:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle），它在$V$里满足${\Delta w=0}$。它连同边界连续，在$\partial V$上等于$g_1-g_2$。

由定理 2，$w$的最大值和最小值都能在$\partial V$上取到，所以${|w|\le\max_{\partial V}|g_1-g_2|}$。${g_1=g_2}$时，${w=0}$。
:::

开头的第二问也有了答案：四周的温度定了，里面的也就定了。

所以解可以猜。猜出一个满足方程和边界值的函数，它就是解。电磁学[唯一性定理与镜像法](lesson:physics.electromagnetism.images-uniqueness)靠的就是它。

边界值量得有一点误差，解也只差一点，这一点见[适定性](lesson:math.pde.well-posedness)。

解存不存在是另一回事，这里不证。$V$无界时，定理 4 管不到，要另加条件，见第 6 题。

## 几何图像

![示意图，球画成圆。一块不规则的 V，边界是闭曲线 ∂V，下边凹进去一块，把左右两部分隔开。左下的圆点 P 和右下的圆点 Q 由一条三段的绿色折线连起来，折线绕过凹口，整条落在 V 里。沿折线画了十个一样大的蓝色圆，半径都是 a，圆心都在折线上，每个圆心都落在前一个圆里；以 P 为心的第一个圆颜色浓一些，最后一个以 Q 为心。所有的圆都在 V 里。](ball-chain.svg)

这是定理 3 的证明，球画成圆。折线从$P$绕到$Q$，十个球的球心依次是$P_0,P_1,\dots,P_9$。球的半径$a$比折线到$\partial V$的最短距离小，所以每个球都整个在$V$里。

$u$在$P$取到最大值$M$，第一个球（颜色浓的）里就处处是这个值。第二个球的球心在第一个球里，那里也等于$M$，第二个球里又处处是$M$。这样一直推到$Q$。

平面的情形，复分析叫作[调和函数的最大值原理](lesson:math.complex-analysis.maximum-modulus#thm-min-harmonic)（maximum principle for harmonic functions）。

:::anim{component="function-plot"}
range: { x: [0, 6.2832], y: [-1.8, 1.5] }
functions:
  - expr: "ln(4 + b^2 - 4*b*cos(x))/2"
    label: |
      圆周上的$\ln|\vb r-\vb p|$
  - expr: "ln(2)"
    label: |
      圆心处的值$\ln2$
sliders:
  - name: b
    min: 0.2
    max: 1.8
    step: 0.1
    default: 1
    label: |
      圆周的半径$b$
:::

这是定理 1 在平面上的例子。$\ln|\vb r-\vb p|$在$\vb p$以外调和。$\vb p$离圆心$2$。圆周的半径$b$小于$2$，所以$\vb p$不在圆盘里。

横轴写作 x，是圆周上的点的方向角，从$\vb p$的方向量起。纵轴写作 y。蓝线是圆周上的值，橙线是圆心处的值$\ln2$。

蓝线低于橙线的部分和高于橙线的部分，面积总是一样大，所以平均值总是$\ln2$。$b$越接近$2$，蓝线在$\vb p$的方向上凹得越深，平均值照样不变。

## 例题

### 例 1　圆盘上的解

一块半径为$2$的圆板，里面没有热源，圆周上的温度保持为$x^2y$。求板里不再变化的温度，也就是解:term[狄利克雷问题]{id="math.pde.dirichlet-problem"}：圆盘${x^2+y^2<4}$里${\Delta u=0}$，圆周上${u=x^2y}$。

**为什么想到这么做**：圆周上$4-x^2-y^2$是零。给$x^2y$加上它的多项式倍，边界值不变。挑一个，让$\Delta$抵消。

**推导**：两个多项式的$\Delta$分别是

$$
\Delta(x^2y)=2y,\qquad\Delta\bigl((4-x^2-y^2)y\bigr)=-8y .
$$

后一个乘$\frac14$，就和前一个抵消。所以取

$$
u=x^2y+\frac14(4-x^2-y^2)y=y+\frac{3x^2y-y^3}4 .
$$

它满足${\Delta u=0}$和边界值，由定理 4，解只有它。

圆心处${u=0}$，正是$x^2y$在圆周上的平均值。上半圈热，下半圈冷，上下正好相抵，圆心就不冷不热。

### 例 2　估计中心的值

一块均匀发热的方形薄板，占据${-1<x<1}$、${-1<y<1}$，四边保持在$0$。选好单位，板里不再变化的温度满足${-\Delta u=1}$。设解存在，估计$u(0,0)$。

**为什么想到这么做**：$\frac{x^2+y^2}4$的$\Delta$正好是$1$。所以${w=u+\frac{x^2+y^2}4}$调和，它的边界值又已知，可以用:term[极值原理]{id="math.pde.maximum-principle"}。

**推导**：四边上${w=\frac{x^2+y^2}4}$。两个平方里有一个是$1$，另一个在$0$和$1$之间。所以四边上${\frac14\le w\le\frac12}$。

由定理 2，里面的$w$也在这两个数之间。中心处$w$和$u$相等，所以

$$
\frac14\le u(0,0)\le\frac12 .
$$

没有解出$u$，只看四条边，就把中心的温度夹在了两个数之间。用计算机算，它约是$0.295$。

## 常见误区

- 「调和函数没有比周围都高的包，也没有比周围都低的坑，所以偏导数不会同时为$0$。」不对，${x^2-y^2}$在原点的偏导数都是$0$。它沿$x$轴往上弯，沿$y$轴往下弯，原点是:term[鞍点]{id="math.vector-calculus.saddle-point"}（saddle point），不是包也不是坑。
- 「球面上的平均值等于球里每一点的值。」:term[平均值性质]{id="math.pde.mean-value-property"}只说球心。例如${u=x}$，它在以原点为球心的球面上平均值是$0$，球里别的点的值一般不是$0$。
