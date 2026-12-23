---
id: math.ode.exact-equations
title: |
  恰当方程
goal: |
  会判断一个一阶方程是否恰当，并通过求势函数得到它的解。
prerequisites: [math.ode.what-is-ode, math.vector-calculus.multivariable-chain-rule]
minutes: 25
summary: |
  $M\dd x+N\dd y=0$在$M_y=N_x$时恰当，解就是势函数的等值线。
status: reviewed
---

## 这一节要回答的问题

测量队给一片山坡量坡度，在每一点$(x,y)$报两个数。往东走，每米升高$M(x,y)$米。往北走，每米升高$N(x,y)$米。负数表示下降。

有一队报上来的是${M=-y}$，${N=x}$。不用出门，只算两个偏导数，就能断定没有这样的山坡。凭什么？

另一队报的是${M=x}$，${N=y}$。这样的地形真的有，像一个碗，高度是$\frac{x^2+y^2}2$。沿着等高线走，不升也不降，路线是一圈圈圆$x^2+y^2=C$，满足$x\dd x+y\dd y=0$。

一般地，给出方程$M(x,y)\dd x+N(x,y)\dd y=0$，怎样判断背后有没有一座山？有的话，怎样把高度找回来？

## 讲解

### 恰当方程

先看一座现成的山，高度是$F(x,y)=x^2y+y^3$。沿着它的一条等高线$y(x)$，$F$不变。对$x$求导，由多元复合函数的链式法则（chain rule，见[多元复合函数的链式法则](lesson:math.vector-calculus.multivariable-chain-rule#thm-chain-rule)），

$$
\frac{\partial F}{\partial x}+\frac{\partial F}{\partial y}y'=2xy+(x^2+3y^2)y'=0 .
$$

这个方程常写成$2xy\dd x+(x^2+3y^2)\dd y=0$。它的:term[解曲线]{id="math.ode.solution-curve"}（solution curve），就是曲线族$x^2y+y^3=C$。

::anchor{id="def-exact"}
设$M$、$N$在区域$D$上连续。方程$M(x,y)+N(x,y)y'=0$也写作$M\dd x+N\dd y=0$；如果有函数$F$在$D$上满足$\frac{\partial F}{\partial x}=M$、$\frac{\partial F}{\partial y}=N$，这个方程就叫作:term[恰当方程]{id="math.ode.exact-equation"}（exact equation），$F$叫作它的:term[势函数]{id="math.ode.potential-function"}（potential function）。

读法：$M$、$N$是同一个函数的两个偏导数。把$F$想成高度，$M$、$N$就是往东、往北的坡度。

为什么这样定义：这时沿着任何一条解曲线$y(x)$，都有

$$
\frac{\dd}{\dd x}F(x,y(x))=M+Ny'=0 .
$$

$F$保持不变，所以解曲线都落在等值线（level curve）$F(x,y)=C$上。

边界情况：同一族曲线换一种写法，可能就不恰当了。$y\dd x-x\dd y=0$不恰当，用下面的判别法一算就知道。在$x\ne0$的地方两边除以$x^2$，左边成了$-\frac yx$的微分，就恰当了。解是直线$y=Cx$。

::anchor{id="thm-exactness-test"}
**判别法**　设$M$、$N$和偏导数（partial derivatives）$\frac{\partial M}{\partial y}$、$\frac{\partial N}{\partial x}$在矩形$R$上连续，$R$也可以向外无限延伸，比如整个平面。则方程$M\dd x+N\dd y=0$在$R$上恰当，当且仅当在$R$上$\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}$。

读法：往北挪一点，东西向的坡度会变。往东挪一点，南北向的坡度也会变。这两个变化率处处相等，才拼得成一座山。

:::proof
**证明思路**：必要性。若势函数存在，$\frac{\partial M}{\partial y}$和$\frac{\partial N}{\partial x}$就是它的两个混合偏导数（mixed partial derivatives）。它们连续，所以相等，见[偏导数](lesson:math.vector-calculus.partial-derivatives#thm-schwarz)。

充分性。取定一点$(x_0,y_0)$，先沿水平方向走到$(x,y_0)$，再竖直走到$(x,y)$，把沿途升高的加起来：

$$
F(x,y)=\int_{x_0}^{x}M(s,y_0)\dd s+\int_{y_0}^{y}N(x,t)\dd t .
$$

它就是势函数。验证时，对$x$求偏导的一步要:term[积分号下求导]{id="math.analysis.differentiation-under-integral"}（differentiation under the integral sign）。$N$、$\frac{\partial N}{\partial x}$连续，正满足[含参变量积分](lesson:math.analysis.parameter-integrals#thm-leibniz-rule)里的条件。两个偏导数相等的条件也用在这里，详细的证明见第 5 题。
:::

现在看开头那一队报的数：${M=-y}$，${N=x}$。两个偏导数是

$$
\frac{\partial M}{\partial y}=-1 ,\qquad \frac{\partial N}{\partial x}=1 .
$$

它们处处不相等，所以在哪一小块地方，都没有坡度处处是这两个数的山坡。

「矩形」这个条件不能随便去掉。区域里有洞时，$\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}$处处成立，方程也可能不恰当（第 6 题）。

### 求势函数

判别法成立以后，:term[势函数]{id="math.ode.potential-function"}可以一个变量一个变量地找：

1. 把$y$当常数，对$x$求$M$的原函数（antiderivative）。得到$F=\int M\dd x+g(y)$。这里的「常数」$g(y)$可以依赖$y$。
2. 要求$\frac{\partial F}{\partial y}=N$，定出$g'(y)$。判别法成立，所以含$x$的项会全部抵消。
3. 对$g'(y)$求原函数，得到$g$。

开头的碗就是这样找回来的。${M=x}$，所以${F=\frac{x^2}2+g(y)}$。再由${g'(y)=N=y}$，得${g=\frac{y^2}2}$。$g$还可以加任意一个常数，那只是换了算高度的起点。

例 1 是一个完整的过程。

### 积分因子

不恰当的方程，乘上一个函数$\mu(x,y)$以后可能变成恰当的。前面的$y\dd x-x\dd y=0$乘以$\frac{1}{x^2}$就是这样。

::anchor{id="def-exact-integrating-factor"}
如果函数$\mu(x,y)$处处不为$0$，并且$\mu M\dd x+\mu N\dd y=0$是:term[恰当方程]{id="math.ode.exact-equation"}，$\mu$就叫作方程$M\dd x+N\dd y=0$的:term[积分因子]{id="math.ode.integrating-factor"}（integrating factor）。

读法：每一点的两个坡度同乘一个数，不同的点可以乘不同的数。原来拼不成山的，就可能拼得成了。

为什么这样定义：乘上一个处处不为$0$的函数，方程的解不变，却可能把方程凑成某个函数的「全微分」。[一阶线性方程与积分因子](lesson:math.ode.linear-first-order#def-integrating-factor)里的$e^{\int p\dd x}$是它的特例。把$y'+py=q$写成$(py-q)\dd x+\dd y=0$，乘上它就恰当了。

边界情况：积分因子不唯一。设乘上$\mu$以后的:term[势函数]{id="math.ode.potential-function"}是$F$，再乘上$F$的任何一个处处不为零的连续函数，都还行。积分因子也不一定好找。只依赖$x$或只依赖$y$的那些，有下面的判别法。

::anchor{id="thm-integrating-factor-x"}
**只依赖$x$的积分因子**　设$M$、$N$、$\frac{\partial M}{\partial y}$、$\frac{\partial N}{\partial x}$在矩形$R$上连续。若$N$处处不为$0$，并且$\frac{1}{N}\bigl(\frac{\partial M}{\partial y}-\frac{\partial N}{\partial x}\bigr)$只是$x$的函数$\phi(x)$，则$\mu(x)=e^{\int\phi(x)\dd x}$是积分因子；对称地，若$M$处处不为$0$，并且$\frac{1}{M}\bigl(\frac{\partial N}{\partial x}-\frac{\partial M}{\partial y}\bigr)$只是$y$的函数$\psi(y)$，则$\mu(y)=e^{\int\psi(y)\dd y}$是积分因子。

读法：先算两个偏导数差多少，再除以$N$。结果里没有$y$，只含$x$的积分因子就找到了。

:::proof
**证明思路**：$\mu=\mu(x)$时，由判别法，$\mu M\dd x+\mu N\dd y=0$恰当的条件是

$$
\mu\frac{\partial M}{\partial y}=\mu'N+\mu\frac{\partial N}{\partial x} ,\qquad\text{即}\quad\frac{\mu'}{\mu}=\frac1N\Bigl(\frac{\partial M}{\partial y}-\frac{\partial N}{\partial x}\Bigr) .
$$

右边是$\phi(x)$时，取$\mu=e^{\int\phi(x)\dd x}$就满足它。只依赖$y$的情形同理。
:::

$N$有零点时，先在$N\ne0$的地方找出$\mu$。乘上以后，再直接验证两个偏导数处处相等。

## 几何图像

:::anim{component="phase-portrait"}
system: { x: "2*y", y: "3*x^2 - 3" }
range: { x: [-2.5, 2.5], y: [-3, 3] }
dt: 0.005
initial:
  - [-1.5, 0]
  - [-1.2, 0]
  - [-0.5, 0]
  - [1, 0.05]
  - [0.98, 0]
  - [2, 1]
:::

这是:term[恰当方程]{id="math.ode.exact-equation"}$(3-3x^2)\dd x+2y\dd y=0$，:term[势函数]{id="math.ode.potential-function"}是$F=y^2-x^3+3x$。图里的动点按$x'=N=2y$、$y'=-M=3x^2-3$运动。沿途

$$
\frac{\dd F}{\dd t}=Mx'+Ny'=MN-NM=0 ,
$$

所以每条轨迹都落在$F$的一条等值线上，也就是方程的:term[解曲线]{id="math.ode.solution-curve"}。

把$F$当作高度来看。$(-1,0)$是谷底，周围的等高线是一圈圈闭合的曲线。$(1,0)$像山口，等高线在那里交叉成一个「×」。这一点上${M=N=0}$，方程没有给出方向。

## 例题

### 例 1　求势函数

解:term[初值问题]{id="math.ode.initial-value-problem"}（initial value problem）$(2xy+3)\dd x+(x^2+4y)\dd y=0$，$y(0)=1$。

**为什么想到这么做**：先用判别法看是否恰当。$\frac{\partial M}{\partial y}=2x=\frac{\partial N}{\partial x}$，是:term[恰当方程]{id="math.ode.exact-equation"}。再一个变量一个变量地找:term[势函数]{id="math.ode.potential-function"}。

**推导**：先对$x$求原函数，

$$
F=\int(2xy+3)\dd x=x^2y+3x+g(y) .
$$

再要求$\frac{\partial F}{\partial y}=x^2+g'(y)$等于$x^2+4y$。所以$g'(y)=4y$，$g=2y^2$，

$$
F=x^2y+3x+2y^2 .
$$

由$y(0)=1$得$F(0,1)=2$，解满足$x^2y+3x+2y^2=2$。

把$F$当作高度，初始条件说的是从$(0,1)$出发。那里的高度是$2$，所以解沿着高度为$2$的等高线走。

### 例 2　找积分因子

解$(x+y^2)\dd x-2xy\dd y=0$（$x>0$）。

**为什么想到这么做**：$\frac{\partial M}{\partial y}=2y$，$\frac{\partial N}{\partial x}=-2y$，不恰当。在$y\ne0$的地方算

$$
\frac1N\Bigl(\frac{\partial M}{\partial y}-\frac{\partial N}{\partial x}\Bigr)=\frac{4y}{-2xy}=-\frac2x ,
$$

只依赖$x$，可以找只依赖$x$的:term[积分因子]{id="math.ode.integrating-factor"}。

**推导**：$\mu=e^{\int(-2/x)\dd x}=\frac{1}{x^2}$。乘上以后，方程是

$$
\Bigl(\frac1x+\frac{y^2}{x^2}\Bigr)\dd x-\frac{2y}{x}\dd y=0 .
$$

验证一下：两个偏导数都是$\frac{2y}{x^2}$，在整个$x>0$上恰当，$y=0$的地方也包括在内。对$x$求原函数，

$$
F=\int\Bigl(\frac1x+\frac{y^2}{x^2}\Bigr)\dd x=\ln x-\frac{y^2}{x}+g(y) .
$$

再由$\frac{\partial F}{\partial y}=-\frac{2y}{x}$得$g'=0$。所以解满足$\ln x-\frac{y^2}{x}=C$。

原来的两个坡度拼不成一座山。每一点的两个坡度都除以$x^2$以后，就拼得成了。两个坡度同乘一个不是零的数，方程给出的$y'$不变，所以解还是原来那些。

## 常见误区

- 「把两个系数分别对$x$、对$y$积分，加起来就行。」这样加出来的往往不是:term[势函数]{id="math.ode.potential-function"}。两边都有的项会算两遍，例 1 里$x^2y$就会变成$2x^2y$。要像例 1 那样，先积一个，再用另一个定出剩下的$g(y)$。
- 「$\frac{\partial M}{\partial y}=\frac{\partial N}{\partial x}$在哪里成立，方程在哪里就恰当。」区域里有洞时不一定（第 6 题）。判别法要求的是矩形，中间没有洞。
- 「求出$F(x,y)=C$，就等于求出了一个函数$y(x)$。」一个$x$可以对应几个$y$。例 1 里${x=0}$时${y=\pm1}$，要靠初始条件挑出一支。什么时候能解出$y=y(x)$，见第 8 题。
