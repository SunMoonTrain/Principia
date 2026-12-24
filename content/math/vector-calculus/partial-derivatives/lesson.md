---
id: math.vector-calculus.partial-derivatives
title: |
  偏导数
goal: |
  会求多元函数的偏导数和高阶偏导数，并知道混合偏导数在什么条件下相等。
prerequisites: [math.vector-calculus.multivariable-limits, math.calculus.higher-derivatives, math.calculus.mean-value-theorem]
minutes: 26
summary: |
  固定其余变量对一个变量求导，就是偏导数。
status: reviewed
---

## 这一节要回答的问题

冬天刮风时，人会觉得比气温还冷。北美的天气预报用风寒温度（wind chill）表示这种感觉。它由气温$T$（摄氏度）和风速$v$（千米每小时）算出，只在天冷、有风时用：

$$
W(T,v)=13.12+0.6215T-11.37v^{0.16}+0.3965Tv^{0.16} .
$$

气温零下 10 度、风速 20 千米每小时的时候，它约是零下 18 度。这时气温再降 1 度，风寒温度也恰好降 1 度吗？气温不变，只是风大一点，它又降多少？

气温和风还会互相牵连：风大了，降温会不会更难受？反过来，天冷了，起风会不会更难受？这两句话里的「更」，程度一样吗？

## 讲解

### 偏导数

$W$是:term[二元函数]{id="math.vector-calculus.multivariable-function"}（function of two variables），有两个自变量。最简单的办法是一次只让一个变动。把风速固定在 20，$W$就只随$T$变，成了一元函数，可以求导。

::anchor{id="def-partial-derivative"}
设二元函数$f$在$(a,b)$附近有定义。如果极限$\lim_{h\to0}\frac{f(a+h,b)-f(a,b)}{h}$存在，就把它叫作$f$在$(a,b)$处对$x$的:term[偏导数]{id="math.vector-calculus.partial-derivative"}（partial derivative），记作$\pdv{f}{x}(a,b)$或$f_x(a,b)$。同样，$f_y(a,b)=\pdv{f}{y}(a,b)=\lim_{k\to0}\frac{f(a,b+k)-f(a,b)}{k}$是对$y$的偏导数。$n$元函数对$x_i$的偏导数$\pdv{f}{x_i}$，就是固定其余$n-1$个变量、只让$x_i$变动时的导数。

读法：别的变量都不动，只动这一个，函数值变化得多快。

为什么这样定义：固定${y=b}$，${g(x)=f(x,b)}$就是一元函数。$f_x(a,b)$正是它在$a$处的导数$g'(a)$。这样一来，一元函数求导的法则全都用得上。

几何上，平面${y=b}$截图像，得到曲线${z=f(x,b)}$。$f_x(a,b)$就是这条截线在${x=a}$处的切线斜率。

所以求偏导数时，把其余变量都当常数。例如${f=x^2y+\sin(xy)}$时，

$$
f_x=2xy+y\cos(xy),\qquad f_y=x^2+x\cos(xy) .
$$

现在算开头的风寒温度。对气温求偏导数时，风速$v$是常数。对风速求时，气温$T$是常数：

$$
\begin{aligned}
W_T&=0.6215+0.3965v^{0.16},\\
W_v&=0.16\,(-11.37+0.3965T)\,v^{-0.84} .
\end{aligned}
$$

在气温零下 10 度、风速 20 处，${W_T\approx1.26}$，${W_v\approx-0.20}$。

所以气温降 1 度，风寒温度降约 1.26 度，不是恰好 1 度。气温不变，风速从 20 再增加 1 千米每小时，它降约 0.2 度。

边界情况：偏导数只看两条直线上的变化。两个偏导数都存在，函数也可能不:term[连续]{id="math.vector-calculus.continuous"}（continuous）。

例如${f(x,y)=\frac{xy}{x^2+y^2}}$，补上${f(0,0)=0}$。它在两条坐标轴上恒为$0$，所以${f_x(0,0)=f_y(0,0)=0}$。可它在原点不连续，见[多元函数的极限与连续](lesson:math.vector-calculus.multivariable-limits#def-continuous)。

关于记号再说一句。偏导数是对「第几个位置上的变量」求的，记号里的字母只是那个位置的名字。函数写成$F(x,y,p)$时，$F_y$、$F_p$是对第二、第三个变量的偏导数。变分法里，第三个位置上放的是$y'(x)$，就把$F_p$写作$F_{y'}$。

### 高阶偏导数

上面的$W_T$里含有$v$，所以它也是函数。风速从 20 增加到 40，它从约$1.26$增大到约$1.34$。风大了，降 1 度的效果确实更强。要问强得多快，就对$W_T$再求一次:term[偏导数]{id="math.vector-calculus.partial-derivative"}，这回是对$v$求。

::anchor{id="def-second-partials"}
$f_x$、$f_y$仍是$x$、$y$的函数，对它们再求偏导数，得到四个:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}（second-order partial derivative）：$f_{xx}=\frac{\partial^2f}{\partial x^2}$，$f_{xy}=(f_x)_y=\frac{\partial^2f}{\partial y\,\partial x}$，$f_{yx}=(f_y)_x=\frac{\partial^2f}{\partial x\,\partial y}$，$f_{yy}=\frac{\partial^2f}{\partial y^2}$。其中$f_{xy}$、$f_{yx}$叫作:term[混合偏导数]{id="math.vector-calculus.mixed-partial-derivative"}（mixed partial derivative）。

读法：下标从左往右，就是求导的次序。$f_{xy}$先对$x$、再对$y$。分式记号要从右往左读，$\frac{\partial^2f}{\partial y\,\partial x}$也是先对$x$。

为什么这样定义：一元函数的二阶导数（second derivative）说的是变化率本身变化得多快。这里有两个一阶偏导数，每个又能沿两个方向变化，所以有四个。

例如${f=x^3y^2+ye^{2x}}$，两个混合偏导数是

$$
\begin{aligned}
f_x&=3x^2y^2+2ye^{2x},&f_{xy}&=6x^2y+2e^{2x},\\
f_y&=2x^3y+e^{2x},&f_{yx}&=6x^2y+2e^{2x} .
\end{aligned}
$$

中间一步很不一样，最后两者却相等。

三阶以上的偏导数同样定义。${u_{tt}=c^2u_{xx}}$含有未知函数的偏导数，这样的方程是:term[偏微分方程]{id="math.pde.pde"}（partial differential equation），以后在[偏微分方程与分类](lesson:math.pde.pde-basics)里讲。

### 混合偏导数相等的条件

::anchor{id="thm-schwarz"}
**:term[施瓦茨定理]{id="math.vector-calculus.schwarz-theorem"}（Schwarz's theorem）**　设$f$的:term[混合偏导数]{id="math.vector-calculus.mixed-partial-derivative"}$f_{xy}$、$f_{yx}$在$(a,b)$附近都存在，并且在$(a,b)$处:term[连续]{id="math.vector-calculus.continuous"}，则$f_{xy}(a,b)=f_{yx}(a,b)$。这个定理也叫克莱罗定理（Clairaut's theorem）。

读法：混合偏导数连续的地方，先对谁求导都一样。

:::proof
**证明思路**：取很小的$h$、$k$，都不为零。考虑矩形四个角上的函数值，

$$
\Delta=f(a+h,b+k)-f(a+h,b)-f(a,b+k)+f(a,b) .
$$

令${\varphi(x)=f(x,b+k)-f(x,b)}$，则${\Delta=\varphi(a+h)-\varphi(a)}$。对$\varphi$用一次微分中值定理（mean value theorem，见[微分中值定理](lesson:math.calculus.mean-value-theorem#thm-mean-value)），得

$$
\Delta=\varphi'(\xi)h=\bigl[f_x(\xi,b+k)-f_x(\xi,b)\bigr]h .
$$

再对$f_x(\xi,\cdot)$用一次，得${\Delta=f_{xy}(\xi,\eta)hk}$。点$(\xi,\eta)$在以$(a,b)$、$(a+h,b+k)$为对角的矩形里。

换个次序，令${\psi(y)=f(a+h,y)-f(a,y)}$，同样得${\Delta=f_{yx}(\xi',\eta')hk}$，$(\xi',\eta')$也在这个矩形里。

两式相等，约去$hk$，再让$h$、$k$都趋于 0。两个点都趋于$(a,b)$，由连续性得${f_{xy}(a,b)=f_{yx}(a,b)}$。
:::

回到风寒温度。两个次序各求一次，

$$
W_{Tv}=W_{vT}=0.3965\times0.16\,v^{-0.84} .
$$

在${v=20}$处，它约是$0.005$。风速再增加 1 千米每小时，降 1 度的效果就多出约 0.005 度。反过来，气温再降低 1 度，风速增加 1 千米每小时的效果也多出约 0.005 度。开头的两个「更」，程度一样。

一般地，在:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}都连续的地方，两次求导的次序可以随便换。三阶以上也一样，只要用到的各阶:term[偏导数]{id="math.vector-calculus.partial-derivative"}都连续。

连续这个条件不能随便去掉。有的函数，两个混合偏导数在原点都存在，却不相等（第 6 题）。

## 几何图像

:::anim{component="function-plot"}
range: { x: [-2, 3], y: [-2.5, 8] }
functions:
  - expr: "x^2/2 - b*x"
    label: |
      截线$z=f(x,b)$
  - expr: "(0.5 - b) + (1 - b)*(x - 1)"
    label: |
      $x=1$处的切线，斜率$f_x(1,b)=1-b$
points:
  - { x: "1", y: "0.5 - b" }
sliders:
  - name: b
    min: -1
    max: 2
    step: 0.25
    default: 0.5
    label: |
      截面$y=b$里的$b$
:::

动画里的函数是${f(x,y)=\frac{x^2}2-xy}$。画的是平面${y=b}$截图像得到的截线，即${z=\frac{x^2}2-bx}$。图上的纵轴写作$y$，表示函数值$z$。

截线在${x=1}$处的切线斜率，就是:term[偏导数]{id="math.vector-calculus.partial-derivative"}${f_x(1,b)=1-b}$。拖动$b$，截线和切线跟着变。$b$每增加$1$，斜率就减少$1$。这个变化率正是:term[混合偏导数]{id="math.vector-calculus.mixed-partial-derivative"}${f_{xy}=-1}$。

## 例题

### 例 1　求偏导数

$f(x,y)=xe^{xy}$。求$f_x$、$f_y$，以及它们在$(1,0)$处的值。

**为什么想到这么做**：对$x$求:term[偏导数]{id="math.vector-calculus.partial-derivative"}时，$y$是常数。$x$和$e^{xy}$两个因子都含$x$，用乘积法则。其中$e^{xy}$对$x$求导，要用一元函数的链式法则（chain rule）。对$y$求偏导数时，$x$是常数，前面的$x$只是系数。

**推导**：

$$
\begin{aligned}
f_x&=e^{xy}+x\cdot ye^{xy}=(1+xy)e^{xy},\\
f_y&=x\cdot xe^{xy}=x^2e^{xy} .
\end{aligned}
$$

在$(1,0)$处，${f_x=(1+0)e^0=1}$，${f_y=1\cdot e^0=1}$。

用定义验算一遍。${f(1+h,0)=1+h}$，对$h$的导数是$1$。${f(1,k)=e^k}$，在${k=0}$处的导数也是$1$。

所以从$(1,0)$出发，$x$增加一点点，或者$y$增加同样的一点点，函数值都增加差不多那么多。

### 例 2　二阶偏导数

$f(x,y)=\ln(x^2+y^2)$。求四个:term[二阶偏导数]{id="math.vector-calculus.second-partial-derivative"}，并验证${f_{xx}+f_{yy}=0}$。

**为什么想到这么做**：先求:term[一阶偏导数]{id="math.vector-calculus.partial-derivative"}，再分别对$x$、$y$求导。一阶偏导数是分式，用商的求导法则。

**推导**：一阶偏导数是${f_x=\frac{2x}{x^2+y^2}}$，${f_y=\frac{2y}{x^2+y^2}}$。对$x$再求一次，

$$
f_{xx}=\frac{2(x^2+y^2)-2x\cdot2x}{(x^2+y^2)^2}=\frac{2(y^2-x^2)}{(x^2+y^2)^2} .
$$

两个变量在$f$里地位相同，交换字母就得${f_{yy}=\frac{2(x^2-y^2)}{(x^2+y^2)^2}}$。两者相加，正好是$0$。

再求混合的。$f_x$对$y$求导时，分子是常数：

$$
f_{xy}=\frac{-2x\cdot2y}{(x^2+y^2)^2}=-\frac{4xy}{(x^2+y^2)^2} .
$$

$f_{yx}$也算得同样的结果。除原点外，二阶偏导数都:term[连续]{id="math.vector-calculus.continuous"}，这和:term[施瓦茨定理]{id="math.vector-calculus.schwarz-theorem"}一致。

${f_{xx}+f_{yy}=0}$说的是：在原点以外的每一点，沿$x$方向的弯曲和沿$y$方向的弯曲正好抵消。比如在$(1,0)$处，${f_{xx}=-2}$，${f_{yy}=2}$。

## 常见误区

- 「$\pdv{x}{r}$和$\pdv{r}{x}$互为倒数。」用:term[极坐标]{id="math.calculus.polar-coordinates"}（polar coordinates）看，${x=r\cos\theta}$，${y=r\sin\theta}$。固定$\theta$，得${\pdv{x}{r}=\cos\theta}$。再由${r=\sqrt{x^2+y^2}}$，固定$y$，得${\pdv{r}{x}=\frac xr=\cos\theta}$。

  乘积是$\cos^2\theta$，一般不是 1。两个:term[偏导数]{id="math.vector-calculus.partial-derivative"}保持不变的量不同，前一个是$\theta$，后一个是$y$，所以不能像分数一样约分。保持不变的量一换，偏导数的值就跟着变，见第 7 题。
- 「偏导数都存在，函数就:term[连续]{id="math.vector-calculus.continuous"}。」讲解里补上${f(0,0)=0}$的$\frac{xy}{x^2+y^2}$就是反例。
- 「:term[混合偏导数]{id="math.vector-calculus.mixed-partial-derivative"}总是相等。」:term[施瓦茨定理]{id="math.vector-calculus.schwarz-theorem"}要它们在这一点连续。去掉这个条件，两个都存在也可能不相等，见第 6 题。
- 「$f_{xy}$是先对$y$、再对$x$求导。」下标从左往右读，${f_{xy}=(f_x)_y}$，先对$x$。从右往左读的是分式记号$\frac{\partial^2f}{\partial y\,\partial x}$。
