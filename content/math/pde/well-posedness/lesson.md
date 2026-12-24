---
id: math.pde.well-posedness
title: |
  适定性
goal: |
  知道适定的问题要满足哪三条，并会举例说明一个定解问题为什么不适定。
prerequisites: [math.pde.wave-dalembert, math.pde.heat-equation, math.calculus.hyperbolic-functions]
minutes: 32
summary: |
  适定：解总存在、唯一，并且连续地依赖于数据；缺一条就不适定。
status: reviewed
---

## 这一节要回答的问题

一根一米长的铁杆，侧面绝热，两端一直插在冰水里。现在量出各处的温度，误差不超过$0.05$度。由它算一小时后的温度，误差不会变大。

反过来，能不能由它算出几分钟以前的温度？方程是现成的，把:term[热方程]{id="math.pde.heat-equation"}（heat equation）的时间倒过来就行。可是只往回推不到四分钟，算出来的温度就可能差两千多万度。

温度计没有坏，每一步也没有算错。毛病出在哪里？

## 讲解

### 三条要求

:term[波动方程]{id="math.pde.wave-equation"}（wave equation）的:term[初值问题]{id="math.pde.initial-value-problem"}（initial value problem），初值足够光滑时恰好有一个解。别的问题不一定这样。例如:term[边值问题]{id="math.pde.boundary-value-problem"}（boundary value problem）$u''=f$，两端都给$u'$。它有时没有解，有时有无穷多个，见[偏微分方程与分类](lesson:math.pde.pde-basics)第 8 题。

要说清有没有解，先得说清什么算解。

::anchor{id="def-classical-solution"}
$k$阶方程的解，如果在所考虑的范围里（不算边界）直到$k$阶的偏导数（partial derivative）都连续，并且连续地取到给定的初值和边界值，就叫作古典解（classical solution）。

读法：方程里的每个导数都真的有，开始时和边上也真的接得上。

为什么这样定义：边界值不必可导，只要求连续地取到。连这也不要求就不行。一个在${t>0}$时满足方程的函数，在${t=0}$处硬改成初值，也会算解，条件就等于没给。

边界情况有两种：

- 带折角的不是古典解。例如分析力学[场的拉格朗日表述](lesson:physics.analytical-mechanics.field-lagrangian)第 4 题的三角形脉冲。它只是放宽了意思的解，见[一维波动方程与达朗贝尔公式](lesson:math.pde.wave-dalembert)第 7 题。
- 会跳跃的也不是，见[非线性一阶方程与激波](lesson:math.pde.burgers-shocks)。

::anchor{id="def-well-posed"}
方程连同定解条件（auxiliary conditions）叫作定解问题（problem with auxiliary conditions），初值、边界值和源（source，方程里不含$u$及其偏导数的项）统称数据（data）。如果对所考虑的每一组数据，古典解（1）存在，（2）只有一个，（3）连续地依赖于数据（continuous dependence on the data），即数据改动得足够小时，解的改动就要多小有多小，就说这个问题是:term[适定]{id="math.pde.well-posed"}（well-posed）的；缺一条就说它不适定（ill-posed）。

读法：总有解，只有一个解，数据差一点，解也只差一点。

为什么这样定义：这三条是阿达马（Jacques Hadamard）提出的。前两条说条件给得不多不少。第三条说测量的误差毁不掉答案。

边界情况：

- 改动怎样量，要先说好。本节看两个函数处处相差不超过多少，时间只看有限的一段。
- 常微分方程（ordinary differential equation）的初值问题，也可能缺第二条，见[微分方程与方向场](lesson:math.ode.what-is-ode#def-ivp)。

### 波动方程的初值问题

::anchor{id="thm-wave-continuous"}
**定理**　设$u_1$、$u_2$是:term[波动方程]{id="math.pde.wave-equation"}${u_{tt}=c^2u_{xx}}$在整个平面上的古典解，${u_i(x,0)=\varphi_i(x)}$，${(u_i)_t(x,0)=\psi_i(x)}$（${i=1,2}$）。若处处${|\varphi_1-\varphi_2|\le\delta}$、${|\psi_1-\psi_2|\le\delta}$，则${t\ge0}$时处处${|u_1-u_2|\le(1+t)\delta}$。

读法：初位移的误差不会放大，初速度的误差随时间累积。

:::proof
**证明**：由:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle），${w=u_1-u_2}$也是解，初值是$\varphi_1-\varphi_2$、$\psi_1-\psi_2$。由:term[达朗贝尔公式]{id="math.pde.dalembert-formula"}（d'Alembert's formula），

$$
|w(x,t)|\le\frac12(\delta+\delta)+\frac1{2c}\int_{x-ct}^{x+ct}\delta\dd s=\delta+t\delta .
$$
:::

只看${0\le t\le t_1}$。要使${|u_1-u_2|\le\varepsilon}$，取${\delta=\frac\varepsilon{1+t_1}}$就行，所以第三条成立。存在、唯一见[一维波动方程与达朗贝尔公式](lesson:math.pde.wave-dalembert#thm-dalembert)的定理 2。

所以初值像那里一样光滑时，在有限的时间里，波动方程的:term[初值问题]{id="math.pde.initial-value-problem"}是:term[适定]{id="math.pde.well-posed"}的。

### 反向的热方程

回到开头的铁杆。取适当的长度单位，使杆长是$\pi$。记$u(x,t)$是往回推时间$t$时的温度。时间倒过来，:term[热方程]{id="math.pde.heat-equation"}就变了号：

$$
\begin{aligned}
&u_t=-Du_{xx}\ \ (0<x<\pi,\ D>0),\\
&u(0,t)=u(\pi,t)=0,\qquad u(x,0)=\varphi(x).
\end{aligned}
$$

给它初值${\varphi=\frac1n\sin nx}$，$n$是正整数。可以验证，

$$
u_n=\frac1ne^{Dn^2t}\sin nx
$$

是解。初值是$0$时，${u=0}$是解。这两个初值处处相差不超过$\frac1n$，$n$大时要多小有多小。

再看两个解差多少。固定${t>0}$，由[微分中值定理](lesson:math.calculus.mean-value-theorem)第 5 题的${e^x\ge1+x}$，$u_n$的最大值

$$
\frac1ne^{Dn^2t}>\frac1n\cdot Dn^2t=Dnt ,
$$

它随$n$趋于无穷。所以第三条不成立，这个问题不:term[适定]{id="math.pde.well-posed"}。

方程是线性的，换成别的初值也一样。现在的温度量错了$\frac1n\sin nx$，推回去就差$u_n$。取${D=1}$、${n=20}$，初值的误差不超过$0.05$。到${t=0.05}$，解的误差已有约$2.4\times10^7$。

换成开头的铁杆：长一米，铁的:term[扩散系数]{id="math.pde.diffusion-coefficient"}（diffusion coefficient）约是$2.3\times10^{-5}\,\mathrm{m^2/s}$。照[热方程的推导](lesson:math.pde.heat-equation)里的办法换单位，这段时间约合$220$秒。所以往回推不到四分钟，就可能差两千多万度。毛病不在温度计，在问题本身。

正向的热方程里，起伏$\sin nx$按$e^{-Dn^2t}$变小，越细的消失得越快。倒过来，越细的就放得越大。而量出的温度，总带着细小的误差。

### 阿达马的例子

阿达马的例子是:term[椭圆型方程]{id="math.pde.elliptic-equation"}（elliptic equation）${u_{tt}+u_{xx}=0}$。它和:term[波动方程]{id="math.pde.wave-equation"}只差一个号。他给它初值${u(x,0)=0}$、${u_t(x,0)=\frac1n\sin nx}$。

$\sinh$（双曲正弦，hyperbolic sine）求两次导回到自己，所以可以验证

$$
u=\frac1{n^2}\sinh nt\,\sin nx
$$

是解。初值是$0$时，${u=0}$是解。两组初值处处相差不超过$\frac1n$。

固定${t>0}$，看解的最大值$\frac1{n^2}\sinh nt$。${e^{nt}=(e^{nt/3})^3>\frac{n^3t^3}{27}}$，比$n^2$增长得快，所以最大值随$n$趋于无穷。${n=100}$时，初速度不超过$0.01$。到${t=0.15}$，解已到约$163$。

所以椭圆型方程的这个:term[初值问题]{id="math.pde.initial-value-problem"}不:term[适定]{id="math.pde.well-posed"}。[场的拉格朗日表述](lesson:physics.analytical-mechanics.field-lagrangian)第 2 题第 3 级提示说「它的解会指数增长」的，就是这样的方程。

两个例子的毛病一样：起伏越细，放大得越厉害，没有一个倍数管得住。

${u_{tt}+u_{xx}=0}$就是:term[拉普拉斯方程]{id="math.pde.laplace-equation"}（Laplace's equation），$t$只是一个坐标。和它相配的是:term[边值问题]{id="math.pde.boundary-value-problem"}，见[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation)。

### 什么条件配什么方程

| 方程 | 常见的定解条件 |
| --- | --- |
| :term[双曲型]{id="math.pde.hyperbolic-equation"}（hyperbolic），如${u_{tt}=c^2u_{xx}}$ | 初值${u}$、${u_t}$，每个端点再给一个 |
| :term[抛物型]{id="math.pde.parabolic-equation"}（parabolic），如${u_t=Du_{xx}}$，往${t>0}$算 | 初值${u}$，每个端点再给一个 |
| :term[椭圆型]{id="math.pde.elliptic-equation"}（elliptic），如${u_{xx}+u_{yy}=0}$ | 整条边界上给一个 |

初值给几个，看方程对$t$求几次导，见[偏微分方程与分类](lesson:math.pde.pde-basics)第 7 题。:term[输运方程]{id="math.pde.transport-equation"}（transport equation）的端点条件，只能给在:term[特征线]{id="math.pde.characteristic-curve"}（characteristic curve）走进来的一端，见[输运方程与特征线法](lesson:math.pde.transport-equation)第 6 题。

条件配得不对，就会出毛病。例如弦改给两个时刻的形状，见[弦振动与简正模](lesson:math.pde.string-modes)第 7 题。

个数配得对，也不一定:term[适定]{id="math.pde.well-posed"}。前面说的:term[边值问题]{id="math.pde.boundary-value-problem"}，两端各给一个$u'$，就是例子。所以具体的问题还要一个个证，见[能量方法](lesson:math.pde.energy-method)、[拉普拉斯方程与调和函数](lesson:math.pde.laplace-equation)。

## 几何图像

:::anim{component="function-plot"}
range: { x: [0, 3.1416], y: [-0.9, 2.2] }
functions:
  - expr: "exp(s)*sin(x) + 0.02*exp(m^2*s)*sin(m*x)"
    label: |
      初值带误差的解
  - expr: "exp(s)*sin(x)"
    label: |
      初值准确的解
sliders:
  - name: m
    min: 4
    max: 8
    step: 1
    default: 8
    label: |
      误差的$n$
  - name: s
    min: 0
    max: 0.06
    step: 0.002
    default: 0.04
    label: |
      往回推的时间$t$
:::

这是反向的:term[热方程]{id="math.pde.heat-equation"}，${D=1}$。横轴是$x$，纵轴图上写作 y，是$u$。橙线是解$e^t\sin x$，初值是$\sin x$。

蓝线的初值多了一点误差$0.02\sin nx$，它是解$e^t\sin x+0.02e^{n^2t}\sin nx$。把时间滑块拖到$0$，两条线几乎分不开。往回推得越久、$n$越大，蓝线抖得越厉害。照片去模糊也是这样，见[卷积与卷积定理](lesson:math.pde.convolution)第 7 题。

:::anim{component="function-plot"}
range: { x: [0, 6.2832], y: [-1.5, 1.5] }
functions:
  - expr: "sin(m*x)*sinh(m*s)/m^2"
    label: |
      $t$时刻的$u$
  - expr: "sin(m*x)/m"
    label: |
      初速度$u_t(x,0)$
sliders:
  - name: m
    min: 4
    max: 9
    step: 1
    default: 6
    label: |
      正整数$n$
  - name: s
    min: 0
    max: 0.6
    step: 0.02
    default: 0.6
    label: |
      时间$t$
:::

这是阿达马的例子。横轴是$x$，纵轴图上写作 y。橙线是给定的初速度$\frac1n\sin nx$。蓝线是$t$时刻的解$u$，${t=0}$时它贴着横轴。

让$t$停在$0.6$，把$n$从最小拖到最大。橙线越来越矮，蓝线却越来越高。

![三幅图并排，都是矩形，表示求解的范围，上方依次写着双曲型、抛物型、椭圆型，下面一行是对应的方程。前两幅的横轴是 x、纵轴是 t。双曲型的底边画成两道蓝色粗线，标着「两个初值」，左右两边是绿色粗线，标着「端点」，上边是虚线，标着「不给」；抛物型的底边只有一道蓝色粗线，标着「一个初值」，其余和双曲型一样；椭圆型的横轴是 x、纵轴是 y，四条边都是绿色粗线，中间写着「整条边界上给一个」。](conditions.svg)

这是表里的三种配法。粗线是给条件的地方：

- 蓝线是初值，两道线表示给两个。
- 绿线是端点、边界上的条件。
- 虚线处不给，那里的值由方程算出来。

:term[椭圆型]{id="math.pde.elliptic-equation"}的方程没有「开始」，整圈边界都要给。

整条直线没有端点。在那里，热方程还要限制解在远处增长的快慢，解才唯一。见[热核与无界区域上的热方程](lesson:math.pde.heat-kernel)的常见误区。

## 例题

### 例 1　两个条件给在哪里

在整个$(x,t)$平面上看:term[双曲型方程]{id="math.pde.hyperbolic-equation"}${u_{xt}=0}$。$\varphi$、$\psi$、$g$都有连续的二阶导数（second derivative）。配上哪一组条件:term[适定]{id="math.pde.well-posed"}？

（1）${u(x,0)=\varphi(x)}$，${u_t(x,0)=\psi(x)}$。

（2）${u(x,0)=\varphi(x)}$，${u(0,t)=g(t)}$，其中${\varphi(0)=g(0)}$。

**为什么想到这么做**：方程能解出全部的解。代进条件，三条就能逐条核对。

**推导**：$u_x$不随$t$变，所以${u=F(x)+G(t)}$。

（1）${u_t(x,0)=G'(0)}$是常数。所以$\psi$不是常数时，没有解。$\psi$恒等于一个常数$k$时，${u=\varphi(x)+kt+Ct^2}$都是解。其中的常数$C$可以任取。

前两条都不成立，不适定。

（2）两个条件是

$$
F(x)+G(0)=\varphi(x),\qquad F(0)+G(t)=g(t).
$$

两式相加，再用${F(0)+G(0)=\varphi(0)}$，得

$$
u=\varphi(x)+g(t)-\varphi(0).
$$

它确实满足方程和条件，所以解恰好有一个。两个数据处处改动不超过$\delta$时，$u$的改动不超过$3\delta$。三条都成立，这个问题适定。

同样是两个条件，为什么第（1）组不行？方程就是${(u_t)_x=0}$，它自己已经管住了${t=0}$上的$u_t$，不能再任意给。它对$t$只求一次导，初值本来就只该给一个。另一个条件，要给在直线${x=0}$上。

## 常见误区

- 「${u_{tt}+u_{xx}=0}$是不适定的方程。」适不适定，说的是方程连同定解条件。给${t=0}$时的初值，不适定。改成在圆盘的整个圆周上给连续的$u$，就是:term[适定]{id="math.pde.well-posed"}的，见[矩形与圆盘上的拉普拉斯方程](lesson:math.pde.laplace-separation)的定理 2 和它后面的说明。
- 「误差放大了很多倍，问题就不适定。」常微分方程有:term[对初值的敏感依赖]{id="math.ode.sensitive-dependence"}（sensitive dependence on initial conditions）时，误差大致按$e^{\lambda t}$放大（[混沌初步](lesson:math.ode.chaos#def-sensitive)）。可是给定的时间里，倍数有限，仍是连续地依赖于初值。反向的:term[热方程]{id="math.pde.heat-equation"}坏在$n$越大，倍数越大，没有一个数管得住所有的误差。
