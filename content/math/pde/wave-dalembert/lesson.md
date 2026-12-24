---
id: math.pde.wave-dalembert
title: |
  一维波动方程与达朗贝尔公式
goal: |
  会用达朗贝尔公式解无界弦的振动，并画出初始扰动怎样分成两列行波。
prerequisites: [math.pde.transport-equation, math.calculus.implicit-differentiation]
minutes: 36
summary: |
  整条直线上，波动方程二阶偏导数连续的解是$F(x-ct)+G(x+ct)$，由初值定出。
status: reviewed
---

## 这一节要回答的问题

一根绷紧的弦，长得看不到头，原来笔直、静止。在中间捏起一个小鼓包，松手。鼓包分成两半，各往一边跑。它们走过以后，弦又回到原来的位置。

换一种办法：弦还是直的，用小槌在中间敲一下。刚敲完时形状没变，只是那一小段有了向上的速度。这一下也往两边传开。等它走过以后，弦还会回到原来的位置吗？

[弦的波动方程](lesson:physics.oscillations-waves.wave-equation)一节说，无限长的弦上，:term[波动方程]{id="math.pde.wave-equation"}（wave equation）的每个解都是两列反向:term[行波]{id="math.pde.traveling-wave"}（traveling wave）之和。它的证明留到了这里。有了它，就能由开始时的形状和速度，算出以后任何时刻的弦。

## 讲解

### 特征坐标与通解

$\partial_t$、$\partial_x$分别表示对时间和对位置求偏导数（partial derivative）。$u$的二阶偏导数（second-order partial derivative）连续时，${u_{xt}=u_{tx}}$，所以

$$
(\partial_t-c\partial_x)(\partial_t+c\partial_x)u=u_{tt}-c^2u_{xx}.
$$

里面一层$u_t+cu_x$是:term[输运方程]{id="math.pde.transport-equation"}（transport equation）的左边，也就是沿直线${x-ct=}$常数的变化率。外面一层是沿直线${x+ct=}$常数的变化率。所以方程${u_{tt}=c^2u_{xx}}$和这两族直线分不开。

::anchor{id="def-wave-equation"}
方程$u_{tt}=c^2u_{xx}$（$c$是正常数）叫作一维的:term[波动方程]{id="math.pde.wave-equation"}，$c$叫作波速；三维的波动方程是$u_{tt}=c^2(u_{xx}+u_{yy}+u_{zz})$。

读法：弦上一点的加速度，和弦在那里弯得多厉害成正比。

为什么这样定义：弦就满足它。均匀、柔软的弦，斜率很小，重力和阻尼不计时，横向位移满足${y_{tt}=v^2y_{xx}}$，见[弦的波动方程](lesson:physics.oscillations-waves.wave-equation#thm-string-equation)。那里的位移$y$就是这里的$u$，波速在那里记作$v$。

照[偏微分方程与分类](lesson:math.pde.pde-basics#def-classification)算，${B^2-AC=c^2>0}$，它是:term[双曲型方程]{id="math.pde.hyperbolic-equation"}（hyperbolic equation）。

边界情况：弦有硬度或受阻尼时，方程要多出别的项，就不再是波动方程。

::anchor{id="def-characteristic-coordinates"}
令$\xi=x-ct$、$\eta=x+ct$（$\xi$、$\eta$只是新坐标的名字），它们叫作特征坐标（characteristic coordinates）。直线$\xi=$常数是$u_t+cu_x=0$的:term[特征线]{id="math.pde.characteristic-curve"}（characteristic curve），$\eta=$常数是$u_t-cu_x=0$的，这两族直线合起来叫作波动方程的特征线。

读法：一个人以速度$c$向右跑，他的$\xi$始终不变，就是出发时的位置。向左跑的人，始终不变的是$\eta$。

为什么这样定义：由两个特征坐标能反过来求出$x$、$t$，

$$
x=\frac{\xi+\eta}2,\qquad t=\frac{\eta-\xi}{2c},
$$

所以它们可以当新坐标用。沿一条特征线走，只有一个特征坐标在变。

边界情况：这里用到了${c\ne0}$。${c=0}$时${\xi=\eta=x}$，两族特征线并成了一族。这时知道两个特征坐标，也求不出$t$。

::anchor{id="thm-general-solution"}
**定理 1**　设$u$在整个$(x,t)$平面上二阶偏导数连续。$u$满足波动方程，当且仅当$u=F(x-ct)+G(x+ct)$，其中$F$、$G$是二阶可导（twice differentiable）的一元函数。

读法：这样的解不多不少，都是一列向右跑的波加一列向左跑的波。

:::proof
**证明思路**：记${u(x,t)=w(\xi,\eta)}$。由[多个自变量的链式法则](lesson:math.vector-calculus.multivariable-chain-rule#thm-chain-rule-partial)（chain rule），

$$
u_x=w_\xi+w_\eta,\qquad u_t=-cw_\xi+cw_\eta .
$$

再求一次。混合偏导数（mixed partial derivative）用施瓦茨定理（Schwarz's theorem，见[偏导数](lesson:math.vector-calculus.partial-derivatives#thm-schwarz)）合并，得

$$
\begin{aligned}
u_{xx}&=w_{\xi\xi}+2w_{\xi\eta}+w_{\eta\eta},\\
u_{tt}&=c^2\bigl(w_{\xi\xi}-2w_{\xi\eta}+w_{\eta\eta}\bigr).
\end{aligned}
$$

所以${u_{tt}-c^2u_{xx}=-4c^2w_{\xi\eta}}$，方程就是${w_{\xi\eta}=0}$。

它说的是，$w_\xi$不随$\eta$变，只是$\xi$的函数。再对$\xi$积分，得${w=F(\xi)+G(\eta)}$。这里$G(\eta)$是积分常数：它不随$\xi$变，却可以随$\eta$变。

反方向是[偏导数](lesson:math.vector-calculus.partial-derivatives)第 5 题。
:::

$F(x-ct)$是以速度$c$向右传播的:term[行波]{id="math.pde.traveling-wave"}，$G(x+ct)$向左传播。方程是线性的，由:term[叠加原理]{id="math.pde.superposition-principle"}（superposition principle），两列反向行波之和仍是解。

定理 1 说的更多：整个平面上二阶偏导数连续的解，只有这一种。所以通解（general solution）里有两个任意的一元函数，只要求它们的二阶导数连续。

### 达朗贝尔公式

给定开始时弦的形状$\varphi$和各点的速度$\psi$，求以后的$u$，这是一个:term[初值问题]{id="math.pde.initial-value-problem"}（initial value problem）：

$$
u(x,0)=\varphi(x),\qquad u_t(x,0)=\psi(x).
$$

由定理 1，只要找出$F$、$G$。令${t=0}$，得

$$
F(x)+G(x)=\varphi(x),\qquad -cF'(x)+cG'(x)=\psi(x).
$$

第二式从$0$到$x$积分，再除以$c$：

$$
G(x)-F(x)=\frac1c\int_0^x\psi(s)\dd s+k ,
$$

$k$是常数。和第一式联立：

$$
\begin{aligned}
F(x)&=\frac{\varphi(x)}2-\frac1{2c}\int_0^x\psi(s)\dd s-\frac k2,\\
G(x)&=\frac{\varphi(x)}2+\frac1{2c}\int_0^x\psi(s)\dd s+\frac k2.
\end{aligned}
$$

前一式里的$x$换成$x-ct$，后一式里的换成$x+ct$，再相加。$k$消掉了，两个积分合成一个从$x-ct$到$x+ct$的积分。

::anchor{id="thm-dalembert"}
**定理 2（:term[达朗贝尔公式]{id="math.pde.dalembert-formula"}，d'Alembert's formula）**　设$\varphi$有连续的二阶导数（second derivative），$\psi$有连续的导数。:term[波动方程]{id="math.pde.wave-equation"}在整个$(x,t)$平面上满足$u(x,0)=\varphi(x)$、$u_t(x,0)=\psi(x)$的二阶偏导数连续的解恰好有一个，就是$u(x,t)=\frac12\bigl[\varphi(x-ct)+\varphi(x+ct)\bigr]+\frac1{2c}\int_{x-ct}^{x+ct}\psi(s)\dd s$。

读法：$t$时刻$x$处的位移由两部分加起来。一部分是左右各相距$ct$的两点处，初位移的平均。另一部分由这两点之间的初速度累积而来。

:::proof
**证明思路**：上面的推导说明，这样的解只能是这个式子，所以至多有一个。反过来要验证它确实是解。对积分的上下限求导时，用[微积分基本定理](lesson:math.calculus.fundamental-theorem#thm-ftc)（fundamental theorem of calculus）。完整的验证见第 6 题。
:::

为什么是这个样子：分两种开始方式看。

- 捏起来再松手，${\psi=0}$，只剩前一部分。开始时的形状分成两半，高度减半，各以速度$c$向左右跑开（见几何图像）。
- 敲一下，${\varphi=0}$，只剩积分。被推动的每一小段，影响都以速度$c$向两边扩展。所以$t$时刻$x$处要把$[x-ct,x+ct]$上的初速度都算进来。

边界情况：$\varphi$带折角时（如三角形的脉冲），公式照样给出一个函数。可它在一些点没有二阶偏导数，只是放宽了意思的解（第 7 题）。

### 依赖区域与有限传播速度

由定理 2，算$u(x_0,t_0)$只用到两样东西：

- $\varphi$在$x_0-ct_0$、$x_0+ct_0$两点的值
- $\psi$在区间$[x_0-ct_0,x_0+ct_0]$上的值

过点$(x_0,t_0)$的两条:term[特征线]{id="math.pde.characteristic-curve"}往下走，在${t=0}$时正好到达这两点。它们和$x$轴围成一个三角形（几何图像的左图）。

::anchor{id="def-domains"}
设$t_0>0$。区间$[x_0-ct_0,x_0+ct_0]$叫作点$(x_0,t_0)$的依赖区间（interval of dependence），它和点$(x_0,t_0)$围成的三角形叫作:term[依赖区域]{id="math.pde.domain-of-dependence"}（domain of dependence）。反过来，$t=0$时$x_1$处的初值只能影响满足$|x-x_1|\le ct$的点$(x,t)$（$t\ge0$），这个以$(x_1,0)$为顶点、向上张开的角形区域叫作$x_1$的:term[影响区域]{id="math.pde.domain-of-influence"}（domain of influence）。

读法：依赖区域往回看，问这一点「听得到」哪些初值。影响区域往后看，问一处的初值「传得到」哪些点。

为什么这样定义：改动依赖区间以外的初值，$u(x_0,t_0)$不变。所以要知道一点在某个时刻的位移，不必知道整条弦的初值，只要这一段。

边界情况：依赖区间的两端只用到$\varphi$，中间只用到$\psi$。所以只改$\varphi$在区间内部的值，$u(x_0,t_0)$也不变。

::anchor{id="thm-finite-speed"}
**定理 3（:term[有限传播速度]{id="math.pde.finite-propagation-speed"}，finite propagation speed）**　设$\varphi$、$\psi$满足定理 2 的条件，并且在区间$[a,b]$以外都是$0$。那么$t>0$时，定理 2 的解在$[a-ct,b+ct]$以外都是$0$：扰动传开的速度不超过$c$。

读法：离得越远的地方，要等越久才可能动起来。

:::proof
**证明思路**：先看${x>b+ct}$。依赖区间$[x-ct,x+ct]$整个在$b$的右边。那里的初值都是$0$，所以${u(x,t)=0}$。${x<a-ct}$时同理。
:::

从一点往上画的两条特征线，很像狭义相对论里:term[光锥]{id="physics.special-relativity.light-cone"}（light cone）的两条光线。从这一点发出的信号，传不出它们夹住的范围。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-8, 8], y: [-0.1, 1.1] }
functions:
  - expr: "exp(-x^2)"
    label: |
      $t=0$时的形状$\varphi$
  - expr: "(1 + m)/2*exp(-(x - s)^2) + (1 - m)/2*exp(-(x + s)^2)"
    label: |
      $t$时刻的$u$
sliders:
  - name: s
    min: 0
    max: 6
    step: 0.05
    default: 2
    label: |
      时间$t$（$c=1$）
  - name: m
    min: -1
    max: 1
    step: 0.25
    default: 0
    label: |
      初速度$\psi=-m\varphi'$的系数$m$
:::

图上是${c=1}$、${\varphi(x)=e^{-x^2}}$时的解。纵轴图上写作 y，是$u$。蓝线是开始时的形状，橙线是$t$时刻的弦。

先让${m=0}$，各点开始时都静止。拖动时间滑块，鼓包分成两个形状相同、高度减半的鼓包，各以速度$c$向左右跑开。分开以后，它们各自保持形状。这是[弦的波动方程](lesson:physics.oscillations-waves.wave-equation)第 6 题讨论过的。

再拖动$m$。开始时的形状不变，初速度改变了两半的高低。${m=1}$时整个鼓包向右跑，不再分开。

![两幅图并排，都是 (x, t) 平面。左图：点 (x₀, t₀) 处的两条特征线 x − ct = 常数、x + ct = 常数往下走，到达 x 轴上的 x₀ − ct₀ 和 x₀ + ct₀，围成一个浅色的三角形，标着「依赖区域」；x 轴上这两点之间的一段加粗，标着「依赖区间」。右图：从 x 轴上的点 x₁ 出发的两条特征线向上张开，夹住一个浅色的角形区域，标着「影响区域」。](dependence.svg)

左图是点$(x_0,t_0)$的:term[依赖区域]{id="math.pde.domain-of-dependence"}。过这一点的两条:term[特征线]{id="math.pde.characteristic-curve"}往下走，在$x$轴上截出依赖区间，就是加粗的一段。$u(x_0,t_0)$只由这一段上的初值决定。

右图是$x_1$的:term[影响区域]{id="math.pde.domain-of-influence"}。从$(x_1,0)$出发的两条特征线向上张开，$x_1$处的初值只能影响夹在它们中间的点。

## 例题

### 例 1　只给初速度

接开头的问题，敲之前弦是直的，${\varphi=0}$。敲完时的速度取一个好算的样子，都向上，中间大，越往两边越小：${\psi(x)=\frac1{1+x^2}}$。只敲动一小段的情形见第 4 题。

求$u(x,t)$。很久以后，弦上每一点的位移趋于多少？

**为什么想到这么做**：${\varphi=0}$，:term[达朗贝尔公式]{id="math.pde.dalembert-formula"}只剩积分那一项。$\frac1{1+s^2}$的原函数（antiderivative）是$\arctan s$。

**推导**：由定理 2，

$$
u(x,t)=\frac1{2c}\int_{x-ct}^{x+ct}\frac{\dd s}{1+s^2}=\frac{\arctan(x+ct)-\arctan(x-ct)}{2c}.
$$

固定$x$，让${t\to+\infty}$。这时$\arctan(x+ct)$趋于$\frac\pi2$。$\arctan(x-ct)$趋于$-\frac\pi2$。所以${u\to\frac\pi{2c}}$。

这个数和$x$无关。敲的这一下走过以后，弦并不回到原来的位置，而是被整体抬高，停在高$\frac\pi{2c}$的地方。那时它又变直了，哪里都不弯，也就没有力拉它回去。

抬高是一处一处轮到的。不管过了多久，足够远的地方仍几乎没动。真实的弦两端固定，波到了那里会倒着弹回来（第 5 题），弦就不会这样停在高处。

### 例 2　什么时候开始动

再看捏起来的鼓包。取${c=1}$，${\psi=0}$。$\varphi$有连续的二阶导数，在$(-1,1)$里是正的，在外面是$0$。

${x=4}$处的弦什么时候开始动？什么时候又静止下来？

**为什么想到这么做**：${\psi=0}$时，$u(4,t)$只用到:term[依赖区间]{id="math.pde.domain-of-dependence"}两个端点处$\varphi$的值。看端点$4-t$、$4+t$什么时候落进$(-1,1)$。

**推导**：${t>0}$时，右端点$4+t$总在$(-1,1)$以外。所以${u(4,t)=\frac12\varphi(4-t)}$，只看左端点$4-t$：

- ${t\le3}$时，它还没有进入$(-1,1)$，${u=0}$。
- ${3<t<5}$时，它在$(-1,1)$里，${u>0}$。
- ${t\ge5}$时，它已经离开，$u$又是$0$。

这里的弦在${t=3}$以前不动，${t=5}$以后又停在原来的位置。向右跑的那半个鼓包宽$2$，以速度$1$经过这里，正好用了$2$的时间。和例 1 不同，它走过以后什么也没留下。

## 常见误区

- 「开始时的鼓包，总是分成两个一样的半高鼓包。」这是开始时各点都静止的情形。有初速度时，两半一般不一样高。各点的初速度是$-c\varphi'(x)$时，${u=\varphi(x-ct)}$，整个鼓包向右跑，一点也不往左分（几何图像里${m=1}$的情形）。
- 「通解里的$F$、$G$由解$u$唯一确定。」不对。一个加上常数$k$，另一个减去$k$，给出的是同一个解。推导:term[达朗贝尔公式]{id="math.pde.dalembert-formula"}时多出的常数，最后正是这样消掉的。
