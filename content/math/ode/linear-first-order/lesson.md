---
id: math.ode.linear-first-order
title: |
  一阶线性方程与积分因子
goal: |
  会用积分因子解一阶线性方程。
prerequisites: [math.ode.what-is-ode]
minutes: 27
summary: |
  乘上积分因子$e^{\int p\dd x}$，左边就成了一个乘积的导数。
status: reviewed
---

## 这一节要回答的问题

屋里开着暖气，室温从 10 度起，每分钟升高 1 度。这时端进来一杯 30 度的水。水温的变化率和水与室温的温差成正比，所以水先变凉，后来又跟着室温往上走。等得够久，水温会不会变得和室温一样？

室温不变时，温差像放射性物质那样衰减，好解。室温本身在变，方程里就多出一项随时间变的量，没法把水温和时间分到等号两边。有没有一个统一的办法解这样的方程？

## 讲解

### 一阶线性方程

水温记作$T(t)$，室温记作$T_a(t)$。变化率和温差成正比，写出来是${T'=-k\bigl(T-T_a(t)\bigr)}$，$k>0$是常数。整理一下，就是

$$
T'+kT=kT_a(t) .
$$

给电容器充电，也得到这样的方程：${RQ'+\frac QC=E(t)}$。其中电荷$Q$未知，电源的电动势$E(t)$已知，电阻和电容都是常数。两个方程形状一样：未知函数和它的导数各乘一个已知函数，加起来等于一个已知函数。

::anchor{id="def-linear-first-order"}
能写成$y'+p(x)y=q(x)$的方程，叫作:term[一阶线性方程]{id="math.ode.linear-first-order-equation"}（first-order linear equation），这里$p$、$q$是区间$I$上的连续函数。$q\equiv0$时叫作齐次线性方程（homogeneous linear equation），否则叫作非齐次线性方程（nonhomogeneous linear equation）。

读法：未知函数的导数，加上未知函数的若干倍，等于一个已知函数。这个倍数可以随$x$变，但不能含$y$。

为什么这样定义：「线性」指$y$、$y'$都只以一次的形式出现，不相乘、不平方，也不放进别的函数里。这样的方程有统一的解法，解还有简单的结构（定理 2）。边界情况有两种：

- $y'+y^2=x$不是线性的，$y$平方了。
- $xy'+y=\sin x$在不含$0$的区间上可以两边除以$x$，化成上面的样子。

### 积分因子

看$y'+2y=e^x$。左边不是$y$和某个函数的乘积的导数，可是乘上$e^{2x}$以后就是了：

$$
e^{2x}y'+2e^{2x}y=\bigl(e^{2x}y\bigr)' .
$$

右边乘上$e^{2x}$是$e^{3x}$，所以$\bigl(e^{2x}y\bigr)'=e^{3x}$。两边求原函数（antiderivative），得$e^{2x}y=\frac13e^{3x}+C$，即$y=\frac13e^x+Ce^{-2x}$。

::anchor{id="def-integrating-factor"}
设$P$是$p$的一个原函数，函数$\mu(x)=e^{P(x)}$叫作方程$y'+p(x)y=q(x)$的:term[积分因子]{id="math.ode.integrating-factor"}（integrating factor）。

读法：积分因子是乘到方程两边的一个函数，乘完以后左边收成一个导数。

为什么这样定义：由链式法则，$\mu'=p\mu$，所以

$$
(\mu y)'=\mu y'+p\mu y=\mu(y'+py) .
$$

乘上$\mu$以后，左边正好是乘积$\mu y$的导数。

边界情况：积分因子不唯一。$P$差一个常数，$\mu$就差一个正的倍数，不影响最后的解。$\mu$永远不为$0$，所以乘上它不会丢掉解，也不会添出解。

::anchor{id="thm-linear-solution"}
**定理 1**　设$p$、$q$在区间$I$上连续，$\mu$是积分因子，$F$是$\mu q$的一个原函数。则方程${y'+p(x)y=q(x)}$在$I$上的:term[通解]{id="math.ode.general-solution"}（general solution）是$y=\frac{F(x)+C}{\mu(x)}$；对$x_0\in I$和任意$y_0$，:term[初值问题]{id="math.ode.initial-value-problem"}（initial value problem）$y(x_0)=y_0$在整个$I$上有唯一的解，其中$C=\mu(x_0)y_0-F(x_0)$。

读法：先乘$\mu$，再两边求原函数，最后除以$\mu$，全部的解就在这里了。每给一个初值，恰好有一个解，而且它在整个$I$上都有定义。

:::proof
**证明思路**：$y$是解，当且仅当$(\mu y)'=\mu q$。这就是说，$\mu y$是$\mu q$的原函数。同一个函数在区间上的原函数只差常数，见[原函数与不定积分](lesson:math.calculus.antiderivatives#thm-antiderivatives)。所以$\mu y=F+C$，两边除以$\mu$就得到公式。

$F$是存在的：$\mu q$连续，连续函数一定有原函数。这由:term[微积分基本定理]{id="math.calculus.fundamental-theorem-of-calculus"}（fundamental theorem of calculus，见[微积分基本定理](lesson:math.calculus.fundamental-theorem#thm-ftc)）保证。

把初始条件代进$\mu y=F+C$，$C$就唯一确定了。
:::

为什么想到这么做：左边$y'+py$差一点就是乘积的导数，缺的是一个因子$\mu$。它要满足$\mu'=p\mu$，指数函数正好有这个性质。

边界情况：解能延伸到整个$I$，不是每个方程都有的好处。$y'=y^2$的右边处处光滑，解却会中途跑到无穷，见第 7 题。

### 解的结构

::anchor{id="thm-linear-structure"}
**定理 2**　设$P$是$p$的一个原函数，$y_p$是$y'+p(x)y=q(x)$的一个解。则这个方程的每一个解都能写成$y=y_p+Ce^{-P(x)}$，反过来这样的函数也都是解。其中$Ce^{-P(x)}$是齐次线性方程$y'+py=0$的:term[通解]{id="math.ode.general-solution"}。

读法：不论用什么办法，只要找到一个解，再加上齐次线性方程的通解，就得到全部的解。

:::proof
**证明思路**：两个解$y_1$、$y_2$相减，右边的$q$抵消，

$$
(y_1-y_2)'+p(y_1-y_2)=q-q=0 .
$$

所以差是齐次线性方程的解。在定理 1 里取${q=0}$，齐次线性方程的解恰好是$Ce^{-P(x)}$这些函数。反过来，$y_p$加上齐次线性方程的一个解，代进方程左边，得到$q+0$，所以也是解。
:::

为什么想到这么做：方程对$y$是线性的，两个解相减，就把右边的$q$抵消了。所以起点不同，影响的只是$Ce^{-P(x)}$这一项。

边界情况：非线性方程一般没有这种结构。$y'=y^2$的两个解之差$w=y_1-y_2$满足$w'=(y_1+y_2)w$。系数里含着解本身，换两个解，方程就变了。

## 几何图像

:::anim{component="phase-portrait"}
system: { x: "1", y: "-k*y + sin(x)" }
range: { x: [0, 15], y: [-2.5, 2.5] }
dt: 0.01
trail: full
initial:
  - [0, -2]
  - [0, -1]
  - [0, 0]
  - [0, 1]
  - [0, 2]
sliders:
  - name: k
    min: 0.3
    max: 3
    step: 0.1
    default: 0.5
    label: |
      $k$
:::

这是$y'+ky=\sin x$的:term[解曲线]{id="math.ode.solution-curve"}（solution curve），横轴可以看成时间。从不同的地方出发，解曲线都汇到同一条周期曲线上。两条解之差是定理 2 里的$Ce^{-kx}$，为什么会汇合见第 6 题。拖动$k$：$k$越大，汇合得越快，留下的周期曲线起伏越小。

## 例题

### 例 1　系数不是常数

解$y'-\frac{2}{x}y=x^3$（$x>0$）。

**为什么想到这么做**：方程已经是$y'+p(x)y=q(x)$的样子，$p(x)=-\frac2x$。求出:term[积分因子]{id="math.ode.integrating-factor"}，左边就成了乘积的导数。

**推导**：$p$的一个原函数是$P(x)=-2\ln x$，积分因子是$\mu=e^{-2\ln x}=\frac{1}{x^2}$。两边乘以$\frac{1}{x^2}$，得

$$
\Bigl(\frac{y}{x^2}\Bigr)'=x ,\qquad \frac{y}{x^2}=\frac{x^2}{2}+C ,\qquad y=\frac{x^4}{2}+Cx^2 .
$$

代回去验证：$y'=2x^3+2Cx$，$\frac2xy=x^3+2Cx$，两者相减正是$x^3$。

$x\to0^+$时，这些解全都趋于$0$。所以想用$x=0$处的值来定$C$，是定不下来的。$p(x)=-\frac2x$在那里没有定义，定理 1 管不到。

### 例 2　跟不上的冷却

接开头的问题。室温从$10$度开始，每分钟升高$1$度，一杯$30$度的水放进屋里。水温$T$满足$T'=-0.5\bigl(T-(10+t)\bigr)$，时间$t$以分钟计，系数是为了好算取的。

求$T(t)$，并说明很久以后水温比室温低多少。

**为什么想到这么做**：整理成$T'+0.5T=5+0.5t$，是:term[一阶线性方程]{id="math.ode.linear-first-order-equation"}，:term[积分因子]{id="math.ode.integrating-factor"}是$e^{0.5t}$。

**推导**：两边乘以积分因子，得

$$
\bigl(e^{0.5t}T\bigr)'=(5+0.5t)e^{0.5t} .
$$

右边的原函数试$(at+b)e^{0.5t}$，它的导数是$(0.5at+a+0.5b)e^{0.5t}$。比较系数，${a=1}$，${b=8}$。所以

$$
e^{0.5t}T=(t+8)e^{0.5t}+C ,\qquad T=t+8+Ce^{-0.5t} .
$$

由$T(0)=30$得${C=22}$，$T=t+8+22e^{-0.5t}$。

很久以后，$22e^{-0.5t}$衰减到可以不计，$T\approx t+8$，而室温是$10+t$。水温比室温低约$2$度，再等多久也是这样。

水一开始比室温高。令${22e^{-0.5t}=2}$，得${t=2\ln11\approx4.8}$分钟，这时两者相等。之后$22e^{-0.5t}$小于$2$，水温就一直落在后面。所以开头的答案是：水温只和室温相等一次，等得再久也不会一直一样。

为什么最后差$2$度？水要跟着室温每分钟升$1$度，就得有温差来推动它。系数是$0.5$，温差正好要$2$度。

用温度计量一锅匀速升温的汤，也是这样。等读数稳步上升以后，它总比汤温低一点。

## 常见误区

- 「:term[积分因子]{id="math.ode.integrating-factor"}要先算出$\int p\dd x$的全部原函数。」取任意一个原函数就够了，常数只让$\mu$乘上一个正数，不影响解。
- 「先算出$\frac F\mu$，最后再加常数$C$。」常数要在除以$\mu$之前加上，写成$\frac{F+C}\mu$。例 2 里要是写成$T=t+8+C$，代回方程就不成立，除非${C=0}$。
- 「所有一阶方程都能这样解。」要能写成$y'+p(x)y=q(x)$的样子才行。$y'+y^2=x$就不行。非线性的方程，有的可以先换元再化成线性的（第 5 题），有的只能数值求解。
