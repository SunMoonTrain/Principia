---
id: math.vector-calculus.multivariable-chain-rule
title: |
  多元复合函数的链式法则
goal: |
  会用链式法则求多元复合函数的偏导数，并画出变量之间的依赖关系图。
prerequisites: [math.vector-calculus.differentiability]
minutes: 21
summary: |
  复合函数的导数，等于沿依赖关系的每条路径相乘再相加。
status: reviewed
---

## 这一节要回答的问题

冬天的傍晚，铁路沿线每一处的气温都在下降，每小时降 1 度。一列高铁正以每小时 300 千米的速度向南开，车外温度计的读数却一直在上升。这怎么可能？

原因是越往南越暖。设每往南 100 千米，气温高 1 度。那么读数每小时升几度？

一元函数的链式法则（chain rule）说「外层的导数乘以内层的导数」。气温却由位置和时间两个量决定，位置又随时间变化。时间从两条路影响读数，这时该怎样求导？

要是中间的量和自变量都不止一个呢？比如直角坐标换成:term[极坐标]{id="math.calculus.polar-coordinates"}（polar coordinates）以后，怎样对$r$、对$\theta$求导？

## 讲解

### 沿曲线求导

先看两个中间变量都随$t$变的情形。一架无人机飞过一块铁板上空，$t$时刻在点$\bigl(x(t),y(t)\bigr)$，测到的温度是$T\bigl(x(t),y(t)\bigr)$。它测到的温度随时间变化得多快？

::anchor{id="thm-chain-rule"}
**:term[链式法则]{id="math.vector-calculus.chain-rule"}（chain rule）**　设$x(t)$、$y(t)$在$t$处可导，$f$在点$\bigl(x(t),y(t)\bigr)$处:term[可微]{id="math.vector-calculus.differentiable"}（differentiable），则$z=f\bigl(x(t),y(t)\bigr)$在$t$处可导，并且$\dv{z}{t}=f_x\dv{x}{t}+f_y\dv{y}{t}$，其中$f_x$、$f_y$在$\bigl(x(t),y(t)\bigr)$处取值。

读法：$t$从两条路影响$z$，每条路经过一个中间变量。每条路上把两段变化率相乘，再把两条路加起来。

:::proof
**证明思路**：记$\Delta x=x(t+\Delta t)-x(t)$，$\Delta y=y(t+\Delta t)-y(t)$，$\rho=\sqrt{\Delta x^2+\Delta y^2}$。由可微，$\Delta z=f_x\Delta x+f_y\Delta y+r$。两边除以$\Delta t$：

$$
\frac{\Delta z}{\Delta t}=f_x\frac{\Delta x}{\Delta t}+f_y\frac{\Delta y}{\Delta t}+\frac{r}{\Delta t} .
$$

$\Delta t\to0$时，前两项趋于$f_xx'+f_yy'$，只要再说明最后一项趋于$0$。$\rho=0$时$r=0$，最后一项就是$0$。$\rho\ne0$时，

$$
\left|\frac r{\Delta t}\right|=\frac{|r|}{\rho}\cdot\frac{\rho}{|\Delta t|} .
$$

两个中间变量都可导，所以$\rho\to0$，第一个因子趋于$0$。第二个趋于$\sqrt{x'^2+y'^2}$，是有界的，所以乘积趋于$0$。
:::

为什么是这个样子：把:term[全微分]{id="math.vector-calculus.total-differential"}（total differential）$\dd z=f_x\dd x+f_y\dd y$两边「除以$\dd t$」，就是它。$t$变一点，$x$、$y$各变一点。它们各自按:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative）影响$z$，再加起来。$n$个变量时同样有$\dv{z}{t}=\sum_i\pdv{f}{x_i}\dv{x_i}{t}$。

常用的特殊情形是$y$是$x$的可导函数，$F$可微。这时$x$自己就是那个$t$：

$$
\dv{}{x}F\bigl(x,y(x)\bigr)=F_x+F_yy' .
$$

如果沿一条曲线$F\bigl(x,y(x)\bigr)$恒等于一个常数，左边就是$0$。于是得到:term[隐函数]{id="math.calculus.implicit-function"}（implicit function）的求导公式$y'=-\frac{F_x}{F_y}$（$F_y\ne0$）。什么时候$y(x)$存在，留到[反函数定理与隐函数定理](lesson:math.vector-calculus.inverse-implicit)。

### 全导数

::anchor{id="def-total-derivative"}
设$x$、$y$都是$t$的可导函数，$f(x,y,t)$可微。把$x(t)$、$y(t)$代进去，$z=f\bigl(x(t),y(t),t\bigr)$只依赖$t$，它对$t$的导数$\dv{z}{t}=f_x\dv{x}{t}+f_y\dv{y}{t}+\pdv{f}{t}$叫作$z$对$t$的:term[全导数]{id="math.vector-calculus.total-derivative"}（total derivative）。

这就是有三个中间变量的:term[链式法则]{id="math.vector-calculus.chain-rule"}。第三个中间变量是$t$自己，它对$t$的导数是$1$。

为什么这样定义：$t$既直接出现在$f$里，又藏在另外两个变量里。$\pdv ft$是固定$x$、$y$时的变化率，只算了直接的那一份。全导数把三份都算上。一个量随位置和时间变化，位置又随时间变化时，跟着动点看到的变化率就是全导数。

回到开头的列车。以向南的路程$x$（千米）和时间$t$（小时）为自变量，气温是$T(x,t)$。

每往南 1 千米高$0.01$度，所以$T_x=0.01$。原地每小时降 1 度，所以$\pdv Tt=-1$。车速是$\dv xt=300$，读数的变化率是

$$
\dv Tt=T_x\dv xt+\pdv Tt=0.01\times300-1=2 .
$$

读数每小时升 2 度。站在车站上的人只看到$-1$这一份。车上的温度计还在换地方，每小时多出 3 度，盖过了降温。

再用一个能直接代入的例子核对：$f(x,t)=xt$，$x=t^2$。$\pdv ft=x=t^2$，全导数却是$f_x\cdot2t+\pdv ft=2t^2+t^2=3t^2$。直接代入得$z=t^3$，求导也是$3t^2$。

### 多个自变量与依赖关系图

::anchor{id="thm-chain-rule-partial"}
**多个自变量的:term[链式法则]{id="math.vector-calculus.chain-rule"}**　设$x=x(s,t)$、$y=y(s,t)$在$(s,t)$处的:term[偏导数]{id="math.vector-calculus.partial-derivative"}都存在，$f$在对应的点$(x,y)$处:term[可微]{id="math.vector-calculus.differentiable"}，则$z=f\bigl(x(s,t),y(s,t)\bigr)$满足$\pdv zs=f_x\pdv xs+f_y\pdv ys$，$\pdv zt=f_x\pdv xt+f_y\pdv yt$。

读法：对哪个自变量求偏导数，就把那个自变量当成前面的$t$，另一个当常数。

:::proof
**证明思路**：求$\pdv zs$时$t$固定，两个中间变量都只随$s$变，就是上面沿曲线求导的情形。$\pdv zt$同理。
:::

::anchor{id="def-dependency-diagram"}
把每个变量直接依赖哪些变量画成从上往下的箭头，叫作依赖关系图（dependency diagram）。$\pdv zs$等于从$z$到$s$的每一条路径上各段偏导数的乘积，再对所有路径求和。

一般地，设$z$是$u_1,\dots,u_m$的可微函数。每个$u_i$又依赖$x_1,\dots,x_n$，偏导数都存在。这时

$$
\pdv{z}{x_j}=\sum_i\pdv{z}{u_i}\pdv{u_i}{x_j} .
$$

在图上，和里的每一项就是经过一个$u_i$的路径。$x_j$不出现在某个$u_i$里时，那条路径不存在，对应的项是$0$。以后在[雅可比矩阵](lesson:math.vector-calculus.jacobian)里，这些和会写成矩阵的乘积。

## 几何图像

![两张依赖关系图。左图：z 在最上面，下一层是 x、y，x 下面是 s、t，y 下面也是 s、t；从 z 到 x、y 的箭头标 f_x、f_y，从 x 到 s、t 的箭头标 x_s、x_t，从 y 到 s、t 的标 y_s、y_t；到两个 s 的两条路径加粗。下方写着：∂z/∂s = f_x x_s + f_y y_s，从 z 到 s 有两条路径。右图：z 在最上面，下一层是 x、y、t，箭头标 f_x、f_y、f_t；x、y 下面各有一个 t，箭头标 x′、y′；三条到 t 的路径都加粗。下方写着：dz/dt = f_x x′ + f_y y′ + f_t，t 既直接出现，又藏在 x、y 里：三条路径。](dependency.svg)

左图是$z=f(x,y)$、$x=x(s,t)$、$y=y(s,t)$的依赖关系图。求$\pdv zs$时，有两条路径可走：${z\to x\to s}$和${z\to y\to s}$。把每条路径上的:term[偏导数]{id="math.vector-calculus.partial-derivative"}相乘再相加，就是多个自变量的:term[链式法则]{id="math.vector-calculus.chain-rule"}。

右图是$z=f(x,y,t)$、$x=x(t)$、$y=y(t)$。到$t$有三条路径，其中一条直接从$z$到$t$，合起来是:term[全导数]{id="math.vector-calculus.total-derivative"}。

## 例题

### 例 1　沿单位圆求导

$z=x^2y+e^y$，$x=\cos t$，$y=\sin t$。求$t=0$时的$\dv zt$。

**为什么想到这么做**：$z$经过两个中间变量依赖$t$，用沿曲线求导的:term[链式法则]{id="math.vector-calculus.chain-rule"}。$f(x,y)=x^2y+e^y$的:term[偏导数]{id="math.vector-calculus.partial-derivative"}处处:term[连续]{id="math.vector-calculus.continuous"}（continuous），所以:term[可微]{id="math.vector-calculus.differentiable"}，条件满足。

**推导**：$f_x=2xy$，$f_y=x^2+e^y$。${t=0}$时$x=1$、$y=0$。代入得$f_x=0$，$f_y=2$。

又$\dv xt=-\sin t=0$，$\dv yt=\cos t=1$。所以$\dv zt=0\cdot0+2\cdot1=2$。

验算：直接代入得$z=\cos^2t\sin t+e^{\sin t}$，求导得

$$
z'(t)=\cos^3t-2\cos t\sin^2t+e^{\sin t}\cos t ,
$$

$z'(0)=1+1=2$，一致。这一刻点在$(1,0)$，正沿$y$轴的正方向走。它在$x$方向的速度是$0$，所以只有$f_y$起作用。

### 例 2　换成极坐标

$z=f(x,y)$:term[可微]{id="math.vector-calculus.differentiable"}，$x=r\cos\theta$，$y=r\sin\theta$。把$z_r$、$z_\theta$用$f_x,f_y$表示出来。再证明$r>0$时$f_x^2+f_y^2=z_r^2+\frac{z_\theta^2}{r^2}$。

**为什么想到这么做**：画出依赖关系图，从$z$到$r$、到$\theta$，各有两条路径。

**推导**：先求四段:term[偏导数]{id="math.vector-calculus.partial-derivative"}。对$r$的是$x_r=\cos\theta$，$y_r=\sin\theta$。对$\theta$的是$x_\theta=-r\sin\theta$，$y_\theta=r\cos\theta$。每条路径相乘，再相加：

$$
\begin{aligned}
z_r&=f_x\cos\theta+f_y\sin\theta,\\
z_\theta&=-rf_x\sin\theta+rf_y\cos\theta .
\end{aligned}
$$

第二式除以$r$，再把两式平方相加：

$$
\begin{aligned}
z_r^2+\frac{z_\theta^2}{r^2}&=(f_x\cos\theta+f_y\sin\theta)^2+(-f_x\sin\theta+f_y\cos\theta)^2\\
&=f_x^2+f_y^2 .
\end{aligned}
$$

展开时交叉项正好抵消。

这里要用$\frac{z_\theta}r$，不能直接用$z_\theta$。角度转过$\dd\theta$，点走过的弧长是$r\dd\theta$，$\frac{z_\theta}r$才是每走单位长度的变化率。两组互相垂直的方向，变化率的平方和是一样的。

## 常见误区

- 「$\dv zt$和$\pdv ft$是一回事。」$t$同时藏在别的变量里时，:term[全导数]{id="math.vector-calculus.total-derivative"}还包括经过那些变量的几项。讲解里$f=xt$、$x=t^2$的例子，$\pdv ft=t^2$。全导数却是$3t^2$。
- 「:term[偏导数]{id="math.vector-calculus.partial-derivative"}都存在就能用:term[链式法则]{id="math.vector-calculus.chain-rule"}。」外层函数要:term[可微]{id="math.vector-calculus.differentiable"}才有保证，例如$f(x,y)=\frac{x^2y}{x^2+y^2}$、$f(0,0)=0$在原点不可微。它在原点的两个偏导数都是$0$，沿${x=y=t}$走，公式给出的导数是$0$。可直接代入得$z=\frac t2$，导数是$\frac12$。
- 「$\pdv zs=\pdv zx\pdv xs$，把$\partial x$约掉。」$z$还经过$y$依赖$s$，要把依赖关系图上所有路径都加起来。
- 「依赖关系图里重复出现的变量，只算一次。」左图里$s$出现两次，两条路径都要算。漏掉一条，就少了一项。
